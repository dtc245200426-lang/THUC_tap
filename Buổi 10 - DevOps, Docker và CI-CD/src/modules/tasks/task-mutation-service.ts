import { AppError } from "../../shared/app-error";

import {
    projectIdSchema
} from "../projects/project-schemas";

import {
    taskIdSchema
} from "./task-schemas";

import {
    updateTaskSchema,
    changeTaskStatusSchema,
    assignTaskSchema
} from "./task-mutation-schemas";

import type {
    TaskMutation,
    TaskMutationRepository
} from "./task-mutation-repository";

export class TaskMutationService {

    constructor(
        private readonly repository:
            TaskMutationRepository
    ) {}

    async update(
        userId: string,
        projectId: unknown,
        taskId: unknown,
        input: unknown
    ) {

        return this.execute(
            userId,
            projectId,
            taskId,
            {
                kind: "update",
                input: updateTaskSchema.parse(input)
            }
        );
    }

    async changeStatus(
        userId: string,
        projectId: unknown,
        taskId: unknown,
        input: unknown
    ) {

        return this.execute(
            userId,
            projectId,
            taskId,
            {
                kind: "status",
                input: changeTaskStatusSchema.parse(input)
            }
        );
    }

    async assign(
        userId: string,
        projectId: unknown,
        taskId: unknown,
        input: unknown
    ) {

        return this.execute(
            userId,
            projectId,
            taskId,
            {
                kind: "assign",
                input: assignTaskSchema.parse(input)
            }
        );
    }

    private async execute(
        userId: string,
        inputProjectId: unknown,
        inputTaskId: unknown,
        operation: TaskMutation
    ) {

        const projectId =
            projectIdSchema.parse(inputProjectId);

        const taskId =
            taskIdSchema.parse(inputTaskId);

        const result =
            await this.repository.mutate(
                projectId,
                taskId,
                userId,
                operation
            );

        switch (result.status) {

            case "UPDATED":
                return result.task;

            case "FORBIDDEN":
                throw new AppError(
                    403,
                    "FORBIDDEN",
                    "Task update is not permitted"
                );

            case "VERSION_CONFLICT":
                throw new AppError(
                    409,
                    "VERSION_CONFLICT",
                    "Task was modified. Reload and retry"
                );

            case "ASSIGNEE_NOT_MEMBER":
                throw new AppError(
                    422,
                    "ASSIGNEE_NOT_MEMBER",
                    "Assignee must be a project member"
                );

            default:
                throw new AppError(
                    404,
                    "TASK_NOT_FOUND",
                    "Task not found"
                );
        }
    }
}
