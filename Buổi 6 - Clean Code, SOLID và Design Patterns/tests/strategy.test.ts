import { test } from "node:test";
import assert from "node:assert/strict";

import { GHNShipping } from "../src/strategy/ghn-shipping";
import { VTPShipping } from "../src/strategy/vtp-shipping";
import { GrabExpressShipping } from "../src/strategy/grab-express-shipping";
import { JTExpressShipping } from "../src/strategy/jt-express-shipping";
import { ShippingFeeCalculator } from "../src/strategy/shipping-fee-calculator";

test("Calculate GHN shipping fee", () => {
    const calculator = new ShippingFeeCalculator(
        new GHNShipping()
    );

    assert.equal(calculator.calculateFee(10, 2), 45000);
});

test("Calculate Viettel Post shipping fee", () => {
    const calculator = new ShippingFeeCalculator(
        new VTPShipping()
    );

    assert.equal(calculator.calculateFee(10, 2), 44000);
});

test("Calculate GrabExpress shipping fee", () => {
    const calculator = new ShippingFeeCalculator(
        new GrabExpressShipping()
    );

    assert.equal(calculator.calculateFee(10, 2), 53000);
});

test("Calculate J&T Express shipping fee", () => {
    const calculator = new ShippingFeeCalculator(
        new JTExpressShipping()
    );

    assert.equal(calculator.calculateFee(10, 2), 44000);
});

test("Change shipping strategy at runtime", () => {
    const calculator = new ShippingFeeCalculator(
        new GHNShipping()
    );

    assert.equal(calculator.calculateFee(10, 2), 45000);

    calculator.setStrategy(new GrabExpressShipping());

    assert.equal(calculator.calculateFee(10, 2), 53000);

    calculator.setStrategy(new JTExpressShipping());

    assert.equal(calculator.calculateFee(10, 2), 44000);
});

test("Reject invalid distance", () => {
    const calculator = new ShippingFeeCalculator(
        new GHNShipping()
    );

    assert.throws(
        () => calculator.calculateFee(-1, 2),
        /Invalid shipping distance/
    );
});

test("Reject invalid weight", () => {
    const calculator = new ShippingFeeCalculator(
        new GHNShipping()
    );

    assert.throws(
        () => calculator.calculateFee(10, 0),
        /Invalid package weight/
    );
});