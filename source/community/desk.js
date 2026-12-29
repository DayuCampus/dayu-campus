import {stamp} from './postmark.js'
import {pictureOf} from '../people/gallery.js'
import {specialLetters} from './special.js'
import {readContent,noteLimit} from './mail.cjs'
import {readLetters} from './board.js'
import {letterFilter,isExcerpt,nameOfExcerpt,showExcerpt} from './memoir.js'
import {consent} from './guard.cjs'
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
   <button id="myLetters" data-kind="mine" hidden>我的信</button>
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
    <label class="allowPost"><input id="noteAgree" type="checkbox" required>${consent}</label>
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
   <input id="findLetter" type="search" maxlength="40" placeholder="搜标题、作者、正文或年份" aria-label="搜索标题、作者、正文或年份">
   <div class="letterKinds" id="shelfKinds" role="group" aria-label="留言来源"></div>
   <div id="letterIndex"></div>
   <div class="readerTools">
    <button id="moreLetters" hidden>再看一页</button>
    <button id="beginLetter" hidden>写下我的寄语</button>
   </div>
  </section>
  <article id="letterRead" hidden>
   <p class="letterSalute" id="readerSalute">亲爱的余中校友，</p>
   <div id="approvedBody"></div>
   <p id="approvedBy" class="noteAuthor"></p>
   <div class="readerTools"><button id="toMailbox">全部来信</button><button id="nextLetter" class="primary">${randomIcon}再抽一封</button></div>
  </article>
  <p id="readState" role="status" hidden></p>
  <footer class="deskFoot">催审请联系 ${reminder}，注明回执号或投递日期。</footer>
 </div>`
}

const signature=r=>[r.alias||'一位校友',r.year].filter(Boolean).join('　·　')
function box(tag,content){
 const el=document.createElement(tag);el.textContent=content;return el
}
export function letterDesk({onOpen,onClose,campus}){
 const classroom=document.createElement('div')
 classroom.id='writingClassroom'
 classroom.setAttribute('aria-hidden','true')
 const dlg=$('postOffice')
 let special,editor,collection,welcome=false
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
  welcome=false
  special.show()
  $('closeDesk').setAttribute('aria-label','关闭信箱')
  $('closeDesk').title='关闭信箱'
  hidden('letterRead',page!=='read')
  hidden('letterWrite',page!=='write')
  hidden('letterShelf',page!=='shelf')
  hidden('readState',page==='write'||page==='opening')
  const selection=collection.kind==='mine'&&(page==='read'||page==='shelf')?'mine':page
  for(const [id,k]of [['writeLetter','write'],['drawLetter','read'],['allLetters','shelf'],['myLetters','mine']])
   $(id).setAttribute('aria-pressed',String(selection===k))
  txt('letterWhere',title)
  dlg.scrollTop=0
 }
 function write(){
  ++request
  switchView('write','校友信箱 · 写给余中')
  if(editor)editor.refresh()
  else{
   // 首次收起信纸时才恢复草稿，提示会和写信页一起出现。
   editor=writingGrid($('noteBody'),$('noteSender'),$('noteLength'))
   editor()
  }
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
   dispatch.start(sealed,false,content)
   hidden('letterForm',true);hidden('letterDispatch',false);dlg.scrollTop=0
  }catch(err){
   if(seq!==ticket)return
   txt('noteError',err.message);hidden('noteError',false)
   $('noteError').scrollIntoView({block:'nearest'})
  }finally{if(seq===ticket){$('letterSeal').disabled=false;txt('letterSeal','投信')}}
 }
 function list(reset=true){
  const filter=$('findLetter').value.trim()
  const items=collection.find(collection.items(rows))
  const pinned=collection.kind==='all'?special.pinned(filter):null
  const index=$('letterIndex')
  index.replaceChildren()
  if(pinned)index.append(pinned)
  const total=items.length+Number(!!pinned)
  const heading={all:'全部来信',letters:'校友来信',memoir:'回忆录摘选',mine:'我的信'}[collection.kind]
  txt('readerTitle',filter?'找到 '+total+' 条':heading+' · '+total+' 条')
  if(reset)amount=12
  for(const r of items.slice(0,amount-index.childElementCount)){
   const leaf=document.createElement('button'),top=document.createElement('div')
   if(isExcerpt(r)){
    const mark=box('small','回忆录摘选')
    mark.className='memoirMark'
    top.append(box('strong',nameOfExcerpt(r)),mark)
   }else top.append(box('strong',[r.alias||'一位校友',r.year].filter(Boolean).join(' · ')),box('time',r.date))
   leaf.append(top,box('span',r.title?'《'+r.title+'》　'+r.body:r.body))
   leaf.onclick=()=>openLetter(r)
   index.append(leaf)
  }
  if(!total){
   const page=box('p',filter?'没有找到这样的寄语，换个关键词试试。':collection.kind==='mine'?'这台设备投递的信还没在公开列表中找到。待审核或已撤下的信不显示。':loaded?'第一封寄语还在等人落笔。':'还没有收到来信，联网后可刷新。')
   page.className='emptyDesk';index.append(page)
  }
  hidden('moreLetters',amount>=total)
  hidden('beginLetter',!!total)
 }
 function openLetter(r){
  active=r.id
  const excerpt=isExcerpt(r)
  switchView('read',excerpt?'校友信箱 · 回忆录摘选':'校友信箱 · 见字如面')
  $('letterRead').classList.toggle('excerpt',excerpt)
  txt('readerSalute',excerpt?nameOfExcerpt(r):'亲爱的余中校友，')
  hidden('approvedBy',excerpt)
  if(excerpt)showExcerpt($('approvedBody'),r)
  else{
   readGrid($('approvedBody'),r.body,true,r.title,r)
   txt('approvedBy',signature(r))
  }
  hidden('nextLetter',collection.items(rows).length<2)
  txt('toMailbox',collection.kind==='all'?'全部来信':'返回列表')
 }
 function pick(){
  const available=collection.items(rows)
  if(!available.length){switchView('shelf','校友来信');list();return}
  const others=available.length>1?available.filter(r=>r.id!==active):available
  openLetter(others[Math.floor(Math.random()*others.length)])
 }
 async function read(random=false,fresh=false,direct=false){
  const seq=++request
  switchView(random?'draw':'shelf','校友来信')
  if(!random)collection.load(false)
  if(fresh||collection.kind!=='memoir'&&(!loaded||Date.now()-loaded>60000)){
   controller?.abort()
   const fetcher=controller=new AbortController()
   const timer=setTimeout(()=>fetcher.abort(),9500)
   txt('readState','正在取信…')
   if(!loaded){$('letterIndex').replaceChildren();txt('readerTitle','校友来信');hidden('beginLetter',true)}
   try{
    const {entries:accepted,partial}=await readLetters(approvedURL,fetcher.signal)
    if(seq!==request||!dlg.open)return
    rows=accepted.filter(r=>r.type==='note')
    loaded=Date.now()
    txt('readState',partial?'有一部分来信未能取到，请稍后刷新。':'')
   }catch{
    if(seq!==request||!dlg.open)return
    txt('readState',loaded?'暂时没有连上，保留刚才读到的寄语。':'暂时没能取到来信。请联网刷新，离线也能写信和密封。')
   }finally{clearTimeout(timer)}
  }
  if(seq!==request||!dlg.open)return
  if(random)pick()
  else if(direct&&collection.items(rows).length===1)openLetter(collection.items(rows)[0])
  else list()
 }
 function init(){
  document.body.append(classroom)
  dlg.innerHTML=template()
  special=specialLetters($('deskLetters'),{desk:true,onClose(){
   if(!welcome)return
   write();$('writeLetter').focus({preventScroll:true})
   return true
  }})
  collection=letterFilter($('shelfKinds'),$('findLetter'),()=>list(),'all',$('myLetters'))
  button('writeLetter',write);button('beginLetter',write)
  button('drawLetter',()=>{
   if(!$('letterWrite').hidden||welcome||collection.kind==='mine'||special.active)collection.choose('all')
   $('findLetter').value='';read(true)
  })
  button('nextLetter',()=>read(true));button('allLetters',()=>{collection.choose('all');$('findLetter').value='';read()})
  button('toMailbox',()=>read());button('freshLetters',()=>read(false,true))
  button('moreLetters',()=>{amount+=12;list(false)})
  button('myLetters',()=>{
   collection.choose('mine');$('findLetter').value='';read(false,true,true)
  })
  button('closeDesk',()=>special.active?special.close():dlg.close())
  dlg.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&special.active){
    e.preventDefault();e.stopPropagation();special.close()
   }
  })
  $('findLetter').oninput=()=>list()
  dispatch=outbox($('dispatchStatus'),{desk:true,backId:'letterAmend',onRecord:collection.record,
   onSent(){loaded=0;editor.sent();seal=stationery();$('letterForm').reset();editor();updateLength()},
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
  updateLength();switchView('opening','校友信箱')
  dlg.showModal();dlg.focus({preventScroll:true})
  const seq=++request
  collection.load(true,first=>{
   if(!dlg.open||seq!==request)return
   if(!first||!special.match('#letter-author')){write();return}
   welcome=true
   $('closeDesk').setAttribute('aria-label','收起信纸，开始写信')
   $('closeDesk').title='收起信纸，开始写信'
   special.show('author',true)
  })
 }
}
