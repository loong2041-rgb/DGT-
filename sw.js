// DGT Master Offline Service Worker (iOS / iPadOS / Desktop PWA)
const CACHE_NAME = 'dgt-master-v8-2026';

const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './data/signs.js',
  './data/textbook.js',
  './data/glossary.js',
  './data/glossary_extra.js',
  './data/questions_ref59.js',
  './data/questions_bank_a.js',
  './data/questions_bank_b.js',
  './data/questions_bank_c.js',
  './data/questions_dgt_bilingual.js',
  './data/questions_dgt_revista_en.js',
  './data/questions_dgt_es_mega.js',
  './js/stats.js',
  './js/image_compress.js',
  './js/storage.js',
  './js/github_sync.js',
  './js/tts.js',
  './js/ui_dashboard.js',
  './js/ui_textbook.js',
  './js/ui_signs.js',
  './js/ui_quiz.js',
  './js/ui_mistakes.js',
  './js/ui_custom.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Never cache GitHub API sync calls — always go straight to network!
  if (url.hostname === 'api.github.com' || event.request.method !== 'GET') {
    return;
  }

  // Same-origin app shell & data: network-first with cache fallback (ensures fresh updates when online, 100% offline fallback on iPhone/iPad!)
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
    );
  }
});
