import { pool } from "../database/connection";

async function main(): Promise<void> {
    console.log("=== RACE CONDITION DEMO ===");

    await pool.query(
        "UPDATE accounts SET balance = 100, version = 0 WHERE id = 1"
    );

    const clientA = await pool.connect();

    try {
        const clientB = await pool.connect();

        try {
            const amountA = 50;
            const amountB = 80;

            console.log("Initial balance: 100 USD");

            const [resultA, resultB] = await Promise.all([
                clientA.query(
                    "SELECT balance FROM accounts WHERE id = 1"
                ),
                clientB.query(
                    "SELECT balance FROM accounts WHERE id = 1"
                )
            ]);

            const balanceA = resultA.rows[0].balance;
            const balanceB = resultB.rows[0].balance;

            console.log("Transaction A reads:", balanceA);
            console.log("Transaction B reads:", balanceB);

            let successA = false;
            let successB = false;

            if (balanceA >= amountA) {
                await clientA.query(
                    "UPDATE accounts SET balance = $1 WHERE id = 1",
                    [balanceA - amountA]
                );

                successA = true;
                console.log("Transaction A withdraws 50 USD");
            }

            if (balanceB >= amountB) {
                await clientB.query(
                    "UPDATE accounts SET balance = $1 WHERE id = 1",
                    [balanceB - amountB]
                );

                successB = true;
                console.log("Transaction B withdraws 80 USD");
            }

            const result = await clientA.query(
                "SELECT balance FROM accounts WHERE id = 1"
            );

            const finalBalance = result.rows[0].balance;

            const totalWithdrawn =
                (successA ? amountA : 0) +
                (successB ? amountB : 0);

            console.log("\n=== RESULT ===");
            console.log("Transaction A:", successA);
            console.log("Transaction B:", successB);
            console.log("Total withdrawn:", totalWithdrawn, "USD");
            console.log("Final balance:", finalBalance, "USD");

            console.log(
                "Lost update:",
                totalWithdrawn + finalBalance - 100,
                "USD"
            );

            if (totalWithdrawn > 100) {
                console.log("RACE CONDITION DETECTED");
            }
        } finally {
            clientB.release();
        }
    } finally {
        clientA.release();
    }
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => pool.end());
