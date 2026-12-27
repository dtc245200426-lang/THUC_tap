import type {
    Request,
    Response,
    NextFunction
} from "express";

import { ZodError } from "zod";
import { AppError } from "../shared/app-error";
import { logger } from "../shared/logger";

export function notFound(
    _request: Request,
    _response: Response,
    next: NextFunction
): void {

    next(new AppError(
        404,
        "NOT_FOUND",
        "Resource not found"
    ));
}

export function errorHandler(
    error: unknown,
    _request: Request,
    response: Response,
    next: NextFunction
): void {

    if (response.headersSent) {
        next(error);
        return;
    }

    const requestId = response.locals.requestId;

    if (error instanceof ZodError) {

        response.status(400).json({
            success: false,
            error: {
                code: "VALIDATION_ERROR",
                message: "Invalid request data",
                details: error.issues.map(issue => ({
                    field: issue.path.join("."),
                    code: issue.code
                }))
            },
            requestId
        });

        return;
    }

    if (error instanceof AppError) {

        response.status(error.statusCode).json({
            success: false,
            error: {
                code: error.code,
                message: error.message
            },
            requestId
        });

        return;
    }

    if (typeof error === "object" && error !== null) {

        if ("type" in error && error.type === "entity.parse.failed") {
            response.status(400).json({
                success: false,
                error: {
                    code: "INVALID_JSON",
                    message: "Invalid JSON body"
                },
                requestId
            });
            return;
        }

        if ("type" in error && error.type === "entity.too.large") {
            response.status(413).json({
                success: false,
                error: {
                    code: "PAYLOAD_TOO_LARGE",
                    message: "Request body is too large"
                },
                requestId
            });
            return;
        }
    }

    logger.error({
        requestId,
        errorType: error instanceof Error
            ? error.name
            : "UnknownError"
    }, "Unhandled application error");

    response.status(500).json({
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "An unexpected error occurred"
        },
        requestId
    });
}
