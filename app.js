/* Météo-Karten: Programmlogik */
const C=window.CARDS,$=i=>document.getElementById(i);
const S=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},P=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let K=S("k",{}),W=S("w",{}),B=S("best",{}),LOG=S("log",{}),GOAL=S("goal",20),THEME=S("theme","auto");
if(!S("mig1",0)){const M={"TEMSI WetterRegen · Pluie": "TEMSI WettersymboleRegen · Pluie", "TEMSI WetterSprühregen · Bruine": "TEMSI WettersymboleSprühregen · Bruine", "TEMSI WetterGefrierender Regen · Pluie se congelant": "TEMSI WettersymboleGefrierender Regen · Pluie se congelant", "TEMSI WetterSchnee · Neige": "TEMSI WettersymboleSchnee · Neige", "TEMSI WetterSchauer · Averses": "TEMSI WettersymboleSchauer · Averses", "TEMSI WetterHagel · Grêle": "TEMSI WettersymboleHagel · Grêle", "TEMSI WetterGefrierender Nebel · Brouillard givrant": "TEMSI WettersymboleGefrierender Nebel · Brouillard givrant", "TEMSI WetterMäßige Vereisung · Givrage modéré": "TEMSI WettersymboleMäßige Vereisung · Givrage modéré", "TEMSI WetterStarke Vereisung · Givrage fort": "TEMSI WettersymboleStarke Vereisung · Givrage fort", "TEMSI WetterFeuchter Dunst · Brume": "TEMSI WettersymboleFeuchter Dunst · Brume", "TEMSI WetterAusgedehnter Nebel · Brouillard étendu": "TEMSI WettersymboleAusgedehnter Nebel · Brouillard étendu", "TEMSI WetterAusgedehnter Rauch · Fumée de grande étendue": "TEMSI WettersymboleAusgedehnter Rauch · Fumée de grande étendue", "TEMSI WetterStarker Sandschleier · Forte brume de sable": "TEMSI WettersymboleStarker Sandschleier · Forte brume de sable", "TEMSI WetterRadioaktive Verschmutzung · Pollution radioactive": "TEMSI WettersymboleRadioaktive Verschmutzung · Pollution radioactive", "TEMSI WetterVulkanausbruch · Éruption volcanique": "TEMSI WettersymboleVulkanausbruch · Éruption volcanique", "TEMSI WetterSand-/Staubsturm · Tempête de sable ou de poussière": "TEMSI WettersymboleSand-/Staubsturm · Tempête de sable ou de poussière", "TEMSI WetterAusgedehnter trockener Dunst · Brume sèche": "TEMSI WettersymboleAusgedehnter trockener Dunst · Brume sèche", "TEMSI WetterMäßige Turbulenz · Turbulence modérée": "TEMSI WettersymboleMäßige Turbulenz · Turbulence modérée", "TEMSI WetterStarke Turbulenz · Turbulence forte": "TEMSI WettersymboleStarke Turbulenz · Turbulence forte", "TEMSI WetterLinie starker Böen · Ligne de grains forts": "TEMSI WettersymboleLinie starker Böen · Ligne de grains forts", "TEMSI WetterGewitter · Orages": "TEMSI WettersymboleGewitter · Orages", "TEMSI WetterLeewellen · Ondes orographiques": "TEMSI WettersymboleLeewellen · Ondes orographiques", "TEMSI WetterTropischer Wirbelsturm · Cyclone tropical": "TEMSI WettersymboleTropischer Wirbelsturm · Cyclone tropical", "TEMSI WetterStarkes Schneefegen · Chasse-neige élevé": "TEMSI WettersymboleStarkes Schneefegen · Chasse-neige élevé", "TEMSI WetterBerge in Wolken · Obscurcissement des montagnes": "TEMSI WettersymboleBerge in Wolken · Obscurcissement des montagnes", "TEMSI WetterDoppelte 0 °C-Grenze: die zwei tiefsten Gefrierpunkte (SFC = am Boden), in Hektofuß": "TEMSI 0 °C-GrenzeDoppelte 0 °C-Grenze: die zwei tiefsten Gefrierpunkte (SFC = am Boden), in Hektofuß", "TEMSI Wetter-10 °C bei 11 000 ft, 0 °C bei 3 500 ft (über MSL)": "TEMSI 0 °C-Grenze-10 °C bei 11 000 ft, 0 °C bei 3 500 ft (über MSL)", "TEMSI Wetter-10 °C-Grenze über 15 000 ft (nur in der Kartusche)": "TEMSI 0 °C-Grenze-10 °C-Grenze über 15 000 ft (nur in der Kartusche)", "TEMSI Wetter0 °C und -10 °C beide über 15 000 ft": "TEMSI 0 °C-Grenze0 °C und -10 °C beide über 15 000 ft", "TEMSI AbkürzungenC (vor Buchstabe)": "TEMSI AbkürzungenC", "TEMSI AbkürzungenW (vor Buchstabe)": "TEMSI AbkürzungenW", "WINTEM5 kt": "WINTEMWindfieder: 5 kt", "WINTEM10 kt": "WINTEMWindfieder: 10 kt", "WINTEM15 kt": "WINTEMWindfieder: 15 kt", "WINTEM50 kt": "WINTEMWindfieder: 50 kt", "AllgemeinEUROC": "WINTEMEUROC", "Radar<0,4 mm/h": "Radar-NiederschlagRadarniederschlag: unter 0,4 mm/h", "Radar<2 mm/h": "Radar-NiederschlagRadarniederschlag: unter 2 mm/h", "Radar<11 mm/h": "Radar-NiederschlagRadarniederschlag: unter 11 mm/h", "Radar<20 mm/h": "Radar-NiederschlagRadarniederschlag: unter 20 mm/h", "Radar<65 mm/h": "Radar-NiederschlagRadarniederschlag: unter 65 mm/h", "Radar<115 mm/h": "Radar-NiederschlagRadarniederschlag: unter 115 mm/h", "Radar>365 (so im Guide, vermutlich Druckfehler für >115) mm/h": "Radar-NiederschlagRadarniederschlag: über 115 mm/h (im Guide steht >365, vermutlich Druckfehler)", "Radarnicht verfügbar": "Radar-NiederschlagRadarniederschlag: keine Daten verfügbar", "METAR / SPECIMETAR": "METARMETAR", "METAR / SPECISPECI": "METARSPECI", "METAR / SPECIAUTO": "METARAUTO", "METAR / SPECICOR": "METARCOR", "METAR / SPECIKT": "METARKT", "METAR / SPECIG": "METARG", "METAR / SPECIVRB": "METARVRB", "METAR / SPECI00000KT": "METAR00000KT", "METAR / SPECI350V150": "METAR350V150", "METAR / SPECI/////": "METAR/////", "METAR / SPECI9999": "METAR9999", "METAR / SPECIR": "METARR", "METAR / SPECIL / C / R": "METARL / C / R", "METAR / SPECID": "METARD", "METAR / SPECIU": "METARU", "METAR / SPECIN": "METARN", "METAR / SPECIM0050": "METARM0050", "METAR / SPECIP2400": "METARP2400", "METAR / SPECIM01": "METARM01", "METAR / SPECIQ0995": "METARQ0995", "METAR / SPECIA2992": "METARA2992", "METAR / SPECICAVOK": "METARCAVOK", "METAR / SPECINSC": "METARNSC", "METAR / SPECINCD": "METARNCD", "METAR / SPECIVV///": "METARVV///", "METAR / SPECI///CB": "METAR///CB", "METAR / SPECIRE": "METARRE", "METAR / SPECIWS": "METARWS", "METAR / SPECIWS ALL RWY": "METARWS ALL RWY", "METAR / SPECIW19/S4": "METARW19/S4", "METAR / SPECINOSIG": "METARNOSIG", "METAR / SPECITEND": "METARTEND", "METAR / SPECIBECMG": "METARBECMG", "METAR / SPECITEMPO": "METARTEMPO", "METAR / SPECIFM": "METARFM", "METAR / SPECITL": "METARTL", "METAR / SPECIAT": "METARAT", "Wetter-Codes-": "Wettercodes-", "Wetter-Codes+": "Wettercodes+", "Wetter-CodesVC": "WettercodesVC", "Wetter-CodesMI": "WettercodesMI", "Wetter-CodesBC": "WettercodesBC", "Wetter-CodesPR": "WettercodesPR", "Wetter-CodesDR": "WettercodesDR", "Wetter-CodesBL": "WettercodesBL", "Wetter-CodesSH": "WettercodesSH", "Wetter-CodesTS": "WettercodesTS", "Wetter-CodesFZ": "WettercodesFZ", "Wetter-CodesDZ": "WettercodesDZ", "Wetter-CodesRA": "WettercodesRA", "Wetter-CodesSN": "WettercodesSN", "Wetter-CodesSG": "WettercodesSG", "Wetter-CodesPL": "WettercodesPL", "Wetter-CodesGR": "WettercodesGR", "Wetter-CodesGS": "WettercodesGS", "Wetter-CodesUP": "WettercodesUP", "Wetter-CodesBR": "WettercodesBR", "Wetter-CodesFG": "WettercodesFG", "Wetter-CodesFU": "WettercodesFU", "Wetter-CodesVA": "WettercodesVA", "Wetter-CodesDU": "WettercodesDU", "Wetter-CodesSA": "WettercodesSA", "Wetter-CodesHZ": "WettercodesHZ", "Wetter-CodesPO": "WettercodesPO", "Wetter-CodesSQ": "WettercodesSQ", "Wetter-CodesFC": "WettercodesFC", "Wetter-CodesSS": "WettercodesSS", "Wetter-CodesDS": "WettercodesDS", "Wetter-CodesNSW": "WettercodesNSW", "TAF": "TAF=", "SIGMETSIGMET": "SIGMET & AIRMETSIGMET", "SIGMETAIRMET": "SIGMET & AIRMETAIRMET", "SIGMETWS (Typ)": "SIGMET & AIRMETWS", "SIGMETWC": "SIGMET & AIRMETWC", "SIGMETWV": "SIGMET & AIRMETWV", "SIGMETKennung T": "SIGMET & AIRMETT", "SIGMETKennung U": "SIGMET & AIRMETU", "SIGMETKennung I": "SIGMET & AIRMETI", "SIGMETKennung F": "SIGMET & AIRMETF", "SIGMETKennung M": "SIGMET & AIRMETM", "SIGMETKennung D": "SIGMET & AIRMETD", "SIGMETKennung S": "SIGMET & AIRMETS", "SIGMETKennung R": "SIGMET & AIRMETR", "SIGMETKennung C": "SIGMET & AIRMETC", "SIGMETKennung A": "SIGMET & AIRMETA", "SIGMETOBSC": "SIGMET & AIRMETOBSC", "SIGMETSQL": "SIGMET & AIRMETSQL", "SIGMETTSGR": "SIGMET & AIRMETTSGR", "SIGMETSEV": "SIGMET & AIRMETSEV", "SIGMETTURB": "SIGMET & AIRMETTURB", "SIGMETICE": "SIGMET & AIRMETICE", "SIGMETMTW": "SIGMET & AIRMETMTW", "SIGMETHVY": "SIGMET & AIRMETHVY", "SIGMETRDOACT CLD": "SIGMET & AIRMETRDOACT CLD", "SIGMETTC": "SIGMET & AIRMETTC", "SIGMETFCST": "SIGMET & AIRMETFCST", "SIGMETOBS": "SIGMET & AIRMETOBS", "SIGMETABV": "SIGMET & AIRMETABV", "SIGMETWI": "SIGMET & AIRMETWI", "SIGMETAPRX": "SIGMET & AIRMETAPRX", "SIGMETTOP": "SIGMET & AIRMETTOP", "SIGMETMOV": "SIGMET & AIRMETMOV", "SIGMETSTNR": "SIGMET & AIRMETSTNR", "SIGMETWKN": "SIGMET & AIRMETWKN", "SIGMETINTSF": "SIGMET & AIRMETINTSF", "SIGMETNC": "SIGMET & AIRMETNC", "SIGMETLFBB": "SIGMET & AIRMETLFBB", "SIGMETLFEE": "SIGMET & AIRMETLFEE", "SIGMETLFFF": "SIGMET & AIRMETLFFF", "SIGMETLFMM": "SIGMET & AIRMETLFMM", "SIGMETLFRR": "SIGMET & AIRMETLFRR", "SIGMETLFPW": "SIGMET & AIRMETLFPW", "SIGMETVA CLD": "SIGMET & AIRMETVA CLD", "SIGMETENTIRE FIR": "SIGMET & AIRMETENTIRE FIR", "SIGMETBTW": "SIGMET & AIRMETBTW", "FrontenkarteKaltfront in Auflösung (Frontolyse, Kreuze), wenig aktiv": "FrontenkarteWenig aktive Kaltfront in Auflösung (Frontolyse, Kreuze)", "FrontenkarteWarmfront in Auflösung (Frontolyse, Kreuze), wenig aktiv": "FrontenkarteWenig aktive Warmfront in Auflösung (Frontolyse, Kreuze)", "FrontenkarteQuasistationäre Front in Auflösung (Frontolyse, Kreuze), wenig aktiv": "FrontenkarteWenig aktive quasistationäre Front in Auflösung (Frontolyse, Kreuze)", "FrontenkarteHöhenkaltfront (offene Dreiecke), bei Météo-France unter wenig aktiv": "FrontenkarteHöhenkaltfront (offene Dreiecke)", "Radar-NiederschlagRadarniederschlag: Unter 0,4 mm/h": "Radar-NiederschlagRadarniederschlag: unter 0,4 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 2 mm/h": "Radar-NiederschlagRadarniederschlag: unter 2 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 11 mm/h": "Radar-NiederschlagRadarniederschlag: unter 11 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 20 mm/h": "Radar-NiederschlagRadarniederschlag: unter 20 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 65 mm/h": "Radar-NiederschlagRadarniederschlag: unter 65 mm/h", "Radar-NiederschlagRadarniederschlag: Unter 115 mm/h": "Radar-NiederschlagRadarniederschlag: unter 115 mm/h", "Radar-NiederschlagRadarniederschlag: Über 115 mm/h (im Guide steht >365, vermutlich Druckfehler)": "Radar-NiederschlagRadarniederschlag: über 115 mm/h (im Guide steht >365, vermutlich Druckfehler)", "Radar-NiederschlagRadarniederschlag: Keine Daten verfügbar": "Radar-NiederschlagRadarniederschlag: keine Daten verfügbar"},DM={"TEMSI Wetter":"TEMSI Wettersymbole","Radar":"Radar-Niederschlag","METAR / SPECI":"METAR","Wetter-Codes":"Wettercodes","SIGMET":"SIGMET & AIRMET"};
const mv=o=>{const n={};for(const k in o)n[M[k]||k]=o[k];return n};K=mv(K);W=mv(W);
const nb={};for(const k in B){const[d,...rest]=k.split(" rev");nb[(DM[d]||d)+(rest.length?" rev":"")]=B[k]}B=nb;
P("k",K);P("w",W);P("best",B);P("mig1",1)}
let deck="Alle",mode="learn",tmode="metar",flip=0,rev=0,Q=[];
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],pad=(n,l)=>String(n).padStart(l,"0"),
shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"),buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}},
toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),1800)},
bi=(en,de)=>`<span class="tx">${esc(en)}<small>${esc(de)}</small></span>`;
/* Bestätigen durch zweites Tippen (statt Browser-Dialog) */
function sure(btn,msg,fn){if(btn.dataset.arm){clearTimeout(btn._t);btn.textContent=btn.dataset.arm;delete btn.dataset.arm;btn.classList.remove("arm");return fn()}
btn.dataset.arm=btn.textContent;btn.textContent=msg;btn.classList.add("arm");btn._t=setTimeout(()=>{btn.textContent=btn.dataset.arm;delete btn.dataset.arm;btn.classList.remove("arm")},4000)}
/* Karten-Grundlagen */
const DECKS=[...new Set(C.map(c=>c[0]))],id=c=>c[0]+(isImg(c)?c[2]:c[1]),lv=c=>K[id(c)]||0,isImg=c=>c[1].startsWith("img/"),
face=c=>isImg(c)?`<img src="${c[1]}" alt="Symbol">`:`<b>${esc(c[1])}</b>`,txt=c=>bi(c[3],c[2].split(" · ")[0]),
inD=n=>n=="Alle"?C:n=="Schwierig"?C.filter(c=>W[id(c)]):C.filter(c=>c[0]==n),mine=()=>inD(deck);
/* Tagesziel und Serie */
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()-o);return d.toLocaleDateString("sv")};
function tick(){LOG[day()]=(LOG[day()]||0)+1;P("log",LOG);hud()}
function streak(){let o=(LOG[day()]||0)>=GOAL?0:1,s=0;while((LOG[day(o)]||0)>=GOAL){s++;o++}return s}
function wrong(c){K[id(c)]=0;W[id(c)]=1;P("k",K);P("w",W)}
function hud(){const t=LOG[day()]||0,g=C.filter(c=>lv(c)>0).length;
$("hT").firstChild.textContent=`${Math.min(t,999)}/${GOAL}`;$("hT").style.setProperty("--w",Math.min(100,100*t/GOAL)+"%");
$("hS").firstChild.textContent=streak();$("hG").firstChild.textContent=Math.round(100*g/C.length)+" %";
const A=mine();$("bar").style.width=(A.length?100*A.filter(c=>lv(c)>0).length/A.length:0)+"%";chips()}
function chips(){const hard=inD("Schwierig").length;if(deck=="Schwierig"&&!hard)deck="Alle";
$("d").innerHTML=["Alle","Schwierig",...DECKS].map(n=>{const A=inD(n);if(n=="Schwierig")return hard?`<button data-d="${n}" class="hard ${n==deck?"on":""}">Schwierig<i>${hard}</i></button>`:"";
return`<button data-d="${n}" class="${n==deck?"on":""}">${n}<i>${A.filter(c=>lv(c)>0).length}/${A.length}</i></button>`}).join("")}
/* Navigation */
$("d").onclick=v=>{const b=v.target.closest("button");if(!b||b.disabled)return;deck=b.dataset.d;go()};
const seg=(el,attr,val)=>[...el.children].forEach(b=>b.classList.toggle("on",b.dataset[attr]==String(val)));
$("m").onclick=v=>{const b=v.target.closest("button");if(!b)return;mode=b.dataset.m;go()};
$("gear").onclick=()=>{mode=mode=="set"?"learn":"set";go()};$("back").onclick=()=>{mode="learn";go()};
function go(){seg($("m"),"m",mode);["learn","quiz","train","list","set"].forEach(s=>$(s).hidden=s!=mode);
$("decks").hidden=!["learn","quiz","list"].includes(mode);
if(mode=="learn")build();if(mode=="quiz")quiz();if(mode=="list")list();if(mode=="train")train();if(mode=="set")settings();hud();scrollTo(0,0)}
/* ===== Lernen ===== */
function build(){Q=shuf(mine().filter(c=>lv(c)<3)).sort((a,b)=>lv(a)-lv(b));flip=0;show()}
function show(turn){const c=Q[0],e=$("c");$("ln").innerHTML=c?`<span>${esc(c[0])}</span><span>noch ${Q.length} im Stapel</span>`:"";
e.innerHTML=!c?bi("Stapel geschafft","Teste dich jetzt im Quiz oder wähle eine andere Kategorie"):flip?face(c)+txt(c):(rev?txt(c):face(c))+`<span class="hint">Tippen zum Umdrehen</span>`;
e.style.transform="";e.style.borderColor="";e.className="card"+(flip?" f":"");if(turn){void e.offsetWidth;e.classList.add("turn")}}
function mark(ok){const c=Q.shift();if(!c)return;const k=id(c);if(ok){K[k]=lv(c)+1;if(K[k]>=3)delete W[k]}else{K[k]=0;W[k]=1}
P("k",K);P("w",W);buzz(ok?15:[30,40,30]);if(!ok)Q.splice(Math.min(4,Q.length),0,c);else if(K[k]<3)Q.push(c);flip=0;show();tick()}
let x0=null,y0=0,dx=0,dy=0,sw=0;const cd=$("c");cd.addEventListener("touchmove",v=>v.preventDefault(),{passive:false});
cd.onpointerdown=v=>{x0=v.clientX;y0=v.clientY;dx=dy=0;sw=0;try{cd.setPointerCapture(v.pointerId)}catch(_){}};
cd.onpointermove=v=>{if(x0===null)return;dx=v.clientX-x0;dy=Math.min(0,v.clientY-y0);if(Math.hypot(dx,dy)>10){sw=1;cd.style.transform=`translate(${dx}px,${dy}px) rotate(${dx/25}deg)`;cd.style.borderColor=dx>40||dy<-40?"var(--gr)":dx<-40?"var(--rd)":""}};
cd.onpointerup=cd.onpointercancel=v=>{if(x0===null)return;x0=null;const up=-dy>70&&-dy>Math.abs(dx);if(v.type=="pointerup"&&(up||Math.abs(dx)>60))mark(up||dx>0);else if(sw)show()};
cd.onclick=()=>{if(sw){sw=0;return}if(Q[0]){flip^=1;show(1)}};
$("no").onclick=()=>mark(0);$("ok").onclick=()=>mark(1);
$("s").onclick=()=>{shuf(Q);flip=0;show()};$("r").onclick=v=>{rev^=1;flip=0;v.target.classList.toggle("on",!!rev);show()};
$("z").onclick=v=>sure(v.currentTarget,`„${deck}“ wirklich zurücksetzen? Nochmal tippen`,()=>{mine().forEach(c=>{delete K[id(c)];delete W[id(c)]});P("k",K);P("w",W);toast("Kategorie zurückgesetzt");go()});
/* ===== Quiz ===== */
let QZ=[],qi=0,sc=0,lock=0,cur=[],qrev=0;
$("qm").onclick=v=>{const b=v.target.closest("button");if(!b)return;qrev=+b.dataset.q;seg($("qm"),"q",qrev);quiz()};
function quiz(){QZ=shuf([...mine()]).slice(0,10);qi=0;sc=0;ask()}
function opts(c){const key=x=>qrev?x[1]:x[3];let pool=mine().filter(x=>isImg(x)==isImg(c)&&key(x)!=key(c));if(new Set(pool.map(key)).size<3)pool=C.filter(x=>isImg(x)==isImg(c)&&key(x)!=key(c));
const seen=new Set,o=[];for(const x of shuf(pool)){if(!seen.has(key(x))){seen.add(key(x));o.push(x)}if(o.length==3)break}return shuf([c,...o])}
function ask(){lock=0;if(!QZ.length){$("qz").innerHTML=`<div class="card">${bi("Keine Karten in dieser Kategorie","Wähle oben eine andere Kategorie")}</div>`;return}
if(qi>=QZ.length)return done();const c=QZ[qi];cur=opts(c);const grid=qrev&&isImg(c);
$("qz").innerHTML=`<p class="n"><span>Frage ${qi+1} von ${QZ.length}</span><span>richtig ${sc}</span></p><div id="qp" class="card">${qrev?txt(c):face(c)}</div>
<div class="opts ${grid?"g":""}" id="qo">${cur.map((o,i)=>`<button class="o" data-i="${i}"><kbd>${i+1}</kbd>${qrev?face(o):txt(o)}</button>`).join("")}</div>`;
$("qo").onclick=v=>{const b=v.target.closest(".o");if(b)answer(+b.dataset.i)}}
function answer(i){if(lock)return;lock=1;const c=QZ[qi],ok=cur[i]==c,bs=[...$("qo").children];bs[cur.indexOf(c)].classList.add("right");
if(ok)sc++;else{bs[i].classList.add("wrong");wrong(c)}buzz(ok?15:[30,40,30]);qi++;tick();
if(ok)setTimeout(ask,650);else{const n=document.createElement("button");n.className="wide";n.id="qn";n.textContent="Weiter";n.onclick=ask;$("qz").append(n)}}
function done(){const k=deck+(qrev?" rev":""),best=Math.max(B[k]||0,sc);B[k]=best;P("best",B);hud();
$("qz").innerHTML=`<div class="card res"><b>${sc} / ${QZ.length}</b>${bi(sc==QZ.length?"Perfect, check passed":sc>=7?"Good, almost exam ready":"Keep practising",(sc==QZ.length?"Perfekt, Check bestanden":sc>=7?"Gut, fast prüfungsreif":"Noch etwas üben")+` · Bestwert: ${best} / 10`)}</div><button class="wide" id="qn">Neues Quiz</button>`;$("qn").onclick=quiz}
/* ===== Liste ===== */
function list(){const s=$("f").value.toLowerCase(),A=mine().filter(c=>((isImg(c)?"":c[1])+" "+c[2]+" "+c[3]).toLowerCase().includes(s));
$("l").innerHTML=A.length?A.map(c=>`<div>${face(c)}${txt(c)}${lv(c)>0?'<span class="lv">✓</span>':""}</div>`).join(""):`<p class="n">Nichts gefunden. Prüfe die Schreibweise oder wähle „Alle“.</p>`}
$("f").oninput=list;
/* ===== Training ===== */
$("sub").onclick=v=>{const b=v.target.closest("button");if(!b)return;tmode=b.dataset.t;train()};
function train(){seg($("sub"),"t",tmode);MNOTE="";MSRC="";if(WXD)return realWx();M=null;noWx()}
/* Bausteine für METAR und TAF */
const AP_DE=[["EDDF", "Frankfurt", ["25R", "25C", "07L"]], ["EDDM", "München", ["26R", "26L", "08L"]], ["EDDB", "Berlin Brandenburg", ["25R", "25L", "07L"]], ["EDDH", "Hamburg", ["23", "05", "33"]], ["EDDL", "Düsseldorf", ["23R", "23L", "05R"]], ["EDDK", "Köln/Bonn", ["14L", "32R", "24"]], ["EDDS", "Stuttgart", ["25", "07"]], ["EDDN", "Nürnberg", ["28", "10"]], ["EDDP", "Leipzig/Halle", ["26R", "26L", "08L"]], ["EDDV", "Hannover", ["27R", "27L", "09L"]], ["EDDW", "Bremen", ["27", "09"]], ["EDDC", "Dresden", ["22", "04"]], ["EDDE", "Erfurt-Weimar", ["28", "10"]], ["EDDG", "Münster/Osnabrück", ["25", "07"]], ["EDLW", "Dortmund", ["24", "06"]], ["EDDR", "Saarbrücken", ["27", "09"]], ["EDNY", "Friedrichshafen", ["24", "06"]], ["EDFH", "Frankfurt-Hahn", ["21", "03"]]],AP_FR=[["LFPG", "Paris-Charles de Gaulle", ["26L", "27R", "09L"]], ["LFPO", "Paris-Orly", ["24", "06"]], ["LFPB", "Paris-Le Bourget", ["27", "07"]], ["LFOB", "Beauvais", ["30", "12"]], ["LFMN", "Nice", ["04L", "22R"]], ["LFLL", "Lyon", ["35R", "17L"]], ["LFML", "Marseille", ["31R", "13L"]], ["LFBO", "Toulouse", ["32L", "14R"]], ["LFSB", "Basel-Mulhouse", ["15", "33"]], ["LFBD", "Bordeaux", ["23", "05"]], ["LFRS", "Nantes", ["21", "03"]], ["LFMT", "Montpellier", ["30R", "12L"]], ["LFQQ", "Lille", ["26", "08"]], ["LFST", "Strasbourg", ["23", "05"]], ["LFRB", "Brest", ["25", "07"]], ["LFRN", "Rennes", ["28", "10"]], ["LFBZ", "Biarritz", ["27", "09"]], ["LFBP", "Pau", ["31", "13"]], ["LFMP", "Perpignan", ["33", "15"]], ["LFLC", "Clermont-Ferrand", ["26", "08"]], ["LFKJ", "Ajaccio", ["02", "20"]], ["LFKB", "Bastia", ["34", "16"]]],AP=[...AP_FR,...AP_DE];let APT=S("apt","");const apt=()=>AP.find(a=>a[0]==APT)||pick(AP_FR);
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
/* Steuerung: Flughafen, eigene Meldung */
let MNOTE="",MSRC="",PASTE=0;try{localStorage.removeItem("dt")}catch(e){}const KIND=()=>tmode=="taf"?"TAF":"METAR";
const aptSel=()=>`<select id="apt" aria-label="Flughafen" style="width:100%;margin-top:10px"><option value="">Zufälliger Flughafen</option><optgroup label="Deutschland">${AP_DE.map(a=>`<option value="${a[0]}" ${a[0]==APT?"selected":""}>${a[1]} (${a[0]})</option>`).join("")}</optgroup><optgroup label="Frankreich">${AP_FR.map(a=>`<option value="${a[0]}" ${a[0]==APT?"selected":""}>${a[1]} (${a[0]})</option>`).join("")}</optgroup></select>`;
const pasteBox=()=>{const k=KIND(),url=`https://aviationweather.gov/data/${k.toLowerCase()}/${APT?"?ids="+APT:""}`;
return`<details class="box" id="pbx" ${PASTE?"open":""}><summary>Eigene ${k} einfügen</summary><p class="hint" style="margin:10px 0">Kostenlos holen, kopieren und hier einfügen:</p><a class="lnk" href="${url}" target="_blank" rel="noopener">aviationweather.gov${APT?" · "+APT:""}</a>
<textarea id="pm" placeholder="${k=="TAF"?"TAF ":""}${APT||"EDDF"} 161100Z ${k=="TAF"?"1612/1718 24010KT 9999 BKN030 TEMPO 1614/1618 SHRA":"24009KT 9999 -RA BKN012 07/05 Q1009 NOSIG"}" style="font-size:16px;margin-top:10px"></textarea><p class="hint" id="pe" style="margin:6px 0 0"></p><button class="wide" id="pg">Entschlüsseln</button></details>`};
const ctl=()=>aptSel()+pasteBox();
function obsDate(raw){const m=raw.match(/\b(\d{2})(\d{2})(\d{2})Z\b/);if(!m)return null;const n=new Date();
let o=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),+m[1],+m[2],+m[3]));if(o-n>86400000)o=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()-1,+m[1],+m[2],+m[3]));return o}
const ago=o=>{const a=Math.round((Date.now()-o)/60000);return a<0||a>4320?"":` · vor ${a<120?a+" min":Math.round(a/60)+" h"}`};
/* Echte Wetterdaten aus data/wx.json (von GitHub automatisch alle 30 min aktualisiert) */
let WXD=null,WXLOAD=1;
async function loadWx(){try{if(!/^https?:/.test(location.protocol)||(window.claude&&window.claude.use))return;
const r=await fetch("data/wx.json",{cache:"no-store"});if(!r.ok)return;const j=await r.json();if(j&&j.metar&&Object.keys(j.metar).length)WXD=j}catch(e){}
finally{WXLOAD=0;if(mode=="train"&&!M)train()}}
function noWx(msg){$("tr").innerHTML=`<div class="tgrid"><div class="tctl">${ctl()}</div><div class="twork"><div class="ask">${msg||(WXLOAD?"Echte Wetterdaten werden geladen …":"Gerade keine echten Wetterdaten verfügbar. Prüfe die Internetverbindung oder füge eine echte Meldung von aviationweather.gov ein.")}</div>${WXD?`<button class="wide" id="nx">Zufälliger Flughafen</button>`:""}</div></div>`;
if($("nx"))$("nx").onclick=()=>{APT="";P("apt","");train()};bindAll()}
function realWx(){const k=KIND(),L=k=="METAR"?WXD.metar:(WXD.taf||{}),has=i=>k=="METAR"?!!(L[i]||[]).length:!!L[i];let ic=APT;
if(!ic){const all=AP.map(a=>a[0]).filter(has),wet=k=="METAR"?all.filter(i=>/\s(-|\+|VC)?(TS|SH|RA|SN|DZ|FG|BR|FZ)/.test(L[i][0])):[];ic=pick(wet.length&&Math.random()<.7?wet:all)}
const raw=ic&&(k=="METAR"?(L[ic]||[])[0]:L[ic]);if(!raw){M=null;return noWx(`Für diesen Flughafen gibt es gerade keine echte ${k}.`)}
const nm=(AP.find(a=>a[0]==ic)||[0,ic])[1];MNOTE=`Echte ${k} · ${esc(nm)} (${ic})${ago(obsDate(raw))}`;MSRC=ic;coded(parseMetar(raw,nm,k))}
const srcLine=()=>{if(!MSRC||!WXD)return"";const u=new Date(WXD.updated),age=Math.round((Date.now()-u)/60000),t=isNaN(u)?"":u.toLocaleString("de-DE",{day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"})+" Uhr";
return`<p class="hint" style="margin:6px 0 0">Originaltext von aviationweather.gov (NOAA), abgerufen ${t} · <a href="https://aviationweather.gov/data/${KIND().toLowerCase()}/?ids=${MSRC}" target="_blank" rel="noopener" style="color:var(--cy)">selbst prüfen</a></p>${age>90?`<p class="hint" style="margin:6px 0 0;color:var(--rd)">Achtung: Diese Daten sind ${age<180?age+" min":Math.round(age/60)+" h"} alt. Normal sind höchstens 30 min.</p>`:""}`};
function pasted(){const k=KIND(),raw=$("pm").value.trim().replace(/\s*=$/,"").replace(/\s+/g," "),
tm=raw.match(/^(?:(METAR|SPECI|TAF)\s+)?(?:(AMD|COR)\s+)?([A-Z][A-Z0-9]{3}) (\d{2})(\d{2})(\d{2})Z/);
if(!tm){$("pe").textContent=`Das sieht nicht nach einer ${k} aus. Sie beginnt mit dem Flugplatzkürzel und der Zeit, z. B. ${APT||"EDDF"} 161100Z.`;return}
const isTaf=tm[1]=="TAF"||/^\S+(\s+(AMD|COR))?\s+\S+\s+\d{6}Z\s+\d{4}\/\d{4}/.test(raw.replace(/^TAF\s+/,"TAF "))||/Z \d{4}\/\d{4}/.test(raw);
if(isTaf!=(k=="TAF")){$("pe").textContent=isTaf?"Das ist eine TAF. Wechsle oben zu TAF und füge sie dort ein.":"Das ist eine METAR. Wechsle oben zu METAR und füge sie dort ein.";return}
const now=new Date();let o=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),+tm[4],+tm[5],+tm[6]));if(o-now>86400000)o=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-1,+tm[4],+tm[5],+tm[6]));
const age=Math.round((now-o)/60000),nm=(AP.find(x=>x[0]==tm[3])||[0,tm[3]])[1];
MSRC="";MNOTE=`Eingefügte ${k} · ${esc(nm)}${age>=0&&age<2880?` · vor ${age<120?age+" min":Math.round(age/60)+" h"}`:""}`;PASTE=0;coded(parseMetar(raw,nm,k))}
function bindAll(){if($("apt"))$("apt").onchange=v=>{APT=v.target.value;P("apt",APT);train()};
if($("pbx")){$("pbx").ontoggle=()=>{PASTE=$("pbx").open?1:0};$("pg").onclick=pasted}}
/* Entschlüsseln Schritt für Schritt */
let M=null,mi=0,mres={};
function coded(msg){M=msg;mi=0;mres={};drawCoded()}
function drawCoded(){const G=M.G,items=G.map((x,i)=>x.br?`<span class="br"></span>`:`<button data-i="${i}" class="${i==mi?"cur":""} ${i in mres?"k"+mres[i]:""}">${esc(x.g)}</button>`).join("");
const real=G.filter(x=>!x.br),doneN=Object.keys(mres).length,okN=Object.values(mres).filter(Boolean).length,x=G[mi];
$("tr").innerHTML=`<div class="tgrid"><div class="tctl">${ctl()}</div><div class="twork">${MNOTE?`<p class="n"><span style="color:var(--gr)">${MNOTE}</span></p>`:""}<p class="n"><span>${M.title} entschlüsseln</span><span>${doneN}/${real.length} · gewusst ${okN}</span></p><div class="msg" id="mg">${items}=</div>
${doneN==real.length?`<div class="ask">${bi(`Done: ${okN} of ${real.length} groups known`,`Fertig: ${okN} von ${real.length} Gruppen gewusst`)}</div>`:
`<div class="ask"><div class="hint">Was bedeutet diese Gruppe?</div><code>${esc(x.g)}</code><div class="ans" id="an" hidden>${esc(x.en)}<small>${esc(x.de)}</small></div></div>
<button class="wide" id="rv">Auflösen</button><div class="two" id="rt" hidden><button class="no" id="r0">Nicht gewusst</button><button class="ok" id="r1">Gewusst</button></div>`}
<div class="row" style="margin-top:10px"><button id="all">Alles auflösen</button><button id="nx">${MSRC?(APT?"Aktualisieren":"Anderer Flughafen"):"Echte Meldung"}</button></div>${srcLine()}<div id="tb"></div></div></div>`;
$("mg").onclick=v=>{const b=v.target.closest("button");if(b){mi=+b.dataset.i;drawCoded()}};
$("nx").onclick=()=>{if(MSRC&&APT){WXLOAD=1;M=null;loadWx()}else train()};bindAll();$("all").onclick=()=>{$("tb").innerHTML=`<table>${G.filter(x=>!x.br).map(x=>`<tr><td>${esc(x.g)}</td><td>${esc(x.en)}<small>${esc(x.de)}</small></td></tr>`).join("")}</table>`};
if($("rv")){$("rv").onclick=()=>{$("an").hidden=0;$("rv").hidden=1;$("rt").hidden=0};$("r0").onclick=()=>rate(0);$("r1").onclick=()=>rate(1)}}
function rate(ok){mres[mi]=ok?1:0;buzz(ok?15:[30,40,30]);tick();const G=M.G;let n=-1;
for(let k=1;k<=G.length;k++){const j=(mi+k)%G.length;if(!G[j].br&&!(j in mres)){n=j;break}}if(n>=0)mi=n;drawCoded()}
/* ===== Einstellungen ===== */
function applyTheme(){const r=document.documentElement;if(THEME=="auto")delete r.dataset.theme;else r.dataset.theme=THEME}
function settings(){seg($("th"),"th",THEME);seg($("gl"),"g",GOAL)}
$("th").onclick=v=>{const b=v.target.closest("button");if(!b)return;THEME=b.dataset.th;P("theme",THEME);applyTheme();settings()};
$("gl").onclick=v=>{const b=v.target.closest("button");if(!b)return;GOAL=+b.dataset.g;P("goal",GOAL);settings();hud()};
const dump=()=>btoa(unescape(encodeURIComponent(JSON.stringify({v:1,k:K,w:W,best:B,log:LOG,goal:GOAL}))));
$("exC").onclick=async()=>{const c=dump();try{await navigator.clipboard.writeText(c);toast("Code kopiert")}catch(e){$("imT").value=c;$("imT").select();toast("Code unten markiert, bitte kopieren")}};
let DL=null;const inClaude=!!(window.claude&&window.claude.use);
if(inClaude)window.claude.use("downloads").then(d=>{DL=d;$("exF").hidden=!d}).catch(()=>{$("exF").hidden=true});
$("exF").onclick=async()=>{const name=`meteo-lernstand-${day()}.json`;
if(inClaude){if(!DL)return toast("Speichern hier nicht möglich, nutze „Code kopieren“");
try{await DL.save({filename:name,data:dump()});toast("Datei gespeichert")}catch(e){toast(e&&e.code=="declined"?"Speichern abgebrochen":"Speichern hier nicht möglich, nutze „Code kopieren“")}return}
try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([dump()],{type:"text/plain"}));a.download=name;document.body.append(a);a.click();a.remove();toast("Datei gespeichert")}catch(e){toast("Speichern nicht möglich, nutze „Code kopieren“")}};
function load(code){try{const d=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(!d||d.v!=1)throw 0;
K=d.k||{};W=d.w||{};B=d.best||{};LOG=d.log||{};GOAL=d.goal||20;
P("k",K);P("w",W);P("best",B);P("log",LOG);P("goal",GOAL);$("imT").value="";toast("Lernstand geladen");settings();hud()}catch(e){toast("Code ungültig, bitte vollständig einfügen")}}
$("imC").onclick=v=>{if(!$("imT").value.trim())return toast("Bitte zuerst einen Code einfügen");sure(v.currentTarget,"Aktuellen Lernstand ersetzen? Nochmal tippen",()=>load($("imT").value))};$("imF").onclick=()=>$("imFile").click();
$("imFile").onchange=v=>{const f=v.target.files[0];if(!f)return;f.text().then(s=>{$("imT").value=s.trim();toast("Datei geladen, jetzt „Code laden“ tippen")});v.target.value=""};
$("wipe").onclick=v=>sure(v.currentTarget,"Wirklich alles löschen? Nochmal tippen",()=>{K={};W={};B={};LOG={};["k","w","best","log"].forEach(k=>P(k,{}));toast("Lernstand gelöscht");hud()});
/* Tastatur */
document.onkeydown=v=>{if(/INPUT|TEXTAREA/.test(v.target.tagName))return;
if(mode=="learn"){if(v.key=="ArrowLeft")mark(0);if(v.key=="ArrowRight"||v.key=="ArrowUp")mark(1);if(v.key==" "){v.preventDefault();cd.click()}}
if(mode=="quiz"){if("1234".includes(v.key)&&$("qo"))answer(+v.key-1);if(v.key=="Enter"&&$("qn"))$("qn").click()}};
applyTheme();go();loadWx();
