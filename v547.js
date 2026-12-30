/* [Grok-Bot] V5.48: Offline-Rueckfall fuer HQ. Ursache des Bugs (Claus, 08.12.): HQ-Dateien stehen nicht in den Offline-Listen.
   Wer offline HQ gewaehlt hat, sieht 0:00/0:00. Zusaetzlich gingen Klicks auf die Rec-Tasten (Pbj/Mtj) verloren, weil v415/v453/v480
   die Taste alle 300 ms neu in die Zeile einfuegten (zwischen Maus-Druck und Loslassen = kein Klick; dort behoben).
   Hier: Ist offline die gewaehlte HQ-Datei nicht abspielbar (Audio-Fehler) und die Standard-Aufnahme (Pbj/Mtj) im Offline-Speicher,
   wechselt der Player automatisch dorthin (einmal je Gebet und Datei) und zeigt einen kurzen Hinweis. Nichts wird erfunden,
   ohne gespeicherte Ersatz-Aufnahme bleibt alles wie es ist. Online aendert sich nichts. */
(function(){
  if(window.bppV547) return; window.bppV547=1;
  var AUD="bpp-audio-v2", tried={};
  var MSG={"de":"HQ ist offline nicht gespeichert – ich spiele die gespeicherte Aufnahme.",
           "en":"HQ is not saved offline – playing the saved recording instead."};
  function lg(){ try{ return (typeof lang!=="undefined"&&MSG[lang])?lang:"en"; }catch(e){ return "en"; } }
  function ls(k,v){ try{ if(v===undefined) return localStorage.getItem(k); if(v===null) localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(e){ return null; } }
  function toast(t){
    var d=document.getElementById("bppToast547");
    if(!d){ d=document.createElement("div"); d.id="bppToast547"; d.style.cssText="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);background:#333;color:#fff;padding:7px 14px;border-radius:8px;font-size:.85rem;z-index:9999;opacity:.93;max-width:90vw;text-align:center;pointer-events:none"; document.body.appendChild(d); }
    d.textContent=t; d.style.display="block"; clearTimeout(d._t); d._t=setTimeout(function(){ d.style.display="none"; },6000);
  }
  function absKey(u){ try{ var x=new URL(String(u||""),location.href); if(x.origin!==location.origin) return null; return x.origin+x.pathname; }catch(e){ return null; } }
  function cached(u){
    var k=absKey(u); if(!k||!("caches" in window)) return Promise.resolve(false);
    return caches.open(AUD).then(function(c){ return c.match(k); }).then(function(m){ return !!m; }).catch(function(){ return false; });
  }
  function hqSel(id){ /* aktuelle HQ-Wahl (0 = keine) aus v535 */
    try{ var s=window.bppSvd535&&window.bppSvd535(); return (s&&s.id===id&&s.sel>0)?s.sel:0; }catch(e){ return 0; }
  }
  function setStd(id){ /* gleiche Schluessel wie v535 setSel(id,0) */
    if(id==="govinda"){ ls("bpp-svd-govinda","0"); ls("bpp-prabhus-govinda","prabhus"); ls("bpp-spn-govinda","alt"); }
    else if(id==="ganesha-mantra"||id==="gayatri"){ ls("bpp-svd-"+id,"0"); ls("bpp-prabhus-"+id,"prabhus"); } /* V5.74: auch Gayatri ohne Mtj, offline = Rec: Pbj */ /* [Grok-Bot] V5.71: Ganesha ohne Mtj, Standard-Aufnahme offline = Rec: Pbj */
    else ls("bpp-svd-"+id,null);
  }
  function restore(id,prev){ if(id==="govinda"){ ls("bpp-svd-govinda",prev.svd); ls("bpp-prabhus-govinda",prev.pb); ls("bpp-spn-govinda",prev.spn); } else if(id==="ganesha-mantra"||id==="gayatri"){ ls("bpp-svd-"+id,prev.svd); ls("bpp-prabhus-"+id,prev.pb); } else ls("bpp-svd-"+id,prev.svd); }
  function check(){
    try{
      if(navigator.onLine!==false) return;
      if(typeof i==="undefined"||i<0||typeof PRAYERS==="undefined") return;
      var P=PRAYERS[i], a=document.getElementById("a"); if(!P||!a||!a.error) return;
      var id=P.id, sel=hqSel(id); if(!sel) return;
      /* [Grok-Bot] V5.66: Govinda HQ 1 -> v535 nimmt zuerst die LQ-Fassung derselben Aufnahme (gleiche Zeiten); erst wenn LQ fehlt, wie bisher Pbj */
      if(id==="govinda"&&sel===1&&window.__bppGovLqAvail566) return;
      var key=id+"|"+(a.currentSrc||a.getAttribute("src")); if(tried[key]) return; tried[key]=1;
      var prev={svd:ls("bpp-svd-"+id),pb:ls("bpp-prabhus-"+id),spn:ls("bpp-spn-"+id)};
      setStd(id);
      var std=PRAYERS[i]&&PRAYERS[i].audio;
      cached(std).then(function(ok){
        if(!ok||PRAYERS[i]!==P){ restore(id,prev); return; }
        var was=false; try{ was=(typeof isPlaying==="function")&&isPlaying(); }catch(e){}
        try{ putSong(id,{line:0,time:0}); }catch(e){}
        try{ play(PRAYERS.indexOf(P),true,was); }catch(e){}
        toast(MSG[lg()]);
      });
    }catch(e){}
  }
  setInterval(check,600);
  window.bppOfflineFallback547=check;
})();
