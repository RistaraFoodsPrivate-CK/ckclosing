const C='closing-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=r.url;
 if(r.method!=='GET'||u.includes('firestore.googleapis.com')||u.includes('identitytoolkit')||u.includes('securetoken'))return;
 const lib=u.includes('cdnjs.cloudflare.com')||u.includes('gstatic.com');
 if(lib){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{const c=x.clone();caches.open(C).then(y=>y.put(r,c));return x})));return}
 e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(C).then(y=>y.put(r,c));return x}).catch(()=>caches.match(r)))});
