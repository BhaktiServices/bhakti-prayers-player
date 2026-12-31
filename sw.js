/* [Grok-Bot] V2.03: Service Worker fuer BPPlayer, offline-faehig.
   App-Dateien (HTML/JS/CSS/JSON/Symbole): online network-first, offline cache-first; Kopie im Cache "bpp-app-<Version>". V4.59/V4.86: APP/AUD, Client-Notify; V4.90 Client-Netzstatus + begrenzter App-Netzversuch.
   ohne Netz aus dem Cache. Alte App-Caches werden beim Aktivieren geloescht.
   MP3 aus audio/: liegen im Cache "bpp-audio-v2" (Client v203/v481/v483). Abspielen cache-first mit Range-Antworten (206),
   damit Spulen geht; bei Treffer kein Netz (auch online). Nicht im Cache: Netz. YouTube/fremde Server am SW vorbei. V4.83: kein Sonder-Netz-First mehr fuer guru-stotram-abend. */
var VER="5455"; // [Grok-Bot] V5.75: Globale Stimmenwahl (HQ/Mtj/Pbj) ueber Listen-Wechsel (v535), Hintergrund-Wiedergabe/Auto-Next gehaertet (index/v556/v183), Hilfe ergaenzt (v302h); VER 5455 // // [Grok-Bot] V5.74: Gayatri-Mantra Rec: HQ (svd-gayatri) Standard + Rec: Pbj (gayatri-pbj, offline), Rec: Mtj entfernt // [Grok-Bot] V5.73: Ganesha-Mantra Rec: HQ (svd-ganesha-1) Standard + Rec: Pbj (ganesha-mantra-pbj, offline), Rec: Mtj entfernt // [Grok-Bot] V5.72: Hilfe/Anleitung neu (DE + EN, andere Sprachen Englisch); VER 5452  // [Grok-Bot] V5.69: Wiederholen-Taste: Prayer -> 1 Gebet, Liste -> Gebete gesamt (8 Sprachen); VER 5448 // [Grok-Bot] V5.68: Verschlankung Stufe 1+2 - doppelte v203-Ladung, tote v193/v198/v200/v202/v208/v218/v484 entfernt; Offline-Speicher nur noch v491 (v481/v483/v487 entfernt) // [Grok-Bot] V5.67: Media Session bleibt beim Wechsel auf playing, Pbj 2 ohne Schaetzung, Vorladen mit HEAD. V5.66: Hintergrund-Wiedergabe ohne Pause beim Listen-Wechsel, Govinda LQ offline
// [Grok-Bot] V5.65: Offline-Anzeige eine Quelle (v203-Pille aus, Knopf-Klonen v481/v483 gestoppt)
// [Grok-Bot] V5.61: Gross-Ansicht Govinda Ruecksprung-Schutz (v183/v513), Ashtottaram Akkorde C/D/E am Namensanfang (v189/v183) + 14 bei Nr. 14 entfernt (tr-hi/v432)
// [Grok-Bot] V5.55 Akkordpositionen Vishnu-Arati ab Str. 2 + Akkordfolgen "F   G" auf Wortanfaenge (v365, preview-555)
// [Grok-Bot] V5.54 IAST-Korrekturen (11 Stellen, Lookup-Keys mitgezogen, preview-554)
// [Grok-Bot] V5.52 Hanuman Calisa: Refrain getrennt + zwischen die Strophen, Sync Mtj/Pbj/HQ (preview-552)
// [Grok-Bot] V5.51 Pruefbericht: HQ-Direktlinks, Resume pro Lied, Akkorde auf Silbenanfang, 3 IAST-Fehler, Version, EN-Texte (preview-551)
// [Grok-Bot] V5.56 Play nach Standby (v556, preview-556)
// [Grok-Bot] V5.50 Play-Modus (v550, preview-550)
// [Grok-Bot] V5.47 Vishnu-Arati: neue Str. 10, Glorifications-Bloecke, Str. 16+17 zusammen (preview-545 live)
var APP="bpp-app-"+VER; var AUD="bpp-audio-v2"; /* [Grok-Bot] V4.59: Cache-Namen wieder gesetzt (fehlten) */
var CORE=["./","index.html","follow.js?v=575","tr-hi.js?v=6","v432.js?v=3","v183.js?v=575","v189.js?v=561","v540.js?v=2","v541.js?v=4","v547.js?v=574","v550.js?v=6","v551.js?v=1","v552.js?v=1","v556.js?v=575","v315.js?v=4","v365.js?v=4908","v513.js?v=9","v533.js?v=2","kavacham.js?v=33","verses.js?v=41","prayers-v333.js?v=379","version.txt","v545.js?v=1","v546.js?v=5","manifest.json","icon-192.svg","icon-512.svg","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","apple-touch-icon.png","fonts/fonts-local.css","lib/mqtt.min.js","v204.js?v=205","version.json","sync/vishwananda-chalisa-2026.json","sync/hanuman-mtj.json","sync/nrsimha-mtj.json","sync/vaishnava-mtj.json","start.jpg","assets/mms-notes/manifest.json","v504.js?v=1","v510.js?v=9","v511.js?v=521","assets/ramanuja-notes/manifest.json","assets/ramanuja-notes/p01.webp","assets/notes-registry.json"]; /* [Grok.com] */
self.addEventListener("install", function(e){
  /* [Grok-Bot] V3.41: zusaetzlich ALLE lokalen Dateien vorab speichern: aus index.html (src/href mit ?v=), rekursiv aus nachgeladenen
     Skripten (document.write / src="...js") und die Schriften aus den CSS-Dateien (url(...woff2)) */
  e.waitUntil(caches.open(APP).then(function(c){
    var seen={};
    function abs(u, from){ try{ return new URL(u, from||self.registration.scope).href; }catch(x){ return null; } }
    function scan(u, txt){
      var L=[], m, rx;
      if(/\.css(\?|$)/.test(u)){ rx=/url\(["']?([^"')]+\.(?:woff2|png|svg|jpg))["']?\)/g; }
      else { rx=/(?:src|href)=\\?["']([^"':\\]+\.(?:js|css|json|svg|png|jpg|webp|woff2)(?:\?[^"'\\]*)?)\\?["']/g; }
      while((m=rx.exec(txt))){ var x=abs(m[1], /\.css(\?|$)/.test(u)?u:null); if(x && x.indexOf(self.registration.scope)===0) L.push(x); }
      return Promise.all(L.map(get));
    }
    function get(u){
      u=abs(u); if(!u || seen[u]) return Promise.resolve(); seen[u]=1;
      return fetch(u, {cache:"no-store"}).then(function(r){
        if(!r.ok) return;
        var keep=r.clone();
        return c.put(u, keep).then(function(){
          if(/\.(js|css|html)(\?|$)|\/$/.test(u)) return r.text().then(function(t){ return scan(u, t); });
        });
      }).catch(function(){});
    }
    return Promise.all(CORE.map(get));
  }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k!==APP && k!==AUD; }).map(function(k){ return caches.delete(k); })); }).then(function(){
    /* [Grok-Bot] V4.83: audio-Cache nicht mehr bei Activate anfassen (frueher: guru-stotram-abend loeschen → jeder Update-Zyklus erzwang Re-Download) */
    return self.clients.claim();
  }).then(function(){
    /* [Grok-Bot] V4.59: offene Fenster informieren (neuer Client-Code laedt dann neu) */
    return self.clients.matchAll({type:"window", includeUncontrolled:true}).then(function(cs){
      cs.forEach(function(c){ try{ c.postMessage({bppSwUpdate:VER}); }catch(x){} });
    });
  }));
});
/* V4.90: worker navigator.onLine can lag behind an Android client. Never let
   a stalled network-first navigation hold the cached app shell indefinitely. */
