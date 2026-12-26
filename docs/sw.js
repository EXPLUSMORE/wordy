/* Wordy – Offline-Cache. Automatisch erzeugt, nicht von Hand ändern. */
const CACHE = 'wordy-cee52aff0c';
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "data/klasse6.js?v=cee52aff0c",
  "data/klasse7.js?v=cee52aff0c",
  "data/klasse8.js?v=cee52aff0c",
  "data/business.js?v=cee52aff0c",
  "data/business-basis2.js?v=cee52aff0c",
  "data/business-aufbau2.js?v=cee52aff0c",
  "data/business-profi2.js?v=cee52aff0c",
  "data/smalltalk.js?v=cee52aff0c",
  "data/advent.js?v=cee52aff0c",
  "data/herbst.js?v=cee52aff0c",
  "data/idioms.js?v=cee52aff0c",
  "data/saetze.js?v=cee52aff0c",
  "data/saetze2.js?v=cee52aff0c",
  "data/lernbuch.js?v=cee52aff0c",
  "data/verben.js?v=cee52aff0c",
  "data/grammatik.js?v=cee52aff0c",
  "data/grammatik2.js?v=cee52aff0c",
  "data/alternativen.js?v=cee52aff0c",
  "data/open/business-aufbau.js?v=cee52aff0c",
  "data/open/business-basis.js?v=cee52aff0c",
  "data/open/business-bausteine.js?v=cee52aff0c",
  "data/open/business-branchen.js?v=cee52aff0c",
  "data/open/business-fachgebiete.js?v=cee52aff0c",
  "data/open/business-freizeit.js?v=cee52aff0c",
  "data/open/business-gesellschaft.js?v=cee52aff0c",
  "data/open/business-jargon.js?v=cee52aff0c",
  "data/open/business-profi.js?v=cee52aff0c",
  "data/open/business-pruefung.js?v=cee52aff0c",
  "data/open/business-sprueche.js?v=cee52aff0c",
  "data/open/business-wissenschaft.js?v=cee52aff0c",
  "data/open/saetze-open.js?v=cee52aff0c",
  "js/engine.js?v=cee52aff0c",
  "js/cosmetics.js?v=cee52aff0c",
  "js/saison.js?v=cee52aff0c",
  "js/saison2.js?v=cee52aff0c",
  "js/saison3.js?v=cee52aff0c",
  "js/fortnite.js?v=cee52aff0c",
  "js/figur.js?v=cee52aff0c",
  "js/stila.js?v=cee52aff0c",
  "js/stilb.js?v=cee52aff0c",
  "js/acc.js?v=cee52aff0c",
  "js/acc2.js?v=cee52aff0c",
  "js/loot.js?v=cee52aff0c",
  "js/film.js?v=cee52aff0c",
  "js/onboarding.js?v=cee52aff0c",
  "js/einmaleins.js?v=cee52aff0c",
  "js/kopf.js?v=cee52aff0c",
  "js/app.js?v=cee52aff0c",
  "js/arena.js?v=cee52aff0c",
  "js/spiele.js?v=cee52aff0c",
  "js/grammatik.js?v=cee52aff0c",
  "js/sync.js?v=cee52aff0c",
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
