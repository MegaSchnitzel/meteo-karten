#!/usr/bin/env python3
"""Holt die „Bekanntmachung über die Sprechfunkverfahren“ (NfL 2024-1-3266, BAF/DFS, Stand 12 NOV 2024) und schreibt den
Text in test/fixtures/sprechfunk-de.txt. Der Test test/dfunk.test.mjs prüft damit jeden Satz im Reiter „DE Funk“.
Aufruf: python3 tools/fetch_sprechfunk.py   (braucht pdftotext, Internet nur bei der Ausführung)"""
import subprocess, tempfile, urllib.request, pathlib
U = "https://www.dfs.de/homepage/de/medien/ifr-vfr-informationen/vfr-informationen/neues-sprechfunk-nfl-2024-1-3266/sprechfunk24.pdf"
out = pathlib.Path(__file__).resolve().parent.parent / "test/fixtures/sprechfunk-de.txt"
with tempfile.TemporaryDirectory() as d:
    p = pathlib.Path(d) / "s.pdf"
    p.write_bytes(urllib.request.urlopen(urllib.request.Request(U, headers={"User-Agent": "meteo-karten-tests"}), timeout=120).read())
    t = subprocess.run(["pdftotext", str(p), "-"], capture_output=True, text=True, check=True).stdout
out.write_text(t, encoding="utf-8")
print(out, out.stat().st_size, "Bytes")
