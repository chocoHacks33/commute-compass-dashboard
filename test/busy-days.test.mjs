import test from "node:test";
import assert from "node:assert/strict";
import { busyDays as describe } from "../busy-days.mjs";
import { sampleJourneys } from "../lib.mjs";

test("Highlight the busiest dates in the journey log", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "date": "b"
    },
    {
      "date": "a"
    },
    {
      "date": "b"
    },
    {
      "date": "c"
    },
    {
      "date": "a"
    }
  ]), "Peak trips per day: 2 (a, b)");
  assert.doesNotMatch(describe(sampleJourneys), /NaN|Infinity|undefined/);
});
