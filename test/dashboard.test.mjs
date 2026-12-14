import assert from "node:assert/strict";
import test from "node:test";

import {
  buildDailyDuration,
  calculateSummary,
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

test("buildDailyDuration combines trips and orders days", () => {
  assert.deepEqual(
    buildDailyDuration([
      { date: "2026-12-08", durationMin: 15 },
      { date: "2026-12-07", durationMin: 20 },
      { date: "2026-12-08", durationMin: 10 }
    ]),
    [
      { date: "2026-12-07", durationMin: 20 },
      { date: "2026-12-08", durationMin: 25 }
    ]
  );
});

test("formatters produce readable Singapore labels", () => {
  assert.match(formatDate("2026-12-12"), /12 Dec/);
  assert.equal(formatCurrency(12.5), "$12.50");
  assert.equal(formatDecimal(12.34), "12.3");
});
