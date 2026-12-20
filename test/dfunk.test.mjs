// Prüft lib/de-funk.js (Reiter „DE Funk“): jeder Satz steht wörtlich in der Bekanntmachung über die Sprechfunkverfahren
// (NfL 2024-1-3266, test/fixtures/sprechfunk-de.txt, erzeugt von tools/fetch_sprechfunk.py), und jede Zahl der deutschen
// Erklärung steht in den Sätzen der Karte. Bindestriche werden verglichen, als gäbe es keine, weil der PDF-Text sie an
// Zeilenenden verliert (z. B. „ATISKennbuchstabe“). Zeilenumbrüche, Seitenzahlen und Anführungszeichen sind egal.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../lib/de-funk.js", import.meta.url), "utf8"), ctx);
const F = ctx.window.DEFUNK;
const clean = s => s.replace(/[’‘‚„“”«»]/g, "'").replace(/,'/g, "'").replace(/\u00a0/g, " ").replace(/[\u2010-\u2012-]/g, "").replace(/\s+/g, " ").trim();
const SRC = readFileSync(new URL("./fixtures/sprechfunk-de.txt", import.meta.url), "utf8")
  .replace(/\f/g, "\n").replace(/Powered by TCPDF \(www\.tcpdf\.org\)/g, " ").replace(/\n\d{1,3}\s+\d{4}-1-3266\s+(hebt auf 2023-1-2726\s+)?/g, "\n");
const MAN = clean(SRC);
const items = F.g.flatMap(g => g.i);
const seg = s => s.split("…").map(clean).filter(Boolean);
const nums = s => (s.match(/\d+/g) || []);

test("Aufbau", () => {
  assert.ok(F.g.length >= 3 && items.length >= 15);
  const hs = items.map(x => x.h[1]);
  assert.equal(new Set(hs).size, hs.length, "doppelte Karte");
  for (const x of items) {
    assert.ok(x.h[0] && x.h[1] && x.w.length > 60 && x.s, x.h[1]);
    assert.ok((x.d || x.v || x.q || x.e || []).length, `${x.h[1]}: keine Belege`);
    for (const l of x.d || []) assert.ok(l[0] == "P" || l[0] == "L", `${x.h[1]}: Rolle`);
  }
  assert.ok(F.src.u.startsWith("https://www.dfs.de/"));
  assert.ok(MAN.includes(clean("2024-1-3266")));
});
for (const x of items) {
  test(`Sätze stehen wörtlich in der Bekanntmachung: ${x.h[1]}`, () => {
    const miss = [];
    for (const l of x.d || []) for (const t of [l[1], l[2]]) for (const s of seg(t)) if (!MAN.includes(s)) miss.push(s);
    for (const v of x.v || []) {
      // v[3] = 1: ein Seitenumbruch trennt die beiden Spalten der Tabelle, dann werden beide Wörter einzeln gesucht
      if (v[3] ? !(MAN.includes(clean(v[0] + "/")) && MAN.includes(clean(v[1]))) : !MAN.includes(clean(`${v[0]}/ ${v[1]}`))) miss.push(`${v[0]}/ ${v[1]}`);
      if (!MAN.includes(clean(v[2]))) miss.push(v[2]);
    }
    for (const e of x.e || []) for (const t of [e[0], e[1]]) if (t && !MAN.includes(clean(t))) miss.push(t);
    for (const q of x.q || []) if (!MAN.includes(clean(q))) miss.push(q);
    assert.deepEqual(miss, []);
  });
  test(`Zahlen der Erklärung stehen in den Sätzen: ${x.h[1]}`, () => {
    const have = new Set(nums([...(x.d || []).flat(), ...(x.v || []).flat(), ...(x.q || []), ...(x.e || []).flat()].join(" ")));
    const miss = [...new Set(nums(x.w))].filter(n => !have.has(n));
    assert.deepEqual(miss, []);
  });
}
