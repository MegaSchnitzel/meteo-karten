/* Flugvorbereitung: Streckenwetter (Start, Ziel, Ausweich), NOTAM-Links, Sonnenzeiten, Rechner.
   Nutzt aus app.js: ST, WXD, WXLIVE, loadWx, vfrCond, vfrEval, VROWS, VSYM, tafParse, tafAt, mainToks, metWind, rwyBox,
   rwEnds, sunEl, isNight, nmOf, ccOf, CCN, fold, obsDate, ago, metCat, fcPill, esc, bi, S, P, $, pad, toast, details, C */

/* ===== Rechnen (ohne Anzeige; geprüft von test/prep.test.mjs) ===== */
// Einheiten nach NIST Handbook 133, Appendix E: 1 ft = 0,3048 m und 1 NM = 1852 m (beide exakt),
// 1 mmHg (0 °C) = 133,3224 Pa, 1 in = 25,4 mm  ->  1 inHg = 33,8639 hPa;  °F = °C × 1,8 + 32
const U_FT=0.3048,U_KMH=1.852,U_INHG=25.4*133.3224/100;
const cvt={hpa2in:h=>h/U_INHG,in2hpa:i=>i*U_INHG,ft2m:f=>f*U_FT,m2ft:m=>m/U_FT,kt2kmh:k=>k*U_KMH,kmh2kt:k=>k/U_KMH,c2f:c=>c*1.8+32,f2c:f=>(f-32)/1.8};
// Normatmosphäre ISA (ICAO Doc 7488, ISO 2533): 15 °C und 1013,25 hPa auf Meereshöhe, −6,5 °C je km
const ISA={T0:288.15,P0:1013.25,L:0.0065,g:9.80665,R:287.05287};
// Druckhöhe in m für einen Luftdruck in hPa
const isaH=p=>ISA.T0/ISA.L*(1-Math.pow(p/ISA.P0,ISA.R*ISA.L/ISA.g));
// Dichtehöhe ohne Luftfeuchte: Platzhöhe (ft), QNH (hPa), Temperatur (°C)
function densAlt(elevFt,qnh,oat){const n=ISA.g/(ISA.R*ISA.L),e=elevFt*U_FT,
ps=qnh*Math.pow(1-ISA.L*e/ISA.T0,n),pa=isaH(ps),isaT=ISA.T0-ISA.L*pa-273.15,
rho=ps*100/(ISA.R*(oat+273.15)),rho0=ISA.P0*100/(ISA.R*ISA.T0),da=ISA.T0/ISA.L*(1-Math.pow(rho/rho0,1/(n-1)));
return{ps,pa:pa/U_FT,isaT,dev:oat-isaT,da:da/U_FT}}
// Gegen- und Seitenwind: Wind aus dir (°) mit spd (kt) auf Piste mit Kurs hd (°)
function wcomp(dir,spd,hd){const a=((dir-hd)%360+540)%360-180,r=a*Math.PI/180;
return{a,head:spd*Math.cos(r),cross:Math.abs(spd*Math.sin(r)),side:a>0?1:a<0?-1:0}}
// Endreserve Flugzeug (AMC1 NCO.OP.125(b) (a)(1)–(3), ED Decision 2025/023/R): Minuten
const FRF={loc:10,day:30,night:45};
function fuelCalc(o){const ff=+o.ff||0,l=m=>ff*(+m||0)/60,r={taxi:+o.taxi||0,trip:l(o.trip),alt:l(o.alt),resMin:FRF[o.type]||30,extra:+o.extra||0};
r.res=l(r.resMin);r.total=r.taxi+r.trip+r.alt+r.res+r.extra;return r}
// Sonnenzeiten für den Sonnentag um t: Aufgang/Untergang (Sonnenmitte −0,833°, mit Brechung) und
// bürgerliche Dämmerung (−6°), beides nach US Naval Observatory (aa.usno.navy.mil/faq/RST_defs).
// Nacht = Ende bis Beginn der bürgerlichen Dämmerung (EU Air Ops, Anhang I (79)).
function sunTimes(t,lat,lon){const d=new Date(t+lon/15*36e5),noon=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),12)-lon/15*36e5;
const cross=(h,up)=>{const a0=up?noon-12*36e5:noon,f=x=>sunEl(x,lat,lon)-h;let a=a0;
for(let b=a0+6e5;b<=a0+12*36e5;b+=6e5,a+=6e5){if((f(a)<0)==up&&(f(b)>=0)==up){let lo=a,hi=b;
for(let i=0;i<24;i++){const m=(lo+hi)/2;if((f(m)<0)==up)lo=m;else hi=m}return Math.round((lo+hi)/2)}}return null};
const e=sunEl(noon,lat,lon);
return{noon,rise:cross(-.833,1),set:cross(-.833,0),dawn:cross(-6,1),dusk:cross(-6,0),up:e>-.833}}
const pnum=v=>{const x=parseFloat(String(v==null?"":v).replace(",",".").replace(/[^\d.+-]/g,""));return isFinite(x)?x:null};

