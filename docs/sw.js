// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-ae5e17660df63aeafa57d5bf788b9d34c2aa14eb53f75deed4d591ada7687646"
const revision=Number('1798560426007')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","c6a741dea07a7a4871dade946d9386ead2215a3eff74cf136c1d0349121b2f73"],["standard-01.bin","28c43dec6cf411eef15fff3f679597f390b73868032ebeb11404c4290934a42f"],["standard-02.bin","68af61787e446ef674165a474e116757019593158ef3a7043b4b076ebacc4343"],["standard-03.bin","55d6fd89b67f9e121a09a060a586ceeb8df66ba6e661c4e81a68754ba2b6fcb7"],["standard-04.bin","5a5a6382823f9c5025f90b9a3df9089dc6f99901b54fc1f23db55c19ad1118ac"],["standard-05.bin","d3004d78fdf0207ce3c36ab5d461cd15d331625246a828800368f62e8c2fb506"],["standard-06.bin","0c32c33790a158ef9d84d3cd18b6167c026d8e43ea40f54eacdaed2a292ea8dc"],["standard-07.bin","71a6c1a2505dd9f25a8ece4c02e0887a9169c56d021f4d5b9614f2fee60c7685"],["standard-08.bin","4eafdba3f48488714dc6fde6d49d49667b83fcd863d3f6616e377d4615d62da4"],["standard-09.bin","a959f732f5abc1f4b752b02d78ddfa066c1fc76412985d2b061dabd2bbd5cd02"],["standard-10.bin","cce9f35e05ac4ecd1a63ccf6fb5798e1134683c92ef118429500d30bfaede48a"],["standard-11.bin","4f155262ad97b6b4717a44359a81670f25c379730128e67e937df26ba2c6f77c"],["standard-12.bin","c5a38dc37cb2147c90f7e61ddf5e391ab3f959928badc84ca02a8ad2fa5225c3"],["standard-13.bin","cb2b262cc36b10d50e33a1290f4c755bac73fc1d98a049e7b349865a85ccc4fe"],["standard-14.bin","1b30835f67f91b522ad57c11f0fa9ad79f43b95c1d881144925a1c64d095fcb0"],["standard-15.bin","49bce21c338673c04a70a7e9c701a121e820b7163b03f6e97762b6d6c8d7be30"],["standard-16.bin","ff00dcf86763c1f9d5500c3c41ad0aefb804887b504641628ce1fcac1c46d57e"],["standard-17.bin","ddabff34f779d71ee4441224c58295afa6ad4b64a8914325134cc23b1b03def7"],["standard-18.bin","218f171500442ea0b7feaaf8b151a6309f5d6535bec6e920fb4af726e6b9f50c"],["standard-19.bin","c10f98ff1f01ba2ffce511b82ae38303eee5f21afa1c354e1f2e5a13242fab34"],["standard-20.bin","ab93fa503f4d39f162fc5fe709fb8db1e533aeaa7c8fae26c7c2880377ecab8e"],["standard-21.bin","9eabc21eadbd55e4773d1cbef88d1aeef7a1384040a56b5f6a0cb2ead2f54223"],["standard-22.bin","aca4e3774bee09be4a3a3df4bf4b69c94d5e87ed554994aa9176dcf605696631"],["standard-23.bin","9dbcd2cc5ae69788701b7b2b3588739a634d2ab8b5b17d69ec86f3555304eea9"],["standard-24.bin","1cb7d9e62d39c9790545cd087736c718eb2b81329dd2b5308a12c8fd26ec1166"],["standard-25.bin","34f12d5b645173584909eb41102d7306dca0211b043f4ebad29bf00f9d972bf0"],["standard-26.bin","6aa8a3b285a40a96fe4cd02e2800a6b6281b6f206cb7803a78cc1e0e16d7d478"],["standard-27.bin","6c3cd2ded104e85158f288102e5841289d74a8302736c5c2e82ff463fa7ca423"],["standard-28.bin","ee617a8cf90eb416e0d5ecdad01ffda48e39ebc3c516c968556671148f7feda2"],["standard-29.bin","cee7d649492d327aa8a4a2c519cd0bac3fa0a590bd0fc28bf9a1e78960403765"],["standard-30.bin","c9ba78018a19fc7a3a7ef3280df9b00cffdb8241099ab39c66b6e71ac8c518da"],["standard-31.bin","44eddf50757188c2046083eec4475a7464d2bd84f9f95c9183864c8766e353cd"],["standard-32.bin","d0ead1d15927b2f736973dead46a4184dd81cd939906df4c4bdd7571c9e91caf"],["standard-33.bin","35f2836bbbeeee83b6ba847c04015178c6fb61a970229bdd290c366d60df84a2"],["standard-34.bin","2b02b8b8c402f5a572836c6fb482796e146bc102fe2fae2672ee1d73a36aac83"],["standard-35.bin","9f154ffc1810948116e78926783718fb0d3ddc3a44ea243726db07b607a12889"],["standard-36.bin","0cc528c3287c7c58a80a3e9ffe60970f0562a70acb6a54efaf7b41141a61166a"],["standard-37.bin","410a55e719dab29130899dec5b0749b62d5180c9756a81d9d74d558cd689ac20"],["standard-38.bin","560ab3d4cd87bb5baa69b6062c14158fa20e94a0af4bd78506cc557239436187"],["standard-39.bin","3a579d1810c8ff390f549b8e3aacfb571d6317ad2fe25f8a50835f2c071fcec6"],["standard-40.bin","41b8549b5c4c70f6b2ace0052c08a0680c83abdd44fa818df6bbc4dffc32aaa9"]]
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
