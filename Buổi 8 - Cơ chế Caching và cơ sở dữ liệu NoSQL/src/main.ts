import { createClient } from "redis";

import { pool } from "./database/connection";
import { RedisCache } from "./cache/redis-cache";
import { PostgresProductRepository } from "./products/product-repository";
import { ProductService } from "./products/product-service";

async function main(): Promise<void> {
    const client = createClient({
        url: "redis://127.0.0.1:6380",
        socket: {
            connectTimeout: 5000,
            reconnectStrategy: false
        }
    });

    client.on("error", () => {
        console.error("Redis connection error");
    });

    try {
        await client.connect();

        console.log("Redis connected");

        await pool.query("SELECT 1");

        console.log("PostgreSQL connected");

        const cache = new RedisCache(client);
        const repository = new PostgresProductRepository(pool);

        const service = new ProductService(
            repository,
            cache
        );

        await cache.delete("product:1");
        await cache.delete("product:9999");

        console.log("\n=== TEST 1: CACHE MISS ===");

        console.log(
            await service.getProductDetails(1)
        );

        console.log("\n=== TEST 2: CACHE HIT ===");

        console.log(
            await service.getProductDetails(1)
        );

        console.log(
            "Product TTL:",
            await client.ttl("product:1")
        );

        console.log("\n=== TEST 3: CACHE PENETRATION ===");

        console.log(
            await service.getProductDetails(9999)
        );

        console.log(
            await service.getProductDetails(9999)
        );

        console.log(
            "Null TTL:",
            await client.ttl("product:9999")
        );

        console.log("\n=== TEST 4: SINGLE FLIGHT ===");

        await cache.delete("product:1");

        await Promise.all(
            Array.from(
                { length: 5 },
                () => service.getProductDetails(1)
            )
        );

        console.log("\n=== ALL DEMONSTRATIONS COMPLETED ===");

    } finally {
        if (client.isOpen) {
            await client.quit();
        }

        await pool.end();
    }
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
