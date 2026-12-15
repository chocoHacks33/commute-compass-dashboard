import assert from "node:assert/strict";
import test from "node:test";
import { report } from "../fare-rate.mjs";
import { sampleJourneys } from "../lib.mjs";

test("Fare per kilometre by mode", () => {
  assert.deepEqual(report([]), []);
  assert.ok(report(sampleJourneys).length);
  assert.deepEqual(report([
    { mode: "Bus", distanceKm: 1, costSgd: 2 },
    { mode: "Bus", distanceKm: 9, costSgd: 3 },
    { mode: "Walk", distanceKm: 2, costSgd: 0 },
    { mode: "Bus", distanceKm: 0, costSgd: 1 }
  ]), ["Bus · SGD 0.50/km"]);
});
