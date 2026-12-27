import { readdir, readFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { createHash } from "node:crypto";
import { pool } from "./connection";

async function migrate(): Promise<void> {
    const directory = resolve(process.cwd(), "migrations");

    const files = (await readdir(directory))
        .filter(file => /^V\d+__.+\.sql$/.test(file))
        .sort((a, b) =>
            Number(a.match(/^V(\d+)/)![1]) -
            Number(b.match(/^V(\d+)/)![1])
        );

    if (files.length === 0) {
        throw new Error("No migration files found");
    }

    const versions = files.map(
        file => file.match(/^V(\d+)/)![1]
    );

    if (new Set(versions).size !== versions.length) {
        throw new Error("Duplicate migration version");
    }

    const client = await pool.connect();

    let locked = false;

    try {
        await client.query(
            "SELECT pg_advisory_lock(108402610)"
        );

        locked = true;

        await client.query(`
            CREATE TABLE IF NOT EXISTS schema_migrations (
                version VARCHAR(150) PRIMARY KEY,
                checksum VARCHAR(64) NOT NULL,
                applied_at TIMESTAMPTZ NOT NULL
                    DEFAULT CURRENT_TIMESTAMP
            )
        `);

        const result = await client.query(
            "SELECT version, checksum FROM schema_migrations"
        );

        const applied = new Map<string, string>(
            result.rows.map(row => [
                row.version,
                row.checksum
            ])
        );

        for (const version of applied.keys()) {
            if (!files.includes(version)) {
                throw new Error(
                    "Applied migration file missing: " + version
                );
            }
        }

        for (const file of files) {

            const sql = (
                await readFile(join(directory, file), "utf8")
            )
                .replace(/^\uFEFF/, "")
                .replace(/\r\n/g, "\n");

            const checksum = createHash("sha256")
                .update(sql)
                .digest("hex");

            if (applied.has(file)) {

                if (applied.get(file) !== checksum) {
                    throw new Error(
                        "Migration checksum mismatch: " + file
                    );
                }

                console.log("Skipped:", file);
                continue;
            }

            await client.query("BEGIN");

            try {
                await client.query(sql);

                await client.query(
                    `INSERT INTO schema_migrations
                    (version, checksum)
                    VALUES ($1, $2)`,
                    [file, checksum]
                );

                await client.query("COMMIT");

                console.log("Applied:", file);

            } catch (error) {
                await client.query("ROLLBACK");
                throw error;
            }
        }

        console.log("DATABASE MIGRATION COMPLETED");

    } finally {
        try {
            if (locked) {
                await client.query(
                    "SELECT pg_advisory_unlock(108402610)"
                );
            }
        } finally {
            client.release();
        }
    }
}

migrate()
    .catch(error => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => pool.end());
