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
| `.github/workflows/pages.yml` | Baut die Seite bei jeder Änderung und alle 30 Minuten neu |
| `sw.js`, `manifest.json`, `icon-*.png` | Offline-Betrieb und App-Icon |
| `img/` | Bilder der Symbolkarten (von `cards.js` verlinkt, in `sw.js` vorgeladen) |
