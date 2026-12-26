export type LogLevel =
    | "TRACE"
    | "DEBUG"
    | "INFO"
    | "WARN"
    | "ERROR"
    | "FATAL";

const LOG_PRIORITY: Record<LogLevel, number> = {
    TRACE: 0,
    DEBUG: 1,
    INFO: 2,
    WARN: 3,
    ERROR: 4,
    FATAL: 5
};

export interface LogDetails {
    statusCode?: number;
    errorCode?: string;
    attempt?: number;
    maxAttempts?: number;
    status?: string;
    stack?: string;
}

export class Logger {
    constructor(
        private readonly minLevel: LogLevel = "INFO"
    ) {}

    log(
        level: LogLevel,
        event: string,
        requestId: string,
        details: LogDetails = {}
    ): void {
        if (
            LOG_PRIORITY[level] <
            LOG_PRIORITY[this.minLevel]
        ) {
            return;
        }

        const entry = {
            timestamp: new Date().toISOString(),
            level,
            event,
            requestId,
            ...details
        };

        const output = JSON.stringify(entry);

        if (level === "ERROR" || level === "FATAL") {
            console.error(output);
        } else if (level === "WARN") {
            console.warn(output);
        } else {
            console.log(output);
        }
    }
}

export const logger = new Logger("INFO");