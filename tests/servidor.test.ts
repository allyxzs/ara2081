import { test } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { createAppServer } from "../src/servidor.ts";

test("API health, demo and plan over HTTP", async () => {
  const server = createAppServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = (server.address() as AddressInfo).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as { porta: number };
    assert.equal(health.porta, 20810);
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as { results: unknown[] };
    assert.equal(demo.results.length, 4);
    const res = await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ radius_m: 220, rpm: 2.0, crew: 120, days: 720, recycling: 0.92 }),
    });
    assert.equal(res.status, 200);
    const body = await res.json() as { gravity_g: number };
    assert.ok(body.gravity_g > 0.9 && body.gravity_g < 1.05);
    const bad = await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ radius_m: -1 }),
    });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
