// 个人档案不随资源更新。校牌通过同一个唯一键写入，重复提交只读回第一次的结果。
const dbName='dayu-personal',table='saved',prefix='dayu.local.v1.'
let dbReady,mode,bucket=new Map()
const issue='student'
function database(){
 return dbReady??=new Promise((ok,fail)=>{
  let q=indexedDB.open(dbName,1)
  q.onupgradeneeded=()=>q.result.createObjectStore(table)
  q.onerror=()=>fail(q.error)
  q.onblocked=()=>fail(Error('数据库忙'))
  q.onsuccess=()=>{const db=q.result;db.onversionchange=()=>{db.close();dbReady=null};ok(db)}
 })
}
function makeTx(db,type,fn){
 return new Promise((ok,fail)=>{
  const tx=db.transaction(table,type)
  let req=fn(tx.objectStore(table))
  tx.oncomplete=()=>ok(req?.result)
  tx.onabort=()=>fail(tx.error||Error('操作未能保存'))
 })
}
async function select(){
 if(!mode){
  try{
   await database()
   mode='db'
  }catch{
   try{localStorage.getItem(prefix+issue);mode='local'}
   catch{mode='memory'}
  }
 }
 return mode
}
function sizeOf(v){return JSON.stringify(v).length}
export async function access(cmd,value){
 const write=cmd==='seal'||cmd==='peers'||cmd==='rooms'
 if(!write&&cmd!=='read')throw Error('不支持的操作')
 const key=cmd==='seal'?issue:cmd
 if(write&&(!value||typeof value!=='object'||sizeOf(value)>3000000||cmd!=='seal'&&!Array.isArray(value)))throw Error('数据格式或大小不符合要求')
 let route=await select()
 async function get(k){
  if(route==='db')return makeTx(await database(),'readonly',s=>s.get(k))
  if(route==='memory')return bucket.get(k)
  return JSON.parse(localStorage.getItem(prefix+k)||'null')
 }
 async function set(){
  if(route==='db'){
   const db=await database()
   if(key===issue){
    try{await makeTx(db,'readwrite',s=>s.add(value,key))}
    catch(e){if(e.name!=='ConstraintError')throw e}
   }else await makeTx(db,'readwrite',s=>s.put(value,key))
   return
  }
  if(key===issue&&await get(key))return
  if(route==='memory')bucket.set(key,value)
  else localStorage.setItem(prefix+key,JSON.stringify(value))
 }
 if(write){
  if(route==='local'&&navigator.locks)await navigator.locks.request(prefix+key,set)
  else await set()
  return {mode:route,item:await get(key)}
 }
 const [student,peers,rooms]=await Promise.all([get(issue),get('peers'),get('rooms')])
 return {mode:route,student,peers:peers||[],rooms:rooms||[]}
}
const isChild=()=>window.parent!==window&&document.querySelector('meta[name="dayu-host"]')?.content==='launcher'
export async function personal(cmd='read',value){
 if(!isChild())return access(cmd,value)
 return new Promise((ok,fail)=>{
  const pipe=new MessageChannel(),clear=()=>{clearTimeout(alarm);pipe.port1.close()}
  const alarm=setTimeout(()=>{clear();fail(Error('未能访问本地存档，请重新打开网页。'))},12000)
  pipe.port1.onmessage=e=>{
   clear()
   if(e.data?.ok)ok(e.data.output)
   else fail(Error('浏览器未能保存这次更改'))
  }
  parent.postMessage({type:'dy:personal',cmd,value},'*',[pipe.port2])
 })
}
export function receivePersonal(event,from){
 const p=event.ports[0]
 if(!p||!from||event.source!==from||event.data?.type!=='dy:personal')return
 access(event.data.cmd,event.data.value).then(output=>p.postMessage({ok:true,output})).catch(()=>p.postMessage({ok:false})).finally(()=>p.close())
}
