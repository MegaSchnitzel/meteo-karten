#!/usr/bin/env python3
"""Holt ausgewählte Paragrafen des deutschen Luftrechts von gesetze-im-internet.de und schreibt data/recht-de.json.

Aufbau wie data/aip-fr.json: {"sets", "toc", "rules": {"LuftVO § 37": {"t", "x", "s", "h", "u"}}, "changed"}.
Gesetze und Verordnungen sind amtliche Werke und frei nutzbar (§ 5 Absatz 1 UrhG). Die Seite bietet sie dafür als XML an.
Start:  python3 tools/fetch_recht.py [--dir ORDNER]   (ORDNER: schon geladene <gesetz>.zip)
"""
import argparse, datetime, io, json, os, re, time, urllib.request, zipfile
import xml.etree.ElementTree as ET

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "data", "recht-de.json")
BASE = "https://www.gesetze-im-internet.de/"
# Kürzel, Adresse, voller Name, Paragrafen; eigener Titel, wo das Gesetz keinen hat
LAWS = [
    ("LuftVO", "luftvo_2015", "Luftverkehrs-Ordnung", "4 5 6 7 13 14 16 17 18 21 22 23 25 27 28 29 31 32 33 35 36 37 40 42"),
    ("FSAV", "fsav_2004", "Verordnung über die Flugsicherungsausrüstung der Luftfahrzeuge", "3 4 5"),
    ("FlugfunkV", "flugfunkv_2008", "Verordnung über Flugfunkzeugnisse", "1 2"),
    ("LuftVG", "luftvg", "Luftverkehrsgesetz", "1 4a 25 26 29 43"),
    ("LuftVZO", "luftvzo", "Luftverkehrs-Zulassungs-Ordnung", "38 49"),
    ("LuftSiG", "luftsig", "Luftsicherheitsgesetz", "7"),
    ("FSBetrV", "fsbetrv", "Verordnung über die Durchführung der Flugsicherung", "5 12 13 15 16 17 19"),
    ("FlUUG", "fluug", "Flugunfall-Untersuchungs-Gesetz", "12"),
    ("ZollVG", "zollvg", "Zollverwaltungsgesetz", "2 3"),
]
TITLE = {"LuftVG § 1": "Freiheit des Luftraums und Arten von Luftfahrzeugen", "LuftVG § 4a": "Alkohol, Drogen und Medikamente",
         "LuftVG § 25": "Start und Landung außerhalb von Flugplätzen", "LuftVG § 26": "Luftsperrgebiete und Flugbeschränkungen",
         "LuftVG § 29": "Luftaufsicht", "LuftVG § 43": "Haftpflichtversicherung",
         "LuftVZO § 38": "Flughäfen: Begriffe und Einteilung", "LuftVZO § 49": "Landeplätze: Begriffe und Einteilung",
         "FSBetrV § 5": "Umfang der Flugverkehrskontrolle", "FSBetrV § 12": "Aufgabe des Fluginformationsdienstes",
         "FSBetrV § 13": "Umfang des Fluginformationsdienstes", "FSBetrV § 15": "Aufgabe des Flugalarmdienstes",
         "FSBetrV § 17": "Aufgabe des Flugberatungsdienstes"}
BLOCK = {"P", "DT", "DL", "BR", "row"}
SKIP = {"FnR", "FnArea", "noindex", "IMG"}


def get(slug, d):
    if d: return open(os.path.join(d, slug + ".zip"), "rb").read()
    for i in range(5):
        try:
            req = urllib.request.Request(f"{BASE}{slug}/xml.zip", headers={"User-Agent": "meteo-karten"})
            return urllib.request.urlopen(req, timeout=40).read()
        except OSError:
            if i == 4: raise
            time.sleep(2 * (i + 1))


def lines(content):
    """Text eines Paragrafen, je Absatz und Listenpunkt eine Zeile (Nummer und Text zusammen)."""
    out = []
    def walk(e):
        if e.tag not in SKIP:
            if e.tag in BLOCK: out.append("\n")
            elif e.tag == "LA": out.append(" ")
            out.append(e.text or "")
            for c in e: walk(c)
            if e.tag in ("P", "DL"): out.append("\n")
        out.append(e.tail or "")
    walk(content)
    return [t for t in (re.sub(r"\s+", " ", l).strip() for l in "".join(out).split("\n")) if t]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--dir"); a = ap.parse_args()
    old = json.load(open(OUT, encoding="utf-8")) if os.path.exists(OUT) else {}
    toc, rules = [], {}
    for abk, slug, name, want in LAWS:
        z = zipfile.ZipFile(io.BytesIO(get(slug, a.dir)))
        root = ET.fromstring(z.read(next(n for n in z.namelist() if n.endswith(".xml"))))
        stand = ([" ".join("".join(s.find("standkommentar").itertext()).split()).rstrip(";") for s in root.iter("standangabe")
                  if s.findtext("standtyp") == "Stand"] or [""])[-1]  # die letzte Angabe ist die neueste
        h = len(toc); toc.append(f"{name} ({abk})"); found = {}
        for n in root.iter("norm"):
            m = n.find("metadaten"); c = n.find("textdaten/text/Content")
            nr = re.fullmatch(r"§ (\d+[a-z]?)", (m.findtext("enbez") or "").strip())
            if nr and c is not None: found[nr[1]] = (m.find("titel"), c)
        for nr in want.split():
            if nr not in found: raise SystemExit(f"{abk} § {nr} nicht gefunden")
            ti, c = found[nr]; k = f"{abk} § {nr}"
            t = TITLE.get(k) or " ".join("".join(ti.itertext()).split())
            rules[k] = {"t": t, "x": lines(c), "s": f"{k}, {name}. Stand: {stand[:1].lower() + stand[1:]}", "h": h, "u": f"{BASE}{slug}/__{nr}.html"}
    today = datetime.date.today().isoformat()
    changed = {k: v for k, v in old.get("changed", {}).items() if k in rules}
    for k, r in rules.items():
        o = old.get("rules", {}).get(k)
        if o and o["x"] != r["x"]: changed[k] = today
    if old.get("rules") == rules: today = old.get("built", today)
    out = {"sets": {"recht-de": {"rev": f"Abruf {today}", "source": "Gesetze im Internet (Bundesministerium der Justiz, Bundesamt für Justiz)", "url": BASE}},
           "built": today, "changed": changed, "toc": toc, "rules": rules}
    with open(OUT, "w", encoding="utf-8") as f: json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(rules)} Paragrafen aus {len(LAWS)} Gesetzen")


if __name__ == "__main__":
    main()
