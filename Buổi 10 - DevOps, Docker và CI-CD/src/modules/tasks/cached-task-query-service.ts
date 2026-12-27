import type { TaskQueryRepository } from "./task-query-repository";

import { z } from "zod";
import { TaskQueryService } from "./task-query-service";
import { listTasksSchema } from "./task-schemas";
import type { TaskRecord } from "./task-types";

import { getOrLoad } from "../../cache/cache-aside";
import { CacheScope } from "../../cache/cache-scope";

import {
    getProjectMembership,
    canReadTask
} from "../../cache/cache-authorization";

function restoreDates(task: TaskRecord): TaskRecord {
    return {
        ...task,
        createdAt: new Date(task.createdAt),
        updatedAt: new Date(task.updatedAt),
        dueAt: task.dueAt
            ? new Date(task.dueAt)
            : null
    };
}

export class CachedTaskQueryService
    extends TaskQueryService {

    constructor(
        repository: TaskQueryRepository,
        private readonly cache = {
            getOrLoad,
            getProjectMembership,
            canReadTask
        }
    ) {
        super(repository);
    }


    override async list(
        ...args: Parameters<TaskQueryService["list"]>
    ) {
        const [userId, inputProjectId, query] = args;

        const projectId =
            z.uuid().parse(inputProjectId);

        const filters =
            listTasksSchema.parse(query);

        const role = await this.cache.getProjectMembership(
            projectId,
            userId
        );

        if (!role) {
            return super.list(...args);
        }

        const page = await this.cache.getOrLoad(
            CacheScope.tasks(projectId),
            JSON.stringify([
                "list",
                userId,
                role,
                filters
            ]),
            () => super.list(...args)
        );

        return {
            ...page,
            items: page.items.map(restoreDates)
        };
    }

    override async get(
        ...args: Parameters<TaskQueryService["get"]>
    ) {
        const [
            userId,
            inputProjectId,
            inputTaskId
        ] = args;

        const projectId =
            z.uuid().parse(inputProjectId);

        const taskId =
            z.uuid().parse(inputTaskId);

        const allowed = await this.cache.canReadTask(
            projectId,
            taskId,
            userId
        );

        if (!allowed) {
            return super.get(...args);
        }

        const task = await this.cache.getOrLoad(
            CacheScope.tasks(projectId),
            JSON.stringify([
                "detail",
                userId,
                taskId
            ]),
            () => super.get(...args)
        );

        return restoreDates(task);
    }
}

