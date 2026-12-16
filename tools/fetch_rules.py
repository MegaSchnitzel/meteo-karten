#!/usr/bin/env python3
"""Holt den offiziellen Regeltext (Part-NCO, Part-CAT, SERA) und schreibt data/rules.json.

Quellen (kostenlos, XML-Ausgabe der EASA "Easy Access Rules"):
- Air Operations: Verordnung (EU) 965/2012 mit allen Änderungen plus AMC und GM
- SERA: Verordnung (EU) 923/2012 (Standardised European Rules of the Air) plus AMC und GM

Aufruf:
  python3 tools/fetch_rules.py            # nur neu bauen, wenn EASA eine neue Revision hat
  python3 tools/fetch_rules.py --force    # immer neu bauen
  python3 tools/fetch_rules.py --xml air-ops=DATEI.zip --xml sera=DATEI.zip --rev sera="Revision from August 2025"  # aus lokalen Dateien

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

BASE = "https://www.easa.europa.eu"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "rules.json")
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
UA = "meteo-karten-rules/1.0 (+https://github.com/MegaSchnitzel/meteo-karten)"
# Welche Abschnitte in die App kommen: Name -> Seite, Link-Text der XML-Datei, Auswahl, Sonder-Abschnitte
SETS = {
    "air-ops": {
        "page": BASE + "/en/document-library/easy-access-rules/easy-access-rules-air-operations",
        "link": "Easy Access Rules for Air Operations (XML)",
        "source": "EASA Easy Access Rules for Air Operations (Regulation (EU) No 965/2012, AMC & GM)",
        "keep": re.compile(r"^((AMC|GM)\d* )?(NCO|CAT)\."),
        "extra": {"Article 2 - Definitions": "Art. 2", "Annex I": "Annex I"},
    },
    "sera": {
        "page": BASE + "/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air-sera",
        "link": "Easy Access Rules for Standardised European Rules of the Air (XML)",
        "source": "EASA Easy Access Rules for Standardised European Rules of the Air (SERA, Regulation (EU) No 923/2012, AMC & GM)",
        "keep": re.compile(r"^((AMC|GM)\d* )?SERA[. ]"),
        # Sprechfunk-Phraseologie (Tabellen nach Abschnitt 1.1.1, 1.4.13 ...)
        "extra": {"Appendix 1 to AMC1 SERA.14001": "SERA App.1"},
        # Anhänge der SERA (Signale, Ballone, Reiseflughöhen, Luftraumklassen, Meldungen, Flugplan) und ihre GM
        "rx": [
            (r"^Appendix 1 to AMC1 (SERA\.6005\(c\))", "AMC1 {0} App.1"),
            (r"^Appendix (\d) (?!to )", "SERA Appendix {0}"),
            (r"^(GM\d) to Appendix ?(\d) ?(\([^)]*\)\)?)?", "{0} SERA Appendix {1}{2}"),
        ],
    },
    "aircrew": {
        "page": BASE + "/en/document-library/easy-access-rules/easy-access-rules-aircrew",
        "link": "Easy Access Rules for Aircrew (Regulation (EU) No 1178/2011) (XML)",
        "source": "EASA Easy Access Rules for Aircrew (Regulation (EU) No 1178/2011: Part-FCL, Part-MED, AMC & GM)",
        # Lizenz allgemein, PPL/LAPL, Klassenberechtigungen, Zusatzberechtigungen, Medical allgemein
        "keep": re.compile(r"^((AMC|GM)\d* )?(FCL\.(0\d\d|1\d\d|2\d\d|7[0-4]\d|8[0-3]\d)|MED\.A\.)(?!.*;)"),
        "extra": {},
    },
}


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def find_release(cfg):
    html = get(cfg["page"]).decode("utf-8", "replace")
    rev = re.search(r"Revision (\d+, |from )?([A-Z][a-z]+ \d{4})", html)
    xml = re.search(r'href="(/en/downloads/\d+/en)"[^>]*>\s*' + re.escape(cfg["link"]), html)
    if not rev or not xml:
        raise SystemExit("EASA-Seite hat sich geändert: Revision oder XML-Link nicht gefunden: " + cfg["page"])
    return "Revision " + (rev.group(1) or "from ") + rev.group(2), BASE + xml.group(1)


A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
V = "{urn:schemas-microsoft-com:vml}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
PKG = "{http://schemas.microsoft.com/office/2006/xmlPackage}"
IMGDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img", "rules")


def ptext(p):
    out = []
    for el in p.iter():
        if el.tag in (A + "blip", V + "imagedata"):
            rid = el.get(R + "embed") or el.get(R + "id")
            if rid:
                out.append(f" [[img:{rid}]] ")
        elif el.tag == W + "t":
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


def keyof(title, cfg):
    """Schlüssel aus dem Titel, z. B. 'AMC1 NCO.OP.125(b) Fuel…' -> 'AMC1 NCO.OP.125(b)'."""
    title = title.replace("\xa0", " ")
    for rx, fmt in cfg.get("rx", []):
        mm = re.match(rx, title)
        if mm:
            return fmt.format(*(g or "" for g in mm.groups())), title[mm.end():].strip()
    for pre, k in cfg["extra"].items():
        if title.startswith(pre):
            return k, title
    mm = re.match(r"^((?:AMC|GM)\d* )?(\S+)\s*(.*)$", title)
    return (mm.group(1) or "") + mm.group(2), mm.group(3)


def parse(src, cfg):
    """Liest alle Abschnitte. Zusätzlich: Kapitel-Pfad (er:heading über verschachtelten er:toc) und
    die Grundregel (ParentIR) zu AMC/GM."""
    meta, body, path, pending = {}, {}, [], [None]
    rels, media = {}, {}
    for ev, el in ET.iterparse(src, events=("start", "end")):
        if el.tag == PKG + "part" and ev == "end":
            n = el.get(PKG + "name", "")
            if n == "/word/_rels/document.xml.rels":
                rels.update({r.get("Id"): r.get("Target") for r in el.iter() if r.get("Id")})
            elif el.get(PKG + "contentType", "").startswith("image/"):
                b = el.find(PKG + "binaryData")
                media[n] = (el.get(PKG + "contentType"), b.text if b is not None else "")
            el.clear()
            continue
        if el.tag.endswith("}toc"):
            if ev == "start":
                path.append(pending[-1])
                pending.append(None)
            else:
                path.pop()
                pending.pop()
            continue
        if ev == "start":
            continue
        if el.tag.endswith("}heading") and el.get("title"):
            pending[-1] = re.sub(r"\s+", " ", el.get("title")).strip()
        elif el.tag.endswith("}topic") and el.get("source-title") is not None:
            m = el.attrib.copy()
            m["_path"] = [h for h in path if h]
            head = pending[-1] or ""
            if not m["source-title"].strip() and re.match(r"Appendix \d ", head):
                # Anhänge (z. B. Appendix 1 Signals) haben keinen eigenen Titel, nur die Überschrift davor
                m["source-title"] = head
                m["_path"] = m["_path"] + [head]
            if m["source-title"].strip():
                meta[el.get("sdt-id")] = m
        elif el.tag == W + "sdt":
            tag = el.find(W + "sdtPr/" + W + "tag")
            i = el.find(W + "sdtPr/" + W + "id")
            if tag is not None and tag.get(W + "val") == "topic" and i is not None:
                body[i.get(W + "val")] = blocks(el.find(W + "sdtContent"))
                el.clear()
    rules = {}
    for sid, m in meta.items():
        title = m["source-title"].strip()
        key, name = keyof(title, cfg)
        if not any(title.startswith(pre) for pre in cfg["extra"]) and not cfg["keep"].match(title) and not cfg["keep"].match(key):
            continue
        text = body.get(sid, [])
        # Überschrift und Quellenzeile stehen schon in t / s
        while text and isinstance(text[0], str) and (text[0].strip() == title or text[0].strip() == m.get("RegulatorySource", "").strip()):
            text = text[1:]
        if key in rules:  # gleicher Schlüssel zweimal (selten): Text anhängen
            rules[key]["x"] += text
            continue
        rules[key] = {"t": name.strip(" -—–"), "s": m.get("RegulatorySource", "").strip(), "d": m.get("ApplicabilityDate", "").strip(), "x": text,
                      "h": m["_path"]}
        par = (m.get("ParentIR") or "").strip()
        if par:
            rules[key]["p"] = keyof(par, cfg)[0]
        elif re.match(r"^(AMC|GM)\d+ SERA Appendix \d", key):
            rules[key]["p"] = key.split(" ", 1)[1][:15]
    save_images(rules, rels, media)
    return rules


def save_images(rules, rels, media):
    """Ersetzt [[img:rId]] durch [[img:datei.png]] und speichert die Bilder (PNG) unter img/rules/."""
    import base64
    import hashlib
    done = {}

    def fname(rid):
        if rid in done:
            return done[rid]
        tgt = rels.get(rid, "")
        typ, b64 = media.get("/word/" + tgt.lstrip("/"), (None, None))
        name = None
        if b64:
            data = base64.b64decode(b64)
            if typ != "image/png":
                data = to_png(data, typ)
            if data:
                data = shrink(data)
                name = hashlib.sha1(data).hexdigest()[:12] + ".png"
                os.makedirs(IMGDIR, exist_ok=True)
                with open(os.path.join(IMGDIR, name), "wb") as f:
                    f.write(data)
        done[rid] = name
        return name

    def fix(t):
        return re.sub(r"\s*\[\[img:(rId\d+)\]\]\s*", lambda m: f" [[img:{fname(m.group(1))}]] " if fname(m.group(1)) else " ", t).strip()

    for v in rules.values():
        v["x"] = [fix(t) if isinstance(t, str) else [[fix(c) for c in row] for row in t] for t in v["x"]]
        v["x"] = [t for t in v["x"] if t]


def shrink(data, maxw=900):
    """Verkleinert große Bilder (Handy-Ansicht) und speichert sie platzsparend als PNG."""
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(data))
        if im.width > maxw:
            im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
        if im.mode not in ("RGB", "RGBA", "L", "P"):
            im = im.convert("RGBA")
        b = io.BytesIO()
        im.save(b, "PNG", optimize=True)
        return b.getvalue() if b.tell() < len(data) else data
    except Exception:
        return data


def to_png(data, typ):
    """TIFF/EMF nach PNG (TIFF mit Pillow, EMF mit LibreOffice, falls vorhanden)."""
    try:
        if "tif" in typ:
            from PIL import Image
            b = io.BytesIO()
            Image.open(io.BytesIO(data)).save(b, "PNG")
            return b.getvalue()
        import shutil
        import subprocess
        lo = shutil.which("soffice") or shutil.which("libreoffice")
        if lo and "emf" in typ:
            with tempfile.TemporaryDirectory() as d:
                p = os.path.join(d, "x.emf")
                open(p, "wb").write(data)
                subprocess.run([lo, "--headless", "--convert-to", "png", "--outdir", d, p], capture_output=True, timeout=120)
                q = os.path.join(d, "x.png")
                return open(q, "rb").read() if os.path.exists(q) else None
    except Exception as e:  # Bild fehlt dann nur, Text bleibt
        print("Bild nicht umgewandelt:", typ, e)
    return None


def load_xml(path_or_bytes, cfg):
    data = path_or_bytes
    if isinstance(data, str):
        if data.endswith(".xml"):
            return parse(data, cfg)
        data = open(data, "rb").read()
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        name = next(n for n in z.namelist() if n.lower().endswith(".xml"))
        with tempfile.TemporaryDirectory() as d:
            p = z.extract(name, d)
            return parse(p, cfg)


def noimg(x):
    """Text ohne Bildmarken (neue oder umbenannte Bilder zählen nicht als Regeländerung)."""
    return re.sub(r"\s*\[\[img:[^\]]*\]\]\s*", " ", json.dumps(x, ensure_ascii=False)).replace(" \"", "\"").replace("\" ", "\"")


def main(argv):
    """--xml NAME=DATEI --rev NAME=TEXT (mehrfach) baut aus lokalen Dateien."""
    force = "--force" in argv
    old = {}
    if os.path.exists(OUT):
        with open(OUT, encoding="utf-8") as f:
            old = json.load(f)
    oldsets = old.get("sets", {})
    if not oldsets and old.get("rev"):
        oldsets = {"air-ops": {"rev": old["rev"]}}
    local = {a.split("=", 1)[0]: a.split("=", 1)[1] for i, a in enumerate(argv) if i and argv[i - 1] == "--xml"}
    lrev = {a.split("=", 1)[0]: a.split("=", 1)[1] for i, a in enumerate(argv) if i and argv[i - 1] == "--rev"}
    found = {}
    for name, cfg in SETS.items():
        if local:
            found[name] = (lrev.get(name, oldsets.get(name, {}).get("rev", "")), local[name])
        else:
            found[name] = find_release(cfg)
            print("EASA", name + ":", found[name][0])
    if not force and all(oldsets.get(n, {}).get("rev") == r for n, (r, _) in found.items()):
        print("Keine neue Revision, nichts zu tun")
        return 0
    rules, sets, setof = {}, {}, {}
    for name, cfg in SETS.items():
        rev, src = found[name]
        part = load_xml(src if local else get(src), cfg)
        if len(part) < 100:
            raise SystemExit(f"Zu wenige Regeln in {name} ({len(part)}), Datei nicht überschrieben")
        rules.update(part)
        setof.update({k: name for k in part})
        sets[name] = {"rev": rev, "source": cfg["source"], "url": cfg["page"]}
    if any(k not in rules for k in ("NCO.OP.125", "SERA.5001", "SERA App.1", "FCL.740.A", "MED.A.045")):
        raise SystemExit(f"Zu wenige Regeln gelesen ({len(rules)}), Datei nicht überschrieben")
    today = datetime.date.today().isoformat()
    changed = dict(old.get("changed", {}))
    oldr = old.get("rules", {})
    if oldr:
        for k, v in rules.items():
            # neue Abschnitte nur markieren, wenn ihre Sammlung schon vorher dabei war
            if (k in oldr and noimg(oldr[k].get("x")) != noimg(v["x"])) or (k not in oldr and setof[k] in oldsets):
                changed[k] = today
    changed = {k: d for k, d in changed.items() if k in rules}
    for v in rules.values():  # Grundregel nur behalten, wenn sie selbst gelesen wurde
        if v.get("p") not in rules:
            v.pop("p", None)
    # Kapitel-Pfade einmal speichern, je Abschnitt nur die Nummer (h)
    toc = []
    for v in rules.values():
        h = " › ".join(v.pop("h", []))
        if h not in toc:
            toc.append(h)
        v["h"] = toc.index(h)
    out = {
        "sets": sets,
        "rev": sets["air-ops"]["rev"],
        "source": sets["air-ops"]["source"],
        "url": sets["air-ops"]["url"],
        "built": today,
        "changed": changed,
        "toc": toc,
        "rules": rules,
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    used = set(re.findall(r"\[\[img:([0-9a-f]{12}\.png)\]\]", json.dumps(rules)))
    for n in os.listdir(IMGDIR) if os.path.isdir(IMGDIR) else []:
        if n.endswith(".png") and n not in used:
            os.remove(os.path.join(IMGDIR, n))  # Bilder, die kein Abschnitt mehr benutzt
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
