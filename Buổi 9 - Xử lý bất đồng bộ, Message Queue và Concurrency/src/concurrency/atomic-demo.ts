import { pool } from "../database/connection";
import { withdrawAtomic } from "./atomic-update";

async function main(): Promise<void> {

    console.log("=== ATOMIC UPDATE DEMO ===");

    await pool.query(
        "UPDATE accounts SET balance = 100, version = 0 WHERE id = 1"
    );

    const [successA, successB] = await Promise.all([
        withdrawAtomic(1, 50),
        withdrawAtomic(1, 80)
    ]);

    const result = await pool.query(
        "SELECT balance, version FROM accounts WHERE id = 1"
    );

    const { balance, version } = result.rows[0];

    const totalWithdrawn =
        (successA ? 50 : 0) +
        (successB ? 80 : 0);

    console.log("Initial balance: 100 USD");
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
        console.log("ATOMIC UPDATE TEST PASSED");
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
