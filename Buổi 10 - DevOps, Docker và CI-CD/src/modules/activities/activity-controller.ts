import type {
    Request,
    Response,
    NextFunction
} from "express";

import { getAuthContext } from "../../middlewares/auth-middleware";
import { ActivityService } from "./activity-service";

export class ActivityController {

    constructor(
        private readonly service: ActivityService
    ) {}

    list = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {
            const { user } = getAuthContext(response);

            const activities = await this.service.list(
                user.id,
                String(request.params.projectId),
                String(request.params.taskId)
            );

            response.status(200).json({
                success: true,
                data: activities
            });

        } catch (error) {
            next(error);
        }
    };
}
