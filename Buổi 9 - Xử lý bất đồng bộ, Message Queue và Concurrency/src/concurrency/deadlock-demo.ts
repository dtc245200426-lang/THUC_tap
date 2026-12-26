import type { PoolClient } from "pg";
import { pool } from "../database/connection";

async function lockAndFinish(
    client: PoolClient,
    accountId: number
): Promise<string> {
    try {
        await client.query(
            "SELECT id FROM accounts WHERE id = $1 FOR UPDATE",
            [accountId]
        );

        await client.query("COMMIT");
        return "COMMITTED";

    } catch (error) {
        await client.query("ROLLBACK");

        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "40P01"
        ) {
            return "DEADLOCK DETECTED (40P01)";
        }

        throw error;
    }
}

async function main(): Promise<void> {
    console.log("=== DEADLOCK DEMO ===");

    const a = await pool.connect();

    try {
        const b = await pool.connect();

        try {
            await a.query("BEGIN");
            await b.query("BEGIN");

            await a.query("SET LOCAL lock_timeout = '10s'");
            await b.query("SET LOCAL lock_timeout = '10s'");

            await a.query(
                "SELECT id FROM accounts WHERE id = 1 FOR UPDATE"
            );

            console.log("Transaction A locked Account 1");

            await b.query(
                "SELECT id FROM accounts WHERE id = 2 FOR UPDATE"
            );

            console.log("Transaction B locked Account 2");

            const results = await Promise.allSettled([
                lockAndFinish(a, 2),
                lockAndFinish(b, 1)
            ]);

            const outcomes = results.map(result => {
                if (result.status === "rejected") {
                    throw result.reason;
                }
                return result.value;
            });

            console.log("Transaction A:", outcomes[0]);
            console.log("Transaction B:", outcomes[1]);

            if (
                outcomes.includes("COMMITTED") &&
                outcomes.includes("DEADLOCK DETECTED (40P01)")
            ) {
                console.log("DEADLOCK TEST PASSED");
            } else {
                throw new Error("Expected deadlock was not detected");
            }

        } finally {
            await Promise.allSettled([
                a.query("ROLLBACK"),
                b.query("ROLLBACK")
            ]);
            b.release();
        }
    } finally {
        a.release();
    }
}

main()
    .catch(error => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => pool.end());
