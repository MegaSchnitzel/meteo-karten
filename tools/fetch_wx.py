"""Holt METAR (letzte 48 h) und TAF für alle Flughäfen aus data/airports.json
vom Aviation Weather Center (NOAA) und schreibt data/wx.json."""
import json, urllib.request, datetime, sys

API = "https://aviationweather.gov/api/data/"
ids = ",".join(a["icao"] for a in json.load(open("data/airports.json")))

def get(path):
    req = urllib.request.Request(API + path, headers={"User-Agent": "meteo-karten (GitHub Pages Lern-App)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        body = r.read().decode()
    return json.loads(body) if body.strip() else []

out = {"updated": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "metar": {}, "taf": {}}
try:
    for x in get(f"metar?ids={ids}&format=json&hours=48"):
        raw = (x.get("rawOb") or x.get("rawText") or "").strip()
        ic = x.get("icaoId") or raw[:4]
        if raw:
            out["metar"].setdefault(ic, []).append((x.get("obsTime") or 0, raw))
    for ic in out["metar"]:   # neueste zuerst, doppelte entfernen
        seen, lst = set(), []
        for _, raw in sorted(out["metar"][ic], reverse=True):
            if raw not in seen: seen.add(raw); lst.append(raw)
        out["metar"][ic] = lst
    for x in get(f"taf?ids={ids}&format=json"):
        raw = " ".join((x.get("rawTAF") or x.get("rawText") or "").split())
        ic = x.get("icaoId")
        if raw and ic and ic not in out["taf"]:
            out["taf"][ic] = raw
except Exception as e:
    print("Abruf fehlgeschlagen, alte Daten bleiben:", e); sys.exit(0)
if out["metar"]:
    json.dump(out, open("data/wx.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(f"{len(out['metar'])} Flughäfen mit METAR, {len(out['taf'])} mit TAF")
