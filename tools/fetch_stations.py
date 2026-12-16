#!/usr/bin/env python3
"""Baut data/stations.json: alle METAR-Stationen in Europa mit Name, Land, Lage, TAF ja/nein und Pisten.

Quelle (kostenlos, offiziell): aviationweather.gov
  - Stationsliste: https://aviationweather.gov/data/cache/stations.cache.json.gz
  - Pisten:        https://aviationweather.gov/api/data/airport?ids=...&format=json

Pisten werden mit norm_rwy() geprüft (siehe unten). Dieselbe Regel steht in test/runways.test.mjs,
der die Datei gegen die Quelle vergleicht.

Aufruf: python3 tools/fetch_stations.py [Ausgabedatei]
"""
import gzip, io, json, re, sys, time, urllib.request, datetime

UA = {"User-Agent": "meteo-karten"}
CACHE = "https://aviationweather.gov/data/cache/stations.cache.json.gz"
API = "https://aviationweather.gov/api/data/airport?ids={}&format=json"
# Europa grob: 34..72° N, 32° W..45° O, ohne Länder außerhalb Europas
NON_EU = {"DZ", "TN", "MA", "IQ", "SY", "IR", "LY", "EG", "IL", "LB", "JO", "SA", "KZ", "AZ", "PS", "GL"}
CC = {"AL": "Albanien", "AM": "Armenien", "AT": "Österreich", "BA": "Bosnien und Herzegowina", "BE": "Belgien",
      "BG": "Bulgarien", "BY": "Belarus", "CH": "Schweiz", "CY": "Zypern", "CZ": "Tschechien", "DE": "Deutschland",
      "DK": "Dänemark", "EE": "Estland", "ES": "Spanien", "FI": "Finnland", "FO": "Färöer", "FR": "Frankreich",
      "GB": "Vereinigtes Königreich", "GE": "Georgien", "GG": "Guernsey", "GI": "Gibraltar", "GR": "Griechenland",
      "HR": "Kroatien", "HU": "Ungarn", "IE": "Irland", "IM": "Isle of Man", "IS": "Island", "IT": "Italien",
      "JE": "Jersey", "LT": "Litauen", "LU": "Luxemburg", "LV": "Lettland", "MD": "Moldau", "ME": "Montenegro",
      "MK": "Nordmazedonien", "MT": "Malta", "NL": "Niederlande", "NO": "Norwegen", "PL": "Polen", "PT": "Portugal",
      "RO": "Rumänien", "RS": "Serbien", "RU": "Russland", "SE": "Schweden", "SI": "Slowenien", "SJ": "Spitzbergen",
      "SK": "Slowakei", "TR": "Türkei", "UA": "Ukraine", "XK": "Kosovo"}

END = re.compile(r"^(\d{2})([LRC]?)$")
OPP = {"L": "R", "R": "L", "C": "C", "": ""}


def recip(n, s):
    m = (n + 18) % 36 or 36
    return m, OPP[s]


def norm_rwy(rid, align):
    """Pistenbezeichnung prüfen. Gültig: zwei Enden, Nummern 18 auseinander, L<->R, C<->C.
    Hat die Quelle einen offensichtlichen Tippfehler (z. B. "03/31"), wird das Ende genommen, das zur
    angegebenen Ausrichtung passt (höchstens 15° Abweichung), und die Gegenrichtung berechnet.
    Sonst wird die Piste weggelassen. Ergebnis z. B. "13L/31R" (kleinere Nummer zuerst) oder None."""
    parts = str(rid or "").upper().split("/")
    ends = [END.match(p) for p in parts]
    ok = [(int(m[1]), m[2]) for m in ends if m and 1 <= int(m[1]) <= 36]
    if len(parts) == 2 and len(ok) == 2 and recip(*ok[0]) == ok[1]:
        a, b = ok
    else:
        try:
            al = float(align)
        except (TypeError, ValueError):
            return None
        fit = [e for e in ok if abs((e[0] * 10 - al + 540) % 360 - 180) <= 15]
        if not fit:
            return None
        a = fit[0]
        b = recip(*a)
    a, b = sorted([a, b])
    return f"{a[0]:02d}{a[1]}/{b[0]:02d}{b[1]}"


def clean_name(s):
    s = re.sub(r"\s+", " ", s or "").strip()
    s = re.sub(r"\s+(Arpt|Airport|Intl|International|Aerodrome|AB|Airfield)$", "", s, flags=re.I)
    return s.strip()


def get(url, tries=3):
    for t in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
        except Exception as e:
            print("Fehler", url[:80], e, file=sys.stderr)
            time.sleep(3 * (t + 1))
    raise SystemExit("Quelle nicht erreichbar: " + url)


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else "data/stations.json"
    st = json.load(gzip.open(io.BytesIO(get(CACHE))))
    eu = [x for x in st if x.get("icaoId") and len(x["icaoId"]) == 4 and 34 <= x["lat"] <= 72 and -32 <= x["lon"] <= 45
          and "METAR" in (x.get("siteType") or []) and x.get("country") in CC]
    ids = [x["icaoId"] for x in eu]
    ap = {}
    for i in range(0, len(ids), 100):
        b = get(API.format(",".join(ids[i:i + 100]))).decode()
        for a in json.loads(b) if b.strip() else []:
            ap[a["icaoId"]] = a
    rows = []
    for x in sorted(eu, key=lambda x: x["icaoId"]):
        a = ap.get(x["icaoId"]) or {}
        rw = []
        for r in a.get("runways") or []:
            n = norm_rwy(r.get("id"), r.get("alignment"))
            if n and n not in rw:
                rw.append(n)
        rows.append([x["icaoId"], clean_name(x.get("site")), x["country"], round(x["lat"], 3), round(x["lon"], 3),
                     1 if "TAF" in x["siteType"] else 0, " ".join(rw)])
    data = {"source": "aviationweather.gov (stations.cache.json.gz, api/data/airport)",
            "updated": datetime.date.today().isoformat(),
            "cc": {k: CC[k] for k in sorted({r[2] for r in rows})},
            "st": rows}
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    print(len(rows), "Stationen,", sum(1 for r in rows if r[6]), "mit Pisten ->", out)


if __name__ == "__main__":
    main()
