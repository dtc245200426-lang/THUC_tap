import type {
    Request,
    Response,
    NextFunction
} from "express";

import { getAuthContext } from "../../middlewares/auth-middleware";
import { TaskDeleteService } from "./task-delete-service";

export class TaskDeleteController {

    constructor(
        private readonly service: TaskDeleteService
    ) {}

    remove = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {
            const { user } = getAuthContext(response);

            await this.service.remove(
                user.id,
                String(request.params.projectId),
                String(request.params.taskId),
                request.query
            );

            response.status(204).send();

        } catch (error) {
            next(error);
        }
    };
}
