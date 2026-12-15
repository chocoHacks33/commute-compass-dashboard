import assert from "node:assert/strict";
import test from "node:test";
import { report } from "../route-range.mjs";
import { sampleJourneys } from "../lib.mjs";

test("Travel time on repeat routes", () => {
  assert.deepEqual(report([]), []);
  assert.ok(report(sampleJourneys).length);
  assert.deepEqual(report([
    { route: "A", durationMin: 21 },
    { route: "B", durationMin: 12 },
    { route: "A", durationMin: 19 }
  ]), ["A · 2 trips · 19–21 min · 2 min spread"]);
});
