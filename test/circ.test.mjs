// Prüft lib/fr-circ.js (Reiter „FR Platzrunde“) gegen das Arrêté du 12 juillet 2019 (NOR TREA1831586A,
// Journal officiel vom 2. August 2019, Kopie der JO-Seite bei der FFPLUM, da Légifrance automatische Abrufe sperrt):
// richtiger Text (Titel, NOR), jedes Zitat steht wörtlich im Text, jede Zahl der Antwort steht in einem Zitat,
// jeder genannte AIP-Abschnitt existiert. Der Text wird beim Test geladen (nicht im Repository).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import vm from "node:vm";

const URL_A = "https://ffplum.fr/images/Instructeurs/2019-07-12_UtilisationAerodromesPar_Aeronefs.pdf";
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../lib/fr-circ.js", import.meta.url), "utf8"), ctx);
const W = ctx.window.FRCIRC;
const J = JSON.parse(readFileSync(new URL("../data/rules.json", import.meta.url), "utf8"));
const A = JSON.parse(readFileSync(new URL("../data/aip-fr.json", import.meta.url), "utf8"));
const R = { ...J.rules, ...A.rules };
const norm = s => s.replace(/[’‘]/g, "'").replace(/[“”«»]/g, '"').replace(/\s+/g, " ").trim();

async function text() {
  const pdf = join(tmpdir(), "arrete-2019-07-12.pdf");
  if (!existsSync(pdf) || statSync(pdf).size < 1e5) {
    const r = await fetch(URL_A, { headers: { "User-Agent": "Mozilla/5.0" } }); assert.ok(r.ok, "Verordnung nicht ladbar: " + r.status);
    writeFileSync(pdf, Buffer.from(await r.arrayBuffer()));
  }
  return norm(execFileSync("pdftotext", [pdf, "-"], { maxBuffer: 64e6 }).toString());
}
const T = await text();
const nums = s => (s.replace(/(\d)[  ](?=\d{3}(?!\d))/g, "$1").match(/\d+(?:[.,]\d+)?/g) || []).flatMap(n => [n.replace(",", "."), ...n.split(/[.,]/)]);

test("Aufbau und richtiger Text", () => {
  assert.ok(T.includes("NOR : TREA1831586A") && T.includes("Arrêté du 12 juillet 2019 relatif aux procédures générales de circulation aérienne pour l'utilisation des aérodromes par les aéronefs"), "falscher Text");
  assert.ok(W.length >= 10);
  const qs = W.map(x => x.q); assert.equal(new Set(qs).size, qs.length, "doppelte Frage");
  for (const x of W) {
    assert.ok(x.q.endsWith("?") && x.a.length > 80 && x.z.length >= 2 && x.p.length >= 1, x.q);
    for (const k of x.k || []) assert.ok(R[k], `${x.q}: Abschnitt ${k} fehlt`);
  }
});
for (const x of W) test(`Zitate und Zahlen: ${x.q}`, () => {
  for (const z of x.z) assert.ok(T.includes(norm(z)), `Zitat nicht in der Verordnung: ${z}`);
  const have = new Set(nums(x.z.map(norm).join(" ")));
  const miss = [...new Set(nums(x.a.replace(/^\d+\. /gm, "")))].filter(n => !have.has(n));
  assert.deepEqual(miss, [], `Zahlen nicht in den Zitaten: ${miss}`);
});
