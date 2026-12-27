import {
    withTransaction
} from "../../database/connection";

import {
    TASK_FIELDS,
    type TaskRecord
} from "./task-types";

import type {
    CreateTaskInput
} from "./task-schemas";

import {
    enqueueTaskAssigned
} from "../notifications/outbox-repository";

export type CreateTaskResult =
    | { status: "CREATED"; task: TaskRecord }
    | { status: "PROJECT_NOT_FOUND" }
    | { status: "ASSIGNEE_NOT_MEMBER" };

export interface TaskCreateRepository {

    create(
        projectId: string,
        userId: string,
        input: CreateTaskInput
    ): Promise<CreateTaskResult>;
}

export class PostgresTaskCreateRepository
    implements TaskCreateRepository {

    async create(
        projectId: string,
        userId: string,
        input: CreateTaskInput
    ): Promise<CreateTaskResult> {

        return withTransaction<CreateTaskResult>(
            async client => {

                const project = await client.query(
                    `SELECT p.id
                     FROM projects p
                     WHERE p.id = $1
                       AND EXISTS (
                           SELECT 1
                           FROM project_members pm
                           WHERE pm.project_id = p.id
                             AND pm.user_id = $2
                       )
                     FOR SHARE OF p`,
                    [projectId, userId]
                );

                if (project.rowCount !== 1) {
                    return {
                        status: "PROJECT_NOT_FOUND"
                    };
                }

                const membership = await client.query(
                    `SELECT user_id
                     FROM project_members
                     WHERE project_id = $1
                       AND user_id = $2
                     FOR KEY SHARE`,
                    [projectId, userId]
                );

                if (membership.rowCount !== 1) {
                    return {
                        status: "PROJECT_NOT_FOUND"
                    };
                }

                let recipientEmail: string | null = null;

                if (input.assigneeId) {

                    const assignee =
                        await client.query<{
                            email: string;
                        }>(
                            `SELECT u.email
                             FROM project_members pm
                             JOIN users u
                                ON u.id = pm.user_id
                             WHERE pm.project_id = $1
                               AND pm.user_id = $2
                             FOR KEY SHARE OF pm`,
                            [
                                projectId,
                                input.assigneeId
                            ]
                        );

                    if (assignee.rowCount !== 1) {
                        return {
                            status: "ASSIGNEE_NOT_MEMBER"
                        };
                    }

                    recipientEmail =
                        assignee.rows[0].email;
                }

                const result =
                    await client.query<TaskRecord>(
                        `INSERT INTO tasks (
                            project_id,
                            title,
                            description,
                            assignee_id,
                            created_by,
                            due_at
                        )
                        VALUES ($1, $2, $3, $4, $5, $6)
                        RETURNING ${TASK_FIELDS}`,
                        [
                            projectId,
                            input.title,
                            input.description,
                            input.assigneeId,
                            userId,
                            input.dueAt
                        ]
                    );

                const task = result.rows[0];

                await client.query(
                    `INSERT INTO activity_logs (
                        task_id,
                        actor_id,
                        action
                    )
                    VALUES ($1, $2, 'CREATED')`,
                    [task.id, userId]
                );

                if (input.assigneeId && recipientEmail) {

                    await client.query(
                        `INSERT INTO activity_logs (
                            task_id,
                            actor_id,
                            action
                        )
                        VALUES ($1, $2, 'ASSIGNED')`,
                        [task.id, userId]
                    );

                    await enqueueTaskAssigned(
                        client,
                        {
                            taskId: task.id,
                            projectId,
                            assigneeId: input.assigneeId,
                            recipientEmail,
                            taskTitle: task.title,
                            assignedBy: userId
                        }
                    );
                }

                return {
                    status: "CREATED",
                    task
                };
            }
        );
    }
}
