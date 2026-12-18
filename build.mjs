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

const sw = `/* Verba offline-first service worker. Cache key updates automatically on every build. */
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
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('verba-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) =>
      hit || fetch(req).then((res) => {
        if (res.ok && new URL(req.url).origin === self.location.origin) {
          const cp = res.clone();
          caches.open(CACHE).then((c) => c.put(req, cp));
        }
        return res;
      }).catch(() => (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))
    )
  );
});
`;

writeFileSync('sw.js', sw, 'utf8');
console.log('Built app.js and updated sw.js -> verba-' + digest);