/* ===== Anzeige ===== */
const PR=[["dep","Departure","Start"],["dst","Destination","Ziel"],["alt","Alternate","Ausweichflugplatz"]];
let RT=S("route",{dep:"",dst:"",alt:""}),PSUB=S("psub","route"),PCALC=S("calc",{}),POPEN="",PQ="",PCC="",PW={t:0,busy:0,ok:0,err:0};
const pids=()=>[...new Set(PR.map(r=>RT[r[0]]).filter(Boolean))];
const pfx=(x,d=0)=>x==null||!isFinite(x)?"–":(Math.round(x*10**d)/10**d).toFixed(d).replace(".",",").replace(/^-(0(,0*)?)$/,"$1");
const hm=t=>t==null?"–":pad(new Date(t).getUTCHours(),2)+":"+pad(new Date(t).getUTCMinutes(),2);
const lt=t=>t==null?"":new Date(t).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});
function prep(){seg($("psub"),"p",PSUB);if(PSUB=="calc")return calcView();routeView();if(!WXD&&!PW.busy)prepFetch(1);else if(pids().length&&Date.now()-PW.t>120000&&!PW.busy)prepFetch()}
$("psub").onclick=v=>{const b=v.target.closest("button");if(!b)return;PSUB=b.dataset.p;P("psub",PSUB);prep();scrollTo(0,0)};
/* Wetter für alle gewählten Flughäfen auf einmal live holen (Cloudflare-Worker ?ids=), sonst die Hauptflughäfen */
async function prepFetch(all){PW.busy=1;routeStat();try{if(!WXD||all)await loadWx();const L=pids();
if(L.length&&/^https?:/.test(location.protocol)){const c=new AbortController(),tm=setTimeout(()=>c.abort(),8000);
const r=await fetch(WXLIVE+"?ids="+L.join(","),{cache:"no-store",signal:c.signal});clearTimeout(tm);
if(r.ok){const j=await r.json();if(j&&j.metar&&!isNaN(new Date(j.updated))){WXD=WXD||{updated:j.updated,metar:{},taf:{}};WXD.metar=WXD.metar||{};WXD.taf=WXD.taf||{};
for(const i of L){if(j.metar[i])WXD.metar[i]=j.metar[i];else delete WXD.metar[i];if(j.taf&&j.taf[i])WXD.taf[i]=j.taf[i];else delete WXD.taf[i]}PW.ok=Date.now();PW.err=0}}else PW.err=1}}
catch(e){PW.err=1}finally{PW.t=Date.now();PW.busy=0;if(mode=="prep"&&PSUB=="route")routeView()}}
function routeStat(){const e=$("pst");if(!e)return;e.innerHTML=PW.busy?"Newest reports are being fetched … <small>Neueste Meldungen werden geholt …</small>":
PW.ok?`Live from aviationweather.gov (NOAA) <small>Abgerufen ${new Date(PW.ok).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})} Uhr${PW.err?" · letzter Abruf fehlgeschlagen, ältere Daten":""}</small>`:
WXD?`Reports from aviationweather.gov (NOAA) <small>Stand ${new Date(WXD.updated).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})} Uhr${PW.err?" · Live-Abruf fehlgeschlagen":""}</small>`:"No weather data yet <small>Noch keine Wetterdaten · Internetverbindung prüfen</small>"}
function slotHtml([k,en,de]){const ic=RT[k];return`<div class="pslot"><span class="prole">${esc(en)}<small>${esc(de)}</small></span>
<button class="pap${POPEN==k?" on":""}" data-k="${k}" aria-expanded="${POPEN==k}">${ic?`${esc(nmOf(ic))} <b>${ic}</b>`:`<span class="hint">Choose airport · Flughafen wählen</span>`}</button>
${ic?`<button class="px" data-x="${k}" aria-label="${esc(de)} entfernen">✕</button>`:""}</div>${POPEN==k?pickHtml():""}`}
function pickOpts(){let l;if(PQ.length>=2){const q=fold(PQ);l=Object.keys(ST).filter(i=>i.includes(q)||fold(nmOf(i)+" "+ST[i].n).includes(q)).slice(0,80)}else l=Object.keys(ST).filter(i=>ST[i].c==PCC);
l.sort((a,b)=>nmOf(a).localeCompare(nmOf(b),"de"));
return`<option value="">${PQ.length>=2?(l.length?l.length+" Treffer – bitte wählen":"Kein Treffer"):"Flughafen wählen …"}</option>${l.map(i=>`<option value="${i}" ${i==RT[POPEN]?"selected":""}>${esc(nmOf(i))} (${i})${ST[i]&&!ST[i].taf?" · kein TAF":""}</option>`).join("")}`}
function pickHtml(){const k=Object.keys(CCN).sort((a,b)=>(a=="FR"?-2:a=="DE"?-1:0)-(b=="FR"?-2:b=="DE"?-1:0)||CCN[a].localeCompare(CCN[b],"de"));
return`<div class="apsel ppick"><select id="ppc" aria-label="Land">${k.map(c=>`<option value="${c}" ${c==PCC?"selected":""}>${esc(CCN[c])}</option>`).join("")}</select>
<input type="search" id="pps" placeholder="Name oder ICAO-Code suchen" value="${esc(PQ)}" autocomplete="off" autocapitalize="characters" spellcheck="false">
<select id="ppa" aria-label="Flughafen">${pickOpts()}</select></div>`}
// Beim Tippen nur die Trefferliste neu füllen, das Suchfeld bleibt (sonst verschwindet auf dem iPhone die Tastatur)
function pickBind(){const c=$("ppc"),q=$("pps"),a=$("ppa");if(!c)return;
c.onchange=()=>{PCC=c.value;PQ="";q.value="";a.innerHTML=pickOpts()};q.oninput=()=>{PQ=q.value.trim();a.innerHTML=pickOpts()};
a.onchange=()=>{if(!a.value)return;RT[POPEN]=a.value;P("route",RT);POPEN="";PQ="";routeView();prepFetch()}}
// Status-Zelle: Kontrollzone (Start/Landung)
const stCell=(st,night)=>`<span class="vc v-${st}" title="${{ok:"VFR",sv:"Nur Special VFR",no:"Kein VFR",tp:"Zeitweise schlechter (TEMPO/BECMG)",na:"Keine Angabe"}[st]}">${VSYM[st]}${night?`<i class="pn">☾</i>`:""}</span>`;
function glance(L){const now=Date.now(),h0=Math.floor(now/36e5)*36e5,hrs=[1,2,3,4,5,6].map(i=>h0+i*36e5);
const rows=L.map(([k,ic])=>{const raw=((WXD&&WXD.metar||{})[ic]||[])[0],traw=(WXD&&WXD.taf||{})[ic],Pt=traw&&tafParse(traw);
const n=raw?vfrEval(vfrCond(mainToks(raw)),isNight(now,ic)).ctr.st:"na";
return`<tr><td><b>${ic}</b><small>${esc(PR.find(r=>r[0]==k)[2])}</small></td><td>${stCell(n,isNight(now,ic))}</td>${hrs.map(t=>{const x=Pt&&tafAt(Pt,t,ic);return`<td>${x?stCell(x.st.ctr,x.night):`<span class="vc v-na" title="Kein TAF für diese Stunde">·</span>`}</td>`}).join("")}</tr>`}).join("");
return`<div class="vx pgl"><p class="pgh">Route at a glance <small>Strecke auf einen Blick: Start und Landung nach Sichtflugregeln (Mindestwerte Kontrollzone), jetzt laut METAR, danach laut TAF</small></p>
<table><tr><th></th><th class="vnow">Now<small>METAR</small></th>${hrs.map(t=>`<th>${pad(new Date(t).getUTCHours(),2)}Z<small>TAF</small></th>`).join("")}</tr>${rows}</table>
<p class="hint" style="margin:8px 0 0">✓ VFR · S Special VFR only · ~ temporarily worse · ✕ no VFR · ☾ night <small>✓ Sichtflug möglich · S nur mit Freigabe (Special VFR) · ~ zeitweise schlechter (TEMPO/BECMG) · ✕ kein Sichtflug · ☾ Nacht (strengere Regeln) · Zeiten in UTC</small></p></div>`}
function sunBox(ic){const p=ST[ic];if(!p)return"";const s=sunTimes(Date.now(),p.la,p.lo);
const row=(en,de,t,cls)=>`<tr><td>${hm(t)}<small>UTC</small></td><td${cls?` class="${cls}"`:""}>${en}<small>${de}${t!=null?" · "+lt(t)+" Uhr deine Zeit":""}</small></td></tr>`;
const none=s.rise==null&&s.set==null?`<p class="hint">${s.up?"The sun does not set today · Die Sonne geht heute nicht unter":"The sun does not rise today · Die Sonne geht heute nicht auf"}</p>`:"";
const n=isNight(Date.now(),ic);
return`<div class="psun"><p class="psh">Sun and night <small>Sonne und Nacht heute (berechnet aus der Position des Flughafens)</small>${n==null?"":n?`<span class="pnight">NIGHT · NACHT</span>`:`<span class="pday">DAY · TAG</span>`}</p>${none}
<table>${row("Civil twilight begins","Beginn bürgerliche Dämmerung: ab hier Tag",s.dawn,"v-ok")}${row("Sunrise","Sonnenaufgang",s.rise)}${row("Sunset","Sonnenuntergang",s.set)}${row("Civil twilight ends","Ende bürgerliche Dämmerung: ab hier Nacht (Nachtflug-Regeln)",s.dusk,"v-sv")}</table>
<p class="hint" style="margin:6px 0 0">Night = end of evening to beginning of morning civil twilight (EU Air Ops, Annex I (79)); civil twilight = sun centre 6° below the horizon (US Naval Observatory). Accuracy about ±2 min (far north up to 5 min). <small>Nacht = Ende der abendlichen bis Beginn der morgendlichen bürgerlichen Dämmerung (EU Air Ops, Anhang I (79)); bürgerliche Dämmerung = Sonnenmitte 6° unter dem Horizont, Aufgang/Untergang = 50′ darunter (US Naval Observatory). Genauigkeit etwa ±2 min (im hohen Norden bis 5 min).</small></p></div>`}
function notamBox(ic){const c=ccOf(ic),L=[];
if(c=="DE")L.push(["https://ais.dfs.de/pilotservice/home.jsp","DFS AIS-Portal","Deutschland · kostenlos, Anmeldung nötig"]);
if(c=="FR")L.push(["https://sofia-briefing.aviation-civile.gouv.fr/","SIA SOFIA-Briefing","Frankreich · kostenlos"]);
L.push(["https://notams.aim.faa.gov/notamSearch/","FAA NOTAM Search","weltweit · kostenlos, ohne Anmeldung"]);
return`<div class="pnot"><p class="psh">NOTAM <small>Vor jedem Flug die NOTAM in der offiziellen Quelle lesen. Dort den ICAO-Code ${ic} eingeben.</small></p>
<div class="plinks">${L.map(([u,n,d])=>`<a class="lnk" href="${u}" target="_blank" rel="noopener">${n}<small>${d}</small></a>`).join("")}<button class="lnk pcp" data-ic="${ic}">Copy ${ic}<small>Code kopieren</small></button></div></div>`}
function apCard([k,en,de],ic){const M=(WXD&&WXD.metar||{})[ic]||[],raw=M[0],traw=(WXD&&WXD.taf||{})[ic],ob=raw&&obsDate(raw);
let vfr="";if(raw){const R=vfrEval(vfrCond(mainToks(raw)),isNight(Date.now(),ic));
vfr=`<div class="pvfr">${VROWS.map(([key,ren,rde,sh])=>`<div class="vr">${stCell(R[key].st)}<div><b>${esc(ren)}</b><small>${esc(rde)}</small>${R[key].w.map(x=>`<br>${esc(x[0])}<small>${esc(x[1])}</small>`).join("")}</div></div>`).join("")}</div>`}
const old=ob&&Date.now()-ob>90*60000;
return`<section class="box pcard" id="pc-${k}"><h3><span class="prl">${esc(en)} <small>${esc(de)}</small></span><span class="pnm">${esc(nmOf(ic))} <b>${ic}</b></span>${raw?fcPill(metCat(raw)):""}</h3>
${raw?`<p class="psh">METAR <small>Aktuelle Wettermeldung${ob?" · "+hm(ob)+" UTC"+ago(ob):""}</small></p><div class="praw">${esc(raw)}</div>${old?`<p class="vwarn">Report older than 90 min <small>Meldung älter als 90 Minuten</small></p>`:""}${vfr}`:
`<p class="ask" style="min-height:0">No current METAR <small>${PW.busy?"Wird geholt …":"Für diesen Flughafen gibt es gerade keine echte METAR."}</small></p>`}
<p class="psh">TAF <small>${traw?"Vorhersage":ST[ic]&&!ST[ic].taf?"Dieser Flughafen hat keinen TAF":"Gerade kein TAF verfügbar"}</small></p>${traw?`<div class="praw">${esc(traw)}</div>`:""}
${raw?rwyBox(ic,raw):""}${sunBox(ic)}${notamBox(ic)}
<p class="hint" style="margin:10px 0 0">Original: <a href="https://aviationweather.gov/data/metar/?ids=${ic}&hours=0&include_taf=1" target="_blank" rel="noopener" style="color:var(--cy)">aviationweather.gov</a></p></section>`}
function routeView(){const L=PR.filter(r=>RT[r[0]]).map(r=>[r[0],RT[r[0]]]);
if(POPEN&&!PCC)PCC=ccOf(RT[POPEN])||(typeof APC=="string"&&APC&&APC!="*"?APC:"DE");
$("pr").innerHTML=`<div class="pslots">${PR.map(slotHtml).join("")}</div>
${L.length?`<div class="prow"><p class="n" id="pst" style="margin:0"></p><button id="prf">Refresh<small>Aktualisieren</small></button></div>${glance(L)}${L.map(([k,ic])=>apCard(PR.find(r=>r[0]==k),ic)).join("")}
<p class="hint" style="text-align:center;margin-top:14px">Learning aid, not an official briefing. <small>Lernhilfe, kein offizielles Briefing. Vor dem Flug immer die offiziellen Quellen prüfen.</small></p>`:
`<div class="ask">${bi("Choose departure, destination and alternate","Wähle Start, Ziel und Ausweichflugplatz. Dann siehst du für alle drei METAR, TAF, VFR-Check, Pistenwind, Sonnenzeiten und NOTAM-Links auf einen Blick.")}</div>`}`;
routeStat();pickBind();
$("pr").querySelectorAll(".pap").forEach(b=>b.onclick=()=>{POPEN=POPEN==b.dataset.k?"":b.dataset.k;PQ="";PCC="";routeView();const n=$("pps");if(n&&matchMedia("(hover:hover)").matches)n.focus()});
$("pr").querySelectorAll(".px").forEach(b=>b.onclick=()=>{RT[b.dataset.x]="";P("route",RT);if(POPEN==b.dataset.x)POPEN="";routeView()});
$("pr").querySelectorAll(".pcp").forEach(b=>b.onclick=()=>{try{navigator.clipboard.writeText(b.dataset.ic).then(()=>toast(b.dataset.ic+" kopiert"),()=>toast(b.dataset.ic))}catch(e){toast(b.dataset.ic)}});
const f=$("prf");if(f)f.onclick=()=>prepFetch()}
/* ===== Rechner ===== */
const inp=(id,en,de,unit,ph)=>`<label class="pin"><span>${en}<small>${de}</small></span><span class="piu"><input id="${id}" inputmode="decimal" autocomplete="off" placeholder="${ph||""}" value="${esc(PCALC[id]??"")}"><i>${unit}</i></span></label>`;
const pout=(en,de,v,cls)=>`<div class="pout${cls?" "+cls:""}"><span>${en}<small>${de}</small></span><b>${v}</b></div>`;
function depMetar(){const ic=RT.dep,raw=ic&&((WXD&&WXD.metar||{})[ic]||[])[0];return raw?{ic,raw}:null}
function calcView(){const d=depMetar(),rws=RT.dep?rwEnds(RT.dep):[];
$("pr").innerHTML=`<section class="box pcal" id="cw"><h3>Crosswind <small>Gegen- und Seitenwind</small></h3>
${d?`<button class="lnk pfill" id="cwf">Wind from METAR ${d.ic}<small>Wind aus der METAR vom Start übernehmen</small></button>`:""}
<div class="pgrid">${inp("wd","Wind from","Wind aus","°","270")}${inp("ws","Speed","Stärke","kt","15")}${inp("wg","Gusts","Böen (wenn gemeldet)","kt","")}${inp("wr","Runway","Pistennummer (z. B. 27)","","27")}</div>
${rws.length?`<div class="row prws">${rws.map(r=>`<button data-r="${r}">RWY ${r}</button>`).join("")}</div>`:""}<div id="cwo"></div>
<p class="hint">Headwind = wind × cos(angle), crosswind = wind × sin(angle). Runway heading ≈ number × 10°. Compare with the max. demonstrated crosswind in your aircraft's flight manual. <small>Gegenwind = Wind × cos(Winkel), Seitenwind = Wind × sin(Winkel). Pistenrichtung ≈ Nummer × 10°. Mit dem maximal nachgewiesenen Seitenwind aus dem Flughandbuch deines Flugzeugs vergleichen.</small></p></section>
<section class="box pcal" id="cd"><h3>Density altitude <small>Dichtehöhe</small></h3>
${d?`<button class="lnk pfill" id="cdf">QNH and temperature from METAR ${d.ic}<small>QNH und Temperatur aus der METAR vom Start übernehmen</small></button>`:""}
<div class="pgrid">${inp("de","Aerodrome elevation","Platzhöhe","ft","364")}${inp("dq","QNH","Luftdruck (QNH)","hPa","1013")}${inp("dt2","Temperature","Temperatur","°C","15")}</div><div id="cdo"></div>
<p class="hint">Standard atmosphere ISA (ICAO Doc 7488): 15 °C and 1013.25 hPa at sea level, −6.5 °C per km. Humidity not included. The higher the density altitude, the longer the take-off run and the weaker the climb. <small>Normatmosphäre ISA (ICAO Doc 7488): 15 °C und 1013,25 hPa auf Meereshöhe, −6,5 °C je km. Ohne Luftfeuchte gerechnet. Je höher die Dichtehöhe, desto länger die Startstrecke und desto schwächer das Steigen.</small></p></section>
<section class="box pcal" id="cf"><h3>Fuel planning <small>Kraftstoff mit Endreserve (Flugzeug, Part-NCO)</small></h3>
<label class="pin"><span>Flight<small>Art des Flugs (bestimmt die Endreserve)</small></span><select id="ft">${[["day","VFR by day · VFR bei Tag (30 min)"],["loc","VFR day, local in sight of the aerodrome · Platzrunde in Sicht des Flugplatzes (10 min)"],["night","VFR by night · VFR bei Nacht (45 min)"]].map(([v,t])=>`<option value="${v}" ${(PCALC.ft||"day")==v?"selected":""}>${t}</option>`).join("")}</select></label>
<div class="pgrid">${inp("ff","Fuel flow","Verbrauch","l/h","25")}${inp("fm","Trip time","Flugzeit bis zum Ziel","min","60")}${inp("fa","To alternate","Flugzeit Ziel → Ausweichflugplatz","min","")}${inp("fx","Taxi","Rollen","l","3")}${inp("fe","Extra","Zusatz für Unvorhergesehenes","l","")}</div><div id="cfo"></div>
<p class="hint">Final reserve after AMC1 NCO.OP.125(b): 10 min (day, local in sight of the aerodrome), 30 min (VFR day), 45 min (VFR night), at 1,500 ft above the destination. Simplified: one fuel flow for everything. <small>Endreserve nach AMC1 NCO.OP.125(b): 10 min (Tag, örtlich in Sicht des Flugplatzes), 30 min (VFR bei Tag), 45 min (VFR bei Nacht), jeweils 1500 ft über dem Ziel. Vereinfacht: ein Verbrauchswert für alles; für den Warteflug laut GM2 NCO.OP.125(b) die Werte aus dem Flughandbuch nehmen.</small></p>
<button class="lnk" id="cfr">Rule details<small>Regel mit Erklärung und Originaltext</small></button></section>
<section class="box pcal" id="cu"><h3>Unit converter <small>Einheiten umrechnen</small></h3>
${[["hpa","hPa","inh","inHg","Luftdruck"],["ft","ft","m","m","Höhe"],["kt","kt","kmh","km/h","Geschwindigkeit"],["c","°C","f","°F","Temperatur"]].map(([a,ua,b,ub,de])=>`<div class="pcv"><span class="pcl">${de}</span><span class="piu"><input id="u_${a}" inputmode="decimal" autocomplete="off" aria-label="${ua}"><i>${ua}</i></span><span class="peq">=</span><span class="piu"><input id="u_${b}" inputmode="decimal" autocomplete="off" aria-label="${ub}"><i>${ub}</i></span></div>`).join("")}
<p class="hint">1 ft = 0.3048 m · 1 kt = 1.852 km/h · 1 inHg = 33.864 hPa (NIST Handbook 133) <small>Umrechnungswerte nach NIST Handbook 133 (US-Normungsinstitut)</small></p></section>`;
const v=id=>pnum($(id).value),save=()=>{for(const id of["wd","ws","wg","wr","de","dq","dt2","ff","fm","fa","fx","fe"])PCALC[id]=$(id).value;PCALC.ft=$("ft").value;P("calc",PCALC)};
const cw=()=>{const dir=v("wd"),spd=v("ws"),g=v("wg"),rw=String($("wr").value).trim().match(/^(\d{1,2})/),o=$("cwo");
if(dir==null||spd==null||!rw||+rw[1]<1||+rw[1]>36||dir<0||dir>360){o.innerHTML=`<p class="hint">Enter wind and runway <small>Wind und Piste eingeben</small></p>`;return}
const hd=+rw[1]*10,c=wcomp(dir,spd,hd),s=c.side>0?["from the right","von rechts"]:c.side<0?["from the left","von links"]:["",""],cg=g?wcomp(dir,g,hd):null,H=Math.round(c.head);
o.innerHTML=`<div class="pouts">${pout(H<0?"Tailwind":"Headwind",H<0?"Rückenwind":"Gegenwind",Math.abs(H)+" kt",H<0?"v-no":"v-ok")}${pout("Crosswind "+s[0],"Seitenwind "+s[1],Math.round(c.cross)+" kt")}
${cg?pout("In gusts","In Böen: "+(cg.head<0?"Rückenwind ":"Gegenwind ")+Math.abs(Math.round(cg.head))+" kt",Math.round(cg.cross)+" kt","v-sv"):""}</div><p class="hint" style="margin:6px 0 0">Angle between wind and runway ${Math.abs(Math.round(c.a))}° <small>Winkel zwischen Wind und Piste ${Math.abs(Math.round(c.a))}° · Piste ${pad(+rw[1],2)} = ${hd}°</small></p>`};
const cd=()=>{const e=v("de"),q=v("dq"),t=v("dt2"),o=$("cdo");if(e==null||q==null||t==null||q<850||q>1100||t<-60||t>60||e<-1500||e>20000){o.innerHTML=`<p class="hint">Enter elevation, QNH (850–1100 hPa) and temperature <small>Platzhöhe, QNH (850–1100 hPa) und Temperatur eingeben</small></p>`;return}
const r=densAlt(e,q,t);o.innerHTML=`<div class="pouts">${pout("Pressure altitude","Druckhöhe",pfx(r.pa)+" ft")}${pout("ISA temperature","Normtemperatur in dieser Höhe",pfx(r.isaT,1)+" °C")}${pout("Deviation","Abweichung von ISA",(r.dev>0?"+":"")+pfx(r.dev,1)+" °C")}${pout("Density altitude","Dichtehöhe",pfx(r.da)+" ft",r.da-e>1000?"v-sv big":"big")}</div>`};
const cf=()=>{const r=fuelCalc({ff:v("ff"),trip:v("fm"),alt:v("fa"),taxi:v("fx"),extra:v("fe"),type:$("ft").value}),o=$("cfo");
if(!v("ff")||!v("fm")){o.innerHTML=`<p class="hint">Enter fuel flow and trip time <small>Verbrauch und Flugzeit eingeben</small></p>`;return}
o.innerHTML=`<table class="pft"><tr><td>${pfx(r.taxi,1)} l</td><td>Taxi<small>Rollen</small></td></tr><tr><td>${pfx(r.trip,1)} l</td><td>Trip<small>Bis zum Ziel (${pfx(v("fm"))} min)</small></td></tr>
${r.alt?`<tr><td>${pfx(r.alt,1)} l</td><td>Alternate<small>Zum Ausweichflugplatz (${pfx(v("fa"))} min)</small></td></tr>`:""}<tr><td>${pfx(r.res,1)} l</td><td>Final reserve<small>Endreserve ${r.resMin} min, nicht anrühren</small></td></tr>
${r.extra?`<tr><td>${pfx(r.extra,1)} l</td><td>Extra<small>Zusatz</small></td></tr>`:""}<tr class="ptot"><td>${pfx(r.total,1)} l</td><td>Minimum at take-off<small>Mindestens an Bord beim Start · ${pfx(r.total/3.785411784,1)} US gal</small></td></tr></table>`};
const ups=[["hpa","inh",cvt.hpa2in,cvt.in2hpa,2,1],["ft","m",cvt.ft2m,cvt.m2ft,1,0],["kt","kmh",cvt.kt2kmh,cvt.kmh2kt,1,1],["c","f",cvt.c2f,cvt.f2c,1,1]];
ups.forEach(([a,b,ab,ba,db,da])=>{const A=$("u_"+a),Bx=$("u_"+b);A.oninput=()=>{const x=pnum(A.value);Bx.value=x==null?"":pfx(ab(x),db)};Bx.oninput=()=>{const x=pnum(Bx.value);A.value=x==null?"":pfx(ba(x),da)}});
const all=()=>{save();cw();cd();cf()};$("pr").querySelectorAll(".pcal input:not([id^=u_]),#ft").forEach(i=>i.oninput=all);
$("pr").querySelectorAll(".prws button").forEach(b=>b.onclick=()=>{$("wr").value=b.dataset.r;all()});
const wf=$("cwf");if(wf)wf.onclick=()=>{const w=metWind(d.raw);if(!w)return toast("Kein Wind in der METAR");if(w.dir==null)return toast("Wind wechselnd (VRB) – keine Richtung");$("wd").value=w.dir;$("ws").value=w.spd;$("wg").value=w.gust||"";all()};
const df=$("cdf");if(df)df.onclick=()=>{const T=mainToks(d.raw),q=T.find(t=>/^Q\d{4}$/.test(t)),a=T.find(t=>/^A\d{4}$/.test(t)),tm=T.find(t=>/^M?\d{2}\/(M?\d{2})?$/.test(t));
if(q)$("dq").value=+q.slice(1);else if(a)$("dq").value=pfx(cvt.in2hpa(+a.slice(1)/100),0);if(tm){const x=tm.split("/")[0];$("dt2").value=(x[0]=="M"?-1:1)*+x.replace("M","")}
if(!q&&!a&&!tm)toast("Keine Werte in der METAR");all()};
$("cfr").onclick=()=>{const c=ALLC.find(c=>/^AMC1 NCO\.OP\.125\|Final reserve, aeroplane, VFR by day/.test(c[1]));if(c)details(c)};
cw();cd();cf()}
