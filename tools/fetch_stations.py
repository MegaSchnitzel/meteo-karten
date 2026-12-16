#!/usr/bin/env python3
"""Baut data/stations.json: alle METAR-Stationen in Europa mit Name, Land, Lage, TAF ja/nein und geprüften Pisten.

Quellen (kostenlos):
  - Stationsliste: aviationweather.gov stations.cache.json.gz
  - Pisten Quelle 1: aviationweather.gov api/data/airport
  - Pisten Quelle 2: OurAirports runways.csv (github.com/davidmegginson/ourairports-data)
  - Frankreich: amtliches Luftfahrthandbuch AIP France (SIA eAIP, AD 2.12), geht immer vor

Regeln für die Pisten (Feld 7, Quelle in Feld 8):
  "aip": Flugplatz steht in der AIP France -> genau die Pisten der AIP.
  "2q":  nur Pisten, die beide Quellen gleich angeben. Widersprechen sich die Nummern (Piste umbenannt),
         gilt die Nummer, die zur Kompassrichtung passt: wahre Richtung minus Missweisung (World Magnetic
         Model 2025, tools/wmm.py; stimmt mit den Angaben der AIP France auf unter 2° überein).
         Passt keine eindeutig, wird die Piste weggelassen.
  "":    keine bestätigten Pisten (die App zeigt dann keine Pistenwind-Tabelle).
test/runways.test.mjs baut die Daten neu und vergleicht sie mit der Datei.

Aufruf: python3 tools/fetch_stations.py [Ausgabedatei]   (braucht pdftotext aus poppler-utils)
"""
import csv, gzip, io, json, math, os, re, subprocess, sys, tempfile, time, urllib.request, datetime
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wmm import declination

UA = {"User-Agent": "meteo-karten"}
CACHE = "https://aviationweather.gov/data/cache/stations.cache.json.gz"
API = "https://aviationweather.gov/api/data/airport?ids={}&format=json"
OA = "https://raw.githubusercontent.com/davidmegginson/ourairports-data/main/runways.csv"
SIA = "https://www.sia.aviation-civile.gouv.fr/media/dvd/eAIP_{d}/FRANCE/AIRAC-{iso}/pdf/FR-AD-2.{ic}-fr-FR.pdf"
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



def airac_dates(today=None):
    """Gültige und vorige AIRAC-Ausgabe (alle 28 Tage ab 22.01.2026)."""
    today = today or datetime.date.today()
    base = datetime.date(2026, 1, 22)
    n = (today - base).days // 28
    return [base + datetime.timedelta(days=28 * k) for k in (n, n - 1)]


def sia_pdf_text(ic, day):
    url = SIA.format(d=day.strftime("%d_%b_%Y").upper(), iso=day.isoformat(), ic=ic)
    try:
        b = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read()
    except Exception:
        return None
    if not b.startswith(b"%PDF"):
        return None
    with tempfile.NamedTemporaryFile(suffix=".pdf") as f:
        f.write(b); f.flush()
        return subprocess.run(["pdftotext", "-layout", "-l", "40", f.name, "-"], capture_output=True, text=True).stdout


def aip_runways(ic, txt):
    """AD 2.12 lesen: Bezeichnung, wahre und missweisende Richtung. Ergebnis (["17L/35R", ...], Missweisung)."""
    m = re.search(r"^\s*AD 2 " + ic + r"\.12\b", txt, re.M)
    if not m:
        return None
    e = re.search(r"^\s*AD 2 " + ic + r"\.13\b", txt[m.end():], re.M)
    sec = txt[m.end():m.end() + (e.start() if e else 8000)]
    ends = [(a, float(b.replace(",", ".")), int(c)) for a, b, c in
            re.findall(r"^\s{2,}(\d{2}[LRC]?)\s+(\d{3}(?:[.,]\d+)?)\s*°?\s*\(\s*(\d{3})", sec, re.M)]
    rw, dec = [], []
    for a, t, mg in ends:
        dec.append(((t - mg + 540) % 360) - 180)
        n = norm_rwy(a + "/" + "%02d%s" % recip(int(a[:2]), a[2:]), None)
        if n and n not in rw:
            rw.append(n)
    return (rw, sum(dec) / len(dec)) if rw else None


