import { pool } from "../database/connection";
import { withdrawPessimistic } from "./pessimistic-locking";

async function main(): Promise<void> {
    console.log("=== PESSIMISTIC LOCKING DEMO ===");

    await pool.query(
        "UPDATE accounts SET balance = 100, version = 0 WHERE id = 1"
    );

    console.log("Initial balance: 100 USD");

    const [successA, successB] = await Promise.all([
        withdrawPessimistic(1, 50),
        withdrawPessimistic(1, 80)
    ]);

    const result = await pool.query(
        "SELECT balance FROM accounts WHERE id = 1"
    );

    const balance = result.rows[0].balance;

    const totalWithdrawn =
        (successA ? 50 : 0) +
        (successB ? 80 : 0);

    console.log("Transaction A:", successA);
    console.log("Transaction B:", successB);
    console.log("Total withdrawn:", totalWithdrawn, "USD");
    console.log("Final balance:", balance, "USD");

    if (
        successA !== successB &&
        balance + totalWithdrawn === 100
    ) {
        console.log("PESSIMISTIC LOCKING TEST PASSED");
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
