import swaggerUi from "swagger-ui-express";
import { openapiSpec } from "./docs/openapi";

import express, {
    type Request,
    type Response
} from "express";

import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env";
import { AppError } from "./shared/app-error";

import { authRouter } from "./modules/auth/auth-routes";
import { projectRouter } from "./modules/projects/project-routes";

import { requestLogger } from "./middlewares/request-logger";

import {
    notFound,
    errorHandler
} from "./middlewares/error-handler";

export const app = express();

const allowedOrigins = new Set(
    env.CORS_ORIGINS
        .split(",")
        .map(origin => origin.trim())
        .filter(Boolean)
);

app.disable("x-powered-by");

app.use(requestLogger);
app.use(helmet());

app.use(cors({
    origin(origin, callback) {

        if (!origin || allowedOrigins.has(origin)) {
            callback(null, true);
            return;
        }

        callback(new AppError(
            403,
            "CORS_DENIED",
            "Origin is not allowed"
        ));
    },

    methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS"
    ],

    allowedHeaders: [
        "Content-Type",
        "Authorization"
    ],

    exposedHeaders: [
        "X-Request-ID"
    ]
}));

app.use(express.json({
    limit: "100kb"
}));

app.get("/health", (
    _request: Request,
    response: Response
) => {
    response.status(200).json({
        status: "OK",
        service: "Advanced Task Management System",
        instance: env.INSTANCE_ID
    });
});

app.use("/api/auth", authRouter);
app.use("/api/projects", projectRouter);

app.get("/openapi.json", (_request, response) => {
    response.json(openapiSpec);
});

app.use(
    "/docs",
    swaggerUi.serve,
    swaggerUi.setup(openapiSpec, {
        customSiteTitle: "Advanced Task Management API",
        swaggerOptions: {
            persistAuthorization: false
        }
    })
);

app.use(notFound);
app.use(errorHandler);