def merge(awc, oa, hdg, dec):
    """awc/oa: Listen normalisierter Pisten; hdg: {piste: wahre Richtung}; dec: Missweisung oder None."""
    A, O = set(awc), set(oa)
    out = A & O
    if dec is not None:
        num = lambda x: int(x[:2])
        sfx = lambda x: re.sub(r"\d", "", x)
        for r in (A | O) - out:
            # Zwilling: dieselbe Piste in der anderen Quelle, Nummer um 1 verschieden (umbenannt), gleiche Buchstaben
            twin = [q for q in (A ^ O) if (q in A) != (r in A) and sfx(q) == sfx(r)
                    and min((num(q) - num(r)) % 36, (num(r) - num(q)) % 36) == 1]
            if len(twin) != 1:
                continue  # nur in einer Quelle und nicht umbenannt: unbestätigt
            o_, a_ = (r, twin[0]) if r in O else (twin[0], r)
            t = hdg.get(o_, hdg.get(a_))  # gleiche Richtung für beide Kandidaten, OurAirports bevorzugt
            if t is None:
                continue
            mag = (t - dec) % 360
            ok = [x for x in (r, twin[0]) if abs((((int(x[:2]) * 10 - mag) + 540) % 360) - 180) < 5]
            if ok == [r]:
                out.add(r)
    return sorted(out)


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
    oa, hdg = {}, {}
    for r in csv.DictReader(io.StringIO(get(OA).decode("utf-8"))):
        ic = r["airport_ident"]
        if ic not in ap and ic not in ids:
            continue
        oa.setdefault(ic, [])
        n = norm_rwy(f"{r['le_ident']}/{r['he_ident']}", r["le_heading_degT"] or None)
        if r["closed"] == "1" or not n:
            continue
        oa[ic].append(n)
        try:
            t = float(r["le_heading_degT"]); hdg.setdefault(ic, {})[n] = t if n.startswith(r["le_ident"][:2]) else (t + 180) % 360
        except ValueError:
            pass
    # AIP France
    aip = {}
    fr = [x["icaoId"] for x in eu if x["country"] == "FR"]
    for day in airac_dates():
        with ThreadPoolExecutor(8) as ex:
            txt = dict(zip(fr, ex.map(lambda i: sia_pdf_text(i, day), fr)))
        if sum(1 for v in txt.values() if v) > 50:
            for i, v in txt.items():
                r = aip_runways(i, v) if v else None
                if r:
                    aip[i] = r
            aip_day = day
            break
    else:
        raise SystemExit("AIP France nicht erreichbar")
    # Selbstkontrolle: Missweisung aus dem Modell muss zur AIP France passen
    yr = aip_day.year + aip_day.timetuple().tm_yday / 365.25
    pos = {x["icaoId"]: (x["lat"], x["lon"]) for x in eu}
    diff = [abs(declination(*pos[i], yr) - v[1]) for i, v in aip.items()]
    if max(diff) > 3:
        raise SystemExit("Missweisungsmodell passt nicht zur AIP France: %.1f°" % max(diff))
    t = datetime.date.today(); year = t.year + (t.timetuple().tm_yday - 0.5) / 365.25
    rows = []
    for x in sorted(eu, key=lambda x: x["icaoId"]):
        ic = x["icaoId"]
        if ic in aip:
            rw, src = aip[ic][0], "aip"
        else:
            awc = []
            for r in (ap.get(ic) or {}).get("runways") or []:
                n = norm_rwy(r.get("id"), r.get("alignment"))
                if n and n not in awc:
                    awc.append(n)
                    try:
                        a = float(r["alignment"]); h = hdg.setdefault(ic, {})
                        h.setdefault(n, a if r["id"].upper().startswith(n[:2]) else (a + 180) % 360)
                    except (TypeError, ValueError, KeyError):
                        pass
            rw = merge(awc, oa.get(ic, []), hdg.get(ic, {}), declination(x["lat"], x["lon"], year))
            src = "2q" if rw else ""
        rows.append([ic, clean_name(x.get("site")), x["country"], round(x["lat"], 3), round(x["lon"], 3),
                     1 if "TAF" in x["siteType"] else 0, " ".join(sorted(rw)), src])
    data = {"source": "aviationweather.gov (Stationen, Pisten), OurAirports (Pisten), AIP France AIRAC " + aip_day.isoformat() + " (Pisten Frankreich)",
            "updated": datetime.date.today().isoformat(),
            "cc": {k: CC[k] for k in sorted({r[2] for r in rows})},
            "st": rows}
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    print(len(rows), "Stationen,", sum(1 for r in rows if r[7] == "aip"), "Pisten aus AIP France,",
          sum(1 for r in rows if r[7] == "2q"), "aus zwei Quellen ->", out)


if __name__ == "__main__":
    main()
