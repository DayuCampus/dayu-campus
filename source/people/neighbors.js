import {orangeSpot} from '../dimensions.js'
import {nameTag,tagRadius} from './nameTag.js'
import {orange} from './orange.js'
import {coralDesk} from '../decks.js'
import {coral} from './coral.js'
import {smooth} from '../data.js'

const casts={
 old:{name:'小珊瑚',make:coral,place:coralDesk,range:2.86,lines:['zzz','zzZ','zZZ','我不要吃酸甜的鸡…']},
 new:{name:'小橙子',make:orange,place:orangeSpot,range:3.78,lines:['泥嚎哇','想吃黄氏鸭脖']}
}

// 遮挡物挡住视线时不隔墙触发。教室里的课桌不算隔墙。
function reachable(w,p,v,d){
 if(p.r)return v.x>p.r.l&&v.x<p.r.r&&v.z>p.b.N&&v.z<p.b.front
 for(let i=.53;i<d;i+=.14){
  if(w.solid(p.x+(v.x-p.x)*i/d,p.z+(v.z-p.z)*i/d,.035,p.y+1.055))return false
 }
 return true
}

export function neighbors(w,scene){
 const spec=casts[w.data.id]
 if(!spec)return null
 const {name,place:p,make,range,lines}=spec
 const line=document.getElementById('npcLine')
 let person,tag,timer,close=false,since=-Infinity
 const distance=v=>v?.ground&&Math.abs((v.level??v.y-1.685)-p.y)<.45?Math.hypot(v.x-p.x,v.z-p.z):Infinity
 // 只有面对同层、无遮挡的角色时才让出画面中央。触发距离始终按玩家位置算。
 function shoulder(v){
  const d=distance(v)
  if(d>=tagRadius||!reachable(w,p,v,d))return 0
  const ahead=((v.x-p.x)*Math.sin(v.yaw)+(v.z-p.z)*Math.cos(v.yaw))/Math.max(.55,d)
  return smooth((tagRadius-d)/(tagRadius-range))*smooth((ahead-.15)/.72)
 }
 function frameControls(on){
  if(line)document.body.classList.toggle('nearNpc',on)
 }
 function silence(){
  clearTimeout(timer)
  if(line){line.hidden=true;line.textContent=''}
 }
 function say(t){
  since=t;close=true
  if(!line)return
  line.textContent=name+'：'+lines[Math.floor(Math.random()*lines.length)]
  line.hidden=false;clearTimeout(timer)
  timer=setTimeout(silence,3680)
 }
 function frame(view,t,allow,still){
  const d=distance(view)
  const near=d<tagRadius&&reachable(w,p,view,d)
  frameControls(near&&allow)
  if(!near||d>range+1.38){
   if(close){close=false;since=-Infinity;silence()}
  }else if(allow&&!close&&d<=range)say(t)
  if(d>28){if(person){person.root.visible=false;tag.sprite.visible=false}return}
  if(!person){
   person=make()
   const {root,tagY}=person
   root.name=name
   root.position.set(p.x,p.y,p.z)
   root.rotation.y=p.dir
   tag=nameTag(name);tag.sprite.position.y=tagY;root.add(tag.sprite)
   scene.add(root)
  }
  person.root.visible=true
  tag.update(view,d,allow&&near)
  const angle=Math.atan2(view.x-p.x,view.z-p.z)-p.dir
  person.frame(t,t-since,d<7?Math.atan2(Math.sin(angle),Math.cos(angle)):0,still)
 }
 return {frame,shoulder,active:v=>distance(v)<11,dispose(){frameControls(false);silence()}}
}
