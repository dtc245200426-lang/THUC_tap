import type {
    Request,
    Response,
    NextFunction
} from "express";

import { RegistrationService } from "./registration-service";
import { LoginService } from "./login-service";
import { SessionService } from "./session-service";

import {
    getAuthContext
} from "../../middlewares/auth-middleware";

export class AuthController {

    constructor(
        private readonly registrationService:
            RegistrationService,

        private readonly loginService:
            LoginService,

        private readonly sessionService:
            SessionService
    ) {}

    register = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const user =
                await this.registrationService.register(
                    request.body
                );

            response.status(201).json({
                success: true,
                data: user
            });

        } catch (error) {
            next(error);
        }
    };

    login = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const result =
                await this.loginService.login(
                    request.body
                );

            response.setHeader("Cache-Control", "no-store");

            response.status(200).json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }
    };

    refresh = async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const result =
                await this.sessionService.refresh(
                    request.body
                );

            response.setHeader("Cache-Control", "no-store");

            response.status(200).json({
                success: true,
                data: result
            });

        } catch (error) {
            next(error);
        }
    };

    me = (
        _request: Request,
        response: Response,
        next: NextFunction
    ): void => {

        try {

            const auth = getAuthContext(response);

            response.setHeader("Cache-Control", "no-store");

            response.status(200).json({
                success: true,
                data: auth.user
            });

        } catch (error) {
            next(error);
        }
    };

    logout = async (
        _request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const auth = getAuthContext(response);

            await this.sessionService.logout(
                auth.sessionId,
                auth.user.id
            );

            response.status(204).send();

        } catch (error) {
            next(error);
        }
    };
}
