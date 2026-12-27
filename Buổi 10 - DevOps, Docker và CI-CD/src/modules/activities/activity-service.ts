import { z } from "zod";
import { AppError } from "../../shared/app-error";
import type { ActivityRepository } from "./activity-repository";

export class ActivityService {

    constructor(
        private readonly repository: ActivityRepository
    ) {}

    async list(
        userId: string,
        projectId: string,
        taskId: string
    ) {
        const validProjectId = z.uuid().parse(projectId);
        const validTaskId = z.uuid().parse(taskId);

        const activities = await this.repository.list(
            validProjectId,
            validTaskId,
            userId
        );

        if (activities === null) {
            throw new AppError(
                404,
                "NOT_FOUND",
                "Task not found"
            );
        }

        return activities;
    }
}
