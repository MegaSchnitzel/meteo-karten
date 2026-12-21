// Prüft lib/fr-faq.js (Reiter „FR Fragen“), lib/de-faq.js (Reiter „DE Fragen“, dazu die Zitate) und lib/fr-ifr.js (Reiter „FR IFR“): jede Frage hat Antwort und Abschnitte, jeder Abschnitt existiert,
// und jede Zahl in der Antwort steht im Originaltext eines dieser Abschnitte (oder einer zitierten SERA-Regel).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ["fr-faq.js", "fr-ifr.js", "de-faq.js"]) vm.runInContext(readFileSync(new URL("../lib/" + f, import.meta.url), "utf8"), ctx);
const SETS = { "FR Fragen": ctx.window.FRFAQ, "FR IFR": ctx.window.FRIFR, "DE Fragen": ctx.window.DEFAQ };
const J = JSON.parse(readFileSync(new URL("../data/rules.json", import.meta.url), "utf8"));
const A = JSON.parse(readFileSync(new URL("../data/aip-fr.json", import.meta.url), "utf8"));
const G = JSON.parse(readFileSync(new URL("../data/recht-de.json", import.meta.url), "utf8"));
const R = { ...J.rules, ...A.rules, ...G.rules };
const flat = x => x.map(t => typeof t == "string" ? t : t.map(r => r.join(" | ")).join("\n")).join("\n");
const WORD = { ZERO: 0, ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5, SIX: 6, SEVEN: 7, EIGHT: 8, NINE: 9, NINER: 9, TREE: 3, FIFE: 5 };
const norm = s => s.replace(/(\d),(?=\d{3}(?!\d))/g, "$1").replace(/(\d)[  ](?=\d{3}(?!\d))/g, "$1")
  .replace(/\b(?:ZERO|ONE|TWO|THREE|TREE|FOUR|FIVE|FIFE|SIX|SEVEN|EIGHT|NINE|NINER)(?:[- ](?:ZERO|ONE|TWO|THREE|TREE|FOUR|FIVE|FIFE|SIX|SEVEN|EIGHT|NINE|NINER))+\b/g, m => m.split(/[- ]/).map(w => WORD[w]).join(""));
const nums = s => (norm(s).match(/\d+(?:[.,]\d+)?/g) || []).flatMap(n => [n.replace(",", "."), ...n.split(/[.,]/)]);

for (const [name, F] of Object.entries(SETS)) {
test(`${name}: Aufbau`, () => {
  assert.ok(F.length >= 15);
  if (name == "FR IFR") assert.ok(F.every(x => !ctx.window.FRFAQ.some(y => y.q == x.q)), "Frage doppelt in FR Fragen");
  const qs = F.map(x => x.q);
  assert.equal(new Set(qs).size, qs.length, "doppelte Frage");
  for (const x of F) {
    assert.ok(x.q.endsWith("?") && x.a.length > 80 && x.k.length >= 1, x.q);
    for (const k of x.k.concat(x.c || [])) assert.ok(R[k], `${x.q}: Abschnitt ${k} fehlt`);
  }
});
for (const x of F) test(`${name}: Zahlen stehen im Original: ${x.q}`, () => {
  const src = x.k.concat(x.c || []).map(k => k + " " + R[k].t + "\n" + flat(R[k].x)).join("\n");
  for (const z of x.z || []) assert.ok(x.k.some(k => G.rules[k] && G.rules[k].x.join(" ").includes(z)), `Zitat steht nicht wörtlich im Gesetz: ${z}`);
  const have = new Set(nums(src));
  const miss = [...new Set(nums(x.a))].filter(n => !have.has(n));
  assert.deepEqual(miss, [], `Zahlen nicht im Originaltext: ${miss}`);
});
}
