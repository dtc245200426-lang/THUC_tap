import { pool } from "../../database/connection";

export interface PublicUser {
    id: string;
    email: string;
    fullName: string;
    createdAt: Date;
}

export interface UserRecord extends PublicUser {
    passwordHash: string;
}

export interface CreateUserInput {
    email: string;
    fullName: string;
    passwordHash: string;
}

export interface UserRepository {

    create(
        input: CreateUserInput
    ): Promise<PublicUser | null>;

    findByEmail(
        email: string
    ): Promise<UserRecord | null>;
}

export class PostgresUserRepository
    implements UserRepository {

    async create(
        input: CreateUserInput
    ): Promise<PublicUser | null> {

        const result = await pool.query<PublicUser>(
            `INSERT INTO users (
                email,
                full_name,
                password_hash
            )
            VALUES ($1, $2, $3)
            ON CONFLICT (email) DO NOTHING
            RETURNING
                id,
                email,
                full_name AS "fullName",
                created_at AS "createdAt"`,
            [
                input.email,
                input.fullName,
                input.passwordHash
            ]
        );

        return result.rows[0] ?? null;
    }

    async findByEmail(
        email: string
    ): Promise<UserRecord | null> {

        const result = await pool.query<UserRecord>(
            `SELECT
                id,
                email,
                full_name AS "fullName",
                password_hash AS "passwordHash",
                created_at AS "createdAt"
            FROM users
            WHERE email = $1`,
            [email]
        );

        return result.rows[0] ?? null;
    }
}
