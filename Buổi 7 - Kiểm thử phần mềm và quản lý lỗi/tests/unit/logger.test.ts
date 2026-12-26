import { test } from "node:test";
import assert from "node:assert/strict";
import { Logger } from "../../src/logging/logger";

test("LOG01 - Generate structured JSON log", (t) => {
    // Arrange
    const entries: string[] = [];

    t.mock.method(console, "log", (message: unknown) => {
        entries.push(String(message));
    });

    const logger = new Logger("DEBUG");

    // Act
    logger.log(
        "INFO",
        "payment.completed",
        "request-001",
        { statusCode: 200 }
    );

    // Assert
    assert.equal(entries.length, 1);

    const entry = JSON.parse(entries[0]);

    assert.equal(entry.level, "INFO");
    assert.equal(entry.event, "payment.completed");
    assert.equal(entry.requestId, "request-001");
    assert.equal(entry.statusCode, 200);
    assert.ok(entry.timestamp);
});

test("LOG02 - Filter logs below minimum level", (t) => {
    // Arrange
    const entries: string[] = [];

    t.mock.method(console, "log", (message: unknown) => {
        entries.push(String(message));
    });

    const logger = new Logger("INFO");

    // Act
    logger.log("TRACE", "trace.event", "request-002");
    logger.log("DEBUG", "debug.event", "request-002");
    logger.log("INFO", "info.event", "request-002");

    // Assert
    assert.equal(entries.length, 1);
    assert.equal(JSON.parse(entries[0]).level, "INFO");
});

test("LOG03 - Preserve correlation ID", (t) => {
    // Arrange
    const entries: string[] = [];

    const capture = (message: unknown) => {
        entries.push(String(message));
    };

    t.mock.method(console, "log", capture);
    t.mock.method(console, "warn", capture);
    t.mock.method(console, "error", capture);

    const logger = new Logger("INFO");
    const requestId = "request-003";

    // Act
    logger.log("INFO", "request.received", requestId);
    logger.log("WARN", "request.retry", requestId);
    logger.log("ERROR", "request.failed", requestId);

    // Assert
    assert.equal(entries.length, 3);

    for (const output of entries) {
        const entry = JSON.parse(output);
        assert.equal(entry.requestId, requestId);
    }

    assert.deepEqual(
        entries.map(output => JSON.parse(output).level),
        ["INFO", "WARN", "ERROR"]
    );
});
