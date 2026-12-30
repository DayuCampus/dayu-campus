// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-412b074c15c52a09e923846d1774ab0cf0afecd36b8a9ff9f46bbd714acb51d0"
const revision=Number('1798656861317')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","8b01ceb62738a16d9a5ba315885cad27b577ae2c6a1774259c53a656ef6b80ac"],["standard-01.bin","078ed04f410106de772367e13b858bd27cb696b1bb3c3e13ebbb3431a69aee97"],["standard-02.bin","d42e317e610ba10fd1f930bc419df42afe40508a9bc153ce6127c9040d21b185"],["standard-03.bin","9bf0b87bc1229bfb3c367740493b58d17531d7c71daeb86df0bb28de17cf5c0b"],["standard-04.bin","6f41e6e0e9690c4a7452cf44889870f8f37bb1e128e26e1904ee29f794fddc50"],["standard-05.bin","c7e1446f0035c263715643ff4532c8460c2699b8d0bc35461437dc58430f6eb5"],["standard-06.bin","56cb03b728a5f2e4c51b0673884e59ec4414ef15600e769ff686cef753e9b8d6"],["standard-07.bin","f27f9e85726d177b51bfe29acd2038016a66c82f64381fd4f0a7deee76be83e5"],["standard-08.bin","83f1272b8a42e64310da7cc4af8b795e903301f36bb42ddf6d423ec3f37ef7b5"],["standard-09.bin","50855c52cf62258d45e2da833d4fdbbe3b65a3e36a9213291bf680a63852099c"],["standard-10.bin","e3d70f07c708cc6315d72fbbc826672a7932e69555da17442d8d0e75d153763b"],["standard-11.bin","9155928c66618aa2411907804ed44a0dd3e137a71280fde07c6430f6c1d4c265"],["standard-12.bin","e7768290e56a4146b0c7ab609c799908f2caa04bf9b5189b56bf35259b8a8d40"],["standard-13.bin","8c6231b3d84b5fdc787d34806f27cee3c31f22b199e9ea1949291fcd8f82ea5d"],["standard-14.bin","0a10b291b5a520d8cfc68cbcaf93d4ecd2c454d1b3feba2a7b37f40144acc95b"],["standard-15.bin","3862d52c52b9cf4e530d42a5ba00d59723ecae013e1955f751f1e7cb88618458"],["standard-16.bin","2ab0ab2d7571c448013f0ff9b664f784216cbb13ae3157ea6fb1dea654bf6c30"],["standard-17.bin","0935be14ff60c9fbb1be9fb2d319abcd3671b7d0283b458ee8e30052d8eb25a1"],["standard-18.bin","9743d242f1e4a3222edd8389901597e793a12bf0d3eb488bb5ce914f227a1564"],["standard-19.bin","31b88ab547d67bc9279cb9b3002e0c1461eb704916c22e74ac629634fd5e14ed"],["standard-20.bin","1941c0b16ff2de52e140f731e2f7849fd0df47905750fdfde40ffa55b87c9048"],["standard-21.bin","0fac57916912836cc8ba8150335338b0c4a117ee818ec1b31367abea1453cbb9"],["standard-22.bin","b459dc924f42cf460e42bb8f85044af932adf17f0e9f60455bf28a7302f9778c"],["standard-23.bin","f6058f71f0f62834a89f044b7ab16dbfa1872667188e7584ceaf6deccf31b664"],["standard-24.bin","8be8f0a6a004fd87dd6cbacac10d16867a4c4f71c57c4ec561bdb83fc06713f7"],["standard-25.bin","3ea14ed9e3dc3c73531b5d3e4bae3ed6a3b9f832fb6a6234d377f561f859c7d2"],["standard-26.bin","d4476b345961c8284f3f0cbe4f9575d6b395a59dd2c4a1301cfe855e785a71e8"],["standard-27.bin","0f67d04b7abb33a6cfc043f2b0c933d8992c12af1f64b6a500e23d1e3a996d53"],["standard-28.bin","6768e4fdca46cfc959285eeafcee4c9ca0ba0e5dcc5a1f5dbb8860282346c90e"],["standard-29.bin","0b6707692cce53750f8c6491fac16082176fe8c5dff3f4a72bdc8032db309106"],["standard-30.bin","089e8dcb3cb9905b6a972b3c9677fe4b06525389a93707d4777ae20438c714a2"],["standard-31.bin","dbd641c0513c33239dcc3da93deda4c2c6aca8105b204756a4762c0a520651b3"],["standard-32.bin","fea6c183a605613bfed8a962d2f7b986d8d4c83e31dbc9e37ec11fc54a1ae52f"],["standard-33.bin","b2d401f3487e3957cef429352d848689d3dac3fb817e6f71f113834cbeaba37a"],["standard-34.bin","e208d4e44ad4f402799311b2e04e5fa6ade3b9c0a6db02f149a72d72be53b014"],["standard-35.bin","070c61c7c737375bfbe91a5e81ca0c13ea0dbb5ca64df632274ccae50d868b77"],["standard-36.bin","039221034cd4079c52f5685a73b56b6e3ff86865811dcca1def923ba7644e075"],["standard-37.bin","f199c69349be379d63b069f97c204517c8b881ae776d5ad86118e5aa4c426978"],["standard-38.bin","1e0d7b3015c1a6d72c480bfb364a8350dc97b938a3c06e7843e2dfbca8df3113"],["standard-39.bin","20d60b12498dd55531fa7cd7189a2dd0922bddcfdf625d694afd25005e3a0832"],["standard-40.bin","ce7984abb9281f05a034548aa8a971fb0fe306deb1c5628bb9bc9855c1bff397"],["standard-41.bin","e7bbf5488c718874cb83574bf98826cacc760442f1ad419de34eb4e6233adeca"],["standard-42.bin","560aa01e060b3b266af46ac966af20d865dfee9be3e2193e1b8e79a9beccbae6"],["standard-43.bin","1f3f89dd16b02c1d98663c1ac0045999bc9532a105ce7b17bfb546ed7d16dd49"],["standard-44.bin","c47201cb8be97a067f1a72148936c9a57314ac34cde06e5ddaa2e4528b78e970"],["standard-45.bin","649d0fcb24a5376af29a9644148d596853c404a795529448795795f2e1feceda"],["standard-46.bin","0ee260644703030381767c6e9ff735301dfddd097d1a7710ac1ffc937e284351"],["standard-47.bin","edc7c8272e8fe185e8b46d8fe6c3a2d1913ca44e47fd7b3116f660235ed7cbbd"],["standard-48.bin","5a012348536ddc4a0915e13afe96355f7ec864b668a214607445d293ea36358d"],["standard-49.bin","558c87637ca7f9684568c035a3b26d6c7b862a9f55b15531f3cc69d10e334a7c"],["standard-50.bin","87022f56bd2ee15fc197a6337b52ff8409cf1ca6325d43ef0984f78dc6d27089"],["standard-51.bin","e3dc2b8d31ce3e012acbb94be7a7f6bbb51a0ff3bf0293a856e60c41464b53ed"],["standard-52.bin","9bfeb638816c3f5695ecf14f20dbfaaaea264f10e9c0743fbd6af9cf0479a058"],["standard-53.bin","59548badc8ab6882a9ea5d70d96b837f884c9060aefd629286ea01de76936b0b"],["standard-54.bin","10552a364f99b93eb302c03df1d300397cab5a2c5b7fcea51c6da20514c61f16"]]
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
