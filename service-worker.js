/* ============================
   SERVICE WORKER — PWA CACHE
============================ */

const CACHE_NAME = "gestion-commandes-v1";

const ASSETS = [
    "/",
    "/index.html",
    "/style.css",
    "/app.js",

    // Modules
    "/modules/dashboard.js",
    "/modules/produits.js",
    "/modules/clients.js",
    "/modules/commandes.js",
    "/modules/exports.js",

    // Minified (production)
    "/dist/style.min.css",
    "/dist/modules/dashboard.min.js",
    "/dist/modules/produits.min.js",
    "/dist/modules/clients.min.js",
    "/dist/modules/commandes.min.js",
    "/dist/modules/exports.min.js",

    // Icons
    "/icons/icon-192.png",
    "/icons/icon-512.png"
];

/* ============================
   INSTALLATION
============================ */
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
    );
    self.skipWaiting();
});

/* ============================
   ACTIVATION
============================ */
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

/* ============================
   FETCH — Mode Offline
============================ */
self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(cached => {
            return (
                cached ||
                fetch(event.request).catch(() =>
                    caches.match("/index.html")
                )
            );
        })
    );
});
