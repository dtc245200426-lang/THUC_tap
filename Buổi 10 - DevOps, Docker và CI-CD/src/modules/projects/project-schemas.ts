import { z } from "zod";

export const projectIdSchema = z.uuid();

export const createProjectSchema = z.object({

    name: z.string()
        .trim()
        .min(1)
        .max(150),

    description: z.string()
        .max(5000)
        .default("")

}).strict();

export const updateProjectSchema = z.object({

    name: z.string()
        .trim()
        .min(1)
        .max(150)
        .optional(),

    description: z.string()
        .max(5000)
        .optional()

}).strict().refine(
    data => Object.keys(data).length > 0,
    "At least one field is required"
);

export type CreateProjectInput = z.infer<
    typeof createProjectSchema
>;

export type UpdateProjectInput = z.infer<
    typeof updateProjectSchema
>;
