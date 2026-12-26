import test from "node:test";
import assert from "node:assert/strict";
import { multimodalDays } from "../multimodal-days.mjs";

test("Count dates with multiple modes of travel", () => {
  assert.equal(multimodalDays([]), "Days with multiple modes: 0");
  const entries = [
    {date: "a",mode: "Bus"},
    {date: "b",mode: "Bus"},
    {date: "a",mode: "Walk"},
    {date: "b",mode: "Bus"}
  ];
  assert.equal(multimodalDays(entries), "Days with multiple modes: 1");
});
