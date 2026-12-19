import test from "node:test";
import assert from "node:assert/strict";
import { modeMix as describe } from "../mode-mix.mjs";
import { sampleJourneys } from "../lib.mjs";

test("Identify the most frequent travel modes", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "mode": "Walk"
    },
    {
      "mode": "Bus"
    },
    {
      "mode": "Train"
    },
    {
      "mode": "Bus"
    },
    {
      "mode": "Walk"
    }
  ]), "Most used: Bus, Walk");
  assert.doesNotMatch(describe(sampleJourneys), /NaN|Infinity|undefined/);
});
