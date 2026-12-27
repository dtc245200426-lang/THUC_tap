import type {
    ConfirmChannel,
    ConsumeMessage
} from "amqplib";

import {
    RabbitTopology
} from "./rabbitmq-topology";

import {
    publishConfirmed
} from "./publisher-confirm";

import {
    notificationEventSchema
} from "./notification-event";

import {
    deliverNotification
} from "../modules/notifications/notification-delivery-service";

const MAX_RETRIES = 3;

export async function handleNotification(
    channel: ConfirmChannel,
    message: ConsumeMessage
): Promise<void> {

    let raw: unknown;

    try {
        raw = JSON.parse(
            message.content.toString("utf8")
        );
    } catch {
        channel.nack(message, false, false);

        console.warn("INVALID JSON - MESSAGE TO DLQ");

        return;
    }

    const parsed =
        notificationEventSchema.safeParse(raw);

    if (!parsed.success) {

        channel.nack(message, false, false);

        console.warn("INVALID EVENT - MESSAGE TO DLQ");

        return;
    }

    const event = parsed.data;

    const header =
        message.properties.headers?.["x-retry-count"];

    const retries =
        typeof header === "number" &&
        Number.isInteger(header) &&
        header >= 0
            ? header
            : 0;

    try {
        const result = await deliverNotification(
            event.eventId
        );

        console.log(
            `NOTIFICATION ${result}: ${event.eventId}`
        );

    } catch {

        if (retries >= MAX_RETRIES) {

            channel.nack(message, false, false);

            console.error(
                `NOTIFICATION TO DLQ: ${event.eventId}`
            );

            return;
        }

        await publishConfirmed(
            channel,
            RabbitTopology.retryExchange,
            RabbitTopology.retryRoutingKey,
            event.eventId,
            event,
            {
                "x-retry-count": retries + 1
            }
        );

        channel.ack(message);

        console.warn(
            `NOTIFICATION RETRY: ${retries + 1}`
        );

        return;
    }

    channel.ack(message);

    console.log(`MESSAGE ACK: ${event.eventId}`);
}
