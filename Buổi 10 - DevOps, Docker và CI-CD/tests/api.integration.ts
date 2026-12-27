import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

const baseUrl = process.env.TEST_BASE_URL
    ?? "http://localhost:3008";

async function request<T>(
    method: string,
    path: string,
    expected: number,
    token?: string,
    body?: unknown
): Promise<T> {
    const headers: Record<string, string> = {
        "Content-Type": "application/json"
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${baseUrl}${path}`, {
        method,
        headers,
        body: body === undefined
            ? undefined
            : JSON.stringify(body),
        signal: AbortSignal.timeout(15000)
    });

    assert.equal(
        response.status,
        expected,
        `${method} ${path}`
    );

    if (response.status === 204) {
        return undefined as T;
    }

    return await response.json() as T;
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

interface Tokens {
    accessToken: string;
    refreshToken: string;
}

interface Project {
    id: string;
    name: string;
}

interface Member {
    userId: string;
}

interface Task {
    id: string;
    title: string;
    status: string;
    version: number;
    assigneeId: string;
}

test("API integration workflow", async () => {
    const suffix = randomUUID().slice(0, 8);
    const email = `integration.${suffix}@example.test`;
    const memberEmail =
        `integration.member.${suffix}@example.test`;
    const password = "IntegrationTest!2026";

    await request("GET", "/health", 200);

    await request("GET", "/api/projects", 401);

    await request("POST", "/api/auth/register", 201,
        undefined, {
            email,
            password,
            fullName: "Integration Owner"
        });

    await request("POST", "/api/auth/register", 201,
        undefined, {
            email: memberEmail,
            password,
            fullName: "Integration Member"
        });

    const login = await request<ApiResponse<Tokens>>(
        "POST", "/api/auth/login", 200,
        undefined, { email, password }
    );

    const token = login.data.accessToken;

    assert.ok(token);

    await request(
        "GET", "/api/auth/me", 200, token
    );

    const project = await request<ApiResponse<Project>>(
        "POST", "/api/projects", 201, token, {
            name: `Integration Project ${suffix}`,
            description: "API integration testing"
        }
    );

    const projectId = project.data.id;

    assert.ok(projectId);

    const projects = await request<ApiResponse<Project[]>>(
        "GET", "/api/projects", 200, token
    );

    assert.ok(
        projects.data.some(p => p.id === projectId)
    );

    const member = await request<ApiResponse<Member>>(
        "POST",
        `/api/projects/${projectId}/members`,
        201, token, {
            email: memberEmail
        }
    );

    const memberId = member.data.userId;

    assert.ok(memberId);

    const memberLogin =
        await request<ApiResponse<Tokens>>(
            "POST", "/api/auth/login", 200,
            undefined, {
                email: memberEmail,
                password
            }
        );

    const memberToken = memberLogin.data.accessToken;

    const task = await request<ApiResponse<Task>>(
        "POST",
        `/api/projects/${projectId}/tasks`,
        201, token, {
            title: "Integration Test Task",
            description: "Testing task workflow",
            assigneeId: memberId,
            dueAt: null
        }
    );

    const taskId = task.data.id;
    const taskPath =
        `/api/projects/${projectId}/tasks/${taskId}`;

    assert.equal(task.data.status, "TODO");
    assert.equal(task.data.assigneeId, memberId);

    const updated = await request<ApiResponse<Task>>(
        "PATCH",
        `${taskPath}/status`,
        200,
        memberToken,
        {
            status: "IN_PROGRESS",
            version: task.data.version
        }
    );

    assert.equal(updated.data.status, "IN_PROGRESS");

    await request(
        "PATCH",
        `${taskPath}/status`,
        409,
        token,
        {
            status: "DONE",
            version: task.data.version
        }
    );

    const current = await request<ApiResponse<Task>>(
        "GET", taskPath, 200, token
    );

    assert.equal(current.data.status, "IN_PROGRESS");
    assert.ok(current.data.version > task.data.version);

    console.log("INTEGRATION WORKFLOW PASSED");
    console.log(`Project ID: ${projectId}`);
    console.log(`Task ID: ${taskId}`);
});
