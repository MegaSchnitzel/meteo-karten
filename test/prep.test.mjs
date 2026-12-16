// Flugvorbereitung (prep.js): Rechenwerte gegen Quellen prüfen.
// Sonne gegen astral, Normatmosphäre gegen ambiance (Vergleichswerte: tools/prep_ref.py -> test/fixtures/prep-ref.json),
// Endreserve gegen den offiziellen EASA-Text in data/rules.json, Einheiten gegen NIST Handbook 133.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("..", import.meta.url);
const rd = p => fs.readFileSync(new URL(p, root), "utf8");
const app = rd("app.js"), prep = rd("prep.js");
const sunEl = app.slice(app.indexOf("function sunEl("), app.indexOf("const isNight="));
const pure = prep.slice(0, prep.indexOf("/* ===== Anzeige"));
const ctx = {};
vm.runInNewContext(sunEl + pure + ";this.X={U_FT,U_KMH,U_INHG,cvt,ISA,densAlt,wcomp,FRF,fuelCalc,sunTimes,pnum}", ctx);
const X = ctx.X, REF = JSON.parse(rd("test/fixtures/prep-ref.json"));

test("Sonnenzeiten: höchstens 2 min (nördlich 58° 5 min) Abweichung zu astral (" + REF.sun.length + " Fälle)", () => {
  let worst = 0;
  for (const r of REF.sun) {
    const [y, m, d] = r.date.split("-").map(Number);
    const s = X.sunTimes(Date.UTC(y, m - 1, d, 12) - r.lo / 15 * 36e5, r.la, r.lo);
    for (const [k, a] of [["dawn", "dawn"], ["rise", "sunrise"], ["set", "sunset"], ["dusk", "dusk"]]) {
      assert.ok(s[k] != null, `${r.ic} ${r.date} ${k} fehlt`);
      const diff = Math.min(...r[a].map(x => Math.abs(s[k] - x))) / 1000; worst = Math.max(worst, diff);
      assert.ok(diff <= (Math.abs(r.la) < 58 ? 120 : 300), `${r.ic} ${r.date} ${k}: ${Math.round(diff)} s Abweichung`);
    }
  }
  console.log("  größte Abweichung Sonne:", Math.round(worst), "s");
});

test("Dichte- und Druckhöhe: höchstens 3 ft Abweichung zu ambiance (ISA, " + REF.isa.length + " Fälle)", () => {
  for (const r of REF.isa) {
    const x = X.densAlt(r.elev, r.qnh, r.oat);
    assert.ok(Math.abs(x.pa - r.pa) <= 3, `PA ${JSON.stringify(r)} -> ${x.pa}`);
    assert.ok(Math.abs(x.da - r.da) <= 3, `DA ${JSON.stringify(r)} -> ${x.da}`);
  }
  // ISA-Konstanten nach ICAO Doc 7488
  assert.equal(X.ISA.T0, 288.15); assert.equal(X.ISA.P0, 1013.25); assert.equal(X.ISA.L, 0.0065); assert.equal(X.ISA.g, 9.80665);
  const z = X.densAlt(0, 1013.25, 15); assert.ok(Math.abs(z.pa) < .01 && Math.abs(z.da) < .01 && Math.abs(z.isaT - 15) < 1e-9);
});

test("Endreserve wie im EASA-Text AMC1 NCO.OP.125(b)", () => {
  const R = JSON.parse(rd("data/rules.json")).rules["AMC1 NCO.OP.125(b)"].x.join("\n");
  assert.match(R, /\(1\) for 10 minutes [^\n]*VFR by day, taking off and landing at the same aerodrome/);
  assert.match(R, /\(2\) for 30 minutes [^\n]*VFR by day;/);
  assert.match(R, /\(3\) for 45 minutes [^\n]*VFR flights by night/);
  assert.deepEqual({ ...X.FRF }, { loc: 10, day: 30, night: 45 });
  assert.match(prep, /10 min \(day, local in sight of the aerodrome\), 30 min \(VFR day\), 45 min \(VFR night\)/);
  const f = X.fuelCalc({ ff: 24, trip: 90, alt: 20, taxi: 3, extra: 5, type: "night" });
  assert.equal(f.trip, 36); assert.equal(f.alt, 8); assert.equal(f.res, 18); assert.equal(f.total, 3 + 36 + 8 + 18 + 5);
  assert.equal(X.fuelCalc({ ff: 30, trip: 60, type: "loc" }).res, 5);
});

test("Nacht-Definition steht so im offiziellen Text", () => {
  const A = JSON.parse(rd("data/rules.json")).rules["Annex I"].x.join("\n");
  assert.match(A, /\(79\) ‘night’ means the period between the end of evening civil twilight and the beginning of morning civil twilight/);
  assert.match(prep, /Annex I \(79\)/);
});

test("Einheiten nach NIST Handbook 133", () => {
  assert.equal(X.U_FT, 0.3048);                 // 1 ft = 0,3048 m (exakt)
  assert.equal(X.U_KMH, 1.852);                 // 1 kt = 1 NM/h, 1 NM = 1852 m (exakt)
  assert.ok(Math.abs(X.U_INHG - 25.4 * 133.3224 / 100) < 1e-12); // 1 mmHg = 133,3224 Pa, 1 in = 25,4 mm
  assert.ok(Math.abs(X.cvt.hpa2in(1013.25) - 29.92) < .005);
  assert.equal(X.cvt.c2f(-40), -40); assert.equal(X.cvt.f2c(212), 100);
  assert.ok(Math.abs(X.cvt.in2hpa(X.cvt.hpa2in(997)) - 997) < 1e-9);
  assert.ok(Math.abs(231 * 2.54 ** 3 / 1000 - 3.785411784) < 1e-12); // 1 US gal = 231 in³
  assert.match(prep, /r\.total\/3\.785411784/);
  assert.equal(X.pnum("1013,5"), 1013.5); assert.equal(X.pnum(""), null);
});

test("Wind: Gegen- und Seitenwind", () => {
  const c = X.wcomp(270, 20, 240);
  assert.ok(Math.abs(c.head - 20 * Math.cos(Math.PI / 6)) < 1e-9 && Math.abs(c.cross - 10) < 1e-9 && c.side === 1);
  const t = X.wcomp(90, 10, 270); assert.ok(Math.abs(t.head + 10) < 1e-9);
  assert.equal(X.wcomp(200, 15, 230).side, -1); // Wind von links
});

test("Externe Links: nur aviationweather.gov und offizielle NOTAM-Stellen", () => {
  const hosts = [...new Set([...prep.matchAll(/https:\/\/([a-z0-9.-]+)/g)].map(m => m[1]))].sort();
  assert.deepEqual(hosts, ["ais.dfs.de", "aviationweather.gov", "notams.aim.faa.gov", "sofia-briefing.aviation-civile.gouv.fr"]);
});
