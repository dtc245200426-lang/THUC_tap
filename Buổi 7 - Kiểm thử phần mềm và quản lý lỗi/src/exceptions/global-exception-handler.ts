import { ServerResponse } from "node:http";
import { AppError } from "./app-error";
import { logger } from "../logging/logger";

export function handleError(
    error: unknown,
    response: ServerResponse,
    requestId: string
): void {
    const knownError = error instanceof AppError;

    const statusCode = knownError
        ? error.statusCode
        : 500;

    const errorCode = knownError
        ? error.errorCode
        : "INTERNAL_SERVER_ERROR";

    const message = knownError
        ? error.message
        : "An unexpected error occurred";

    const stack = !knownError && error instanceof Error
        ? error.stack?.split("\n")
            .filter(line => line.trimStart().startsWith("at "))
            .join("\n")
        : undefined;

    logger.log(
        knownError ? "WARN" : "ERROR",
        "http.request.failed",
        requestId,
        {
            errorCode,
            statusCode,
            stack
        }
    );

    response.writeHead(statusCode, {
        "Content-Type": "application/json",
        "X-Request-ID": requestId
    });

    response.end(JSON.stringify({
        success: false,
        statusCode,
        errorCode,
        message,
        requestId
    }));
}