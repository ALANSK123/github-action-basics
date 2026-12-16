import {test} from "node:test";
import assert from "node:assert";
import { add, subtract } from "../src/math.js";

test("addition should work", () => {
    assert.strictEqual(add(5,3), 8);
});

test("subtraction should work", () => {
    assert.strictEqual(subtract(10,4), 6);
});

test("addition should handle negative numbers", () => {
    assert.strictEqual(add(-5,3), -2);
});