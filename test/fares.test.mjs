import test from "node:test";
import assert from "node:assert/strict";
import { highestSpendMode } from "../lib.mjs";

test("compare cumulative fares in cents and preserve ties", () => {
  const fare = (mode, costSgd) => ({ mode, costSgd });
  assert.deepEqual(highestSpendMode([fare("Bus", .1), fare("Train", .3), fare("Bus", .2)]),
    { modes: ["Bus", "Train"], amount: .3 });
  assert.equal(highestSpendMode([fare("Walk", 0)]), null);
  assert.equal(highestSpendMode([]), null);
});
