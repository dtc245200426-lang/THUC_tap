import * as amqp from "amqplib";
import { env } from "../config/env";

export async function connectRabbitMQ() {

    const connection = await amqp.connect({
        protocol: "amqp",
        hostname: env.RABBITMQ_HOST,
        port: env.RABBITMQ_PORT,
        username: env.RABBITMQ_USER,
        password: env.RABBITMQ_PASSWORD,
        vhost: "/",
        heartbeat: 10
    });

    connection.on("error", () => {
        console.error("[RabbitMQ] Connection error");
    });

    connection.on("close", () => {
        console.info("[RabbitMQ] Connection closed");
    });

    console.info("[RabbitMQ] Connected");

    return connection;
}
