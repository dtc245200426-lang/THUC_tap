import { AppError } from "../../shared/app-error";

import {
    projectIdSchema
} from "../projects/project-schemas";

import {
    createTaskSchema
} from "./task-schemas";

import type {
    TaskCreateRepository
} from "./task-create-repository";

export class TaskCreateService {

    constructor(
        private readonly repository:
            TaskCreateRepository
    ) {}

    async create(
        userId: string,
        inputProjectId: unknown,
        input: unknown
    ) {

        const projectId =
            projectIdSchema.parse(inputProjectId);

        const data =
            createTaskSchema.parse(input);

        const result =
            await this.repository.create(
                projectId,
                userId,
                data
            );

        switch (result.status) {

            case "CREATED":
                return result.task;

            case "ASSIGNEE_NOT_MEMBER":
                throw new AppError(
                    422,
                    "ASSIGNEE_NOT_MEMBER",
                    "Assignee must be a project member"
                );

            default:
                throw new AppError(
                    404,
                    "PROJECT_NOT_FOUND",
                    "Project not found"
                );
        }
    }
}
