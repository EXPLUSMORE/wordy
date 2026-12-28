/* Wordy – Offline-Cache. Automatisch erzeugt, nicht von Hand ändern. */
const CACHE = 'wordy-ff031605e7';
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "data/klasse6.js?v=ff031605e7",
  "data/klasse7.js?v=ff031605e7",
  "data/klasse8.js?v=ff031605e7",
  "data/business.js?v=ff031605e7",
  "data/business-basis2.js?v=ff031605e7",
  "data/business-aufbau2.js?v=ff031605e7",
  "data/business-profi2.js?v=ff031605e7",
  "data/smalltalk.js?v=ff031605e7",
  "data/advent.js?v=ff031605e7",
  "data/herbst.js?v=ff031605e7",
  "data/idioms.js?v=ff031605e7",
  "data/saetze.js?v=ff031605e7",
  "data/saetze2.js?v=ff031605e7",
  "data/lernbuch.js?v=ff031605e7",
  "data/verben.js?v=ff031605e7",
  "data/grammatik.js?v=ff031605e7",
  "data/grammatik2.js?v=ff031605e7",
  "data/alternativen.js?v=ff031605e7",
  "data/wissen.js?v=ff031605e7",
  "data/wissen2.js?v=ff031605e7",
  "data/open/business-aufbau.js?v=ff031605e7",
  "data/open/business-basis.js?v=ff031605e7",
  "data/open/business-bausteine.js?v=ff031605e7",
  "data/open/business-branchen.js?v=ff031605e7",
  "data/open/business-fachgebiete.js?v=ff031605e7",
  "data/open/business-freizeit.js?v=ff031605e7",
  "data/open/business-gesellschaft.js?v=ff031605e7",
  "data/open/business-jargon.js?v=ff031605e7",
  "data/open/business-profi.js?v=ff031605e7",
  "data/open/business-pruefung.js?v=ff031605e7",
  "data/open/business-sprueche.js?v=ff031605e7",
  "data/open/business-wissenschaft.js?v=ff031605e7",
  "data/open/saetze-open.js?v=ff031605e7",
  "js/engine.js?v=ff031605e7",
  "js/cosmetics.js?v=ff031605e7",
  "js/saison.js?v=ff031605e7",
  "js/saison2.js?v=ff031605e7",
  "js/saison3.js?v=ff031605e7",
  "js/fortnite.js?v=ff031605e7",
  "js/figur.js?v=ff031605e7",
  "js/stila.js?v=ff031605e7",
  "js/stilb.js?v=ff031605e7",
  "js/acc.js?v=ff031605e7",
  "js/acc2.js?v=ff031605e7",
  "js/loot.js?v=ff031605e7",
  "js/film.js?v=ff031605e7",
  "js/onboarding.js?v=ff031605e7",
  "js/einmaleins.js?v=ff031605e7",
  "js/kopf.js?v=ff031605e7",
  "js/wissen.js?v=ff031605e7",
  "js/app.js?v=ff031605e7",
  "js/arena.js?v=ff031605e7",
  "js/spiele.js?v=ff031605e7",
  "js/grammatik.js?v=ff031605e7",
  "js/sync.js?v=ff031605e7",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png"
];

self.addEventListener('install', e => {
  /* Jede Datei einzeln und mit Wiederholungen laden (schlechtes Netz: ein Ausfall soll nicht alles verwerfen); cache:'reload' = nie eine veraltete Kopie aus dem Browser-Cache */
  const get = (c, u) => { let n = 0; const go = () => fetch(new Request(u, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(r.status); return c.put(u, r); }).catch(err => (++n < 4 ? new Promise(ok => setTimeout(ok, 800 * n)).then(go) : Promise.reject(err))); return go(); };
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(u => get(c, u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  /* Ist Wordy gerade offen und sichtbar, erscheint die Erinnerung als Fenster in der App (muss weggeklickt werden); sonst als Mitteilung, die stehen bleibt. */
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const vis = list.filter(c => c.visibilityState === 'visible');
    if (vis.length) { vis.forEach(c => c.postMessage({ type: 'wordy-push', title: d.title || 'Wordy', body: d.body || '', kind: d.kind || '' })); return; }
    return self.registration.showNotification(d.title || 'Wordy', { body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/favicon-32.png', tag: d.tag || 'wordy', renotify: true, requireInteraction: true, vibrate: [200, 100, 200], actions: [{ action: 'open', title: "Los geht's ▶" }, { action: 'later', title: 'Später' }], data: { url: d.url || './' } });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  if (e.action === 'later') return;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return clients.openWindow((e.notification.data && e.notification.data.url) || './');
  }));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {   /* sofort aus dem Speicher (auch bei hängendem Netz); Updates kommen über den neuen Service Worker */
    e.respondWith(caches.match('index.html', { ignoreSearch: true }).then(hit => hit || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
    return res;
  }).catch(() => hit)));
});
