/* Breite AIP-Tabellen (ENR 2.1, 2.2, 5.x: Lufträume, Sperr- und Gefahrengebiete) als Karten je Eintrag statt als breite Tabelle.
   window.aipCards(t, esc, bi) bekommt die Tabelle aus data/aip-fr.json (Zeilen von Zellen) und gibt HTML zurück, oder null,
   wenn die Tabelle nicht dazu passt (dann zeigt die App die Original-Tabelle).
   Nichts wird übersetzt oder weggelassen: jede Zelle steht in einer Karte (Koordinaten zugeklappt). test/aipcards.test.mjs prüft das. */
(function(){
const VERT=/(^|\s)(FL ?\d{2,3}|UNL|SFC|\d+ ?ft ?(AMSL|ASFC|AGL)?)(\s|$)/i,DASH=/-{6,}/,COORD=/\d{1,3}°\d\d|\d\d \d\d \d\d[NS]-|\d{6}[NS],? ?\d{6,7}[EW]|^\d{4,6}[NS]/,CLS=/^[A-G]$/;
const isV=c=>!!c&&(DASH.test(c)||(/^(FL ?\d{2,3}|UNL|SFC|\d+ ?ft ?(AMSL|ASFC|AGL)?)\b/i.test(c.trim())&&c.length<80));
const isC=c=>!!c&&COORD.test(c)&&c.length>30;
const L={cls:["Class","Klasse"],v:["Vertical limits","Höhen"],unit:["Unit / service / call sign (language)","Stelle, Dienst, Rufzeichen (Sprache)"],rem:["Remarks","Bemerkungen"],
 hor:["Hours of activity","Zeiten"],typ:["Type of restriction","Art der Beschränkung"],auth:["Authority and entry conditions","Zuständige Stelle und Einflugbedingungen"],
 minh:["Minimum overflight height","Mindest-Überflughöhe"],loc:["Location and conditions","Lage und Bedingungen"],part:["Part","Teil"],misc:["Miscellaneous","Weiteres"],name:["Name","Name"],id:["Identification","Kennung"]};
/* Rolle jeder Zelle je Zeilenform: [Rollen je Spalte] */
function roles(r){const n=r.length;
 if(n==5&&CLS.test(r[1]||"")&&isV(r[2]))return["name","cls","v","unit","rem"];
 if(n==5&&isV(r[1]))return["coord","v","hor","typ","auth"];
 if(n==5&&r[1]==""&&isV(r[2]))return["name","cls","v","unit","rem"];
 if(n==4&&isV(r[1]))return/ft ?(ASFC|AMSL)/.test(r[1])&&!DASH.test(r[1])&&!isC(r[3])?["coord","minh","typ","loc"]:["coord","v","unit","rem"];
 if(n==4&&isV(r[2])&&isC(r[3]))return["id","part","v","coord"];
 if(n==4&&isV(r[2])&&isC(r[1]))return["id","coord","v","misc"];
 if(n==4&&isV(r[2]))return["id","name","v","hor"];
 return null}
const split=c=>(c||"").split(" / ").map(s=>s.trim()).filter(Boolean);
function vert(c){const p=split(c),i=p.findIndex(s=>DASH.test(s));
 if(i<0)return{one:p.join(" / ")};return{up:p.slice(0,i).join(" / "),lo:p.slice(i+1).join(" / ")}}
function titleOf(r){const p=r.filter(x=>x&&x.trim());return p.join(" · ").replace(/\s+/g," ").replace(/ \/ \( /g," ( ")}
window.aipCards=function(t,esc,bi){
 const rows=t.filter(r=>r.some(c=>c&&c.trim()));let ok=0,data=0;
 const out=[];let grp=null,last=null,open=false;const flush=()=>{if(open){out.push("</div>");open=false}};
 const start=ti=>{flush();out.push(`<h4 class="aig">${esc(ti)}</h4><div class="aic">`);open=true};
 for(const r of rows){
  const ro=roles(r);
  if(ro){data++;
   let own="",coord="",f=[],cls="",v=null;
   r.forEach((c,i)=>{const k=ro[i];c=(c||"").trim();if(!c)return;
    if(k=="coord"){coord=c;return}
    if(k=="name"){const m=c.match(/^(.*?) \/ (\d{1,3}°.*)$/s);if(m){own=m[1];coord=m[2]}else if(isC(c))coord=c;else own=(own?own+" – ":"")+c.replace(/ \/ \( /g," ( ");return}
    if(k=="id"){own=(own?own+" – ":"")+c;return}
    if(k=="cls"){cls=c;return}
    if(k=="v"){v=vert(c);return}
    if(k=="minh"){v={one:c};f.push(["minh",c]);return}
    f.push([k,c])});
   if(!open||grp==null)start(grp||"");
   let own2=own;
   out.push(card({own:own2,cls,v,f,coord,ro},esc,bi));last={coord:coord?1:0};ok++;continue}
  // Fortsetzungszeile [Koordinaten, Bemerkungen] direkt nach einer Datenzeile
  if(last&&r.length==2&&isC(r[0]||"")){out.splice(out.length-1,1,out[out.length-1].replace("</article>",cont(r,esc)+"</article>"));last=null;continue}
  last=null;
  const ti=titleOf(r);if(ti){grp=ti.replace(/^Identification.*$/,"");if(/^(Identification|IDENT\.|Limites|Classe|IDENTIFICATION|Hauteur|NOM OU)/i.test(ti)||/^\d(\s+·\s+\d)+$/.test(ti)||/^\d+$/.test(ti))continue;
   start(ti);grp=ti;const m=ti.match(/TA : (.+)$/);if(m){out.splice(out.length-1,1,out[out.length-1].replace("</h4>",`</h4><p class="aita">${bi("Transition altitude","Übergangshöhe")}: ${esc(m[1])}</p>`))}}}
 flush();
 if(data<3||ok<data)return null;
 return`<div class="aicw"><details class="aid aileg"><summary>So liest du diese Karten / How to read</summary><ul><li>Farbe und Buchstabe links: Luftraumklasse (A bis G). Details und Ampel: Bibliothek › Lufträume.</li><li>Oben und Unten: Höhengrenzen. FL = Flugfläche, ft AMSL = über Meer, ft ASFC = über Grund, SFC = Boden, UNL = unbegrenzt.</li><li>Stelle, Dienst, Rufzeichen: wer den Raum betreut und in welcher Sprache. Frequenzen: AIP GEN 3.4.</li><li>Bemerkungen: Zeiten (H24 = rund um die Uhr) und Ausnahmen, erst französisch, dann englisch.</li><li>Koordinaten sind zugeklappt. Zum Navigieren nicht gedacht.</li></ul></details>${out.join("")}</div>`};
function lines(c,esc){const p=split(c);return p.length>1?`<ul>${p.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`:esc(c)}
function cont(r,esc){const ls=split(r[1]||"");return`<details class="aid"><summary>Koordinaten und Zusatz / Lateral limits and more</summary><p class="aco">${esc(r[0])}</p>${r[1]?lines(r[1],esc):""}</details>`}
function card(o,esc,bi){const v=o.v||{},cl=o.cls?` ac-${o.cls}`:"";
 const head=o.own||(o.cls?`Klasse ${o.cls}`:"")||"";
 const vs=v.up!=null?`<div class="aiv"><span><small>Oben / Upper</small><b>${esc(v.up)}</b></span><span><small>Unten / Lower</small><b>${esc(v.lo)}</b></span></div>`:v.one?`<div class="aiv"><span><small>${esc(L.v[0])}</small><b>${esc(v.one)}</b></span></div>`:"";
 return`<article class="aip${cl}">${head?`<header><b>${esc(head)}</b>${o.cls?`<i class="aik">${esc(o.cls)}</i>`:""}</header>`:(o.cls?`<header><i class="aik">${esc(o.cls)}</i></header>`:"")}${vs}${
  o.f.filter(x=>x[0]!="minh").map(([k,c])=>`<div class="aif"><small>${esc(L[k][0])} · ${esc(L[k][1])}</small><div>${lines(c,esc)}</div></div>`).join("")}${
  o.f.some(x=>x[0]=="minh")?`<div class="aif"><small>${esc(L.minh[0])} · ${esc(L.minh[1])}</small></div>`:""}${
  o.coord?`<details class="aid"><summary>Grenzen (Koordinaten) / Lateral limits</summary><p class="aco">${esc(o.coord)}</p></details>`:""}</article>`}
})();
