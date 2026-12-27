import type { Request, Response, NextFunction } from "express";
import { getAuthContext } from "../../middlewares/auth-middleware";
import { TaskMutationService } from "./task-mutation-service";

export class TaskMutationController {
    constructor(
        private readonly service: TaskMutationService
    ) {}

    update = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const { user } = getAuthContext(response);

            const task = await this.service.update(
                user.id,
                String(request.params.projectId),
                String(request.params.taskId),
                request.body
            );

            response.status(200).json({
                success: true,
                data: task
            });
        } catch (error) {
            next(error);
        }
    };

    changeStatus = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const { user } = getAuthContext(response);

            const task = await this.service.changeStatus(
                user.id,
                String(request.params.projectId),
                String(request.params.taskId),
                request.body
            );

            response.status(200).json({
                success: true,
                data: task
            });
        } catch (error) {
            next(error);
        }
    };

    assign = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const { user } = getAuthContext(response);

            const task = await this.service.assign(
                user.id,
                String(request.params.projectId),
                String(request.params.taskId),
                request.body
            );

            response.status(200).json({
                success: true,
                data: task
            });
        } catch (error) {
            next(error);
        }
    };
}
