import test from "node:test";
import assert from "node:assert/strict";
import { dailyTime } from "../daily-time.mjs";

test("Show average minutes in transit per logged day", () => {
  assert.equal(dailyTime([]), "No travel days");
  const entries = [
    {date: "a",durationMin: 20},
    {date: "b",durationMin: 10},
    {date: "a",durationMin: 15}
  ];
  assert.equal(dailyTime(entries), "23 min per travel day");
});
