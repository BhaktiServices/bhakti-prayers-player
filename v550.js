/* [Grok-Bot] V5.50 Play-Modus: waehrend der Wiedergabe (Mitsingen an) so weit hochscrollen, dass oben nur die
   Playerzeile steht (Transport + Audio-Leiste) und die Lyrics viel Platz haben. Auf schmalen/niedrigen Bildschirmen
   wird die Zeile Follow/Big/Columns/Menu+ eingeklappt; ein kleiner Knopf "..." rechts in der Transportzeile holt sie
   zurueck. Ausrichtung beim Wiedergabestart und danach bei jedem 3. Strophenwechsel; hat der Nutzer in den letzten
   5 s selbst gescrollt oder getippt, wird nicht eingegriffen. Bei Pause wieder normale Ansicht.
   Abstimmung: die Lyrics selbst setzt weiter pinStanza/v250 (aktuelle Strophe oben im Lyrics-Fenster); hier wird nur
   die Seite gescrollt. v437 haelt nach Nutzer-Scroll 10 s die Seitenposition - deshalb richten wir nur aus, wenn der
   Nutzer >=5 s (tatsaechlich: wir pruefen 5 s) nichts getan hat, und wiederholen eine Ausrichtung nur, solange der
   Nutzer nicht selbst scrollt. */
/* [Grok-Bot] V5.58: Titel bleibt sichtbar (darf weggescrollt, nicht ausgeblendet sein); Ausrichtung nur EINMAL nach aktivem Nutzer-Play
   (Klick/Tipp auf Play, Taste P/Leertaste, Start-Tippflaeche) - nicht bei Autoplay/Weiter; kein Nachziehen, keine Neuausrichtung bei Strophenwechsel/Resize;
   bei Pause kein Zurueckscrollen; Mitsingen (pinStanza) verschiebt die Seite nicht mehr, nur das Lyrics-Fenster. */
