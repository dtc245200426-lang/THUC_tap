import { createHash, randomUUID } from "node:crypto";
import { env } from "../config/env";
import { getRedisClient } from "./redis-client";

const PREFIX = "buoi10";
const TTL = env.CACHE_TTL_SECONDS;
const GENERATION_TTL = Math.max(3600, TTL * 2);

async function getGeneration(scope: string): Promise<string> {
    const redis = await getRedisClient();

    const key = `${PREFIX}:generation:${scope}`;

    const current = await redis.get(key);

    if (current) {
        return current;
    }

    const generation = randomUUID();

    const result = await redis.set(key, generation, {
        NX: true,
        EX: GENERATION_TTL
    });

    if (result === "OK") {
        return generation;
    }

    const existing = await redis.get(key);

    if (!existing) {
        throw new Error("Cache generation unavailable");
    }

    return existing;
}

export async function getOrLoad<T>(
    scope: string,
    descriptor: string,
    loader: () => Promise<T>
): Promise<T> {

    let cacheKey: string | undefined;

    try {
        const generation = await getGeneration(scope);

        const hash = createHash("sha256")
            .update(descriptor)
            .digest("hex");

        cacheKey =
            `${PREFIX}:cache:${scope}:${generation}:${hash}`;

        const redis = await getRedisClient();

        const cached = await redis.get(cacheKey);

        if (cached !== null) {
            const value = JSON.parse(cached) as T;

            console.info(`CACHE HIT: ${scope}`);

            return value;
        }

        console.info(`CACHE MISS: ${scope}`);

    } catch {
        cacheKey = undefined;

        console.warn(`CACHE BYPASS: ${scope}`);
    }

    const data = await loader();

    if (cacheKey && data !== null && data !== undefined) {
        try {
            const redis = await getRedisClient();

            await redis.setEx(
                cacheKey,
                TTL,
                JSON.stringify(data)
            );

            console.info(`CACHE SET: ${scope}`);

        } catch {
            console.warn(`CACHE SET FAILED: ${scope}`);
        }
    }

    return data;
}

export async function invalidateCache(
    scope: string
): Promise<boolean> {

    try {
        const redis = await getRedisClient();

        await redis.set(
            `${PREFIX}:generation:${scope}`,
            randomUUID(),
            { EX: GENERATION_TTL }
        );

        console.info(`CACHE INVALIDATED: ${scope}`);

        return true;

    } catch {
        console.warn(`CACHE INVALIDATION FAILED: ${scope}`);

        return false;
    }
}
