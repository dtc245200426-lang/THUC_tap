import test from "node:test";
import assert from "node:assert/strict";

import { TaskDeleteService } from "../src/modules/tasks/task-delete-service";
import { ActivityService } from "../src/modules/activities/activity-service";
import { AppError } from "../src/shared/app-error";

const projectId = "11111111-1111-4111-8111-111111111111";
const userId = "22222222-2222-4222-8222-222222222222";
const taskId = "33333333-3333-4333-8333-333333333333";

const hasStatus = (code: number) =>
    (error: unknown) =>
        error instanceof AppError &&
        error.statusCode === code;

test("Delete task successfully", async () => {

    const service = new TaskDeleteService({
        remove: async () => "DELETED"
    });

    await service.remove(
        userId,
        projectId,
        taskId,
        { version: "0" }
    );
});

const deleteErrors = [
    ["NOT_FOUND", 404],
    ["FORBIDDEN", 403],
    ["VERSION_CONFLICT", 409]
] as const;

for (const [result, code] of deleteErrors) {

    test(`Delete task - ${result}`, async () => {

        const service = new TaskDeleteService({
            remove: async () => result
        });

        await assert.rejects(
            () => service.remove(
                userId,
                projectId,
                taskId,
                { version: "0" }
            ),
            hasStatus(code)
        );
    });
}

test("Reject invalid delete version", async () => {

    const service = new TaskDeleteService({
        remove: async () => "DELETED"
    });

    await assert.rejects(
        () => service.remove(
            userId,
            projectId,
            taskId,
            { version: "-1" }
        ),
        { name: "ZodError" }
    );
});

test("List activity logs successfully", async () => {

    const service = new ActivityService({
        list: async () => [{
            id: "1",
            taskId,
            actorId: userId,
            actorName: "Test User",
            action: "STATUS_CHANGED",
            oldStatus: "TODO",
            newStatus: "DONE",
            createdAt: new Date()
        }]
    });

    const result = await service.list(
        userId,
        projectId,
        taskId
    );

    assert.equal(result.length, 1);
    assert.equal(result[0].newStatus, "DONE");
});

test("Reject inaccessible activity logs", async () => {

    const service = new ActivityService({
        list: async () => null
    });

    await assert.rejects(
        () => service.list(
            userId,
            projectId,
            taskId
        ),
        hasStatus(404)
    );
});
