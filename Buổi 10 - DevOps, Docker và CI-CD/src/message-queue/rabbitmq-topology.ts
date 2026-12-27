import type { Channel } from "amqplib";

export const RabbitTopology = {
    exchange: "task.events",
    routingKey: "task.assigned",

    queue: "task.notifications",

    retryExchange: "task.events.retry",
    retryRoutingKey: "task.assigned.retry",
    retryQueue: "task.notifications.retry",

    deadExchange: "task.events.dlx",
    deadRoutingKey: "task.assigned.dead",
    deadQueue: "task.notifications.dead"
} as const;

export async function setupTopology(
    channel: Channel
): Promise<void> {

    const t = RabbitTopology;

    await channel.assertExchange(
        t.exchange,
        "direct",
        { durable: true }
    );

    await channel.assertExchange(
        t.retryExchange,
        "direct",
        { durable: true }
    );

    await channel.assertExchange(
        t.deadExchange,
        "direct",
        { durable: true }
    );

    await channel.assertQueue(t.queue, {
        durable: true,
        deadLetterExchange: t.deadExchange,
        deadLetterRoutingKey: t.deadRoutingKey
    });

    await channel.assertQueue(t.retryQueue, {
        durable: true,
        messageTtl: 5000,
        deadLetterExchange: t.exchange,
        deadLetterRoutingKey: t.routingKey
    });

    await channel.assertQueue(t.deadQueue, {
        durable: true
    });

    await channel.bindQueue(
        t.queue,
        t.exchange,
        t.routingKey
    );

    await channel.bindQueue(
        t.retryQueue,
        t.retryExchange,
        t.retryRoutingKey
    );

    await channel.bindQueue(
        t.deadQueue,
        t.deadExchange,
        t.deadRoutingKey
    );

    console.info("[RabbitMQ] Topology ready");
}
