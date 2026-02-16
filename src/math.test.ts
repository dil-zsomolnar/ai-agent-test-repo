import { describe, it } from "node:test";
import assert from "node:assert";
import { add, subtract } from "./math";

describe("math", () => {
  it("should add two numbers", () => {
    assert.strictEqual(add(2, 3), 5);
  });

  it("should subtract two numbers", () => {
    assert.strictEqual(subtract(5, 3), 2);
  });
});
