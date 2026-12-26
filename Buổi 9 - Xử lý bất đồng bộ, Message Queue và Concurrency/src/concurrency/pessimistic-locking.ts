import { pool } from "../database/connection";

export async function withdrawPessimistic(
    userId: number,
    amount: number
): Promise<boolean> {

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        throw new Error("Invalid withdrawal amount");
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const result = await client.query(
            "SELECT balance FROM accounts WHERE id = $1 FOR UPDATE",
            [userId]
        );

        if (result.rows.length === 0) {
            await client.query("ROLLBACK");
            return false;
        }

        const balance = result.rows[0].balance;

        if (balance < amount) {
            await client.query("ROLLBACK");
            return false;
        }

        await client.query(
            "UPDATE accounts SET balance = balance - $1, version = version + 1 WHERE id = $2",
            [amount, userId]
        );

        await client.query("COMMIT");

        return true;

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}
