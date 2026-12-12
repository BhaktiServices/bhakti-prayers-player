/* [Grok-Bot] V5.51: (1) Versionsanzeige folgt window.BPP_VERSION (index.html), aeltere Module (z. B. v541) setzen keinen alten Stand mehr.
   (2) Englische Oberflaeche: deutsche Resttexte (Stil-Knopf, Tooltips 10 s / Tempo / Stil-Automatik, Offline-Zaehler aus v203, „(Abend)“ in Titeln)
       werden nur bei lang==="en" ersetzt. Deutsch und andere Sprachen bleiben unveraendert. Eine Stelle, kein Eingriff in die alten Module. */
window.BPP_BUILD=window.BPP_SHOW=(window.BPP_VERSION||"5.51");
(function(){
  if(window.bppV551) return; window.bppV551=1;
  function en(){ try{ return typeof lang!=="undefined"&&lang==="en"; }catch(e){ return false; } }
  /* Reihenfolge wichtig: laengere Muster zuerst */
  var R=[
    [/^10 Sekunden zur\u00fcck/,"10 seconds back"],[/^10 Sekunden vor/,"10 seconds forward"],
    [/^30 Sekunden zur\u00fcck/,"30 seconds back"],[/^30 Sekunden vor/,"30 seconds forward"],
    [/^Tempo der MP3 \(Tonh\u00f6he bleibt\)/,"MP3 tempo (pitch stays the same)"],[/^Tempo der MP3/,"MP3 tempo"],
    [/^A = automatisch, w\u00e4hlt nach Ortszeit den passenden Stil\. /,"A = automatic, picks the matching style for the local time. "],
    [/^Stil /,"Style "],
    [/^Offline-Modus \u00b7 gespeichert /,"Offline mode \u00b7 saved "],
    [/^Offline gespeichert:/,"Saved offline:"],
    [/ \u00b7 zu wenig Speicher/," \u00b7 not enough storage"],
    [/ \u00b7 l\u00e4dt \u2026/," \u00b7 loading \u2026"],
    [/ \u00b7 Fehler: /," \u00b7 errors: "],
    [/ \(neuer Versuch beim n\u00e4chsten Start\)/," (will retry on next start)"],
    [/\(Abend\)/g,"(Evening)"]];
  function tr(s){ if(!s) return s; var o=s; for(var k=0;k<R.length;k++) o=o.replace(R[k][0],R[k][1]); return o; }
  var ATTR=["title","aria-label"];
  var DT=Object.getOwnPropertyDescriptor(HTMLElement.prototype,"title");
  var touched=[]; /* [el, attr|null, original, uebersetzt] – beim Wechsel weg von EN wiederherstellen */
  function setA(e,a,w){ if(a==="title"&&DT&&DT.set) DT.set.call(e,w); else e.setAttribute(a,w); }
  function fixAttr(e){ for(var k=0;k<ATTR.length;k++){ var a=ATTR[k], v=e.getAttribute&&e.getAttribute(a); if(!v) continue; var w=tr(v); if(w!==v){
      setA(e,a,w); touched.push([e,a,v,w]); } } }
  /* Rueckweg fuer Attribute, die andere Module nach der Uebersetzung noch ergaenzt haben (z. B. Tastenhinweis) */
  var B=[[/^10 seconds back/,"10 Sekunden zur\u00fcck"],[/^10 seconds forward/,"10 Sekunden vor"],[/^30 seconds back/,"30 Sekunden zur\u00fcck"],[/^30 seconds forward/,"30 Sekunden vor"],
    [/^MP3 tempo \(pitch stays the same\)/,"Tempo der MP3 (Tonh\u00f6he bleibt)"],[/^MP3 tempo/,"Tempo der MP3"],
    [/^A = automatic, picks the matching style for the local time\. /,"A = automatisch, w\u00e4hlt nach Ortszeit den passenden Stil. "],[/^Style /,"Stil "],[/\(Evening\)/g,"(Abend)"]];
  function back(s){ var o=s; for(var k=0;k<B.length;k++) o=o.replace(B[k][0],B[k][1]); return o; }
  function restore(){ if(!touched.length) return; var L=touched; touched=[];
    L.forEach(function(x){ try{ if(x[1]){ var c=x[0].getAttribute(x[1]); if(c===x[3]) setA(x[0],x[1],x[2]); else if(c){ var b=back(c); if(b!==c) setA(x[0],x[1],b); } } else if(x[0].nodeValue===x[3]) x[0].nodeValue=x[2]; }catch(e){} }); }
  var TXT=/Sekunden|Tempo der MP3|^Stil |Offline gespeichert|Offline-Modus|\(Abend\)|zu wenig Speicher|l\u00e4dt|Fehler: /;
  function walk(root){
    if(!root||!root.querySelectorAll) return;
    try{ fixAttr(root); [].forEach.call(root.querySelectorAll("[title],[aria-label]"),fixAttr); }catch(e){}
    try{ var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null), n, L=[]; while((n=w.nextNode())){ if(TXT.test(n.nodeValue)) L.push(n); }
      L.forEach(function(n){ var p=n.parentNode; if(p&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return; var o=n.nodeValue, v=tr(o); if(v!==o){ n.nodeValue=v; touched.push([n,null,o,v]); } }); }catch(e){}
  }
  var busy=false;
  function run(){ if(busy||!document.body) return; if(!en()){ if(touched.length){ busy=true; try{ restore(); }finally{ busy=false; } } return; } busy=true; try{ walk(document.body); var t=document.title; if(t&&/\(Abend\)/.test(t)) document.title=tr(t); }finally{ busy=false; } }
  var mo=new MutationObserver(function(){ run(); });
  function att(){ if(document.body&&!att.on){ att.on=1; mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR}); run(); } }
  att(); document.addEventListener("DOMContentLoaded",att); window.addEventListener("load",function(){ att(); run(); });
  setInterval(function(){ att(); run(); },1000);
  window.bppV551Tr=tr;
})();
