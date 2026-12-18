#!/usr/bin/env python3
"""Holt das Handbuch „Manuel de formation à la phraséologie“ (DSNA, SIA, Stand 12.10.2017) und schreibt den
Text in test/fixtures/phraseo-fr.txt. Der Test test/funk.test.mjs prüft damit jeden Satz im Reiter „FR Funk“.
Aufruf: python3 tools/fetch_phraseo.py   (braucht pdftotext, Internet nur bei der Ausführung)"""
import subprocess, sys, tempfile, urllib.request, pathlib
B = "https://www.sia.aviation-civile.gouv.fr/pub/media/reglementation/file/p/h/"
CH = ["phraseo_chap00_2017_pr_ambule_v2", "phraseo_chap01_v12", "phraseo_chap03_v12", "phraseo_chap04_2017_v2",
      "phraseo_chap06_2017_v2", "phraseo_chap07_2017_v2", "phraseo_chap09_2017_v2"]
out = pathlib.Path(__file__).resolve().parent.parent / "test/fixtures/phraseo-fr.txt"
parts = []
with tempfile.TemporaryDirectory() as d:
    for c in CH:
        p = pathlib.Path(d) / (c + ".pdf")
        req = urllib.request.Request(B + c + ".pdf", headers={"User-Agent": "Mozilla/5.0"})
        p.write_bytes(urllib.request.urlopen(req, timeout=120).read())
        t = subprocess.run(["pdftotext", str(p), "-"], capture_output=True, text=True, check=True).stdout
        parts.append(f"##### {c}\n{t}")
out.write_text("\n".join(parts), encoding="utf-8")
print(out, out.stat().st_size, "Bytes")
