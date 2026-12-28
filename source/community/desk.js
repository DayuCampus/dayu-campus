import {stamp} from './postmark.js'
import {readBoard,readContent,issueText,issueURL} from './mail.cjs'
import {seal} from './seal.js'
import {notify} from '../newYear.js'

// 只读已审核的公开清单。写信与密封在当前页完成，投递由写信人亲自确认。
const approvedURL='https://jelsonwang.github.io/dayu-campus/community.json'
const $=id=>document.getElementById(id)
const txt=(id,s)=>$(id).textContent=s
const hidden=(id,yes)=>$(id).hidden=yes
const button=(id,fn)=>$(id).onclick=fn
const reminder='<a href="mailto:jelson@qq.com?subject=校友寄语催审" target="_blank" rel="noopener noreferrer">jelson@qq.com</a>'
const randomIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" width="18" height="18" aria-hidden="true"><path d="M3 6h2c5 0 7 12 12 12h4m-4-4 4 4-4 4M3 18h2q3 0 5-4m4-5q2-3 4-3h3m-4-4 4 4-4 4"/></svg>'
function template(){
 return `<div class="deskHead">
  <nav aria-label="校友信箱">
   <button id="writeLetter">写寄语</button>
   <button id="drawLetter">${randomIcon}随机抽信</button>
   <button id="allLetters">全部来信</button>
  </nav>
  <button type="button" id="closeDesk" aria-label="关闭信箱" title="关闭信箱">×</button>
 </div>
 <div id="letterSheet">
  <header class="letterhead"><svg aria-hidden="true"><use href="#badge"/></svg>
    <div><em class="schoolInk">江西省大余中学</em><b id="letterWhere"></b></div>
    ${stamp}
  </header>
  <section id="letterWrite">
   <form id="letterForm" autocomplete="off" novalidate>
    <label class="letterSalute" for="noteBody">亲爱的余中校友，</label>
    <textarea id="noteBody" maxlength="400" rows="6" aria-describedby="noteLength" required placeholder="写一段在余中的回忆，或给下一位拆信的同学留句话。"></textarea>
    <div class="postmarkRow"><span>请勿写他人真实姓名、联系方式或学号</span><output id="noteLength">0 / 400</output></div>
    <div class="sender">
     <label>署名<input id="noteAlias" maxlength="16" placeholder="选填 · 可用昵称"></label>
     <label>年份<input id="noteYear" maxlength="32" placeholder="选填 · 如 2023 级"></label>
    </div>
    <label class="allowPost"><input id="noteAgree" type="checkbox" required>同意寄语、署名和年份经审核后在网页和公开仓库中展示。</label>
    <p id="noteError" role="alert" hidden></p>
    <div class="writeBottom"><span>校牌和证件照不会随信寄出</span><button id="letterSeal" type="submit" class="primary">预览并密封</button></div>
   </form>
   <section id="letterDispatch" hidden>
    <div class="deskSubhead"><h3>已密封，等待投递</h3><button id="letterAmend">返回修改</button></div>
    <p id="dispatchBody" class="ruledText"></p>
    <p class="noteAuthor" id="dispatchFrom"></p>
    <div class="deskDelivery">
     <p>用 GitHub 投递时，请保留填好的密文，点击「Submit new issue」完成投递。账号和投递时间公开，正文经审核后才会显示。</p>
     <div class="sendOptions"><a class="primary" id="sendLetter" target="_blank" rel="noopener noreferrer">去 GitHub 投递 ↗</a><button id="saveLetter">下载密封信</button><button id="copyLetter">复制密文</button></div>
     <textarea id="encryptedNote" hidden readonly aria-label="待复制的密文" rows="2"></textarea>
     <p>没有账号时，可以将下载的密封信作为附件发给 ${reminder}，或请同学代投。</p>
     <p role="status" id="deliveryResult"></p>
    </div>
   </section>
  </section>
  <section id="letterShelf" hidden>
   <div class="deskSubhead"><h3 id="readerTitle"></h3><button id="freshLetters">刷新</button></div>
   <input id="findLetter" type="search" maxlength="40" placeholder="查找年份、署名或正文" aria-label="查找来信">
   <div id="letterIndex"></div>
   <div class="readerTools">
    <button id="moreLetters" hidden>再看一页</button>
    <button id="beginLetter" hidden>写下我的寄语</button>
   </div>
  </section>
  <article id="letterRead" hidden>
   <p class="letterSalute">亲爱的余中校友，</p>
   <p id="approvedBody" class="ruledText"></p>
   <p id="approvedBy" class="noteAuthor"></p>
   <div class="readerTools"><button id="toMailbox">全部来信</button><button id="nextLetter" class="primary">${randomIcon}再抽一封</button></div>
  </article>
  <p id="readState" role="status" hidden></p>
  <footer class="deskFoot">催审请联系 ${reminder}，注明投递日期或议题编号。</footer>
 </div>`
}

