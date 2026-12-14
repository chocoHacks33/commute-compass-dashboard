import assert from "node:assert/strict";
import test from "node:test";

import {
  calculateSummary,
  estimateEmissionsByMode,
  formatCurrency,
  formatDate,
  formatDecimal,
  sampleJourneys
} from "../lib.mjs";

test("calculateSummary totals the core commute metrics", () => {
  const summary = calculateSummary([
    { durationMin: 30, distanceKm: 10.5, costSgd: 1.8 },
    { durationMin: 20, distanceKm: 5.25, costSgd: 0 }
  ]);

  assert.deepEqual(summary, {
    durationMin: 50,
    distanceKm: 15.75,
    costSgd: 1.8,
    journeyCount: 2
  });
});

test("empty summaries start at zero", () => {
  assert.deepEqual(calculateSummary([]), {
    durationMin: 0,
    distanceKm: 0,
    costSgd: 0,
    journeyCount: 0
  });
});

test("sample data spans several travel modes and days", () => {
  assert.equal(new Set(sampleJourneys.map((journey) => journey.date)).size, 7);
  assert.deepEqual([...new Set(sampleJourneys.map((journey) => journey.mode))].sort(), ["Bicycle", "Bus", "Train", "Walk"]);
});

test("estimateEmissionsByMode combines distance with mode factors", () => {
  assert.deepEqual(
    estimateEmissionsByMode(
      [
        { mode: "Bus", distanceKm: 10 },
        { mode: "Bus", distanceKm: 5 },
        { mode: "Walk", distanceKm: 2 }
      ],
      { Bus: 0.1, Walk: 0 }
    ),
    [
      { mode: "Bus", distanceKm: 15, emissionsKg: 1.5 },
      { mode: "Walk", distanceKm: 2, emissionsKg: 0 }
    ]
  );
});

test("unknown modes default to zero estimated emissions", () => {
  assert.deepEqual(estimateEmissionsByMode([{ mode: "Scooter", distanceKm: 4 }]), [
    { mode: "Scooter", distanceKm: 4, emissionsKg: 0 }
  ]);
});

test("formatters produce readable Singapore labels", () => {
  assert.match(formatDate("2026-12-12"), /12 Dec/);
  assert.equal(formatCurrency(12.5), "$12.50");
  assert.equal(formatDecimal(12.34), "12.3");
});
