import {access} from './vault.js'
import {allowedYear,yearOf} from './mailFlow.js'

// 大文件尚未到齐时，签收单已经可以填写。临时信息只存在于这次打开的封闭影子树中。
const host=document.getElementById('firstDesk')
if(host&&host.attachShadow&&!/^#(guide|atlas|role)$/.test(location.hash)){
 const tree=host.attachShadow({mode:'closed'})
 tree.append(host.querySelector('template').content.cloneNode(true))
 const $=id=>tree.getElementById(id)
 const form=$('receipt'),year=$('mailYearInput'),name=$('mailName')
 let action='',mode='',composing=false,finishComposition
 const ready=access('read').then(state=>{
  const card=state.student
  if(card?.admission===1&&new URLSearchParams(location.search).get('mail')!=='1'){
   mode='return'
   $('returnMail').hidden=false;$('registerMail').hidden=true
   $('postHeading').textContent='欢迎返校'
   $('returnName').textContent=card.name+'同学'
   $('returnGroup').textContent=card.year+' 级　·　'+card.grade+' 班'
   $('mailFaceYear').textContent=card.year+'年新生录取通知书'
  }else{
   mode='register'
   year.value=card?.year||'';name.value=card?.name||''
   if(state.mode==='memory')$('registerMail').querySelector('.mailPrivate').textContent='浏览器未允许存档，信息仅本次有效'
   address()
  }
  if(!host.isConnected)return
  host.hidden=false;performance.mark('receipt-interactive')
 }).catch(()=>{})
 function address(){
  const y=yearOf(year.value)
  $('mailFaceYear').textContent=(allowedYear(y)?y+'年':'')+'新生录取通知书'
  $('postError').textContent=''
 }
 year.oninput=name.oninput=address
 year.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();name.focus()}
 }
 form.addEventListener('compositionstart',()=>{composing=true})
 form.addEventListener('compositionend',()=>{composing=false;finishComposition?.()})
 function choose(key,button){
  if(action)return
  action=key
  for(const item of form.querySelectorAll('button'))item.disabled=true
  year.readOnly=name.readOnly=true
  $(button).textContent=key==='sign'?'正在拆信…':key==='modify'?'正在打开签收单…':'正在进校…'
 }
 form.onsubmit=e=>{
  e.preventDefault()
  if(action||mode!=='register')return
  if(!allowedYear(yearOf(year.value))){
   $('postError').textContent='请填写 1923 至 '+(new Date().getFullYear()+2)+' 年之间的入学年份'
   year.focus();return
  }
  if(!name.value.trim()){$('postError').textContent='请填写签收人的姓名';name.focus();return}
  choose('sign','signMail')
 }
 $('continueMail').onclick=()=>choose('continue','continueMail')
 $('modifyMail').onclick=()=>choose('modify','modifyMail')
 host.takeReceipt=async()=>{
  await ready
  if(!mode||!host.isConnected)return
  if(composing)await new Promise(done=>{finishComposition=done;setTimeout(done,3500)})
  const input=tree.activeElement,focus=input===year?'year':input===name?'name':''
  year.readOnly=name.readOnly=true
  delete host.takeReceipt
  return {mode,action,year:year.value,name:name.value,focus,
   head:focus?input.selectionStart:0,tail:focus?input.selectionEnd:0}
 }
}
