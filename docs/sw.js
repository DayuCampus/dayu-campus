// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-847dd2314ead1091512bacaf7d4c58d9cb2edc2da6e65c7d904ce31c0d3c6f03"
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(id)
 // 网络入口已把拼好的单文件放在这里，重开时可直接使用。首次安装也能独立取回备份。
 const portable=new URL('dayu-campus.html',self.registration.scope)
 const res=await cache.match(index)||await fetch(portable,{cache:'reload',credentials:'omit'})
 if(!res.ok||!res.headers.get('content-type')?.includes('text/html'))throw Error('找不到漫游网页')
 const check=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await res.clone().arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join('')
 if(check!==id.slice(-64))throw Error('页面和缓存脚本版本不同')
 await cache.put(index,res)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const ids=await caches.keys()
 await Promise.all(ids.filter(k=>k.startsWith(prefix)&&k!==id).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const r=e.request,url=new URL(r.url)
 url.search='';url.hash=''
 if(r.mode!=='navigate'||r.method!=='GET'||![self.registration.scope,index].includes(url.href))return
 e.respondWith((async()=>{
  const saved=await (await caches.open(id)).match(index)
  return saved||fetch(r)
 })())
})
