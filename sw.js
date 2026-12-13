// HCS Assistant offline cache. VERSION must match APP_VERSION in index.html; bump both on every release.
const VERSION = '3.1.3';
const CACHE = 'dxf-sketch-' + VERSION;
const CORE = ['./', './index.html', './manifest.webmanifest'];
const EXTRA = ['./icon.svg', './icon-maskable.svg'];

// Always take fresh copies from GitHub when a new version installs: skip the browser cache
// (cache: 'reload') and GitHub's CDN (?v= makes it a new address), then store them under the plain name.
const fresh = u => fetch(new Request(u + (u.includes('?') ? '&' : '?') + 'v=' + VERSION, {cache: 'reload'}))
  .then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r; });

// A new major version (say 3.x to 4.x) takes over at once and the open app reloads into it (projects are saved on the
// device as you work). Smaller updates wait for the tap on About › Update now, so nothing reloads in the middle of a survey.
const MAJOR = +VERSION.split('.')[0];
const OLD = k => { const m = /^dxf-sketch-(\d+)\./.exec(k); return !!m && k !== CACHE && +m[1] < MAJOR; };
const fromOld = () => caches.keys().then(keys => keys.some(OLD));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.all(CORE.map(u => fresh(u).then(r => c.put(u, r)))).then(() =>
      Promise.all(EXTRA.map(u => fresh(u).then(r => c.put(u, r)).catch(() => {})))))   // a missing icon must not stop offline use
    .then(fromOld).then(old => { if (old) return self.skipWaiting(); }));
});
self.addEventListener('activate', e => {
  e.waitUntil(fromOld().then(old => caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('dxf-sketch-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => old ? self.clients.matchAll({type: 'window'}).then(cs => Promise.all(cs.map(c => c.navigate(c.url).catch(() => {})))) : null)));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

// Cache first: the app opens instantly and works offline, without an internet connection. Updates arrive through the
// new service worker (the dot on About, then About › Update now).
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.endsWith('/VERSION')) return;   // always ask the network: this is how the app spots a new release
  e.respondWith(
    caches.open(CACHE).then(c => c.match(req, {ignoreSearch: true}).then(hit => {
      if (hit) return hit;
      if (req.mode === 'navigate') return c.match('./index.html').then(r => r || fetch(req));
      return fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
    }))
  );
});
