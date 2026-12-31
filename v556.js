/* [Grok-Bot] V5.56: Play nach Bildschirm-aus / Standby zuverlaessig (Meldung Claus 13.12.: Tablet im Sparmodus, danach liess sich das Gebet nicht mehr ueber Play starten).
   Befund (Code, nicht auf dem Geraet nachgestellt): Nach Standby/Netzwechsel kann das <audio> in einem Zustand haengen, in dem a.play() nichts bewirkt:
   (a) a.error gesetzt (Netz 2 / Decode 3 / Quelle 4): Chrome laedt dann nicht neu, play() setzt nur paused=false -> Stille, die Haupttaste zeigt "spielt";
       v486 verschluckt den Fehler absichtlich (offline/MP3 vorhanden), v533 heilt nur Code 2 und nur beim Aufwachen;
   (b) Laden haengt (readyState 0/1, paused=false) -> die Taste (togglePlay) haelt das fuer "spielt" und PAUSIERT beim naechsten Tipp, erst der uebernaechste spielt;
   (c) play() wird abgelehnt (NotSupportedError u. a.) -> togglePlay faengt es still (.catch -> syncPlayBtn), kein Hinweis.
   Hier: (1) a.play() geht ueber eine Huelle: bei a.error Quelle neu laden (load), an gespeicherter Position/Tempo fortsetzen; abgelehntes play() einmal mit Neuladen wiederholen;
   (2) nach jedem Start 8 s Kontrolle (Zeit laeuft?) -> sonst einmal neu laden; (3) Tipp auf Play/Pause, waehrend das Audio erkennbar tot ist (Fehler oder >2,5 s ohne Fortschritt),
   wird als Play behandelt statt als Pause; (4) visibilitychange/pageshow/resume/focus/online/Zeitluecke: Zustand pruefen, haengende Fehler heilen;
   (5) endgueltiger Fehler -> kurzer Hinweis statt stillem Stillstand. Keine Texte, Akkorde, Zeiten veraendert. Nur Audio-Quelle des Gebets (kein YouTube). */
