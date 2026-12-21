// Prüft lib/fr-plan.js (Reiter „FR Planung“), lib/de-plan.js (Reiter „DE Planung“) und lib/fr-plan-ifr.js (Reiter „FR IFR Planung“): Abschnitte existieren, Zitate stehen im Originaltext,
// jede Zahl im Text steht in einem der genannten Abschnitte.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ["fr-plan.js", "fr-plan-ifr.js", "de-plan.js"]) vm.runInContext(readFileSync(new URL("../lib/" + f, import.meta.url), "utf8"), ctx);
const SETS = { "FR Planung": ctx.window.FRPLAN, "FR IFR Planung": ctx.window.FRPLANI, "DE Planung": ctx.window.DEPLAN };
const read = p => readFileSync(new URL(p, import.meta.url), "utf8");
const J = JSON.parse(read("../data/rules.json")), A = JSON.parse(read("../data/aip-fr.json")), G = JSON.parse(read("../data/recht-de.json"));
const R = { ...J.rules, ...A.rules, ...G.rules };
const flat = x => x.map(t => typeof t == "string" ? t : t.map(r => r.join(" | ")).join("\n")).join("\n");
const clean = s => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
const norm = s => clean(s).replace(/(\d),(?=\d{3}(?!\d))/g, "$1").replace(/(\d) (?=\d{3}(?!\d))/g, "$1");
const nums = s => (norm(s).match(/\d+(?:[.,]\d+)?/g) || []).flatMap(n => [n.replace(",", "."), ...n.split(/[.,]/)]);
const TABS = ["Lufträume", "SERA", "Part-NCO", "Part-CAT", "AIP DE", "DE Recht", "DE Fragen", "DE Planung", "DE Funk", "AIP FR", "AIP FR AD", "AIP FR GEN", "FR Wetter", "FR Fragen", "FR Platzrunde", "FR IFR", "FR Funk", "FR Quellen", "FR Planung", "FR IFR Planung"];

for (const [name, P] of Object.entries(SETS)) {
test(`${name}: Aufbau`, () => {
  assert.ok(P.length >= 10);
  const hs = P.map(x => x.h[1]);
  assert.equal(new Set(hs).size, hs.length, "doppelte Überschrift");
  for (const x of P) {
    assert.ok(x.h[0] && x.h[1] && x.t.length > 80 && x.k.length >= 1, x.h[1]);
    if (x.l) assert.ok(TABS.includes(x.l), `${x.h[1]}: Reiter ${x.l} gibt es nicht`);
    for (const k of x.k) assert.ok(R[k], `${x.h[1]}: Abschnitt ${k} fehlt`);
  }
});
for (const x of P) test(`${name}: Zitate und Zahlen stimmen: ${x.h[1]}`, () => {
  const src = x.k.map(k => clean(k + " " + R[k].t + " " + flat(R[k].x))).join(" ");
  for (const q of x.qe || []) assert.ok(src.includes(clean(q)), `Zitat nicht im Abschnitt: ${q}`);
  const have = new Set(nums(src));
  const miss = [...new Set(nums(x.t))].filter(n => !have.has(n));
  assert.deepEqual(miss, [], `Zahlen nicht in den Abschnitten: ${miss}`);
});
}
