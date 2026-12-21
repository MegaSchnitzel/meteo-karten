// Privater Speicher (kostenlos, Cloudflare Worker + KV): nur mit Passwort, nur für den Besitzer.
// Das Passwort liegt als Geheimnis AIP_PASSWORD im Worker (nie im Code). Dateien liegen im KV-Speicher FILES.
const ORIGIN = "https://megaschnitzel.github.io";
const MAX = 25 * 1024 * 1024 - 1024; // KV-Grenze pro Datei
const cors = { "access-control-allow-origin": ORIGIN, "access-control-allow-headers": "authorization,content-type,x-name", "access-control-allow-methods": "GET,PUT,DELETE,OPTIONS", "access-control-expose-headers": "x-name", "vary": "origin" };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "content-type": "application/json", "cache-control": "no-store" } });
async function same(a, b) { const h = async s => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))); const x = await h(a), y = await h(b); let d = 0; for (let i = 0; i < 32; i++) d |= x[i] ^ y[i]; return d === 0; }
export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (!env.AIP_PASSWORD) return json({ error: "no-password" }, 503);
    const pw = (req.headers.get("authorization") || "").replace(/^Bearer /, "");
    if (!(await same(pw, env.AIP_PASSWORD))) { await new Promise(r => setTimeout(r, 1000)); return json({ error: "wrong-password" }, 401); }
    const u = new URL(req.url), p = u.pathname;
    if (req.method === "GET" && p === "/list") {
      const out = []; let cursor;
      do { const r = await env.FILES.list({ cursor }); for (const k of r.keys) out.push({ name: k.name, ...(k.metadata || {}) }); cursor = r.list_complete ? null : r.cursor; } while (cursor);
      return json({ files: out });
    }
    const name = decodeURIComponent(req.headers.get("x-name") || u.searchParams.get("name") || "");
    if (p === "/file" && name && name.length < 200) {
      if (req.method === "GET") { const v = await env.FILES.get(name, "arrayBuffer"); return v ? new Response(v, { headers: { ...cors, "content-type": "application/pdf", "cache-control": "no-store" } }) : json({ error: "not-found" }, 404); }
      if (req.method === "PUT") { const b = await req.arrayBuffer(); if (b.byteLength > MAX) return json({ error: "too-big" }, 413); await env.FILES.put(name, b, { metadata: { size: b.byteLength, date: new Date().toISOString().slice(0, 10) } }); return json({ ok: true }); }
      if (req.method === "DELETE") { await env.FILES.delete(name); return json({ ok: true }); }
    }
    return json({ error: "bad-request" }, 400);
  },
};