const signature=r=>[r.alias||'一位校友',r.year,r.date].filter(Boolean).join('　·　')
const normalized=s=>s.normalize('NFKC').trim().toLowerCase()
function box(tag,content){
 const el=document.createElement(tag);el.textContent=content;return el
}
export function letterDesk({onOpen,onClose}){
 const dlg=$('postOffice')
 let draft,rows=[],loaded=0,active='',amount=12,token='',ticket=0,request=0,controller
 function updateLength(){
  txt('noteLength',$('noteBody').value.length+' / 400')
  hidden('noteError',true)
 }
 function clearSeal(){
  token='';ticket++
  for(const id of ['dispatchBody','dispatchFrom','deliveryResult'])txt(id,'')
  $('sendLetter').removeAttribute('href')
  hidden('encryptedNote',true);$('encryptedNote').value=''
  $('letterSeal').disabled=false
  hidden('letterDispatch',true);hidden('letterForm',false)
  $('noteAgree').checked=false
 }
 function switchView(page,title){
  hidden('letterRead',page!=='read')
  hidden('letterWrite',page!=='write')
  hidden('letterShelf',page!=='shelf')
  hidden('readState',page==='write')
  for(const [id,k]of [['writeLetter','write'],['drawLetter','read'],['allLetters','shelf']])
   $(id).setAttribute('aria-pressed',String(page===k))
  txt('letterWhere',title)
  dlg.scrollTop=0
 }
 function write(){
  ++request
  switchView('write','校友信箱 · 写给余中')
 }
 function saveDraft(){
  draft=$('noteBody').value.trim()?{body:$('noteBody').value,alias:$('noteAlias').value,year:$('noteYear').value}:null
 }
 function compose(){
  const story=readContent({schema:'dayu.mail.1',type:'note',
    alias:$('noteAlias').value,year:$('noteYear').value,body:$('noteBody').value,
    allow:$('noteAgree').checked,evidence:'',guess:false})
  return story
 }
 async function send(e){
  e.preventDefault()
  if($('letterSeal').disabled)return
  const seq=++ticket
  $('letterSeal').disabled=true
  try{
   const content=compose(),sealed=await seal(content)
   if(seq!==ticket||!dlg.open||!$('noteAgree').checked)return
   token=sealed
   txt('dispatchBody',content.body);txt('dispatchFrom',signature(content))
   $('sendLetter').href=issueURL(token,'note')
   hidden('letterForm',true);hidden('letterDispatch',false);dlg.scrollTop=0
  }catch(err){
   if(seq!==ticket)return
   txt('noteError',err.message);hidden('noteError',false)
   $('noteError').scrollIntoView({block:'nearest'})
  }finally{if(seq===ticket)$('letterSeal').disabled=false}
 }
 function save(){
  if(!token)return
  const file=new Blob([JSON.stringify({schema:'dayu.sealed.1',envelope:token})],{type:'application/json'})
  const a=document.createElement('a');a.href=URL.createObjectURL(file)
  a.download='dayu-'+Date.now()+'.sealed.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  txt('deliveryResult','密封文件已生成，请交给维护者或代投人。')
 }
 async function copy(){
  if(!token)return
  const seq=ticket,value=issueText(token)
  try{
   await navigator.clipboard.writeText(value)
   if(seq===ticket)txt('deliveryResult','密文已复制，可粘贴到 GitHub 议题。')
  }catch{
   if(seq!==ticket)return
   const area=$('encryptedNote');area.hidden=false;area.value=value;area.select()
   txt('deliveryResult','请手动复制选中的密文。')
  }
 }
 function list(reset=true){
  const filter=normalized($('findLetter').value)
  const items=filter?rows.filter(r=>normalized([r.body,r.alias,r.year].join(' ')).includes(filter)):rows
  const index=$('letterIndex')
  index.replaceChildren()
  txt('readerTitle',filter?'找到 '+items.length+' 封信':'全部来信 · '+rows.length+' 封')
  if(reset)amount=12
  for(const r of items.slice(0,amount)){
   const leaf=document.createElement('button'),top=document.createElement('div')
   top.append(box('strong',[r.alias||'一位校友',r.year].filter(Boolean).join(' · ')),box('time',r.date))
   leaf.append(top,box('span',r.body))
   leaf.onclick=()=>openLetter(r)
   index.append(leaf)
  }
  if(!items.length){
   const page=box('p',filter?'没有找到这样的寄语，换个关键词试试。':loaded?'第一封寄语还在等人落笔。':'还没有收到来信，联网后可刷新。')
   page.className='emptyDesk';index.append(page)
  }
  hidden('moreLetters',amount>=items.length)
  hidden('beginLetter',!!items.length)
 }
 function openLetter(r){
  active=r.id
  switchView('read','校友信箱 · 见字如面')
  txt('approvedBody',r.body);txt('approvedBy',signature(r))
  hidden('nextLetter',rows.length<2)
 }
 function pick(){
  if(!rows.length){switchView('shelf','校友来信');list();return}
  const others=rows.length>1?rows.filter(r=>r.id!==active):rows
  openLetter(others[Math.floor(Math.random()*others.length)])
 }
 async function read(random=false,fresh=false){
  const seq=++request
  switchView('shelf','校友来信')
  if(!loaded||fresh||Date.now()-loaded>60000){
   controller?.abort()
   const fetcher=controller=new AbortController()
   const timer=setTimeout(()=>fetcher.abort(),9500)
   txt('readState','正在取信…')
   if(!loaded){$('letterIndex').replaceChildren();txt('readerTitle','校友来信');hidden('beginLetter',true)}
   try{
    const response=await fetch(approvedURL,{signal:fetcher.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'})
    if(!response.ok)throw Error()
    const accepted=readBoard(await response.json())
    if(seq!==request||!dlg.open)return
    rows=accepted.filter(r=>r.type==='note')
    loaded=Date.now()
    txt('readState','只展示已审核的寄语')
   }catch{
    if(seq!==request||!dlg.open)return
    txt('readState',loaded?'暂时没有连上，保留刚才读到的寄语。':'暂时没能取到来信。请联网刷新，离线也能写信和密封。')
   }finally{clearTimeout(timer)}
  }
  if(seq!==request||!dlg.open)return
  if(random)pick();else list()
 }
 function init(){
  dlg.innerHTML=template()
  button('writeLetter',write);button('beginLetter',write)
  button('drawLetter',()=>{ $('findLetter').value='';read(true) })
  button('nextLetter',()=>read(true));button('allLetters',()=>{$('findLetter').value='';read()})
  button('toMailbox',()=>read());button('freshLetters',()=>read(false,true))
  button('moreLetters',()=>{amount+=12;list(false)})
  button('closeDesk',()=>dlg.close())
  $('findLetter').oninput=()=>list()
  button('letterAmend',clearSeal)
  button('saveLetter',save);button('copyLetter',copy)
  $('letterForm').onsubmit=send
  $('letterForm').oninput=e=>{
   updateLength()
   if(e.target.id!=='noteAgree'){
    ticket++;$('noteAgree').checked=false;$('letterSeal').disabled=false
   }
  }
  dlg.onclose=()=>{
   saveDraft();++request;controller?.abort();clearSeal()
   for(const id of ['noteBody','noteAlias','noteYear','findLetter'])$(id).value=''
   notify(false);onClose()
  }
 }
 return ()=>{
  if(dlg.open)return
  if(!dlg.childElementCount)init()
  onOpen();notify(true)
  $('noteBody').value=draft?.body||''
  $('noteAlias').value=draft?.alias||''
  $('noteYear').value=draft?.year||''
  clearSeal();updateLength();write()
  dlg.showModal();dlg.focus({preventScroll:true})
 }
}
