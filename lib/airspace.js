/* Luftraum-Bild für die Bibliothek: Schnittgrafik Deutschland und Frankreich, Ampel je Luftraumklasse (nur VFR).
   Alle Werte stammen aus Quellen und werden von test/airspace.test.mjs dagegen geprüft:
   - SERA Anhang 4 (Dienste, Funk, Freigabe), SERA.6001, SERA.5001 Tabelle S5-1, SERA.5005(b), SERA.6005, SERA.13001: data/rules.json
   - Frankreich: AIP ENR 1.4.1 und 1.4.2 (Stand AIRAC im data/aip-fr.json)
   - Deutschland: AIP VFR ENR 1-1 (Luftraumstruktur) und ENR 1-3 (Klassifizierung), Bilder in test/fixtures/, dazu national.js
   Höhen: Zahl in ft. Boden = über Grund (AGL), FL = Flugfläche. Der Maßstab des Bildes ist absichtlich nicht linear. */
window.AIRSPACE={
src:{SERA:"SERA Anhang 4, SERA.6001, SERA.5001 Tabelle S5-1 (EASA Easy Access Rules)",
 DE:{name:"Deutschland",en:"Germany",stand:"AIP VFR Deutschland, gültig ab 10 DEC 2026, ENR 1-1 und ENR 1-3",url:"https://aip.dfs.de/BasicVFR"},
 FR:{name:"Frankreich",en:"France",stand:"AIP France ENR 1.4.1 und 1.4.2",url:"https://www.sia.aviation-civile.gouv.fr/"}},
/* Höhe (ft) -> y im Bild. Stützpunkte, dazwischen linear */
scale:[[0,0],[1000,40],[2500,90],[3000,102],[10000,190],[11500,208],[19500,270],[66000,350]],
/* Ampel je Klasse für VFR, nach SERA Anhang 4 (Zeilen "VFR"): light g=frei, a=nur mit Freigabe, r=verboten; clr=Freigabe, radio=Funk */
classes:{
A:{light:"r",clr:1,radio:1,sep:"Alle werden gestaffelt",txt:"VFR ist in Klasse A nicht erlaubt, nur IFR."},
B:{light:"a",clr:1,radio:1,sep:"Alle werden gestaffelt",txt:"VFR ist erlaubt, aber nur mit Freigabe und dauernder Funkverbindung."},
C:{light:"a",clr:1,radio:1,sep:"VFR wird von IFR gestaffelt, nicht von anderem VFR",txt:"Nur mit Freigabe: vor dem Einflug anrufen und die Freigabe abwarten. Dauernd Funkkontakt."},
D:{light:"a",clr:1,radio:1,sep:"VFR wird nicht gestaffelt, bekommt Verkehrsinformation",txt:"Nur mit Freigabe: vor dem Einflug anrufen und die Freigabe abwarten. Dauernd Funkkontakt."},
E:{light:"g",clr:0,radio:0,sep:"VFR wird nicht gestaffelt, Verkehrsinformation soweit möglich",txt:"Frei: ohne Freigabe und ohne Funkpflicht. Außer das Gebiet ist als RMZ oder TMZ ausgewiesen (siehe unten)."},
F:{light:"g",clr:0,radio:0,sep:"Keine Staffelung, Fluginformation auf Anfrage",txt:"Frei: ohne Freigabe. Funk nur, wenn eine RMZ ausgewiesen ist."},
G:{light:"g",clr:0,radio:0,sep:"Keine Staffelung, Fluginformation auf Anfrage",txt:"Frei: ohne Freigabe und ohne Funkpflicht. Außer das Gebiet ist als RMZ oder TMZ ausgewiesen (siehe unten)."}},
/* Sonderzonen (SERA.6005, SERA.5005(b)) */
zones:[
{id:"CTR",en:"Control zone (CTR)",de:"Kontrollzone",light:"a",t:"Reicht vom Boden bis zu einer Obergrenze, die auf der Karte steht. Einflug nur mit Freigabe. Ohne Freigabe darf man bei gemeldetem Wetter unter 1 500 ft Wolkenuntergrenze oder 5 km Bodensicht weder starten noch landen noch in die Platzrunde einfliegen.",s:"SERA.5005(b), SERA.6001"},
{id:"RMZ",en:"Radio mandatory zone (RMZ)",de:"Gebiet mit Funkpflicht",light:"a",t:"Du musst zuhören und vor dem Einflug einen Erstanruf machen (Stationsname, Rufzeichen, Flugzeugtyp, Position, Höhe, Absicht). Eine Freigabe ist nicht nötig, außer die Klasse darunter verlangt sie.",s:"SERA.6005(a)"},
{id:"TMZ",en:"Transponder mandatory zone (TMZ)",de:"Gebiet mit Transponderpflicht",light:"a",t:"Transponder mit Mode A und C oder Mode S muss an sein, mit dem veröffentlichten oder zugewiesenen Code.",s:"SERA.6005(b)"},
{id:"ALL",en:"Always",de:"Immer",light:"g",t:"Hat dein Flugzeug einen funktionierenden Transponder, schaltest du ihn immer ein, auch ohne Funkkontakt. IDENT nur auf Bitte der Flugverkehrskontrolle.",s:"SERA.13001"}],
countries:{
DE:{used:["C","D","E","G"],
 ticks:[[0,"Boden"],[2500,"2 500 ft AGL"],[10000,"FL 100"],[19500,"FL 195"],[66000,"FL 660"]],
 cols:[{id:"free",en:"Open airspace",de:"Freier Luftraum",x:[0,1],bands:[[0,2500,"G","bis 2 500 ft AGL, in Teilen nur bis 1 000 ft AGL"],[2500,10000,"E","bis FL 100"],[10000,66000,"C","FL 100 bis FL 660"]]},
  {id:"ctr",en:"Control zone",de:"Kontrollzone",x:[1,2],bands:[[0,3000,"D","bis Obergrenze laut Karte",1]]}],
 extra:{D:"Außerhalb der Kontrollzone: Funkkontakt spätestens 5 Minuten vor dem Einflug aufnehmen, Freigabe nur mit eingeschaltetem Transponder (AIP VFR ENR 1-11).",
  E:"Transponder: Motorflugzeuge brauchen ihn oberhalb 5 000 ft MSL oder 3 500 ft über Grund, der höhere Wert gilt. Code 7000 mit Höhenübermittlung (AIP VFR ENR 1-1, ENR 1-17).",
  G:"Zeigt die Karte ein Gebiet mit Funkpflicht (RMZ) oder Transponderpflicht (TMZ), gilt dort deren Pflicht (AIP VFR ENR 1-1, ENR 1-20)."},
 note:"Die Grafik zeigt den Normalfall. Rund um Flughäfen zeigt ENR 1-1 zusätzlich Flächen mit C/D, deren Höhen stehen auf der Karte. Das Alpengebiet hat eine eigene Struktur (ENR 1-1). FL 195 ist die Obergrenze für VFR (SERA.5005(d)); alles darüber ist Klasse C (SERA.6001(b))."},
FR:{used:["C","D","E","G"],
 ticks:[[0,"Boden"],[3000,"3 000 ft ASFC"],[11500,"FL 115"],[19500,"FL 195"],[66000,"FL 660"]],
 cols:[{id:"free",en:"Open airspace",de:"Freier Luftraum",x:[0,1],bands:[[0,11500,"G","bis FL 115 oder 3 000 ft ASFC (höherer Wert)"],[11500,19500,"D","bis FL 195 (LTA)"],[19500,66000,"C","FL 195 bis FL 660 (UTA)"]]},
  {id:"ctr",en:"Control zone",de:"Kontrollzone",x:[1,2],bands:[[0,3000,"D","Klasse und Obergrenze laut AIP AD 2.17",1]]}],
 extra:{D:"Über den Alpen und Pyrenäen ist ein Teil der LTA stattdessen Klasse E (Obergrenzen in ENR 1.4.2).",
  E:"Klasse E gibt es nur in Teilen der LTA über Alpen und Pyrenäen. Obergrenzen je Teilgebiet FL 125 bis FL 195 (ENR 1.4.2).",
  G:"RMZ und TMZ gelten zusätzlich zur Klasse (AIP ENR 1.4.1)."},
 note:"FL 195 ist die Obergrenze der Fluginformationsgebiete (FIR) und für VFR (SERA.5005(d)). Klasse G gilt aber nur im unteren Teil, darüber liegt die LTA als D. Die Grafik zeigt den Normalfall. Anflugkontrollbereiche (TMA) und Luftstraßen sind eigene Flächen: Klasse und Grenzen stehen in AIP ENR 2.1 und ENR 3.1."}},
/* Sicht und Wolkenabstand, SERA Tabelle S5-1 */
vmc:[
{k:"≥ FL 100 (10 000 ft AMSL)",cls:"A B C D E F G",vis:"8 km",cl:"1 500 m seitlich, 300 m (1 000 ft) senkrecht"},
{k:"Unter FL 100, über 3 000 ft AMSL oder 1 000 ft über Grund (der höhere Wert)",cls:"A B C D E F G",vis:"5 km",cl:"1 500 m seitlich, 300 m (1 000 ft) senkrecht"},
{k:"Bis 3 000 ft AMSL oder 1 000 ft über Grund (der höhere Wert)",cls:"A B C D E",vis:"5 km",cl:"1 500 m seitlich, 300 m (1 000 ft) senkrecht"},
{k:"Bis 3 000 ft AMSL oder 1 000 ft über Grund (der höhere Wert)",cls:"F G",vis:"5 km",cl:"frei von Wolken, Boden in Sicht"}],
gnote:"Liegt die Übergangshöhe unter 10 000 ft, gilt FL 100 statt 10 000 ft. In F und G unten darf die zuständige Behörde die Sicht auf 1 500 m senken (bei höchstens 140 kt IAS oder wenig Verkehr) und für Hubschrauber auf 800 m. In Deutschland ist das so umgesetzt (AIP VFR ENR 1-3)."};
/* ===== Darstellung (von app.js in der Bibliothek aufgerufen) ===== */
window.airView=function(st,esc,bi){
const A=window.AIRSPACE,cc=st.cc,C=A.countries[cc],H=380,W=340,X0=84,GAP=14,CW=(W-X0-GAP-6)/2;
const Y=f=>{const s=A.scale;for(let i=1;i<s.length;i++)if(f<=s[i][0]){const[a,ya]=s[i-1],[b,yb]=s[i];return H-(ya+(yb-ya)*(f-a)/(b-a))}return H-s[s.length-1][1]};
const LT={g:"Frei",a:"Freigabe nötig",r:"Verboten"},cls=st.sel,K=A.classes[cls];
let svg=`<svg class="ac-svg" viewBox="0 0 ${W} ${H+34}" role="img" aria-label="Luftraum-Schnittbild ${esc(A.src[cc].name)}">`;
for(const [f,l] of C.ticks){const y=Y(f);svg+=`<line x1="${X0-6}" x2="${W}" y1="${y}" y2="${y}" class="ac-tk"/>`+(l?`<text x="${X0-9}" y="${y+4}" text-anchor="end" class="ac-tt">${esc(l)}</text>`:"")}
C.cols.forEach((c,i)=>{const x=X0+i*(CW+GAP);
 for(const [f,t,k,lab,open] of c.bands){const y1=Y(t),y0=Y(f),h=y0-y1,on=k==cls,L=A.classes[k].light;
  svg+=`<g class="ac-b ac-${k}${on?" on":""}" data-ac="${k}" tabindex="0" role="button" aria-label="Klasse ${k}: ${esc(lab)}"><rect x="${x}" y="${y1}" width="${CW}" height="${h}" rx="4"${open?` stroke-dasharray="5 3"`:""}/><text x="${x+10}" y="${y1+Math.min(26,h/2+8)}" class="ac-k">${k}</text><circle cx="${x+CW-14}" cy="${y1+Math.min(16,h/2)}" r="6" class="ac-l ac-l${L}"/>`;
  if(h>44){const w=Math.floor(CW/6.2),ws=lab.split(" "),ln=[];let cur="";for(const q of ws){if((cur+" "+q).trim().length>w){ln.push(cur);cur=q}else cur=(cur+" "+q).trim()}ln.push(cur);
   svg+=ln.slice(0,3).map((q,j)=>`<text x="${x+10}" y="${y1+(h>70?44:34)+j*12}" class="ac-s">${esc(q)}</text>`).join("")}
  svg+=`</g>`}
 svg+=`<text x="${x+CW/2}" y="${H+16}" text-anchor="middle" class="ac-c">${esc(c.de)}</text>`});
svg+=`<rect x="${X0-6}" y="${H}" width="${W-X0+6}" height="5" class="ac-gr"/></svg>`;
const used=C.used.map(k=>`<button class="ac-p ac-${k}${k==cls?" on":""}" data-ac="${k}"><b>${k}</b><i class="ac-l ac-l${A.classes[k].light}"></i></button>`).join("");
const vm=A.vmc.filter(r=>r.cls.split(" ").includes(cls)),ex=C.extra[cls];
const card=`<div class="box ac-card ac-${cls}"><div class="ac-h"><b>${esc(cls)}</b><span class="ac-v ac-v${K.light}"><i class="ac-l ac-l${K.light}"></i>${LT[K.light]}</span></div><p class="ac-t">${esc(K.txt)}</p>
<dl class="rval"><dt>Freigabe</dt><dd>${K.clr?"Ja, vor dem Einflug":"Nein"}</dd><dt>Funk</dt><dd>${K.radio?"Dauernde Sprechverbindung":"Nicht nötig (außer RMZ)"}</dd><dt>Staffelung</dt><dd>${esc(K.sep)}</dd>${K.light=="r"?"":`<dt>Tempo</dt><dd>${cls=="A"||cls=="B"?"Keine Grenze":"Höchstens 250 kt IAS unter 3 050 m (10 000 ft) AMSL"}</dd>`}</dl>
${K.light=="r"?"":`<h4>${bi("VMC minima","Sicht und Wolkenabstand")}</h4><dl class="rval">${vm.map(r=>`<dt>${esc(r.vis)}</dt><dd>${esc(r.k)}: ${esc(r.cl)}</dd>`).join("")}</dl>`}
${ex?`<p class="ac-x"><b>${esc(A.src[cc].name)}:</b> ${esc(ex)}</p>`:""}</div>`;
const zones=`<h3 class="lch">${bi("Zones on top","Zonen, die zusätzlich gelten")}</h3><div class="ac-z">${A.zones.map(z=>`<div class="box ac-zn"><h4><i class="ac-l ac-l${z.light}"></i>${bi(z.en,z.de)}</h4><p>${esc(z.t)}</p><small>${esc(z.s)}</small></div>`).join("")}</div>`;
const sera=`<details class="box"><summary>${bi("All classes (SERA)","Alle Klassen A bis G nach SERA")}</summary><div class="ac-all">${Object.keys(A.classes).map(k=>{const q=A.classes[k];return`<p><span class="ac-l ac-l${q.light}"></span><b>${k}</b> ${esc(q.txt)}</p>`}).join("")}</div><p class="rsrc">${esc(A.src.SERA)}</p></details>`;
return`<nav class="seg" id="acc">${["DE","FR"].map(c=>`<button data-acc="${c}" class="${c==cc?"on":""}">${esc(A.src[c].name)}</button>`).join("")}</nav>
<p class="rsrc ac-ref">${bi("Airspace seen from the side","Luftraum von der Seite: tippe auf einen Bereich")}</p>
<div class="box ac-fig">${svg}<div class="ac-pick">${used}</div><p class="rsrc">Der Maßstab ist nicht linear. Ampel: grün = ohne Freigabe, gelb = Freigabe nötig, rot = verboten (für VFR).</p></div>${card}${zones}${sera}
<div class="box"><p>${esc(C.note)}</p><p class="rsrc">Quelle: ${esc(A.src[cc].stand)} · SERA: ${esc(A.src.SERA)}<br><a href="${esc(A.src[cc].url)}" target="_blank" rel="noopener">${esc(A.src[cc].url.replace(/^https:\/\/|\/$/g,""))}</a><br><b>Nur Lernhilfe, nicht zum Navigieren.</b> Vor jedem Flug zählen die aktuelle Luftfahrtkarte und die AIP.</p></div>`};
