// Prüft Zahlen auf den Regelkarten gegen den amtlichen Originaltext in data/rules.json.
// Jede Zahl in der Antwort einer Karte und in der Spalte "Wert" der deutschen Erklärung (explain.js)
// muss im Text der Regel stehen (Hauptteil + zugehörige AMC/GM, bei Phraseologie nur die Tabellenzeilen).
// Karten aus Handbüchern (z. B. "PHAK 12-15") haben in EXPLAIN[ref][2] wörtliche Zitate: Dort müssen alle
// Zahlen der Karte und der ganzen Erklärung in den Zitaten stehen, und jedes Zitat muss wörtlich im
// Handbuch stehen. Das Handbuch als Text: PHAK_TXT=pfad (pdftotext von faa-h-8083-25c.pdf,
// www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak), sonst wird dieser Teil übersprungen.
// Geprüft werden die Themen in CHECKED. Start: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["cards.js", "explain.js"]) vm.runInContext(readFileSync(join(ROOT, f), "utf8"), ctx);
const app = readFileSync(join(ROOT, "app.js"), "utf8");
const a = app.indexOf("function rKeys("), b = app.indexOf("\nfunction rLvl(");
assert.ok(a > 0 && b > a, "rKeys nicht gefunden in app.js");
vm.runInContext(app.slice(a, b), ctx);
const J = JSON.parse(readFileSync(join(ROOT, "data/rules.json"), "utf8"));
const { CARDS, TOPICS, EXPLAIN } = ctx.window;

const CHECKED = ["Radio", "Air Law", "Navigation", "Performance", "Human Factors", "Met Theory"];
const cats = new Set(TOPICS.filter(t => CHECKED.includes(t[0])).flatMap(t => t[2]));
const WORD = { ZERO: 0, ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5, SIX: 6, SEVEN: 7, EIGHT: 8, NINE: 9 };
const flat = x => x.map(t => typeof t == "string" ? t : t.map(r => r.join(" | ")).join("\n")).join("\n");
const norm = s => s.replace(/(\d)[\s  ](?=\d{3}\b)/g, "$1")             // 50 000 -> 50000
  .replace(/\b(?:ZERO|ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE)(?:-(?:ZERO|ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE))+\b/g,
    m => m.split("-").map(w => WORD[w]).join(""));                                    // SEVEN-SEVEN-ZERO-ZERO -> 7700
const nums = s => (norm(s).match(/\d+(?:[.,]\d+)?/g) || []).flatMap(n => [n.replace(",", "."), ...n.split(/[.,]/)]);

const enNum = s => s.replace(/(\d),(?=\d{3}\b)/g, "$1");                          // 6,076.1 -> 6076.1
function sourceText(ref) {
  const Z = (EXPLAIN[ref] || [])[2];
  if (Z) return { keys: ["Zitat"], t: norm(enNum(Z.q.join("\n"))), quotes: true };
  const k = ctx.rKeys(ref, J.rules);
  let t = "";
  for (const key of k.main) {
    let x = J.rules[key].x;
    if (k.only && /^\d+(\.\d+)+$/.test(k.only)) x = x.filter(b => typeof b != "string").map(tb => {
      const i = tb.findIndex(r => r[0] == k.only); if (i < 0) return null; let j = i + 1;
      while (j < tb.length && !(tb[j][0] || "").trim()) j++; return tb.slice(i, j);
    }).filter(Boolean);
    t += flat(x) + "\n" + J.rules[key].t + "\n";
  }
  for (const key of k.rel) t += flat(J.rules[key].x) + "\n";
  return { keys: [...k.main, ...k.rel], t: norm(t) };
}

const cards = CARDS.filter(c => cats.has(c[0]) && c[1].includes("|"));
test("geprüfte Themen haben Regelkarten", () => assert.ok(cards.length >= 150, `nur ${cards.length} Karten`));
for (const t of CHECKED) test(`Thema ${t} hat Karten`, () => assert.ok(CARDS.some(c => TOPICS.find(x => x[0] == t)[2].includes(c[0])), t));

for (const c of cards) {
  const ref = c[1].split("|")[0];
  test(`${ref}: ${c[1].split("|")[1]}`, () => {
    const src = sourceText(ref);
    assert.ok(src.keys.length, `kein Originaltext für ${ref}`);
    const have = new Set(nums(src.t));
    const miss = [...new Set([...nums(c[2]), ...nums(enNum(c[3]))])].filter(n => !have.has(n));
    assert.deepEqual(miss, [], `Zahlen der Antwort nicht im Regeltext: ${miss}`);
    const X = EXPLAIN[ref];
    assert.ok(X, `keine Erklärung für ${ref}`);
    const vmiss = [...new Set(X[1].flatMap(v => nums(v[0])))].filter(n => !have.has(n));
    assert.deepEqual(vmiss, [], `Werte der Erklärung nicht im Regeltext: ${vmiss}`);
    if (src.quotes) {
      const tmiss = [...new Set(nums(X[0]))].filter(n => !have.has(n));
      assert.deepEqual(tmiss, [], `Zahlen im Erklärungstext nicht in den Zitaten: ${tmiss}`);
    }
  });
}

// Zitate wörtlich im Handbuch (Leerzeichen und Zeilenumbrüche zusammengefasst)
const SRCFILE = { phak: process.env.PHAK_TXT || "/tmp/src/faa/plain.txt" };
const flatTxt = {};
for (const [ref, X] of Object.entries(EXPLAIN).filter(([, X]) => X[2])) {
  const f = SRCFILE[X[2].s];
  test(`${ref}: Zitate stehen wörtlich in der Quelle`, { skip: !f || !existsSync(f) ? `Quelltext fehlt (${f})` : false }, () => {
    const T = flatTxt[f] ??= readFileSync(f, "utf8").replace(/\s+/g, " ");
    assert.ok(/^\d{1,2}-\d{1,2}$/.test(X[2].p), `Seitenangabe ${X[2].p}`);
    assert.ok(ref.endsWith(" " + X[2].p), `Seite passt nicht zur Referenz ${ref}`);
    for (const q of X[2].q) assert.ok(T.includes(q.replace(/\s+/g, " ")), `Zitat nicht gefunden: ${q.slice(0, 80)}`);
  });
}
