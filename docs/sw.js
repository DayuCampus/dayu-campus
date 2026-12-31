// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-8f6758263a56574aa7a38f7a40f0b56a104ed48592fd1d52733e118fb865711c"
const revision=Number('1798691869670')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","8b01ceb62738a16d9a5ba315885cad27b577ae2c6a1774259c53a656ef6b80ac"],["standard-01.bin","22198f61dbcef3197bd4ab5368a679d16068aa0b8e9cc78f1dd761b575205ce9"],["standard-02.bin","b16a43e8f8be4d7527f1ef1053b3538b996466e38c0794136371059594913517"],["standard-03.bin","4035b575efa19bf34288e5bc779176efb48f394e5c359728291eea35912fd0fa"],["standard-04.bin","c7de344877f8335d176e10f3a869c5e4905bc56736d6a5ee87bb80019dbffb86"],["standard-05.bin","98bd2316860d221eee9514934b22ac3ef85fec2e48ce9dc48ea4a07e074d2297"],["standard-06.bin","903ea7b5076c3cb55a0b9a1eafe78953a6fe517a3c85ea997b9b90919e15644b"],["standard-07.bin","fd76eaee7d0efd22972eb92fcd2cb4bc939571f3fc16062109104e4737bc7cab"],["standard-08.bin","8ae73bec6473c49391c308a6633db7ea357dc32f2fe4f267d69218c648bc9a1c"],["standard-09.bin","3dd36768e7311000f668d2f670c2f36acd6e1dcdc951c72ece8f67fb0f183b06"],["standard-10.bin","e96540e68810907845794a4a5fa1ccc3d402119473843e8891b852461a6a3902"],["standard-11.bin","986e06c6db606595b3b5b1eb6ca695869562e296291fc9c1838ba2d3a12e496e"],["standard-12.bin","93c5bcea608508601a0ba15b61ca21e570787438496b9b39118b209cc3eed8c0"],["standard-13.bin","ed208ba7aadff4ed84b68bef3da5a9b673a6c614503cc95b447c9d2bccc2d163"],["standard-14.bin","1f79f205f58940167a833d5f4fc8d305fd07254e1ae8e51875fb040c3a467d2a"],["standard-15.bin","558522824633e3ad26a56d0ab55b6c452d903d4aba18491cade4f7ca218fe3dc"],["standard-16.bin","abd6a013307a414e91617594fcfdce389cbffc6d161fa8aa45df46f9e2417965"],["standard-17.bin","56e33508d26845048304ecb6aff1d5fe1ef66b00cc1c7f35d08202d0ae34c826"],["standard-18.bin","648447691d54f0c4f49dfec3b0d53148dac49904e16dd6e50f9e1d442dab50f6"],["standard-19.bin","8f5b3f9a16246a1af66c4d6c313dc11e6f010fb4631b5a7b541084e2c60ca1ec"],["standard-20.bin","72fa8df3e01dda32c4635bb53ea78a0c816b87bedda2fd2110525dd3cab646c3"],["standard-21.bin","7be36661adf8d4dcdd0950e3f0e96f466e9047eae3915a74ed1261d4334a7bdc"],["standard-22.bin","fdfce555223dc2ad94413548018c3d15344bb866fac349ff031d5664f1838c68"],["standard-23.bin","934353ad7c8a50f9844bcb593890f87428f63be8b5fcfaf8405e650350ad6008"],["standard-24.bin","4206517e702b4585956ea83a5b3131f015cbf0a93fe0e4d1209d0ca1e03d49ab"],["standard-25.bin","0ee926ed9e4684323a72f2908319720215c5a806400ef3d428bb419824ef6ff3"],["standard-26.bin","1de940e2cc133b853a03c9ef80bc204d832d58b82d51070408f76dce35e2fb5f"],["standard-27.bin","5d69831de3bd243315480c5d3e46f98839088846348443b5a9d0a4f3986b5896"],["standard-28.bin","ef9d97b264564525fcfb90353bbabfea5cc7514446a61e30e114c6884095ca3d"],["standard-29.bin","747fb8482aa9e5dee83c8faf182373cfa97efd5b641210a3f1c6509a84fd1d6a"],["standard-30.bin","3a57ac4b3234f6cb8eaace8607e7896a1f30dfde0a9e2a9eb1cbf0cacd727898"],["standard-31.bin","b2453c4a38b5167864215890ae12d77e4b22883b41b2309fbfbeb752032008c4"],["standard-32.bin","7179365bade766cf8d90bc91d5a060df03f959dc9566b531774415ed08e307f9"],["standard-33.bin","cc4d2d3f86b876bf7ffdbbd0cdef24149e0373f219058ff2527f54ef5e1e97a7"],["standard-34.bin","54cfba14982baa1aa580688619ac5143ece88a4f9e4c03129adfb79d224e8b65"],["standard-35.bin","ccee0e15682ea1d4350406ccc0e288de9440596ba742be89323cb60ef5c92e6b"],["standard-36.bin","45ac949df2803c9213ca30e515019329a0a55d5f70a4f6e464f0eb165a2ce5e3"],["standard-37.bin","217261036140ed54a40ce8f540a2f88a0c1da1f679f759831966a9b852e145ca"],["standard-38.bin","e67fce9ce143c3c663bfc54d8ce72e59e4459af86ac25353edba32f425674ac0"],["standard-39.bin","3461657df9bf62c9d32ae43538a93c489944a5384e3f25bdd06801083b0fb0be"],["standard-40.bin","6e9535b64015eb521503480056a150185301ffbfcbecff61d46899d323e38af1"],["standard-41.bin","c39e9899e005304c205063a28124f4a2f5c4beb03323337cfec40e8eac02498c"],["standard-42.bin","9b53aa854331919fceb48db24cac6a56ffe1056d4be05cacc66ca6f04efec16c"],["standard-43.bin","6200908b2b9733b0347d4c4fd1697c0d28c78446ddf13e81ade568b6cad6abe5"],["standard-44.bin","18711f4b440ee70fbc4db098a4455e4f5afb557428ffb8d441ca220c27c65364"],["standard-45.bin","8ebabd673ce05568ea23cb0e1241e6cbb41ac0a2cf08c250aac10506127061d2"],["standard-46.bin","3055f4f563b038257e2de3394e605c1b7489b9a9797477155467e40fe6ea2f80"],["standard-47.bin","a0c0dc60326b7b44e7724c560b697a17c0cc8ad74ef695622e079829eaed9195"],["standard-48.bin","3a37eb9724166f53dc321bc3825cf3e24e42a12af3bcf8cd11bc3b2b0c674c70"],["standard-49.bin","1b78d84d86f3f4a95850d8f38f93d4ff3382cd143b9994226949c5777bd3dc76"],["standard-50.bin","1ce849c29f6b50b923942f64dd1ca4944743faed78c9c698211c26036d3578a9"],["standard-51.bin","2fd5cd8d0ef0f23bd8a1cd01241bec113cd44779d58f700de340f37ab10b5e39"],["standard-52.bin","875a0390d7619b1425928decd16d4caf2e3807a5690db69f6f129fdc8f9b7fd1"],["standard-53.bin","d544a40ea507542dbde040b5978f69325a654e88576d19bf41ff4faf9be8a4f0"],["standard-54.bin","8827381e75f1b44b7014505826d7164bcaec02c8fdfed478d402b56850ed24de"]]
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
