import { test } from "node:test";
import assert from "node:assert/strict";

import { ConfigurationManager } from "../src/singleton/configuration-manager";

test("Return the same Singleton instance", () => {
    const config1 = ConfigurationManager.getInstance();
    const config2 = ConfigurationManager.getInstance();

    assert.strictEqual(config1, config2);
});

test("Share configuration between instances", () => {
    const config1 = ConfigurationManager.getInstance();
    const config2 = ConfigurationManager.getInstance();

    config1.set("TEST_PORT", "8080");

    assert.equal(config2.get("TEST_PORT"), "8080");
});

test("Read application configuration", () => {
    const config = ConfigurationManager.getInstance();

    assert.equal(config.get("APP_NAME"), "E-commerce");
});