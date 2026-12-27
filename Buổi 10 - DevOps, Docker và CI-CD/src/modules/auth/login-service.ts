import { randomUUID } from "node:crypto";

import { AppError } from "../../shared/app-error";
import { loginSchema } from "./auth-schemas";
import { hashRefreshToken } from "./token-service";

import type { TokenService } from "./token-service";
import type { UserRepository } from "../users/user-repository";
import type { PasswordHasher } from "./password-hasher";
import type { SessionRepository } from "./session-repository";

export class LoginService {

    constructor(
        private readonly users: UserRepository,
        private readonly passwordHasher: PasswordHasher,
        private readonly sessions: SessionRepository,
        private readonly tokens: TokenService
    ) {}

    async login(input: unknown) {

        const data = loginSchema.parse(input);

        const user = await this.users.findByEmail(
            data.email
        );

        if (
            !user ||
            !(await this.passwordHasher.verify(
                data.password,
                user.passwordHash
            ))
        ) {
            throw new AppError(
                401,
                "INVALID_CREDENTIALS",
                "Invalid email or password"
            );
        }

        const sessionId = randomUUID();

        const issued = this.tokens.issue(
            user.id,
            sessionId
        );

        await this.sessions.create({
            id: sessionId,
            userId: user.id,
            tokenHash: hashRefreshToken(
                issued.refreshToken
            ),
            expiresAt: issued.refreshExpiresAt
        });

        return {
            tokenType: "Bearer",
            accessToken: issued.accessToken,
            refreshToken: issued.refreshToken,
            expiresIn: issued.expiresIn,

            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                createdAt: user.createdAt
            }
        };
    }
}
