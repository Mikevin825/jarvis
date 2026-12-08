/* Minimal service worker: makes the app installable and caches the shell.
 * API calls are never cached — a stale reply would be worse than none. */

const SHELL = "jarvis-shell-v5";
const ASSETS = ["/", "/app.css?v=desktop-shell-3", "/app.js?v=desktop-shell-3", "/manifest.webmanifest",
                "/icon-192.png", "/icon-512.png",
                "/galaxy/", "/galaxy/index.html",
                "/galaxy/assets/index-CGCsEqOq.js",
                "/galaxy/assets/index-DiiWnrlI.css"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== SHELL).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Never cache the API or non-GET requests.
  if (url.pathname.startsWith("/api/") || e.request.method !== "GET") return;

  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request))
  );
});
