// Prüft die Pisten (und Stationen) in data/stations.json gegen die Quelle aviationweather.gov.
// Aufruf: node --test test/   (ohne Internet werden nur die Offline-Prüfungen gemacht)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const root = new URL("..", import.meta.url);
const D = JSON.parse(readFileSync(new URL("data/stations.json", root), "utf8"));
const ST = Object.fromEntries(D.st.map(r => [r[0], r]));
const APP = readFileSync(new URL("app.js", root), "utf8");
const CORE = [...APP.slice(APP.indexOf("const AP_DE=["), APP.indexOf(",AP=[...AP_FR")).matchAll(/\["([A-Z]{4})","[^"]+"\]/g)].map(m => m[1]);

// gleiche Regel wie norm_rwy() in tools/fetch_stations.py
const OPP = { L: "R", R: "L", C: "C", "": "" };
const recip = ([n, s]) => [((n + 18) % 36) || 36, OPP[s]];
const same = (a, b) => a[0] == b[0] && a[1] == b[1];
function norm(id, align) {
  const parts = String(id || "").toUpperCase().split("/");
  const ok = parts.map(p => p.match(/^(\d{2})([LRC]?)$/)).filter(m => m && +m[1] >= 1 && +m[1] <= 36).map(m => [+m[1], m[2]]);
  let a, b;
  if (parts.length == 2 && ok.length == 2 && same(recip(ok[0]), ok[1])) [a, b] = ok;
  else {
    const al = parseFloat(align);
    if (isNaN(al)) return null;
    const fit = ok.filter(e => Math.abs(((e[0] * 10 - al + 540) % 360) - 180) <= 15);
    if (!fit.length) return null;
    a = fit[0]; b = recip(a);
  }
  [a, b] = [a, b].sort((x, y) => x[0] - y[0] || x[1].localeCompare(y[1]));
  return `${String(a[0]).padStart(2, "0")}${a[1]}/${String(b[0]).padStart(2, "0")}${b[1]}`;
}

async function get(url) {
  try { const r = await fetch(url, { headers: { "User-Agent": "meteo-karten" } }); if (r.ok) return await r.text(); } catch (e) {}
  return execFileSync("curl", ["-sf", "-m", "90", "-A", "meteo-karten", url], { encoding: "utf8", maxBuffer: 1 << 26 });
}

test("Datei ist vollständig und jede Piste ist in sich stimmig", () => {
  assert.ok(D.st.length > 1000, "zu wenige Stationen");
  assert.ok(D.st.filter(r => r[2] == "FR").length > 100, "zu wenige Stationen in Frankreich");
  for (const r of D.st) {
    assert.match(r[0], /^[A-Z0-9]{4}$/);
    assert.ok(D.cc[r[2]], "Ländername fehlt für " + r[2]);
    for (const rw of r[6] ? r[6].split(" ") : []) assert.equal(norm(rw), rw, `${r[0]} Piste ${rw} ungültig`);
  }
});

test("Alle Hauptflughäfen haben Stationsdaten und Pisten, keine Pisten mehr von Hand im Code", () => {
  assert.equal(CORE.length, 40);
  for (const ic of CORE) { assert.ok(ST[ic], ic + " fehlt"); assert.ok(ST[ic][6], ic + " ohne Pisten"); }
  assert.doesNotMatch(APP, /\["[A-Z]{4}", ?"[^"]+", ?\[/, "Pistenliste von Hand in app.js gefunden");
  assert.equal(ST.EDDK[6].split(" ").sort().join(" "), "06/24 13L/31R 13R/31L"); // Köln/Bonn, Beispiel aus Tims Meldung
});

test("Pisten und Lage stimmen mit aviationweather.gov überein", async t => {
  const ids = D.st.map(r => r[0]), src = {};
  try {
    for (let i = 0; i < ids.length; i += 100) {
      const b = await get(`https://aviationweather.gov/api/data/airport?ids=${ids.slice(i, i + 100).join(",")}&format=json`);
      for (const a of b.trim() ? JSON.parse(b) : []) src[a.icaoId] = a;
    }
  } catch (e) { t.skip("aviationweather.gov nicht erreichbar"); return; }
  if (!Object.keys(src).length) { t.skip("keine Antwort von aviationweather.gov"); return; }
  const bad = [];
  for (const r of D.st) {
    const a = src[r[0]];
    if (!a) { if (r[6]) bad.push(`${r[0]}: Quelle hat keine Pisten, Datei: ${r[6]}`); continue; }
    const want = [...new Set((a.runways || []).map(x => norm(x.id, x.alignment)).filter(Boolean))].sort().join(" ");
    const have = (r[6] ? r[6].split(" ") : []).sort().join(" ");
    if (want != have) bad.push(`${r[0]}: Quelle ${want || "-"}, Datei ${have || "-"}`);
    if (Math.abs(+a.lat - r[3]) > 0.05 || Math.abs(+a.lon - r[4]) > 0.05) bad.push(`${r[0]}: Lage ${a.lat},${a.lon} statt ${r[3]},${r[4]}`);
  }
  for (const ic of CORE) assert.ok(src[ic], ic + " nicht in der Quelle");
  assert.deepEqual(bad, [], "Abweichungen – data/stations.json mit tools/fetch_stations.py neu bauen");
});
