// Makes the app work without internet, and keeps it up to date.
//
// The app always opens from the saved copy. Each time it opens with internet,
// a fresh copy of ALL files is downloaded quietly and used the next time.
// Nothing here needs changing when songs or colours change.

const CACHE = 'xilofone';
const FILES = [
  './', 'style.css', 'app.js', 'config.js', 'songs.js', 'art.js', 'avatars.js', 'person.js', 'audio.js',
  'fonts/outfit.woff2', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

// All or nothing, so the saved copy never mixes old and new files.
async function refresh() {
  const fresh = await Promise.all(FILES.map(async (file) => {
    const response = await fetch(file, { cache: 'no-cache' });
    if (!response.ok || response.redirected) throw new Error(`Could not download ${file}`);
    return [file, response];
  }));
  const cache = await caches.open(CACHE);
  await Promise.all(fresh.map(([file, response]) => cache.put(file, response)));
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(refresh());
});

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(caches.match('./').then((saved) => saved || fetch(request)));
    event.waitUntil(refresh().catch(() => {}));
    return;
  }
  event.respondWith(caches.match(request).then((saved) => saved || fetch(request)));
});
