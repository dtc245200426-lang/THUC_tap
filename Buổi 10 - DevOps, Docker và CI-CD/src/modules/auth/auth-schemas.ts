import { z } from "zod";

export const registerSchema = z.object({
    email: z.string()
        .trim()
        .toLowerCase()
        .max(254)
        .pipe(z.email()),

    fullName: z.string()
        .trim()
        .min(1)
        .max(120),

    password: z.string()
        .min(8)
        .max(72)
        .refine(
            value => Buffer.byteLength(value, "utf8") <= 72
        )
}).strict();

export type RegisterInput = z.infer<
    typeof registerSchema
>;

export const loginSchema = z.object({
    email: z.string()
        .trim()
        .toLowerCase()
        .max(254)
        .pipe(z.email()),

    password: z.string()
        .min(1)
        .max(72)
        .refine(
            value => Buffer.byteLength(value, "utf8") <= 72
        )
}).strict();

export const refreshSchema = z.object({
    refreshToken: z.string()
        .min(1)
        .max(4096)
}).strict();
