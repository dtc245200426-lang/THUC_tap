import { pool } from "../database/connection";
import { withdrawOptimistic } from "./optimistic-locking";

async function main(): Promise<void> {

    console.log("=== OPTIMISTIC LOCKING DEMO ===");

    await pool.query(
        "UPDATE accounts SET balance = 100, version = 0 WHERE id = 1"
    );

    console.log("Initial balance: 100 USD");

    const [successA, successB] = await Promise.all([
        withdrawOptimistic(1, 50),
        withdrawOptimistic(1, 80)
    ]);

    const result = await pool.query(
        "SELECT balance, version FROM accounts WHERE id = 1"
    );

    const { balance, version } = result.rows[0];

    const totalWithdrawn =
        (successA ? 50 : 0) +
        (successB ? 80 : 0);

    console.log("Transaction A:", successA);
    console.log("Transaction B:", successB);
    console.log("Total withdrawn:", totalWithdrawn, "USD");
    console.log("Final balance:", balance, "USD");
    console.log("Final version:", version);

    if (
        successA !== successB &&
        balance + totalWithdrawn === 100 &&
        version === 1
    ) {
        console.log("OPTIMISTIC LOCKING TEST PASSED");
    } else {
        throw new Error("Concurrency test failed");
    }
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => pool.end());
