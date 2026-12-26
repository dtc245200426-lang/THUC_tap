import {
    connectRabbitMQ,
    setupTopology,
    EMAIL_QUEUE
} from "./connection";

import { OrderCreatedEvent } from "./order-event";

async function main(): Promise<void> {
    const connection = await connectRabbitMQ();
    const channel = await connection.createChannel();

    await setupTopology(channel);
    await channel.prefetch(1);

    console.log("=== EMAIL WORKER ===");
    console.log("Waiting for messages...");

    await channel.consume(EMAIL_QUEUE, async (message) => {
        if (!message) {
            return;
        }

        try {
            const event: OrderCreatedEvent =
                JSON.parse(message.content.toString());

            console.log("Order ID:", event.orderId);
            console.log("Customer:", event.customerEmail);
            console.log("Total:", event.totalAmount, "VND");

            await new Promise(resolve =>
                setTimeout(resolve, 1500)
            );

            console.log("Invoice generated (simulation)");
            console.log("Email sent (simulation)");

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
