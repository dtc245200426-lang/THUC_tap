import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

import {
    getOrLoad,
    invalidateCache
} from "./cache-aside";

import { closeRedisClient } from "./redis-client";

async function main() {
    const scope = `smoke-test:${randomUUID()}`;

    let databaseQueries = 0;

    const loader = async () => {
        databaseQueries++;

        return {
            id: 1,
            name: "Advanced Task Management",
            queryNumber: databaseQueries
        };
    };

    console.log("=== REDIS CACHE-ASIDE TEST ===");

    console.log("\n--- Request 1 ---");

    const first = await getOrLoad(
        scope,
        "project:1",
        loader
    );

    assert.equal(first.queryNumber, 1);

    console.log("\n--- Request 2 ---");

    const second = await getOrLoad(
        scope,
        "project:1",
        loader
    );

    assert.equal(second.queryNumber, 1);
    assert.equal(databaseQueries, 1);

    console.log("\n--- Invalidate Cache ---");

    assert.equal(
        await invalidateCache(scope),
        true
    );

    console.log("\n--- Request 3 ---");

    const third = await getOrLoad(
        scope,
        "project:1",
        loader
    );

    assert.equal(third.queryNumber, 2);
    assert.equal(databaseQueries, 2);

    console.log("\nDatabase query count:", databaseQueries);
    console.log("ALL CACHE TESTS PASSED");
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await closeRedisClient();
    });
