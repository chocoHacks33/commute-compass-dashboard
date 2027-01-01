import test from "node:test";
import assert from "node:assert/strict";
import { searchRoutes } from "../lib.mjs";

test("route search matches either endpoint and clears cleanly", () => {
  const rows = [{ route: "Home → Park" }, { route: "Park → Town" }, { route: "Town → Home" }];
  assert.deepEqual(searchRoutes(rows, " PARK "), rows.slice(0, 2));
  assert.deepEqual(searchRoutes(rows, "airport"), []);
  assert.deepEqual(searchRoutes(rows, ""), rows);
});
