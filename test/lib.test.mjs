// Prüft die deutschen Erklärungen der Bibliothek (lib-*.js, window.LIBDE) gegen den amtlichen Text in data/rules.json:
// - jeder erklärte Abschnitt existiert in rules.json
// - jede Zahl im deutschen Text und in der Werte-Liste steht auch im Originaltext dieses Abschnitts
// - Sammlungen in COMPLETE sind vollständig erklärt (jede Regel, jedes AMC, jedes GM)
// Start: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.createContext(ctx);
const files = readdirSync(join(ROOT, "lib")).filter(f => /^de-.*\.js$/.test(f)).sort();
for (const f of files) vm.runInContext(readFileSync(join(ROOT, "lib", f), "utf8"), ctx);
const LIBDE = ctx.window.LIBDE || {};
const J = JSON.parse(readFileSync(join(ROOT, "data/rules.json"), "utf8"));
// AIP Frankreich (data/aip-fr.json) hat denselben Aufbau und wird wie in der App angehängt
const A = JSON.parse(readFileSync(join(ROOT, "data/aip-fr.json"), "utf8"));
// Deutsches Luftrecht (data/recht-de.json), ebenfalls gleicher Aufbau
const D = JSON.parse(readFileSync(join(ROOT, "data/recht-de.json"), "utf8"));
const R = { ...J.rules, ...A.rules, ...D.rules };

// Sammlungen, die schon komplett auf Deutsch sein müssen
const SETS = {
  SERA: k => /^((AMC|GM)\d* )?SERA[. ]/.test(k) || k == "SERA App.1",
  "Part-NCO": k => /(^|\s)NCO\./.test(k) || k == "Annex I",
  "Part-CAT": k => /(^|\s)CAT\./.test(k) || k == "Annex I",
  "AIP-FR-ENR1": k => /^FR ENR 1\./.test(k),
  "AIP-FR-ENR": k => /^FR ENR /.test(k),
  "AIP-FR-AD": k => /^FR AD /.test(k),
  "AIP-FR-GEN": k => /^FR GEN /.test(k),
  "DE-Recht": k => k in D.rules,
};
const COMPLETE = (process.env.LIB_COMPLETE || readFileSync(join(ROOT, "lib", "complete.txt"), "utf8")).split(/\s+/).filter(Boolean);

const WORD = { ZERO: 0, ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5, SIX: 6, SEVEN: 7, EIGHT: 8, NINE: 9, NINER: 9, TREE: 3, FIFE: 5 };
const flat = x => x.map(t => typeof t == "string" ? t : t.map(r => r.join(" | ")).join("\n")).join("\n");
const norm = s => s.replace(/(\d),(?=\d{3}(?!\d))/g, "$1")                  // 1,000 -> 1000 (englisch)
  .replace(/(\d)[  ](?=\d{3}(?!\d))/g, "$1")                              // 1 000 -> 1000
  .replace(/\b(?:ZERO|ONE|TWO|THREE|TREE|FOUR|FIVE|FIFE|SIX|SEVEN|EIGHT|NINE|NINER)(?:[- ](?:ZERO|ONE|TWO|THREE|TREE|FOUR|FIVE|FIFE|SIX|SEVEN|EIGHT|NINE|NINER))+\b/g,
    m => m.split(/[- ]/).map(w => WORD[w]).join(""));
const nums = s => (norm(s).match(/\d+(?:[.,]\d+)?/g) || []).flatMap(n => [n.replace(",", "."), ...n.split(/[.,]/)]);

