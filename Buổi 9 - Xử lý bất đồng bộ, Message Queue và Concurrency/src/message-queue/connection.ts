import * as amqp from "amqplib";

export const EXCHANGE = "order.events";
export const ROUTING_KEY = "order.created";
export const INVENTORY_QUEUE = "inventory.orders";
export const EMAIL_QUEUE = "email.orders";

export async function connectRabbitMQ() {
    const url = process.env.RABBITMQ_URL
        ?? "amqp://guest:guest@127.0.0.1:5673";

    return amqp.connect(url);
}

export async function setupTopology(
    channel: amqp.Channel
): Promise<void> {
    await channel.assertExchange(
        EXCHANGE, "direct", { durable: true }
    );

    await channel.assertQueue(
        INVENTORY_QUEUE, { durable: true }
    );

    await channel.assertQueue(
        EMAIL_QUEUE, { durable: true }
    );

    await channel.bindQueue(
        INVENTORY_QUEUE, EXCHANGE, ROUTING_KEY
    );

    await channel.bindQueue(
        EMAIL_QUEUE, EXCHANGE, ROUTING_KEY
    );
}
