/* [Grok-Bot] V5.50 Play-Modus: waehrend der Wiedergabe (Mitsingen an) bekommt das Lyrics-Fenster viel Platz.
   Auf schmalen/niedrigen Bildschirmen wird die Zeile Follow/Big/Columns/Menu+ eingeklappt; ein kleiner Knopf "..."
   rechts in der Transportzeile holt sie zurueck. */
/* [Grok-Bot] V5.58: Titel bleibt sichtbar (darf weggescrollt, nicht ausgeblendet sein); Mitsingen (pinStanza)
   verschiebt die Seite nicht, nur das Lyrics-Fenster. */
/* [Grok-Bot] V5.59 (Wunsch Claus 14.12.2026): KEIN automatisches Hochschieben der Seite mehr - weder bei Play noch bei
   Stueckwechsel, Auto-Weiter oder Listenauswahl. Stattdessen Knopf #bpp559Up ganz rechts in der Menue+-Zeile (#bppL5),
   der die Seite einmal hochschiebt, bis die Playerzeile (.bar) oben steht. */
(function(){
  if(window.bppV550) return; window.bppV550=1;
  var mode=false, more=false, sess=0, progUntil=0;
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
  /* [Grok-Bot] V5.59: eingeklappte Menue+-Zeile bleibt stehen, nur ihre Knoepfe verschwinden - der Hoch-Knopf bleibt rechts sichtbar */
  "body.bpp550-on.bpp550-cp.bpp550-c #bppL5>*:not(#bpp559Up){display:none!important}"+
  "body.bpp550-on #lyrics{max-height:calc(100vh - var(--bpp550-h,80px) - 22px)!important;height:calc(100vh - var(--bpp550-h,80px) - 22px)!important}"+
  "#bpp550More{display:none;margin-left:auto;min-width:34px;padding:2px 8px;border-radius:8px;font-size:1rem;line-height:1.2}"+
  "body.bpp550-on.bpp550-cp #bpp550More{display:inline-flex;align-items:center;justify-content:center}"+
  "#bpp559Up{margin-left:auto!important;order:99!important;min-width:34px;padding:2px 9px;border-radius:8px;font-size:1rem;line-height:1.2;display:inline-flex!important;align-items:center;justify-content:center}"+
  "body.bpp550-on.bpp550-tr #lyrics .stanza{padding-top:4px;padding-bottom:4px}";
  var st=document.createElement("style"); st.id="bpp550css"; st.textContent=css; document.head.appendChild(st);
  var btn=null;
  function mkBtn(){
    if(btn && btn.isConnected) return btn;
    var l3=document.getElementById("bppL3"); if(!l3) return null;
    btn=document.createElement("button"); btn.type="button"; btn.id="bpp550More"; btn.textContent="\u2026";
    btn.title="Men\u00fc-Zeile ein/aus"; btn.setAttribute("aria-label","Men\u00fc-Zeile ein/aus");
    btn.addEventListener("click", function(e){ e.stopPropagation(); more=!more; applyCls(); });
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
    var sc=document.scrollingElement||document.documentElement; sc.scrollTop=y; if(Math.abs(window.scrollY-y)>2) window.scrollTo(0,y);
  }
  function target(){
    var bar=$(".bar"); if(!bar) return null;
    /* V5.59: .bar ist sticky - weit unten ist rect.top=0, daher Layout-Position ueber offsetTop-Kette */
    var sp=bar.style.getPropertyValue("position"), pr=bar.style.getPropertyPriority("position");
    bar.style.setProperty("position","static","important"); /* offsetTop eines klebenden sticky-Elements wandert mit */
    var y=0, e=bar; while(e){ y+=e.offsetTop; e=e.offsetParent; }
    if(sp) bar.style.setProperty("position",sp,pr); else bar.style.removeProperty("position");
    return Math.max(0, Math.round(y));
  }
  /* Hoch-Knopf */
  var upBtn=null, holdT=[], holdUser=0;
  function clearHold(){ holdT.forEach(clearTimeout); holdT=[]; }
  var holdTarget=null;
  function holdBack(){
    if(holdUser || animId){ clearHold(); return; }
    var t=holdTarget; if(t!=null && Math.abs(window.scrollY-t)>2) setY(t);
  }
  /* [Grok-Bot] V5.59c (Wunsch Claus 14.12.2026): Knopf scrollt sichtbar, aber schnell (ca. 280 ms, ease-out) statt zu springen.
     Eigene requestAnimationFrame-Animation; bricht ab, wenn der Nutzer waehrenddessen selbst scrollt (Rad/Wischen/Taste). */
  var ANIM_MS=280, animId=0, animating=false, animSeq=0;
  function cancelAnim(){ if(animId){ cancelAnimationFrame(animId); animId=0; } animating=false; }
  function animTo(to, done){
    cancelAnim();
    var sc=document.scrollingElement||document.documentElement;
    var from=window.scrollY, dist=to-from, my=++animSeq;
    if(Math.abs(dist)<2){ setY(to); if(done) done(true); return; }
    animating=true; progUntil=Date.now()+ANIM_MS+900;
    var t0=performance.now();
    function step(now){
      if(my!==animSeq) return;
      var p=Math.min(1,(now-t0)/ANIM_MS), e=1-Math.pow(1-p,3); /* ease-out */
      var y=Math.round(from+dist*e);
      progUntil=Date.now()+900;
      sc.scrollTop=y;
      if(p<1){ animId=requestAnimationFrame(step); }
      else{ animId=0; animating=false; if(Math.abs(window.scrollY-to)>2) setY(to); if(done) done(true); }
    }
    animId=requestAnimationFrame(step);
  }
  function userAbort(){
    if(!animating) return;
    animSeq++; cancelAnim(); clearHold(); holdUser=1;
    /* Pfeil nach Abbruch nach Lage richten */
    setTimeout(function(){ if(raised && raisedY!=null && Math.abs(window.scrollY-raisedY)>40) unraise(); }, 0);
  }
  function scheduleHold(t){
    holdTarget=t;
    [80,250,600,1200].forEach(function(d){ holdT.push(setTimeout(holdBack, d)); });
    holdT.push(setTimeout(clearHold, 1400));
  }
  /* [Grok-Bot] V5.59b (Wunsch Claus 14.12.2026): Umschalter. Nach dem Hochschieben zeigt der Knopf "\u2193";
     erneuter Druck scrollt zurueck an die Position vor dem Hochschieben (sonst Seitenanfang) und zeigt wieder "\u2191".
     Scrollt der Nutzer selbst mehr als 40 px von der Hochschiebe-Position weg, wieder "\u2191". Kein automatisches Scrollen. */
  var raised=false, savedY=null, raisedY=null;
  function setArrow(){
    if(!upBtn) return;
    var lab=raised?"Zur\u00fcck nach unten":"Player nach oben"; /* (G+) Beschriftung nur Deutsch */
    if(upBtn.textContent!==(raised?"\u2193":"\u2191")) upBtn.textContent=raised?"\u2193":"\u2191";
    if(upBtn.title!==lab){ upBtn.title=lab; upBtn.setAttribute("aria-label",lab); }
    upBtn.setAttribute("aria-pressed", raised?"true":"false");
  }
  function unraise(){ if(raised){ raised=false; } setArrow(); }
  function maxY(){ var sc=document.scrollingElement||document.documentElement; return Math.max(0, sc.scrollHeight-innerHeight); }
  function upToBar(){
    clearHold(); holdUser=0;
    applyCls();
    var before=Math.round(window.scrollY);
    requestAnimationFrame(function(){
      var t=target(); if(t==null) return;
      savedY=before;
      raised=true; raisedY=t; setArrow();
      animTo(t, function(){ if(!holdUser) scheduleHold(t); });
    });
  }
  function downBack(){
    clearHold(); holdUser=0;
    var y=savedY;
    if(y==null || !isFinite(y) || y<0 || y>maxY()+2) y=0; /* gespeicherte Position nicht mehr sinnvoll */
    y=Math.min(y, maxY());
    raised=false; setArrow();
    animTo(y, function(){ if(!holdUser) scheduleHold(y); });
  }
  function onUpClick(){ if(raised) downBack(); else upToBar(); }
  window.addEventListener("scroll", function(){
    if(!raised || raisedY==null) return;
    if(animating || Date.now()<progUntil) return; /* unser eigenes Scrollen bzw. unsere Animation */
    if(Math.abs(window.scrollY-raisedY)>40) unraise();
  }, {passive:true});
  /* Stueckwechsel: steht die Playerzeile nicht mehr (nahe) oben, zurueck auf "\u2191" - ohne zu scrollen */
  var lastPid=null;
  function curPid(){ try{ return (typeof i!=="undefined" && i>=0 && PRAYERS[i]) ? PRAYERS[i].id : null; }catch(e){ return null; } }
  function checkSong(){
    var pid=curPid(); if(pid==null) return;
    if(lastPid==null){ lastPid=pid; return; }
    if(pid!==lastPid){ lastPid=pid; if(raised) setTimeout(function(){ if(!raised) return; var t=target(); if(t==null || Math.abs(window.scrollY-t)>40) unraise(); }, 400); }
  }
  ["wheel","touchmove"].forEach(function(t){ window.addEventListener(t, function(e){ if(e && e.isTrusted===false) return; if(animating) userAbort(); else if(holdT.length) holdUser=1; }, {capture:true, passive:true}); });
  window.addEventListener("keydown", function(e){ if(holdT.length && /^(Arrow|Page|Home|End| )/.test(e.key)){ if(animating) userAbort(); else holdUser=1; } }, {capture:true, passive:true});
  /* [Grok-Bot] V5.59: Am Desktop klebt oben rechts (fixed) Sprache/Style/ATMA BHOG. Steht die Menue+-Zeile nach dem
     Hochschieben dort, wuerde der Knopf verdeckt -> dann so weit nach links ruecken, dass er daneben sichtbar bleibt. */
  function avoidTopRight(){
    if(!upBtn || !upBtn.isConnected) return;
    upBtn.style.marginRight="";
    var t=document.getElementById("bppTopRight460"); if(!t) return;
    var q=upBtn.getBoundingClientRect(); if(!q.width) return;
    var left=Infinity, hit=false;
    [].forEach.call(t.querySelectorAll("*"), function(c){
      var r=c.getBoundingClientRect(); if(r.width<2||r.height<2) return;
      if(getComputedStyle(c).visibility==="hidden") return;
      if(r.bottom>q.top-2 && r.top<q.bottom+2 && r.right>q.left-6 && r.left<q.right+2){ hit=true; if(r.left<left) left=r.left; }
    });
    if(hit && left<Infinity) upBtn.style.marginRight=Math.max(0, Math.round(q.right-left+8))+"px";
  }
  window.addEventListener("scroll", function(){ avoidTopRight(); }, {passive:true});
  window.addEventListener("resize", function(){ avoidTopRight(); });
  function mkUp(){
    if(upBtn && upBtn.isConnected) return upBtn;
    var r5=document.getElementById("bppL5"); if(!r5) return null;
    upBtn=document.getElementById("bpp559Up");
    if(!upBtn){
      upBtn=document.createElement("button"); upBtn.type="button"; upBtn.id="bpp559Up"; upBtn.textContent="\u2191";
      upBtn.title="Player nach oben"; upBtn.setAttribute("aria-label","Player nach oben"); /* (G+) Beschriftung nur Deutsch */
      upBtn.addEventListener("click", function(e){ e.stopPropagation(); onUpClick(); });
    }
    r5.appendChild(upBtn); avoidTopRight(); return upBtn;
  }
  function enter(){
    if(mode) return;
    mode=true; more=false; sess++;
    mkBtn(); applyCls();
  }
  function leave(){
    if(!mode) return;
    mode=false; more=false; sess++;
    applyCls();
  }
  function tick(){
    mkBtn(); mkUp(); avoidTopRight(); checkSong();
    var want=playing() && follow() && !fsOn() && !notesOn();
    if(want && !mode) enter();
    else if(!want && mode) leave();
    if(mode) applyClsIfChanged();
  }
  var lastCls="";
  function applyClsIfChanged(){ var s=[innerWidth,innerHeight,more,compact()].join(","); if(s!==lastCls){ lastCls=s; applyCls(); } }
  setInterval(tick, 250);
  window.addEventListener("resize", function(){ applyCls(); });
  window.addEventListener("orientationchange", function(){ setTimeout(function(){ applyCls(); }, 500); });
  window.addEventListener("load", function(){ mkUp(); });
  if(document.readyState!=="loading") setTimeout(mkUp, 0); else document.addEventListener("DOMContentLoaded", mkUp);
  window.bppV550api={ state:function(){ return {mode:mode, more:more, sy:window.scrollY, target:target(), compact:compact(), raised:raised, savedY:savedY}; }, up:upToBar };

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
