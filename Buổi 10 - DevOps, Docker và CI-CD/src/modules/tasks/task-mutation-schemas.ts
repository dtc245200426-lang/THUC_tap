import { z } from "zod";
import { taskStatusSchema } from "./task-schemas";

const versionSchema = z.number()
    .int()
    .min(0)
    .max(2147483646);

export const updateTaskSchema = z.object({

    title: z.string()
        .trim()
        .min(1)
        .max(200)
        .optional(),

    description: z.string()
        .max(10000)
        .optional(),

    dueAt: z.iso.datetime({
        offset: true
    }).nullable().optional(),

    version: versionSchema

}).strict().refine(
    data =>
        data.title !== undefined ||
        data.description !== undefined ||
        data.dueAt !== undefined,
    "At least one field is required"
);

export const changeTaskStatusSchema = z.object({

    status: taskStatusSchema,

    version: versionSchema

}).strict();

export const assignTaskSchema = z.object({

    assigneeId: z.uuid().nullable(),

    version: versionSchema

}).strict();

export type UpdateTaskInput = z.infer<
    typeof updateTaskSchema
>;

export type ChangeTaskStatusInput = z.infer<
    typeof changeTaskStatusSchema
>;

export type AssignTaskInput = z.infer<
    typeof assignTaskSchema
>;
