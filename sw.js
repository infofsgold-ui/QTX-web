// Tự sinh bởi build.mjs – không sửa tay.
// Lưu sẵn giao diện để mở tức thì và mở được khi mạng yếu. KHÔNG lưu dữ liệu các cháu.
const V = 'qtx-bd638adb325d', FONTS = 'qtx-lib-1';
const FILES = ["index.html","config.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-touch-icon.png"];
const LIBS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('qtx-') && k !== V && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) {
    const key = r.mode === 'navigate' ? 'index.html' : r;
    e.respondWith(caches.open(V).then(c => c.match(key, { ignoreSearch: true })).then(x => x || fetch(r)));
  } else if (LIBS.includes(u.hostname)) {
    e.respondWith(caches.open(FONTS).then(c => c.match(r).then(x => x || fetch(r).then(n => { if (n.ok) c.put(r, n.clone()); return n; }))));
  }
});
