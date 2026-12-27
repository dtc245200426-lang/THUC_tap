import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

const baseUrl = process.env.TEST_BASE_URL
    ?? "http://localhost:3008";

interface Result<T> {
    status: number;
    data: T;
}

async function call<T = unknown>(
    method: string,
    path: string,
    token?: string,
    body?: unknown
): Promise<Result<T>> {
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

    const result = response.status === 204
        ? undefined
        : await response.json();

    return {
        status: response.status,
        data: result?.data as T
    };
}

test("Security and concurrency integration", async () => {
    const suffix = randomUUID().slice(0, 8);
    const password = "SecurityTest!2026";
    const email = `security.${suffix}@example.test`;
    const outsiderEmail =
        `outsider.${suffix}@example.test`;

    const owner = await call(
        "POST", "/api/auth/register", undefined,
        {
            email,
            password,
            fullName: "Security Owner"
        }
    );

    assert.equal(owner.status, 201);

    const outsider = await call(
        "POST", "/api/auth/register", undefined,
        {
            email: outsiderEmail,
            password,
            fullName: "Outside User"
        }
    );

    assert.equal(outsider.status, 201);

    const login = await call<{ accessToken: string }>(
        "POST", "/api/auth/login", undefined,
        { email, password }
    );

    assert.equal(login.status, 200);

    const token = login.data.accessToken;

    const outsiderLogin = await call<{ accessToken: string }>(
        "POST", "/api/auth/login", undefined,
        {
            email: outsiderEmail,
            password
        }
    );

    assert.equal(outsiderLogin.status, 200);

    const outsiderToken =
        outsiderLogin.data.accessToken;

    const noToken = await call(
        "GET", "/api/projects"
    );

    assert.equal(noToken.status, 401);

    console.log("PASS: Missing JWT");

    const invalidToken = await call(
        "GET", "/api/projects", "invalid-token"
    );

    assert.equal(invalidToken.status, 401);

    console.log("PASS: Invalid JWT");

    const wrongPassword = await call(
        "POST", "/api/auth/login", undefined,
        {
            email,
            password: "IncorrectPassword"
        }
    );

    assert.equal(wrongPassword.status, 401);

    console.log("PASS: Invalid credentials");

    const project = await call<{ id: string }>(
        "POST", "/api/projects", token,
        {
            name: `Security Project ${suffix}`,
            description: "Security integration test"
        }
    );

    assert.equal(project.status, 201);

    const projectPath =
        `/api/projects/${project.data.id}`;

    const forbidden = await call(
        "GET", projectPath, outsiderToken
    );

    assert.equal(forbidden.status, 404);

    console.log("PASS: Project access isolation");

    const task = await call<{ id: string; version: number }>(
        "POST",
        `${projectPath}/tasks`,
        token,
        {
            title: "Concurrency Test Task",
            description: "Testing optimistic locking",
            assigneeId: null,
            dueAt: null
        }
    );

    assert.equal(task.status, 201);

    const taskPath =
        `${projectPath}/tasks/${task.data.id}`;

    const search = encodeURIComponent(
        "' OR 1=1 --"
    );

    const injection = await call<{ items: unknown[] }>(
        "GET",
        `${projectPath}/tasks?q=${search}`,
        token
    );

    assert.equal(injection.status, 200);
    assert.equal(injection.data.items.length, 0);

    console.log("PASS: SQL injection search test");

    const version = task.data.version;

    const results = await Promise.all([
        call(
            "PATCH",
            `${taskPath}/status`,
            token,
            {
                status: "IN_PROGRESS",
                version
            }
        ),
        call(
            "PATCH",
            `${taskPath}/status`,
            token,
            {
                status: "DONE",
                version
            }
        )
    ]);

    const statuses = results
        .map(result => result.status)
        .sort((a, b) => a - b);

    assert.deepEqual(statuses, [200, 409]);

    console.log("PASS: Optimistic locking");
    console.log(`Concurrent responses: ${statuses}`);

    const logout = await call(
        "POST", "/api/auth/logout", token
    );

    assert.equal(logout.status, 204);

    const revoked = await call(
        "GET", "/api/auth/me", token
    );

    assert.equal(revoked.status, 401);

    console.log("PASS: JWT session revocation");
    console.log("SECURITY AND CONCURRENCY PASSED");
});

