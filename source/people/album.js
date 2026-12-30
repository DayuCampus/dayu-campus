import {layLeaf,takeLeaf} from './leaf.js'
// 插画和漫游取景交替出现。等候层不会阻塞场景加载。
const views={
 old:[['eastfront','城上路 · 东门'],['rosewalk','校道边的茶花'],['libraryfront','图书馆'],['magnolia','白玉兰'],['reunion','校庆之夜']],
 new:[['atgate','庾岭大道 · 校门'],['newlesson','萤竹楼 · 教室'],['comingofage','操场 · 成人礼']]
}
const tips=[
 '校园常有新变化，偶尔刷新一下，看看又多了什么。',
 '试试先不看地图，凭记忆走回自己的教室。',
 '路过长椅，坐下来看看以前每天走过的路。',
 '打开校友信箱，随机抽一封，看看别人的余中。',
 '想把眼前的风景留下来？点「拍照」，或打开手机里的相机。'
]
const lite=document.documentElement.hasAttribute('data-light-campus')
export function localSlides(){
 let tag=document.getElementById('album-slides')
 if(!tag&&lite&&window!==parent)try{tag=parent.document.getElementById('album-slides')}catch{}
 try{return tag&&JSON.parse(tag.textContent)}catch{return null}
}
export function prepareAlbum(site,root=document){
 const el=document.createElement('div')
 el.id='waitAlbum';el.hidden=true
 el.innerHTML='<div class="snapDesk"><div class="snapStamp"><span>江西省大余中学</span><span class="snapSite"></span></div>'+
  '<div class="snapStack"><figure><button class="snapTurn" type="button" aria-label="翻看明信片背面" aria-pressed="false">'+
  '<span class="snapImage"><img alt="" decoding="async"></span><span class="snapBack" aria-hidden="true"><b>余中画笺</b><i></i><span class="snapTip"></span></span></button>'+
  '<figcaption><b></b><i></i></figcaption></figure><article class="dayuLeaf" hidden></article></div>'+
  '<div class="snapButtons"><button type="button" class="snapFlip">翻面</button><button type="button" class="snapPause">暂停轮换</button><button type="button" class="snapNext">换一张 ›</button></div>'+
  '<div class="snapFoot"><p class="snapText" role="status"></p><div class="snapLine"><i></i></div><small class="snapNote"></small>'+
  '<div class="snapActions" hidden><button type="button">重试</button><a href="./scene.html?full=1">完整单页版</a></div></div></div>'
 const get=s=>el.querySelector(s),figure=get('figure'),note=get('.snapNote'),line=get('.snapLine'),status=get('.snapText')
 let page=site,n=0,interval,alarm,job,issue=false,request=0,slides,order=[]
 const last={}
 const leaf=get('.dayuLeaf'),turn=get('.snapTurn'),pause=get('.snapPause'),reverse=get('.snapFlip')
 let paused=false,reading=false,watch
 function watchSlides(){
  if(slides||watch||document.readyState!=='loading')return
  watch=new MutationObserver(()=>{
   if(siteData()){
    watch.disconnect();watch=null
    if(!el.hidden){shuffle();picture()}
   }
  })
  watch.observe(document,{childList:true,subtree:true})
 }
 function siteData(){
  // 单文件版有内嵌画稿。轻量版优先读外层已经收到的画签。
  slides??=localSlides()
  return slides?.reading
 }
 function shuffled(views){
  const a=views.slice()
  for(let i=a.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
 }
 function shuffle(){
  n=0
  const art=shuffled((siteData()?.views||[]).filter(v=>v[0][0]===(page==='new'?'N':'O')))
  const extra=shuffled(views[page])
  order=[]
  while(art.length||extra.length)order.push(...art.splice(0,2),...extra.splice(0,1))
  try{last[page]??=localStorage.getItem('dayu-album-last-'+page)}catch{}
  if(order.length>1&&order[0][0]===last[page])order.push(order.shift())
 }
 function time(){
  clearTimeout(interval)
  if(!el.hidden&&!paused&&!reading)interval=setTimeout(()=>{
   if(!document.hidden&&el.isConnected)advance()
   else time()
  },Math.max(6800,(leaf.querySelector('p')?.textContent.length||0)*170+1900))
 }
 function advance(){
  if(++n>=order.length||(!order.some(v=>v[2])&&siteData()))shuffle()
  picture()
 }
 function flip(on){
  reading=on
  turn.setAttribute('aria-pressed',String(on))
  turn.setAttribute('aria-label',on?'看看明信片正面':'翻看明信片背面')
  get('.snapBack').setAttribute('aria-hidden',String(!on))
  get('.snapImage').setAttribute('aria-hidden',String(on))
  reverse.textContent=on?'看画面':'翻面'
 }
 turn.onclick=reverse.onclick=()=>{flip(!reading);time()}
 pause.onclick=()=>{
  paused=!paused
  pause.textContent=paused?'继续轮换':'暂停轮换'
  if(reading)flip(false)
  time()
 }
 get('.snapNext').onclick=advance
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 async function picture(){
  const list=order,index=n,[src,title,place]=list[index],token=++request
  const campus=page==='old'?'建桂街 · 老校区':'庾岭大道 · 新校区'
  get('.snapSite').textContent=campus
  const book=siteData()
  if(book){
   takeLeaf(book,row=>{
    if(token!==request||el.hidden)return
    layLeaf(leaf,row,book.mark)
    leaf.hidden=false
    time()
   })
  }
  flip(false)
  get('.snapTip').textContent=tips[index%tips.length]
  get('.snapBack i').textContent=place||title
  get('figcaption b').textContent=title
  get('figcaption i').textContent=place?'《回家》 · '+src:'漫游取景'
  get('.snapImage').replaceChildren()
  time()
  const url=slides?.[src]||(/^https?:$/.test(location.protocol)?'./mobile/album/'+src+'.webp':'')
  if(!url)return
  const photo=new Image()
  photo.alt=title
  photo.decoding='async';photo.fetchPriority='low'
  try{
   if(photo.decode){photo.src=url;await photo.decode()}
   else await new Promise((ok,fail)=>{photo.onload=ok;photo.onerror=fail;photo.src=url})
  }catch{return}
  if(token!==request||el.hidden||list!==order||!photo.naturalWidth)return
  last[page]=src
  try{localStorage.setItem('dayu-album-last-'+page,src)}catch{}
  get('.snapImage').replaceChildren(photo)
  if(!motion.matches&&!el.classList.contains('still')&&figure.animate)figure.animate([
   {opacity:.3,translate:'0 9px',rotate:'-3deg'},{opacity:1,translate:'0 0',rotate:'0deg'}
  ],{duration:420,easing:'ease-out'})
 }
 function clear(){
  watch?.disconnect();watch=null
  request++;clearTimeout(alarm);clearTimeout(interval);interval=null
 }
 function progress(data){
  job=data
  if(el.hidden)return
  const busy=data&&!data.complete
  const blocked=busy&&data.failed
  if(busy){
   const ratio=Math.min(1,data.loaded/data.total)
   line.style.setProperty('--part',(ratio*100).toFixed(1)+'%')
   note.textContent=blocked?'加载中断，已收到的部分会保留。':(Math.round(data.loaded/1024)+' / '+Math.round(data.total/1024)+' KB　·　'+Math.floor(ratio*100)+'%')
  }else note.textContent=''
  line.classList.toggle('counted',!!busy)
  get('.snapActions').hidden=!blocked
 }
 function show(title,container){
  const mount=container||document.body
  if(el.parentNode!==mount)mount.append(el)
  el.classList.toggle('still',document.getElementById('loading')?.classList.contains('steady'))
  const first=el.hidden
  el.hidden=false;status.textContent=title
  progress(job)
  if(!first)return
  clear();shuffle();watchSlides();picture()
  const guarded=root!==document&&window.dayuLoading
  if(guarded||lite||document.documentElement.hasAttribute('data-near-campus'))return
  const hosted=window.parent!==window&&location.protocol==='about:'&&document.querySelector('meta[name="dayu-host"]')
  if(!hosted&&!/^https?:$/.test(location.protocol))return
  alarm=setTimeout(()=>{
   if(el.hidden)return
   note.textContent='标准版还在加载，要先用轻量版吗？'
   const actions=get('.snapActions'),button=get('.snapActions button'),link=get('a')
   button.textContent='切换轻量版'
   button.onclick=()=>{
    const draft=resumeDraft()
    if(hosted){parent.postMessage({type:'dy:request-light',draft},'*');return}
    const url=new URL('./',location.href)
    url.search=location.search;url.searchParams.delete('full');url.searchParams.set('lite','1')
    url.hash=location.hash
    try{sessionStorage.setItem('dayu-transfer',JSON.stringify({draft,time:Date.now()}))}catch{}
    location.replace(url.href)
   }
   link.hidden=false;link.textContent='继续等待';link.href='#'
   link.onclick=e=>{e.preventDefault();actions.hidden=true;note.textContent=''}
   actions.hidden=false
  },8000)
 }
 function resumeDraft(){
  const year=root.getElementById('mailYearInput')?.value,name=root.getElementById('mailName')?.value
  if(issue&&name&&year&&root.getElementById('issue')?.dataset.page==='notice'){
   return {mode:'register',action:'studio',page:'notice',back:true,year,name}
  }
  return {mode:'return',action:'continue'}
 }
 function hide(){
  clear();el.hidden=true;el.remove();get('.snapImage').replaceChildren()
 }
 get('.snapActions button').onclick=()=>{
  if(job?.retry)job.retry()
  else location.reload()
 }
 if(/^https?:$/.test(location.protocol)){
  const link=new URL('./',location.href)
  link.search=location.search;link.searchParams.set('full','1');link.hash=location.hash
  link.searchParams.delete('lite');get('a').href=link.href;get('a').target='_top'
 }else get('a').hidden=true
 const album=window.campusAlbum={
  select(k){if(views[k]&&k!==page){page=k;if(!el.hidden){shuffle();picture()}}},
  step(text,step){
   if(issue)return
   show(text)
   if(step){
    line.classList.add('counted')
    line.style.setProperty('--part',step*20+'%')
    note.textContent='校园准备　'+step+' / 5'
   }
  },
  progress,
  wait(text){issue=true;show(text,root.getElementById('issue'))},
  close(){issue=false;hide()},
  finish:hide
 }
 return album
}
export async function withPhoto(ready,title){
 const album=window.campusAlbum
 let shown=false
 const timer=setTimeout(()=>{shown=true;album?.wait(title)},260)
 try{return await ready}
 finally{clearTimeout(timer);if(shown)album?.close()}
}
