// Prüft data/aerodromes-fr.json (Funk der VFR-Plätze, AIP France AD 1.6) gegen die Seite des SIA.
// Offline: Aufbau. Mit Internet: jeder Platz, jedes Rufzeichen, jede Frequenz und jede Zeit steht auf der echten Seite,
// die Abkürzungen der App stehen in GEN 2.2, und die VAC-Karten gibt es.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const D = JSON.parse(readFileSync(new URL("data/aerodromes-fr.json", root), "utf8"));
const APP = readFileSync(new URL("app.js", root), "utf8");
const SERV = new Set(["A/A", "TWR", "AFIS", "ATIS", "APP", "VDF", "PAR"]);

test("Aufbau: Plätze, Frequenzen, Sprachen", () => {
  const ks = Object.keys(D.ad);
  assert.ok(ks.length > 150, `nur ${ks.length} Plätze`);
  assert.match(D.airac, /^\d{4}-\d{2}-\d{2}$/);
  for (const k of ks) {
    const v = D.ad[k];
    assert.match(k, /^LF[A-Z0-9]{2}$/);
    assert.ok(v.n && v.s.length, k);
    for (const s of v.s) {
      assert.ok(SERV.has(s.s), `${k}: unbekannter Dienst ${s.s}`);
      assert.match(s.f, /^\d{3}\.\d{2,3}$/, `${k}: Frequenz ${s.f}`);
      const f = parseFloat(s.f);
      // 040.800 bei LFBY steht so in der AIP (vermutlich Tippfehler im Original), wird unverändert gezeigt
      assert.ok((f >= 118 && f <= 400) || s.f == "040.800", `${k}: Frequenz ${f}`);
      assert.ok(s.l.length && s.l.every(l => l == "FR" || l == "EN"), `${k}: Sprache`);
    }
  }
});

test("Abkürzungen der App kommen in der App vor", () => {
  for (const c of [...SERV, "H24", "HO", "HX", "HJ", "ATS SKED"]) assert.ok(APP.includes(c.includes("/") ? `"${c}"` : c), c);
});

const SIA = D.src && D.src.startsWith("https://www.sia.aviation-civile.gouv.fr/") ? D.src : null;
const text = h => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&#0?39;|&rsquo;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ");
async function get(u) { const r = await fetch(u, { headers: { "User-Agent": "Mozilla/5.0 (meteo-karten test)" } }); if (!r.ok) throw new Error(r.status); return r; }

test("Jeder Eintrag steht auf der AIP-Seite des SIA", async t => {
  let page;
  try { page = text(await (await get(SIA)).text()); } catch { t.skip("SIA nicht erreichbar"); return; }
  const idx = [...page.matchAll(/\( (LF[A-Z0-9]{2}) \)/g)].map(m => [m[1], m.index]);
  assert.equal(idx.length, Object.keys(D.ad).length, "Anzahl Plätze weicht ab");
  idx.forEach(([k, at], i) => {
    const seg = page.slice(at, i + 1 < idx.length ? idx[i + 1][1] : page.length);
    const v = D.ad[k];
    assert.ok(v, `${k} fehlt in der Datei`);
    // Name steht direkt vor dem Code
    assert.ok(page.slice(Math.max(0, at - 60), at).trim().endsWith(v.n), `${k}: Name ${v.n}`);
    for (const s of v.s) {
      assert.ok(seg.includes(s.f + " MHz"), `${k}: Frequenz ${s.f} nicht auf der Seite`);
      assert.ok(seg.includes(s.c), `${k}: Rufzeichen ${s.c}`);
      for (const l of s.l) assert.ok(seg.includes(`(${l})`), `${k}: Sprache ${l}`);
      if (s.h) assert.ok(seg.includes(s.h), `${k}: Zeit ${s.h}`);
    }
    // keine Frequenz auf der Seite, die in der Datei fehlt
    const onPage = [...seg.matchAll(/(\d{3}\.\d{2,3}) MHz/g)].map(m => m[1]);
    assert.deepEqual([...new Set(onPage)].sort(), [...new Set(v.s.map(s => s.f))].sort(), `${k}: Frequenzen weichen ab`);
  });
});

test("Abkürzungen stehen in GEN 2.2 mit dieser Bedeutung", async t => {
  let g;
  try { g = text(await (await get(SIA.replace("FR-AD-1.6-", "FR-GEN-2.2-"))).text()); } catch { t.skip("SIA nicht erreichbar"); return; }
  const m = { "A/A": "Air to air", TWR: "Aerodrome control tower", AFIS: "Aerodrome flight information service", ATIS: "Automatic terminal information", APP: "Approach control", VDF: "VHF direction finding", PAR: "Precision approach radar", H24: "Continuous day and night service", HO: "Service available to meet operational requirements", HX: "No specific working hours", HJ: "Daytime", SKED: "Fixed schedule" };
  for (const [a, e] of Object.entries(m)) assert.ok(new RegExp(`(^| )${a.replace("/", "\\/")} [^]{0,120}${e}`).test(g), `${a} = ${e}`);
});

test("VAC-Karten gibt es (Stichprobe)", async t => {
  const withV = Object.keys(D.ad).filter(k => D.ad[k].v);
  const pick = [0, 40, 100, withV.length - 1].map(i => withV[i]);
  for (const k of pick) {
    let r;
    try { r = await fetch(D.vac.replace("%s", k), { method: "HEAD", headers: { "User-Agent": "Mozilla/5.0 (meteo-karten test)" } }); } catch { t.skip("SIA nicht erreichbar"); return; }
    assert.ok(r.ok && /pdf/.test(r.headers.get("content-type") || ""), `${k}: keine VAC`);
  }
});
