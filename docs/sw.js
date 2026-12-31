// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-b59c3a3418bdf88ccb321379c953987be19e081712d28cb92b13a0e5b34fd85e"
const revision=Number('1798689943698')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","8b01ceb62738a16d9a5ba315885cad27b577ae2c6a1774259c53a656ef6b80ac"],["standard-01.bin","22198f61dbcef3197bd4ab5368a679d16068aa0b8e9cc78f1dd761b575205ce9"],["standard-02.bin","b16a43e8f8be4d7527f1ef1053b3538b996466e38c0794136371059594913517"],["standard-03.bin","f560c9247ecef83e1d3997b6b1574093750f8f3b8a3d1c518d7927671b0d9067"],["standard-04.bin","c7de344877f8335d176e10f3a869c5e4905bc56736d6a5ee87bb80019dbffb86"],["standard-05.bin","98bd2316860d221eee9514934b22ac3ef85fec2e48ce9dc48ea4a07e074d2297"],["standard-06.bin","903ea7b5076c3cb55a0b9a1eafe78953a6fe517a3c85ea997b9b90919e15644b"],["standard-07.bin","fd76eaee7d0efd22972eb92fcd2cb4bc939571f3fc16062109104e4737bc7cab"],["standard-08.bin","8ae73bec6473c49391c308a6633db7ea357dc32f2fe4f267d69218c648bc9a1c"],["standard-09.bin","3dd36768e7311000f668d2f670c2f36acd6e1dcdc951c72ece8f67fb0f183b06"],["standard-10.bin","e96540e68810907845794a4a5fa1ccc3d402119473843e8891b852461a6a3902"],["standard-11.bin","986e06c6db606595b3b5b1eb6ca695869562e296291fc9c1838ba2d3a12e496e"],["standard-12.bin","93c5bcea608508601a0ba15b61ca21e570787438496b9b39118b209cc3eed8c0"],["standard-13.bin","ed208ba7aadff4ed84b68bef3da5a9b673a6c614503cc95b447c9d2bccc2d163"],["standard-14.bin","1f79f205f58940167a833d5f4fc8d305fd07254e1ae8e51875fb040c3a467d2a"],["standard-15.bin","558522824633e3ad26a56d0ab55b6c452d903d4aba18491cade4f7ca218fe3dc"],["standard-16.bin","abd6a013307a414e91617594fcfdce389cbffc6d161fa8aa45df46f9e2417965"],["standard-17.bin","56e33508d26845048304ecb6aff1d5fe1ef66b00cc1c7f35d08202d0ae34c826"],["standard-18.bin","648447691d54f0c4f49dfec3b0d53148dac49904e16dd6e50f9e1d442dab50f6"],["standard-19.bin","8f5b3f9a16246a1af66c4d6c313dc11e6f010fb4631b5a7b541084e2c60ca1ec"],["standard-20.bin","72fa8df3e01dda32c4635bb53ea78a0c816b87bedda2fd2110525dd3cab646c3"],["standard-21.bin","7be36661adf8d4dcdd0950e3f0e96f466e9047eae3915a74ed1261d4334a7bdc"],["standard-22.bin","fdfce555223dc2ad94413548018c3d15344bb866fac349ff031d5664f1838c68"],["standard-23.bin","934353ad7c8a50f9844bcb593890f87428f63be8b5fcfaf8405e650350ad6008"],["standard-24.bin","e8153b68d78e59470b80656ac0605e18c484ff35a003a29bbeb25bfb5612ae23"],["standard-25.bin","1cf9cbc99c0ea3de3cb96f150833dd7a101fbfd7ca089d85e9fda9da624e4c6d"],["standard-26.bin","848756f0a8a0531f5e910e7ff233befe6e3b90e90969cf35b001104222fd918f"],["standard-27.bin","5aaec492b44fea8b6e78fad493095f303de8a38cae26ad6bacf390e7f8f9aff8"],["standard-28.bin","c4ca127211a496e66e2a74b7c850ad6039585738f8cb0b94baac44c6737a2342"],["standard-29.bin","4607e026bb74893686555650b9023fcf7fed652c6033e08ab428617648202ace"],["standard-30.bin","ab0105cb4a94f56b9fe1f78aefa8c197dea9ca7bcf2b4e1364b1a2fa6afb6a46"],["standard-31.bin","dc236b9c353062c469b545797f2919cb54d8489c5448dcdbf3f21e20f97cdd6c"],["standard-32.bin","8e9ff1adc798b570009e06ec91613ab3f8322fd5b591a8b77eb47985a09dc092"],["standard-33.bin","265e9a3761193eeb503f5e536b463ee6dd83c9411f443b56add0b689f5f82d99"],["standard-34.bin","9b515fa437c223b5ecf504004ca115b589fdc72d87fd84b380972cd91f13e75b"],["standard-35.bin","090f40e9fdb71ddaf64510b72f5c9672f563733e57a0506333904de14d6700ed"],["standard-36.bin","30fd5b0c70446360b048c4e8b8e2928ae1a3fd93d8f58181dd7c71f40379eeb4"],["standard-37.bin","9c3718485bb436711f3bbd05d0f2ca654167a84f652aade83e76c06b28310a06"],["standard-38.bin","c8620ddf4038029b1766cf71c8550650ab321b2c9458f30f04667fc61ae8269d"],["standard-39.bin","9487dc26787d121ed4a05201cd475ccec33d162f1c22e31cf97331b3ef9a0712"],["standard-40.bin","b29798158cb685d2139eaa1a62c58fc2a7b619a96c19426c098eab1e26b6b6f9"],["standard-41.bin","de9de9714d429b3cc9027a978a22405a697cf840fdaf0564313efc5558137da0"],["standard-42.bin","420e9fd217471ffd8bae016aad106770177b20df45c6e9c3c8cd683283e4499b"],["standard-43.bin","dce29e1bb7706cd3066115444ae10db027799c4371c6c865c548d7d78bf18ccb"],["standard-44.bin","937bbf83fb086620b3aa59822e2b5d9a955cf27828da392622353bf5ddbd3cd3"],["standard-45.bin","ab7c2ca77ab7f7a8f2f6ed3ee4e5ecb55fd9af79fa511dfd10c5da565c863eca"],["standard-46.bin","7f7ba324885d7763535c3a7abed24fe2f3df50b6c7588e1ff6a0d3109fece6e3"],["standard-47.bin","46430f0ff464b103e18751126d6ee74d58e65e22596d6a00082a4d9e98634b98"],["standard-48.bin","4b30ec10c37efa1f658a46ff1a55f0c06cc825696347660eadbb3d893c1be0f4"],["standard-49.bin","1b78d84d86f3f4a95850d8f38f93d4ff3382cd143b9994226949c5777bd3dc76"],["standard-50.bin","1ce849c29f6b50b923942f64dd1ca4944743faed78c9c698211c26036d3578a9"],["standard-51.bin","2fd5cd8d0ef0f23bd8a1cd01241bec113cd44779d58f700de340f37ab10b5e39"],["standard-52.bin","875a0390d7619b1425928decd16d4caf2e3807a5690db69f6f129fdc8f9b7fd1"],["standard-53.bin","d544a40ea507542dbde040b5978f69325a654e88576d19bf41ff4faf9be8a4f0"],["standard-54.bin","8827381e75f1b44b7014505826d7164bcaec02c8fdfed478d402b56850ed24de"]]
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
