"""Vergleichswerte für test/prep.test.mjs aus unabhängigen Bibliotheken erzeugen:
- Sonnenzeiten: astral (https://pypi.org/project/astral/, NOAA-Sonnenrechner-Formeln)
- Normatmosphäre: ambiance (https://pypi.org/project/ambiance/, ISO 2533 / ICAO-Standardatmosphäre)
Aufruf: pip install astral ambiance && python3 tools/prep_ref.py > test/fixtures/prep-ref.json"""
import json, datetime as dt
from astral import Observer
from astral.sun import dawn, sunrise, sunset, dusk
from ambiance import Atmosphere

st = json.load(open("data/stations.json"))["st"]
want = ["EDDF","EDDM","EDDH","EDDB","LFPG","LFMN","LFBO","LFRB","LFKJ","EGLL","EGPH","EIDW","LEMD","LEMG","LPPT","LIRF","LGAV","LTFM","EKCH","ESSA","ENGM","ENBO","ENTC","BIKF","EFHK","EFRO","EPWA","LKPR","LOWW","LSZH","EHAM","EBBR","LHBP","LROP","UKBB"]
pos = {r[0]: (r[3], r[4]) for r in st}
sunref = []
dates = [dt.date(2026, m, d) for m, d in [(1,1),(2,14),(3,20),(4,10),(5,21),(6,21),(7,15),(8,31),(9,23),(10,25),(11,30),(12,16)]] + [dt.date(2027,3,28)]
for ic in want:
    if ic not in pos: continue
    la, lo = pos[ic]
    for d in dates:
        ev = {k: [] for k in ("dawn", "sunrise", "sunset", "dusk")}
        for dd in (d - dt.timedelta(1), d, d + dt.timedelta(1)):  # Nachbartage: Ereignis kann auf einen anderen UTC-Tag fallen
            for k in ev:
                try:
                    f = {"dawn": dawn, "sunrise": sunrise, "sunset": sunset, "dusk": dusk}[k]
                    kw = {"depression": 6} if k in ("dawn", "dusk") else {}
                    ev[k].append(int(f(Observer(la, lo, 0), date=dd, tzinfo=dt.timezone.utc, **kw).timestamp() * 1000))
                except ValueError:
                    pass  # Mitternachtssonne / Polarnacht
        if all(ev.values()):
            sunref.append({"ic": ic, "la": la, "lo": lo, "date": d.isoformat(), **ev})

def alt_where(f, target):
    lo, hi = -2000.0, 15000.0  # m
    for _ in range(80):
        m = (lo + hi) / 2
        if f(m) > target: lo = m
        else: hi = m
    return (lo + hi) / 2

# Höhen in der Luftfahrt (Druck-/Dichtehöhe) sind geopotentielle Höhen: H -> geometrische Höhe für ambiance
G = lambda H: float(Atmosphere.geop2geom_height(H).ravel()[0])
P = lambda H: float(Atmosphere(G(H)).pressure[0]) / 100
RHO = lambda H: float(Atmosphere(G(H)).density[0])
a0 = Atmosphere(0)
R = float(a0.pressure[0]) / (float(a0.density[0]) * float(a0.temperature[0]))
isa = []
for elev in [0, 364, 1500, 3000, 5000, 8000]:
    for qnh in [980, 1000, 1013.25, 1025, 1040]:
        for oat in [-15, 0, 15, 25, 35]:
            ps = qnh * P(elev * 0.3048) / P(0)
            pa = alt_where(P, ps) / 0.3048
            da = alt_where(RHO, ps * 100 / (R * (oat + 273.15))) / 0.3048
            isa.append({"elev": elev, "qnh": qnh, "oat": oat, "pa": round(pa, 2), "da": round(da, 2)})
print(json.dumps({"source": "astral 3.2 / ambiance 1.3.1", "sun": sunref, "isa": isa}, separators=(",", ":")))
