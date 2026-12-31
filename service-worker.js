const CACHE_VERSION = 'v20261231-1310';
const CACHE_NAME = 'books-with-music-' + CACHE_VERSION;
const scope = self.registration.scope;

const files = [
  './', 'index.html', 'reader.html', 'favicon.svg',
  'styles.css', 'js/main.js',
  'js/auth/auth.js', 'js/auth/terms-of-service.js', 'js/auth/test-config.js', 'js/auth/user-manager.js',
  'js/config/firebase-config.js',
  'js/core/acoustic-catalog.js', 'js/core/audio-player.js', 'js/core/epub-blocks.js',
  'js/core/epub-parser.js', 'js/core/music-manager.js', 'js/core/mood-processor.js',
  'js/core/narrative-text.js', 'js/core/text-layout-engine.js',
  'js/storage/cache-manager.js', 'js/storage/firestore-storage.js', 'js/storage/indexeddb.js', 'js/storage/reading-session.js',
  'js/ui/library.js', 'js/ui/music-panel.js', 'js/ui/reader.js', 'js/ui/settings.js',
];
const versionedFiles = [
  'styles.css', 'js/main.js', 'js/ui/reader.js', 'js/ui/settings.js',
  'js/ui/music-panel.js', 'js/core/acoustic-catalog.js', 'js/core/text-layout-engine.js',
];
const dependencies = [
  ...['app', 'auth', 'firestore', 'storage'].map(name =>
    'https://www.gstatic.com/firebasejs/10.7.1/firebase-' + name + '.js'),
  'https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm',
  'https://cdn.jsdelivr.net/npm/pako@2.1.0/+esm',
];
const assets = new Set([
  ...files.map(file => new URL(file, scope).href),
  ...versionedFiles.map(file => new URL(file + '?v=' + CACHE_VERSION, scope).href),
  ...dependencies,
]);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([...assets].map(url => new Request(url, { cache: 'reload', credentials: 'omit' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('books-with-music-') && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
    const clients = await self.clients.matchAll();
    for (const client of clients) client.postMessage({ type: 'SW_UPDATED' });
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const cacheKey = request.mode === 'navigate' ? url.origin + url.pathname : url.href;
  if (!assets.has(cacheKey)) return;
  // Only cache the public app shell and pinned dependencies. Firebase data stays with the SDK.
  event.respondWith(caches.open(CACHE_NAME).then(async cache =>
    (await cache.match(cacheKey)) || fetch(request)
  ));
});