var CLIENT_ONLINE=null, APP_NET_FAILED=false, APP_NET_FAILED_AT=0;
/* [Grok-Bot] V5.33: Nach dem Ruhemodus ist das Netz oft einige Sekunden weg/langsam. Bisher blieb APP_NET_FAILED
   dann bis zum Neustart des Workers gesetzt, und Skripte kamen per ignoreSearch aus dem Cache – auch in einer
   ALTEN Fassung (z. B. v307.js?v=5 statt ?v=6) oder gar nicht (neue Dateien). Ergebnis: index.html neu, Teile
   alt → Mitsingen folgte der Aufnahme nicht mehr (V5.30-Fix fehlte). Jetzt: Flag läuft nach 10 s ab, versionierte
   Dateien (?v=) nur exakt aus dem Cache; eine andere Fassung nur, wenn wirklich offline. */
function netFailed(){ if(APP_NET_FAILED && Date.now()-APP_NET_FAILED_AT>10000) APP_NET_FAILED=false; return APP_NET_FAILED; }
function markNetFailed(){ APP_NET_FAILED=true; APP_NET_FAILED_AT=Date.now(); }
function reallyOffline(){ return CLIENT_ONLINE===false || (typeof navigator!=="undefined" && navigator.onLine===false); }
function appFetch(req, ms){
  return new Promise(function(resolve,reject){
    var ac=typeof AbortController!=="undefined"?new AbortController():null;
    var timer=setTimeout(function(){ markNetFailed(); if(ac)ac.abort(); reject(new Error("app-network-timeout")); },ms||1500);
    /* [Grok-Bot] V5.24: JS/HTML nicht aus dem HTTP-Cache (sonst bleibt follow.js?v=515 auf der alten Datei) */
    var opts={cache:"no-store"}; if(ac) opts.signal=ac.signal;
    fetch(req,opts).then(function(res){ clearTimeout(timer); APP_NET_FAILED=false; resolve(res); },function(err){ clearTimeout(timer); markNetFailed(); reject(err); });
  });
}
function isAudio(u){ return /\/audio\/[^\/]+\.(mp3|m4a|ogg|wav)$/i.test(u.pathname); }
function audioKey(u){ return u.origin+u.pathname; }
function ranged(req, res){
  return res.blob().then(function(b){
    var size=b.size, type=res.headers.get("Content-Type")||"audio/mpeg", h=req.headers.get("range");
    var m=h && /bytes=(\d*)-(\d*)/.exec(h);
    if(!m) return new Response(b, {status:200, headers:{"Content-Type":type, "Content-Length":String(size), "Accept-Ranges":"bytes"}});
    var s=m[1]===""?NaN:+m[1], en=m[2]===""?NaN:+m[2];
    if(isNaN(s)){ s=Math.max(0, size-(isNaN(en)?0:en)); en=size-1; }
    if(isNaN(en) || en>=size) en=size-1;
    if(s>=size || s>en) return new Response("", {status:416, headers:{"Content-Range":"bytes */"+size}});
    return new Response(b.slice(s, en+1, type), {status:206, headers:{"Content-Type":type, "Content-Length":String(en-s+1),
      "Content-Range":"bytes "+s+"-"+en+"/"+size, "Accept-Ranges":"bytes"}});
  });
}
self.addEventListener("fetch", function(e){
  var r=e.request, u=new URL(r.url);
  if(r.method!=="GET" || u.origin!==self.location.origin) return;
  if(isAudio(u)){
    if(u.searchParams.has("bppdl")) return; /* Hintergrund-Download: direkt Netz */
    /* [Grok-Bot] V4.86: cache-first inkl. ignoreSearch; bei Miss Netz, offline Fehler statt Hang */
    e.respondWith(caches.open(AUD).then(function(c){
      return c.match(audioKey(u)).then(function(hit){ return hit || c.match(audioKey(u), {ignoreSearch:true}); });
    }).then(function(hit){
      if(hit) return ranged(r, hit);
      return fetch(r).catch(function(){ return Response.error(); });
    }));
    return;
  }
  var nav=(r.mode==="navigate");
  var noStore=/\/version\.json$/.test(u.pathname) || u.searchParams.has("t");
  var req=nav?new Request(r, {cache:"no-store"}):r; /* [Grok.com] Startseite nie aus altem Cache */
  var versioned=!nav && !noStore && /[?&]v=/.test(u.search); /* [Grok-Bot] V5.33 */
  function fromApp(loose){
    return caches.open(APP).then(function(ca){
      if(nav) return ca.match("./").then(function(m){ return m || ca.match("index.html"); });
      if(noStore) return ca.match(u.pathname).then(function(m){ return m || ca.match("version.json"); });
      return ca.match(r).then(function(m){
        if(m) return m;
        /* [Grok-Bot] V5.33: andere ?v=-Fassung nur offline – sonst Mischstand alt/neu */
        if(versioned && !loose && !reallyOffline()) return null;
        return ca.match(r, {ignoreSearch:true});
      });
    }).then(function(m){ return m || Response.error(); });
  }
  function slowNet(){
    /* [Grok-Bot] V5.33: Netz nach dem Aufwachen langsam – mit mehr Geduld erneut versuchen, erst dann lose aus dem Cache */
    return appFetch(req, 12000).then(function(res){ keep(res); return res; }).catch(function(){ return fromApp(true); });
  }
  function keep(res){
    if(res && res.ok && res.type==="basic"){
      var c2=res.clone();
      caches.open(APP).then(function(ca){ ca.put(noStore?u.pathname:(nav?"./":r), c2); });
    }
  }
  /* [Grok-Bot] V4.86: offline cache-first (kein Warten auf Netz-Timeout); online weiter network-first */
  if(reallyOffline() || (netFailed() && !/\/version\.json$/.test(u.pathname))){
    e.respondWith(fromApp().then(function(m){
      if(m && m.status!==0) return m;
      if(reallyOffline()) return appFetch(req).then(function(res){ keep(res); return res; }).catch(function(){ return m || Response.error(); });
      return slowNet();
    }));
    return;
  }
  e.respondWith(appFetch(req).then(function(res){
    if(res && res.ok && res.type==="basic"){
      var c=res.clone(), c2=res.clone(); /* [Grok-Bot] V3.41: zweite Kopie zum Speichern (die erste ist nach text() verbraucht -> put schlug bisher still fehl) */
      c.text().then(function(txt){
        if(txt && txt.indexOf("PLACEHOLDER")===0) return; /* [Grok.com] Platzhalter nicht speichern */
        caches.open(APP).then(function(ca){ ca.put(noStore?u.pathname:(nav?"./":r), c2); });
      }).catch(function(){});
    }
    return res;
  }).catch(function(){
    /* [Grok-Bot] V5.33: exakt aus dem Cache, sonst länger aufs Netz warten (nicht still eine alte Fassung) */
    return fromApp().then(function(m){ if(m && m.status!==0) return m; return reallyOffline()?fromApp(true):slowNet(); });
  }));
});
self.addEventListener("message", function(e){
  var d=e.data;
  if(d && d.type==="bpp-network-state"){ CLIENT_ONLINE=!!d.online; if(CLIENT_ONLINE) APP_NET_FAILED=false; }
  if(d==="bpp-ver" && e.source) e.source.postMessage({bppSw:VER});
  if(d && d.type==="bpp-skip-waiting") self.skipWaiting(); /* [Grok-Bot] V4.59 */
});
