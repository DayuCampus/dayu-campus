// On Pages, only cache this project's own standalone shell. Never cache third-party tiles or personal files.
const id="dy-campus-4245a719ecab64483627e45c-d7428491321a459dca0e03fe0459b16b63189545e13546ff291ad79ed37bea8c"
const revision=Number('1798567213640')
const prefix=id.slice(0,id.lastIndexOf('-')+1)
const index=new URL('index.html',self.registration.scope).href
const parts=[["standard-00.bin","c6a741dea07a7a4871dade946d9386ead2215a3eff74cf136c1d0349121b2f73"],["standard-01.bin","28c43dec6cf411eef15fff3f679597f390b73868032ebeb11404c4290934a42f"],["standard-02.bin","e75556c1cbc9d8b9cb06cc37ffb1fefe949044bf1e09be9e5476099d781c0b8e"],["standard-03.bin","248aa126c1ed04675c95ee4bd9a29e808cee513bce06a33ddf86405cca6ecb28"],["standard-04.bin","c667a1eb9f041eea5e859946c5dd04058c4d20fe5803ee761662e4c2eb39461a"],["standard-05.bin","4b4b2d3029c87be68adb8d343e7917cd1e015cc35bff063763677a0565a6867e"],["standard-06.bin","83214c6ddfce99e17d1f0b84c4c94ba55738abec5f7181c00d517795f0fcb7e6"],["standard-07.bin","dcc67f02a39c994b5fb2f332c4c598d67a19a61e12d9903850ccf6fd787756bf"],["standard-08.bin","bb98755be94a4d86e7a8a1092a9b493ff487d5b2a58527c0766dc12c57f04066"],["standard-09.bin","79cc3dd9e518d5f2d1b7b18ce612bb7f5bed531e3d2cb77a0fb7a12c663087d1"],["standard-10.bin","8b445778c7ffd437e911c2e798364eec524ce918de09cdae3c9370a23ab12d4b"],["standard-11.bin","6d2fa0c8cdc436e6c19bb56b4f7f8178d65c8b62ad9eebe6b13bbcc60aa5eb34"],["standard-12.bin","3e468e27422edccf0c099b96d325f5e1010ed47cfe4b4768cc6d09a6988da8bd"],["standard-13.bin","80d24e8042db1ca2fd6dac0b86ea94fbfb7c56d3ac9e60e351b500decd9b847f"],["standard-14.bin","941c2acda7e3ed4ad59a59c2881e7c31d585ed7731095382d596cb34d4bab966"],["standard-15.bin","512768e4f7f5336bc888f1a5a9fa2cf284bce68c765a372eac666db761d32f6f"],["standard-16.bin","57d7ca61ec044d297efa7cf998b08e8c1f10ed1e805387b5b7888f38789e370d"],["standard-17.bin","b90f69095b472ca31bbc3df5ff86e16114883a1246ef9da3cfc0d1a1467d7008"],["standard-18.bin","ddabff34f779d71ee4441224c58295afa6ad4b64a8914325134cc23b1b03def7"],["standard-19.bin","218f171500442ea0b7feaaf8b151a6309f5d6535bec6e920fb4af726e6b9f50c"],["standard-20.bin","c10f98ff1f01ba2ffce511b82ae38303eee5f21afa1c354e1f2e5a13242fab34"],["standard-21.bin","ab93fa503f4d39f162fc5fe709fb8db1e533aeaa7c8fae26c7c2880377ecab8e"],["standard-22.bin","9eabc21eadbd55e4773d1cbef88d1aeef7a1384040a56b5f6a0cb2ead2f54223"],["standard-23.bin","aca4e3774bee09be4a3a3df4bf4b69c94d5e87ed554994aa9176dcf605696631"],["standard-24.bin","9dbcd2cc5ae69788701b7b2b3588739a634d2ab8b5b17d69ec86f3555304eea9"],["standard-25.bin","1cb7d9e62d39c9790545cd087736c718eb2b81329dd2b5308a12c8fd26ec1166"],["standard-26.bin","34f12d5b645173584909eb41102d7306dca0211b043f4ebad29bf00f9d972bf0"],["standard-27.bin","6aa8a3b285a40a96fe4cd02e2800a6b6281b6f206cb7803a78cc1e0e16d7d478"],["standard-28.bin","6c3cd2ded104e85158f288102e5841289d74a8302736c5c2e82ff463fa7ca423"],["standard-29.bin","ee617a8cf90eb416e0d5ecdad01ffda48e39ebc3c516c968556671148f7feda2"],["standard-30.bin","cee7d649492d327aa8a4a2c519cd0bac3fa0a590bd0fc28bf9a1e78960403765"],["standard-31.bin","c9ba78018a19fc7a3a7ef3280df9b00cffdb8241099ab39c66b6e71ac8c518da"],["standard-32.bin","44eddf50757188c2046083eec4475a7464d2bd84f9f95c9183864c8766e353cd"],["standard-33.bin","d0ead1d15927b2f736973dead46a4184dd81cd939906df4c4bdd7571c9e91caf"],["standard-34.bin","35f2836bbbeeee83b6ba847c04015178c6fb61a970229bdd290c366d60df84a2"],["standard-35.bin","2b02b8b8c402f5a572836c6fb482796e146bc102fe2fae2672ee1d73a36aac83"],["standard-36.bin","9f154ffc1810948116e78926783718fb0d3ddc3a44ea243726db07b607a12889"],["standard-37.bin","8bb189bd4c827e03c66e1e8475067c36d60ec25d6e3af1b286d6c5d8824466bd"],["standard-38.bin","38e1f218abf97032601d0a688e086c8cf15e1f79cfd05fb6319d1fb0947c553f"],["standard-39.bin","2dc685a5686efab93f9b6f97d3daa9c94c83c40619dd89915656a56116ad374b"],["standard-40.bin","8eaedd14b6be95c86d97565d66b57f507e09e660e3db0bac721eb8be364a5729"],["standard-41.bin","3d6d2764c3a0e786b0b549b9ce26e721354998164cd1b072c8dfb8ecc407673c"],["standard-42.bin","1190703b70c13a4459ccc10a6e8d0f07956ed2103e30e9cb10c2e96e2ec1338e"]]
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
