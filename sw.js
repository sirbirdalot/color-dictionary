const prefix='wada-'+self.registration.scope+'-'
const version=prefix+'1'
const files=['index.html','data.js','app.webmanifest','icon-192.png','icon-512.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload',redirect:'error'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 const file=req.url.slice(self.registration.scope.length).split('?')[0]||'index.html'
 if(files.includes(file))event.respondWith(caches.open(version).then(async cache=>(await cache.match(file))||fetch(req)))
})
