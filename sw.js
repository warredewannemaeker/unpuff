// Offline support. The version and file list are filled in when the app is built.
const CACHE = 'unpuff-2d33b4f9b10f'
const FILES = ["./","index-Cozh3Iji.js","Calendar-lyWH_KXQ.js","Insights-BOC9ZBcV.js","Journey-DyBu5Uas.js","plus-CZw3DUxk.js","index-CAwciUrx.css","inter-extra-wght-normal-CwWlnjR_.woff2","inter-latin-ext-wght-normal-DZcvxkTI.woff2","inter-latin-wght-normal-CPo4TwZS.woff2","sora-extra-wght-normal-CHahu5A8.woff2","sora-latin-ext-wght-normal-DhQIGpEi.woff2","sora-latin-wght-normal-CTuaGaqI.woff2","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","manifest.webmanifest"]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('unpuff-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return
  if (e.request.mode === 'navigate') {
    // Newest version when there is a connection, the saved one when there is not.
    e.respondWith(fetch(e.request).catch(async () => (await caches.match('./')) ?? Response.error()))
    return
  }
  e.respondWith(caches.match(e.request).then((hit) => hit ?? fetch(e.request)))
})
