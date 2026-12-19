// Prüft lib/fr-wx.js (Reiter „FR Wetter“) gegen den Guide aviation 2024 von Météo-France:
// jedes Zitat steht wörtlich im Guide, jede Zahl der deutschen Antwort steht in einem Zitat,
// jeder genannte AIP-Abschnitt existiert. Der Guide wird beim Test geladen (nicht im Repository, © Météo-France).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import vm from "node:vm";

const URL_G = "https://aviation.meteo.fr/documentation/guide_aviation.pdf";
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../lib/fr-wx.js", import.meta.url), "utf8"), ctx);
const W = ctx.window.FRWX;
const J = JSON.parse(readFileSync(new URL("../data/rules.json", import.meta.url), "utf8"));
const A = JSON.parse(readFileSync(new URL("../data/aip-fr.json", import.meta.url), "utf8"));
const R = { ...J.rules, ...A.rules };
const norm = s => s.replace(/[’‘]/g, "'").replace(/[“”«»]/g, '"').replace(/\s+/g, " ").trim();

async function guide() {
  const pdf = join(tmpdir(), "guide_aviation.pdf");
  if (!existsSync(pdf) || statSync(pdf).size < 1e6) {
    const r = await fetch(URL_G); assert.ok(r.ok, "Guide nicht ladbar: " + r.status);
    writeFileSync(pdf, Buffer.from(await r.arrayBuffer()));
  }
  return norm(execFileSync("pdftotext", [pdf, "-"], { maxBuffer: 64e6 }).toString());
}
const G = await guide();
const nums = s => (s.replace(/(\d)[  ](?=\d{3}(?!\d))/g, "$1").match(/\d+(?:[.,]\d+)?/g) || []).flatMap(n => [n.replace(",", "."), ...n.split(/[.,]/)]);

test("Aufbau", () => {
  assert.ok(G.length > 50000, "Guide-Text zu kurz");
  assert.ok(W.length >= 20);
  const qs = W.map(x => x.q); assert.equal(new Set(qs).size, qs.length, "doppelte Frage");
  for (const x of W) {
    assert.ok(x.q.endsWith("?") && x.a.length > 80 && x.z.length >= 2 && x.p.length >= 1, x.q);
    for (const k of x.k || []) assert.ok(R[k], `${x.q}: Abschnitt ${k} fehlt`);
  }
});
for (const x of W) test(`Zitate und Zahlen: ${x.q}`, () => {
  for (const z of x.z) assert.ok(G.includes(norm(z)), `Zitat nicht im Guide: ${z}`);
  const have = new Set(nums(x.z.map(norm).join(" ")));
  const miss = [...new Set(nums(x.a.replace(/^\d+\. /gm, "")))].filter(n => !have.has(n));
  assert.deepEqual(miss, [], `Zahlen nicht in den Zitaten: ${miss}`);
});
