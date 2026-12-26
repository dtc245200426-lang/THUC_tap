import { pool } from "../database/connection";

export async function withdrawOptimistic(
    userId: number,
    amount: number
): Promise<boolean> {

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        throw new Error("Invalid withdrawal amount");
    }

    const MAX_RETRIES = 5;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {

        const result = await pool.query(
            "SELECT balance, version FROM accounts WHERE id = $1",
            [userId]
        );

        if (result.rows.length === 0) {
            return false;
        }

        const { balance, version } = result.rows[0];

        if (balance < amount) {
            return false;
        }

        const updated = await pool.query(
            `UPDATE accounts
             SET balance = balance - $1,
                 version = version + 1
             WHERE id = $2
               AND version = $3
               AND balance >= $1`,
            [amount, userId, version]
        );

        if (updated.rowCount === 1) {
            return true;
        }

        console.log(
            "Version conflict. Retry:",
            attempt
        );
    }

    throw new Error("Maximum retries exceeded");
}
