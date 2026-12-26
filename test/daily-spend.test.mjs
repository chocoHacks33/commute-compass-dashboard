import test from "node:test";
import assert from "node:assert/strict";
import { dailySpend } from "../daily-spend.mjs";

test("Show maximum daily transport spend in SGD", () => {
  assert.equal(dailySpend([]), "No fares logged");
  const entries = [
    {date: "a",costSgd: 1.89},
    {date: "b",costSgd: 3},
    {date: "a",costSgd: 2.01}
  ];
  assert.equal(dailySpend(entries), "Peak day: SGD 3.90");
});
