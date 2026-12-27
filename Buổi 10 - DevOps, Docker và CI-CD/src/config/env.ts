import "dotenv/config";
import { z } from "zod";

const port = z.coerce.number().int().min(1).max(65535);

const envSchema = z.object({
    NODE_ENV: z.enum([
        "development",
        "test",
        "production"
    ]).default("development"),

    PORT: port.default(3008),
    INSTANCE_ID: z.string().min(1).default("local"),

    LOG_LEVEL: z.enum([
        "debug",
        "info",
        "warn",
        "error",
        "fatal",
        "silent"
    ]).default("info"),

    POSTGRES_USER: z.string().min(1),
    POSTGRES_PASSWORD: z.string().min(16),
    POSTGRES_DB: z.string().min(1),

    DB_HOST: z.string().min(1),
    DB_PORT: port,

    REDIS_HOST: z.string().min(1),
    REDIS_PORT: port,
    REDIS_PASSWORD: z.string().min(16),

    CACHE_TTL_SECONDS: z.coerce.number()
        .int().positive(),

    RABBITMQ_HOST: z.string().min(1),
    RABBITMQ_PORT: port,
    RABBITMQ_USER: z.string().min(1),
    RABBITMQ_PASSWORD: z.string().min(16),

    JWT_ACCESS_SECRET: z.string().min(32),
    JWT_REFRESH_SECRET: z.string().min(32),

    ACCESS_TOKEN_TTL_SECONDS: z.coerce.number()
        .int().positive(),

    REFRESH_TOKEN_TTL_SECONDS: z.coerce.number()
        .int().positive(),

    CORS_ORIGINS: z.string().min(1),

    SMTP_HOST: z.string().min(1),
    SMTP_PORT: port,
    SMTP_FROM: z.email()
}).refine(
    data => data.JWT_ACCESS_SECRET !== data.JWT_REFRESH_SECRET,
    {
        message: "JWT secrets must be different",
        path: ["JWT_REFRESH_SECRET"]
    }
);

const result = envSchema.safeParse(process.env);

if (!result.success) {
    const fields = result.error.issues
        .map(issue => issue.path.join("."))
        .join(", ");

    throw new Error(
        "Invalid environment variables: " + fields
    );
}

export const env = result.data;
