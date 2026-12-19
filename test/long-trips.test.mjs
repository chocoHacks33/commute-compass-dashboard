import test from "node:test";
import assert from "node:assert/strict";
import { longTrips as describe } from "../long-trips.mjs";
import { sampleJourneys } from "../lib.mjs";

test("Count journeys lasting at least 30 minutes", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "durationMin": 29
    },
    {
      "durationMin": 30
    },
    {
      "durationMin": 51
    }
  ]), "2 of 3 trips took 30+ min");
  assert.doesNotMatch(describe(sampleJourneys), /NaN|Infinity|undefined/);
});
