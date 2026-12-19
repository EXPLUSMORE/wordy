/* Wordy – Offline-Cache. Automatisch erzeugt, nicht von Hand ändern. */
const CACHE = 'wordy-cbeb357939';
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "data/klasse6.js?v=cbeb357939",
  "data/klasse7.js?v=cbeb357939",
  "data/klasse8.js?v=cbeb357939",
  "data/business.js?v=cbeb357939",
  "data/business-basis2.js?v=cbeb357939",
  "data/business-aufbau2.js?v=cbeb357939",
  "data/business-profi2.js?v=cbeb357939",
  "data/smalltalk.js?v=cbeb357939",
  "data/advent.js?v=cbeb357939",
  "data/herbst.js?v=cbeb357939",
  "data/idioms.js?v=cbeb357939",
  "data/saetze.js?v=cbeb357939",
  "data/saetze2.js?v=cbeb357939",
  "data/lernbuch.js?v=cbeb357939",
  "data/verben.js?v=cbeb357939",
  "data/grammatik.js?v=cbeb357939",
  "data/alternativen.js?v=cbeb357939",
  "data/open/business-aufbau.js?v=cbeb357939",
  "data/open/business-basis.js?v=cbeb357939",
  "data/open/business-branchen.js?v=cbeb357939",
  "data/open/business-fachgebiete.js?v=cbeb357939",
  "data/open/business-jargon.js?v=cbeb357939",
  "data/open/business-profi.js?v=cbeb357939",
  "data/open/business-sprueche.js?v=cbeb357939",
  "data/open/saetze-open.js?v=cbeb357939",
  "js/engine.js?v=cbeb357939",
  "js/cosmetics.js?v=cbeb357939",
  "js/saison.js?v=cbeb357939",
  "js/saison2.js?v=cbeb357939",
  "js/saison3.js?v=cbeb357939",
  "js/fortnite.js?v=cbeb357939",
  "js/figur.js?v=cbeb357939",
  "js/stila.js?v=cbeb357939",
  "js/stilb.js?v=cbeb357939",
  "js/acc.js?v=cbeb357939",
  "js/loot.js?v=cbeb357939",
  "js/film.js?v=cbeb357939",
  "js/einmaleins.js?v=cbeb357939",
  "js/kopf.js?v=cbeb357939",
  "js/app.js?v=cbeb357939",
  "js/arena.js?v=cbeb357939",
  "js/spiele.js?v=cbeb357939",
  "js/grammatik.js?v=cbeb357939",
  "js/sync.js?v=cbeb357939",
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
