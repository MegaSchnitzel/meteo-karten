// Prüft Zahlen auf den Regelkarten gegen den amtlichen Originaltext in data/rules.json.
// Jede Zahl in der Antwort einer Karte und in der Spalte "Wert" der deutschen Erklärung (explain.js)
// muss im Text der Regel stehen (Hauptteil + zugehörige AMC/GM, bei Phraseologie nur die Tabellenzeilen).
// Geprüft werden die Themen in CHECKED. Start: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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

const CHECKED = ["Radio", "Air Law"];
const cats = new Set(TOPICS.filter(t => CHECKED.includes(t[0])).flatMap(t => t[2]));
const WORD = { ZERO: 0, ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5, SIX: 6, SEVEN: 7, EIGHT: 8, NINE: 9 };
const flat = x => x.map(t => typeof t == "string" ? t : t.map(r => r.join(" | ")).join("\n")).join("\n");
const norm = s => s.replace(/(\d)[\s  ](?=\d{3}\b)/g, "$1")             // 50 000 -> 50000
  .replace(/\b(?:ZERO|ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE)(?:-(?:ZERO|ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE))+\b/g,
    m => m.split("-").map(w => WORD[w]).join(""));                                    // SEVEN-SEVEN-ZERO-ZERO -> 7700
const nums = s => (norm(s).match(/\d+(?:[.,]\d+)?/g) || []).flatMap(n => [n.replace(",", "."), ...n.split(/[.,]/)]);

function sourceText(ref) {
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
test("geprüfte Themen haben Regelkarten", () => assert.ok(cards.length >= 100, `nur ${cards.length} Karten`));

for (const c of cards) {
  const ref = c[1].split("|")[0];
  test(`${ref}: ${c[1].split("|")[1]}`, () => {
    const src = sourceText(ref);
    assert.ok(src.keys.length, `kein Originaltext für ${ref}`);
    const have = new Set(nums(src.t));
    const miss = [...new Set([...nums(c[2]), ...nums(c[3])])].filter(n => !have.has(n));
    assert.deepEqual(miss, [], `Zahlen der Antwort nicht im Regeltext: ${miss}`);
    const X = EXPLAIN[ref];
    assert.ok(X, `keine Erklärung für ${ref}`);
    const vmiss = [...new Set(X[1].flatMap(v => nums(v[0])))].filter(n => !have.has(n));
    assert.deepEqual(vmiss, [], `Werte der Erklärung nicht im Regeltext: ${vmiss}`);
  });
}
