import type {
    Request,
    Response,
    NextFunction
} from "express";

import { AppError } from "../shared/app-error";

import {
    JwtTokenService,
    type TokenService
} from "../modules/auth/token-service";

import {
    PostgresSessionRepository,
    type SessionRepository
} from "../modules/auth/session-repository";

import type {
    PublicUser
} from "../modules/users/user-repository";

export interface AuthContext {
    user: PublicUser;
    sessionId: string;
}

export function getAuthContext(
    response: Response
): AuthContext {

    const auth = response.locals.auth as
        AuthContext | undefined;

    if (!auth) {
        throw new AppError(
            401,
            "UNAUTHORIZED",
            "Authentication required"
        );
    }

    return auth;
}

export function createRequireAuth(
    sessions: SessionRepository,
    tokens: TokenService
) {

    return async (
        request: Request,
        response: Response,
        next: NextFunction
    ): Promise<void> => {

        try {

            const authorization =
                request.headers.authorization;

            const match =
                authorization?.match(/^Bearer ([^\s]+)$/i);

            if (!match) {
                throw new AppError(
                    401,
                    "UNAUTHORIZED",
                    "Authentication required"
                );
            }

            const claims =
                tokens.verifyAccess(match[1]);

            const user =
                await sessions.findActiveUser(
                    claims.sid,
                    claims.sub
                );

            if (!user) {
                throw new AppError(
                    401,
                    "SESSION_REVOKED",
                    "Session is no longer active"
                );
            }

            response.locals.auth = {
                user,
                sessionId: claims.sid
            } satisfies AuthContext;

            next();

        } catch (error) {
            next(error);
        }
    };
}

export const requireAuth = createRequireAuth(
    new PostgresSessionRepository(),
    new JwtTokenService()
);
