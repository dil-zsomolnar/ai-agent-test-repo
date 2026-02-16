import { describe, it } from "node:test";
import assert from "node:assert";
import { add, subtract, multiply, divide } from "./math";

describe("math", () => {
  it("should add two numbers", () => {
    assert.strictEqual(add(2, 3), 5);
  });

  it("should subtract two numbers", () => {
    assert.strictEqual(subtract(5, 3), 2);
  });

  it("should multiply two numbers", () => {
    assert.strictEqual(multiply(4, 5), 20);
  });

  it("should divide two numbers", () => {
    assert.strictEqual(divide(10, 2), 5);
  });

  it("should throw error when dividing by zero", () => {
    assert.throws(() => divide(10, 0), { message: "Division by zero is not allowed" });
  });
});
