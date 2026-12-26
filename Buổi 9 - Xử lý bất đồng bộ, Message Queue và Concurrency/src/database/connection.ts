import { Pool } from "pg";

if (process.env.PGDATABASE !== "buoi9_concurrency_db") {
    throw new Error("Please configure buoi9_concurrency_db");
}

export const pool = new Pool({
    max: 10,
    connectionTimeoutMillis: 5000
});
