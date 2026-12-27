/* Wissens-Häppchen (v2.225): Lernen › Wissen. Texte in data/wissen.js (WISSEN), Belohnung/Lernzeit in engine.js (wissReward/wissInfo), Meldung ans Dashboard über WordySync.wissEnd (Ereignis "wiss").
   VTW.panel(seg): wentd | wfaecher | wquiz | wsamml; VTW.open(id) öffnet ein Häppchen, VTW.quiz() startet eine Quizfrage zu bereits gelesenen Häppchen; VTW.tile() = Kachel für die Startseite. */
(function (global) {
  "use strict";
  var VT = global.VT, L = global.WISSEN || [], FACH = global.WISSEN_FACH || [], fachSel = "ph";
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function byId(id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  function info() { return VT.wissInfo(); }
  function fachName(f) { for (var i = 0; i < FACH.length; i++) if (FACH[i][0] === f) return FACH[i][1] + " " + FACH[i][2]; return f; }
  function today() { return VT.today(); }
  function dayNum() { return Math.floor(Date.parse(today() + "T00:00:00Z") / 86400000); }
  function pick() {   // Häppchen des Tages: das erste ungelesene in einer täglich wechselnden Reihenfolge, sonst ein gelesenes
    var rd = info().read, un = L.filter(function (x) { return !rd[x.id]; }), pool = un.length ? un : L;
    return pool[dayNum() % pool.length];
  }
  function qOpen() { var rd = info().read; return L.filter(function (x) { return rd[x.id] && rd[x.id].q !== 1; }); }
  function bar(p) { return '<div class="wi-bar"><i style="width:' + p + '%"></i></div>'; }
  function row(x, rd) {
    var r = rd[x.id], ic = r ? (r.q === 1 ? "✅" : "📖") : "🔓";
    return '<button class="wi-row" data-act="wissgo" data-v="' + x.id + '"><span class="wi-ic">' + x.ic + '</span><span class="wi-tx"><b>' + esc(x.t) + '</b><small>' + (r ? (r.q === 1 ? "Gelesen · Quiz gewusst" : "Gelesen · Quiz offen") : "Neu · ca. 1 Minute") + '</small></span><span>' + ic + '</span></button>';
  }
  function entdecken(i) {
    var d = pick(), rd = i.read, open = qOpen(), pct = Math.round(i.n * 100 / L.length), nextMed = [10, 25, 50, 75, 100, 150].filter(function (z) { return z > i.n; })[0] || 0;
    var h = '<section class="card wi-hero"><div class="eyebrow">💡 Wissens-Häppchen des Tages · ' + esc(fachName(d.f)) + '</div><h2 style="margin:6px 0">' + d.ic + ' ' + esc(d.t) + '</h2><p class="small" style="margin:0 0 10px">' + esc(d.k) + '</p><button class="btn" data-act="wissgo" data-v="' + d.id + '">' + (rd[d.id] ? "Nochmal lesen" : "Lesen") + ' · 1 Minute</button></section>';
    h += '<section class="card"><div class="eyebrow">Deine Sammlung</div><p style="margin:4px 0 8px"><b>' + i.n + ' von ' + L.length + '</b> Häppchen gelesen · <b>' + i.right + '</b> Quizfragen gewusst</p>' + bar(pct) + (nextMed ? '<p class="small muted" style="margin:8px 0 0">Nächstes Ziel: ' + nextMed + ' Häppchen (noch ' + (nextMed - i.n) + ').</p>' : '<p class="small muted" style="margin:8px 0 0">Alle Häppchen gelesen – stark! 🎉</p>') + '</section>';
    if (open.length) h += '<section class="card"><div class="eyebrow">Weiter, wo du warst</div><p style="margin:4px 0 8px">' + open[0].ic + ' ' + esc(open[0].t) + ' · Quiz offen</p><button class="btn soft" data-act="wissgo" data-v="quiz">Quiz starten (' + open.length + ')</button></section>';
    h += '<section class="card"><div class="eyebrow">Zählt zur Lernzeit</div><p class="small" style="margin:4px 0 0">Die Lesezeit zählt wie Englisch zum Tagesziel – bis zu <b>' + Math.round(i.secMax / 60) + ' Minuten</b> am Tag. Heute schon: <b>' + Math.floor(i.secToday / 60) + ':' + ('0' + (i.secToday % 60)).slice(-2) + ' Min.</b><br>Ein neues Häppchen mit Quizfrage gibt <b>+10 XP · +5 🪙</b>, eine richtig beantwortete Frage nochmal <b>+5 XP · +3 🪙</b>.</p></section>';
    return h;
  }
  function faecher(i) {
    var rd = i.read, h = '<div class="wi-fach">' + FACH.map(function (f) {
      var all = L.filter(function (x) { return x.f === f[0]; }), n = all.filter(function (x) { return rd[x.id]; }).length;
      return '<button class="wi-ft" data-act="wissfach" data-v="' + f[0] + '" aria-pressed="' + (fachSel === f[0]) + '"><b>' + f[1] + '</b>' + esc(f[2]) + '<small>' + n + ' / ' + all.length + '</small></button>';
    }).join("") + '</div>';
    h += '<section class="card"><div class="eyebrow">' + esc(fachName(fachSel)) + '</div>' + L.filter(function (x) { return x.f === fachSel; }).map(function (x) { return row(x, rd); }).join("") + '</section>';
    return h;
  }
  function quizTab(i) {
    var open = qOpen(), rd = i.read, readN = Object.keys(rd).length;
    if (!readN) return '<section class="card"><div class="eyebrow">Quiz</div><p style="margin:6px 0 0">Lies zuerst ein Häppchen – dann gibt es Quizfragen dazu.</p></section>';
    return '<section class="card"><div class="eyebrow">🎯 Quiz</div><p style="margin:6px 0 8px">' + (open.length ? '<b>' + open.length + '</b> Frage' + (open.length === 1 ? '' : 'n') + ' noch offen.' : 'Alle Fragen schon gewusst – du kannst trotzdem üben.') + '</p><button class="btn" data-act="wissgo" data-v="quiz">Quizfrage starten</button></section>';
  }
  function sammlung(i) {
    var rd = i.read;
    return '<section class="card"><div class="eyebrow">🏅 Sammlung · ' + i.n + ' / ' + L.length + '</div><div class="wi-grid">' + L.map(function (x) {
      var r = rd[x.id]; return r ? '<button class="wi-cell on' + (r.q === 1 ? ' star' : '') + '" data-act="wissgo" data-v="' + x.id + '" title="' + esc(x.t) + '">' + x.ic + '</button>' : '<span class="wi-cell">❔</span>';
    }).join("") + '</div><p class="small muted" style="margin:10px 0 0">Goldener Rand = Quizfrage gewusst.</p></section>';
  }
  function panel(seg) {
    var i = info();
    if (seg === "wfaecher") return faecher(i);
    if (seg === "wquiz") return quizTab(i);
    if (seg === "wsamml") return sammlung(i);
    return entdecken(i);
  }
  function tile() {
    var i = info(), d = pick(); if (i.readToday > 0 && i.n >= L.length) return "";
    return '<button class="wi-tile" data-act="wissgo" data-v="' + d.id + '"><span class="wi-ic">' + d.ic + '</span><span class="wi-tx"><small>🔬 Wissens-Häppchen</small><b>' + esc(d.t) + '</b><small>1 Minute lesen · 1 Quizfrage · zählt zur Lernzeit</small></span><span class="wi-go">▶</span></button>';
  }
  /* ---------- Karte / Quizfrage (Vollbild) ---------- */
  var ov = null, cur = null, onClose = null, t0 = 0, acc = 0, last = 0, order = [], mode = "read", answered = false;
  function clock() { var n = Date.now(); if (last && !document.hidden) acc += Math.min(5000, n - last); last = n; }   // zählt nur, solange die App sichtbar ist
  function secs() { clock(); return Math.round(acc / 1000); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function close() { if (!ov) return; clearInterval(tick); ov.remove(); ov = null; document.documentElement.classList.remove("mal-lock"); var f = onClose; onClose = null; if (f) try { f(); } catch (e) {} }
  var tick = 0;
  function qHtml(x) {
    return '<div class="eyebrow" style="margin-top:14px">Quizfrage</div><p style="margin:4px 0 8px"><b>' + esc(x.q.q) + '</b></p><div id="wiOpts">' + order.map(function (ix) {
      return '<button class="wi-o" data-w="ans" data-i="' + ix + '">' + esc(x.q.o[ix]) + '</button>';
    }).join("") + '</div><div id="wiRes"></div>';
  }
  function render() {
    var x = cur; if (!x || !ov) return;
    var body = mode === "read"
      ? '<h2 style="margin:0 0 8px">' + x.ic + ' ' + esc(x.t) + '</h2><div class="wi-kurz"><b>Kurz gesagt:</b> ' + esc(x.k) + '</div><p><b>Warum?</b> ' + esc(x.w) + '</p><p><b>🔎 Probier\'s aus:</b> ' + esc(x.p) + '</p><p class="wi-merke">💡 Merke: ' + esc(x.m) + '</p>'
      : '<h2 style="margin:0 0 4px">' + x.ic + ' ' + esc(x.t) + '</h2><p class="small muted" style="margin:0">' + esc(fachName(x.f)) + ' · Quizfrage</p>';
    ov.innerHTML = '<div class="mal-in wi-in"><div class="row" style="align-items:center;margin-bottom:10px"><button class="btn soft" data-w="close" style="padding:6px 12px">← Zurück</button><span class="small muted" style="margin-left:auto">' + esc(fachName(x.f)) + '</span></div><section class="card">' + body + qHtml(x) + '</section></div>';
  }
  function start(x, m) {
    close(); cur = x; mode = m; answered = false; acc = 0; last = Date.now(); order = shuf([0, 1, 2]);
    ov = document.createElement("div"); ov.className = "mal-ov wi-ov"; document.body.appendChild(ov); document.documentElement.classList.add("mal-lock");
    ov.addEventListener("click", function (e) {
      var b = e.target.closest("[data-w]"); if (!b) return; var a = b.getAttribute("data-w");
      if (a === "close") close(); else if (a === "ans") answer(+b.getAttribute("data-i")); else if (a === "next") { close(); VTW.quiz(); }
    });
    tick = setInterval(clock, 1000); render(); ov.scrollTop = 0;
  }
  function answer(i) {
    if (answered || !cur) return; answered = true;
    var x = cur, ok = i === x.q.a, sec = secs(), r = VT.wissReward({ id: x.id, sec: sec, quiz: ok }), btns = ov.querySelectorAll(".wi-o");
    btns.forEach(function (b) { var ix = +b.getAttribute("data-i"); b.disabled = true; if (ix === x.q.a) b.classList.add("right"); else if (ix === i) b.classList.add("wrong"); });
    if (r && !r.skip) try { if (global.WordySync && global.WordySync.wissEnd) global.WordySync.wissEnd({ id: x.id, f: x.f, t: x.t.slice(0, 70), sec: sec, cs: r.counted, q: ok ? 1 : 0, first: r.first ? 1 : 0, xp: r.xp, coins: r.coins }); } catch (e) {}
    var parts = [];
    if (r && r.skip) parts.push("Lies das Häppchen in Ruhe – nach ein paar Sekunden zählt es.");
    else { if (r.xp) parts.push("+" + r.xp + " XP"); if (r.coins) parts.push("+" + r.coins + " 🪙"); if (r.counted >= 5) parts.push("⏱️ " + (r.counted < 90 ? r.counted + " Sek." : Math.round(r.counted / 60) + " Min.") + " Lernzeit"); }
    var res = ov.querySelector("#wiRes");
    res.innerHTML = '<p class="wi-msg ' + (ok ? "ok" : "no") + '">' + (ok ? "Richtig! 🎉" : "Fast – richtig ist: " + esc(x.q.o[x.q.a])) + '</p>' + (parts.length ? '<p class="small" style="margin:4px 0 8px">' + parts.join(" · ") + '</p>' : '') + (r && r.goalReached ? '<p class="wi-msg ok">🎯 Tagesziel geschafft!</p>' : '') + (r && r.medals && r.medals.length ? '<p class="wi-msg ok">🏅 Neues Abzeichen: ' + r.medals.map(function (m) { return esc(m.n); }).join(', ') + '</p>' : '') +
      '<div class="row" style="gap:8px"><button class="btn soft" data-w="close" style="flex:1">Fertig</button>' + (qOpen().length ? '<button class="btn" data-w="next" style="flex:1">Nächste Frage</button>' : '') + '</div>';
    if (global.VT && VT.save) try { VT.save(true); } catch (e) {}
    if (onClose2) try { onClose2(); } catch (e) {}
  }
  var onClose2 = null;
  var VTW = global.VTW = {
    panel: panel, tile: tile, list: function () { return L; },
    open: function (id, cb) { var x = byId(id); if (!x) return; onClose = cb || null; onClose2 = cb || null; start(x, "read"); },
    quiz: function (cb) {
      var open = qOpen(), rd = info().read, pool = open.length ? open : L.filter(function (x) { return rd[x.id]; });
      if (!pool.length) return; onClose = cb || onClose2; onClose2 = cb || onClose2; start(pool[Math.floor(Math.random() * pool.length)], "quiz");
    },
    setFach: function (f) { fachSel = f; }
  };
})(window);
