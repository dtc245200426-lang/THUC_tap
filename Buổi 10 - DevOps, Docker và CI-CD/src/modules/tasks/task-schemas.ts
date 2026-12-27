import { z } from "zod";

export const taskIdSchema = z.uuid();

export const taskStatusSchema = z.enum([
    "TODO",
    "IN_PROGRESS",
    "DONE"
]);

export const createTaskSchema = z.object({

    title: z.string()
        .trim()
        .min(1)
        .max(200),

    description: z.string()
        .max(10000)
        .default(""),

    assigneeId: z.uuid()
        .nullable()
        .default(null),

    dueAt: z.iso.datetime({ offset: true })
        .nullable()
        .default(null)

}).strict();

export const listTasksSchema = z.object({

    page: z.coerce.number()
        .int()
        .min(1)
        .max(10000)
        .default(1),

    limit: z.coerce.number()
        .int()
        .min(1)
        .max(100)
        .default(20),

    status: taskStatusSchema.optional(),

    assigneeId: z.uuid().optional(),

    dueFrom: z.iso.datetime({
        offset: true
    }).optional(),

    dueTo: z.iso.datetime({
        offset: true
    }).optional(),

    q: z.string()
        .trim()
        .min(1)
        .max(200)
        .optional()

}).strict().refine(

    data => !data.dueFrom ||
        !data.dueTo ||
        Date.parse(data.dueFrom) <= Date.parse(data.dueTo),

    "Invalid due date range"
);

export type TaskStatus = z.infer<
    typeof taskStatusSchema
>;

export type CreateTaskInput = z.infer<
    typeof createTaskSchema
>;

export type ListTasksInput = z.infer<
    typeof listTasksSchema
>;
