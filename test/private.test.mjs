// Prüft den privaten Speicher (cloudflare/private-worker.js): ohne Passwort nichts, mit Passwort hoch/herunter/löschen.
// Außerdem: kein Passwort im Code, keine AIP-PDFs im öffentlichen Repository.
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import W from "../cloudflare/private-worker.js";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const kv = () => { const m = new Map(); return { m, async put(k, v, o) { m.set(k, { v, md: o?.metadata }) }, async get(k) { return m.get(k)?.v ?? null }, async delete(k) { m.delete(k) }, async list() { return { keys: [...m].map(([name, x]) => ({ name, metadata: x.md })), list_complete: true } } } };
const call = (env, p, o = {}, pw = "geheim") => W.fetch(new Request("https://x.test/" + p, { ...o, headers: { ...(o.headers || {}), ...(pw ? { authorization: "Bearer " + pw } : {}) } }), env);
test("ohne festgelegtes Passwort: 503", async () => { assert.equal((await call({ FILES: kv() }, "list")).status, 503) });
test("falsches oder fehlendes Passwort: 401, nichts gespeichert", { timeout: 10000 }, async () => {
  const env = { FILES: kv(), AIP_PASSWORD: "geheim" };
  for (const pw of ["falsch", "", null]) assert.equal((await call(env, "list", {}, pw)).status, 401);
  assert.equal((await call(env, "file?name=a.pdf", { method: "PUT", body: "x" }, "falsch")).status, 401);
  assert.equal(env.FILES.m.size, 0);
});
test("hochladen, auflisten, laden, ersetzen, löschen", async () => {
  const env = { FILES: kv(), AIP_PASSWORD: "geheim" }, pdf = new Uint8Array([37, 80, 68, 70, 1, 2, 3]);
  assert.equal((await call(env, "file", { method: "PUT", body: pdf, headers: { "x-name": encodeURIComponent("ENR 1.4 äöü.pdf") } })).status, 200);
  const l = await (await call(env, "list")).json(); assert.equal(l.files.length, 1); assert.equal(l.files[0].name, "ENR 1.4 äöü.pdf"); assert.equal(l.files[0].size, 7);
  const g = await call(env, "file?name=" + encodeURIComponent("ENR 1.4 äöü.pdf")); assert.equal(g.status, 200); assert.deepEqual(new Uint8Array(await g.arrayBuffer()), pdf);
  await call(env, "file?name=" + encodeURIComponent("ENR 1.4 äöü.pdf"), { method: "PUT", body: new Uint8Array([1]) }); assert.equal(env.FILES.m.size, 1);
  assert.equal((await call(env, "file?name=nix.pdf")).status, 404);
  assert.equal((await call(env, "file?name=" + encodeURIComponent("ENR 1.4 äöü.pdf"), { method: "DELETE" })).status, 200); assert.equal(env.FILES.m.size, 0);
});
test("zu große Datei wird abgelehnt", async () => { const env = { FILES: kv(), AIP_PASSWORD: "geheim" }; assert.equal((await call(env, "file?name=a.pdf", { method: "PUT", body: new Uint8Array(25 * 1024 * 1024) })).status, 413) });
test("Antworten erlauben nur die App-Seite (CORS)", async () => { const r = await call({ FILES: kv(), AIP_PASSWORD: "geheim" }, "list"); assert.equal(r.headers.get("access-control-allow-origin"), "https://megaschnitzel.github.io") });
test("kein Passwort im Code, keine PDFs im Repository", () => {
  assert.ok(!/AIP_PASSWORD\s*[:=]\s*["']/.test(fs.readFileSync(path.join(root, "cloudflare/private-worker.js"), "utf8")));
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.name == ".git" || e.name == "node_modules" ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const pdfs = walk(root).filter(f => /\.pdf$/i.test(f)); assert.deepEqual(pdfs, []);
});
