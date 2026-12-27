import jwt from "jsonwebtoken";
import { randomUUID, createHash } from "node:crypto";
import { z } from "zod";

import { env } from "../../config/env";
import { AppError } from "../../shared/app-error";

export interface TokenClaims {
    sub: string;
    sid: string;
    jti: string;
    exp: number;
    iat: number;
    kind: "access" | "refresh";
}

export interface IssuedTokens {
    accessToken: string;
    refreshToken: string;
    refreshExpiresAt: Date;
    expiresIn: number;
}

export interface TokenService {

    issue(
        userId: string,
        sessionId: string
    ): IssuedTokens;

    verifyAccess(token: string): TokenClaims;

    verifyRefresh(token: string): TokenClaims;
}

export function hashRefreshToken(token: string): string {

    return createHash("sha256")
        .update(token)
        .digest("hex");
}

export class JwtTokenService implements TokenService {

    private readonly issuer = "task-management-api";

    issue(
        userId: string,
        sessionId: string
    ): IssuedTokens {

        const issuedAt = Math.floor(Date.now() / 1000);

        const accessToken = jwt.sign(
            {
                sid: sessionId,
                kind: "access",
                iat: issuedAt
            },
            env.JWT_ACCESS_SECRET,
            {
                algorithm: "HS256",
                subject: userId,
                jwtid: randomUUID(),
                issuer: this.issuer,
                audience: "task-management-client",
                expiresIn: env.ACCESS_TOKEN_TTL_SECONDS
            }
        );

        const refreshToken = jwt.sign(
            {
                sid: sessionId,
                kind: "refresh",
                iat: issuedAt
            },
            env.JWT_REFRESH_SECRET,
            {
                algorithm: "HS256",
                subject: userId,
                jwtid: randomUUID(),
                issuer: this.issuer,
                audience: "task-management-refresh",
                expiresIn: env.REFRESH_TOKEN_TTL_SECONDS
            }
        );

        return {
            accessToken,
            refreshToken,
            expiresIn: env.ACCESS_TOKEN_TTL_SECONDS,
            refreshExpiresAt: new Date(
                (
                    issuedAt +
                    env.REFRESH_TOKEN_TTL_SECONDS
                ) * 1000
            )
        };
    }

    verifyAccess(token: string): TokenClaims {
        return this.verify(token, "access");
    }

    verifyRefresh(token: string): TokenClaims {
        return this.verify(token, "refresh");
    }

    private verify(
        token: string,
        kind: "access" | "refresh"
    ): TokenClaims {

        try {

            const decoded = jwt.verify(
                token,
                kind === "access"
                    ? env.JWT_ACCESS_SECRET
                    : env.JWT_REFRESH_SECRET,
                {
                    algorithms: ["HS256"],
                    issuer: this.issuer,
                    audience: kind === "access"
                        ? "task-management-client"
                        : "task-management-refresh"
                }
            );

            return z.object({
                sub: z.uuid(),
                sid: z.uuid(),
                jti: z.uuid(),
                exp: z.number().int(),
                iat: z.number().int(),
                kind: z.literal(kind)
            }).parse(decoded);

        } catch {

            throw new AppError(
                401,
                "INVALID_TOKEN",
                "Invalid or expired token"
            );
        }
    }
}
