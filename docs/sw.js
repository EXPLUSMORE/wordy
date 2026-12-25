/* Wordy – Offline-Cache. Automatisch erzeugt, nicht von Hand ändern. */
const CACHE = 'wordy-afb7d2bd6a';
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "data/klasse6.js?v=afb7d2bd6a",
  "data/klasse7.js?v=afb7d2bd6a",
  "data/klasse8.js?v=afb7d2bd6a",
  "data/business.js?v=afb7d2bd6a",
  "data/business-basis2.js?v=afb7d2bd6a",
  "data/business-aufbau2.js?v=afb7d2bd6a",
  "data/business-profi2.js?v=afb7d2bd6a",
  "data/smalltalk.js?v=afb7d2bd6a",
  "data/advent.js?v=afb7d2bd6a",
  "data/herbst.js?v=afb7d2bd6a",
  "data/idioms.js?v=afb7d2bd6a",
  "data/saetze.js?v=afb7d2bd6a",
  "data/saetze2.js?v=afb7d2bd6a",
  "data/lernbuch.js?v=afb7d2bd6a",
  "data/verben.js?v=afb7d2bd6a",
  "data/grammatik.js?v=afb7d2bd6a",
  "data/alternativen.js?v=afb7d2bd6a",
  "data/open/business-aufbau.js?v=afb7d2bd6a",
  "data/open/business-basis.js?v=afb7d2bd6a",
  "data/open/business-branchen.js?v=afb7d2bd6a",
  "data/open/business-fachgebiete.js?v=afb7d2bd6a",
  "data/open/business-jargon.js?v=afb7d2bd6a",
  "data/open/business-profi.js?v=afb7d2bd6a",
  "data/open/business-sprueche.js?v=afb7d2bd6a",
  "data/open/saetze-open.js?v=afb7d2bd6a",
  "js/engine.js?v=afb7d2bd6a",
  "js/cosmetics.js?v=afb7d2bd6a",
  "js/saison.js?v=afb7d2bd6a",
  "js/saison2.js?v=afb7d2bd6a",
  "js/saison3.js?v=afb7d2bd6a",
  "js/fortnite.js?v=afb7d2bd6a",
  "js/figur.js?v=afb7d2bd6a",
  "js/stila.js?v=afb7d2bd6a",
  "js/stilb.js?v=afb7d2bd6a",
  "js/acc.js?v=afb7d2bd6a",
  "js/acc2.js?v=afb7d2bd6a",
  "js/loot.js?v=afb7d2bd6a",
  "js/film.js?v=afb7d2bd6a",
  "js/onboarding.js?v=afb7d2bd6a",
  "js/einmaleins.js?v=afb7d2bd6a",
  "js/kopf.js?v=afb7d2bd6a",
  "js/app.js?v=afb7d2bd6a",
  "js/arena.js?v=afb7d2bd6a",
  "js/spiele.js?v=afb7d2bd6a",
  "js/grammatik.js?v=afb7d2bd6a",
  "js/sync.js?v=afb7d2bd6a",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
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
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
    return res;
  }).catch(() => hit)));
});
