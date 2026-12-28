import {gunzipSync} from 'fflate'

// 只加载本次构建列出的同源分段。下载中断时保留已核对的分段，重试时不重复请求。
const parts=__DAYU_PARTS__
const album=window.campusAlbum
const loaded=new Map()
let running=false,current=0
async function read(item){
 const {file,bytes,digest}=item
 if(loaded.has(file))return
 let last
 for(let attempt=0;attempt<3;attempt++){
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),18000+attempt*8000)
  try{
   const res=await fetch('./mobile/'+file+'?v='+digest.slice(0,16),{
    signal:ctl.signal,cache:attempt?'reload':'default',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer'
   })
   if(!res.ok)throw Error('下载未完成 '+res.status)
   const data=new Uint8Array(await res.arrayBuffer())
   if(data.length!==bytes)throw Error('文件大小不符')
   const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',data))
   if(Array.from(hash,v=>v.toString(16).padStart(2,'0')).join('')!==digest)throw Error('文件版本不一致')
   loaded.set(file,data)
   return
  }catch(e){last=e}
  finally{clearTimeout(timer)}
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
    label,total,loaded:items.reduce((n,it)=>n+(loaded.has(it.file)?it.bytes:0),0),
    retry:load,failed
   })
   report()
   let next=0,error
   async function worker(){
    while(!error&&next<items.length){
     const item=items[next++]
     try{await read(item);report()}catch(e){error=e}
    }
   }
   await Promise.all(Array.from({length:4},worker))
   if(error){report(true);return}
   const zip=new Uint8Array(total)
   let pos=0
   for(const {file,bytes} of items){zip.set(loaded.get(file),pos);pos+=bytes}
   const script=document.createElement('script')
   script.textContent=new TextDecoder('utf-8',{fatal:true}).decode(gunzipSync(zip))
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
load()
