/* Wordy – Einsteiger-Guide (v2.208): Willkommensfilm, Checkliste „Das musst du / das kannst du“, Rundgang durch die Reiter.
   Alle Texte stehen in VTOB.GUIDE (einzige Quelle; tools/make_guide.js macht daraus die druckbare Seite).
   Zustand: profile.ob = { done: {id:1}, hide: 0 }. Die App hängt sich über VTOB.hooks ein (go, film, rename, name, toast, render). */
(function (global) {
  "use strict";
  var S = global.VT;
  var hooks = { go: function () {}, film: function () {}, rename: function () {}, name: function () { return ""; }, toast: function () {}, render: function () {} };

  /* ---------- Inhalt ---------- */
  var GUIDE = {
    title: "Willkommen bei Wordy",
    intro: "Wordy ist dein Vokabeltrainer, der sich wie ein Spiel anfühlt: jeden Tag ein paar Minuten, kluge Wiederholung, Münzen, Ränge und Duelle. Dieser Guide bringt dich in etwa fünf Minuten startklar.",
    film: "wordy",
    /* Schritte der ersten zehn Minuten */
    steps: [
      { icon: "🦊", t: "Figur und Name", x: "Wähle deine erste Figur und tippe deinen Spielernamen ein. Beides kannst du später jederzeit ändern (Name: Profil › Optionen › Spieler, Figur: Beute › Spind)." },
      { icon: "🎯", t: "Tagesziel prüfen", x: "Standard sind 10 Minuten am Tag. Das reicht, wenn du es wirklich jeden Tag machst. Ändern: Profil › Optionen › Lernen." },
      { icon: "🚀", t: "Erste Runde starten", x: "Auf dem Start-Tab tippst du auf „Los geht’s“ oder auf den runden Fortschrittsring. Wordy sucht aus, was jetzt am meisten bringt." },
      { icon: "🔊", t: "Ton testen", x: "Beim Üben wird die Aussprache vorgelesen. Hörst du nichts, prüfe Lautstärke und Stummschalter deines Geräts und den Schalter „Aussprache vorlesen“." },
      { icon: "🪙", t: "Münzen einsammeln", x: "Das Tagesziel, die drei Tagesmissionen und jede geschaffte Station geben Münzen. Damit kaufst du später Figuren, Rahmen und Zubehör." },
      { icon: "🔥", t: "Serie starten", x: "Lernst du jeden Tag dein Ziel, wächst deine Serie. Verpasste Tage fängt ein Streakretter ab (Start: 2 Stück, bis zu 3)." }
    ],
    /* Die fünf Reiter */
    tabs: [
      { icon: "🏠", n: "Start", x: "Deine Bühne mit Figur, Tagesziel-Ring, Tagesmissionen und dem Lernpfad. Hier beginnst du jeden Tag." },
      { icon: "🎓", n: "Lernen", x: "Pfad (Station für Station), Einheiten (selbst wählen), Suche und Fortschritt. Oben schaltest du zwischen Englisch und Mathe um. Unter „Was lernen?“ stellst du Schule oder Business und das Schuljahr ein." },
      { icon: "🎮", n: "Spielen", x: "Die Arena mit Match-Rausch, Blitzrunde, Letztes Herz und Fehlerjagd, dazu Wortspiele wie Wort-Detektiv, Freezy, Xing, Letters, Blast, Förderband und Wort-Bingo. Außerdem Freunde, Duelle, Crew und Liga." },
      { icon: "🎁", n: "Beute", x: "Heute (Pass und Belohnungen), Laden (Figuren, Rahmen, Zubehör, Tänze kaufen) und Spind (anziehen, Sammlung, Showroom)." },
      { icon: "👤", n: "Profil", x: "Ich (Rang, Titel, Statistik), Abzeichen, Ränge und Optionen. Alle Einstellungen findest du unter Optionen." }
    ],
    /* Einstellungen: must = Pflicht, sonst Kür. go = wohin der Knopf springt */
    settings: [
      { id: "fig", must: true, icon: "🦊", t: "Figur wählen", x: "Deine Figur steht auf dem Start-Tab und neben deinem Namen. Das Willkommensgeschenk (50 🪙, Konfetti, Titel „Wortjäger“) gibt es einmalig.", where: "Beim ersten Start, später Beute › Spind", go: "spind" },
      { id: "name", must: true, icon: "✏️", t: "Spielername", x: "Dein Name erscheint auf dem Start-Tab, in Ranglisten und bei Freunden. Nimm einen Spitznamen, keinen vollen Namen.", where: "Profil › Optionen › Spieler", go: "set:spieler" },
      { id: "track", must: true, icon: "🎒", t: "Schule oder Business, Klasse", x: "Bestimmt, welche Wörter dran sind. Schule folgt dem Schulbuch und dem Schuljahr, Business bringt Berufs- und Alltagsenglisch in Stufen.", where: "Lernen › Einheiten › Was lernen?", go: "units", confirm: true },
      { id: "goal", must: true, icon: "🎯", t: "Tagesziel", x: "5, 10, 15, 20 oder 30 Minuten. Lieber wenig und täglich als viel und selten.", where: "Profil › Optionen › Lernen", go: "set:lernen", confirm: true },
      { id: "save", must: true, icon: "💾", t: "Auto-Save mit den Eltern verbinden", x: "Sichert deinen Lernstand auf dem Server, damit nichts verloren geht, und schaltet Freunde und Duelle frei. Das richten die Eltern einmal ein (Kopplungscode).", where: "Profil › Optionen › Auto-Save", go: "set:save" },
      { id: "audio", icon: "🔊", t: "Aussprache vorlesen", x: "Liest englische Wörter und Sätze vor. Schalte es aus, wenn du still üben willst.", where: "Profil › Optionen › Ton & Mitteilungen", go: "set:ton" },
      { id: "push", icon: "🔔", t: "Tägliche Erinnerung", x: "Eine freundliche Mitteilung am Nachmittag, wenn das Tagesziel noch offen ist. Gerät und Browser müssen das erlauben.", where: "Profil › Optionen › Ton & Mitteilungen", go: "set:ton" },
      { id: "newday", icon: "✨", t: "Neue Wörter pro Tag", x: "6, 12, 20 oder 30. Weniger ist entspannter, mehr bringt dich schneller voran.", where: "Profil › Optionen › Lernen", go: "set:lernen" },
      { id: "hearts", icon: "❤️", t: "Herzen", x: "Mit Herzen kostet jede falsche Antwort eins. Aus = Üben ohne Abbruch.", where: "Profil › Optionen › Lernen", go: "set:lernen" },
      { id: "look", icon: "🎨", t: "Aussehen", x: "Hell oder Dunkel, Farbwelt, Design und der Saison-Look (Halloween, Winter, Weihnachten, Frühling und mehr).", where: "Profil › Optionen › Aussehen", go: "set:design" },
      { id: "path", icon: "🗺️", t: "Lernpfad auf dem Start-Tab", x: "Der Pfad führt dich Station für Station durch die Einheiten. Aus = nur die Tagesempfehlung.", where: "Profil › Optionen › Lernen", go: "set:lernen" },
      { id: "mal", icon: "➗", t: "Mathe (Einmaleins, Kopfrechnen)", x: "Zusätzliche Mathe-Übungen. Die Eltern können Mathe im Dashboard festlegen, dann ist der Schalter gesperrt.", where: "Profil › Optionen › Lernen", go: "set:lernen" }
    ],
    rewards: [
      { icon: "🪙", t: "Münzen", x: "Für Tagesziel, Missionen, Stationen, Zeit und Wochenziele. Sie zahlen Figuren, Rahmen, Zubehör, Effekte und Tänze im Laden. Pro Tag gibt es bei Spielen ein Limit, damit Lernen wichtiger bleibt als Zocken." },
      { icon: "⭐", t: "XP und Ränge", x: "Jede Antwort bringt Erfahrungspunkte. Ab Elite folgen Champion, Unreal und „The real Unreal“, jeweils mit neuen Figuren und Belohnungen." },
      { icon: "🔥", t: "Serie und Streakretter", x: "Täglich das Ziel schaffen, dann wächst die Serie. Ein Streakretter schützt vor einem verpassten Tag." },
      { icon: "🎁", t: "Pass und Truhen", x: "Der Pass gibt Wochen-Geschenke. Bosse am Ende der Pfad-Abschnitte lassen Truhen fallen, manchmal mit XP-Booster." },
      { icon: "🏅", t: "Abzeichen", x: "Fortschritts-Leitern für Wörter, Serie, Spiele und mehr. Sie ordnen sich in Regale im Showroom." }
    ],
    safety: [
      { icon: "🔐", t: "Datenschutz", x: "Wordy speichert deinen Lernstand auf dem Gerät. Nur mit Auto-Save geht er zusätzlich an den Wordy-Server der Familie, nie an Dritte." },
      { icon: "👥", t: "Freunde und Duelle", x: "Dafür müssen beide Eltern zustimmen. Namen in Crews kommen aus einer festen Liste." },
      { icon: "📣", t: "Hilfe und Feedback", x: "Idee, Fehler oder Lob? Profil › Optionen › Feedback. Deine Rückmeldung wird gelesen und beantwortet." }
    ]
  };

  /* ---------- Zustand ---------- */
  function ob() { var pf = S.state.profile; if (!pf.ob) pf.ob = { done: {}, hide: 0 }; if (!pf.ob.done) pf.ob.done = {}; return pf.ob; }
  function save() { try { S.save(true); } catch (e) {} }
  function pnamed() { var n = hooks.name(); return !!n && !/^Spieler \d+$/.test(n); }
  function isDone(it) {
    var st = S.state, o = ob();
    switch (it.id) {
      case "fig": return !!st.welcome;
      case "name": return pnamed();
      case "save": return !!(global.WordySync && global.WordySync.connected && global.WordySync.connected());
      case "audio": return st.settings.audio !== false;
      case "push": return !!(global.Notification && global.Notification.permission === "granted" && !st.profile.pushOff);
      default: return !!o.done[it.id];
    }
  }
  function mustList() { return GUIDE.settings.filter(function (x) { return x.must; }); }
  function progress() { var m = mustList(), n = m.filter(isDone).length; return { n: n, of: m.length, all: n === m.length }; }
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  /* Karte auf dem Start-Tab, solange die Pflicht-Punkte offen sind */
  function card() {
    var o = ob(), p = progress();
    if (o.hide || p.all) return "";
    return '<section class="card obcard"><div class="row" style="align-items:center;gap:10px"><span class="obi">🚀</span><div style="flex:1 1 auto;min-width:0"><b>Einsteiger-Guide</b><div class="small muted">' + p.n + ' von ' + p.of + ' Pflicht-Punkten erledigt</div>' +
      '<div class="bar" style="margin-top:6px"><i style="width:' + Math.round(p.n * 100 / p.of) + '%"></i></div></div>' +
      '<button class="btn" data-act="obopen">Öffnen</button><button class="obx" data-act="obhide" aria-label="Ausblenden">✕</button></div></section>';
  }

  /* ---------- Fenster ---------- */
  var ov = null, seg = "start";
  var SEGS = [["start", "🚀 Start"], ["setup", "⚙️ Einstellungen"], ["menu", "🧭 Menü"], ["reward", "🪙 Belohnungen"], ["help", "🔐 Sicher & Hilfe"]];
  function open(s) { seg = s || "start"; close(); ov = document.createElement("div"); ov.className = "obov"; document.body.appendChild(ov); ov.addEventListener("click", onClick); paint(); }
  function close() { if (ov) { ov.remove(); ov = null; } }
  function setRow(it) {
    var d = isDone(it), pill = it.must ? '<span class="obpill must">Pflicht</span>' : '<span class="obpill">Kann</span>';
    var btn = it.confirm && !d ? '<button class="chip" data-ob="ok" data-id="' + it.id + '">Passt so ✓</button>' : "";
    return '<div class="obset' + (d && it.must ? " done" : "") + '"><span class="obst">' + (d && (it.must || it.confirm) ? "✓" : it.icon) + '</span><div class="obtx"><div class="obtt"><b>' + esc(it.t) + '</b>' + pill + '</div><div class="small muted">' + esc(it.x) + '</div>' +
      '<div class="small obwh">📍 ' + esc(it.where) + '</div></div><div class="obac"><button class="chip" data-ob="go" data-to="' + esc(it.go) + '">Hin ›</button>' + btn + '</div></div>';
  }
  function paint() {
    if (!ov) return;
    var p = progress(), h = '<div class="obwrap"><div class="obtop"><button class="ar-x" data-ob="x" aria-label="Schließen">✕</button><b>Einsteiger-Guide</b><span class="pill tnum">' + p.n + '/' + p.of + '</span></div>' +
      '<div class="obseg">' + SEGS.map(function (s) { return '<button class="chip" data-ob="seg" data-s="' + s[0] + '" aria-pressed="' + (seg === s[0]) + '">' + s[1] + '</button>'; }).join("") + '</div><div class="obbody">';
    if (seg === "start") {
      h += '<h2>' + esc(GUIDE.title) + '</h2><p>' + esc(GUIDE.intro) + '</p><button class="btn wide" data-ob="film">🎬 Kurzfilm: Was ist Wordy? (1 Minute)</button>' +
        '<h3>Deine ersten Minuten</h3><ol class="obsteps">' + GUIDE.steps.map(function (s) { return '<li><span class="obi">' + s.icon + '</span><div><b>' + esc(s.t) + '</b><div class="small muted">' + esc(s.x) + '</div></div></li>'; }).join("") + '</ol>' +
        '<button class="btn wide" data-ob="begin">Erste Runde starten ▶</button>';
    } else if (seg === "setup") {
      h += '<h2>Einstellungen</h2><p class="small muted">Fünf Punkte sind Pflicht, damit alles rund läuft. Der Rest ist Kür und lässt sich jederzeit ändern.</p><h3>Das musst du</h3>' + GUIDE.settings.filter(function (x) { return x.must; }).map(setRow).join("") +
        '<h3>Das kannst du</h3>' + GUIDE.settings.filter(function (x) { return !x.must; }).map(setRow).join("");
    } else if (seg === "menu") {
      h += '<h2>Das Menü</h2><p class="small muted">Fünf Reiter unten, jeder mit eigenen Unterbereichen.</p>' + GUIDE.tabs.map(function (t) { return '<div class="obtab"><span class="obi">' + t.icon + '</span><div><b>' + esc(t.n) + '</b><div class="small muted">' + esc(t.x) + '</div></div></div>'; }).join("");
    } else if (seg === "reward") {
      h += '<h2>Münzen, XP und mehr</h2>' + GUIDE.rewards.map(function (t) { return '<div class="obtab"><span class="obi">' + t.icon + '</span><div><b>' + esc(t.t) + '</b><div class="small muted">' + esc(t.x) + '</div></div></div>'; }).join("");
    } else {
      h += '<h2>Sicher & Hilfe</h2>' + GUIDE.safety.map(function (t) { return '<div class="obtab"><span class="obi">' + t.icon + '</span><div><b>' + esc(t.t) + '</b><div class="small muted">' + esc(t.x) + '</div></div></div>'; }).join("") +
        '<button class="btn wide" data-ob="film">🎬 Kurzfilm noch einmal ansehen</button>';
    }
    ov.innerHTML = h + '</div></div>';
  }
  function onClick(e) {
    var b = e.target.closest("[data-ob]"), a = b && b.getAttribute("data-ob");
    if (e.target === ov || a === "x") return close();
    if (!a) return;
    if (a === "seg") { seg = b.getAttribute("data-s"); return paint(); }
    if (a === "film") { close(); return hooks.film(GUIDE.film); }
    if (a === "begin") { close(); return hooks.go("home"); }
    if (a === "ok") { ob().done[b.getAttribute("data-id")] = 1; save(); return paint(); }
    if (a === "go") { var to = b.getAttribute("data-to"); close(); return hooks.go(to); }
  }

  /* ---------- Name nach der Figurwahl ---------- */
  function nameSheet(next) {
    var ov2 = document.createElement("div"); ov2.className = "srmd"; ov2.id = "nameSheet";
    ov2.innerHTML = '<div class="dsh" style="text-align:center"><div class="dshg"></div><div class="eyebrow">Fast geschafft</div><h3>Wie heißt du?</h3>' +
      '<p class="small muted" style="margin:4px 0 12px">Dein Spielername erscheint auf dem Start-Tab und bei Freunden. Nimm am besten einen Spitznamen.</p>' +
      '<input id="obName" maxlength="16" autocomplete="off" autocapitalize="words" placeholder="Dein Spielername" style="width:100%;text-align:center;font-size:20px"><div class="small muted" id="obNameMsg" style="min-height:18px;margin-top:6px"></div>' +
      '<div class="row" style="gap:8px;justify-content:center;margin-top:8px"><button class="btn" id="obNameGo">Weiter ▶</button><button class="chip" id="obNameSkip">Später</button></div></div>';
    document.body.appendChild(ov2);
    var inp = ov2.querySelector("#obName"), msg = ov2.querySelector("#obNameMsg");
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 150);
    function done(skip) { ov2.remove(); if (next) next(skip); }
    function go() {
      var v = inp.value.replace(/\s+/g, " ").trim();
      if (v.length < 2) { msg.textContent = "Mindestens 2 Zeichen, oder tippe auf „Später“."; return; }
      hooks.rename(v); done(false);
    }
    ov2.querySelector("#obNameGo").onclick = go; ov2.querySelector("#obNameSkip").onclick = function () { done(true); };
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
  }
  /* Nach Figur und Name: Angebot Kurzfilm und Guide */
  function offerSheet() {
    var ov3 = document.createElement("div"); ov3.className = "srmd"; ov3.id = "obOffer";
    ov3.innerHTML = '<div class="dsh" style="text-align:center"><div class="dshg"></div><div class="eyebrow">Los geht’s</div><h3>Kurz erklärt?</h3>' +
      '<p class="small muted" style="margin:4px 0 12px">Ein Film von einer Minute zeigt, wie Wordy funktioniert. Der Einsteiger-Guide sagt dir, was du einstellen solltest.</p>' +
      '<div class="stack" style="gap:8px"><button class="btn" data-o="film">🎬 Kurzfilm ansehen</button><button class="btn soft" data-o="guide">📖 Einsteiger-Guide öffnen</button><button class="chip" data-o="x">Später (unter Profil › Optionen)</button></div></div>';
    document.body.appendChild(ov3);
    ov3.addEventListener("click", function (e) {
      var b = e.target.closest("[data-o]"); if (!b) return; var k = b.getAttribute("data-o"); ov3.remove();
      if (k === "film") hooks.film(GUIDE.film); else if (k === "guide") open("start");
    });
  }

  global.VTOB = { GUIDE: GUIDE, hooks: hooks, card: card, open: open, close: close, progress: progress, nameSheet: nameSheet, offerSheet: offerSheet, hide: function () { ob().hide = 1; save(); }, isDone: isDone };
})(typeof window !== "undefined" ? window : this);
