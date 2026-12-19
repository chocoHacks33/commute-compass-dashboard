import test from "node:test";
import assert from "node:assert/strict";
import { travelSpeed as describe } from "../travel-speed.mjs";
import { sampleJourneys } from "../lib.mjs";

test("Show time-weighted travel speed", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "durationMin": 10,
      "distanceKm": 2
    },
    {
      "durationMin": 50,
      "distanceKm": 20
    },
    {
      "durationMin": 0,
      "distanceKm": 2
    }
  ]), "22.0 km/h overall");
  assert.doesNotMatch(describe(sampleJourneys), /NaN|Infinity|undefined/);
});
