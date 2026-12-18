// Prüft lib/fr-funk.js (Reiter „FR Funk“): jeder französische und englische Satz steht wörtlich im Handbuch der DSNA/SIA
// (test/fixtures/phraseo-fr.txt, erzeugt von tools/fetch_phraseo.py), jedes Zitat aus der AIP steht im Abschnitt,
// und jede Zahl der deutschen Erklärung steht in den Beispielen, Zitaten oder Abschnitten der Karte.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../lib/fr-funk.js", import.meta.url), "utf8"), ctx);
const F = ctx.window.FRFUNK;
const read = p => readFileSync(new URL(p, import.meta.url), "utf8");
const J = JSON.parse(read("../data/rules.json")), A = JSON.parse(read("../data/aip-fr.json"));
const R = { ...J.rules, ...A.rules };
const flat = x => x.map(t => typeof t == "string" ? t : t.map(r => r.join(" | ")).join("\n")).join("\n");
const clean = s => s.replace(/[’‘]/g, "'").replace(/[“”«»]/g, '"').replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
const MAN = clean(read("./fixtures/phraseo-fr.txt"));
const items = F.g.flatMap(g => g.i);
const norm = s => clean(s).replace(/(\d),(?=\d{3}(?!\d))/g, "$1").replace(/(\d) (?=\d{3}(?!\d))/g, "$1");
const collapse = s => { let p; do { p = s; s = s.replace(/\b(\d) (?=\d\b)/g, "$1") } while (s != p); return s };
const nums = s => (collapse(norm(s)).match(/\d+(?:[.,]\d+)?/g) || []).flatMap(n => [n.replace(",", "."), ...n.split(/[.,]/)]);
const seg = s => s.split("…").map(clean).filter(Boolean);

test("Aufbau", () => {
  assert.ok(F.g.length >= 5 && items.length >= 15);
  const hs = items.map(x => x.h[1]);
  assert.equal(new Set(hs).size, hs.length, "doppelte Karte");
  for (const x of items) {
    assert.ok(x.h[0] && x.h[1] && x.w.length > 60 && x.s, x.h[1]);
    for (const k of x.k || []) assert.ok(R[k], `${x.h[1]}: Abschnitt ${k} fehlt`);
    for (const l of x.d || []) assert.ok(l[0] == "P" || l[0] == "L", `${x.h[1]}: Rolle`);
  }
  assert.ok(F.src.u.startsWith("https://www.sia.aviation-civile.gouv.fr/"));
});
for (const x of items) {
  test(`Sätze stehen wörtlich im Handbuch: ${x.h[1]}`, () => {
    const miss = [];
    for (const l of x.d || []) for (const t of [l[1], l[2]]) for (const s of seg(t)) if (!MAN.includes(s)) miss.push(s);
    for (const v of x.v || []) for (const t of [v[0], v[1]]) if (!MAN.includes(clean(t))) miss.push(t);
    for (const q of x.q || []) if (!MAN.includes(clean(q))) miss.push(q);
    assert.deepEqual(miss, []);
  });
  test(`Zitate und Zahlen stimmen: ${x.h[1]}`, () => {
    const src = (x.k || []).map(k => clean(k + " " + R[k].t + " " + flat(R[k].x))).join(" ");
    for (const q of x.qe || []) assert.ok(src.includes(clean(q)), `Zitat nicht im Abschnitt: ${q}`);
    const have = new Set(nums([src, ...(x.d || []).flat(), ...(x.v || []).flat(), ...(x.q || []), ...(x.qe || [])].join(" ")));
    const miss = [...new Set(nums(x.w))].filter(n => !have.has(n));
    assert.deepEqual(miss, [], `Zahlen der Erklärung nicht in Beispielen oder Abschnitten: ${miss}`);
  });
}
