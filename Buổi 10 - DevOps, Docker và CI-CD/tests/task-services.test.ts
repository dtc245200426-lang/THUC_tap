import test from "node:test";
import assert from "node:assert/strict";

import { TaskCreateService } from "../src/modules/tasks/task-create-service";
import { TaskQueryService } from "../src/modules/tasks/task-query-service";
import { TaskMutationService } from "../src/modules/tasks/task-mutation-service";

import type {
    TaskRecord
} from "../src/modules/tasks/task-types";

import { AppError } from "../src/shared/app-error";

const projectId = "11111111-1111-4111-8111-111111111111";
const userId = "22222222-2222-4222-8222-222222222222";
const taskId = "33333333-3333-4333-8333-333333333333";

const task: TaskRecord = {
    id: taskId,
    projectId,
    title: "Unit Test Task",
    description: "Service layer testing",
    status: "TODO",
    assigneeId: null,
    createdBy: userId,
    dueAt: null,
    version: 0,
    createdAt: new Date(),
    updatedAt: new Date()
};

const validInput = {
    title: "Unit Test Task",
    description: "",
    assigneeId: null,
    dueAt: null
};

const hasStatus = (code: number) =>
    (error: unknown) =>
        error instanceof AppError &&
        error.statusCode === code;

test("TC01 - Create task successfully", async () => {

    const service = new TaskCreateService({
        create: async () => ({
            status: "CREATED",
            task
        })
    });

    const result = await service.create(
        userId,
        projectId,
        validInput
    );

    assert.equal(result.id, taskId);
});

test("TC02 - Reject invalid project", async () => {

    const service = new TaskCreateService({
        create: async () => ({
            status: "PROJECT_NOT_FOUND"
        })
    });

    await assert.rejects(
        () => service.create(
            userId, projectId, validInput
        ),
        hasStatus(404)
    );
});

test("TC03 - Reject assignee outside project", async () => {

    const service = new TaskCreateService({
        create: async () => ({
            status: "ASSIGNEE_NOT_MEMBER"
        })
    });

    await assert.rejects(
        () => service.create(
            userId, projectId, validInput
        ),
        hasStatus(422)
    );
});

test("TC04 - Reject empty task title", async () => {

    const service = new TaskCreateService({
        create: async () => ({
            status: "CREATED",
            task
        })
    });

    await assert.rejects(
        () => service.create(
            userId,
            projectId,
            { title: "" }
        ),
        { name: "ZodError" }
    );
});

test("TC05 - List tasks with pagination", async () => {

    const service = new TaskQueryService({
        list: async () => ({
            items: [task],
            total: 1,
            page: 1,
            limit: 20,
            totalPages: 1
        }),
        find: async () => task
    });

    const result = await service.list(
        userId, projectId, {}
    );

    assert.equal(result.items.length, 1);
    assert.equal(result.total, 1);
});

test("TC06 - Get task details", async () => {

    const service = new TaskQueryService({
        list: async () => null,
        find: async () => task
    });

    const result = await service.get(
        userId, projectId, taskId
    );

    assert.equal(result.id, taskId);
});

test("TC07 - Reject inaccessible task list", async () => {

    const service = new TaskQueryService({
        list: async () => null,
        find: async () => null
    });

    await assert.rejects(
        () => service.list(
            userId, projectId, {}
        ),
        hasStatus(404)
    );
});

test("TC08 - Reject missing task", async () => {

    const service = new TaskQueryService({
        list: async () => null,
        find: async () => null
    });

    await assert.rejects(
        () => service.get(
            userId, projectId, taskId
        ),
        hasStatus(404)
    );
});

test("TC09 - Update task successfully", async () => {

    const service = new TaskMutationService({
        mutate: async () => ({
            status: "UPDATED",
            task: {
                ...task,
                title: "Updated task",
                version: 1
            }
        })
    });

    const result = await service.update(
        userId,
        projectId,
        taskId,
        {
            title: "Updated task",
            version: 0
        }
    );

    assert.equal(result.title, "Updated task");
    assert.equal(result.version, 1);
});

test("TC10 - Change task status", async () => {

    const service = new TaskMutationService({
        mutate: async () => ({
            status: "UPDATED",
            task: {
                ...task,
                status: "DONE",
                version: 1
            }
        })
    });

    const result = await service.changeStatus(
        userId,
        projectId,
        taskId,
        {
            status: "DONE",
            version: 0
        }
    );

    assert.equal(result.status, "DONE");
});

test("TC11 - Assign task", async () => {

    const service = new TaskMutationService({
        mutate: async () => ({
            status: "UPDATED",
            task: {
                ...task,
                assigneeId: userId
            }
        })
    });

    const result = await service.assign(
        userId,
        projectId,
        taskId,
        {
            assigneeId: userId,
            version: 0
        }
    );

    assert.equal(result.assigneeId, userId);
});

const mutationErrors = [
    ["NOT_FOUND", 404],
    ["FORBIDDEN", 403],
    ["VERSION_CONFLICT", 409],
    ["ASSIGNEE_NOT_MEMBER", 422]
] as const;

for (const [status, code] of mutationErrors) {

    test(`Task mutation error - ${status}`, async () => {

        const service = new TaskMutationService({
            mutate: async () => ({ status })
        });

        await assert.rejects(
            () => service.assign(
                userId,
                projectId,
                taskId,
                {
                    assigneeId: userId,
                    version: 0
                }
            ),
            hasStatus(code)
        );
    });
}
