import { z } from "zod";

export const taskAssignedPayloadSchema = z.object({
    taskId: z.uuid(),
    projectId: z.uuid(),
    assigneeId: z.uuid(),
    recipientEmail: z.email(),
    taskTitle: z.string().min(1),
    assignedBy: z.uuid()
});

export const notificationEventSchema = z.object({
    eventId: z.uuid(),
    eventType: z.literal("TASK_ASSIGNED"),
    createdAt: z.iso.datetime(),
    payload: taskAssignedPayloadSchema
});

export type NotificationEvent =
    z.infer<typeof notificationEventSchema>;

export type TaskAssignedPayload =
    z.infer<typeof taskAssignedPayloadSchema>;
