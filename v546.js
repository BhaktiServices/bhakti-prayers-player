/* [Grok-Bot] V5.46 Vishnu-Arati Str. 19: gemeinsamer Text fuer SVD und SPN
   (SPN Morning&EveningPrayers V1223G S. 18 und SVD MorningPrayers V0424K S. 18).
   Gleicher Wortlaut bei Rec: HQ und Rec: Mtj.
   V5.46b: zwei Bloecke, jeweils eine kleine Ueberschriftzeile
   „(Sri Peetha Nilaya)“ bzw. „(Shri Vitthal Dham)“ (Schreibweise nach Claus);
   darueber und darunter der gemeinsam gesungene Text; vor Mahavatara eine Leerzeile und die Ueberschrift „(all)“ (V5.46d). Uebersetzungen unveraendert.
   Akkorde und Marken unveraendert. */
(function(){
  if(window.bppV546) return; window.bppV546=1;
  function head(place){ return '<span class="bppLoc545">('+place+')</span>'; }
  var SA=[
    "prem se bolo",
    "… śrī lakṣmī nārāyaṇa bhagavān kī... jai!",
    head("Sri Peetha Nilaya"),
    "… śrī bhūtabhṛteśvarnāth nṛsiṁha bhagavān kī... jai!",
    "… śrī rādhā kṛṣṇa kanhaiya-lāla kī... jai!",
    head("Shri Vitthal Dham"),
    "… śrī gāyatrī devī mātā kī... jai!",
    "… śrī viṭṭhala rukmiṇī śipiviṣṭa kī... jai!",
    "… śrī dattātreya bhagavān kī... jai!",
    "… śrī gaurī śaṅkara bhagavān kī... jai!",
    "… śrī viṭṭhala giridhārī parabrahmaṇe kī... jai!",
    "",
    head("all"),
    "… śrī mahāvatāra kriyā bābāji kī... jai!",
    "… śrī rāmānuja ācārya kī... jai!",
    "prem se bolo sat-gurudeva śrī swāmī",
    "vishwananda mahāprabhu kī... jai!"
  ].join("\n");
  var TR={
    en:"Say it with love: all glories to Śrī Lakṣmī Nārāyaṇa, to Śrī Bhūtabhṛteśvarnāth Nṛsiṁha, to Śrī Rādhā Kṛṣṇa Kanhaiya-lāla (G+), to Gāyatrī Devī, to Śrī Vitthala and Rukmiṇī Śipiviṣṭa, to Dattātreya, to Gaurī Śaṅkara, to Śrī Vitthala Giridhārī, the Supreme Brahman, to Mahāvatār Kriyā Bābājī, to Śrī Rāmānujācārya – and, with love, all glories to our Satgurudeva Śrī Swāmī Vishwananda Mahāprabhu!",
    ue:"Sagt es mit Liebe: Ehre sei Śrī Lakṣmī Nārāyaṇa, Śrī Bhūtabhṛteśvarnāth Nṛsiṁha, Śrī Rādhā Kṛṣṇa Kanhaiya-lāla (G+), Gāyatrī Devī, Śrī Vitthala und Rukmiṇī Śipiviṣṭa, Dattātreya, Gaurī Śaṅkara, Śrī Vitthala Giridhārī, dem höchsten Brahman, Mahāvatār Kriyā Bābājī, Śrī Rāmānujācārya – und mit Liebe: Ehre sei unserem Satgurudeva Śrī Swāmī Vishwananda Mahāprabhu!",
    fr:"Dites-le avec amour : gloire à Śrī Lakṣmī Nārāyaṇa, à Śrī Bhūtabhṛteśvarnāth Nṛsiṁha, à Śrī Rādhā Kṛṣṇa Kanhaiya-lāla (G+), à Gāyatrī Devī, à Śrī Vitthala et Rukmiṇī Śipiviṣṭa, à Dattātreya, à Gaurī Śaṅkara, à Śrī Vitthala Giridhārī, le Brahman suprême, à Mahāvatār Kriyā Bābājī, à Śrī Rāmānujācārya – et avec amour, gloire à notre Satgurudeva Śrī Swāmī Vishwananda Mahāprabhu !",
    es:"Dilo con amor: gloria a Śrī Lakṣmī Nārāyaṇa, a Śrī Bhūtabhṛteśvarnāth Nṛsiṁha, a Śrī Rādhā Kṛṣṇa Kanhaiya-lāla (G+), a Gāyatrī Devī, a Śrī Vitthala y Rukmiṇī Śipiviṣṭa, a Dattātreya, a Gaurī Śaṅkara, a Śrī Vitthala Giridhārī, el Brahman supremo, a Mahāvatār Kriyā Bābājī, a Śrī Rāmānujācārya – y con amor, ¡gloria a nuestro Satgurudeva Śrī Swāmī Vishwananda Mahāprabhu!",
    ru:"Скажите с любовью: слава Шри Лакшми Нараяне, Шри Бхутабхритешварнатху Нрисимхе, Шри Радхе Кришне Канхайя-лалу (G+), Гаятри Деви, Шри Витхале и Рукмини Шипивиште, Даттатрее, Гаури Шанкаре, Шри Витхале Гиридхари, Высшему Брахману, Махаватару Крийя Бабаджи, Шри Рамануджачарье – и с любовью: слава нашему Сатгурудеве Шри Свами Вишванандe Махапрабху!",
    hi:"प्रेम से बोलो: श्री लक्ष्मी नारायण, श्री भूतभृतेश्वरनाथ नृसिंह, श्री राधा कृष्ण कन्हैया-लाल (G+), गायत्री देवी, श्री विट्ठल रुक्मिणी शिपिविष्ट, दत्तात्रेय, गौरी शंकर, परब्रह्म श्री विट्ठल गिरिधारी, महावतार क्रिया बाबाजी और श्री रामानुजाचार्य की जय – और प्रेम से बोलो, सद्गुरुदेव श्री स्वामी विश्वानन्द महाप्रभु की जय!",
    pt:"Diga-o com amor: todas as glórias a Śrī Lakṣmī Nārāyaṇa, a Śrī Bhūtabhṛteśvarnāth Nṛsiṁha, a Śrī Rādhā Kṛṣṇa Kanhaiya-lāla (G+), a Gāyatrī Devī, a Śrī Vittala e Rukmiṇī Śipiviṣṭa, a Dattātreya, a Gaurī Śaṅkara, a Śrī Vittala Giridhārī, o Brahman Supremo, a Mahāvatār Kriyā Bābājī, a Śrī Rāmānujācārya – e, com amor, todas as glórias ao nosso Satgurudeva Śrī Swāmī Vishwananda Mahāprabhu!"
  };
  function css(){
    if(document.getElementById("bpp546css")) return;
    var s=document.createElement("style"); s.id="bpp546css";
    s.textContent=".rowline .sa .ln .bppLoc545{font-size:.78em;font-weight:500;opacity:.7;letter-spacing:0;font-family:inherit}"+
      ".rowline .sa .ln:has(.bppLoc545){margin:.2em 0 .05em;line-height:1.2}"+
      ".rowline .sa .ln:empty{display:block;height:1.28em;line-height:1.28em}";
    (document.head||document.documentElement).appendChild(s);
  }
  function find19(P){
    if(!P||!P.zeilen) return null;
    for(var k=0;k<P.zeilen.length;k++){ if(P.zeilen[k]&&P.zeilen[k].nr==="18") return P.zeilen[k]; /* [Grok-Bot] V5.47: nach Merge Str. 16+17 ist Glorifications 18 */ }
    return null;
  }
  function apply(){
    try{
      css();
      if(typeof PRAYERS==="undefined") return false;
      var P=null;
      for(var i=0;i<PRAYERS.length;i++){ if(PRAYERS[i]&&PRAYERS[i].id==="final-prayers"){ P=PRAYERS[i]; break; } }
      var z=find19(P); if(!z) return false;
      if(z._v546d && z.sa===SA && z.en===TR.en) return false;
      try{ Object.defineProperty(z,"sa",{configurable:true,enumerable:true,writable:true,value:SA}); }
      catch(e){ z.sa=SA; }
      Object.keys(TR).forEach(function(k){ z[k]=TR[k]; });
      var n=SA.split("\n").length, lc=Array.isArray(z.lineCh)?z.lineCh.slice():[];
      if(!lc[0]) lc[0]=z.ch||"C";
      while(lc.length<n) lc.push("");
      z.lineCh=lc.slice(0,n);
      z._v546=1; z._v546b=1; z._v546c=1; z._v546d=1; z._v544=1;
      return true;
    }catch(e){ return false; }
  }
  function tick(){
    var ch=apply();
    if(!ch) return;
    try{ if(typeof paintLyrics==="function"&&typeof i!=="undefined"&&PRAYERS[i]&&PRAYERS[i].id==="final-prayers") paintLyrics(); }catch(e){}
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",tick);
  else tick();
  setInterval(tick,300);
})();
