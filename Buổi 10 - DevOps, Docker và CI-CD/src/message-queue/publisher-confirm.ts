import type {
    ConfirmChannel,
    Message
} from "amqplib";

export async function publishConfirmed(
    channel: ConfirmChannel,
    exchange: string,
    routingKey: string,
    messageId: string,
    payload: unknown,
    headers: Record<string, unknown> = {}
): Promise<void> {

    let returned = false;

    const onReturn = (message: Message) => {
        if (message.properties.messageId === messageId) {
            returned = true;
        }
    };

    channel.on("return", onReturn);

    try {
        await new Promise<void>((resolve, reject) => {

            channel.publish(
                exchange,
                routingKey,
                Buffer.from(JSON.stringify(payload)),
                {
                    persistent: true,
                    mandatory: true,
                    contentType: "application/json",
                    messageId,
                    headers,
                    timestamp: Math.floor(Date.now() / 1000)
                },
                (error) => {
                    if (error) {
                        reject(error);
                    } else if (returned) {
                        reject(new Error("Message was not routed"));
                    } else {
                        resolve();
                    }
                }
            );
        });
    } finally {
        channel.removeListener("return", onReturn);
    }
}
