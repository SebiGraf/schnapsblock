// Speichert die App am Gerät, damit sie ohne Internet läuft.
// VERSION ändert sich mit jeder neuen Fassung, dann holt sich das Gerät die neuen Dateien.
const VERSION='schnapsblock-452db33f0c';
const DATEIEN=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('schnapsblock-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const ziel=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(VERSION).then(c=>c.match(ziel)).then(r=>r||fetch(e.request)));
});
