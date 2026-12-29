import {icon} from './icons.js'
import {campusLight,dayIndex,localMinute,presetMinute,timeText} from './sunlight.js'

const hex=n=>'#'+n.toString(16).padStart(6,'0')
function zoneLabel(date){
 const minutes=-date.getTimezoneOffset(),abs=Math.abs(minutes)
 const offset='UTC'+(minutes<0?'−':'+')+Math.floor(abs/60)+(abs%60?':'+String(abs%60).padStart(2,'0'):'')
 try{
  const name=new Intl.DateTimeFormat('zh-CN',{timeZoneName:'long'}).formatToParts(date).find(p=>p.type==='timeZoneName')?.value
  return name?name+' · '+offset:offset
 }catch{return offset}
}
// 现实、手动停留、临时取景三种状态只保留在本次页面内。取景结束后还原原来的时间来源。
export function campusClock(change,release,watch){
 const el=id=>document.getElementById(id),button=el('time'),panel=el('clockPanel')
 const entry=el('clockValue'),range=el('clockRange'),live=el('clockLive'),vista=el('clockVista')
 const presets=[...el('clockPresets').querySelectorAll('button')]
 const dateField=el('campusDate'),choices=[...el('seasons').querySelectorAll('button')]
 const pad=n=>String(n).padStart(2,'0')
 let calendar=null,snow=null,chart=false
 const dayOf=now=>calendar?new Date(calendar+'T12:00:00'):now
 let manual=null,override=null,current=null,angle=0,lastTick=-Infinity,zoneKey='',dragging=false
 function draw(now){
  const {minute,name,phase,dayOfYear:day,sky,fog,sun}=current
  const text=timeText(minute),automatic=manual===null&&override===null
  const title=name+' '+text
  if(button.dataset.clock!==title){
   button.innerHTML=icon(['sun','sunset','moon'][phase])+'<span>'+name+'<small>'+text+'</small></span>'
   button.dataset.clock=title
   button.setAttribute('aria-label','校园时间 '+title+'，点击调整')
  }
  if(panel.hidden)return
  if(entry.value!==text)entry.value=text
  const date=dayOf(now)
  const stamp=date.getFullYear()+'-'+pad(date.getMonth()+1)+'-'+pad(date.getDate())
  if(dateField.value!==stamp)dateField.value=stamp
  choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current.season)))
  el('snowfall').setAttribute('aria-pressed',String(current.snow))
  el('starGuide').setAttribute('aria-pressed',String(chart))
  range.value=String(minute)
  range.setAttribute('aria-valuetext',title)
  live.setAttribute('aria-checked',String(automatic))
  const key=now.getTimezoneOffset()+'_'+day
  if(zoneKey!==key){el('clockZone').textContent=zoneLabel(now);zoneKey=key}
  el('clockCaption').textContent=name+' · '+(automatic?'实时同步':override!==null?'取景时间':'手动设定')
  presets.forEach((b,i)=>b.setAttribute('aria-pressed',String(!automatic&&minute===presetMinute(i,day))))
  vista.style.setProperty('--zenith',hex(sky));vista.style.setProperty('--horizon',hex(fog))
  const past=minute>current.set,night=past||minute<current.rise
  const fraction=night?((past?minute:minute+1440)-current.set)/(1440+current.rise-current.set):(minute-current.rise)/(current.set-current.rise)
  el('clockStars').setAttribute('opacity',current.stars)
  el('clockOrb').setAttribute('transform','translate('+(167+113*fraction)+' '+(60-36*Math.abs(sun[1]))+') scale('+(night?.64:1)+')')
 }
 function update(force=false,preview=false,notify=true){
  const date=new Date(),chosen=dayOf(date),day=dayIndex(chosen),year=chosen.getFullYear()
  const minute=override===null?(manual??localMinute(date)):presetMinute(override,day)
  if(!force&&current?.minute===minute&&current?.dayOfYear===day&&current?.year===year)return current
  const season=Math.floor(((chosen.getMonth()+10)%12)/3)
  current={...campusLight(minute,day,angle),year,season,snow:snow??(season===3),chart}
  draw(date)
  if(notify)change(current,preview)
  return current
 }
 function select(minute,preview=false){
  override=null;manual=minute
  dragging=preview
  update(true,preview)
 }
 function setPreset(i){select(presetMinute(i,dayIndex(dayOf(new Date()))))}
 function finish(){if(dragging)select(manual)}
 function close(){
  if(panel.hidden)return
  finish()
  panel.hidden=true;button.setAttribute('aria-expanded','false')
 }
 button.addEventListener('click',()=>{
  if(!panel.hidden){close();return}
  release()
  panel.hidden=false;button.setAttribute('aria-expanded','true')
  zoneKey='';update();draw(new Date())
 })
 range.addEventListener('input',()=>select(Number(range.value),true))
 range.addEventListener('change',finish)
 range.addEventListener('pointercancel',finish)
 const enter=()=>{
  if(!entry.value)return
  const [hour,min]=entry.value.split(':').map(Number)
  select(hour*60+min)
 }
 entry.addEventListener('input',enter)
 entry.addEventListener('change',()=>{if(!entry.value)entry.value=timeText(current.minute)})
 entry.addEventListener('blur',()=>{if(!entry.value)entry.value=timeText(current.minute)})
 live.addEventListener('click',()=>select(manual===null&&override===null?current.minute:null))
 presets.forEach((b,i)=>b.addEventListener('click',()=>setPreset(i)))
 function chooseDate(value){
  calendar=value;snow=null;update(true)
 }
 dateField.addEventListener('change',()=>{
  if(dateField.value&&dateField.validity.valid)chooseDate(dateField.value)
  else draw(new Date())
 })
 choices.forEach((b,i)=>b.addEventListener('click',()=>chooseDate(current.year+'-'+['04','07','10','12'][i]+'-15')))
 el('seasonAuto').addEventListener('click',()=>chooseDate(null))
 el('snowfall').addEventListener('click',()=>{
  if(!current.snow&&current.season!==3)calendar=current.year+'-12-15'
  snow=!current.snow;update(true)
 })
 el('starGuide').addEventListener('click',()=>{
  chart=!chart
  if(chart&&current.stars<.1)setPreset(2)
  else update(true)
 })
 el('watchSky').addEventListener('click',()=>{
  if(current.stars<.5)setPreset(2)
  close();watch()
 })
 el('clockClose').addEventListener('click',close)
 const outside=e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))close()}
 document.addEventListener('pointerdown',outside,true)
 document.addEventListener('focusin',outside,true)
 return {
  read(bearing){angle=bearing;return update(true,false,false)},
  tick(now){if(now-lastTick>=1000){lastTick=now;update()}},
  sceneTime:()=>override,
  special(setting){
   if(override===setting)return
   override=setting;update(true)
  },
  setPreset,close,
  shortcut(e){
   if(panel.hidden)return false
   if(e.code==='Escape'){e.preventDefault();close();button.focus({preventScroll:true});return true}
   if(panel.contains(e.target)&&e.code!=='KeyT')return true
   if(e.code!=='Tab')close()
   return false
  }
 }
}
