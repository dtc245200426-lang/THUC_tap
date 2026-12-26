import { logger } from "../logging/logger";
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";

import { AppError } from "./app-error";
import { handleError } from "./global-exception-handler";
import { calculatePremium } from "../insurance/calculate-premium";

export function createApiServer(
    enableDemoError = false
) {
    return createServer((request, response) => {
        const requestId = randomUUID();

        logger.log(
            "INFO",
            "http.request.received",
            requestId
        );

        response.once("finish", () => {
            logger.log(
                "INFO",
                "http.request.completed",
                requestId,
                { statusCode: response.statusCode }
            );
        });

        try {
            const url = new URL(
                request.url ?? "/",
                "http://localhost"
            );

            if (
                request.method === "GET" &&
                url.pathname === "/api/premium"
            ) {
                const ageValue = url.searchParams.get("age");
                const smokerValue =
                    url.searchParams.get("isSmoker");

                if (
                    ageValue === null ||
                    ageValue.trim() === "" ||
                    smokerValue === null
                ) {
                    throw new AppError(
                        400,
                        "MISSING_PARAMETERS",
                        "Age and isSmoker are required"
                    );
                }

                const age = Number(ageValue);

                if (
                    !Number.isInteger(age) ||
                    age < 0
                ) {
                    throw new AppError(
                        400,
                        "INVALID_AGE",
                        "Age must be a valid integer"
                    );
                }

                if (
                    smokerValue !== "true" &&
                    smokerValue !== "false"
                ) {
                    throw new AppError(
                        400,
                        "INVALID_SMOKER_VALUE",
                        "isSmoker must be true or false"
                    );
                }

                if (age < 18) {
                    throw new AppError(
                        422,
                        "INVALID_AGE",
                        "Age must be at least 18"
                    );
                }

                const isSmoker = smokerValue === "true";

                const premium = calculatePremium(
                    age,
                    isSmoker
                );

                response.writeHead(200, {
                    "Content-Type": "application/json",
                    "X-Request-ID": requestId
                });

                response.end(JSON.stringify({
                    success: true,
                    data: {
                        age,
                        isSmoker,
                        premium
                    },
                    requestId
                }));

                return;
            }

            if (
                enableDemoError &&
                request.method === "GET" &&
                url.pathname === "/api/demo-error"
            ) {
                throw new Error(
                    "Simulated internal server error"
                );
            }

            throw new AppError(
                404,
                "NOT_FOUND",
                "Resource not found"
            );

        } catch (error) {
            handleError(error, response, requestId);
        }
    });
}
