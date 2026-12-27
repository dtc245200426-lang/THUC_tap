import test from "node:test";
import assert from "node:assert/strict";

import {
    createEmailSender
} from "../src/modules/notifications/email-service";

import {
    createNotificationDeliveryService
} from "../src/modules/notifications/notification-delivery-service";

import type {
    DeliveryTransaction,
    DeliveryQuery
} from "../src/modules/notifications/notification-delivery-service";

const eventId = "11111111-1111-4111-8111-111111111111";

const payload = {
    taskId: "22222222-2222-4222-8222-222222222222",
    projectId: "33333333-3333-4333-8333-333333333333",
    assigneeId: "44444444-4444-4444-8444-444444444444",
    recipientEmail: "member@example.test",
    taskTitle: "Notification Unit Test",
    assignedBy: "55555555-5555-4555-8555-555555555555"
};

function transactionWith(
    query: DeliveryQuery
): DeliveryTransaction {
    return (operation) => operation(query);
}

test("Email - Send successfully", async () => {

    let sent = false;

    const sender = createEmailSender(
        async (message) => {

            assert.equal(message.to, payload.recipientEmail);

            assert.equal(
                message.subject,
                "New task assigned"
            );

            assert.ok(
                String(message.text)
                    .includes(payload.taskTitle)
            );

            sent = true;

            return {
                accepted: [payload.recipientEmail]
            };
        },
        "notifications@example.test"
    );

    await sender(eventId, payload);

    assert.equal(sent, true);
});

test("Email - SMTP rejects recipient", async () => {

    const sender = createEmailSender(
        async () => ({
            accepted: []
        }),
        "notifications@example.test"
    );

    await assert.rejects(
        () => sender(eventId, payload),
        /SMTP recipient not accepted/
    );
});

test("Email - SMTP connection failure", async () => {

    const sender = createEmailSender(
        async () => {
            throw new Error("SMTP unavailable");
        },
        "notifications@example.test"
    );

    await assert.rejects(
        () => sender(eventId, payload),
        /SMTP unavailable/
    );
});

test("Notification - Deliver successfully", async () => {

    let sends = 0;

    const transaction = transactionWith(
        async (sql, parameters) => {

            assert.deepEqual(
                parameters,
                [eventId]
            );

            if (sql.includes("SELECT payload")) {
                return {
                    rows: [{ payload }],
                    rowCount: 1
                };
            }

            assert.ok(
                sql.includes("INSERT INTO notification_deliveries")
            );

            return {
                rows: [],
                rowCount: 1
            };
        }
    );

    const deliver =
        createNotificationDeliveryService(
            transaction,
            async () => { sends++; }
        );

    assert.equal(
        await deliver(eventId),
        "DELIVERED"
    );

    assert.equal(sends, 1);
});

test("Notification - Duplicate event", async () => {

    let sends = 0;

    const transaction = transactionWith(
        async (sql) => {

            if (sql.includes("SELECT payload")) {
                return {
                    rows: [{ payload }],
                    rowCount: 1
                };
            }

            return {
                rows: [],
                rowCount: 0
            };
        }
    );

    const deliver =
        createNotificationDeliveryService(
            transaction,
            async () => { sends++; }
        );

    assert.equal(
        await deliver(eventId),
        "DUPLICATE"
    );

    assert.equal(sends, 0);
});

test("Notification - Missing event", async () => {

    let sends = 0;

    const deliver =
        createNotificationDeliveryService(
            transactionWith(
                async () => ({
                    rows: [],
                    rowCount: 0
                })
            ),
            async () => { sends++; }
        );

    assert.equal(
        await deliver(eventId),
        "SKIPPED"
    );

    assert.equal(sends, 0);
});

test("Notification - Invalid payload", async () => {

    const deliver =
        createNotificationDeliveryService(
            transactionWith(
                async () => ({
                    rows: [{
                        payload: {}
                    }],
                    rowCount: 1
                })
            ),
            async () => {
                assert.fail(
                    "Invalid payload must not send email"
                );
            }
        );

    await assert.rejects(
        () => deliver(eventId),
        { name: "ZodError" }
    );
});

test("Notification - Email failure propagates", async () => {

    const transaction = transactionWith(
        async (sql) => {

            if (sql.includes("SELECT payload")) {
                return {
                    rows: [{ payload }],
                    rowCount: 1
                };
            }

            return {
                rows: [],
                rowCount: 1
            };
        }
    );

    const deliver =
        createNotificationDeliveryService(
            transaction,
            async () => {
                throw new Error("SMTP failure");
            }
        );

    await assert.rejects(
        () => deliver(eventId),
        /SMTP failure/
    );
});
