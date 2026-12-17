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

/* ===== Frankreich: Schichtenbild (Grundschicht G, Blöcke darüber), Abkürzungen, Anleitung ===== */
window.AIRSPACE.fr={
base:{cls:"G",to:19500,t:"Ganzer Luftraum vom Boden bis FL 195: Fluginformationsgebiet (FIR), Klasse G, wo kein Block liegt (AIP ENR 1.4.2)."},
uta:{from:19500,to:66000,cls:"C",t:"Oberer Kontrollbereich (UTA), Klasse C, von FL 195 bis FL 660. VFR ist über FL 195 grundsätzlich nicht erlaubt, Ausnahmen gibt es nur mit Genehmigung (SERA.5005(d))."},
/* x: Anteil der Breite; from/to in ft; open: gestrichelt (Höhe je Eintrag verschieden) */
blocks:[
{id:"LTA",abbr:"LTA",x:[0,1],from:11500,to:19500,cls:"D",lab:"LTA",lab2:"D, Berge E",light:"a",
 t:"Der untere Kontrollbereich ist kontrollierter Luftraum über dem Boden-G. Er beginnt bei FL 115 oder 3 000 ft über Grund, je nachdem, was höher ist, und reicht bis FL 195. Er ist Klasse D. Über Teilen von Alpen und Pyrenäen ist er Klasse E. Nicht dazu gehören TMA, Luftstraßen, CTA, CBA, TRA, TSA und Sperr-, Gefahren- und Beschränkungsgebiete: sie haben eigene Einträge.",
 ent:"Klasse D: Freigabe und dauernder Funk nötig. Im E-Teil über den Bergen frei.",s:"AIP ENR 1.4.2"},
{id:"CTA",abbr:"CTA",x:[.03,.31],from:11500,to:14500,cls:"C/D",lab:"CTA",lab2:"C / D",light:"a",open:1,
 t:"Ein Kontrollbereich liegt über dem Boden, zum Beispiel über einer TMA. Klasse und Höhen stehen je Eintrag in ENR 2.1. Häufig: FL 115 bis FL 145, zum Beispiel CTA AJACCIO (D) und CTA AQUITAINE (C).",
 ent:"Klasse C oder D: Freigabe und dauernder Funk nötig. Klasse steht im Eintrag.",s:"AIP ENR 2.1"},
{id:"TMA",abbr:"TMA",x:[.34,.63],from:2500,to:11500,cls:"D/E",lab:"TMA",lab2:"meist D",light:"a",open:1,
 t:"Ein Nahverkehrsbereich liegt um große Flughäfen, wo viele An- und Abflüge sind. Er ist in Teilflächen mit eigenen Höhen und Klassen geteilt, in ENR 2.1 stehen Klassen C, D und E, dazu in der TMA PARIS und der TMA VILLACOUBLAY auch Klasse A. Das Bild zeigt ein Beispiel mit TMA AJACCIO: D von 2 500 ft AMSL bis FL 115.",
 ent:"Je Teilfläche: D und C Freigabe nötig, E frei, A für VFR verboten. Immer den Eintrag in ENR 2.1 lesen.",s:"AIP ENR 2.1"},
{id:"CTR",abbr:"CTR",x:[.65,.79],from:0,to:3000,cls:"D",lab:"CTR",lab2:"D",light:"a",open:1,
 t:"Die Kontrollzone reicht vom Boden um einen Flugplatz bis zu einer Obergrenze, die je Flugplatz verschieden ist. Die Klasse und die Grenzen stehen im AIP-Teil AD 2.17 des Flugplatzes.",
 ent:"Freigabe vor dem Einflug. Bei Wolkenuntergrenze unter 1 500 ft oder Bodensicht unter 5 km ohne Freigabe weder starten noch landen noch in die Platzrunde.",s:"AIP ENR 1.4.1, SERA.5005(b)"},
{id:"PRD",abbr:"P / R / D",x:[.82,1],from:0,to:11500,cls:"",lab:"P·R·D",lab2:"",light:"r",open:1,
 t:"Verbotsgebiete (P, Prohibited), Beschränkungsgebiete (R, Restricted) und Gefahrengebiete (D, Danger) haben keine Luftraumklasse, sondern Höhen, Zeiten und Bedingungen in ENR 5.1. Bei P ist der Einflug rund um die Uhr verboten, außer mit besonderer Ausnahme. Bei R und D steht in der Spalte „Art der Beschränkung“ und in den Bedingungen, was gilt.",
 ent:"P: Einflug verboten. R und D: je Gebiet verboten oder nur mit Bedingungen. Zeiten und Bedingungen im Eintrag lesen.",s:"AIP ENR 5.1-1"},
{id:"TRA",abbr:"TRA / TSA / CBA",x:[.34,1],from:14500,to:19500,cls:"",lab:"TRA TSA CBA",lab2:"zeitweise",light:"a",open:1,
 t:"Zeitweise reservierte (TRA), zeitweise abgetrennte (TSA) und grenzüberschreitende (CBA) Gebiete sind nur zu bestimmten Zeiten aktiv. Ist eine TRA aktiv, darf anderer Verkehr unter Umständen hindurch. Eine aktive TSA oder CBA gilt als undurchlässig, außer es gibt besondere Vereinbarungen.",
 ent:"Aktiv: TRA vielleicht mit Erlaubnis durchfliegbar, TSA und CBA umfliegen. Nicht aktiv: frei nach Klasse darunter.",s:"AIP ENR 5.2-1, 5.2-2"}],
/* Abkürzungen: de = Erklärung; EN und FR kommen aus lib/abbr-fr.js (AIP GEN 2.2) */
gloss:[
["FIR","Der ganze Luftraum Frankreichs vom Boden bis FL 195, in dem es Fluginformation und Alarmdienst gibt. Wo kein anderer Block liegt, ist er Klasse G."],
["UIR","Das Gebiet darüber, ab FL 195."],
["UTA","Oberer Kontrollbereich, Klasse C, FL 195 bis FL 660. VFR ist darüber grundsätzlich nicht erlaubt."],
["LTA","Unterer Kontrollbereich, ab FL 115 oder 3 000 ft über Grund (der höhere Wert) bis FL 195, Klasse D, über Bergen teils E."],
["CTA","Kontrollbereich über dem Boden, zum Beispiel über einer TMA. Klasse C oder D. Höhen im Eintrag."],
["TMA","Nahverkehrsbereich um große Flughäfen, in Teilflächen mit eigenen Klassen und Höhen."],
["CTR","Kontrollzone vom Boden um einen Flugplatz. Einflug nur mit Freigabe."],
["ATZ","Flugplatz-Verkehrszone: Zone um einen Flugplatz."],
["RMZ","Gebiet mit Funkpflicht: zuhören und vor dem Einflug anrufen. Freigabe nicht nötig."],
["TMZ","Gebiet mit Transponderpflicht: Transponder an, Mode A/C oder S."],
["CBA","Gebiet, das über die Landesgrenze reicht. Wenn aktiv, gilt es als undurchlässig."],
["TRA","Zeitweise reserviertes Gebiet. Wenn aktiv, darf anderer Verkehr unter Umständen hindurch."],
["TSA","Zeitweise abgetrenntes Gebiet. Wenn aktiv, gilt es als undurchlässig."],
["PRD","P = Verbotsgebiet (Prohibited), R = Beschränkungsgebiet (Restricted), D = Gefahrengebiet (Danger). Namen wie „LF P 1“, „LF R 65“. Siehe AIP ENR 5.1."],
["SIV","Fluginformationssektor: Bereich, in dem eine Stelle Fluginformation für VFR-Flüge gibt, Frequenz im Eintrag."],
["FIS","Fluginformationsdienst: Information und Hilfe, keine Staffelung."],
["AFIS","Fluginformationsdienst auf einem Flugplatz ohne Kontrolle."],
["ATS","Alle Flugverkehrsdienste zusammen (Kontrolle, Information, Alarm)."],
["ACS","Streckenkontrolle: Kontrolldienst für das Gebiet zwischen den Flugplätzen."],
["APP","Anflugkontrolle: steuert An- und Abflüge im Umfeld des Flugplatzes."],
["SFC","Boden oder Wasseroberfläche."],
["ASFC","Über Grund, also Höhe über Boden oder Wasser."],
["AMSL","Über dem mittleren Meeresspiegel."],
["FL","Flugfläche: Höhe in 100 ft mit Standardluftdruck 1013 hPa, FL 100 sind 10 000 ft."],
["UNL","Unbegrenzt, keine Obergrenze."],
["TA","Übergangshöhe: bis hier QNH, darüber Standarddruck. Steht je TMA (z. B. 5000 ft)."],
["TRL","Übergangsfläche."],
["H24","Rund um die Uhr in Betrieb."],
["CAG","Allgemeiner Flugverkehr, im Gegensatz zum militärischen (CAM). Steht in den Einflugbedingungen."],
["CAM","Militärischer Flugverkehr."],
["VFR","Sichtflugregeln."],["IFR","Instrumentenflugregeln."]],
/* So liest man einen Eintrag */
legend:[
["Klasse und Ampel","Die Farbe links und der Buchstabe zeigen die Luftraumklasse. Die Ampel gilt für VFR: grün = frei, gelb = Freigabe nötig, rot = verboten (Klasse A)."],
["Oben und Unten","Die obere und untere Grenze. FL = Flugfläche, ft AMSL = über Meer, ft ASFC = über Grund, SFC = Boden, UNL = unbegrenzt. Stehen zwei Werte bei Unten, steht das so im Original: dort gilt, was für das Gebiet gilt."],
["Stelle, Dienst, Rufzeichen","Wer den Luftraum betreut (ACC, APP, FIS), welches Rufzeichen sie benutzen und in welcher Sprache (FR oder EN). Frequenzen stehen in AIP GEN 3.4."],
["Bemerkungen","Zeiten (H24 = rund um die Uhr), Ausnahmen, Hinweise. Der Text ist zuerst französisch, dann englisch."],
["Koordinaten","Der Verlauf der Grenze. Zum Navigieren nicht gedacht, dafür die Luftfahrtkarte benutzen. Zugeklappt, damit die Karten übersichtlich bleiben."]],
steps:[
["Wo bin ich und wie hoch?","Ort und Höhe bestimmen den Block. Unterhalb von FL 115 oder 3 000 ft über Grund ist ohne Block Klasse G."],
["Liegt dort ein Block?","Auf der Karte nach CTR, TMA, CTA und Gebieten suchen. Jeder hat einen Eintrag in ENR 2.1, 2.2 oder 5.x oder in AD 2.17."],
["Welche Klasse hat er?","G und E: frei. C und D: Freigabe und Funk. A: für VFR verboten (zum Beispiel Teile der TMA PARIS)."],
["Gilt noch eine Pflicht?","RMZ: Funk. TMZ: Transponder. Aktive TRA, TSA, CBA: Hinweise im Eintrag und umfliegen."],
["Ist ein P, R oder D im Weg?","Zeiten, Höhen und Bedingungen in ENR 5.1 lesen. Bei P ist der Einflug verboten."],
["Vor dem Einflug","Freigabe abwarten, Transponder auf 7000, Sicht und Wolkenabstand halten (siehe Klassen)."]]};
/* ===== Darstellung (von app.js in der Bibliothek aufgerufen) ===== */
window.airView=function(st,esc,bi){
const A=window.AIRSPACE,cc=st.cc,C=A.countries[cc],H=380,W=340,X0=84,GAP=14,CW=(W-X0-GAP-6)/2;
const Y=f=>{const s=A.scale;for(let i=1;i<s.length;i++)if(f<=s[i][0]){const[a,ya]=s[i-1],[b,yb]=s[i];return H-(ya+(yb-ya)*(f-a)/(b-a))}return H-s[s.length-1][1]};
const LT={g:"Frei",a:"Freigabe nötig",r:"Verboten"},cls=st.sel,K=A.classes[cls];
const FR=cc=="FR",B=st.blocks!==false;
if(FR)return frView(st,esc,bi);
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

function frView(st,esc,bi){const A=window.AIRSPACE,F=A.fr,C=A.countries.FR,B=st.blocks!==false,H=380,W=340,X0=84,PW=W-X0-6;
const Y=f=>{const s=A.scale;for(let i=1;i<s.length;i++)if(f<=s[i][0]){const[a,ya]=s[i-1],[b,yb]=s[i];return H-(ya+(yb-ya)*(f-a)/(b-a))}return H-s[s.length-1][1]};
const abbr=window.ABBRFR&&window.ABBRFR.k||{},LT={g:"Frei",a:"Freigabe nötig",r:"Verboten"};
let svg=`<svg class="ac-svg" viewBox="0 0 ${W} ${H+14}" role="img" aria-label="Luftraum Frankreich, Schichtenbild">`;
for(const [f,l] of C.ticks){const y=Y(f);svg+=`<line x1="${X0-6}" x2="${W}" y1="${y}" y2="${y}" class="ac-tk"/><text x="${X0-9}" y="${y+4}" text-anchor="end" class="ac-tt">${esc(l)}</text>`}
const U=F.uta;svg+=`<g class="ac-b ac-C" data-ab="UTA" tabindex="0" role="button" aria-label="UTA, Klasse C"><rect x="${X0}" y="${Y(U.to)}" width="${PW}" height="${Y(U.from)-Y(U.to)}" rx="4"/><text x="${X0+10}" y="${Y(U.to)+30}" class="ac-k">C</text><text x="${X0+34}" y="${Y(U.to)+27}" class="ac-s">UTA, VFR grundsätzlich nicht</text></g>`;
svg+=`<g class="ac-b ac-G${st.blk?"":" on"}" data-ab="FIR" tabindex="0" role="button" aria-label="Grundschicht G"><rect x="${X0}" y="${Y(F.base.to)}" width="${PW}" height="${Y(0)-Y(F.base.to)}" rx="4"/>${B?"":`<text x="${X0+10}" y="${Y(F.base.to)+36}" class="ac-k">G</text><text x="${X0+34}" y="${Y(F.base.to)+33}" class="ac-s">FIR: Boden bis FL 195</text>`}</g>`;
if(B){svg+=`<text x="${X0+10}" y="${Y(6000)}" class="ac-gt">G</text>`;
 for(const b of F.blocks){const x=X0+b.x[0]*PW,w=(b.x[1]-b.x[0])*PW,y1=Y(b.to),h=Y(b.from)-y1,L=b.light,sel=st.blk==b.id,k=(b.cls||"").charAt(0)||"G";
  svg+=`<g class="ac-b ac-blk ac-${b.id=="PRD"?"A":b.id=="TRA"?"E":k}${sel?" on":""}" data-ab="${b.id}" tabindex="0" role="button" aria-label="${esc(b.abbr)}"><rect x="${x}" y="${y1}" width="${w}" height="${h}" rx="4"${b.open?` stroke-dasharray="5 3"`:""}/><text x="${x+6}" y="${y1+Math.min(18,h/2+5)}" class="ac-bl">${esc(b.lab)}</text>${h>40?`<text x="${x+6}" y="${y1+32}" class="ac-s">${esc(b.lab2)}</text>`:""}<circle cx="${x+w-9}" cy="${y1+h-9}" r="5" class="ac-l ac-l${L}"/></g>`}}
svg+=`<rect x="${X0-6}" y="${Y(0)}" width="${W-X0+6}" height="5" class="ac-gr"/></svg>`;
const sel=st.blk&&(F.blocks.find(b=>b.id==st.blk)||(st.blk=="UTA"?{id:"UTA",abbr:"UTA",cls:"C",light:"r",t:F.uta.t,ent:"VFR darf grundsätzlich nicht über FL 195. Ausnahmen nur mit Genehmigung.",s:"AIP ENR 1.4.2, SERA.5005(d)"}:st.blk=="FIR"?{id:"FIR",abbr:"FIR / G",cls:"G",light:"g",t:F.base.t+" Frei ohne Freigabe und ohne Funkpflicht. Außer ein Block liegt darin.",ent:"Frei ohne Freigabe und ohne Funkpflicht, solange kein Block darin liegt.",s:"AIP ENR 1.4.2, SERA.6001"}:null));
const ab=k=>{const q=abbr[k=="PRD"?"":k];return q?`<p class="rsrc">${esc(k)}: ${esc(q[0])} · ${esc(q[1])} (AIP GEN 2.2)</p>`:""};
const bk=sel?`<div class="box ac-card ac-${sel.id=="PRD"?"A":(sel.cls||"G").charAt(0)}"><div class="ac-h"><b>${esc(sel.abbr)}</b><span class="ac-v ac-v${sel.light}"><i class="ac-l ac-l${sel.light}"></i>${sel.light=="r"?"Meist verboten":sel.light=="g"?"Frei":"Freigabe oder Bedingung"}</span></div>${sel.id!="PRD"&&sel.id!="TRA"?ab(sel.id):`<p class="rsrc">${(sel.id=="TRA"?["TRA","TSA","CBA"]:["P","R","D"]).map(k=>esc(k)+": "+(k=="P"?"Prohibited area":k=="R"?"Restricted area":k=="D"?"Danger area":abbr[k]?abbr[k][0]+" · "+esc(abbr[k][1]):"")).join(" · ")}</p>`}<p class="ac-t">${esc(sel.t)}</p><dl class="rval"><dt>Darf ich rein?</dt><dd>${esc(sel.ent)}</dd>${sel.cls?`<dt>Klasse</dt><dd>${esc(sel.cls)}</dd>`:""}<dt>Quelle</dt><dd>${esc(sel.s)}</dd></dl></div>`:"";
const tog=`<div class="row ac-tog"><button data-abt="1" class="${B?"on":""}">${B?"Blöcke ausblenden":"Blöcke einblenden"}</button><span class="rsrc">${B?"Du siehst die Blöcke, die in die graue Grundschicht G eingebettet sind. Tippe auf einen Block.":"Ohne Blöcke: der ganze Raum bis FL 195 wäre G. Die Blöcke sind die Ausnahmen darin."}</span></div>`;
const K=A.classes[st.sel]||A.classes.G,used=C.used.map(k=>`<button class="ac-p ac-${k}${!st.blk&&k==st.sel?" on":""}" data-ac="${k}"><b>${k}</b><i class="ac-l ac-l${A.classes[k].light}"></i></button>`).join("");
const cl=!st.blk?`<div class="box ac-card ac-${st.sel}"><div class="ac-h"><b>${esc(st.sel)}</b><span class="ac-v ac-v${K.light}"><i class="ac-l ac-l${K.light}"></i>${LT[K.light]}</span></div><p class="ac-t">${esc(K.txt)}</p><dl class="rval"><dt>Freigabe</dt><dd>${K.clr?"Ja, vor dem Einflug":"Nein"}</dd><dt>Funk</dt><dd>${K.radio?"Dauernde Sprechverbindung":"Nicht nötig (außer RMZ)"}</dd><dt>Staffelung</dt><dd>${esc(K.sep)}</dd><dt>Tempo</dt><dd>Höchstens 250 kt IAS unter 3 050 m (10 000 ft) AMSL</dd></dl><h4>${bi("VMC minima","Sicht und Wolkenabstand")}</h4><dl class="rval">${A.vmc.filter(r=>r.cls.split(" ").includes(st.sel)).map(r=>`<dt>${esc(r.vis)}</dt><dd>${esc(r.k)}: ${esc(r.cl)}</dd>`).join("")}</dl>${C.extra[st.sel]?`<p class="ac-x"><b>Frankreich:</b> ${esc(C.extra[st.sel])}</p>`:""}</div>`:"";
const zones=`<h3 class="lch">${bi("Zones on top","Zonen, die zusätzlich gelten")}</h3><div class="ac-z">${A.zones.map(z=>`<div class="box ac-zn"><h4><i class="ac-l ac-l${z.light}"></i>${bi(z.en,z.de)}</h4><p>${esc(z.t)}</p><small>${esc(z.s)}</small></div>`).join("")}</div>`;
const steps=`<h3 class="lch">${bi("Can I enter?","Darf ich hier rein? Sechs Fragen")}</h3><ol class="ac-st">${F.steps.map(q=>`<li><b>${esc(q[0])}</b><span>${esc(q[1])}</span></li>`).join("")}</ol>`;
const leg=`<h3 class="lch">${bi("Reading an entry","So liest du einen Eintrag in ENR 2.1")}</h3><dl class="rval ac-lg">${F.legend.map(q=>`<dt>${esc(q[0])}</dt><dd>${esc(q[1])}</dd>`).join("")}</dl><p class="rsrc">Die Einträge selbst stehen in Bibliothek › AIP FR › ENR 2.1 (Lufträume), ENR 2.2 (weitere Gebiete) und ENR 5 (Sperr- und Gefahrengebiete).</p>`;
const gl=`<h3 class="lch">${bi("Abbreviations","Abkürzungen")}<i>${F.gloss.length}</i></h3><div class="ac-gl">${F.gloss.map(([k,de])=>{const q=k=="PRD"?["Prohibited / Restricted / Danger area",""]:abbr[k];return`<div class="box ac-g"><b>${k=="PRD"?"P · R · D":esc(k)}</b><span>${esc(de)}</span>${q?`<small>${esc(q[0])}${q[1]?" · "+esc(q[1]):""}</small>`:""}</div>`}).join("")}</div><p class="rsrc">Englisch und Französisch aus der AIP France, GEN 2.2, Stand AIRAC ${esc((window.ABBRFR||{}).airac||"")}. Die deutsche Erklärung ist unsere.</p>`;
return`<nav class="seg" id="acc">${["DE","FR"].map(c=>`<button data-acc="${c}" class="${c=="FR"?"on":""}">${esc(A.src[c].name)}</button>`).join("")}</nav>
<div class="box ac-fig"><p class="rsrc ac-ref">${bi("Airspace seen from the side","Frankreich von der Seite: tippe auf einen Bereich")}</p>${tog}${svg}<div class="ac-pick">${used}</div><p class="rsrc">Schema, Höhen der Blöcke sind Beispiele und nicht maßstäblich. Ampel: grün = ohne Freigabe, gelb = Freigabe nötig oder Bedingung, rot = verboten (für VFR).</p></div>${bk}${cl}${steps}${zones}${leg}${gl}
<div class="box"><p>${esc(C.note)}</p><p class="rsrc">Quelle: ${esc(A.src.FR.stand)} · SERA: ${esc(A.src.SERA)}<br><a href="${esc(A.src.FR.url)}" target="_blank" rel="noopener">${esc(A.src.FR.url.replace(/^https:\/\/|\/$/g,""))}</a><br><b>Nur Lernhilfe, nicht zum Navigieren.</b> Vor jedem Flug zählen die aktuelle Luftfahrtkarte und die AIP.</p></div>`}
