// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-cf5050d46b79aa64f5c071dac467765e28b99172968d938531a67260d9e401b1"
const revision=Number('1798634239356')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","e4ef47b30adda7348818e503f988b5deb2fe1e7a13a0bfcac181a1a23fe5309e"],["standard-01.bin","e04cf5761b2f1a4f549a271cb9bb1644fe8add9c70f78f6951e2821442b8a903"],["standard-02.bin","8320c5621a198f6883c1c59eb519331a460fe4db40c4b5199829e2a902455347"],["standard-03.bin","82bc493c7d2e774e4043cb7c902ed97d0f1fc9153ad5cda42157b66c2f63609c"],["standard-04.bin","ac79fb27a5b37062ad5b1af211aa7f93c2fe52f1ae2f8d06e85ec5f47f28f050"],["standard-05.bin","1a0e77717f4b3e3105a0d861de0607648afdb409644140a409dcbc876841c30e"],["standard-06.bin","e930ef06f5d5a4e508f3f3c8709355946a8c4e901bdc34bf61c80f1fcb9e4ca5"],["standard-07.bin","22fa8a64b9f4e1adda489f267a7115535525ec4ff310098ea124a4897e9b3575"],["standard-08.bin","09b6303cb8a0bd6becc855a63820aa44af3bb3566dbbce1d6f20fffb0aed0954"],["standard-09.bin","22eae6a6be139bad09a05aa9a8e04b72d52c8e0018e534f11ad9ca78c63ee63f"],["standard-10.bin","343df6daee98a5522ba49b9d10053fd9f1d93366ab98167b022badacc956e2bb"],["standard-11.bin","86cef361f755190751c91db679ebed2b590909ce9d7fbc09df4a5f36e862966d"],["standard-12.bin","2b4c1097f0802b4f650e671535fadda395bb4117a6aea0cb4ce212aa50a7619b"],["standard-13.bin","99fc402c71aaeec1d78771e32f81d12b965d064f6e8738053cb4d5ddb87bb413"],["standard-14.bin","24bf3961b166fbc31a521fcdcc8fdb02055e23a6b1430498c88a87fcae507510"],["standard-15.bin","be12d0fe6f3000e4a7c703af06b8e4edd962ddf9a894bfb686cf237301aadf3e"],["standard-16.bin","3cb17819bf2d92624eb13df39dba51bcc4a3e4f61e7ac29d14a47642beea808f"],["standard-17.bin","6911786bc701c983c1072138b3121418baa368573d02a96ed06f134b837e9106"],["standard-18.bin","afadb20ad17d119e5419f7099f2806542d186b1a30bb8d3a2ef2715f97ad21c1"],["standard-19.bin","84a9ef88a1b77eac0d3f88746f87114c2841ea79559f2888fee99d3b8d2ad3cc"],["standard-20.bin","81093939f791567975833c61c4bd6afca3cb5c27439a3cc257045f10ee197d69"],["standard-21.bin","d1c2cafe7f80aec135761b623d5e61d9d74fa853dca0b6284c4f249de2f50f88"],["standard-22.bin","4094d8a4f0ec3e58aab588627fd851c3fc8ce7f6c20b7e091ae0807a92a5f241"],["standard-23.bin","58374ff16ccb68900d7f0d2bcecceec10aa1970e6c654fb89e2d03d0e21e6620"],["standard-24.bin","79a8faca884cc8e401c0f39e1a4b8a35e7ee329eca6461509ced0f47877ead68"],["standard-25.bin","6769c2f29c549559d20f1ae9cbce8de1adb2cdf2d5d515a5e1b7b997ed1e5f67"],["standard-26.bin","8d52e179735460d8d25503f96df996efbd65beaa42b59d61d8373ef25da49c0c"],["standard-27.bin","25f0d6577f32c5a79a300259e6cbe31eea70213c5b2be6807930a73870d4ea4a"],["standard-28.bin","b62602483eead161544790d166d22020d7e69477b607c295871cb90b88c764a7"],["standard-29.bin","bdf88c6ba7f7854ca52b0a159aae9226c287167b752a9f360952e73486c817bd"],["standard-30.bin","e95a73e13ef2bcbfb5dd272dae458638f3e4aba34702cf10bda8f4c8493d5bdd"],["standard-31.bin","675345675933d4c95f6dffcfc00c5bca9bf19e079fcf0c80b91b3cd673f7b423"],["standard-32.bin","578e0462a77fc0d9515979b2a78cf807728dde72d21a7dd440b35b5bd14f6b4f"],["standard-33.bin","c6c9e7b0d0c89c1f22fdc7d1e750decf5033fd288b25ea1319a0a9289e190646"],["standard-34.bin","8284eb6c1d4151957ce550aedd1545822ebda94433e23318d54d5ae85f0b33c7"],["standard-35.bin","05a2b9ad7bb34c7e451cd780f60fcd4321a04543e62656f5a89e3b751e6be0c0"],["standard-36.bin","4269e1d91f7421015a746820965d16bb3c8caa397504f200d001831df93b71ca"],["standard-37.bin","ad3162f8d4c7f0530c322c083ee796a4c903d8cf16f08b955a01175c114d5d31"],["standard-38.bin","83f5fd941b8d5c96a2ef95aa89544f8516121bd4f1ed4189d63b5e2f974554a7"],["standard-39.bin","17de258f049be76f80272ab22a51cc756d641112b5afb5e5c2ad154dc2fe4de1"],["standard-40.bin","e9d9bc01bc0d63fe3c3010f1ec73146ff92632008ed5b90b57e5e2d1f80cc171"],["standard-41.bin","3b882d04ce9a69ede7e049a091fb859484f5d9fd3ba4a192b692cd685d73ae13"],["standard-42.bin","b78ca51363efb734ef8db004615ca0cc396f12fa73ad8200c94599a5f3a8a79d"],["standard-43.bin","5844267c9c2832cabd6802b02312ed46c37ae45fbfbe324d61a99f6ed500014d"],["standard-44.bin","3d22c6f31dc702936c13d3f59e4c49f26d045d04c7c8729763724942b36fc95b"],["standard-45.bin","821ed43b4e773e904c8415c9402e37c116abece9a993a895f88556161fcee148"],["standard-46.bin","d4c88423d9ce920c10433bcd0eebde4d27cdc841ae23fe27dfa675e113054a6e"],["standard-47.bin","d0a4c469bad513dc21cca58359f0040bef786dd714636b11755114ccb97c6546"],["standard-48.bin","dedc8dc1ebc392d86a8e6ec23b6b478681768b2bfc2b5fe5a4c114ca7bd6f766"],["standard-49.bin","3c55efb7982df90c72e90c57c16e000f5d6610260ab7311fc9a50439f813b46a"],["standard-50.bin","546ae3dc0c8b92cc5c905cd59bb2bcab7bb257f3535f8fd5325b6c01014987ae"],["standard-51.bin","5a149bb70621613dc7b850ccf1d6ced5e482cf2e1f7dc1b40dcd9dc55542f35f"],["standard-52.bin","b3812145df87aacd064cc8d8d444c6272a6558bb83219baa262e71e127e44c25"]]
const isCampus=k=>k.startsWith(prefix)&&k!==id&&/^[a-f0-9]{64}$/.test(k.slice(prefix.length))
async function previous(){
 for(const key of (await caches.keys()).reverse().filter(isCampus)){
  const res=await caches.match(index,{cacheName:key})
  if(res)return res
 }
}
async function verify(res){
 if(!res.ok||!res.headers.get('content-type')?.includes('text/html'))throw Error('找不到漫游网页')
 const bytes=await crypto.subtle.digest('SHA-256',await res.arrayBuffer())
 if(Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')!==id.slice(-64))throw Error('页面和缓存脚本版本不同')
}
let checked=false
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(id),saved=await cache.match(index)
 if(saved){
  await verify(saved)
  checked=true
 }else if(!await previous()){
  // 直接访问单文件时没有分段预存。已有旧版时等用户自行补齐，避免浏览器更新脚本就下载整包。
  const portable=new URL('dayu-campus.html',self.registration.scope)
  portable.searchParams.set('v',id.slice(-16))
  const res=await fetch(portable,{cache:'reload',credentials:'omit'})
  await verify(res.clone())
  await cache.put(index,res)
  checked=true
 }
 await self.skipWaiting()
})()))
async function compact(){
 const saved=await caches.match(index,{cacheName:id})
 if(!saved)return
 if(!checked)await verify(saved)
 checked=true
 const keys=await caches.keys()
 await Promise.all(keys.filter(isCampus).map(k=>caches.delete(k)))
 const bucket='dayu-verified-parts-v1'
 if(!keys.includes(bucket))return
 // 只释放已经由完整离线页取代的同一版标准分段。保留轻量版、未完成的新版与其他站点的缓存。
 const cache=await caches.open(bucket)
 await Promise.all(parts.map(async ([file,hash])=>{
  const key=new URL('mobile/'+file,index).href
  const res=await cache.match(key)
  if(res?.headers.get('X-Dayu-Hash')===hash)await cache.delete(key)
 }))
}
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await compact().catch(()=>{})
 await self.clients.claim()
})()))
self.addEventListener('message',e=>{
 if(e.data?.type==='dy:offline-ready'&&e.data.revision===revision)e.waitUntil(compact().catch(()=>{}))
})
// 只在重新进入时查版本。慢网、离线和发布不同步时仍可打开已核验的校园。
// 只用修订号判断是否需要重新取入口，场景仍由启动页按公钥核验。
async function enter(request,saved){
 if(!saved||!revision)return saved||fetch(request)
 if(!self.navigator.onLine)return saved
 const controller=new AbortController()
 let timer=setTimeout(()=>controller.abort(),1400)
 const get=url=>fetch(url,{signal:controller.signal,credentials:'omit',redirect:'error',cache:'no-store'})
 try{
  const channel=new URL('channel.json',index)
  channel.searchParams.set('t',Math.floor(Date.now()/30000))
  const res=await get(channel)
  if(!res.ok)return saved
  const {payload}=await res.json()
  const next=JSON.parse(atob(payload)).revision
  if(!Number.isSafeInteger(next)||next<=revision)return saved
  clearTimeout(timer)
  timer=setTimeout(()=>controller.abort(),4500)
  const fresh=new URL(index)
  fresh.searchParams.set('rev',next)
  const page=await get(fresh)
  if(!page.ok||!page.headers.get('content-type')?.includes('text/html'))return saved
  // CDN 先更新清单时，不要让一次旧响应覆盖已下载的版本。
  return (await page.clone().text()).includes(payload)?page:saved
 }catch{return saved}
 finally{clearTimeout(timer)}
}
self.addEventListener('fetch',e=>{
 const r=e.request,url=new URL(r.url)
 url.search='';url.hash=''
 if(r.mode!=='navigate'||r.method!=='GET'||![self.registration.scope,index].includes(url.href))return
 e.respondWith((async()=>{
  const saved=await caches.match(index,{cacheName:id})
  if(saved)return enter(r,saved)
  const last=await previous()
  if(last&&!self.navigator.onLine)return last
  try{
   const res=await fetch(r)
   return res.ok||!last?res:last
  }catch(error){if(last)return last;throw error}
 })())
})
