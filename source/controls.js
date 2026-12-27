const $=id=>document.getElementById(id)
const media=matchMedia('(pointer: coarse)')
let autoTouch=media.matches||!!(navigator.maxTouchPoints&&!matchMedia('(hover:hover) and (pointer:fine)').matches)
const defaultMoveSpeed=1.3
let moveSpeed=defaultMoveSpeed,scheme='auto',sensitivity=100,dragOnly=false,failed=false,unlocked=-2000
export const isTouch=()=>scheme==='touch'||(scheme==='auto'&&autoTouch)
export const locked=()=>document.pointerLockElement===$('view')
export const recentlyUnlocked=()=>performance.now()-unlocked<250
export const mouseFollows=()=>!still()&&!isTouch()&&!dragOnly&&!failed&&!!$('view').requestPointerLock
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let viewMode='stable'
export const steady=()=>viewMode!=='classic'||reduce
export const still=()=>viewMode==='still'
export const manualSpeed=()=>still()?1:moveSpeed
export const speedFactor=()=>manualSpeed()*sensitivity/100*(steady()?.58:1)
export function releaseMouse(){if(locked())document.exitPointerLock?.()}
export function controls({refresh,walking,canLock,rotate,reset,toast,help,onMotion,bounceMap}){
 const canvas=$('view'),body=document.body
 const host=document.querySelector('meta[name="dayu-host"]')?.content==='launcher'&&parent!==window
 const save=()=>{
  const data={scheme,sensitivity,moveSpeed,dragOnly,viewMode}
  if(host)parent.postMessage({type:'dy:controls',data},'*')
  else try{localStorage.setItem('dayu.control.v1',JSON.stringify(data))}catch{}
 }
 try{
  let x=JSON.parse(host?decodeURIComponent(document.querySelector('meta[name="dayu-controls"]')?.content||'null'):localStorage.getItem('dayu.control.v1'))
  if(['touch','mouse','auto'].includes(x?.scheme))scheme=x.scheme
  if(x?.sensitivity>=35&&x?.sensitivity<=180)sensitivity=Number(x.sensitivity)
  if(x?.moveSpeed>=1&&x.moveSpeed<=2)moveSpeed=Math.round(x.moveSpeed*10)/10
  dragOnly=x?.dragOnly===true
  if(['stable','classic','still'].includes(x?.viewMode))viewMode=x.viewMode
 }catch{}
 if(new URLSearchParams(location.search).get('still')==='1'||location.hash==='#still')viewMode='still'
 function update(change=false){
  let touch=isTouch()
  body.classList.toggle('onTouch',touch)
  body.classList.toggle('mouseLocked',locked())
  $('aim').hidden=!locked()
  $('motion').value=viewMode
  body.classList.toggle('steady',steady())
  body.classList.toggle('still',still())
  $('motionNote').textContent=still()?'点地点直接到达。拖动松手换方向，方向键每按一次转 30°。按移动键或推一次摇杆只走一步。':steady()?'镜头不随脚步起伏。移动速度同时调节步行、转向和鸟瞰平移。':'保留脚步起伏。移动速度同时调节步行、转向和鸟瞰平移。'
  $('inputName').textContent=(scheme==='auto'?'自动识别 · ':'当前 · ')+(touch?'触屏':'键盘和鼠标')
  $('inputScheme').value=scheme;$('speedLook').value=sensitivity
  $('speedMove').value=moveSpeed
  $('moveRead').textContent=moveSpeed.toFixed(1)+'×'
  $('speedMove').setAttribute('aria-valuetext',moveSpeed.toFixed(1)+' 倍')
  $('speedRead').textContent=sensitivity+'%'
  $('turnStyle').value=dragOnly?'drag':'free'
  $('mouseSettings').hidden=touch||still()
  $('speedWrap').hidden=still()
  $('touchGuide').hidden=!touch;$('mouseGuide').hidden=touch
  $('startMouse').hidden=touch||!walking()||!mouseFollows()
  $('keyGrid').hidden=touch
  if(change)refresh()
 }
 function failedLock(){
  failed=true;update(true)
  toast('浏览器未启用鼠标跟随，暂用按住拖动。可在「操作」中重试。',4400)
 }
 function capture(){
  if(!canLock()||locked()||!mouseFollows())return false
  try{
   canvas.focus({preventScroll:true})
   const q=canvas.requestPointerLock()
   q?.catch?.(()=>{if(!failed)failedLock()})
   return true
  }catch{failedLock();return false}
 }
 function mode(value){
  if(autoTouch===value||scheme!=='auto')return
  autoTouch=value
  if(value)releaseMouse()
  update(true)
 }
 media.addEventListener?.('change',e=>mode(e.matches))
 window.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'||e.pointerType==='pen')mode(true)
  else if(e.pointerType==='mouse'&&!e.sourceCapabilities?.firesTouchEvents)mode(false)
 },true)
 window.addEventListener('keydown',e=>{
  if(/^(Key[AWDS]|Arrow)/.test(e.code)&&!e.target.matches('input,textarea,select'))mode(false)
 },true)
 document.addEventListener('pointerlockchange',()=>{
  if(locked()&&!canLock()){releaseMouse();return}
  if(!locked()){unlocked=performance.now();reset()}
  update(true)
 })
 document.addEventListener('pointerlockerror',()=>{if(!failed)failedLock()})
 document.addEventListener('mousemove',e=>{
  if(!locked()||!canLock())return
  const x=e.movementX||0,y=e.movementY||0
  if(Math.abs(x)>innerWidth*.82||Math.abs(y)>innerHeight*.9)return
  if(x||y)rotate(x,y)
 })
 window.addEventListener('blur',releaseMouse)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseMouse()})
  $('motion').onchange=e=>{
  viewMode=e.target.value
  reset();releaseMouse();onMotion();save();update(true)
 }
 $('restMap').onclick=()=>{ $('about').close();requestAnimationFrame(()=>bounceMap()) }
 $('inputScheme').onchange=e=>{scheme=e.target.value;reset();releaseMouse();failed=false;save();update(true)}
 $('turnStyle').onchange=e=>{dragOnly=e.target.value==='drag';failed=false;save();update(true)}
 $('speedMove').oninput=e=>{moveSpeed=e.target.valueAsNumber;save();update()}
 $('speedLook').oninput=e=>{sensitivity=Number(e.target.value);save();update()}
 $('resetLook').onclick=()=>{moveSpeed=defaultMoveSpeed;sensitivity=100;failed=false;dragOnly=false;scheme='auto';save();update(true)}
 $('startMouse').onclick=()=>{$('about').close();capture()}
 $('holdingHelp').onclick=help;$('overlayHelp').onclick=help
 update()
 return {capture,update}
}