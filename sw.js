const name='prep-dj-v2-1';
const files=['./','./index.html','./manifest.webmanifest','./192.png','./512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('prep-dj-')&&key!==name)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!files.some(f=>new URL(f,self.registration.scope).pathname===u.pathname))return;
 e.respondWith((async()=>{
 const c=await caches.open(name);
 try{
 const r=await fetch(e.request);
 if(r.ok&&!r.redirected)await c.put(u.pathname,r.clone());
 if(r.ok)return r;
 return (await c.match(u.pathname))||r
 }catch{return (await c.match(u.pathname))||Response.error()}
 })())
});
