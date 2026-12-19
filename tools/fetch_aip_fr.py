#!/usr/bin/env python3
"""Holt den ENR-Teil der französischen AIP (SIA eAIP, zweisprachig FR/EN) und schreibt data/aip-fr.json.

Aufbau wie data/rules.json: {"sets", "toc", "rules": {"FR ENR 1.2.5": {"t", "x", "s", "h", "p"}}, "changed"}.
Je Unterkapitel (z. B. ENR 1.2.5) ein Abschnitt mit dem englischen Originaltext; Tabellen bleiben Tabellen.
Gestrichener Text (Änderungsmarkierung "AmdtDeleted", <del>) wird weggelassen.
Bilder werden unter img/rules/fr/<sha1-12>.<endung> gespeichert und im Text als [[img:fr/<datei>]] markiert.

Start:  python3 tools/fetch_aip_fr.py                    (aktuelle AIRAC-Ausgabe von der SIA)
        python3 tools/fetch_aip_fr.py --dir /tmp/src/aipfr --airac 2026-11-26   (schon geladene Seiten)
"""
import argparse, datetime, hashlib, json, os, re, sys, urllib.request
from html.parser import HTMLParser

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "data", "aip-fr.json")
IMGDIR = os.path.join(ROOT, "img", "rules", "fr")
SIA = "https://www.sia.aviation-civile.gouv.fr"
UA = {"User-Agent": "Mozilla/5.0 (meteo-karten AIP fetch)"}
PAGES = [("ENR", f"1.{i}") for i in range(1, 15)] + [("ENR", x) for x in ["2.1", "2.2", "3.0", "3.1", "3.2", "3.3", "3.4",
         "4.1", "4.2", "4.3", "4.4", "4.5", "5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "6.1", "6.2"]] + [("AD", "1.1"), ("AD", "1.2"), ("AD", "1.4"), ("AD", "1.7")] + \
    [("GEN", x) for x in ["1.2", "1.3", "1.5", "1.6", "2.1", "3.1", "3.2", "3.3", "3.5", "3.6", "4.1", "4.2"]]
TITLE = {"GEN 4.1": "AERODROME / HELIPORT CHARGES"}  # Seite ohne getrennten FR/EN-Titel
VOID = {"br", "img", "col", "hr", "meta", "link", "input"}
MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]


def base(airac):
    d = datetime.date.fromisoformat(airac)
    return f"{SIA}/media/dvd/eAIP_{d.day:02d}_{MON[d.month-1]}_{d.year}/FRANCE/AIRAC-{airac}/html/eAIP/"


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def airac_dates(today):
    """AIRAC-Stichtage (alle 28 Tage ab 2026-01-22) bis heute, neueste zuerst."""
    d, out = datetime.date(2026, 1, 22), []
    while d + datetime.timedelta(days=28) <= today: d += datetime.timedelta(days=28)
    while d > today: d -= datetime.timedelta(days=28)
    for _ in range(3): out.append(d.isoformat()); d -= datetime.timedelta(days=28)
    return out


class Page(HTMLParser):
    """Zerlegt eine eAIP-Seite in Zeilen: ("h", Überschrift) und ("row", [Zellen], Klasse, Tabellen-Nr.)."""
    def __init__(s):
        super().__init__(convert_charrefs=True)
        s.st, s.skip, s.rows, s.cur, s.cell, s.depth, s.inh, s.cls, s.tab = [], 0, [], None, None, 0, None, "", 0

    def _start(s, t, a, void):
        a = dict(a); c = a.get("class") or ""
        dele = t == "del" or "AmdtDeleted" in c
        if not void:
            s.st.append((t, dele))
            if dele: s.skip += 1
        if s.skip: return
        if t == "table":
            s.depth += 1
            if s.depth == 1: s.tab += 1
        if t == "tr" and s.depth == 1: s.cur, s.cls, s.td = [], c, False
        if t == "td" and s.depth == 1: s.td = True
        if t in ("td", "th") and s.cur is not None and s.depth == 1:
            if void: s.cur.append("")
            else: s.cell = []
        if t in ("h2", "h3", "h4", "h5"): s.inh = [t, []]
        if t == "img" and s.cell is not None: s.cell.append(" [[IMG:%s]] " % a.get("src"))
        if t in ("br", "p", "li", "div") and s.cell is not None: s.cell.append("\n")
        if t == "span" and "foreign" in c:
            if s.inh: s.inh[1].append(" || ")
            elif s.cell is not None and s.depth > 1: s.cell.append(" / ")

    def handle_starttag(s, t, a): s._start(t, a, t in VOID)
    def handle_startendtag(s, t, a): s._start(t, a, True)

    def handle_endtag(s, t):
        if t in VOID: return
        i = len(s.st) - 1
        while i >= 0 and s.st[i][0] != t: i -= 1
        if i < 0: return
        popped = s.st[i:]; del s.st[i:]
        was = s.skip
        s.skip -= sum(1 for x in popped if x[1])
        if was: return
        if t in ("td", "th") and s.cell is not None:
            if s.depth == 1: s.cur.append("".join(s.cell)); s.cell = None
            else: s.cell.append(" | ")
        if t == "tr" and s.cell is not None and s.depth > 1: s.cell.append("\n")
        if t == "tr" and s.depth == 1 and s.cur is not None: s.rows.append(("row", s.cur, s.cls + ("" if s.td else " HEAD"), s.tab)); s.cur = None
        if t == "table": s.depth -= 1
        if s.inh and t == s.inh[0]: s.rows.append(("h", re.sub(r"\s+", " ", "".join(s.inh[1])).strip())); s.inh = None

    def handle_data(s, d):
        if s.skip: return
        d = re.sub(r"\s+", " ", d)  # Zeilenumbrüche im HTML-Quelltext sind nur Leerzeichen
        if s.inh: s.inh[1].append(d)
        elif s.cell is not None: s.cell.append(d)


KEEP = {"VFR", "IFR", "SERA", "FIR", "UIR", "ATS", "ADS-B", "PSR", "SSR", "NMOC", "RPL", "PBN", "FRA", "ZICAD", "TMA", "CTA",
        "GNSS", "AIP", "ACC", "FIS", "AUP", "AMC", "CNGE", "RNAV", "ATC", "QNH", "QFE", "UAS", "NOTAM", "EASA", "ICAO", "OACI", "DOC", "VOR", "DME", "NDB",
        "ELT", "SAR", "TOD", "AIRAC", "AIREP", "VOLMET", "SIGMET", "AIRMET", "GAT"}
CAP = {"schengen": "Schengen", "french": "French", "european": "European", "union": "Union", "france": "France"}  # Eigennamen


def nice(t):
    """GROSSSCHRIFT-Titel in normale Schreibweise, Abkürzungen bleiben groß."""
    letters = [c for c in t if c.isalpha()]
    if not letters or sum(c.isupper() for c in letters) / len(letters) < 0.8: return t
    out = []
    for i, w in enumerate(re.split(r"(\s+)", t)):
        core = re.sub(r"[^\w-]", "", w)
        if core.upper() in KEEP or re.search(r"\d", w) or re.fullmatch(r"\(?[A-Z]{2,4}\)?[.,:]?", w) and core in ("FRA", "FIR", "SSR", "PSR"): out.append(w)
        else: out.append(CAP.get(w.lower(), w.lower()))
    t = "".join(out)
    return t[:1].upper() + t[1:]


def small(data, ext):
    """Große Bilder auf höchstens 2000 Pixel Breite verkleinern (braucht Pillow, sonst unverändert)."""
    try:
        from PIL import Image
        import io
        im = Image.open(io.BytesIO(data))
        if im.width <= 2000 and len(data) < 700_000: return data
        if im.width > 2000: im = im.resize((2000, round(im.height * 2000 / im.width)), Image.LANCZOS)
        b = io.BytesIO()
        if ext == "jpg": im.convert("RGB").save(b, "JPEG", quality=80)
        else: im.save(b, "PNG")
        return b.getvalue() if b.tell() < len(data) else data
    except ImportError:
        return data


def ws(x):
    x = re.sub(r"[ \t\r\xa0]+", " ", x); x = re.sub(r" *\n[\n ]*", "\n", x)
    return x.strip()


def sections(html, fn, part="ENR"):
    """Abschnitte einer Seite: je Unterkapitel fn.N ein Abschnitt; Text vor dem ersten Unterkapitel gehört zum Kapitel fn."""
    p = Page(); p.feed(html)
    title, secs, cur, tab, tabno = None, [], None, None, None
    heads = {}
    def cur_heads():
        return heads.setdefault(id(cur), set())
    def add(item):
        nonlocal cur
        if cur is None:
            cur = {"n": fn, "t": "", "x": []}; secs.append(cur)
        cur["x"].append(item)
    for row in p.rows:
        if row[0] == "h":
            if re.match(part + r" \d+\.\d+\b", row[1]) and title is None: title = row[1]
            m = re.match(part + " " + re.escape(fn) + r"-(\S+)\s+(.*?)\s*(?:\|\|\s*(.*))?$", row[1])
            if m:  # Unterteil einer Liste, z. B. ENR 5.1-3
                cur = {"n": f"{fn}-{m.group(1)}", "t": (m.group(3) or m.group(2)).strip(), "x": []}; secs.append(cur); tab = None
            continue
        _, r, cls, tn = row
        r = [ws(c) for c in r]
        if len(r) == 5 and not r[2] and r[0] == r[3] and not (r[0] and not r[4] and not r[1]):
            tab = None
            num, txt = (r[3] or r[0]), (r[4] or r[1])
            if re.fullmatch(re.escape(fn) + r"\.\d+", num) and txt and len(txt) < 130 and not re.search(r"[:,;]$", txt):
                cur = {"n": num, "t": txt.replace("\n", " "), "x": []}; secs.append(cur); continue
            text = ((num + " ") if num else "") + txt
            if not text.strip(): continue
            if num and len(txt) < 130 and "\n" not in txt: text = text  # Zwischenüberschrift bleibt eigene Zeile
            for line in text.split("\n"):
                if line.strip(): add(line.strip())
        else:
            if not any(r): continue
            if "HEAD" in cls:  # Kopfzeile: in einem Abschnitt nur beim ersten Mal
                if tuple(r) in cur_heads(): continue
                cur_heads().add(tuple(r))
            if tab is None or tabno != tn:
                tab = []; tabno = tn; add(tab)
            tab.append([re.sub(r"( / )+", " / ", c.replace("\n", " / ")).strip(" /") for c in r])
    if title is None: raise SystemExit(f"{part} {fn}: keine Überschrift gefunden")
    m = re.match(part + r" \d+\.\d+\s+(.*?)\s*\|\|\s*(.*)", title)
    return (m.group(2) if m else title), (m.group(1) if m else ""), secs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", help="Ordner mit schon geladenen Seiten ENR-<x.y>.html")
    ap.add_argument("--airac", help="AIRAC-Datum JJJJ-MM-TT (sonst die neueste erreichbare Ausgabe)")
    a = ap.parse_args()
    airac = a.airac
    if not airac:
        for d in airac_dates(datetime.date.today()):
            try: get(base(d) + "FR-ENR-1.2-fr-FR.html"); airac = d; break
            except Exception: pass
        if not airac: raise SystemExit("Keine AIRAC-Ausgabe der SIA erreichbar")
    B = base(airac)
    old = {}
    if os.path.exists(OUT):
        with open(OUT, encoding="utf-8") as f: old = json.load(f)
    rules, toc, used = {}, [], set()
    for part, fn in PAGES:
        url = B + f"FR-{part}-{fn}-fr-FR.html"
        if a.dir: html = open(os.path.join(a.dir, f"{part}-{fn}.html"), encoding="utf-8").read()
        else: html = get(url).decode("utf-8")
        en, fr, secs = sections(html, fn, part)
        en = TITLE.get(f"{part} {fn}", en)
        h = len(toc); toc.append(f"{part} {fn} {nice(en)}")
        def img(m):
            src = m.group(1)
            if "image_pdf" in src.lower(): return ""          # nur ein PDF-Symbol vor einem Link
            data = get(B + src.replace(" ", "%20")) if not a.dir or not os.path.exists(os.path.join(a.dir, "img", os.path.basename(src))) \
                else open(os.path.join(a.dir, "img", os.path.basename(src)), "rb").read()
            ext = "jpg" if src.lower().endswith((".jpg", ".jpeg")) else "png"
            data = small(data, ext)
            name = hashlib.sha1(data).hexdigest()[:12] + "." + ext
            os.makedirs(IMGDIR, exist_ok=True)
            with open(os.path.join(IMGDIR, name), "wb") as f: f.write(data)
            used.add(name)
            return f"[[img:fr/{name}]]"
        for s in secs:
            k = f"FR {part} {s['n']}"
            x = []
            for it in s["x"]:
                if isinstance(it, str): x.append(re.sub(r"\s*\[\[IMG:([^\]]+)\]\]\s*", lambda m: " " + img(m) + " ", it).strip())
                else: x.append([[re.sub(r"\s*\[\[IMG:([^\]]+)\]\]\s*", lambda m: " " + img(m) + " ", c).strip() for c in row] for row in it])
            x = [t for t in x if t]
            if not x or all(isinstance(t, str) and re.match(re.escape(fn) + r"\s", t) and len(t) < 80 for t in x): continue  # nur die Kapitelüberschrift
            if k in rules: raise SystemExit(f"{k} doppelt")
            rules[k] = {"t": nice(s["t"] or en), "x": x, "s": f"AIP France {part} {fn}", "h": h}
    today = datetime.date.today().isoformat()
    changed = dict(old.get("changed", {}))
    for k, r in rules.items():
        o = old.get("rules", {}).get(k)
        # nur bei neuem AIRAC-Zyklus markieren (nicht, wenn nur dieses Werkzeug anders liest)
        if o and o.get("x") != r["x"] and old.get("airac") != airac: changed[k] = today
    if old.get("rules") == rules and old.get("airac") == airac: today = old.get("built", today)  # nichts Neues: Datei bleibt gleich
    out = {"sets": {"aip-fr": {"rev": f"AIRAC {airac}", "source": "AIP France, Teile GEN, ENR und AD 1 (SIA, eAIP)", "url": B + "FR-menu-fr-FR.html"}},
           "airac": airac, "built": today, "changed": {k: v for k, v in changed.items() if k in rules}, "toc": toc, "rules": rules}
    with open(OUT, "w", encoding="utf-8") as f: json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    for n in os.listdir(IMGDIR) if os.path.isdir(IMGDIR) else []:
        if n not in used: os.remove(os.path.join(IMGDIR, n))
    print(f"{len(rules)} Abschnitte, {len(used)} Bilder, AIRAC {airac}")


if __name__ == "__main__":
    main()
