// Keeps Daily Habits working offline. Pages and scripts load fresh when online; images come from the cache.
const VERSION='daily-habits-v2';
const FILES=["./", "index.html", "cloud.js", "firebase-config.js", "manifest.webmanifest", "img/afternoon.jpg", "img/allday.jpg", "img/evening.jpg", "img/morning.jpg", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  const key=r.mode==='navigate'?'./':r;
  if(/\.(jpg|png)$/.test(u.pathname)){e.respondWith(caches.match(r).then(hit=>hit||fetch(r)));return}
  e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put(key,copy))}return res}).catch(()=>caches.match(key)));
});
