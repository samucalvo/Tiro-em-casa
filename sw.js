/* Sempre busca a versão nova do jogo; só usa a cópia guardada se estiver sem internet. */
const C="tiro-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  const nav=e.request.mode==="navigate",key=nav?new URL("./",self.registration.scope).href:u.origin+u.pathname;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{
    if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)))}return r;
  }).catch(async()=>(await caches.match(key))||Response.error()));
});
