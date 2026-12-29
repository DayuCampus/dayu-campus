import {stamp} from './postmark.js'
import {pictureOf} from '../people/gallery.js'
import {specialLetters} from './special.js'
import {readBoard,readContent,noteLimit} from './mail.cjs'
import {readGrid,writingGrid} from './manuscript.js'
import {outbox,stationery} from './deliver.js'
import {notify} from '../newYear.js'

// 只读已审核的公开清单。写信与密封在当前页完成，投递由写信人亲自确认。
const approvedURL='https://dayucampus.github.io/dayu-campus/community.json'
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
  <section id="deskLetters" aria-label="给校友的信"></section>
  <section id="letterWrite">
   <form id="letterForm" autocomplete="off" novalidate>
    <div id="noteSender">
     <label>昵称<input id="noteAlias" maxlength="16" title="选填"></label>
     <label>其他信息<input id="noteYear" maxlength="32" title="选填，如届别、班级"></label>
     <label class="privateLine">联系方式<input id="noteContact" maxlength="64" autocomplete="off" spellcheck="false" title="选填，仅维护者可见"></label>
    </div>
    <textarea id="noteBody" maxlength="${noteLimit}" rows="6" aria-describedby="noteLength" aria-label="校友寄语" required placeholder="亲爱的余中校友，"></textarea>
    <output id="noteLength" for="noteBody">0 / ${noteLimit}</output>
    <label class="allowPost"><input id="noteAgree" type="checkbox" required>同意题目、正文、落款日期、昵称和其他信息经审核后在网页和公开仓库展示。个人信息均可选填，联系方式仅维护者可见，请勿写进正文。</label>
    <p id="noteError" role="alert" hidden></p>
    <div class="writeBottom"><span>免登录 · 不附校牌和证件照</span><button id="letterSeal" type="submit" class="primary">投信</button></div>
   </form>
   <section id="letterDispatch" hidden>
    <div id="dispatchStatus"></div>
    <details class="sentPaper"><summary>查看这封信</summary>
     <div id="dispatchBody"></div>
     <p class="noteAuthor" id="dispatchFrom"></p>
    </details>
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
   <div id="approvedBody"></div>
   <p id="approvedBy" class="noteAuthor"></p>
   <div class="readerTools"><button id="toMailbox">全部来信</button><button id="nextLetter" class="primary">${randomIcon}再抽一封</button></div>
  </article>
  <p id="readState" role="status" hidden></p>
  <footer class="deskFoot">催审请联系 ${reminder}，注明回执号或投递日期。</footer>
 </div>`
}

const signature=r=>[r.alias||'一位校友',r.year].filter(Boolean).join('　·　')
const normalized=s=>s.normalize('NFKC').trim().toLowerCase()
function box(tag,content){
 const el=document.createElement(tag);el.textContent=content;return el
}
export function letterDesk({onOpen,onClose,campus}){
 const classroom=document.createElement('div')
 classroom.id='writingClassroom'
 classroom.setAttribute('aria-hidden','true')
 const dlg=$('postOffice')
 let special,editor
 let rows=[],loaded=0,active='',amount=12,ticket=0,request=0,controller,dispatch,seal=stationery()
 function updateLength(){
  hidden('noteError',true)
 }
 function clearSeal(){
  ticket++;dispatch.reset()
  txt('dispatchBody','');txt('dispatchFrom','')
  $('letterDispatch').querySelector('details.sentPaper').open=false
  $('letterSeal').disabled=false
  hidden('letterDispatch',true);hidden('letterForm',false)
  $('noteAgree').checked=false
  updateLength()
 }
 function switchView(page,title){
  special.show()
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
  editor.refresh()
 }
 function compose(){
  const story=readContent({schema:'dayu.mail.1',type:'note',
    alias:$('noteAlias').value,year:$('noteYear').value,contact:$('noteContact').value,title:editor.title.value,writtenOn:editor.writtenOn.value,body:$('noteBody').value,
    allow:$('noteAgree').checked,evidence:'',guess:false})
  return story
 }
 async function send(e){
  e.preventDefault()
  if($('letterSeal').disabled)return
  const seq=++ticket
  $('letterSeal').disabled=true;txt('letterSeal','密封中…')
  try{
   const content=compose(),sealed=await seal(content)
   if(seq!==ticket||!$('noteAgree').checked)return
   readGrid($('dispatchBody'),content.body,content.body.length>300,content.title,content);txt('dispatchFrom',signature(content))
   dispatch.start(sealed)
   hidden('letterForm',true);hidden('letterDispatch',false);dlg.scrollTop=0
  }catch(err){
   if(seq!==ticket)return
   txt('noteError',err.message);hidden('noteError',false)
   $('noteError').scrollIntoView({block:'nearest'})
  }finally{if(seq===ticket){$('letterSeal').disabled=false;txt('letterSeal','投信')}}
 }
 function list(reset=true){
  const filter=normalized($('findLetter').value)
  const items=filter?rows.filter(r=>normalized([r.title,r.body,r.alias,r.year].join(' ')).includes(filter)):rows
  const index=$('letterIndex')
  index.replaceChildren()
  txt('readerTitle',filter?'找到 '+items.length+' 封信':'全部来信 · '+rows.length+' 封')
  if(reset)amount=12
  for(const r of items.slice(0,amount)){
   const leaf=document.createElement('button'),top=document.createElement('div')
   top.append(box('strong',[r.alias||'一位校友',r.year].filter(Boolean).join(' · ')),box('time',r.date))
   leaf.append(top,box('span',r.title?'《'+r.title+'》　'+r.body:r.body))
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
  readGrid($('approvedBody'),r.body,true,r.title,r);txt('approvedBy',signature(r))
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
  document.body.append(classroom)
  dlg.innerHTML=template()
  editor=writingGrid($('noteBody'),$('noteSender'),$('noteLength'))
  editor()
  special=specialLetters($('deskLetters'),{desk:true})
  button('writeLetter',write);button('beginLetter',write)
  button('drawLetter',()=>{ $('findLetter').value='';read(true) })
  button('nextLetter',()=>read(true));button('allLetters',()=>{$('findLetter').value='';read()})
  button('toMailbox',()=>read());button('freshLetters',()=>read(false,true))
  button('moreLetters',()=>{amount+=12;list(false)})
  button('closeDesk',()=>dlg.close())
  $('findLetter').oninput=()=>list()
  dispatch=outbox($('dispatchStatus'),{desk:true,backId:'letterAmend',
   onSent(){editor.sent();seal=stationery();$('letterForm').reset();editor();updateLength()},
   onBack(){clearSeal();write();editor.focus()}})
  $('letterForm').onsubmit=send
  $('letterForm').oninput=e=>{
   updateLength()
   if(e.target.id!=='noteAgree'){
    ticket++;$('noteAgree').checked=false;$('letterSeal').disabled=false;txt('letterSeal','投信')
   }
  }
  dlg.onclose=()=>{
   ++request;controller?.abort()
   $('findLetter').value=''
   if(!$('letterForm').hidden)$('noteAgree').checked=false
   notify(false);onClose()
  }
 }
 return ()=>{
  if(dlg.open)return
  if(!dlg.childElementCount)init()
  const view=campus?.()==='new'?'newlesson':'lesson'
  if(classroom.dataset.view!==view||!classroom.childElementCount){
   classroom.dataset.view=view
   classroom.replaceChildren()
   pictureOf(view,classroom)
  }
  onOpen();notify(true)
  updateLength();write()
  dlg.showModal();dlg.focus({preventScroll:true})
 }
}
