// Prüft lib/aipcards.js: die breiten AIP-Tabellen (ENR 2.1, 2.2, 5.x) werden zu Karten, ohne dass Text verloren geht.
// Start: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const c = { window: {} }; vm.createContext(c); vm.runInContext(readFileSync(join(ROOT, "lib/aipcards.js"), "utf8"), c);
const A = JSON.parse(readFileSync(join(ROOT, "data/aip-fr.json"), "utf8")).rules;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), bi = (a, b) => a + " " + b;
const norm = s => s.replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const WANT = { "FR ENR 2.1": [0, 1, 2], "FR ENR 2.2": [0, 6, 7, 8, 9, 10], "FR ENR 5.1-1": [37], "FR ENR 5.1-2": [0], "FR ENR 5.1-3": [2], "FR ENR 5.1-5-2": [0], "FR ENR 5.2-1": [4], "FR ENR 5.3-1": [15, 60], "FR ENR 5.5": [0], "FR ENR 5.7-1": [0], "FR ENR 5.7-3": [0] };
for (const [k, idx] of Object.entries(WANT)) for (const i of idx) {
  test(`${k} Tabelle ${i}: Karten ohne Textverlust`, () => {
    const t = A[k].x[i], h = c.window.aipCards(t, esc, bi); assert.ok(h, "Karten erzeugt");
    const text = norm(h);
    const HDR = r => /^(Identification|IDENT\.|IDENTIFICATION|Limites|Classe)/.test(r[0] || "") || r.some(x => /Limites verticales|LIMITE SUP/.test(x || "")) || r.every(x => /^\d$/.test(x));
    for (const r of t.filter(r => !HDR(r))) for (const cell of r) for (const part of (cell || "").split(" / ")) {
      const p = part.trim().replace(/\s+/g, " "); if (!p || /^-{6,}$/.test(p)) continue;
      assert.ok(text.includes(p.replace(/ \( /g, " ( ")) || text.includes(p), `fehlt: ${p.slice(0, 80)}`);
    }
    const n = (h.match(/<article/g) || []).length; assert.ok(n >= 7, "Karten: " + n);
  });
}
test("ENR 2.1: Beispiele", () => {
  const h = c.window.aipCards(A["FR ENR 2.1"].x[2], esc, bi);
  assert.ok(h.includes("TMA AJACCIO partie 1") && h.includes("Übergangshöhe") && h.includes("5000 ft"));
  const f = c.window.aipCards(A["FR ENR 2.1"].x[1], esc, bi); assert.ok(f.includes("CTA AJACCIO") && /Klasse<\/small>|ac-D/.test(f));
});
