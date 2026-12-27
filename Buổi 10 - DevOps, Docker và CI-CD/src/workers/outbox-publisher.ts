import { setTimeout as sleep } from "node:timers/promises";

import { pool } from "../database/connection";
import { connectRabbitMQ } from "../message-queue/rabbitmq-connection";
import { setupTopology } from "../message-queue/rabbitmq-topology";

import {
    publishNextEvent
} from "./outbox-publisher-service";

let stopping = false;

process.once("SIGINT", () => {
    stopping = true;
});

process.once("SIGTERM", () => {
    stopping = true;
});

async function main() {

    console.log("=== OUTBOX PUBLISHER ===");

    while (!stopping) {

        try {
            const connection = await connectRabbitMQ();

            try {
                const channel =
                    await connection.createConfirmChannel();

                channel.on("error", () => {
                    console.error("[Publisher] Channel error");
                });

                try {
                    await setupTopology(channel);

                    console.log("Waiting for outbox events...");

                    while (!stopping) {

                        const result =
                            await publishNextEvent(channel);

                        if (result === "PUBLISHED") {
                            console.log("OUTBOX EVENT PUBLISHED");
                        }

                        if (result === "IDLE") {
                            await sleep(1000);
                        }

                        if (result === "RETRY") {
                            break;
                        }
                    }

                } finally {
                    await channel.close().catch(() => {});
                }

            } finally {
                await connection.close().catch(() => {});
            }

        } catch {
            console.error("[Publisher] Reconnecting...");
        }

        if (!stopping) {
            await sleep(5000);
        }
    }
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await pool.end();
    });
