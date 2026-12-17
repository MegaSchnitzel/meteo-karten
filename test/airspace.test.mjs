// Prüft lib/airspace.js (Luftraum-Bild) gegen die Quellen: SERA (data/rules.json), AIP Frankreich (data/aip-fr.json),
// national.js, und für Deutschland gegen die Abschrift der AIP-VFR-Seiten ENR 1-1 / ENR 1-3 (Bilder in test/fixtures/dfs-enr-*.jpg).
// Start: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const rd = f => readFileSync(join(ROOT, f), "utf8");
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(rd("lib/airspace.js"), ctx); vm.runInContext(rd("national.js"), ctx);
const AS = ctx.window.AIRSPACE, NAT = ctx.window.NATIONAL;
const R = JSON.parse(rd("data/rules.json")).rules, FR = JSON.parse(rd("data/aip-fr.json")).rules;
const flat = x => JSON.stringify(x).replace(/\\u00a0|\u00a0/g, " ").replace(/\s+/g, " ");
const sp = s => s.replace(/\u00a0/g, " ").replace(/\s+/g, " ");

test("SERA Anhang 4: Ampel, Freigabe und Funk je Klasse (VFR-Zeilen)", () => {
  const rows = R["SERA Appendix 4"].x.find(Array.isArray).slice(1);
  let cur = "", vfr = {};
  for (const r of rows) { if (r[0]) cur = r[0]; if (r[1] == "VFR" || (cur == "A" && r[1].startsWith("IFR only"))) vfr[cur] = r; }
  for (const k of "BCDEFG") {
    const r = vfr[k], A = AS.classes[k];
    assert.ok(r, "VFR-Zeile für " + k);
    const radio = r[5].startsWith("Yes"), clr = r[7].startsWith("Yes");
    assert.equal(!!A.radio, radio, `Funk ${k}`); assert.equal(!!A.clr, clr, `Freigabe ${k}`);
    assert.equal(A.light, clr ? "a" : "g", `Ampel ${k}`);
  }
  assert.match(sp(R["SERA.6001"].x.join(" ")), /Class A\. IFR flights only are permitted/);
  assert.equal(AS.classes.A.light, "r");
});
test("SERA Tabelle S5-1: Sicht und Wolkenabstand", () => {
  const t = flat(R["SERA.5001"].x);
  for (const v of AS.vmc) {
    assert.ok(t.includes(v.vis), v.vis);
  }
  for (const s of ["3 050 m (10 000 ft)", "900 m (3 000 ft)", "300 m (1 000 ft)", "1 500 m horizontally", "1500 m horizontally", "Clear of cloud and with the surface in sight", "800 m", "140 kts"]) assert.ok(t.includes(s), s);
  assert.equal(JSON.stringify(AS.vmc.map(r => r.vis)), JSON.stringify(["8 km", "5 km", "5 km", "5 km"]));
  assert.match(AS.vmc[3].cl, /frei von Wolken/); assert.equal(AS.vmc[3].cls, "F G");
});
test("SERA 250 kt, CTR-Minima, RMZ, TMZ, Transponder", () => {
  assert.match(flat(R["SERA.6001"].x), /250 kts indicated airspeed/);
  const c = flat(R["SERA.5005"].x); assert.ok(c.includes("ceiling is less than 450 m (1 500 ft)") && c.includes("ground visibility is less than 5 km"));
  const z = flat(R["SERA.6005"].x); for (const s of ["radio mandatory zone", "initial call", "transponder mandatory zone", "Modes A and C or on Mode S"]) assert.ok(z.includes(s), s);
  assert.match(flat(R["SERA.13001"].x), /at all times during flight/); assert.match(flat(R["SERA.13001"].x), /IDENT/);
  const zt = AS.zones.map(x => x.t).join(" "); assert.ok(zt.includes("1 500 ft") && zt.includes("5 km"));
});
test("Frankreich: ENR 1.4.1 (Klassen) und 1.4.2 (Struktur)", () => {
  const t1 = FR["FR ENR 1.4.1"].x.find(Array.isArray);
  const rows = {}; let cur = "";
  for (const r of t1) { if (/^[A-G]$/.test(r[0])) { cur = r[0]; } const vfrRow = r[0] == "VFR" || (/^[A-G]$/.test(r[0]) && r[1] == "VFR"); if (vfrRow) rows[cur] = r; }
  const fr = AS.countries.FR;
  for (const k of fr.used) {
    const r = rows[k]; assert.ok(r, "VFR " + k);
    const radioIdx = r.length - 3, clrIdx = r.length - 2; // Spalten: Funk, Freigabe, Tempo am Zeilenende
    assert.equal(AS.classes[k].clr == 1, /^Oui/.test(r[clrIdx]), `Freigabe ${k}: ${r[clrIdx]}`);
    assert.equal(AS.classes[k].radio == 1, /^Oui/.test(r[radioIdx]), `Funk ${k}: ${r[radioIdx]}`);
  }
  const t2 = flat(FR["FR ENR 1.4.2"].x);
  for (const s of ["between the surface and FL 195", "classified G", "FL 115", "3000 ft ASFC", "FL 195", "classified D", "mountainous regions which are classified E", "C from FL 195 to FL 660", "UTA", "FL 125", "FL 135", "FL 145", "FL 175"]) assert.ok(t2.includes(s), s);
  const b = fr.cols[0].bands; assert.equal(JSON.stringify(b.map(x => [x[0], x[1], x[2]])), JSON.stringify([[0, 11500, "G"], [11500, 19500, "D"], [19500, 66000, "C"]]));
  assert.match(flat(FR["FR ENR 1.4.1"].x), /AD 2\.17/);
  assert.match(fr.extra.E, /FL 125 bis FL 195/);
});
test("Deutschland: Abschrift ENR 1-1 / ENR 1-3 und national.js", () => {
  for (const f of ["test/fixtures/dfs-enr-1-1.jpg", "test/fixtures/dfs-enr-1-3.jpg"]) assert.ok(existsSync(join(ROOT, f)), f);
  // ENR 1-1 (Bild): G bis 2500 ft AGL (teils 1000 ft AGL), E bis FL 100, C FL 100 bis FL 660, CTR = D
  const de = AS.countries.DE, b = de.cols[0].bands;
  assert.equal(JSON.stringify(b.map(x => [x[0], x[1], x[2]])), JSON.stringify([[0, 2500, "G"], [2500, 10000, "E"], [10000, 66000, "C"]]));
  assert.equal(de.used.join(), "C,D,E,G");
  assert.equal(de.cols[1].bands[0][2], "D");
  // ENR 1-3 (Bild): Klassen C, D, E, G; C und D Freigabe + dauernde Hörbereitschaft; E und G nicht erforderlich
  for (const k of ["C", "D"]) assert.ok(AS.classes[k].clr && AS.classes[k].radio);
  for (const k of ["E", "G"]) assert.ok(!AS.classes[k].clr && !AS.classes[k].radio);
  // national.js belegt TMZ-Werte, D außerhalb CTR und die Sichtwerte
  const n = k => flat(NAT.rules[k].DE);
  assert.ok(n("SERA.13005").includes("5 000 ft MSL") && n("SERA.13005").includes("3 500 ft über Grund") && n("SERA.13005").includes("7000"));
  assert.ok(n("SERA.6001").includes("5 Minuten") && n("SERA.6001").includes("Transponder"));
  assert.ok(n("SERA.5001").includes("FL 100") && n("SERA.5001").includes("1,5 km") && n("SERA.5001").includes("800 m"));
  assert.ok(de.extra.E.includes("5 000 ft MSL") && de.extra.E.includes("3 500 ft") && de.extra.D.includes("5 Minuten"));
});
test("FL 195: VFR-Obergrenze und Klasse C darüber (SERA)", () => {
  assert.ok(flat(R["SERA.5005"].x).includes("above FL 195"));
  assert.ok(flat(R["SERA.6001"].x).includes("above FL 195 shall be classified as Class C"));
  assert.ok(AS.countries.DE.note.includes("SERA.5005(d)") && AS.countries.FR.note.includes("SERA.5005(d)"));
  for (const c of ["DE","FR"]) assert.ok(AS.countries[c].ticks.some(x => x[0] == 19500 && x[1] == "FL 195"));
});
vm.runInContext(rd("lib/abbr-fr.js"), ctx);
test("Frankreich Blöcke: ENR 1.4.2, ENR 2.1, ENR 5.1, 5.2 belegen die Aussagen", () => {
  const t2 = flat(FR["FR ENR 1.4.2"].x);
  for (const s of ["terminal control area and airways", "control traffic areas (CTA)", "cross-border areas (CBA)", "temporary reserved areas (TRA)", "temporary segregated areas (TSA)", "restricted, dangerous and prohibited areas", "classified D", "classified E"]) assert.ok(t2.includes(s), s);
  const rows = FR["FR ENR 2.1"].x;
  const cta = rows[1].filter(r => r.length == 5 && /^FL 145 \/ -+ \/ FL 115$/.test(r[2]));
  assert.ok(cta.length >= 30 && cta.some(r => r[1] == "D") && cta.some(r => r[1] == "C"));
  assert.ok(flat(rows[1]).includes("CTA AJACCIO") && flat(rows[1]).includes("CTA AQUITAINE"));
  const tma = rows[2].filter(r => r.length == 5 && /^[A-G]$/.test(r[1]));
  assert.equal([...new Set(tma.map(r => r[1]))].sort().join(), "A,C,D,E");
  assert.ok(flat(rows[2]).includes("TMA PARIS") && flat(rows[2]).includes("TMA VILLACOUBLAY") && flat(rows[2]).includes("TA : 5000 ft"));
  let cur = "", aIn = new Set(); for (const r of rows[2]) { if (r.length == 2 || (r.length == 5 && !r[1] && !r[2])) cur = r[0]; if (r.length == 5 && r[1] == "A") aIn.add(cur.split(" ").slice(0, 2).join(" ")); }
  assert.ok(aIn.has("TMA PARIS") && aIn.has("TMA VILLACOUBLAY"));
  assert.ok(rows[2].some(r => r[1] == "D" && /^FL 115 \/ -+ \/ 2500ft AMSL/.test(r[2]) && /AJACCIO/.test(r[3])));
  assert.ok(flat(FR["FR ENR 5.1-1"].x).includes("Entry prohibited H24"));
  assert.ok(flat(FR["FR ENR 5.2-1"].x).includes("may be allowed to transit through it"));
  for (const k of ["FR ENR 5.2-1", "FR ENR 5.2-2"]) assert.ok(flat(FR[k].x).includes("considered as impervious"));
  const b = AS.fr.blocks.map(x => x.id).join(); assert.equal(b, "LTA,CTA,TMA,CTR,PRD,TRA");
  assert.ok(AS.fr.blocks.find(x => x.id == "LTA").t.includes("FL 115 oder 3 000 ft"));
});
test("Abkürzungen: GEN 2.2 liefert EN und FR zu jeder Erklärung", () => {
  const K = ctx.window.ABBRFR.k; assert.ok(ctx.window.ABBRFR.airac);
  const EN = { FIR: "Flight information region", UIR: "Upper flight information region", UTA: "Upper control area", LTA: "Lower control area", CTA: "Control area", TMA: "Terminal control area", CTR: "Control zone", RMZ: "Radio mandatory zone", TMZ: "Transponder mandatory zone", TRA: "Temporary reserved area", TSA: "Temporary segregated area", CBA: "Cross Border Area", FL: "Flight level", AMSL: "Above mean sea level", ASFC: "Above surface", UNL: "Unlimited", ATZ: "Aerodrome traffic zone", TA: "Transition altitude" };
  for (const [k, en] of Object.entries(EN)) assert.equal(K[k][0], en, k);
  for (const [k] of AS.fr.gloss) if (k != "PRD") assert.ok(K[k] && K[k][0] && K[k][1], "GEN 2.2: " + k);
  assert.ok(AS.fr.gloss.length >= 30);
});
test("Aufbau: Bänder lückenlos, Höhen aufsteigend", () => {
  for (const c of ["DE", "FR"]) for (const col of AS.countries[c].cols) { let last = 0; for (const [f, t] of col.bands) { assert.equal(f, last); assert.ok(t > f); last = t } }
  const s = AS.scale; for (let i = 1; i < s.length; i++) assert.ok(s[i][0] > s[i - 1][0] && s[i][1] > s[i - 1][1]);
});
