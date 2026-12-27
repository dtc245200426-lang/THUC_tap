import {
    pool,
    withTransaction
} from "../../database/connection";

import type {
    CreateProjectInput,
    UpdateProjectInput
} from "./project-schemas";

export type ProjectRole = "OWNER" | "MEMBER";

export interface ProjectRecord {
    id: string;
    name: string;
    description: string;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    memberRole: ProjectRole;
}

export interface ProjectRepository {

    create(
        userId: string,
        input: CreateProjectInput
    ): Promise<ProjectRecord>;

    listForUser(
        userId: string
    ): Promise<ProjectRecord[]>;

    findForMember(
        projectId: string,
        userId: string
    ): Promise<ProjectRecord | null>;

    update(
        projectId: string,
        userId: string,
        input: UpdateProjectInput
    ): Promise<ProjectRecord | null>;

    remove(
        projectId: string,
        userId: string
    ): Promise<boolean>;
}

export class PostgresProjectRepository
    implements ProjectRepository {

    async create(
        userId: string,
        input: CreateProjectInput
    ): Promise<ProjectRecord> {

        return withTransaction(async client => {

            const result =
                await client.query<ProjectRecord>(
                    `INSERT INTO projects (
                        name,
                        description,
                        created_by
                    )
                    VALUES ($1, $2, $3)
                    RETURNING
                        id,
                        name,
                        description,
                        created_by AS "createdBy",
                        created_at AS "createdAt",
                        updated_at AS "updatedAt",
                        'OWNER' AS "memberRole"`,
                    [
                        input.name,
                        input.description,
                        userId
                    ]
                );

            const project = result.rows[0];

            await client.query(
                `INSERT INTO project_members (
                    project_id,
                    user_id,
                    role
                )
                VALUES ($1, $2, 'OWNER')`,
                [project.id, userId]
            );

            return project;
        });
    }

    async listForUser(
        userId: string
    ): Promise<ProjectRecord[]> {

        const result =
            await pool.query<ProjectRecord>(
                `SELECT
                    p.id,
                    p.name,
                    p.description,
                    p.created_by AS "createdBy",
                    p.created_at AS "createdAt",
                    p.updated_at AS "updatedAt",
                    pm.role AS "memberRole"
                 FROM projects p
                 JOIN project_members pm
                    ON pm.project_id = p.id
                 WHERE pm.user_id = $1
                 ORDER BY p.created_at DESC, p.id DESC`,
                [userId]
            );

        return result.rows;
    }

    async findForMember(
        projectId: string,
        userId: string
    ): Promise<ProjectRecord | null> {

        const result =
            await pool.query<ProjectRecord>(
                `SELECT
                    p.id,
                    p.name,
                    p.description,
                    p.created_by AS "createdBy",
                    p.created_at AS "createdAt",
                    p.updated_at AS "updatedAt",
                    pm.role AS "memberRole"
                 FROM projects p
                 JOIN project_members pm
                    ON pm.project_id = p.id
                 WHERE p.id = $1
                   AND pm.user_id = $2`,
                [projectId, userId]
            );

        return result.rows[0] ?? null;
    }

    async update(
        projectId: string,
        userId: string,
        input: UpdateProjectInput
    ): Promise<ProjectRecord | null> {

        const result =
            await pool.query<ProjectRecord>(
                `UPDATE projects p
                 SET name = COALESCE($3, p.name),
                     description = COALESCE($4, p.description),
                     updated_at = CURRENT_TIMESTAMP
                 WHERE p.id = $1
                   AND EXISTS (
                       SELECT 1
                       FROM project_members pm
                       WHERE pm.project_id = p.id
                         AND pm.user_id = $2
                         AND pm.role = 'OWNER'
                   )
                 RETURNING
                    p.id,
                    p.name,
                    p.description,
                    p.created_by AS "createdBy",
                    p.created_at AS "createdAt",
                    p.updated_at AS "updatedAt",
                    'OWNER' AS "memberRole"`,
                [
                    projectId,
                    userId,
                    input.name ?? null,
                    input.description ?? null
                ]
            );

        return result.rows[0] ?? null;
    }

    async remove(
        projectId: string,
        userId: string
    ): Promise<boolean> {

        const result = await pool.query(
            `DELETE FROM projects p
             WHERE p.id = $1
               AND EXISTS (
                   SELECT 1
                   FROM project_members pm
                   WHERE pm.project_id = p.id
                     AND pm.user_id = $2
                     AND pm.role = 'OWNER'
               )`,
            [projectId, userId]
        );

        return result.rowCount === 1;
    }
}
