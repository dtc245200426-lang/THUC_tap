import type {
    Request,
    Response,
    NextFunction
} from "express";

import { MemberService } from "./member-service";
import { getAuthContext } from "../../middlewares/auth-middleware";

export class MemberController {

    constructor(
        private readonly service: MemberService
    ) {}

    list = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const userId = getAuthContext(response).user.id;

            const members = await this.service.list(
                userId,
                request.params.projectId
            );

            response.status(200).json({
                success: true,
                data: members
            });
        } catch (error) {
            next(error);
        }
    };

    add = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const userId = getAuthContext(response).user.id;

            const member = await this.service.add(
                userId,
                request.params.projectId,
                request.body
            );

            response.status(201).json({
                success: true,
                data: member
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
                request.params.projectId,
                request.params.userId
            );

            response.status(204).send();

        } catch (error) {
            next(error);
        }
    };
}
