/* Flugausbildung (früher Météo-Karten): Programmlogik */
/* Lernen, Prüfung, Liste: nur Wetterkarten. Regeln stehen als Infomaterial in der Bibliothek (ALLC) */
const ALLC=window.CARDS,C=ALLC.filter(c=>!c[1].includes("|")),$=i=>document.getElementById(i);
const S=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},P=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let K=S("k",{}),W=S("w",{}),B=S("best",{}),LOG=S("log",{}),GOAL=S("goal",20),THEME=S("theme","auto");
/* Lernplan: zuletzt bewertet (rv), Tagesziel je Thema (pg), heute gelernt je Thema (lt), Prüfungen (ex) */
let RV=S("rv",{}),PG=S("pg",{}),LT=S("lt",{}),EX=S("ex",[]);
if(!S("mig1",0)){const M={"TEMSI WetterRegen · Pluie": "TEMSI WettersymboleRegen · Pluie", "TEMSI WetterSprühregen · Bruine": "TEMSI WettersymboleSprühregen · Bruine", "TEMSI WetterGefrierender Regen · Pluie se congelant": "TEMSI WettersymboleGefrierender Regen · Pluie se congelant", "TEMSI WetterSchnee · Neige": "TEMSI WettersymboleSchnee · Neige", "TEMSI WetterSchauer · Averses": "TEMSI WettersymboleSchauer · Averses", "TEMSI WetterHagel · Grêle": "TEMSI WettersymboleHagel · Grêle", "TEMSI WetterGefrierender Nebel · Brouillard givrant": "TEMSI WettersymboleGefrierender Nebel · Brouillard givrant", "TEMSI WetterMäßige Vereisung · Givrage modéré": "TEMSI WettersymboleMäßige Vereisung · Givrage modéré", "TEMSI WetterStarke Vereisung · Givrage fort": "TEMSI WettersymboleStarke Vereisung · Givrage fort", "TEMSI WetterFeuchter Dunst · Brume": "TEMSI WettersymboleFeuchter Dunst · Brume", "TEMSI WetterAusgedehnter Nebel · Brouillard étendu": "TEMSI WettersymboleAusgedehnter Nebel · Brouillard étendu", "TEMSI WetterAusgedehnter Rauch · Fumée de grande étendue": "TEMSI WettersymboleAusgedehnter Rauch · Fumée de grande étendue", "TEMSI WetterStarker Sandschleier · Forte brume de sable": "TEMSI WettersymboleStarker Sandschleier · Forte brume de sable", "TEMSI WetterRadioaktive Verschmutzung · Pollution radioactive": "TEMSI WettersymboleRadioaktive Verschmutzung · Pollution radioactive", "TEMSI WetterVulkanausbruch · Éruption volcanique": "TEMSI WettersymboleVulkanausbruch · Éruption volcanique", "TEMSI WetterSand-/Staubsturm · Tempête de sable ou de poussière": "TEMSI WettersymboleSand-/Staubsturm · Tempête de sable ou de poussière", "TEMSI WetterAusgedehnter trockener Dunst · Brume sèche": "TEMSI WettersymboleAusgedehnter trockener Dunst · Brume sèche", "TEMSI WetterMäßige Turbulenz · Turbulence modérée": "TEMSI WettersymboleMäßige Turbulenz · Turbulence modérée", "TEMSI WetterStarke Turbulenz · Turbulence forte": "TEMSI WettersymboleStarke Turbulenz · Turbulence forte", "TEMSI WetterLinie starker Böen · Ligne de grains forts": "TEMSI WettersymboleLinie starker Böen · Ligne de grains forts", "TEMSI WetterGewitter · Orages": "TEMSI WettersymboleGewitter · Orages", "TEMSI WetterLeewellen · Ondes orographiques": "TEMSI WettersymboleLeewellen · Ondes orographiques", "TEMSI WetterTropischer Wirbelsturm · Cyclone tropical": "TEMSI WettersymboleTropischer Wirbelsturm · Cyclone tropical", "TEMSI WetterStarkes Schneefegen · Chasse-neige élevé": "TEMSI WettersymboleStarkes Schneefegen · Chasse-neige élevé", "TEMSI WetterBerge in Wolken · Obscurcissement des montagnes": "TEMSI WettersymboleBerge in Wolken · Obscurcissement des montagnes", "TEMSI WetterDoppelte 0 °C-Grenze: die zwei tiefsten Gefrierpunkte (SFC = am Boden), in Hektofuß": "TEMSI 0 °C-GrenzeDoppelte 0 °C-Grenze: die zwei tiefsten Gefrierpunkte (SFC = am Boden), in Hektofuß", "TEMSI Wetter-10 °C bei 11 000 ft, 0 °C bei 3 500 ft (über MSL)": "TEMSI 0 °C-Grenze-10 °C bei 11 000 ft, 0 °C bei 3 500 ft (über MSL)", "TEMSI Wetter-10 °C-Grenze über 15 000 ft (nur in der Kartusche)": "TEMSI 0 °C-Grenze-10 °C-Grenze über 15 000 ft (nur in der Kartusche)", "TEMSI Wetter0 °C und -10 °C beide über 15 000 ft": "TEMSI 0 °C-Grenze0 °C und -10 °C beide über 15 000 ft", "TEMSI AbkürzungenC (vor Buchstabe)": "TEMSI AbkürzungenC", "TEMSI AbkürzungenW (vor Buchstabe)": "TEMSI AbkürzungenW", "WINTEM5 kt": "WINTEMWindfieder: 5 kt", "WINTEM10 kt": "WINTEMWindfieder: 10 kt", "WINTEM15 kt": "WINTEMWindfieder: 15 kt", "WINTEM50 kt": "WINTEMWindfieder: 50 kt", "AllgemeinEUROC": "WINTEMEUROC", "Radar<0,4 mm/h": "Radar-NiederschlagRadarniederschlag: unter 0,4 mm/h", "Radar<2 mm/h": "Radar-NiederschlagRadarniederschlag: unter 2 mm/h", "Radar<11 mm/h": "Radar-NiederschlagRadarniederschlag: unter 11 mm/h", "Radar<20 mm/h": "Radar-NiederschlagRadarniederschlag: unter 20 mm/h", "Radar<65 mm/h": "Radar-NiederschlagRadarniederschlag: unter 65 mm/h", "Radar<115 mm/h": "Radar-NiederschlagRadarniederschlag: unter 115 mm/h", "Radar>365 (so im Guide, vermutlich Druckfehler für >115) mm/h": "Radar-NiederschlagRadarniederschlag: über 115 mm/h (im Guide steht >365, vermutlich Druckfehler)", "Radarnicht verfügbar": "Radar-NiederschlagRadarniederschlag: keine Daten verfügbar", "METAR / SPECIMETAR": "METARMETAR", "METAR / SPECISPECI": "METARSPECI", "METAR / SPECIAUTO": "METARAUTO", "METAR / SPECICOR": "METARCOR", "METAR / SPECIKT": "METARKT", "METAR / SPECIG": "METARG", "METAR / SPECIVRB": "METARVRB", "METAR / SPECI00000KT": "METAR00000KT", "METAR / SPECI350V150": "METAR350V150", "METAR / SPECI/////": "METAR/////", "METAR / SPECI9999": "METAR9999", "METAR / SPECIR": "METARR", "METAR / SPECIL / C / R": "METARL / C / R", "METAR / SPECID": "METARD", "METAR / SPECIU": "METARU", "METAR / SPECIN": "METARN", "METAR / SPECIM0050": "METARM0050", "METAR / SPECIP2400": "METARP2400", "METAR / SPECIM01": "METARM01", "METAR / SPECIQ0995": "METARQ0995", "METAR / SPECIA2992": "METARA2992", "METAR / SPECICAVOK": "METARCAVOK", "METAR / SPECINSC": "METARNSC", "METAR / SPECINCD": "METARNCD", "METAR / SPECIVV///": "METARVV///", "METAR / SPECI///CB": "METAR///CB", "METAR / SPECIRE": "METARRE", "METAR / SPECIWS": "METARWS", "METAR / SPECIWS ALL RWY": "METARWS ALL RWY", "METAR / SPECIW19/S4": "METARW19/S4", "METAR / SPECINOSIG": "METARNOSIG", "METAR / SPECITEND": "METARTEND", "METAR / SPECIBECMG": "METARBECMG", "METAR / SPECITEMPO": "METARTEMPO", "METAR / SPECIFM": "METARFM", "METAR / SPECITL": "METARTL", "METAR / SPECIAT": "METARAT", "Wetter-Codes-": "Wettercodes-", "Wetter-Codes+": "Wettercodes+", "Wetter-CodesVC": "WettercodesVC", "Wetter-CodesMI": "WettercodesMI", "Wetter-CodesBC": "WettercodesBC", "Wetter-CodesPR": "WettercodesPR", "Wetter-CodesDR": "WettercodesDR", "Wetter-CodesBL": "WettercodesBL", "Wetter-CodesSH": "WettercodesSH", "Wetter-CodesTS": "WettercodesTS", "Wetter-CodesFZ": "WettercodesFZ", "Wetter-CodesDZ": "WettercodesDZ", "Wetter-CodesRA": "WettercodesRA", "Wetter-CodesSN": "WettercodesSN", "Wetter-CodesSG": "WettercodesSG", "Wetter-CodesPL": "WettercodesPL", "Wetter-CodesGR": "WettercodesGR", "Wetter-CodesGS": "WettercodesGS", "Wetter-CodesUP": "WettercodesUP", "Wetter-CodesBR": "WettercodesBR", "Wetter-CodesFG": "WettercodesFG", "Wetter-CodesFU": "WettercodesFU", "Wetter-CodesVA": "WettercodesVA", "Wetter-CodesDU": "WettercodesDU", "Wetter-CodesSA": "WettercodesSA", "Wetter-CodesHZ": "WettercodesHZ", "Wetter-CodesPO": "WettercodesPO", "Wetter-CodesSQ": "WettercodesSQ", "Wetter-CodesFC": "WettercodesFC", "Wetter-CodesSS": "WettercodesSS", "Wetter-CodesDS": "WettercodesDS", "Wetter-CodesNSW": "WettercodesNSW", "TAF": "TAF=", "SIGMETSIGMET": "SIGMET & AIRMETSIGMET", "SIGMETAIRMET": "SIGMET & AIRMETAIRMET", "SIGMETWS (Typ)": "SIGMET & AIRMETWS", "SIGMETWC": "SIGMET & AIRMETWC", "SIGMETWV": "SIGMET & AIRMETWV", "SIGMETKennung T": "SIGMET & AIRMETT", "SIGMETKennung U": "SIGMET & AIRMETU", "SIGMETKennung I": "SIGMET & AIRMETI", "SIGMETKennung F": "SIGMET & AIRMETF", "SIGMETKennung M": "SIGMET & AIRMETM", "SIGMETKennung D": "SIGMET & AIRMETD", "SIGMETKennung S": "SIGMET & AIRMETS", "SIGMETKennung R": "SIGMET & AIRMETR", "SIGMETKennung C": "SIGMET & AIRMETC", "SIGMETKennung A": "SIGMET & AIRMETA", "SIGMETOBSC": "SIGMET & AIRMETOBSC", "SIGMETSQL": "SIGMET & AIRMETSQL", "SIGMETTSGR": "SIGMET & AIRMETTSGR", "SIGMETSEV": "SIGMET & AIRMETSEV", "SIGMETTURB": "SIGMET & AIRMETTURB", "SIGMETICE": "SIGMET & AIRMETICE", "SIGMETMTW": "SIGMET & AIRMETMTW", "SIGMETHVY": "SIGMET & AIRMETHVY", "SIGMETRDOACT CLD": "SIGMET & AIRMETRDOACT CLD", "SIGMETTC": "SIGMET & AIRMETTC", "SIGMETFCST": "SIGMET & AIRMETFCST", "SIGMETOBS": "SIGMET & AIRMETOBS", "SIGMETABV": "SIGMET & AIRMETABV", "SIGMETWI": "SIGMET & AIRMETWI", "SIGMETAPRX": "SIGMET & AIRMETAPRX", "SIGMETTOP": "SIGMET & AIRMETTOP", "SIGMETMOV": "SIGMET & AIRMETMOV", "SIGMETSTNR": "SIGMET & AIRMETSTNR", "SIGMETWKN": "SIGMET & AIRMETWKN", "SIGMETINTSF": "SIGMET & AIRMETINTSF", "SIGMETNC": "SIGMET & AIRMETNC", "SIGMETLFBB": "SIGMET & AIRMETLFBB", "SIGMETLFEE": "SIGMET & AIRMETLFEE", "SIGMETLFFF": "SIGMET & AIRMETLFFF", "SIGMETLFMM": "SIGMET & AIRMETLFMM", "SIGMETLFRR": "SIGMET & AIRMETLFRR", "SIGMETLFPW": "SIGMET & AIRMETLFPW", "SIGMETVA CLD": "SIGMET & AIRMETVA CLD", "SIGMETENTIRE FIR": "SIGMET & AIRMETENTIRE FIR", "SIGMETBTW": "SIGMET & AIRMETBTW", "FrontenkarteKaltfront in Auflösung (Frontolyse, Kreuze), wenig aktiv": "FrontenkarteWenig aktive Kaltfront in Auflösung (Frontolyse, Kreuze)", "FrontenkarteWarmfront in Auflösung (Frontolyse, Kreuze), wenig aktiv": "FrontenkarteWenig aktive Warmfront in Auflösung (Frontolyse, Kreuze)", "FrontenkarteQuasistationäre Front in Auflösung (Frontolyse, Kreuze), wenig aktiv": "FrontenkarteWenig aktive quasistationäre Front in Auflösung (Frontolyse, Kreuze)", "FrontenkarteHöhenkaltfront (offene Dreiecke), bei Météo-France unter wenig aktiv": "FrontenkarteHöhenkaltfront (offene Dreiecke)", "Radar-NiederschlagRadarniederschlag: Unter 0,4 mm/h": "Radar-NiederschlagRadarniederschlag: unter 0,4 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 2 mm/h": "Radar-NiederschlagRadarniederschlag: unter 2 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 11 mm/h": "Radar-NiederschlagRadarniederschlag: unter 11 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 20 mm/h": "Radar-NiederschlagRadarniederschlag: unter 20 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 65 mm/h": "Radar-NiederschlagRadarniederschlag: unter 65 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 115 mm/h": "Radar-NiederschlagRadarniederschlag: unter 115 mm/h", "Radar-NiederschlagRadarniederschlag: Über 115 mm/h (im Guide steht >365, vermutlich Druckfehler)": "Radar-NiederschlagRadarniederschlag: über 115 mm/h (im Guide steht >365, vermutlich Druckfehler)", "Radar-NiederschlagRadarniederschlag: Keine Daten verfügbar": "Radar-NiederschlagRadarniederschlag: keine Daten verfügbar"},DM={"TEMSI Wetter":"TEMSI Wettersymbole","Radar":"Radar-Niederschlag","METAR / SPECI":"METAR","Wetter-Codes":"Wettercodes","SIGMET":"SIGMET & AIRMET"};
const mv=o=>{const n={};for(const k in o)n[M[k]||k]=o[k];return n};K=mv(K);W=mv(W);
const nb={};for(const k in B){const[d,...rest]=k.split(" rev");nb[(DM[d]||d)+(rest.length?" rev":"")]=B[k]}B=nb;
P("k",K);P("w",W);P("best",B);P("mig1",1)}
let TOPIC="Weather",deck="Alle",mode="learn",tmode="metar",flip=0,rev=0,Q=[];
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],pad=(n,l)=>String(n).padStart(l,"0"),
shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"),buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}},
toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),1800)},
bi=(en,de)=>`<span class="tx">${esc(en)}<small>${esc(de)}</small></span>`;
/* Bestätigen durch zweites Tippen (statt Browser-Dialog) */
function sure(btn,msg,fn){if(btn.dataset.arm){clearTimeout(btn._t);btn.textContent=btn.dataset.arm;delete btn.dataset.arm;btn.classList.remove("arm");return fn()}
btn.dataset.arm=btn.textContent;btn.textContent=msg;btn.classList.add("arm");btn._t=setTimeout(()=>{btn.textContent=btn.dataset.arm;delete btn.dataset.arm;btn.classList.remove("arm")},4000)}
/* Karten-Grundlagen */
const TOPS=(window.TOPICS||[]).filter(t=>t[0]=="Weather").concat((window.TOPICS||[]).some(t=>t[0]=="Weather")?[]:[["Weather","Wetter",[...new Set(C.map(c=>c[0]))]]]),id=c=>c[0]+(isImg(c)?c[2]:c[1]),lv=c=>K[id(c)]||0,isImg=c=>c[1].startsWith("img/"),
face=c=>isImg(c)?`<img src="${c[1]}" alt="Symbol">`:c[1].includes("|")?`<b class="rule"><small>${esc(c[1].split("|")[0])}</small>${esc(c[1].split("|")[1])}</b>`:`<b>${esc(c[1])}</b>`,txt=c=>bi(c[3],c[2].split(" · ")[0]),
inD=n=>n=="Heute"?(p=>[...p.due,...p.todayNew])(plan(TP()[0])):n=="Alle"?C.filter(inT):n=="Schwierig"?C.filter(c=>inT(c)&&W[id(c)]):C.filter(c=>c[0]==n),mine=()=>inD(deck);
/* Themen (Weather, Part-NCO, Part-CAT): jedes Thema hat eigene Kategorien */
const TP=()=>TOPS.find(t=>t[0]==TOPIC)||TOPS[0],inT=c=>TP()[2].includes(c[0]),bk=n=>(n=="Alle"||n=="Schwierig")&&TP()!=TOPS[0]?TP()[0]+" "+n:n;
let DECKS=TP()[2];
/* Umzug 2: Kategorien zusammengelegt, Regelkarten neu – Lernstand wird übernommen */
if(!S("mig2",0)){const CM={"TEMSI Wettersymbole":"TEMSI","TEMSI 0 °C-Grenze":"TEMSI","TEMSI Linien & Fronten":"TEMSI","TEMSI Abkürzungen":"TEMSI","METAR":"METAR & TAF","Wettercodes":"METAR & TAF","TAF":"METAR & TAF","SIGMET & AIRMET":"SIGMET, AIRMET & MAA","MAA":"SIGMET, AIRMET & MAA","WINTEM":"WINTEM, Fronten & Radar","Frontenkarte":"WINTEM, Fronten & Radar","Radar-Niederschlag":"WINTEM, Fronten & Radar"},
RC=["Part-NCO Allgemein","Part-NCO Flugbetrieb","Part-NCO Ausrüstung","Part-CAT Grundlagen"],ids=new Set(ALLC.map(id)),ol=Object.keys(CM).sort((a,b)=>b.length-a.length),
ref=c=>c[1].includes("|")?c[1].split("|")[0]:null,
ren=k=>{if(ids.has(k))return k;for(const o of ol)if(k.startsWith(o)){const n=CM[o]+k.slice(o.length);if(ids.has(n))return n}
for(const o of RC)if(k.startsWith(o)&&k.includes("|")){const[r,tx]=k.slice(o.length).split("|"),ws=tx.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2),sc=x=>ws.filter(w=>x[1].toLowerCase().includes(w)).length;let c=ALLC.filter(x=>ref(x)==r);if(!c.length)c=ALLC.filter(x=>ref(x)&&ref(x).startsWith(r+" "));c.sort((a,b)=>sc(b)-sc(a));if(c[0])return id(c[0])}return k},
mv=(o,f)=>{const n={};for(const k in o){const t=ren(k);n[t]=f(n[t],o[k])}return n};
K=mv(K,(a,b)=>Math.max(a||0,b));W=mv(W,(a,b)=>a||b);
const nb={};for(const k in B){const[d,...r]=k.split(" rev"),t=(CM[d]||d)+(r.length?" rev":"");nb[t]=Math.max(nb[t]||0,B[k])}B=nb;
P("k",K);P("w",W);P("best",B);P("mig2",1)}
/* Tagesziel und Serie */
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()-o);return d.toLocaleDateString("sv")};
function tick(tp){const d=day();LOG[d]=(LOG[d]||0)+1;P("log",LOG);if(tp){(LT[d]=LT[d]||{})[tp]=(LT[d][tp]||0)+1;for(const x in LT)if(x<day(60))delete LT[x];P("lt",LT)}hud()}
/* Umzug 3: bisher gelernte Karten bekommen heute als letztes Lerndatum, damit der Lernplan nicht alles auf einmal fällig macht */
if(!S("mig3",0)){const t=day();for(const k in K)if(K[k]>0&&!RV[k])RV[k]=t;P("rv",RV);P("mig3",1)}
/* Lernplan: Wiederholung nach Lernstand (Tage je Stufe), neue Karten bis zum Tagesziel des Themas */
const IV=[0,1,3,7,14,30,60],dAgo=d=>Math.round((new Date(day())-new Date(d))/864e5),
topOf=c=>(TOPS.find(t=>t[2].includes(c[0]))||TOPS[0])[0],inTop=n=>{const t=TOPS.find(x=>x[0]==n)||TOPS[0];return C.filter(c=>t[2].includes(c[0]))},
isDue=c=>{const k=id(c),l=lv(c);if(!l)return!!W[k];const r=RV[k];return!r||dAgo(r)>=IV[Math.min(l,6)]},isNew=c=>!lv(c)&&!W[id(c)],
goalOf=n=>PG[n]==null?10:PG[n],doneOf=n=>(LT[day()]||{})[n]||0,
plan=n=>{const A=inTop(n),due=A.filter(isDue).sort((a,b)=>lv(a)-lv(b)),nw=A.filter(isNew);return{due,nw,todayNew:nw.slice(0,Math.max(0,goalOf(n)-doneOf(n)-due.length))}};
function streak(){let o=(LOG[day()]||0)>=GOAL?0:1,s=0;while((LOG[day(o)]||0)>=GOAL){s++;o++}return s}
function wrong(c){K[id(c)]=0;W[id(c)]=1;P("k",K);P("w",W)}
function hud(){const t=LOG[day()]||0,g=C.filter(c=>lv(c)>0).length;
$("hT").firstChild.textContent=`${Math.min(t,999)}/${GOAL}`;$("hT").style.setProperty("--w",Math.min(100,100*t/GOAL)+"%");
$("hS").firstChild.textContent=streak();$("hG").firstChild.textContent=Math.round(100*g/C.length)+" %";
const A=mine();$("bar").style.width=(A.length?100*A.filter(c=>lv(c)>0).length/A.length:0)+"%";chips()}
function chips(){$("tp").hidden=TOPS.length<2;$("tp").innerHTML=TOPS.map(t=>`<button data-tp="${esc(t[0])}" class="${t==TP()?"on":""}">${esc(t[0])}</button>`).join("");const hard=inD("Schwierig").length;if(deck=="Schwierig"&&!hard)deck="Alle";
$("d").innerHTML=["Heute","Alle","Schwierig",...DECKS].map(n=>{const A=inD(n);if(n=="Heute")return`<button data-d="Heute" class="today ${n==deck?"on":""}">Heute fällig<i>${A.length}</i></button>`;if(n=="Schwierig")return hard?`<button data-d="${n}" class="hard ${n==deck?"on":""}">Schwierig<i>${hard}</i></button>`:"";
return`<button data-d="${n}" class="${n==deck?"on":""}">${n}<i>${A.filter(c=>lv(c)>0).length}/${A.length}</i></button>`}).join("")}
/* Navigation */
$("tp").onclick=v=>{const b=v.target.closest("button");if(!b)return;TOPIC=b.dataset.tp;P("topic",TOPIC);DECKS=TP()[2];deck="Alle";go()};
$("d").onclick=v=>{const b=v.target.closest("button");if(!b||b.disabled)return;deck=b.dataset.d;go()};
const seg=(el,attr,val)=>[...el.children].forEach(b=>b.classList.toggle("on",b.dataset[attr]==String(val)));
$("m").onclick=v=>{const b=v.target.closest("button");if(!b)return;mode=b.dataset.m;go()};
$("gear").onclick=()=>{mode=mode=="set"?"learn":"set";go()};$("back").onclick=()=>{mode="learn";go()};
function go(){seg($("m"),"m",mode);["learn","exam","train","lib","prep","list","stat","set"].forEach(s=>$(s).hidden=s!=mode);
$("decks").hidden=!["learn","list"].includes(mode);
if(mode=="learn")build();if(mode=="list")list();if(mode=="train")train(1);if(mode=="set")settings();if(mode=="stat")stats();if(mode=="prep")prep();if(mode=="exam")exam();if(mode=="lib")lib();hud();scrollTo(0,0)}
/* ===== Lernen ===== */
function build(){Q=deck=="Heute"?inD("Heute"):shuf(mine().filter(c=>lv(c)<3)).sort((a,b)=>lv(a)-lv(b));flip=0;show()}
function show(turn){const c=Q[0],e=$("c");$("ln").innerHTML=c?`<span>${esc(c[0])}</span><span>noch ${Q.length} im Stapel</span>`:"";
$("z").hidden=deck=="Heute";e.innerHTML=!c?(deck=="Heute"?bi("Done for today","Für heute ist alles erledigt. Morgen kommen die nächsten Karten."):bi("Stapel geschafft","Wähle eine andere Kategorie oder setze diese zurück")):flip?face(c)+txt(c):(rev?txt(c):face(c))+`<span class="hint">Tippen zum Umdrehen</span>`;
e.style.transform="";e.style.borderColor="";e.className="card"+(flip?" f":"");$("det").hidden=!(c&&isRule(c));if(turn){void e.offsetWidth;e.classList.add("turn")}}
function mark(ok){const c=Q.shift();if(!c)return;const k=id(c);if(ok){K[k]=lv(c)+1;if(K[k]>=3)delete W[k]}else{K[k]=0;W[k]=1}RV[k]=day();
P("k",K);P("w",W);P("rv",RV);buzz(ok?15:[30,40,30]);if(!ok)Q.splice(Math.min(4,Q.length),0,c);else if(K[k]<3&&deck!="Heute")Q.push(c);flip=0;show();tick(topOf(c))}
const cd=$("c");cd.onclick=()=>{if(Q[0]){flip^=1;show(1)}};
$("no").onclick=()=>mark(0);$("ok").onclick=()=>mark(1);
$("s").onclick=()=>{shuf(Q);flip=0;show()};$("r").onclick=v=>{rev^=1;flip=0;v.target.classList.toggle("on",!!rev);show()};
$("z").onclick=v=>sure(v.currentTarget,`„${deck}“ wirklich zurücksetzen? Nochmal tippen`,()=>{mine().forEach(c=>{delete K[id(c)];delete W[id(c)]});P("k",K);P("w",W);toast("Kategorie zurückgesetzt");go()});
/* ===== Liste ===== */
function list(){const s=$("f").value.toLowerCase(),A=mine().filter(c=>((isImg(c)?"":c[1])+" "+c[2]+" "+c[3]).toLowerCase().includes(s));
$("l").innerHTML=A.length?A.map(c=>`<div>${face(c)}${txt(c)}${lv(c)>0?'<span class="lv">✓</span>':""}${isRule(c)?`<button class="dl" data-r="${C.indexOf(c)}">Details</button>`:""}</div>`).join(""):`<p class="n">Nichts gefunden. Prüfe die Schreibweise oder wähle „Alle“.</p>`}
$("f").oninput=list;$("l").onclick=v=>{const b=v.target.closest(".dl");if(b)details(C[+b.dataset.r])};
/* ===== Regeltext (Details) =====
   data/rules.json kommt aus tools/fetch_rules.py (EASA Easy Access Rules Air Operations) und wird wöchentlich automatisch geprüft. */
