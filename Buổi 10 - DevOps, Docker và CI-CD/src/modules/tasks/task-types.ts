import type { TaskStatus } from "./task-schemas";

export interface TaskRecord {
    id: string;
    projectId: string;
    title: string;
    description: string;
    status: TaskStatus;
    assigneeId: string | null;
    createdBy: string;
    dueAt: Date | null;
    version: number;
    createdAt: Date;
    updatedAt: Date;
}

export const TASK_FIELDS = `
    id,
    project_id AS "projectId",
    title,
    description,
    status,
    assignee_id AS "assigneeId",
    created_by AS "createdBy",
    due_at AS "dueAt",
    version,
    created_at AS "createdAt",
    updated_at AS "updatedAt"
`;
