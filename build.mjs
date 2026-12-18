import * as esbuild from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

await esbuild.build({
  entryPoints: ['src/main.tsx'],
  bundle: true,
  minify: true,
  sourcemap: false,
  target: ['es2020', 'safari15'],
  format: 'iife',
  outfile: 'app.js',
  define: {
    'process.env.NODE_ENV': '"production"'
  }
});

const hash = createHash('sha256');
for (const file of ['index.html', 'styles.css', 'app.js', 'manifest.webmanifest']) {
  try {
    hash.update(readFileSync(file));
  } catch {}
}
const digest = hash.digest('hex').slice(0, 10);

const sw = `/* Verba offline-first service worker. Cache key updates automatically on every build. Network-first for the app shell. */
const CACHE = 'verba-${digest}';
const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'app.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    const oldCaches = ks.filter((k) => k.startsWith('verba-') && k !== CACHE);
    await Promise.all(oldCaches.map((k) => caches.delete(k)));
    await self.clients.claim();
    if (oldCaches.length) {
      // Replacing an older build: reload open pages so they render with the new files right away,
      // even if the older page had no update listener of its own.
      const wins = await self.clients.matchAll({ type: 'window' });
      // Don't await: a navigation started during activation can wait for activation to finish (deadlock).
      setTimeout(() => { wins.forEach((c) => { if ('navigate' in c) c.navigate(c.url).catch(() => {}); }); }, 0);
    }
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isHTML = req.mode === 'navigate' || req.destination === 'document' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  const isAppShell = isHTML || ['style', 'script', 'manifest'].includes(req.destination)
    || /\\.(css|js|webmanifest)$/.test(url.pathname);

  const put = (res) => {
    if (res && res.ok && res.type === 'basic') {
      const cp = res.clone();
      caches.open(CACHE).then((c) => c.put(isHTML ? 'index.html' : req, cp));
    }
    return res;
  };

  if (isAppShell) {
    // Network-first: always try the latest deployed build, fall back to cache when offline.
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(put)
        .catch(() => caches.match(isHTML ? 'index.html' : req, { ignoreSearch: true })
          .then((hit) => hit || (isHTML ? caches.match('./') : undefined))
          .then((hit) => hit || Response.error()))
    );
    return;
  }

  // Cache-first for static assets such as icons.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) =>
      hit || fetch(req).then(put).catch(() => Response.error())
    )
  );
});
`;

writeFileSync('sw.js', sw, 'utf8');
console.log('Built app.js and updated sw.js -> verba-' + digest);