let RJ=null,RJP=null;
const isRule=c=>!isImg(c)&&c[1].includes("|"),
loadR=()=>RJ?Promise.resolve(RJ):RJP||(RJP=fetch("data/rules.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>RJ=j).catch(e=>{RJP=null;throw e}));
/* AIP Frankreich (data/aip-fr.json aus tools/fetch_aip_fr.py) und deutsches Luftrecht (data/recht-de.json aus tools/fetch_recht.py),
   gleicher Aufbau, werden erst bei Bedarf geladen und an rules.json angehängt */
let AJ=null,AJP=null;const loadA=()=>AJ?Promise.resolve(AJ):AJP||(AJP=Promise.all([loadR(),...["aip-fr","recht-de"].map(f=>fetch(`data/${f}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}))]).then(L=>AJ=L.reduce((J,A)=>{const o=J.toc.length,R={};for(const k in A.rules)R[k]={...A.rules[k],h:A.rules[k].h+o};return{...J,toc:J.toc.concat(A.toc),rules:{...J.rules,...R},sets:{...J.sets,...A.sets},changed:{...J.changed,...A.changed}}})).catch(e=>{AJP=null;throw e})),
isFR=k=>/^FR (ENR|AD|GEN) /.test(k),isDE=k=>/^[A-Z][A-Za-z]+ § \d/.test(k),loadK=k=>isFR(k)||isDE(k)?loadA():loadR();

/* Schlüssel in rules.json zu einer Karten-Regel: Hauptteil + passende AMC/GM bzw. Grundregel */
function rKeys(ref,R){const m=ref.match(/^(Art\. 2|Annex I) \((\w+)\)$/);if(m)return{main:[m[1]],rel:[],only:"("+m[2]+")"};
/* Sprechfunk-Phraseologie: nur die Tabellenzeilen des Abschnitts, z. B. "SERA App.1 (1.4.13)" */
const ph=ref.match(/^(SERA App\.1) \(([\d.]+)\)$/);if(ph)return{main:R[ph[1]]?[ph[1]]:[],rel:[],only:ph[2]};
const ks=Object.keys(R),base=ref.replace(/^(AMC|GM)\d+ /,""),e=x=>x.replace(/[.()]/g,"\\$&");
if(ref!=base){const main=ks.filter(k=>k==ref||k.startsWith(ref+"("));return{main,rel:R[base]?[base]:[]}}
const re=new RegExp("^(AMC|GM)\\d+ "+e(base)+"($|\\()");return{main:R[ref]?[ref]:[],rel:ks.filter(k=>re.test(k))}}
function rLvl(t,p){if(/^\((i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)\)/.test(t)&&(p>=2||!/^\((i|v|x)\)/.test(t)))return 3;if(/^\([a-z]{1,2}\)/.test(t))return 1;if(/^\(\d+\)/.test(t))return 2;return 0}
function rBody(x,only){if(only&&/^\d+(\.\d+)+$/.test(only)){const out=[];for(const t of x){if(typeof t=="string")continue;const i=t.findIndex(r=>r[0]==only);if(i<0)continue;let j=i+1;while(j<t.length&&!(t[j][0]||"").trim())j++;out.push([t[0],...t.slice(i,j)])}x=out}
else if(only){const i=x.findIndex(t=>typeof t=="string"&&t.startsWith(only+" "));if(i<0)return"";let j=i+1;while(j<x.length&&!(typeof x[j]=="string"&&/^\(\d+[a-z]*\) ['‘’]/.test(x[j])))j++;x=x.slice(i,j)}
let p=0;return x.map(t=>{if(typeof t!="string"){const cd=window.aipCards&&t.length>=6&&Math.max(...t.map(r=>r.length))>=4?window.aipCards(t,esc,bi):null;if(cd)return cd;return`<div class="rt"><table>${t.map(r=>`<tr>${r.map(d=>`<td>${escI(d)}</td>`).join("")}</tr>`).join("")}</table></div>`}
const l=rLvl(t,p);if(l)p=l;return`<p class="l${l}">${escI(t)}</p>`}).join("")}
/* Abbildungen aus dem Originaltext: [[img:datei.png]] -> Bild aus img/rules/ */
const IMGRX=/\[\[img:((?:fr\/)?[0-9a-f]{12}\.(?:png|jpg))\]\]/g,escI=t=>esc(t).replace(IMGRX,(m,f)=>`<img class="rimg" src="img/rules/${f}" loading="lazy" alt="Abbildung aus dem Originaltext">`);
const rImgs=x=>[...new Set(JSON.stringify(x).match(IMGRX)||[])];
function rSec(k,R,open,only){const r=R[k];return`<details class="rs"${open?" open":""}><summary><b>${esc(k)}</b> ${esc(r.t)}</summary>${rBody(r.x,null)}<p class="rsrc">${esc(r.s)}${r.d?" · applicable from "+esc(r.d):""}</p></details>`}
/* Erklärung auf Deutsch (explain.js) zuerst, Originaltext (rules.json) zum Aufklappen am Ende */
function rExp(ref){const X=(window.EXPLAIN||{})[ref];if(!X)return`<p class="n">Zu dieser Regel gibt es noch keine Erklärung. Der Originaltext steht unten.</p>`;
return`<div class="box rexp"><h3>Erklärung</h3>${X[0].split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("")}${X[1].length?`<h3>Werte und wofür sie gelten</h3><dl class="rval">${X[1].map(v=>`<dt>${esc(v[0])}</dt><dd>${esc(v[1])}</dd>`).join("")}</dl>`:""}</div>`}
/* Nationale Abweichungen zu SERA (national.js), je Land; fehlt ein Eintrag: keine Abweichung bekannt */
function rNat(ref){const N=window.NATIONAL;if(!N||!/^SERA\./.test(ref))return"";const E=N.rules[ref]||{};
return`<div class="box rnat"><h3>Nationale Abweichungen</h3>${Object.keys(N.countries).map(cc=>{const C=N.countries[cc],L=E[cc];
return`<div class="nc" data-cc="${cc}"><h4><span class="ncc">${cc}</span>${esc(C.name)}</h4>${L&&L.length?L.map(e=>`<div class="ne${e.same?" same":""}">${e.t.split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("")}${e.v.length?`<dl class="rval">${e.v.map(v=>`<dt>${esc(v[0])}</dt><dd>${esc(v[1])}</dd>`).join("")}</dl>`:""}<p class="rsrc">Quelle: ${esc(C.src)}, ${esc(e.s)} · ${esc(C.stand)}</p></div>`).join(""):`<p class="none">Keine Abweichung bekannt.</p><p class="rsrc">Geprüft: ${esc(C.checked)} · ${esc(C.stand)}</p>`}</div>`}).join("")}<p class="rsrc">${Object.values(N.countries).map(C=>`<a href="${esc(C.url)}" target="_blank" rel="noopener">${esc(C.src)}</a>`).join(" · ")}</p></div>`}
function rSet(J,k){const S=J.sets||{"air-ops":{rev:J.rev,source:J.source,url:J.url}};return S[isFR(k)?"aip-fr":isDE(k)?"recht-de":/SERA[. ]/.test(k)?"sera":/(^|\s)(FCL|MED)\./.test(k)?"aircrew":"air-ops"]||S["air-ops"]}
function details(c,lb){const ref=c[1].split("|")[0],P=$("rd");P.hidden=false;document.body.classList.add("noscroll");
$("rdh").innerHTML=`<small>${esc(ref)}</small>${esc(c[1].split("|")[1])}`;
const top=(lb?"":`<div class="box rsum">${txt(c)}</div>`)+rExp(ref)+rNat(ref);
$("rdb").innerHTML=top+`<p class="n" id="rdl">Lädt den Originaltext …</p>`;$("rdx").focus();$("rd").scrollTop=0;
loadR().then(J=>{const R=J.rules,k=rKeys(ref,R),ks=[...k.main,...k.rel],ch=ks.map(x=>J.changed[x]).filter(Boolean).sort().pop(),st=rSet(J,ks[0]||ref);
let h="";
if(ch)h+=`<div class="box rchg">${bi("Rule changed on "+ch+": the explanation above may be outdated, check it against the original text","Regel am "+ch+" geändert: Die Erklärung oben kann veraltet sein, mit dem Originaltext vergleichen")}</div>`;
let o=k.main.map(x=>rSec(x,R,1,k.only)).join("");
if(k.rel.length)o+=`<h3>${ref==k.main[0]||!k.main.length?"AMC & GM · Nachweisverfahren und Erläuterungen":"Grundregel · Implementing rule"}</h3>`+k.rel.map(x=>rSec(x,R,0)).join("");
if(!ks.length)o=`<p class="n">Zu dieser Regel ist kein Originaltext hinterlegt.</p>`;
h+=`<details class="orig"><summary>${bi("Show original rule text","Originaltext der Regel anzeigen (Englisch)")}</summary>${o}</details>`;
h+=`<p class="rsrc">Quelle: ${esc(st.source)}, ${esc(st.rev)} · wird jede Woche automatisch geprüft<br><a href="${esc(st.url)}" target="_blank" rel="noopener">easa.europa.eu</a></p>`;
$("rdb").innerHTML=top+h}).catch(()=>{$("rdb").innerHTML=top+`<p class="n">Der Originaltext konnte nicht geladen werden. Öffne die App einmal mit Internet, danach geht es auch offline.</p>`})}
function closeD(){$("rd").hidden=true;document.body.classList.remove("noscroll")}
$("rdx").onclick=closeD;$("det").onclick=()=>{if(Q[0])details(Q[0])};

/* ===== Training ===== */
$("sub").onclick=v=>{const b=v.target.closest("button");if(!b)return;tmode=b.dataset.t;train(1)};
function train(fresh){seg($("sub"),"t",tmode);subBadge();MNOTE="";MSRC="";MX="";M=null;TL=null;if(tmode=="err")return errView();
/* METAR, TAF, VFR mit gewähltem Flughafen: beim Antippen sofort die neueste Meldung dieser Station holen; sonst alle Hauptflughäfen (höchstens alle 2 min) */
const one=APT&&["metar","taf","vfr"].includes(tmode),age=Date.now()-(one?WXS[APT]||0:WXT);
if(!WXLOAD&&(fresh||age>120000)){WXLOAD=1;noWx(one?`Neueste Meldung für ${esc(nmOf(APT))} (${APT}) wird geholt …`:"Neueste Meldungen werden geholt …");
if(!one)return loadWx();const tm=tmode;return fetchSt(APT).then(()=>{WXLOAD=0;if(mode=="train"&&tmode==tm)train()})}
if(WXD)return tmode=="lq"?liveQuiz():tmode=="ov"?overview():tmode=="vfr"?vfrView():realWx();noWx()}
/* Bausteine für METAR und TAF */
/* Hauptflughäfen (zufällige Auswahl, Übersicht, Live-Quiz) mit deutschem Namen. Pisten, Lage und alle anderen Stationen: data/stations.json */
const AP_DE=[["EDDF","Frankfurt"], ["EDDM","München"], ["EDDB","Berlin Brandenburg"], ["EDDH","Hamburg"], ["EDDL","Düsseldorf"], ["EDDK","Köln/Bonn"], ["EDDS","Stuttgart"], ["EDDN","Nürnberg"], ["EDDP","Leipzig/Halle"], ["EDDV","Hannover"], ["EDDW","Bremen"], ["EDDC","Dresden"], ["EDDE","Erfurt-Weimar"], ["EDDG","Münster/Osnabrück"], ["EDLW","Dortmund"], ["EDDR","Saarbrücken"], ["EDNY","Friedrichshafen"], ["EDFH","Frankfurt-Hahn"]],AP_FR=[["LFPG","Paris-Charles de Gaulle"], ["LFPO","Paris-Orly"], ["LFPB","Paris-Le Bourget"], ["LFOB","Beauvais"], ["LFMN","Nice"], ["LFLL","Lyon"], ["LFML","Marseille"], ["LFBO","Toulouse"], ["LFSB","Basel-Mulhouse"], ["LFBD","Bordeaux"], ["LFRS","Nantes"], ["LFMT","Montpellier"], ["LFQQ","Lille"], ["LFST","Strasbourg"], ["LFRB","Brest"], ["LFRN","Rennes"], ["LFBZ","Biarritz"], ["LFBP","Pau"], ["LFMP","Perpignan"], ["LFLC","Clermont-Ferrand"], ["LFKJ","Ajaccio"], ["LFKB","Bastia"]],AP=[...AP_FR,...AP_DE];
const g=(code,en,de)=>({g:code,en,de}),ft=h=>[(h*100).toLocaleString("en-US")+" ft",h*100+" ft"],temp=n=>n<0?"M"+pad(-n,2):pad(n,2),deg=n=>(n<0?"−":"")+Math.abs(n)+" °C";
const WX={"-RA":["Light rain","Leichter Regen"],"RA":["Moderate rain","Mäßiger Regen"],"+RA":["Heavy rain","Starker Regen"],"-DZ":["Light drizzle","Leichter Sprühregen"],
"-SHRA":["Light rain showers","Leichte Regenschauer"],"SHRA":["Moderate rain showers","Mäßige Regenschauer"],"+SHRA":["Heavy rain showers","Starke Regenschauer"],
"TSRA":["Thunderstorm with moderate rain","Gewitter mit mäßigem Regen"],"+TSRA":["Thunderstorm with heavy rain","Gewitter mit starkem Regen"],"TS":["Thunderstorm without precipitation","Gewitter ohne Niederschlag"],
"VCTS":["Thunderstorm in the vicinity (8–16 km)","Gewitter in der Umgebung (8–16 km)"],"VCSH":["Showers in the vicinity (8–16 km)","Schauer in der Umgebung (8–16 km)"],
"FG":["Fog (visibility below 1,000 m)","Nebel (Sicht unter 1000 m)"],"BCFG":["Fog patches","Nebelschwaden"],"MIFG":["Shallow fog","Flacher Nebel (Bodennebel)"],"FZFG":["Freezing fog","Gefrierender Nebel"],
"BR":["Mist (visibility 1,000–5,000 m)","Feuchter Dunst (Sicht 1000–5000 m)"],"HZ":["Haze","Trockener Dunst"],"-SN":["Light snow","Leichter Schneefall"],"SN":["Moderate snow","Mäßiger Schneefall"],
"-RASN":["Light rain and snow","Leichter Schneeregen"],"NSW":["No significant weather","Kein signifikantes Wetter"]};
const AMT={FEW:["Few (1–2 oktas)","Wenige (1–2 Achtel)"],SCT:["Scattered (3–4 oktas)","Aufgelockert (3–4 Achtel)"],BKN:["Broken (5–7 oktas)","Durchbrochen (5–7 Achtel)"],OVC:["Overcast (8 oktas)","Bedeckt (8 Achtel)"]};
const CAVOK=g("CAVOK","Ceiling and visibility OK: visibility 10 km or more, no cloud below 5,000 ft or sector altitude, no CB/TCU, no significant weather","Sicht 10 km oder mehr, keine Wolken unter 5000 ft bzw. Sektormindesthöhe, kein CB/TCU, kein signifikantes Wetter");
const NSC=g("NSC","No significant cloud","Keine signifikanten Wolken");
/* Eingefügte METAR und TAF entschlüsseln */
const DESC={MI:["shallow","flacher"],BC:["patches of","Schwaden:"],PR:["partial","teilweise"],DR:["low drifting","niedrig treibender"],BL:["blowing","hoch treibender"],SH:["showers of","Schauer mit"],TS:["thunderstorm with","Gewitter mit"],FZ:["freezing","gefrierender"]};
const PH={DZ:["drizzle","Sprühregen"],RA:["rain","Regen"],SN:["snow","Schnee"],SG:["snow grains","Schneegriesel"],PL:["ice pellets","Eiskörner"],GR:["hail","Hagel"],GS:["small hail","Graupel"],UP:["unknown precipitation","unbekannter Niederschlag"],IC:["ice crystals","Eiskristalle"],
BR:["mist","feuchter Dunst"],FG:["fog","Nebel"],FU:["smoke","Rauch"],VA:["volcanic ash","Vulkanasche"],DU:["widespread dust","Staub"],SA:["sand","Sand"],HZ:["haze","trockener Dunst"],PY:["spray","Gischt"],PO:["dust/sand whirls","Staub-/Sandwirbel"],SQ:["squalls","Böen (Squall)"],FC:["funnel cloud","Trichterwolke"],SS:["sandstorm","Sandsturm"],DS:["duststorm","Staubsturm"]};
const WXRE=/^(RE)?(\+|-|VC)?(MI|BC|PR|DR|BL|SH|TS|FZ)?((?:DZ|RA|SN|SG|PL|GR|GS|UP|IC|BR|FG|FU|VA|DU|SA|HZ|PY|PO|SQ|FC|SS|DS)+)?$/;
function wxDecode(tok){const m=tok.match(WXRE);if(!m||(!m[3]&&!m[4]))return null;const[,re,int,ds,phs]=m;
const ps=(phs||"").match(/../g)||[],pe=ps.map(p=>PH[p][0]).join(" and "),pd=ps.map(p=>PH[p][1]).join(" und ");
let en=(ds?DESC[ds][0]+" ":"")+pe,de=(ds?DESC[ds][1]+" ":"")+pd;if(ds=="TS"&&!ps.length){en="thunderstorm";de="Gewitter"}if(ds=="SH"&&!ps.length){en="showers";de="Schauer"}
const SP={BCFG:["Patches of fog","Nebelschwaden"],MIFG:["Shallow fog","Flacher Nebel (Bodennebel)"],PRFG:["Partial fog","Teilweise Nebel"]};if(SP[(ds||"")+(phs||"")]){[en,de]=SP[ds+phs]}
const precip=ps.some(p=>["DZ","RA","SN","SG","PL","GR","GS","UP","IC"].includes(p));
if(int=="-"){en="light "+en;de+=", leicht"}else if(int=="+"){en=(tok.includes("FC")?"well-developed ":"heavy ")+en;de+=tok.includes("FC")?", ausgeprägt":", stark"}
else if(int=="VC"){en+=" in the vicinity (8–16 km)";de+=" in der Umgebung (8–16 km)"}else if(!re&&precip){en="moderate "+en;de+=", mäßig"}
if(re){en="Recent "+en+" (since last report)";de="Kürzlich "+de+" (seit letzter Meldung)"}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);return[cap(en.trim()),cap(de.trim())]}
const SMv=s=>{const[a,b]=s.split("/");return b?(+a)/(+b):+a};
const KW=new Set(["METAR","SPECI","TAF","AMD","COR","AUTO","NSC","NCD","CLR","SKC","NSW","RMK","NIL","CNL"]);
function parseMetar(raw,name,kind="METAR"){const toks=raw.replace(/=\s*$/,"").trim().split(/\s+/),G=[],taf=kind=="TAF";let i=0,part="main",icao=0,time=0,valid=0;
const add=(t,en,de)=>G.push(g(t,en,de)),br=()=>{if(G.length&&!G[G.length-1].br&&!/^PROB/.test(G[G.length-1].g))G.push({br:1})};
const TY={METAR:["Routine aerodrome weather report","Regelmäßige Flugplatzwettermeldung"],SPECI:["Special report","Sondermeldung"],TAF:["Aerodrome forecast","Flugplatzvorhersage"]};
if(TY[toks[0]]){add(toks[0],...TY[toks[0]]);i++}else add(kind,TY[kind][0]+" (type added)",TY[kind][1]+" (Typ ergänzt)");
const dh=(d,h,mm)=>[`day ${+d} ${h}${mm!=null?":"+mm:":00"} UTC`,`${+d}. ${h}${mm!=null?":"+mm:":00"} UTC`];
for(;i<toks.length;i++){let t=toks[i],m;
if(t=="AMD"){add(t,"Amended forecast","Geänderte Vorhersage");continue}
if(taf&&(m=t.match(/^(\d{2})(\d{2})\/(\d{2})(\d{2})$/))){const a=dh(m[1],m[2]),b=dh(m[3],m[4]);
if(!valid){valid=1;add(t,`Valid from ${a[0]} to ${b[0]}`,`Gültig vom ${a[1]} bis ${b[1]}`)}else add(t,`Between ${a[0]} and ${b[0]}`,`Zwischen ${a[1]} und ${b[1]}`);continue}
if(taf&&(m=t.match(/^FM(\d{2})(\d{2})(\d{2})$/))){br();const a=dh(m[1],m[2],m[3]);add(t,`From ${a[0]}: new conditions replace the forecast`,`Ab ${a[1]}: neue Bedingungen ersetzen die Vorhersage`);continue}
if(taf&&(m=t.match(/^PROB(30|40)$/))){br();add(t,`${m[1]} % probability`,`${m[1]} % Wahrscheinlichkeit`);continue}
if(taf&&t=="BECMG"){br();add(t,"Becoming: gradual change during the period","Allmähliche Änderung im Zeitraum");continue}
if(taf&&t=="TEMPO"){br();add(t,"Temporary fluctuations, each under 1 h and less than half the period","Zeitweise Schwankungen, jeweils unter 1 h und weniger als die halbe Zeit");continue}
if(m=t.match(/^T([XN])(M?\d{2})\/(\d{2})(\d{2})Z$/)){const v=m[2][0]=="M"?-(+m[2].slice(1)):+m[2],a=dh(m[3],m[4]),x=m[1]=="X";
add(t,`${x?"Maximum":"Minimum"} temperature ${deg(v)} on ${a[0]}`,`${x?"Höchst":"Tiefst"}temperatur ${deg(v)} am ${a[1]}`);continue}
if(m=t.match(/^WS(\d{3})\/(\d{3})(\d{2,3})KT$/)){add(t,`Low-level wind shear up to ${ft(+m[1])[0]}: wind ${m[2]}° at ${+m[3]} kt`,`Windscherung in Bodennähe bis ${ft(+m[1])[1]}: Wind ${m[2]}° mit ${+m[3]} kt`);continue}
if(t=="RMK"){add(toks.slice(i).join(" "),"Remarks: national additions, not part of the ICAO code","Bemerkungen: nationale Zusätze, nicht Teil des ICAO-Codes");break}
if(!icao&&!time&&/^[A-Z][A-Z0-9]{3}$/.test(t)&&!KW.has(t)){icao=1;add(t,`${name||t} aerodrome`,`Flugplatz ${name||t}`);continue}
if(!time&&(m=t.match(/^(\d{2})(\d{2})(\d{2})Z$/))){time=1;taf?add(t,`Issued day ${+m[1]} at ${m[2]}:${m[3]} UTC`,`Ausgegeben am ${+m[1]}. um ${m[2]}:${m[3]} UTC`):add(t,`Day ${+m[1]} of the month, ${m[2]}:${m[3]} UTC`,`${+m[1]}. des Monats, ${m[2]}:${m[3]} UTC`);continue}
if(t=="AUTO"){add(t,"Fully automated observation","Vollautomatische Beobachtung");continue}
if(t=="COR"){add(t,"Corrected report","Korrigierte Meldung");continue}
if(t=="NIL"){add(t,"No report available","Keine Meldung vorhanden");continue}
if(m=t.match(/^(\d{3}|VRB|\/\/\/)(\d{2,3}|\/\/)(?:G(\d{2,3}))?(KT|MPS|KMH)$/)){const u={KT:"kt",MPS:"m/s",KMH:"km/h"}[m[4]];
if(m[1]=="000"&&+m[2]==0){add(t,"Calm","Windstille");continue}if(m[1]=="///"){add(t,"Wind not available","Wind nicht verfügbar");continue}
const dir=m[1]=="VRB"?["Variable direction","Wechselnde Richtung"]:[`From ${m[1]}°`,`Aus ${m[1]}°`];
add(t,`${dir[0]} at ${+m[2]} ${u}${m[3]?`, gusts ${+m[3]} ${u}`:""}`,`${dir[1]} mit ${+m[2]} ${u}${m[3]?`, Böen ${+m[3]} ${u}`:""}`);continue}
if(m=t.match(/^(\d{3})V(\d{3})$/)){add(t,`Direction varying between ${m[1]}° and ${m[2]}°`,`Richtung schwankt zwischen ${m[1]}° und ${m[2]}°`);continue}
if(t=="CAVOK"){G.push(CAVOK);continue}
if(part!="temp"&&(m=t.match(/^(\d{4})(N|NE|E|SE|S|SW|W|NW|NDV)?$/))){const v=+m[1],dr=m[2]&&m[2]!="NDV"?[` towards ${m[2]}`,` Richtung ${m[2]}`]:["",""];
add(t,v==9999?"Visibility 10 km or more":`${m[2]&&m[2]!="NDV"?"Minimum visibility":"Visibility"} ${v.toLocaleString("en-US")} m${dr[0]}`,v==9999?"Sicht 10 km oder mehr":`${m[2]&&m[2]!="NDV"?"Mindestsicht":"Sicht"} ${v} m${dr[1]}`);continue}
if(part!="temp"&&time&&/^\d{3}$/.test(t)){add(t,`Visibility ${+t} m (leading zero missing in the report, actually ${pad(t,4)})`,`Sicht ${+t} m (führende Null fehlt in der Meldung, richtig wäre ${pad(t,4)})`);continue}
if(/^\d$/.test(t)&&toks[i+1]&&/^\d\/\dSM$/.test(toks[i+1])){const s=+t+SMv(toks[i+1].replace("SM",""));add(t+" "+toks[i+1],`Visibility ${s} statute miles (about ${Math.round(s*1.609*10)/10} km)`,`Sicht ${String(s).replace(".",",")} Landmeilen (etwa ${String(Math.round(s*1.609*10)/10).replace(".",",")} km)`);i++;continue}
if(m=t.match(/^([PM])?(\d+(?:\/\d+)?)SM$/)){const s=SMv(m[2]),pre=m[1]=="P"?["more than ","mehr als "]:m[1]=="M"?["less than ","weniger als "]:["",""];
add(t,`Visibility ${pre[0]}${s} statute miles (about ${Math.round(s*1.609*10)/10} km)`,`Sicht ${pre[1]}${String(s).replace(".",",")} Landmeilen (etwa ${String(Math.round(s*1.609*10)/10).replace(".",",")} km)`);continue}
if(m=t.match(/^R(\d{2}[LCR]?)\/([PM])?(\d{4})(?:V([PM])?(\d{4}))?(FT)?\/?([UDN])?$/)){const u=m[6]?"ft":"m",pm=x=>x=="P"?["more than ","über "]:x=="M"?["less than ","unter "]:["",""],
tr={U:["increasing","zunehmend"],D:["decreasing","abnehmend"],N:["no change","unverändert"]}[m[7]]||["",""],a=pm(m[2]),vr=m[5]?[` varying to ${pm(m[4])[0]}${+m[5]} ${u}`,` schwankend bis ${pm(m[4])[1]}${+m[5]} ${u}`]:["",""];
add(t,`Runway visual range runway ${m[1]}: ${a[0]}${+m[3]} ${u}${vr[0]}${tr[0]?", "+tr[0]:""}`,`Pistensichtweite Piste ${m[1]}: ${a[1]}${+m[3]} ${u}${vr[1]}${tr[1]?", "+tr[1]:""}`);continue}
if(m=t.match(/^R(\d{2}[LCR]?)\/(\d{6}|CLRD(?:\d{2}|\/\/)|SNOCLO)$/)||t=="R/SNOCLO"||t=="SNOCLO"){add(t,"Runway condition group (state of the runway surface)","Pistenzustandsgruppe (Zustand der Pistenoberfläche)");continue}
if(m=t.match(/^(FEW|SCT|BKN|OVC)(\d{3}|\/\/\/)(CB|TCU|\/\/\/)?$/)){const h=m[2]=="///"?null:+m[2],te=m[3]=="CB"?[" cumulonimbus"," Cumulonimbus"]:m[3]=="TCU"?[" towering cumulus"," Towering Cumulus"]:["",""];
add(t,`${AMT[m[1]][0]}${te[0]}, base ${h==null?"unknown":ft(h)[0]+" above the aerodrome"}`,`${AMT[m[1]][1]}${te[1]}, Untergrenze ${h==null?"unbekannt":ft(h)[1]+" über Platz"}`);continue}
if(m=t.match(/^VV(\d{3}|\/\/\/)$/)){add(t,m[1]=="///"?"Sky obscured, vertical visibility not available":`Sky obscured, vertical visibility ${ft(+m[1])[0]}`,m[1]=="///"?"Himmel nicht erkennbar, Vertikalsicht nicht verfügbar":`Himmel nicht erkennbar, Vertikalsicht ${ft(+m[1])[1]}`);continue}
if(t=="NSC"){G.push(NSC);continue}if(t=="NCD"){add(t,"No cloud detected (automatic station)","Keine Wolken erkannt (automatische Station)");continue}
if(t=="SKC"||t=="CLR"){add(t,"Sky clear","Wolkenlos");continue}
if(m=t.match(/^(?:\/\/\/){1,2}(CB|TCU)$/)){const c=m[1]=="CB"?["Cumulonimbus","Cumulonimbus"]:["Towering cumulus","Towering Cumulus"];add(t,`${c[0]} detected, amount and base not available (automatic station)`,`${c[1]} erkannt, Menge und Untergrenze nicht verfügbar (automatische Station)`);continue}
if(/^\/{2,6}$/.test(t)){add(t,"Value not available (automatic station)","Wert nicht verfügbar (automatische Station)");continue}
if(m=t.match(/^(M?\d{2})\/(M?\d{2})?$/)){const T=x=>x[0]=="M"?-(+x.slice(1)):+x;
add(t,`Temperature ${deg(T(m[1]))}${m[2]?", dew point "+deg(T(m[2])):", dew point not available"}`,`Temperatur ${deg(T(m[1]))}${m[2]?", Taupunkt "+deg(T(m[2])):", Taupunkt nicht verfügbar"}`);continue}
if(m=t.match(/^Q(\d{4})$/)){add(t,`QNH ${+m[1]} hPa`,`QNH ${+m[1]} hPa`);continue}
if(m=t.match(/^A(\d{2})(\d{2})$/)){add(t,`Altimeter setting ${m[1]}.${m[2]} inHg (about ${Math.round((+m[1]+m[2]/100)*33.8639)} hPa)`,`Höhenmessereinstellung ${m[1]},${m[2]} inHg (etwa ${Math.round((+m[1]+m[2]/100)*33.8639)} hPa)`);continue}
if(t=="WS"){const rest=[];let j=i+1;while(j<toks.length&&/^(ALL|RWY|R\d{2}[LCR]?)$/.test(toks[j]))rest.push(toks[j++]);add(["WS",...rest].join(" "),"Wind shear"+(rest.length?" ("+rest.join(" ")+")":""),"Windscherung"+(rest.length?" ("+rest.join(" ")+")":""));i=j-1;continue}
if(m=t.match(/^W(M?\d{2})\/(S\d|H\d+)$/)){add(t,"Sea surface temperature and sea state","Wassertemperatur und Seegang");continue}
if(t=="NOSIG"){add(t,"No significant change expected in the next 2 hours","Keine wesentliche Änderung in den nächsten 2 Stunden");continue}
if(t=="BECMG"){part="trend";add(t,"Trend: becoming, gradual change in the next 2 h","Trend: allmähliche Änderung in den nächsten 2 h");continue}
if(t=="TEMPO"){part="trend";add(t,"Trend: temporary fluctuations in the next 2 h","Trend: zeitweise Schwankungen in den nächsten 2 h");continue}
if(m=t.match(/^(FM|TL|AT)(\d{2})(\d{2})$/)){const w={FM:["From","Ab"],TL:["Until","Bis"],AT:["At","Um"]}[m[1]];add(t,`${w[0]} ${m[2]}:${m[3]} UTC`,`${w[1]} ${m[2]}:${m[3]} UTC`);continue}
if(t=="NSW"){add(t,...WX.NSW);continue}
const w=wxDecode(t);if(w){add(t,...w);continue}
add(t,"Group not decoded automatically, check it yourself","Gruppe nicht automatisch entschlüsselt, selbst prüfen")}
return{title:kind,G}}
/* Steuerung: nur echte Meldungen, keine Einstellungen */
let MNOTE="",MSRC="",MX="",MCAT="",APT=S("apt","");try{localStorage.removeItem("dt")}catch(e){}const KIND=()=>tmode=="taf"?"TAF":"METAR";
/* Stationen (data/stations.json, tools/fetch_stations.py): Pisten aus AIP France oder von zwei Quellen bestätigt. ST[icao]={n,c,la,lo,taf,rw,src} */
let ST={},CCN={},APC=S("apc",""),APR=S("aptr",[]),APQ="",KP=0;
/* eigene Tastatur für die Suche auf Touch-Geräten (Tim, 16.12.): die iPhone-Tastatur verdeckt sonst den Bildschirm */
const TOUCH=matchMedia("(pointer:coarse)").matches,KPK=[..."1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM/","⌫"];
const STP=fetch("data/stations.json").then(r=>r.json()).then(j=>{CCN=j.cc||{};for(const r of j.st)ST[r[0]]={n:r[1],c:r[2],la:r[3],lo:r[4],taf:r[5],rw:r[6]?r[6].split(" "):[],src:r[7]||""}}).catch(e=>{});
const nmOf=ic=>{const a=AP.find(a=>a[0]==ic);return a?a[1]:ST[ic]?ST[ic].n:ic},ccOf=ic=>ST[ic]?ST[ic].c:/^ED/.test(ic)?"DE":/^LF/.test(ic)?"FR":"";
const rwEnds=ic=>[...new Set(((ST[ic]||{}).rw||[]).flatMap(r=>r.split("/")))].sort();
const fold=t=>String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();
const apOpt=ic=>{const t=ST[ic];return`<option value="${ic}" ${ic==APT?"selected":""}>${esc(nmOf(ic))} (${ic})${t&&!t.taf?" · kein TAF":""}</option>`};
const apList=()=>{if(APQ.length>=2){const q=fold(APQ),m=Object.keys(ST).filter(i=>i.includes(q)||fold(nmOf(i)+" "+ST[i].n).includes(q)).sort((a,b)=>nmOf(a).localeCompare(nmOf(b),"de")).slice(0,80);
return`<option value="">${m.length?m.length+" Treffer – bitte wählen":"Kein Treffer"}</option>${m.map(apOpt).join("")}`}
const l=APC=="*"?APR.filter(i=>ST[i]):Object.keys(ST).filter(i=>ST[i].c==APC).sort((a,b)=>nmOf(a).localeCompare(nmOf(b),"de"));
return`<option value="">Flughafen wählen …</option>${l.map(apOpt).join("")}`};
const ccList=()=>{const k=Object.keys(CCN).sort((a,b)=>(a=="FR"?-2:a=="DE"?-1:0)-(b=="FR"?-2:b=="DE"?-1:0)||CCN[a].localeCompare(CCN[b],"de"));
return`<option value="">Zufälliger Hauptflughafen</option>${APR.length?`<option value="*" ${APC=="*"?"selected":""}>Zuletzt gewählt</option>`:""}<optgroup label="Land">${k.map(c=>`<option value="${c}" ${c==APC?"selected":""}>${esc(CCN[c])}</option>`).join("")}</optgroup>`};
const aptSel=()=>{if(APT&&!APC)APC=ccOf(APT);return`<div class="apsel"><select id="apc" aria-label="Land">${ccList()}</select>${APC||APQ?`<select id="apt" aria-label="Flughafen">${apList()}</select>`:""}<input id="aps" type="search" placeholder="Suchen: Name oder ICAO" aria-label="Flughafen suchen" value="${esc(APQ)}" autocomplete="off" ${TOUCH?'readonly inputmode="none"':""}>${KP?`<div class="kp" id="kp">${KPK.map(k=>`<button data-k="${k}" ${k=="⌫"?'class="kw" aria-label="Löschen"':""}>${k}</button>`).join("")}<button data-k=" " class="kx kl">Leerzeichen</button><button data-k="C" data-c="1" class="kx">Leeren</button><button data-k="OK" class="kx">Fertig</button></div>`:""}</div>`};
const setApt=ic=>{APT=ic;P("apt",APT);APQ="";const c=ccOf(ic);if(c){APC=c;P("apc",APC)}APR=[APT,...APR.filter(i=>i!=APT)].slice(0,8);P("aptr",APR)};
const aptBind=()=>{const c=$("apc"),a=$("apt"),q=$("aps");if(!c)return;
c.onchange=()=>{APC=c.value;P("apc",APC);APQ="";if(!APC){APT="";P("apt","");train(1)}else{const w=$("tr").querySelector(".apsel");w.outerHTML=aptSel();aptBind();const n=$("apt");if(n&&!n.value)n.focus()}};
if(a)a.onchange=()=>{if(!a.value)return;setApt(a.value);train(1)};
q.oninput=()=>{APQ=q.value.trim();const w=$("tr").querySelector(".apsel"),pos=q.selectionStart;w.outerHTML=aptSel();aptBind();const n=$("aps");n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}};
const rer=()=>{$("tr").querySelector(".apsel").outerHTML=aptSel();aptBind()};
if(TOUCH)q.onclick=()=>{if(!KP){KP=1;rer()}};
const kp=$("kp");if(kp)kp.onclick=v=>{const b=v.target.closest("button");if(!b)return;const k=b.dataset.k;buzz(8);
if(k=="OK"){KP=0;rer();const n=$("apt");if(n&&APQ.length>=2)n.focus();return}APQ=k=="⌫"?APQ.slice(0,-1):b.dataset.c?"":(APQ+k).replace(/^ +/,"");rer()}};
function obsDate(raw){const m=raw.match(/\b(\d{2})(\d{2})(\d{2})Z\b/);if(!m)return null;const n=new Date();
let o=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),+m[1],+m[2],+m[3]));if(o-n>86400000)o=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()-1,+m[1],+m[2],+m[3]));return o}
const ago=o=>{const a=Math.round((Date.now()-o)/60000);return a<0||a>4320?"":` · vor ${a<120?a+" min":Math.round(a/60)+" h"}`};
/* Echte Wetterdaten, alle von aviationweather.gov: WXLIVE (eigener Cloudflare-Worker, falls eingerichtet) holt live,
   wx-data ist ein Zweig, den GitHub alle 5 min neu befüllt, data/wx.json kommt mit jedem Deploy (auch offline). Die neueste gewinnt. */
const WXLIVE="https://meteo-wx.meteo-karten.workers.dev/",WXSRC=[WXLIVE,"https://raw.githubusercontent.com/MegaSchnitzel/meteo-karten/wx-data/wx.json","data/wx.json"].filter(Boolean);
let WXD=null,WXLOAD=1,WXT=0,WXS={};
async function getWx(u){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);const r=await fetch(u,{cache:"no-store",signal:c.signal});clearTimeout(t);
if(!r.ok)return null;const j=await r.json();return j&&j.metar&&Object.keys(j.metar).length&&!isNaN(new Date(j.updated))?j:null}catch(e){return null}}
async function loadWx(){WXT=Date.now();try{if(!/^https?:/.test(location.protocol)||(window.claude&&window.claude.use))return;
const all=(await Promise.all(WXSRC.map(getWx))).filter(Boolean);if(WXD)all.push(WXD);
if(all.length){const old=WXD;WXD=all.reduce((a,b)=>new Date(b.updated)>new Date(a.updated)?b:a);
if(old&&old!=WXD)for(const k of["metar","taf"]){WXD[k]=WXD[k]||{};for(const i in old[k]||{})if(!(i in WXD[k]))WXD[k][i]=old[k][i]}}await STP}catch(e){}
finally{WXLOAD=0;if(mode=="train"&&!M)train()}}
/* Einzelne Station sofort live holen (Cloudflare-Worker ?ids=), Ergebnis in WXD übernehmen */
async function fetchSt(ic){WXS[ic]=Date.now();try{await STP;if(!/^https?:/.test(location.protocol)||(window.claude&&window.claude.use))return;
const c=new AbortController(),t=setTimeout(()=>c.abort(),8000),r=await fetch(WXLIVE+"?ids="+encodeURIComponent(ic),{cache:"no-store",signal:c.signal});clearTimeout(t);if(!r.ok)return;
const j=await r.json();if(!j||!j.metar||isNaN(new Date(j.updated)))return;WXD=WXD||{updated:j.updated,metar:{},taf:{}};WXD.metar=WXD.metar||{};WXD.taf=WXD.taf||{};
if(j.metar[ic])WXD.metar[ic]=j.metar[ic];else delete WXD.metar[ic];if(j.taf&&j.taf[ic])WXD.taf[ic]=j.taf[ic];else delete WXD.taf[ic];WXS[ic+"ok"]=Date.now()}catch(e){}}
function noWx(msg){$("tr").innerHTML=`<div class="twork">${tmode=="metar"||tmode=="taf"||tmode=="vfr"?aptSel():""}<div class="ask">${msg||(WXLOAD?"Echte Wetterdaten werden geladen …":"Gerade keine echten Wetterdaten verfügbar. Bitte Internetverbindung prüfen.")}</div><button class="wide" id="nx">Erneut versuchen</button></div>`;
$("nx").onclick=()=>{M=null;train(1)};aptBind()}
function realWx(){const k=KIND(),L=k=="METAR"?WXD.metar:(WXD.taf||{}),has=i=>k=="METAR"?!!(L[i]||[]).length:!!L[i];let ic=APT;
if(!ic){const all=AP.map(a=>a[0]).filter(has),wet=k=="METAR"?all.filter(i=>/\s(-|\+|VC)?(TS|SH|RA|SN|DZ|FG|BR|FZ)/.test(L[i][0])):[];ic=pick(wet.length&&Math.random()<.7?wet:all)}
const raw=ic&&(k=="METAR"?(L[ic]||[])[0]:L[ic]);if(!raw){M=null;return noWx(k=="TAF"&&ST[ic]&&!ST[ic].taf?`${esc(nmOf(ic))} (${ic}) gibt keine TAF heraus. Bitte METAR wählen oder einen anderen Flughafen.`:`Für ${ic?esc(nmOf(ic))+" ("+ic+")":"diesen Flughafen"} gibt es gerade keine echte ${k}.`)}
const nm=nmOf(ic);MNOTE=`Echte ${k} · ${esc(nm)} (${ic})${ago(obsDate(raw))}`;MSRC=ic;MCAT=k=="METAR"?fcPill(metCat(raw)):"";
MX=k=="METAR"?vfrStrip(ic,raw)+rwyBox(ic,raw)+FCHELP:tafTimeline(raw)+FCHELP;coded(parseMetar(raw,nm,k))}
const srcLine=()=>{if(!MSRC||!WXD)return"";const u=new Date(WXD.updated),age=Math.round((Date.now()-u)/60000),t=isNaN(u)?"":u.toLocaleString("de-DE",{day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"})+" Uhr";
return`<p class="hint" style="margin:6px 0 0">Originaltext von aviationweather.gov (NOAA), abgerufen ${t} · <a href="https://aviationweather.gov/data/${KIND().toLowerCase()}/?ids=${MSRC}" target="_blank" rel="noopener" style="color:var(--cy)">selbst prüfen</a></p>${age>60?`<p class="hint" style="margin:6px 0 0;color:var(--rd)">Achtung: Diese Daten sind ${age<180?age+" min":Math.round(age/60)+" h"} alt. Normal sind 5 bis 15 min.</p>`:""}`};
/* Entschlüsseln Schritt für Schritt */
let M=null,mi=0,mres={};
// Meldungsart (METAR, SPECI, TAF) ist keine Gruppe zum Entschlüsseln: weglassen
function coded(msg){const G=msg.G.slice();if(G[0]&&/^(METAR|SPECI|TAF)$/.test(G[0].g))G.shift();M={...msg,G};mi=0;mres={};drawCoded()}
function drawCoded(){const G=M.G,items=G.map((x,i)=>x.br?`<span class="br"></span>`:`<button data-i="${i}" class="${i==mi?"cur":""}">${esc(x.g)}</button>`).join(""),x=G[mi];
/* direkt aufgelöst (Tim, 16.12.): kein Auflösen-Knopf, kein Gewusst/Nicht gewusst. Gruppe antippen zeigt sie oben groß, darunter alle Gruppen */
$("tr").innerHTML=`<div class="twork">${aptSel()}${MNOTE?`<p class="n"><span style="color:var(--gr)">${MNOTE}</span>${MCAT}</p>`:""}<p class="n"><span>${M.title} entschlüsselt</span><span>Gruppe antippen</span></p><div class="msg" id="mg">${items}=</div>
<button class="wide" id="nx" style="margin-top:10px">${APT?"Aktualisieren":"Nächste Meldung"}</button><div id="tb"><table>${G.map((y,i)=>y.br?"":`<tr data-i="${i}" class="${i==mi?"cur":""}"><td>${esc(y.g)}</td><td>${esc(y.en)}<small>${esc(y.de)}</small></td></tr>`).join("")}</table></div>${MX}${srcLine()}</div>`;tlBind();vxBind();
const pickG=i=>{mi=i;
$("mg").querySelectorAll("button").forEach(b=>b.classList.toggle("cur",+b.dataset.i==i));$("tb").querySelectorAll("tr").forEach(r=>r.classList.toggle("cur",+r.dataset.i==i))};
$("mg").onclick=v=>{const b=v.target.closest("button");if(b){pickG(+b.dataset.i);const r=$("tb").querySelector("tr.cur");if(r)r.scrollIntoView({block:"nearest",behavior:"smooth"})}};$("tb").onclick=v=>{const r=v.target.closest("tr");if(r)pickG(+r.dataset.i)};
$("nx").onclick=()=>{train(!!APT)};aptBind()}
/* ===== Flugwetter-Kategorie (VFR/MVFR/IFR/LIFR) =====
   Einteilung wie bei aviationweather.gov (NOAA/FAA, https://aviationweather.gov/gfa/help/):
   LIFR: Wolkenuntergrenze unter 500 ft und/oder Sicht unter 1 SM; IFR: 500 bis unter 1000 ft und/oder 1 bis unter 3 SM;
   MVFR: 1000 bis 3000 ft und/oder 3 bis 5 SM; VFR: über 3000 ft und über 5 SM. Untergrenze = tiefste BKN-, OVC- oder VV-Schicht.
   US-Einteilung, nicht die VFR-Mindestwerte nach EASA/SERA. */
const SM_M=1609.344,FC=["VFR","MVFR","IFR","LIFR"];
const FCT={VFR:["Visual flight rules","Sichtflugwetter"],MVFR:["Marginal VFR","Eingeschränktes Sichtflugwetter"],IFR:["Instrument flight rules","Instrumentenflugwetter"],LIFR:["Low IFR","Sehr schlechtes Instrumentenflugwetter"]};
function tokKind(t){if(t=="CAVOK")return"cav";if(/^(\d{3}|VRB|\/\/\/)(\d{2,3}|\/\/)(G\d{2,3})?(KT|MPS|KMH)$/.test(t))return"wind";
if(/^\d{4}(NDV)?$/.test(t)||/^[PM]?\d+(\/\d+)?SM$/.test(t))return"vis";if(/^(FEW|SCT|BKN|OVC)(\d{3}|\/\/\/)|^VV(\d{3}|\/\/\/)$|^(NSC|SKC|CLR|NCD)$/.test(t))return"cld";
if(t=="NSW"||wxDecode(t))return"wx";return""}
/* Sicht in m und Wolkenuntergrenze in ft aus einer Liste von Gruppen. ceil: Infinity = keine Untergrenze, undefined = unbekannt */
function cond(toks){let vis=null,ceil,i=0;for(;i<toks.length;i++){const t=toks[i];let m;
if(t=="CAVOK"){vis=10000;ceil=Infinity;continue}
if(vis==null&&(m=t.match(/^(\d{4})(NDV)?$/))){vis=+m[1]==9999?10000:+m[1];continue}
if(vis==null&&/^\d$/.test(t)&&/^\d\/\dSM$/.test(toks[i+1]||"")){vis=(+t+SMv(toks[i+1].replace("SM","")))*SM_M;i++;continue}
if(vis==null&&(m=t.match(/^([PM])?(\d+(?:\/\d+)?)SM$/))){vis=SMv(m[2])*SM_M+(m[1]=="P"?1:m[1]=="M"?-1:0);continue}
if(m=t.match(/^(BKN|OVC)(\d{3})/)||t.match(/^(VV)(\d{3})$/)){ceil=Math.min(ceil==null?Infinity:ceil,+m[2]*100);continue}
if(/^(FEW|SCT)\d{3}|^(NSC|SKC|CLR|NCD)$/.test(t)&&ceil==null)ceil=Infinity}
return{vis,ceil}}
function fcat(c){if(!c)return null;const v=c.vis,h=c.ceil,cv=v==null?-1:v<SM_M?3:v<3*SM_M?2:v<=5*SM_M+1?1:0,ch=h==null?-1:h<500?3:h<1000?2:h<=3000?1:0;
if(cv<0&&ch<0)return null;if(cv<0||ch<0){const k=Math.max(cv,ch);return k>0?FC[k]:null}return FC[Math.max(cv,ch)]}
const mainToks=raw=>{const T=raw.replace(/=\s*$/,"").trim().split(/\s+/),o=[];for(const t of T){if(/^(TEMPO|BECMG|NOSIG|RMK)$/.test(t))break;o.push(t)}return o};
const metCat=raw=>fcat(cond(mainToks(raw)));
const fcPill=(c,big)=>c?`<span class="fc fc-${c}${big?" big":""}" title="${FCT[c][0]} · ${FCT[c][1]}">${c}</span>`:`<span class="fc" title="Keine Angabe möglich">n/a</span>`;
const FCHELP=`<details class="box fch"><summary>VFR · MVFR · IFR · LIFR: what does the colour mean? <small>Was bedeutet die Farbe?</small></summary>
<table><tr><td>${fcPill("VFR")}</td><td>Ceiling above 3,000 ft and visibility above 5 SM (8 km)<small>Wolkenuntergrenze über 3000 ft und Sicht über 8 km</small></td></tr>
<tr><td>${fcPill("MVFR")}</td><td>Ceiling 1,000–3,000 ft and/or visibility 3–5 SM (4,8–8 km)<small>Untergrenze 1000–3000 ft und/oder Sicht 4,8–8 km</small></td></tr>
<tr><td>${fcPill("IFR")}</td><td>Ceiling 500 to below 1,000 ft and/or visibility 1 to below 3 SM (1,6–4,8 km)<small>Untergrenze 500–999 ft und/oder Sicht 1,6–4,8 km</small></td></tr>
<tr><td>${fcPill("LIFR")}</td><td>Ceiling below 500 ft and/or visibility below 1 SM (1,6 km)<small>Untergrenze unter 500 ft und/oder Sicht unter 1,6 km</small></td></tr></table>
<p class="hint" style="margin:8px 0 0">Ceiling = lowest BKN, OVC or VV layer. US classification used by aviationweather.gov, not the EASA VFR minima. <small>Untergrenze = tiefste Schicht mit BKN, OVC oder VV. Das ist die US-Einteilung von aviationweather.gov, nicht die VFR-Mindestwerte nach EASA (SERA). Quelle: <a href="https://aviationweather.gov/gfa/help/" target="_blank" rel="noopener" style="color:var(--cy)">aviationweather.gov</a></small></p></details>`;
/* ===== Wind auf der Piste ===== Gegenwind = Wind × cos(Winkel), Seitenwind = Wind × sin(Winkel).
   Pistenrichtung = Pistennummer × 10° (missweisend), METAR-Wind ist rechtweisend: in DE/FR nur wenige Grad Unterschied, darum „etwa“. */
function metWind(raw){for(const t of mainToks(raw)){const m=t.match(/^(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT$/);if(m)return{t,dir:m[1]=="VRB"?null:+m[1],spd:+m[2],gust:m[3]?+m[3]:0}}return null}
function rwyComp(w,rw){const hd=+rw.slice(0,2)*10,a=((w.dir-hd)%360+540)%360-180,r=a*Math.PI/180;return{hd,a,head:Math.round(w.spd*Math.cos(r)),cross:Math.round(Math.abs(w.spd*Math.sin(r))),side:a>0?["right","rechts"]:["left","links"]}}
function rwyBox(ic,raw){const ends=rwEnds(ic),w=metWind(raw);if(!ends.length||!w)return"";
if(w.dir==null||w.spd==0)return`<div class="box rw"><p>Runway wind <small>Wind auf der Piste: ${w.spd==0?"Windstille":"wechselnde Richtung, keine Zerlegung möglich"}</small></p></div>`;
const rws=ends;
return`<div class="box rw"><p>Runway wind for ${esc(w.t)} <small>Wind auf der Piste (etwa, Pistenrichtung = Nummer × 10°; Pisten laut ${(ST[ic]||{}).src=="aip"?"AIP France":"aviationweather.gov und OurAirports"})</small></p><table>${rws.map(r=>{const c=rwyComp(w,r);
return`<tr><td>RWY ${r}</td><td><span class="${c.head<0?"no":"ok"}">${c.head<0?"Tailwind "+(-c.head):"Headwind "+c.head} kt</span> · Crosswind ${c.cross} kt ${c.cross?"from the "+c.side[0]:""}<small>${c.head<0?"Rückenwind "+(-c.head):"Gegenwind "+c.head} kt · Seitenwind ${c.cross} kt${c.cross?" von "+c.side[1]:""}</small></td></tr>`}).join("")}</table>
<p class="hint" style="margin:8px 0 0">Headwind = wind × cos(angle), crosswind = wind × sin(angle)${w.gust?`. With gusts ${w.gust} kt the values can be higher`:""}. <small>Gegenwind = Wind × cos(Winkel), Seitenwind = Wind × sin(Winkel)${w.gust?`. Mit Böen ${w.gust} kt entsprechend mehr`:""}.</small></p></div>`}
/* ===== TAF als Zeitleiste ===== */
function tafTime(raw){const ref=obsDate(raw)||new Date();
return(d,h,mm=0)=>{let o=Date.UTC(ref.getUTCFullYear(),ref.getUTCMonth(),+d,+h,+mm);if(o<ref-15*86400000)o=Date.UTC(ref.getUTCFullYear(),ref.getUTCMonth()+1,+d,+h,+mm);return o}}
function tafParse(raw){const T=raw.replace(/=\s*$/,"").trim().split(/\s+/),at=tafTime(raw),vi=T.findIndex(t=>/^\d{4}\/\d{4}$/.test(t));if(vi<0)return null;
const per=t=>{const m=t.match(/^(\d{2})(\d{2})\/(\d{2})(\d{2})$/);return m?[at(m[1],m[2]),at(m[3],m[4])]:null};
const[a,b]=per(T[vi]),S=[{type:"BASE",from:a,to:b,toks:[]}];let cur=S[0],prob="";
for(let i=vi+1;i<T.length;i++){const t=T[i];let m;if(t=="RMK")break;if(/^T[XN]M?\d{2}\/\d{4}Z$/.test(t))continue;
if(m=t.match(/^FM(\d{2})(\d{2})(\d{2})$/)){const f=at(m[1],m[2],m[3]);cur={type:"FM",from:f,to:b,toks:[],code:t};S.push(cur);prob="";continue}
if(m=t.match(/^PROB(30|40)$/)){prob=t;if(T[i+1]!="TEMPO"&&per(T[i+1]||"")){const p=per(T[++i]);cur={type:t,from:p[0],to:p[1],toks:[],code:t+" "+T[i]};S.push(cur);prob=""}continue}
if((t=="BECMG"||t=="TEMPO")&&per(T[i+1]||"")){const p=per(T[++i]);cur={type:(prob?prob+" ":"")+t,from:p[0],to:p[1],toks:[],code:(prob?prob+" ":"")+t+" "+T[i]};S.push(cur);prob="";continue}
cur.toks.push(t)}
/* Hauptzustand: Grundvorhersage, FM ersetzt alles, BECMG gilt ab Ende des Zeitraums */
const kinds=["wind","vis","wx","cld"],apply=(st,toks)=>{const n={...st},by={};toks.forEach(t=>{const k=tokKind(t);if(k)(by[k]=by[k]||[]).push(t)});
if(by.cav){n.vis=["CAVOK"];n.cld=[];n.wx=[]}kinds.forEach(k=>{if(by[k])n[k]=by[k]});return n},flat=st=>kinds.flatMap(k=>st[k]||[]);
const ev=S.filter(s=>s.type=="FM"||s.type=="BECMG").map(s=>({t:s.type=="FM"?s.from:s.to,s})).sort((x,y)=>x.t-y.t);
let st=apply({},S[0].toks),t0=a;const base=[],state=[{t:a,st}];
for(const e of ev){if(e.t>t0&&e.t<=b){base.push({from:t0,to:e.t,st});t0=e.t}st=e.s.type=="FM"?apply({},e.s.toks):apply(st,e.s.toks);state.push({t:e.t,st})}
if(t0<b)base.push({from:t0,to:b,st});
const stAt=t=>{let r=state[0].st;for(const x of state)if(x.t<=t)r=x.st;return r};
return{from:a,to:b,base:base.map(x=>({...x,toks:flat(x.st),cat:fcat(cond(flat(x.st)))})),
chg:S.filter(s=>s.type!="BASE"&&s.type!="FM").map(s=>{const full=flat(apply(stAt(s.from),s.toks));return{...s,full,cat:fcat(cond(full))}})}}
const utcH=t=>{const d=new Date(t);return`${d.getUTCDate()}. ${pad(d.getUTCHours(),2)}:${pad(d.getUTCMinutes(),2)}`};
let TL=null;
function tafTimeline(raw){const P=tafParse(raw);TL=P;if(!P||P.to<=P.from)return"";const span=P.to-P.from,x=t=>Math.max(0,Math.min(100,100*(t-P.from)/span));
const rows=[{lab:"Main",sub:"Hauptzustand",bars:P.base.map((s,i)=>({...s,k:"b"+i}))}];
P.chg.forEach((s,i)=>{const lab=s.type;let r=rows.find(r=>r.lab==lab&&r.bars.every(o=>o.to<=s.from||o.from>=s.to));if(!r){r={lab,sub:{BECMG:"allmählich",TEMPO:"zeitweise"}[lab]||(/PROB/.test(lab)?"Wahrscheinl.":""),bars:[]};rows.push(r)}r.bars.push({...s,k:"c"+i})});
const step=span/3600000>30?6:3,ticks=[];for(let t=Math.ceil(P.from/3600000/step)*step*3600000;t<=P.to;t+=step*3600000)ticks.push(t);
const now=Date.now(),nowx=now>P.from&&now<P.to?`<i class="now" style="left:${x(now)}%"></i>`:"";
return`<div class="tl" id="tl"><p class="n" style="margin:0 0 6px"><span>Timeline (UTC) <small style="display:inline;font-size:12px">Zeitleiste, tippe auf einen Balken</small></span></p>
${rows.map(r=>`<div class="tr"><span class="tlab">${esc(r.lab)}<small>${r.sub}</small></span><div class="trk">${nowx}${r.bars.map(s=>`<button class="bar fc-${s.cat||"na"}${r.lab=="Main"?"":" chg"}" data-k="${s.k}" style="left:${x(s.from)}%;width:${Math.max(1.5,x(s.to)-x(s.from))}%" title="${esc(s.toks.join(" "))}">${esc(s.toks.join(" ")||"–")}</button>`).join("")}</div></div>`).join("")}
<div class="tr"><span class="tlab"></span><div class="trk ax">${ticks.map(t=>`<span style="left:${x(t)}%">${pad(new Date(t).getUTCHours(),2)}</span>`).join("")}</div></div>
<div id="tld" class="hint">${now>P.from&&now<P.to?"Pink line = now. ":""}Colours: flight category of the conditions in each bar. <small style="display:inline">${now>P.from&&now<P.to?"Pinke Linie = jetzt. ":""}Farbe = Flugwetter-Kategorie (siehe unten).</small></div></div>`}
function tlBind(){const e=$("tl");if(!e||!TL)return;e.onclick=v=>{const b=v.target.closest(".bar");if(!b)return;const k=b.dataset.k,s=k[0]=="b"?TL.base[+k.slice(1)]:TL.chg[+k.slice(1)];
const what=k[0]=="b"?["Main forecast (without TEMPO/PROB)","Hauptvorhersage (ohne TEMPO/PROB)"]:/BECMG/.test(s.type)?["Gradual change, valid after the period","Allmähliche Änderung, gilt nach dem Zeitraum weiter"]:/TEMPO/.test(s.type)?["Temporary, each under 1 h, less than half the period","Zeitweise, jeweils unter 1 h und weniger als die halbe Zeit"]:["Probability of the conditions","Wahrscheinlichkeit dieser Bedingungen"];
$("tld").innerHTML=`<b style="color:var(--mg)">${esc(s.code||"")}</b> ${utcH(s.from)} – ${utcH(s.to)} UTC · ${fcPill(s.cat)}<br>${esc(s.toks.join(" ")||"–")}<br>${esc(what[0])}<small>${esc(what[1])}</small>`}}
/* ===== VFR-Check nach Luftraum („Kann ich fliegen?“) =====
   Quellen: SERA.5001 Tabelle S5-1, SERA.5005 (b) Kontrollzone, (c) Nacht, (f) Mindesthöhe, SERA.5010 (c) Special VFR
   (VO (EU) 923/2012, EUR-Lex, konsolidiert 01.05.2025); AIP VFR Deutschland ENR 1-3 (DFS); AIP France ENR 1.2 (SIA, AIRAC 12/26).
   Annahmen der App: Flugzeug (kein Hubschrauber) mit höchstens 140 kt IAS, Flug in Platznähe, Mindesthöhe 500 ft über Grund. */
// Sonnenhöhe in Grad (Näherung, genau auf wenige Minuten). Nacht = Sonne tiefer als 6° unter dem Horizont (Ende/Beginn der bürgerlichen Dämmerung)
function sunEl(t,lat,lon){const r=Math.PI/180,n=(t-946728000000)/864e5,L=(280.46+.9856474*n)%360,g=(357.528+.9856003*n)*r,lam=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,eps=(23.439-4e-7*n)*r;
const ra=Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam)),dec=Math.asin(Math.sin(eps)*Math.sin(lam)),H=((280.46061837+360.98564736629*n+lon)*r-ra);
return Math.asin(Math.sin(lat*r)*Math.sin(dec)+Math.cos(lat*r)*Math.cos(dec)*Math.cos(H))/r}
const isNight=(t,ic)=>{const p=ST[ic];return p?sunEl(t,p.la,p.lo)<-6:null};
function nightSwitch(t,ic){const n=isNight(t,ic);if(n==null)return null;for(let x=t+3e5;x<t+864e5;x+=3e5)if(isNight(x,ic)!=n)return x;return null}
// Sicht, Hauptwolkenuntergrenze (BKN/OVC/VV), tiefste Wolke überhaupt, Gewitter/CB
function vfrCond(toks){const c=cond(toks);let low;
for(const t of toks){let m;if(m=t.match(/^(FEW|SCT|BKN|OVC)(\d{3})/)||t.match(/^(VV)(\d{3})$/))low=Math.min(low==null?Infinity:low,+m[2]*100);
else if(/^(CAVOK|NSC|SKC|CLR|NCD)$/.test(t)&&low==null)low=Infinity}
return{vis:c.vis,ceil:c.ceil,low,cb:toks.some(t=>/^(FEW|SCT|BKN|OVC)\d{3}(CB|TCU)$/.test(t)),ts:toks.some(t=>/TS/.test(t)&&!!wxDecode(t))}}
const vKm=m=>m>=10000?"10 km+":m>=5000?(Math.round(m/100)/10+" km").replace(".",","):Math.round(m)+" m",vFt=f=>f==Infinity?"none":f+" ft";
const VROWS=[["ctr","CTR · take-off/landing","Kontrollzone · Start/Landung","CTR"],["cde","C · D · E · higher G","C · D · E · G über 1000 ft GND","C·D·E"],["g","G low","G bis 1000 ft GND/3000 ft MSL","G low"]];
// Bewertung je Luftraum: ok | sv (nur Special VFR) | no | na (Angabe fehlt)
function vfrEval(c,night){const R={},why=(k,en,de)=>R[k].w.push([en,de]),un=c.vis==null;
VROWS.forEach(r=>R[r[0]]={st:"ok",w:[]});const bad=k=>{if(R[k].st!="na")R[k].st="no"};
// Kontrollzone: Bodensicht 5 km und Hauptwolkenuntergrenze 1500 ft (SERA.5005 b)
if(un||c.ceil===undefined)R.ctr.st="na";else{if(c.vis<5000){bad("ctr");why("ctr",`Visibility ${vKm(c.vis)} < 5 km`,`Sicht ${vKm(c.vis)} < 5 km`)}
if(c.ceil<1500){bad("ctr");why("ctr",`Ceiling ${c.ceil} ft < 1,500 ft`,`Hauptwolkenuntergrenze ${c.ceil} ft < 1500 ft`)}
if(R.ctr.st=="no"&&!night&&c.vis>=1500&&c.ceil>=600){R.ctr.st="sv";why("ctr","Only with ATC clearance (Special VFR, day: min. 1,500 m and 600 ft)","Nur mit Freigabe (Special VFR, bei Tag: mind. 1500 m und 600 ft)")}}
// C, D, E (und G oberhalb 1000 ft GND/3000 ft MSL): 5 km, 1000 ft unter den Wolken + 500 ft Mindesthöhe = Wolken ab 1500 ft
if(un||c.low===undefined)R.cde.st="na";else{if(c.vis<5000){bad("cde");why("cde",`Visibility ${vKm(c.vis)} < 5 km`,`Sicht ${vKm(c.vis)} < 5 km`)}
if(c.low<1500){bad("cde");why("cde",`Clouds at ${c.low} ft: 1,000 ft below cloud + 500 ft min. height needs 1,500 ft`,`Wolken ab ${c.low} ft: 1000 ft Abstand nach unten + 500 ft Mindesthöhe braucht 1500 ft`)}
if(night&&c.ceil<1500){bad("cde");why("cde",`Night: ceiling ${c.ceil} ft < 1,500 ft`,`Nacht: Hauptwolkenuntergrenze ${c.ceil} ft < 1500 ft`)}}
// G tief: Tag 1500 m (bis 140 kt IAS), frei von Wolken, Erdsicht. Nacht: 5 km und Hauptwolkenuntergrenze 1500 ft (SERA.5005 c)
if(un||c.low===undefined)R.g.st="na";else{const mv=night?5000:1500;
if(c.vis<mv){bad("g");why("g",`Visibility ${vKm(c.vis)} < ${vKm(mv)}`+(night?" (night)":""),`Sicht ${vKm(c.vis)} < ${vKm(mv)}`+(night?" (Nacht)":""))}
if(c.low<=500){bad("g");why("g",`Clouds at ${c.low} ft: no room above the 500 ft minimum height`,`Wolken ab ${c.low} ft: kein Platz über der Mindesthöhe 500 ft`)}
if(night&&c.ceil<1500){bad("g");why("g",`Night: ceiling ${c.ceil} ft < 1,500 ft`,`Nacht: Hauptwolkenuntergrenze ${c.ceil} ft < 1500 ft`)}}
VROWS.forEach(r=>{if(R[r[0]].st=="na")why(r[0],"Report gives no visibility or cloud information","Meldung ohne Angabe zu Sicht oder Wolken")});
return R}
const VSYM={ok:"✓",no:"✕",sv:"S",tp:"~",na:"?"};
const vCell=(st,k)=>`<button class="vc v-${st}" data-k="${k}" aria-label="${{ok:"VFR",no:"kein VFR",sv:"nur Special VFR",tp:"zeitweise kein VFR",na:"keine Angabe"}[st]}">${VSYM[st]}</button>`;
// TAF zu einer Stunde: Hauptzustand + zeitweise Änderungen (TEMPO, PROB, BECMG während der Umstellung)
function tafAt(P,t,ic){const b=P.base.find(s=>s.from<=t&&t<s.to);if(!b)return null;const night=isNight(t+18e5,ic),c=vfrCond(b.toks),R=vfrEval(c,night),
ch=P.chg.filter(s=>s.from<t+36e5&&s.to>t).map(s=>({s,R:vfrEval(vfrCond(s.full),night),c:vfrCond(s.full)}));
const st={};VROWS.forEach(([k])=>{const v=R[k].st;st[k]=v=="ok"&&ch.some(x=>x.R[k].st!="ok"&&x.R[k].st!="na")?"tp":v});return{t,night,c,R,ch,st,toks:b.toks}}
let VX=null;
function vfrView(){const L=WXD.metar||{},has=i=>!!(L[i]||[]).length;let ic=APT;if(!ic||!has(ic)){const all=AP.map(a=>a[0]).filter(has);if(!APT)ic=pick(all)}
const raw=ic&&(L[ic]||[])[0];if(!raw)return noWx(`Für ${ic?esc(nmOf(ic))+" ("+ic+")":"diesen Flughafen"} gibt es gerade keine echte METAR.`);
const nm=nmOf(ic),de=ccOf(ic),now=Date.now(),ob=obsDate(raw)||new Date(),night=isNight(now,ic),cN=vfrCond(mainToks(raw)),RN=vfrEval(cN,night);
const cols=[{lab:"Now",sub:"METAR",st:Object.fromEntries(VROWS.map(([k])=>[k,RN[k].st])),R:RN,c:cN,night,toks:mainToks(raw).slice(1),ch:[]}];
const traw=(WXD.taf||{})[ic],P=traw&&tafParse(traw);
if(P){const h0=Math.floor(now/36e5)*36e5;for(let i=1;cols.length<7&&i<30;i++){const x=tafAt(P,h0+i*36e5,ic);if(x)cols.push({...x,lab:pad(new Date(x.t).getUTCHours(),2)+"Z",sub:"TAF"})}}
VX={cols,ic};MSRC=ic;const sw=nightSwitch(now,ic),swt=sw?pad(new Date(sw).getUTCHours(),2)+":"+pad(new Date(sw).getUTCMinutes(),2)+" UTC":"";
const head=RN.ctr.st=="ok"?["go","VFR GO","Start und Landung nach Sichtflugregeln möglich"]:RN.ctr.st=="sv"?["sv","SPECIAL VFR ONLY","Nur mit Freigabe (Special VFR)"]:RN.ctr.st=="no"?["no","VFR NO-GO","Kein Start und keine Landung nach Sichtflugregeln"]:["na","NO DATA","Die Meldung reicht für die Prüfung nicht aus"];
const route=VROWS.slice(1).map(r=>`<span class="v-${RN[r[0]].st}">${VSYM[RN[r[0]].st]} ${esc(r[3])}</span>`).join(" ");
$("tr").innerHTML=`<div class="twork">${aptSel()}
<div class="vhead v-${head[0]}"><div><b>${head[1]}</b><small>${head[2]}${night&&head[0]!="no"?". Nachtflug: Nachtflugberechtigung nötig, strengere Mindestwerte":""}</small></div><div class="vmeta">${esc(nm)} (${ic})<small>${night?"☾ Night":"☀ Day"}${swt?` · ${night?"day from":"night from"} ${swt}`:""}<br>${night?"Nacht":"Tag"}${swt?` · ${night?"Tag ab":"Nacht ab"} ${swt}`:""}</small></div></div>
<p class="n" style="margin-top:8px"><span>En route <small style="display:inline;font-size:13px">unterwegs</small> ${route}</span></p>
${cN.ts||cN.cb?`<p class="vwarn">Thunderstorm/CB reported: keep well clear. <small>Gewitter oder CB gemeldet: großen Abstand halten.</small></p>`:""}
<div class="vx"><table><tr><th></th>${cols.map((c,i)=>`<th class="${i?"":"vnow"}">${c.lab}<small>${c.night?"☾":c.sub}</small></th>`).join("")}</tr>
${VROWS.map(([k,en,dg])=>`<tr><td>${esc(en)}<small>${esc(dg)}</small></td>${cols.map((c,i)=>`<td>${vCell(c.st[k],i)}</td>`).join("")}</tr>`).join("")}</table>
<p class="hint" style="margin:6px 0 0">✓ VFR · ✕ no VFR · S Special VFR only · ~ temporarily below (TEMPO/PROB/BECMG) · ? no data. Tap a cell. <small>✓ VFR möglich · ✕ nicht möglich · S nur Special VFR · ~ zeitweise darunter · ? keine Angabe. Tippe auf ein Feld.</small></p></div>
<div id="vxd" class="box"></div>${vfrHelp(de)}${srcLine()}</div>`;
aptBind();vxDetail(0);$("tr").querySelector(".vx").onclick=v=>{const b=v.target.closest(".vc");if(b)vxDetail(+b.dataset.k)}}
function vxDetail(i){const c=VX.cols[i],e=$("vxd");if(!c||!e)return;e.parentNode.querySelectorAll(".vc").forEach(b=>b.classList.toggle("sel",+b.dataset.k==i));
const C=c.c,fx=`Visibility ${C.vis==null?"?":vKm(C.vis)} · ceiling ${C.ceil===undefined?"?":vFt(C.ceil)} · lowest cloud ${C.low===undefined?"?":vFt(C.low)}`,
fd=`Sicht ${C.vis==null?"?":vKm(C.vis)} · Hauptwolkenuntergrenze ${C.ceil===undefined?"?":C.ceil==Infinity?"keine":C.ceil+" ft"} · tiefste Wolke ${C.low===undefined?"?":C.low==Infinity?"keine":C.low+" ft"}`;
e.innerHTML=`<p><b style="color:var(--mg)">${i?esc(c.lab)+" · TAF":"Now · METAR"}</b> ${esc((c.toks||[]).join(" "))}</p><p class="hint" style="margin:0 0 8px">${fx}<small>${fd}${c.night?" · Nacht: strengere Regeln":""}</small></p>
${VROWS.map(([k,en,dg])=>{const w=c.R[k].w;return`<div class="vr"><span class="vc v-${c.st[k]}">${VSYM[c.st[k]]}</span><div><b>${esc(en)}</b>${w.length?w.map(x=>`<br>${esc(x[0])}<small>${esc(x[1])}</small>`).join(""):`<small>Minima met · Mindestwerte erfüllt</small>`}</div></div>`}).join("")}
${(c.ch||[]).map(x=>{const bad=VROWS.filter(([k])=>x.R[k].st!="ok"&&x.R[k].st!="na");return`<p class="hint" style="margin:8px 0 0"><b style="color:var(--am)">${esc(x.s.code||x.s.type)}</b> ${esc(x.s.toks.join(" "))}${bad.length?` → ${bad.map(r=>esc(r[3])).join(", ")}: ${bad.map(r=>esc(x.R[r[0]].w.map(w=>w[0]).join("; "))).join(" / ")}<small>${bad.map(r=>esc(x.R[r[0]].w.map(w=>w[1]).join("; "))).join(" / ")}</small>`:""}</p>`}).join("")}`}
const vfrHelp=cc=>{const de=cc=="DE",fr=cc=="FR";return`<details class="box"><summary>VFR minima and sources <small style="display:inline;font-size:13px">Mindestwerte und Quellen</small></summary><table>
<tr><td>CTR</td><td>Ground visibility 5 km and ceiling 1,500 ft (SERA.5005 b). Special VFR by day: 1,500 m and 600 ft (SERA.5010 c)<small>Bodensicht 5 km und Hauptwolkenuntergrenze 1500 ft. Special VFR nur bei Tag: 1500 m und 600 ft</small></td></tr>
<tr><td>C D E</td><td>5 km below FL 100 (8 km above), 1,500 m horizontal and 1,000 ft vertical from cloud. Same in G above 3,000 ft MSL / 1,000 ft GND (SERA.5001)<small>5 km unter FL 100 (darüber 8 km), Wolkenabstand 1500 m waagrecht und 1000 ft senkrecht. Gilt auch in G über 3000 ft MSL bzw. 1000 ft GND</small></td></tr>
<tr><td>G</td><td>At or below 3,000 ft MSL / 1,000 ft GND: clear of cloud, surface in sight, 1,500 m at 140 kt IAS or less (otherwise 5 km). ${de?"AIP VFR Germany ENR 1-3":fr?"AIP France ENR 1.2":"Other countries: check that country's AIP (not checked by the app)"}<small>Bis 3000 ft MSL bzw. 1000 ft GND: frei von Wolken, Erdsicht, Flugsicht 1500 m bei höchstens 140 kt (sonst 5 km). ${de?"Deutschland: gleiche Werte für Flugzeuge":fr?"Frankreich: gleiche Werte für Flugzeuge; Hubschrauber bis 50 kt sogar 800 m":"Andere Länder: Abweichungen bitte im AIP des Landes prüfen, die App prüft sie nicht"}</small></td></tr>
<tr><td>Night</td><td>Ceiling at least 1,500 ft, no reduced visibility (5 km), continuous sight of the surface (SERA.5005 c). Night = end to start of civil twilight; night rating required (FCL.810)<small>Nacht: Hauptwolkenuntergrenze mind. 1500 ft, keine verringerte Sicht (5 km), ständige Erdsicht. Nachtflugberechtigung nötig${!fr?"":". Frankreich: außerhalb der Platznähe mind. 1500 ft über dem höchsten Hindernis (8 km)"}</small></td></tr></table>
<p class="hint" style="margin:8px 0 0">How the app checks: aeroplane at 140 kt or less near the airport, minimum height 500 ft above ground (SERA.5005 f; 1,000 ft over towns). So C/D/E needs clouds at 1,500 ft or higher, G needs clouds above 500 ft. METAR visibility is ground visibility at the airport; flight visibility, terrain and the 1,500 m horizontal cloud distance can't be checked from a report.
<small>So prüft die App: Flugzeug mit höchstens 140 kt in Platznähe, Mindesthöhe 500 ft über Grund (über Städten 1000 ft). Darum brauchen C/D/E Wolken ab 1500 ft und G Wolken über 500 ft. Die Sicht im METAR ist die Bodensicht am Flughafen; Flugsicht, Gelände und 1500 m waagrechter Wolkenabstand lassen sich aus der Meldung nicht prüfen.</small></p>
<p class="hint" style="margin:8px 0 0">Sources: SERA = Regulation (EU) 923/2012 (EUR-Lex, consolidated 1 May 2025); ${de?"AIP VFR Germany ENR 1-3 (DFS)":fr?"AIP France ENR 1.2 (SIA, AIRAC 12/26)":"national AIP of the country (not included)"}.</p></details>
<p class="vwarn">Training aid, not a flight decision. Always use the official briefing, NOTAM and the airspace chart. <small>Lernhilfe, keine Flugentscheidung. Immer das amtliche Briefing, NOTAM und die Luftraumkarte nutzen.</small></p>`}
// Kurzanzeige im METAR-Training
function vfrStrip(ic,raw){const c=vfrCond(mainToks(raw)),R=vfrEval(c,isNight(Date.now(),ic));
return`<button class="box vxs" id="vxgo"><span>VFR now <small style="display:inline;font-size:12px">jetzt</small></span>${VROWS.map(r=>`<span class="v-${R[r[0]].st}">${VSYM[R[r[0]].st]} ${esc(r[3])}</span>`).join("")}<span class="vgo">›</span></button>`}
const vxBind=()=>{const g=$("vxgo");if(g)g.onclick=()=>{tmode="vfr";train()}};
/* ===== Fehlerliste: im Training nicht gewusste Gruppen ===== */
let ERR=S("err",{}),TS=S("ts",{});
const errAdd=x=>{if(!x||!x.g||x.br)return;const e=ERR[x.g]||{en:x.en,de:x.de,n:0,s:0};e.n++;e.s=0;e.t=Date.now();ERR[x.g]=e;
const ks=Object.keys(ERR);if(ks.length>150)ks.sort((a,b)=>ERR[a].t-ERR[b].t).slice(0,ks.length-150).forEach(k=>delete ERR[k]);P("err",ERR)};
const tstat=(k,ok)=>{const s=TS[k]||[0,0];s[1]++;if(ok)s[0]++;TS[k]=s;P("ts",TS)};
let EQ=[],eshow=0;
function errView(){const ks=Object.keys(ERR);seg($("sub"),"t",tmode);
if(!ks.length){$("tr").innerHTML=`<div class="ask">${bi("No mistakes saved","Keine Fehler gespeichert. Gruppen, die du im METAR- oder TAF-Training mit „Nicht gewusst“ bewertest, landen hier zum Wiederholen.")}</div>`;return}
if(!EQ.length||!ERR[EQ[0]])EQ=shuf(ks.filter(k=>ERR[k])).sort((a,b)=>ERR[b].n-ERR[a].n);const k=EQ[0],e=ERR[k];
$("tr").innerHTML=`<p class="n"><span>Mistakes to repeat <small style="display:inline;font-size:13px">Fehler wiederholen</small></span><span>${ks.length} offen</span></p>
<div class="ask"><div class="hint">Was bedeutet diese Gruppe? (2× hintereinander gewusst = erledigt)</div><code>${esc(k)}</code>
<div class="ans" id="an" ${eshow?"":"hidden"}>${esc(e.en)}<small>${esc(e.de)}</small></div><div class="hint" style="margin-top:8px">${e.n}× nicht gewusst${e.s?" · zuletzt gewusst":""}</div></div>
<button class="wide" id="rv" ${eshow?"hidden":""}>Auflösen</button><div class="two" id="rt" ${eshow?"":"hidden"}><button class="no" id="r0">Nicht gewusst</button><button class="ok" id="r1">Gewusst</button></div>
<details class="box"><summary>All mistakes <small style="display:inline">Alle Fehler (${ks.length})</small></summary><table>${ks.sort((a,b)=>ERR[b].n-ERR[a].n).map(k=>`<tr><td>${esc(k)}</td><td>${esc(ERR[k].en)}<small>${esc(ERR[k].de)} · ${ERR[k].n}×</small></td></tr>`).join("")}</table>
<button class="no" id="eclr" style="margin-top:10px">Fehlerliste leeren</button></details>`;
$("rv").onclick=()=>{eshow=1;errView()};
const r=ok=>{const e=ERR[k];if(!e)return;if(ok){e.s++;if(e.s>=2)delete ERR[k]}else{e.s=0;e.n++}P("err",ERR);tstat("err",ok);buzz(ok?15:[30,40,30]);tick();EQ.shift();if(!ok)EQ.splice(Math.min(3,EQ.length),0,k);eshow=0;
if(ok&&!ERR[k])toast("Erledigt, aus der Liste entfernt");errView();subBadge()};
$("r0").onclick=()=>r(0);$("r1").onclick=()=>r(1);
$("eclr").onclick=v=>sure(v.currentTarget,"Wirklich leeren? Nochmal tippen",()=>{ERR={};EQ=[];P("err",ERR);toast("Fehlerliste geleert");errView();subBadge()})}
function subBadge(){const b=$("sub").querySelector('[data-t="err"]'),n=Object.keys(ERR).length;if(b)b.innerHTML=n?`Fehler <i class="bdg">${n>99?"99+":n}</i>`:"Fehler"}
/* ===== Übersicht: alle Flughäfen mit Kategorie ===== */
function overview(){const L=WXD.metar||{},rows=[["Deutschland",AP_DE],["Frankreich",AP_FR]].map(([n,l])=>{const it=l.filter(a=>(L[a[0]]||[]).length).map(a=>{const raw=L[a[0]][0],c=cond(mainToks(raw)),w=metWind(raw),cat=fcat(c);
const vis=c.vis==null?"–":c.vis>=10000?"≥10 km":c.vis>=5000?Math.round(c.vis/100)/10+" km":Math.round(c.vis)+" m",ce=c.ceil==null?"–":c.ceil==Infinity?"keine":c.ceil+" ft";
return`<button class="ovr" data-ic="${a[0]}">${fcPill(cat)}<span class="ovn"><b>${a[0]}</b> ${esc(a[1])}<small>Sicht ${vis} · Untergrenze ${ce}${w?` · Wind ${w.dir==null?"VRB":pad(w.dir,3)+"°"} ${w.spd}${w.gust?"G"+w.gust:""} kt`:""}${ago(obsDate(raw))}</small></span></button>`}).join("");
return it?`<h2>${n}</h2><div class="ov">${it}</div>`:""}).join(""),cnt={};
Object.keys(L).forEach(i=>{const c=metCat(L[i][0]||"")||"n/a";cnt[c]=(cnt[c]||0)+1});
$("tr").innerHTML=`<p class="n"><span>Current weather at all airports <small style="display:inline;font-size:13px">Wetter an allen Flughäfen, tippe für die METAR</small></span></p>
<div class="row" style="margin-bottom:6px">${[...FC,"n/a"].filter(c=>cnt[c]).map(c=>`<span class="hint">${fcPill(c=="n/a"?null:c)} ${cnt[c]}</span>`).join(" ")}</div>${rows}${FCHELP}${srcAll()}`;
$("tr").querySelectorAll(".ovr").forEach(b=>b.onclick=()=>{setApt(b.dataset.ic);tmode="metar";train()})}
const srcAll=()=>{if(!WXD)return"";const u=new Date(WXD.updated);return`<p class="hint" style="margin:10px 0 0">Echte METAR von aviationweather.gov (NOAA)${isNaN(u)?"":", abgerufen "+u.toLocaleString("de-DE",{day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"})+" Uhr"}</p>`};
/* ===== Live-Quiz: Fragen zu echten aktuellen METAR ===== */
const dec1=code=>{const G=parseMetar("METAR "+code).G;return G[1]&&!/not decoded/.test(G[1].en)?G[1]:null};
let LQ=[],lqi=0,lqs=0,lql=0;
function lqFacts(ic){const raw=(WXD.metar[ic]||[])[0];if(!raw)return null;const nm=nmOf(ic),T=mainToks(raw),G=parseMetar(T.join(" "),nm).G,f={ic,nm,raw};
for(const x of G){if(x.br)continue;const k=tokKind(x.g)||(/^M?\d{2}\/M?\d{2}$/.test(x.g)?"temp":/^Q\d{4}$/.test(x.g)?"qnh":"");if(k&&!f[k])f[k]=x;if(k=="cav"){f.vis=f.vis||x;f.cld=f.cld||x}}
f.cat=metCat(raw);f.w=metWind(raw);return f}
const LQT={wind:["What is the wind at","Wie ist der Wind in"],vis:["What is the visibility at","Wie ist die Sicht in"],cld:["What is the first cloud group at","Was sagt die erste Wolkengruppe in"],
temp:["What are temperature and dew point at","Wie sind Temperatur und Taupunkt in"],qnh:["What is the QNH at","Welches QNH gilt in"],cat:["What is the flight category at","Welche Flugwetter-Kategorie hat"]};
const ALT={wind:()=>`${pad(R(0,35)*10,3)}${pad(R(3,25),2)}KT`,vis:()=>pick(["9999","8000","6000","4500","3000","1500","0800","0400"]),cld:()=>pick(["FEW","SCT","BKN","OVC"])+pad(pick([3,5,8,12,15,20,25,30,40]),3),
temp:()=>{const t=R(-5,18);return temp(t)+"/"+temp(t-R(0,8))},qnh:()=>"Q"+R(995,1035)};
function lqMake(){const L=WXD.metar||{},ics=shuf(AP.map(a=>a[0]).filter(i=>(L[i]||[]).length)),all=ics.map(lqFacts).filter(Boolean),out=[];
const types=["wind","vis","cld","temp","qnh","cat","xw"];let ti=R(0,types.length-1);
for(const f of all){if(out.length>=10)break;for(let n=0;n<types.length;n++){const ty=types[(ti+n)%types.length],q=lqQ(f,ty,all);if(q){out.push(q);ti=(ti+n+1)%types.length;break}}}return out}
function lqQ(f,ty,all){const ask=(en,de)=>[`${en} ${f.nm} (${f.ic})?`,`${de} ${f.nm} (${f.ic})?`];
if(ty=="cat"){if(!f.cat)return null;return{f,ty,q:ask(...LQT.cat),opts:FC.map(c=>({k:c,en:c+" · "+FCT[c][0],de:FCT[c][1]})),ans:f.cat,why:[`Visibility and ceiling decide it (see table below).`,`Sicht und Wolkenuntergrenze entscheiden (siehe Tabelle unten).`]}}
if(ty=="xw"){const ends=rwEnds(f.ic),w=f.w;if(!ends.length||!w||w.dir==null||w.spd<6)return null;const rw=pick(ends),c=rwyComp(w,rw);
const vals=[c.cross,Math.abs(c.head),w.spd,Math.round(w.spd/2),c.cross+4,Math.max(0,c.cross-4),c.cross+8],o=[...new Set(vals)].filter(v=>v>=0).slice(0,8);
const pickO=[c.cross,...shuf(o.filter(v=>v!=c.cross)).slice(0,3)];while(pickO.length<4)pickO.push(Math.max(...pickO)+3);
return{f,ty,q:[`About how much crosswind on runway ${rw} at ${f.nm} (${f.ic})?`,`Etwa wie viel Seitenwind auf Piste ${rw} in ${f.nm} (${f.ic})?`],opts:pickO.map(v=>({k:String(v),en:v+" kt",de:v+" Knoten"})),ans:String(c.cross),code:w.t,
why:[`Wind ${pad(w.dir,3)}° ${w.spd} kt, runway ${rw} ≈ ${pad(c.hd,3)}°: angle ${Math.abs(c.a)}°, crosswind = ${w.spd} × sin ${Math.abs(c.a)}° ≈ ${c.cross} kt.`,`Winkel zwischen Wind und Piste ${Math.abs(c.a)}°, Seitenwind = ${w.spd} × sin ${Math.abs(c.a)}° ≈ ${c.cross} kt (Gegenwind ${c.head} kt).`]}}
const x=f[ty];if(!x)return null;const seen=new Set([x.en]),o=[];
for(const g of shuf(all.map(a=>a[ty]).filter(Boolean))){if(o.length>=3)break;if(!seen.has(g.en)&&g.g!="CAVOK"){seen.add(g.en);o.push(g)}}
for(let n=0;o.length<3&&n<40;n++){const d=dec1(ALT[ty]());if(d&&!seen.has(d.en)){seen.add(d.en);o.push(d)}}
if(o.length<3)return null;return{f,ty,q:ask(...LQT[ty]),opts:shuf([x,...o]).map(g=>({k:g.en,en:g.en,de:g.de,g})),ans:x.en,code:x.g,grp:x}}
function liveQuiz(){LQ=lqMake();lqi=0;lqs=0;lqAsk()}
function lqAsk(){lql=0;seg($("sub"),"t",tmode);if(!LQ.length)return noWx("Gerade keine echten METAR für das Quiz verfügbar.");if(lqi>=LQ.length)return lqDone();const q=LQ[lqi];
$("tr").innerHTML=`<p class="n"><span>Live quiz ${lqi+1}/${LQ.length} <small style="display:inline;font-size:13px">echte METAR von gerade eben</small></span><span>richtig ${lqs}</span></p>
<div class="msg lqm">${esc(q.f.raw)}</div><div class="ask" style="min-height:0">${bi(q.q[0],q.q[1])}</div>
<div class="opts" id="lqo">${q.opts.map((o,i)=>`<button class="o" data-i="${i}"><kbd>${i+1}</kbd>${q.ty=="cat"?fcPill(o.k):""}${bi(o.en,o.de)}</button>`).join("")}</div><div id="lqx"></div>`;
$("lqo").onclick=v=>{const b=v.target.closest(".o");if(b)lqAnswer(+b.dataset.i)}}
function lqAnswer(i){if(lql)return;lql=1;const q=LQ[lqi],ok=q.opts[i].k==q.ans,bs=[...$("lqo").children];bs[q.opts.findIndex(o=>o.k==q.ans)].classList.add("right");
if(ok)lqs++;else{bs[i].classList.add("wrong");if(q.grp)errAdd(q.grp)}tstat("lq",ok);buzz(ok?15:[30,40,30]);tick();lqi++;
const ex=q.why?bi(q.why[0],q.why[1]):`<code>${esc(q.code)}</code> = ${bi(q.grp.en,q.grp.de)}`;
$("lqx").innerHTML=`<div class="ask" style="min-height:0">${ex}${q.ty=="cat"?FCHELP:""}</div><button class="wide" id="lqn">${lqi>=LQ.length?"Ergebnis":"Weiter"}</button>
<p class="hint" style="margin:6px 0 0"><a href="https://aviationweather.gov/data/metar/?ids=${q.f.ic}" target="_blank" rel="noopener" style="color:var(--cy)">selbst prüfen auf aviationweather.gov</a></p>`;$("lqn").onclick=lqAsk;subBadge()}
function lqDone(){const best=Math.max(B["Live-METAR"]||0,lqs);B["Live-METAR"]=best;P("best",B);
$("tr").innerHTML=`<div class="card res"><b>${lqs} / ${LQ.length}</b>${bi(lqs==LQ.length?"Perfect, you read real METAR like a pro":lqs>=7?"Good, almost exam ready":"Keep practising",(lqs==LQ.length?"Perfekt":lqs>=7?"Gut, fast prüfungsreif":"Noch etwas üben")+` · Bestwert: ${best} / 10`)}</div><button class="wide" id="lqn">Neues Live-Quiz</button>`;$("lqn").onclick=liveQuiz}
/* ===== Prüfung: gemischte Fragen aus allen Karten mit Zeitlimit (1 min pro Frage), bestanden ab 75 % (FCL.025) ===== */
let XM=null,XT=null,XSC=S("xs","Alle"),XN=S("xn",20);
const XPASS=75,mmss=s=>`${Math.floor(s/60)}:${pad(Math.max(0,s)%60,2)}`;
function xOpts(c){const seen=new Set([c[3]]),o=[],add=A=>{for(const d of shuf(A.slice())){if(o.length>=3)break;if(!seen.has(d[3])&&isImg(d)==isImg(c)){seen.add(d[3]);o.push(d)}}};
add(C.filter(d=>d[0]==c[0]));add(inTop(topOf(c)));add(C);return shuf([c,...o])}
function exam(){if(XM&&!XM.done)return xAsk();if(XM&&XM.done)return xRes();xStart()}
function xStart(){XM=null;const sc=["Alle",...TOPS.map(t=>t[0])];if(!sc.includes(XSC))XSC="Alle";
$("exam").innerHTML=`<h2>Exam mode <small>Prüfungsmodus</small></h2>
<div class="box"><p>Gemischte Fragen wie in der Theorieprüfung: ohne Hilfe, mit Zeitlimit, die Auflösung kommt am Ende. Bestanden ab ${XPASS} % (Part-FCL, FCL.025).</p><p class="hint" style="margin:6px 0 0">Zeit: 1 Minute pro Frage. Das ist ein Übungswert: Fragenzahl und Zeit der echten Prüfung legt deine Behörde fest.</p></div>
<h2>Topics <small>Themen</small></h2><nav class="seg wrap" id="xs">${sc.map(n=>`<button data-x="${esc(n)}" class="${n==XSC?"on":""}">${n=="Alle"?"All topics":esc(n)}</button>`).join("")}</nav>
<h2>Length <small>Umfang</small></h2><nav class="seg" id="xn">${[10,20,40].map(n=>`<button data-n="${n}" class="${n==XN?"on":""}">${n} Fragen<small style="display:block;font-size:12px">${n} min</small></button>`).join("")}</nav>
<button class="wide ok" id="xgo">${bi("Start exam","Prüfung starten")}</button>
${EX.length?`<h2>Last exams <small>Letzte Prüfungen</small></h2><div class="box xl">${EX.slice(0,8).map(e=>`<div><span>${esc(e.d.slice(8,10)+"."+e.d.slice(5,7)+".")} · ${esc(e.s=="Alle"?"All topics":e.s)}</span><b class="${100*e.ok/e.n>=XPASS?"ps":"fl"}">${Math.round(100*e.ok/e.n)} %</b><small>${e.ok}/${e.n} · ${mmss(e.t)}</small></div>`).join("")}</div>`:""}`;
$("xs").onclick=v=>{const b=v.target.closest("button");if(!b)return;XSC=b.dataset.x;P("xs",XSC);xStart()};
$("xn").onclick=v=>{const b=v.target.closest("button");if(!b)return;XN=+b.dataset.n;P("xn",XN);xStart()};
$("xgo").onclick=xGo}
function xGo(){const pool=shuf((XSC=="Alle"?C:inTop(XSC)).slice()).slice(0,XN);
XM={q:pool.map(c=>({c,o:xOpts(c),p:-1})),i:0,s:XSC,t0:Date.now(),end:Date.now()+pool.length*60000,done:0};clearInterval(XT);XT=setInterval(xTick,1000);xAsk()}
function xLeft(){return Math.round((XM.end-Date.now())/1000)}
function xTick(){if(!XM||XM.done)return clearInterval(XT);const l=xLeft();if(l<=0)return xDone(1);const e=$("xtm");if(e){e.firstChild.textContent=mmss(l);e.classList.toggle("low",l<60)}}
function xAsk(){const q=XM.q[XM.i],n=XM.q.length,l=xLeft(),a=XM.q.filter(x=>x.p>=0).length;
$("exam").innerHTML=`<p class="n xh"><span>Frage ${XM.i+1}/${n} · beantwortet ${a}</span><span id="xtm" class="${l<60?"low":""}">${mmss(l)}<small> Restzeit</small></span></p><div class="xtape"><div class="xbar" style="width:${100*a/n}%"></div></div>
<div class="ask xq">${face(q.c)}<small class="xc">${esc(q.c[0])}</small></div>
<div class="opts xo" id="xo">${q.o.map((o,i)=>`<button class="o${q.p==i?" on":""}" data-i="${i}"><kbd>${i+1}</kbd>${txt(o)}</button>`).join("")}</div>
<div class="two"><button id="xb" ${XM.i?"":"disabled"}>← Zurück</button><button id="xf">${XM.i<n-1?"Weiter →":"Abgeben"}</button></div>
<button class="wide no" id="xx">Prüfung abbrechen</button>`;
$("xo").onclick=v=>{const b=v.target.closest(".o");if(b)xPick(+b.dataset.i)};
$("xb").onclick=()=>{if(XM.i){XM.i--;xAsk()}};
$("xf").onclick=v=>{if(XM.i<n-1){XM.i++;xAsk()}else{const open=n-a;if(open)sure(v.currentTarget,`${open} offen – trotzdem abgeben? Nochmal tippen`,()=>xDone());else xDone()}};
$("xx").onclick=v=>sure(v.currentTarget,"Wirklich abbrechen? Nochmal tippen",()=>{clearInterval(XT);XM=null;xStart()});scrollTo(0,0)}
function xPick(i){const q=XM.q[XM.i];if(!q||!q.o[i])return;const first=q.p<0;q.p=i;if(first)tick(topOf(q.c));buzz(10);
[...$("xo").children].forEach((b,j)=>b.classList.toggle("on",j==i));clearTimeout(xPick.t);
xPick.t=setTimeout(()=>{if(!XM||XM.done||mode!="exam")return;if(XM.i<XM.q.length-1){XM.i++;xAsk()}else xAsk()},260)}
function xDone(timeout){clearInterval(XT);if(!XM||XM.done)return;XM.done=1;XM.to=!!timeout;XM.sec=Math.min(Math.round((Date.now()-XM.t0)/1000),XM.q.length*60);
const ok=XM.q.filter(q=>q.o[q.p]==q.c).length;XM.ok=ok;XM.q.forEach(q=>{if(q.o[q.p]!=q.c)wrong(q.c)});
EX.unshift({d:day(),s:XM.s,n:XM.q.length,ok,t:XM.sec});EX=EX.slice(0,30);P("ex",EX);xRes()}
function xRes(){const n=XM.q.length,pc=Math.round(100*XM.ok/n),pass=pc>=XPASS,bad=XM.q.filter(q=>q.o[q.p]!=q.c),byT={};
XM.q.forEach(q=>{const t=topOf(q.c);byT[t]=byT[t]||[0,0];byT[t][1]++;if(q.o[q.p]==q.c)byT[t][0]++});
$("exam").innerHTML=`<div class="card res xr ${pass?"ps":"fl"}"><b>${pc} %</b>${bi(pass?"Passed":"Not passed",(pass?"Bestanden":"Nicht bestanden")+` · ${XM.ok} von ${n} richtig · Zeit ${mmss(XM.sec)}${XM.to?" · Zeit abgelaufen":""}`)}</div>
<div class="box xl">${Object.entries(byT).map(([t,v])=>`<div><span>${esc(t)}</span><b class="${100*v[0]/v[1]>=XPASS?"ps":"fl"}">${Math.round(100*v[0]/v[1])} %</b><small>${v[0]}/${v[1]}</small></div>`).join("")}</div>
${bad.length?`<h2>To review <small>Falsch oder offen · stehen jetzt unter „Schwierig“</small></h2>${bad.map(q=>`<div class="box xw"><div class="xwq">${face(q.c)}</div><p class="xa">${q.p<0?"Nicht beantwortet":"Deine Antwort: "+esc(q.o[q.p][3])}</p><div class="xok">${txt(q.c)}</div>${isRule(q.c)?`<button class="dl" data-r="${C.indexOf(q.c)}">Details</button>`:""}</div>`).join("")}`:""}
<button class="wide ok" id="xnew">Neue Prüfung</button>`;
scrollTo(0,0);$("xnew").onclick=xStart;$("exam").querySelectorAll(".dl").forEach(b=>b.onclick=()=>details(C[+b.dataset.r]))}
/* Lernplan heute: je Thema fällige und neue Karten, Tagesziel einstellbar */
function planBox(){return`<h2>Study plan today <small style="display:inline;font-size:14px">Lernplan heute</small></h2><div class="box plan">${TOPS.map(t=>{const n=t[0],p=plan(n),g=goalOf(n),d=doneOf(n),todo=p.due.length+p.todayNew.length;
return`<div class="lpr" data-t="${esc(n)}"><div class="lpn"><b>${esc(n)}</b><small>${esc(t[1])} · ${p.due.length} fällig · ${p.todayNew.length} neu</small><div class="lpb"><i class="${g&&d>=g?"hit":""}" style="width:${g?Math.min(100,100*d/g):0}%"></i></div><small>heute ${d} von ${g}</small></div>
<div class="lpg"><button data-pg="-5" aria-label="Ziel weniger">−</button><span>${g}</span><button data-pg="5" aria-label="Ziel mehr">+</button></div><button class="lpl" data-pl="1"${todo?"":" disabled"}>${todo?`Lernen<small>${todo}</small>`:"✓"}</button></div>`}).join("")}
<p class="hint" style="margin:8px 0 0">Fällig: Karten, die nach deinem Lernstand wieder dran sind (nach 1, 3, 7, 14, 30 und 60 Tagen) und schwierige Karten. Neu: neue Karten, bis das Tagesziel des Themas erreicht ist. − und + ändern das Ziel.</p></div>`}
$("stat").addEventListener("click",v=>{const r=v.target.closest(".lpr"),b=v.target.closest("button");if(!r||!b)return;const n=r.dataset.t;
if(b.dataset.pg){PG[n]=Math.max(0,Math.min(100,goalOf(n)+ +b.dataset.pg));P("pg",PG);stats()}
if(b.dataset.pl){TOPIC=n;P("topic",TOPIC);DECKS=TP()[2];deck="Heute";mode="learn";go()}});
/* ===== Statistik ===== */
function stats(){const t=LOG[day()]||0,rows=["Alle",...DECKS].map(n=>{const A=inD(n),s=A.filter(c=>lv(c)>=3).length,l=A.filter(c=>lv(c)>0&&lv(c)<3).length,h=A.filter(c=>W[id(c)]&&lv(c)==0).length,o=A.length-s-l-h,w=v=>100*v/A.length+"%";
return`<div class="sr${n=="Alle"?" all":""}"><span class="sl">${esc(n=="Alle"?"Alle · "+TP()[0]:n)}<small>${s+l}/${A.length} gelernt</small></span><div class="sb"><i class="s3" style="width:${w(s)}"></i><i class="s1" style="width:${w(l)}"></i><i class="sh" style="width:${w(h)}"></i></div></div>`}).join("");
const days=[...Array(14)].map((_,i)=>13-i).map(o=>({o,n:LOG[day(o)]||0})),mx=Math.max(GOAL,...days.map(d=>d.n));
const pc=k=>{const s=TS[k];return s&&s[1]?`${Math.round(100*s[0]/s[1])} %<small>${s[0]} von ${s[1]}</small>`:`–<small>noch nichts</small>`};
$("stat").innerHTML=planBox()+`<h2>Progress by category <small style="display:inline;font-size:14px">Fortschritt pro Kategorie</small></h2>
<div class="box"><div class="lg"><span><i class="s3"></i>sicher (3× gewusst)</span><span><i class="s1"></i>gelernt</span><span><i class="sh"></i>schwierig</span><span><i></i>offen</span></div>${rows}</div>
<h2>Last 14 days <small style="display:inline;font-size:14px">Letzte 14 Tage</small></h2>
<div class="box"><div class="days" style="--g:${102*GOAL/mx}px">${days.map(d=>`<div title="${day(d.o)}: ${d.n}"><i class="${d.n>=GOAL?"hit":""}" style="height:${100*d.n/mx}%"></i><span>${+day(d.o).slice(8)}.</span></div>`).join("")}</div>
<p class="hint" style="margin:8px 0 0">Heute ${t} von ${GOAL} · Serie ${streak()} Tage · gestrichelte Linie = Tagesziel</p></div>
<h2>Training <small style="display:inline;font-size:14px">Gruppen gewusst</small></h2>
<div class="tiles"><div><span>METAR</span><b>${pc("metar")}</b></div><div><span>TAF</span><b>${pc("taf")}</b></div><div><span>Live-Quiz</span><b>${pc("lq")}</b></div><div><span>Prüfung</span><b>${EX.length?Math.round(100*EX[0].ok/EX[0].n)+" %":"–"}<small>${EX.length?`zuletzt · bester ${Math.max(...EX.map(e=>Math.round(100*e.ok/e.n)))} %`:"noch keine"}</small></b></div><div><span>Fehlerliste</span><b>${Object.keys(ERR).length}<small>Gruppen offen${B["Live-METAR"]!=null?` · Live-Bestwert ${B["Live-METAR"]}/10`:""}</small></b></div></div>`}
/* ===== Einstellungen ===== */
function applyTheme(){const r=document.documentElement;if(THEME=="auto")delete r.dataset.theme;else r.dataset.theme=THEME}
function settings(){seg($("th"),"th",THEME);seg($("gl"),"g",GOAL);loadR().then(J=>{$("rst").textContent=`Offizieller Text: ${Object.values(J.sets||{a:J}).map(x=>x.source+", Stand "+x.rev).join("; ")}. Jede Woche automatisch geprüft, zuletzt neu erstellt am ${J.built}.`+(Object.keys(J.changed).length?` Geänderte Regeln seitdem: ${Object.keys(J.changed).length} (an der Karte markiert).`:"")}).catch(()=>{})}
$("th").onclick=v=>{const b=v.target.closest("button");if(!b)return;THEME=b.dataset.th;P("theme",THEME);applyTheme();settings()};
$("gl").onclick=v=>{const b=v.target.closest("button");if(!b)return;GOAL=+b.dataset.g;P("goal",GOAL);settings();hud()};
const dump=()=>btoa(unescape(encodeURIComponent(JSON.stringify({v:1,k:K,w:W,best:B,log:LOG,goal:GOAL,err:ERR,ts:TS,rv:RV,pg:PG,lt:LT,ex:EX}))));
$("exC").onclick=async()=>{const c=dump();try{await navigator.clipboard.writeText(c);toast("Code kopiert")}catch(e){$("imT").value=c;$("imT").select();toast("Code unten markiert, bitte kopieren")}};
let DL=null;const inClaude=!!(window.claude&&window.claude.use);
if(inClaude)window.claude.use("downloads").then(d=>{DL=d;$("exF").hidden=!d}).catch(()=>{$("exF").hidden=true});
$("exF").onclick=async()=>{const name=`meteo-lernstand-${day()}.json`;
if(inClaude){if(!DL)return toast("Speichern hier nicht möglich, nutze „Code kopieren“");
try{await DL.save({filename:name,data:dump()});toast("Datei gespeichert")}catch(e){toast(e&&e.code=="declined"?"Speichern abgebrochen":"Speichern hier nicht möglich, nutze „Code kopieren“")}return}
try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([dump()],{type:"text/plain"}));a.download=name;document.body.append(a);a.click();a.remove();toast("Datei gespeichert")}catch(e){toast("Speichern nicht möglich, nutze „Code kopieren“")}};
function load(code){try{const d=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(!d||d.v!=1)throw 0;
K=d.k||{};W=d.w||{};B=d.best||{};LOG=d.log||{};GOAL=d.goal||20;ERR=d.err||{};TS=d.ts||{};P("err",ERR);P("ts",TS);
RV=d.rv||{};PG=d.pg||{};LT=d.lt||{};EX=d.ex||[];if(!d.rv){const t=day();for(const k in K)if(K[k]>0)RV[k]=t}P("rv",RV);P("pg",PG);P("lt",LT);P("ex",EX);
P("k",K);P("w",W);P("best",B);P("log",LOG);P("goal",GOAL);$("imT").value="";toast("Lernstand geladen");settings();hud()}catch(e){toast("Code ungültig, bitte vollständig einfügen")}}
$("imC").onclick=v=>{if(!$("imT").value.trim())return toast("Bitte zuerst einen Code einfügen");sure(v.currentTarget,"Aktuellen Lernstand ersetzen? Nochmal tippen",()=>load($("imT").value))};$("imF").onclick=()=>$("imFile").click();
$("imFile").onchange=v=>{const f=v.target.files[0];if(!f)return;f.text().then(s=>{$("imT").value=s.trim();toast("Datei geladen, jetzt „Code laden“ tippen")});v.target.value=""};
$("wipe").onclick=v=>sure(v.currentTarget,"Wirklich alles löschen? Nochmal tippen",()=>{K={};W={};B={};LOG={};ERR={};TS={};RV={};PG={};LT={};EX=[];["k","w","best","log","err","ts","rv","pg","lt"].forEach(k=>P(k,{}));P("ex",[]);toast("Lernstand gelöscht");hud()});
/* Tastatur */
document.onkeydown=v=>{if(/INPUT|TEXTAREA/.test(v.target.tagName))return;if(!$("rd").hidden){if(v.key=="Escape")closeD();return}
if(mode=="learn"){if(v.key=="ArrowLeft")mark(0);if(v.key=="ArrowRight"||v.key=="ArrowUp")mark(1);if(v.key==" "){v.preventDefault();cd.click()}}
if(mode=="exam"&&XM&&!XM.done&&"1234".includes(v.key))xPick(+v.key-1);
if(mode=="train"&&tmode=="lq"){if("1234".includes(v.key)&&$("lqo"))lqAnswer(+v.key-1);if(v.key=="Enter"&&$("lqn"))$("lqn").click()}
};
/* Neue Version erkennen: beim Start merken, beim Zurückkehren in die App vergleichen und dann neu laden */
let VER=null,VCHK=0;
async function verGet(){let h=0,lm="";for(const f of["index.html","app.js","cards.js"]){const r=await fetch(f,{cache:"no-store"});if(!r.ok)throw 0;if(f=="app.js")lm=r.headers.get("last-modified")||"";const t=await r.text();for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0}return{h:(h>>>0).toString(16).padStart(8,"0").slice(0,6),lm}}
function verShow(){if(!VER)return;const d=new Date(VER.lm);$("ver").textContent=`Version ${isNaN(d)?"":d.toLocaleString("de-DE",{day:"numeric",month:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"})+" Uhr · "}${VER.h}`}
async function verCheck(force){if(!/^https?:/.test(location.protocol)||(window.claude&&window.claude.use))return;if(!force&&Date.now()-VCHK<30000)return;VCHK=Date.now();
try{const v=await verGet();if(!VER){VER=v;verShow();return}if(v.h!=VER.h){try{sessionStorage.setItem("upd","1")}catch(e){}location.reload()}}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)verCheck()});addEventListener("pageshow",v=>{if(v.persisted)verCheck(1)});
try{if(sessionStorage.getItem("upd")){sessionStorage.removeItem("upd");setTimeout(()=>toast("Neue Version geladen"),400)}}catch(e){}
applyTheme();go();loadWx();setTimeout(()=>verCheck(1),1500);
/* ===== Bibliothek: Regeln (EASA Easy Access Rules) und AIP als Infomaterial, ohne Fragen =====
   Jede Sammlung ist ein Eintrag in LIBTABS. kind "rules": Abschnitte aus data/rules.json (Filter m über den Schlüssel),
   Kapitel aus rules.json "toc", AMC/GM hängen über "p" an ihrer Grundregel. Deutsche Erklärung je Abschnitt in
   window.LIBDE (lib-*.js), sonst der alte Text aus explain.js. kind "aip": nationale Regeln aus national.js.
   Später kommen eigene Dokumente (AFM, SOP, QRH) als weiterer kind dazu. */
const LIBTABS=[{id:"Lufträume",kind:"air",en:"Airspace",de:"Lufträume im Bild: darf ich als VFR-Pilot rein?"},{id:"SERA",kind:"rules",en:"Standardised European Rules of the Air",de:"Luftverkehrsregeln (SERA) mit AMC und GM",m:k=>/^((AMC|GM)\d* )?SERA[. ]/.test(k)||k=="SERA App.1"},
{id:"Part-NCO",kind:"rules",en:"Non-commercial operations",de:"Nichtgewerblicher Flugbetrieb (Part-NCO) mit AMC und GM",m:k=>/(^|\s)NCO\./.test(k)||k=="Annex I"},
{id:"Part-CAT",kind:"rules",en:"Commercial air transport",de:"Gewerblicher Luftverkehr (Part-CAT)",m:k=>/(^|\s)CAT\./.test(k)||k=="Annex I"},
{id:"AIP DE",kind:"aip",cc:"DE",en:"AIP Germany",de:"AIP Deutschland"},{id:"DE Funk",kind:"funk",en:"Germany: radio calls",de:"Sprechfunk in Deutschland: feste Wendungen, Notfall und Flugplatz, aus der amtlichen Bekanntmachung der Sprechfunkverfahren"},
{id:"DE Recht",kind:"rules",aip:1,en:"German aviation law",de:"Deutsches Luftrecht: die wichtigsten Paragrafen für Piloten, einfach erklärt, mit Gesetzestext",m:isDE},
{id:"DE Fragen",kind:"faq",en:"Germany VFR: common questions",de:"Häufige Fragen von Flugschülern zum Fliegen in Deutschland, kurz beantwortet mit Gesetzesstelle"},
{id:"DE Planung",kind:"plan",en:"Germany VFR: flight planning checklist",de:"Streckenplanung in Deutschland Schritt für Schritt, jeder Schritt mit Fundstelle"},{id:"AIP FR",kind:"rules",aip:1,cc:"FR",en:"AIP France – En-route (ENR)",de:"AIP Frankreich, Teil ENR: Erklärung auf Deutsch, Vergleich mit SERA, Originaltext",m:k=>/^FR ENR /.test(k)},
{id:"AIP FR AD",kind:"rules",aip:1,en:"AIP France – Aerodromes (AD 1)",de:"AIP Frankreich, Teil AD 1: Bedingungen für Flugplätze und andere Lufträume",m:k=>/^FR AD /.test(k)},
{id:"AIP FR GEN",kind:"rules",aip:1,en:"AIP France – General (GEN)",de:"AIP Frankreich, Teil GEN: Einreise und Zoll, Ausrüstung, Zeit, NOTAM, Karten, Flugwetter, Notruf, Gebühren",m:k=>/^FR GEN /.test(k)},
{id:"FR Wetter",kind:"wx",en:"France: aviation weather",de:"Flugwetter in Frankreich nach dem Guide aviation von Météo-France: TEMSI, WINTEM, METAR, TAF, Satellit, Radar"},
{id:"FR Fragen",kind:"faq",en:"France VFR: common questions",de:"Häufige Fragen von Flugschülern, kurz beantwortet mit Verweis auf den Abschnitt"},
{id:"FR Platzrunde",kind:"wx",en:"France: aerodrome circuit",de:"Platzrunde und Einflug in Frankreich nach der Verordnung vom 12. Juli 2019: Höhe, Positionen, Blindmeldungen, Plätze ohne Lotsen"},
{id:"FR IFR",kind:"faq",en:"France IFR: common questions",de:"Instrumentenflug in Frankreich: Flugplan, Höhen, Anflüge, Transponder, Funkausfall, kurz beantwortet mit Verweis auf den Abschnitt"},
{id:"FR Funk",kind:"funk",en:"France VFR & IFR: radio calls",de:"Funkbeispiele auf Französisch und Englisch mit deutscher Erklärung"},
{id:"FR Planung",kind:"plan",en:"France VFR: flight planning checklist",de:"Streckenplanung Schritt für Schritt, jeder Schritt mit Fundstelle in der AIP"},
{id:"FR IFR Planung",kind:"plan",en:"France IFR: flight planning checklist",de:"IFR-Flug Schritt für Schritt planen, jeder Schritt mit Fundstelle in der AIP"},
{id:"FR Quellen",kind:"links",en:"France VFR: official sources",de:"Amtliche Seiten zum VFR-Fliegen in Frankreich (nur Links)"},
{id:"Privat",kind:"priv",en:"My files (private)",de:"Meine Dateien: nur für mich, mit Passwort (zum Beispiel AIP-Seiten als PDF)"}],
AIPT={"SERA.3105":["Minimum heights","Mindesthöhen"],"SERA.3110":["Cruising levels","Reiseflughöhen"],"SERA.4001":["Flight plan","Flugplan"],"SERA.4020":["Closing a flight plan","Flugplan schließen"],"SERA.5001":["VMC minima","Sichtflug-Mindestbedingungen"],"SERA.5005":["Visual flight rules","Sichtflugregeln"],"SERA.5010":["Special VFR","Sonder-VFR in Kontrollzonen"],"SERA.6001":["Airspace classes","Luftraumklassen"],"SERA.13005":["Transponder codes","Transpondercodes"],"SERA.14083":["Radio failure","Funkausfall"]};
let LTAB=S("ltab","SERA"),LBQ="",ACS={cc:"FR",sel:"G",blocks:true,blk:null};if(!LIBTABS.some(x=>x.id==LTAB))LTAB="SERA";
const cutW=(t,n)=>t.length<=n?t:t.slice(0,n).replace(/\s+\S*$/,"")+" …",
libDE=k=>(window.LIBDE||{})[k]||(window.EXPLAIN||{})[k]||null,
libTeaser=k=>{const X=libDE(k);if(!X)return"";const p=X[0].split("\n\n")[0],m=p.match(/^.+?[.!?](\s|$)/);return cutW((m?m[0]:p).trim(),150)};
function libIdx(T,J){const R=J.rules,toc=J.toc||[],keys=Object.keys(R).filter(T.m),ks=new Set(keys),ch=[],by={},kids={};
for(const k of keys){const p=R[k].p;if(p&&ks.has(p)&&p!=k){(kids[p]=kids[p]||[]).push(k);continue}
const c=(toc[R[k].h]||"").split(" › ").slice(1).join(" › ")||toc[R[k].h]||"";if(!by[c]){by[c]=[];ch.push(c)}by[c].push(k)}
return{keys,ch,by,kids}}
const LOT={},libOT=(x,J)=>LOT[x]||(LOT[x]=JSON.stringify(J.rules[x].x).toLowerCase());
function libHit(k,J,kids){if(!LBQ)return 1;const f=x=>{const X=libDE(x);return(x+" "+J.rules[x].t+" "+(X?X[0]:"")).toLowerCase().includes(LBQ)||(isFR(x)||isDE(x))&&libOT(x,J).includes(LBQ)};return f(k)||(kids[k]||[]).some(f)}
function libRules(T,J){const I=libIdx(T,J),done=I.keys.filter(k=>(window.LIBDE||{})[k]).length;
let h=`<p class="rsrc lprog">${done} von ${I.keys.length} Abschnitten${T.aip?"":" (Regeln, AMC, GM)"} einzeln auf Deutsch erklärt.</p>`;
for(const c of I.ch){const ks=I.by[c].filter(k=>libHit(k,J,I.kids));if(!ks.length)continue;
h+=`<h3 class="lch">${esc(c)}<i>${ks.length}</i></h3><div class="lgr">${ks.map(k=>{const n=(I.kids[k]||[]).length,t=libTeaser(k);return`<button class="le" data-k="${esc(k)}"><small>${esc(k)}</small><b>${esc(J.rules[k].t)}</b><span>${t?esc(t):"Deutsche Erklärung folgt."}</span>${n?`<em>+ ${n} AMC/GM</em>`:""}</button>`}).join("")}</div>`}
return h}
function libAip(cc){const N=window.NATIONAL;if(!N||!N.countries[cc])return`<p class="n">Keine AIP-Daten vorhanden.</p>`;const K0=N.countries[cc],aipl=cc=="DE"?`<div class="box aiph"><h3>${bi("Official AIP Germany","Die ganze AIP Deutschland (amtlich, kostenlos)")}</h3><p><a class="lnk" href="https://aip.dfs.de/BasicVFR" target="_blank" rel="noopener">AIP VFR</a> <a class="lnk" href="https://aip.dfs.de/basicAIP/" target="_blank" rel="noopener">AIP IFR</a></p><p class="rsrc">Die AIP ist urheberrechtlich geschützt und wird deshalb nicht in die App kopiert. Eigene Seiten kannst du im Reiter „Privat“ mit Passwort ablegen, nur für dich. Die AIP wird regelmäßig geändert (alle 28 Tage): auf den Stand achten, der im Dokument steht.</p></div>`:"",refs=Object.keys(N.rules).filter(r=>(N.rules[r][cc]||[]).length),none=Object.keys(AIPT).filter(r=>!refs.includes(r));
return aipl+`<div class="box aiph"><p>${esc(K0.src)} · ${esc(K0.stand)}</p><p class="rsrc">Was hier steht: die nationalen Regeln aus der AIP, die SERA ergänzen oder davon abweichen. Geprüft: ${esc(K0.checked)}<br><a href="${esc(K0.url)}" target="_blank" rel="noopener">${esc(K0.url.replace(/^https:\/\/|\/$/g,""))}</a></p></div>`+
refs.filter(r=>!LBQ||(r+" "+(AIPT[r]||[]).join(" ")+" "+N.rules[r][cc].map(e=>e.t).join(" ")).toLowerCase().includes(LBQ)).map(r=>{const T=AIPT[r]||[r,""];return`<div class="box aipe"><h3>${bi(T[0],T[1])}</h3>${N.rules[r][cc].map(e=>`<div class="ne${e.same?" same":""}">${e.t.split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("")}${e.v.length?`<dl class="rval">${e.v.map(v=>`<dt>${esc(v[0])}</dt><dd>${esc(v[1])}</dd>`).join("")}</dl>`:""}<p class="rsrc">Quelle: ${esc(K0.src)}, ${esc(e.s)}</p></div>`).join("")}<button class="lsr" data-k="${esc(r)}">${bi("Show "+r,"Grundregel "+r+" in SERA ansehen")}</button></div>`}).join("")+
(none.length&&!LBQ?`<p class="rsrc">Keine Abweichung zu SERA bekannt bei: ${none.map(r=>esc(AIPT[r][1])).join(", ")}.</p>`:"")}
function lib(){const T=LIBTABS.find(x=>x.id==LTAB)||LIBTABS[0];LTAB=T.id;
$("lib").innerHTML=`<nav class="seg wrap" id="lbt">${LIBTABS.map(x=>`<button data-l="${esc(x.id)}" class="${x==T?"on":""}">${esc(x.id)}</button>`).join("")}</nav><h2 class="lht">${bi(T.en,T.de)}</h2>${T.note?`<p class="box lnote">${esc(T.note)}</p>`:""}${T.kind=="air"||T.kind=="priv"?"":`<input id="lq" type="search" placeholder="In der Bibliothek suchen" value="${esc(LBQ)}" autocomplete="off">`}<div id="lbody"><p class="n">Lädt …</p></div>`;
if($("lq"))$("lq").oninput=v=>{LBQ=v.target.value.trim().toLowerCase();libBody()};libBody()}
/* Kurzüberblick der nationalen Abweichungen (national.js) über dem AIP-Text, zugeklappt */
const libAipDev=T=>`<details class="box aipd"${LBQ?" open":""}><summary>${bi("Differences from SERA at a glance","Abweichungen von SERA auf einen Blick")}</summary>${libAip(T.cc)}</details>`;
function libAir(){$("lbody").innerHTML=window.airView(ACS,esc,bi);$("lbody").onclick=v=>{const b=v.target.closest("[data-ac],[data-acc],[data-ab],[data-abt]");if(!b)return;ACS.blk=null;if(b.dataset.acc){ACS.cc=b.dataset.acc;if(!window.AIRSPACE.countries[ACS.cc].used.includes(ACS.sel))ACS.sel=window.AIRSPACE.countries[ACS.cc].used[0]}else if(b.dataset.abt)ACS.blocks=!ACS.blocks;else if(b.dataset.ab)ACS.blk=b.dataset.ab;else ACS.sel=b.dataset.ac;libAir()}}
const libVac=J=>{const u=((J.sets||{})["aip-fr"]||{}).url;return u?`<div class="box aiph"><p>${bi("Charts for every single aerodrome (VAC atlas)","Karten der einzelnen Flugplätze (VAC-Atlas) stehen beim SIA")}</p><p class="rsrc">Frequenzen, Platzrunden und Besonderheiten eines bestimmten Platzes stehen dort, nicht in der App. <a href="${esc(u.replace(/FRANCE\/.*$/,"Atlas-VAC/FR/home.htm"))}" target="_blank" rel="noopener">VAC-Atlas des SIA öffnen</a></p></div>`:""};
/* FR Quellen: Links zu amtlichen Seiten (lib/fr-links.js), VAC-Atlas passend zur aktuellen AIRAC */
function libLinks(){loadA().then(J=>{if(LTAB!="FR Quellen")return;const u=((J.sets||{})["aip-fr"]||{}).url||"",vac=u?u.replace(/FRANCE\/.*$/,"Atlas-VAC/FR/home.htm"):"https://www.sia.aviation-civile.gouv.fr/";
$("lbody").innerHTML=`<div class="box aiph"><p>${bi("Only links, no copied content","Nur Links, keine kopierten Inhalte")}</p><p class="rsrc">Diese Seiten gehören den jeweiligen Herausgebern. Vieles ist auf Französisch. Die Regeln und Werte der App stehen in den Reitern AIP FR und AIP FR AD, geprüft gegen die AIP.</p></div>`+(window.FRLINKS||[]).map(g=>{const q=LBQ;const it=g.i.filter(x=>!q||(x[0]+" "+x[1]+" "+g.h[1]+" "+g.o).toLowerCase().includes(q));return it.length?`<div class="box aipe"><h3>${bi(g.h[0],g.h[1])}</h3><p class="rsrc">${esc(g.o)}</p>${it.map(x=>`<p class="ne"><a href="${esc(x[2]=="@vac"?vac:x[2])}" target="_blank" rel="noopener"><b>${esc(x[0])}</b></a><br>${esc(x[1])}</p>`).join("")}</div>`:""}).join("")||`<p class="n">Nichts gefunden.</p>`}).catch(()=>{$("lbody").innerHTML=`<p class="n">Öffne die App einmal mit Internet, danach geht es auch offline.</p>`})}
/* FR Funk: Funkbeispiele (lib/fr-funk.js), Französisch und Englisch, mit deutscher Erklärung. P = Pilot, L = Lotse */
function libFunk(){loadA().then(J=>{if(LTAB!="FR Funk"&&LTAB!="DE Funk")return;const DE=LTAB=="DE Funk",q=LBQ,Fu=(DE?window.DEFUNK:window.FRFUNK)||{g:[],src:{t:"",u:""}},fx=t=>escI(t.replace(/_/g,"-")),
txt=x=>(x.h.join(" ")+" "+x.w+" "+(x.d||[]).map(l=>l[1]+" "+l[2]).join(" ")+" "+(x.v||[]).map(l=>l.join(" ")).join(" ")+" "+(x.e||[]).map(l=>l.join(" ")).join(" ")+" "+(x.q||[]).join(" ")).toLowerCase(),
card=x=>`<details class="box faq fnk"${q?" open":""}><summary><b>${bi(x.h[0],x.h[1])}</b></summary>${libTxt(x.w.replace(/_/g,"-"))}${x.d?`<div class="fd">${x.d.map(l=>`<div class="fl ${l[0]=="P"?"fp":"fa"}"><b>${l[0]=="P"?"Pilot":DE?"Stelle":"Lotse"}</b><span><i lang="${DE?"de":"fr"}">${fx(l[1])}</i><em lang="en">${fx(l[2])}</em></span></div>`).join("")}</div>`:""}${x.v?`<dl class="rval">${x.v.map(v=>`<dt>${esc(v[0])}<small>${esc(v[1])}</small></dt><dd>${esc(v[2])}</dd>`).join("")}</dl>`:""}${x.e?`<dl class="rval">${x.e.map(v=>`<dt>${esc(v[0])}${v[1]?` → ${esc(v[1])}`:""}</dt><dd>${esc(v[2]||"")}</dd>`).join("")}</dl>`:""}${x.q?x.q.map(t=>`<blockquote class="rq">${esc(t)}</blockquote>`).join(""):""}<p class="rsrc">Quelle: ${esc(x.s)}</p>${x.k?`<div class="faqk">${x.k.filter(k=>J.rules[k]).map(k=>`<button class="lsr" data-k="${esc(k)}"><small>${esc(k)}</small> ${esc(J.rules[k].t)}</button>`).join("")}</div>`:""}</details>`;
$("lbody").innerHTML=(DE?`<div class="box aiph"><p>${bi("Radio calls in Germany","Sprechfunk in Deutschland")}</p><p class="rsrc">Aus der amtlichen „Bekanntmachung über die Sprechfunkverfahren“ (NfL 2024-1-3266, Stand 12 NOV 2024). Die Sätze stehen wörtlich darin, deutsch und englisch. Es sind Vorlagen: Was in runden Klammern steht, setzt du ein, was in eckigen Klammern steht, kann entfallen. Welche Frequenz und welche Besonderheiten ein Platz hat, steht in der AIP und auf der Platzkarte. Ob es eine neuere Fassung gibt, siehst du auf der Seite der DFS. <a href="${esc(Fu.src.u)}" target="_blank" rel="noopener">Quelle öffnen</a></p></div>`:`<div class="box aiph"><p>${bi("Radio calls in French and English","Funkbeispiele auf Französisch und Englisch")}</p><p class="rsrc">Aus dem Handbuch der französischen Flugsicherung (DSNA/SIA, Stand 12.10.2017). Es ist für Lotsen geschrieben, die Sätze stehen wörtlich darin. Das Englische ist dort nicht immer eine wörtliche Übersetzung. Buchstaben mit Strich werden einzeln gesprochen. Wie man auf einem Platz funkt, steht außerdem auf der VAC-Karte. <a href="${esc(Fu.src.u)}" target="_blank" rel="noopener">Quelle öffnen</a></p></div>`)+
(Fu.g.map(g=>{const it=g.i.filter(x=>!q||txt(x).includes(q));return it.length?`<h3 class="lkh">${bi(g.h[0],g.h[1])}</h3>`+it.map(card).join(""):""}).join("")||`<p class="n">Nichts gefunden.</p>`)}).catch(()=>{$("lbody").innerHTML=`<p class="n">Öffne die App einmal mit Internet, danach geht es auch offline.</p>`})}
/* FR Planung: Checkliste (lib/fr-plan.js), Häkchen bleiben gespeichert (frp), Löschen mit zweitem Tippen */
let FRR=0;
const PLN=()=>LTAB=="DE Planung"?{D:window.DEPLAN||[],s:"dep",h:["Flight planning checklist","Checkliste für die Planung eines VFR-Flugs in Deutschland"]}:LTAB=="FR IFR Planung"?{D:window.FRPLANI||[],s:"frpi",h:["IFR flight planning checklist","Checkliste für die Planung eines IFR-Flugs in Frankreich"]}:{D:window.FRPLAN||[],s:"frp",h:["Flight planning checklist","Checkliste für die Planung eines VFR-Flugs in Frankreich"]};
function libPlan(){const T0=LTAB;loadA().then(J=>{if(LTAB!=T0)return;const Z=PLN(),q=LBQ,D=S(Z.s,{}),L=Z.D.map((x,n)=>[x,n]).filter(([x])=>!q||(x.h.join(" ")+" "+x.t).toLowerCase().includes(q)),done=Z.D.filter((x,n)=>D[n]).length;
$("lbody").innerHTML=`<div class="box aiph"><p>${bi(Z.h[0],Z.h[1])}</p><p class="rsrc">Reines Infomaterial. ${T0=="DE Planung"?"Aktuelle NOTAM und SUP AIP prüfst du selbst bei der DFS (Deutsche Flugsicherung), sie stehen hier nicht. Grundlage sind deutsche Gesetze und die europäischen Regeln in dieser Bibliothek":"Aktuelle NOTAM und SUP AIP prüfst du selbst beim SIA, sie stehen hier nicht. Die Werte stammen aus den Abschnitten der AIP in dieser Bibliothek"}, jeder Schritt zeigt seine Fundstelle.</p><p class="rsrc">${done} von ${Z.D.length} erledigt ${done?`<button class="lsr" data-frr="1" id="frr">${FRR?"Nochmal tippen: alle Häkchen löschen":"Häkchen löschen"}</button>`:""}</p></div>`+
(L.map(([x,n])=>`<div class="box fpl${D[n]?" dn":""}"><label class="fpt"><input type="checkbox" data-fp="${n}"${D[n]?" checked":""}><span><small>${n+1}</small><b>${bi(x.h[0],x.h[1])}</b></span></label>${libTxt(x.t)}<div class="faqk">${x.k.filter(k=>J.rules[k]).map(k=>`<button class="lsr" data-k="${esc(k)}"><small>${esc(k)}</small> ${esc(J.rules[k].t)}</button>`).join("")}${x.l?`<button class="lsr" data-l="${esc(x.l)}">${bi("Tab","Zum Reiter")}: ${esc(x.l)}</button>`:""}</div></div>`).join("")||`<p class="n">Nichts gefunden.</p>`);
$("lbody").onchange=v=>{const c=v.target.closest("[data-fp]");if(!c)return;const k=PLN().s,d=S(k,{});if(c.checked)d[c.dataset.fp]=1;else delete d[c.dataset.fp];P(k,d);FRR=0;libPlan()}}).catch(()=>{$("lbody").innerHTML=`<p class="n">Öffne die App einmal mit Internet, danach geht es auch offline.</p>`})}
/* FR Wetter: Fragen zum Flugwetter (lib/fr-wx.js) mit wörtlichen Zitaten aus dem Guide aviation */
const LWX={"FR Wetter":{d:()=>window.FRWX,h:["Aviation weather in France","Kurze Antworten auf Deutsch. Grundlage ist der „Guide aviation 2024“ von Météo-France; unter jeder Antwort steht der Originalsatz."],src:`<a href="https://aviation.meteo.fr/documentation/guide_aviation.pdf" target="_blank" rel="noopener">Météo-France, Guide aviation 2024 (PDF)</a>. Das ist Lernstoff, kein Wetterbriefing. Aktuelles Wetter: aviation.meteo.fr oder aviationweather.gov.`,o:"Originalsätze aus dem Guide, Seite "},
"FR Platzrunde":{d:()=>window.FRCIRC,h:["Aerodrome circuit in France","Kurze Antworten auf Deutsch zur Platzrunde und zum Einflug. Grundlage ist die französische Verordnung vom 12. Juli 2019; unter jeder Antwort steht der Originalsatz."],src:`<a href="https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038864224" target="_blank" rel="noopener">Arrêté du 12 juillet 2019 (Légifrance)</a>, Fassung aus dem Journal officiel vom 2. August 2019. Spätere Änderungen sind hier nicht geprüft. Die besonderen Regeln eines Platzes stehen auf seiner VAC-Karte und gehen vor.`,o:"Originalsätze aus der Verordnung, Abschnitt "}};
function libWx(){const T0=LTAB,C=LWX[T0];loadA().then(J=>{if(LTAB!=T0)return;const q=LBQ,F=(C.d()||[]).filter(x=>!q||(x.q+" "+x.a+" "+x.z.join(" ")).toLowerCase().includes(q));
$("lbody").innerHTML=`<div class="box aiph"><p>${bi(C.h[0],C.h[1])}</p><p class="rsrc">Quelle: ${C.src}</p></div>`+(F.map(x=>`<details class="box faq"${q?" open":""}><summary><b>${esc(x.q)}</b></summary>${libTxt(x.a)}<details class="orig"><summary>${bi("Original (French)",C.o+x.p.join(", "))}</summary>${x.z.map(z=>`<blockquote class="rq">${esc(z)}</blockquote>`).join("")}</details>${(x.k||[]).length?`<p class="rsrc">${bi("AIP France","Passender Abschnitt in der Bibliothek")}</p><div class="faqk">${x.k.map(k=>`<button class="lsr" data-k="${esc(k)}"><small>${esc(k)}</small> ${esc(J.rules[k]?J.rules[k].t:"")}</button>`).join("")}</div>`:""}</details>`).join("")||`<p class="n">Nichts gefunden.</p>`)}).catch(()=>{$("lbody").innerHTML=`<p class="n">Öffne die App einmal mit Internet, danach geht es auch offline.</p>`})}
/* FR Fragen: Kurzantworten (lib/fr-faq.js) mit Sprung in den Abschnitt */
function libFaq(){const T0=LTAB;loadA().then(J=>{if(LTAB!=T0)return;const q=LBQ,DE=T0=="DE Fragen",F=((DE?window.DEFAQ:T0=="FR IFR"?window.FRIFR:window.FRFAQ)||[]).filter(x=>!q||(x.q+" "+x.a+" "+(x.z||[]).join(" ")).toLowerCase().includes(q));
$("lbody").innerHTML=`<div class="box aiph"><p>${bi("Quick answers",DE?"Kurze Antworten. Grundlage sind deutsche Gesetze und die europäischen Regeln in dieser Bibliothek.":"Kurze Antworten. Die Werte stammen aus den Abschnitten der AIP Frankreich in dieser Bibliothek.")}</p><p class="rsrc">Das ist eine Übersicht, keine Flugvorbereitung. Im Zweifel gilt der Originaltext im Abschnitt, aktuelle NOTAM und die ${DE?"Karte":T0=="FR IFR"?"Instrumentenanflugkarte (IAC)":"VAC-Karte"} des Platzes.</p></div>`+(F.map(x=>`<details class="box faq"${q?" open":""}><summary><b>${esc(x.q)}</b></summary>${libTxt(x.a)}${(x.z||[]).map(z=>`<blockquote class="rq">${esc(z)}</blockquote>`).join("")}<p class="rsrc">${bi("Details","Mehr dazu im Abschnitt")}</p><div class="faqk">${x.k.filter(k=>J.rules[k]).map(k=>`<button class="lsr" data-k="${esc(k)}"><small>${esc(k)}</small> ${esc(J.rules[k].t)}</button>`).join("")}${x.l?`<button class="lsr" data-l="${esc(x.l)}">${bi("Tab","Zum Reiter")}: ${esc(x.l)}</button>`:""}</div>${x.x?`<p class="rsrc">Weitere Quelle: ${esc(x.x)}</p>`:""}</details>`).join("")||`<p class="n">Nichts gefunden.</p>`)}).catch(()=>{$("lbody").innerHTML=`<p class="n">Öffne die App einmal mit Internet, danach geht es auch offline.</p>`})}
/* Privater Bereich: PDFs nur für den Besitzer, im eigenen Cloudflare-Worker (kostenlos), Passwort liegt nur dort und auf diesem Gerät */
const PRIVW="https://meteo-privat.meteo-karten.workers.dev/";
const privFetch=(path,o={})=>fetch(PRIVW+path,{cache:"no-store",...o,headers:{...(o.headers||{}),authorization:"Bearer "+S("privpw","")}});
const privMsg={e:"no-password",wrong:"wrong-password"};
function privSize(n){return n>=1048576?(n/1048576).toFixed(1).replace(".",",")+" MB":Math.max(1,Math.round(n/1024))+" KB"}
async function libPriv(){const B=$("lbody");
const login=m=>{B.innerHTML=`<div class="box"><p>${m||"Nur für dich: Passwort eingeben. Das Passwort legst du selbst bei Cloudflare fest und gibst es nur hier ein."}</p><div class="inp"><input id="ppw" type="password" placeholder="Passwort" autocomplete="current-password"><button id="pgo">Anmelden</button></div></div>`;$("pgo").onclick=async()=>{P("privpw",$("ppw").value);libPriv()}};
if(!S("privpw",""))return login();
B.innerHTML=`<p class="n">Lädt …</p>`;let r;
try{r=await privFetch("list")}catch(e){B.innerHTML=`<p class="n">Keine Verbindung. Dieser Bereich braucht Internet.</p>`;return}
if(r.status==503){B.innerHTML=`<p class="box">Das Passwort ist bei Cloudflare noch nicht festgelegt. Anleitung: im Chat nachfragen.</p>`;return}
if(r.status==401){P("privpw","");return login("Falsches Passwort. Bitte noch einmal.")}
if(!r.ok){B.innerHTML=`<p class="n">Fehler ${r.status}.</p>`;return}
const L=(await r.json()).files.sort((a,b)=>a.name.localeCompare(b.name,"de",{numeric:true}));
B.innerHTML=`<div class="box"><p>Eigene PDFs, zum Beispiel einzelne Seiten der AIP. Nur mit deinem Passwort sichtbar, nicht im öffentlichen Code. Zum Öffnen braucht es Internet. Mehrere Dateien auf einmal wählen geht. Gleicher Dateiname ersetzt die alte Datei (praktisch beim Aktualisieren der AIP). Größe bis 24 MB pro Datei.</p><label class="lnk" style="cursor:pointer">PDFs hochladen<input id="pup" type="file" accept="application/pdf,.pdf" multiple hidden></label> <button id="pout">Abmelden</button><p id="pst" class="rsrc"></p></div>
${L.length?L.map(f=>`<div class="box"><h3>${esc(f.name.replace(/\.pdf$/i,""))}</h3><p class="rsrc">${esc(privSize(f.size||0))}${f.date?" · hochgeladen "+esc(f.date):""}</p><button data-o="${esc(f.name)}">Öffnen</button> <button data-d="${esc(f.name)}">Löschen</button></div>`).join(""):`<p class="n">Noch nichts hochgeladen.</p>`}`;
$("pout").onclick=()=>{P("privpw","");libPriv()};
$("pup").onchange=async e=>{const st=$("pst");let ok=0;const fs=[...e.target.files];for(const [i,f] of fs.entries()){st.textContent=`Lade hoch ${i+1}/${fs.length}: ${f.name}`;
if(f.size>24*1048576){st.textContent=`${f.name}: zu groß (über 24 MB). Bitte in kleinere Teile teilen.`;return}
try{const q=await privFetch("file",{method:"PUT",headers:{"x-name":encodeURIComponent(f.name),"content-type":"application/pdf"},body:f});if(!q.ok){st.textContent=`${f.name}: Fehler ${q.status}`;return}ok++}catch(x){st.textContent=`${f.name}: keine Verbindung`;return}}
libPriv()};
B.onclick=async v=>{const b=v.target.closest("[data-o],[data-d]");if(!b)return;
if(b.dataset.d){if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="Wirklich löschen?";setTimeout(()=>{b.dataset.arm="";b.textContent="Löschen"},4000);return}
await privFetch("file?name="+encodeURIComponent(b.dataset.d),{method:"DELETE"});libPriv();return}
const w=window.open("","_blank");b.textContent="Lädt …";
try{const q=await privFetch("file?name="+encodeURIComponent(b.dataset.o));if(!q.ok)throw 0;const u=URL.createObjectURL(await q.blob());b.textContent="Öffnen";
if(w)w.location.href=u;else{b.outerHTML=`<a class="lnk" href="${u}" target="_blank" rel="noopener">PDF anzeigen</a>`}}catch(x){if(w)w.close();b.textContent="Fehler, nochmal tippen"}}}
function libBody(){const T=LIBTABS.find(x=>x.id==LTAB);if(T.kind=="air"){libAir();return}if(T.kind=="priv"){libPriv();return}if(T.kind=="links"){libLinks();return}if(T.kind=="faq"){libFaq();return}if(T.kind=="wx"){libWx();return}if(T.kind=="funk"){libFunk();return}if(T.kind=="plan"){libPlan();return}if(T.kind=="aip"){$("lbody").innerHTML=libAip(T.cc);return}
(T.aip?loadA():loadR()).then(J=>{if(LTAB==T.id)$("lbody").innerHTML=(T.cc?libAipDev(T):"")+(T.id=="AIP FR AD"?libVac(J):"")+(libRules(T,J)||`<p class="n">Nichts gefunden.</p>`)}).catch(()=>{$("lbody").innerHTML=`<p class="n">Die Regeltexte konnten nicht geladen werden. Öffne die App einmal mit Internet, danach geht es auch offline.</p>`})}
/* Text mit Absätzen (Leerzeile) und Listen (Zeilen mit "- " oder "1. ") */
function libTxt(t){return t.split("\n\n").map(p=>{let h="",L=null;for(const l of p.split("\n")){const m=l.match(/^(- |\d+\. )(.*)/),g=m?(m[1]=="- "?"ul":"ol"):null;if(g!=L){if(L)h+=`</${L}>`;if(g)h+=`<${g}>`;L=g}h+=m?`<li>${escI(m[2])}</li>`:`<p>${escI(l)}</p>`}return h+(L?`</${L}>`:"")}).join("")}
/* Ein Abschnitt: deutsche Erklärung mit Werten, darunter der Originaltext zum Aufklappen */
function libSec(k,J,main){const R=J.rules,r=R[k],X=libDE(k),ch=J.changed[k];
return`<div class="box lsec${main?" main":""}" data-k="${esc(k)}"><h3><small>${esc(k)}</small>${esc(r.t)}</h3>${ch?`<p class="rchg">${bi("Changed on "+ch+": the explanation may be outdated, compare with the original","Am "+ch+" geändert: Erklärung kann veraltet sein, mit dem Original vergleichen")}</p>`:""}
${X?`<div class="rexp">${libTxt(X[0])}${libFig(r.x,X[0])}${X[1].length?`<dl class="rval">${X[1].map(v=>`<dt>${esc(v[0])}</dt><dd>${esc(v[1])}</dd>`).join("")}</dl>`:""}</div>`:`<p class="n">Die deutsche Erklärung zu diesem Abschnitt folgt. Bis dahin steht unten der Originaltext.</p>`}
${libOrig(k,r)}</div>`}
/* Originaltext zum Aufklappen. AIP: mit Suchbegriff nur passende Zeilen (lange Tabellen wie Sperrgebiete) */
/* Tabelle nach Suchbegriff: Treffer-Zeilen, dazu ihre Überschrift; passt die Überschrift, bleibt die ganze Gruppe */
function libFilt(t,q){const m=w=>w.join(" ").toLowerCase().includes(q),ttl=w=>w[0]&&w[0].trim()&&w.slice(2).every(c=>!c||!c.trim());
const out=[t[0]],groups=[];let cur={t:null,r:[]};for(const w of t.slice(1)){if(ttl(w)){groups.push(cur);cur={t:w,r:[]}}else cur.r.push(w)}groups.push(cur);
for(const G of groups){if(G.t&&m(G.t)){out.push(G.t,...G.r);continue}const keep=[];G.r.forEach((w,i)=>{if(m(w)){if(w.length==2&&i&&!keep.includes(G.r[i-1]))keep.push(G.r[i-1]);keep.push(w)}});if(keep.length){if(G.t)out.push(G.t);out.push(...keep)}}
return out}
function libOrig(k,r){let x=r.x,q=(isFR(k)||isDE(k))&&LBQ&&JSON.stringify(x).toLowerCase().includes(LBQ)?LBQ:"",n="";
if(q){x=x.map(t=>typeof t=="string"?(t.toLowerCase().includes(q)?t:null):(t=libFilt(t,q)).length>1?t:null).filter(Boolean);n=`<p class="rchg lflt">${bi("Only lines with “"+LBQ+"”","Nur Zeilen mit „"+LBQ+"“. Suche leeren für den ganzen Text.")}</p>`}
return`<details class="orig"${q?" open":""}><summary>${bi("Show original text",isFR(k)?"Originaltext anzeigen (Englisch, Tabellen zweisprachig)":isDE(k)?"Gesetzestext anzeigen":"Originaltext anzeigen (Englisch)")}</summary>${n}${rBody(x,null)}<p class="rsrc">${esc(r.s)}${r.d?" · applicable from "+esc(r.d):""}</p></details>`}
/* Bilder des Originals, die die deutsche Erklärung nicht selbst zeigt */
function libFig(x,de){const f=rImgs(x).filter(i=>!de.includes(i));return f.length?`<div class="rfig"><h4>${bi("Figures","Abbildungen aus dem Original")}</h4>${f.map(escI).join("")}</div>`:""}
function libOpen(k){const P=$("rd");P.hidden=false;document.body.classList.add("noscroll");$("rdh").innerHTML=`<small>${esc(k)}</small>`;$("rdb").innerHTML=`<p class="n">Lädt …</p>`;$("rdx").focus();$("rd").scrollTop=0;
loadK(k).then(J=>{const R=J.rules;if(!R[k]){$("rdb").innerHTML=`<p class="n">Abschnitt ${esc(k)} nicht gefunden.</p>`;return}
const kids=Object.keys(R).filter(x=>R[x].p==k&&x!=k),st=rSet(J,k);$("rdh").innerHTML=`<small>${esc(k)}</small>${esc(R[k].t)}`;
$("rdb").innerHTML=libSec(k,J,1)+rNat(k)+(kids.length?`<h3 class="lkh">${bi("AMC & GM","Nachweisverfahren (AMC) und Erläuterungen (GM)")}</h3>`+kids.map(x=>libSec(x,J,0)).join(""):"")+
`<p class="rsrc">Quelle: ${esc(st.source)}, ${esc(st.rev)} · wird jede Woche automatisch geprüft<br><a href="${esc(R[k].u||st.url)}" target="_blank" rel="noopener">${isFR(k)?"sia.aviation-civile.gouv.fr":isDE(k)?"gesetze-im-internet.de":"easa.europa.eu"}</a></p>`}).catch(()=>{$("rdb").innerHTML=`<p class="n">Der Originaltext konnte nicht geladen werden. Öffne die App einmal mit Internet, danach geht es auch offline.</p>`})}
$("lib").onclick=v=>{const b=v.target.closest("button");if(!b)return;if(b.dataset.frr){if(FRR){P(PLN().s,{});FRR=0}else FRR=1;libPlan();return}if(b.dataset.l){LTAB=b.dataset.l;LBQ="";FRR=0;P("ltab",LTAB);lib();return}if(b.dataset.k)libOpen(b.dataset.k)};
