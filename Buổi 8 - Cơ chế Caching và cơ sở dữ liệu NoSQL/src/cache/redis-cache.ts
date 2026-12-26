import { CacheStore } from "./cache-store";

interface RedisClientLike {
    get(key: string): Promise<unknown>;

    setEx(
        key: string,
        seconds: number,
        value: string
    ): Promise<unknown>;

    del(key: string): Promise<unknown>;
}

export class RedisCache implements CacheStore {
    constructor(
        private readonly client: RedisClientLike
    ) {}

    async get(key: string): Promise<string | null> {
        const value = await this.client.get(key);

        if (value === null || typeof value === "string") {
            return value;
        }

        throw new Error("Invalid Redis cache value");
    }

    async set(
        key: string,
        value: string,
        ttlSeconds: number
    ): Promise<void> {
        await this.client.setEx(
            key,
            ttlSeconds,
            value
        );
    }

    async delete(key: string): Promise<void> {
        await this.client.del(key);
    }
}
