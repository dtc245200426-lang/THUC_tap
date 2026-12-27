import { pool } from "../database/connection";

export async function getProjectMembership(
    projectId: string,
    userId: string
): Promise<string | null> {

    const result = await pool.query(
        `SELECT role
         FROM project_members
         WHERE project_id = $1
         AND user_id = $2`,
        [projectId, userId]
    );

    return result.rows[0]?.role ?? null;
}

export async function getMembershipSnapshot(
    userId: string
): Promise<string> {

    const result = await pool.query(
        `SELECT project_id, role
         FROM project_members
         WHERE user_id = $1
         ORDER BY project_id`,
        [userId]
    );

    return JSON.stringify(result.rows);
}

export async function canReadTask(
    projectId: string,
    taskId: string,
    userId: string
): Promise<boolean> {

    const result = await pool.query(
        `SELECT 1
         FROM tasks t
         JOIN project_members pm
           ON pm.project_id = t.project_id
         WHERE t.project_id = $1
         AND t.id = $2
         AND pm.user_id = $3`,
        [projectId, taskId, userId]
    );

    return result.rows.length > 0;
}
