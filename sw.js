/* بيخزن ملفات التطبيق عشان يشتغل من غير نت. غيّر رقم النسخة مع كل تحديث. */
"use strict";
const CACHE = "max-app-v7";
const FILES = [
  "./", "index.html", "manifest.webmanifest", "reminders.ics", "css/style.css",
  "js/store.js", "js/audio.js", "js/gemini.js", "js/exercises.js", "js/review.js", "js/max.js", "js/app.js",
  "data/resources.js", "data/a1.js",
  "icons/face.svg", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("max-app-") && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => { if (e.data === "update") self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return; // Gemini مايعديش من هنا
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(e.request); }
    catch (err) { if (e.request.mode === "navigate") return (await c.match("index.html")) || Response.error(); return Response.error(); }
  }));
});
