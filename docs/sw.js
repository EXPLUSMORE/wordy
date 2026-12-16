/* Wordy – Offline-Cache. Automatisch erzeugt, nicht von Hand ändern. */
const CACHE = 'wordy-f0b956118b';
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "data/klasse6.js?v=f0b956118b",
  "data/klasse7.js?v=f0b956118b",
  "data/klasse8.js?v=f0b956118b",
  "data/business.js?v=f0b956118b",
  "data/business-basis2.js?v=f0b956118b",
  "data/business-aufbau2.js?v=f0b956118b",
  "data/business-profi2.js?v=f0b956118b",
  "data/smalltalk.js?v=f0b956118b",
  "data/advent.js?v=f0b956118b",
  "data/herbst.js?v=f0b956118b",
  "data/idioms.js?v=f0b956118b",
  "data/saetze.js?v=f0b956118b",
  "data/saetze2.js?v=f0b956118b",
  "data/lernbuch.js?v=f0b956118b",
  "data/verben.js?v=f0b956118b",
  "data/grammatik.js?v=f0b956118b",
  "data/alternativen.js?v=f0b956118b",
  "data/open/business-aufbau.js?v=f0b956118b",
  "data/open/business-basis.js?v=f0b956118b",
  "data/open/business-branchen.js?v=f0b956118b",
  "data/open/business-fachgebiete.js?v=f0b956118b",
  "data/open/business-jargon.js?v=f0b956118b",
  "data/open/business-profi.js?v=f0b956118b",
  "data/open/business-sprueche.js?v=f0b956118b",
  "data/open/saetze-open.js?v=f0b956118b",
  "js/engine.js?v=f0b956118b",
  "js/cosmetics.js?v=f0b956118b",
  "js/saison.js?v=f0b956118b",
  "js/saison2.js?v=f0b956118b",
  "js/saison3.js?v=f0b956118b",
  "js/fortnite.js?v=f0b956118b",
  "js/figur.js?v=f0b956118b",
  "js/stila.js?v=f0b956118b",
  "js/stilb.js?v=f0b956118b",
  "js/acc.js?v=f0b956118b",
  "js/loot.js?v=f0b956118b",
  "js/film.js?v=f0b956118b",
  "js/einmaleins.js?v=f0b956118b",
  "js/kopf.js?v=f0b956118b",
  "js/app.js?v=f0b956118b",
  "js/arena.js?v=f0b956118b",
  "js/spiele.js?v=f0b956118b",
  "js/grammatik.js?v=f0b956118b",
  "js/sync.js?v=f0b956118b",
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
