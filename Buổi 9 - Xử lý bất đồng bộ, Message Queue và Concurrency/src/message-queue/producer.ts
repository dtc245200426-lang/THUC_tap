import { randomUUID } from "node:crypto";

import {
    connectRabbitMQ,
    setupTopology,
    EXCHANGE,
    ROUTING_KEY
} from "./connection";

import { OrderCreatedEvent } from "./order-event";

async function main(): Promise<void> {
    const connection = await connectRabbitMQ();

    try {
        const channel = await connection.createConfirmChannel();

        await setupTopology(channel);

        const event: OrderCreatedEvent = {
            eventId: randomUUID(),
            eventType: "OrderCreated",
            orderId: randomUUID(),
            productId: 1,
            quantity: 2,
            customerEmail: "customer@example.com",
            totalAmount: 500000,
            createdAt: new Date().toISOString()
        };

        channel.publish(
            EXCHANGE,
            ROUTING_KEY,
            Buffer.from(JSON.stringify(event)),
            {
                persistent: true,
                contentType: "application/json",
                messageId: event.eventId
            }
        );

        await channel.waitForConfirms();

        console.log("=== ORDER PRODUCER ===");
        console.log("Order ID:", event.orderId);
        console.log("Event published successfully");
        console.log(JSON.stringify(event, null, 2));

        await channel.close();
    } finally {
        await connection.close();
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
