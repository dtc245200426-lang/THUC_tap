import { connectRabbitMQ } from "./rabbitmq-connection";

import {
    RabbitTopology,
    setupTopology
} from "./rabbitmq-topology";

async function main() {

    const connection = await connectRabbitMQ();

    try {
        const channel = await connection.createChannel();

        await setupTopology(channel);

        const queues = [
            RabbitTopology.queue,
            RabbitTopology.retryQueue,
            RabbitTopology.deadQueue
        ];

        for (const queue of queues) {

            const result = await channel.checkQueue(queue);

            console.log({
                queue: result.queue,
                messages: result.messageCount,
                consumers: result.consumerCount
            });
        }

        await channel.close();

        console.log("RABBITMQ SMOKE TEST PASSED");

    } finally {
        await connection.close();
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