test("Erklärungsdateien gefunden", () => assert.ok(files.length >= 1, "keine lib/de-*.js"));
for (const [k, X] of Object.entries(LIBDE)) {
  test(`${k}: Zahlen stehen im Originaltext`, () => {
    assert.ok(R[k], `Abschnitt ${k} nicht in rules.json`);
    assert.ok(Array.isArray(X) && typeof X[0] == "string" && Array.isArray(X[1]), "Format [Text, [[Wert, wofür]]]");
    assert.ok(X[0].length >= 40, "Erklärung zu kurz");
    // AIP-Erklärungen vergleichen mit SERA: Zahlen aus den genannten SERA-Regeln (z. B. "SERA.5005") zählen dann auch
    const cited = k.startsWith("FR ") ? [...new Set(X[0].match(/SERA\.\d+/g) || [])].filter(c => R[c]) : [];
    const have = new Set(nums(k + " " + R[k].t + "\n" + flat(R[k].x) + cited.map(c => "\n" + c + " " + flat(R[c].x)).join("")));
    const miss = [...new Set([...nums(X[0]), ...X[1].flatMap(v => nums(v[0] + " " + v[1]))])].filter(n => !have.has(n));
    assert.deepEqual(miss, [], `Zahlen nicht im Originaltext von ${k}: ${miss}`);
  });
}
for (const name of COMPLETE) test(`${name} ist vollständig auf Deutsch erklärt`, () => {
  const miss = Object.keys(R).filter(SETS[name]).filter(k => !LIBDE[k]);
  assert.deepEqual(miss, [], `${miss.length} Abschnitte ohne Erklärung`);
});

// Abbildungen: jedes [[img:…]] im Originaltext und in der deutschen Erklärung gibt es als Datei in img/rules,
// und die deutsche Erklärung zeigt nur Bilder, die auch im Original dieses Abschnitts stehen.
const IMG = /\[\[img:((?:fr\/)?[0-9a-f]{12}\.(?:png|jpg))\]\]/g;
const imgs = s => [...s.matchAll(IMG)].map(m => m[1]);
const IMGFILES = new Set([...readdirSync(join(ROOT, "img", "rules")).filter(f => f != "fr"), ...readdirSync(join(ROOT, "img", "rules", "fr")).map(f => "fr/" + f)]);
test("Abbildungen im Originaltext sind vorhanden", () => {
  const all = new Set(imgs(JSON.stringify(R)));
  assert.ok(all.size > 0, "keine Abbildungen in rules.json");
  assert.deepEqual([...all].filter(f => !IMGFILES.has(f)), []);
  assert.deepEqual([...IMGFILES].filter(f => !all.has(f)), [], "Bilddateien, die kein Abschnitt benutzt");
});
test("Abbildungen in den deutschen Erklärungen stehen im Original", () => {
  const bad = Object.entries(LIBDE).flatMap(([k, X]) => imgs(JSON.stringify(X)).filter(f => !R[k] || !JSON.stringify(R[k]).includes(f)).map(f => `${k}: ${f}`));
  assert.deepEqual(bad, []);
});

// AIP Frankreich: Aufbau wie rules.json, jeder Abschnitt mit Titel, Text, Quelle und Kapitel
test("AIP Frankreich: Aufbau", () => {
  assert.match(A.sets["aip-fr"].rev, /^AIRAC \d{4}-\d{2}-\d{2}$/);
  const ks = Object.keys(A.rules);
  assert.ok(ks.length > 90, `nur ${ks.length} Abschnitte`);
  for (const k of ks) {
    const r = A.rules[k];
    assert.match(k, /^FR (ENR|AD|GEN) \d\.\d+/);
    assert.ok(r.t && Array.isArray(r.x) && r.x.length && r.s && A.toc[r.h], k);
    assert.ok(!J.rules[k], `${k} auch in rules.json`);
  }
  for (const k of ["FR ENR 1.2.2", "FR ENR 1.2.5", "FR ENR 5.1-1", "FR ENR 2.1", "FR AD 1.1.1", "FR AD 1.7", "FR GEN 1.2.1", "FR GEN 3.5.4"]) assert.ok(A.rules[k], k);
});

// Deutsches Luftrecht: Aufbau, Schlüssel und Links auf gesetze-im-internet.de
test("Deutsches Luftrecht: Aufbau", () => {
  const ks = Object.keys(D.rules);
  assert.ok(ks.length >= 48, `nur ${ks.length} Paragrafen`);
  for (const k of ks) {
    const r = D.rules[k];
    assert.match(k, /^[A-Z][A-Za-z]+ § \d+[a-z]?$/);
    assert.ok(r.t && r.x.length && r.x.every(t => typeof t == "string" && t) && r.s.includes("Stand: ") && D.toc[r.h], k);
    assert.match(r.u, /^https:\/\/www\.gesetze-im-internet\.de\/[a-z0-9_]+\/__\d+[a-z]?\.html$/);
    assert.ok(!J.rules[k] && !A.rules[k], k);
  }
});
