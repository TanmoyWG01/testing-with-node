import { describe, test, mock } from "node:test";
import { processOrder } from "../app.js";
import assert from "node:assert";

describe("Order features", () => {
  test("that it processes the order correctly", () => {
    //AAA, SPY

    const mockedPaymentProcess = mock.fn((amount) => {
      //don't call any api or no side-effects
      console.log("I'm mocked!");
      return { id: "123", amount: amount };
    });

    const expected = { id: "123", amount: 100 };

    assert.strictEqual(mockedPaymentProcess.mock.callCount(), 0);
    const result = processOrder(
      { amount: 100 },
      { processPayment: mockedPaymentProcess }
    );

    assert.deepStrictEqual(result, expected);
    assert.strictEqual(mockedPaymentProcess.mock.callCount(), 1);

    const call = mockedPaymentProcess.mock.calls[0];
    assert.deepStrictEqual(call.arguments, [100]);
  });
});
