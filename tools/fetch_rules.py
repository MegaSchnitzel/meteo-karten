#!/usr/bin/env python3
"""Holt den offiziellen Regeltext Part-NCO / Part-CAT und schreibt data/rules.json.

Quelle: EASA "Easy Access Rules for Air Operations" (kostenlos, XML-Ausgabe).
Enthält die Verordnung (EU) 965/2012 mit allen Änderungen plus AMC und GM.

Aufruf:
  python3 tools/fetch_rules.py            # nur neu bauen, wenn EASA eine neue Revision hat
  python3 tools/fetch_rules.py --force    # immer neu bauen
  python3 tools/fetch_rules.py --xml DATEI.xml|DATEI.zip  # aus lokaler Datei bauen

Geänderte Regeln (Text anders als vorher) werden in "changed" mit Datum
vermerkt, damit die App einen Hinweis an der Karte zeigen kann.
"""
import datetime
import io
import json
import os
import re
import sys
import tempfile
import urllib.request
import xml.etree.ElementTree as ET
import zipfile

PAGE = "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-air-operations"
BASE = "https://www.easa.europa.eu"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "rules.json")
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
UA = "meteo-karten-rules/1.0 (+https://github.com/MegaSchnitzel/meteo-karten)"
# Welche Abschnitte in die App kommen
KEEP = re.compile(r"^((AMC|GM)\d* )?(NCO|CAT)\.")
EXTRA = {"Article 2 - Definitions": "Art. 2", "Annex I": "Annex I"}


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def find_release():
    html = get(PAGE).decode("utf-8", "replace")
    rev = re.search(r"Revision (\d+), (\w+ \d{4})", html)
    xml = re.search(r'href="(/en/downloads/\d+/en)"[^>]*>\s*Easy Access Rules for Air Operations \(XML\)', html)
    if not rev or not xml:
        raise SystemExit("EASA-Seite hat sich geändert: Revision oder XML-Link nicht gefunden")
    return f"Revision {rev.group(1)}, {rev.group(2)}", BASE + xml.group(1)


def ptext(p):
    out = []
    for el in p.iter():
        if el.tag == W + "t":
            out.append(el.text or "")
        elif el.tag == W + "tab":
            out.append(" ")
        elif el.tag == W + "br":
            out.append("\n")
    return re.sub(r"[ \t ]+", " ", "".join(out)).strip()


def blocks(content):
    res = []
    for ch in content:
        if ch.tag == W + "p":
            t = ptext(ch)
            if t:
                res.append(t)
        elif ch.tag == W + "tbl":
            rows = []
            for tr in ch.iter(W + "tr"):
                rows.append([" ".join(x for x in (ptext(p) for p in tc.iter(W + "p")) if x) for tc in tr.findall(W + "tc")])
            if rows:
                res.append(rows)
        elif ch.tag == W + "sdt":
            tag = ch.find(W + "sdtPr/" + W + "tag")
            c = ch.find(W + "sdtContent")
            if c is not None and not (tag is not None and tag.get(W + "val") == "topic"):
                res += blocks(c)
    return res


def parse(src):
    meta, body = {}, {}
    for _, el in ET.iterparse(src, events=("end",)):
        if el.tag.endswith("}topic") and el.get("source-title"):
            meta[el.get("sdt-id")] = el.attrib.copy()
        elif el.tag == W + "sdt":
            tag = el.find(W + "sdtPr/" + W + "tag")
            i = el.find(W + "sdtPr/" + W + "id")
            if tag is not None and tag.get(W + "val") == "topic" and i is not None:
                body[i.get(W + "val")] = blocks(el.find(W + "sdtContent"))
                el.clear()
    rules = {}
    for sid, m in meta.items():
        title = m["source-title"].strip()
        key = None
        for pre, k in EXTRA.items():
            if title.startswith(pre):
                key, name = k, title
        if key is None:
            if not KEEP.match(title):
                continue
            mm = re.match(r"^((?:AMC|GM)\d* )?(\S+)\s*(.*)$", title)
            key, name = (mm.group(1) or "") + mm.group(2), mm.group(3)
        text = body.get(sid, [])
        # Überschrift und Quellenzeile stehen schon in t / s
        while text and isinstance(text[0], str) and (text[0].strip() == title or text[0].strip() == m.get("RegulatorySource", "").strip()):
            text = text[1:]
        if key in rules:  # gleicher Schlüssel zweimal (selten): Text anhängen
            rules[key]["x"] += text
            continue
        rules[key] = {"t": name.strip(" -—–"), "s": m.get("RegulatorySource", "").strip(), "d": m.get("ApplicabilityDate", "").strip(), "x": text}
    return rules


def load_xml(path_or_bytes):
    data = path_or_bytes
    if isinstance(data, str):
        if data.endswith(".xml"):
            return parse(data)
        data = open(data, "rb").read()
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        name = next(n for n in z.namelist() if n.lower().endswith(".xml"))
        with tempfile.TemporaryDirectory() as d:
            p = z.extract(name, d)
            return parse(p)


def main(argv):
    force = "--force" in argv
    old = {}
    if os.path.exists(OUT):
        with open(OUT, encoding="utf-8") as f:
            old = json.load(f)
    if "--xml" in argv:
        src = argv[argv.index("--xml") + 1]
        rev = argv[argv.index("--rev") + 1] if "--rev" in argv else old.get("rev", "")
        rules = load_xml(src)
    else:
        rev, url = find_release()
        print("EASA:", rev)
        if rev == old.get("rev") and not force:
            print("Keine neue Revision, nichts zu tun")
            return 0
        rules = load_xml(get(url))
    if len(rules) < 300 or "NCO.OP.125" not in rules:
        raise SystemExit(f"Zu wenige Regeln gelesen ({len(rules)}), Datei nicht überschrieben")
    today = datetime.date.today().isoformat()
    changed = dict(old.get("changed", {}))
    oldr = old.get("rules", {})
    if oldr:
        for k, v in rules.items():
            if k not in oldr or oldr[k].get("x") != v["x"]:
                changed[k] = today
    changed = {k: d for k, d in changed.items() if k in rules}
    out = {
        "rev": rev,
        "source": "EASA Easy Access Rules for Air Operations (Regulation (EU) No 965/2012, AMC & GM)",
        "url": PAGE,
        "built": today,
        "changed": changed,
        "rules": rules,
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    new = [k for k, d in changed.items() if d == today]
    print(f"{len(rules)} Abschnitte geschrieben, {len(new)} geändert")
    if new and os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as f:
            f.write(f"changed={len(new)}\n")
        with open(os.path.join(os.environ.get("RUNNER_TEMP", "."), "rules-changed.txt"), "w", encoding="utf-8") as f:
            f.write("".join(f"- {k}\n" for k in sorted(new)))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
