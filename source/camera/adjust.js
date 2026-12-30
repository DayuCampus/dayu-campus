import {skies,weathers} from '../atmosphere.js'
import {timeText,dayIndex,sunlightHours} from '../sunlight.js'
import {fStops,neutral} from './negative.cjs'

const $=key=>document.getElementById('ml'+key)
const dials=['Exposure','Warmth','Contrast','Color','Stop']
const modes={Pro:'Tune',Weather:'Sky',Options:'Setup',Invite:'Group'}
export function drawer(show){
 const toggle=show&&!$(modes[show]).hidden?null:show
 for(const [id,panel] of Object.entries(modes)){
  $(panel).hidden=id!==toggle
  $(id).setAttribute('aria-expanded',String(id===toggle))
 }
 if(toggle)$(modes[toggle]).scrollTop=0
 return toggle
}
export function controls(app,current){
 for(const node of document.querySelectorAll('#meetLens .fcClose'))node.onclick=()=>drawer()
 $('Options').onclick=()=>drawer('Options')
 $('Weather').onclick=()=>drawer('Weather')
 for(const [id,label] of Object.entries(weathers))$('Climate').add(new Option(label,id))
 for(const sky of [{id:'auto',name:'自动'},...skies])$('Palette').add(new Option(sky.name,sky.id))
 function sky(preview=false){
  const s=current(),d=s.sky
  $('Date').value=d.date
  $('Time').value=$('ValMinute').textContent=timeText(d.minute)
  $('Minute').value=d.minute
  $('Climate').value=d.weather
  $('Palette').value=d.palette
  $('Stars').checked=d.stars
  app.light(d,preview);s.dirty()
 }
 function shifted(patch,preview=false){
  Object.assign(current().sky,patch)
  sky(preview)
 }
 const hours=()=>sunlightHours(dayIndex(new Date(current().sky.date+'T12:00:00')))
 $('Original').onclick=()=>{current().sky={...current().origin};sky()}
 $('Date').onchange=e=>{
  const x=e.target.value
  if(x&&e.target.validity.valid)shifted({date:x})
  else sky()
 }
 $('Time').onchange=e=>{
  const [h,m]=e.target.value.split(':').map(Number)
  if(h>=0&&h<24&&m>=0&&m<60)shifted({minute:60*h+m});else sky()
 }
 $('Minute').oninput=e=>shifted({minute:+e.target.value},true)
 $('Minute').onchange=()=>sky()
 $('Climate').onchange=e=>shifted({weather:e.target.value})
 $('Palette').onchange=e=>{
  const p=e.target.value
  shifted(p==='auto'?{palette:p}:{palette:p,weather:'sunny',minute:Math.round(hours().set-12)})
 }
 $('Stars').onchange=e=>shifted({stars:e.target.checked})
 for(const b of $('Hours').children)b.onclick=()=>{
  const h=b.dataset.hour
  shifted({minute:Math.round(hours()[h]??+h)})
 }
 for(const b of $('Seasons').children)b.onclick=()=>shifted({date:current().sky.date.slice(0,5)+b.dataset.season})
 function tune(){
  const s=current()
  $('Pro').classList.toggle('fcActive',s.pro)
  $('Pro').querySelector('span').textContent=s.pro?'专业中':'专业'
  $('Lock').setAttribute('aria-pressed',String(s.locked))
  $('Lock').textContent=s.locked?'解除锁定':'锁定焦点'
  $('Distance').textContent=(s.locked?'已锁定　':'焦平面　')+(s.edit.focus>160?'远景':s.edit.focus.toFixed(2)+' m')
  for(const key of dials){
   const v=s.edit[key.toLowerCase()]
   $(key).value=v
   $('Val'+key).textContent=key==='Stop'?(v?'f / '+fStops[v]:'全景清晰'):key==='Exposure'?(v>0?'+':'')+(v/10).toFixed(1)+' EV':String(v)
  }
 }
 function focus(x,y){
  const s=current()
  if(!s||s.locked||!s.pro||s.glass.broken)return
  const ring=$('Focus')
  ring.style.left=x*100+'%';ring.style.top=y*100+'%'
  ring.hidden=false
  s.ring=performance.now()+1450
  s.glass.focus(x,y,z=>{if(current()===s){s.edit.focus=z;tune()}})
  s.dirty()
 }
 $('Pro').onclick=()=>{
  const s=current()
  if(!s.pro){s.pro=true;tune();s.dirty();focus(.5,.5)}
  drawer('Pro')
 }
 $('Simple').onclick=()=>{
  const s=current()
  s.pro=false;s.dirty();tune();drawer()
 }
 $('Lock').onclick=()=>{const s=current();s.locked=!s.locked;tune()}
 $('Defaults').onclick=()=>{
  const s=current()
  s.edit=neutral();s.locked=false;tune();s.dirty()
 }
 $('AutoFocus').onclick=()=>{current().locked=false;tune();focus(.5,.5)}
 for(const k of dials)$(k).oninput=e=>{
  const s=current()
  s.edit[k.toLowerCase()]=+e.target.value
  tune();s.dirty()
 }
 return {focus,tune,sky}
}
