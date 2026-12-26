import { test } from "node:test";
import assert from "node:assert/strict";

import { Order } from "../src/order-processing/order";
import { OrderValidator } from "../src/order-processing/order-validator";
import { OrderCalculator } from "../src/order-processing/order-calculator";
import { IEmailService } from "../src/order-processing/interfaces";
import { InMemoryOrderRepository } from "../src/order-processing/order-repository";
import { OrderProcessor } from "../src/order-processing/order-processor";

class MockEmailService implements IEmailService {
    messages: string[] = [];

    send(
        email: string,
        subject: string,
        message: string
    ): void {
        this.messages.push(message);
    }
}

function createOrder(): Order {
    return {
        id: 1,
        userEmail: "customer@example.com",
        items: [
            {
                productName: "Keyboard",
                price: 350000,
                quantity: 2
            },
            {
                productName: "Mouse",
                price: 150000,
                quantity: 1
            }
        ],
        totalPrice: 0
    };
}

function createProcessor() {
    const repository = new InMemoryOrderRepository();
    const emailService = new MockEmailService();

    const processor = new OrderProcessor(
        new OrderValidator(),
        new OrderCalculator(),
        repository,
        emailService
    );

    return { processor, repository, emailService };
}

test("Calculate total order price", () => {
    const { processor } = createProcessor();

    const order = processor.process(createOrder());

    assert.equal(order.totalPrice, 850000);
});

test("Save order to repository", () => {
    const { processor, repository } = createProcessor();

    processor.process(createOrder());

    assert.equal(repository.findAll().length, 1);
    assert.equal(repository.findAll()[0].totalPrice, 850000);
});

test("Send order confirmation email", () => {
    const { processor, emailService } = createProcessor();

    processor.process(createOrder());

    assert.equal(emailService.messages.length, 1);
    assert.equal(
        emailService.messages[0],
        "Total: 850000 VND"
    );
});

test("Reject empty order", () => {
    const { processor, repository, emailService } =
        createProcessor();

    const order = createOrder();
    order.items = [];

    assert.throws(
        () => processor.process(order),
        /Order must have items/
    );

    assert.equal(repository.findAll().length, 0);
    assert.equal(emailService.messages.length, 0);
});

test("Reject invalid product price", () => {
    const { processor } = createProcessor();

    const order = createOrder();
    order.items[0].price = -1000;

    assert.throws(
        () => processor.process(order),
        /Invalid product price/
    );
});

test("Reject invalid product quantity", () => {
    const { processor } = createProcessor();

    const order = createOrder();
    order.items[0].quantity = 0;

    assert.throws(
        () => processor.process(order),
        /Invalid product quantity/
    );
});