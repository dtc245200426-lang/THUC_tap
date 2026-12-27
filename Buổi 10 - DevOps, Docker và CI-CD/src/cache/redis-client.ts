import { createClient } from "redis";
import { env } from "../config/env";

const client = createClient({
    socket: {
        host: env.REDIS_HOST,
        port: env.REDIS_PORT,
        connectTimeout: 1000,
        reconnectStrategy: false
    },
    password: env.REDIS_PASSWORD,
    disableOfflineQueue: true
});

client.on("error", () => {
    console.warn("[Redis] Connection error");
});

let connecting: Promise<unknown> | undefined;

export async function getRedisClient() {
    if (client.isReady) {
        return client;
    }

    if (!connecting) {
        connecting = client.connect()
            .finally(() => {
                connecting = undefined;
            });
    }

    await connecting;

    return client;
}

export async function closeRedisClient(): Promise<void> {
    if (client.isReady) {
        await client.quit();
    }
}
