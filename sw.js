const C='blitzwire-v22',SHELL=['./','index.html','icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png','manifest.webmanifest','fonts/slab-700.woff2','fonts/slab-800.woff2','fonts/slab-900.woff2','fonts/cond-500.woff2','fonts/cond-600.woff2','fonts/cond-700.woff2','fonts/cond-800.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
