// Cloudflare-Worker (kostenlos, läuft als meteo-wx.meteo-karten.workers.dev): holt METAR/TAF live bei aviationweather.gov,
// im selben Format wie data/wx.json, und erlaubt der App den Abruf (CORS).
// Einrichten: Cloudflare-Konto (gratis) -> Workers -> neuen Worker anlegen -> diesen Code einfügen -> Deploy.
// Danach in app.js bei WXLIVE die Worker-Adresse eintragen.
const ORIGIN = "https://megaschnitzel.github.io";
const DEF = "EDDF,EDDM,EDDB,EDDH,EDDL,EDDK,EDDS,EDDN,EDDP,EDDV,EDDW,EDDC,EDDE,EDDG,EDLW,EDDR,EDNY,EDFH,LFPG,LFPO,LFPB,LFOB,LFMN,LFLL,LFML,LFBO,LFSB,LFBD,LFRS,LFMT,LFQQ,LFST,LFRB,LFRN,LFBZ,LFBP,LFMP,LFLC,LFKJ,LFKB";
const API = "https://aviationweather.gov/api/data/";
const get = async p => { const r = await fetch(API + p, { headers: { "User-Agent": "meteo-karten" }, cf: { cacheTtl: 60 } }); const t = await r.text(); return t.trim() ? JSON.parse(t) : []; };
export default {
  async fetch(req) {
    // ?ids=LFMT,LFNH: nur diese Stationen (höchstens 20, je 4 Zeichen A-Z/0-9), sonst die 40 Standard-Flughäfen
    const q = (new URL(req.url).searchParams.get("ids") || "").toUpperCase().split(",").filter(i => /^[A-Z0-9]{4}$/.test(i));
    const IDS = q.length ? [...new Set(q)].slice(0, 20).join(",") : DEF;
    const out = { updated: new Date().toISOString().slice(0, 19) + "Z", metar: {}, taf: {} };
    const [m, t] = await Promise.all([get(`metar?ids=${IDS}&format=json&hours=48`), get(`taf?ids=${IDS}&format=json`)]);
    for (const x of m.sort((a, b) => (b.obsTime || 0) - (a.obsTime || 0))) {
      const raw = (x.rawOb || "").trim(), ic = x.icaoId; if (!raw || !ic) continue;
      const l = (out.metar[ic] ||= []); if (!l.includes(raw)) l.push(raw);
    }
    for (const x of t) { const raw = (x.rawTAF || "").split(/\s+/).join(" "), ic = x.icaoId; if (raw && ic && !out.taf[ic]) out.taf[ic] = raw; }
    return new Response(JSON.stringify(out), { headers: { "content-type": "application/json", "access-control-allow-origin": ORIGIN, "cache-control": "max-age=60" } });
  },
};
