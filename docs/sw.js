// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-3fbc296a5721e2d21a6977985adffbc2b856e5ed6cb3530c722699301374cd29"
const revision=Number('1798627388547')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","e4ef47b30adda7348818e503f988b5deb2fe1e7a13a0bfcac181a1a23fe5309e"],["standard-01.bin","d4a3691100c878cdce42637172e29adf3c714cba1bb547ac99b1d112e9c04c3c"],["standard-02.bin","ec2e6c6bdcce94928f62b2bc6fe7d60f644c05cd6eb65c8c513f915df2693a03"],["standard-03.bin","41d1f830fa539a40904aada21912311de753c774bf8295f50f6e67906b3eba11"],["standard-04.bin","ab25504e6298187337bff3d9e11c68066f752f2305b179273a2c3dcde10121bd"],["standard-05.bin","963ee6feceeb7f073ebe1c332cc50f9744f73f0e3ec9d9f6c3a73c86a10c2117"],["standard-06.bin","1e44805100521e512f8fe354312d787d56b254afd2662bb292d3aa0724e843f7"],["standard-07.bin","fe808de0d408756d3db9fc07cee1f3788d6dded6308638216f4ac8adb650ec96"],["standard-08.bin","2b4598ad9a98ca1211f7f04c22f2c1dd9eb41210cefceb9a871a375a1b37ac9c"],["standard-09.bin","7c08e83bf1616b7f87548562517b7c69cc36a2cedcb310d3d0855a9ea9005d8f"],["standard-10.bin","75b676724769592f9a6259f81ff5c437a8a846c5e75a41b05344ac17640ebe22"],["standard-11.bin","62d11ee11e6f987faeb5f3cb7311e6f2aafd241556bb78bd99f9a7bb9d1d6c16"],["standard-12.bin","d0d0a805c8daa3e3a04b7696bdf741b9439449ef5a2c65a6f7bb35f7e0bbc7a3"],["standard-13.bin","83c485c9c6e55fe49a0fb84006a3ef0600041f6a7aa087c6605ac01c6c5ef994"],["standard-14.bin","ca9dc4795c937febb637a4b0f05e5cca9affef79ce0130f74e4321d281206316"],["standard-15.bin","016d0d7fd998c374bd80409ec480d0a0b255e27e3cd3f4fa6c2098a8702b52c8"],["standard-16.bin","51d68ccab7ed24c1a88016441498ce2352ef8f886c19759a6fb9e1937bb040a6"],["standard-17.bin","beab73fe81d005dbbefa3983bdcae79c82450c8806c12d7632851ec0902f775e"],["standard-18.bin","775864d93e5fb36e523743962cbbf5ae5b3f3f9e1a0daad0e6c36c5aaae7ce2e"],["standard-19.bin","35adb7820bc12550133d31fa81685c8a95c542b9f4911fc438e2f8daa669f121"],["standard-20.bin","a1cd80010e1bf66c6146a70b7edb2ca0bfcf3399932e681a8bcccb371af04839"],["standard-21.bin","604c4049cd10bac82dbf7cc2c58a8f6da3bde33dc6d3e56b567249a532a7ae71"],["standard-22.bin","56fefa471bf7da066caa282b852dedc454621b5652eae3912c6e464456814429"],["standard-23.bin","485b9abf400b2f420e858464904ac53301f98745770157fae9afea8257086c87"],["standard-24.bin","41f41ee79eaa1c080de109ff3de619d75a7e0c2839d581d9db437924bd75c441"],["standard-25.bin","1ad35b85a1d765fff01f45e185c7e06160d2dfe6d3ac60e2205cae4f24d36f9a"],["standard-26.bin","a55d8cdc82a326f61d90c558e44b766638b1de3811fe1c658acf2fb8e14b735b"],["standard-27.bin","8525077958ba0e3336aeb6ac45e822601c55ec46bf54e84f3650accb5f9bd9a7"],["standard-28.bin","38cf261a482b58076375e4372fd61561c67234633fa0d5c538e9f6ac1a1d4af9"],["standard-29.bin","18b4b1974138e7c55038361a5cf9e165dcf5ea176100d6260a561bffa241edf4"],["standard-30.bin","a4e4fadbdacc5f3377ab08b4dbd38f3ee6548e124d2d0ed71c384e8bfb203a31"],["standard-31.bin","83cb6de190322872f3d06e9cb1892fdaa99b4b7cb169cae2241bfe8ba825187d"],["standard-32.bin","c890f3738d79ec82335526de0f9895e6caf2800ceef7e49c8185f173a2d91f6b"],["standard-33.bin","75566b3d00b5e898392a73e7c00a0333e6ec331acd39644577b21c17dd9fd4e4"],["standard-34.bin","1c85750adb3d9cb7e8b4d6880b12383aef8f0cdc8194ea75f6bcac237c39e32b"],["standard-35.bin","74198a13d4ddf8c71801583b3306b8a86e1ae3174cc748e66ad319da54af523e"],["standard-36.bin","a89112718ec0077994a5757123b66ab482c8ba204a5e27b911a0b4229e3c9ba7"],["standard-37.bin","893b6a3531adbb67fc9e666c0944267d3e2de39d4e987374907f47f738eb6065"],["standard-38.bin","0ce4d8ee22cc32d930b03e35dc168756c8ac68b338d3432a363709b76d06a5f3"],["standard-39.bin","e7ecc9fb86064e90d2297bef323e71b01cecfbc59e34337fabdcc65be13043f3"],["standard-40.bin","ffd4b1d71b811864f85652669e5a16417b29072ad847bfbffc9d5746af0ce36a"],["standard-41.bin","5e3e8fa5b99b3d25aec9f930958d514b29cbd014e0512901cb70a0a72c3490a7"],["standard-42.bin","6fb389388a81f86bae73cbccdf50c2d3217c601435a24b3845220689fc208230"],["standard-43.bin","785cdbe76fb707783d0d9fa30c77958ac20e4c85b6d713ccf40735ce8131a7c9"],["standard-44.bin","fcbd0363fe255650e66098191abe77accf11056b0d1ad22fe5996554dd93b57c"],["standard-45.bin","9a6952aa9302f5d3cb7aedff4cc1babbdca798e4aa21a16c0ed195b8807aa843"],["standard-46.bin","d0a4c469bad513dc21cca58359f0040bef786dd714636b11755114ccb97c6546"],["standard-47.bin","dedc8dc1ebc392d86a8e6ec23b6b478681768b2bfc2b5fe5a4c114ca7bd6f766"],["standard-48.bin","3c55efb7982df90c72e90c57c16e000f5d6610260ab7311fc9a50439f813b46a"],["standard-49.bin","546ae3dc0c8b92cc5c905cd59bb2bcab7bb257f3535f8fd5325b6c01014987ae"],["standard-50.bin","5a149bb70621613dc7b850ccf1d6ced5e482cf2e1f7dc1b40dcd9dc55542f35f"],["standard-51.bin","5777b877bdec89c0fb1825d73d7bee36e2b8673e14331baed76aed618de15a3b"]]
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
