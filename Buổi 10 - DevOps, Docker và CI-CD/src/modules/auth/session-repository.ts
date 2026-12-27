import { pool } from "../../database/connection";
import type { PublicUser } from "../users/user-repository";

export interface CreateSessionInput {
    id: string;
    userId: string;
    tokenHash: string;
    expiresAt: Date;
}

export interface RotateSessionInput {
    id: string;
    userId: string;
    oldTokenHash: string;
    newTokenHash: string;
    expiresAt: Date;
}

export interface SessionRepository {

    create(input: CreateSessionInput): Promise<void>;

    rotate(input: RotateSessionInput): Promise<boolean>;

    revoke(
        id: string,
        userId: string
    ): Promise<void>;

    findActiveUser(
        id: string,
        userId: string
    ): Promise<PublicUser | null>;
}

export class PostgresSessionRepository
    implements SessionRepository {

    async create(
        input: CreateSessionInput
    ): Promise<void> {

        await pool.query(
            `INSERT INTO refresh_tokens (
                id,
                user_id,
                token_hash,
                expires_at
            )
            VALUES ($1, $2, $3, $4)`,
            [
                input.id,
                input.userId,
                input.tokenHash,
                input.expiresAt
            ]
        );
    }

    async rotate(
        input: RotateSessionInput
    ): Promise<boolean> {

        const result = await pool.query(
            `UPDATE refresh_tokens
             SET token_hash = $4,
                 expires_at = $5,
                 rotated_at = CURRENT_TIMESTAMP
             WHERE id = $1
               AND user_id = $2
               AND token_hash = $3
               AND revoked_at IS NULL
               AND expires_at > CURRENT_TIMESTAMP`,
            [
                input.id,
                input.userId,
                input.oldTokenHash,
                input.newTokenHash,
                input.expiresAt
            ]
        );

        return result.rowCount === 1;
    }

    async revoke(
        id: string,
        userId: string
    ): Promise<void> {

        await pool.query(
            `UPDATE refresh_tokens
             SET revoked_at = CURRENT_TIMESTAMP
             WHERE id = $1
               AND user_id = $2
               AND revoked_at IS NULL`,
            [id, userId]
        );
    }

    async findActiveUser(
        id: string,
        userId: string
    ): Promise<PublicUser | null> {

        const result = await pool.query<PublicUser>(
            `SELECT
                u.id,
                u.email,
                u.full_name AS "fullName",
                u.created_at AS "createdAt"
             FROM refresh_tokens s
             JOIN users u ON u.id = s.user_id
             WHERE s.id = $1
               AND s.user_id = $2
               AND s.revoked_at IS NULL
               AND s.expires_at > CURRENT_TIMESTAMP`,
            [id, userId]
        );

        return result.rows[0] ?? null;
    }
}
