import assert from "node:assert/strict";
import test from "node:test";

import {
  calculateSummary,
  calculateBudgetStatus,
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

test("calculateBudgetStatus reports remaining budget and usage", () => {
  assert.deepEqual(calculateBudgetStatus(12.5, 20), {
    budgetSgd: 20,
    remainingSgd: 7.5,
    percentUsed: 63,
    isOverBudget: false
  });
});

test("calculateBudgetStatus identifies overspending", () => {
  const status = calculateBudgetStatus(25, 20);

  assert.equal(status.remainingSgd, -5);
  assert.equal(status.percentUsed, 125);
  assert.equal(status.isOverBudget, true);
});

test("sample data spans several travel modes and days", () => {
  assert.equal(new Set(sampleJourneys.map((journey) => journey.date)).size, 7);
  assert.deepEqual([...new Set(sampleJourneys.map((journey) => journey.mode))].sort(), ["Bicycle", "Bus", "Train", "Walk"]);
});

test("formatters produce readable Singapore labels", () => {
  assert.match(formatDate("2026-12-12"), /12 Dec/);
  assert.equal(formatCurrency(12.5), "$12.50");
  assert.equal(formatDecimal(12.34), "12.3");
});
