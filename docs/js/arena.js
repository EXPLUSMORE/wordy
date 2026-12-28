/* Arena – vier Zeitmodi zum schnellen Üben.
   Eigene Spielfläche, eigene Optik, angebunden an die Wiederholungslogik. */
(function (global) {
  "use strict";
  var S = global.VT, el = document.getElementById("arena");

  var MODES = [
    { id: "match", icon: "⚡", name: "Match-Rausch",
      tag: "60 Sekunden", claim: "Fünf gegen fünf, so schnell du kannst.",
      desc: "Links fünf Wörter, rechts fünf Übersetzungen in zufälliger Reihenfolge. Jedes Paar, das sitzt, macht Platz für ein neues. Ein Fehlgriff kostet zwei Sekunden." },
    { id: "blitz", icon: "🔥", name: "Blitzrunde",
      tag: "Zeit sammeln", claim: "Jede richtige Antwort kauft dir Zeit.",
      desc: "Du startest mit 40 Sekunden. Richtig bringt anderthalb Sekunden zurück, falsch kostet drei. Die Runde endet, wenn die Uhr leer ist." },
    { id: "survival", icon: "💠", name: "Letztes Herz",
      tag: "Ein Fehler genügt", claim: "Wie weit kommst du ohne Patzer?",
      desc: "Pro Wort läuft ein kurzer Balken ab, und er wird alle fünf Treffer schneller. Ein Fehler oder eine abgelaufene Zeit beendet die Runde sofort." },
    { id: "hunt", icon: "🎯", name: "Fehlerjagd",
      tag: "90 Sekunden", claim: "Nur die Wörter, die dich ärgern.",
      desc: "Gespielt wird ausschließlich mit der Fehlerkartei. Jedes Wort muss zweimal sitzen, dann ist es erledigt. Schaffst du die Kartei leer?" }
  ];

  var run = null, timer = null;

  /* ---------- Hilfen ---------- */
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function $(s, r) { return (r || el).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || el).querySelectorAll(s)); }
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  function key(id) { return id + ":" + S.state.settings.track; }
  function best(id) { var a = S.state.arena || {}; return a[key(id)] || { best: 0, plays: 0 }; }

  /* Wortpool: Fehlerkartei und fällige Wörter zuerst, dann der Rest */
  function pool(mode) {
    var p = S.pools(), list;
    if (mode === "hunt") {
      list = p.box.slice();
      if (list.length < 6) {
        var weak = p.all.filter(function (w) { var r = S.state.w[w.id]; return r && r.no > 0; });
        list = list.concat(weak.filter(function (w) { return list.indexOf(w) < 0; }));
      }
      if (list.length < 6) list = list.concat(S.shuffle(p.all.slice()).slice(0, 12 - list.length));
    } else {
      list = S.shuffle(p.box.slice()).concat(S.shuffle(p.due.slice()), S.shuffle(p.learning.slice()), S.shuffle(p.fresh.slice()));
    }
    var seenDe = {}, seenEn = {};
    return list.filter(function (w) {
      if (seenDe[w.de] || seenEn[w.en]) return false;
      seenDe[w.de] = seenEn[w.en] = 1; return true;
    });
  }
  /* Duelle: gleiche Wörter in gleicher Reihenfolge für beide (Mischung aus einer Startzahl) */
  function seeded(arr, seed) {
    var a = arr.slice(), s = (seed >>> 0) || 1, i, j, t;
    function rnd() { s = (s + 0x6D2B79F5) >>> 0; var x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function deckFor(o, round) { return o && o.seed != null ? seeded(o.words, o.seed + (round || 0) * 7919) : S.shuffle(o.words.slice()); }
  function nextWord() {
    if (!run.queue.length) { run.round = (run.round || 0) + 1; run.queue = run.cfg && run.cfg.words ? deckFor(run.cfg, run.round) : pool(run.mode); }
    return run.queue.shift();
  }
  function distractors(w, n) {
    var all = run.all.filter(function (x) { return x.id !== w.id && x.de !== w.de && x.en !== w.en && !S.confusable(w, x); });
    var same = all.filter(function (x) { return x.unit === w.unit; });
    return S.shuffle(same).slice(0, n).concat(S.shuffle(all).slice(0, n)).slice(0, n);
  }

  /* ---------- Punkte ---------- */
  function hit(w, weight) {
    run.combo++; run.maxCombo = Math.max(run.maxCombo, run.combo);
    var mult = Math.min(3, 1 + run.combo * 0.1);
    var pts = Math.round(10 * mult * (weight || 1));
    run.score += pts; run.correct++; run.items++;
    try {   // Beiwerk (Note, Lernstand, Ton, Effekt) darf die Runde nie blockieren
      var bn = $("#arNote"); if (bn && (run.boss || run.eg)) bn.textContent = noteText();
      if (w) { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(w.id, 1); }            // Tempo zählt als sichere, nicht als tiefe Wiederholung
      run.xp = (run.xp || 0) + (S.addXp(2) || 0);
      flash("+" + pts, run.combo >= 5 ? "combo" : "ok");
      var pr = S.state.profile;
      if (S.state.settings.audio) global.VTC.sound(pr.snd, true);
      global.VTC.burst(pr.fx, global.innerWidth / 2, global.innerHeight * .5, 10, .9);
    } catch (e) { try { console.error("arena hit:", e); } catch (x) {} }
    return pts;
  }
  function miss(w) {
    run.combo = 0; run.items++; run.wrong++;
    try {
      if (w) { if (global.WordySync) global.WordySync.ctx = { mode: "arena" }; S.grade(w.id, 0); }
      buzz(35);
      shake();
      if (S.state.settings.audio) global.VTC.sound(S.state.profile.snd, false);
    } catch (e) { try { console.error("arena miss:", e); } catch (x) {} }
  }
  function flash(text, kind) {
    var f = $("#arFlash"); if (!f) return;
    f.textContent = text; f.className = "ar-flash " + (kind || "ok") + " show";
    setTimeout(function () { if (f) f.className = "ar-flash " + (kind || "ok"); }, 420);
  }
  function shake() {
    var b = $("#arBoard"); if (!b) return;
    b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
  }

  /* ---------- Rahmen ---------- */
  function hearts() { var n = run.eg ? run.eg.lives : 0, h = ""; for (var i = 0; i < n; i++) h += i < run.lives ? "❤️" : "🖤"; return h; }
  function noteText() { if (run.eg) return run.eg.name + " · " + run.correct + " / " + run.eg.target + (run.eg.lives > 1 ? " · " + hearts() : " · ein Leben"); return (run.boss ? (run.boss.advent ? "🎄 Türchen " : "⚔️ Boss ") + run.correct + " / " + run.boss.need + (run.boss.help ? " (erleichtert)" : "") + " · " : "") + (run.note || ""); }
  function chrome(inner) {
    var t = run.mode === "survival" ? "" :
      '<div class="ar-time"><i id="arBar" style="width:100%"></i></div>';
    if (run.eg) t += '<div class="ar-eg ' + run.eg.kind + '"><span class="ar-egic" id="arEgIc">' + esc(run.eg.icon) + '</span><div class="ar-eghp"><i id="arEgBar" style="width:100%"></i><b id="arEgTx" class="tnum">' + run.eg.target + '</b></div></div>';
    return '<div class="ar-top">' +
      '<button class="ar-x" data-a="quit" aria-label="Arena verlassen">✕</button>' +
      '<div class="ar-clock tnum" id="arClock">' + fmt(run.left) + '</div>' +
      '<div class="ar-score"><b class="tnum" id="arScore">0</b><span>Punkte</span></div>' +
      '</div>' + t +
      '<div class="ar-sub"><span id="arCombo" class="ar-combo"></span><span id="arNote">' + esc(noteText()) + '</span></div>' +
      '<div class="ar-board" id="arBoard">' + inner + '</div>' +
      '<div class="ar-flash" id="arFlash"></div>';
  }
  function fmt(ms) {
    var s = Math.max(0, ms / 1000);
    return s >= 10 ? s.toFixed(0) : s.toFixed(1);
  }
  function paintHud() {
    var nt = $("#arNote"); if (nt && (run.boss || run.eg)) nt.textContent = noteText();
    if (run.eg) { var eb = $("#arEgBar"), et = $("#arEgTx"), ei = $("#arEgIc"), left = Math.max(0, run.eg.target - run.correct); if (eb) { eb.style.width = (left / run.eg.target * 100) + "%"; eb.className = left / run.eg.target < .25 ? "low" : ""; } if (et) et.textContent = left; if (ei) { ei.classList.remove("hurt"); void ei.offsetWidth; if (run.correct) ei.classList.add("hurt"); } }
    var c = $("#arClock"); if (c) c.textContent = run.mode === "survival" ? run.correct : fmt(run.left);   // „Letztes Herz“ hat keine Gesamtzeit: oben stehen die Treffer, nicht 0.0
    var sc = $("#arScore"); if (sc) sc.textContent = run.score;
    var cb = $("#arCombo");
    if (cb) {
      cb.textContent = run.combo >= 3 ? "×" + (Math.min(3, 1 + run.combo * 0.1)).toFixed(1) + " Serie " + run.combo : "";
      cb.className = "ar-combo" + (run.combo >= 8 ? " hot" : "");
    }
    var bar = $("#arBar");
    if (bar) {
      var pct = Math.max(0, Math.min(100, run.left / run.total * 100));
      bar.style.width = pct + "%";
      bar.className = pct < 20 ? "low" : pct < 45 ? "mid" : "";
    }
    if (run.mode === "hunt") { var n = $("#arNote"); if (n) n.textContent = "Noch " + run.targets.length + " in der Kartei"; }
  }

  /* ---------- Takt ---------- */
  function startClock() {
    var last = Date.now(); hbStorm = !!(global.VTS2 && global.VTS2.storm && document.documentElement.getAttribute("data-season") === "herbst" && run && run.mode !== "survival"); if (hbStorm) global.VTS2.storm(0.05);
    timer = setInterval(function () { try { tick(); } catch (e) { try { console.error("arena tick:", e); } catch (x) {} if (run && !run.done && run.mode === "survival" && run.qLeft <= 0) { try { finish("timeout"); } catch (y) { stopClock(); } } } }, 90);
    function tick() {
      if (!run) return stopClock();
      var now = Date.now(), d = now - last; last = now;
      run.left -= d;
      if (run.mode === "survival") {
        run.qLeft -= d;
        var qb = $("#arQbar");
        if (qb) {
          var p = Math.max(0, run.qLeft / run.qTotal * 100);
          qb.style.width = p + "%";
          qb.className = p < 30 ? "low" : p < 60 ? "mid" : "";
        }
        if (run.qLeft <= 0) {
          miss(run.cur);
          if (run.eg && !egMiss()) { run.qLeft = run.qTotal; paintHud(); run.locked = true; setTimeout(function () { if (!run || run.done) return; run.locked = false; renderCard(); }, 450); return; }
          run.lives = 0; return finish("timeout");
        }
        var c = $("#arClock"); if (c) c.textContent = run.correct;
        return;
      }
      if (run.left <= 0) { run.left = 0; paintHud(); return finish("time"); }
      if (hbStorm) global.VTS2.storm(Math.min(1, Math.max(0, 1 - run.left / run.total)));
      paintHud();
    }
  }
  var hbStorm = false;   // Herbst: Gewitter-Arena, je weniger Zeit, desto stärker der Wind
  function stopClock() { var fe = document.getElementById("arFlood"); if (fe) fe.remove(); var ft = document.getElementById("arStormTx"); if (ft) ft.remove(); if (shufTimer) { clearInterval(shufTimer); shufTimer = null; } if (timer) clearInterval(timer); timer = null; if (hbStorm) { hbStorm = false; global.VTS2.storm(0); } }

  /* ================= Modus 1: Match-Rausch ================= */
  function renderMatch() {
    run.left = run.total = 60000;
    run.dir = Math.random() < 0.5 ? "de2en" : "en2de";
    run.note = run.dir === "de2en" ? "Deutsch → Englisch" : "Englisch → Deutsch";
    run.left5 = []; run.right5 = []; run.sel = null;
    for (var i = 0; i < 5; i++) { var w = nextWord(); run.left5.push(w); run.right5.push(w); }
    run.right5 = S.shuffle(run.right5);
    el.innerHTML = chrome('<div class="ar-match" id="arMatch"></div>');
    paintMatch(); startClock();
  }
  function side(w, which) {
    return run.dir === "de2en" ? (which === "l" ? w.de : w.en) : (which === "l" ? w.en : w.de);
  }
  function paintMatch() {
    var m = $("#arMatch"); if (!m) return;
    m.innerHTML =
      '<div class="ar-col">' + run.left5.map(function (w, i) {
        return w ? '<button class="ar-tile' + (run.sel === i ? " sel" : "") + '" data-l="' + i + '">' + esc(side(w, "l")) + '</button>'
                 : '<span class="ar-tile gone"></span>';
      }).join("") + '</div>' +
      '<div class="ar-col">' + run.right5.map(function (w, i) {
        return w ? '<button class="ar-tile" data-r="' + i + '">' + esc(side(w, "r")) + '</button>'
                 : '<span class="ar-tile gone"></span>';
      }).join("") + '</div>';
  }
  function tapMatch(l, r) {
    if (l != null) {
      run.sel = run.sel === l ? null : l;
      $$("[data-l]").forEach(function (t) { t.classList.toggle("sel", +t.getAttribute("data-l") === run.sel); });
      return;
    }
    if (run.sel == null) return;
    var lw = run.left5[run.sel], rw = run.right5[r];
    if (!lw || !rw) return;
    if (lw.id === rw.id) {
      hit(lw, 1);
      var li = run.sel, ri = r;
      run.sel = null;
      var tiles = $$("[data-l='" + li + "'],[data-r='" + ri + "']");
      tiles.forEach(function (t) { t.classList.add("pop"); });
      setTimeout(function () {
        if (!run || run.mode !== "match") return;
        var nw = nextWord();
        run.left5[li] = nw; run.right5[ri] = nw;
        var swap = Math.floor(Math.random() * 5);        // neue Übersetzung nicht auf Höhe des Partners lassen
        var tmp = run.right5[ri]; run.right5[ri] = run.right5[swap]; run.right5[swap] = tmp;
        paintMatch();
      }, 150);
      paintHud();
    } else {
      miss(lw);
      run.left -= 2000;
      run.sel = null;
      var wrongTile = $("[data-r='" + r + "']");
      if (wrongTile) { wrongTile.classList.add("bad"); setTimeout(function () { wrongTile.classList.remove("bad"); }, 320); }
      $$("[data-l]").forEach(function (t) { t.classList.remove("sel"); });
      paintHud();
    }
  }

  /* ================= Modus 2 & 4: Karten mit Auswahl ================= */
  /* Boss-Besonderheiten (v2.213): Fehlerfolgen zentral. Gibt true zurück, wenn die Runde verloren ist */
  function hasMod(k) { return !!(run && run.eg && run.eg.mods && run.eg.mods.indexOf(k) >= 0); }
  function egMiss() {
    var cut = 0;
    if (hasMod("feuer") && run.chain > 1) { cut = Math.floor(run.chain / 2); run.correct = Math.max(0, run.correct - cut); }
    run.chain = 0;
    if (cut) flash("🔥 −" + cut, "combo");
    if (hasMod("wasser")) {   /* Flut (v2.228): jeder Fehler hebt den Pegel; bei 3 kommt die Sturmflut und kostet ein weiteres Herz */
      run.flood = (run.flood || 0) + 1; run.fc = 0;
      if (run.flood >= 3) { run.flood = 0; stormSurge(); flash("🌊 Sturmflut! −1 ❤️", "combo"); if (run.eg && run.lives > 1) run.lives--; else if (!(hasMod("erde") && !run.shieldUsed)) return true; }
      else flash("🌊 Flut " + run.flood + "/3 · weniger Zeit", "combo");
      floodPaint();
    }
    if (hasMod("erde") && !run.shieldUsed) { run.shieldUsed = true; flash("🛡️ geschützt!", "ok"); return false; }
    if (run.eg && run.lives > 1) { run.lives--; return false; }
    return true;
  }
  function floodPaint() {
    var el = document.getElementById("arFlood");
    if (!run || run.done || !hasMod("wasser")) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.id = "arFlood"; el.innerHTML = '<i></i><i></i><i></i>'; document.body.appendChild(el); }
    if (run.surge) return;
    var f = run.flood || 0; el.className = "fl" + f + ((run.fc || 0) >= 2 ? " calm" : ""); el.style.height = ([0, 30, 58][f] || 0) + "%";
  }
  /* Sturmflut: das Wasser schlägt bis zum oberen Rand, überlagert die Antworten nur leicht (sie bleiben lesbar und antippbar) und weicht dann zurück */
  function stormSurge() {
    var el = document.getElementById("arFlood"); if (!el) { floodPaint(); el = document.getElementById("arFlood"); } if (!el) return;
    run.surge = true; el.className = "fl2 storm"; el.style.height = "100%";
    var t = document.createElement("div"); t.id = "arStormTx"; t.textContent = "🌊 STURMFLUT!"; document.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.remove(); if (run) run.surge = false; floodPaint(); }, 1700);
  }
  function floodDown() { if (!hasMod("wasser")) return; run.fc = (run.fc || 0) + 1; if (run.flood > 0 && run.chain % 5 === 0) { run.fc = 0; run.flood--; flash("🌊 Pegel sinkt " + run.flood + "/3", "ok"); floodPaint(); } }
  var shufTimer = null;
  function egFx() {
    if (shufTimer) { clearInterval(shufTimer); shufTimer = null; }
    if (!run || !run.eg) return;
    floodPaint();
    if (hasMod("schatten")) setTimeout(function () { var w = $(".ar-word"); if (w) w.classList.add("ar-dark"); }, 1500);
  }
  function typeNorm(s) { return String(s || "").toLowerCase().replace(/\([^)]*\)/g, " ").replace(/^to\s+/, "").replace(/[^a-zäöüß0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
  function typeOk(w, v) { var n = typeNorm(v); if (!n) return false; return String(w.en).split("/").some(function (a) { return typeNorm(a) === n; }) || typeNorm(w.en) === n; }
  function renderType(w) {
    run.cur = w; run.opts = []; run.ask = "de";
    var qb = '<div class="ar-qbar"><i id="arQbar" style="width:100%"></i></div>';
    var inner = '<div class="ar-card"><div class="ar-ask">❄️ Eisfessel: tippe es auf Englisch</div><div class="ar-word">' + esc(w.de) + '</div>' + qb +
      '<div class="ar-type"><input id="arTy" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="englisches Wort"><button class="btn lg" data-ty="go">OK</button></div></div>';
    if ($("#arBoard")) $("#arBoard").innerHTML = inner; else el.innerHTML = chrome(inner);
    run.qLeft = run.qTotal = Math.round(run.eg.qms * 1.8); paintHud();
    var inp = $("#arTy"); if (inp) { try { inp.focus(); } catch (e) {} inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter") typeSubmit(); }); }
  }
  function typeSubmit() {
    if (!run || run.locked) return; var inp = $("#arTy"), w = run.cur; if (!inp || !w) return;
    var ok = typeOk(w, inp.value); run.locked = true;
    if (ok) {
      hit(w, 1); run.chain = (run.chain || 0) + 1; floodDown(); inp.classList.add("ok");
      if (run.correct >= run.eg.target) { paintHud(); return setTimeout(function () { finish("won"); }, 650); }
    } else {
      inp.classList.add("bad"); inp.value = w.en; miss(w);
      if (egMiss()) { run.lives = 0; paintHud(); return setTimeout(function () { finish("dead"); }, 900); }
    }
    paintHud();
    setTimeout(function () { if (!run || run.done) return; run.locked = false; renderCard(); }, ok ? 300 : 1100);
  }
  function renderCard() {
    var w = nextWord();
    if (!w && run.mode !== "hunt") { run.queue = S.shuffle(run.all.slice()); w = run.queue.shift(); }   // Stapel leer: neu mischen
    if (!w && run.mode !== "hunt") return finish("quit");
    if (run.mode === "hunt") {
      if (!run.targets.length) return finish("cleared");
      w = run.targets[Math.floor(Math.random() * run.targets.length)];
    }
    run.cur = w; run.asked = (run.asked || 0) + 1;
    if (run.eg && hasMod("eis") && run.asked % 10 === 0) { egFx(); return renderType(w); }
    var ask = Math.random() < 0.5 ? "en" : "de";
    run.ask = ask;
    var opts = S.shuffle(distractors(w, 3).map(function (x) { return { t: ask === "en" ? x.de : x.en, ok: false }; })
      .concat([{ t: ask === "en" ? w.de : w.en, ok: true }]));
    run.opts = opts;
    var qbar = run.mode === "survival"
      ? '<div class="ar-qbar"><i id="arQbar" style="width:100%"></i></div>' : "";
    var inner = '<div class="ar-card">' +
      '<div class="ar-ask">' + (ask === "en" ? "auf Deutsch" : "auf Englisch") + '</div>' +
      '<div class="ar-word">' + esc(ask === "en" ? w.en : w.de) + '</div>' + qbar +
      '<div class="ar-opts">' + opts.map(function (o, i) {
        return '<button class="ar-opt" data-o="' + i + '">' + esc(o.t) + '</button>';
      }).join("") + '</div></div>';
    if ($("#arBoard")) { $("#arBoard").innerHTML = inner; }
    else el.innerHTML = chrome(inner);
    if (run.mode === "survival") { if (run.eg && hasMod("luft")) run.qTotal = Math.round(run.eg.qms * (0.55 + Math.random() * 0.5)); if (run.eg && hasMod("wasser") && run.flood) run.qTotal = Math.round((hasMod("luft") ? run.qTotal : run.eg.qms) * (1 - 0.1 * run.flood)); run.qLeft = run.qTotal; var c = $("#arClock"); if (c) c.textContent = run.correct; }
    egFx();
    paintHud();
  }
  function tapOpt(i) {   // Absicherung: ein Fehler in der Auswertung darf die Runde nie festhalten
    try { tapOpt0(i); } catch (e) {
      try { console.error("arena tap:", e); } catch (x) {}
      if (run && !run.done) { run.locked = false; try { renderCard(); } catch (y) { finish("quit"); } }
    }
  }
  function tapOpt0(i) {
    if (!run || run.locked) return;
    var o = run.opts[i], w = run.cur;
    var btns = $$(".ar-opt");
    if (o.ok) {
      btns[i].classList.add("right");
      hit(w, run.mode === "hunt" ? 1.4 : 1); run.chain = (run.chain || 0) + 1; floodDown();
      if (run.mode === "blitz") run.left = Math.min(run.cap, run.left + 1500);
      if (run.mode === "survival") {
        if (!run.eg && run.correct % 5 === 0) run.qTotal = Math.max(2800, run.qTotal - 300);
        if (run.eg && run.correct >= run.eg.target) { paintHud(); run.locked = true; return setTimeout(function () { finish("won"); }, 650); }
      }
      if (run.mode === "hunt") {
        run.hits[w.id] = (run.hits[w.id] || 0) + 1;
        if (run.hits[w.id] >= 2) {
          run.targets = run.targets.filter(function (x) { return x.id !== w.id; });
          run.cleared++;
          flash("erledigt!", "combo");
          if (!run.targets.length) { paintHud(); return setTimeout(function () { finish("cleared"); }, 250); }
        }
      }
    } else {
      btns[i].classList.add("wrong");
      btns.forEach(function (b, j) { if (run.opts[j].ok) b.classList.add("right"); });
      miss(w);
      if (run.mode === "blitz") run.left -= 3000;
      if (run.mode === "hunt") { run.hits[w.id] = 0; run.left -= 2000; }
      if (run.mode === "survival") {
        if (run.eg) { if (egMiss()) { run.lives = 0; paintHud(); run.locked = true; return setTimeout(function () { finish("dead"); }, 600); } if (global.VTC && S.state.settings.audio) try { global.VTC.sound(S.state.profile.snd, false); } catch (e) {} }
        else { run.lives = 0; paintHud(); run.locked = true; return setTimeout(function () { finish("dead"); }, 600); }
      }
    }
    paintHud();
    run.locked = true;
    setTimeout(function () {
      if (!run) return;
      run.locked = false;
      if (run.left > 0 || run.mode === "survival") renderCard();
    }, o.ok ? 150 : 550);
  }

  /* ---------- Start & Ende ---------- */
  function start(mode, opts) {
    var p = S.pools();
    if (!(opts && opts.words) && p.all.length < 8) return global.VTUI.toast("Für die Arena brauchst du mindestens acht Wörter im gewählten Bereich.");
    if (mode === "hunt" && !p.box.length) global.VTUI.toast("Fehlerkartei ist leer – gespielt wird mit deinen wackeligsten Wörtern.");
    S.rollDay();
    run = {
      mode: mode, score: 0, combo: 0, maxCombo: 0, items: 0, correct: 0, wrong: 0,
      start: Date.now(), left: 0, total: 0, queue: [], all: opts && opts.words ? opts.words.concat(p.all.filter(function (x) { return opts.words.indexOf(x) < 0; })) : p.all, locked: false, cfg: opts || null, boss: opts && opts.boss || null,
      qTotal: 7000, qLeft: 7000, targets: [], hits: {}, cleared: 0, note: ""
    };
    run.queue = opts && opts.words ? deckFor(opts, 0) : pool(mode);
    run.eg = mode === "survival" && opts && opts.eg || null;
    if (run.eg) { run.qTotal = run.qLeft = run.eg.qms; run.lives = run.eg.lives || 1; }
    el.hidden = false;
    document.documentElement.classList.add("ar-open");
    if (mode === "match") return renderMatch();
    if (mode === "blitz") { run.left = 40000; run.total = 60000; run.cap = 60000; run.note = "Richtig bringt Zeit, bis 60 Sekunden"; }
    if (mode === "survival") { run.left = run.total = 0; run.note = run.eg ? "" : "Ein Fehler beendet die Runde"; }
    if (mode === "hunt") {
      run.left = run.total = 90000;
      run.targets = run.queue.slice(0, 10);
      run.note = "Noch " + run.targets.length + " in der Kartei";
    }
    el.innerHTML = chrome("");
    if (mode === "survival") { var c = $("#arClock"); if (c) c.textContent = "0"; }
    renderCard(); startClock();
  }

  function finish(reason) {
    if (!run || run.done) return;
    try { finish0(reason); } catch (e) {
      try { console.error("arena finish:", e); } catch (x) {}
      run.done = true; stopClock();
      el.innerHTML = '<div class="ar-end"><h1>Runde vorbei</h1><div class="ar-big tnum">' + run.correct + ' richtig</div><div class="ar-endbtns"><button class="ar-btn" data-a="again">Noch mal</button><button class="ar-btn ghost" data-a="quit">Zurück</button></div></div>';
    }
  }
  function finish0(reason) {
    if (!run || run.done) return;
    run.done = true; stopClock();
    var sec = Math.round((Date.now() - run.start) / 1000);
    var m = MODES.filter(function (x) { return x.id === run.mode; })[0];
    var score = run.mode === "survival" ? run.correct : run.score;
    var complete = reason !== "quit", egRun = run.eg || null, egWon = !!egRun && reason === "won";   // abgebrochene Runden: XP für die Antworten, aber keine Münzen, kein Bestwert, kein Boss-Erfolg
    var rec = best(run.mode), isRecord = complete && !egRun && score > rec.best;
    if (!S.state.arena) S.state.arena = {};
    if (complete && !egRun) S.state.arena[key(run.mode)] = { best: Math.max(rec.best, score), plays: rec.plays + 1 };
    var coins = !complete || run.boss || egRun ? 0 : Math.min(40, Math.floor(score / 40)) + (isRecord ? 10 : 0);   // Boss-Runden: Münzen nur über die Truhe (höchstens 25 je Boss)
    S.rollDay();
    var xpTotal = (run.xp || 0) + (S.addXp(Math.min(60, Math.round(score / 8))) || 0);   // XP der Runde: Treffer plus Punkte-Bonus
    if (global.WordySync) { global.WordySync.sessionEnd({ sec: sec, items: run.items, correct: run.correct, mode: "arena", sub: egRun ? egRun.kind : run.mode, score: score, coins: coins, xp: xpTotal, end: reason }); global.WordySync.ctx = null; }
    S.rollDay();
    var left = Math.max(0, 30 - (S.state.daily.arenaCoins || 0));   // Tageslimit, damit dieselben Wörter nicht endlos Münzen bringen
    var capped = coins > left; coins = Math.min(coins, left);
    S.state.daily.arenaCoins = (S.state.daily.arenaCoins || 0) + coins;
    coins = S.boost(coins);
    S.addCoins(coins);
    var egRes = complete && egRun ? (egRun.kind === "raid" ? S.raidDone({ correct: run.correct, won: egWon }) : egRun.kind === "week" ? S.weekDone({ correct: run.correct, won: egWon }) : S.flawlessDone({ correct: run.correct, won: egWon })) : null;
    var boss = complete && run.boss && global.VTUI && global.VTUI.bossFinish ? global.VTUI.bossFinish(run.boss, run.correct) : null;
    var rw = S.finishSession({ items: run.items, correct: run.correct, sec: sec, maxChain: run.maxCombo, newSeen: 0, boxSolved: run.cleared, mastered: 0, sentOk: 0, arena: true, complete: complete });
    var fresh = [];
    function give(id) {
      if (S.state.badges.indexOf(id) < 0) {
        S.state.badges.push(id);
        var b = S.BADGES.filter(function (x) { return x.id === id; })[0];
        if (b) fresh.push(b);
      }
    }
    give("arena1");
    if (run.maxCombo >= 15) give("combo15");
    var acc = run.items ? Math.round(run.correct * 100 / run.items) : 0;
    var head = !complete ? "Runde beendet"
      : egRun ? (egWon ? (egRun.kind === "raid" || egRun.kind === "week" ? egRun.name + " besiegt!" : "FLAWLESS!") : egRun.kind === "raid" || egRun.kind === "week" ? egRun.name + " war stärker." : "Flawless gerissen.")
      : boss ? (boss.pass ? (boss.advent ? "Türchen-Spiel geschafft!" : "Boss besiegt!") : "Knapp daneben – noch ein Versuch")
      : reason === "cleared" ? "Kartei leer geräumt!"
      : isRecord ? "Neuer Bestwert!"
      : reason === "dead" ? "Erwischt."
      : reason === "timeout" ? "Zeit abgelaufen."
      : "Runde vorbei";
    var line = egRun ? run.correct + " von " + egRun.target + " Wörtern" : run.mode === "survival"
      ? run.correct + " " + (run.correct === 1 ? "Wort" : "Wörter") + " am Stück"
      : score + " Punkte";
    if (boss && boss.pass && !boss.advent && global.VTUI && global.VTUI.danceWin) global.setTimeout(function () { global.VTUI.danceWin(true, "Boss besiegt!"); }, 700);
    el.innerHTML = '<div class="ar-end">' +
      '<div class="ar-endicon">' + (egRun ? (egWon ? "🏆" : esc(egRun.icon)) : isRecord ? "🏆" : reason === "cleared" ? "🎯" : esc(m.icon)) + '</div>' +
      '<h1>' + esc(head) + '</h1>' +
      '<div class="ar-big tnum">' + esc(line) + '</div>' +
      '<div class="ar-stats">' +
      '<div><b class="tnum">' + run.correct + '</b><span>richtig</span></div>' +
      '<div><b class="tnum">' + acc + '%</b><span>Trefferquote</span></div>' +
      '<div><b class="tnum">' + run.maxCombo + '</b><span>beste Serie</span></div>' +
      '<div><b class="tnum">' + Math.max(rec.best, score) + '</b><span>Bestwert</span></div>' +
      '</div>' +
      (run.cfg && run.cfg.duel ? '<div id="arDuel" class="ar-duel">' + esc(run.cfg.duel.wait || "Ergebnis wird übertragen …") + '</div>' : '') +
      (egRun ? '<p class="ar-note">' + (egWon ? (egRes && egRes.coins ? "🪙 +" + egRes.coins + " Münzen" + (egRes.master ? " · 👑 Alle ausgewachsen: +" + egRes.bonus + " 🪙!" : "") + (egRes.first && egRun.kind === "flawless" ? " · erste Trophäe!" : "") : "Schon geholt – diesmal nur für den Ruhm.") : "Du kommst wieder – noch mal versuchen!") + '</p>' : '') +
      (egRun ? '' : '<p class="ar-note">' + (run.boss ? (run.boss.advent ? (boss && boss.pass ? "Das Türchen geht auf!" : "Schaffe das Ziel, dann geht das Türchen auf") : boss && boss.pass ? "Die Münzen gibt es in der Truhe" : "Schaffst du das Ziel, wartet eine Truhe") : coins ? "🪙 " + coins + " Münzen" + (capped ? " (Tageslimit der Arena erreicht)" : "") : (capped ? "Arena-Münzen für heute sind voll – lerne neue Wörter für mehr" : (complete ? "Keine Münzen diesmal" : "Abgebrochen: keine Münzen, die XP für deine Antworten bleiben"))) +
      (boss ? " · Boss: " + run.correct + " von " + run.boss.need + " richtig nötig" + (boss.pass ? " " + "★".repeat(boss.stars) : "") : "") +
      (rw.goalReached ? " · Tagesziel erreicht" : "") +
      rw.missions.filter(function (x) { return x.type === "arena"; }).map(function (x) { return " · Mission geschafft: +" + x.coins + " 🪙"; }).join("") +
      (run.cleared ? " · " + run.cleared + " aus der Fehlerkartei befreit" : "") + '</p>') +
      (fresh.length ? '<p class="ar-note" style="color:var(--ar-gold)">🏅 Neu: ' + fresh.map(function (b) { return esc(b.n); }).join(", ") + '</p>' : "") +
      '<div class="ar-endbtns">' + (boss && boss.pass ? (boss.advent ? '<button class="ar-btn" data-a="advent">🎄 Türchen öffnen</button>' : boss.chest ? '<button class="ar-btn" data-a="chest">🎁 Truhe öffnen</button>' : '<button class="ar-btn" data-a="quit">Weiter auf dem Pfad</button>')
        : run.cfg && run.cfg.duel ? '<button class="ar-btn" data-a="duelnext" id="arNext" hidden>' + esc(run.cfg.duel.nextLabel || "🔁 Revanche") + '</button><button class="ar-btn ghost" data-a="quit">Zurück</button>'
        : '<button class="ar-btn" data-a="again">' + (boss ? "Nochmal versuchen" : "Noch mal") + '</button><button class="ar-btn ghost" data-a="quit">Zurück</button>') + '</div></div>';
    S.save(true);
    if (egWon && global.VTUI && global.VTUI.egCeremony) global.setTimeout(function () { global.VTUI.egCeremony(egRun, egRes); }, 500);
    if (global.VTUI && global.VTUI.refreshHeader) global.VTUI.refreshHeader();
    if (global.VTUI && global.VTUI.arenaScore && !run.boss && !egRun) global.VTUI.arenaScore(run.mode, score);   // Wochen-Rangliste unter Freunden
    if (run.cfg && run.cfg.onFinish) run.cfg.onFinish({ score: score, correct: run.correct, items: run.items, mode: run.mode, reason: reason }, function (html, next) { var d = $("#arDuel"); if (d) d.innerHTML = html; var nb = $("#arNext"); if (nb && next) nb.hidden = false; });
  }

  /* ---------- Später weitermachen ---------- */
  function parkable() { return !!run && !run.done && !(run.cfg && (run.cfg.duel || run.cfg.onFinish || run.cfg.eg)); }
  function park() {
    if (!parkable() || !run.items) return false;
    try {
      var q = run.queue.slice(0, 60);
      if (run.cur && !run.locked && run.mode !== "hunt" && run.mode !== "match") q.unshift(run.cur);   // die offene Karte kommt beim Fortsetzen wieder
      var d = {
        mode: run.mode, score: run.score, combo: run.combo, maxCombo: run.maxCombo, items: run.items, correct: run.correct, wrong: run.wrong,
        xp: run.xp || 0, left: run.left, total: run.total, cap: run.cap, note: run.note, qTotal: run.qTotal, queue: q, round: run.round || 0,
        targets: run.targets, hits: run.hits, cleared: run.cleared, dir: run.dir, left5: run.left5, right5: run.right5,
        el: Date.now() - run.start, cfg: run.cfg ? { words: run.cfg.words || null, boss: run.cfg.boss || null } : null
      };
      var m = MODES.filter(function (x) { return x.id === run.mode; })[0];
      S.resumeSave({ key: "arena:" + run.mode, kind: "arena", title: "Arena · " + (m ? m.name || m.id : run.mode), sub: run.score + " Punkte · " + run.correct + " richtig", data: S.resumePack(d) });
      return true;
    } catch (e) { try { console.error("arena park:", e); } catch (x) {} return false; }
  }
  function resume(d, end) {
    S.rollDay();
    var cfg = d.cfg, p = S.pools();
    run = {
      mode: d.mode, score: d.score, combo: d.combo, maxCombo: d.maxCombo, items: d.items, correct: d.correct, wrong: d.wrong,
      start: Date.now() - (d.el || 0), xp: d.xp || 0, left: d.left, total: d.total, cap: d.cap, queue: d.queue || [], round: d.round || 0, locked: false,
      all: cfg && cfg.words ? cfg.words.concat(p.all.filter(function (x) { return cfg.words.indexOf(x) < 0; })) : p.all,
      cfg: cfg, boss: cfg && cfg.boss || null, qTotal: d.qTotal || 7000, qLeft: d.qTotal || 7000, targets: d.targets || [], hits: d.hits || {}, cleared: d.cleared || 0, note: d.note || "",
      dir: d.dir, left5: d.left5, right5: d.right5, sel: null
    };
    el.hidden = false; document.documentElement.classList.add("ar-open");
    if (end) { finish("quit"); return true; }
    if (run.mode === "match") { el.innerHTML = chrome('<div class="ar-match" id="arMatch"></div>'); paintMatch(); paintHud(); startClock(); return true; }
    el.innerHTML = chrome(""); renderCard(); startClock();
    return true;
  }
  /* Verlassen: mit Fortschritt erst fragen (pausieren / beenden / weiter), sonst wie bisher */
  function leave(silent) {
    if (!run || run.done) return;
    var r = run;
    if (!parkable() || !run.items || !global.VTUI || !global.VTUI.leave) return finish("quit");
    if (silent) { if (park()) { close(); return; } return finish("quit"); }
    stopClock();
    global.VTUI.leave({}, function (pick) {
      if (run !== r || r.done) return;
      if (pick === "stay") return startClock();
      if (pick === "pause" && park()) { close(); try { global.VTUI.toast("Gespeichert. Du findest die Runde auf der Startseite."); } catch (x) {} return; }
      finish("quit");
    });
  }

  function close() {
    stopClock();
    var again = run && run.mode;
    run = null;
    el.hidden = true; el.innerHTML = "";
    document.documentElement.classList.remove("ar-open");
    if (global.VTUI && global.VTUI.afterArena) global.VTUI.afterArena();
    return again;
  }

  el.addEventListener("click", function (e) {
    if (!run) { var q0 = e.target.closest("[data-a]"); if (q0) close(); return; }
    var t = e.target.closest("[data-a]");
    if (t) {
      var a = t.getAttribute("data-a");
      if (a === "quit") { if (!run.done) leave(); else close(); return; }
      if (a === "again") { var m = run.mode, o = run.cfg; close(); return start(m, o); }
      if (a === "duelnext") { var nx = run.cfg && run.cfg.duel && run.cfg.duel.next; close(); if (nx) nx(); return; }
      if (a === "chest") { close(); return global.VTUI.openChest(); }
      if (a === "advent") { close(); return global.VTUI.adventReveal(); }
    }
    if (run.done) return;
    var l = e.target.closest("[data-l]"), r = e.target.closest("[data-r]");
    if (l) return tapMatch(+l.getAttribute("data-l"), null);
    if (r) return tapMatch(null, +r.getAttribute("data-r"));
    if (e.target.closest("[data-ty]")) return typeSubmit();
    var o = e.target.closest("[data-o]");
    if (o) return tapOpt(+o.getAttribute("data-o"));
  });
  document.addEventListener("keydown", function (e) {
    if (!run || el.hidden || run.done) return;
    if (/^[1-4]$/.test(e.key)) { var o = $$(".ar-opt")[+e.key - 1]; if (o) o.click(); }
    if (e.key === "Escape") leave();
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && run && !run.done && run.mode !== "survival") leave(true);
  });

  global.ARENA = { MODES: MODES, start: start, resume: resume, best: best, close: close, open: function () { return !el.hidden; } };
})(window);
