const CACHE_NAME = "yordamchi-cache-v1";
const ASSETS = [
  "./",
  "./index.html"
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

  // Tashqi API so'rovlariga (OpenAI, Gemini, Groq) aralashmaydi
  if (url.origin !== self.location.origin) {
    return;
  }

  // index.html va sahifa so'rovlari: avval internetdan yangisini olishga harakat qiladi,
  // internet bo'lmasa darhol keshdagi index.html ni qaytaradi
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
