// Prüft parseMetar und wxDecode aus app.js an echten Meldungen aus data/wx.json.
// Ohne Abhängigkeiten, nur Node 18+:
//   node --test                          (nimmt data/wx.json, sonst die Beispieldatei)
//   WX=pfad/zu/wx.json node --test       (andere Datei)
//   STRICT=1 node --test                 (schlägt auch bei nicht entschlüsselten Gruppen fehl)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(ROOT, "app.js"), "utf8");

// app.js braucht DOM und localStorage. Darum nur die Teile herausschneiden, die der Decoder braucht.
function cut(from, to, inclusive = false) {
  const a = src.indexOf(from);
  assert.ok(a >= 0, `Anfang nicht gefunden in app.js: ${from}`);
  const b = src.indexOf(to, a + from.length);
  assert.ok(b >= 0, `Ende nicht gefunden in app.js: ${to}`);
  return src.slice(a, inclusive ? b + to.length : b);
}
const padSrc = src.match(/pad=(\(n,l\)=>String\(n\)\.padStart\(l,"0"\))/);
assert.ok(padSrc, "pad() nicht gefunden in app.js");
const code = [
  `const pad=${padSrc[1]};`,
  cut("const g=(code", "\n"),             // g, ft, temp, deg
  cut("const WX={", "};", true),
  cut("const AMT={", "};", true),
  cut("const CAVOK=", "\n"),
  cut("const NSC=", "\n"),
  cut("const DESC={", "/* Steuerung"),    // DESC, PH, WXRE, wxDecode, SMv, KW, parseMetar
  "({parseMetar,wxDecode})",
].join("\n");
const { parseMetar, wxDecode } = vm.runInNewContext(code, {});

// Daten laden: data/wx.json ist im Repo nur ein leerer Platzhalter, echte Daten kommen beim Deploy.
function loadWx() {
  const cands = [process.env.WX, join(ROOT, "data/wx.json")].filter(Boolean);
  for (const p of cands) {
    if (!existsSync(p)) continue;
    const j = JSON.parse(readFileSync(p, "utf8"));
    if (j.metar && Object.keys(j.metar).length) return { j, from: p };
  }
  const p = join(ROOT, "test/fixtures/sample-wx.json");
  return { j: JSON.parse(readFileSync(p, "utf8")), from: p + " (Beispiele, keine echten Daten)" };
}
const { j: WXD, from } = loadWx();
const NAMES = Object.fromEntries(JSON.parse(readFileSync(join(ROOT, "data/airports.json"), "utf8")).map(a => [a.icao, a.name]));
const reports = [
  ...Object.entries(WXD.metar || {}).flatMap(([ic, l]) => l.map(raw => ({ ic, kind: raw.startsWith("SPECI") ? "SPECI" : "METAR", raw }))),
  ...Object.entries(WXD.taf || {}).map(([ic, raw]) => ({ ic, kind: "TAF", raw })),
];
const UNDEC = "Group not decoded automatically, check it yourself";
// Text gilt als kaputt bei undefined/NaN, doppelten Leerzeichen oder hängendem "of"/"mit" (z. B. "Showers of in ...").
const broken = s => !s || /undefined|NaN|\s{2}|\b(of|mit)(\s+in\b|\s*$)/.test(s);

test("Daten vorhanden", () => {
  console.log(`Quelle: ${from}\n${reports.length} Meldungen`);
  assert.ok(reports.length > 0);
});

test("parseMetar: kein Absturz, keine verlorenen Gruppen", () => {
  const problems = [];
  for (const r of reports) {
    let G;
    try { G = parseMetar(r.raw, NAMES[r.ic], r.kind == "TAF" ? "TAF" : "METAR").G; }
    catch (e) { problems.push(`${r.ic} ${r.kind}: Absturz ${e.message}\n  ${r.raw}`); continue; }
    // Jede Gruppe der Meldung muss in genau dieser Reihenfolge wieder auftauchen.
    const groups = G.filter(x => !x.br && !/\(type added\)$/.test(x.en));
    const want = r.raw.replace(/=\s*$/, "").trim().split(/\s+/).join(" ");
    const got = groups.map(x => x.g).join(" ");
    if (got != want) problems.push(`${r.ic} ${r.kind}: Gruppen weichen ab\n  Meldung:  ${want}\n  Decodiert: ${got}`);
    for (const x of groups) if (broken(x.en) || broken(x.de))
      problems.push(`${r.ic} ${r.kind}: kaputter Text für ${x.g}: "${x.en}" / "${x.de}"`);
  }
  assert.deepEqual(problems, [], "\n" + problems.join("\n"));
});

test("parseMetar: nicht entschlüsselte Gruppen", () => {
  const miss = new Map();
  for (const r of reports) {
    let G; try { G = parseMetar(r.raw, NAMES[r.ic], r.kind == "TAF" ? "TAF" : "METAR").G; } catch { continue; }
    for (const x of G) if (x.en == UNDEC) {
      const e = miss.get(x.g) || { n: 0, ex: r };
      e.n++; miss.set(x.g, e);
    }
  }
  const list = [...miss].sort((a, b) => b[1].n - a[1].n);
  if (list.length) console.log("Nicht entschlüsselt:\n" + list.map(([t, e]) => `  ${t.padEnd(12)} ${String(e.n).padStart(3)}×  z. B. ${e.ex.ic} ${e.ex.kind}: ${e.ex.raw}`).join("\n"));
  else console.log("Alle Gruppen entschlüsselt.");
  if (process.env.STRICT) assert.deepEqual(list.map(x => x[0]), []);
});

test("wxDecode: alle Wettergruppen der Meldungen", () => {
  // Was nach Wettergruppe aussieht (WXRE passt), muss sauberen Text liefern.
  const bad = new Set();
  for (const r of reports) for (const t of r.raw.split(/\s+/)) {
    let w; try { w = wxDecode(t); } catch (e) { bad.add(`${t}: Absturz ${e.message}`); continue; }
    if (w && (w.length != 2 || broken(w[0]) || broken(w[1]))) bad.add(`${t}: ${JSON.stringify(w)}`);
  }
  assert.deepEqual([...bad], []);
});

test("wxDecode: bekannte Codes", () => {
  const cases = {
    "-RA": "Light rain", "+TSRA": "Heavy thunderstorm with rain", "VCSH": "Showers in the vicinity (8–16 km)",
    "BCFG": "Patches of fog", "FZFG": "Freezing fog", "RESHRA": "Recent showers of rain (since last report)",
    "BR": "Mist", "-SHRASN": "Light showers of rain and snow",
  };
  const got = Object.fromEntries(Object.keys(cases).map(k => [k, (wxDecode(k) || [null])[0]]));
  assert.deepEqual(got, cases);
  for (const t of ["9999", "EDDF", "CAVOK", "Q1013", "RA+", ""]) assert.equal(wxDecode(t), null, t);
});
