import { test, mock } from "node:test";
import assert from "node:assert/strict";

import { Order } from "../../src/order/order";
import { OrderService } from "../../src/order/order-service";
import { CardDetails } from "../../src/order/order";

test("TC01 - Complete order successfully", async () => {
    // Arrange
    const order: Order = {
        id: 1,
        totalAmount: 500,
        status: "PENDING"
    };

    const cardDetails: CardDetails = {
        token: "test-card-token"
    };

    const findById = mock.fn(
        async (_id: number) => order
    );

    const charge = mock.fn(
        async (_amount: number, _card: CardDetails) => true
    );

    const save = mock.fn(
        async (savedOrder: Order) => {
            assert.equal(savedOrder.status, "PAID");
        }
    );

    const orderRepository = { findById, save };
    const paymentGateway = { charge };

    const service = new OrderService(
        paymentGateway,
        orderRepository
    );

    // Act
    const result = await service.completeOrder(
        1,
        cardDetails
    );

    // Assert
    assert.equal(result, true);
    assert.equal(order.status, "PAID");

    assert.equal(findById.mock.callCount(), 1);
    assert.equal(charge.mock.callCount(), 1);
    assert.equal(save.mock.callCount(), 1);

    assert.deepEqual(
        findById.mock.calls[0].arguments,
        [1]
    );

    assert.deepEqual(
        charge.mock.calls[0].arguments,
        [500, cardDetails]
    );

    assert.deepEqual(
        save.mock.calls[0].arguments,
        [order]
    );
});

test("TC02 - Payment failed", async () => {
    // Arrange
    const order: Order = {
        id: 2,
        totalAmount: 500,
        status: "PENDING"
    };

    const findById = mock.fn(async () => order);
    const charge = mock.fn(async () => false);
    const save = mock.fn(async (_order: Order) => {});

    const service = new OrderService(
        { charge },
        { findById, save }
    );

    // Act
    const result = await service.completeOrder(2, {
        token: "test-card-token"
    });

    // Assert
    assert.equal(result, false);
    assert.equal(order.status, "PENDING");
    assert.equal(charge.mock.callCount(), 1);
    assert.equal(save.mock.callCount(), 0);
});

test("TC03 - Order does not exist", async () => {
    // Arrange
    const findById = mock.fn(async () => null);
    const charge = mock.fn(async () => true);
    const save = mock.fn(async (_order: Order) => {});

    const service = new OrderService(
        { charge },
        { findById, save }
    );

    // Act
    const action = () => service.completeOrder(99, {
        token: "test-card-token"
    });

    // Assert
    await assert.rejects(action, /Invalid order status/);

    assert.equal(charge.mock.callCount(), 0);
    assert.equal(save.mock.callCount(), 0);
});

test("TC04 - Reject already paid order", async () => {
    // Arrange
    const order: Order = {
        id: 3,
        totalAmount: 500,
        status: "PAID"
    };

    const findById = mock.fn(async () => order);
    const charge = mock.fn(async () => true);
    const save = mock.fn(async (_order: Order) => {});

    const service = new OrderService(
        { charge },
        { findById, save }
    );

    // Act
    const action = () => service.completeOrder(3, {
        token: "test-card-token"
    });

    // Assert
    await assert.rejects(action, /Invalid order status/);

    assert.equal(charge.mock.callCount(), 0);
    assert.equal(save.mock.callCount(), 0);
});