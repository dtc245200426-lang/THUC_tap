import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pool } from "./connection";

async function migrate(): Promise<void> {
    const client = await pool.connect();

    try {
        await client.query(`
            CREATE TABLE IF NOT EXISTS schema_migrations (
                version VARCHAR(255) PRIMARY KEY,
                applied_at TIMESTAMP NOT NULL
                    DEFAULT CURRENT_TIMESTAMP
            )
        `);

        const directory = join(process.cwd(), "migrations");

        const files = readdirSync(directory)
            .filter(file => /^V\d+__.*\.sql$/.test(file))
            .sort((a, b) => {
                return Number(a.match(/^V(\d+)/)![1])
                    - Number(b.match(/^V(\d+)/)![1]);
            });

        for (const file of files) {
            const result = await client.query(
                "SELECT version FROM schema_migrations WHERE version = $1",
                [file]
            );

            if (result.rowCount) {
                console.log(`Skipped: ${file}`);
                continue;
            }

            const sql = readFileSync(
                join(directory, file),
                "utf8"
            );

            await client.query("BEGIN");

            try {
                await client.query(sql);

                await client.query(
                    "INSERT INTO schema_migrations (version) VALUES ($1)",
                    [file]
                );

                await client.query("COMMIT");

                console.log(`Applied: ${file}`);
            } catch (error) {
                await client.query("ROLLBACK");
                throw error;
            }
        }
    } finally {
        client.release();
    }
}

migrate()
    .catch(error => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await pool.end();
    });
