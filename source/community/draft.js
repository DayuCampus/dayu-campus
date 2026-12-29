import {localDay,validDay} from './day.cjs'
// 仅在设备上保留一封未投出的信。校牌、同意框和密封信不在草稿中。
const key='dayu.letter.draft.v1'
const sizes={title:32,alias:16,contact:64,year:32,body:16384}
function checked(data){
 const value={}
 for(const [name,max] of Object.entries(sizes)){
  if(typeof data?.[name]!=='string'||data[name].length>max)throw Error()
  value[name]=data[name]
 }
 const started=Number.isSafeInteger(data.started)&&data.started>0&&data.started<=8640000000000000?data.started:0
 value.writtenOn=validDay(data.writtenOn)?data.writtenOn:started?localDay(started):''
 value.started=started
 return value
}
// 两个校区及留言板共用本机阅读状态。只保存成功投递的两个可能公开编号。
const seenKey='dayu.letter.welcome.v1',sentKey='dayu.letter.sent.v1'
const validPair=pair=>Array.isArray(pair)&&pair.length===2&&pair.every(id=>typeof id==='string'&&/^[0-9a-f]{32}$/.test(id))
function library(store,action,pair){
 let first=false,refs=[]
 if(action==='openMailbox'){
  first=!store.getItem(seenKey)
  if(first)store.setItem(seenKey,'1')
 }
 try{
  const saved=JSON.parse(store.getItem(sentKey))
  if(Array.isArray(saved))refs=saved.filter(validPair)
 }catch{}
 if(action==='saveLetter'){
  if(!validPair(pair))return {ok:false}
  refs=[pair,...refs.filter(r=>r[0]!==pair[0])].slice(0,500)
  store.setItem(sentKey,JSON.stringify(refs))
 }
 return {ok:true,first,refs}
}
function access({action,draft}){
 try{
  const store=window.localStorage
  if(['openMailbox','listLetters','saveLetter'].includes(action))return library(store,action,draft)
  if(action==='read'){
   const text=store.getItem(key)
   return {ok:true,value:text?checked(JSON.parse(text)):null}
  }
  const text=JSON.stringify(checked(draft))
  if(action==='save')store.setItem(key,text)
  else if(action==='sent'){
   // 只清除收到回执的那一稿，保留另一标签页后写的新信。
   const prior=store.getItem(key)
   if(prior&&JSON.stringify(checked(JSON.parse(prior)))===text)store.removeItem(key)
  }else if(action==='discard')store.removeItem(key)
  else return {ok:false}
  return {ok:true}
 }catch{return {ok:false}}
}
// 漫游运行在不允许直接访问 localStorage 的隔离页里。只为当前场景打开独立消息通道。
export function receiveDraft(event,scene){
 const port=event.ports[0]
 if(!port||!scene||event.source!==scene||event.origin!=='null'||event.data?.type!=='dy:letter-draft')return
 port.onmessage=({data})=>{if(data)port.postMessage({...access(data),id:data.id})}
 port.postMessage({ok:true})
}
export function deviceDraft(){
 if(parent===window||location.href!=='about:srcdoc'||document.querySelector('meta[name="dayu-host"]')?.content!=='launcher'){
  return (action,draft,done)=>done(access({action,draft}))
 }
 const {port1,port2}=new MessageChannel()
 let serial=0,failed=false
 const requests=new Map()
 const alarm=setTimeout(()=>{
  failed=true
  for(const fn of requests.values())fn({ok:false})
  requests.clear()
  port1.close()
 },3000)
 port1.onmessage=({data})=>{
  clearTimeout(alarm)
  requests.get(data.id)?.(data)
  requests.delete(data.id)
 }
 parent.postMessage({type:'dy:letter-draft'},'*',[port2])
 return (action,draft,done)=>{
  if(failed)return done({ok:false})
  const id=++serial
  requests.set(id,done)
  port1.postMessage({action,draft,id})
 }
}
export function draftSession(guide,fields,clock,apply){
 const storage=deviceDraft()
 const badge=document.createElement('span'),reset=document.createElement('button')
 badge.className='draftState'
 badge.setAttribute('role','status')
 reset.className='discardDraft'
 reset.type='button'
 reset.textContent='清空草稿'
 reset.hidden=true
 guide.append(badge,reset)
 let revision=0,active=false,confirming=0
 const snapshot=()=>({...Object.fromEntries(Object.entries(fields).map(([name,el])=>[name,el.value])),started:clock.started})
 const empty=data=>!Object.keys(fields).some(k=>data[k])
 function status(message,failed=false){
  badge.textContent=message
  badge.classList.toggle('failed',failed)
 }
 function request(action,value,message){
  const current=++revision
  storage(action,value,result=>{
   if(current!==revision||!active)return
   if(!result.ok){
    status('本机存储不可用，请复制留存',true)
    return
   }
   if(action==='read'){
    if(result.value&&JSON.stringify(result.value)!==JSON.stringify(snapshot())){
     clock.set(result.value.started)
     apply(result.value)
     message='已恢复本机草稿'
    }else if(!result.value&&!empty(snapshot())){
     // 另一页投递后这里可能还在阅读或修改。不要用空内容覆盖。
     message='本机草稿已在其他页面清除'
    }
    reset.hidden=empty(snapshot())
   }
   status(message)
  })
 }
 function cancelReset(){
  clearTimeout(confirming);confirming=0
  reset.textContent='清空草稿'
 }
 reset.onclick=()=>{
  if(!confirming){
   reset.textContent='确认清空？'
   confirming=setTimeout(cancelReset,4000)
   return
  }
  cancelReset()
  const last=snapshot()
  clock.set(0)
  apply(Object.fromEntries(Object.keys(fields).map(k=>[k,''])))
  reset.hidden=true
  request('sent',last,'本页草稿已清空')
 }
 return {
  open(enabled){
   active=enabled
   if(!active){revision++;return}
   this.refresh()
  },
  refresh(){
   if(active)request('read',null,empty(snapshot())?'草稿随输入存到本机':'草稿已存本机')
  },
  save(){
   if(!active)return
   cancelReset()
   if(!clock.started&&(fields.body.value||fields.title.value))clock.set(Date.now())
   if(clock.started){
    const first=localDay(clock.started)
    if(!fields.writtenOn.value)fields.writtenOn.value=first
    if(fields.writtenOn.value===first&&!Object.keys(sizes).some(k=>fields[k].value))fields.writtenOn.value=''
   }
   const value=snapshot()
   reset.hidden=empty(value)
   if(reset.hidden)clock.set(0)
   request(reset.hidden?'discard':'save',value,reset.hidden?'草稿随输入存到本机':'草稿已存本机（含选填项）')
  },
  sent(){
   request('sent',snapshot(),'已投递')
   fields.writtenOn.value=''
   clock.set(0)
  }
 }
}
