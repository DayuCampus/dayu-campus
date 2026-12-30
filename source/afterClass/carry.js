import * as T from 'three'
import {classBin} from '../art/classBin.js'
import {sculpt,contact} from '../people/sculpt.js'
import {colors} from '../people/profile.js'
import {figure} from '../people/figure.js'

// 近景的手绕同一条提环轴搭建。桶身可以前后摆动，握住提环的四指不跟着桶底打滑。
function arm(q,s){
 const {root,sweep,ball,finish}=sculpt()
 const skin=colors.skin[q.skin],navy='#283b5f',shirt=['#7cc8c4','#e4eaf3',navy][q.kit]
 const cuff=q.kit===2?'#faf6ef':q.kit===1?navy:'#cce7df'
 const strip=(ink,pts,r,n=20)=>sweep(root,ink,pts.map(([x,y,z])=>[s*x,y,z]),r,n)
 strip(skin,[[.204,.505,-.047],[.173,.322,-.086],[.092,.142,-.041],[.033,.049,0]],[.057,.053,.043,.029])
 const sleeve=strip(shirt,[[.23,.614,-.015],[.21,.495,-.038],[.149,.285,-.078],[.124,.222,-.066]],[.096,.099,.087,.092],68)
 const rgb=[],bands=[shirt,q.kit===2?'#b85450':navy,cuff].map(c=>new T.Color(c))
 for(let j=0;j<=68;j++)for(let k=0;k<16;k++)rgb.push(...bands[j>=62?2:j>=59?1:0].toArray())
 sleeve.geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 // 掌背、虎口和依次屈曲的四指。
 strip(skin,[[.048,.072,-.003],[.036,.045,0],[.027,.008,0],[.02,-.012,.003]],[.029,.031,.031,.026])
 ball(root,skin,.026*s,.008,.001,.024,.041,.046,0,0,-s*.19)
 for(let i=0;i<4;i++){
  const z=i*.0208-.0306,l=Math.abs(i-1.45)*.003
  strip(skin,[[.027,-.002,z],[.02,-.021+l,z],[.003,-.028+l,z],[-.013,-.021+l,z],[-.016,-.008,z]],[.012,.011,.01,.009,.008],13)
  ball(root,skin,-.016*s,-.008,z,.008,.009,.008)
 }
 strip(skin,[[.031,.027,.024],[.013,.022,.036],[-.006,.017,.034],[-.017,.013,.016]],[.018,.016,.013,.01])
 ball(root,skin,-.017*s,.013,.016,.01,.01,.01)
 ball(root,'#edb496',-.023*s,.02,.017,.005,.003,.008,0,0,s*.55)
 finish()
 return root
}

function snack(){
 const {root,curve,ball,sweep,finish}=sculpt()
 curve(root,'#f7e7bd',.007,[[-.08,-.095,0],[-.064,-.045,0],[0,0,0],[.056,-.032,0],[.077,-.095,0]])
 sweep(root,'#eee0bf',[[0,-.083,0],[0,-.148,0],[0,-.236,0],[0,-.261,0]],[.082,.096,.098,.012])
 for(const s of [-1,1]){
  ball(root,s<0?'#da4a31':'#efb24e',s*.041,-.098,0,.045,.068,.037,.45,.1,s*.35)
 }
 finish()
 return root
}

export function carryScene(look){
 const root=new T.Group(),close=new T.Group(),bucket=classBin(),other={...look,skin:2,hair:look.style?4:9,glasses:0,bag:0}
 root.add(bucket,close)
 bucket.traverse(item=>{
  if(item.name==='折叠提环')item.rotation.x=-2.55
  if(item.name==='内壁与桶底'||item.name==='外壳与翻边'){
   // 塑料桶底来自敞口的散射光逐渐减弱。
   const g=item.geometry,p=g.attributes.position,shades=new Float32Array(p.count*3)
   for(let i=0;i<p.count;i++){
    const a=p.getY(i)/.85
    const shade=item.name==='内壁与桶底'?.36+.58*a:.84+.16*a
    shades.fill(shade,i*3,i*3+3)
   }
   g.setAttribute('color',new T.BufferAttribute(shades,3))
   item.material.vertexColors=true
  }
 })
 // 加强圈、提环也共用外壳材质。
 bucket.traverse(o=>{
  if(o.material?.vertexColors&&!o.geometry.attributes.color)o.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(3*o.geometry.attributes.position.count).fill(1),3))
 })
 for(const s of [-1,1]){
  const hand=arm(s===-1?look:other,s)
  hand.position.set(.404*s,.84,0)
  close.add(hand)
 }
 contact(root,0,.034,0,.99,1.03,.44)
 let walkers=null,bag=null
 function overhead(withFriend){
  if(walkers)return
  close.visible=false
  walkers=[look,other,{...look,hair:look.style?6:1,glasses:1,skin:1,bag:1}].slice(0,withFriend?3:2).map((q,i)=>{
   const f=figure(q,true)
   root.add(f.root)
   contact(f.root,0,.025,0,1.13,.84,.6)
   if(i===2){bag=snack();f.root.add(bag)}
   return f
  })
 }
 function move(t,weight,quiet){
  const walk=t*6.9,ebb=Math.sin(walk)*weight
  const lift=(walkers?.118:.116)+(quiet?0:.01*Math.sin(2*t)+.014*Math.cos(2*walk)*weight)
  const dz=quiet?0:.09*ebb
  bucket.rotation.x=quiet?0:-.096*ebb
  bucket.position.set(0,lift+.84*(1-Math.cos(bucket.rotation.x)),dz-.84*Math.sin(bucket.rotation.x))
  close.position.set(0,lift,dz)
  if(walkers)walkers.forEach((f,i)=>{
   f.root.position.set([-.632,.632,1.43][i],.021,i===2?-.34+.132*Math.sin(t*2):0)
   f.locomotion(t+i*1.5,{weight,phase:walk+i*2.85,turn:0,landing:0,run:0,flight:0,bend:0,quiet})
   if(i<2)f.carry(i?-1:1,new T.Vector3(i?.404:-.404,.84+lift,dz))
   else bag.position.set(.29,.805,.1*Math.sin(walk+1))
  })
 }
 function closeUp(portrait,short,quiet,t,weight){
  const dy=quiet?0:Math.sin(t*13.8)*.008*weight
  if(portrait)return {eye:[-.395,1.776+dy,-.066],target:[-.086,.875,-.012],fov:Math.min(109,Math.max(89,2*Math.atan(.53*innerHeight/innerWidth)*180/Math.PI))}
  return {eye:[-.248,1.743+dy,-.365],target:[-.034,.885,-.061],fov:short?75:72}
 }
 return {root,overhead,move,closeUp,dispose(){
  root.removeFromParent()
  const free=new Set()
  root.traverse(o=>{
   if(o.isMesh){
    free.add(o.geometry);free.add(o.material)
    if(o.material.map)free.add(o.material.map)
   }
  })
  for(const a of free)a.dispose()
 }}
}