(function(){
  if(window.bppV550) return; window.bppV550=1;
  var QUIET=5000, EVERY=3;
  var userPlayAt=0, aligned=false;
  var mode=false, more=false, n=0, lastKey=null, lastUser=0, savedY=null, progUntil=0, realignT=[], sess=0;
  function $(s){ return document.querySelector(s); }
  function A(){ return document.getElementById("a"); }
  function playing(){
    try{ if(typeof ytOn!=="undefined" && ytOn) return !!ytPlaying; }catch(e){}
    var a=A(); return !!(a && a.src && !a.paused && !a.ended);
  }
  function follow(){ try{ return !!autoScroll; }catch(e){ return true; } }
  function fsOn(){ var f=document.getElementById("bppFs"); return !!(f && f.classList.contains("on")); }
  function notesOn(){ return document.body.classList.contains("bpp-notes-on503"); }
  function compact(){ return innerWidth<1000 || innerHeight<560; }
  function landscape(){ return innerWidth>innerHeight && innerHeight<560; }
  var css=
  /* [Grok-Bot] V5.58: Titel wird nicht mehr ausgeblendet (Wunsch Claus 14.12.) */
  "body.bpp550-on.bpp550-cp.bpp550-c #bppL5{display:none!important}"+
  "body.bpp550-on #lyrics{max-height:calc(100vh - var(--bpp550-h,80px) - 22px)!important;height:calc(100vh - var(--bpp550-h,80px) - 22px)!important}"+
  "#bpp550More{display:none;margin-left:auto;min-width:34px;padding:2px 8px;border-radius:8px;font-size:1rem;line-height:1.2}"+
  "body.bpp550-on.bpp550-cp #bpp550More{display:inline-flex;align-items:center;justify-content:center}"+
  "body.bpp550-on.bpp550-tr #lyrics .stanza{padding-top:4px;padding-bottom:4px}";
  var st=document.createElement("style"); st.id="bpp550css"; st.textContent=css; document.head.appendChild(st);
  var btn=null;
  function mkBtn(){
    if(btn && btn.isConnected) return btn;
    var l3=document.getElementById("bppL3"); if(!l3) return null;
    btn=document.createElement("button"); btn.type="button"; btn.id="bpp550More"; btn.textContent="\u2026";
    btn.title="Men\u00fc-Zeile ein/aus"; btn.setAttribute("aria-label","Men\u00fc-Zeile ein/aus");
    btn.addEventListener("click", function(e){ e.stopPropagation(); more=!more; applyCls(); /* V5.58 */ });
    l3.appendChild(btn); return btn;
  }
  function applyCls(){
    var b=document.body, cp=compact();
    b.classList.toggle("bpp550-on", mode);
    b.classList.toggle("bpp550-cp", mode && cp);
    b.classList.toggle("bpp550-c", mode && cp && !more);
    b.classList.toggle("bpp550-tr", mode && landscape());
    if(btn){ btn.textContent=more?"\u25b2":"\u2026"; btn.setAttribute("aria-expanded", more?"true":"false"); }
    if(mode){ var bar=$(".bar"); if(bar) document.documentElement.style.setProperty("--bpp550-h", Math.round(bar.getBoundingClientRect().height)+"px"); }
  }
  function setY(y){ 
    progUntil=Date.now()+900;
    /* V5.58b: direkt setzen - ein laufendes/nachlaufendes Wisch-Scrollen am Handy brach weiches Scrollen manchmal ab */
    /* V5.58b: Scroll-Waechter v424 wuerde das Ausrichten ohne Nutzereingabe in den letzten 1,5 s zuruecksetzen
       (z. B. Auto-Weiter am Liedende, Auswahl aus Liste) -> kurz vorher eine (nicht vertraute) Eingabe melden */
    try{ window.dispatchEvent(new Event("pointerdown")); }catch(e){}
    var sc=document.scrollingElement||document.documentElement; sc.scrollTop=y; if(Math.abs(window.scrollY-y)>2) window.scrollTo(0,y);
  }
  function target(){
    var bar=$(".bar"); if(!bar) return null;
    return Math.max(0, Math.round(bar.getBoundingClientRect().top + window.scrollY));
  }
  /* force=true: Start/Knopf, ohne 5-s-Pruefung */
  function align(force){
    if(!mode) return false;
    if(aligned) return false; /* V5.58: nur einmal je Play-Klick */
    aligned=true;
    if(!force && Date.now()-lastUser<QUIET) return false;
    applyCls();
    var my=sess;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      if(!mode || my!==sess) return;
      if(!force && Date.now()-lastUser<QUIET) return;
      applyCls();
      var t=target(); if(t==null) return;
      setY(t);
      /* V5.58: kein Nachziehen mehr */
    }); });
    return true;
  }
  function enter(){
    if(mode) return;
    mode=true; more=false; n=0; sess++; lastKey=curKey(); aligned=false;
    savedY=window.scrollY;
    mkBtn(); applyCls();
    var byUser=(Date.now()-userPlayAt<1500); userPlayAt=0;
    if(byUser) setTimeout(function(){ if(mode) align(true); }, 250); /* V5.58: nur nach Nutzer-Play */
  }
  function leave(){
    if(!mode) return;
    mode=false; more=false; sess++; realignT.forEach(clearTimeout); realignT=[];
    applyCls();
    /* normale Ansicht: zurueck zur Position vor dem Play-Modus, ausser der Nutzer hat selbst gescrollt */
    /* V5.58: bei Pause nicht zurueckscrollen */
    savedY=null;
  }
  function curKey(){
    var on=document.querySelector("#lyrics .stanza.on"); if(!on) return null;
    var all=document.querySelectorAll("#lyrics .stanza"); return Array.prototype.indexOf.call(all,on)+":"+(on.dataset.start||"");
  }
  /* [Grok-Bot] V5.58b: Stueckwechsel (Weiter/Zurueck-Stueck, Auto-Weiter am Liedende, Auswahl aus Liste) -> einmal ausrichten */
  var lastPid=null, songT=null, armed=false;
  function curPid(){ try{ var a=A(); return (typeof i!=="undefined" && i>=0 && PRAYERS[i]) ? PRAYERS[i].id : (a&&a.getAttribute("data-prayer")); }catch(e){ return null; } }
  setTimeout(function(){ armed=true; lastPid=curPid(); }, 2500);
  var pendAt=0, pendT=[], pendUser=0;
  function clearPend(){ pendT.forEach(clearTimeout); pendT=[]; pendAt=0; }
  function markPending(){ clearPend(); pendAt=Date.now(); pendUser=0; }
  function doAlign(){
    if(!pendAt) return;
    if(pendUser){ clearPend(); return; } /* Nutzer hat inzwischen selbst gescrollt */
    aligned=false;
    if(mode){ align(true); aligned=true; return; }
    aligned=true; applyCls();
    requestAnimationFrame(function(){ var t=target(); if(t!=null) setY(t); });
  }
  function songChanged(){
    if(!pendAt || Date.now()-pendAt>8000) markPending(); /* Auto-Weiter o. ae. ohne Klick */
    pendT.forEach(clearTimeout); pendT=[];
    /* einmal ausrichten + Nachzuege nur innerhalb dieses Ereignisses, falls Layout/anderer Code es verschiebt */
    [300,650,1100].forEach(function(d){ pendT.push(setTimeout(doAlign, d)); });
    pendT.push(setTimeout(clearPend, 1600));
  }
  /* echter Nutzerklick auf Stueck-Weiter/-Zurueck oder Auswahl aus Kategorie/Liste */
  function markSongNav(e){
    var t=e.target; if(!t || !t.closest) return;
    if(t.closest("#btnPNext, #btnPPrev, #bppFsPNext, #bppFsPPrev, #bppFsEndNext, #list .item, #list button")) markPending();
  }
  window.addEventListener("pointerdown", markSongNav, {capture:true, passive:true});
  window.addEventListener("click", markSongNav, {capture:true, passive:true});
  document.addEventListener("change", function(e){ var t=e.target; if(t && t.tagName==="SELECT" && t.closest && t.closest("#bppL1, #list")) markPending(); }, true);
  ["wheel","touchmove"].forEach(function(t){ window.addEventListener(t, function(){ if(pendAt) pendUser=1; }, {capture:true, passive:true}); });
  function tick(){
    mkBtn();
    var pid=curPid();
    if(armed && pid!=null){ if(lastPid==null) lastPid=pid; else if(pid!==lastPid){ lastPid=pid; songChanged(); } }
    var want=playing() && follow() && !fsOn() && !notesOn();
    if(want && !mode) enter();
    else if(!want && mode) leave();
    if(!mode) return;
    applyClsIfChanged();
    var k=curKey();
    if(k!=null && lastKey!=null && k!==lastKey){
      n++;
      /* V5.58: keine Neuausrichtung bei Strophenwechsel */
    }
    if(k!=null) lastKey=k;
  }
  var lastCls="";
  function applyClsIfChanged(){ var s=[innerWidth,innerHeight,more,compact()].join(","); if(s!==lastCls){ lastCls=s; applyCls(); } }
  setInterval(tick, 250);
  function user(e){
    if(e && e.target && e.target.closest && e.target.closest("#bpp550More")) return;
    lastUser=Date.now();
  }
  ["wheel","touchmove","pointerdown","keydown"].forEach(function(t){ window.addEventListener(t, user, {capture:true, passive:true}); });
  window.addEventListener("scroll", function(){ if(Date.now()>progUntil && mode){ /* Scroll ohne unser Zutun = Nutzer (auch Schwung) */ if(!window.__bpp550prog) {} } }, {passive:true});
  window.addEventListener("resize", function(){ if(mode){ applyCls(); /* V5.58 */ } });
  window.addEventListener("orientationchange", function(){ if(mode){ setTimeout(function(){ applyCls(); }, 500); } });
  window.bppV550api={ state:function(){ return {mode:mode, more:more, n:n, lastUserAgo:Date.now()-lastUser, sy:window.scrollY, target:target(), compact:compact()}; }, align:align };

  /* V5.58: aktives Nutzer-Play erkennen */
  function markPlay(e){
    var t=e.target; if(!t || !t.closest) return;
    if(t.closest("#bpp550More")) return;
    var b=t.closest("#btnPlay, #bppTapPlay");
    if(b && !playing()) userPlayAt=Date.now();
  }
  window.addEventListener("pointerdown", markPlay, {capture:true, passive:true});
  window.addEventListener("click", markPlay, {capture:true, passive:true});
  window.addEventListener("keydown", function(e){
    var tg=e.target; if(tg && /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) return;
    if((e.key===" "||e.key==="p"||e.key==="P"||e.code==="Space")) userPlayAt=Date.now(); /* auch wenn ein frueherer Handler schon gestartet hat */
  }, {capture:true, passive:true});
  /* V5.58: Mitsingen (pinStanza) darf das Lyrics-Fenster setzen, aber nicht die Seite verschieben */
  function guardPin(){
    var f=window.pinStanza; if(typeof f!=="function" || f.__v558) return;
    var g=function(){
      var sc=document.scrollingElement||document.documentElement, y=sc.scrollTop;
      var r=f.apply(this, arguments);
      if(sc.scrollTop!==y) sc.scrollTop=y;
      return r;
    };
    g.__v558=1; window.pinStanza=g; try{ pinStanza=g; }catch(e){}
  }
  guardPin(); setInterval(guardPin, 1000);
  window.addEventListener("load", function(){ guardPin(); setTimeout(guardPin, 1500); });
})();
