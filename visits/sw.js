const C='fv-10';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','../fonts/fonts.css','../img/logo-ashley.png','../img/logo-simplecity.png','../catalog.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fv-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network first, cache fallback when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
