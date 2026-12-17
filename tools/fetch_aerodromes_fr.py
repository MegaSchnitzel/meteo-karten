#!/usr/bin/env python3
"""Holt AD 1.6 (Funkmittel der VFR-Flugplätze: Frequenz, Rufzeichen, Sprache FR/EN, Zeiten) aus der französischen AIP
(SIA eAIP, Lizenz: Licence Ouverte) und schreibt data/aerodromes-fr.json.
Je Flugplatz auch die Adresse der VAC-Karte (Atlas-VAC des SIA), wenn es das PDF gibt.

Start:  python3 tools/fetch_aerodromes_fr.py                    (neueste AIRAC-Ausgabe)
        python3 tools/fetch_aerodromes_fr.py --file AD-1.6.html --airac 2026-11-26 --novac   (schon geladene Seite)
"""
import argparse, datetime, json, os, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "data", "aerodromes-fr.json")
SIA = "https://www.sia.aviation-civile.gouv.fr"
UA = {"User-Agent": "Mozilla/5.0 (meteo-karten AIP fetch)"}
MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]


def folder(airac):
    d = datetime.date.fromisoformat(airac)
    return f"{SIA}/media/dvd/eAIP_{d.day:02d}_{MON[d.month-1]}_{d.year}/"


def get(url, method="GET"):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA, method=method), timeout=60) as r:
        return r.read() if method == "GET" else b""


def airac_dates(today):
    d = datetime.date(2026, 1, 22)
    while d + datetime.timedelta(days=28) <= today: d += datetime.timedelta(days=28)
    while d > today: d -= datetime.timedelta(days=28)
    return [(d - datetime.timedelta(days=28 * i)).isoformat() for i in range(3)]


class P(HTMLParser):
    """Zeilen als Liste von Zellen; jede Zelle {"fr": Text, "en": Text} (en = Inhalt der Spans class=foreign)."""
    def __init__(s):
        super().__init__(convert_charrefs=True); s.rows, s.row, s.cell, s.foreign, s.stack = [], None, None, 0, []

    def handle_starttag(s, t, a):
        a = dict(a); c = a.get("class") or ""
        if t == "tr": s.row = []
        elif t in ("td", "th") and s.row is not None: s.cell = {"fr": [], "en": []}
        if t not in ("br", "img", "col", "hr", "meta", "link", "input"):
            s.stack.append(t == "span" and "foreign" in c.split())
            if s.stack[-1]: s.foreign += 1
        if t == "br" and s.cell is not None: s.cell["en" if s.foreign else "fr"].append("\n")

    def handle_endtag(s, t):
        if t in ("br", "img", "col", "hr", "meta", "link", "input"): return
        if s.stack and s.stack.pop(): s.foreign -= 1
        if t in ("td", "th") and s.cell is not None and s.row is not None:
            s.row.append({k: re.sub(r"\s+", " ", " ".join(v)).strip() for k, v in s.cell.items()}); s.cell = None
        if t == "tr" and s.row is not None: s.rows.append(s.row); s.row = None

    def handle_data(s, d):
        if s.cell is not None: s.cell["en" if s.foreign else "fr"].append(d)


def parse(html):
    p = P(); p.feed(html)
    ad, cur = {}, None
    for r in p.rows:
        if len(r) == 1 and (m := re.match(r"^(.*?)\s*\(\s*(LF[A-Z0-9]{2})\s*\)$", r[0]["fr"])):
            cur = ad.setdefault(m.group(2), {"n": m.group(1).strip(), "s": []}); continue
        if len(r) == 5 and cur is not None and r[0]["fr"] and r[2]["fr"] and not r[0]["fr"].startswith("Service"):
            call = (r[1]["fr"] + " " + r[1]["en"]).strip()
            langs = sorted(set(re.findall(r"\((FR|EN)\)", call)), key=["FR", "EN"].index)
            names = []
            for n in re.split(r"\((?:FR|EN)\)", call):
                n = n.strip()
                if n and n not in names: names.append(n)
            freq = r[2]["fr"].replace("MHz", "").strip()
            cur["s"].append({"s": r[0]["fr"], "c": names[0] if names else "", "e": names[1] if len(names) > 1 else "",
                             "l": langs, "f": freq, "h": r[3]["fr"], "r": r[4]["en"] or r[4]["fr"]})
    return ad


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--file"); ap.add_argument("--airac"); ap.add_argument("--novac", action="store_true")
    a = ap.parse_args()
    airac = a.airac
    if not airac:
        for d in airac_dates(datetime.date.today()):
            try: get(folder(d) + f"FRANCE/AIRAC-{d}/html/eAIP/FR-AD-1.6-fr-FR.html"); airac = d; break
            except Exception: pass
        if not airac: raise SystemExit("Keine AIRAC-Ausgabe erreichbar")
    F = folder(airac)
    html = open(a.file, encoding="utf-8").read() if a.file else get(F + f"FRANCE/AIRAC-{airac}/html/eAIP/FR-AD-1.6-fr-FR.html").decode("utf-8")
    ad = parse(html)
    if len(ad) < 100: raise SystemExit(f"nur {len(ad)} Flugplätze gefunden, Seitenaufbau geändert?")
    vac = f"{F}Atlas-VAC/PDF_AIPparSSection/VAC/AD/AD-2.%s.pdf"
    def has(i):
        try: get(vac % i, "HEAD"); return i
        except Exception: return None
    if not a.novac:
        with ThreadPoolExecutor(8) as ex: ok = {i for i in ex.map(has, ad) if i}
        for i, v in ad.items():
            if i in ok: v["v"] = 1
    else:
        for v in ad.values(): v["v"] = 1
    old = json.load(open(OUT, encoding="utf-8")) if os.path.exists(OUT) else {}
    built = old.get("built", datetime.date.today().isoformat()) if old.get("ad") == ad and old.get("airac") == airac else datetime.date.today().isoformat()
    out = {"airac": airac, "built": built, "src": F + f"FRANCE/AIRAC-{airac}/html/eAIP/FR-AD-1.6-fr-FR.html", "vac": vac, "ad": ad}
    with open(OUT, "w", encoding="utf-8") as f: json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(ad)} Flugplätze, {sum(len(v['s']) for v in ad.values())} Dienste, VAC {sum(1 for v in ad.values() if v.get('v'))}, AIRAC {airac}")


if __name__ == "__main__":
    main()
