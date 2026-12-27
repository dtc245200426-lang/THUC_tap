type Schema = Record<string, unknown>;

const ref = (name: string) => ({
    $ref: `#/components/schemas/${name}`
});

const uuid = {
    type: "string",
    format: "uuid"
};

const dateTime = {
    type: "string",
    format: "date-time"
};

const text = {
    type: "string"
};

const version = {
    type: "integer",
    minimum: 0
};

const status = {
    type: "string",
    enum: ["TODO", "IN_PROGRESS", "DONE"]
};

const role = {
    type: "string",
    enum: ["OWNER", "MEMBER"]
};

const object = (
    properties: Schema,
    required: string[] = []
) => ({
    type: "object",
    properties,
    required
});

const array = (items: Schema) => ({
    type: "array",
    items
});

const schemas = {
    ErrorResponse: object({
        success: { type: "boolean", example: false },
        error: object({
            code: text,
            message: text
        }, ["code", "message"]),
        requestId: uuid
    }),

    RegisterInput: object({
        email: { type: "string", format: "email" },
        password: { type: "string", format: "password" },
        fullName: text
    }, ["email", "password", "fullName"]),

    LoginInput: object({
        email: { type: "string", format: "email" },
        password: { type: "string", format: "password" }
    }, ["email", "password"]),

    RefreshInput: object({
        refreshToken: text
    }, ["refreshToken"]),

    User: object({
        id: uuid,
        email: { type: "string", format: "email" },
        fullName: text,
        createdAt: dateTime
    }),

    Tokens: object({
        accessToken: text,
        refreshToken: text,
        expiresIn: { type: "integer" }
    }),

    ProjectInput: object({
        name: text,
        description: text
    }, ["name"]),

    ProjectUpdate: object({
        name: text,
        description: text
    }),

    Project: object({
        id: uuid,
        name: text,
        description: text,
        createdBy: uuid,
        memberRole: role,
        createdAt: dateTime,
        updatedAt: dateTime
    }),

    MemberInput: object({
        email: { type: "string", format: "email" }
    }, ["email"]),

    Member: object({
        userId: uuid,
        email: { type: "string", format: "email" },
        fullName: text,
        role,
        joinedAt: dateTime
    }),

    TaskInput: object({
        title: text,
        description: text,
        assigneeId: { ...uuid, nullable: true },
        dueAt: { ...dateTime, nullable: true }
    }, ["title"]),

    TaskUpdate: object({
        title: text,
        description: text,
        dueAt: { ...dateTime, nullable: true },
        version
    }, ["version"]),

    TaskStatusUpdate: object({
        status,
        version
    }, ["status", "version"]),

    TaskAssignment: object({
        assigneeId: { ...uuid, nullable: true },
        version
    }, ["assigneeId", "version"]),

    Task: object({
        id: uuid,
        projectId: uuid,
        title: text,
        description: text,
        status,
        assigneeId: { ...uuid, nullable: true },
        createdBy: uuid,
        dueAt: { ...dateTime, nullable: true },
        version,
        createdAt: dateTime,
        updatedAt: dateTime
    }),

    TaskPage: object({
        items: array(ref("Task")),
        total: { type: "integer" },
        page: { type: "integer" },
        limit: { type: "integer" },
        totalPages: { type: "integer" }
    }),

    Activity: object({
        id: text,
        taskId: uuid,
        actorId: uuid,
        actorName: text,
        action: {
            type: "string",
            enum: [
                "CREATED",
                "UPDATED",
                "ASSIGNED",
                "STATUS_CHANGED"
            ]
        },
        oldStatus: { ...text, nullable: true },
        newStatus: { ...text, nullable: true },
        createdAt: dateTime
    })
};

const parameter = (
    name: string,
    location: "path" | "query",
    schema: Schema,
    required = false
) => ({
    name,
    in: location,
    required: location === "path" || required,
    schema
});

