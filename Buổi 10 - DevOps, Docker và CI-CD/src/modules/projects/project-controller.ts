import type {
    Request,
    Response,
    NextFunction
} from "express";

import { ProjectService } from "./project-service";
import { getAuthContext } from "../../middlewares/auth-middleware";

export class ProjectController {

    constructor(
        private readonly service: ProjectService
    ) {}

    create = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const userId = getAuthContext(response).user.id;

            const project = await this.service.create(
                userId,
                request.body
            );

            response.status(201).json({
                success: true,
                data: project
            });
        } catch (error) {
            next(error);
        }
    };

    list = async (
        _request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const userId = getAuthContext(response).user.id;

            const projects = await this.service.list(userId);

            response.status(200).json({
                success: true,
                data: projects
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
            const userId = getAuthContext(response).user.id;

            const project = await this.service.get(
                userId,
                request.params.projectId
            );

            response.status(200).json({
                success: true,
                data: project
            });
        } catch (error) {
            next(error);
        }
    };

    update = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const userId = getAuthContext(response).user.id;

            const project = await this.service.update(
                userId,
                request.params.projectId,
                request.body
            );

            response.status(200).json({
                success: true,
                data: project
            });
        } catch (error) {
            next(error);
        }
    };

    remove = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const userId = getAuthContext(response).user.id;

            await this.service.remove(
                userId,
                request.params.projectId
            );

            response.status(204).send();
        } catch (error) {
            next(error);
        }
    };
}
