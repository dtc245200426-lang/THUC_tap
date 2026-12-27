import { pool } from "../../database/connection";

export interface ActivityRecord {
    id: string;
    taskId: string;
    actorId: string;
    actorName: string;
    action: string;
    oldStatus: string | null;
    newStatus: string | null;
    createdAt: Date;
}

export interface ActivityRepository {
    list(
        projectId: string,
        taskId: string,
        userId: string
    ): Promise<ActivityRecord[] | null>;
}

export class PostgresActivityRepository
    implements ActivityRepository {

    async list(
        projectId: string,
        taskId: string,
        userId: string
    ): Promise<ActivityRecord[] | null> {

        const result = await pool.query<
            ActivityRecord | { id: null }
        >(
            `
            SELECT
                a.id::text AS id,
                a.task_id AS "taskId",
                a.actor_id AS "actorId",
                u.full_name AS "actorName",
                a.action,
                a.old_status AS "oldStatus",
                a.new_status AS "newStatus",
                a.created_at AS "createdAt"
            FROM tasks t
            JOIN project_members pm
                ON pm.project_id = t.project_id
                AND pm.user_id = $3
            LEFT JOIN activity_logs a
                ON a.task_id = t.id
            LEFT JOIN users u
                ON u.id = a.actor_id
            WHERE t.project_id = $1
                AND t.id = $2
            ORDER BY a.created_at DESC, a.id DESC
            `,
            [projectId, taskId, userId]
        );

        if (result.rows.length === 0) {
            return null;
        }

        return result.rows.filter(
            (row): row is ActivityRecord => row.id !== null
        );
    }
}
