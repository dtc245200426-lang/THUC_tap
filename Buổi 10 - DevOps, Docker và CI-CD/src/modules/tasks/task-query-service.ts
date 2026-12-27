import { AppError } from "../../shared/app-error";

import {
    projectIdSchema
} from "../projects/project-schemas";

import {
    taskIdSchema,
    listTasksSchema
} from "./task-schemas";

import type {
    TaskQueryRepository
} from "./task-query-repository";

export class TaskQueryService {

    constructor(
        private readonly repository:
            TaskQueryRepository
    ) {}

    async list(
        userId: string,
        inputProjectId: unknown,
        inputQuery: unknown
    ) {

        const projectId =
            projectIdSchema.parse(inputProjectId);

        const query =
            listTasksSchema.parse(inputQuery);

        const result = await this.repository.list(
            projectId,
            userId,
            query
        );

        if (!result) {
            throw new AppError(
                404,
                "PROJECT_NOT_FOUND",
                "Project not found"
            );
        }

        return result;
    }

    async get(
        userId: string,
        inputProjectId: unknown,
        inputTaskId: unknown
    ) {

        const projectId =
            projectIdSchema.parse(inputProjectId);

        const taskId =
            taskIdSchema.parse(inputTaskId);

        const task = await this.repository.find(
            projectId,
            taskId,
            userId
        );

        if (!task) {
            throw new AppError(
                404,
                "TASK_NOT_FOUND",
                "Task not found"
            );
        }

        return task;
    }
}
