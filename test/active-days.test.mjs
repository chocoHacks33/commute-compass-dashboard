import assert from "node:assert/strict";
import test from "node:test";
import { report } from "../active-days.mjs";
import { sampleJourneys } from "../lib.mjs";

test("Walking and cycling by day", () => {
  assert.deepEqual(report([]), []);
  assert.ok(report(sampleJourneys).length);
  const date = "2026-12-07";
  const trips = ["Walk", "Bus", "Bicycle"].map(mode => ({
    mode, date, durationMin: 12, distanceKm: 2
  }));
  assert.equal(report(trips).length, 1);
  assert.match(report(trips)[0], /24 min · 4.0 km/);
});
