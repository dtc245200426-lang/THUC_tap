import { withTransaction } from "../../database/connection";

import {
    taskAssignedPayloadSchema
} from "../../message-queue/notification-event";

import {
    sendTaskAssignedEmail
} from "./email-service";

export type DeliveryResult =
    | "DELIVERED"
    | "DUPLICATE"
    | "SKIPPED";

export type DeliveryQuery = (
    sql: string,
    parameters: string[]
) => Promise<{
    rows: { payload?: unknown }[];
    rowCount: number | null;
}>;

export type DeliveryTransaction = <T>(
    operation: (query: DeliveryQuery) => Promise<T>
) => Promise<T>;

const databaseTransaction: DeliveryTransaction =
    (operation) => withTransaction(
        (client) => operation(
            (sql, parameters) =>
                client.query(sql, parameters)
        )
    );

export function createNotificationDeliveryService(
    transaction: DeliveryTransaction = databaseTransaction,
    sendEmail = sendTaskAssignedEmail
) {

    return async (
        eventId: string
    ): Promise<DeliveryResult> => {

        return transaction(
            async (query): Promise<DeliveryResult> => {

                const events = await query(
                    `SELECT payload
                     FROM notification_outbox
                     WHERE id = $1
                     AND event_type = 'TASK_ASSIGNED'
                     FOR KEY SHARE`,
                    [eventId]
                );

                const event = events.rows[0];

                if (!event) {
                    return "SKIPPED";
                }

                const payload =
                    taskAssignedPayloadSchema.parse(
                        event.payload
                    );

                const result = await query(
                    `INSERT INTO notification_deliveries
                        (event_id, delivered_at)
                     VALUES ($1, NOW())
                     ON CONFLICT (event_id) DO NOTHING
                     RETURNING event_id`,
                    [eventId]
                );

                if (result.rowCount === 0) {
                    return "DUPLICATE";
                }

                await sendEmail(
                    eventId,
                    payload
                );

                return "DELIVERED";
            }
        );
    };
}

export const deliverNotification =
    createNotificationDeliveryService();
