"""Missweisung (Deklination) nach dem World Magnetic Model 2025 (NOAA/BGS).
Koeffizienten: tools/WMM_2025.COF (offizielle Datei WMM-2025 vom 13.11.2024).
declination(lat, lon, jahr) -> Grad, Ost positiv."""
import math, os

_C = None


def _load():
    global _C
    if _C is None:
        g, h, gd, hd = {}, {}, {}, {}
        with open(os.path.join(os.path.dirname(__file__), "WMM_2025.COF")) as f:
            lines = f.read().splitlines()
        epoch = float(lines[0].split()[0])
        for ln in lines[1:]:
            p = ln.split()
            if len(p) < 6 or p[0].startswith("9999"):
                break
            n, m = int(p[0]), int(p[1])
            g[n, m], h[n, m], gd[n, m], hd[n, m] = map(float, p[2:6])
        _C = (epoch, g, h, gd, hd)
    return _C


def declination(lat, lon, year, alt_km=0.0):
    epoch, g0, h0, gd, hd = _load()
    dt = year - epoch
    a, b = 6378.137, 6356.7523142
    re_ = 6371.2
    phi, lam = math.radians(lat), math.radians(lon)
    # geodätisch -> geozentrisch
    e2 = 1 - (b / a) ** 2
    rc = a / math.sqrt(1 - e2 * math.sin(phi) ** 2)
    p = (rc + alt_km) * math.cos(phi)
    z = (rc * (1 - e2) + alt_km) * math.sin(phi)
    r = math.hypot(p, z)
    phis = math.asin(z / r)
    N = 12
    # Schmidt-halbnormierte Legendre-Funktionen P[n][m] und Ableitungen dP (nach phi')
    s, c = math.sin(phis), math.cos(phis)
    P = [[0.0] * (N + 2) for _ in range(N + 2)]
    dP = [[0.0] * (N + 2) for _ in range(N + 2)]
    P[0][0] = 1.0
    for n in range(1, N + 1):
        for m in range(0, n + 1):
            if n == m:
                k = math.sqrt(1 - 1 / (2 * n)) if n > 1 else 1.0
                P[n][n] = k * c * P[n - 1][n - 1]
                dP[n][n] = k * (c * dP[n - 1][n - 1] - s * P[n - 1][n - 1])
            else:
                k1 = (2 * n - 1) / math.sqrt(n * n - m * m)
                k2 = math.sqrt(((n - 1) ** 2 - m * m) / (n * n - m * m)) if n > 1 else 0.0
                P[n][m] = k1 * s * P[n - 1][m] - (k2 * P[n - 2][m] if n > 1 else 0)
                dP[n][m] = k1 * (s * dP[n - 1][m] + c * P[n - 1][m]) - (k2 * dP[n - 2][m] if n > 1 else 0)
    X = Y = Z = 0.0
    for n in range(1, N + 1):
        f = (re_ / r) ** (n + 2)
        for m in range(0, n + 1):
            gg = g0[n, m] + dt * gd[n, m]
            hh = h0[n, m] + dt * hd[n, m]
            cm, sm = math.cos(m * lam), math.sin(m * lam)
            X += -f * (gg * cm + hh * sm) * dP[n][m]
            Y += f * m * (gg * sm - hh * cm) * P[n][m] / c
            Z += -(n + 1) * f * (gg * cm + hh * sm) * P[n][m]
    # geozentrisch -> geodätisch drehen (für D nicht nötig, X/Y reichen bis auf kleine Drehung)
    psi = phis - phi
    Xd = X * math.cos(psi) - Z * math.sin(psi)
    return math.degrees(math.atan2(Y, Xd))
