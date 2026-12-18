const CACHE_NAME = "yordamchi-cache-v21";
const ASSETS = [
  "./",
  "./index.html",
  "./fast-tts.js",
  "./smart-store.js",
  "./phone-images.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Tashqi API va rasm so'rovlariga aralashmaydi
  if (url.origin !== self.location.origin) {
    return;
  }

  // Avval internetdan yangi versiyani oladi, internet bo'lmasa keshdan ochadi
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => {
        return caches.match(req).then((cached) => {
          return cached || caches.match("./index.html");
        });
      })
  );
});
