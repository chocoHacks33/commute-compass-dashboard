import test from "node:test";
import assert from "node:assert/strict";
import { earlyDepartures } from "../early-departures.mjs";

test("Count journeys starting before 9 am", () => {
  assert.equal(earlyDepartures([]), "Before 9 am: 0");
  const entries = [
    {time: "08:59"},
    {time: "09:00"},
    {time: "19:00"}
  ];
  assert.equal(earlyDepartures(entries), "Before 9 am: 1");
});
