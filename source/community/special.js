import edition from './special.json'

// 特别来信随网页排版。只有编入本期的正文会出现在这里，不根据普通来信的署名认领作者。
const order=['author','chatgpt']
const nameOf=id=>'letter-'+id
const icon='<svg width="31" height="28" viewBox="0 0 32 28" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true"><path d="M2 11 16 2l14 9v15H2z"/><path fill="#fffdf2" d="M6 14V5h20v9l-10 6z"/><path d="m2 11 14 9 14-9M2 26l11-8m17 8-11-8M10 9h12m-12 3h7"/></svg>'
function el(tag,cl,txt){
 const a=document.createElement(tag)
 if(cl)a.className=cl
 if(txt)a.textContent=txt
 return a
}
function photoList(guide){
 const list=el('details','photoList')
 list.append(el('summary','',guide.title))
 const ruler=el('a','northSheet','打开 A4 正北标尺（PDF）↗')
 ruler.href='https://dayucampus.github.io/dayu-campus/print/north-a4.pdf'
 ruler.target='_blank'
 ruler.rel='noopener noreferrer'
 list.append(el('div','photoTip','指南针读数不稳，就换个远离车辆和金属护栏的地方。要让纸边贴着砖缝量尺寸，先拍好指北的照片，再翻到空白面另拍一张。'),ruler)
 for(const {title,shots} of guide.sections){
  const group=el('dl')
  for(const [place,direction] of shots)group.append(el('dt','',place),el('dd','',direction))
  list.append(el('h3','',title),group)
 }
 return list
}
export function specialLetters(host,{desk=false,letters=edition}={}){
 const ids=order.filter(id=>letters[id]?.paragraphs?.length)
 const links=new Map()
 const bar=el('div','correspondents'),paper=el('article','campusNote')
 const base=desk?'https://dayucampus.github.io/dayu-campus/join.html':''
 host.className='campusLetters'
 host.hidden=!ids.length
 paper.hidden=true
 paper.tabIndex=-1
 host.replaceChildren(bar,paper)
 const match=hash=>ids.find(k=>hash==='#'+nameOf(k))
 let current
 function link(id,cl,label){
  const a=el('a',cl,label)
  a.href=base+'#'+nameOf(id)
  a.onclick=e=>{
   if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
   if(!desk&&location.hash!==a.hash)return
   e.preventDefault()
   if(current===id){if(desk)close();else location.hash='board'}
   else show(id,true)
  }
  return a
 }
 function close(){
  if(!current)return
  const prev=links.get(current)
  show()
  prev.focus({preventScroll:true})
  host.scrollIntoView({block:'start'})
 }
 function show(id,focus=false){
  if(id&&!links.has(id))return
  current=id
  paper.hidden=!id
  paper.replaceChildren()
  for(const [key,a] of links)a.setAttribute('aria-expanded',String(id===key))
  if(!id)return
  const {title,name,role,paragraphs,photoGuide}=letters[id]
  const header=el('div','specialHead')
  const back=el('a','returnToBoard','收起信纸 ↑')
  back.href='#board'
  if(desk)back.onclick=e=>{e.preventDefault();close()}
  else back.onclick=()=>{host.scrollIntoView({block:'start'})}
  header.append(el('span','','致余中校友'),back)
  paper.setAttribute('aria-label',title)
  paper.append(header,el('h2','',title))
  for(const text of paragraphs){
   if(!photoGuide?.qq||!text.includes(photoGuide.qq)){
    paper.append(el('p','',text))
    continue
   }
   const [before,after]=text.split(photoGuide.qq)
   const invitation=el('p')
   invitation.append(before,el('strong','groupNumber',photoGuide.qq),after)
   paper.append(invitation,photoList(photoGuide))
  }
  const author=el('div','specialBy')
  author.append(el('b','',name),el('small','',role))
  paper.append(author)
  const end=el('div','specialEnd'),again=back.cloneNode(false)
  again.textContent='收起信纸 ↑'
  again.onclick=back.onclick
  if(id==='author'&&links.has('chatgpt')){
   end.append(link('chatgpt','postscript','你好人类，点我看看呗'))
  }else if(id==='chatgpt'&&links.has('author')){
   end.append(link('author','postscript','回到王怀信的信'))
  }
  end.append(again)
  paper.append(end)
  if(focus){
   paper.focus({preventScroll:true})
   host.scrollIntoView({block:'start'})
  }
  return title
 }
 for(const id of ids){
  const note=letters[id]
  const a=link(id,'specialCover')
  a.setAttribute('aria-expanded','false')
  const text=el('span')
  text.append(el('small','',note.name+'  /  给校友的信'),el('b','',note.title))
  a.innerHTML=icon
  a.append(text,el('i','','›'))
  links.set(id,a)
  bar.append(a)
 }
 return {match,show}
}
