const el=id=>document.getElementById(id)
const html=`<section id="meetLens" aria-label="同游合影" hidden>
 <div id="mlStage" aria-hidden="true"></div>
 <div id="mlTop">
  <button id="mlExit">‹ 返回漫游</button>
  <select id="mlNames" aria-label="照片中的昵称"><option value="none">隐藏昵称</option><option value="all">全部昵称</option><option value="self">仅我的昵称</option><option value="others">仅同伴昵称</option></select>
 </div>
 <div id="mlBottom">
  <div id="mlHint" role="status"></div>
  <nav id="mlTools" aria-label="合影取景">
   <select id="mlMode" aria-label="镜头位置"><option value="front">正面合影</option><option value="behind">第三人称</option><option value="peer">同伴视角</option></select>
   <select id="mlPeer" aria-label="从谁的视角看" hidden></select>
   <div id="mlAdjust">
    <button id="mlFar" aria-label="拉远">−</button>
    <button id="mlNear" aria-label="拉近">＋</button>
    <button id="mlReset">复位</button>
   </div>
   <button id="mlSnap">拍照</button>
  </nav>
 </div>
</section>`
export function lens(app,actors,players,me,names){
 document.body.insertAdjacentHTML('beforeend',html)
 let state,pointer,check,people='',msgTime=0,notice=''
 function hint(){
  if(!state)return
  const list=players().filter(p=>p.site===app.site())
  const key=JSON.stringify(list.map(p=>[p.id,p.name]))
  if(people!==key){
   people=key
   const select=el('mlPeer')
   select.replaceChildren()
   for(const p of list)select.add(new Option(p.name,String(p.id)))
   if(!list.some(p=>p.id===state.peer)){
    state.peer=list[0]?.id
    if(!list.length&&state.mode==='peer')state.mode=el('mlMode').value='front'
   }
   select.value=String(state.peer)
   el('mlMode').options[2].disabled=!list.length
   sync()
  }
  const partner=list.find(q=>q.id===state.peer)
  const here=me()
  const near=list.filter(p=>Math.hypot(p.x-here.x,p.z-here.z)<6&&Math.abs(p.y-here.y)<1.9)
  el('mlHint').textContent=Date.now()<msgTime?notice:state.mode==='peer'&&partner?
   '从'+partner.name+'眼前看 · 让同学转身看你':
   (near.length?'附近 '+(near.length+1)+' 人':'靠近同学一起入镜')+' · 拖动画面换角度'
 }
 function sync(){
  el('mlAdjust').hidden=state.mode==='peer'
  el('mlPeer').hidden=state.mode!=='peer'
  actors.setPhoto(state)
 }
 function reset(){
  Object.assign(state,{angle:0,zoom:1,elevation:0,start:null})
  sync()
 }
 function start(){
  app.prepare()
  state={mode:'front',me,names:names()}
  people='';msgTime=0
  el('mlNames').value=state.names;el('mlMode').value='front'
  el('meetLens').hidden=false;document.body.classList.add('meetFraming')
  reset();hint();clearInterval(check);check=setInterval(hint,400)
  el('mlSnap').focus({preventScroll:true})
 }
 function end(){
  if(!state)return
  clearInterval(check);state=null;pointer=null;actors.setPhoto(null)
  el('meetLens').hidden=true;document.body.classList.remove('meetFraming')
  app.finish()
 }
 function zoom(scale){
  state.zoom=Math.min(2.5,Math.max(.5,state.zoom*scale));app.dirty()
 }
 const stage=el('mlStage')
 stage.onpointerdown=e=>{
  if(!state||pointer||state.mode==='peer')return
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY,angle:state.angle,h:state.elevation}
  stage.setPointerCapture(e.pointerId)
 }
 stage.onpointermove=e=>{
  if(!pointer||pointer.id!==e.pointerId||!state)return
  state.angle=pointer.angle+(pointer.x-e.clientX)*Math.PI*2/innerWidth
  state.elevation=Math.max(-.95,Math.min(1.3,pointer.h+(e.clientY-pointer.y)*3/innerHeight))
  app.dirty()
 }
 stage.onlostpointercapture=()=>{pointer=null}
 stage.onwheel=e=>{if(state&&state.mode!=='peer'){e.preventDefault();zoom(Math.exp(e.deltaY*.001))}}
 el('mlExit').onclick=end
 el('mlMode').onchange=e=>{state.mode=e.target.value;reset();hint()}
 el('mlPeer').onchange=e=>{state.peer=Number(e.target.value);sync();hint()}
 el('mlNames').onchange=e=>{state.names=e.target.value;sync()}
 el('mlReset').onclick=reset
 el('mlNear').onclick=()=>zoom(.85);el('mlFar').onclick=()=>zoom(1/.85)
 el('mlSnap').onclick=()=>app.save()
 function key(e){
  if(!state)return false
  if(!e.repeat&&(e.code==='KeyP'||e.code==='Escape')){
   e.preventDefault()
   if(e.code==='Escape')end()
   else app.save()
  }else if(e.target?.tagName!=='SELECT'&&state.mode!=='peer'&&e.code.startsWith('Arrow')){
   e.preventDefault()
   if(e.code==='ArrowLeft'||e.code==='ArrowRight')state.angle+=e.code==='ArrowLeft'?.12:-.12
   else zoom(e.code==='ArrowUp'?.94:1.06)
   app.dirty()
  }
  return true
 }
 return {start,end,key,active:()=>!!state,
  notice(message){notice=message;msgTime=Date.now()+2600;hint()}}
}
