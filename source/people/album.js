// 取自漫游的固定视点。加载结束即可收起，不等下一次换片。
const views={
 old:[['eastfront','城上路 · 东门'],['rosewalk','校道边的茶花'],['reunion','校庆之夜']],
 new:[['atgate','庾岭大道 · 校门'],['newlesson','萤竹楼 · 教室']]
}
export function prepareAlbum(site,root=document){
 const el=document.createElement('div')
 el.id='waitAlbum';el.hidden=true
 el.innerHTML='<div class="snapDesk"><div class="snapStamp"><span>江西省大余中学</span><span class="snapSite"></span></div>'+
  '<figure><div class="snapImage"><img alt="" decoding="async"></div><figcaption><b></b><i></i></figcaption></figure>'+
  '<p class="snapText" role="status"></p><div class="snapLine"><i></i></div><small class="snapNote"></small>'+
  '<div class="snapActions" hidden><button type="button">重试</button><a href="./scene.html?full=1">完整单页版</a></div></div>'
 const get=s=>el.querySelector(s),photo=get('img'),figure=get('figure'),note=get('.snapNote'),line=get('.snapLine'),status=get('.snapText')
 let page=site,n=0,interval,alarm,job,issue=false
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 function picture(){
  const list=views[page],[src,caption]=list[n]
  get('.snapSite').textContent=page==='old'?'建桂街 · 老校区':'庾岭大道 · 新校区'
  get('figcaption b').textContent=caption
  get('figcaption i').textContent='0'+(n+1)+' / 0'+list.length
  const local=document.getElementById('album-slides')
  if(local)photo.src=JSON.parse(local.textContent)[src]
  else if(/^https?:$/.test(location.protocol))photo.src='./mobile/views/'+src+'.webp'
  if(!motion.matches&&figure.animate)figure.animate([
   {opacity:.35,transform:'translateY(9px) rotate(-5deg)'},{opacity:1,transform:'translateY(0) rotate(-2.4deg)'}
  ],{duration:450,easing:'ease-out'})
 }
 function clear(){
  clearTimeout(alarm);clearInterval(interval);interval=null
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
 function show(title,parent){
  if(parent)parent.append(el)
  else document.body.append(el)
  const first=el.hidden
  el.hidden=false;status.textContent=title
  progress(job)
  if(!first)return
  picture();clear()
  if(!motion.matches)interval=setInterval(()=>{
   if(document.hidden||!el.isConnected)return
   n=(n+1)%views[page].length;picture()
  },4000)
  alarm=setTimeout(()=>{
   if(!job&&!el.hidden){
    note.textContent='校园文件还在加载，可以重新打开。'
    get('.snapActions').hidden=false
   }
  },15000)
 }
 function hide(){
  clear();el.hidden=true;el.remove()
 }
 get('button').onclick=()=>{
  if(job?.retry)job.retry()
  else location.reload()
 }
 if(/^https?:$/.test(location.protocol)){
  const link=new URL('./scene.html',location.href)
  link.search=location.search;link.searchParams.set('full','1');link.hash=location.hash
  get('a').href=link.href
 }else get('a').hidden=true
 const album=window.campusAlbum={
  select(k){if(views[k]){page=k;n=0}},
  step(text){if(!issue)show(text)},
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
