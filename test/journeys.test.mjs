import test from "node:test";
import assert from "node:assert/strict";
import { sampleJourneys } from "../lib.mjs";

test("journeys cover the advertised week with unique IDs", () => {
  assert.equal(new Set(sampleJourneys.map(j => j.id)).size, sampleJourneys.length);
  const dates = Array.from({ length: 7 }, (_, i) => "2026-12-" + String(i + 7).padStart(2, "0"));
  assert.deepEqual([...new Set(sampleJourneys.map(j => j.date))].sort(), dates);
});

test("each journey has usable labels, departure and measurements", () => {
  for (const j of sampleJourneys) {
    assert.match(j.time, /^([01][0-9]|2[0-3]):[0-5][0-9]$/);
    assert.ok(j.route.trim() && j.mode.trim());
    for (const value of [j.durationMin, j.distanceKm]) {
      assert.ok(Number.isFinite(value) && value > 0, j.route);
    }
    assert.ok(Number.isFinite(j.costSgd) && j.costSgd >= 0, j.route);
  }
});
