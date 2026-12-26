import { pool } from "../database/connection";

export async function withdrawAtomic(
    userId: number,
    amount: number
): Promise<boolean> {

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        throw new Error("Invalid withdrawal amount");
    }

    const result = await pool.query(
        `UPDATE accounts
         SET balance = balance - $1,
             version = version + 1
         WHERE id = $2
           AND balance >= $1`,
        [amount, userId]
    );

    return result.rowCount === 1;
}
