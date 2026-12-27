import { Pool, type PoolClient } from "pg";
import { env } from "../config/env";

export const pool = new Pool({
    host: env.DB_HOST,
    port: env.DB_PORT,
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    database: env.POSTGRES_DB,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000
});

pool.on("error", () => {
    console.error("Unexpected database connection error");
});

export async function withTransaction<T>(
    work: (client: PoolClient) => Promise<T>
): Promise<T> {

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const result = await work(client);

        await client.query("COMMIT");

        return result;

    } catch (error) {
        await client.query("ROLLBACK").catch(() => undefined);
        throw error;

    } finally {
        client.release();
    }
}
