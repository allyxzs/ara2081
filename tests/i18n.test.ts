import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

function dictKeys(lang: string): Set<string> {
  const start = PAGINA.indexOf(`"${lang}": {`);
  assert.ok(start >= 0, `dictionary ${lang} missing`);
  const seg = PAGINA.slice(start, PAGINA.indexOf("}", start));
  const keys = new Set([...seg.matchAll(/"([a-zA-Z0-9_]+)":/g)].map((m) => m[1]));
  keys.delete(lang);
  return keys;
}

test("trilingual dictionaries share the same keys", () => {
  const en = dictKeys("en"), pt = dictKeys("pt"), es = dictKeys("es");
  assert.ok(en.size >= 20);
  assert.deepEqual([...pt].sort(), [...en].sort());
  assert.deepEqual([...es].sort(), [...en].sort());
});

test("page has selector, localStorage and English default", () => {
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara2081-lang", "localStorage"]) {
    assert.ok(PAGINA.includes(needle), `page missing ${needle}`);
  }
  assert.ok(PAGINA.includes('||"en"'));
});

test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${f}`, import.meta.url), "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif"]) {
      assert.ok(text.includes(link), `${f} missing ${link}`);
    }
  }
});
