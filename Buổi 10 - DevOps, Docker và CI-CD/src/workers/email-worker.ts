import { setTimeout as sleep } from "node:timers/promises";

import { pool } from "../database/connection";

import {
    connectRabbitMQ
} from "../message-queue/rabbitmq-connection";

import {
    RabbitTopology,
    setupTopology
} from "../message-queue/rabbitmq-topology";

import {
    handleNotification
} from "../message-queue/notification-handler";

let stopping = false;

process.once("SIGINT", () => {
    stopping = true;
});

process.once("SIGTERM", () => {
    stopping = true;
});

async function main() {

    console.log("=== EMAIL NOTIFICATION WORKER ===");

    while (!stopping) {

        try {
            const connection = await connectRabbitMQ();

            let closed = false;

            connection.on("close", () => {
                closed = true;
            });

            try {
                const channel =
                    await connection.createConfirmChannel();

                channel.on("error", () => {
                    console.error("[Email Worker] Channel error");
                });

                channel.on("close", () => {
                    closed = true;
                });

                let inFlight: Promise<void> | undefined;

                try {
                    await setupTopology(channel);

                    await channel.prefetch(1);

                    const consumer = await channel.consume(
                        RabbitTopology.queue,

                        (message) => {

                            if (!message) {
                                closed = true;
                                return;
                            }

                            inFlight = handleNotification(
                                channel,
                                message
                            ).catch(async () => {

                                console.error(
                                    "Processing failed - reconnecting"
                                );

                                await channel.close()
                                    .catch(() => {});
                            });
                        },

                        {
                            noAck: false
                        }
                    );

                    console.log("Waiting for notification events...");

                    while (!stopping && !closed) {
                        await sleep(500);
                    }

                    if (!closed) {
                        await channel.cancel(
                            consumer.consumerTag
                        ).catch(() => {});
                    }

                    await inFlight;

                } finally {
                    await channel.close().catch(() => {});
                }

            } finally {
                await connection.close().catch(() => {});
            }

        } catch {
            console.error("[Email Worker] Reconnecting...");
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
