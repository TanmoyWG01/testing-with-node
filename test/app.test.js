import { suite, test, describe } from "node:test";
import assert from "node:assert";
import { greet, greeetInRussian } from "../app.js";

describe("Greeting functions", () => {
  //intead of suits we can use describe, describe is the alias for suits
  test("greet returns the correct greeting", () => {
    // AAA
    /**
     * Arrange
     * Act
     * Assert
     */

    const expected = "Hello, World!";
    const actual = greet("World");

    assert.strictEqual(actual, expected);
  });

  test("greet returns the correct greeting in Russian", () => {
    // AAA
    /**
     * Arrange
     * Act
     * Assert
     */

    const expected = "Russia, World!";
    const actual = greeetInRussian("World");

    assert.strictEqual(actual, expected);
  });
});
