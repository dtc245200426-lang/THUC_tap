import type { PoolClient } from "pg";

export interface TaskAssignedPayload {
    taskId: string;
    projectId: string;
    assigneeId: string;
    recipientEmail: string;
    taskTitle: string;
    assignedBy: string;
}

export async function enqueueTaskAssigned(
    client: PoolClient,
    payload: TaskAssignedPayload
): Promise<void> {

    await client.query(
        `INSERT INTO notification_outbox (
            task_id,
            event_type,
            payload
        )
        VALUES ($1, 'TASK_ASSIGNED', $2::jsonb)`,
        [
            payload.taskId,
            JSON.stringify(payload)
        ]
    );
}
