import { z } from "zod";
import { AppError } from "../../shared/app-error";
import type { TaskDeleteRepository } from "./task-delete-repository";

const deleteQuerySchema = z.object({
    version: z.string()
        .regex(/^\d+$/)
        .transform(Number)
        .pipe(z.number().int().min(0).max(2147483647))
}).strict();

export class TaskDeleteService {

    constructor(
        private readonly repository: TaskDeleteRepository
    ) {}

    async remove(
        userId: string,
        projectId: string,
        taskId: string,
        query: unknown
    ): Promise<void> {

        const validProjectId = z.uuid().parse(projectId);
        const validTaskId = z.uuid().parse(taskId);

        const { version } = deleteQuerySchema.parse(query);

        const result = await this.repository.remove(
            validProjectId,
            validTaskId,
            userId,
            version
        );

        switch (result) {
            case "NOT_FOUND":
                throw new AppError(
                    404,
                    "NOT_FOUND",
                    "Task not found"
                );

            case "FORBIDDEN":
                throw new AppError(
                    403,
                    "FORBIDDEN",
                    "You cannot delete this task"
                );

            case "VERSION_CONFLICT":
                throw new AppError(
                    409,
                    "VERSION_CONFLICT",
                    "Task version has changed"
                );

            case "DELETED":
                return;
        }
    }
}
