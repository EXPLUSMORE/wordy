#!/usr/bin/env node
/* Erzeugt den druckbaren Einsteiger-Guide (eine HTML-Seite, A4-tauglich) aus js/onboarding.js (VTOB.GUIDE) und js/film.js (Film „wordy“).
   Aufruf: node tools/make_guide.js [ausgabe.html] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const ctx = { window: {}, document: undefined }; ctx.window.window = ctx.window; ctx.window.VT = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/onboarding.js'), 'utf8'), ctx);
const G = ctx.window.VTOB.GUIDE;
const film = fs.readFileSync(path.join(ROOT, 'js/film.js'), 'utf8').split('id: "wordy"')[1].split('\n    ] },')[0];
const nars = [...film.matchAll(/nar: "((?:[^"\\]|\\.)*)"/g)].map(m => m[1]);
const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const row = t => `<div class="it"><span class="ic">${t.icon}</span><div><b>${e(t.t || t.n)}</b><p>${e(t.x)}</p></div></div>`;
const setRow = t => `<tr><td class="c1">${t.icon} <b>${e(t.t)}</b>${t.must ? ' <span class="must">Pflicht</span>' : ''}</td><td>${e(t.x)}</td><td class="wh">${e(t.where)}</td><td class="ck">☐</td></tr>`;
const html = `<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Wordy Einsteiger-Guide</title>
<style>:root{--ink:#16223A;--mu:#4B5B78;--ac:#E8A400;--bg:#F6F8FC;--card:#fff;--ln:#DDE3EE}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
.pg{max-width:820px;margin:0 auto;padding:28px 22px}.hero{background:linear-gradient(135deg,#16223A,#2B3F6B);color:#fff;border-radius:20px;padding:34px 28px;margin-bottom:22px}.hero h1{margin:0 0 6px;font-size:34px}.hero p{margin:0;color:#D6E0F5;max-width:560px}
.hero .tag{display:inline-block;background:var(--ac);color:#2a1c00;font-weight:800;font-size:12px;letter-spacing:.08em;text-transform:uppercase;border-radius:99px;padding:3px 12px;margin-bottom:12px}
h2{font-size:21px;margin:30px 0 10px;border-bottom:3px solid var(--ac);display:inline-block;padding-bottom:2px}.sec{background:var(--card);border:1px solid var(--ln);border-radius:16px;padding:6px 18px 14px;margin-bottom:16px}
.it{display:flex;gap:14px;padding:11px 0;border-bottom:1px solid var(--ln)}.it:last-child{border:0}.ic{font-size:26px;line-height:1.2}.it p{margin:2px 0 0;color:var(--mu)}
table{width:100%;border-collapse:collapse;font-size:13.5px}th{text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--mu);padding:8px 6px;border-bottom:2px solid var(--ln)}td{padding:9px 6px;border-bottom:1px solid var(--ln);vertical-align:top}.c1{width:27%}.wh{color:var(--mu);width:24%}.ck{width:30px;font-size:20px;text-align:center}
.must{background:var(--ac);color:#2a1c00;font-size:10px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;padding:2px 7px;border-radius:99px}
.story{counter-reset:s}.story div{counter-increment:s;display:flex;gap:12px;padding:8px 0;border-bottom:1px solid var(--ln)}.story div:before{content:counter(s);flex:0 0 26px;height:26px;border-radius:50%;background:#16223A;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px}
.foot{text-align:center;color:var(--mu);font-size:12px;margin:26px 0 0}@media print{body{background:#fff}.pg{padding:0}.sec,.hero{break-inside:avoid}h2{break-after:avoid}}</style>
<div class="pg"><div class="hero"><span class="tag">Einsteiger-Guide</span><h1>${e(G.title)}</h1><p>${e(G.intro)}</p></div>
<h2>Deine ersten Minuten</h2><div class="sec">${G.steps.map(row).join('')}</div>
<h2>Die fünf Reiter</h2><div class="sec">${G.tabs.map(row).join('')}</div>
<h2>Einstellungen: Pflicht und Kür</h2><div class="sec"><table><tr><th>Einstellung</th><th>Wozu</th><th>Wo</th><th></th></tr>${G.settings.map(setRow).join('')}</table></div>
<h2>Münzen, XP und mehr</h2><div class="sec">${G.rewards.map(row).join('')}</div>
<h2>Sicherheit und Hilfe</h2><div class="sec">${G.safety.map(row).join('')}</div>
<h2>Der Kurzfilm „Was ist Wordy?“</h2><div class="sec story">${nars.map(n => `<div><span>${e(n)}</span></div>`).join('')}</div>
<p class="foot">Wordy · Vokabeltrainer · Stand ${new Date().toISOString().slice(0, 10)}</p></div></html>`;
const out = process.argv[2] || path.join(ROOT, 'private/wordy-einsteiger-guide.html');
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, html); console.log('Geschrieben:', out, '(' + nars.length + ' Filmszenen)');
