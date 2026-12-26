import test from "node:test";
import assert from "node:assert/strict";
import { longestLeg } from "../longest-leg.mjs";

test("Identify the longest journey by distance", () => {
  assert.equal(longestLeg([]), "No journeys");
  const entries = [
    {route: "A",distanceKm: 2},
    {route: "B",distanceKm: 12}
  ];
  assert.equal(longestLeg(entries), "Longest: B (12 km)");
});
