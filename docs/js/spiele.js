/* Wortspiele – Wort-Detektiv, Rette Eisi, Wort-Kreuz.
   Nutzen die Arena-Fläche (#arena) und deren Optik, aber eigene Logik. Zählen aufs Tagesziel, Lernstand über S.grade. */
(function (global) {
  "use strict";
  var S = global.VT, el = document.getElementById("arena"), G = null;

  var GAMES = [
    { id: "detective", icon: "🔎", name: "Wort-Detektiv", tag: "5 Wörter · 6 Versuche", claim: "Errate das englische Wort.",
      desc: "Du bekommst die deutsche Bedeutung und die Länge. Rate das englische Wort: Grün heißt richtig, Gelb richtig aber an anderer Stelle, Grau kommt nicht vor." },
    { id: "eisi", icon: "🐻‍❄️", name: "Freezy", tag: "Rette Icy · 5 Wörter", claim: "Rate Buchstabe für Buchstabe.",
      desc: "Icy steht auf schmelzendem Eis. Tippe Buchstaben, die im englischen Wort vorkommen. Jeder falsche Buchstabe lässt ein Stück Eis schmelzen." },
    { id: "blast", icon: "🚀", name: "Blast", tag: "Wörter-Shooter", claim: "Schieß das richtige Wort ab.",
      desc: "Oben steht ein deutsches Wort. Englische Wörter fliegen auf dich zu: Tippe das richtige ab, bevor es dich erreicht. Mit den Pfeilen ◀ ▶ (oder den Pfeiltasten) steuerst du dein Raumschiff und weichst den Wörtern aus: Jede Berührung kostet ein Herz. Falsch geschossen kostet ebenfalls ein Herz. Eis-Sterne bremsen alles, Bomben räumen die falschen Wörter weg." },
    { id: "blast3d", icon: "🛸", name: "Blast 3D", tag: "Ausweichen in 3D", claim: "Flieg in die richtige Spur.",
      desc: "Oben steht ein Wort. Die Übersetzung kommt dir in 3D entgegen, mal englisch, mal deutsch, zusammen mit falschen Wörtern. Mit ◀ ▶ (oder den Pfeiltasten) springt dein Raumschiff pro Tipp eine Spur weiter: Flieg in die Spur mit dem richtigen Wort und weiche den falschen aus. Ein falsches Wort kostet ein Herz, ein verpasstes richtiges nur die Serie. Alle 5 richtigen Wörter wird es schneller." },
    { id: "letters", icon: "🔠", name: "Letters", tag: "Buchstabensalat", claim: "Finde die versteckten Wörter.",
      desc: "Im Buchstabensalat verstecken sich englische Wörter, waagerecht, senkrecht oder diagonal, vorwärts oder rückwärts. Die Liste zeigt die deutschen Bedeutungen. Wische über die Buchstaben, um ein Wort zu markieren." },
    { id: "kreuz", icon: "🧩", name: "Xing", tag: "Kreuzworträtsel (Crossing)", claim: "Deutsche Hinweise, englische Lösungen.",
      desc: "Ein Kreuzworträtsel aus deinen Wörtern. Die Hinweise sind deutsch, geschrieben wird englisch. Tippe ein Feld, dann die Buchstaben." },
    { id: "sorter", icon: "🏭", name: "Förderband", tag: "Wörter sortieren", claim: "Sortiere die Wörter in die richtige Kiste.",
      desc: "Wörter laufen auf dem Förderband heran. Schieb jedes in die Kiste seines Themas, bevor die Zeit abläuft. Mit Combo, Tempo und drei Herzen." },
    { id: "bingo", icon: "🎱", name: "Wort-Bingo", tag: "Karte mit 16 Wörtern", claim: "Finde das Wort zur Ansage.",
      desc: "Auf deiner Karte stehen englische Wörter. Es wird ein deutsches Wort gezogen: Tippe das passende englische Feld. Eine volle Reihe, Spalte oder Diagonale ist ein Bingo." }
  ];

  /* ---------- Hilfen ---------- */
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function $(s, r) { return (r || el).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || el).querySelectorAll(s)); }
  function key(id) { return "g_" + id + ":" + S.state.settings.track; }
  function best(id) { var a = S.state.arena || {}; return a[key(id)] || { best: 0, plays: 0 }; }
  function snd(ok) { try { if (S.state.settings.audio) global.VTC.sound(S.state.profile.snd, ok); } catch (e) {} }
  function burst(n) { try { global.VTC.burst(S.state.profile.fx, global.innerWidth / 2, global.innerHeight * .4, n || 10, .9); } catch (e) {} }
  function say(t) { try { if (global.VTUI && global.VTUI.speak) global.VTUI.speak(t); } catch (e) {} }
  function toast(m) { try { global.VTUI.toast(m); } catch (e) {} }
  function clean(en) { return String(en).toLowerCase().trim().replace(/^(to|a|an|the)\s+/, ""); }
  function plainDe(de) { return String(de).replace(/\s*\([^)]*\)/g, "").trim() || String(de); }

  /* Duell: Beide Spieler bekommen dieselben Aufgaben. Dafür kommt der Zufall aus einer Startzahl (Strom je Zweck), sonst bleibt es der normale Zufall. */
  var RS = null, DUEL = null;
  function hashStr(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return h >>> 0; }
  function mk(seed, salt) {
    var st = ((seed >>> 0) ^ hashStr(salt)) >>> 0 || 1;
    return function () { st = (st + 0x6D2B79F5) >>> 0; var x = Math.imul(st ^ st >>> 15, 1 | st); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  }
  function rr(n) { return RS && RS[n] ? RS[n]() : Math.random(); }
  function shufS(a, n) { var o = a.slice(), i, j, t; for (i = o.length - 1; i > 0; i--) { j = Math.floor(rr(n) * (i + 1)); t = o[i]; o[i] = o[j]; o[j] = t; } return o; }
  /* Einstellungen je Spiel: Wortzahl, Länge, Mindestzahl passender Wörter */
  var CFG = { detective: { n: 5, min: 3, max: 8, need: 3 }, eisi: { n: 5, min: 3, max: 8, need: 3 }, kreuz: { n: 14, min: 3, max: 8, need: 6 }, letters: { n: 7, min: 3, max: 8, need: 5 },
    blast: { n: 40, min: 2, max: 26, spaces: true, need: 6 }, blast3d: { n: 40, min: 2, max: 16, spaces: true, need: 6 },
    sorter: { n: 200, min: 2, max: 26, spaces: true, need: 6 }, bingo: { n: 16, min: 2, max: 16, spaces: true, need: 9 } };
  function candidates(order, min, max, spaces) {
    var seenEn = {}, seenDe = {}, out = [];
    order.forEach(function (w) {
      var s = clean(w.en);
      if (!(spaces ? /^[a-z][a-z ]*[a-z]$/ : /^[a-z]+$/).test(s) || s.length < min || s.length > max || seenEn[s] || seenDe[w.de]) return;
      seenEn[s] = seenDe[w.de] = 1; out.push({ id: w.id, en: s, de: plainDe(w.de), unit: w.unit, raw: w.en, ut: w.unitTitle, ui: w.icon });
    });
    return out;
  }
  /* Wörter für ein Spiel: nur einzelne Wörter aus Buchstaben, Fehlerkartei und Fälliges zuerst; im Duell genau die vereinbarten Wörter in festgelegter Reihenfolge */
  function pickWords(n, min, max, unit, spaces) {
    if (DUEL) return candidates(shufS(DUEL.words, "a"), min, max, spaces).slice(0, n);
    var p = S.pools(), order = S.shuffle(p.box.slice()).concat(S.shuffle(p.due.slice()), S.shuffle(p.learning.slice()), S.shuffle(p.fresh.slice()), S.shuffle(p.all.slice()));
    if (unit) { var us = [].concat(unit); order = S.shuffle(S.words().filter(function (w) { return us.indexOf(w.unit) >= 0; })); }   // gewählte Einheit: alle ihre Wörter, auch außerhalb des aktiven Lernbereichs
    return candidates(order, min, max, spaces).slice(0, n);
  }
  /* Für die Duell-Auswahl: wie viele der Wörter taugen für das Spiel, und wie viele werden gebraucht? */
  function duelCount(id, words) { var c = CFG[id]; if (!c) return 0; var l = candidates(words, c.min, c.max, c.spaces); return id === "sorter" && !sorterFeasible(l) ? 0 : l.length; }

  /* ---------- Tastatur ---------- */
  var ROWS = ["QWERTZUIOP", "ASDFGHJKL", "YXCVBNM"];
  function keysHtml(o) {
    return '<div class="wg-keys" id="wgKeys">' + ROWS.map(function (r, i) {
      var k = r.split("").map(function (ch) { return '<button class="wk" data-g="k" data-k="' + ch + '">' + ch + '</button>'; }).join("");
      if (i === 2) k = (o.enter ? '<button class="wk wide" data-g="k" data-k="ENTER" aria-label="Prüfen">⏎</button>' : "") + k + (o.back ? '<button class="wk wide" data-g="k" data-k="BACK" aria-label="Löschen">⌫</button>' : "");
      return '<div class="wk-row">' + k + '</div>';
    }).join("") + '</div>';
  }
  function setKey(ch, cls) {
    var b = $("[data-k='" + ch.toUpperCase() + "']"); if (!b) return;
    var rank = { n: 1, y: 2, g: 3 }, old = b.getAttribute("data-s");
    if (old && rank[old] >= rank[cls]) return;
    b.setAttribute("data-s", cls); b.classList.remove("n", "y", "g"); b.classList.add(cls);
  }

  /* ---------- Rahmen ---------- */
  function top(title) {
    return '<div class="ar-top"><button class="ar-x" data-g="quit" aria-label="Spiel verlassen">✕</button>' +
      '<div class="wg-title">' + esc(title) + '</div>' +
      '<button class="ar-x" data-g="help" aria-label="Spielregeln">?</button>' +
      '<div class="ar-score"><b class="tnum" id="wgScore">' + G.score + '</b><span>Punkte</span></div></div>';
  }
  function paintScore() { var s = $("#wgScore"); if (s) s.textContent = G.score; }
  function dots() {
    return '<div class="wg-dots">' + G.words.map(function (w, i) { return '<i class="' + (i < G.i ? (G.res[i] ? "ok" : "no") : i === G.i ? "now" : "") + '"></i>'; }).join("") + '</div>';
  }


  /* ---------- Kurzerklärung ---------- */
  var HELP = {
    detective: ["Rate das englische Wort zur deutschen Bedeutung. Du siehst, wie viele Buchstaben es hat.", "Tippe die Buchstaben, dann <b>✓ Prüfen</b>. Du hast 6 Versuche pro Wort, insgesamt 5 Wörter.", "🟩 richtiger Buchstabe an der richtigen Stelle · 🟨 kommt vor, aber an anderer Stelle · ⬛ kommt nicht vor.", "💡 verrät den ersten Buchstaben (kostet 25 Punkte)."],
    eisi: ["Icy steht auf schmelzendem Eis. Rate das englische Wort zur deutschen Bedeutung, Buchstabe für Buchstabe.", "Tippe einen Buchstaben: Kommt er im Wort vor, erscheint er. Wenn nicht, schmilzt ein Eisstück.", "Nach 6 Fehlern fällt Icy ins Wasser. 5 Wörter pro Runde.", "💡 deckt einen Buchstaben auf, kostet aber ein Eisstück."],
    kreuz: ["Ein Kreuzworträtsel: Die Hinweise sind deutsch, geschrieben wird englisch.", "Tippe ein Feld und dann die Buchstaben. Tippst du dasselbe Feld nochmal, wechselt die Richtung (waagerecht ↔ senkrecht). Du kannst auch einen Hinweis antippen.", "<b>✓ Prüfen</b> färbt falsche Buchstaben rot, 💡 deckt ein Feld auf (−8 Punkte)."],
    blast: ["Oben steht ein deutsches Wort. Englische Wörter fliegen auf dich zu.", "Tippe das passende englische Wort an, bevor es unten ankommt.", "Falsch getippt oder das richtige verpasst: −1 ♥. Alle 5 Treffer gibt es ein neues Level, alle 10 ein Extra-Herz.", "❄️ bremst alles, 💣 räumt die falschen Wörter weg."],
    blast3d: ["Oben steht ein Wort, englisch oder deutsch. Seine Übersetzung kommt dir in 3D entgegen, zusammen mit zwei falschen Wörtern.", "Mit ◀ ▶ (am Rechner Pfeiltasten oder A / D) springt dein Raumschiff pro Tipp eine Spur weiter. Flieg in die Spur mit dem richtigen Wort. Es gibt drei Spuren, in jeder Welle bleibt eine frei.", "Ein falsches Wort berührt: −1 ♥. Das richtige verpasst: nur die Serie reißt ab. Alle 5 Treffer gibt es ein neues Level (schneller), alle 10 ein Extra-Herz."],
    sorter: ["Wörter laufen auf dem Förderband heran. Jedes gehört zu einem der Themen unten.", "Tippe die richtige Kiste an (oder wische: links, rechts, nach unten für die mittlere; am Rechner Pfeiltasten oder 1 2 3).", "Richtig sortiert: Punkte, dazu Combo und Tempo-Bonus. Falsch oder zu langsam: −1 ♥. Mit jedem Wort wird es etwas schneller."],
    bingo: ["Auf deiner Karte stehen englische Wörter. Oben wird ein deutsches Wort gezogen.", "Tippe das englische Feld dazu. Falsch getippt kostet Punkte, das Wort bleibt aber stehen.", "Eine volle Reihe, Spalte oder Diagonale ist <b>BINGO</b> und beendet die Runde. Je weniger Züge, desto mehr Bonus.", "💡 zeigt das richtige Feld (−25 Punkte)."],
    letters: ["Im Buchstabensalat verstecken sich englische Wörter. Die Liste zeigt die deutschen Bedeutungen.", "Wische vom ersten bis zum letzten Buchstaben eines Wortes. Es geht waagerecht, senkrecht und diagonal, auch rückwärts. Wörter dürfen sich kreuzen.", "Du kannst auch erst den Anfang und dann das Ende antippen. Ein Tipp auf einen Hinweis markiert den Anfang (−8 Punkte)."]
  };
  function helpHtml(id, btn) {
    var m = GAMES.filter(function (x) { return x.id === id; })[0];
    return '<div class="wg-help"><div class="wg-hicon">' + esc(m.icon) + '</div><h2>' + esc(m.name) + '</h2><p class="wg-hclaim">' + esc(m.claim) + '</p><ul>' + HELP[id].map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul>' + btn + '</div>';
  }
  function showIntro(id, opts) {
    pending = { id: id, opts: opts };
    el.hidden = false; document.documentElement.classList.add("ar-open");
    var m = GAMES.filter(function (x) { return x.id === id; })[0];
    el.innerHTML = '<div class="ar-top"><button class="ar-x" data-g="introx" aria-label="Schließen">✕</button><div class="wg-title">' + esc(m.name) + '</div><div style="width:36px"></div></div><div class="wg-body">' + helpHtml(id, '<button class="wg-btn big" data-g="introgo">Los geht’s ▶</button>') + '</div>';
  }
  function showHelp() {
    if (!G || $(".wg-help-ov")) return;
    if (G.sh) G.sh.paused = true; if (G.so) G.so.paused = true;
    var d = document.createElement("div"); d.className = "wg-help-ov"; d.innerHTML = helpHtml(G.id, '<button class="wg-btn big" data-g="helpx">Weiter ▶</button>'); el.appendChild(d);
  }
  function hideHelp() {
    var d = $(".wg-help-ov"); if (d) d.remove();
    if (G && G.sh && G.sh.paused) { G.sh.paused = false; G.sh.last = performance.now(); }
    if (G && G.so && G.so.paused) { G.so.paused = false; G.so.last = Date.now(); }
  }

  var pending = null;
  /* ---------- Start ---------- */
  function start(id, opts) {
    var seen = S.state.settings.gameIntro || (S.state.settings.gameIntro = {});
    if (!seen[id] && !(opts && opts._intro)) { if (!(S.pools().all.length || (opts && (opts.units || opts.unit || opts.duel)))) return; return showIntro(id, opts); }
    var c = CFG[id]; if (!c) return;
    DUEL = opts && opts.duel && opts.duel.words ? opts.duel : null;
    RS = DUEL ? { a: mk(DUEL.seed, "a"), q: mk(DUEL.seed, "q"), o: mk(DUEL.seed, "o"), l: mk(DUEL.seed, "l") } : null;
    var words = pickWords(c.n, c.min, c.max, opts && (opts.units || opts.unit), !!c.spaces);
    if (words.length < c.need) { DUEL = null; RS = null; return toast("Dafür brauchst du mehr Wörter im gewählten Bereich (einzelne Wörter ab 3 Buchstaben)."); }
    var ss = null;
    if (id === "sorter") { ss = sorterSet(words); if (!ss) { DUEL = null; RS = null; return toast("Dafür brauchst du mindestens zwei Themen mit je drei Wörtern im gewählten Bereich."); } words = ss.words; }
    S.rollDay();
    G = { id: id, words: words, i: 0, score: 0, res: [], items: 0, correct: 0, wrong: 0, hints: 0, start: Date.now(), done: false, opts: opts || null, maxStreak: 0, streak: 0, cleared: 0 };
    el.hidden = false; document.documentElement.classList.add("ar-open");
    if (id === "detective") return detRound();
    if (id === "eisi") return eisRound();
    if (id === "kreuz") return kreuzStart();
    if (id === "blast") return blastStart();
    if (id === "blast3d") return b3Start();
    if (id === "letters") return lettersStart();
    if (id === "sorter") { G.so = { cats: ss.cats, q: 0, lives: 3, combo: 0 }; return soDraw(); }
    if (id === "bingo") return bgStart();
  }

  /* ================= Wort-Detektiv ================= */
  function detRound() {
    var w = G.words[G.i], n = w.en.length;
    G.det = { rows: [], cur: "", hinted: false, over: false, shown: "" };
    var tiles = ""; for (var r = 0; r < 6; r++) { tiles += '<div class="wt-row" data-row="' + r + '">'; for (var c = 0; c < n; c++) tiles += '<div class="wt"></div>'; tiles += '</div>'; }
    el.innerHTML = top("Wort-Detektiv") + dots() +
      '<div class="wg-body"><div class="wg-hint">' + esc(w.de) + '<small>' + n + ' Buchstaben · Wort ' + (G.i + 1) + ' von ' + G.words.length + '</small></div>' +
      '<div class="wt-grid" id="wtGrid" style="--n:' + n + '">' + tiles + '</div>' +
      '<div class="wg-msg" id="wgMsg"></div>' + keysHtml({ enter: true, back: true }) +
      '<div class="wg-acts"><button class="wg-btn" data-g="guess" id="wgGo">✓ Prüfen</button></div><div class="wg-acts"><button class="wg-btn ghost" data-g="hint">💡 Erster Buchstabe (−25)</button><button class="wg-btn ghost" data-g="giveup">Aufgeben</button></div></div>';
    detPaint();
  }
  function detPaint() {
    var d = G.det, n = G.words[G.i].en.length, row = $("[data-row='" + d.rows.length + "']");
    if (!row) return;
    var cells = $$(".wt", row), i;
    for (i = 0; i < n; i++) { cells[i].textContent = (d.cur[i] || "").toUpperCase(); cells[i].classList.toggle("on", i === d.cur.length && !d.over); }
    var go = $("#wgGo"); if (go) go.classList.toggle("ready", d.cur.length >= n && !d.over);
  }
  function detType(k) {
    var d = G.det; if (!d || d.over) return;
    var w = G.words[G.i], n = w.en.length;
    if (k === "BACK") { if (d.cur.length > (d.hinted ? 1 : 0)) d.cur = d.cur.slice(0, -1); return detPaint(); }
    if (k === "ENTER") {
      if (d.cur.length < n) { var m = $("#wgMsg"); if (m) m.textContent = "Noch " + (n - d.cur.length) + " Buchstaben fehlen."; var rowE = $("[data-row='" + d.rows.length + "']"); if (rowE) { rowE.classList.remove("shake"); void rowE.offsetWidth; rowE.classList.add("shake"); } return; }
      return detGuess();
    }
    if (d.cur.length < n && /^[A-Z]$/.test(k)) { d.cur += k.toLowerCase(); var mm = $("#wgMsg"); if (mm) mm.textContent = ""; detPaint(); }
  }
  function evalGuess(guess, target) {   // Wordle-Regel: erst Grüne, dann Gelbe nach Restzahl
    var n = target.length, res = [], left = {}, i;
    for (i = 0; i < n; i++) { res[i] = "n"; if (guess[i] === target[i]) res[i] = "g"; else left[target[i]] = (left[target[i]] || 0) + 1; }
    for (i = 0; i < n; i++) if (res[i] === "n" && left[guess[i]] > 0) { res[i] = "y"; left[guess[i]]--; }
    return res;
  }
  function detGuess() {
    var d = G.det, w = G.words[G.i], guess = d.cur, res = evalGuess(guess, w.en), rowEl = $("[data-row='" + d.rows.length + "']"), cells = $$(".wt", rowEl);
    d.rows.push(guess);
    res.forEach(function (c, i) { setTimeout(function () { if (!cells[i]) return; cells[i].classList.remove("on"); cells[i].classList.add("f", c); setKey(guess[i], c); }, i * 110); });
    var wait = res.length * 110 + 100;
    if (guess === w.en) { d.over = true; G.items++; G.correct++; setTimeout(function () { detEnd(true); }, wait); return; }
    G.wrong++;
    if (d.rows.length >= 6) { d.over = true; setTimeout(function () { detEnd(false); }, wait); return; }
    d.cur = d.hinted ? w.en[0] : ""; setTimeout(detPaint, wait);
  }
  function detEnd(win) {
    var d = G.det, w = G.words[G.i], tries = d.rows.length;
    var pts = win ? Math.max(20, 100 - 15 * (tries - 1) - (d.hinted ? 25 : 0)) : 0;
    G.score += pts; G.res[G.i] = win; if (!win) G.items++;
    G.streak = win ? G.streak + 1 : 0; G.maxStreak = Math.max(G.maxStreak, G.streak);
    try {
      if (global.WordySync) global.WordySync.ctx = { mode: "arena" };
      S.grade(w.id, win ? (tries <= 3 && !d.hinted ? 2 : 1) : 0, win && d.hinted ? { hint: true } : undefined);
    } catch (e) {}
    snd(win); if (win) burst(14);
    paintScore();
    var msg = win ? "✓ Richtig in " + tries + (tries === 1 ? " Versuch" : " Versuchen") + "! +" + pts : "Gesucht war: <b>" + esc(w.en) + "</b>";
    var m = $("#wgMsg"); if (m) m.innerHTML = '<span class="' + (win ? "good" : "bad") + '">' + msg + '</span> · ' + esc(w.en) + ' = ' + esc(w.de);
    $$(".wg-acts").forEach(function (a, ix) { a.innerHTML = ix ? "" : '<button class="wg-btn" data-g="say">🔊 Anhören</button><button class="wg-btn" data-g="next">' + (G.i + 1 >= G.words.length ? "Fertig ▶" : "Weiter ▶") + '</button>'; });
    say(w.raw);
  }

  /* ================= Rette Eisi ================= */
  function eisRound() {
    var w = G.words[G.i];
    G.eis = { guessed: {}, wrong: 0, over: false, hinted: false };
    el.innerHTML = top("Freezy") + dots() +
      '<div class="wg-body"><div class="wg-hint">' + esc(w.de) + '<small>Wort ' + (G.i + 1) + ' von ' + G.words.length + '</small></div>' +
      '<div class="eis-stage"><div class="eis-bear" id="eisBear">🐻‍❄️</div><div class="eis-ice" id="eisIce"></div></div>' +
      '<div class="eis-word" id="eisWord"></div><div class="wg-msg" id="wgMsg"></div>' + keysHtml({}) +
      '<div class="wg-acts"><button class="wg-btn ghost" data-g="hint">💡 Buchstabe aufdecken (−1 Eis)</button><button class="wg-btn ghost" data-g="giveup">Aufgeben</button></div></div>';
    eisPaint();
  }
  function eisPaint(reveal) {
    var e = G.eis, w = G.words[G.i], i, h = "";
    for (i = 0; i < w.en.length; i++) { var ch = w.en[i], show = e.guessed[ch] || reveal; h += '<span class="eis-l' + (reveal && !e.guessed[ch] ? " miss" : "") + '">' + (show ? ch.toUpperCase() : "") + '</span>'; }
    $("#eisWord").innerHTML = h;
    var ice = ""; for (i = 0; i < 6; i++) ice += '<span class="' + (i < 6 - e.wrong ? "" : "melt") + '">' + (i < 6 - e.wrong ? "🧊" : "💧") + '</span>';
    $("#eisIce").innerHTML = ice;
    var b = $("#eisBear"); if (b) b.textContent = e.wrong >= 6 ? "🌊" : e.wrong >= 4 ? "😰" : "🐻‍❄️";
  }
  function eisType(k) {
    var e = G.eis; if (!e || e.over || !/^[A-Z]$/.test(k)) return;
    var ch = k.toLowerCase(), w = G.words[G.i]; if (e.guessed[ch] !== undefined) return;
    var inWord = w.en.indexOf(ch) >= 0;
    e.guessed[ch] = inWord; setKey(k, inWord ? "g" : "n");
    if (!inWord) { e.wrong++; G.wrong++; snd(false); } else snd(true);
    eisPaint();
    var all = w.en.split("").every(function (c) { return e.guessed[c]; });
    if (all) return eisEnd(true);
    if (e.wrong >= 6) eisEnd(false);
  }
  function eisEnd(win) {
    var e = G.eis, w = G.words[G.i]; e.over = true;
    var pts = win ? Math.max(20, 100 - 12 * e.wrong - (e.hinted ? 10 : 0)) : 0;
    G.score += pts; G.res[G.i] = win; G.items++; if (win) G.correct++;
    G.streak = win ? G.streak + 1 : 0; G.maxStreak = Math.max(G.maxStreak, G.streak);
    try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(w.id, win ? (e.wrong <= 1 && !e.hinted ? 2 : 1) : 0, win && e.hinted ? { hint: true } : undefined); } catch (x) {}
    snd(win); if (win) burst(14); paintScore(); eisPaint(!win);
    var m = $("#wgMsg"); if (m) m.innerHTML = win ? '<span class="good">✓ Icy ist gerettet! +' + pts + '</span> · ' + esc(w.en) + ' = ' + esc(w.de) : '<span class="bad">Icy ist ins Wasser gefallen.</span> Gesucht war: <b>' + esc(w.en) + '</b>';
    var b = $("#eisBear"); if (b) b.textContent = win ? "🥳" : "🌊";
    var acts = $(".wg-acts"); if (acts) acts.innerHTML = '<button class="wg-btn" data-g="say">🔊 Anhören</button><button class="wg-btn" data-g="next">' + (G.i + 1 >= G.words.length ? "Fertig ▶" : "Weiter ▶") + '</button>';
    say(w.raw);
  }

  /* ================= Wort-Kreuz ================= */
  var DIRS = [[0, 1], [1, 0]];   // 0 = waagerecht, 1 = senkrecht
  function canPlace(map, dirAt, word, r, c, dir) {
    var dr = DIRS[dir][0], dc = DIRS[dir][1], i, cross = 0;
    if (map[(r - dr) + "," + (c - dc)] || map[(r + dr * word.length) + "," + (c + dc * word.length)]) return -1;
    for (i = 0; i < word.length; i++) {
      var rr = r + dr * i, cc = c + dc * i, k = rr + "," + cc, ex = map[k];
      if (ex) { if (ex !== word[i] || dirAt[k] === dir) return -1; cross++; }
      else if (map[(rr + dc) + "," + (cc + dr)] || map[(rr - dc) + "," + (cc - dr)]) return -1;   // keine Nachbarn seitlich
    }
    return cross;
  }
  function layout(cands, target, maxDim) {
    var bestL = null, att, i;
    for (att = 0; att < 80; att++) {
      var ws = shufS(cands, "a").map(function (c) { return { c: c, k: c.en.length + (rr("a") - .5) * 3 }; }).sort(function (a, b) { return b.k - a.k; }).map(function (x) { return x.c; }), map = {}, dirAt = {}, placed = [];   // Rauschen vorab, damit die Reihenfolge in jedem Browser gleich ausfällt
      var first = ws[0], bnd = { r0: 0, r1: 0, c0: 0, c1: first.en.length - 1 }; for (i = 0; i < first.en.length; i++) { map["0," + i] = first.en[i]; dirAt["0," + i] = 0; }
      placed.push({ w: first, r: 0, c: 0, dir: 0 });
      ws.slice(1).forEach(function (w) {
        if (placed.length >= target) return;
        var opts = [];
        placed.forEach(function (p) {
          for (var a = 0; a < p.w.en.length; a++) for (var b = 0; b < w.en.length; b++) {
            if (p.w.en[a] !== w.en[b]) continue;
            var dir = 1 - p.dir, r = p.r + DIRS[p.dir][0] * a, c = p.c + DIRS[p.dir][1] * a;
            var sr = r - DIRS[dir][0] * b, sc = c - DIRS[dir][1] * b;
            var er = sr + DIRS[dir][0] * (w.en.length - 1), ec = sc + DIRS[dir][1] * (w.en.length - 1);
            if (Math.max(bnd.r1, er) - Math.min(bnd.r0, sr) + 1 > maxDim || Math.max(bnd.c1, ec) - Math.min(bnd.c0, sc) + 1 > maxDim) continue;   // Raster soll nicht größer werden als aufs Handy passt
            if (canPlace(map, dirAt, w.en, sr, sc, dir) >= 1) opts.push({ r: sr, c: sc, dir: dir, er: er, ec: ec });
          }
        });
        if (!opts.length) return;
        var pick = opts[Math.floor(rr("a") * opts.length)];
        for (var j = 0; j < w.en.length; j++) { var kk = (pick.r + DIRS[pick.dir][0] * j) + "," + (pick.c + DIRS[pick.dir][1] * j); map[kk] = w.en[j]; dirAt[kk] = dirAt[kk] === undefined ? pick.dir : dirAt[kk]; }
        bnd.r0 = Math.min(bnd.r0, pick.r); bnd.c0 = Math.min(bnd.c0, pick.c); bnd.r1 = Math.max(bnd.r1, pick.er); bnd.c1 = Math.max(bnd.c1, pick.ec);
        placed.push({ w: w, r: pick.r, c: pick.c, dir: pick.dir });
      });
      var minR = 1e9, minC = 1e9, maxR = -1e9, maxC = -1e9;
      placed.forEach(function (p) { var er = p.r + DIRS[p.dir][0] * (p.w.en.length - 1), ec = p.c + DIRS[p.dir][1] * (p.w.en.length - 1); minR = Math.min(minR, p.r); minC = Math.min(minC, p.c); maxR = Math.max(maxR, er); maxC = Math.max(maxC, ec); });
      var rows = maxR - minR + 1, cols = maxC - minC + 1;
      if (rows > maxDim || cols > maxDim) continue;
      var score = placed.length * 100 - rows * cols;
      if (!bestL || score > bestL.score) bestL = { score: score, placed: placed, rows: rows, cols: cols, minR: minR, minC: minC };
      if (placed.length >= target && rows * cols <= 60) break;
    }
    return bestL;
  }
  function kreuzStart() {
    var cands = G.words, L = layout(cands, 8, 9), tries = 0;
    while ((!L || L.placed.length < 5) && tries++ < 6) { cands = pickWords(16, 3, 8, G.opts && (G.opts.units || G.opts.unit)); var L2 = layout(cands, 8, 9); if (L2 && (!L || L2.placed.length > L.placed.length)) L = L2; }
    if (!L || L.placed.length < 3) { close(); return toast("Das Rätsel ließ sich nicht bauen. Versuch es gleich noch einmal."); }
    var cells = {}, words = [], num = 0;
    L.placed.forEach(function (p) { p.r -= L.minR; p.c -= L.minC; });
    var starts = L.placed.slice().sort(function (a, b) { return (a.r - b.r) || (a.c - b.c) || (a.dir - b.dir); }), numAt = {};
    starts.forEach(function (p) { var k = p.r + "," + p.c; if (!numAt[k]) numAt[k] = ++num; p.n = numAt[k]; });
    L.placed.forEach(function (p) {
      var ks = [];
      for (var i = 0; i < p.w.en.length; i++) { var k = (p.r + DIRS[p.dir][0] * i) + "," + (p.c + DIRS[p.dir][1] * i); ks.push(k); if (!cells[k]) cells[k] = { r: p.r + DIRS[p.dir][0] * i, c: p.c + DIRS[p.dir][1] * i, ch: p.w.en[i], ent: "", ws: [] }; cells[k].ws.push(words.length); }
      words.push({ w: p.w, dir: p.dir, n: p.n, keys: ks, done: false, r: p.r, c: p.c });
    });
    G.words = words.map(function (x) { return x.w; }); G.res = []; G.i = 0;
    G.kr = { rows: L.rows, cols: L.cols, cells: cells, words: words, sel: { wi: 0, k: words[0].keys[0] }, checks: 0, hinted: {}, over: false, numAt: numAt };
    kreuzDraw();
  }
  function kreuzDraw() {
    var K = G.kr, size = Math.max(26, Math.min(42, Math.floor((Math.min(global.innerWidth, 520) - 28) / K.cols)));
    var h = top("Xing") +
      '<div class="wg-body"><div class="kr-clue" id="krClue"></div>' +
      '<div class="kr-grid" id="krGrid" style="grid-template-columns:repeat(' + K.cols + ',' + size + 'px);grid-template-rows:repeat(' + K.rows + ',' + size + 'px);--cs:' + size + 'px">';
    var r, c;
    for (r = 0; r < K.rows; r++) for (c = 0; c < K.cols; c++) {
      var k = r + "," + c, cell = K.cells[k];
      h += cell ? '<div class="kc" data-g="cell" data-k="' + k + '">' + (K.numAt[k] ? '<i>' + K.numAt[k] + '</i>' : "") + '<b></b></div>' : '<div class="kc x"></div>';
    }
    /* Tastatur, Tipp und Prüfen liegen als Leiste unten über dem Spiel; sie erscheint beim Antippen eines Felds oder einer Zeile/Spalte */
    h += '</div><div class="kr-list" id="krList"></div><p class="small kr-tip" id="krTip">Tippe auf ein Feld oder einen Hinweis, dann erscheint die Tastatur.</p></div>' +
      '<div class="kr-pad" id="krPad" hidden><button class="kr-padx" data-g="krclose" aria-label="Tastatur ausblenden">⌄</button>' + keysHtml({ back: true }) +
      '<div class="wg-acts"><button class="wg-btn ghost" data-g="hint">💡 Tipp (−8)</button><button class="wg-btn" data-g="check">✓ Prüfen</button></div></div>';
    el.classList.remove("kr-open"); el.innerHTML = h; kreuzPaint();
  }
  function krPad(show) {
    var p = $("#krPad"); if (!p) return;
    p.hidden = !show; el.classList.toggle("kr-open", !!show);
    var tip = $("#krTip"); if (tip) tip.hidden = !!show;
    if (show) { el.style.setProperty("--krpad", p.offsetHeight + "px"); var c = $(".kc.cur"); if (c && c.scrollIntoView) c.scrollIntoView({ block: "nearest" }); }
  }
  function kreuzPaint() {
    var K = G.kr, sel = K.words[K.sel.wi];
    Object.keys(K.cells).forEach(function (k) {
      var cell = K.cells[k], d = $("[data-k='" + k + "']"); if (!d) return;
      d.querySelector("b").textContent = cell.ent.toUpperCase();
      d.className = "kc" + (sel.keys.indexOf(k) >= 0 ? " inw" : "") + (K.sel.k === k ? " cur" : "") + (cell.bad ? " bad" : "") + (cell.ok ? " ok" : "") + (K.hinted[k] ? " hn" : "");
    });
    var cl = $("#krClue"); if (cl) cl.innerHTML = '<b>' + sel.n + (sel.dir ? " ↓" : " →") + '</b> ' + esc(sel.w.de) + ' <small>(' + sel.w.en.length + ')</small>';
    var lst = $("#krList"); if (lst) {
      lst.innerHTML = [0, 1].map(function (dir) {
        var items = K.words.map(function (x, i) { return { x: x, i: i }; }).filter(function (o) { return o.x.dir === dir; }).sort(function (a, b) { return a.x.n - b.x.n; });
        return items.length ? '<div class="kr-col"><div class="kr-h">' + (dir ? "Senkrecht ↓" : "Waagerecht →") + '</div>' + items.map(function (o) {
          return '<button class="kr-it' + (o.i === K.sel.wi ? " on" : "") + (o.x.done ? " done" : "") + '" data-g="word" data-wi="' + o.i + '"><b>' + o.x.n + '</b> ' + esc(o.x.w.de) + '</button>'; }).join("") + '</div>' : "";
      }).join("");
    }
    if (el.classList.contains("kr-open")) { var cc = $(".kc.cur"); if (cc && cc.scrollIntoView) cc.scrollIntoView({ block: "nearest" }); }   // das aktive Feld bleibt über der Tastatur sichtbar
  }
  function kreuzSelect(k) {
    var K = G.kr, cell = K.cells[k]; if (!cell) return;
    var cur = K.words[K.sel.wi];
    if (K.sel.k === k && cell.ws.length > 1) { K.sel.wi = cell.ws[0] === K.sel.wi ? cell.ws[1] : cell.ws[0]; }
    else if (cell.ws.indexOf(K.sel.wi) < 0) K.sel.wi = cell.ws[0];
    K.sel.k = k; kreuzPaint();
  }
  function kreuzType(kk) {
    var K = G.kr; if (K.over) return;
    var cell = K.cells[K.sel.k], w = K.words[K.sel.wi], idx = w.keys.indexOf(K.sel.k);
    if (kk === "BACK") {
      if (!cell.ent && idx > 0) { K.sel.k = w.keys[idx - 1]; cell = K.cells[K.sel.k]; }
      if (!K.hinted[K.sel.k]) cell.ent = "";
      cell.bad = false; return kreuzPaint();
    }
    if (!/^[A-Z]$/.test(kk) || K.hinted[K.sel.k]) { if (/^[A-Z]$/.test(kk) && idx < w.keys.length - 1) { K.sel.k = w.keys[idx + 1]; kreuzPaint(); } return; }
    cell.ent = kk.toLowerCase(); cell.bad = false;
    if (idx < w.keys.length - 1) K.sel.k = w.keys[idx + 1];
    kreuzCheckWords(false); kreuzPaint(); kreuzWin();
  }
  function kreuzCheckWords(mark) {
    var K = G.kr;
    K.words.forEach(function (w) {
      var ok = w.keys.every(function (k) { return K.cells[k].ent === K.cells[k].ch; });
      if (ok && !w.done) { w.done = true; w.keys.forEach(function (k) { K.cells[k].ok = true; }); try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; if (!w.graded) { w.graded = 1; var anyHint = w.keys.some(function (k) { return K.hinted[k]; }); S.grade(w.w.id, anyHint ? 1 : 2, anyHint ? { hint: true } : undefined); G.items++; G.correct++; G.score += anyHint ? 12 : 20; G.res.push(true); paintScore(); snd(true); } } catch (e) {} }
    });
    if (mark) {
      var wrong = 0;
      Object.keys(K.cells).forEach(function (k) { var c = K.cells[k]; if (c.ent && c.ent !== c.ch && !K.hinted[k]) { c.bad = true; wrong++; } });
      K.checks++; if (wrong) { G.wrong += wrong; G.score = Math.max(0, G.score - 3); paintScore(); snd(false); } else toast(K.words.every(function (w) { return w.done; }) ? "Alles richtig!" : "Bisher alles richtig. Weiter so!");
    }
  }
  function kreuzWin() {
    var K = G.kr; if (K.words.every(function (w) { return w.done; })) { K.over = true; G.score += 30; burst(18); setTimeout(function () { finish("done"); }, 900); }
  }
  function kreuzHint() {
    var K = G.kr, cell = K.cells[K.sel.k]; if (K.over || !cell || cell.ent === cell.ch) return;
    cell.ent = cell.ch; K.hinted[K.sel.k] = 1; cell.bad = false; G.hints++; G.score = Math.max(0, G.score - 8); paintScore();
    var w = K.words[K.sel.wi], idx = w.keys.indexOf(K.sel.k); if (idx < w.keys.length - 1) K.sel.k = w.keys[idx + 1];
    kreuzCheckWords(false); kreuzPaint(); kreuzWin();
  }


  /* ================= Blast (Wörter-Shooter) ================= */
  function blastStart(rs) {
    var deck = rs ? rs.words : pickWords(60, 2, 26, G.opts && (G.opts.units || G.opts.unit), true);
    G.words = deck; G.res = rs ? G.res : [];
    el.innerHTML = top("Blast") +
      '<div class="bl-hud"><span id="blLives"></span><span id="blLevel"></span><span id="blCombo"></span></div>' +
      '<div class="bl-prompt" id="blP"><small>Schieß das englische Wort ab</small><b id="blT"></b></div>' +
      '<div class="bl-field" id="blF"><div class="bl-ship" id="blS">🚀</div><div class="bl-flash" id="blFl"></div></div>' +
      '<div class="bl-ctl"><button type="button" id="blL" aria-label="Nach links">◀</button><button type="button" id="blR" aria-label="Nach rechts">▶</button></div>';
    var F = $("#blF");
    G.sh = { px: 0, dir: 0, keys: {}, lives: 3, level: 1, hits: 0, queue: [], target: null, foes: [], freeze: 0, lastSpawn: 0, nextOrb: 9, t: 0, last: 0, id: 0, w: 0, h: 0, over: false };
    G.sh.w = F.clientWidth; G.sh.h = F.clientHeight; G.sh.px = G.sh.w / 2; blShipPos();
    if (rs && rs.sh) Object.keys(rs.sh).forEach(function (k) { G.sh[k] = rs.sh[k]; });
    [["blL", -1], ["blR", 1]].forEach(function (b) {   // Raumschiff steuern: Knopf gedrückt halten (oder Pfeiltasten / A und D)
      var btn = $("#" + b[0]), on = function (e) { e.preventDefault(); if (G && G.sh) G.sh.dir = b[1]; }, off = function () { if (G && G.sh && G.sh.dir === b[1]) G.sh.dir = 0; };
      btn.addEventListener("pointerdown", on); btn.addEventListener("pointerup", off); btn.addEventListener("pointerleave", off); btn.addEventListener("pointercancel", off);
    });
    if (!blKeys) { blKeys = true; document.addEventListener("keydown", function (e) { blKey(e, 1); }); document.addEventListener("keyup", function (e) { blKey(e, 0); }); }
    F.addEventListener("pointerdown", function (e) { if (!G || !G.sh || G.sh.over) return; var f = e.target.closest(".foe"); if (!f) return; e.preventDefault(); blShoot(+f.getAttribute("data-fid"), e.clientX, e.clientY); });
    blNextTarget(); blHud();
    G.sh.last = performance.now(); G.sh.raf = requestAnimationFrame(blLoop);
  }
  var blKeys = false;
  function blKey(e, down) {
    if (!G || (G.id !== "blast" && G.id !== "blast3d") || !G.sh || G.sh.over) return;
    var k = e.key, d = k === "ArrowLeft" || k === "a" || k === "A" ? -1 : k === "ArrowRight" || k === "d" || k === "D" ? 1 : 0; if (!d) return;
    e.preventDefault();
    if (G.id === "blast3d") { if (down && !e.repeat) b3Hop(d); return; }   // Blast 3D: pro Tastendruck eine Spur
    G.sh.keys[d] = down; G.sh.dir = G.sh.keys[1] && !G.sh.keys[-1] ? 1 : G.sh.keys[-1] && !G.sh.keys[1] ? -1 : 0;
  }
  function blShipPos() {   // das 🚀-Emoji zeigt von Haus aus schräg nach rechts oben (45°): zurückdrehen, damit es nach oben schaut; beim Steuern leicht in die Fahrtrichtung kippen
    var s = $("#blS"); if (!s || !G || !G.sh) return; s.style.left = G.sh.px + "px";
    var tilt = (G.sh.dir || 0) * 14; if (s._tilt !== tilt) { s._tilt = tilt; s.style.transform = "rotate(" + (tilt - 45) + "deg)"; }
  }
  function blHud() {
    var sh = G.sh, l = "", i; for (i = 0; i < Math.max(3, sh.lives); i++) l += '<i class="' + (i < sh.lives ? "" : "off") + '">♥</i>';
    $("#blLives").innerHTML = l; $("#blLevel").textContent = "Level " + sh.level;
    var hard = G.streak > 10;   // mehr als 10 Treffer in Folge: Hardcore (schneller, mehr Wörter, wackelnde Bahnen), endet mit dem ersten Fehler
    if (hard !== !!sh.hard) { sh.hard = hard; blFlash(hard ? "🔥 Hardcore!" : "Hardcore vorbei", hard ? "combo" : "bad"); }
    var c = $("#blCombo"); if (c) c.textContent = G.streak >= 3 ? "×" + Math.min(3, 1 + G.streak * 0.1).toFixed(1) + " Serie " + G.streak + (hard ? " 🔥" : "") : "";
  }
  function blFlash(t, cls) { var f = $("#blFl"); if (!f) return; f.textContent = t; f.className = "bl-flash show " + (cls || ""); clearTimeout(f._t); f._t = setTimeout(function () { f.className = "bl-flash"; }, 1100); }
  function blNextTarget() {
    var sh = G.sh; if (!sh.queue.length) sh.queue = shufS(G.words, "q");
    sh.target = sh.queue.shift(); $("#blT").textContent = sh.target.de;
    var P = $("#blP"); P.classList.remove("pop"); void P.offsetWidth; P.classList.add("pop");
  }
  /* Wörter in Blast sehen nicht alle gleich aus: zufällige Größe; Wortgruppen erscheinen zufällig als
     untereinander gestapelt (ein Wort pro Zeile), schmal umgebrochen, einzeilig kleiner oder groß umgebrochen.
     Zu breite Einzeiler werden so weit verkleinert, dass sie ins Feld passen. */
  function blFit(d) {
    var base = parseFloat(getComputedStyle(d).fontSize), t = d.textContent, n = t.length, multi = /\s/.test(t.trim()), maxW = G.sh.w * 0.92, r = Math.random(), f = 0.75 + Math.random() * 0.75;
    if (!base) return;
    var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };   // Form und Schrift je Wort anders: Ecken, Neigung, Strichstärke, Abstand, Innenabstand
    d.style.borderRadius = pick(["6px", "14px", "22px", "999px", "4px 18px", "18px 4px", "28px 8px 28px 8px"]);
    var a = Math.random() < 0.35 ? 0 : (Math.random() - 0.5) * 24;   // meist leicht schief (bis 12°), nie hochkant
    d._rot = a; d._spin = Math.random() < 0.3 ? 6 + Math.random() * 8 : 0;   // manche wiegen langsam hin und her (±6 bis ±14°)
    d.style.fontWeight = pick([600, 700, 800, 900]);
    d.style.letterSpacing = pick(["-0.02em", "0", "0.03em", "0.06em"]);
    d.style.padding = pick(["6px 10px", "8px 14px", "10px 18px", "12px 12px", "5px 16px"]);
    if (n > 12) f = Math.min(f, n <= 18 ? 1.05 : 0.9);
    if (multi) {
      if (r < 0.3) { d.style.width = "min-content"; if (n > 22) f = Math.min(f, 0.95); }   // alle Wörter untereinander
      else if (r < 0.55) { d.style.maxWidth = Math.round(38 + Math.random() * 22) + "%"; }   // schmal umbrechen
      else if (r < 0.8) { d.style.whiteSpace = "nowrap"; f = Math.min(f, n <= 18 ? 0.9 : n <= 22 ? 0.8 : 0.7); }   // eine Zeile, kleiner
      else { d.style.maxWidth = "46%"; f = n <= 22 ? Math.max(f, 1.1) : f; }   // groß, mehrzeilig
    } else if (n > 12) f = Math.min(f, 0.85);
    d.style.fontSize = (Math.round(base * f * 10) / 10) + "px";
    if (d.offsetWidth > maxW) { d.style.fontSize = (Math.floor(base * f * maxW / d.offsetWidth * 10) / 10) + "px"; }
  }
  function blSpawn(w, kind) {
    var sh = G.sh, F = $("#blF"), d = document.createElement("div"), id = ++sh.id;
    d.className = "foe" + (kind ? " orb" : ""); d.setAttribute("data-fid", id); d.textContent = kind ? (kind === "freeze" ? "❄️" : "💣") : w.raw;
    d.style.setProperty("--h", kind ? (kind === "freeze" ? 195 : 20) : Math.floor(Math.random() * 360));
    F.appendChild(d); if (!kind) blFit(d);
    var fw = d.offsetWidth, x = 10 + Math.random() * Math.max(1, sh.w - fw - 20);
    d.style.transform = "rotate(" + (d._rot || 0) + "deg)"; var rb = d.getBoundingClientRect(), o = { rot: d._rot || 0, spin: d._spin || 0, cw: d._spin ? rb.width + rb.height * 0.5 : rb.width, ch: d._spin ? rb.height + rb.width * 0.45 : rb.height, sp: kind ? 1 : 0.8 + Math.random() * 0.3, id: id, el: d, w: w, kind: kind || null, x: x, y: -44, fw: fw, fh: d.offsetHeight, ph: Math.random() * 6 };
    d.style.transform = "translate3d(" + x + "px," + o.y + "px,0) rotate(" + o.rot + "deg)"; sh.foes.push(o); return o;
  }
  function blBoom(o, bad) {
    o.dead = true; var r = o.el.getBoundingClientRect();
    o.el.classList.add("boom"); if (bad) o.el.classList.add("bad"); setTimeout(function () { if (o.el.parentNode) o.el.parentNode.removeChild(o.el); }, 280);
    try { global.VTC.burst(bad ? "stars" : S.state.profile.fx, r.left + r.width / 2, r.top + r.height / 2, bad ? 6 : 12, .9); } catch (e) {}
  }
  function blLaser(px, py) {
    var F = $("#blF"), fr = F.getBoundingClientRect(), sx = G.sh.px, sy = fr.height - 24, tx = px - fr.left, ty = py - fr.top, dx = tx - sx, dy = ty - sy;
    var L = document.createElement("div"); L.className = "bl-laser"; L.style.cssText = "left:" + sx + "px;top:" + sy + "px;width:" + Math.sqrt(dx * dx + dy * dy) + "px;transform:rotate(" + Math.atan2(dy, dx) + "rad)";
    F.appendChild(L); setTimeout(function () { if (L.parentNode) L.parentNode.removeChild(L); }, 130);
  }
  function blLose(why, askedWord) {
    var sh = G.sh; sh.lives--; G.wrong++; G.streak = 0; snd(false);
    try { if (navigator.vibrate) navigator.vibrate(40); } catch (e) {}
    var F = $("#blF"); F.classList.remove("hurt"); void F.offsetWidth; F.classList.add("hurt");
    if (askedWord) { try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(askedWord.id, 0); } catch (e) {} }
    blHud(); paintScore();
    if (sh.lives <= 0) { sh.over = true; cancelAnimationFrame(sh.raf); setTimeout(function () { if (G && (G.id === "blast" || G.id === "blast3d")) finish("dead"); }, 700); }
  }
  function blShoot(fid, px, py) {
    var sh = G.sh, o = sh.foes.filter(function (f) { return f.id === fid && !f.dead; })[0]; if (!o) return;
    blLaser(px, py);
    if (o.kind === "freeze") { sh.freeze = 5; blBoom(o); blFlash("❄️ Alles langsamer!", "good"); snd(true); return; }
    if (o.kind === "bomb") { sh.foes.forEach(function (f) { if (!f.dead && !f.kind && f.w.id !== sh.target.id) { blBoom(f, true); } }); blBoom(o); blFlash("💥 Falsche Wörter weg!", "good"); snd(true); return; }
    if (o.w.id === sh.target.id) {
      var t = sh.target; blBoom(o);
      G.items++; G.correct++; G.streak++; G.maxStreak = Math.max(G.maxStreak, G.streak); sh.hits++;
      var pts = Math.round((10 + sh.level * 2) * Math.min(3, 1 + G.streak * 0.1)); G.score += pts;
      try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(t.id, 1); } catch (e) {}
      snd(true); blFlash("+" + pts, G.streak >= 5 ? "combo" : "good");
      if (sh.hits % 5 === 0) { sh.level++; blFlash("Level " + sh.level + " · schneller!", "combo"); }
      if (sh.hits % 10 === 0 && sh.lives < 5) { sh.lives++; blFlash("♥ Extra-Herz!", "combo"); }
      blNextTarget(); blHud(); paintScore();
    } else {
      blBoom(o, true); blFlash("Falsch: " + o.w.raw + " = " + o.w.de, "bad"); G.items++; blLose("falsch", sh.target);
    }
  }
  function blLoop(now) {
    if (!G || !G.sh || G.sh.over) return;
    if (G.sh.paused) { G.sh.raf = requestAnimationFrame(blLoop); return; }
    var sh = G.sh, dt = Math.min(0.05, (now - sh.last) / 1000); sh.last = now; sh.t += dt;
    if (sh.freeze > 0) sh.freeze -= dt;
    var F = $("#blF"); F.classList.toggle("frozen", sh.freeze > 0);
    var v = Math.min(190, 30 * Math.pow(1.12, sh.level - 1)) * (sh.freeze > 0 ? 0.2 : 1) * (sh.hard ? 1.3 : 1)   /* alle 5 Treffer ein Level: ca. 12 % schneller */, bottom = sh.h - 54;
    if (sh.dir) sh.px = Math.max(22, Math.min(sh.w - 22, sh.px + sh.dir * 300 * dt));
    blShipPos();
    var live = sh.foes.filter(function (o) { return !o.dead; });
    live.forEach(function (o) {
      var pad = Math.max(0, ((o.cw || o.fw) - o.fw) / 2) + 2;
      o.ox = Math.max(pad, Math.min(sh.w - o.fw - pad, o.x + Math.sin(sh.t * (sh.hard ? 2.2 : 1.3) + o.ph) * (sh.hard ? 28 : 6)));   // Wort bleibt komplett im Feld
      o.y += v * dt * (o.sp || 1);
    });
    live.slice().sort(function (a, b) { return b.y - a.y; }).forEach(function (u, i, arr) {   // Wörter überlappen nicht: ein Wort wartet hinter dem tieferen, das ihm im Weg ist
      for (var j = 0; j < i; j++) {
        var l = arr[j], hu = u.ch || u.fh || 34, hl = l.ch || l.fh || 34;
        if (Math.abs((u.ox + u.fw / 2) - (l.ox + l.fw / 2)) < ((u.cw || u.fw) + (l.cw || l.fw)) / 2 + 4 && u.y + hu + 6 > l.y && u.y < l.y + hl) u.y = Math.min(u.y, l.y - hu - 6);
      }
    });
    sh.foes.forEach(function (o) {
      if (o.dead) return;
      var ox = o.ox;
      o.el.style.transform = "translate3d(" + ox + "px," + o.y + "px,0) rotate(" + (o.rot + (o.spin ? o.spin * Math.sin(sh.t * 0.7 + o.ph) : 0)) + "deg)";   /* Drehung im transform, nicht als eigene rotate-Eigenschaft: sonst würde die Verschiebung mitgedreht und die Wörter drifteten zur Seite */
      var cx = ox + o.fw / 2, cy = o.y + (o.fh || 34) / 2, hw = (o.cw || o.fw) / 2, hh = (o.ch || o.fh || 34) / 2;   // Berührung mit dem (gedrehten) Feld des Wortes
      if (!o.kind && cy + hh > sh.h - 46 && cy - hh < sh.h - 8 && Math.abs(cx - sh.px) < hw + 18) {   // Raumschiff berührt ein Wort: ein Herz weg
        var ct = sh.target && o.w.id === sh.target.id; blBoom(o, true);
        if (ct) { var t0 = sh.target; blFlash("Getroffen: " + t0.en + " = " + t0.de, "bad"); G.items++; blNextTarget(); blLose("berührt", t0); }
        else { blFlash("Autsch! Ausweichen!", "bad"); blLose("berührt"); }
        return;
      }
      if (o.y > bottom) {
        o.dead = true; if (o.el.parentNode) o.el.parentNode.removeChild(o.el);
        if (!o.kind && sh.target && o.w.id === sh.target.id) { var t = sh.target; blFlash("Verpasst: " + t.en + " = " + t.de, "bad"); G.items++; blNextTarget(); blLose("verpasst", t); }
      }
    });
    sh.foes = sh.foes.filter(function (o) { return !o.dead; });
    var want = 4 + Math.min(3, Math.floor(sh.level / 2)) + (sh.hard ? 2 : 0), plain = sh.foes.filter(function (o) { return !o.kind; });
    if (sh.t - sh.lastSpawn > Math.max(0.5, 1.3 - sh.level * 0.05) * (sh.hard ? 0.7 : 1) && plain.length < want) {
      sh.lastSpawn = sh.t;
      var hasT = plain.some(function (o) { return o.w.id === sh.target.id; }), w;
      if (!hasT) w = sh.target; else { var pool = G.words.filter(function (x) { return x.id !== sh.target.id && x.en !== sh.target.en && !plain.some(function (o) { return o.w.id === x.id; }); }); w = pool[Math.floor(rr("q") * pool.length)]; }
      if (w) blSpawn(w);
    }
    if (sh.t > sh.nextOrb) { sh.nextOrb = sh.t + 12 + rr("o") * 6; blSpawn(null, rr("o") < .5 ? "freeze" : "bomb"); }
    sh.raf = requestAnimationFrame(blLoop);
  }



  /* ================= Blast 3D (Ausweichen) ================= */
  /* Perspektive: Tiefe d von 1 (Horizont, ganz oben) bis 0 (Ebene des Raumschiffs). Maßstab s = 1 / (1 + 3 d), Darstellung 1,25 s; Bildschirm-y wächst mit s, x = Mitte + Spur * Spurbreite * s. */
  var B3LANES = [-1, 0, 1];
  function b3Start(rs) {
    G.words = rs ? rs.words : pickWords(60, 2, 16, G.opts && (G.opts.units || G.opts.unit), true); G.res = rs ? G.res : [];
    el.innerHTML = top("Blast 3D") +
      '<div class="bl-hud"><span id="blLives"></span><span id="blLevel"></span><span id="blCombo"></span></div>' +
      '<div class="bl-field b3" id="blF"><svg class="b3-grid" viewBox="0 0 100 100" preserveAspectRatio="none"><g stroke="rgba(120,200,255,.28)" stroke-width=".35" fill="none"><path d="M0 8H100"/>' +
      [-1.5, -0.5, 0.5, 1.5].map(function (k) { return '<path d="M50 8L' + (50 + k * 32) + ' 100"/>'; }).join("") + '</g></svg>' +
      '<div class="bl-ship" id="blS">🚀</div><div class="bl-flash" id="blFl"></div></div>' +
      '<div class="bl-prompt" id="blP" style="margin:6px 14px 0"><small id="b3Sub">Flieg in die richtige Spur</small><b id="blT"></b><div class="b3-next" id="b3Next"></div></div>' +   // das gesuchte Wort steht unten, direkt über den Tasten
      '<div class="bl-ctl"><button type="button" id="blL" aria-label="Nach links">◀</button><button type="button" id="blR" aria-label="Nach rechts">▶</button></div>';
    var F = $("#blF");
    G.sh = { px: 0, lx: 0, lane: 1, dir: 0, keys: {}, lives: 3, level: 1, hits: 0, queue: [], target: null, waves: [], t: 0, last: 0, w: F.clientWidth, h: F.clientHeight, over: false, T: 8.5, hard: false, hits5: 0 };
    G.sh.ls = G.sh.w * 0.31; G.sh.y0 = G.sh.h * 0.07; G.sh.yS = G.sh.h - 54;
    G.sh.px = G.sh.w / 2; blShipPos();
    if (rs && rs.sh) Object.keys(rs.sh).forEach(function (k) { G.sh[k] = rs.sh[k]; });
    [["blL", -1], ["blR", 1]].forEach(function (b) {
      $("#" + b[0]).addEventListener("pointerdown", function (e) { e.preventDefault(); b3Hop(b[1]); });   // ein Tipp = eine Spur
    });
    if (!blKeys) { blKeys = true; document.addEventListener("keydown", function (e) { blKey(e, 1); }); document.addEventListener("keyup", function (e) { blKey(e, 0); }); }
    blHud(); G.sh.last = performance.now(); G.sh.raf = requestAnimationFrame(b3Loop);
  }
  function b3Hop(d) { var sh = G && G.sh; if (!sh || sh.over || sh.paused) return; sh.lane = Math.max(0, Math.min(B3LANES.length - 1, sh.lane + d)); }
  function b3Next() {
    var sh = G.sh; if (!sh.queue.length) sh.queue = shufS(G.words, "q"); return sh.queue.shift();
  }
  function b3Fill() {   // Vorschau: die nächsten Wörter stehen schon fest (Wort und Sprache der Antwort)
    var sh = G.sh; sh.pre = sh.pre || [];
    while (sh.pre.length < 3) sh.pre.push({ t: b3Next(), deAnswer: rr("l") < 0.5 });
  }
  function b3Preview() {
    var sh = G.sh, el2 = $("#b3Next"); if (!el2) return;
    var up = sh.waves.filter(function (w) { return !w.done; }).slice(1).map(function (w) { return { t: w.t, deAnswer: w.deAnswer }; }).concat(sh.pre || []).slice(0, 2);
    var txt = up.map(function (u) { return u.deAnswer ? u.t.raw : u.t.de; }).join("   ›   ");
    if (el2._txt !== txt) { el2._txt = txt; el2.innerHTML = '<span>Danach:</span> ' + up.map(function (u) { return '<i>' + esc(u.deAnswer ? u.t.raw : u.t.de) + '</i>'; }).join(""); }
  }
  function b3Spawn() {
    var sh = G.sh, F = $("#blF"); b3Fill(); var pr = sh.pre.shift(), t = pr.t, deAnswer = pr.deAnswer;   // deAnswer: die Antworten sind deutsch, oben steht das englische Wort
    var others = shufS(G.words.filter(function (x) { return x.id !== t.id && x.en !== t.en && x.de !== t.de; }), "q").slice(0, sh.hard ? 2 : 1);
    var lanes = shufS([0, 1, 2], "l"), items = [t].concat(others).map(function (w, i) {
      var txt = deAnswer ? w.de : w.raw, d = document.createElement("div"), n = txt.length;
      d.className = "foe b3w"; d.textContent = txt; d.style.setProperty("--h", Math.floor(Math.random() * 360));
      d.style.maxWidth = Math.round(sh.ls * 0.97 / 1.25) + "px"; d.style.fontSize = Math.max(12, Math.min(26, Math.floor((sh.ls * 0.97 / 1.25 - 22) / (Math.max.apply(null, txt.split(/\s+/).map(function (x) { return x.length; })) * 0.74)))) + "px";   /* längstes Wort passt in die Spur, Wortgruppen brechen zwischen den Wörtern um */ d.style.opacity = 0;
      F.appendChild(d); return { w: w, lane: lanes[i], el: d, correct: i === 0 };
    });
    sh.waves.push({ d: 1, items: items, t: t, deAnswer: deAnswer, done: false, got: false });
  }
  function b3Prompt(wv) {
    var T = $("#blT"), sub = $("#b3Sub"); if (!T || !wv) return; T.textContent = wv.deAnswer ? wv.t.raw : wv.t.de;
    if (sub) sub.textContent = wv.deAnswer ? "Flieg in die deutsche Übersetzung" : "Flieg in die englische Übersetzung";
    var P = $("#blP"); P.classList.remove("pop"); void P.offsetWidth; P.classList.add("pop");
  }
  function b3Resolve(wv) {
    var sh = G.sh; wv.done = true;
    wv.items.forEach(function (it) {
      if (it.lane !== sh.lane) return;
      if (it.correct) {
        wv.got = true; G.items++; G.correct++; G.streak++; G.maxStreak = Math.max(G.maxStreak, G.streak); sh.hits++;
        var pts = Math.round((10 + sh.level * 2) * Math.min(3, 1 + G.streak * 0.1)); G.score += pts;
        try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(it.w.id, 1); } catch (e) {}
        snd(true); blFlash("+" + pts, G.streak >= 5 ? "combo" : "good"); blBoom3(it, false);
        if (sh.hits % 5 === 0) { sh.level++; sh.T = Math.max(2.4, sh.T * 0.92); blFlash("Level " + sh.level + " · schneller!", "combo"); }
        if (sh.hits % 10 === 0 && sh.lives < 5) { sh.lives++; blFlash("♥ Extra-Herz!", "combo"); }
        blHud(); paintScore();
      } else { blBoom3(it, true); blFlash("Autsch! " + (wv.deAnswer ? it.w.de : it.w.raw) + " ist falsch", "bad"); G.items++; blLose("falsch", wv.t); }
    });
    if (!wv.got && !sh.over) {   // richtiges Wort ausgelassen: nur die Serie reißt ab
      var hitWrong = wv.items.some(function (it) { return !it.correct && it.lane === sh.lane; });
      if (!hitWrong) { blFlash("Verpasst: " + wv.t.raw + " = " + wv.t.de, "bad"); G.items++; G.streak = 0; try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(wv.t.id, 0); } catch (e) {} blHud(); }
    }
  }
  function blBoom3(it, bad) { it.hit = true; it.el.classList.add("boom"); if (bad) it.el.classList.add("bad"); try { var r = it.el.getBoundingClientRect(); global.VTC.burst(bad ? "stars" : S.state.profile.fx, r.left + r.width / 2, r.top + r.height / 2, bad ? 6 : 12, .9); } catch (e) {} }
  function b3Loop(now) {
    if (!G || !G.sh || G.sh.over || G.id !== "blast3d") return;
    var sh = G.sh; if (sh.paused) { sh.raf = requestAnimationFrame(b3Loop); return; }
    var dt = Math.min(0.05, (now - sh.last) / 1000); sh.last = now; sh.t += dt;
    var tx = B3LANES[sh.lane], dl = tx - sh.lx; sh.lx += dl * Math.min(1, dt * 16); sh.dir = Math.abs(dl) > 0.12 ? (dl > 0 ? 1 : -1) : 0;   // springt in die Spur, kippt dabei leicht
    sh.px = sh.w / 2 + sh.lx * sh.ls; blShipPos();
    var T = sh.T * (sh.hard ? 0.85 : 1);
    sh.waves.forEach(function (wv) {
      wv.d -= dt / T;
      var s = 1 / (1 + 3 * Math.max(wv.d, -0.2)), y = sh.y0 + (sh.yS - sh.y0) * s;
      wv.items.forEach(function (it) {
        if (it.hit && wv.d < -0.02) return;
        var x = sh.w / 2 + B3LANES[it.lane] * sh.ls * s;
        it.el.style.transform = "translate(" + x + "px," + y + "px) translate(-50%,-50%) scale(" + (s * 1.25).toFixed(3) + ")"; it.el.style.zIndex = Math.round(s * 100);
        it.el.style.opacity = Math.max(0, Math.min(1, (1 - wv.d) * 14 + 0.25, wv.d < 0 ? 1 + wv.d * 6 : 1));   // erscheint sofort am Horizont, wächst beim Näherkommen
      });
      if (!wv.done && wv.d <= 0.02) b3Resolve(wv);
    });
    sh.waves = sh.waves.filter(function (wv) { if (wv.d < -0.2) { wv.items.forEach(function (it) { if (it.el.parentNode) it.el.parentNode.removeChild(it.el); }); return false; } return true; });
    var cur = sh.waves.filter(function (wv) { return !wv.done; })[0];
    if (cur && sh.promptFor !== cur) { sh.promptFor = cur; b3Prompt(cur); }
    b3Preview();
    var last = sh.waves[sh.waves.length - 1];
    if (!sh.over && (!last || last.d < 0.5)) b3Spawn();
    if (!sh.over) sh.raf = requestAnimationFrame(b3Loop);
  }

  /* ================= Letters (Buchstabensalat) ================= */
  var LDIRS = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];   // alle acht Richtungen, auch rückwärts
  function lettersBuild(words, N) {
    var grid = [], placed = [], r, c, i;
    for (r = 0; r < N; r++) { grid[r] = []; for (c = 0; c < N; c++) grid[r][c] = ""; }
    var dirPool = shufS([0, 1, 2, 3, 4, 5, 6, 7], "a");   // jedem Wort eine eigene Richtung zuweisen, damit Diagonale und Rückwärts sicher vorkommen
    words.slice().sort(function (a, b) { return b.en.length - a.en.length; }).forEach(function (w, wi) {
      var tries, cands = [], len = w.en.length;
      for (tries = 0; tries < 500; tries++) {
        var d = LDIRS[tries < 250 ? dirPool[wi % 8] : Math.floor(rr("a") * 8)], sr = Math.floor(rr("a") * N), sc = Math.floor(rr("a") * N);
        var er = sr + d[0] * (len - 1), ec = sc + d[1] * (len - 1);
        if (er < 0 || er >= N || ec < 0 || ec >= N) continue;
        var ok = true, shared = 0; for (i = 0; i < len && ok; i++) { var g = grid[sr + d[0] * i][sc + d[1] * i]; if (g) { if (g !== w.en[i]) ok = false; else shared++; } }
        if (!ok || shared >= len) continue;   // Überschneiden ist erlaubt (gleiche Buchstaben), aber das Wort darf nicht komplett in einem anderen stecken
        cands.push({ d: d, r: sr, c: sc, shared: shared });
        if (cands.length >= 40) break;
      }
      if (!cands.length) return;
      var most = Math.max.apply(null, cands.map(function (x) { return x.shared; })), top = cands.filter(function (x) { return x.shared === most; }), pick = top[Math.floor(rr("a") * top.length)];
      for (i = 0; i < len; i++) grid[pick.r + pick.d[0] * i][pick.c + pick.d[1] * i] = w.en[i];
      placed.push({ w: w, r: pick.r, c: pick.c, d: pick.d, found: false, hue: 0 });
    });
    var abc = "eeeeaaaiioonnrrsstttlldcuhmpbgfywkvxzjq";   // häufige Buchstaben öfter, damit es nach Englisch aussieht
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) if (!grid[r][c]) grid[r][c] = abc[Math.floor(rr("a") * abc.length)];
    return { grid: grid, placed: placed };
  }
  function lettersStart() {
    var N = 9, B = null, tries = 0;
    while (tries++ < 8) { B = lettersBuild(G.words.slice(0, 7), N); if (B.placed.length >= 5) break; G.words = pickWords(7, 3, 8, G.opts && (G.opts.units || G.opts.unit)); }
    if (!B || B.placed.length < 4) { close(); return toast("Das Rätsel ließ sich nicht bauen. Versuch es gleich noch einmal."); }
    B.placed.forEach(function (p, i) { p.hue = Math.round(i * 360 / B.placed.length + 20); });
    G.words = B.placed.map(function (p) { return p.w; }); G.res = [];
    G.ls = { N: N, grid: B.grid, placed: B.placed, found: 0, sel: [], start: null, drag: false, last: Date.now(), hintsAt: null, cellOf: {} };
    lettersDraw();
  }
  function lettersDraw() {
    var N = G.ls.N, B = G.ls;
    var h = top("Letters") +
      '<div class="wg-body"><div class="ls-cur" id="lsCur">&nbsp;</div>' +
      '<div class="ls-grid" id="lsGrid" style="--n:' + N + '">';
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) h += '<div class="lc" data-r="' + r + '" data-c="' + c + '">' + B.grid[r][c] + '</div>';
    h += '</div><div class="wg-msg" id="wgMsg">Wische über ein Wort. Tippe auf einen Hinweis für einen Tipp.</div><div class="ls-list" id="lsList"></div></div>';
    el.innerHTML = h; lsList(); lsEvents();
  }
  function lsList() {
    var L = G.ls; $("#lsList").innerHTML = L.placed.map(function (p, i) {
      return '<button class="ls-it' + (p.found ? " done" : "") + '" data-g="lshint" data-i="' + i + '"' + (p.found ? ' style="border-color:hsl(' + p.hue + ' 55% 50%)"' : "") + '>' + esc(p.w.de) + ' <small>(' + p.w.en.length + ')</small>' + (p.found ? ' <b>' + esc(p.w.raw) + '</b>' : "") + '</button>';
    }).join("");
  }
  function lsCell(r, c) { return $("[data-r='" + r + "'][data-c='" + c + "']"); }
  function lsPaintSel() {
    var L = G.ls; $$(".lc.sel").forEach(function (e) { e.classList.remove("sel"); });
    var txt = ""; L.sel.forEach(function (rc) { var e = lsCell(rc[0], rc[1]); if (e) e.classList.add("sel"); txt += L.grid[rc[0]][rc[1]]; });
    $("#lsCur").textContent = txt.toUpperCase() || " ";
  }
  function lsLine(a, b) {   // gerade Linie (acht Richtungen) von a zu b; rastet auf die nächste Richtung ein
    var L = G.ls, dr = b[0] - a[0], dc = b[1] - a[1];
    if (!dr && !dc) return [a];
    var k = Math.round(Math.atan2(dr, dc) / (Math.PI / 4)), ang = k * Math.PI / 4, sr = Math.round(Math.sin(ang)), sc = Math.round(Math.cos(ang));
    var len = Math.max(0, Math.round((dr * sr + dc * sc) / (sr * sr + sc * sc))), out = [];
    while (len > 0 && (a[0] + sr * len < 0 || a[0] + sr * len >= L.N || a[1] + sc * len < 0 || a[1] + sc * len >= L.N)) len--;
    for (var i = 0; i <= len; i++) out.push([a[0] + sr * i, a[1] + sc * i]);
    return out;
  }
  function lsFromPoint(e) {
    var g = $("#lsGrid"), r = g.getBoundingClientRect(), L = G.ls, c = Math.floor((e.clientX - r.left) / r.width * L.N), rr = Math.floor((e.clientY - r.top) / r.height * L.N);
    return [Math.max(0, Math.min(L.N - 1, rr)), Math.max(0, Math.min(L.N - 1, c))];
  }
  function lsEvents() {
    var g = $("#lsGrid"), L = G.ls;
    g.addEventListener("pointerdown", function (e) {
      if (!G || G.done) return; e.preventDefault(); try { g.setPointerCapture(e.pointerId); } catch (x) {}
      var p = lsFromPoint(e);
      if (L.tap && !(L.tap[0] === p[0] && L.tap[1] === p[1])) { var line = lsLine(L.tap, p); L.sel = line; L.tap = null; lsPaintSel(); return lsCheck(); }   // Tippen-Tippen: Start und Ende
      L.start = p; L.drag = true; L.moved = false; L.sel = [p]; lsPaintSel();
    });
    g.addEventListener("pointermove", function (e) {
      if (!L.drag) return; var p = lsFromPoint(e); if (p[0] !== L.start[0] || p[1] !== L.start[1]) L.moved = true;
      L.sel = lsLine(L.start, p); lsPaintSel();
    });
    function up() {
      if (!L.drag) return; L.drag = false;
      if (!L.moved) { L.tap = L.start; return; }   // einfacher Tipp: Start gemerkt, nächster Tipp ist das Ende
      L.tap = null; lsCheck();
    }
    g.addEventListener("pointerup", up); g.addEventListener("pointercancel", function () { L.drag = false; L.sel = []; lsPaintSel(); });
  }
  function lsCheck() {
    var L = G.ls, txt = L.sel.map(function (rc) { return L.grid[rc[0]][rc[1]]; }).join(""), rev = txt.split("").reverse().join(""), hit = null;
    if (txt.length >= 2) L.placed.forEach(function (p) { if (!p.found && (p.w.en === txt || p.w.en === rev)) hit = p; });
    if (!hit) {
      if (txt.length >= 2) { G.wrong++; G.score = Math.max(0, G.score - 2); paintScore(); snd(false); var m = $("#wgMsg"); if (m) m.innerHTML = '<span class="bad">Das ist keins der gesuchten Wörter.</span>'; }
      L.sel = []; L.tap = null; return lsPaintSel();
    }
    hit.found = true; L.found++;
    L.sel.forEach(function (rc) { var e = lsCell(rc[0], rc[1]); if (e) { e.style.setProperty("--fh", hit.hue); e.classList.add("f"); } });
    var quick = Math.max(0, 10 - Math.floor((Date.now() - L.last) / 3000)), pts = 20 + quick - (hit.hinted ? 8 : 0);
    L.last = Date.now(); G.score += pts; G.items++; G.correct++; G.streak++; G.maxStreak = Math.max(G.maxStreak, G.streak);
    try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(hit.w.id, 1, hit.hinted ? { hint: true } : undefined); } catch (e) {}
    snd(true); burst(10); paintScore(); L.sel = []; lsPaintSel(); lsList();
    var m = $("#wgMsg"); if (m) m.innerHTML = '<span class="good">✓ ' + esc(hit.w.raw) + ' = ' + esc(hit.w.de) + ' +' + pts + '</span> · noch ' + (L.placed.length - L.found); 
    say(hit.w.raw);
    if (L.found >= L.placed.length) { G.score += 30; paintScore(); setTimeout(function () { finish("done"); }, 1100); }
  }
  function lsHint(i) {
    var L = G.ls, p = L.placed[i]; if (!p || p.found) return;
    if (!p.hinted) { p.hinted = true; G.hints++; G.score = Math.max(0, G.score - 8); paintScore(); }
    var e = lsCell(p.r, p.c); if (e) { e.classList.add("hint"); setTimeout(function () { e.classList.remove("hint"); }, 1800); }
    var m = $("#wgMsg"); if (m) m.textContent = "Tipp: Das Wort fängt an der markierten Stelle an (" + p.w.en.length + " Buchstaben).";
  }


  /* ================= Förderband-Sortierer ================= */
  function groupsOf(list) {
    var m = {}, out = [];
    list.forEach(function (w) { var g = m[w.unit]; if (!g) { g = m[w.unit] = { unit: w.unit, title: w.ut || String(w.unit), icon: w.ui || "📦", list: [] }; out.push(g); } g.list.push(w); });
    return out;
  }
  function sorterFeasible(list) { return groupsOf(list).filter(function (g) { return g.list.length >= 3; }).length >= 2; }
  /* Drei Themen (die größten, im Duell fest nach Größe und ID), je bis zu 8 Wörter, gemischt */
  function sorterSet(list) {
    var gs = groupsOf(list).filter(function (g) { return g.list.length >= 3; });
    if (gs.length < 2) return null;
    if (DUEL) gs.sort(function (a, b) { return b.list.length - a.list.length || (String(a.unit) < String(b.unit) ? -1 : 1); });
    else { gs = S.shuffle(gs); gs.sort(function (a, b) { return (b.list.length >= 6 ? 1 : 0) - (a.list.length >= 6 ? 1 : 0); }); }
    gs = gs.slice(0, Math.min(3, gs.length));
    var out = [], cats = [];
    gs.forEach(function (g, ci) { cats.push({ title: g.title, icon: g.icon }); g.list.slice(0, 8).forEach(function (w) { w.c = ci; out.push(w); }); });
    return { words: DUEL ? shufS(out, "q") : S.shuffle(out), cats: cats };
  }
  function soStat() {
    var so = G.so, h = "", i;
    for (i = 0; i < 3; i++) h += i < so.lives ? "❤️" : "🖤";
    $("#soLives").textContent = h;
    $("#soCombo").textContent = so.combo > 1 ? "Combo ×" + so.combo : "";
    $("#soCnt").textContent = Math.min(so.q + 1, G.words.length) + " / " + G.words.length;
  }
  function soDraw() {
    var so = G.so;
    el.innerHTML = top("Förderband") + '<div class="wg-body so-body"><div class="so-stat"><span id="soLives"></span><b id="soCombo"></b><span id="soCnt"></span></div>' +
      '<div class="so-bar"><i id="soBar"></i></div>' +
      '<div class="so-belt" id="soBelt"><div class="so-card" id="soCur"></div><div class="so-card nx" id="soNx"></div></div>' +
      '<div class="wg-msg" id="wgMsg"></div>' +
      '<div class="so-crates n' + so.cats.length + '">' + so.cats.map(function (c, i) { return '<button class="so-cr c' + i + '" data-g="sort" data-c="' + i + '"><i>' + esc(c.icon) + '</i><span>' + esc(c.title) + '</span></button>'; }).join("") + '</div></div>';
    var belt = $("#soBelt"), x0 = null, y0 = null;
    belt.addEventListener("pointerdown", function (e) { x0 = e.clientX; y0 = e.clientY; });
    belt.addEventListener("pointerup", function (e) {
      if (x0 === null) return; var dx = e.clientX - x0, dy = e.clientY - y0, n = so.cats.length; x0 = null;
      if (dy > 50 && Math.abs(dy) > Math.abs(dx) && n === 3) return soSort(1);
      if (dx < -40) return soSort(0);
      if (dx > 40) return soSort(n - 1);
    });
    soShow();
  }
  function soShow() {
    var so = G.so, w = G.words[so.q], g = G, nx = G.words[so.q + 1];
    clearInterval(so.iv); so.lock = false; so.paused = false; G.i = so.q;
    soStat();
    var cur = $("#soCur"); cur.className = "so-card"; cur.innerHTML = '<b>' + esc(w.raw) + '</b><small>' + esc(w.de) + '</small>';
    var n = $("#soNx"); n.innerHTML = nx ? '<b>' + esc(nx.raw) + '</b>' : ""; n.style.visibility = nx ? "visible" : "hidden";
    $$(".so-cr").forEach(function (b) { b.classList.remove("ok", "no", "hit"); });
    var m = $("#wgMsg"); if (m) m.innerHTML = "";
    so.lim = Math.max(2800, 7000 - so.q * 110); so.left = so.lim; so.last = Date.now();
    var bar = $("#soBar"); if (bar) bar.style.width = "100%";
    so.iv = setInterval(function () {
      if (G !== g || g.done) return clearInterval(so.iv);
      var now = Date.now(), dt = now - so.last; so.last = now;
      if (so.paused || so.lock) return;
      so.left -= dt; var b = $("#soBar"); if (b) { b.style.width = Math.max(0, so.left / so.lim * 100) + "%"; b.classList.toggle("low", so.left < so.lim * .3); }
      if (so.left <= 0) soSort(-1);
    }, 80);
  }
  function soSort(c) {
    var so = G.so, g = G; if (!so || so.lock || G.done || so.paused) return;
    so.lock = true;
    var w = G.words[so.q], ok = c === w.c, left = Math.max(0, so.left), cat = so.cats[w.c], m = $("#wgMsg"), cur = $("#soCur");
    G.items++;
    if (ok) {
      G.correct++; so.combo++; G.streak = so.combo; G.maxStreak = Math.max(G.maxStreak, so.combo);
      var pts = 40 + Math.min(so.combo - 1, 10) * 6 + Math.round(20 * left / so.lim); G.score += pts;
      if (m) m.innerHTML = '<span class="good">✓ +' + pts + '</span> · ' + esc(w.raw) + ' = ' + esc(w.de);
      if (so.combo % 5 === 0) burst(12);
    } else {
      so.combo = 0; G.streak = 0; G.wrong++; so.lives--;
      if (m) m.innerHTML = '<span class="bad">' + (c < 0 ? "Zu langsam!" : "Falsch!") + '</span> ' + esc(w.raw) + ' = ' + esc(w.de) + ' · gehört zu <b>' + esc(cat.title) + '</b>';
      var hb = $$(".so-cr")[w.c]; if (hb) hb.classList.add("hit");
    }
    var cb = $$(".so-cr")[c]; if (cb) cb.classList.add(ok ? "ok" : "no");
    if (cur) cur.classList.add(c >= 0 ? "go" + Math.min(c, 2) : "gone");
    try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(w.id, ok ? 1 : 0); } catch (e) {}
    snd(ok); paintScore(); soStat();
    setTimeout(function () {
      if (G !== g || g.done) return;
      so.q++;
      if (so.lives <= 0 || so.q >= G.words.length) { clearInterval(so.iv); return finish("done"); }
      soShow();
    }, ok ? 380 : 1200);
  }

  /* ================= Wort-Bingo ================= */
  function bgStart(rs) {
    if (!rs) {
      var n = G.words.length >= 16 ? 16 : 9; G.words = G.words.slice(0, n);
      var idx = G.words.map(function (x, i) { return i; });
      G.bg = { n: n === 16 ? 4 : 3, cells: shufS(idx, "l"), marked: [], order: shufS(idx, "q"), t: 0, wr: 0, hint: false };
    } else G.bg = rs;
    bgDraw();
  }
  function bgDraw() {
    var b = G.bg, N = b.n * b.n;
    el.innerHTML = top("Wort-Bingo") + '<div class="wg-body bg-body"><div class="bg-stat"><span id="bgTurn"></span><span id="bgJok"></span></div>' +
      '<div class="bg-call"><small>Gezogen wird …</small><b id="bgDe"></b></div>' +
      '<div class="bg-grid n' + b.n + '" id="bgGrid">' + b.cells.map(function (wi) { return '<button class="bg-cell' + (b.marked[wi] ? " m" : "") + '" data-g="bcell" data-i="' + wi + '">' + esc(G.words[wi].raw) + '</button>'; }).join("") + '</div>' +
      '<div class="wg-msg" id="wgMsg"></div><div class="wg-acts"><button class="wg-btn ghost" data-g="bhint">💡 Feld zeigen (−25)</button></div></div>';
    bgCall();
  }
  function bgCall() {
    var b = G.bg, w = G.words[b.order[b.t]]; b.wr = 0; b.hint = false; b.lock = false; b.t0 = Date.now();
    $("#bgDe").textContent = w.de; $("#bgTurn").textContent = "Zug " + (b.t + 1) + " / " + b.order.length;
    var m = $("#wgMsg"); if (m) m.innerHTML = "";
  }
  function bgLine() {
    var b = G.bg, n = b.n, mk2 = function (r, c) { return b.marked[b.cells[r * n + c]]; }, r, c, L, d1 = [], d2 = [];
    for (r = 0; r < n; r++) { L = []; for (c = 0; c < n; c++) if (mk2(r, c)) L.push(r * n + c); if (L.length === n) return L; }
    for (c = 0; c < n; c++) { L = []; for (r = 0; r < n; r++) if (mk2(r, c)) L.push(r * n + c); if (L.length === n) return L; }
    for (r = 0; r < n; r++) { if (mk2(r, r)) d1.push(r * n + r); if (mk2(r, n - 1 - r)) d2.push(r * n + n - 1 - r); }
    return d1.length === n ? d1 : d2.length === n ? d2 : null;
  }
  function bgTap(wi) {
    var b = G.bg, g = G, cur = b.order[b.t], w = G.words[cur], m = $("#wgMsg"), cell = $("[data-i='" + wi + "']");
    if (b.lock || b.marked[wi]) return;
    if (wi !== cur) {
      b.wr++; G.wrong++; G.streak = 0; G.score = Math.max(0, G.score - 5);
      if (b.wr === 1) { try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(w.id, 0); } catch (e) {} }
      if (cell) { cell.classList.remove("shake"); void cell.offsetWidth; cell.classList.add("shake"); }
      snd(false); paintScore(); if (m) m.innerHTML = '<span class="bad">Nicht ganz.</span> Das Wort steht auf einem anderen Feld.'; return;
    }
    b.lock = true; b.marked[wi] = true; if (cell) cell.classList.add("m");
    var clean2 = !b.wr && !b.hint, fast = clean2 && Date.now() - b.t0 < 4000, pts = Math.max(20, 60 - 10 * b.wr) + (fast ? 20 : 0);
    G.items++; G.score += pts;
    if (clean2) { G.correct++; G.streak++; G.maxStreak = Math.max(G.maxStreak, G.streak); }
    try { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(w.id, clean2 ? (fast ? 2 : 1) : 1, b.hint ? { hint: true } : undefined); } catch (e) {}
    snd(true); say(w.raw); paintScore();
    if (m) m.innerHTML = '<span class="good">✓ +' + pts + '</span> · ' + esc(w.raw) + ' = ' + esc(w.de);
    var L = bgLine(), N = b.order.length;
    if (L) {
      var bonus = 100 + (N - (b.t + 1)) * 10; G.score += bonus; paintScore(); burst(30);
      $$(".bg-cell").forEach(function (x, p) { if (L.indexOf(p) >= 0) x.classList.add("line"); });
      var box = $(".bg-call"); if (box) box.innerHTML = '<b class="bg-bingo">BINGO!</b><small>nach ' + (b.t + 1) + ' Zügen · Bonus +' + bonus + '</small>';
      setTimeout(function () { if (G === g && !g.done) finish("done"); }, 1800); return;
    }
    b.t++;
    if (b.t >= N) return setTimeout(function () { if (G === g && !g.done) finish("done"); }, 500);
    setTimeout(function () { if (G === g && !g.done) bgCall(); }, 650);
  }
  function bgHint() {
    var b = G.bg; if (!b || b.lock || b.hint) return;
    b.hint = true; G.hints++; G.score = Math.max(0, G.score - 25); paintScore();
    var c = $("[data-i='" + b.order[b.t] + "']"); if (c) { c.classList.add("hot"); setTimeout(function () { c.classList.remove("hot"); }, 1500); }
  }

  /* ---------- Ende ---------- */
  function finish(reason) {
    if (!G || G.done) return; G.done = true; if (G.sh) { G.sh.over = true; cancelAnimationFrame(G.sh.raf); } if (G.so) clearInterval(G.so.iv);
    if (G.id === "letters" && G.ls) G.items = G.words.length;
    var m = GAMES.filter(function (x) { return x.id === G.id; })[0], sec = Math.round((Date.now() - G.start) / 1000);
    var duel = G.opts && G.opts.duel && G.opts.duel.words ? G.opts.duel : null;
    var complete = reason !== "quit";   // abgebrochen: XP für die Antworten, aber keine Münzen und kein Bestwert
    var rec = best(G.id), score = G.score, isRecord = complete && score > rec.best;
    if (!S.state.arena) S.state.arena = {};
    if (complete) S.state.arena[key(G.id)] = { best: Math.max(rec.best, score), plays: rec.plays + 1 };
    var coins = !complete ? 0 : Math.min(40, Math.floor(score / 40)) + (isRecord && rec.plays > 0 ? 10 : 0);
    if (G.items === 0) coins = 0;
    S.rollDay();
    var xpGain = S.addXp(Math.min(60, Math.round(score / 8))) || 0;
    if (global.WordySync) { global.WordySync.sessionEnd({ sec: sec, items: G.items, correct: G.correct, mode: "arena", sub: G.id, score: score, coins: coins, xp: xpGain, unit: (G.opts && (typeof G.opts.unit === "string" ? G.opts.unit : G.opts.units && G.opts.units.length === 1 ? G.opts.units[0] : "")) || "", end: reason }); global.WordySync.ctx = null; }
    S.rollDay();
    var left = Math.max(0, 30 - (S.state.daily.arenaCoins || 0)), capped = coins > left; coins = Math.min(coins, left);
    S.state.daily.arenaCoins = (S.state.daily.arenaCoins || 0) + coins;
    coins = S.boost(coins); S.addCoins(coins);
    var rw = S.finishSession({ items: G.items, correct: G.correct, sec: sec, maxChain: G.maxStreak, newSeen: 0, boxSolved: 0, mastered: 0, sentOk: 0, arena: true, complete: complete });
    var acc = G.items ? Math.round(G.correct * 100 / G.items) : 0;
    el.innerHTML = '<div class="ar-end"><div class="ar-endicon">' + (isRecord && rec.plays > 0 ? "🏆" : esc(m.icon)) + '</div>' +
      '<h1>' + (reason === "quit" ? "Runde beendet" : isRecord && rec.plays > 0 ? "Neuer Bestwert!" : G.correct === G.items && G.items ? "Alles geschafft!" : "Geschafft!") + '</h1>' +
      '<div class="ar-big tnum">' + score + ' Punkte</div>' +
      '<div class="ar-stats"><div><b class="tnum">' + G.correct + '</b><span>richtig</span></div><div><b class="tnum">' + acc + '%</b><span>Trefferquote</span></div><div><b class="tnum">' + (G.id === "kreuz" ? G.hints : G.maxStreak) + '</b><span>' + (G.id === "kreuz" ? "Tipps" : "beste Serie") + '</span></div><div><b class="tnum">' + Math.max(rec.best, score) + '</b><span>Bestwert</span></div></div>' +
      '<p class="ar-note">' + (coins ? "🪙 " + coins + " Münzen" + (capped ? " (Tageslimit erreicht)" : "") : (capped ? "Tageslimit der Spiele erreicht" : (complete ? "Diesmal keine Münzen" : "Abgebrochen: keine Münzen, die XP bleiben"))) + (rw.goalReached ? " · Tagesziel erreicht" : "") + '</p>' +
      (duel ? '<div id="wgDuel" class="ar-duel">' + esc(duel.wait || "Ergebnis wird übertragen …") + '</div>' : '') +
      '<div class="ar-endbtns">' + (duel ? '<button class="ar-btn" data-g="duelnext" id="wgNext" hidden>' + esc(duel.nextLabel || "🔁 Revanche") + '</button>' : '<button class="ar-btn" data-g="again">Noch mal</button>') + '<button class="ar-btn ghost" data-g="exit">Zurück</button></div></div>';
    S.save(true);
    if (global.VTUI && global.VTUI.refreshHeader) global.VTUI.refreshHeader();
    if (G.opts && G.opts.onFinish) G.opts.onFinish({ score: score, correct: G.correct, items: G.items, mode: G.id, reason: reason }, function (html, next) { var d = $("#wgDuel"); if (d) d.innerHTML = html; var nb = $("#wgNext"); if (nb && next) nb.hidden = false; });
  }
  /* ---------- Später weitermachen ---------- */
  function hasProgress() {
    if (!G || G.done) return false;
    if (G.items || G.score) return true;
    if (G.kr && Object.keys(G.kr.cells).some(function (k) { return G.kr.cells[k].ent; })) return true;
    return !!(G.ls && G.ls.found);
  }
  var SH_KEYS = ["lives", "level", "hits", "hits5", "T", "hard"];
  function park() {
    if (!hasProgress()) return false;
    try {
      var d = { id: G.id, words: G.words, i: G.i, score: G.score, res: G.res, items: G.items, correct: G.correct, wrong: G.wrong, hints: G.hints, maxStreak: G.maxStreak, streak: G.streak, cleared: G.cleared,
        opts: G.opts || null, el: Date.now() - G.start };
      if (G.kr) d.kr = G.kr;
      if (G.so) d.so = { cats: G.so.cats, q: G.so.q, lives: G.so.lives, combo: G.so.combo };
      if (G.bg) d.bg = G.bg;
      if (G.ls) d.ls = { N: G.ls.N, grid: G.ls.grid, placed: G.ls.placed, found: G.ls.found };
      if (G.sh) { d.sh = {}; SH_KEYS.forEach(function (k) { if (G.sh[k] !== undefined) d.sh[k] = G.sh[k]; }); }
      var m = GAMES.filter(function (x) { return x.id === G.id; })[0];
      S.resumeSave({ key: "game:" + G.id, kind: "game", title: (m ? m.icon + " " + m.name : G.id), sub: G.score + " Punkte" + (G.words && G.words.length && G.id !== "blast" && G.id !== "blast3d" ? " · Wort " + Math.min(G.i + 1, G.words.length) + " von " + G.words.length : ""), data: S.resumePack(d) });
      return true;
    } catch (e) { try { console.error("game park:", e); } catch (x) {} return false; }
  }
  function resume(d, end) {
    S.rollDay();
    G = { id: d.id, words: d.words, i: d.i || 0, score: d.score || 0, res: d.res || [], items: d.items || 0, correct: d.correct || 0, wrong: d.wrong || 0, hints: d.hints || 0,
      start: Date.now() - (d.el || 0), done: false, opts: d.opts || null, maxStreak: d.maxStreak || 0, streak: d.streak || 0, cleared: d.cleared || 0 };
    el.hidden = false; document.documentElement.classList.add("ar-open");
    if (end) { finish("quit"); return true; }
    if (d.id === "detective") detRound();
    else if (d.id === "eisi") eisRound();
    else if (d.id === "kreuz" && d.kr) { G.kr = d.kr; G.words = d.kr.words.map(function (x) { return x.w; }); kreuzDraw(); }
    else if (d.id === "letters" && d.ls) {
      G.ls = { N: d.ls.N, grid: d.ls.grid, placed: d.ls.placed, found: d.ls.found, sel: [], start: null, drag: false, last: Date.now(), hintsAt: null, cellOf: {} };
      G.words = d.ls.placed.map(function (p) { return p.w; });
      lettersDraw();
      G.ls.placed.forEach(function (p) { if (!p.found) return; for (var i = 0; i < p.w.en.length; i++) { var e = lsCell(p.r + p.d[0] * i, p.c + p.d[1] * i); if (e) { e.style.setProperty("--fh", p.hue); e.classList.add("f"); } } });
    }
    else if (d.id === "sorter" && d.so) { G.so = d.so; soDraw(); }
    else if (d.id === "bingo" && d.bg) { bgStart(d.bg); }
    else if (d.id === "blast") blastStart(d);
    else if (d.id === "blast3d") b3Start(d);
    else { G = null; el.hidden = true; el.innerHTML = ""; document.documentElement.classList.remove("ar-open"); return false; }
    return true;
  }
  /* Verlassen: mit Fortschritt erst fragen (pausieren / beenden / weiter), sonst wie bisher */
  function leave() {
    if (!G) return;
    if (G.done) return close();
    var g = G;
    if (!hasProgress() || !global.VTUI || !global.VTUI.leave || (G.opts && G.opts.duel)) return G.items || G.score ? finish("quit") : close();   // Duelle lassen sich nicht pausieren
    if (G.sh) G.sh.paused = true; if (G.so) G.so.paused = true;
    global.VTUI.leave({}, function (pick) {
      if (G !== g || g.done) return;
      if (pick === "stay") { if (g.sh && g.sh.paused) { g.sh.paused = false; g.sh.last = performance.now(); } if (g.so) { g.so.paused = false; g.so.last = Date.now(); } return; }
      if (pick === "pause" && park()) { close(); try { global.VTUI.toast("Gespeichert. Du findest die Runde auf der Startseite."); } catch (x) {} return; }
      finish("quit");
    });
  }

  function close() {
    if (G && G.sh) { G.sh.over = true; cancelAnimationFrame(G.sh.raf); }
    if (G && G.so) clearInterval(G.so.iv);
    G = null; DUEL = null; RS = null; el.hidden = true; el.innerHTML = ""; el.classList.remove("kr-open"); document.documentElement.classList.remove("ar-open");
    if (global.VTUI && global.VTUI.afterArena) global.VTUI.afterArena();
  }
  function next() {
    G.i++;
    if (G.i >= G.words.length) return finish("done");
    if (G.id === "detective") detRound(); else eisRound();
  }

  /* ---------- Eingaben ---------- */
  el.addEventListener("click", function (e) {
    var t0 = e.target.closest("[data-g]"), a0 = t0 && t0.getAttribute("data-g");
    if (a0 === "introgo" && pending) { var pd = pending; pending = null; (S.state.settings.gameIntro || (S.state.settings.gameIntro = {}))[pd.id] = 1; try { S.save(); } catch (x) {} el.innerHTML = ""; return start(pd.id, Object.assign({}, pd.opts || {}, { _intro: true })); }
    if (a0 === "introx") { pending = null; el.hidden = true; el.innerHTML = ""; document.documentElement.classList.remove("ar-open"); return; }
    if (a0 === "help") return showHelp();
    if (a0 === "helpx") return hideHelp();
    var t = e.target.closest("[data-g]"); if (!t || !G) { if (t && !G && /^(exit|again|quit)$/.test(t.getAttribute("data-g"))) close(); return; }
    var a = t.getAttribute("data-g");
    if (a === "quit") return leave();
    if (a === "exit") return close();
    if (a === "duelnext") { var nx = G.opts && G.opts.duel && G.opts.duel.next; close(); if (nx) nx(); return; }
    if (a === "again") { var id = G.id, o = G.opts; G = null; return start(id, o); }
    if (G.done) return;
    if (a === "k") { var k = t.getAttribute("data-k"); return G.id === "detective" ? detType(k) : G.id === "eisi" ? eisType(k) : kreuzType(k); }
    if (a === "sort") return soSort(+t.getAttribute("data-c"));
    if (a === "bcell") return bgTap(+t.getAttribute("data-i"));
    if (a === "bhint") return bgHint();
    if (a === "next") return next();
    if (a === "guess") return detType("ENTER");
    if (a === "say") return say(G.words[G.i].raw);
    if (a === "hint") {
      if (G.id === "detective") { var d = G.det; if (d.hinted || d.over) return; d.hinted = true; G.hints++; d.cur = G.words[G.i].en[0]; return detPaint(); }
      if (G.id === "eisi") { var es = G.eis, w = G.words[G.i]; if (es.over) return; var un = w.en.split("").filter(function (c) { return !es.guessed[c]; }); if (!un.length) return; var pick = un[Math.floor(Math.random() * un.length)]; es.hinted = true; G.hints++; es.guessed[pick] = true; setKey(pick, "g"); es.wrong++; eisPaint(); if (w.en.split("").every(function (c) { return es.guessed[c]; })) return eisEnd(true); if (es.wrong >= 6) eisEnd(false); return; }
      return kreuzHint();
    }
    if (a === "giveup") { if (G.id === "detective" && !G.det.over) { G.det.over = true; return detEnd(false); } if (G.id === "eisi" && !G.eis.over) return eisEnd(false); return; }
    if (a === "lshint") return lsHint(+t.getAttribute("data-i"));
    if (a === "krclose") return krPad(false);
    if (a === "cell") { kreuzSelect(t.getAttribute("data-k")); return krPad(true); }
    if (a === "word") { var wi = +t.getAttribute("data-wi"); G.kr.sel.wi = wi; var kw = G.kr.words[wi], first = kw.keys.filter(function (k) { return G.kr.cells[k].ent !== G.kr.cells[k].ch; })[0] || kw.keys[0]; G.kr.sel.k = first; kreuzPaint(); return krPad(true); }
    if (a === "check") { kreuzCheckWords(true); kreuzPaint(); return kreuzWin(); }
  });
  document.addEventListener("keydown", function (e) {
    if (!G || el.hidden || G.done) return;
    if (e.key === "Escape") return leave();
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (G.id === "sorter") { var n2 = G.so.cats.length, kc = e.key === "ArrowLeft" ? 0 : e.key === "ArrowRight" ? n2 - 1 : e.key === "ArrowDown" ? 1 : /^[1-3]$/.test(e.key) ? +e.key - 1 : -1; if (kc >= 0 && kc < n2) { e.preventDefault(); soSort(kc); } return; }
    if (G.id === "bingo") return;
    if (G.id === "blast") { if (/^[1-9]$/.test(e.key) && G.sh && !G.sh.over) { var fs = G.sh.foes.filter(function (f) { return !f.dead; }).sort(function (a, b) { return a.x - b.x; }), f = fs[+e.key - 1]; if (f) { var r = f.el.getBoundingClientRect(); blShoot(f.id, r.left + r.width / 2, r.top + r.height / 2); } } return; }
    var k = e.key === "Backspace" ? "BACK" : e.key === "Enter" ? "ENTER" : /^[a-zA-Z]$/.test(e.key) ? e.key.toUpperCase() : null; if (!k) return;
    e.preventDefault();
    if (G.id === "detective") detType(k); else if (G.id === "eisi") eisType(k); else if (G.id === "kreuz") kreuzType(k);
  });

  global.VTG = { GAMES: GAMES, start: start, resume: resume, duelCount: duelCount, duelNeed: function (id) { return CFG[id] ? CFG[id].need : 0; }, best: best, open: function () { return !!G; }, _evalGuess: evalGuess, _layout: layout, _state: function () { return G; } };
})(window);
