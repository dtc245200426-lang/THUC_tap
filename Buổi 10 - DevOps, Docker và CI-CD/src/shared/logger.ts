import pino from "pino";
import { env } from "../config/env";

export const logger = pino({
    level: env.LOG_LEVEL,

    base: {
        service: "task-management-api",
        instance: env.INSTANCE_ID
    },

    redact: {
        paths: [
            "password",
            "password_hash",
            "token",
            "accessToken",
            "refreshToken",
            "authorization",
            "req.headers.authorization",
            "req.headers.cookie"
        ],
        censor: "[REDACTED]"
    }
});
