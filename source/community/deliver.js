import {origin} from './service.json'
import {checkSeal,issueText} from './mail.cjs'
import {sealWithId} from './seal.js'
import {classify,extract} from './guard.cjs'

const contact='jelson@qq.com'
const mail=(subject,body='')=>'mailto:'+contact+'?subject='+encodeURIComponent(subject)+(body?'&body='+encodeURIComponent(body):'')
async function receive(envelope,note){
 const id=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(checkSeal(envelope))))
 const expected='DY-'+Array.from(id.slice(0,8),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12500)
 try{
  const body=note?JSON.stringify({schema:'dayu.auto.1',allow:true,note,envelope}):envelope
  const response=await fetch(origin+(note?'/api/submit':'/api/deliver'),{
   method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body,mode:'cors',
   signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'
  })
  if(response.status===429)return {problem:'来信较多，请稍后再试。'}
  if(!response.ok)throw Error()
  const ack=await response.json()
  if(ack?.schema!=='dayu.received.1'||ack.receipt!==expected||!Number.isSafeInteger(ack.received)||ack.received<=0)throw Error()
  return {receipt:expected,published:!!note&&ack.published===true}
 }catch{
  return {problem:navigator.onLine===false?'目前处于离线状态。联网后再试。':'暂时没有收到回执。请检查网络后重试。'}
 }finally{clearTimeout(timer)}
}

// A retry of the same draft must send identical bytes, even if the acknowledgement was lost.
export function stationery(){
 let snapshot='',saved
 return async content=>{
  const key=JSON.stringify(content)
  if(key!==snapshot||!saved){
   snapshot=key
   saved=sealWithId(content).then(async({id,envelope})=>{
    if(content.type!=='note')return {envelope}
    // 老留言册保留信内编号。云端发布采用服务器约定的公开编号。
    const bytes=new TextEncoder().encode('dayu.public.1\n'+envelope)
    const hash=await crypto.subtle.digest('SHA-256',bytes)
    const publicId=Array.from(new Uint8Array(hash,0,16),n=>n.toString(16).padStart(2,'0')).join('')
    return {envelope,refs:[id,publicId]}
   }).catch(e=>{if(snapshot===key)saved=null;throw e})
  }
  return saved
 }
}
export function outbox(el,{backId,onBack,onSent,onRecord,desk=false}){
 const main=desk?'primary':'solid',plain=desk?'':'outline'
 el.innerHTML=`<div class="postReply" role="status" aria-live="polite">
   <h3 data-field="headline"></h3>
   <p data-field="summary"></p>
   <div data-field="success" hidden>
    <p>回执号　<strong data-field="receipt" class="postReceipt"></strong></p>
    <p><a data-field="chase" target="_blank" rel="noopener noreferrer">联系 ${contact} 催审</a></p>
   </div>
  </div>
  <div class="postActions actions">
   <button type="button" data-field="retry" class="${main}" hidden>重新投递</button>
   <button type="button" id="${backId}" data-field="back" class="${plain}">返回修改</button>
  </div>
  <details data-field="backup" class="postBackup" hidden>
   <summary>改用邮件投递</summary>
   <p>把密封文件作为附件寄到 <a data-field="email" target="_blank" rel="noopener noreferrer">${contact}</a>，也可以复制密文粘贴到邮件里。</p>
   <div class="postActions actions">
    <button type="button" class="text" id="${desk?'saveLetter':'download'}" data-field="save">下载密封信</button>
    <button type="button" class="text" id="${desk?'copyLetter':'copy'}" data-field="copy">复制密文</button>
   </div>
   <textarea readonly rows="2" data-field="manual" hidden aria-label="待复制的密文"></textarea>
   <p role="status" data-field="status"></p>
  </details>`
 const $=field=>el.querySelector('[data-field="'+field+'"]')
 let token='',refs=null,candidate=null,sending=false,done=false,relay=false,number=0
 $('email').href=mail('余中校友来信')
 function paint(heading,description,stage){
  sending=stage==='busy'
  done=stage==='ok'
  el.dataset.phase=stage
  $('headline').textContent=heading;$('summary').textContent=description
  $('back').hidden=sending
  $('back').textContent=done&&!relay?'再写一封':relay?'返回表单':'返回修改'
  $('back').className=done?main:plain
  $('retry').hidden=sending||done
  $('retry').textContent=stage==='ready'?'确认投递':'重新投递'
  $('success').hidden=!done
  $('backup').hidden=stage!=='fail'
  $('backup').open=false
 }
 function reset(){
  number++;token='';refs=null;candidate=null;done=false;sending=false
  $('receipt').textContent='';$('chase').removeAttribute('href')
  $('manual').hidden=true;$('manual').value='';$('status').textContent=''
  el.removeAttribute('data-phase')
 }
 async function send(){
  if(!token||sending||done)return
  const n=number,record=refs
  paint('正在投递…',candidate?'正在核对拟公开的寄语，联系方式已密封。':'信已在本机密封，正在等候回执。','busy')
  const {receipt,problem,published}=await receive(token,candidate)
  if(receipt&&record)onRecord?.(record)
  if(n!==number)return
  if(receipt){
   $('receipt').textContent=receipt
   $('chase').href=mail('校友寄语催审 '+receipt,'请帮忙查收来信，回执号为 '+receipt+'。')
   if(published)paint('已收信 · 已公开','这封信已通过审核，在「全部来信」和校友留言板都能读到。','ok')
   else paint('已收信 · 等待审核','信已交给维护者。审核通过后会出现在共建簿里。','ok')
   $('chase').textContent=published?'联系维护者更正或撤下':'联系 '+contact+' 催审'
   if(published)$('chase').href=mail('校友寄语更正或撤下 '+receipt,'回执号 '+receipt+'，请帮我处理这封寄语。')
   token='';candidate=null
   $('manual').value=''
   onSent(relay,published)
  }else{
   paint('还没确认收信',problem+' 原信已保留，重复投递同一封信只收一次。','fail')
  }
 }
 $('back').onclick=()=>{if(!sending)onBack(done,relay)}
 $('retry').onclick=send
 $('save').onclick=()=>{
  if(!token)return
  const file=new Blob([JSON.stringify({schema:'dayu.sealed.1',envelope:token})],{type:'application/json'})
  const a=document.createElement('a');a.href=URL.createObjectURL(file)
  a.download='dayu-'+Date.now()+'.sealed.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  $('status').textContent='密封文件已生成，请附在邮件里寄出。'
 }
 $('copy').onclick=async()=>{
  if(!token)return
  const n=number,value=issueText(token)
  try{
   await navigator.clipboard.writeText(value)
   if(n===number)$('status').textContent='密文已复制，可粘贴到邮件正文中。'
  }catch{
   if(n!==number)return
   const area=$('manual');area.hidden=false;area.value=value;area.select()
   $('status').textContent='请手动复制选中的密文。'
  }
 }
 return {reset,start(value,forward=false,content=null){
  reset()
  token=checkSeal(forward?value:value.envelope);relay=forward
  refs=forward?null:value.refs
  if(!relay&&classify(content)==='auto')candidate=extract(content)
  if(forward)paint('确认投递密封信','只能由收件人打开正文。请确认你已得到写信人同意。','ready')
  else send()
 }}
}
