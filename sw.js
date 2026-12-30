/* Self-removing worker. Drops only NEON//QUEST caches (names starting with "nq-"),
   then unregisters so this origin's other apps keep their own caches. */
self.addEventListener("install",e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith("nq-"))await caches.delete(k);
 await self.clients.claim();
 await self.registration.unregister();
 for(const c of await self.clients.matchAll({type:"window",includeUncontrolled:true}))
  try{await c.navigate(c.url)}catch(_){}
})())});