(function(){
  if(window.bppV556) return; window.bppV556=1;
  var a=document.getElementById("a"); if(!a) return;
  var protoPlay=HTMLMediaElement.prototype.play;
  var inner=a.play; /* ggf. schon von anderem Modul umhuellt: weiterreichen */
  var healing=false, healAt=0, wantPlay=false, lastT=0, lastSrc="", lastProg=Date.now(), lastCt=-1, pauseEvAt=0, emptiedAt=0, vTok=0, tickAt=Date.now();
  var MSG={
    de:{fail:"Aufnahme l\u00e4dt nicht \u2013 bitte Verbindung pr\u00fcfen und Play erneut tippen.", ok:"Aufnahme neu geladen"},
    en:{fail:"Recording will not load \u2013 please check the connection and tap Play again.", ok:"Recording reloaded"}
  };
  function M(){ var l="en"; try{ if(typeof lang!=="undefined" && MSG[lang]) l=lang; }catch(e){} return MSG[l]; }
  function now(){ return Date.now(); }
  function yt(){ try{ return typeof ytOn!=="undefined" && !!ytOn; }catch(e){ return false; } }
  function srcAttr(){ return a.getAttribute("src")||""; }
  function sync(){ try{ if(typeof syncPlayBtn==="function") syncPlayBtn(); }catch(e){} }
  function toast(t){
    try{
      var d=document.getElementById("bppToast556");
      if(!d){ d=document.createElement("div"); d.id="bppToast556"; d.setAttribute("role","status");
        d.style.cssText="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);max-width:90vw;text-align:center;background:#333;color:#fff;padding:8px 14px;border-radius:8px;font:600 .9rem/1.3 system-ui,sans-serif;z-index:99999;opacity:.95;pointer-events:none";
        document.body.appendChild(d); }
      d.textContent=t; d.style.display="block"; clearTimeout(d._t); d._t=setTimeout(function(){ d.style.display="none"; }, 5000);
    }catch(e){}
  }
  function stamp(){
    var ct=a.currentTime;
    if(ct!==lastCt){ lastCt=ct; lastProg=now(); }
    if(!a.error && ct>0 && srcAttr()){ lastT=ct; lastSrc=srcAttr(); }
  }
  ["timeupdate","playing","seeked","loadedmetadata"].forEach(function(n){ a.addEventListener(n, stamp); });
  a.addEventListener("pause", function(){ pauseEvAt=now(); });
  a.addEventListener("emptied", function(){ emptiedAt=now(); });

  /* Audio erkennbar tot: Fehler, oder "spielt" ohne Fortschritt */
  function dead(){
    if(!srcAttr() || yt()) return false;
    if(a.error) return true;
    return false;
  }
  function stalled(ms){
    return !!srcAttr() && !yt() && !a.paused && !a.ended && !a.seeking && a.readyState<3 && now()-lastProg>ms && navigator.onLine!==false;
  }

  /* Quelle neu laden, Position und Tempo behalten, optional weiterspielen. cb(ok) am Ende. */
  function heal(why, doPlay, cb){
    if(yt() || !srcAttr()){ if(cb) cb(false); return false; }
    if(healing){ if(doPlay) wantPlay=true; if(cb) cb(true); return false; }
    var src=srcAttr(), t=0, rate=1, done=false, tmo=null;
    try{ t=a.currentTime||0; }catch(e){}
    if(!(t>0) && lastSrc===src) t=lastT||0;
    try{ rate=a.playbackRate||1; }catch(e){}
    healing=true; healAt=now(); wantPlay=!!doPlay;
    try{ window.bppHeal556={why:why, t:t, src:src, at:healAt}; }catch(e){}
    function finish(ok, quiet){
      if(done) return; done=true; healing=false; clearTimeout(tmo);
      a.removeEventListener("loadedmetadata", onMeta); a.removeEventListener("error", onErr);
      if(!ok){ try{ a.pause(); }catch(e){} toast(M().fail); try{ window.bppHeal556.failed=true; }catch(e){} }
      else if(!quiet && why.indexOf("wake")!==0) toast(M().ok);
      stamp(); sync();
      if(cb) cb(ok);
    }
    function onErr(){ if(srcAttr()===src) finish(false); }
    function onMeta(){
      try{ a.defaultPlaybackRate=rate; a.playbackRate=rate; }catch(e){}
      try{ if(typeof window.bppAllowSeek513==="function") window.bppAllowSeek513("heal556", 5000); }catch(e){}
      try{ if(t>1 && isFinite(a.duration) && t<a.duration-1) a.currentTime=t; }catch(e){}
      if(wantPlay){
        var pr=null; try{ pr=protoPlay.call(a); }catch(e){ finish(false); return; }
        if(pr && pr.then) pr.then(function(){ finish(true); }, function(err){ finish(!!(err && err.name==="NotAllowedError"), true); });
        else finish(true);
      } else finish(true, true);
    }
    a.addEventListener("loadedmetadata", onMeta, {once:true}); a.addEventListener("error", onErr);
    tmo=setTimeout(function(){ finish(false); }, 12000);
    try{ if(window.__bppAutoNext && (now()-window.__bppAutoNext)<15000) window.__bppAutoNext=now(); }catch(e){} /* [Grok-Bot] V5.75: MediaSession beim Auto-Next-Heilen auf playing halten */
    try{ a.pause(); }catch(e){}
    try{ a.preload="auto"; a.load(); }catch(e){ finish(false); return false; }
    return true;
  }
  window.bppHeal556fn=heal;

  /* Kontrolle nach einem Start: laeuft die Zeit? sonst einmal neu laden */
  function verify(){
    var tok=++vTok, t0=a.currentTime||0, src0=srcAttr(), n=0;
    (function tick(){
      if(tok!==vTok) return;
      if(yt() || healing || srcAttr()!==src0 || a.paused) return;
      var ct=a.currentTime||0;
      if(Math.abs(ct-t0)>0.4 && a.readyState>=2) return; /* laeuft */
      if(a.error){ heal("verify-error:"+a.error.code, true); return; }
      if(++n>=16){
        /* [Grok-Bot] V5.75: Bei automatischem Listen-Wechsel (autoNext) auch im Hintergrund einmal heilen */
        var an=false; try{ an=!!(window.__bppAutoNext && (now()-window.__bppAutoNext)<15000); }catch(e){}
        if(!document.hidden || (an && !verify._bgHealedSrc[src0])){
          if(document.hidden) verify._bgHealedSrc[src0]=1;
          heal(document.hidden?"verify-stall-bg":"verify-stall", true);
        }
        return;
      }
      setTimeout(tick, 500);
    })();
  }
  verify._bgHealedSrc={};
  function onReject(err, callAt, srcAtCall){
    try{
      var nm=err&&err.name;
      if(nm==="NotAllowedError") return;                 /* kein Nutzer-Tipp: Browser-Regel, nicht heilen */
      if(yt() || healing || srcAttr()!==srcAtCall || !a.paused) return;
      var an=false; try{ an=!!(window.__bppAutoNext && (now()-window.__bppAutoNext)<15000); }catch(e){}
      /* [Grok-Bot] V5.75: a.src=... feuert direkt vor a.play() immer "emptied" - das ist KEIN Nutzer-Abbruch.
         Nur echte Pause-Ereignisse ausserhalb von autoNext unterdruecken das Heilen. */
      if(!an && pauseEvAt>=callAt-30) return;
      heal("reject:"+nm, true);
    }catch(e){}
  }
  a.play=function(){
    var callAt=now(), s0=srcAttr();
    if(yt() || !s0) return inner.apply(a, arguments);
    if(healing){ wantPlay=true; return Promise.resolve(); }
    if(a.error){ return new Promise(function(res){ heal("play-error:"+a.error.code, true, function(){ res(); }); }); }
    var pr=inner.apply(a, arguments);
    verify();
    try{ if(pr && pr.catch) pr.catch(function(err){ setTimeout(function(){ onReject(err, callAt, s0); }, 120); }); }catch(e){}
    return pr;
  };

  /* Tipp auf Play/Pause bei totem Audio = Play (nicht Pause) */
  document.addEventListener("click", function(e){
    try{
      var t=e.target; var b=t&&t.closest&&t.closest("#btnPlay,#bppFsPlay"); if(!b) return;
      if(yt() || healing || a.paused) return;
      if(dead() || stalled(2500)){ e.stopImmediatePropagation(); e.preventDefault(); heal("click-dead", true); }
    }catch(x){}
  }, true);

  /* Aufwachen: Zustand pruefen, haengende Fehler heilen */
  function check(why){
    try{
      if(yt() || document.hidden || healing || !srcAttr()) return;
      if(a.error){ heal("wake-error:"+a.error.code+":"+why, !a.paused); return; }
      if(stalled(2500)) heal("wake-stall:"+why, true);
    }catch(e){}
  }
  function wake(why){
    if(healing && now()-healAt>13000) healing=false;
    lastProg=now(); tickAt=now();
    setTimeout(function(){ check(why); }, 700);
    setTimeout(function(){ check(why+"2"); }, 3600);
  }
  document.addEventListener("visibilitychange", function(){ if(!document.hidden) wake("visible"); });
  window.addEventListener("pageshow", function(){ wake("pageshow"); });
  document.addEventListener("resume", function(){ wake("resume"); });
  window.addEventListener("focus", function(){ wake("focus"); });
  window.addEventListener("online", function(){ wake("online"); });
  /* Takt: Zeitluecke = Ruhemodus; haengendes Laden waehrend der Wiedergabe (15 s) */
  setInterval(function(){
    var t=now(), gap=t-tickAt; tickAt=t;
    stamp();
    if(gap>4000){ wake("gap"); return; }
    if(!document.hidden && !healing && stalled(15000)) heal("stall", true);
  }, 1000);
})();
