/*
 * HELIOS PWA service worker.
 *
 * Security policy:
 * - Cache only the static offline fallback page.
 * - Never cache the authenticated dashboard HTML or API responses.
 * - Never intercept login, QR auto-login, pairing, uploads or WebSockets.
 */
"use strict";

const CACHE_PREFIX = "helios-pwa-";
const CACHE_NAME = "helios-pwa-v1";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.add(OFFLINE_URL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // The offline page is the only resource served from Cache Storage.
  if (url.pathname === OFFLINE_URL) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(OFFLINE_URL);
        return cached || fetch(request);
      })
    );
    return;
  }

  // Keep every authenticated/dynamic route network-only. Only the main
  // dashboard navigation gets a static offline explanation on network failure.
  if (request.mode === "navigate" && url.pathname === "/") {
    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(OFFLINE_URL)) || new Response(
          "HELIOS is offline. Reconnect to your HELIOS server.",
          { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
        );
      })
    );
  }
});
