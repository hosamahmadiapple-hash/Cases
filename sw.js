const C="cases-v2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html"].map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("cases-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||!e.request.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(e.request.url,{cache:"no-cache"}).then(res=>{
  if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy))}
  return res;
 }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