const projectId = parameter(
    "projectId", "path", uuid
);

const taskId = parameter(
    "taskId", "path", uuid
);

const userId = parameter(
    "userId", "path", uuid
);

const taskFilters = [
    parameter("page", "query", {
        type: "integer",
        minimum: 1,
        default: 1
    }),
    parameter("limit", "query", {
        type: "integer",
        minimum: 1,
        maximum: 100,
        default: 20
    }),
    parameter("status", "query", status),
    parameter("assigneeId", "query", uuid),
    parameter("dueFrom", "query", dateTime),
    parameter("dueTo", "query", dateTime),
    parameter("q", "query", text)
];

const descriptions: Record<string, string> = {
    "200": "Successful operation",
    "201": "Resource created",
    "204": "No content",
    "400": "Invalid request",
    "401": "Authentication required",
    "403": "Permission denied",
    "404": "Resource not found",
    "409": "Conflict or outdated version",
    "422": "Business validation failed",
    "500": "Internal server error"
};

interface OperationOptions {
    public?: boolean;
    body?: string;
    parameters?: Schema[];
    errors?: string[];
}

function operation(
    tag: string,
    summary: string,
    successCode: string,
    dataSchema?: Schema,
    options: OperationOptions = {}
) {
    const responses: Record<string, Schema> = {};

    responses[successCode] = {
        description: descriptions[successCode],
        ...(dataSchema ? {
            content: {
                "application/json": {
                    schema: object({
                        success: {
                            type: "boolean",
                            example: true
                        },
                        data: dataSchema
                    }, ["success", "data"])
                }
            }
        } : {})
    };

    const errors = new Set([
        "500",
        ...(options.public ? [] : ["401"]),
        ...(options.errors ?? [])
    ]);

    for (const code of errors) {
        responses[code] = {
            description: descriptions[code],
            content: {
                "application/json": {
                    schema: ref("ErrorResponse")
                }
            }
        };
    }

    return {
        tags: [tag],
        summary,
        security: options.public
            ? []
            : [{ bearerAuth: [] }],
        ...(options.parameters ? {
            parameters: options.parameters
        } : {}),
        ...(options.body ? {
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: ref(options.body)
                    }
                }
            }
        } : {}),
        responses
    };
}

const P = "/api/projects/{projectId}";
const T = `${P}/tasks/{taskId}`;

