// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-e70c5b013be01b7ab13704afec28f73004222ae8b484781037c5f19a648e587e"
const revision=Number('1798774231619')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","3a7bac8c09e74d0948fa38c56ccb6255dc5eef97ac41754f5e3948954ae6458e"],["standard-01.bin","3bc263c457687587195eb1bcc070e86369c8a5f94588e380860055a4e8d72cd2"],["standard-02.bin","6914991c683f9c0a545d353ae02dda3fc7bae9b43b9f9a5d7e17327a2b3c4e6e"],["standard-03.bin","0c31a13d2459bad4ef5c78a3a630976d813a2e956e3426682ae502e6a32a57d4"],["standard-04.bin","5ca0ad92d3726df0021c0fb997b65d11e7c705b171990e0661537cd24d50066f"],["standard-05.bin","b4ba7d26b18d87a09c7606d981ff960706e596887bf1ea35193382ce23b1bb42"],["standard-06.bin","e19cf697fa924c55f769e58f123537c5a7f81952b0ae0cb324699cf1bf78492b"],["standard-07.bin","30defe3047973fa521213bcd19612d778ee0909b3bb6c99443af6537cf05daaf"],["standard-08.bin","31fc4caef9f282c308cba17299ef220b2ed28efb7e3dec846ddf99c94aa7ee29"],["standard-09.bin","e1466a707d7c5449b07324800170a4f14650c01c1685fdf265b412847a8157d8"],["standard-10.bin","ae7c82e9b0e74f46991df1ed7c7d1108c771d2778f1d7b8741279bf62269d6b9"],["standard-11.bin","21ad99cb94c51371504fdbfe8fdd0a002118d41c0d74584a9b47d61c1893ea01"],["standard-12.bin","cafb81cd0c3820edfaed0fb5b0ea3a703a40b6ea3d5b191843ddc1843f582ccd"],["standard-13.bin","86ef839c98d16e815ee444dec506ea5e7f1baccd54d602a651c302d91bc94e40"],["standard-14.bin","c040fc018d6eaccc52a5171994c2879d9e1e2000b7accd0b440cf6590c9e06cf"],["standard-15.bin","0192a7dcd776bab5aaa76d2e04fdfb54f99f6523f524f1d75e1c30c3d07393d8"],["standard-16.bin","8ab95b6399c3bc92a05df1cb3bf74c46f17d63c817cf7554243c5af9080ec9e7"],["standard-17.bin","8af54118214f713e1997203f2f77af9692c5a99417016b82abcf7a1f8329c85b"],["standard-18.bin","6ae9a6c751dbd6c5289051d79a38382ffc504c153b06bd359bf8c916b04fcea5"],["standard-19.bin","fe567427596c58bac5d44eecdf02f2340e61628d4b79b479a87240287ca3ac81"],["standard-20.bin","d38741a26ba2747f03fb1e004493f1bf54f94ddaa3e10806e8e8fe69ba767d51"],["standard-21.bin","535a2bcf50dee24f914bffd02ac218d150184dc80888aa752ebf65a169dd70a5"],["standard-22.bin","1a62a6d0a20de81d99e4bb27c4f67912ac46de254c5a71ec6dfe45014c123f68"],["standard-23.bin","84bf1613ecc060be27fb17fceba3742ab48198cdfd7c474dc0dcd9ff2ce7e4ea"],["standard-24.bin","4f3ee026837b0cb07e40a005649277a29ecbe681adaa2c80539cb1949686ba62"],["standard-25.bin","726b52ebc262a98ed93e9976e4005d690bf45ee158589ced7e2671ba22823f6d"],["standard-26.bin","ac0c8cd1e2cd9bf19bb47edb89071ef63f1070745f3116b9ac4f6f5023622d20"],["standard-27.bin","be4950154de3d505ba285348f653fe430780de412a02ad0a7a9027150cf49f29"],["standard-28.bin","e7e17ed5f8be14f3684522252ba6ab586b7797bfd8e0d9bdbdff8cc6e2cff954"],["standard-29.bin","7e31042a275029a38cb1ddd12278767b4fcd30b3222502a43bd2859b84165ddf"],["standard-30.bin","1dc5c327401d4c3a2d22b88e552c8cd0a847e40e79f21369edd5c2a62b477903"],["standard-31.bin","7d9028552e662167868341810d01806f666ae52250aec59a200afed7a462db7d"],["standard-32.bin","190dc65b981f3b9f1ee8d563e31ba3ff3bbd2e8dd4299dfab3df8b7790fb9739"],["standard-33.bin","1b53435a2408969fa0159e592eb6cf254d61e0cfdc13c4f403333567b5f8d149"],["standard-34.bin","6747a6e20e557f769504ca79ff1246cb95751c350ccc23ccf862124103f72154"],["standard-35.bin","e5be97994aa16112335c18ff20b913775b1b2725585cde4641c0c447f1e127a3"],["standard-36.bin","452dd87637ac93dbe4dd4bba6fe7c2607b0c66a4bdab42ee096b050fe1ed8a89"],["standard-37.bin","9f6b1cf3990692c1d92f3807a4e72084f4a6b7b7f2e386f4f04d6125cd53c80d"],["standard-38.bin","13e76d6119a0222d14a26fa076cc41c868fb9950540a6acaacc9ed4a7f9ae884"],["standard-39.bin","5eb1832073f527b3d50de4255c106af3c4998f7706801e7cc86a43e188284309"],["standard-40.bin","43a193a92d1ff022e8258f95dc3ceae49cffbac076bff7434c6e8610da982084"],["standard-41.bin","67bb23c0df9accc7342d4e2851f034b2860f9c5b3f8243e07c2fa9d9eeffe9f5"],["standard-42.bin","db7098aea56af0d394af861dbfd6a595773d78ab40ef1198fc2c5a25dfa26627"],["standard-43.bin","ce77e2169d79dd024b7b8e580e0f61d284abe126dec1475e9bec6bfd76150412"],["standard-44.bin","a4d0dfbf5af68f280711183ed820491c1edd62de77394d6fd31be83e5f70e6e9"],["standard-45.bin","5d61ad4429effce00e004fbf2d81f8405b74df27f3a322bfc8d7f23c1de3d88e"],["standard-46.bin","2e277fa3bf1f687c7e88b921b968a81599fd8505a0078dcf1c58c21fc2cfdb17"],["standard-47.bin","be6714ba629ff88a882b719509d8e88c0b378312c1a78eff5d619cd0899badda"],["standard-48.bin","73baac1b8778caa5a36b7eca5caae6f11baaf8c69857850757efe1dcd0153235"],["standard-49.bin","f348348f0fe6e080a08705cc82b1e0151c99299a492c67b0a43d31db422d8283"],["standard-50.bin","a63b1abfda2847ed7c7bdff324406be5ca70d55a7159bba96818ed19eef702e3"],["standard-51.bin","f8cc3bfbf9d110313df54e05e6dd6644b1a21eeaafef58a30f3a504ca32028e2"],["standard-52.bin","b2d6f0194a3cdaea8d47f6cb4d65acaa038b611383b3b85cf6e0a7d6ef96fbfe"],["standard-53.bin","1ee9bbfb1eed91b3845732de220c66ab3646e9e3fc12b838fcd765c796cfef43"],["standard-54.bin","73a33c33ee532ee7d22389b0b71d1b96dcda2f09c1bf56a28026c077a2e76cf2"],["standard-55.bin","c7791f9eb473d9cbc8c7923e01e50209a20fe82f5ab32b7a63df711084e31e17"],["standard-56.bin","6c22fda6e5104d40db6d5fc0d6be668ab715acfc9302b041f9c82505b5b181ee"]]
const trust={"origin":"JelsonWang/dayu-campus/main","key":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE744cDmFUY10Q6HQJMSLlcDOLieLKs/R4W5Tr/o/U+Yha5j55UzS762wvV4TR16lq/V2fO9JhmQOh0dAiQj8yLA==","hash":"1e54a562dcec3122f1324c13d2b05577316b21a39603c4b3d97e0d85aa32c53f"}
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
