/* [Grok-Bot] V5.45: Fehlende Strophe zwischen 9 und 10 der Viṣṇu-Āratī eingefuegt.
   Wortlaut = Wiederholung von Strophe 1, belegt in: SPN Morning & Evening Prayers with chords V1223G
   (Morning, S. 17–18, nach „tana mana…“, vor Chākar); SVD Morning Prayers with chords V0424K S. 17
   (Version 12.12.2023, gleicher Abschnitt); Prathana with chords (Sri Vitthal Dham, 05-04-2024) S. 14 und S. 26;
   Prathana English, Sixth Edition (Temple Version) S. 22 und S. 38.
   Akkorde und Uebersetzungen wie Strophe 1 (identischer Text, keine eigenen Ergaenzungen).
   HQ (svd-vishnu-arati.mp3): die Strophe wird gesungen, Beginn 207,6 s, Schluss „oṁ jaya…“ ~226,7 s,
   Chākar ab 228,4 s (Whisper, Wortzeiten). Mtj (final-prayers-sunday2.mp3): nach Str. 9 direkt Chākar,
   die Wiederholung wird nicht gesungen (keine neue Zeitmarke).
   Dadurch ruecken bisherige Str. 10–12 (Chākar) auf 11–13, Final Prayers 13–22 auf 14–23 (alte Str. 18 = neu 19). */
window.BPP_BUILD="5.45"; window.BPP_SHOW="5.45";
(function(){
  if(window.bppV545) return; window.bppV545=1;
  function cp(z){ var c={}; for(var k in z) c[k]=Array.isArray(z[k])?z[k].slice():z[k]; return c; }
  function isChakar(z){ return z && /^chākar|^mane chākar/i.test(String(z.sa||"")); }
  function isOmJaya(z){ return z && /^\s*o[mṁṃ] jaya jagad/i.test(String(z.sa||"")); }
  function insert(P){
    if(!P||!P.zeilen||!P.zeilen.length) return;
    var Z=P.zeilen, i9=-1, i10=-1;
    for(var i=0;i<Z.length;i++){
      if(String(Z[i].nr)==="9f") i9=i;
      if(String(Z[i].nr)==="10a") i10=i;
    }
    if(i10>=0 && isOmJaya(Z[i10])) return; /* schon eingefuegt */
    if(i9<0) return;
    if(i10>=0 && !isChakar(Z[i10]) && !isOmJaya(Z[i10])) return;
    var src=[];
    for(i=0;i<Z.length;i++){ if(/^1[a-f]$/.test(String(Z[i].nr))) src.push(Z[i]); }
    if(src.length!==6) return;
    var add=src.map(function(z){ var c=cp(z); c.nr="10"+z.nr.slice(1); return c; });
    var at=i9+1;
    /* bisherige 10–12 (Chākar) -> 11–13 */
    for(i=0;i<Z.length;i++){
      var m=String(Z[i].nr).match(/^(1[0-2])([a-z]?)$/);
      if(m) Z[i].nr=String(parseInt(m[1],10)+1)+m[2];
    }
    for(i=0;i<add.length;i++) Z.splice(at+i,0,add[i]);
    if(P.quelle&&P.quelle.indexOf("Str. 10 Wdh.")<0)
      P.quelle=(P.quelle||"")+" · Str. 10 = Wdh. von Str. 1 (SPN V1223G S. 17–18 / SVD V0424K S. 17 / Prathana S. 22, 38)";
    /* CD-Aufnahme: letzte Marke war Ruecksprung auf Str. 1 (Index 0); jetzt eigene Str. 10 (Index 9), Zeit unveraendert */
    if(P.seqFile&&P.seqFile.length){
      var last=P.seqFile[P.seqFile.length-1];
      if(last&&last[1]===0&&last[0]>=240) last[1]=9;
      var m=[]; P.seqFile.forEach(function(e){ if(m[e[1]]==null) m[e[1]]=e[0]; }); P.marksFile=m;
    }
  }
  function hook(){
    if(typeof PRAYERS==="undefined") return;
    var A=PRAYERS.find(function(p){ return p.id==="vishnu-arati"; });
    if(A) insert(A);
  }
  hook();
  setInterval(hook,300);
  window.addEventListener("load",hook);
})();
