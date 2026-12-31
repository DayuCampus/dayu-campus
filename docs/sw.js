// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-8e75b1f4dd972962dfebc69db5a11bd9163fc0098bcdad15ba5c1351f20a1394"
const revision=Number('1798700558560')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","1134c2c0d255cb2684e63554c3e45819548b4a2e8de246c661b0c66946556c5f"],["standard-01.bin","10e49001f8edebfad09c5a738e8709767c0dfc56172a192d3715e7b2914f8c86"],["standard-02.bin","70e8d9d81358e5f9b92d50b7a1a73e16f3af6b26932de66457f1f6edf7ea11cb"],["standard-03.bin","47138b572898eb821ecbddff9a9047fb47449375a108d964b762d881ee6fffa3"],["standard-04.bin","995835869226c4e9d7372d7e111b09f3004d93d75b0385ccadb6f5911816859b"],["standard-05.bin","a225e8748562dfe60600bb49a6acf00b254e0cb4bebfa880a339744aa5f55445"],["standard-06.bin","36a236e4c4245705c90585a6426ac59a7420e827509e3a409f07c1e443d3b49b"],["standard-07.bin","bca0f5b7d3ba558ea125b68c1cdca5cceb866e6226533b54b95005086b987eea"],["standard-08.bin","33d96e050aa1b00a1b7e0ce43eda9416a55560577b7b181491c40c4e99ccf8ac"],["standard-09.bin","fa687755c5a3a0ced70736acef3e55383fa207383410419f1e45bb8b3c31d91e"],["standard-10.bin","83242a68ded60c1f439d388fcc5a016f06cd994bc1a2164e4443fdc785d06b70"],["standard-11.bin","3d7837c960e407d678b53732db444bcce894844b32716440e993dd01dbe2e15d"],["standard-12.bin","04aeec25b22bc90ae605fe5fedffa346d8159f348b2cc8be497f332a1d260fbb"],["standard-13.bin","ab16d666cfbb5110b03e6207bb1ca20e931e1c67118c9ea34ed6bf5835449745"],["standard-14.bin","ba8a1d3b80d8bcc674025e7ef64a9fe407591a494704eef3aef22dec3b03e120"],["standard-15.bin","a861833fbc02694f4aadbbb59c63cf1f50805069af468945f0e4d312a52ac632"],["standard-16.bin","4af34311bb380df02702d9f9988ecd9a96c6c61218f53efa01b4f04d3ca545a0"],["standard-17.bin","ba3017f73a85be8cd721721fb8f165f51eb4057f4b801f7e42985b016c662f0b"],["standard-18.bin","2a63978dddf86c386867837b677eae4b9252c2216dfc5dd4c87c4849967a2a1e"],["standard-19.bin","34f4931742827cab6a4640fa255d8978f956e24828c9f9aac387e00c0aa8f11e"],["standard-20.bin","225d7ebf8f9e6268af7decc01d33c9b9061af3cbc4c47ccfbad1ec661c15cc04"],["standard-21.bin","0a97a5d6f7758dfb6a912429d164a4326ada05d5ba1ba53ca3ccb5a1970fecc4"],["standard-22.bin","b2bbbe68509dc66e730b9487137ca3599960e6d00e528a6d5d87ec94d0973387"],["standard-23.bin","afbedb5192842862c558b33772ea6662a8d3fda56197c033817dd967b6bb3bb4"],["standard-24.bin","5e1ed95d0a3db2ea98c8737cc5978b93e20d23158013f5f857b6b8371e97a263"],["standard-25.bin","02afcc5da820e517f2e4291b71b06573c8654d286c95bbd3e69c8f2108897e96"],["standard-26.bin","9b6660f05d8aa54b14b96693526b86bfa043bbbdfab062ddbf2b764dd60a7661"],["standard-27.bin","0a0341381ea2c11f565fd266952ceaa27a5626ea3ed35018b4f057de3ce95714"],["standard-28.bin","b89f67ff4f2cae870bd53870b05b2d20befeedf1f688d60fe117a2c34d74217c"],["standard-29.bin","c98126af9e20a873e216b3c8c084a711eee284f2ce86cc375951cb6601fd4265"],["standard-30.bin","117d63f2f8d9dbfa0a034bd2f61e9a45b5469c6b7dbb65fd3d0c55c3e57fc097"],["standard-31.bin","c8fcd48270c9ce6561fb352cb1870cd6e451ab4c74187cc0c07ef0b3d95d1682"],["standard-32.bin","897a79979933fb3ff0e684cadd0160dbbe319bdfaf0cb4f85a1108f26824ae46"],["standard-33.bin","437fbf4b025d80a0e19d7cb462b3c9a20e8238e596b44f6f93e06e8112a62ccf"],["standard-34.bin","7129a5c5d2e2c2f804891a4b2fd694832b6ff5bb19f33d138708ffc75070b1f7"],["standard-35.bin","74dcde85655f93cfb07b7ed8a4514b688dc78e51a6937623ba66f03a617b2e44"],["standard-36.bin","a1afee11b902ac5be7d54facb397fc884b8b2bbb5063637f03325232860ab6b5"],["standard-37.bin","66cff2bd94802bf07fd8537f8f2cbd269d7a0376781eea152ea34fa857a823fd"],["standard-38.bin","f57dca457d6d8a2f04a1ab0e01b152a6778acf96a2ac9aadc5927b69af6c5e21"],["standard-39.bin","9a5798c5ebaf81002c15f81bab9798b52f54ac6517cb6a89052b6987ec8a5224"],["standard-40.bin","5acf29a1c296ed69a13ee9eb26f6d378e1bf3e51d18eb037e72fa949f1d76d15"],["standard-41.bin","2d875b8b98738f602130fe5e340f34049f6966df3675249d7dafdd0c5c212cdf"],["standard-42.bin","59f4652fd8b843892004f1bd0ed40a186c9ebc5171b1b458695c5c8b6d475b1d"],["standard-43.bin","8f3ee6d8db0d44c9ab3d409d80a6d79160c4abce6478ae00b18f21c4b064b0cd"],["standard-44.bin","1d3c379e92aadca562239b95eb231f9b3245616e65080c0c0408dad47ccb88d6"],["standard-45.bin","ac54150a2d2a9fc00fd2a16a427bd7d80a1b9666284c89eec8a2c460e4ea8918"],["standard-46.bin","ed0f27782e2b9fe0519da51e8b82b97ca5d26165f71ca45832bece1fb34cdf7f"],["standard-47.bin","6c12f97a1326205c35ac13b9e685ad9f7f3fc67f6e668ad1557955c5973eb7f9"],["standard-48.bin","e491cf5cc39c6043de2048165ee002bb296f9ece71dfd8e1cc0542d49059773d"],["standard-49.bin","97344ecb6ace770b4fffcac159bee374e999c033c42ef1383e8cf3f5f1a44b8e"],["standard-50.bin","643895ecc94a1d53c2d2aca026e4d0677c2f67a8ca95733569420c7d4806ee66"],["standard-51.bin","a1efce2e8fdf416cc8641bf9a2a5aa23304dbce58ae43d882eeb2dfda6ed94a9"],["standard-52.bin","d9162123100e0f93117a08e60a05cd72c30c65360ce50edfd3fc029627abc3ed"],["standard-53.bin","33a5c501605078e9b0a564fa2f1f797d88c2eb95d169674903f51353ffe2c61e"],["standard-54.bin","f0016e99fdb9221e66f5b8d2c10476cd8b87d64d0a2f0a68e01a4069729bc865"],["standard-55.bin","b3beb1964f5917f6e2c2e232580911939df11161729274da7bfb5ca56f68442b"]]
const trust={"origin":"JelsonWang/dayu-campus/main","key":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE744cDmFUY10Q6HQJMSLlcDOLieLKs/R4W5Tr/o/U+Yha5j55UzS762wvV4TR16lq/V2fO9JhmQOh0dAiQj8yLA==","hash":"a18de3a206b603eeffb03551c3e769b743f92bf146b9924785273ca32131ef3f"}
const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const digest=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
let publicKey
async function verifiedNext(ticket){
 const {payload,signature,entry}=ticket
 if(!trust||typeof payload!=='string'||payload.length>16000||typeof signature!=='string'||signature.length>256||
    !Number.isSafeInteger(entry?.bytes)||entry.bytes<1||entry.bytes>48*1024*1024||!/^[a-f0-9]{64}$/.test(entry.sha256)||
    typeof entry.signature!=='string'||entry.signature.length>256)return
 if(!publicKey)publicKey=await crypto.subtle.importKey('spki',raw(trust.key),{name:'ECDSA',namedCurve:'P-256'},false,['verify'])
 const valid=(signature,data)=>crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},publicKey,raw(signature),data)
 const data=raw(payload)
 if(!await valid(signature,data))return
 const m=JSON.parse(new TextDecoder().decode(data))
 if(m.schema!=='dycampus.1'||m.origin!==trust.origin||!Number.isSafeInteger(m.revision)||m.revision<=revision)return
 const proof=new TextEncoder().encode(['dycampus.entry.1',payload,entry.bytes,entry.sha256].join('\n'))
 if(await valid(entry.signature,proof))return {...entry,revision:m.revision}
}
const isCampus=k=>k.startsWith(prefix)&&k!==id&&/^[a-f0-9]{64}$/.test(k.slice(prefix.length))
async function previous(){
 for(const key of (await caches.keys()).reverse().filter(isCampus)){
  const res=await caches.match(index,{cacheName:key})
  if(res&&await matches(res,key.slice(-64)))return res
 }
}
async function matches(res,hash,size){
 if(!res.ok||!res.headers.get('content-type')?.includes('text/html'))return false
 const bytes=await res.clone().arrayBuffer()
 return (!size||bytes.byteLength===size)&&await digest(bytes)===hash
}
async function verify(res){
 if(!await matches(res,id.slice(-64)))throw Error('页面和缓存脚本版本不同')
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
  await verify(res)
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
// 校验清单、所属频道和与清单绑定的网页签名。CDN 尚未同步时继续用本地校园。
async function enter(request,saved){
 if(!revision||!trust)return saved||fetch(request)
 if(!self.navigator.onLine)return saved
 const controller=new AbortController()
 let timer=setTimeout(()=>controller.abort(),1400)
 const get=url=>fetch(url,{signal:controller.signal,credentials:'omit',redirect:'error',cache:'no-store'})
 try{
  const channel=new URL('channel.json',index)
  channel.searchParams.set('t',Math.floor(Date.now()/30000))
  const res=await get(channel)
  if(!res.ok)return saved
  const text=await res.text()
  if(text.length>20000)return saved
  const next=await verifiedNext(JSON.parse(text))
  if(!next)return saved
  clearTimeout(timer)
  timer=setTimeout(()=>controller.abort(),4500)
  const fresh=new URL(index)
  fresh.searchParams.set('rev',next.revision)
  const page=await get(fresh)
  return await matches(page,next.sha256,next.bytes)?page:saved
 }catch{return saved}
 finally{clearTimeout(timer)}
}
self.addEventListener('fetch',e=>{
 const r=e.request,url=new URL(r.url)
 url.search='';url.hash=''
 if(r.mode!=='navigate'||r.method!=='GET'||![self.registration.scope,index].includes(url.href))return
 e.respondWith((async()=>{
  const saved=await caches.match(index,{cacheName:id})
  if(saved&&await matches(saved,id.slice(-64)))return enter(r,saved)
  const last=await previous()
  if(last&&!self.navigator.onLine)return last
  try{
   const res=await fetch(r)
   if(!trust||await matches(res,trust.hash))return res
  }catch(error){if(last)return last;throw error}
  // 首次分段尚未存完，或浏览器刚好在换版。只接收与脚本同版或已签名的新入口。
  return await enter(r,last)||new Response('校园正在更新，请稍后重试。',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})
 })())
})
