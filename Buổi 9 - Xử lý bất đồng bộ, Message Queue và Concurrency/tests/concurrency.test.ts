import { test, after } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

import { pool } from "../src/database/connection";
import { withdrawPessimistic } from "../src/concurrency/pessimistic-locking";
import { withdrawOptimistic } from "../src/concurrency/optimistic-locking";
import { withdrawAtomic } from "../src/concurrency/atomic-update";
import { processPayment } from "../src/idempotency/idempotency-service";

async function resetAccount(): Promise<void> {
    await pool.query(
        "UPDATE accounts SET balance = 100, version = 0 WHERE id = 1"
    );
}

async function getAccount() {
    const result = await pool.query(
        "SELECT balance, version FROM accounts WHERE id = 1"
    );

    return result.rows[0];
}

async function verifyConcurrency(
    withdraw: (id: number, amount: number) => Promise<boolean>
): Promise<void> {
    await resetAccount();

    const [a, b] = await Promise.all([
        withdraw(1, 50),
        withdraw(1, 80)
    ]);

    const account = await getAccount();

    const withdrawn =
        (a ? 50 : 0) +
        (b ? 80 : 0);

    assert.notEqual(a, b);
    assert.equal(account.balance + withdrawn, 100);
    assert.equal(account.version, 1);
}

test("TC01 - Pessimistic Locking", async () => {
    await verifyConcurrency(withdrawPessimistic);
});

test("TC02 - Optimistic Locking", async () => {
    await verifyConcurrency(withdrawOptimistic);
});

test("TC03 - Atomic Update", async () => {
    await verifyConcurrency(withdrawAtomic);
});

test("TC04 - Reject invalid withdrawal amount", async () => {
    await assert.rejects(
        withdrawPessimistic(1, -10),
        /Invalid withdrawal amount/
    );

    await assert.rejects(
        withdrawOptimistic(1, 0),
        /Invalid withdrawal amount/
    );

    await assert.rejects(
        withdrawAtomic(1, -50),
        /Invalid withdrawal amount/
    );
});

test("TC05 - Reject insufficient balance", async () => {
    await resetAccount();

    assert.equal(await withdrawPessimistic(1, 150), false);
    assert.equal(await withdrawOptimistic(1, 150), false);
    assert.equal(await withdrawAtomic(1, 150), false);

    const account = await getAccount();

    assert.equal(account.balance, 100);
    assert.equal(account.version, 0);
});

test("TC06 - Idempotency returns saved response", async () => {
    await resetAccount();

    const key = randomUUID();

    const first = await processPayment(key, 1, 50);
    const second = await processPayment(key, 1, 50);

    assert.equal(first.response.statusCode, 200);
    assert.equal(first.replayed, false);
    assert.equal(second.replayed, true);

    assert.deepEqual(first.response, second.response);

    const account = await getAccount();

    assert.equal(account.balance, 50);
    assert.equal(account.version, 1);
});

test("TC07 - Reject same key with different payload", async () => {
    await resetAccount();

    const key = randomUUID();

    await processPayment(key, 1, 50);

    const result = await processPayment(key, 1, 80);

    assert.equal(result.response.statusCode, 409);
    assert.equal(
        result.response.body.code,
        "KEY_PAYLOAD_MISMATCH"
    );

    const account = await getAccount();

    assert.equal(account.balance, 50);
});

test("TC08 - Reject request while processing", async () => {
    await resetAccount();

    const key = randomUUID();
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        await client.query(
            "SELECT pg_advisory_xact_lock(hashtextextended($1::text, 0))",
            [key]
        );

        const result = await processPayment(key, 1, 50);

        assert.equal(result.response.statusCode, 409);
        assert.equal(
            result.response.body.code,
            "REQUEST_PROCESSING"
        );

        const account = await getAccount();

        assert.equal(account.balance, 100);

    } finally {
        await client.query("ROLLBACK");
        client.release();
    }
});

test("TC09 - Concurrent duplicate requests", async () => {
    await resetAccount();

    const key = randomUUID();

    const results = await Promise.all([
        processPayment(key, 1, 50),
        processPayment(key, 1, 50)
    ]);

    const executed = results.filter(
        item =>
            item.response.statusCode === 200 &&
            !item.replayed
    );

    assert.equal(executed.length, 1);

    const retry = await processPayment(key, 1, 50);

    assert.equal(retry.response.statusCode, 200);
    assert.equal(retry.replayed, true);

    const account = await getAccount();

    assert.equal(account.balance, 50);
    assert.equal(account.version, 1);
});

test("TC10 - Replay failed payment response", async () => {
    await resetAccount();

    const key = randomUUID();

    const first = await processPayment(key, 1, 150);
    const second = await processPayment(key, 1, 150);

    assert.equal(first.response.statusCode, 422);
    assert.equal(second.replayed, true);
    assert.deepEqual(first.response, second.response);

    const account = await getAccount();

    assert.equal(account.balance, 100);
    assert.equal(account.version, 0);
});

after(async () => {
    await pool.end();
});
