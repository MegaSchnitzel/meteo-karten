#!/usr/bin/env python3
"""Holt aus der französischen AIP, GEN 2.2 (Abkürzungen, SIA eAIP), die Luftraum-Abkürzungen der App
und schreibt lib/abbr-fr.js:  window.ABBRFR={airac, k:{"LTA":["Lower control area","Région inférieure de contrôle"],...}}
Start: python3 tools/fetch_abbr.py [--file FR-GEN-2.2-fr-FR.html] [--airac 2026-11-26]"""
import argparse, datetime, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fetch_aip_fr as F
OUT = os.path.join(F.ROOT, "lib", "abbr-fr.js")
KEYS = "FIR UIR UTA LTA CTA TMA CTR ATZ RMZ TMZ CBA TRA TSA SIV FIS AFIS ATS ACS ASFC AMSL SFC FL UNL TA TRL H24 CAG CAM VFR IFR APP".split()

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--file"); ap.add_argument("--airac"); a = ap.parse_args()
    airac = a.airac
    if a.file: html = open(a.file, encoding="utf-8").read()
    else:
        for d in ([airac] if airac else F.airac_dates(datetime.date.today())):
            try: html = F.get(F.base(d) + "FR-GEN-2.2-fr-FR.html").decode("utf-8"); airac = d; break
            except Exception: pass
        else: sys.exit("GEN 2.2 nicht gefunden")
    p = F.Page(); p.feed(html); k = {}
    for r in p.rows:
        if r[0] != "row" or not r[1] or r[1][0] not in KEYS or r[1][0] in k: continue
        c = r[1]; fr, en = c[1].strip(), (c[-1].strip() if len(c) > 2 else "")
        if en and en != fr: k[c[0]] = [en.rstrip("."), fr]
    k["APP"] = ["Approach control office or service", k.get("APP", ["", ""])[1] or "Centre de contrôle d'approche ou contrôle d'approche ou service"] if "APP" not in k else k["APP"]
    open(OUT, "w", encoding="utf-8").write("/* Automatisch aus AIP France GEN 2.2 (tools/fetch_abbr.py), nicht von Hand ändern */\nwindow.ABBRFR=" + json.dumps({"airac": airac, "k": k}, ensure_ascii=False) + ";\n")
    print(len(k), "Abkürzungen,", airac)
if __name__ == "__main__": main()
