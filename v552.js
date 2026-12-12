/* [Grok-Bot] V5.52: Śrī Hanumān Cālīsā – Refrain-Zeile getrennt und zwischen die Strophen gesetzt (Wunsch Claus 12.12.2026).
   (1) Bisher standen „siyā vara rāmacandra pada jai śaraṇam“ und „rāmaji se rāma rāma kahiyo“ (2x) in EINER Strophe (Mtj-Anordnung),
       und die Mitsingen-Abfolge sprang nach je zwei Strophen auf diese Strophe zurück. Jetzt: eigene Strophe 3 (siyā vara …) und eigene
       Refrain-Zeilen „R“ (rāmaji se … 2x) nach Str. 2/3, nach jeder zweiten Strophe (nach 5, 7, …, 23) und nach dem Kīrtan (nach 26).
       Übersetzung der Prathana-Zeile (v433, zwei Sätze) aufgeteilt: 1. Satz -> siyā vara, 2. Satz -> rāmaji se. Akkorde wie bisher (D C G D),
       Akkorde der übrigen Strophen unverändert (gleiche Zeilenobjekte bzw. Texte). Gilt für alle Aufnahmen (Mtj, Pbj, HQ).
   (2) Zeitmarken je Aufnahme neu geprüft (Whisper large-v3-turbo, Zeilen- und Wortzeiten, Ausschnitte gegengehört):
       Mtj (audio/hanuman.mp3): Refrain 12x gesungen (Zeiten wie V4.67 gemessen), „siyā vara … pada jai śaraṇam“ wird NICHT gesungen -> null.
         Korrigiert: Str. 18 420.1 (war 421.0), Str. 22 497.3 (war 494.0, lag im Refrain), Str. 25 550.5 (war 551.6), Str. 27 637.5 (war 639.5).
       Pbj (svd-hanuman-1 = Kanaka, gleiche Zeitachse): kein Refrain zwischen den Strophen -> null. siyā vara 66.7 (war 68.9).
       HQ (svd-hanuman-2): kein Refrain und kein „siyā vara … pada“ -> null. Str. 4 60.2 (war 58.6), Kīrtan śrī rām/sītārām im Wechsel
         (478.1/492.1/506.6/520.5), Str. 27 (Jai-Rufe) 547.2 (war 540.2 = noch Kīrtan).
       Die Abfolge (seqFile) überspringt nicht gesungene Zeilen; marksFile hat dort null. */
