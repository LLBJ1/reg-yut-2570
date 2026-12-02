// Deliberately no CacheStorage, API interception or offline personal data.
self.addEventListener('install', event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => {
 const r = event.request;
 if (r.method !== 'GET' || r.mode !== 'navigate' || new URL(r.url).origin !== self.location.origin) return;
 event.respondWith(fetch(r, {cache:'no-store'}).catch(() => new Response('<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ออฟไลน์</title><body style="font:18px sans-serif;background:#f5f0e5;color:#211a13;padding:24px"><h1>ยังไม่ได้เชื่อมต่ออินเทอร์เน็ต</h1><p>โปรดเชื่อมต่ออินเทอร์เน็ตก่อนใช้งานระบบรับสมัคร</p><button onclick="location.reload()">ลองใหม่</button></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});

// BJ1 version 1.4.5; no personal data cached.
