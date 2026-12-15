import assert from "node:assert/strict";
import test from "node:test";
import { report } from "../arrival-clock.mjs";
import { sampleJourneys } from "../lib.mjs";

test("Estimated arrivals after 6 pm", () => {
  assert.deepEqual(report([]), []);
  assert.ok(report(sampleJourneys).length);
  const trip = { date: "2026-12-08", route: "Home", durationMin: 15 };
  assert.deepEqual(report([{ ...trip, time: "17:45" }]), []);
  assert.ok(report([{ ...trip, time: "23:50" }])[0].endsWith("00:05 (+1d)"));
});
