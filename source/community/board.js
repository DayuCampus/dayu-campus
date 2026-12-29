import {origin} from './service.json'
import {readBoard} from './mail.cjs'

async function get(url,signal){
 const r=await fetch(url,{signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error'})
 if(!r.ok)throw Error('读信失败')
 return r.json()
}
async function liveBoard(signal){
 const entries=[]
 for(let offset=0;offset<5000;offset+=100){
  const data=await get(origin+'/api/board'+(offset?'?offset='+offset:''),signal)
  const {more,...page}=data
  const rows=readBoard(page)
  if(rows.some(r=>r.type!=='note'||r.site!==undefined)||rows.length>100||typeof more!=='boolean'||more&&rows.length!==100)throw Error('公开寄语格式异常')
  entries.push(...rows)
  if(!more)return entries
 }
 throw Error('公开寄语数量异常')
}
export async function readLetters(archive,signal){
 const ac=new AbortController()
 const stop=()=>ac.abort()
 signal?.addEventListener('abort',stop,{once:true})
 const timer=setTimeout(stop,8200)
 try{
  const [older,recent]=await Promise.allSettled([get(archive,ac.signal).then(readBoard),liveBoard(ac.signal)])
  if(signal?.aborted||older.status==='rejected'&&!recent.value?.length)throw Error('读取中断')
  const seen=new Set(),entries=[]
  for(const r of [...recent.value||[],...older.value||[]]){
   if(!seen.has(r.id)){seen.add(r.id);entries.push(r)}
  }
  return {entries,partial:recent.status==='rejected'||older.status==='rejected'}
 }finally{clearTimeout(timer);signal?.removeEventListener('abort',stop)}
}
