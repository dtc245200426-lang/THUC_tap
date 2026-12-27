import test from "node:test";
import assert from "node:assert/strict";

import { CachedProjectService } from "../src/modules/projects/cached-project-service";
import { CachedTaskQueryService } from "../src/modules/tasks/cached-task-query-service";

import type {
    ProjectRecord,
    ProjectRepository
} from "../src/modules/projects/project-repository";

import type {
    TaskRecord
} from "../src/modules/tasks/task-types";

import { AppError } from "../src/shared/app-error";

const projectId = "11111111-1111-4111-8111-111111111111";
const userId = "22222222-2222-4222-8222-222222222222";
const taskId = "33333333-3333-4333-8333-333333333333";

const project: ProjectRecord = {
    id: projectId,
    name: "Cache Test",
    description: "",
    createdBy: userId,
    memberRole: "OWNER",
    createdAt: new Date(),
    updatedAt: new Date()
};

const task: TaskRecord = {
    id: taskId,
    projectId,
    title: "Cache Task",
    description: "",
    status: "TODO",
    assigneeId: null,
    createdBy: userId,
    dueAt: new Date(),
    version: 0,
    createdAt: new Date(),
    updatedAt: new Date()
};

function mockCache() {

    const storage = new Map<string, string>();

    return async function getOrLoad<T>(
        scope: string,
        descriptor: string,
        loader: () => Promise<T>
    ): Promise<T> {

        const key = `${scope}:${descriptor}`;
        const cached = storage.get(key);

        if (cached !== undefined) {
            return JSON.parse(cached) as T;
        }

        const data = await loader();

        storage.set(key, JSON.stringify(data));

        return data;
    };
}

function projectRepo(
    overrides: Partial<ProjectRepository> = {}
): ProjectRepository {
    return {
        create: async () => project,
        listForUser: async () => [project],
        findForMember: async () => project,
        update: async () => project,
        remove: async () => true,
        ...overrides
    };
}

test("Project cache - List HIT and MISS", async () => {

    let queries = 0;

    const service = new CachedProjectService(
        projectRepo({
            listForUser: async () => {
                queries++;
                return [project];
            }
        }),
        {
            getOrLoad: mockCache(),
            getProjectMembership: async () => "OWNER",
            getMembershipSnapshot: async () => "snapshot-1"
        }
    );

    await service.list(userId);

    const result = await service.list(userId);

    assert.equal(queries, 1);
    assert.equal(result.length, 1);
    assert.ok(result[0].createdAt instanceof Date);
});

test("Project cache - Membership snapshot change", async () => {

    let queries = 0;
    let snapshot = "snapshot-1";

    const service = new CachedProjectService(
        projectRepo({
            listForUser: async () => {
                queries++;
                return [project];
            }
        }),
        {
            getOrLoad: mockCache(),
            getProjectMembership: async () => "OWNER",
            getMembershipSnapshot: async () => snapshot
        }
    );

    await service.list(userId);

    snapshot = "snapshot-2";

    await service.list(userId);

    assert.equal(queries, 2);
});

test("Project cache - Detail HIT and MISS", async () => {

    let queries = 0;

    const service = new CachedProjectService(
        projectRepo({
            findForMember: async () => {
                queries++;
                return project;
            }
        }),
        {
            getOrLoad: mockCache(),
            getProjectMembership: async () => "OWNER",
            getMembershipSnapshot: async () => ""
        }
    );

    await service.get(userId, projectId);

    const result = await service.get(
        userId, projectId
    );

    assert.equal(queries, 1);
    assert.equal(result.id, projectId);
    assert.ok(result.updatedAt instanceof Date);
});

test("Project cache - Reject unauthorized access", async () => {

    const service = new CachedProjectService(
        projectRepo({
            findForMember: async () => null
        }),
        {
            getOrLoad: mockCache(),
            getProjectMembership: async () => null,
            getMembershipSnapshot: async () => ""
        }
    );

    await assert.rejects(
        () => service.get(userId, projectId),
        (error: unknown) =>
            error instanceof AppError &&
            error.statusCode === 404
    );
});

test("Task cache - List and different filters", async () => {

    let queries = 0;

    const service = new CachedTaskQueryService(
        {
            list: async () => {
                queries++;

                return {
                    items: [task],
                    total: 1,
                    page: 1,
                    limit: 20,
                    totalPages: 1
                };
            },
            find: async () => task
        },
        {
            getOrLoad: mockCache(),
            getProjectMembership: async () => "OWNER",
            canReadTask: async () => true
        }
    );

    await service.list(userId, projectId, {});

    const first = await service.list(
        userId, projectId, {}
    );

    assert.equal(queries, 1);
    assert.ok(first.items[0].dueAt instanceof Date);

    await service.list(
        userId, projectId, { status: "TODO" }
    );

    assert.equal(queries, 2);
});

test("Task cache - Detail restored from JSON", async () => {

    let queries = 0;

    const service = new CachedTaskQueryService(
        {
            list: async () => null,
            find: async () => {
                queries++;
                return task;
            }
        },
        {
            getOrLoad: mockCache(),
            getProjectMembership: async () => "OWNER",
            canReadTask: async () => true
        }
    );

    await service.get(userId, projectId, taskId);

    const result = await service.get(
        userId, projectId, taskId
    );

    assert.equal(queries, 1);
    assert.ok(result.createdAt instanceof Date);
    assert.ok(result.dueAt instanceof Date);
});

test("Task cache - Reject unauthorized list", async () => {

    const service = new CachedTaskQueryService(
        {
            list: async () => null,
            find: async () => null
        },
        {
            getOrLoad: mockCache(),
            getProjectMembership: async () => null,
            canReadTask: async () => false
        }
    );

    await assert.rejects(
        () => service.list(userId, projectId, {}),
        (error: unknown) =>
            error instanceof AppError &&
            error.statusCode === 404
    );
});

test("Task cache - Check authorization on cache HIT", async () => {

    let allowed = true;

    const service = new CachedTaskQueryService(
        {
            list: async () => null,
            find: async () => allowed ? task : null
        },
        {
            getOrLoad: mockCache(),
            getProjectMembership: async () => "OWNER",
            canReadTask: async () => allowed
        }
    );

    await service.get(userId, projectId, taskId);

    allowed = false;

    await assert.rejects(
        () => service.get(userId, projectId, taskId),
        (error: unknown) =>
            error instanceof AppError &&
            error.statusCode === 404
    );
});
