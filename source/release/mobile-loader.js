import {gunzipSync} from 'fflate'

// 只加载本次构建列出的同源分段。下载中断时保留已核对的分段，重试时不重复请求。
const parts=__DAYU_PARTS__
const album=window.campusAlbum
const loaded=new Map()
let running=false,current=0
// 连接慢时按“连续没有数据”的时间重试，持续收到的文件不会被总时长打断。
const pending=new Map(),sources=[],connections=new Set()
async function matches(data,digest){
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',data))
 return Array.from(hash,v=>v.toString(16).padStart(2,'0')).join('')===digest
}
// 标准包完成核验后，慢网或中断的分段可以直接从同版内容补齐。
async function supplement(index){
 try{
  const code=await parent.dayuLoading?.code(window,index)
  if(!code||index<current||!await matches(new TextEncoder().encode(code),parts[index].digest)||index<current)return
  sources[index]=code
  if(index===current){
   for(const ctl of connections)ctl.abort()
   if(!running)load()
  }
 }catch{} // 本机直接打开、跨版本或跨来源时仍按分段加载。
}
async function read(item,report){
 const {file,bytes,digest}=item
 if(loaded.has(file))return
 let last
 for(let attempt=0;attempt<3;attempt++){
  if(sources[current])return
  const ctl=new AbortController();connections.add(ctl)
  let timer
  function arm(){
   clearTimeout(timer)
   timer=setTimeout(()=>ctl.abort(),25000+attempt*10000)
  }
  arm()
  try{
   const res=await fetch('./mobile/'+file+'?v='+digest.slice(0,16),{
    signal:ctl.signal,cache:attempt?'reload':'default',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer'
   })
   if(!res.ok)throw Error('下载未完成 '+res.status)
   let data
   if(res.body?.getReader){
    const reader=res.body.getReader()
    data=new Uint8Array(bytes)
    let pos=0
    while(true){
     const {done,value}=await reader.read()
     if(done)break
     if(!value.length)continue
     if(pos+value.length>bytes){ctl.abort();throw Error('分段过大')}
     arm();data.set(value,pos);pos+=value.length
     pending.set(file,Math.min(bytes-1,pos));report()
    }
    if(pos!==bytes)throw Error('分段不完整')
   }else data=new Uint8Array(await res.arrayBuffer())
   if(data.length!==bytes)throw Error('文件大小不符')
   if(!await matches(data,digest))throw Error('文件版本不一致')
   loaded.set(file,data)
   return
  }catch(e){last=e}
  finally{connections.delete(ctl);pending.delete(file);clearTimeout(timer)}
  if(sources[current])return
  if(!navigator.onLine)break
  if(attempt<2)await new Promise(done=>setTimeout(done,450*(attempt+1)))
 }
 throw last
}
async function load(){
 if(running||current===parts.length)return
 running=true
 try{
  for(;current<parts.length;current++){
   const {items,label}=parts[current]
   const total=items.reduce((n,it)=>n+it.bytes,0)
   const report=(failed=false)=>album.progress({
    label,total,loaded:items.reduce((n,it)=>n+(loaded.has(it.file)?it.bytes:pending.get(it.file)||0),0),
    retry:load,failed
   })
   report()
   let next=0,error
   async function worker(){
    while(!error&&!sources[current]&&next<items.length){
     const item=items[next++]
     try{await read(item,report);report()}catch(e){error=e}
    }
   }
   await Promise.all(Array.from({length:4},worker))
   const script=document.createElement('script')
   if(sources[current]){
    script.textContent=sources[current];sources[current]=null
    performance.mark('standard-supplied-'+current)
   }else{
    if(error){report(true);return}
    const zip=new Uint8Array(total)
    let pos=0
    for(const {file,bytes} of items){zip.set(loaded.get(file),pos);pos+=bytes}
    script.textContent=new TextDecoder('utf-8',{fatal:true}).decode(gunzipSync(zip))
   }
   document.body.append(script)
   script.remove()
   loaded.clear()
   if(!current&&window.mountDayuStudio||current&&window.takeAdmission)throw Error('模块没有就绪')
   performance.mark(!current?'mobile-portrait':'mobile-campus')
  }
  album.progress({complete:true})
  window.removeEventListener('online',load)
 }catch{
  album.progress({label:'校园',total:1,loaded:0,failed:true,retry:()=>location.reload()})
 }finally{running=false}
}
window.addEventListener('online',load)
if(parent!==window)for(const index of [0,1])supplement(index)
load()
