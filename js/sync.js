/* Sync: sendet den Lernverlauf an den Wordy-Server (Dashboard).
   Offline-zuerst: Ereignisse landen in einer Warteschlange und gehen raus, sobald es Netz gibt.
   Ohne Verbindung zum Server passiert nichts, die App arbeitet wie bisher. */
(function (g) {
  "use strict";
  var VT = g.VT, W = g.WordySync = { ctx: null }, timer = null, busy = false, lastSnap = 0;
  var MAX_Q = 4000, BATCH = 200;

  function pid() { try { return VT.profiles().active; } catch (e) { return "p1"; } }
  function lsGet(k) { try { return JSON.parse(g.localStorage.getItem(k)); } catch (e) { return null; } }
  function lsSet(k, v) { try { g.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function cfg() { return lsGet("wordy.sync." + pid()); }
  function queue() { return lsGet("wordy.q." + pid()) || []; }
  function saveQ(a) { lsSet("wordy.q." + pid(), a.slice(-MAX_Q)); }
  /* Kennung dieses Geräts/Browsers (nur zum Erkennen, ob ein anderes Gerät zuletzt gespeichert hat) */
  function devId() { try { var d = g.localStorage.getItem("wordy.dev"); if (!d) { d = "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); g.localStorage.setItem("wordy.dev", d); } return d; } catch (e) { return "dx"; } }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  W.connected = function () { var c = cfg(); return !!(c && c.url && c.token); };
  W.info = function () { var c = cfg() || {}; return { connected: W.connected(), hold: !!c.hold, name: c.name || "", url: c.url || "", last: c.last || 0, pending: queue().length, error: c.err || "", stateAt: c.stateAt || 0, stateErr: c.stateErr || "", hidden: !!c.hidden }; };

  /* Ereignis vormerken (nur wenn verbunden) */
  W.log = function (kind, d) {
    if (!W.connected() || (cfg() || {}).hidden) return;   // "nur sichern": keine Lernereignisse senden
    var q = queue(), data = d || {};
    if (W.ctx && W.ctx.mode && !data.m) data.m = W.ctx.mode;
    q.push({ i: uid(), t: Date.now(), k: kind, d: data });
    saveQ(q);
    if (q.length >= 25) flush(); else if (!timer) timer = setTimeout(function () { timer = null; flush(); }, 20000);
  };

  /* Zeitgrenze für Server-Anfragen: eine hängende Verbindung blockiert sonst die Warteschlange (busy) bis zum Browser-Timeout */
  function tfetch(url, o, ms) {
    if (!g.AbortController) return g.fetch(url, o);
    var ac = new g.AbortController(), t = setTimeout(function () { ac.abort(); }, ms || 60000); o = o || {}; o.signal = ac.signal;
    return g.fetch(url, o).then(function (r) { clearTimeout(t); return r; }, function (e) { clearTimeout(t); throw e; });
  }
  function post(c, path, body, keep) {
    return tfetch(c.url + path, { method: "POST", keepalive: !!keep, headers: { "Content-Type": "application/json", Authorization: "Bearer " + c.token }, body: JSON.stringify(body) });
  }
  function setCfg(patch) { var c = cfg(); if (!c) return; for (var k in patch) c[k] = patch[k]; lsSet("wordy.sync." + pid(), c); }

  function flush(keep) {
    var c = cfg();
    if (!c || !c.token || busy || c.hold || !g.fetch) return Promise.resolve(false);
    var q = queue(); if (!q.length) return Promise.resolve(true);
    busy = true;
    var batch = q.slice(0, BATCH);
    return post(c, "/api/events", { events: batch }, keep).then(function (r) {
      if (r.status === 401) { setCfg({ err: "Die Verbindung wurde von den Eltern getrennt." }); throw new Error("401"); }
      if (!r.ok) throw new Error(String(r.status));
      var cur = queue(), sent = {}; batch.forEach(function (e) { sent[e.i] = 1; });
      saveQ(cur.filter(function (e) { return !sent[e.i]; }));
      setCfg({ last: Date.now(), err: "" });
      busy = false;
      return queue().length ? flush(keep) : true;
    }).catch(function (e) { busy = false; if (String(e.message) !== "401") setCfg({ err: "Server gerade nicht erreichbar, es wird später erneut versucht." }); return false; });
  }
  W.flush = function () { return flush(false); };

  /* Stand der Wörter, Einheiten und Münzen: damit sieht man auch, was schon vor der Verbindung gelernt war */
  W.snapshot = function () {
    var c = cfg(); if (!c || !c.token || c.hold || c.stale || !g.fetch) return Promise.resolve(false);   // stale = anderes Gerät hat neueren Stand (Nutzer entscheidet), hold = Verbindung wartet auf Entscheidung (Wiederherstellen oder bewusst überschreiben)
    var st = VT.state, words = {}, units = {}, id;
    if (c.hidden) return Promise.resolve(false);
    var fresh = VT.isFresh();   // ein leerer Stand (neues Gerät) darf Wörter und Übersicht auf dem Server nicht überschreiben; die Einheitenliste ist unkritisch und geht immer mit
    for (id in st.w) { var r = st.w[id]; if (r && r.reps != null) words[id] = [VT.levelOf(id), r.ok || 0, r.no || 0, r.last || 0, r.m || 0]; }
    VT.units().forEach(function (u) { units[u.id] = { id: u.id, title: u.title, k: u.track === "eigen" ? "Eigene Listen" : u.k, total: u.words.length }; });   // alle Einheiten (Schule, Beruf, eigene Listen), damit Ziele und Lernpläne jede wählen können
    var rk = VT.rankOf(st.xp), d = st.daily || {};
    var meta = {
      name: st.profile.name || "", title: st.profile.title || "", avatar: st.profile.avatar || "", acc: VT.accOf ? VT.accOf(st.profile.avatar) : {}, stk: (VT.stickers ? VT.stickers() : []).slice(0, 10), stkAcc: VT.stickerAcc ? VT.stickerAcc() : {}, mal: VT.malInfo ? VT.malInfo() : null, wiss: VT.wissInfo ? (function () { var i = VT.wissInfo(); return { n: i.n, right: i.right, secToday: i.secToday, secMax: i.secMax }; })() : null, booster: VT.boostInfo ? VT.boostInfo() : null, streak: VT.streakInfo ? VT.streakInfo() : null, look: VT.lookInfo ? VT.lookInfo() : null, frame: st.profile.frame || "none", coins: st.coins, xp: st.xp, rank: rk.rank ? rk.rank.n : "", streak: st.streak.count, best: st.streak.best,
      track: st.settings.track || "schule", goalMin: VT.goalMin ? VT.goalMin() : st.settings.goalMin, todaySec: d.sec || 0, todayItems: d.items || 0, owned: (st.profile.owned || []).length,
      pass: VT.passMeta ? VT.passMeta() : null, shop: VT.shopList ? VT.shopList() : [], shopCat: VT.shopCatalog ? VT.shopCatalog() : [], gifts: Object.keys(st.goalsDone || {}).filter(function (k) { return k.indexOf("gift") === 0; }).map(function (k) { return k.slice(4); }), wish: (VT.wish && VT.wish()) ? VT.wish().label || VT.wish().id : "", klassen: st.settings.klassen, version: g.WORDY_VERSION || "", totals: st.totals, path: VT.pathProgress ? Object.assign(VT.pathProgress(), { sections: VT.pathSections(), bosses: VT.bossLog ? VT.bossLog() : [] }) : null
    };
    lastSnap = Date.now();
    var cat = Object.keys(units).map(function (k) { return units[k]; });
    var body = fresh ? { catalog: cat } : { words: words, catalog: cat, meta: meta }, tp = textsPayload();
    if (tp.sig !== c.textsSig) body.texts = tp.texts;
    return post(c, "/api/snapshot", body).then(function (r) { if (r.ok && body.texts) setCfg({ textsSig: tp.sig }); return r.ok; }).catch(function () { return false; });
  };


  /* ---------- Ziele und Lernpläne der Eltern ---------- */
  var lastPull = 0;
  function addDays(d, n) { var a = d.split("-").map(Number); return new Date(Date.UTC(a[0], a[1] - 1, a[2] + n)).toISOString().slice(0, 10); }
  function monday(d) { var a = d.split("-").map(Number), wd = (new Date(Date.UTC(a[0], a[1] - 1, a[2])).getUTCDay() + 6) % 7; return addDays(d, -wd); }
  function dayDiff(a, b) { return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000); }
  function dayStat(k) { var st = VT.state; return st.daily && st.daily.date === k ? st.daily : st.history[k]; }
  W.remote = function () { return lsGet("wordy.cfg." + pid()) || { goals: [], plans: [] }; };

  W.progress = function (goal) {
    var cur = 0, i, h;
    if (goal.kind === "unit") {
      var total = 0, ok = 0;
      VT.units().forEach(function (u) {
        if (goal.scope.indexOf(u.id) < 0) return;
        total += u.words.length;
        for (i = 0; i < u.words.length; i++) if (VT.levelOf(u.id + "#" + i) >= 3) ok++;
      });
      cur = total ? Math.round(ok * 100 / total) : 0;
    } else {
      for (i = 0; i < 7; i++) {
        h = dayStat(addDays(goal.week, i)); if (!h) continue;
        if (goal.kind === "minutes") cur += (h.sec || 0) / 60;
        else if (goal.kind === "days") { if ((h.sec || 0) >= 300) cur++; }
        else if (goal.kind === "newwords") cur += h.deep || 0;   // wiedererkannte Wörter (nicht nur angesehene)
      }
      cur = Math.round(cur);
    }
    return { cur: cur, pct: Math.min(100, Math.round(cur * 100 / Math.max(1, goal.target))) };
  };
  W.planInfo = function (pl) {
    var total = 0, ok = 0, today = VT.today();
    VT.words().forEach(function (w) { if (pl.units.indexOf(w.unit) >= 0) { total++; if (VT.levelOf(w.id) >= 3) ok++; } });
    var days = dayDiff(today, pl.exam), learnDays = Math.max(1, days);
    return { total: total, ok: ok, pct: total ? Math.round(ok * 100 / total) : 0, days: days, quota: Math.ceil((total - ok) / learnDays) };
  };
  W.currentGoals = function () { var mon = monday(VT.today()); return W.remote().goals.filter(function (g) { return g.week === mon; }); };
  /* Plan für heute: Elternplan des lokalen Wochentags (Mo = 0), sonst der automatische Plan */
  W.dayplan = function () {
    var r = W.remote(), ok = function (x) { return x && x.blocks && x.blocks.length ? x : null; }, wk = r && r.dayplanWeek;
    if (wk && wk.some(Boolean)) return ok(wk[(new Date().getDay() + 6) % 7]) || ok(r.dayplanAuto);
    return ok(r && r.dayplan);
  };
  W.activePlans = function () { var t = VT.today(); return W.remote().plans.filter(function (p) { return p.exam >= t; }); };

  /* Shop-Artikel als Belohnung: ins Eigentum legen (falls noch nicht vorhanden), gibt den Namen für die Meldung zurück */
  function giveItem(id) {
    if (!id || !VT.grantItem) return "";
    var it = VT.itemById(id); if (!it) return "";
    VT.grantItem(id); return it.label;
  }
  /* Prüft Ziele und Pläne; vergibt Bonusmünzen genau einmal */
  W.check = function () {
    if (!W.connected()) return;
    var st = VT.state, got = [];
    if (!st.goalsDone) st.goalsDone = {};
    W.currentGoals().forEach(function (g) {
      var key = "g" + g.id; if (st.goalsDone[key]) return;
      if (W.progress(g).cur >= g.target) { st.goalsDone[key] = 1; VT.parentCoins(g.coins); W.log("goal", { id: g.id, done: 1 }); got.push({ title: g.title, coins: g.coins, kind: "goal", item: giveItem(g.item) }); }
    });
    W.activePlans().forEach(function (pl) {
      var key = "p" + pl.id; if (st.goalsDone[key]) return;
      if (W.planInfo(pl).pct >= 90) { st.goalsDone[key] = 1; VT.parentCoins(pl.coins); W.log("plan", { id: pl.id, done: 1 }); got.push({ title: pl.title, coins: pl.coins, kind: "plan", item: giveItem(pl.item) }); }
    });
    var wp = VT.weekPlan && VT.weekPlan();   // Wochenzeitplan: Bonus, wenn genug Plan-Tage geschafft sind (mindestens 80 %, aufgerundet)
    if (wp && wp.bonus > 0) {
      var wkey = "wp" + monday(VT.today());
      if (!st.goalsDone[wkey]) {
        var pd = 0, ok = 0, hh, i2;
        for (i2 = 0; i2 < 7; i2++) { if (wp.min[i2] > 0) { pd++; hh = dayStat(addDays(monday(VT.today()), i2)); if (hh && (hh.sec || 0) >= wp.min[i2] * 60) ok++; } }
        if (pd && ok >= Math.max(1, Math.ceil(pd * 0.8))) { st.goalsDone[wkey] = 1; VT.parentCoins(wp.bonus); W.log("goal", { id: "wp", done: 1 }); got.push({ title: "Plan-Tage der Woche", coins: wp.bonus, kind: "week" }); }
      }
    }
    (W.remote().gifts || []).forEach(function (gf) {   // Extramünzen der Eltern, genau einmal
      var key = "gift" + gf.id; if (st.goalsDone[key]) return;
      st.goalsDone[key] = 1; VT.parentCoins(gf.coins); W.log("gift", { id: gf.id, coins: gf.coins });
      got.push({ title: gf.note || "Extramünzen von den Eltern", note: gf.note || "", coins: gf.coins, kind: "gift" });
    });
    if (got.length) { VT.save(true); if (g.WordyHooks && g.WordyHooks.onReward) g.WordyHooks.onReward(got); }
  };

  /* Modus (sichtbar oder „nur sichern“) vom Dashboard übernehmen: die Eltern können ihn dort jederzeit umstellen */
  var lastMode = 0;
  W.syncMode = function (force) {
    var c = cfg(); if (!c || !c.token || !g.fetch) return Promise.resolve(false);
    if (!force && Date.now() - lastMode < 60000) return Promise.resolve(false);
    lastMode = Date.now();
    return post(c, "/api/ping", {}).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || typeof j.hidden !== "boolean") return false;
      var was = !!c.hidden;
      if (j.hidden === was && (!j.name || j.name === c.name)) return false;
      setCfg({ hidden: j.hidden, name: j.name || c.name });
      if (j.hidden) { saveQ([]); }   // nichts mehr senden, was noch wartet
      else if (was) { W.snapshot().then(function () { return flush(false); }).then(function () { return W.pull(true); }).then(function () { return W.pushState(true); }); }
      if (j.hidden !== was && g.WordyHooks && g.WordyHooks.onMode) g.WordyHooks.onMode(j.hidden);
      return true;
    }).catch(function () { return false; });
  };

  W.pull = function (force) {
    var c = cfg(); if (!c || !c.token || !g.fetch || c.hidden) return Promise.resolve(false);
    if (!force && Date.now() - lastPull < 3 * 60000) return Promise.resolve(false);
    lastPull = Date.now();
    return tfetch(c.url + "/api/sync", { headers: { Authorization: "Bearer " + c.token } }, 30000)
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (j) { lsSet("wordy.cfg." + pid(), { goals: j.goals || [], plans: j.plans || [], pathUnits: j.pathUnits || [], weekPlan: j.weekPlan || null, bossDiff: j.bossDiff || "normal", selfChoose: !!j.selfChoose, shop: j.shop || null, seasonPlan: j.seasonPlan || null, lookForce: j.lookForce || "", advent: j.advent || null, math: j.math || null, coinFactor: j.coinFactor || 1, realBooster: j.realBooster || "auto", endgame: j.endgame || null, gifts: j.gifts || [], season: j.season || null, dayplan: j.dayplan || null, dayplanWeek: j.dayplanWeek || null, dayplanAuto: j.dayplanAuto || null, t: Date.now() }); W.check(); if (g.WordyHooks && g.WordyHooks.onChange) g.WordyHooks.onChange(); return true; })
      .catch(function () { return false; });
  };

  /* Wörter der Einheiten im Klartext, damit das Dashboard sie anzeigen kann (nur wenn sich etwas geändert hat) */
  function textsPayload() {
    var out = {}, sig = "";
    VT.units().forEach(function (u) {   // alle Einheiten: zusammen unter 100 KB
      out[u.id] = u.words.map(function (w) { return [w[0], w[1]]; }); sig += u.id + ":" + u.words.length + ";";
    });
    return { texts: out, sig: sig };
  }


  /* ---------- Vollständige Sicherung des Lernstands auf dem Server ---------- */
  var lastState = 0;
  function api(c, method, path, body) {
    return tfetch(c.url + path, { method: method, headers: { "Content-Type": "application/json", Authorization: "Bearer " + c.token }, body: body ? JSON.stringify(body) : undefined });
  }
  W.pushState = function (force) {
    var c = cfg(); if (!c || !c.token || c.hold || c.stale || !g.fetch) return Promise.resolve(false);
    if (VT.isFresh()) return Promise.resolve(false);
    if (!force && Date.now() - lastState < 10 * 60000) return Promise.resolve(false);
    lastState = Date.now();
    return api(c, "PUT", "/api/state", { state: VT.state, dev: devId(), base: c.headTs || 0 }).then(function (r) {
      if (r.status === 409) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (j && j.code === "stale") { setCfg({ stale: true, staleHead: j.head || null }); stale(j.head || null); return false; }
          setCfg({ stateErr: "Der Server hat einen Lernstand mit Fortschritt. Bitte unter Setup zuerst wiederherstellen." }); return false;
        });
      }
      if (!r.ok) throw new Error(String(r.status));
      return r.json().catch(function () { return {}; }).then(function (j) { setCfg({ stateAt: Date.now(), stateErr: "", headTs: j.ts || c.headTs || 0 }); return true; });
    }).catch(function () { lastState = 0; return false; });
  };
  /* Hat ein anderes Gerät zuletzt gespeichert und liegt dort mehr Fortschritt? Dann meldet onStale(head, lokal) – beim Öffnen und Zurückkehren in die App */
  function stale(h) { try { if (g.WordyHooks && g.WordyHooks.onStale) g.WordyHooks.onStale(h); } catch (e) {} }
  var lastHead = 0;
  W.checkStale = function (force) {
    var c = cfg(); if (!c || !c.token || c.hold || !g.fetch) return Promise.resolve(false);
    if (c.stale && c.staleHead) { stale(c.staleHead); return Promise.resolve(true); }
    if (!force && Date.now() - lastHead < 45000) return Promise.resolve(false);
    lastHead = Date.now();
    return api(c, "GET", "/api/state/head").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var h = j && j.head; if (!h || !h.dev || h.dev === devId() || !(h.ts > (c.headTs || 0))) return false;
      if ((h.xp || 0) > (VT.state.xp || 0)) { setCfg({ stale: true, staleHead: h }); stale(h); return true; }
      setCfg({ headTs: h.ts }); return false;   // dieses Gerät ist weiter: es übernimmt beim nächsten Speichern
    }).catch(function () { return false; });
  };
  /* „Hier weitermachen“: Stand dieses Geräts behalten, der andere wird beim nächsten Speichern ersetzt */
  W.takeOver = function () {
    var c = cfg(); var h = c && c.staleHead; setCfg({ stale: false, staleHead: null, headTs: h ? h.ts : (c && c.headTs) || 0 });
    return W.snapshot().then(function () { return W.pushState(true); });
  };
  W.stateList = function () {
    var c = cfg(); if (!c || !c.token) return Promise.resolve([]);
    return api(c, "GET", "/api/state/list").then(function (r) { return r.ok ? r.json() : { items: [] }; }).then(function (j) { return j.items || []; }).catch(function () { return []; });
  };
  W.restore = function (day) {
    var c = cfg(); if (!c || !c.token) return Promise.resolve({ error: "Nicht verbunden." });
    return api(c, "GET", "/api/state" + (day ? "?day=" + encodeURIComponent(day) : "")).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok) return { error: x.j && x.j.error || "Wiederherstellen hat nicht geklappt." };
        var res = VT.restoreState(x.j.state); if (res.error) return res;
        setCfg({ stateErr: "", hold: false, stale: false, staleHead: null, headTs: x.j.ts || 0 }); lastState = 0;
        return W.snapshot().then(function () { return W.pull(true); }).then(function () { return { ok: true, ts: x.j.ts, coins: x.j.coins }; });
      }).catch(function () { return { error: "Der Server ist nicht erreichbar." }; });
  };

  /* Verbinden mit dem Code der Eltern: "https://server#ABCD-EFGH" */
  /* Feedback: Rückmeldung an das Wordy-Team (Eltern/Lehrkräfte), eigene Rückmeldungen mit Status und Antwort */
  W.fbSend = function (kind, text) {
    var c = cfg(); if (!c || !c.token || !g.fetch) return Promise.resolve({ error: "Nicht mit dem Server verbunden." });
    return api(c, "POST", "/api/feedback", { kind: kind, text: text, ver: g.WORDY_VERSION || "", device: (g.navigator && g.navigator.userAgent || "").slice(0, 70) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok ? { ok: true } : { error: j.error || "Fehler " + r.status }; }); })
      .catch(function () { return { error: "Der Server ist nicht erreichbar." }; });
  };
  W.fbList = function () {
    var c = cfg(); if (!c || !c.token || !g.fetch) return Promise.resolve([]);
    return api(c, "GET", "/api/feedback").then(function (r) { return r.json(); }).then(function (j) { return j.items || []; }).catch(function () { return []; });
  };
  /* Freunde und Duelle: Anfrage an die Social-Schnittstelle des Servers (Antwort als Objekt, Fehler mit lesbarer Meldung) */
  W.push = function (method, body) {   // Tägliche Erinnerung: Abo und Einstellungen beim Server
    var c = cfg(); if (!c || !c.token || !g.fetch) return Promise.reject(new Error("Nicht mit dem Server verbunden."));
    return api(c, method, "/api/push", body).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || "Fehler " + r.status); return j; }); });
  };
  W.social = function (method, path, body) {
    var c = cfg(); if (!c || !c.token || !g.fetch) return Promise.reject(new Error("Nicht mit dem Server verbunden."));
    return api(c, method, "/api/social" + path, body).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || "Fehler " + r.status); return j; }); });
  };
  W.pair = function (text) {
    var s = String(text || "").trim(), m = s.match(/^(https?:\/\/[^\s#]+?)\/?#?\s*([A-Za-z0-9]{4}-?[A-Za-z0-9]{4})$/);
    if (!m) return Promise.resolve({ error: "Bitte den ganzen Code einfügen, so wie ihn das Dashboard zeigt (Adresse und Code)." });
    var url = m[1].replace(/\/+$/, "");
    return g.fetch(url + "/api/pair", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: m[2], device: (g.navigator && g.navigator.userAgent || "").slice(0, 70) }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok) return { error: x.j && x.j.error || "Verbinden hat nicht geklappt." };
        return finishPair(url, x.j.token, x.j.name, !!x.j.hidden);
      }).catch(function () { return { error: "Der Server ist nicht erreichbar. Gibt es Netz, und stimmt die Adresse?" }; });
  };
  /* gemeinsamer Abschluss: Token speichern, ersten Abgleich machen, ggf. Sicherungen anbieten */
  /* Schutz: Liegt auf dem Server ein deutlich größerer Lernstand als hier, wird nichts gesendet (hold), bis wiederhergestellt oder bewusst weitergemacht wird */
  W.release = function () {
    setCfg({ hold: false });
    return W.snapshot().then(function () { return flush(false); }).then(function () { return W.pull(true); }).then(function () { return W.pushState(true); });
  };
  function finishPair(url, token, name, hidden) {
    lsSet("wordy.sync." + pid(), { url: url, token: token, name: name, last: 0, hidden: !!hidden });
    W.log("hello", { v: g.WORDY_VERSION || "" });
    if (!hidden) return W.stateList().then(function (l) {
      var srv = l.reduce(function (m, x) { return Math.max(m, x.words || 0); }, 0), mine = Object.keys(VT.state.w).length;
      if (srv >= 20 && mine < srv * 0.6) { setCfg({ hold: true }); return { ok: true, name: name, backups: l, hold: true, mine: mine, max: srv }; }
      return finishPair2(name);
    });
    return finishPair2(name);
  }
  function finishPair2(name) {
    if (VT.isFresh()) return W.snapshot().then(function () { return flush(false); }).then(function () { return W.pull(true); }).then(function () { return W.stateList(); }).then(function (l) { return { ok: true, name: name, backups: l }; });
    return W.snapshot().then(function () { return flush(false); }).then(function () { return W.pull(true); }).then(function () { W.pushState(true); return { ok: true, name: name }; });
  }
  /* Kind meldet das Gerät selbst an: kurzer Code für die Eltern, danach holt sich das Gerät sein Token */
  function deviceLabel() {
    var u = (g.navigator && g.navigator.userAgent) || "", os = /iPhone/.test(u) ? "iPhone" : /iPad/.test(u) ? "iPad" : /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac OS/.test(u) ? "Mac" : /Linux/.test(u) ? "Linux" : "Gerät";
    var br = /EdgA?\//.test(u) ? "Edge" : /OPR\//.test(u) ? "Opera" : /Firefox|FxiOS/.test(u) ? "Firefox" : /Chrome|CriOS/.test(u) ? "Chrome" : /Safari/.test(u) ? "Safari" : "";
    return br ? os + " · " + br : os;
  }
  var PAIR_SERVER = "https://track.wordy.explusmore.com";
  W.pairStart = function (name) {
    if (!g.fetch) return Promise.resolve({ error: "Dieses Gerät kann das nicht." });
    return g.fetch(PAIR_SERVER + "/api/pair/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ device: deviceLabel(), name: /^Spieler \d+$/.test(String(name || "")) ? "" : String(name || "").slice(0, 20) }) })
      .then(function (r) { return r.json().then(function (j) { return r.ok ? { ok: true, id: j.id, secret: j.secret, code: j.code, expires: j.expires } : { error: j.error || "Fehler " + r.status }; }); })
      .catch(function () { return { error: "Der Server ist nicht erreichbar. Gibt es Netz?" }; });
  };
  W.pairPoll = function (req) {
    return g.fetch(PAIR_SERVER + "/api/pair/request/" + req.id + "?secret=" + encodeURIComponent(req.secret))
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok) return { status: "error" };
        if (x.j.status !== "approved") return { status: x.j.status };
        return finishPair(PAIR_SERVER, x.j.token, x.j.name, !!x.j.hidden).then(function (r) { r.status = "approved"; return r; });
      }).catch(function () { return { status: "offline" }; });
  };
  W.pairServer = PAIR_SERVER;
  W.disconnect = function () { try { g.localStorage.removeItem("wordy.sync." + pid()); g.localStorage.removeItem("wordy.q." + pid()); g.localStorage.removeItem("wordy.cfg." + pid()); } catch (e) {} };

  /* Aus der App: Ende einer Lernrunde */
  W.sessionEnd = function (d) {
    try { if (g.WordyHooks && g.WordyHooks.onSession) g.WordyHooks.onSession(d); } catch (e) {}   // z. B. Tagesplan abhaken
    if (!W.connected()) return;
    if ((cfg() || {}).hidden) { W.pushState(true); return; }
    W.log("ss", d);
    W.check();
    flush(false).then(function () { return W.snapshot(); }).then(function () { return W.pull(true); }).then(function () { return W.pushState(true); });
  };
  /* Einmaleins-Runde beendet (js/einmaleins.js): als eigenes Ereignis "mal" melden, damit das Dashboard es getrennt von den Lernrunden zeigt */
  W.malEnd = function (d) {
    if (!W.connected() || (cfg() || {}).hidden) return;
    W.log("mal", d);
    flush(false).then(function () { return W.snapshot(); });
  };
  /* Wissens-Häppchen gelesen (js/wissen.js): eigenes Ereignis "wiss"; die gezählte Lesezeit (cs) ist Teil der Lernzeit */
  W.wissEnd = function (d) {
    if (!W.connected() || (cfg() || {}).hidden) return;
    W.log("wiss", d);
    flush(false).then(function () { return W.snapshot(); });
  };
  /* Aussehen (Figur, Sticker, Zubehör) geändert: Übersicht für die Eltern zeitnah nachliefern (nicht erst nach der nächsten Runde) */
  var lookSig = "";
  function lookWatch() {
    try {
      if (!VT.lookInfo || !W.connected()) return;
      var sig = JSON.stringify([VT.lookInfo(), VT.state.profile.avatar, VT.stickerAcc ? VT.stickerAcc() : 0]);
      if (!lookSig) { lookSig = sig; return; }
      if (sig !== lookSig) { lookSig = sig; W.snapshot(); }
    } catch (e) {}
  }
  setInterval(lookWatch, 30000);
  document.addEventListener("visibilitychange", function () { if (document.hidden) lookWatch(); });
  W.maybeSnapshot = function () { if (W.connected() && Date.now() - lastSnap > 10 * 60000) W.snapshot(); };

  g.addEventListener("visibilitychange", function () { if (g.document.visibilityState === "hidden") { flush(true); W.pushState(false); } else { W.syncMode().then(function () { flush(false); W.pull(false); W.checkStale(false); }); } });
  g.addEventListener("online", function () { flush(false); });
  setTimeout(function () { W.syncMode(true).then(function () { W.checkStale(true).then(function () { flush(false); W.maybeSnapshot(); W.pull(true); }); }); }, 4000);
})(window);
