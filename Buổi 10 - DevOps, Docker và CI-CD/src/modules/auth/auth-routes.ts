import { Router } from "express";

import { PostgresUserRepository } from "../users/user-repository";
import { PostgresSessionRepository } from "./session-repository";
import { BcryptPasswordHasher } from "./password-hasher";
import { JwtTokenService } from "./token-service";

import { RegistrationService } from "./registration-service";
import { LoginService } from "./login-service";
import { SessionService } from "./session-service";
import { AuthController } from "./auth-controller";

import {
    requireAuth
} from "../../middlewares/auth-middleware";

const users = new PostgresUserRepository();
const sessions = new PostgresSessionRepository();

const passwordHasher = new BcryptPasswordHasher();
const tokens = new JwtTokenService();

const registrationService =
    new RegistrationService(
        users,
        passwordHasher
    );

const loginService =
    new LoginService(
        users,
        passwordHasher,
        sessions,
        tokens
    );

const sessionService =
    new SessionService(
        sessions,
        tokens
    );

const controller = new AuthController(
    registrationService,
    loginService,
    sessionService
);

export const authRouter = Router();

authRouter.post("/register", controller.register);
authRouter.post("/login", controller.login);
authRouter.post("/refresh", controller.refresh);

authRouter.get(
    "/me",
    requireAuth,
    controller.me
);

authRouter.post(
    "/logout",
    requireAuth,
    controller.logout
);
