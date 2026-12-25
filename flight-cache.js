// Keep one recent shell and reusable flight files on this origin. Artwork remains
// in the browser image cache, so browsing the catalogue never pins 51 originals.
const prefix='ridgeflight-'+new URL(self.registration.scope).pathname+'-'
const version=prefix+'4'
const shell=new URL('./',self.registration.scope).href
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(shell)||req.headers.has('range'))return
 const file=req.url.slice(shell.length).split('?')[0]
 const page=req.mode==='navigate'&&(file===''||file==='index.html')
 if(!page&&!/^(flight-v4\.js|valley\.js|media\/[a-zA-Z0-9-]+\.(?:bin|jpg|webp|wav))$/.test(file))return
 event.respondWith((async()=>{
  let cache
  try{cache=await caches.open(version)}catch{return fetch(req)}
  const key=page?shell:req
  if(!page&&req.cache!=='reload'){
   const hit=await cache.match(key)
   if(hit)return hit
  }
  let res
  try{
   res=await fetch(req)
   if(page&&res.status>=500)return (await cache.match(key))||res
  }catch(e){
   if(page){const old=await cache.match(key);if(old)return old}
   throw e
  }
  if(res.status===200&&!res.redirected&&page===!!res.headers.get('content-type')?.includes('text/html')){
   const copy=res.clone()
   event.waitUntil((async()=>{
    if(page&&!(await copy.clone().text()).includes('id="flightKeys"'))return
    await cache.put(key,copy)
   })().catch(()=>{}))
  }
  return res
 })())
})
