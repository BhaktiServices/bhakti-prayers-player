/* [Grok-Bot] V5.49: Selbstheilung fuer die Audio-Quelle (Meldung Claus 10.12.: "Absturz - kein Play mehr moeglich", BPP lag im Hintergrund).
   Bild: Suprabhatam Mtj 0,9x bei 2:59, Haupt-Taste zeigt "Pause" (= Player pausiert), natives Audio-Element zeigt Play-Dreieck.
   Nicht nachstellbar; belegt ist: bleibt am <audio> nach Hintergrund/Standby/Netzwechsel ein Fehler haengen (error gesetzt) oder
   haengt das Laden (readyState 0), tut a.play() nichts bzw. wird abgelehnt – und nichts laedt die Quelle neu (v533 recoverMedia
   kennt nur Fehlercode 2 und nur beim Aufwachen). Hier: Play-Klick/Taste/Media Session -> play() geht ueber diese Huelle.
   Heilen = Quelle des aktuellen Gebets neu laden, Position und Tempo behalten, weiterspielen. Nur auf Nutzer-Play (oder haengendes Laden
   waehrend der Wiedergabe), nie sonst. Hoechstens ein Versuch je 8 s. Keine Zeiten/Texte veraendert. */
(function(){
  if(window.bppV549) return; window.bppV549=1;
  var a=document.getElementById("a"); if(!a) return;
  var protoPlay=HTMLMediaElement.prototype.play;
  var healing=0, lastHeal=0, lastGoodT=0, stallSince=0, lastT=-1;
  var MSG={"de":"Aufnahme neu geladen","en":"Recording reloaded"};
  function lg(){ try{ return (typeof lang!=="undefined"&&MSG[lang])?lang:"en"; }catch(e){ return "en"; } }
  function toast(t){
    try{ var d=document.getElementById("bppToast549");
      if(!d){ d=document.createElement("div"); d.id="bppToast549"; d.style.cssText="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);background:#333;color:#fff;padding:7px 14px;border-radius:8px;font-size:.85rem;z-index:9999;opacity:.93;pointer-events:none"; document.body.appendChild(d); }
      d.textContent=t; d.style.display="block"; clearTimeout(d._t); d._t=setTimeout(function(){ d.style.display="none"; },3000); }catch(e){}
  }
  function curP(){ try{ return (typeof i!=="undefined"&&i>=0&&typeof PRAYERS!=="undefined")?PRAYERS[i]:null; }catch(e){ return null; } }
  function yt(){ try{ return typeof ytOn!=="undefined"&&ytOn; }catch(e){ return false; } }
  function sync(){ try{ if(typeof syncPlayBtn==="function") syncPlayBtn(); }catch(e){} }
  function heal(why, doPlay){
    if(yt()||healing||Date.now()-lastHeal<8000) return false;
    var P=curP(); var src=(P&&P.audio)||a.getAttribute("src"); if(!src) return false;
    healing=1; lastHeal=Date.now();
    var t=0; try{ t=a.currentTime||0; }catch(e){} if(!(t>0)) t=lastGoodT||0;
    var rate=1; try{ rate=a.playbackRate||1; }catch(e){}
    try{ window.bppHeal549={why:why,t:t,src:String(src),at:Date.now()}; }catch(e){}
    try{ a.pause(); }catch(e){}
    function done(){ healing=0; sync(); }
    a.addEventListener("loadedmetadata", function(){
      try{ a.defaultPlaybackRate=rate; a.playbackRate=rate; }catch(e){}
      try{ if(typeof window.bppAllowSeek513==="function") window.bppAllowSeek513("heal549",4000); }catch(e){} /* v513 verwirft sonst automatische Seeks */
      try{ if(t>1&&isFinite(a.duration)&&t<a.duration-1) a.currentTime=t; }catch(e){}
      if(doPlay){ try{ var pr=protoPlay.call(a); if(pr&&pr.then) pr.then(done,done); else done(); }catch(e){ done(); } }
      else done();
    },{once:true});
    setTimeout(function(){ healing=0; },6000);
    try{ a.src=src; a.load(); }catch(e){ healing=0; return false; }
    if(navigator.onLine!==false) toast(MSG[lg()]);
    return true;
  }
  window.bppHealAudio549=heal;
  /* play() ueber die Huelle: haengender Fehler -> erst neu laden; abgelehnt (NotSupportedError) -> neu laden */
  a.play=function(){
    try{
      if(!yt() && !healing && a.getAttribute("src") && a.error && (a.error.code===2||a.error.code===3||a.error.code===4)){
        if(heal("play-error:"+a.error.code,true)) return Promise.resolve();
      }
    }catch(e){}
    var pr=protoPlay.apply(a,arguments);
    try{ if(pr&&pr.catch) pr.catch(function(err){ try{ if(err&&err.name==="NotSupportedError"&&!healing&&heal("play-reject",true)){} }catch(e){} }); }catch(e){}
    return pr;
  };
  /* haengendes Laden waehrend der Wiedergabe: 12 s ohne Fortschritt */
  setInterval(function(){
    try{
      if(!a.error&&isFinite(a.currentTime)&&a.currentTime>0&&a.readyState>=3) lastGoodT=a.currentTime;
      if(yt()||healing||a.paused||a.ended||!a.getAttribute("src")||a.seeking){ stallSince=0; lastT=-1; return; }
      var t=a.currentTime;
      if(a.readyState>=3||t!==lastT){ stallSince=0; lastT=t; return; }
      if(!stallSince){ stallSince=Date.now(); return; }
      if(Date.now()-stallSince>=12000 && navigator.onLine!==false){ stallSince=0; heal("stall",true); }
    }catch(e){}
  },1000);
})();
