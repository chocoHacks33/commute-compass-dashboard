import test from "node:test";
import assert from "node:assert/strict";
import { paidFare as describe } from "../paid-fare.mjs";
import { sampleJourneys } from "../lib.mjs";

test("Calculate average cost per paid journey", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "costSgd": 0
    },
    {
      "costSgd": 1.85
    },
    {
      "costSgd": 2
    }
  ]), "S$1.93 per paid trip");
  assert.doesNotMatch(describe(sampleJourneys), /NaN|Infinity|undefined/);
});
