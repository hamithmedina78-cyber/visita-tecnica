const PRE = "visita-", CACHE = PRE + "f672e13ec4c6", FILES = ["./", "visita.webmanifest", "icon-192.png", "icon-512.png", "jspdf.umd.min.js"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PRE) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const saved = () => caches.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true });
  const net = fetch(e.request, { cache: "no-cache" });
  e.respondWith(Promise.race([net.then((r) => (r.ok ? r : Promise.reject())), new Promise((_, no) => setTimeout(no, 3000))]).catch(() => saved().then((r) => r || net)));
});
