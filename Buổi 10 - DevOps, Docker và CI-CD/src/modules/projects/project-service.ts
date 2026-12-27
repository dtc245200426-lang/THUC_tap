import { AppError } from "../../shared/app-error";

import {
    projectIdSchema,
    createProjectSchema,
    updateProjectSchema
} from "./project-schemas";

import type {
    ProjectRepository
} from "./project-repository";

export class ProjectService {

    constructor(
        private readonly projects: ProjectRepository
    ) {}

    async create(
        userId: string,
        input: unknown
    ) {

        const data = createProjectSchema.parse(input);

        return this.projects.create(userId, data);
    }

    async list(userId: string) {

        return this.projects.listForUser(userId);
    }

    async get(
        userId: string,
        inputId: unknown
    ) {

        const projectId =
            projectIdSchema.parse(inputId);

        const project =
            await this.projects.findForMember(
                projectId,
                userId
            );

        if (!project) {

            throw new AppError(
                404,
                "PROJECT_NOT_FOUND",
                "Project not found"
            );
        }

        return project;
    }

    private async requireOwner(
        userId: string,
        projectId: string
    ): Promise<void> {

        const project = await this.get(
            userId,
            projectId
        );

        if (project.memberRole !== "OWNER") {

            throw new AppError(
                403,
                "FORBIDDEN",
                "Project owner permission required"
            );
        }
    }

    async update(
        userId: string,
        inputId: unknown,
        input: unknown
    ) {

        const projectId =
            projectIdSchema.parse(inputId);

        const data =
            updateProjectSchema.parse(input);

        await this.requireOwner(
            userId,
            projectId
        );

        const project =
            await this.projects.update(
                projectId,
                userId,
                data
            );

        if (!project) {

            throw new AppError(
                404,
                "PROJECT_NOT_FOUND",
                "Project not found"
            );
        }

        return project;
    }

    async remove(
        userId: string,
        inputId: unknown
    ): Promise<void> {

        const projectId =
            projectIdSchema.parse(inputId);

        await this.requireOwner(
            userId,
            projectId
        );

        const removed =
            await this.projects.remove(
                projectId,
                userId
            );

        if (!removed) {

            throw new AppError(
                404,
                "PROJECT_NOT_FOUND",
                "Project not found"
            );
        }
    }
}
