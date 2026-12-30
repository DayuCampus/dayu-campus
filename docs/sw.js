// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-058e7b08ac6725f1bce18f5a6d30fb9026a2c9b1ab8afaf776688ad9c4f79ed0"
const revision=Number('1798645051598')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","035e0eba7e879a1627642370794288f5f11b3f45bd6589e56847dba640d0faa0"],["standard-01.bin","431c6206f9aa948bf2d5ada9219869fd7f09e54d61badf627d1b130d52077338"],["standard-02.bin","d9ff67d9221c8a78f419fc8f764a0a0172b6b586642d8a8e4c8304a810379900"],["standard-03.bin","39a4c6d21758e4b521d8ca6ff752ae626a56c43bd65d9dfed1205ff60af91443"],["standard-04.bin","564f7b8cd6e5bca7f7734138cfe4c9896fccbbe0bd4a97b32532c8cc75298732"],["standard-05.bin","e72383c844a4f6d3e905398714cad7d780147c87fa07629804866fcdd1993e37"],["standard-06.bin","aa987645ee5850679f9557924df24a72f73af529be3ecdd8083ab9ed1296ab2b"],["standard-07.bin","94e2922aa37aae833be4120b31a39d356afd681639fdfd112e278300de841a1a"],["standard-08.bin","68119dcb9f2b9217efd26eafd6d7df2ab5f2ad099205fba5d4c632935f152ac3"],["standard-09.bin","419f05781c7edea3b85fafb8a124799ecba8c0f53d47f6f88bea38ffb5bc80bd"],["standard-10.bin","bfc648a1d05680a74eb71f807a55a2acdf80498466cc9ed02f33a80e0da986aa"],["standard-11.bin","b564e15a37ebed01b26aea7caaccbfd21a6fb21e62a7be405567e7e65d6e93d6"],["standard-12.bin","93a6dc1f637351814bbe02e745f8c7e132d155927a07b9eb195393488f729118"],["standard-13.bin","5fa10869abcdfa4bc4e47383a27060d2d4d6b9525a904a12b499262c04f8eb62"],["standard-14.bin","e623de6a218bce6f3f1c07c519ede212ce24d3b1e94235f3ec5854c2652e5094"],["standard-15.bin","d1b8b3ecc5a17941e6d62458a029da72e81f972bb242ee280c469ba3134ba806"],["standard-16.bin","f9b74d53dab400774e21510735551b9c4b1f0c69f9cfeaeecb4aacc43fb4feb8"],["standard-17.bin","0eb07cfa1803e6483c7dc6470099417e3e8ae2dad4e2a79a444d70fb527ca325"],["standard-18.bin","810010e10cf03b54efe962488032d586053fde72e0f4830fe8200cd937dbba98"],["standard-19.bin","8bf04a2818adb06ba597b00f3102dcdb9a9b1facb96ffcc25583cf830253bcd9"],["standard-20.bin","0739e8d57fe523df4ec0a100ae3fe7170d57621d6191b735e0931b30052d1bca"],["standard-21.bin","596a4d276c67270fb7e124b01b6491c566551ac7a411f727c8783e98be60472b"],["standard-22.bin","4d6b9af3ff07d32ed72fb26e5f61cdc5417d69c46dd9fb10c320e2e806ece2d5"],["standard-23.bin","2bd21f90ad6f36c422046e1ff0dda27579ba1f9af9d689de470cfc89ba18d341"],["standard-24.bin","0385faf48bea801c9b2be7516567cd9999c44aea4d4bbbdd63c4754df13eb205"],["standard-25.bin","de9472d6c85b94092791b0faabf103022293960f6eaa9f6f15be5128a6086d11"],["standard-26.bin","f548ad4dfe8ab0748c057318ed48a84c066ae7894514949a937611db39ebdacc"],["standard-27.bin","61bd78b8a3f8cfbadd552691ef807e5c38292ce9032093ba8454238cc6340a97"],["standard-28.bin","2c260cf9687abedb63e8ebf5ea5a8df24ced01a00f8a00e672a6ebb7479f88a9"],["standard-29.bin","464d791c2af62bbe508371f91f54dd5de86c6510854537013249a6cf21742b82"],["standard-30.bin","c068459faa46f81cbe9403bb2fc7b2b07ecb3ac0babc91763d1b624074ef27a8"],["standard-31.bin","6cfdf7a17075b4d88b7e0a20b74be6af57bdbe74d138ee25ac77449d7b733174"],["standard-32.bin","4e668af34575549651d4b144b2283b023607c18dba30ae68b3151446fe95adbf"],["standard-33.bin","896ac317b8a1f5d639252cacdf9c1632867952f8f061f429b4374638656efa94"],["standard-34.bin","91cacd032293acab8ac27c66d2d1fef1573451a3511fcd95240f10a90e5e067b"],["standard-35.bin","e86e336435244135ad6e7b44c011d2bae1bc8a7cfe483066221928904ea56ee8"],["standard-36.bin","b2ffe37d94694bd2d1fafe5e484f6e9aa5939f66a42edd4c3b34221b6f12f06d"],["standard-37.bin","316bca302e8f46c5cbe0f5653255b683b16a78241d236695028705b7da6954ae"],["standard-38.bin","0a25c57d4116d35328bf4e0ab2d5c6bea622202ed2b853603880ff5926755c9f"],["standard-39.bin","776db0041d3f56884a72fdf2267327eab2cd51aa114958f3a2ef0b5cfe1f0dc1"],["standard-40.bin","72d61172c85550512e98cbd77db16822f001916138cc3609bbbfd55c61a03ec7"],["standard-41.bin","ad29c5563a94e4c284782ba4d9913a9fb51cfd00c011e7f17cc7f014aa5737bc"],["standard-42.bin","338355c44995ad81bd6f783562b1d3bf24dfdbe48826110f4d6218c6bbb11e12"],["standard-43.bin","147891b373f69ace11c57f7562cc6702818f783d3b1838a5bfa488c949589b35"],["standard-44.bin","f20c2351d3c91531b5a84276d384114935507f000ad36a380983342b4c9831e3"],["standard-45.bin","1092c80ed892eeadefbbd93c379e5818c354112a4056cf15da09b08f2df933df"],["standard-46.bin","d1f3a80f5bd2817cb0d01e48d2cf059d4cb95cadc8abf6f8e74cccf47881d1a7"],["standard-47.bin","b4fd38692547c7d853ca01e206e77b4080590af43b16ebec445436964fb01818"],["standard-48.bin","558c87637ca7f9684568c035a3b26d6c7b862a9f55b15531f3cc69d10e334a7c"],["standard-49.bin","87022f56bd2ee15fc197a6337b52ff8409cf1ca6325d43ef0984f78dc6d27089"],["standard-50.bin","e3dc2b8d31ce3e012acbb94be7a7f6bbb51a0ff3bf0293a856e60c41464b53ed"],["standard-51.bin","9bfeb638816c3f5695ecf14f20dbfaaaea264f10e9c0743fbd6af9cf0479a058"],["standard-52.bin","59548badc8ab6882a9ea5d70d96b837f884c9060aefd629286ea01de76936b0b"],["standard-53.bin","db257dd405a61b40a71a65ad76979b6950a1ab2e5807c67b0ecee0dfcd612702"]]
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
