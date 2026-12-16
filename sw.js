/* Offline-Speicher: App-Dateien aus dem Speicher, Wetterdaten immer frisch aus dem Netz
   V wird beim Deploy automatisch auf den Commit gesetzt (.github/workflows/pages.yml), nicht von Hand ändern */
const V="meteo-dev",F=["./","index.html","app.js","cards.js","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
if(u.pathname.includes("/data/"))return e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
e.respondWith(caches.open(V).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
