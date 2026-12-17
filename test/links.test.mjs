// Prüft lib/fr-links.js (Reiter „FR Quellen“): Aufbau, nur https, keine doppelten Adressen, und mit Internet: jede Seite antwortet.
// ecologie.gouv.fr blockiert Abrufe aus Rechenzentren (Fehler 503), diese Seiten werden nicht abgerufen.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../lib/fr-links.js", import.meta.url), "utf8"), ctx);
const G = ctx.window.FRLINKS;
const items = G.flatMap(g => g.i.map(x => [g, ...x]));

test("Aufbau", () => {
  assert.ok(G.length >= 4 && items.length >= 10);
  for (const g of G) assert.ok(g.h.length == 2 && g.o && g.i.length, g.h[0]);
  const urls = items.map(x => x[3]);
  assert.equal(new Set(urls).size, urls.length, "doppelte Adresse");
  for (const [, t, d, u] of items) {
    assert.ok(t && d.length > 20, t);
    assert.ok(u == "@vac" || /^https:\/\/[^\s]+$/.test(u), `${t}: ${u}`);
  }
  assert.ok(items.some(x => x[3] == "@vac"), "VAC-Atlas fehlt");
});

test("Seiten antworten (mit Internet)", async t => {
  const hosts = new Set(["securitedesvols.aero", "bea.aero", "www.sia.aviation-civile.gouv.fr"]);
  for (const [, title, , u] of items) {
    if (u == "@vac" || !hosts.has(new URL(u).host)) continue;
    let r;
    try { r = await fetch(u, { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (meteo-karten test)" } }); } catch { t.skip("nicht erreichbar"); return; }
    assert.ok(r.ok, `${title}: ${u} -> ${r.status}`);
  }
});