(function(){
  if(window.bppV552) return; window.bppV552=1;
  var SIYA="siyā vara rāmacandra pada jai śaraṇam", RAMA="rāmaji se rāma rāma kahiyo";
  var TR=["ue","en","fr","es","ru","hi","pt","cz"];
  var AFTER={"5":1,"7":1,"9":1,"11":1,"13":1,"15":1,"17":1,"19":1,"21":1,"23":1,"26":1};
  /* Zeiten je Aufnahme, Schlüssel = Strophennummer bzw. R1..R12 (n-ter Refrain). Nicht gesungen: fehlt -> null. */
  var MTJ_SEQ=[[7.9,"0"],[15.9,"0"],[24.4,"0"],[30,"0"],[44,"1"],[59.8,"2"],[79.4,"R1"],[100,"4"],[115.1,"5"],[132.6,"R2"],[152,"6"],[166.4,"7"],[182.9,"R3"],
    [201.6,"8"],[214.8,"9"],[230.9,"R4"],[249.6,"10"],[261.5,"11"],[278,"R5"],[296.4,"12"],[308.4,"13"],[324.7,"R6"],[340.7,"14"],[352,"15"],[365.8,"R7"],
    [381.3,"16"],[392,"17"],[404.9,"R8"],[420.1,"18"],[431,"19"],[443.6,"R9"],[459.2,"20"],[469.4,"21"],[482.5,"R10"],[497.3,"22"],[508.2,"23"],[520.7,"R11"],
    [536,"24"],[550.5,"25"],[583.4,"26"],[616,"R12"],[637.5,"27"]];
  var PBJ_SEQ=[[24.8,"1"],[46.8,"2"],[66.7,"3"],[76,"4"],[99.5,"5"],[119.8,"6"],[139.5,"7"],[159.1,"8"],[178.4,"9"],[197.9,"10"],[217.6,"11"],[237.1,"12"],
    [256.6,"13"],[275.8,"14"],[293.4,"15"],[311.1,"16"],[328.1,"17"],[344.9,"18"],[361,"19"],[377.1,"20"],[392.3,"21"],[407,"22"],[421.9,"23"],[435.9,"24"],
    [451.6,"25"],[481.8,"26"],[507.6,"27"]];
  var HQ_SEQ=[[6.8,"1"],[30.6,"2"],[60.2,"4"],[84.4,"5"],[107.9,"6"],[131.6,"7"],[154.4,"8"],[177.6,"9"],[200.6,"10"],[223.4,"11"],[246,"12"],[267.3,"13"],
    [288.2,"14"],[308.9,"15"],[329.6,"16"],[349.9,"17"],[370,"18"],[386.1,"19"],[402,"20"],[417.9,"21"],[433.6,"22"],[448.5,"23"],[463.1,"24"],
    [478.1,"25"],[492.1,"26"],[506.6,"25"],[520.5,"26"],[547.2,"27"]];
  function rec(P){
    var a=""; try{ a=String(P.audio||"").split("?")[0]; }catch(e){}
    try{ if(typeof ytOn!=="undefined"&&ytOn) return /svd-hanuman-1|hanuman-kanaka/.test(a)?"pbjyt":"yt"; }catch(e){}
    if(/(^|\/)hanuman\.mp3$/.test(a)) return "mtj";
    if(/svd-hanuman-2\.mp3$/.test(a)) return "hq";
    if(/svd-hanuman-1\.mp3$|hanuman-kanaka\.mp3$/.test(a)) return "pbj";
    return null;
  }
  function split2(s){
    s=String(s||""); var g=/\(G\+\)\s*$/.test(s); var t=s.replace(/\s*\(G\+\)\s*$/,"");
    var m=/^([\s\S]+?[.!?।])\s+([\s\S]+)$/.exec(t);
    if(!m) return [s,""];
    return [m[1]+(g?" (G+)":""), m[2]+(g?" (G+)":"")];
  }
  function lock(o,k,v){ Object.defineProperty(o,k,{configurable:true,enumerable:true,get:function(){ return v; },set:function(){}}); }
  function copy(z){ var c={}; for(var k in z){ if(Object.prototype.hasOwnProperty.call(z,k)&&k!=="nr"&&k!=="x2") c[k]=z[k]; } return c; }
  function build(base){
    var mtj=!!(base[0]&&/maṅgala mūrti/.test(base[0].sa||""));
    var out=[], keys=[], rn=0, src=null, T={};
    /* Übersetzung der siyā-vara-Zeile (Prathana, 2 Sätze) geteilt: T[k]=[1. Satz, 2. Satz]. Schreibt v433 den vollen Prathana-Text
       auf die siyā-vara-Zeile, wird er hier wieder geteilt (siyā vara = 1. Satz, alle Refrain-Zeilen = 2. Satz). */
    function setT(k,v){ if(typeof v==="string"&&v) T[k]=split2(v); }
    function trS(o){ TR.forEach(function(k){ Object.defineProperty(o,k,{configurable:true,enumerable:true,get:function(){ return T[k]?T[k][0]:undefined; },set:function(v){ setT(k,v); }}); }); }
    function trR(o){ TR.forEach(function(k){ Object.defineProperty(o,k,{configurable:true,enumerable:true,get:function(){ return T[k]?T[k][1]:undefined; },set:function(){}}); }); }
    function pushR(){
      rn++; var r={ch:src.ch||"D     C     G     D", sa:RAMA};
      trR(r); lock(r,"nr","R"); lock(r,"x2",true); out.push(r); keys.push("R"+rn);
    }
    base.forEach(function(z,k){
      var key=mtj?String(k):String(k+1);
      if(/siyā vara rāmacandra pada/.test(z.sa||"")){
        src=z; TR.forEach(function(q){ setT(q,z[q]); });
        var s={ch:z.ch||"D     C     G     D", sa:SIYA};
        trS(s); lock(s,"nr","3"); lock(s,"x2",false); out.push(s); keys.push("3");
        pushR(); return;
      }
      var c=copy(z); lock(c,"nr",(/^Kīrtan/i.test(String(z.nr||""))?String(z.nr):key)); lock(c,"x2",false);
      out.push(c); keys.push(key);
      if(AFTER[key]&&src) pushR();
    });
    if(!src) return null;
    return {rows:out, keys:keys, mtj:mtj};
  }
  function sig(base){ var s=String(base.length); base.forEach(function(z){ s+="|"+(z.sa||"").length+":"+String(z.en||"").length+":"+String(z.ue||"").length+":"+String(z.fr||"").length+":"+(z.lineCh?z.lineCh.length:0); }); return s; }
  var cache={}, lastChk={};
  function layout(P,base){
    if(!base||!base.length) return null;
    var mtj=!!(base[0]&&/maṅgala mūrti/.test(base[0].sa||"")), k=mtj?"m":"p", now=Date.now(), c=cache[k];
    if(c&&c.base===base&&now-(lastChk[k]||0)<800) return c.L;
    lastChk[k]=now;
    var s=sig(base);
    if(c&&c.base===base&&c.sig===s) return c.L;
    var L=build(base); cache[k]={base:base,sig:s,L:L}; return L;
  }
  function chain(P,k,fn){
    var d=Object.getOwnPropertyDescriptor(P,k)||{}; if(d.get&&d.get.__v552) return;
    var prev=d.get||null, base=d.get?undefined:P[k], ps=d.set||null;
    var g=function(){ return fn(prev?prev.call(P):base); };
    if(prev){ Object.keys(prev).forEach(function(q){ g[q]=prev[q]; }); if(prev.__v535){ g.__v535={}; for(var q in prev.__v535) g.__v535[q]=prev.__v535[q]; } }
    g.__v552=1;
    Object.defineProperty(P,k,{configurable:true,enumerable:true,get:g,set:function(v){ if(ps) ps.call(P,v); else base=v; }});
  }
  function cur(P){ var Z=P.zeilen; return (Z&&Z.__v552L)?Z.__v552L:null; }
  function seqFor(P,r){
    var L=cur(P); if(!L) return null;
    var S=r==="mtj"?MTJ_SEQ:r==="hq"?HQ_SEQ:(r==="pbj"||r==="pbjyt")?PBJ_SEQ:null; if(!S) return null;
    var out=[]; S.forEach(function(e){ var ix=L.keys.indexOf(e[1]); if(ix>=0) out.push([e[0],ix]); });
    return out;
  }
  function marksFor(P,r){
    var s=seqFor(P,r), L=cur(P); if(!s||!L) return null;
    var m=L.keys.map(function(){ return null; });
    s.forEach(function(e){ if(m[e[1]]==null) m[e[1]]=e[0]; });
    return m;
  }
  function hook(){
    if(typeof PRAYERS==="undefined") return;
    var P=PRAYERS.find(function(p){ return p.id==="hanuman"; }); if(!P||!P.zeilen) return;
    chain(P,"zeilen",function(v){
      if(!v||!v.length||v.__v552L) return v;
      var L=layout(P,v); if(!L) return v;
      var rows=L.rows; try{ if(!rows.__v552L) Object.defineProperty(rows,"__v552L",{value:L,enumerable:false}); }catch(e){}
      return rows;
    });
    chain(P,"seqFile",function(v){ var r=rec(P); if(r!=="mtj"&&r!=="hq"&&r!=="pbj") return v; return seqFor(P,r)||v; });
    chain(P,"marksFile",function(v){ var r=rec(P); if(r!=="mtj"&&r!=="hq"&&r!=="pbj") return v; return marksFor(P,r)||v; });
    chain(P,"seqYt",function(v){ var r=rec(P); if(r==="pbjyt") return seqFor(P,r)||v; if(r==="yt") return []; return v; });
    chain(P,"marksYt",function(v){ var r=rec(P); if(r==="pbjyt") return marksFor(P,r)||v; if(r==="yt") return []; return v; });
  }
  hook(); setInterval(hook,700); document.addEventListener("DOMContentLoaded",hook);
  window.bppHanuman552=function(){ var P=PRAYERS.find(function(p){ return p.id==="hanuman"; }); var L=P&&cur(P); return {rec:P&&rec(P), n:P&&P.zeilen.length, keys:L&&L.keys, marks:P&&P.marksFile, seq:P&&P.seqFile}; };
})();
