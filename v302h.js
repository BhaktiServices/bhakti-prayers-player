/* [Grok-Bot] V5.72: Hilfe / Anleitung neu aufgebaut (Wunsch Claus 30.12.2026): Zweck des BPP am Anfang,
   Schnellstart, Abschnitte nach Themen, Einsatz ueberall / offline / HQ / jeder Browser am Ende. Deutsch ist der Master, Englisch die Uebersetzung;
   FR/ES/RU/HI/PT/CZ zeigen die englische Hilfe (keine maschinell erfundenen Uebersetzungen).
   Kein automatisches Abspulen mehr (Abspann aus V3.09); Schliessen: X, Esc, Tipp neben den Text. Tipp auf den Text schliesst nicht mehr (Lesen/Markieren). */
/* [Grok-Bot] V4.64: Hilfetexte stark gekuerzt (~1/3); Offline 1. Download, 2. App; alle Sprachen */
/* [Grok-Bot] V3.02: Tipp auf die Hauptueberschrift zeigt Jukebox (start.jpg) mit Hilfetext; Wiedergabe laeuft weiter */
(function(){
var K=function(s){return '<span class="k572">'+s+'</span>';};
var H={
de:{
 title:"Hilfe zum Bhakti Prayers Player",
 close:"Hilfe schließen",
 html:
 '<p class="lead572">Der BPP wurde entwickelt, um die BM Prayers zu lernen, zu vertiefen, zu spielen und zu singen und auch zu verstehen.</p>'+
 '<section class="quick572"><h3>Schnellstart</h3><ol>'+
 '<li>Wähle oben ein Gebet, zum Beispiel im Menü '+K("Morgengebet")+'.</li>'+
 '<li>Tippe auf '+K("Play")+'.</li>'+
 '<li>Lass '+K("Mitsingen")+' eingeschaltet: Der Text läuft dann mit dem Gesang mit, die aktuelle Strophe ist hervorgehoben.</li>'+
 '<li>Diese Hilfe öffnest du jederzeit mit '+K("?")+' oben links oder mit einem Tipp auf den Titel.</li>'+
 '</ol></section>'+
 '<section><h3>Gebet wählen</h3><ul>'+
 '<li>Oben gibt es die Menüs '+K("Morgengebet")+', '+K("Abendgebet")+', '+K("Weitere")+', '+K("Vedische Gesänge")+' und '+K("★ Meine Gebete")+'. Auf dem Handy sind die Namen kürzer: Morgen, Abend, Vedisch, ★ Meine.</li>'+
 '<li>Ein Häkchen ✓ zeigt das Gebet, das gerade geladen ist.</li>'+
 '<li>'+K("✎")+' hinter einem Namen: Dieses Gebet ist neu und noch in Überarbeitung.</li>'+
 '<li>'+K("∅")+' hinter einem Namen: Für dieses Gebet gibt es noch keine Aufnahme. Text und Akkorde sind da.</li>'+
 '<li>'+K("|◀")+' und '+K("▶|")+' wechseln zum vorigen oder nächsten Gebet.</li>'+
 '<li><b>★ Meine Gebete:</b> Mit '+K("✎ Liste bearbeiten")+' stellst du deine eigene Liste zusammen: Stücke hinzufügen, Reihenfolge ändern, entfernen. '+K("▶ Liste abspielen")+' spielt sie ab, '+K("✓ Fertig")+' schließt das Fenster. Die Liste wird nur auf diesem Gerät gespeichert.</li>'+
 '<li><b>Tagesleiste</b> (nur mit '+K("Menü+")+'): Die Taste '+K("Tagesleiste")+' zeigt die Wochentage Mo–So und '+K("Alle")+'. So siehst du, welche Gebete zu welchem Tag gehören.</li>'+
 '</ul></section>'+
 '<section><h3>Abspielen</h3><ul>'+
 '<li>'+K("Play")+' startet und pausiert. Die Taste zeigt den aktuellen Zustand: Während der Wiedergabe steht dort <b>Play</b> in Gold, in der Pause <b>Pause</b> in Silber.</li>'+
 '<li>'+K("−30 s")+' und '+K("+30 s")+' springen 30 Sekunden zurück oder vor.</li>'+
 '<li>Mit '+K("Menü+")+' erscheinen zusätzlich '+K("−10 s")+', '+K("+10 s")+' und das Tempo, zum Beispiel '+K("1,0×")+'. Beim Tempo bleibt die Tonhöhe gleich.</li>'+
 '</ul></section>'+
 '<section><h3>Mitsingen und Lesen</h3><ul>'+
 '<li>'+K("Mitsingen")+' lässt den Text dem Gesang folgen. Gold = an.</li>'+
 '<li>'+K("Übersetzung")+' (mit '+K("Menü+")+') blendet die Übersetzung ein oder aus. Gold = an.</li>'+
 '<li>'+K("Akkorde")+' (mit '+K("Menü+")+') hat drei Stufen: <b>Silber</b> = Akkorde über den Silben, <b>Gold</b> = Akkorde in der Zeile, aus = keine Akkorde.</li>'+
 '<li>Mit '+K("Menü+")+' änderst du außerdem die Tonart mit '+K("♭")+' und '+K("♯")+' und die Tonhöhe der Aufnahme mit '+K("−")+' und '+K("+")+'. '+K("0")+' setzt jeweils zurück.</li>'+
 '<li>'+K("⛶ Groß")+' zeigt nur die aktuelle Strophe, sehr groß. Mit '+K("✕")+' oder Esc geht es zurück. In der Groß-Ansicht gibt es eigene Tasten, unter anderem für Übersetzung, Akkorde und Wiederholen.</li>'+
 '<li>'+K("Spalten")+' stellt die Strophen in 1, 2 oder 3 Spalten nebeneinander. Auf schmalen Bildschirmen bleibt es bei einer Spalte.</li>'+
 '</ul></section>'+
 '<section><h3>Aufnahmen</h3><ul>'+
 '<li>Hat ein Gebet mehrere Aufnahmen, stehen neben dem Titel Tasten wie '+K("Rec: HQ")+', '+K("Rec: Mtj")+', '+K("Rec: Pbj")+' oder '+K("Rec: SPN")+'. Ein Tipp wechselt die Aufnahme.</li>'+
 '<li>'+K("Rec: HQ")+' ist die Aufnahme in hoher Qualität (gold = gewählt). HQ ist für das Hören online gedacht. Ist HQ offline nicht gespeichert, spielt der BPP die gespeicherte Aufnahme.</li>'+
 '<li>Mtj (rosa) und Pbj (blau) sind die kleineren Aufnahmen. Sie werden auch offline gespeichert.</li>'+
 '<li>Deine zuletzt gewählte Stimme (HQ, Mtj oder Pbj) übernimmt der Player automatisch für die nächsten Gebete, wenn es diese Aufnahme dort gibt. Fehlt sie bei einem Gebet, spielt dessen Standardaufnahme weiter.</li>'+
 '</ul></section>'+
 '<section><h3>Wiederholen</h3>'+
 '<p>Die Taste neben '+K("▶|")+' zeigt den aktuellen Modus. Jeder Tipp schaltet weiter:</p>'+
 '<p class="chain572">'+K("Aus")+' → '+K("Strophe")+' → '+K("1 Gebet")+' → '+K("Gebete gesamt")+' → '+K("Alle")+' → '+K("Aus")+'</p><ul>'+
 '<li><b>Strophe:</b> Die aktuelle Strophe wird wiederholt.</li>'+
 '<li><b>1 Gebet:</b> Dieses Gebet wird wiederholt.</li>'+
 '<li><b>Gebete gesamt:</b> Die Gebete des Menü-Abschnitts werden der Reihe nach wiederholt, zum Beispiel das ganze Morgengebet. Bei ★ Meine Gebete ist es deine eigene Liste.</li>'+
 '<li><b>Alle:</b> Alle Gebete werden der Reihe nach wiederholt.</li>'+
 '<li>Gold = Wiederholen ist an. Die Einstellung wird gespeichert und steht auch im Teilen-Link.</li>'+
 '</ul></section>'+
 '<section><h3>Anzeige und Stil</h3><ul>'+
 '<li>'+K("Menü+")+' blendet weitere Tasten ein. Danach heißt die Taste '+K("Menü−")+'. Auf schmalen Bildschirmen kann diese Tastenreihe beim Abspielen eingeklappt sein. '+K("…")+' holt sie zurück.</li>'+
 '<li>'+K("↑")+' ganz rechts schiebt die Seite nach oben zur Playerzeile. Danach zeigt die Taste '+K("↓")+' und führt zurück.</li>'+
 '<li>Oben rechts wählst du die Sprache: DE, EN, FR, ES, RU, HI, PT, CZ.</li>'+
 '<li>Darunter schaltet '+K("Stil")+' das Aussehen weiter: Auto, Morgen, Abend, Nacht, Swami, Rishi, Brahmachari. Der Hinweis am Knopf nennt den aktuellen und den nächsten Stil.</li>'+
 '<li>'+K("ATMA BHOG ↗")+' öffnet die Seite Atma Bhog.</li>'+
 '<li>Die Version steht oben neben dem Titel, zum Beispiel V5.72.</li>'+
 '</ul></section>'+
 '<section><h3>Offline und überall</h3><ol>'+
 '<li>Unten auf der Seite '+K("Prayers runterladen")+' antippen, solange du online bist.</li>'+
 '<li>Der Stand steht daneben, zum Beispiel „Offline gespeichert: 54/54“.</li>'+
 '<li>Danach kannst du die gespeicherten Gebete auch ohne Netz hören.</li>'+
 '</ol>'+
 '<p>So kannst du den BPP überall einsetzen: im Auto, im Flugzeug oder in der Wüste, denn die einzelnen Gebete können auch offline zur Verfügung gestellt werden. Es gibt auch HQ-Aufnahmen online, die man auch über eine Musikanlage abspielen kann.</p>'+
 '<p><b>Der BPP läuft auf jedem Browser.</b></p>'+
 '</section>'+
 '<section><h3>Als App installieren</h3><ul>'+
 '<li>'+K("Als App installieren")+' legt den BPP auf den Startbildschirm. Er öffnet sich dann in einem eigenen Fenster.</li>'+
 '<li>Auf dem iPhone: in Safari auf Teilen tippen, dann „Zum Home-Bildschirm“. Danach einmal '+K("Prayers runterladen")+', sonst kann Safari die Offline-Daten löschen.</li>'+
 '</ul></section>'+
 '<section><h3>Teilen und Support</h3><ul>'+
 '<li>'+K("⤴")+' neben dem Titel teilt einen Link zum aktuellen Gebet.</li>'+
 '<li>'+K("Support")+' oben links unter '+K("?")+' und unten auf der Seite öffnet dasselbe Formular. Du kannst per E-Mail oder per Telegram senden.</li>'+
 '<li>Fragen und Anregungen auch direkt: Telegram <a href="https://t.me/bhaktadas1008" target="_blank" rel="noopener">@bhaktadas1008</a> oder <a href="mailto:mail@universal-harmonics.com">mail@universal-harmonics.com</a>.</li>'+
 '</ul></section>'+
 '<section><h3>Aussprache</h3><p>ā ī ū = lang · ṃ ṅ ñ ṇ = nasal · ś ṣ = weiches / hartes sch · ṛ = ri<br><b>(G+)</b> = von Grok ergänzt.</p></section>'+
 '<section><h3>Tastenkürzel (Computer)</h3><ul class="keys572">'+
 '<li>'+K("Leertaste / P")+' Abspielen / Pause</li><li>'+K("J / L")+' 30 s zurück / vor</li><li>'+K(", / .")+' 10 s zurück / vor</li>'+
 '<li>'+K("N / V")+' nächste / vorige Strophe</li><li>'+K("⇧N / ⇧V")+' nächstes / voriges Gebet</li><li>'+K("↑ / ↓ · Enter")+' Strophe markieren, Enter springt dorthin</li>'+
 '<li>'+K("M")+' Mitsingen ein/aus</li><li>'+K("G")+' Groß</li><li>'+K("A")+' Akkorde</li><li>'+K("T")+' Übersetzung ein/aus</li>'+
 '<li>'+K("S")+' Spalten</li><li>'+K("+")+' Menü+</li><li>'+K("R / ⇧R")+' Wiederholen</li><li>'+K("K / ⇧K")+' Tempo</li>'+
 '<li>'+K("W")+' Teilen</li><li>'+K("O")+' Prayers runterladen</li><li>'+K("I")+' Als App installieren</li><li>'+K("H / ?")+' diese Hilfe</li><li>'+K("Esc")+' Groß bzw. Hilfe schließen</li>'+
 '</ul></section>'+
 '<p class="end572">Zum Schließen: '+K("✕")+' oben rechts oder Esc.</p>'
},
en:{
 title:"Help for the Bhakti Prayers Player",
 close:"Close help",
 html:
 '<p class="lead572">The BPP was developed to learn, deepen, play, sing and also understand the BM prayers.</p>'+
 '<section class="quick572"><h3>Quick start</h3><ol>'+
 '<li>Choose a prayer at the top, for example in the '+K("Morning prayers")+' menu.</li>'+
 '<li>Tap '+K("Play")+'.</li>'+
 '<li>Leave '+K("Follow")+' on: the text then follows the singing, and the current stanza is highlighted.</li>'+
 '<li>You can open this help at any time with '+K("?")+' at the top left or by tapping the title.</li>'+
 '</ol></section>'+
 '<section><h3>Choose a prayer</h3><ul>'+
 '<li>At the top you find the menus '+K("Morning prayers")+', '+K("Evening prayers")+', '+K("More")+', '+K("Vedic Chants")+' and '+K("★ My Prayers")+'. On a phone the names are shorter.</li>'+
 '<li>A tick ✓ marks the prayer that is currently loaded.</li>'+
 '<li>'+K("✎")+' after a name: this prayer is new and still being revised.</li>'+
 '<li>'+K("∅")+' after a name: there is no recording for this prayer yet. Text and chords are there.</li>'+
 '<li>'+K("|◀")+' and '+K("▶|")+' go to the previous or next prayer.</li>'+
 '<li><b>★ My Prayers:</b> With '+K("✎ Edit list")+' you put together your own list: add prayers, change the order, remove prayers. '+K("▶ Play list")+' plays it, '+K("✓ Done")+' closes the window. The list is stored only on this device.</li>'+
 '<li><b>Day bar</b> (only with '+K("Menu+")+'): the '+K("Day bar")+' button shows the weekdays Mon–Sun and '+K("All")+', so you can see which prayers belong to which day.</li>'+
 '</ul></section>'+
 '<section><h3>Playback</h3><ul>'+
 '<li>'+K("Play")+' starts and pauses. The button shows the current state: while playing it reads <b>Play</b> in gold, while paused <b>Pause</b> in silver.</li>'+
 '<li>'+K("−30 s")+' and '+K("+30 s")+' jump 30 seconds back or forward.</li>'+
 '<li>With '+K("Menu+")+' you also get '+K("−10 s")+', '+K("+10 s")+' and the speed, for example '+K("1.0×")+'. Changing the speed does not change the pitch.</li>'+
 '</ul></section>'+
 '<section><h3>Follow along and read</h3><ul>'+
 '<li>'+K("Follow")+' makes the text follow the singing. Gold = on.</li>'+
 '<li>'+K("Translation")+' (with '+K("Menu+")+') shows or hides the translation. Gold = on.</li>'+
 '<li>'+K("Chords")+' (with '+K("Menu+")+') has three steps: <b>silver</b> = chords above the syllables, <b>gold</b> = chords in the line, off = no chords.</li>'+
 '<li>With '+K("Menu+")+' you can also change the key with '+K("♭")+' and '+K("♯")+' and the pitch of the recording with '+K("−")+' and '+K("+")+'. '+K("0")+' resets each of them.</li>'+
 '<li>'+K("⛶ Big")+' shows only the current stanza, very large. '+K("✕")+' or Esc takes you back. The big view has its own buttons, among them translation, chords and repeat.</li>'+
 '<li>'+K("Columns")+' places the stanzas in 1, 2 or 3 columns side by side. On narrow screens it stays at one column.</li>'+
 '</ul></section>'+
 '<section><h3>Recordings</h3><ul>'+
 '<li>If a prayer has several recordings, buttons such as '+K("Rec: HQ")+', '+K("Rec: Mtj")+', '+K("Rec: Pbj")+' or '+K("Rec: SPN")+' appear next to the title. A tap switches the recording.</li>'+
 '<li>'+K("Rec: HQ")+' is the high-quality recording (gold = selected). HQ is meant for listening online. If HQ is not saved offline, the BPP plays the saved recording.</li>'+
 '<li>Mtj (pink) and Pbj (blue) are the smaller recordings. They are also saved for offline use.</li>'+
 '<li>Your last chosen voice (HQ, Mtj or Pbj) is automatically carried over to the next prayers whenever that recording exists. If a prayer does not have it, its default recording plays instead.</li>'+
 '</ul></section>'+
 '<section><h3>Repeat</h3>'+
 '<p>The button next to '+K("▶|")+' shows the current mode. Each tap moves to the next one:</p>'+
 '<p class="chain572">'+K("Off")+' → '+K("Stanza")+' → '+K("1 Prayer")+' → '+K("Full Prayers")+' → '+K("All")+' → '+K("Off")+'</p><ul>'+
 '<li><b>Stanza:</b> the current stanza is repeated.</li>'+
 '<li><b>1 Prayer:</b> this prayer is repeated.</li>'+
 '<li><b>Full Prayers:</b> the prayers of the menu section are repeated one after another, for example the whole morning prayer. For ★ My Prayers it is your own list.</li>'+
 '<li><b>All:</b> all prayers are repeated one after another.</li>'+
 '<li>Gold = repeat is on. The setting is saved and is also part of the share link.</li>'+
 '</ul></section>'+
 '<section><h3>Display and style</h3><ul>'+
 '<li>'+K("Menu+")+' shows more buttons. It is then labelled '+K("Menu−")+'. On narrow screens this row of buttons may be collapsed during playback. '+K("…")+' brings it back.</li>'+
 '<li>'+K("↑")+' at the far right scrolls the page up to the player row. Afterwards the button shows '+K("↓")+' and takes you back.</li>'+
 '<li>At the top right you choose the language: DE, EN, FR, ES, RU, HI, PT, CZ.</li>'+
 '<li>Below it, '+K("Style")+' switches the appearance: Auto, Morning, Evening, Night, Swami, Rishi, Brahmachari. The button’s tooltip names the current and the next style.</li>'+
 '<li>'+K("ATMA BHOG ↗")+' opens the Atma Bhog page.</li>'+
 '<li>The version is shown at the top next to the title, for example V5.72.</li>'+
 '</ul></section>'+
 '<section><h3>Offline and anywhere</h3><ol>'+
 '<li>Tap '+K("Download prayers")+' at the bottom of the page while you are online.</li>'+
 '<li>The status is shown next to it, for example “Saved offline: 54/54”.</li>'+
 '<li>After that you can listen to the saved prayers without a connection.</li>'+
 '</ol>'+
 '<p>This way you can use the BPP anywhere: in the car, on a plane or in the desert, because the individual prayers can also be made available offline. There are also HQ recordings online, which can also be played through a music system.</p>'+
 '<p><b>The BPP runs in any browser.</b></p>'+
 '</section>'+
 '<section><h3>Install as app</h3><ul>'+
 '<li>'+K("Install as app")+' puts the BPP on your home screen. It then opens in its own window.</li>'+
 '<li>On the iPhone: in Safari tap Share, then “Add to Home Screen”. After that tap '+K("Download prayers")+' once, otherwise Safari may delete the offline data.</li>'+
 '</ul></section>'+
 '<section><h3>Share and support</h3><ul>'+
 '<li>'+K("⤴")+' next to the title shares a link to the current prayer.</li>'+
 '<li>'+K("Support")+' at the top left below '+K("?")+' and at the bottom of the page opens the same form. You can send by email or by Telegram.</li>'+
 '<li>Questions and suggestions also directly: Telegram <a href="https://t.me/bhaktadas1008" target="_blank" rel="noopener">@bhaktadas1008</a> or <a href="mailto:mail@universal-harmonics.com">mail@universal-harmonics.com</a>.</li>'+
 '</ul></section>'+
 '<section><h3>Pronunciation</h3><p>ā ī ū = long · ṃ ṅ ñ ṇ = nasal · ś ṣ = soft / hard sh · ṛ = ri<br><b>(G+)</b> = added by Grok.</p></section>'+
 '<section><h3>Keyboard shortcuts (computer)</h3><ul class="keys572">'+
 '<li>'+K("Space / P")+' Play / pause</li><li>'+K("J / L")+' 30 s back / forward</li><li>'+K(", / .")+' 10 s back / forward</li>'+
 '<li>'+K("N / V")+' next / previous stanza</li><li>'+K("⇧N / ⇧V")+' next / previous prayer</li><li>'+K("↑ / ↓ · Enter")+' mark stanza, Enter jumps there</li>'+
 '<li>'+K("M")+' Follow on/off</li><li>'+K("G")+' Big</li><li>'+K("A")+' Chords</li><li>'+K("T")+' Translation on/off</li>'+
 '<li>'+K("S")+' Columns</li><li>'+K("+")+' Menu+</li><li>'+K("R / ⇧R")+' Repeat</li><li>'+K("K / ⇧K")+' Speed</li>'+
 '<li>'+K("W")+' Share</li><li>'+K("O")+' Download prayers</li><li>'+K("I")+' Install as app</li><li>'+K("H / ?")+' this help</li><li>'+K("Esc")+' leave Big / close help</li>'+
 '</ul></section>'+
 '<p class="end572">To close: '+K("✕")+' at the top right or Esc.</p>'
}
};
function L(){var l=(typeof lang!=="undefined"&&lang)||"en";return l==="de"?"de":"en";}
var st=document.createElement("style");
st.textContent="h1{cursor:pointer}#bppHelp{position:fixed;inset:0;z-index:2147483500;background:rgba(20,14,10,.96);overflow:auto;-webkit-overflow-scrolling:touch;display:flex;justify-content:center;align-items:flex-start;padding:18px 12px;overscroll-behavior:contain}"+
"#bppHelp .in{max-width:720px;width:100%;color:#f3eee2;font-size:1.1rem;line-height:1.6;padding:0 0 40px}#bppHelp img{display:block;width:min(220px,52vw);margin:0 auto 10px;border-radius:12px}"+
"#bppHelp h2{color:#e0b45a;font-family:'Gentium Book Plus',Georgia,serif;text-align:center;margin:4px 0 12px;font-size:1.6rem}#bppHelp p{margin:9px 0}#bppHelp b{color:#e0b45a}"+
"#bppHelp .x{position:fixed;top:10px;right:12px;font-size:1.4rem;background:#3a2c1c;color:#f3eee2;border:1px solid #6b5338;border-radius:8px;width:44px;height:44px;cursor:pointer;z-index:2}"+
/* V5.72 Gestaltung */
"#bppHelp>div.in{display:block!important}"+
"#bppHelp .in>.h572{order:0}"+
"#bppHelp .lead572{font-size:1.2rem;line-height:1.55;text-align:center;margin:6px auto 16px;max-width:620px}"+
"#bppHelp .in section{margin:14px 0;padding:12px 16px 10px;border:1px solid rgba(224,180,90,.32);border-radius:12px;background:rgba(255,255,255,.035)}"+
"#bppHelp .in section.quick572{border-color:rgba(224,180,90,.7);background:rgba(224,180,90,.10)}"+
"#bppHelp .in section h3{margin:0 0 6px;font-family:'Gentium Book Plus',Georgia,serif;font-size:1.32rem;color:#e0b45a;border:0;padding:0}"+
"#bppHelp .in section ul,#bppHelp .in section ol{margin:4px 0 4px;padding-left:1.35em}"+
"#bppHelp .in section li{margin:5px 0}"+
"#bppHelp .in section.quick572 li{margin:7px 0}"+
"#bppHelp .k572{display:inline-block;padding:0 .42em;margin:0 .05em;border:1px solid rgba(224,180,90,.55);border-radius:6px;font-weight:600;line-height:1.45;white-space:nowrap;background:rgba(224,180,90,.10)}"+
"#bppHelp .chain572{text-align:center;line-height:2.1}"+
"#bppHelp .keys572{list-style:none;padding-left:0!important;columns:2;column-gap:1.6em}"+
"#bppHelp .keys572 li{break-inside:avoid}"+
"#bppHelp .end572{text-align:center;opacity:.85;margin-top:16px}"+
"#bppHelp .jg572{text-align:center;font-size:1.15rem;margin-top:14px}"+
"#bppHelp .bppContact{text-align:center}"+
"@media (max-width:560px){#bppHelp{padding:12px 8px}#bppHelp .in{font-size:1.04rem}#bppHelp .lead572{font-size:1.12rem}#bppHelp .in section{padding:10px 12px 8px}#bppHelp .keys572{columns:1}#bppHelp img{width:min(170px,46vw)}}"+
"@media (max-height:480px){#bppHelp img{width:min(130px,30vw);margin-bottom:6px}}"+
/* Stile */
"html.th-morgen #bppHelp .in section,html.th-swami #bppHelp .in section,html.th-brahmachari #bppHelp .in section{background:rgba(255,255,255,.38)}"+
"html.th-morgen #bppHelp .in section h3,html.th-morgen #bppHelp .lead572{color:#5E420C!important}"+
"html.th-morgen #bppHelp .k572{border-color:#8F7A4A;background:rgba(143,122,74,.12);color:#141A33}"+
"html.th-swami #bppHelp .in section h3{color:#7A1F00!important}"+
"html.th-swami #bppHelp .k572{border-color:#A85A2A;background:rgba(122,31,0,.08);color:#1F1208}"+
"html.th-brahmachari #bppHelp .in section h3{color:#5C3200!important}"+
"html.th-brahmachari #bppHelp .k572{border-color:#6B4A00;background:rgba(255,255,255,.35);color:#1A1400}"+
"html.th-rishi #bppHelp .in section h3{color:#E8C070!important}"+
"html.th-rishi #bppHelp .k572{border-color:#C9A060;background:rgba(232,192,112,.10);color:#FDECEC}"+
"html.th-rishi #bppHelp .in section{background:rgba(255,255,255,.04)}"+
/* Alte Hilfe-Absaetze anderer Versionen ausblenden (sie werden weiter erzeugt, aber nicht mehr gebraucht) */
"#bppHelp .esc355,#bppHelp .h378,#bppHelp .rep435,#bppHelp .k433,#bppHelp .h381,#bppHelp .wd435,#bppHelp .h379,#bppHelp .h460,#bppHelp .q446,#bppHelp .w447,#bppHelp .kb357,#bppHelp .kb352,#bppHelp .my540,#bppHelp .my541,#bppHelp h3.s449,#bppHelp .bppContact,#bppHelp .rs434,#bppHelp .h387,#bppHelp .h389{display:none!important}";
document.head.appendChild(st);
function close(){var d=document.getElementById("bppHelp");if(d)d.remove();document.removeEventListener("keydown",esc,true);}
function esc(e){if(e.key==="Escape"){e.stopPropagation();e.preventDefault();close();}}
function open(){if(document.getElementById("bppHelp"))return;var t=H[L()];var d=document.createElement("div");d.id="bppHelp";
 d.innerHTML='<button type="button" class="x" aria-label="'+t.close+'" title="'+t.close+'">✕</button><div class="in"><div class="h572"><img src="start.jpg?v=1" alt=""><h2>'+t.title+'</h2></div>'+t.html+'<p class="jg572"><b>Jai Gurudev</b></p></div>';
 d.addEventListener("click",function(e){e.stopPropagation();
   /* V5.72: Tipp auf den Text schliesst nicht (ausser auf Links, die normal oeffnen); Tipp neben den Text oder auf X schliesst */
   var inBox=e.target.closest&&e.target.closest("#bppHelp .in"); var onX=e.target.closest&&e.target.closest(".x");
   if(inBox&&!onX) return; close();});
 d.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(e){e.stopPropagation();});});
 document.body.appendChild(d);document.addEventListener("keydown",esc,true);
}
window.bppHelp=open;
function hook(){var h=document.querySelector("header h1");if(!h)return setTimeout(hook,200);h.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".lang"))return;e.preventDefault();open();});}
hook();
})();
