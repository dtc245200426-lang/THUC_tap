import { test } from "node:test";
import assert from "node:assert/strict";

import { calculatePremium } from "../../src/insurance/calculate-premium";

test("TC01 - Reject age under 18", () => {
    // Arrange
    const age = 17;
    const isSmoker = false;

    // Act
    const action = () => calculatePremium(age, isSmoker);

    // Assert
    assert.throws(action, /Age must be at least 18/);
});

test("TC02 - Calculate premium at age 18", () => {
    // Arrange
    const age = 18;
    const isSmoker = false;

    // Act
    const result = calculatePremium(age, isSmoker);

    // Assert
    assert.equal(result, 100);
});

test("TC03 - Calculate premium at age 50", () => {
    // Arrange
    const age = 50;
    const isSmoker = false;

    // Act
    const result = calculatePremium(age, isSmoker);

    // Assert
    assert.equal(result, 100);
});

test("TC04 - Calculate premium for age over 50", () => {
    // Arrange
    const age = 51;
    const isSmoker = false;

    // Act
    const result = calculatePremium(age, isSmoker);

    // Assert
    assert.equal(result, 150);
});

test("TC05 - Calculate premium for smoker", () => {
    // Arrange
    const age = 50;
    const isSmoker = true;

    // Act
    const result = calculatePremium(age, isSmoker);

    // Assert
    assert.equal(result, 150);
});

test("TC06 - Calculate premium for smoker over 50", () => {
    // Arrange
    const age = 51;
    const isSmoker = true;

    // Act
    const result = calculatePremium(age, isSmoker);

    // Assert
    assert.equal(result, 225);
});