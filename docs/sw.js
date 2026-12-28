// Aumenta VERSIONE a ogni modifica dei file: il telefono scarica così la nuova copia.
const VERSIONE = "ripasso-v13";
const FILE = ["./", "index.html", "style.css", "app.js", "srs.js", "store.js", "data/cards.js", "data/docg.js", "data/doc.js", "data/igt.js", "data/europa.js", "data/teoria.js", "data/note.js", "data/note-doc.js", "data/note-igt.js", "data/produttori.js", "data/premi.js", "data/toni.js", "fonts/bodoni-latin.woff2", "fonts/bodoni-latin-ext.woff2", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/qr.png"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(VERSIONE).then(c => c.addAll(FILE.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("ripasso-") && k !== VERSIONE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSIONE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
