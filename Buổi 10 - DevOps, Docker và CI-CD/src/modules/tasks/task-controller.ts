import type {
    Request,
    Response,
    NextFunction
} from "express";

import { TaskCreateService } from "./task-create-service";
import { TaskQueryService } from "./task-query-service";

import {
    getAuthContext
} from "../../middlewares/auth-middleware";

export class TaskController {

    constructor(
        private readonly createService:
            TaskCreateService,

        private readonly queryService:
            TaskQueryService
    ) {}

    create = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const userId =
                getAuthContext(response).user.id;

            const task =
                await this.createService.create(
                    userId,
                    request.params.projectId,
                    request.body
                );

            response.status(201).json({
                success: true,
                data: task
            });

        } catch (error) {
            next(error);
        }
    };

    list = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const userId =
                getAuthContext(response).user.id;

            const result =
                await this.queryService.list(
                    userId,
                    request.params.projectId,
                    request.query
                );

            response.status(200).json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }
    };

    get = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const userId =
                getAuthContext(response).user.id;

            const task =
                await this.queryService.get(
                    userId,
                    request.params.projectId,
                    request.params.taskId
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
