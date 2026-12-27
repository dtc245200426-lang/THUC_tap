import { withTransaction } from "../../database/connection";

import {
    TASK_FIELDS,
    type TaskRecord
} from "./task-types";

import type {
    TaskStatus
} from "./task-schemas";

import type {
    UpdateTaskInput,
    ChangeTaskStatusInput,
    AssignTaskInput
} from "./task-mutation-schemas";

import {
    enqueueTaskAssigned
} from "../notifications/outbox-repository";

export type TaskMutation =
    | {
        kind: "update";
        input: UpdateTaskInput;
    }
    | {
        kind: "status";
        input: ChangeTaskStatusInput;
    }
    | {
        kind: "assign";
        input: AssignTaskInput;
    };

export type MutationResult =
    | { status: "UPDATED"; task: TaskRecord }
    | { status: "NOT_FOUND" }
    | { status: "FORBIDDEN" }
    | { status: "VERSION_CONFLICT" }
    | { status: "ASSIGNEE_NOT_MEMBER" };

export interface TaskMutationRepository {

    mutate(
        projectId: string,
        taskId: string,
        userId: string,
        operation: TaskMutation
    ): Promise<MutationResult>;
}

export class PostgresTaskMutationRepository
    implements TaskMutationRepository {

    async mutate(
        projectId: string,
        taskId: string,
        userId: string,
        operation: TaskMutation
    ): Promise<MutationResult> {

        return withTransaction<MutationResult>(
            async client => {

                const project = await client.query(
                    `SELECT id
                     FROM projects
                     WHERE id = $1
                     FOR SHARE`,
                    [projectId]
                );

                if (project.rowCount !== 1) {
                    return { status: "NOT_FOUND" };
                }

                const membership = await client.query<{
                    role: "OWNER" | "MEMBER";
                }>(
                    `SELECT role
                     FROM project_members
                     WHERE project_id = $1
                       AND user_id = $2
                     FOR KEY SHARE`,
                    [projectId, userId]
                );

                if (membership.rowCount !== 1) {
                    return { status: "NOT_FOUND" };
                }

                const result = await client.query<TaskRecord>(
                    `SELECT ${TASK_FIELDS}
                     FROM tasks
                     WHERE project_id = $1
                       AND id = $2`,
                    [projectId, taskId]
                );

                const current = result.rows[0];

                if (!current) {
                    return { status: "NOT_FOUND" };
                }

                const isOwner =
                    membership.rows[0].role === "OWNER";

                const isCreator =
                    current.createdBy === userId;

                const isAssignee =
                    current.assigneeId === userId;

                const allowed = operation.kind === "status"
                    ? isOwner || isCreator || isAssignee
                    : isOwner || isCreator;

                if (!allowed) {
                    return { status: "FORBIDDEN" };
                }

                if (
                    current.version !==
                    operation.input.version
                ) {
                    return {
                        status: "VERSION_CONFLICT"
                    };
                }

                let title = current.title;
                let description = current.description;
                let status: TaskStatus = current.status;
                let assigneeId = current.assigneeId;
                let dueAt: Date | string | null =
                    current.dueAt;

                let action:
                    "UPDATED" |
                    "STATUS_CHANGED" |
                    "ASSIGNED" = "UPDATED";

                let recipientEmail: string | null = null;

                if (operation.kind === "update") {

                    title =
                        operation.input.title ?? title;

                    description =
                        operation.input.description ??
                        description;

                    if (
                        operation.input.dueAt !== undefined
                    ) {
                        dueAt = operation.input.dueAt;
                    }
                }

                if (operation.kind === "status") {

                    status = operation.input.status;

                    if (status === current.status) {
                        return {
                            status: "UPDATED",
                            task: current
                        };
                    }

                    action = "STATUS_CHANGED";
                }

                if (operation.kind === "assign") {

                    assigneeId =
                        operation.input.assigneeId;

                    if (
                        assigneeId === current.assigneeId
                    ) {
                        return {
                            status: "UPDATED",
                            task: current
                        };
                    }

                    action = "ASSIGNED";

                    if (assigneeId) {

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
                                    assigneeId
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
                }

                const updated =
                    await client.query<TaskRecord>(
                        `UPDATE tasks
                         SET title = $3,
                             description = $4,
                             status = $5,
                             assignee_id = $6,
                             due_at = $7,
                             version = version + 1,
                             updated_at = CURRENT_TIMESTAMP
                         WHERE project_id = $1
                           AND id = $2
                           AND version = $8
                         RETURNING ${TASK_FIELDS}`,
                        [
                            projectId,
                            taskId,
                            title,
                            description,
                            status,
                            assigneeId,
                            dueAt,
                            operation.input.version
                        ]
                    );

                if (updated.rowCount !== 1) {
                    return {
                        status: "VERSION_CONFLICT"
                    };
                }

                const task = updated.rows[0];

                await client.query(
                    `INSERT INTO activity_logs (
                        task_id,
                        actor_id,
                        action,
                        old_status,
                        new_status
                    )
                    VALUES ($1, $2, $3, $4, $5)`,
                    [
                        taskId,
                        userId,
                        action,
                        action === "STATUS_CHANGED"
                            ? current.status : null,
                        action === "STATUS_CHANGED"
                            ? task.status : null
                    ]
                );

                if (
                    operation.kind === "assign" &&
                    assigneeId &&
                    recipientEmail
                ) {

                    await enqueueTaskAssigned(
                        client,
                        {
                            taskId,
                            projectId,
                            assigneeId,
                            recipientEmail,
                            taskTitle: task.title,
                            assignedBy: userId
                        }
                    );
                }

                return {
                    status: "UPDATED",
                    task
                };
            }
        );
    }
}
