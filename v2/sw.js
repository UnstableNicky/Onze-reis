// Cache only the application shell. Never cache auth, user API responses or OAuth routes.
const CACHE='dansreis-v2-shell-20270102-2';
const ASSETS=['./index.html','./app.js','./sync.js','./supabase-v2.js','./curriculum.js','./styles.css','../icon-192.png','../icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 for(const path of ASSETS){const request=new Request(new URL(path,self.registration.scope),{cache:'reload',credentials:'same-origin'});const response=await fetch(request);if(!response.ok||response.redirected)throw Error('Offline shell unavailable');await cache.put(request,response)}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('dansreis-v2-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(event.request.method!=='GET'||url.origin!==scope.origin)return;
 const asset=ASSETS.find(path=>new URL(path,scope).pathname===url.pathname);
 if(event.request.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===new URL('./index.html',scope).pathname)){
  event.respondWith(fetch(event.request).catch(()=>caches.open(CACHE).then(c=>c.match(new URL('./index.html',scope)))));return;
 }
 if(asset)event.respondWith(fetch(event.request).catch(()=>caches.open(CACHE).then(c=>c.match(new URL(asset,scope)))));
});
