const CACHE='folioscan-web-1-20261229';
const ASSETS=['./','./index.html','./scan.html','./scanner.css','./scanner.js','./pdf-engine-0.bin','./pdf-engine-1.bin','./pdf-engine-2.bin','./pdf-engine-3.bin','./pdf-engine-4.bin','./manifest.webmanifest','./icon-192.png','./icon-512.png','./mark.svg','./scan.svg','./style.css','./home.png','./drafts.png','./privacy.html','./terms.html','./contact.html'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('folioscan-web-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){event.respondWith(fetch(r).catch(()=>caches.match(r).then(x=>x||caches.match('./scan.html'))));return}
 event.respondWith(caches.match(r).then(cached=>cached||fetch(r)))});
