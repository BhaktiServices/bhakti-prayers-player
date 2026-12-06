/* [Grok-Bot] V5.40: „Meine Gebete“ – eigene Wiedergabeliste (localStorage, ohne Anmeldung) + Repeat „Liste“ ueberarbeitet.
   - Menue: neuer Eintrag „★ Meine Gebete“ in der Menuezeile (#bppSel) oeffnet ein Fenster: oben „Meine Liste“ in Abspielreihenfolge
     (≡ ziehen oder ▲▼ verschieben, ✕ entfernen, Antippen = ab hier abspielen), darunter „Alle Stücke“ (alle mit Ton) mit Suche
     (Antippen = hinzufuegen, Haken als Rueckmeldung). „Morgenliste übernehmen“ / „Abendliste übernehmen“ ersetzen die Liste.
   - Gespeichert in localStorage "bpp-my540" (Prayer-IDs). Laeuft die eigene Liste, steht in sessionStorage "bpp-head" die Marke MY,
     Position in "bpp-mypos540" (Doppelte in der Liste moeglich, z. B. Gayatri nach Morgen+Abend).
   - Repeat „Liste“: am Ende eines Stuecks das naechste der gewaehlten Liste (Morgen, Abend, Weitere, Vedische oder Meine Liste)
     in Menuereihenfolge, am Listenende wieder von vorn. Neu: im Menue ausgeblendete Eintraege (z. B. einzelne Vishnu-Arati, V3.90)
     werden uebersprungen. Aufnahme-Logik (HQ/Mtj/Pbj je Prayer) bleibt unveraendert: es wird nur play(idx) aufgerufen. */
