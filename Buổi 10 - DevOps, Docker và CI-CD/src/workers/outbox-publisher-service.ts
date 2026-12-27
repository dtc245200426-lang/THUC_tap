import type { ConfirmChannel } from "amqplib";
import { withTransaction } from "../database/connection";
import { RabbitTopology } from "../message-queue/rabbitmq-topology";
import { publishConfirmed } from "../message-queue/publisher-confirm";

interface OutboxRecord {
    id: string;
    event_type: string;
    payload: unknown;
    attempts: number;
    created_at: Date;
}

export type PublishResult =
    | "IDLE"
    | "PUBLISHED"
    | "RETRY";

export async function publishNextEvent(
    channel: ConfirmChannel
): Promise<PublishResult> {

    return withTransaction(
        async (client): Promise<PublishResult> => {

            const result = await client.query<OutboxRecord>(
                `
                SELECT
                    id,
                    event_type,
                    payload,
                    attempts,
                    created_at
                FROM notification_outbox
                WHERE published_at IS NULL
                AND next_attempt_at <= NOW()
                ORDER BY created_at, id
                LIMIT 1
                FOR UPDATE SKIP LOCKED
                `
            );

            const event = result.rows[0];

            if (!event) {
                return "IDLE";
            }

            try {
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

            } catch {
                const delay = Math.min(
                    300,
                    2 ** Math.min(event.attempts + 1, 9)
                );

                await client.query(
                    `
                    UPDATE notification_outbox
                    SET attempts = attempts + 1,
                        next_attempt_at =
                            NOW() + ($2::integer * INTERVAL '1 second')
                    WHERE id = $1
                    `,
                    [event.id, delay]
                );

                console.warn(
                    `OUTBOX RETRY: ${event.id}, delay=${delay}s`
                );

                return "RETRY";
            }

            await client.query(
                `
                UPDATE notification_outbox
                SET published_at = NOW()
                WHERE id = $1
                `,
                [event.id]
            );

            return "PUBLISHED";
        }
    );
}
