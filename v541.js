/* [Grok-Bot] V5.41: Umschalten zwischen festem Menue „Meine Gebete“ (wie Morgen-/Abendgebet: Auswahlmenue in der Zeile, Antippen spielt, Repeat „Liste“ gilt) und dem Bearbeiten-Fenster (Liste, Katalog, ≡ / ▲▼ / ✕).
   „✎ Liste bearbeiten“ ist ein Eintrag im Auswahlmenü „★ Meine Gebete“ (auch bei leerer Liste); „✓ Fertig“ steht oben im Fenster. Zustand in localStorage "bpp-myfix541" ("1" = fest, "0" = bearbeiten; Standard fest). Liste in "bpp-my540".
   V5.41.1: Offenes Select nicht im DOM verschieben (sonst klappt es zu). #bppMy540 bleibt letztes Kind.
   V5.41.2: Kein eigener ✎-Knopf mehr in der Menüzeile. Auf schmalen Schirmen kurze Labels ohne Ellipse, bei Bedarf zwei Zeilen. */
window.BPP_BUILD=window.BPP_SHOW=(window.BPP_VERSION||"5.41"); /* [Grok-Bot] V5.51: Anzeige folgt BPP_VERSION (index.html) */
(function(){
  if(window.bppV541) return; window.bppV541=1;
  var K="bpp-myfix541";
  var T={
    de:{edit:"✎ Liste bearbeiten",done:"✓ Fertig",tipE:"Liste bearbeiten – Stücke hinzufügen, sortieren, entfernen (G+)",tipD:"Fertig – Meine Gebete als festes Menü wie die anderen (G+)",empty:"Noch leer.",
      help:"<b>★ Meine Gebete:</b> Im festen Menü (Standard) wie Morgen- und Abendgebet: Eintrag wählen spielt ab, Wiederholen „Liste“ spielt die eigene Liste der Reihe nach. Unten im Menü „✎ Liste bearbeiten“ öffnet das Fenster zum Zusammenstellen (hinzufügen, ≡ / ▲▼, ✕). „✓ Fertig“ schließt und zeigt wieder das feste Menü. Nur auf diesem Gerät gespeichert. <i>(G+)</i>"},
    en:{edit:"✎ Edit list",done:"✓ Done",tipE:"Edit the list – add, reorder, remove pieces (G+)",tipD:"Done – My Prayers as a fixed menu like the others (G+)",empty:"Still empty.",
      help:"<b>★ My Prayers:</b> In the fixed menu (default) it works like Morning and Evening prayers: pick an entry to play, Repeat “List” plays your list in order. At the bottom of the menu, “✎ Edit list” opens the window to build the list (add, ≡ / ▲▼, ✕). “✓ Done” closes it and shows the fixed menu again. Saved on this device only. <i>(G+)</i>"},
    fr:{edit:"✎ Modifier la liste",done:"✓ Terminé",tipE:"Modifier la liste (G+)",tipD:"Terminé – menu fixe (G+)",empty:"Vide."},
    es:{edit:"✎ Editar la lista",done:"✓ Listo",tipE:"Editar la lista (G+)",tipD:"Listo – menú fijo (G+)",empty:"Vacía."},
    ru:{edit:"✎ Изменить список",done:"✓ Готово",tipE:"Изменить список (G+)",tipD:"Готово – обычное меню (G+)",empty:"Пусто."},
    hi:{edit:"✎ सूची बदलें",done:"✓ हो गया",tipE:"सूची बदलें (G+)",tipD:"हो गया – सामान्य मेनू (G+)",empty:"खाली।"},
    pt:{edit:"✎ Editar a lista",done:"✓ Pronto",tipE:"Editar a lista (G+)",tipD:"Pronto – menu fixo (G+)",empty:"Vazia."},
    cz:{edit:"✎ Upravit seznam",done:"✓ Hotovo",tipE:"Upravit seznam (G+)",tipD:"Hotovo – pevná nabídka (G+)",empty:"Prázdné."}
  };
  var SHORT={
    de:["Morgen","Abend","Weitere","Vedisch","★ Meine"],
    en:["Morning","Evening","More","Vedic","★ My"],
    fr:["Matin","Soir","Autres","Védique","★ Mes"],
    es:["Mañana","Tarde","Otras","Védico","★ Mis"],
    ru:["Утро","Вечер","Другие","Веды","★ Мои"],
    hi:["प्रातः","सायं","अन्य","वैदिक","★ मेरी"],
    pt:["Manhã","Noite","Outras","Védico","★ Minhas"],
    cz:["Ráno","Večer","Další","Védské","★ Moje"]
  };
  function lg(){ return (typeof lang!=="undefined"&&T[lang])?lang:"en"; }
  function L(){ var o=T[lg()]; if(!o.help) o.help=T.en.help; return o; }
  function ls(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){ return null; } }
  function narrow(){ return window.innerWidth<=600; }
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
  css.textContent="#bppSel>#bppMy540,#bppSel>#bppMySel541{order:20}"+
    "body.my541fix #bppSel>#bppMy540{display:none!important}"+
    "body:not(.my541fix) #bppSel>#bppMySel541{display:none!important}"+
    "#bppSel>#bppMySel541{flex:1 1 0;min-width:0}"+
    "body.my540on #bppMySel541.cur{border-color:#D6BF90!important;color:#D6BF90!important;box-shadow:0 0 0 1px #D6BF90 inset!important;font-weight:600!important}"+
    "#bppMyEd541{display:none!important}"+ /* alter Zeilen-Knopf entfaellt; Bearbeiten ist ein Menueeintrag */
    "#bppMy540Ov #bppMyEd541m{margin-left:auto;background:#D6BF90!important;border-color:#D6BF90!important;color:#1b140e!important;border-radius:9px;padding:5px 10px;font:inherit;font-size:.85rem;font-weight:700;cursor:pointer}"+
    "@media(max-width:600px){"+
      "#bppSel select,#bppL1 #bppSel>select{text-overflow:clip!important;overflow:hidden!important}"+
      "#bppL1 #bppSel>#bppMySel541{font-size:.78rem!important;padding-left:6px!important}"+
    "}"+
    /* v307l/v301 erzwingen nowrap; auf schmalen Schirmen wieder umbrechen, kurze Labels passen dann ohne Ellipse */
    "@media(max-width:430px){"+
      "#bppL1 #bppSel,#bppSel{flex-wrap:wrap!important}"+
      "#bppL1 #bppSel>select,#bppSel>select{flex:1 1 30%!important;max-width:none!important;min-width:4.5em!important;text-overflow:clip!important}"+
    "}";
  (document.head||document.documentElement).appendChild(css);

  var sel=null;
  function ensure(){ var box=document.getElementById("bppSel"); if(!box) return null;
    if(!sel){ sel=document.createElement("select"); sel.id="bppMySel541"; sel._g={head:"",items:[]};
      sel.addEventListener("change",function(){ var v=sel.value; sel.value=""; if(v==="edit"){ setEdit(true); return; } if(v==="") return;
        var p=+v; if(api()&&api().start) api().start(p); }); }
    var stray=document.getElementById("bppMyEd541");
    if(stray&&stray.parentNode) stray.parentNode.removeChild(stray);
    var btn=document.getElementById("bppMy540");
    /* Reihenfolge fest: Select, dann #bppMy540 als letztes Kind.
       Select nicht verschieben, solange es offen ist (sonst klappt das Menü zu). */
    var ok=sel.parentNode===box && (!btn || (btn.parentNode===box && sel.nextElementSibling===btn && box.lastElementChild===btn));
    if(!ok && document.activeElement!==sel){
      box.appendChild(sel); if(btn&&btn.parentNode===box) box.appendChild(btn); }
    return box; }
  var MENU={de:"Meine Gebete",en:"My Prayers",fr:"Mes prières",es:"Mis oraciones",ru:"Мои молитвы",hi:"मेरी प्रार्थनाएँ",pt:"Minhas orações",cz:"Moje modlitby"};
  function menuName(){ try{ var b=document.getElementById("bppMy540"); if(b){ var a=b.getAttribute("aria-label"); if(a) return a; } }catch(e){} return MENU[lg()]||MENU.en; }
  function face(full, idx){ if(!narrow()) return idx===4?("\u2605 "+full):full; var a=SHORT[lg()]||SHORT.en; return a[idx]||(idx===4?("\u2605 "+full):full); }
  function applyFaces(){
    var box=document.getElementById("bppSel"); if(!box) return;
    var sels=[], i0;
    for(i0=0;i0<box.children.length;i0++){ if(box.children[i0].tagName==="SELECT") sels.push(box.children[i0]); }
    sels.forEach(function(se,k){
      if(document.activeElement===se) return;
      var o=se.options&&se.options[0]; if(!o||o.value!=="") return;
      var idx=(se.id==="bppMySel541")?4:k;
      var full=(se.id==="bppMySel541")?menuName():(se.getAttribute("aria-label")||o.textContent);
      var lab=face(full, idx);
      if(o.textContent!==lab) o.textContent=lab;
    }); }
  function fill(){ if(!sel) return; var t=L(), list=ids(), p=myOn()?myPos():-1, menu=menuName();
    var open=document.activeElement===sel; /* offenes Select nicht umbauen, sonst klappt es zu */
    var want="|"+lg()+"|"+list.join(",")+"|"+p+"|"+menu+"|edit2|"+(narrow()?"n":"w");
    if(open){ var on=myOn(); if(sel.classList.contains("cur")!==on) sel.classList.toggle("cur",on); return; }
    if(sel.getAttribute("data-sig")!==want){ sel.setAttribute("data-sig",want); sel.innerHTML="";
      var o0=document.createElement("option"); o0.value=""; o0.className="ph"; o0.textContent=face(menu,4); sel.appendChild(o0);
      if(!list.length){ var oz=document.createElement("option"); oz.disabled=true; oz.value=""; oz.textContent=t.empty; sel.appendChild(oz); }
      list.forEach(function(id,n){ var o=document.createElement("option"); o.value=String(n); o.setAttribute("data-p",String(n));
        var k=idxOf(id); o.setAttribute("data-i",String(k)); o.textContent=((n===p)?"\u2713 ":"")+nameOf(k); if(n===p) o.className="act"; sel.appendChild(o); });
      var sep=document.createElement("option"); sep.disabled=true; sep.value=""; sep.textContent="────────"; sep.className="sep541"; sel.appendChild(sep);
      var oe=document.createElement("option"); oe.value="edit"; oe.textContent=t.edit; sel.appendChild(oe); }
    else { Array.prototype.forEach.call(sel.options,function(o,n){ if(n===0||o.value==="edit"||o.disabled) return; var act=(+o.value===p); var base=o.textContent.replace(/^\u2713 /,"");
      var nt=(act?"\u2713 ":"")+base; if(o.textContent!==nt) o.textContent=nt; o.classList.toggle("act",act); }); }
    if(sel.value!=="") sel.value="";
    sel._g=sel._g||{head:"",items:[]}; sel._g.head=menu;
    var on=myOn(); if(sel.classList.contains("cur")!==on) sel.classList.toggle("cur",on);
    if(sel.getAttribute("aria-label")!==menu) sel.setAttribute("aria-label",menu);
    var tt=menu+(list.length?(" · "+list.length):""); if(sel.title!==tt) sel.title=tt; }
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
    if(!ensure()) return; fill(); applyFaces(); hookModal(); help(); }
  function tick(){ try{ if(window.bppV540) paint(); }catch(e){} }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",tick); else tick();
  setInterval(tick,400);
  window.addEventListener("bpp-lang",tick);
  window.addEventListener("resize",function(){ try{ paint(); }catch(e){} });
})();
