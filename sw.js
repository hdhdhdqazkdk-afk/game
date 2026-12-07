const CACHE='ar-companion-v2';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const CDN=['cdnjs.cloudflare.com','cdn.jsdelivr.net','storage.googleapis.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network first (updates show up right away), cached copy as fallback (opens offline).
// Also keeps the three.js / MediaPipe / font files from the CDNs so the game can start without internet after the first run.
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||(u.origin!==location.origin&&!CDN.includes(u.hostname)))return;
 e.respondWith(fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
