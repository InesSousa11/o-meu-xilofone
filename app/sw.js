// Makes the app work without internet, and keeps it up to date.
//
// The app always opens from the saved copy. A little after it opens with internet,
// a fresh copy of ALL files is downloaded quietly and used the next time. The app
// can also ask for it, to offer the new version with a button (see app.js).
// Nothing here needs changing when songs or colours change.

const CACHE = 'xilofone';
const FILES = [
  './', 'style.css', 'app.js', 'config.js', 'songs.js', 'art.js', 'avatars.js', 'person.js', 'audio.js', 'news.json',
  'fonts/outfit.woff2', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

// All or nothing, so the saved copy never mixes old and new files.
// Gives back the version that is now saved.
async function refresh() {
  const fresh = await Promise.all(FILES.map(async (file) => {
    const response = await fetch(file, { cache: 'no-cache' });
    if (!response.ok || response.redirected) throw new Error(`Could not download ${file}`);
    return [file, response];
  }));
  const read = (name) => fresh.find(([file]) => file === name)[1].clone().text();
  const { version } = JSON.parse(await read('news.json'));
  if (!(await read('app.js')).includes(`VERSION = ${version};`)) throw new Error('Two versions at the same time');
  const cache = await caches.open(CACHE);
  await Promise.all(fresh.map(([file, response]) => cache.put(file, response)));
  return version;
}

self.addEventListener('message', (event) => {
  if (event.data !== 'refresh') return;
  event.waitUntil(refresh().then((version) => event.ports[0].postMessage(version), () => event.ports[0].postMessage(0)));
});

// Does this page know how to show news?
const answers = (page) => new Promise((done) => {
  const line = new MessageChannel();
  line.port1.onmessage = () => done(true);
  setTimeout(done, 1500, false);
  page.postMessage('hello', [line.port2]);
});

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(refresh());
});

self.addEventListener('activate', (event) => event.waitUntil((async () => {
  await self.clients.claim();
  // Versions before 10 can't offer an update, so they are opened again in the new one.
  for (const page of await self.clients.matchAll({ type: 'window' })) {
    if (!(await answers(page))) page.navigate(page.url).catch(() => {}); // not awaited: it needs this to end first
  }
})()));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || url.search === '?fresh') return;

  if (request.mode === 'navigate') {
    event.respondWith(caches.match('./').then((saved) => saved || fetch(request)));
    // Not at once: the page must finish opening with the files it started with.
    event.waitUntil(new Promise((later) => { setTimeout(later, 8000); }).then(refresh).catch(() => {}));
    return;
  }
  event.respondWith(caches.match(request).then((saved) => saved || fetch(request)));
});
