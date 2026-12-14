const C='fv-13';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','../fonts/fonts.css','../img/logo-ashley.png','../img/logo-simplecity.png','../catalog.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fv-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network first (skipping the browser's HTTP cache for pages and code, so updates show at once), cache fallback when offline
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const fresh=e.request.mode==='navigate'||/\.(html|js|json|webmanifest)$|\/$/.test(u.pathname);
 const req=fresh?fetch(u.href,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request);
 e.respondWith(req.then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
