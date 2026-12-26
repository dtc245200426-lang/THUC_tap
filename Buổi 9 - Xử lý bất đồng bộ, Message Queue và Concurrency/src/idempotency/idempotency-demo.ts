import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";
import { pool } from "../database/connection";
import { processPayment } from "./idempotency-service";

async function main(): Promise<void> {

    console.log("=== IDEMPOTENCY DEMO ===");

    await pool.query(
        "UPDATE accounts SET balance = 100, version = 0 WHERE id = 1"
    );

    const key = randomUUID();

    console.log("Initial balance: 100 USD");
    console.log("Idempotency Key:", key);

    const first = await processPayment(key, 1, 50);
    console.log("Request 1:", first);

    const second = await processPayment(key, 1, 50);
    console.log("Request 2:", second);

    const third = await processPayment(key, 1, 50);
    console.log("Request 3:", third);

    const conflict = await processPayment(key, 1, 80);
    console.log("Different payload:", conflict);

    const result = await pool.query(
        "SELECT balance, version FROM accounts WHERE id = 1"
    );

    const { balance, version } = result.rows[0];

    assert.equal(first.response.statusCode, 200);
    assert.equal(first.replayed, false);

    assert.equal(second.replayed, true);
    assert.equal(third.replayed, true);

    assert.deepEqual(first.response, second.response);
    assert.deepEqual(first.response, third.response);

    assert.equal(conflict.response.statusCode, 409);

    assert.equal(balance, 50);
    assert.equal(version, 1);

    console.log("\n=== FINAL RESULT ===");
    console.log("Final balance:", balance, "USD");
    console.log("Final version:", version);
    console.log("IDEMPOTENCY TEST PASSED");
}

main()
    .catch(error => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => pool.end());
