import type { PoolClient } from "pg";

import {
    pool,
    withTransaction
} from "../../database/connection";

import type {
    ProjectRole
} from "./project-repository";

export interface MemberRecord {
    userId: string;
    email: string;
    fullName: string;
    role: ProjectRole;
    joinedAt: Date;
}

export type AddMemberResult =
    | { status: "ADDED"; member: MemberRecord }
    | { status: "USER_NOT_FOUND" }
    | { status: "ALREADY_MEMBER" }
    | { status: "PROJECT_NOT_FOUND" };

export type RemoveMemberResult =
    | "REMOVED"
    | "MEMBER_NOT_FOUND"
    | "OWNER_CANNOT_BE_REMOVED"
    | "HAS_ASSIGNED_TASKS"
    | "PROJECT_NOT_FOUND";

export interface MemberRepository {

    list(
        projectId: string,
        userId: string
    ): Promise<MemberRecord[]>;

    add(
        projectId: string,
        ownerId: string,
        email: string
    ): Promise<AddMemberResult>;

    remove(
        projectId: string,
        ownerId: string,
        memberId: string
    ): Promise<RemoveMemberResult>;
}

export class PostgresMemberRepository
    implements MemberRepository {

    private async lockOwnedProject(
        client: PoolClient,
        projectId: string,
        ownerId: string
    ): Promise<boolean> {

        const result = await client.query(
            `SELECT p.id
             FROM projects p
             JOIN project_members pm
                ON pm.project_id = p.id
             WHERE p.id = $1
               AND pm.user_id = $2
               AND pm.role = 'OWNER'
             FOR UPDATE OF p`,
            [projectId, ownerId]
        );

        return result.rowCount === 1;
    }

    async list(
        projectId: string,
        userId: string
    ): Promise<MemberRecord[]> {

        const result = await pool.query<MemberRecord>(
            `SELECT
                u.id AS "userId",
                u.email,
                u.full_name AS "fullName",
                pm.role,
                pm.joined_at AS "joinedAt"
             FROM project_members pm
             JOIN users u ON u.id = pm.user_id
             WHERE pm.project_id = $1
               AND EXISTS (
                   SELECT 1
                   FROM project_members access
                   WHERE access.project_id = $1
                     AND access.user_id = $2
               )
             ORDER BY
                CASE WHEN pm.role = 'OWNER'
                    THEN 0 ELSE 1 END,
                pm.joined_at`,
            [projectId, userId]
        );

        return result.rows;
    }

    async add(
        projectId: string,
        ownerId: string,
        email: string
    ): Promise<AddMemberResult> {

        return withTransaction<AddMemberResult>(
            async client => {

                const owned =
                    await this.lockOwnedProject(
                        client,
                        projectId,
                        ownerId
                    );

                if (!owned) {
                    return { status: "PROJECT_NOT_FOUND" };
                }

                const userResult = await client.query<{
                    id: string;
                    email: string;
                    fullName: string;
                }>(
                    `SELECT
                        id,
                        email,
                        full_name AS "fullName"
                     FROM users
                     WHERE email = $1`,
                    [email]
                );

                const user = userResult.rows[0];

                if (!user) {
                    return { status: "USER_NOT_FOUND" };
                }

                const inserted = await client.query<{
                    joinedAt: Date;
                }>(
                    `INSERT INTO project_members (
                        project_id,
                        user_id,
                        role
                    )
                    VALUES ($1, $2, 'MEMBER')
                    ON CONFLICT (project_id, user_id)
                    DO NOTHING
                    RETURNING joined_at AS "joinedAt"`,
                    [projectId, user.id]
                );

                if (inserted.rowCount !== 1) {
                    return { status: "ALREADY_MEMBER" };
                }

                return {
                    status: "ADDED",
                    member: {
                        userId: user.id,
                        email: user.email,
                        fullName: user.fullName,
                        role: "MEMBER",
                        joinedAt: inserted.rows[0].joinedAt
                    }
                };
            }
        );
    }

    async remove(
        projectId: string,
        ownerId: string,
        memberId: string
    ): Promise<RemoveMemberResult> {

        try {

            return await withTransaction<RemoveMemberResult>(
                async client => {

                    const owned =
                        await this.lockOwnedProject(
                            client,
                            projectId,
                            ownerId
                        );

                    if (!owned) {
                        return "PROJECT_NOT_FOUND";
                    }

                    const member = await client.query<{
                        role: ProjectRole;
                    }>(
                        `SELECT role
                         FROM project_members
                         WHERE project_id = $1
                           AND user_id = $2`,
                        [projectId, memberId]
                    );

                    if (member.rows.length === 0) {
                        return "MEMBER_NOT_FOUND";
                    }

                    if (member.rows[0].role === "OWNER") {
                        return "OWNER_CANNOT_BE_REMOVED";
                    }

                    const removed = await client.query(
                        `DELETE FROM project_members
                         WHERE project_id = $1
                           AND user_id = $2
                           AND role = 'MEMBER'`,
                        [projectId, memberId]
                    );

                    return removed.rowCount === 1
                        ? "REMOVED"
                        : "MEMBER_NOT_FOUND";
                }
            );

        } catch (error) {

            if (
                typeof error === "object" &&
                error !== null &&
                "code" in error &&
                error.code === "23503"
            ) {
                return "HAS_ASSIGNED_TASKS";
            }

            throw error;
        }
    }
}
