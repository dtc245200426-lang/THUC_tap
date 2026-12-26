import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";

import { OrderService } from "../../src/order/order-service";
import { SqliteOrderRepository } from "../../src/integration/sqlite-order-repository";

function createTestDatabase(): DatabaseSync {
    const db = new DatabaseSync(":memory:");

    db.exec(`
        CREATE TABLE orders (
            id INTEGER PRIMARY KEY,
            total_amount REAL NOT NULL,
            status TEXT NOT NULL
                CHECK (status IN (
                    'PENDING', 'PAID', 'CANCELLED'
                ))
        );

        INSERT INTO orders (id, total_amount, status)
        VALUES (1, 500, 'PENDING');
    `);

    return db;
}

test("IT01 - Update database after successful payment", async (t) => {
    // Arrange
    const db = createTestDatabase();

    t.after(() => db.close());

    const repository = new SqliteOrderRepository(db);

    const paymentGateway = {
        charge: async () => true
    };

    const service = new OrderService(
        paymentGateway,
        repository
    );

    // Act
    const result = await service.completeOrder(1, {
        token: "test-card-token"
    });

    const order = await repository.findById(1);

    // Assert
    assert.equal(result, true);
    assert.equal(order?.status, "PAID");
    assert.equal(order?.totalAmount, 500);
});

test("IT02 - Keep pending status when payment fails", async (t) => {
    // Arrange
    const db = createTestDatabase();

    t.after(() => db.close());

    const repository = new SqliteOrderRepository(db);

    const paymentGateway = {
        charge: async () => false
    };

    const service = new OrderService(
        paymentGateway,
        repository
    );

    // Act
    const result = await service.completeOrder(1, {
        token: "test-card-token"
    });

    const order = await repository.findById(1);

    // Assert
    assert.equal(result, false);
    assert.equal(order?.status, "PENDING");
});

test("IT03 - Reject nonexistent order", async (t) => {
    // Arrange
    const db = createTestDatabase();

    t.after(() => db.close());

    const repository = new SqliteOrderRepository(db);

    const paymentGateway = {
        charge: async () => true
    };

    const service = new OrderService(
        paymentGateway,
        repository
    );

    // Act
    const action = () => service.completeOrder(999, {
        token: "test-card-token"
    });

    // Assert
    await assert.rejects(
        action,
        /Invalid order status/
    );
});