export const openapiSpec = {
    openapi: "3.0.3",

    info: {
        title: "Advanced Task Management API",
        version: "1.0.0",
        description: "REST API for advanced task management."
    },

    servers: [
        { url: "/", description: "Application server" }
    ],

    tags: [
        { name: "System" },
        { name: "Authentication" },
        { name: "Projects" },
        { name: "Project Members" },
        { name: "Tasks" },
        { name: "Activity Logs" }
    ],

    components: {
        schemas,
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT"
            }
        }
    },

    paths: {
        "/health": {
            get: {
                tags: ["System"],
                summary: "Application health check",
                security: [],
                responses: {
                    "200": {
                        description: "Application is running",
                        content: {
                            "application/json": {
                                schema: object({
                                    status: text,
                                    service: text,
                                    instance: text
                                })
                            }
                        }
                    }
                }
            }
        },

        "/api/auth/register": {
            post: operation(
                "Authentication", "Register user",
                "201", ref("User"),
                {
                    public: true,
                    body: "RegisterInput",
                    errors: ["400", "409"]
                }
            )
        },

        "/api/auth/login": {
            post: operation(
                "Authentication", "Login",
                "200", ref("Tokens"),
                {
                    public: true,
                    body: "LoginInput",
                    errors: ["400", "401"]
                }
            )
        },

        "/api/auth/refresh": {
            post: operation(
                "Authentication", "Refresh access token",
                "200", ref("Tokens"),
                {
                    public: true,
                    body: "RefreshInput",
                    errors: ["400", "401"]
                }
            )
        },

        "/api/auth/me": {
            get: operation(
                "Authentication", "Current user profile",
                "200", ref("User")
            )
        },

        "/api/auth/logout": {
            post: operation(
                "Authentication", "Revoke current session",
                "204"
            )
        },

        "/api/projects": {
            get: operation(
                "Projects", "List my projects",
                "200", array(ref("Project"))
            ),
            post: operation(
                "Projects", "Create project",
                "201", ref("Project"),
                {
                    body: "ProjectInput",
                    errors: ["400"]
                }
            )
        },

        [P]: {
            get: operation(
                "Projects", "Get project detail",
                "200", ref("Project"),
                {
                    parameters: [projectId],
                    errors: ["400", "404"]
                }
            ),
            patch: operation(
                "Projects", "Update project",
                "200", ref("Project"),
                {
                    parameters: [projectId],
                    body: "ProjectUpdate",
                    errors: ["400", "403", "404"]
                }
            ),
            delete: operation(
                "Projects", "Delete project",
                "204", undefined,
                {
                    parameters: [projectId],
                    errors: ["400", "403", "404"]
                }
            )
        },

        [`${P}/members`]: {
            get: operation(
                "Project Members", "List project members",
                "200", array(ref("Member")),
                {
                    parameters: [projectId],
                    errors: ["400", "403", "404"]
                }
            ),
            post: operation(
                "Project Members", "Add member by email",
                "201", ref("Member"),
                {
                    parameters: [projectId],
                    body: "MemberInput",
                    errors: ["400", "403", "404", "409"]
                }
            )
        },

        [`${P}/members/{userId}`]: {
            delete: operation(
                "Project Members", "Remove project member",
                "204", undefined,
                {
                    parameters: [projectId, userId],
                    errors: ["400", "403", "404", "409"]
                }
            )
        },

        [`${P}/tasks`]: {
            get: operation(
                "Tasks", "List, search and filter tasks",
                "200", ref("TaskPage"),
                {
                    parameters: [
                        projectId,
                        ...taskFilters
                    ],
                    errors: ["400", "404"]
                }
            ),
            post: operation(
                "Tasks", "Create a task",
                "201", ref("Task"),
                {
                    parameters: [projectId],
                    body: "TaskInput",
                    errors: ["400", "404", "422"]
                }
            )
        },

        [T]: {
            get: operation(
                "Tasks", "Get task details",
                "200", ref("Task"),
                {
                    parameters: [projectId, taskId],
                    errors: ["400", "404"]
                }
            ),
            patch: operation(
                "Tasks", "Update task",
                "200", ref("Task"),
                {
                    parameters: [projectId, taskId],
                    body: "TaskUpdate",
                    errors: ["400", "403", "404", "409"]
                }
            ),
            delete: operation(
                "Tasks", "Delete task",
                "204", undefined,
                {
                    parameters: [
                        projectId,
                        taskId,
                        parameter(
                            "version", "query",
                            version, true
                        )
                    ],
                    errors: ["400", "403", "404", "409"]
                }
            )
        },

        [`${T}/status`]: {
            patch: operation(
                "Tasks", "Change task status",
                "200", ref("Task"),
                {
                    parameters: [projectId, taskId],
                    body: "TaskStatusUpdate",
                    errors: ["400", "403", "404", "409"]
                }
            )
        },

        [`${T}/assignee`]: {
            patch: operation(
                "Tasks", "Assign or unassign task",
                "200", ref("Task"),
                {
                    parameters: [projectId, taskId],
                    body: "TaskAssignment",
                    errors: [
                        "400", "403", "404", "409", "422"
                    ]
                }
            )
        },

        [`${T}/activities`]: {
            get: operation(
                "Activity Logs", "Get task activity history",
                "200", array(ref("Activity")),
                {
                    parameters: [projectId, taskId],
                    errors: ["400", "404"]
                }
            )
        }
    }
};
