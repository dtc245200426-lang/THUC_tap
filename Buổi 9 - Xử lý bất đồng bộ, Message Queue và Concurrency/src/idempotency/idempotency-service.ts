import { pool } from "../database/connection";

export interface PaymentResponse {
    statusCode: number;
    body: {
        code: string;
        balance?: number;
    };
}

export interface PaymentResult {
    response: PaymentResponse;
    replayed: boolean;
}

export async function processPayment(
    key: string,
    accountId: number,
    amount: number
): Promise<PaymentResult> {

    if (
        !key.trim() ||
        key.length > 100 ||
        !Number.isInteger(accountId) ||
        accountId <= 0 ||
        !Number.isInteger(amount) ||
        amount <= 0 ||
        amount > 2147483647
    ) {
        throw new Error("Invalid payment request");
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const lock = await client.query(
            "SELECT pg_try_advisory_xact_lock(hashtextextended($1::text, 0)) AS acquired",
            [key]
        );

        if (!lock.rows[0].acquired) {
            await client.query("ROLLBACK");

            return {
                response: {
                    statusCode: 409,
                    body: { code: "REQUEST_PROCESSING" }
                },
                replayed: false
            };
        }

        const existing = await client.query(
            "SELECT * FROM idempotency_keys WHERE idempotency_key = $1",
            [key]
        );

        if (existing.rows.length > 0) {
            const record = existing.rows[0];

            await client.query("COMMIT");

            if (
                record.account_id !== accountId ||
                record.amount !== amount
            ) {
                return {
                    response: {
                        statusCode: 409,
                        body: { code: "KEY_PAYLOAD_MISMATCH" }
                    },
                    replayed: false
                };
            }

            if (record.status === "COMPLETED") {
                return {
                    response: record.response,
                    replayed: true
                };
            }

            return {
                response: {
                    statusCode: 409,
                    body: { code: "REQUEST_PROCESSING" }
                },
                replayed: false
            };
        }

        await client.query(
            `INSERT INTO idempotency_keys
             (idempotency_key, account_id, amount, status)
             VALUES ($1, $2, $3, 'PROCESSING')`,
            [key, accountId, amount]
        );

        const updated = await client.query(
            `UPDATE accounts
             SET balance = balance - $1,
                 version = version + 1
             WHERE id = $2
               AND balance >= $1
             RETURNING balance`,
            [amount, accountId]
        );

        let response: PaymentResponse;

        if (updated.rowCount === 1) {
            response = {
                statusCode: 200,
                body: {
                    code: "PAYMENT_SUCCESS",
                    balance: updated.rows[0].balance
                }
            };
        } else {
            response = {
                statusCode: 422,
                body: {
                    code: "INSUFFICIENT_FUNDS_OR_ACCOUNT_NOT_FOUND"
                }
            };
        }

        await client.query(
            `UPDATE idempotency_keys
             SET status = 'COMPLETED',
                 response = $1::jsonb
             WHERE idempotency_key = $2`,
            [JSON.stringify(response), key]
        );

        await client.query("COMMIT");

        return {
            response,
            replayed: false
        };

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}
