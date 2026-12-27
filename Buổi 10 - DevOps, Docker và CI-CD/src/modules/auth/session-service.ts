import { AppError } from "../../shared/app-error";
import { refreshSchema } from "./auth-schemas";
import { hashRefreshToken } from "./token-service";

import type { TokenService } from "./token-service";
import type { SessionRepository } from "./session-repository";

export class SessionService {

    constructor(
        private readonly sessions: SessionRepository,
        private readonly tokens: TokenService
    ) {}

    async refresh(input: unknown) {

        const data = refreshSchema.parse(input);

        const claims = this.tokens.verifyRefresh(
            data.refreshToken
        );

        const issued = this.tokens.issue(
            claims.sub,
            claims.sid
        );

        const rotated = await this.sessions.rotate({
            id: claims.sid,
            userId: claims.sub,
            oldTokenHash: hashRefreshToken(
                data.refreshToken
            ),
            newTokenHash: hashRefreshToken(
                issued.refreshToken
            ),
            expiresAt: issued.refreshExpiresAt
        });

        if (!rotated) {

            throw new AppError(
                401,
                "INVALID_REFRESH_TOKEN",
                "Refresh token is no longer valid"
            );
        }

        return {
            tokenType: "Bearer",
            accessToken: issued.accessToken,
            refreshToken: issued.refreshToken,
            expiresIn: issued.expiresIn
        };
    }

    async logout(
        sessionId: string,
        userId: string
    ): Promise<void> {

        await this.sessions.revoke(
            sessionId,
            userId
        );
    }
}
