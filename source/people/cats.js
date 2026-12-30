import {feline} from '../art/feline.js'
import {residents,patrol} from './catPaths.js'
import {contact} from './sculpt.js'
import {nameTag} from './nameTag.js'
import {conversation} from './dialogue.js'

// 用连续滑动的声带频率和口腔共振模拟拉长的猫叫，不需要音频文件。
function calls(){
 const control=document.getElementById('natureSound')
 let context=null,out=null
 function stop(){
  if(!context)return
  const c=context
  context=null;out=null
  c.close().catch(()=>{})
 }
 function change(){if(!control?.checked)stop()}
 function hidden(){if(document.hidden)stop()}
 control?.addEventListener('change',change)
 document.addEventListener('visibilitychange',hidden)
 return {play(distance){
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio||control?.checked===false||navigator.userActivation?.hasBeenActive===false||document.hidden)return
  try{
   if(!context){
    context=new Audio()
    out=context.createGain();out.connect(context.destination)
   }
   const ctx=context
   if(ctx.state==='suspended')ctx.resume().catch(()=>{})
   out.gain.value=.048*Math.max(.16,1-distance/6)
   for(let j=0;j<3;j++){
    const t=ctx.currentTime+.022+.54*j,scale=[.94,1.13,.87][j]
    const src=ctx.createOscillator(),env=ctx.createGain()
    src.type='triangle'
    const pitch=src.frequency
    pitch.setValueAtTime(288*scale,t)
    for(const [p,d]of [[577,.085],[541,.15],[426,.234],[346,.376],[291,.478]])pitch.exponentialRampToValueAtTime(p*scale,t+d)
    for(const [i,hz]of [830,1640,2480].entries()){
     const f=ctx.createBiquadFilter(),k=ctx.createGain()
     f.type='bandpass';f.Q.value=2.25;f.frequency.setValueAtTime(hz,t)
     f.frequency.exponentialRampToValueAtTime(hz*(i===1?.64:.56),t+.356);k.gain.value=[1.37,.69,.38][i]
     src.connect(f);f.connect(k);k.connect(env)
    }
    env.gain.setValueAtTime(0,t)
    for(const [v,d]of [[1,.053],[.78,.164],[.86,.256],[.54,.377],[0,.48]])env.gain.linearRampToValueAtTime(v,t+d)
    env.connect(out);src.start(t);src.stop(t+.498);src.onended=()=>env.disconnect()
   }
  }catch{stop()}
 },stop,dispose(){
  stop();control?.removeEventListener('change',change);document.removeEventListener('visibilitychange',hidden)
 }}
}

function visible(w,cat,v){
 const p=cat.p
 if(p.r)return v.x>p.r.l&&v.x<p.r.r&&v.z>p.b.N&&v.z<p.b.front
 const dx=v.x-p.x,dz=v.z-p.z,d=Math.hypot(dx,dz)
 for(let i=.23;i<d;i+=.18)if(w.solid(p.x+dx*i/d,p.z+dz*i/d,.03,p.y+.46))return false
 return true
}
export function cats(w,parent,floor){
 const old=w.data.id==='old'
 const pack=residents(w).map(spec=>{
  const route=spec.roads?patrol(spec.roads):null
  return {...spec,route,p:spec.spot||route.advance(2.2+Math.random()*11),seed:Math.random()*22}
 })
 const distance=(a,v)=>Math.abs((v.level??v.y-1.685)-(a.p.y||0))>.59?Infinity:(a.p.x-v.x)**2+(a.p.z-v.z)**2
 let since=-100,last=0,t=0,near=0,shouting=false,awake=false
 const sound=old?calls():null
 const line=old?conversation('小白和胖菊',['老吴老吴老吴'],document.getElementById('npcLine'),()=>{
  since=t;sound.play(near)
 }):null
 function show(a){
  const cat=a.cat=feline(a.id,a.pose)
  const root=cat.root
  root.scale.setScalar(a.id==='orange'?1.11:a.id==='tabby'?1.05:a.id==='grey'?.915:.98)
  root.name=a.name||'猫'
  contact(root,0,.004,0,.59,.75,.53)
  if(a.name){
   const tag=a.tag=nameTag(a.name)
   a.headroom=a.pose==='curl'?.345:a.pose==='loaf'?.39:.505
   root.add(tag.sprite)
  }
  parent.add(root)
 }
 function frame(v,time,allow,still){
  const dt=last?Math.max(0,time-last):0
  last=t=time
  near=Infinity;awake=false
  for(const a of pack){
   const {p}=a
   if(a.route&&!still){
    a.route.advance(dt)
   }
   if(a.route&&v.ground&&Math.abs(p.x-v.x)<21&&Math.abs(p.z-v.z)<21)p.y=floor(p.x,p.z,w.height(p.x,p.z))+.001
   const d=v.ground?distance(a,v):Infinity
   if(d>400||!allow){
    if(a.cat)a.cat.root.visible=false
    continue
   }
   const seen=d<26&&visible(w,a,v)
   if(d<144)awake=true
   if(a.pair&&seen)near=Math.min(near,Math.sqrt(d))
   if(!a.cat)show(a)
   const root=a.cat.root,phase=p.phase||0
   root.visible=true
   root.position.set(p.x,p.y,p.z)
   root.rotation.y=p.dir
   if(a.tag){
    const r=Math.sqrt(d)
    a.tag.sprite.position.y=a.headroom+Math.max(0,1.83-r)*.28
    a.tag.update(v,r,seen&&r>.34)
   }
   let gaze=0
   if(a.route){
    const delta=Math.atan2(v.x-p.x,v.z-p.z)-p.dir
    gaze=seen&&d<7?.58*Math.sin(delta):.46*Math.sin(t*.84+a.seed)*(1-p.stride)
   }
   const beat=t-since-(a.id==='white'?.54:0)
   const hiss=a.pair&&beat>0&&beat<1.56?Math.max(0,Math.sin(beat*11.64))**2:0
   a.cat.frame(still?0:t+a.seed,phase,still?0:p.stride||0,still?0:gaze,still?0:hiss)
  }
  if(line){
   if(near<(shouting?4.71:3.79)){line.enter();shouting=true}
   else if(shouting){line.leave();sound.stop();shouting=false;since=-100}
  }
 }
 return {frame,active:v=>v?.ground&&awake,dispose(){line?.leave();sound?.dispose()}}
}
