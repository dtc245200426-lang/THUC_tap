import {
    pool,
    withTransaction
} from "../../database/connection";

import {
    TASK_FIELDS,
    type TaskRecord
} from "./task-types";

import type {
    ListTasksInput
} from "./task-schemas";

export interface TaskPage {
    items: TaskRecord[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface TaskQueryRepository {

    list(
        projectId: string,
        userId: string,
        query: ListTasksInput
    ): Promise<TaskPage | null>;

    find(
        projectId: string,
        taskId: string,
        userId: string
    ): Promise<TaskRecord | null>;
}

export class PostgresTaskQueryRepository
    implements TaskQueryRepository {

    async list(
        projectId: string,
        userId: string,
        query: ListTasksInput
    ): Promise<TaskPage | null> {

        return withTransaction<TaskPage | null>(
            async client => {

                await client.query(
                    "SET TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY"
                );

                const membership = await client.query(
                    `SELECT 1
                     FROM project_members
                     WHERE project_id = $1
                       AND user_id = $2`,
                    [projectId, userId]
                );

                if (membership.rowCount !== 1) {
                    return null;
                }

                const offset =
                    (query.page - 1) * query.limit;

                const searchPattern = query.q
                    ? "%" + query.q.replace(
                        /[\\%_]/g,
                        "\\$&"
                    ) + "%"
                    : null;

                const filters = [
                    projectId,
                    query.status ?? null,
                    query.assigneeId ?? null,
                    query.dueFrom ?? null,
                    query.dueTo ?? null,
                    searchPattern
                ];

                const conditions = `
                    WHERE project_id = $1

                    AND (
                        $2::task_status IS NULL
                        OR status = $2
                    )

                    AND (
                        $3::uuid IS NULL
                        OR assignee_id = $3
                    )

                    AND (
                        $4::timestamptz IS NULL
                        OR due_at >= $4
                    )

                    AND (
                        $5::timestamptz IS NULL
                        OR due_at <= $5
                    )

                    AND (
                        $6::text IS NULL
                        OR title ILIKE $6
                        OR description ILIKE $6
                    )
                `;

                const countResult =
                    await client.query<{
                        total: number;
                    }>(
                        `SELECT COUNT(*)::int AS total
                         FROM tasks
                         ${conditions}`,
                        filters
                    );

                const result = await client.query<TaskRecord>(
                    `SELECT ${TASK_FIELDS}
                     FROM tasks
                     ${conditions}
                     ORDER BY created_at DESC, id DESC
                     LIMIT $7 OFFSET $8`,
                    [
                        ...filters,
                        query.limit,
                        offset
                    ]
                );

                const total = countResult.rows[0].total;

                return {
                    items: result.rows,
                    total,
                    page: query.page,
                    limit: query.limit,
                    totalPages: Math.ceil(
                        total / query.limit
                    )
                };
            }
        );
    }

    async find(
        projectId: string,
        taskId: string,
        userId: string
    ): Promise<TaskRecord | null> {

        const result = await pool.query<TaskRecord>(
            `SELECT ${TASK_FIELDS}
             FROM tasks
             WHERE project_id = $1
               AND id = $2
               AND EXISTS (
                   SELECT 1
                   FROM project_members pm
                   WHERE pm.project_id = $1
                     AND pm.user_id = $3
               )`,
            [
                projectId,
                taskId,
                userId
            ]
        );

        return result.rows[0] ?? null;
    }
}
