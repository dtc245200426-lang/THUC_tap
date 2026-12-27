import { withTransaction } from "../../database/connection";

export type DeleteTaskResult =
    | "DELETED"
    | "NOT_FOUND"
    | "FORBIDDEN"
    | "VERSION_CONFLICT";

export interface TaskDeleteRepository {
    remove(
        projectId: string,
        taskId: string,
        userId: string,
        version: number
    ): Promise<DeleteTaskResult>;
}

export class PostgresTaskDeleteRepository
    implements TaskDeleteRepository {

    async remove(
        projectId: string,
        taskId: string,
        userId: string,
        version: number
    ): Promise<DeleteTaskResult> {

        return withTransaction(
            async (client): Promise<DeleteTaskResult> => {

                const project = await client.query(
                    "SELECT id FROM projects WHERE id = $1 FOR SHARE",
                    [projectId]
                );

                if (project.rows.length === 0) {
                    return "NOT_FOUND";
                }

                const members = await client.query(
                    `SELECT role
                     FROM project_members
                     WHERE project_id = $1 AND user_id = $2
                     FOR SHARE`,
                    [projectId, userId]
                );

                const member = members.rows[0];

                if (!member) {
                    return "NOT_FOUND";
                }

                const tasks = await client.query(
                    `SELECT created_by, version
                     FROM tasks
                     WHERE project_id = $1 AND id = $2
                     FOR UPDATE`,
                    [projectId, taskId]
                );

                const task = tasks.rows[0];

                if (!task) {
                    return "NOT_FOUND";
                }

                if (
                    member.role !== "OWNER" &&
                    task.created_by !== userId
                ) {
                    return "FORBIDDEN";
                }

                if (task.version !== version) {
                    return "VERSION_CONFLICT";
                }

                const result = await client.query(
                    `DELETE FROM tasks
                     WHERE project_id = $1
                     AND id = $2
                     AND version = $3`,
                    [projectId, taskId, version]
                );

                return result.rowCount === 1
                    ? "DELETED"
                    : "VERSION_CONFLICT";
            }
        );
    }
}
