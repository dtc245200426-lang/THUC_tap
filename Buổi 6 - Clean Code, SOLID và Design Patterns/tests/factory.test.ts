import { test } from "node:test";
import assert from "node:assert/strict";

import { PaymentFactory } from "../src/factory/payment-factory";
import { MomoPayment } from "../src/factory/momo-payment";
import { PaypalPayment } from "../src/factory/paypal-payment";

test("Create MoMo payment", () => {
    const payment = PaymentFactory.createPayment("MOMO");

    assert.ok(payment instanceof MomoPayment);
});

test("Create PayPal payment", () => {
    const payment = PaymentFactory.createPayment("PAYPAL");

    assert.ok(payment instanceof PaypalPayment);
});

test("Support lowercase payment type", () => {
    const payment = PaymentFactory.createPayment("momo");

    assert.ok(payment instanceof MomoPayment);
});

test("Reject unsupported payment method", () => {
    assert.throws(
        () => PaymentFactory.createPayment("UNKNOWN"),
        /Unsupported payment method/
    );
});