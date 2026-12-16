# Météo-Karten

**[▶ App öffnen: megaschnitzel.github.io/meteo-karten](https://megaschnitzel.github.io/meteo-karten/)**

Lern-App für Flugwetter: Karteikarten, Quiz und METAR/TAF-Trainer nach dem Météo-France Guide aviation 2024.
Als App auf iPhone/iPad: Link in Safari öffnen → Teilen → „Zum Home-Bildschirm“.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Aufbau und Design der Seite |
| `app.js` | Programmlogik (Lernen, Quiz, Training, Entschlüsseln) |
| `cards.js` | Alle Lernkarten |
| `data/airports.json` | Flughäfen, für die Wetterdaten geholt werden |
| `data/wx.json` | Echte METAR/TAF, wird automatisch erzeugt |
| `tools/fetch_wx.py` | Holt die Wetterdaten vom Aviation Weather Center (NOAA) |
| `.github/workflows/wx.yml` | Holt alle 5 Minuten die aktuellen METAR/TAF in den Zweig `wx-data`, die App liest sie dort |
| `tools/cloudflare-worker.js` | Optional: kostenloser Worker für ganz live geholte Meldungen |
| `.github/workflows/pages.yml` | Baut die Seite bei jeder Änderung und alle 15 Minuten mit frischen Wetterdaten neu |
| `sw.js`, `manifest.json`, `icon-*.png` | Offline-Betrieb und App-Icon |
| `img/` | Bilder der Symbolkarten (von `cards.js` verlinkt, in `sw.js` vorgeladen) |

## Test für den Decoder

`node --test` prüft `parseMetar` und `wxDecode` aus `app.js` an allen Meldungen in `data/wx.json` (ohne Abhängigkeiten, Node 18+).
Ist `data/wx.json` leer (wie im Repo), nimmt der Test die Beispielmeldungen aus `test/fixtures/sample-wx.json`.
Mit echten Daten: erst `python3 tools/fetch_wx.py`, dann `node --test`. `STRICT=1` lässt den Test auch bei nicht entschlüsselten Gruppen fehlschlagen.
