const C='fc-v1';
const FILES=['./','index.html','manifest.webmanifest','fonts/fonts.css','icons/icon-192.png','icons/icon-512.png',
'fonts/Iura6YBj_oCad4k1nzGBCw.woff2','fonts/Iura6YBj_oCad4k1nzSBC45I.woff2','fonts/Iurf6YBj_oCad4k1l4qkHrFpiQ.woff2','fonts/Iurf6YBj_oCad4k1l4qkHrRpiYlJ.woff2','fonts/Iurf6YBj_oCad4k1l5anHrFpiQ.woff2','fonts/Iurf6YBj_oCad4k1l5anHrRpiYlJ.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network first (so updates show up), cache as fallback when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
