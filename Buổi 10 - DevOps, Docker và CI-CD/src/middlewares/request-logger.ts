import { randomUUID } from "node:crypto";
import type {
    Request,
    Response,
    NextFunction
} from "express";

import { logger } from "../shared/logger";

export function requestLogger(
    request: Request,
    response: Response,
    next: NextFunction
): void {

    const requestId = randomUUID();
    const startedAt = Date.now();

    response.locals.requestId = requestId;
    response.setHeader("X-Request-ID", requestId);

    response.on("finish", () => {

        logger.info({
            requestId,
            method: request.method,
            path: request.path,
            statusCode: response.statusCode,
            durationMs: Date.now() - startedAt
        }, "HTTP request completed");

    });

    next();
}