window.BPP_BUILD="5.40"; window.BPP_SHOW="5.40";
(function(){
  if(window.bppV540) return; window.bppV540=1;
  var KEY="bpp-my540", MY="\u2605MY540", PK="bpp-mypos540";
  var T={
    de:{menu:"Meine Gebete",mine:"Meine Liste",all:"Alle Stücke",search:"Suchen …",play:"▶ Liste abspielen",morn:"Morgenliste übernehmen",eve:"Abendliste übernehmen",empty:"Noch leer. Unten Stücke antippen oder eine Liste übernehmen.",added:"Hinzugefügt",have:"Schon in Meiner Liste",repl:"Meine Liste durch diese Liste ersetzen?",up:"Nach oben",down:"Nach unten",del:"Entfernen",drag:"Ziehen zum Verschieben",close:"Schließen",tip:"Eigene Liste zusammenstellen und abspielen (G+)",help:"<b>★ Meine Gebete:</b> eigene Liste (nur auf diesem Gerät gespeichert). Unten antippen = hinzufügen, ≡ ziehen oder ▲▼ = Reihenfolge, ✕ = entfernen. Eintrag antippen oder ▶ = abspielen; Wiederholen „Liste“ spielt dann Meine Liste der Reihe nach, am Ende wieder von vorn. <i>(G+)</i>"},
    en:{menu:"My Prayers",mine:"My list",all:"All pieces",search:"Search …",play:"▶ Play list",morn:"Use morning list",eve:"Use evening list",empty:"Still empty. Tap pieces below or use a list.",added:"Added",have:"Already in My list",repl:"Replace My list with this list?",up:"Move up",down:"Move down",del:"Remove",drag:"Drag to move",close:"Close",tip:"Build and play your own list (G+)",help:"<b>★ My Prayers:</b> your own list (saved on this device only). Tap below = add, drag ≡ or ▲▼ = order, ✕ = remove. Tap an entry or ▶ = play; Repeat “List” then plays My list in order and starts again at the end. <i>(G+)</i>"},
    fr:{menu:"Mes prières",mine:"Ma liste",all:"Tous les morceaux",search:"Rechercher …",play:"▶ Lire la liste",morn:"Reprendre la liste du matin",eve:"Reprendre la liste du soir",empty:"Vide. Touchez des morceaux ci-dessous.",added:"Ajouté",have:"Déjà dans Ma liste",repl:"Remplacer Ma liste ?",up:"Monter",down:"Descendre",del:"Retirer",drag:"Glisser",close:"Fermer",tip:"Votre propre liste (G+)"},
    es:{menu:"Mis oraciones",mine:"Mi lista",all:"Todas las piezas",search:"Buscar …",play:"▶ Reproducir lista",morn:"Usar lista de la mañana",eve:"Usar lista de la tarde",empty:"Vacía. Toque piezas abajo.",added:"Añadido",have:"Ya está en Mi lista",repl:"¿Reemplazar Mi lista?",up:"Subir",down:"Bajar",del:"Quitar",drag:"Arrastrar",close:"Cerrar",tip:"Su propia lista (G+)"},
    ru:{menu:"Мои молитвы",mine:"Мой список",all:"Все записи",search:"Поиск …",play:"▶ Играть список",morn:"Взять утренний список",eve:"Взять вечерний список",empty:"Пусто. Нажмите записи ниже.",added:"Добавлено",have:"Уже в списке",repl:"Заменить Мой список?",up:"Вверх",down:"Вниз",del:"Удалить",drag:"Перетащить",close:"Закрыть",tip:"Свой список (G+)"},
    hi:{menu:"मेरी प्रार्थनाएँ",mine:"मेरी सूची",all:"सभी",search:"खोजें …",play:"▶ सूची चलाएँ",morn:"सुबह की सूची लें",eve:"शाम की सूची लें",empty:"खाली। नीचे टैप करें।",added:"जोड़ा गया",have:"पहले से सूची में",repl:"मेरी सूची बदलें?",up:"ऊपर",down:"नीचे",del:"हटाएँ",drag:"खींचें",close:"बंद",tip:"अपनी सूची (G+)"},
    pt:{menu:"Minhas orações",mine:"Minha lista",all:"Todas as peças",search:"Pesquisar …",play:"▶ Tocar lista",morn:"Usar lista da manhã",eve:"Usar lista da noite",empty:"Vazia. Toque peças abaixo.",added:"Adicionado",have:"Já está na Minha lista",repl:"Substituir Minha lista?",up:"Subir",down:"Descer",del:"Remover",drag:"Arrastar",close:"Fechar",tip:"Sua própria lista (G+)"},
    cz:{menu:"Moje modlitby",mine:"Můj seznam",all:"Všechny skladby",search:"Hledat …",play:"▶ Přehrát seznam",morn:"Převzít ranní seznam",eve:"Převzít večerní seznam",empty:"Prázdné. Klepněte na skladby níže.",added:"Přidáno",have:"Už v seznamu",repl:"Nahradit Můj seznam?",up:"Nahoru",down:"Dolů",del:"Odebrat",drag:"Táhnout",close:"Zavřít",tip:"Vlastní seznam (G+)"}
  };
  function L(){ var l=(typeof lang!=="undefined"&&T[lang])?lang:"en"; var o=T[l]; if(!o.help) o.help=T.en.help; return o; }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); }
  function ss(k,v){ try{ if(v===undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k,v); }catch(e){ return null; } }
  function idxOf(id){ if(typeof PRAYERS==="undefined") return -1; for(var k=0;k<PRAYERS.length;k++) if(PRAYERS[k].id===id) return k; return -1; }
  function hasSound(k){ var q=(typeof PRAYERS!=="undefined")&&PRAYERS[k]; return !!(q && (q.audio || q.youtube) && (window.bppHidden||[]).indexOf(q.id)<0); }
  /* im Menue ausgeblendet (V3.90 setzt style.display=none an allen [data-i]) */
  function menuHidden(k){ var L0=document.getElementById("list"); if(!L0) return false; var es=L0.querySelectorAll('[data-i="'+k+'"]'); if(!es.length) return false;
    for(var n=0;n<es.length;n++) if(es[n].style.display!=="none") return false; return true; }
  function ok(k){ return k>=0 && hasSound(k) && !menuHidden(k) && (!PRAYERS[k] || PRAYERS[k].id!=="vishnu-arati"); }
  function load(){ var a=[]; try{ a=JSON.parse(localStorage.getItem(KEY)||"[]"); }catch(e){} return Array.isArray(a)?a.filter(function(x){ return typeof x==="string"; }):[]; }
  function save(a){ try{ localStorage.setItem(KEY, JSON.stringify(a)); }catch(e){} }
  function myIdx(){ return load().map(idxOf).filter(ok); }
  function myIds(){ return load().filter(function(id){ return ok(idxOf(id)); }); }
  function curI(){ return (typeof i!=="undefined")?i:-1; }
  function secs(){ var n=window.bppPrayerNav; var s=(n&&n.sections)?n.sections():[]; return s.map(function(x){ return {head:x.head, items:x.items.filter(ok)}; }).filter(function(x){ return x.items.length; }); }
  function mode(){ try{ return window.bppRepMode?window.bppRepMode():localStorage.getItem("bpp-rep435"); }catch(e){ return null; } }
  function myActive(){ return ss("bpp-head")===MY; }
  function myPos(){ var ids=myIds(), ci=curI(); if(ci<0||!PRAYERS[ci]) return -1; var id=PRAYERS[ci].id, p=+(ss(PK)||-1);
    if(p>=0&&p<ids.length&&ids[p]===id) return p; return ids.indexOf(id); }
  /* ---- Navigation: Repeat „Liste“ ---- */
  function listNb(d, wrap){
    var ci=curI(); if(ci<0) return null;
    if(myActive()){ var ids=myIds(), p=myPos(); if(p>=0){ var q=p+d; if(q<0||q>=ids.length){ if(!wrap||ids.length<1) return null; q=(q+ids.length)%ids.length; }
        return {idx:idxOf(ids[q]), head:MY, pos:q}; } }
    var S=secs().filter(function(s){ return s.items.indexOf(ci)>=0; }); if(!S.length) return null; var hd=ss("bpp-head");
    var s=S.filter(function(x){ return x.head===hd; })[0]||((S.length>1&&new Date().getHours()>=14)?S[1]:S[0]);
    var it=s.items, p2=it.indexOf(ci), q2=p2+d; if(q2<0||q2>=it.length){ if(!wrap||it.length<2) return null; q2=(q2+it.length)%it.length; }
    return {idx:it[q2], head:s.head};
  }
  function hook(){ var f=window.bppAllNb; if(typeof f!=="function"||f.__540||!f.__435) return; /* erst nach V4.35 einhaengen, sonst wickelt v435 erneut */
    var g=function(d,w,snd){ if(mode()==="list"){ try{ var r=listNb(d,w); if(r) return r; if(!w) return r; }catch(e){} }
      return f.apply(this,arguments); };
    g.__435=1; g.__540=1; window.bppAllNb=g; }
  /* Position merken, wenn die Navigation (v183/v205) ein Stueck der eigenen Liste startet */
  var lastI=-2;
  function trackPos(){ var ci=curI(); if(ci===lastI) return; lastI=ci; if(!myActive()||ci<0||!PRAYERS[ci]) return;
    var ids=myIds(), id=PRAYERS[ci].id, p=+(ss(PK)||-1); if(p>=0&&p<ids.length&&ids[p]===id) return;
    for(var d=1;d<=ids.length;d++){ var n=((p<0?-1:p)+d+ids.length)%ids.length; if(ids[n]===id){ ss(PK,String(n)); return; } } }
  function start(pos){ var ids=myIds(); if(!ids.length) return; pos=Math.max(0,Math.min(pos||0,ids.length-1)); var k=idxOf(ids[pos]); if(k<0) return;
    ss("bpp-head",MY); ss(PK,String(pos)); lastI=k;
    if(window.bppRepSet && mode()!=="list") window.bppRepSet("list");
    try{ putSong(PRAYERS[k].id,{time:0,line:0}); }catch(e){}
    try{ play(k,true); }catch(e){}
    paintBtn(); if(ov&&ov.style.display!=="none") render(); }
  window.bppMyList540={ ids:myIds, start:start, open:function(){ open(); }, active:myActive };
  /* ---- Menue-Eintrag ---- */
  var css=document.createElement("style"); css.id="bppCss540";
  css.textContent="#bppSel>#bppMy540{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;font:inherit;line-height:1.2;text-align:left}"+
   "#bppSel>#bppMy540.cur{border-color:#D6BF90!important;color:#D6BF90!important;box-shadow:0 0 0 1px #D6BF90 inset!important;font-weight:600}"+
   "body.my540on #bppSel select.cur{border-color:#6b5a44!important;color:#f3eee2!important;box-shadow:none!important;font-weight:400!important}"+
   "#bppMy540Ov{position:fixed;inset:0;z-index:2147483600;background:rgba(10,7,4,.72);display:flex;align-items:center;justify-content:center;padding:10px}"+
   "#bppMy540Ov .pn{background:linear-gradient(180deg,#2b2016,#1b140e);color:#f3eee2;border:1px solid #D6BF90;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.6);width:min(640px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;font-family:inherit}"+
   "#bppMy540Ov .hd{display:flex;align-items:center;gap:8px;padding:10px 12px 8px;border-bottom:1px solid rgba(214,191,144,.35)}"+
   "#bppMy540Ov .hd h2{flex:1;margin:0;font-size:1.15rem;color:#D6BF90;font-weight:700;letter-spacing:.02em}"+
   "#bppMy540Ov .x{background:#c5c9d0!important;color:#1b140e!important;border:0!important;border-radius:50%;width:32px;height:32px;font-size:1rem;font-weight:700;cursor:pointer}"+
   "#bppMy540Ov .bd{overflow:auto;padding:8px 12px 12px;-webkit-overflow-scrolling:touch}"+
   "#bppMy540Ov .acts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}"+
   "#bppMy540Ov .b{border:1px solid #8d8f94!important;background:#c5c9d0!important;color:#1b140e!important;border-radius:9px;padding:6px 10px;font:inherit;font-size:.85rem;cursor:pointer}"+
   "#bppMy540Ov .b.g{background:#D6BF90!important;border-color:#D6BF90!important;color:#1b140e!important;font-weight:700}"+
   "#bppMy540Ov .b:disabled{opacity:.45;cursor:default}"+
   "#bppMy540Ov h3{margin:10px 0 6px;font-size:.95rem;color:#D6BF90;font-weight:700;display:flex;justify-content:space-between;align-items:center}"+
   "#bppMy540Ov ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}"+
   "#bppMy540Ov .r{display:flex;align-items:center;gap:6px;background:#2f241a;border:1px solid #5a4936;border-radius:9px;padding:4px 6px;min-height:38px;user-select:none;-webkit-user-select:none}"+
   "#bppMy540Ov .r.on{border-color:#D6BF90;background:#3a2c1c}"+
   "#bppMy540Ov .r.dr{opacity:.85;border-style:dashed;border-color:#D6BF90;background:#46351f;box-shadow:0 4px 14px rgba(0,0,0,.5)}"+
   "#bppMy540Ov .h{touch-action:none;cursor:grab;color:#D6BF90;font-size:1.25rem;padding:2px 6px;line-height:1}"+
   "#bppMy540Ov .n{color:#b9a888;font-size:.78rem;min-width:1.4em;text-align:right}"+
   "#bppMy540Ov .t{flex:1;min-width:0;cursor:pointer;font-size:.92rem;overflow:hidden;text-overflow:ellipsis}"+
   "#bppMy540Ov .t small{display:block;color:#a8987c;font-size:.72rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
   "#bppMy540Ov .r.on .t{color:#D6BF90;font-weight:600}"+
   "#bppMy540Ov .s{border:0!important;background:#c5c9d0!important;color:#1b140e!important;border-radius:7px;width:30px;height:30px;font-size:.85rem;cursor:pointer;flex:0 0 auto;padding:0}"+
   "#bppMy540Ov .s:disabled{opacity:.35;cursor:default}"+
   "#bppMy540Ov .s.ad{background:#c5c9d0!important}#bppMy540Ov .s.ok{background:#D6BF90!important;font-weight:700}"+
   "#bppMy540Ov .q{width:100%;box-sizing:border-box;background:#1a1410!important;color:#f3eee2!important;border:1px solid #6b5a44!important;border-radius:9px;padding:8px 10px;font:inherit;font-size:.95rem;margin:0 0 6px}"+
   "#bppMy540Ov .em{color:#b9a888;font-size:.85rem;padding:6px 2px}"+
   "#bppMy540Ov .r.fl{animation:bpp540fl .7s ease}@keyframes bpp540fl{0%{background:#6b5326}100%{background:#2f241a}}"+
   "#bppMy540Toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483601;background:#D6BF90;color:#1b140e;padding:7px 14px;border-radius:9px;font-weight:600;font-size:.9rem;box-shadow:0 4px 14px rgba(0,0,0,.5);display:none}"+
   "@media(max-width:600px){#bppL1 #bppSel>#bppMy540{font-size:.78rem!important;padding-left:6px!important;padding-right:4px!important}#bppMy540Ov{padding:6px}#bppMy540Ov .pn{max-height:calc(100% - 4px)}}";
  (document.head||document.documentElement).appendChild(css);
  var btn=null;
  function copyLook(b,se){ if(!se||b.__look) return; var c=getComputedStyle(se); if(!c.height||c.height==="auto") return; b.__look=1;
    ["backgroundColor","color","borderTopWidth","borderStyle","borderColor","borderRadius","paddingTop","paddingBottom","paddingLeft","fontSize","height","boxSizing"].forEach(function(p){ try{ b.style[p]=c[p]; }catch(e){} }); b.style.paddingRight="6px"; }
  function paintBtn(){ var box=document.getElementById("bppSel"); if(!box) return;
    if(!btn){ btn=document.createElement("button"); btn.type="button"; btn.id="bppMy540"; btn.addEventListener("click",function(e){ e.preventDefault(); e.stopPropagation(); open(); }); }
    if(btn.parentNode!==box||box.lastElementChild!==btn) box.appendChild(btn);
    var t=L(), lab="\u2605 "+t.menu; if(btn.textContent!==lab) btn.textContent=lab; if(btn.title!==t.tip) btn.title=t.tip; btn.setAttribute("aria-label",t.menu);
    var se=box.querySelector("select:not(.cur)")||box.querySelector("select"); if(se&&(!btn.__look||btn.__lw!==window.innerWidth)){ btn.__look=0; btn.__lw=window.innerWidth; copyLook(btn,se); }
    var on=myActive()&&myPos()>=0; if(btn.classList.contains("cur")!==on) btn.classList.toggle("cur",on);
    if(document.body.classList.contains("my540on")!==on) document.body.classList.toggle("my540on",on);
    help(); }
  function help(){ var d=document.getElementById("bppHelp"); if(!d) return; var p=d.querySelector("p.my540"); if(!p){ p=document.createElement("p"); p.className="my540";
      var i0=d.querySelector(".in")||d, j=i0.querySelector("p.jg"); if(j) i0.insertBefore(p,j); else i0.appendChild(p); }
    var h=L().help; if(p.innerHTML!==h) p.innerHTML=h; }
  /* ---- Fenster ---- */
  var ov=null, q="", toastT=null;
  function toast(s){ var d=document.getElementById("bppMy540Toast"); if(!d){ d=document.createElement("div"); d.id="bppMy540Toast"; document.body.appendChild(d); }
    d.textContent=s; d.style.display="block"; clearTimeout(toastT); toastT=setTimeout(function(){ d.style.display="none"; },1400); }
  function nameOf(k){ var b=document.querySelector('#list button.item[data-i="'+k+'"]'), t="";
    if(b) Array.prototype.forEach.call(b.childNodes,function(n){ if(n.nodeType===3) t+=n.nodeValue; });
    return (t.trim()||String(PRAYERS[k].titel||PRAYERS[k].id)).replace(/\s*[\u25CF\u270E\u2205]\s*$/,""); }
  function catalog(){ var out=[], seen={};
    secs().forEach(function(s){ var h=String(s.head||"").split(" \u00b7 ")[0]; s.items.forEach(function(k){ if(seen[k]) return; seen[k]=1; out.push({k:k,sub:h}); }); });
    if(typeof PRAYERS!=="undefined") PRAYERS.forEach(function(p,k){ if(seen[k]||!ok(k)||document.querySelector('#list [data-i="'+k+'"]')&&menuHidden(k)) return; seen[k]=1; out.push({k:k,sub:String(p.autor||"").split(" \u00b7 ")[0]}); });
    return out; }
  function subOf(k){ var s=secs(); for(var n=0;n<s.length;n++) if(s[n].items.indexOf(k)>=0) return String(s[n].head||"").split(" \u00b7 ")[0]; return String((PRAYERS[k]||{}).autor||"").split(" \u00b7 ")[0]; }
  function adopt(which){ var s=secs(); if(s.length<2) return; var src=s[which].items.map(function(k){ return PRAYERS[k].id; });
    var cur=load(); if(cur.length && JSON.stringify(cur)!==JSON.stringify(src) && !window.confirm(L().repl)) return;
    save(src); toast(L().added+": "+src.length); render(); paintBtn(); }
  function open(){ if(!ov){ ov=document.createElement("div"); ov.id="bppMy540Ov"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-modal","true");
      ov.addEventListener("click",function(e){ if(e.target===ov) close(); }); document.body.appendChild(ov);
      document.addEventListener("keydown",function(e){ if(ov&&ov.style.display!=="none"&&e.key==="Escape"){ e.stopPropagation(); close(); } },true); }
    ov.style.display="flex"; render(true); }
  function close(){ if(ov) ov.style.display="none"; }
  function render(first){
    var t=L(), ids=myIds(), act=myActive()?myPos():-1, sc=0, bd=ov.querySelector(".bd"); if(bd) sc=bd.scrollTop;
    var h='<div class="pn"><div class="hd"><h2>\u2605 '+esc(t.menu)+'</h2><button type="button" class="x" data-a="x" title="'+esc(t.close)+'" aria-label="'+esc(t.close)+'">\u2715</button></div><div class="bd">';
    h+='<div class="acts"><button type="button" class="b g" data-a="play"'+(ids.length?'':' disabled')+'>'+esc(t.play)+'</button><button type="button" class="b" data-a="m0">'+esc(t.morn)+'</button><button type="button" class="b" data-a="m1">'+esc(t.eve)+'</button></div>';
    h+='<h3><span>'+esc(t.mine)+' ('+ids.length+')</span></h3><ol class="my">';
    if(!ids.length) h+='<li class="em">'+esc(t.empty)+'</li>';
    ids.forEach(function(id,n){ var k=idxOf(id); h+='<li class="r'+(n===act?' on':'')+'" data-p="'+n+'"><span class="h" title="'+esc(t.drag)+'" aria-label="'+esc(t.drag)+'">\u2261</span><span class="n">'+(n===act?'\u25B6':(n+1))+'</span>'+
      '<span class="t" data-a="go">'+esc(nameOf(k))+'<small>'+esc(subOf(k))+'</small></span>'+
      '<button type="button" class="s" data-a="up" title="'+esc(t.up)+'" aria-label="'+esc(t.up)+'"'+(n?'':' disabled')+'>\u25B2</button>'+
      '<button type="button" class="s" data-a="dn" title="'+esc(t.down)+'" aria-label="'+esc(t.down)+'"'+(n<ids.length-1?'':' disabled')+'>\u25BC</button>'+
      '<button type="button" class="s" data-a="rm" title="'+esc(t.del)+'" aria-label="'+esc(t.del)+'">\u2715</button></li>'; });
    h+='</ol><h3><span>'+esc(t.all)+'</span></h3><input class="q" type="search" placeholder="'+esc(t.search)+'" value="'+esc(q)+'" aria-label="'+esc(t.search)+'"><ol class="cat">';
    catalog().forEach(function(x){ var id=PRAYERS[x.k].id, inn=ids.indexOf(id)>=0, nm=nameOf(x.k);
      h+='<li class="r" data-k="'+x.k+'" data-s="'+esc((nm+" "+x.sub+" "+(PRAYERS[x.k].titel||"")).toLowerCase())+'"><span class="t" data-a="add">'+esc(nm)+'<small>'+esc(x.sub)+'</small></span><button type="button" class="s '+(inn?'ok':'ad')+'" data-a="add" aria-label="'+esc(inn?t.have:t.added)+'">'+(inn?'\u2713':'+')+'</button></li>'; });
    h+='</ol></div></div>';
    ov.innerHTML=h; bd=ov.querySelector(".bd"); if(!first) bd.scrollTop=sc;
    var inp=ov.querySelector(".q"); inp.addEventListener("input",function(){ q=inp.value; filt(); }); filt();
    ov.querySelector(".pn").addEventListener("click",onClick);
    ov.querySelectorAll("ol.my .h").forEach(function(hd){ hd.addEventListener("pointerdown",dragStart); });
  }
  function filt(){ var v=q.trim().toLowerCase(); ov.querySelectorAll("ol.cat li").forEach(function(li){ li.style.display=(!v||li.getAttribute("data-s").indexOf(v)>=0)?"":"none"; }); }
  function onClick(e){ var el=e.target.closest("[data-a]"); if(!el) return; var a=el.getAttribute("data-a"), li=el.closest("li"), ids;
    if(a==="x"){ close(); return; }
    if(a==="play"){ start(0); return; }
    if(a==="m0"||a==="m1"){ adopt(a==="m0"?0:1); return; }
    if(a==="add"){ var k=+li.getAttribute("data-k"), id=PRAYERS[k].id; ids=load(); if(ids.indexOf(id)>=0){ toast(L().have); return; }
      ids.push(id); save(ids); toast("\u2713 "+L().added+": "+nameOf(k)); render(); paintBtn();
      var nl=ov.querySelector('ol.cat li[data-k="'+k+'"]'); if(nl) nl.classList.add("fl"); var ml=ov.querySelectorAll("ol.my li.r"); if(ml.length) ml[ml.length-1].classList.add("fl"); return; }
    var p=+li.getAttribute("data-p"); ids=myIds();
    if(a==="go"){ start(p); return; }
    var act=myActive()?myPos():-1;
    if(a==="rm"){ ids.splice(p,1); if(act>p) ss(PK,String(act-1)); else if(act===p) ss(PK,"-1"); }
    else if(a==="up"&&p>0){ var x=ids[p]; ids[p]=ids[p-1]; ids[p-1]=x; if(act===p) ss(PK,String(p-1)); else if(act===p-1) ss(PK,String(p)); }
    else if(a==="dn"&&p<ids.length-1){ var y=ids[p]; ids[p]=ids[p+1]; ids[p+1]=y; if(act===p) ss(PK,String(p+1)); else if(act===p+1) ss(PK,String(p)); }
    else return;
    save(ids); render(); paintBtn(); }
  /* Ziehen mit ≡ (Pointer-Events, auch Touch) */
  var dg=null;
  function dragStart(e){ var li=e.target.closest("li.r"); if(!li) return; e.preventDefault();
    var ol=li.parentNode; dg={li:li, ol:ol, from:+li.getAttribute("data-p"), y0:e.clientY, id:e.pointerId};
    li.classList.add("dr"); /* Listener am Dokument: DOM-Umhaengen der Zeile wuerde ein Pointer-Capture loesen */
    document.addEventListener("pointermove",dragMove,{passive:false}); document.addEventListener("pointerup",dragEnd); document.addEventListener("pointercancel",dragEnd); }
  function dragMove(e){ if(!dg||e.pointerId!==dg.id) return; e.preventDefault(); var y=e.clientY;
    var rows=Array.prototype.slice.call(dg.ol.querySelectorAll("li.r")), li=dg.li;
    for(var n=0;n<rows.length;n++){ var r=rows[n]; if(r===li) continue; var b=r.getBoundingClientRect(), mid=b.top+b.height/2;
      if(y<mid && (li.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_PRECEDING)){ dg.ol.insertBefore(li,r); break; }
      if(y>mid && (li.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING) && (!r.nextElementSibling||y<r.nextElementSibling.getBoundingClientRect().top+r.nextElementSibling.getBoundingClientRect().height/2)){ dg.ol.insertBefore(li,r.nextElementSibling); break; } }
    var bd=ov.querySelector(".bd"), bb=bd.getBoundingClientRect(); if(y<bb.top+30) bd.scrollTop-=12; else if(y>bb.bottom-30) bd.scrollTop+=12; }
  function dragEnd(e){ if(!dg||e.pointerId!==dg.id) return; document.removeEventListener("pointermove",dragMove,{passive:false}); document.removeEventListener("pointerup",dragEnd); document.removeEventListener("pointercancel",dragEnd);
    var rows=Array.prototype.slice.call(dg.ol.querySelectorAll("li.r")), to=rows.indexOf(dg.li), from=dg.from; dg.li.classList.remove("dr"); dg=null;
    if(to<0||to===from){ render(); return; }
    var ids=myIds(), x=ids.splice(from,1)[0]; ids.splice(to,0,x);
    var act=myActive()?myPos():-1; if(act>=0){ var ord=[]; for(var n=0;n<ids.length+1;n++) ord.push(n); var o=ord.splice(from,1)[0]; ord.splice(to,0,o); ss(PK,String(ord.indexOf(act))); }
    save(ids); render(); paintBtn(); }
  /* Klick auf normalen Menue-Eintrag: eigene Liste nicht mehr aktiv (v183 setzt bpp-head ohnehin neu) */
  document.addEventListener("change",function(e){ if(e.target&&(e.target.id==="bppMySel541"||!e.target.closest||!e.target.closest("#bppSel select"))) return; if(myActive()) ss("bpp-head",e.target.title||""); },true);
  function tick(){ try{ hook(); trackPos(); paintBtn(); }catch(e){} }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",tick); else tick();
  setInterval(tick,400);
})();
