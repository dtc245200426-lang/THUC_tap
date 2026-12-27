import nodemailer from "nodemailer";
import type { SendMailOptions } from "nodemailer";

import { env } from "../../config/env";

import type {
    TaskAssignedPayload
} from "../../message-queue/notification-event";

const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: false,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000
});

export type EmailTransport = (
    message: SendMailOptions
) => Promise<{ accepted: unknown[] }>;

export function createEmailSender(
    send: EmailTransport,
    from = env.SMTP_FROM
) {
    return async (
        eventId: string,
        payload: TaskAssignedPayload
    ): Promise<void> => {

        const result = await send({
            from,
            to: payload.recipientEmail,
            messageId: `<${eventId}@task-management.local>`,
            subject: "New task assigned",

            text: [
                "You have been assigned a new task.",
                "",
                `Task: ${payload.taskTitle}`,
                `Task ID: ${payload.taskId}`,
                `Project ID: ${payload.projectId}`,
                "",
                "Please check your task management system.",
                "",
                "Task Management System"
            ].join("\n")
        });

        if (result.accepted.length === 0) {
            throw new Error("SMTP recipient not accepted");
        }

        console.log(`EMAIL SENT: ${eventId}`);
    };
}

export const sendTaskAssignedEmail =
    createEmailSender(
        (message) => transport.sendMail(message)
    );
