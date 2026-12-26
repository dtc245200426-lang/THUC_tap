import { test, TestContext } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApiServer } from "../../src/exceptions/api-server";

async function startServer(
    t: TestContext,
    enableDemoError = true
): Promise<string> {
    const server = createApiServer(enableDemoError);

    const ready = once(server, "listening");
    server.listen(0, "127.0.0.1");
    await ready;

    t.after(() => new Promise<void>((resolve, reject) => {
        server.close(error => {
            if (error) {
                reject(error);
            } else {
                resolve();
            }
        });
    }));

    const address = server.address();

    assert.ok(address && typeof address !== "string");

    return `http://127.0.0.1:${address.port}`;
}

test("API01 - Successful premium response", async (t) => {
    // Arrange
    const url = await startServer(t);

    // Act
    const response = await fetch(
        `${url}/api/premium?age=51&isSmoker=true`
    );

    const body = await response.json() as {
        success: boolean;
        data: { premium: number };
        requestId: string;
    };

    // Assert
    assert.equal(response.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.premium, 225);
    assert.equal(
        response.headers.get("x-request-id"),
        body.requestId
    );
});

const errorCases = [
    {
        name: "API02 - Missing parameters",
        path: "/api/premium",
        status: 400,
        code: "MISSING_PARAMETERS"
    },
    {
        name: "API03 - Invalid age",
        path: "/api/premium?age=abc&isSmoker=false",
        status: 400,
        code: "INVALID_AGE"
    },
    {
        name: "API04 - Invalid smoker value",
        path: "/api/premium?age=25&isSmoker=abc",
        status: 400,
        code: "INVALID_SMOKER_VALUE"
    },
    {
        name: "API05 - Age under 18",
        path: "/api/premium?age=17&isSmoker=false",
        status: 422,
        code: "INVALID_AGE"
    },
    {
        name: "API06 - Resource not found",
        path: "/api/unknown",
        status: 404,
        code: "NOT_FOUND"
    }
];

for (const item of errorCases) {
    test(item.name, async (t) => {
        // Arrange
        const url = await startServer(t);

        // Act
        const response = await fetch(`${url}${item.path}`);

        const body = await response.json() as {
            success: boolean;
            statusCode: number;
            errorCode: string;
            requestId: string;
        };

        // Assert
        assert.equal(response.status, item.status);
        assert.equal(body.success, false);
        assert.equal(body.statusCode, item.status);
        assert.equal(body.errorCode, item.code);
        assert.equal("stack" in body, false);
        assert.equal(
            response.headers.get("x-request-id"),
            body.requestId
        );
    });
}

test("API07 - Hide internal error details", async (t) => {
    // Arrange
    const url = await startServer(t);

    // Act
    const response = await fetch(`${url}/api/demo-error`);

    const body = await response.json() as {
        success: boolean;
        errorCode: string;
        message: string;
        requestId: string;
    };

    // Assert
    assert.equal(response.status, 500);
    assert.equal(body.success, false);
    assert.equal(body.errorCode, "INTERNAL_SERVER_ERROR");
    assert.equal(body.message, "An unexpected error occurred");
    assert.equal("stack" in body, false);
    assert.equal("stacktrace" in body, false);

    assert.equal(
        JSON.stringify(body).includes(
            "Simulated internal server error"
        ),
        false
    );

    assert.equal(
        response.headers.get("x-request-id"),
        body.requestId
    );
});

test("API08 - Disable demo endpoint", async (t) => {
    // Arrange
    const url = await startServer(t, false);

    // Act
    const response = await fetch(`${url}/api/demo-error`);

    // Assert
    assert.equal(response.status, 404);
});
