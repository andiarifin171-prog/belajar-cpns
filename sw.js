// Mode online: semua konten selalu diambil dari internet (versi terbaru).
// Hanya halaman "tidak ada koneksi" yang disimpan, agar muncul pesan yang jelas saat offline.
const CACHE = "cpns-offline-v1";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["offline.html", "icons/icon-192.png"])));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(() => caches.match("offline.html")));
  }
});
