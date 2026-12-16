/* Wordy – Offline-Cache. Automatisch erzeugt, nicht von Hand ändern. */
const CACHE = 'wordy-b0c145397c';
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "data/klasse6.js?v=b0c145397c",
  "data/klasse7.js?v=b0c145397c",
  "data/klasse8.js?v=b0c145397c",
  "data/business.js?v=b0c145397c",
  "data/business-basis2.js?v=b0c145397c",
  "data/business-aufbau2.js?v=b0c145397c",
  "data/business-profi2.js?v=b0c145397c",
  "data/smalltalk.js?v=b0c145397c",
  "data/advent.js?v=b0c145397c",
  "data/herbst.js?v=b0c145397c",
  "data/idioms.js?v=b0c145397c",
  "data/saetze.js?v=b0c145397c",
  "data/saetze2.js?v=b0c145397c",
  "data/lernbuch.js?v=b0c145397c",
  "data/verben.js?v=b0c145397c",
  "data/grammatik.js?v=b0c145397c",
  "data/alternativen.js?v=b0c145397c",
  "data/open/business-aufbau.js?v=b0c145397c",
  "data/open/business-basis.js?v=b0c145397c",
  "data/open/business-branchen.js?v=b0c145397c",
  "data/open/business-fachgebiete.js?v=b0c145397c",
  "data/open/business-jargon.js?v=b0c145397c",
  "data/open/business-profi.js?v=b0c145397c",
  "data/open/business-sprueche.js?v=b0c145397c",
  "data/open/saetze-open.js?v=b0c145397c",
  "js/engine.js?v=b0c145397c",
  "js/cosmetics.js?v=b0c145397c",
  "js/saison.js?v=b0c145397c",
  "js/saison2.js?v=b0c145397c",
  "js/saison3.js?v=b0c145397c",
  "js/fortnite.js?v=b0c145397c",
  "js/figur.js?v=b0c145397c",
  "js/stila.js?v=b0c145397c",
  "js/stilb.js?v=b0c145397c",
  "js/acc.js?v=b0c145397c",
  "js/loot.js?v=b0c145397c",
  "js/film.js?v=b0c145397c",
  "js/einmaleins.js?v=b0c145397c",
  "js/kopf.js?v=b0c145397c",
  "js/app.js?v=b0c145397c",
  "js/arena.js?v=b0c145397c",
  "js/spiele.js?v=b0c145397c",
  "js/grammatik.js?v=b0c145397c",
  "js/sync.js?v=b0c145397c",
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
