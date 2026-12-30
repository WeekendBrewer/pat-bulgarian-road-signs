const base=self.registration.scope
const prefix='pat:'+base+':'
const cacheKey=prefix+'82eac44227cb'
const assets=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheKey)
 await cache.addAll(assets.map(x=>new Request(new URL(x,base),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheKey)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(base))return
 url.search=''
 if(!assets.some(a=>new URL(a,base).href===url.href))return
 e.respondWith((async()=>{let c=await caches.open(cacheKey);return await c.match(url.href)||fetch(e.request)})())
})
