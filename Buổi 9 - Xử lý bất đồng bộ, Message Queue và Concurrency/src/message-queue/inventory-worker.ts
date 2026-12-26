import {
    connectRabbitMQ,
    setupTopology,
    INVENTORY_QUEUE
} from "./connection";

import { OrderCreatedEvent } from "./order-event";

async function main(): Promise<void> {
    const connection = await connectRabbitMQ();
    const channel = await connection.createChannel();

    await setupTopology(channel);
    await channel.prefetch(1);

    console.log("=== INVENTORY WORKER ===");
    console.log("Waiting for messages...");

    await channel.consume(INVENTORY_QUEUE, async (message) => {
        if (!message) {
            return;
        }

        try {
            const event: OrderCreatedEvent =
                JSON.parse(message.content.toString());

            console.log("Order ID:", event.orderId);
            console.log("Product ID:", event.productId);
            console.log("Quantity:", event.quantity);

            await new Promise(resolve =>
                setTimeout(resolve, 1000)
            );

            console.log("Inventory updated (simulation)");
            channel.ack(message);
            console.log("Message acknowledged");
        } catch (error) {
            console.error("Processing failed:", error);
            channel.nack(message, false, false);
        }
    });

    process.once("SIGINT", async () => {
        await channel.close();
        await connection.close();
    });
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
