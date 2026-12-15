import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { server } from "../server.mjs";

test("serve browser assets only", async t => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());
  const url = "http://127.0.0.1:" + server.address().port;
  for (const path of ["/", "/styles.css", "/app.mjs?v=2", "/lib.mjs"]) {
    assert.equal((await fetch(url + path)).status, 200, path);
  }
  for (const path of ["/server.mjs", "/package.json", "/test/dashboard.test.mjs", "/README.md"]) {
    assert.equal((await fetch(url + path)).status, 404, path);
  }
});
