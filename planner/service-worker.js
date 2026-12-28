
const CACHE_NAME = "wedding-planner-li-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    self.clients.claim()
  );
});

self.addEventListener("fetch", (event) => {
  // Biarkan permintaan menuju Google Apps Script
  // tetap ditangani secara normal.
});
