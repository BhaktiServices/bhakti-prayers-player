/* [Grok-Bot] V5.41: Umschalten zwischen festem Menue „Meine Gebete“ (wie Morgen-/Abendgebet: Auswahlmenue in der Zeile, Antippen spielt, Repeat „Liste“ gilt) und dem Bearbeiten-Fenster (Liste, Katalog, ≡ / ▲▼ / ✕).
   Taste „✎ Bearbeiten“ / „✓ Fertig“ (Zustand in localStorage "bpp-myfix541": "1" = fest, "0" = bearbeiten; Standard fest). Die eigene Liste bleibt in "bpp-my540".
   V5.41.1: Nach „Fertig“ blieb das feste Auswahlmenü nicht offen, weil v540 alle 400 ms #bppMy540 ans Ende von #bppSel schob und v541 das Select danach wieder einfügte – DOM-Verschieben schließt ein offenes <select>. #bppMy540 bleibt jetzt letztes Kind, das Select wird nicht mehr verschoben, solange es offen ist. */
window.BPP_BUILD="5.41"; window.BPP_SHOW="5.41";
(function(){
  if(window.bppV541) return; window.bppV541=1;
  var K="bpp-myfix541";
  var T={
    de:{edit:"✎ Bearbeiten",done:"✓ Fertig",tipE:"Liste bearbeiten – Stücke hinzufügen, sortieren, entfernen (G+)",tipD:"Fertig – Meine Gebete als festes Menü wie die anderen (G+)",empty:"Noch leer – bitte bearbeiten",shortE:"✎",shortD:"✓",
      help:"<b>★ Meine Gebete:</b> Im festen Menü (Standard) wie Morgen- und Abendgebet: Eintrag wählen spielt ab, Wiederholen „Liste“ spielt die eigene Liste der Reihe nach. „✎ Bearbeiten“ öffnet das Fenster zum Zusammenstellen (hinzufügen, ≡ / ▲▼, ✕). „✓ Fertig“ schließt und zeigt wieder das feste Menü. Nur auf diesem Gerät gespeichert. <i>(G+)</i>"},
    en:{edit:"✎ Edit",done:"✓ Done",tipE:"Edit the list – add, reorder, remove pieces (G+)",tipD:"Done – My Prayers as a fixed menu like the others (G+)",empty:"Still empty – please edit",shortE:"✎",shortD:"✓",
      help:"<b>★ My Prayers:</b> In the fixed menu (default) it works like Morning and Evening prayers: pick an entry to play, Repeat “List” plays your list in order. “✎ Edit” opens the window to build the list (add, ≡ / ▲▼, ✕). “✓ Done” closes it and shows the fixed menu again. Saved on this device only. <i>(G+)</i>"},
    fr:{edit:"✎ Modifier",done:"✓ Terminé",tipE:"Modifier la liste (G+)",tipD:"Terminé – menu fixe (G+)",empty:"Vide – veuillez modifier",shortE:"✎",shortD:"✓"},
    es:{edit:"✎ Editar",done:"✓ Listo",tipE:"Editar la lista (G+)",tipD:"Listo – menú fijo (G+)",empty:"Vacía – edite la lista",shortE:"✎",shortD:"✓"},
    ru:{edit:"✎ Править",done:"✓ Готово",tipE:"Изменить список (G+)",tipD:"Готово – обычное меню (G+)",empty:"Пусто – измените список",shortE:"✎",shortD:"✓"},
    hi:{edit:"✎ संपादित",done:"✓ हो गया",tipE:"सूची बदलें (G+)",tipD:"हो गया – सामान्य मेनू (G+)",empty:"खाली – सूची बदलें",shortE:"✎",shortD:"✓"},
    pt:{edit:"✎ Editar",done:"✓ Pronto",tipE:"Editar a lista (G+)",tipD:"Pronto – menu fixo (G+)",empty:"Vazia – edite a lista",shortE:"✎",shortD:"✓"},
    cz:{edit:"✎ Upravit",done:"✓ Hotovo",tipE:"Upravit seznam (G+)",tipD:"Hotovo – pevná nabídka (G+)",empty:"Prázdné – upravte seznam",shortE:"✎",shortD:"✓"}
  };
  function lg(){ return (typeof lang!=="undefined"&&T[lang])?lang:"en"; }
  function L(){ var o=T[lg()]; if(!o.help) o.help=T.en.help; return o; }
  function ls(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){ return null; } }
  /* Standard: festes Menue (wie die anderen Listen) */
  var editing=(ls(K)==="0");
  function api(){ return window.bppMyList540; }
  function ids(){ var a=api(); return (a&&a.ids)?a.ids():[]; }
  function nameOf(k){ var b=document.querySelector('#list button.item[data-i="'+k+'"]'), t="";
    if(b) Array.prototype.forEach.call(b.childNodes,function(n){ if(n.nodeType===3) t+=n.nodeValue; });
    var P=(typeof PRAYERS!=="undefined")&&PRAYERS[k];
    return (t.trim()||(P&&String(P.titel||P.id))||"").replace(/\s*[\u25CF\u270E\u2205]\s*$/,""); }
  function idxOf(id){ if(typeof PRAYERS==="undefined") return -1; for(var k=0;k<PRAYERS.length;k++) if(PRAYERS[k].id===id) return k; return -1; }
  function myPos(){ try{ if(api()&&api().active&&!api().active()) return -1; }catch(e){}
    var list=ids(), ci=(typeof i!=="undefined")?i:-1; if(ci<0||!PRAYERS[ci]) return -1;
    var p=-1; try{ p=parseInt(sessionStorage.getItem("bpp-mypos540"),10); }catch(e){}
    if(p>=0&&p<list.length&&list[p]===PRAYERS[ci].id) return p; return list.indexOf(PRAYERS[ci].id); }
  function myOn(){ return !!(api()&&api().active&&api().active()&&myPos()>=0); }
  function setEdit(on){ editing=!!on; ls(K, editing?"0":"1");
    if(editing){ if(api()&&api().open) api().open(); }
    else { var ov=document.getElementById("bppMy540Ov"); if(ov) ov.style.display="none"; }
    paint(); }
  window.bppMyEdit541={ isEdit:function(){ return editing; }, set:setEdit };

  var css=document.createElement("style"); css.id="bppCss541";
  css.textContent="#bppSel>#bppMy540,#bppSel>#bppMySel541,#bppSel>#bppMyEd541{order:20}"+
    "body.my541fix #bppSel>#bppMy540{display:none!important}"+
    "body:not(.my541fix) #bppSel>#bppMySel541{display:none!important}"+
    "#bppSel>#bppMySel541{flex:1 1 0;min-width:0}"+
    "body.my540on #bppMySel541.cur{border-color:#D6BF90!important;color:#D6BF90!important;box-shadow:0 0 0 1px #D6BF90 inset!important;font-weight:600!important}"+
    "#bppMyEd541{flex:0 0 auto;white-space:nowrap;cursor:pointer;font:inherit;line-height:1.2;background:#c5c9d0;color:#1b140e;border:1px solid #8d8f94;border-radius:9px;padding:8px 10px;font-size:.85rem}"+
    "#bppMyEd541.on{background:#D6BF90;border-color:#D6BF90;font-weight:700}"+
    "#bppMy540Ov #bppMyEd541m{margin-left:auto;background:#D6BF90!important;border-color:#D6BF90!important;color:#1b140e!important;border-radius:9px;padding:5px 10px;font:inherit;font-size:.85rem;font-weight:700;cursor:pointer}"+
    "@media(max-width:600px){#bppMyEd541{font-size:.78rem;padding:8px 8px}#bppL1 #bppSel>#bppMySel541{font-size:.78rem!important;padding-left:6px!important}}"+
    "@media(max-width:430px){#bppSel>#bppMySel541{flex:1 1 46%}}";
  (document.head||document.documentElement).appendChild(css);

  var sel=null, ed=null;
  function ensure(){ var box=document.getElementById("bppSel"); if(!box) return null;
    if(!sel){ sel=document.createElement("select"); sel.id="bppMySel541"; sel._g={head:"",items:[]};
      sel.addEventListener("change",function(){ var v=sel.value; sel.value=""; if(v==="edit"){ setEdit(true); return; } if(v==="") return;
        var p=+v; if(api()&&api().start) api().start(p); });
      sel.addEventListener("mousedown",function(){ if(!ids().length){ setTimeout(function(){ setEdit(true); },0); } },true);
      sel.addEventListener("keydown",function(e){ if((e.key==="Enter"||e.key===" ")&&!ids().length){ e.preventDefault(); setEdit(true); } }); }
    if(!ed){ ed=document.createElement("button"); ed.type="button"; ed.id="bppMyEd541";
      ed.addEventListener("click",function(e){ e.preventDefault(); e.stopPropagation(); setEdit(!editing); }); }
    var btn=document.getElementById("bppMy540");
    /* Reihenfolge fest: Select, Bearbeiten-Taste, dann #bppMy540 als letztes Kind.
       Sonst setzt v540 paintBtn das Button-Element alle 400 ms ans Ende, v541 holt das Select nach –
       und ein offenes natives Auswahlmenü klappt sofort wieder zu (nach „Fertig“ sichtbar). */
    var ok=sel.parentNode===box && ed.parentNode===box && sel.nextElementSibling===ed &&
      (!btn || (btn.parentNode===box && ed.nextElementSibling===btn && box.lastElementChild===btn));
    if(!ok && document.activeElement!==sel){
      box.appendChild(sel); box.appendChild(ed); if(btn&&btn.parentNode===box) box.appendChild(btn); }
    return box; }
  var MENU={de:"Meine Gebete",en:"My Prayers",fr:"Mes prières",es:"Mis oraciones",ru:"Мои молитвы",hi:"मेरी प्रार्थनाएँ",pt:"Minhas orações",cz:"Moje modlitby"};
  function menuName(){ try{ var b=document.getElementById("bppMy540"); if(b){ var a=b.getAttribute("aria-label"); if(a) return a; } }catch(e){} return MENU[lg()]||MENU.en; }
  function fill(){ if(!sel) return; var t=L(), list=ids(), p=myOn()?myPos():-1, menu=menuName();
    var open=document.activeElement===sel; /* offenes Select nicht umbauen, sonst klappt es zu */
    var want="|"+lg()+"|"+list.join(",")+"|"+p+"|"+menu;
    if(open){ var on=myOn(); if(sel.classList.contains("cur")!==on) sel.classList.toggle("cur",on); return; }
    if(sel.getAttribute("data-sig")!==want){ sel.setAttribute("data-sig",want); sel.innerHTML="";
      var o0=document.createElement("option"); o0.value=""; o0.className="ph"; o0.textContent="\u2605 "+menu; sel.appendChild(o0);
      if(!list.length){ var oe=document.createElement("option"); oe.value="edit"; oe.textContent=t.empty; sel.appendChild(oe); }
      list.forEach(function(id,n){ var o=document.createElement("option"); o.value=String(n); o.setAttribute("data-p",String(n));
        var k=idxOf(id); o.setAttribute("data-i",String(k)); o.textContent=((n===p)?"\u2713 ":"")+nameOf(k); if(n===p) o.className="act"; sel.appendChild(o); }); }
    else { Array.prototype.forEach.call(sel.options,function(o,n){ if(n===0) return; var act=(o.value!=="edit"&&+o.value===p); var base=o.textContent.replace(/^\u2713 /,"");
      var nt=(act?"\u2713 ":"")+base; if(o.textContent!==nt) o.textContent=nt; o.classList.toggle("act",act); }); }
    if(sel.value!=="") sel.value="";
    sel._g=sel._g||{head:"",items:[]}; sel._g.head=menu;
    var on=myOn(); if(sel.classList.contains("cur")!==on) sel.classList.toggle("cur",on);
    if(sel.getAttribute("aria-label")!==menu) sel.setAttribute("aria-label",menu);
    var tt=menu+(list.length?(" · "+list.length):""); if(sel.title!==tt) sel.title=tt; }
  function paintEd(){ if(!ed) return; var t=L(), narrow=window.innerWidth<=600;
    var lab=editing?(narrow?t.shortD:t.done):(narrow?t.shortE:t.edit);
    if(ed.textContent!==lab) ed.textContent=lab;
    ed.title=editing?t.tipD:t.tipE; ed.setAttribute("aria-label",editing?t.done:t.edit); ed.setAttribute("aria-pressed",editing?"true":"false");
    if(ed.classList.contains("on")!==editing) ed.classList.toggle("on",editing);
    var box=document.getElementById("bppSel"), se=box&&box.querySelector("select:not(#bppMySel541)");
    if(se&&ed&&(!ed.__h||ed.__lw!==window.innerWidth)){ try{ var c=getComputedStyle(se); ed.style.height=c.height; ed.style.boxSizing=c.boxSizing; ed.style.borderRadius=c.borderRadius; }catch(e){} ed.__h=1; ed.__lw=window.innerWidth; } }
  function hookModal(){ var ov=document.getElementById("bppMy540Ov"); if(!ov||ov.style.display==="none") return;
    var hd=ov.querySelector(".hd"); if(!hd) return;
    var b=hd.querySelector("#bppMyEd541m"); var t=L();
    if(!b){ b=document.createElement("button"); b.type="button"; b.id="bppMyEd541m";
      b.addEventListener("click",function(e){ e.preventDefault(); e.stopPropagation(); setEdit(false); });
      var x=hd.querySelector(".x"); hd.insertBefore(b, x||null); }
    if(b.textContent!==t.done){ b.textContent=t.done; b.title=t.tipD; b.setAttribute("aria-label",t.done); } }
  function help(){ var d=document.getElementById("bppHelp"); if(!d) return;
    var p=d.querySelector("p.my540")||d.querySelector("p.my541"); if(!p){ p=document.createElement("p"); p.className="my541";
      var i0=d.querySelector(".in")||d, j=i0.querySelector("p.jg"); if(j) i0.insertBefore(p,j); else i0.appendChild(p); }
    var h=L().help; if(p.innerHTML!==h) p.innerHTML=h; }
  function paint(){ if(document.body.classList.contains("my541fix")===editing) document.body.classList.toggle("my541fix",!editing);
    if(!ensure()) return; fill(); paintEd(); hookModal(); help(); }
  function tick(){ try{ if(window.bppV540) paint(); }catch(e){} }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",tick); else tick();
  setInterval(tick,400);
  window.addEventListener("bpp-lang",tick);
})();
