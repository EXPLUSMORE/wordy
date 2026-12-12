/* Kopfrechnen (Klasse 5–8) und Mathe-Wissen (Erklärbereich Klasse 6–8). Gehört wie das Einmaleins zum Mathe-Schalter (settings.einmaleins).
   Übungen: Blitz (Tippen oder Auswählen), Stimmt's?, Match (8 Paare), Rechenweg (clevere Wege statt Schreibrechnen).
   Stufen settings.kopfLevel: 5 | 6 | 7 | 8 | "p" (Profi, alles gemischt). Lernstand state.kopf = { f: { typ: { ok, no } }, best: { "blitz-6": Punkte, "match-6": ms } }.
   XP/Münzen laufen über VT.malReward (gemeinsames Tageslimit mit dem Einmaleins), zählt nicht als Lernzeit. Neue Aufgabenart = Eintrag in GEN + TN + LV. */
(function (global) {
  "use strict";
  var VT = global.VT, ov = null, tick = null, keyH = null, wCls = 6;
  var MINUS = "−";

  function st() { var s = VT.state; if (!s.kopf) s.kopf = {}; if (!s.kopf.f) s.kopf.f = {}; if (!s.kopf.best) s.kopf.best = {}; return s.kopf; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pk(l) { return l[Math.floor(Math.random() * l.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fmt(n) { n = Math.round(n * 10000) / 10000; return String(n).replace(".", ",").replace("-", MINUS); }
  function par(n) { return n < 0 ? "(" + MINUS + Math.abs(n) + ")" : String(n); }
  function fr(n, d) { var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }
  function frv(s) { var p = String(s).split("/"); return p.length === 2 ? +p[0] / +p[1] : +s; }
  function num(s) { return parseFloat(String(s).replace(MINUS, "-").replace(",", ".")); }
  function sup(n) { return String(n).split("").map(function (c) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]; }).join(""); }

  /* ---------- Aufgaben: { t: Art, q: Text, a: Zahl (Ergebnis) | s: Text (Auswahl), ch: [Antworten] } ---------- */
  var GEN = {
    add: function () { var a = ri(120, 899), b = ri(100, 1000 - a); return { q: a + " + " + b, a: a + b }; },
    sub: function () { var a = ri(300, 999), b = ri(100, a - 50); return { q: a + " − " + b, a: a - b }; },
    mul: function () { var a = ri(3, 9), b = pk([ri(11, 19), ri(2, 9) * 10]); return { q: a + " × " + b, a: a * b }; },
    div: function () { var b = ri(2, 9), c = ri(3, 12); return { q: b * c + " : " + b, a: c }; },
    z10: function () { var n = ri(2, 99), k = pk([10, 100, 1000]); return Math.random() < 0.6 ? { q: n + " × " + k, a: n * k } : { q: n * k + " : " + k, a: n }; },
    add2: function () { var a = ri(1200, 8000), b = ri(1100, 9900 - a); return { q: a + " + " + b, a: a + b }; },
    sub2: function () { var a = ri(3000, 9900), b = ri(1100, a - 800); return { q: a + " − " + b, a: a - b }; },
    mul2: function () { var a = ri(12, 99), b = ri(3, 9); return { q: a + " × " + b, a: a * b }; },
    div2: function () { var b = ri(3, 9), c = ri(12, 60); return { q: b * c + " : " + b, a: c }; },
    dez: function () {
      var r = ri(1, 3), x, y;
      if (r === 1) { x = ri(11, 99) / 10; y = ri(11, 99) / 10; return { q: fmt(x) + " + " + fmt(y), a: x + y }; }
      if (r === 2) { x = ri(31, 99) / 10; y = ri(11, 30) / 10; return { q: fmt(x) + " − " + fmt(y), a: x - y }; }
      x = ri(2, 9) / 10 + (Math.random() < 0.4 ? ri(1, 3) : 0); y = ri(3, 8); return { q: fmt(x) + " × " + y, a: x * y };
    },
    punkt: function () {
      var a = ri(2, 20), b = ri(2, 9), c = ri(2, 9), r = ri(1, 3);
      if (r === 1) return { q: a + " + " + b + " × " + c, a: a + b * c };
      if (r === 2) return { q: (b * c + a) + " − " + b + " × " + c, a: a };
      return { q: b + " × " + c + " + " + a, a: b * c + a };
    },
    klam: function () {
      var a = ri(2, 12), b = ri(2, 9), c = ri(2, 9), r = ri(1, 3);
      if (r === 1) return { q: "(" + a + " + " + b + ") × " + c, a: (a + b) * c };
      if (r === 2) return { q: "(" + (a + b) + " − " + b + ") × " + c, a: a * c };
      return { q: c + " × (" + a + " + " + b + ")", a: c * (a + b) };
    },
    neg1: function () {
      var a = ri(2, 15), b = ri(2, 15), r = ri(1, 5);
      if (r === 1) return { q: MINUS + a + " + " + (a + b), a: b };
      if (r === 2) return { q: a + " − " + (a + b), a: -b };
      if (r === 3) return { q: MINUS + a + " − " + b, a: -a - b };
      if (r === 4) return { q: a + " − (" + MINUS + b + ")", a: a + b };
      return { q: MINUS + a + " − (" + MINUS + (a + b) + ")", a: b };
    },
    neg2: function () {
      var a = ri(2, 12), b = ri(2, 9), r = ri(1, 4);
      if (r === 1) return { q: MINUS + a + " × " + b, a: -a * b };
      if (r === 2) return { q: MINUS + a + " × (" + MINUS + b + ")", a: a * b };
      if (r === 3) return { q: MINUS + a * b + " : " + b, a: -a };
      return { q: MINUS + a * b + " : (" + MINUS + b + ")", a: a };
    },
    bruch: function () {
      var ds = [2, 3, 4, 5, 6, 8, 10], b = pk(ds), d = pk(ds), a = ri(1, b - 1), c = ri(1, d - 1), sub = Math.random() < 0.3 && a / b > c / d, n, m, ans, w;
      if (b === d) d = pk(ds.filter(function (x) { return x !== b; }));
      c = ri(1, d - 1); sub = a / b > c / d && Math.random() < 0.35;
      n = sub ? a * d - c * b : a * d + c * b; m = b * d; ans = fr(n, m);
      w = [fr(a + c, b + d), fr(n + 1, m), fr(Math.abs(a * c), b * d), fr(n, m + b)].filter(function (x, i, l) { return Math.abs(frv(x) - frv(ans)) > 1e-9 && l.indexOf(x) === i; });
      var ch = shuffle([ans].concat(w.slice(0, 3))); while (ch.length < 4) { var extra = fr(n + ch.length + 1, m); if (ch.indexOf(extra) < 0) ch.push(extra); }
      return { q: a + "/" + b + (sub ? " − " : " + ") + c + "/" + d, s: ans, ch: ch };
    },
    bvon: function () { var q = pk([2, 3, 4, 5, 6]), p = ri(1, q - 1), n = q * ri(2, 9); return { q: p + "/" + q + " von " + n, a: n / q * p }; },
    proz: function () { var p = pk([5, 10, 20, 25, 50, 75]), g = pk([20, 40, 60, 80, 120, 200, 240, 300, 400, 500]); return { q: p + " % von " + g, a: p * g / 100 }; },
    dez2: function () {
      var x, y, q;
      if (Math.random() < 0.55) { x = ri(2, 9) / 10; y = ri(2, 9) / 10; return { q: fmt(x) + " × " + fmt(y), a: x * y }; }
      y = ri(2, 9) / 10; q = ri(2, 9); x = Math.round(y * q * 10) / 10; return { q: fmt(x) + " : " + fmt(y), a: q };
    },
    quad: function () { var n = ri(3, 20); return Math.random() < 0.55 ? { q: n + "²", a: n * n } : { q: "√" + n * n, a: n }; },
    pot: function () { var r = ri(1, 3), b, e; if (r === 1) { e = ri(2, 5); return { q: "10" + sup(e), a: Math.pow(10, e) }; } b = ri(2, 5); e = ri(2, b === 2 ? 7 : 4); return { q: b + sup(e), a: Math.pow(b, e) }; },
    proz2: function () {
      var g = pk([20, 40, 60, 80, 120, 200]), r = ri(1, 3), p;
      if (r === 1) { p = pk([15, 35, 45, 60, 80, 90]); return { q: p + " % von " + g, a: p * g / 100 }; }
      p = pk([10, 20, 25, 50]);
      return r === 2 ? { q: g + " € − " + p + " %", a: g * (100 - p) / 100 } : { q: g + " € + " + p + " %", a: g * (100 + p) / 100 };
    },
    term: function () {
      var a = ri(2, 5), b = ri(5, 9), c = ri(1, 4), r = ri(1, 4);
      if (r === 1) return { q: a + " × (" + b + " − " + c + ")" + sup(2), a: a * (b - c) * (b - c) };
      if (r === 2) return { q: "(" + MINUS + a + ")" + sup(2) + " − " + b, a: a * a - b };
      if (r === 3) return { q: b + " − " + a + " × " + c + sup(2), a: b - a * c * c };
      return { q: a + " × (" + MINUS + c + ")" + sup(3), a: -a * c * c * c };
    },
    binom: function () {
      var r = ri(1, 3), m;
      if (r === 1) { m = pk([21, 31, 41, 51, 61, 29, 39, 49, 59, 19, 71, 81]); return { q: m + "²", a: m * m }; }
      m = pk([20, 30, 40, 50, 60, 100]); var d = ri(1, 3) * (m === 100 ? 1 : 1);
      return { q: (m - d) + " × " + (m + d), a: m * m - d * d };
    },
    pyth: function () {
      var t = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]]);
      return { q: "Katheten " + t[0] + " und " + t[1] + " → Hypotenuse", a: t[2] };
    },
    lin: function () { var m = pk([2, 3, 4, -1, -2, -3]), b = ri(-5, 9), x = ri(-3, 6), t = (m === 1 ? "" : m === -1 ? MINUS : fmt(m)) + "x" + (b ? (b < 0 ? " − " + Math.abs(b) : " + " + b) : ""); return { q: "y = " + t + ",  x = " + par(x) + "  →  y", a: m * x + b }; }
  };
  var TN = { add: "Plus", sub: "Minus", mul: "Mal", div: "Geteilt", z10: "Mal/Geteilt 10, 100, 1000", add2: "Plus (große Zahlen)", sub2: "Minus (große Zahlen)", mul2: "Mal (zweistellig)", div2: "Geteilt (größer)", dez: "Dezimalzahlen", punkt: "Punkt vor Strich", klam: "Klammern",
    neg1: "Plus/Minus mit negativen Zahlen", neg2: "Mal/Geteilt mit negativen Zahlen", bruch: "Brüche", bvon: "Bruchteil von", proz: "Prozent im Kopf", dez2: "Dezimal mal/geteilt", quad: "Quadrat und Wurzel", pot: "Potenzen", proz2: "Prozent (Preis)", term: "Terme", binom: "Binomi-Tricks", pyth: "Pythagoras", lin: "Lineare Funktion", weg: "Rechenwege", pool: "Tagesmix" };
  var LV = { 5: ["add", "sub", "mul", "div", "z10"], 6: ["add2", "sub2", "mul2", "div2", "dez", "punkt", "klam"], 7: ["neg1", "neg2", "bruch", "bvon", "proz", "dez2"], 8: ["quad", "pot", "proz2", "term", "binom", "pyth", "lin"] };
  var LVN = { 5: "Klasse 5", 6: "Klasse 6", 7: "Klasse 7", 8: "Klasse 8", p: "Profi" };
  function level() { var c = VT.mathCfg && VT.mathCfg(); var l = c && c.level ? c.level : VT.state.settings.kopfLevel; return l === "p" ? "p" : (+l >= 5 && +l <= 8 ? +l : 6); }
  var POOL = null;
  function types(lv, only) { if (only === "pool" && POOL) return POOL; if (only) return [only]; if (lv === "p") return [].concat(LV[5], LV[6], LV[7], LV[8]); return LV[lv]; }
  function weight(t) { var f = st().f[t] || { ok: 0, no: 0 }; return Math.max(0.4, 1 + 1.5 * Math.min(f.no, 4) - 0.4 * Math.min(f.ok, 5)); }
  function make(lv, only, notQ) {
    var l = types(lv, only), sum = 0, t, r, task, i, tries = 0;
    l.forEach(function (x) { sum += weight(x); });
    do {
      r = Math.random() * sum; t = l[l.length - 1];
      for (i = 0; i < l.length; i++) { r -= weight(l[i]); if (r <= 0) { t = l[i]; break; } }
      task = GEN[t](); task.t = t;
    } while (task.q === notQ && ++tries < 8);
    task.k = t; return task;
  }
  function ansTxt(t) { return t.s !== undefined ? t.s : fmt(t.a); }
  function rec(t, ok) { var f = st().f[t] || (st().f[t] = { ok: 0, no: 0 }); if (ok) f.ok++; else f.no++; }
  function same(t, typed) { return t.s !== undefined ? typed === t.s : Math.abs(num(typed) - t.a) < 1e-9; }
  function fake(t, lv) {   // typischer Fehler: daneben, aber nah dran
    if (t.s !== undefined) return pk(t.ch.filter(function (x) { return x !== t.s; }));
    var a = t.a, c = [a + 1, a - 1, a + 10, a - 10, a + 2, a - 2], isInt = Math.abs(a - Math.round(a)) < 1e-9;
    if (a !== 0) c.push(-a);
    if (!isInt) c.push(a * 10, a / 10, a + 0.1, a - 0.1);
    else if (a % 10 === 0 && a !== 0) c.push(a * 10, a / 10);
    c = c.filter(function (v) { return Math.abs(v - a) > 1e-9 && (v >= 0 || lv === 7 || lv === 8 || lv === "p" || a < 0 || t.t === "neg1" || t.t === "neg2"); });
    return pk(c);
  }
  function shownQ(t, shown) { return t.q + " = <span>" + (t.s !== undefined ? shown : fmt(shown)) + "</span>"; }

  /* ---------- Rechenwege bei Fehlern: Schritt-für-Schritt-Erklärung je Aufgabenart (liest die Aufgabe aus dem Text) ---------- */
  function pn(s) { return parseFloat(String(s).replace(MINUS, "-").replace(",", ".")); }
  function places(n) { var s = String(n), l = [], i, d; for (i = 0; i < s.length; i++) { d = +s[i]; if (d) l.push(d * Math.pow(10, s.length - 1 - i)); } return l; }
  function chain(a, b, op) {   // a ± b in Stellenwerten: a + 300 = …, … + 40 = …
    var cur = a, l = [], w = op === "+" ? "+" : MINUS;
    places(b).forEach(function (x) { var nx = op === "+" ? cur + x : cur - x; l.push(cur + " " + w + " " + x + " = " + nx); cur = nx; });
    return l;
  }
  function mulSteps(a, b) {   // a × b durch Zerlegen der größeren Zahl
    var big = Math.max(a, b), sm = Math.min(a, b), p = places(big), l = [], sum = 0, parts = [];
    if (big >= 11 && p.length === 1 && big % 10 === 0) return [(big / 10) + " × " + sm + " = " + (big / 10 * sm) + ", dann eine Null anhängen: " + (big * sm)];
    if (big >= 11) {
      l.push(big + " = " + p.join(" + "));
      p.forEach(function (x) { l.push(x + " × " + sm + " = " + (x * sm)); parts.push(x * sm); sum += x * sm; });
      l.push(parts.join(" + ") + " = " + sum); return l;
    }
    if (sm === 9 || big === 9) { var o = sm === 9 ? big : sm; return ["9 × " + o + " = 10 × " + o + " " + MINUS + " " + o + " = " + (10 * o) + " " + MINUS + " " + o + " = " + (9 * o)]; }
    if (sm === 5 || big === 5) { var q = sm === 5 ? big : sm; return ["5 × " + q + " = 10 × " + q + " : 2 = " + (10 * q) + " : 2 = " + (5 * q)]; }
    if (sm <= 3) { var s2 = [], i; for (i = 0; i < sm; i++) s2.push(big); return [big + " × " + sm + " = " + s2.join(" + ") + " = " + (big * sm)]; }
    return [big + " = 5 + " + (big - 5), "5 × " + sm + " = " + (5 * sm) + " und " + (big - 5) + " × " + sm + " = " + ((big - 5) * sm), (5 * sm) + " + " + ((big - 5) * sm) + " = " + (big * sm)];
  }
  function sq(n) { return n * n; }
  var EXPL = {
    add: function (m) { var a = +m[1], b = +m[2]; return ["Zerlege die zweite Zahl in Stellenwerte und addiere nacheinander:"].concat(chain(a, b, "+")); },
    sub: function (m) { var a = +m[1], b = +m[2]; return ["Zerlege die zweite Zahl in Stellenwerte und ziehe nacheinander ab:"].concat(chain(a, b, "-")); },
    mul: function (m) { return ["Zerlege die größere Zahl in leichte Teile:"].concat(mulSteps(+m[1], +m[2])); },
    div: function (m) { var a = +m[1], b = +m[2], c = a / b; return ["Frage dich: Wie oft passt " + b + " in " + a + "? Denke an die Mal-Aufgabe:", c + " × " + b + " = " + a + ", also " + a + " : " + b + " = " + c]; },
    z10: function (m, t) { var k = String(m[2]).length - 1; return m[0].indexOf("×") > 0 ? ["Mal " + m[2] + ": Hänge " + k + (k === 1 ? " Null" : " Nullen") + " an die Zahl an.", m[1] + " × " + m[2] + " = " + (+m[1] * +m[2])] : ["Geteilt durch " + m[2] + ": Streiche " + k + (k === 1 ? " Null" : " Nullen") + " am Ende.", m[1] + " : " + m[2] + " = " + (+m[1] / +m[2])]; },
    dez: function (m) {
      var x = pn(m[1]), y = pn(m[3]), op = m[2];
      if (op === "×") { var xi = Math.round(x * 10); return ["Rechne ohne Komma (in Zehnteln) und setze das Komma dann wieder:", xi + " × " + y + " = " + (xi * y) + " Zehntel", "also " + fmt(x * y)]; }
      var xi2 = Math.round(x * 10), yi = Math.round(y * 10), r = op === "+" ? xi2 + yi : xi2 - yi;
      return ["Rechne ohne Komma (in Zehnteln) und setze das Komma dann wieder:", xi2 + " " + (op === "+" ? "+" : MINUS) + " " + yi + " = " + r + " Zehntel", "also " + fmt(r / 10)];
    },
    punkt: function (m, t) {
      var n1 = +m[1], o1 = m[2], n2 = +m[3], o2 = m[4], n3 = +m[5], p, w;
      if (o1 === "×") { p = n1 * n2; return ["Punkt vor Strich: Zuerst das Mal.", n1 + " × " + n2 + " = " + p, p + " + " + n3 + " = " + (p + n3)]; }
      p = n2 * n3; w = o1 === "+" ? n1 + p : n1 - p;
      return ["Punkt vor Strich: Zuerst das Mal.", n2 + " × " + n3 + " = " + p, n1 + " " + (o1 === "+" ? "+" : MINUS) + " " + p + " = " + w];
    },
    klam: function (m, t) {
      var q = t.q, r;
      if (q.charAt(0) === "(") { r = q.match(/^\((\d+) ([+−]) (\d+)\) × (\d+)$/); var s = r[2] === "+" ? +r[1] + +r[3] : +r[1] - +r[3]; return ["Die Klammer rechnest du zuerst.", r[1] + " " + r[2] + " " + r[3] + " = " + s, s + " × " + r[4] + " = " + (s * +r[4])]; }
      r = q.match(/^(\d+) × \((\d+) \+ (\d+)\)$/); var s2 = +r[2] + +r[3]; return ["Die Klammer rechnest du zuerst.", r[2] + " + " + r[3] + " = " + s2, r[1] + " × " + s2 + " = " + (s2 * +r[1])];
    },
    neg1: function (m, t) {
      var q = t.q, r;
      if ((r = q.match(/^−(\d+) \+ (\d+)$/))) return ["Starte bei " + MINUS + r[1] + " und gehe " + r[2] + " Schritte nach rechts auf dem Zahlenstrahl.", r[2] + " " + MINUS + " " + r[1] + " = " + fmt(t.a)];
      if ((r = q.match(/^(\d+) − (\d+)$/))) return ["Du ziehst mehr ab, als da ist – du landest unter null. Rechne den Unterschied und setze ein Minus davor:", r[2] + " " + MINUS + " " + r[1] + " = " + (+r[2] - +r[1]) + ", also " + MINUS + (+r[2] - +r[1])];
      if ((r = q.match(/^−(\d+) − (\d+)$/))) return ["Von " + MINUS + r[1] + " geht es noch " + r[2] + " weiter nach links: beide Beträge zusammenzählen, Minus bleibt.", r[1] + " + " + r[2] + " = " + (+r[1] + +r[2]) + ", also " + MINUS + (+r[1] + +r[2])];
      if ((r = q.match(/^(\d+) − \(−(\d+)\)$/))) return ["Minus mal Minus ergibt Plus: Das Minus vor der Klammer und das Minus in der Klammer heben sich auf.", r[1] + " − (" + MINUS + r[2] + ") = " + r[1] + " + " + r[2] + " = " + (+r[1] + +r[2])];
      r = q.match(/^−(\d+) − \(−(\d+)\)$/); return ["Minus mal Minus ergibt Plus: " + MINUS + "(" + MINUS + r[2] + ") wird zu + " + r[2] + ".", MINUS + r[1] + " + " + r[2] + " = " + fmt(t.a)];
    },
    neg2: function (m, t) {
      var q = t.q, r;
      if ((r = q.match(/^−(\d+) × \(−(\d+)\)$/))) return ["Minus mal Minus ergibt Plus. Rechne erst ohne Vorzeichen:", r[1] + " × " + r[2] + " = " + (+r[1] * +r[2])];
      if ((r = q.match(/^−(\d+) × (\d+)$/))) return ["Minus mal Plus ergibt Minus. Rechne erst ohne Vorzeichen:", r[1] + " × " + r[2] + " = " + (+r[1] * +r[2]) + ", also " + MINUS + (+r[1] * +r[2])];
      if ((r = q.match(/^−(\d+) : \(−(\d+)\)$/))) return ["Minus durch Minus ergibt Plus. Rechne erst ohne Vorzeichen:", r[1] + " : " + r[2] + " = " + (+r[1] / +r[2])];
      r = q.match(/^−(\d+) : (\d+)$/); return ["Minus durch Plus ergibt Minus. Rechne erst ohne Vorzeichen:", r[1] + " : " + r[2] + " = " + (+r[1] / +r[2]) + ", also " + MINUS + (+r[1] / +r[2])];
    },
    bruch: function (m, t) {
      var r = t.q.match(/^(\d+)\/(\d+) ([+−]) (\d+)\/(\d+)$/), a = +r[1], b = +r[2], c = +r[4], d = +r[5], sub = r[3] !== "+", n = sub ? a * d - c * b : a * d + c * b;
      return ["Mache die Brüche gleichnamig (Hauptnenner " + (b * d) + " = " + b + " × " + d + "):", a + "/" + b + " = " + (a * d) + "/" + (b * d) + "  und  " + c + "/" + d + " = " + (c * b) + "/" + (b * d),
        (a * d) + " " + (sub ? MINUS : "+") + " " + (c * b) + " = " + n + " → " + n + "/" + (b * d), "Kürzen: " + (t.s !== undefined ? t.s : t.fs)];
    },
    bvon: function (m, t) { var r = t.q.match(/^(\d+)\/(\d+) von (\d+)$/), x = +r[3] / +r[2]; return ["Erst durch den Nenner teilen, dann mal den Zähler:", r[3] + " : " + r[2] + " = " + x, x + " × " + r[1] + " = " + fmt(t.a)]; },
    proz: function (m, t) {
      var r = t.q.match(/^(\d+) % von (\d+)$/), p = +r[1], g = +r[2], z = g / 10;
      if (p === 50) return ["50 % ist die Hälfte.", g + " : 2 = " + fmt(t.a)];
      if (p === 25) return ["25 % ist ein Viertel.", g + " : 4 = " + fmt(t.a)];
      if (p === 75) return ["75 % sind drei Viertel.", g + " : 4 = " + (g / 4) + ", dann × 3 = " + fmt(t.a)];
      if (p === 10) return ["10 % bekommst du, wenn du durch 10 teilst.", g + " : 10 = " + fmt(t.a)];
      if (p === 20) return ["10 % bekommst du durch 10 teilen, 20 % sind doppelt so viel.", g + " : 10 = " + z + ", × 2 = " + fmt(t.a)];
      return ["10 % bekommst du durch 10 teilen, 5 % ist davon die Hälfte.", g + " : 10 = " + z + ", " + z + " : 2 = " + fmt(t.a)];
    },
    dez2: function (m, t) {
      var r = t.q.match(/^([\d,]+) ([×:]) ([\d,]+)$/), x = pn(r[1]), y = pn(r[3]), xi = Math.round(x * 10), yi = Math.round(y * 10);
      if (r[2] === "×") return ["Rechne ohne Komma, danach setzt du es wieder ein (zwei Stellen nach dem Komma):", xi + " × " + yi + " = " + (xi * yi), "also " + fmt(t.a)];
      return ["Erweitere beide Zahlen mit 10, damit das Komma verschwindet:", xi + " : " + yi + " = " + fmt(t.a)];
    },
    quad: function (m, t) {
      var r = t.q.match(/^(\d+)²$/);
      if (r) return ["Quadrat heißt: die Zahl mal sich selbst."].concat(mulSteps(+r[1], +r[1]));
      r = t.q.match(/^√(\d+)$/); return ["Die Wurzel fragt: Welche Zahl mal sich selbst ergibt " + r[1] + "?", t.a + " × " + t.a + " = " + r[1] + ", also √" + r[1] + " = " + t.a];
    },
    pot: function (m, t) {
      var sp = "⁰¹²³⁴⁵⁶⁷⁸⁹", q = t.q, i = 0, b = "", e = ""; while (i < q.length && sp.indexOf(q[i]) < 0) b += q[i++]; for (; i < q.length; i++) e += sp.indexOf(q[i]); b = +b; e = +e;
      if (b === 10) return ["Eine Zehnerpotenz ist eine 1 mit so vielen Nullen, wie der Exponent angibt (" + e + " Nullen).", "10" + sup(e) + " = " + fmt(t.a)];
      var l = [], cur = b, k; for (k = 2; k <= e; k++) { l.push(cur + " × " + b + " = " + (cur * b)); cur *= b; }
      return ["Der Exponent sagt, wie oft die Basis " + b + " mit sich selbst malgenommen wird (" + e + " Mal):"].concat(l);
    },
    proz2: function (m, t) {
      var q = t.q, r;
      if ((r = q.match(/^(\d+) % von (\d+)$/))) { var one = +r[2] / 100; return ["1 % von " + r[2] + " ist " + r[2] + " : 100 = " + fmt(one) + ".", r[1] + " × " + fmt(one) + " = " + fmt(t.a)]; }
      r = q.match(/^(\d+) € ([+−]) (\d+) %$/); var y = +r[1] * +r[3] / 100;
      return [r[3] + " % von " + r[1] + " sind " + fmt(y) + " €.", r[1] + " " + (r[2] === "+" ? "+" : MINUS) + " " + fmt(y) + " = " + fmt(t.a) + " €"];
    },
    term: function (m, t) {
      var q = t.q, r;
      if ((r = q.match(/^(\d+) × \((\d+) − (\d+)\)²$/))) { var k = +r[2] - +r[3]; return ["Reihenfolge: Klammer, Potenz, dann Mal.", r[2] + " " + MINUS + " " + r[3] + " = " + k, k + "² = " + sq(k), r[1] + " × " + sq(k) + " = " + fmt(t.a)]; }
      if ((r = q.match(/^\(−(\d+)\)² − (\d+)$/))) return ["Potenz zuerst. Minus mal Minus ergibt Plus: (" + MINUS + r[1] + ")² = " + sq(+r[1]), sq(+r[1]) + " " + MINUS + " " + r[2] + " = " + fmt(t.a)];
      if ((r = q.match(/^(\d+) − (\d+) × (\d+)²$/))) { var p = +r[2] * sq(+r[3]); return ["Reihenfolge: Potenz, dann Mal, zuletzt Minus.", r[3] + "² = " + sq(+r[3]), r[2] + " × " + sq(+r[3]) + " = " + p, r[1] + " " + MINUS + " " + p + " = " + fmt(t.a)]; }
      r = q.match(/^(\d+) × \(−(\d+)\)³$/); var c3 = Math.pow(+r[2], 3);
      return ["Potenz zuerst. Drei Minus-Faktoren ergeben Minus: (" + MINUS + r[2] + ")³ = " + MINUS + c3, r[1] + " × (" + MINUS + c3 + ") = " + fmt(t.a)];
    },
    binom: function (m, t) {
      var r = t.q.match(/^(\d+)²$/), e, base;
      if (r) { var v = +r[1]; e = v % 10; base = e === 1 ? v - 1 : v + 1;
        return ["Trick mit der binomischen Formel: Gehe zur nächsten runden Zahl " + base + ".", "(" + base + (e === 1 ? " + 1" : " " + MINUS + " 1") + ")² = " + base + "² " + (e === 1 ? "+" : MINUS) + " 2 × " + base + " + 1", sq(base) + " " + (e === 1 ? "+" : MINUS) + " " + (2 * base) + " + 1 = " + fmt(t.a)]; }
      r = t.q.match(/^(\d+) × (\d+)$/); var lo = +r[1], hi = +r[2], mid = (lo + hi) / 2, d = (hi - lo) / 2;
      return ["Die Zahlen liegen gleich weit von " + mid + " entfernt (je " + d + "). Dann gilt: (a − b) × (a + b) = a² − b².", mid + "² = " + sq(mid) + " und " + d + "² = " + sq(d), sq(mid) + " " + MINUS + " " + sq(d) + " = " + fmt(t.a)];
    },
    pyth: function (m, t) {
      var r = t.q.match(/^Katheten (\d+) und (\d+)/), x = +r[1], y = +r[2];
      return ["Pythagoras: a² + b² = c². Die Hypotenuse ist c.", x + "² + " + y + "² = " + sq(x) + " + " + sq(y) + " = " + (sq(x) + sq(y)), "√" + (sq(x) + sq(y)) + " = " + fmt(t.a)];
    },
    lin: function (m, t) {
      var r = t.q.match(/^y = (−?)(\d*)x(?: ([+−]) (\d+))?,\s+x = \(?(−?\d+)\)?/), mm = (r[1] ? -1 : 1) * (r[2] ? +r[2] : 1), b = r[4] ? (r[3] === "+" ? +r[4] : -r[4]) : 0, x = pn(r[5]), p = mm * x;
      return ["Setze x = " + par(x) + " in die Gleichung ein und rechne Schritt für Schritt:", par(mm) + " × " + par(x) + " = " + fmt(p) + (b ? "  (Minus mal Minus ergibt Plus, Plus mal Minus ergibt Minus)" : ""), b ? fmt(p) + " " + (b > 0 ? "+" : MINUS) + " " + Math.abs(b) + " = " + fmt(t.a) : "y = " + fmt(t.a)];
    }
  };
  var EXPAT = { add: /^(\d+) \+ (\d+)$/, sub: /^(\d+) − (\d+)$/, mul: /^(\d+) × (\d+)$/, div: /^(\d+) : (\d+)$/, z10: /^(\d+) [×:] (\d+)$/, dez: /^([\d,]+) ([+−×]) ([\d,]+)$/, punkt: /^(\d+) ([+−×]) (\d+) ([+−×]) (\d+)$/ };
  EXPAT.add2 = EXPAT.add; EXPAT.sub2 = EXPAT.sub; EXPAT.mul2 = EXPAT.mul; EXPAT.div2 = EXPAT.div;
  EXPL.add2 = EXPL.add; EXPL.sub2 = EXPL.sub; EXPL.mul2 = EXPL.mul; EXPL.div2 = EXPL.div;
  function explain(t) {   // HTML der Erklärung (Zeilen als Absätze)
    var lines;
    try { var m = EXPAT[t.t] ? t.q.match(EXPAT[t.t]) : [t.q]; lines = EXPL[t.t](m || [t.q], t); } catch (e) { lines = null; }
    if (!lines) lines = ["Rechne Schritt für Schritt – das Ergebnis ist " + ansTxt(t) + "."];
    return lines.map(function (l, i) { return '<p' + (i ? ' class="kp-st"' : '') + '>' + l + '</p>'; }).join("");
  }

  /* ---------- Rechenwege ---------- */
  function wegTask() {
    var r = ri(1, 8), x, a, d, g, q, good, bad, val;
    if (r === 1) { x = ri(12, 48); q = x + " × 99"; good = x + " × 100 − " + x; bad = [x + " × 100 − 1", x + " × 90 + 9", x + " × 100 + " + x]; val = x * 99; }
    else if (r === 2) { x = ri(13, 67); q = x + " × 9"; good = x + " × 10 − " + x; bad = [x + " × 10 + " + x, x + " × 10 − 9", x + " × 8 + 1"]; val = x * 9; }
    else if (r === 3) { x = ri(12, 88); q = x + " × 5"; good = x + " × 10 : 2"; bad = [x + " × 10 × 2", x + " : 2 × 5", x + " × 10 − 5"]; val = x * 5; }
    else if (r === 4) { x = ri(3, 24) * 4; q = "25 × " + x; good = x + " : 4 × 100"; bad = [x + " : 2 × 100", x + " × 4 : 100", x + " : 25 × 100"]; val = 25 * x; }
    else if (r === 5) { a = ri(120, 780); d = ri(2, 6); q = a + " + " + (300 - d); good = a + " + 300 − " + d; bad = [a + " + 300 + " + d, a + " + 200 − " + d, a + " − 300 + " + d]; val = a + 300 - d; }
    else if (r === 6) { g = pk([40, 60, 80, 120, 200, 360]); q = "15 % von " + g; good = "10 % von " + g + " plus die Hälfte davon"; bad = ["10 % von " + g + " plus 10 % von " + g, "10 % von " + g + " minus die Hälfte davon", "1,5 × " + g]; val = g * 0.15; }
    else if (r === 7) { x = ri(6, 48); q = x + " : 0,5"; good = x + " × 2"; bad = [x + " : 2", x + " × 5", x + " : 5"]; val = x * 2; }
    else { x = ri(12, 49); q = "12 × " + x; good = "10 × " + x + " + 2 × " + x; bad = ["10 × " + x + " + 2", "12 + " + x, "10 × " + x + " − 2 × " + x]; val = 12 * x; }
    var EX = {
      1: "99 ist nur 1 weniger als 100. Rechne erst mal 100 (das ist leicht) und nimm dann das " + x + " einmal wieder weg, weil du es einmal zu oft genommen hast.",
      2: "9 ist 1 weniger als 10. Rechne mal 10 (Null anhängen) und ziehe dann die Zahl " + x + " einmal ab.",
      3: "Mal 5 ist das Gleiche wie mal 10 und dann halbieren, denn 5 ist die Hälfte von 10. Mal 10 geht ganz leicht, die Hälfte davon ist das Ergebnis.",
      4: "25 passt viermal in 100. Teile " + x + " durch 4 und hänge zwei Nullen an (mal 100). Das ist viel leichter als 25 mal " + x + ".",
      5: "Die Zahl ist nur " + d + " unter 300. Addiere erst die runde 300 und nimm danach die " + d + " wieder weg, die du zu viel genommen hast.",
      6: "15 % sind 10 % und noch 5 % dazu. 10 % bekommst du durch 10 teilen, 5 % ist davon die Hälfte. Beides zusammen ergibt 15 %.",
      7: "Durch 0,5 teilen heißt: Wie oft passt eine halbe Einheit hinein? Zweimal pro Ganzes. Also einfach mal 2 rechnen.",
      8: "12 ist 10 + 2. Rechne mal 10 (leicht) und mal 2 (leicht) und zähle beides zusammen."
    };
    return { q: q, s: good, ch: shuffle([good].concat(bad)), v: fmt(val), t: "weg", ex: EX[r] };
  }

  /* ---------- Fenster ---------- */
  function close() {
    exOn = false; exFn = null;
    if (tick) { clearInterval(tick); tick = null; }
    if (keyH) { document.removeEventListener("keydown", keyH); keyH = null; }
    if (ov) { ov.remove(); ov = null; }
    document.documentElement.classList.remove("mal-lock");
  }
  var exOn = false, exFn = null;   // Erklär-Pause nach einem Fehler (die Uhr steht dabei still)
  function ans2(t) { return t.fs !== undefined ? t.fs : ansTxt(t); }
  function exPause(t, hide, done) {
    var host = ov.querySelector(".mal-in") || ov, ps = Date.now(), box = document.createElement("div");
    exOn = true;
    hide.forEach(function (q) { ov.querySelectorAll(q).forEach(function (e) { e.classList.add("kp-hide"); }); });
    box.className = "kp-ex";
    box.innerHTML = '<b>So rechnest du\'s</b>' + explain(t) + '<p class="kp-exr">' + t.q + ' = ' + ans2(t) + '</p><button class="btn" data-m="exok">Verstanden \u2013 weiter</button>';
    host.appendChild(box);
    exFn = function () { if (!exOn) return; exOn = false; exFn = null; box.remove(); hide.forEach(function (q) { ov.querySelectorAll(q).forEach(function (e) { e.classList.remove("kp-hide"); }); }); done(Date.now() - ps); };
    try { box.scrollIntoView({ block: "nearest" }); } catch (e) {}
  }
  function open(inner) {
    close(); ov = document.createElement("div"); ov.className = "mal-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Kopfrechnen");
    ov.innerHTML = '<div class="mal-in">' + inner + '</div>'; document.body.appendChild(ov);
    document.documentElement.classList.add("mal-lock"); try { global.scrollTo(0, 0); } catch (e) {}
    ["gesturestart", "gesturechange", "dblclick"].forEach(function (t) { ov.addEventListener(t, function (e) { e.preventDefault(); }); });
    ov.addEventListener("touchmove", function (e) { if (ov.scrollHeight <= ov.clientHeight + 1) e.preventDefault(); }, { passive: false });
    return ov;
  }
  function save() { try { VT.save(true); } catch (e) {} }
  function vib(ok) { try { if (navigator.vibrate) navigator.vibrate(ok ? 12 : [30, 40, 30]); } catch (e) {} }
  function timed() { return VT.state.settings.malTimed !== false; }
  function fmtT(ms) { var s = ms / 1000, m = Math.floor(s / 60); return m + ":" + (s - m * 60 < 10 ? "0" : "") + (s - m * 60).toFixed(1).replace(".", ","); }
  function rwLine(rw) {
    if (!rw) return "";
    if (!rw.xp && !rw.coins) return '<div class="mal-sub">Für heute sind die Mathe-Belohnungen aufgebraucht – morgen gibt es wieder XP und Münzen. 😊</div>';
    return '<div class="mal-rw">✨ +' + rw.xp + ' XP' + (rw.coins ? ' · 🪙 +' + rw.coins + ' Münzen' : '') + (rw.capped ? ' <span class="mal-sub">(Tageslimit erreicht)</span>' : '') + '</div>';
  }
  function pay(o, r) {
    var rw = null; try { rw = VT.malReward ? VT.malReward(r) : null; } catch (e) {}
    try { if (global.WordySync && global.WordySync.malEnd) global.WordySync.malEnd({ k: "kopf-" + r.kind, lv: String(r.lv), score: r.score, err: r.errors || 0, sec: r.sec || 0, ms: r.ms || 0, rec: r.record ? 1 : 0, tm: r.timed === false ? 0 : 1, n: r.n || 0, xp: rw ? rw.xp : 0, coins: rw ? rw.coins : 0 }); } catch (e) {}
    if (o && o.refresh) o.refresh(); return rw;
  }
  function pad(lv) {
    var dec = lv !== 5, neg = lv === 7 || lv === 8 || lv === "p";
    return '<div class="mal-pad kp-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return '<button data-d="' + d + '">' + d + '</button>'; }).join("") +
      (neg ? '<button data-d="-">' + MINUS + '</button>' : '<button data-d="back" aria-label="Löschen">⌫</button>') + '<button data-d="0">0</button>' + (dec ? '<button data-d=",">,</button>' : '<button data-d="back" aria-label="Löschen">⌫</button>') +
      (neg || dec ? '<button data-d="back" aria-label="Löschen">⌫</button>' : '') + '<button data-d="ok" class="mal-ok" aria-label="Fertig" style="' + (neg || dec ? 'grid-column:span 2' : 'grid-column:span 3') + '">OK</button></div>';
  }
  function chHtml(t) { return '<div class="mal-yn kp-ch">' + t.ch.map(function (c, i) { return '<button data-c="' + i + '">' + c + '</button>'; }).join("") + '</div>'; }
  function closeBtn(o) { return function () { close(); save(); if (o && o.onClose) o.onClose(); }; }

  function blitz(o) {
    var lv = level(), only = o && o.only, free = !timed(), NQ = 20, DUR = 60000, score = 0, miss = 0, asked = 0, cur = null, typed = "", locked = false, over = false, last = "", missed = {}, t0 = Date.now(), keyPad = "";
    function scTxt() { return free ? score + "/" + NQ : String(score); }
    open('<div class="mal-top"><button class="mal-x" data-m="close" aria-label="Schließen">✕</button><b>⚡ Kopf-Blitz · ' + (only ? TN[only] : LVN[lv]) + (free ? " · ohne Zeit" : "") + '</b><span class="mal-sc" id="malSc">0</span></div>' +
      '<div class="mal-bar"><i id="malBar"></i></div><div class="mal-q kp-q" id="malQ"></div><div class="mal-a" id="malA" aria-live="polite">&nbsp;</div><div id="kpIn"></div>');
    function next() {
      cur = make(only ? "x" : lv, only, last); last = cur.q; typed = ""; locked = false;
      ov.querySelector("#malQ").textContent = cur.q + " = ?";
      var a = ov.querySelector("#malA"); a.textContent = " "; a.className = "mal-a";
      var want = cur.ch ? "c" : "p"; if (want !== keyPad) { keyPad = want; ov.querySelector("#kpIn").innerHTML = cur.ch ? chHtml(cur) : pad(only ? "p" : lv); } else if (cur.ch) ov.querySelector("#kpIn").innerHTML = chHtml(cur);
      ov.querySelector("#malSc").textContent = scTxt(); if (free) ov.querySelector("#malBar").style.width = (asked / NQ * 100) + "%";
    }
    function after(ms) { setTimeout(function () { if (over) return; if (free && asked >= NQ) end(); else next(); }, ms); }
    function judge(ok, given) {
      locked = true; asked++; rec(cur.t, ok); vib(ok); if (o && o.sfx) o.sfx(ok);
      var a = ov.querySelector("#malA");
      if (ok) { score++; a.textContent = ansTxt(cur) + " ✓"; a.className = "mal-a ok"; after(free ? 380 : 220); }
      else { miss++; missed[cur.q] = cur; a.textContent = (given ? given + " ✗  " : "") + ansTxt(cur); a.className = "mal-a no"; exPause(cur, ["#kpIn"], function (ms) { t0 += ms; if (over) return; if (free && asked >= NQ) end(); else next(); }); }
    }
    function submit() { if (locked || over || !typed || typed === "-" || typed === ",") return; judge(same(cur, typed.replace("-", MINUS)), typed.replace("-", MINUS)); }
    function press(d) {
      if (locked || over || cur.ch) return;
      if (d === "back") typed = typed.slice(0, -1);
      else if (d === "ok") return submit();
      else if (d === "-") { if (!typed) typed = "-"; }
      else if (d === ",") { if (typed && typed.indexOf(",") < 0 && /\d$/.test(typed)) typed += ","; }
      else if (typed.length < 7) typed += d;
      ov.querySelector("#malA").textContent = typed.replace("-", MINUS) || " ";
      if (typed && d !== "back" && d !== "-" && d !== "," && typed.length >= fmt(cur.a).length && Math.abs(num(typed) - cur.a) < 1e-9) submit();
    }
    function end() {
      over = true; clearInterval(tick); tick = null;
      var b = st().best, key = "blitz-" + (only ? "x-" + only : lv), had = !!b[key], rec0 = !free && !only && (!b[key] || score > b[key]);
      if (rec0 && score > 0) b[key] = score; save();
      var rw = pay(o, { kind: "blitz", boss: !!o.boss, lv: only ? "x" : lv, score: score, errors: miss, sec: free ? Math.round((Date.now() - t0) / 1000) : 60, timed: !free, n: asked, record: rec0 && had, complete: true });
      var ml = Object.keys(missed).map(function (k) { return '<span class="mal-chip">' + k + " = " + ansTxt(missed[k]) + "</span>"; }).join("");
      ov.querySelector(".mal-in").innerHTML = '<div class="mal-res"><div class="mal-big">' + score + '</div><div class="mal-sub">' + (free ? "von " + NQ + " richtig, ohne Zeit" : "richtig in 60 Sekunden") + (miss ? " · " + miss + " Fehler" : "") + '</div>' +
        (free || only ? "" : rec0 && score > 0 ? '<div class="mal-rec">🏆 Neuer Rekord!</div>' : (b[key] ? '<div class="mal-sub">Rekord: ' + b[key] + '</div>' : "")) + rwLine(rw) +
        (ml ? '<div class="mal-sub" style="margin-top:14px">Das üben wir nochmal:</div><div class="mal-chips">' + ml + '</div>' : '<div class="mal-sub" style="margin-top:14px">Alles richtig – stark! 💪</div>') +
        '<div class="mal-act"><button class="btn" data-m="again">Nochmal</button><button class="btn soft" data-m="close">Fertig</button></div></div>';
    }
    ov.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var m = b.getAttribute("data-m"), d = b.getAttribute("data-d"), c = b.getAttribute("data-c");
      if (m === "exok") { if (exFn) exFn(); return; }
      if (m === "close") { over = true; closeBtn(o)(); } else if (m === "again") blitz(o); else if (d !== null) press(d);
      else if (c !== null && !locked && !over) { var ans = cur.ch[+c]; judge(ans === cur.s, ans); }
    });
    keyH = function (e) { if (exOn && e.key !== "Escape") { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (exFn) exFn(); } return; }
      if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === "Backspace") press("back"); else if (e.key === "Enter") press("ok"); else if (e.key === "-") press("-"); else if (e.key === ",") press(",");
      else if (e.key === "Escape") { over = true; closeBtn(o)(); }
    };
    document.addEventListener("keydown", keyH);
    if (!free) tick = setInterval(function () {
      if (exOn) return; var left = Math.max(0, DUR - (Date.now() - t0)), bar = ov && ov.querySelector("#malBar"); if (!bar) return;
      bar.style.width = (left / DUR * 100) + "%"; bar.parentNode.className = "mal-bar" + (left < 10000 ? " low" : "");
      if (left <= 0 && !over) end();
    }, 100); else ov.querySelector("#malBar").style.width = "0%";
    next();
  }

  function stimmts(o) {
    var lv = level(), only = o && o.only, free = !timed(), NQ = 20, DUR = 60000, score = 0, miss = 0, asked = 0, cur = null, shown, locked = false, over = false, last = "", missed = {}, t0 = Date.now();
    open('<div class="mal-top"><button class="mal-x" data-m="close" aria-label="Schließen">✕</button><b>🤔 Stimmt\'s? · ' + (only ? TN[only] : LVN[lv]) + (free ? " · ohne Zeit" : "") + '</b><span class="mal-sc" id="malSc">0</span></div>' +
      '<div class="mal-bar"><i id="malBar"></i></div><div class="mal-q mal-eq kp-q" id="malQ"></div><div class="mal-a" id="malA" aria-live="polite">&nbsp;</div>' +
      '<div class="mal-yn"><button data-y="0" class="mal-no">✗ Falsch</button><button data-y="1" class="mal-yes">✓ Stimmt</button></div>');
    function next() {
      cur = make(only ? "x" : lv, only, last); last = cur.q; locked = false;
      shown = Math.random() < 0.5 ? (cur.s !== undefined ? cur.s : cur.a) : fake(cur, lv);
      ov.querySelector("#malQ").innerHTML = shownQ(cur, shown);
      var a = ov.querySelector("#malA"); a.textContent = " "; a.className = "mal-a";
      ov.querySelector("#malSc").textContent = free ? score + "/" + NQ : String(score);
      if (free) ov.querySelector("#malBar").style.width = (asked / NQ * 100) + "%";
    }
    function answer(yes) {
      if (locked || over) return; locked = true; asked++;
      var right = cur.s !== undefined ? shown === cur.s : Math.abs(shown - cur.a) < 1e-9, ok = yes === right, a = ov.querySelector("#malA");
      rec(cur.t, ok); vib(ok); if (o && o.sfx) o.sfx(ok);
      if (ok) { score++; a.textContent = "✓ Richtig"; a.className = "mal-a ok"; } else { miss++; missed[cur.q] = cur; a.textContent = "✗ Es sind " + ansTxt(cur); a.className = "mal-a no"; }
      if (ok) setTimeout(function () { if (over) return; if (free && asked >= NQ) end(); else next(); }, free ? 380 : 220);
      else exPause(cur, [".mal-yn"], function (ms) { t0 += ms; if (over) return; if (free && asked >= NQ) end(); else next(); });
    }
    function end() {
      over = true; clearInterval(tick); tick = null;
      var b = st().best, key = "stimmts-" + (only ? "x-" + only : lv), had = !!b[key], rec0 = !free && !only && (!b[key] || score > b[key]);
      if (rec0 && score > 0) b[key] = score; save();
      var rw = pay(o, { kind: "stimmts", lv: only ? "x" : lv, score: score, errors: miss, sec: free ? Math.round((Date.now() - t0) / 1000) : 60, timed: !free, n: asked, record: rec0 && had, complete: true });
      var ml = Object.keys(missed).map(function (k) { return '<span class="mal-chip">' + k + " = " + ansTxt(missed[k]) + "</span>"; }).join("");
      ov.querySelector(".mal-in").innerHTML = '<div class="mal-res"><div class="mal-big">' + score + '</div><div class="mal-sub">' + (free ? "von " + NQ + " richtig, ohne Zeit" : "richtig in 60 Sekunden") + (miss ? " · " + miss + " Fehler" : "") + '</div>' +
        (free || only ? "" : rec0 && score > 0 ? '<div class="mal-rec">🏆 Neuer Rekord!</div>' : (b[key] ? '<div class="mal-sub">Rekord: ' + b[key] + '</div>' : "")) + rwLine(rw) +
        (ml ? '<div class="mal-sub" style="margin-top:14px">Das üben wir nochmal:</div><div class="mal-chips">' + ml + '</div>' : '<div class="mal-sub" style="margin-top:14px">Alles richtig – stark! 💪</div>') +
        '<div class="mal-act"><button class="btn" data-m="again">Nochmal</button><button class="btn soft" data-m="close">Fertig</button></div></div>';
    }
    ov.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var m = b.getAttribute("data-m"), y = b.getAttribute("data-y");
      if (m === "exok") { if (exFn) exFn(); return; }
      if (m === "close") { over = true; closeBtn(o)(); } else if (m === "again") stimmts(o); else if (y !== null) answer(y === "1");
    });
    keyH = function (e) { if (exOn && e.key !== "Escape") { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (exFn) exFn(); } return; } if (e.key === "ArrowRight" || e.key === "j" || e.key === "J") answer(true); else if (e.key === "ArrowLeft" || e.key === "n" || e.key === "N") answer(false); else if (e.key === "Escape") { over = true; closeBtn(o)(); } };
    document.addEventListener("keydown", keyH);
    if (!free) tick = setInterval(function () {
      if (exOn) return; var left = Math.max(0, DUR - (Date.now() - t0)), bar = ov && ov.querySelector("#malBar"); if (!bar) return;
      bar.style.width = (left / DUR * 100) + "%"; bar.parentNode.className = "mal-bar" + (left < 10000 ? " low" : "");
      if (left <= 0 && !over) end();
    }, 100); else ov.querySelector("#malBar").style.width = "0%";
    next();
  }

  /* Match: 8 Aufgaben und 8 Ergebnisse (alle verschieden), Fehler kosten 2 Sekunden (ohne Zeit: keine Uhr, keine Strafe) */
  function match(o) {
    var lv = level(), only = o && o.only, free = !timed(), N = 8, tasks = [], seen = {}, tries = 0, errs = 0, done = 0, sel = null, over = false, t0 = Date.now(), t;
    while (tasks.length < N && tries++ < 200) { t = make(only ? "x" : lv, only, ""); var key = ansTxt(t); if (seen[key] || seen[t.q]) continue; if (t.ch) { t = { q: t.q, a: frv(t.s), s: undefined, fs: t.s, t: t.t, k: t.k }; key = fmt(t.a); if (seen[key]) continue; } seen[key] = 1; seen[t.q] = 1; t.r = fmt(t.a); t.i = tasks.length; tasks.push(t); }
    function elapsed() { return Date.now() - t0 + errs * 2000; }
    open('<div class="mal-top"><button class="mal-x" data-m="close" aria-label="Schließen">✕</button><b>🔗 Kopf-Match · ' + (only ? TN[only] : LVN[lv]) + '</b><span class="mal-sc" id="malSc">' + (free ? "0/" + N : "0:00,0") + '</span></div>' +
      '<div class="mal-sub" style="margin-top:8px">Tippe eine Aufgabe, dann ihr Ergebnis.' + (free ? " Ohne Uhr." : " Fehler kosten 2 Sekunden.") + '</div>' +
      '<div class="mal-grid"><div id="malL">' + tasks.map(function (x) { return '<button data-t="' + x.i + '">' + x.q + '</button>'; }).join("") + '</div><div id="malR">' + shuffle(tasks).map(function (x) { return '<button data-r="' + x.i + '">' + x.r + '</button>'; }).join("") + '</div></div>');
    var L = ov.querySelector("#malL");
    function end() {
      over = true; clearInterval(tick); tick = null; var ms = elapsed(), b = st().best, key = "match-" + (only ? "x-" + only : lv), had = !!b[key], rec0 = !free && !only && (!b[key] || ms < b[key]);
      if (rec0) b[key] = ms; save();
      var rw = pay(o, { kind: "match", lv: only ? "x" : lv, score: N, errors: errs, ms: free ? 0 : ms, timed: !free, n: N, record: rec0 && had, complete: true });
      ov.querySelector(".mal-in").innerHTML = '<div class="mal-res">' + (free ? '<div class="mal-big">✓</div><div class="mal-sub">Alle ' + N + ' Paare' + (errs ? " · " + errs + " Fehler" : " ohne Fehler") + '</div>' : '<div class="mal-big" style="font-size:clamp(48px,16vw,72px)">' + fmtT(ms) + '</div><div class="mal-sub">' + (errs ? errs + " Fehler (+" + errs * 2 + " s)" : "ohne Fehler") + '</div>' + (rec0 && had ? '<div class="mal-rec">🏆 Neue Bestzeit!</div>' : (b[key] ? '<div class="mal-sub">Bestzeit: ' + fmtT(b[key]) + '</div>' : ""))) + rwLine(rw) +
        '<div class="mal-act"><button class="btn" data-m="again">Nochmal</button><button class="btn soft" data-m="close">Fertig</button></div></div>';
    }
    ov.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.disabled) return; var m = b.getAttribute("data-m");
      if (m === "exok") { if (exFn) exFn(); return; }
      if (m === "close") { over = true; return closeBtn(o)(); } if (m === "again") return match(o); if (over) return;
      var tt = b.getAttribute("data-t"), r = b.getAttribute("data-r");
      if (tt !== null) { L.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); sel = { i: tt, el: b }; return; }
      if (r !== null && sel) {
        var ok = sel.i === r, selEl = sel.el, tk = tasks[+sel.i]; sel = null;
        if (ok) { rec(tk.t, true); vib(true); if (o && o.sfx) o.sfx(true); b.classList.add("ok"); selEl.classList.remove("sel"); selEl.classList.add("ok"); b.disabled = true; selEl.disabled = true; done++; ov.querySelector("#malSc").textContent = free ? done + "/" + N : fmtT(elapsed()); if (done >= N) setTimeout(function () { if (!over && ov) end(); }, 350); }
        else { errs++; rec(tk.t, false); vib(false); if (o && o.sfx) o.sfx(false); b.classList.add("no"); setTimeout(function () { b.classList.remove("no"); }, 450); selEl.classList.remove("sel"); exPause(tk, [".mal-grid"], function (ms) { t0 += ms; }); }
      }
    });
    keyH = function (e) { if (exOn && e.key !== "Escape") { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (exFn) exFn(); } return; } if (e.key === "Escape") { over = true; closeBtn(o)(); } };
    document.addEventListener("keydown", keyH);
    if (!free) tick = setInterval(function () { var s = ov && ov.querySelector("#malSc"); if (s && !over && !exOn) s.textContent = fmtT(elapsed()); }, 100);
  }

  /* Rechenweg: 10 Aufgaben, den cleveren Weg wählen */
  function weg(o) {
    var N = 10, score = 0, asked = 0, cur = null, locked = false, over = false, last = "", t0 = Date.now(), missed = {};
    open('<div class="mal-top"><button class="mal-x" data-m="close" aria-label="Schließen">✕</button><b>🧠 Rechenweg</b><span class="mal-sc" id="malSc">0/' + N + '</span></div>' +
      '<div class="mal-bar"><i id="malBar" style="width:0%"></i></div><div class="mal-sub" style="margin-top:6px">Welcher Weg macht die Aufgabe im Kopf leicht?</div><div class="mal-q kp-q" id="malQ"></div><div class="mal-a" id="malA" aria-live="polite" style="font-size:clamp(16px,4.4vw,22px)">&nbsp;</div><div id="kpIn" class="kp-wg"></div>');
    function next() {
      do { cur = wegTask(); } while (cur.q === last); last = cur.q; locked = false;
      ov.querySelector("#malQ").textContent = cur.q; var a = ov.querySelector("#malA"); a.textContent = " "; a.className = "mal-a";
      ov.querySelector("#kpIn").innerHTML = chHtml(cur); ov.querySelector("#malBar").style.width = (asked / N * 100) + "%"; ov.querySelector("#malSc").textContent = score + "/" + N;
    }
    function judge(i) {
      if (locked || over) return; locked = true; asked++; var ok = cur.ch[i] === cur.s, a = ov.querySelector("#malA"), btns = ov.querySelectorAll("#kpIn button");
      rec("weg", ok); vib(ok); if (o && o.sfx) o.sfx(ok);
      btns.forEach(function (bt, k) { if (cur.ch[k] === cur.s) bt.classList.add("kp-good"); else if (k === i) bt.classList.add("kp-bad"); });
      if (ok) { score++; a.textContent = "\u2713 " + cur.q + " = " + cur.v; a.className = "mal-a ok"; setTimeout(function () { if (over) return; if (asked >= N) end(); else next(); }, 900); return; }
      missed[cur.q] = cur; a.textContent = "\u2717 Besser: " + cur.s; a.className = "mal-a no";
      var box = document.createElement("div"); box.className = "kp-ex";
      box.innerHTML = '<b>So geht\'s leichter</b><p>' + cur.ex + '</p><p class="kp-exr">' + cur.q + ' = ' + cur.v + '</p><button class="btn" data-m="weiter">Verstanden \u2013 weiter</button>';
      ov.querySelector("#kpIn").appendChild(box); try { box.scrollIntoView({ block: "nearest" }); } catch (e) {}
    }
    function end() {
      over = true; save();
      var rw = pay(o, { kind: "weg", lv: level(), score: score, errors: N - score, sec: Math.round((Date.now() - t0) / 1000), n: N, record: false, complete: true });
      var ml = Object.keys(missed).map(function (k) { return '<span class="mal-chip">' + k + " = " + missed[k].v + "</span>"; }).join("");
      ov.querySelector(".mal-in").innerHTML = '<div class="mal-res"><div class="mal-big">' + score + '/' + N + '</div><div class="mal-sub">clevere Wege gefunden</div>' + rwLine(rw) +
        (ml ? '<div class="mal-sub" style="margin-top:14px">Hier gab es einen leichteren Weg:</div><div class="mal-chips">' + ml + '</div>' : '<div class="mal-sub" style="margin-top:14px">Alles clever gelöst – stark! 💪</div>') +
        '<div class="mal-act"><button class="btn" data-m="again">Nochmal</button><button class="btn soft" data-m="close">Fertig</button></div></div>';
    }
    ov.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var m = b.getAttribute("data-m"), c = b.getAttribute("data-c");
      if (m === "close") { over = true; closeBtn(o)(); } else if (m === "again") weg(o); else if (m === "weiter") { if (over) return; if (asked >= N) end(); else next(); } else if (c !== null) judge(+c);
    });
    keyH = function (e) { if (exOn && e.key !== "Escape") { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (exFn) exFn(); } return; } if (e.key === "Escape") { over = true; closeBtn(o)(); } };
    document.addEventListener("keydown", keyH);
    next();
  }

  /* Tagesmix (Medienvertrag): immer die vier Grundrechenarten zum Wiederholen (+ − × ÷), dazu jeden Tag ein anderes Thema der Stufe */
  function focusOf(ds) {
    var lv = level(), all = lv === "p" ? [].concat(LV[5].slice(4), LV[6].slice(4), LV[7], LV[8]) : (lv === 5 ? ["z10", "punkt", "klam", "dez"] : LV[lv].filter(function (t) { return ["add2", "sub2", "mul2", "div2"].indexOf(t) < 0; }));
    return all[Math.floor(Date.parse(ds + "T00:00:00Z") / 86400000) % all.length];
  }
  function coreOps() { return level() === 5 ? ["add", "sub", "mul", "div"] : ["add2", "sub2", "mul2", "div2"]; }
  function dayPool(ds) {
    ds = ds || VT.today(); var f = focusOf(ds);
    return { pool: coreOps().concat([f, f, f]), focus: f, label: "Grundrechenarten + " + TN[f], focusName: TN[f] };
  }
  /* Mathe-Boss (Samstag): alle Themen der Woche gemischt */
  function bossPool() {
    var d = Date.parse(VT.today() + "T00:00:00Z"), wd = (new Date(d).getUTCDay() + 6) % 7, pool = coreOps().slice(), seen = {};
    for (var i = 0; i <= 5; i++) { var f = focusOf(new Date(d + (i - wd) * 86400000).toISOString().slice(0, 10)); if (!seen[f]) { seen[f] = 1; pool.push(f, f); } }
    return pool;
  }
  /* Sicherheit je Grundrechenart (Mathe › Fortschritt): Anteil richtiger Antworten, nur mit mindestens 5 Antworten */
  function opStats() {
    var f = (VT.state.kopf && VT.state.kopf.f) || {}, m = (VT.state.mal && VT.state.mal.f) || {};
    var map = { add: ["add", "add2"], sub: ["sub", "sub2"], mul: ["mul", "mul2"], div: ["div", "div2"] }, out = {};
    Object.keys(map).forEach(function (op) {
      var ok = 0, no = 0; map[op].forEach(function (t) { if (f[t]) { ok += f[t].ok || 0; no += f[t].no || 0; } });
      if (op === "mul") Object.keys(m).forEach(function (k) { ok += m[k].ok || 0; no += m[k].no || 0; });
      out[op] = ok + no >= 5 ? Math.round(ok * 100 / (ok + no)) : null; out[op + "N"] = ok + no;
    });
    return out;
  }
  function start(kind, o) { o = o || {};
    if (kind === "boss") { kind = "blitz"; o.boss = true; POOL = bossPool(); TN.pool = "Mathe-Boss"; o.only = "pool"; }
    else if (o.daily && kind !== "weg") { var dp = dayPool(); POOL = dp.pool; TN.pool = dp.label; o.only = "pool"; } if (kind === "match") match(o); else if (kind === "stimmts") stimmts(o); else if (kind === "weg") weg(o); else blitz(o); }

  /* ---------- Übersicht (Spielen › Mathe) ---------- */
  function setLevel(v) { VT.state.settings.kopfLevel = v === "p" ? "p" : +v; VT.save(true); }
  function panel() {
    var mc = VT.mathCfg && VT.mathCfg(), fixed = !!(mc && mc.level), lv = level(), b = st().best, f = st().f, tm = timed(), bl = b["blitz-" + lv], bm = b["match-" + lv], bs = b["stimmts-" + lv];
    var weak = types(lv).concat(["weg"]).filter(function (t) { return f[t] && f[t].no > 0; }).sort(function (x, y) { return (f[y].no - f[y].ok * 0.5) - (f[x].no - f[x].ok * 0.5); }).slice(0, 4);
    var inLv = lv === "p" ? "alles aus Klasse 5 bis 8, gemischt" : (lv === 5 ? "Plus und Minus bis 1.000, Mal, Geteilt, 10er-Schritte" : lv === 6 ? "große Zahlen, zweistellig mal, Dezimalzahlen, Punkt vor Strich, Klammern" : lv === 7 ? "negative Zahlen, Brüche, Prozent im Kopf, Dezimal mal/geteilt" : "Quadrate und Wurzeln, Potenzen, Prozent und Preise, Terme, Tricks, Pythagoras, Geraden");
    return '<section class="card"><div class="eyebrow">Kopfrechnen</div><h2 style="margin:4px 0 6px">🧠 Kopfrechnen</h2>' +
      '<p class="small muted" style="margin:0 0 10px">Grundrechenarten und mehr, passend zu deiner Klasse. Es gibt XP und Münzen mit dem gemeinsamen Mathe-Tageslimit; Lernzeit zählt es nicht.</p>' +
      '<div class="row wrap" style="gap:6px;margin-bottom:6px">' + [5, 6, 7, 8, "p"].map(function (x) { return '<button class="chip" data-act="kopflevel" data-v="' + x + '" aria-pressed="' + (lv === x) + '"' + (fixed ? " disabled" : "") + '>' + (x === "p" ? "🔥 Profi" : "Klasse " + x) + '</button>'; }).join("") + '</div>' +
      (fixed ? '<div class="small" style="margin-bottom:6px">🔒 Die Stufe ist im Dashboard festgelegt (Spieler › Einstellungen › Mathe › Stufe „Kind wählt selbst“ erlaubt die Wahl hier).</div>' : '') +
      '<div class="small muted" style="margin-bottom:10px">' + inLv + '</div>' +
      '<div class="row wrap" style="gap:6px;margin-bottom:10px"><span class="small muted">Spielweise:</span>' + [[1, "⏱ Mit Zeit"], [0, "🧘 Ohne Zeit"]].map(function (x) { return '<button class="chip" data-act="maltimed" data-v="' + x[0] + '" aria-pressed="' + ((x[0] === 1) === tm) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
      '<div class="mal-cards"><button class="mal-card" data-act="kopfgo" data-v="blitz"><span class="mal-ic">⚡</span><b>Kopf-Blitz</b><span class="small muted">' + (tm ? "60 Sekunden, so viele richtig wie möglich" + (bl ? " · Rekord " + bl : "") : "20 Aufgaben in Ruhe, ohne Uhr") + '</span></button>' +
      '<button class="mal-card" data-act="kopfgo" data-v="stimmts"><span class="mal-ic">🤔</span><b>Stimmt\'s?</b><span class="small muted">Stimmt das Ergebnis? Die falschen sind ganz nah dran' + (bs && tm ? " · Rekord " + bs : "") + '</span></button>' +
      '<button class="mal-card" data-act="kopfgo" data-v="match"><span class="mal-ic">🔗</span><b>Kopf-Match</b><span class="small muted">8 Aufgaben und 8 Ergebnisse verbinden' + (tm ? "; Fehler kosten 2 Sekunden" : ", ohne Uhr") + (bm && tm ? " · Bestzeit " + fmtT(bm) : "") + '</span></button>' +
      '<button class="mal-card" data-act="kopfgo" data-v="weg"><span class="mal-ic">🧠</span><b>Rechenweg</b><span class="small muted">10 Aufgaben: Welcher Weg ist im Kopf am leichtesten? (99 = 100 − 1 und andere Tricks)</span></button></div>' +
      (weak.length ? '<div class="small muted" style="margin:14px 0 4px">Hier hakt es noch (tippen zum Üben):</div><div class="mal-chips">' + weak.filter(function (t) { return t !== "weg"; }).map(function (t) { return '<button class="mal-chip" data-act="kopfgo" data-v="blitz" data-only="' + t + '">' + TN[t] + '</button>'; }).join("") + '</div>' : "") +
      '<button class="btn soft" data-act="gomathe" data-v="wis" style="margin-top:12px;width:100%">📘 Erklärungen zu Klasse 6 bis 8 ansehen</button></section>';
  }

  /* ---------- Erklärbereich (Lernen › Mathe) ---------- */
  var WIS = [
    { kl: 6, ic: "➕", ti: "Punkt vor Strich und Klammern", tr: "punkt",
      re: "Rechne zuerst die <b>Klammern</b>, dann <b>Mal und Geteilt</b>, zuletzt <b>Plus und Minus</b>. Gleichwertige Rechnungen gehen von links nach rechts.",
      bs: [["3 + 4 × 5", "3 + 20 = 23"], ["(3 + 4) × 5", "7 × 5 = 35"], ["20 − 12 : 4", "20 − 3 = 17"]], mk: "Klammer vor Punkt, Punkt vor Strich." },
    { kl: 6, ic: "🍕", ti: "Brüche: kürzen, erweitern, gleichnamig machen", tr: null,
      re: "Z\u00e4hler und Nenner mit derselben Zahl <b>erweitern</b> (mal) oder <b>kürzen</b> (geteilt) ändert den Wert nicht. Beim Addieren und Subtrahieren müssen die Nenner <b>gleich</b> sein, dann rechnest du nur die Zähler.",
      bs: [["6/8 kürzen", "mit 2: 3/4"], ["1/2 + 1/4", "1/2 = 2/4, also 2/4 + 1/4 = 3/4"], ["2/3 + 1/6", "4/6 + 1/6 = 5/6"]], mk: "Nenner nie addieren – nur gleich machen." },
    { kl: 6, ic: "🔢", ti: "Dezimalzahlen: Komma wandern lassen", tr: "dez",
      re: "Mal 10, 100, 1000: das Komma wandert nach <b>rechts</b>. Geteilt durch 10, 100, 1000: das Komma wandert nach <b>links</b>. Beim Addieren schreibst du <b>Komma unter Komma</b>.",
      bs: [["3,4 × 100", "340"], ["56 : 1000", "0,056"], ["2,5 + 0,75", "3,25"]], mk: "Mal → Komma rechts, geteilt → Komma links." },
    { kl: 6, ic: "🔍", ti: "Teilbarkeit auf einen Blick", tr: null,
      re: "<b>2</b>: letzte Ziffer gerade. <b>5</b>: endet auf 0 oder 5. <b>10</b>: endet auf 0. <b>3</b>: Quersumme durch 3 teilbar. <b>9</b>: Quersumme durch 9 teilbar. <b>4</b>: die letzten zwei Ziffern durch 4 teilbar.",
      bs: [["Ist 372 durch 3 teilbar?", "3 + 7 + 2 = 12 → ja"], ["Ist 518 durch 4 teilbar?", "18 : 4 geht nicht → nein"]], mk: "Quersumme verrät 3 und 9." },
    { kl: 6, ic: "📏", ti: "Umfang und Fläche", tr: null,
      re: "Rechteck: <b>Fläche A = a × b</b>, <b>Umfang U = 2 × (a + b)</b>. Quadrat: A = a × a. Fläche hat immer <b>Quadrat-Einheiten</b> (cm²), Umfang eine Länge (cm).",
      bs: [["Rechteck 7 cm × 4 cm", "A = 28 cm², U = 22 cm"], ["Quadrat 6 cm", "A = 36 cm², U = 24 cm"]], mk: "Fläche = innen, Umfang = außen herum." },
    { kl: 6, ic: "🧮", ti: "Clever rechnen: 9er, 99er und 5er", tr: "weg",
      re: "Nahe an runden Zahlen? Rechne mit der runden Zahl und <b>gleiche aus</b>. × 5 = × 10 : 2. × 25 = : 4 × 100.",
      bs: [["34 × 99", "34 × 100 − 34 = 3366"], ["46 × 5", "460 : 2 = 230"], ["298 + 145", "300 + 145 − 2 = 443"]], mk: "Erst runden, dann ausgleichen." },
    { kl: 7, ic: "➖", ti: "Negative Zahlen: Vorzeichenregeln", tr: "neg2",
      re: "<b>Minus mal Minus = Plus</b>, <b>Minus mal Plus = Minus</b>, beim Teilen genauso. <b>Minus vor einer Klammer</b> dreht Vorzeichen um: 5 − (−3) = 5 + 3. Auf dem Zahlenstrahl: links ist kleiner.",
      bs: [["−4 × 6", "−24"], ["−3 × (−8)", "24"], ["−28 : (−7)", "4"], ["−7 + 12", "5"]], mk: "Gleiche Vorzeichen → Plus, verschiedene → Minus." },
    { kl: 7, ic: "💯", ti: "Prozentrechnung: Grundwert, Prozentwert, Prozentsatz", tr: "proz",
      re: "<b>Prozentwert = Grundwert × Prozentsatz</b> (als Bruch: 25 % = 25/100). Im Kopf: 10 % = durch 10, 50 % = Hälfte, 25 % = Viertel, 1 % = durch 100. Aus 10 % und 5 % wird 15 %.",
      bs: [["25 % von 80", "80 : 4 = 20"], ["15 % von 60", "10 % = 6, 5 % = 3 → 9"], ["Preis 80 €, 20 % Rabatt", "20 % = 16 → 64 €"]], mk: "Erst 10 % oder 1 % bilden, dann zusammensetzen." },
    { kl: 7, ic: "⚖️", ti: "Dreisatz", tr: null,
      re: "Bei <b>proportionalen</b> Aufgaben (doppelt so viel, doppelter Preis): erst auf <b>eine Einheit</b> zurückrechnen, dann auf die gesuchte Menge hochrechnen. Bei <b>umgekehrt proportionalen</b> (mehr Arbeiter, weniger Zeit) multiplizierst du statt zu teilen.",
      bs: [["3 Hefte kosten 4,50 €. 5 Hefte?", "1 Heft = 1,50 € → 5 Hefte = 7,50 €"], ["4 Arbeiter brauchen 6 Tage. 3 Arbeiter?", "4 × 6 = 24 Tage für einen → 24 : 3 = 8 Tage"]], mk: "Auf 1 runterrechnen, dann hoch." },
    { kl: 7, ic: "🧩", ti: "Gleichungen lösen", tr: null,
      re: "Was du auf der einen Seite machst, machst du auch auf der anderen (Äquivalenzumformung). Erst Plus/Minus wegräumen, dann × oder : durch die Zahl vor dem x.",
      bs: [["3x + 5 = 20", "−5 → 3x = 15, : 3 → x = 5"], ["x : 4 − 2 = 3", "+2 → x : 4 = 5, × 4 → x = 20"]], mk: "Beide Seiten, gleiche Rechnung." },
    { kl: 7, ic: "📐", ti: "Winkel im Dreieck und Viereck", tr: null,
      re: "Die Winkel im <b>Dreieck</b> ergeben immer <b>180°</b>, im <b>Viereck 360°</b>. Nebenwinkel ergeben 180°, Scheitelwinkel sind gleich groß.",
      bs: [["Dreieck mit 50° und 70°", "dritter Winkel = 180° − 120° = 60°"], ["Gleichschenklig, Spitze 40°", "(180° − 40°) : 2 = 70° je Basiswinkel"]], mk: "Dreieck 180, Viereck 360." },
    { kl: 8, ic: "📈", ti: "Lineare Funktionen: y = m·x + b", tr: "lin",
      re: "Der Graph ist eine <b>Gerade</b>. <b>b</b> ist der y-Achsenabschnitt (hier schneidet sie die y-Achse), <b>m</b> die Steigung: Gehe 1 nach rechts, dann m nach oben (bei negativem m nach unten).",
      bs: [["y = 2x + 3", "Start bei 3, bei x = 4: y = 11"], ["y = −3x + 1, x = 2", "y = −6 + 1 = −5"]], mk: "b = Start, m = Schritt pro 1 nach rechts." },
    { kl: 8, ic: "🧮", ti: "Potenzen und Wurzeln", tr: "pot",
      re: "<b>aⁿ</b> bedeutet n-mal a malnehmen. Gleiche Basis beim Malnehmen: Hochzahlen <b>addieren</b>. Beim Teilen: <b>subtrahieren</b>. Die Wurzel ist die Umkehrung des Quadrats: √49 = 7, weil 7² = 49. <b>10ⁿ</b> = 1 mit n Nullen.",
      bs: [["2⁵", "2 × 2 × 2 × 2 × 2 = 32"], ["3² × 3³", "3⁵ = 243"], ["√144", "12"], ["10⁴", "10.000"]], mk: "Potenz = wiederholtes Malnehmen." },
    { kl: 8, ic: "✖️", ti: "Binomische Formeln", tr: "binom",
      re: "<b>(a + b)² = a² + 2ab + b²</b><br><b>(a − b)² = a² − 2ab + b²</b><br><b>(a + b)(a − b) = a² − b²</b><br>Das Mittelglied 2ab vergisst man am häufigsten! Im Kopf nützlich: 51² = 50² + 2·50 + 1.",
      bs: [["51²", "2500 + 100 + 1 = 2601"], ["19 × 21", "(20 − 1)(20 + 1) = 400 − 1 = 399"], ["(x + 3)²", "x² + 6x + 9"]], mk: "Quadrat von Summe: zwei Quadrate und ein Doppeltes." },
    { kl: 8, ic: "📐", ti: "Satz des Pythagoras", tr: "pyth",
      re: "Im <b>rechtwinkligen</b> Dreieck gilt <b>a² + b² = c²</b>. c ist die <b>Hypotenuse</b> (gegenüber dem rechten Winkel, die längste Seite), a und b sind die Katheten. Bekannte Zahlentripel: 3-4-5, 6-8-10, 5-12-13, 8-15-17.",
      bs: [["Katheten 6 und 8", "36 + 64 = 100 → c = 10"], ["Hypotenuse 13, Kathete 5", "169 − 25 = 144 → 12"]], mk: "Quadrate der Katheten ergeben das Quadrat der Hypotenuse." },
    { kl: 8, ic: "⭕", ti: "Kreis: Umfang und Fläche", tr: null,
      re: "<b>Umfang U = 2 · π · r</b> (= π · d), <b>Fläche A = π · r²</b>. π ≈ 3,14. Vorsicht: r ist der Radius (halber Durchmesser), beim Flächen-Rechnen wird nur der Radius quadriert.",
      bs: [["r = 5 cm", "U ≈ 31,4 cm, A ≈ 78,5 cm²"], ["d = 10 cm", "r = 5 cm, A ≈ 78,5 cm²"]], mk: "Radius zuerst, π kommt immer dazu." },
    { kl: 8, ic: "🎲", ti: "Wahrscheinlichkeit", tr: null,
      re: "Bei gleich wahrscheinlichen Ergebnissen: <b>P = günstige Fälle : alle Fälle</b>. Immer zwischen 0 und 1 (oder 0 % und 100 %). Bei zwei Stufen (Baumdiagramm): entlang des Pfades <b>multiplizieren</b>, verschiedene Pfade <b>addieren</b>.",
      bs: [["Würfel: gerade Zahl", "3 von 6 → 1/2 = 50 %"], ["Zweimal 6 hintereinander", "1/6 × 1/6 = 1/36"]], mk: "Pfad: mal. Mehrere Pfade: plus." }
  ];
  function wissen() {
    var list = WIS.filter(function (w) { return w.kl === wCls; });
    return '<section class="card"><div class="eyebrow">Mathe-Wissen</div><h2 style="margin:4px 0 6px">📘 Das Wichtigste zum Merken</h2>' +
      '<p class="small muted" style="margin:0 0 10px">Kurz erklärt, mit Beispielen. Bei vielen Themen gibt es gleich eine passende Übung.</p>' +
      '<div class="row wrap" style="gap:6px;margin-bottom:12px">' + [6, 7, 8].map(function (k) { return '<button class="chip" data-act="kopfcls" data-v="' + k + '" aria-pressed="' + (wCls === k) + '">Klasse ' + k + '</button>'; }).join("") + '</div>' +
      list.map(function (w, i) {
        return '<details class="kwis" data-w="' + w.kl + '-' + i + '"><summary><span class="kwi">' + w.ic + '</span><b>' + w.ti + '</b></summary><div class="kwb"><p>' + w.re + '</p>' +
          '<div class="kwx">' + w.bs.map(function (b) { return '<div><span>' + b[0] + '</span><i>' + b[1] + '</i></div>'; }).join("") + '</div><p class="kwm">💡 ' + w.mk + '</p>' +
          (w.tr ? '<button class="btn soft" data-act="kopfgo" data-v="' + (w.tr === "weg" ? "weg" : "blitz") + '"' + (w.tr !== "weg" ? ' data-only="' + w.tr + '"' : '') + '>Üben: ' + (TN[w.tr] || "Rechenwege") + '</button>' : '') + '</div></details>';
      }).join("") + '</section>';
  }
  function setWissCls(k) { wCls = +k >= 6 && +k <= 8 ? +k : 6; }
  function info() {   // Eltern-Dashboard (später): Rekorde und Schwächen je Aufgabenart
    var k = VT.state.kopf; if (!k) return null;
    var weak = Object.keys(k.f || {}).map(function (t) { return { k: TN[t] || t, no: k.f[t].no || 0, ok: k.f[t].ok || 0 }; }).filter(function (x) { return x.no > 0; }).sort(function (a, b) { return (b.no - b.ok * 0.5) - (a.no - a.ok * 0.5); }).slice(0, 6);
    return { best: k.best || {}, weak: weak };
  }

  global.VTK = { panel: panel, dayPool: dayPool, opStats: opStats, wissen: wissen, start: start, setLevel: setLevel, setWissCls: setWissCls, close: close, info: info, _gen: GEN, _explain: explain, _tn: TN, _wis: WIS, _types: LV };
})(window);
