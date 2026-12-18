import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, DEMO, gravityG, plan, rpmForGravity } from "../src/habitat.ts";
import { graficoSvg } from "../src/grafico.ts";

test("gravity at rim follows omega^2 r", () => {
  // 1 rpm at 895 m is about 1 g (classic Stanford torus scale).
  assert.ok(Math.abs(gravityG(895, 1) - 1) < 0.02);
  assert.equal(gravityG(500, 0), 0);
});

test("rpmForGravity inverts gravityG", () => {
  const rpm = rpmForGravity(220, 1);
  assert.ok(Math.abs(gravityG(220, rpm) - 1) < 1e-9);
  assert.ok(rpm > 1.9 && rpm < 2.1);
});

test("plan computes life support make-up from recycling loss", () => {
  const r = plan({ name: "x", radius_m: 220, rpm: 2, crew: 10, days: 100, recycling: 0.9 });
  assert.equal(r.oxygen_kg, Math.round(0.84 * 1000 * 0.1));
  assert.equal(r.water_makeup_kg, Math.round(3 * 1000 * 0.1));
  assert.equal(r.food_kg, Math.round(0.62 * 1000));
  assert.ok(r.score > 80 && r.verdict === "comfortable");
});

test("fast small centrifuge is flagged spin_sick", () => {
  const r = plan({ radius_m: 18, rpm: 4.5, crew: 6, days: 180, recycling: 0.85 });
  assert.equal(r.verdict, "spin_sick");
  assert.ok(r.score < 60);
});

test("validation rejects bad inputs", () => {
  assert.throws(() => plan({ radius_m: 0, rpm: 1, crew: 1, days: 1, recycling: 0.5 }));
  assert.throws(() => plan({ radius_m: 100, rpm: 1, crew: 0, days: 1, recycling: 0.5 }));
  assert.throws(() => plan({ radius_m: 100, rpm: 1, crew: 1, days: 1, recycling: 1.5 }));
  assert.throws(() => analyze([]));
});

test("demo is ranked and grafico deterministic", () => {
  const results = analyze(DEMO);
  assert.equal(results.length, 4);
  for (let i = 1; i < results.length; i++) assert.ok(results[i - 1].score >= results[i].score);
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("#fb923c"));
});
