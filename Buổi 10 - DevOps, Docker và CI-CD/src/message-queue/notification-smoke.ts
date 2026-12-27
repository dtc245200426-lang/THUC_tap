import { randomUUID } from "node:crypto";
import { pool } from "../database/connection";
import { connectRabbitMQ } from "./rabbitmq-connection";

import {
    RabbitTopology,
    setupTopology
} from "./rabbitmq-topology";

import {
    publishConfirmed
} from "./publisher-confirm";

async function main() {

    const mode = process.argv[2];

    if (mode !== "duplicate" && mode !== "invalid") {
        throw new Error(
            "Use duplicate or invalid mode"
        );
    }

    const connection = await connectRabbitMQ();

    try {
        const channel =
            await connection.createConfirmChannel();

        try {
            await setupTopology(channel);

            if (mode === "duplicate") {

                const result = await pool.query(
                    `SELECT o.id, o.event_type,
                            o.payload, o.created_at
                     FROM notification_outbox o
                     JOIN notification_deliveries d
                       ON d.event_id = o.id
                     ORDER BY d.delivered_at DESC
                     LIMIT 1`
                );

                const event = result.rows[0];

                if (!event) {
                    throw new Error(
                        "No delivered notification found"
                    );
                }

                await publishConfirmed(
                    channel,
                    RabbitTopology.exchange,
                    RabbitTopology.routingKey,
                    event.id,
                    {
                        eventId: event.id,
                        eventType: event.event_type,
                        createdAt: event.created_at,
                        payload: event.payload
                    }
                );

                console.log(
                    `DUPLICATE MESSAGE PUBLISHED: ${event.id}`
                );

            } else {

                const eventId = randomUUID();

                await publishConfirmed(
                    channel,
                    RabbitTopology.exchange,
                    RabbitTopology.routingKey,
                    eventId,
                    {
                        eventId,
                        eventType: "INVALID_TEST"
                    }
                );

                console.log(
                    `INVALID MESSAGE PUBLISHED: ${eventId}`
                );
            }

        } finally {
            await channel.close();
        }

    } finally {
        await connection.close();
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
