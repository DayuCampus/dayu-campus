import {coats} from '../art/catCoat.js'

const home={
 tabby:'花花',grey:'小梨花',socks:'白手套',tuxedo:'黑猫警长',
 calico:'小三花',black:'咪咪',white:'小白',orange:'胖菊'
}
// 同坐标的节点相连。巷口有时掉头，长路分段，以便沿途停下来观望。
const oldPaths=[
 [[[-139,-2.3],[-79,-2.3],[-4,-2.3],[109,-2.3]],[[-79,-48],[-79,-2.3],[-79,49]],[[-4,-49],[-4,-2.3],[-4,42]]],
 [[[-71,-57.32],[-16.45,-57.32],[-4,-57.2],[11,-56.59],[17.75,-56.28],[28,-56.58],[45,-56.42]]],
 [[[8,51],[39.5,51],[48,61.8],[75,55.42],[102,48.97],[121,44.48]]],
 [[[-136,2.35],[-104,2.35],[-81.1,2.35],[-25,2.35]],[[-81.1,2.35],[-81.1,45]]],
 [[[104.1,2.15],[67.4,2.15],[40,2.15],[6.2,2.15]]]
]
// 正门往校训石走的直线上，碰撞范围与两只猫的躯干共用坐标。
export const gateCats=[[-.24,-16.36],[.88,-16.36]]
const newPaths=[
 [[[-132,-10],[-67,-10]]],
 [[[-43.1,-14],[-43.1,-72],[-43.1,-124]],[[-43.1,-72],[30,-72]]],
 [[[44,-120],[44,-72],[44,-14]]],
 [[[135,-17],[135,-107],[135,-131],[135,-201]]],
 [[[-118,-132],[-25,-132],[30,-132],[107,-132]]],
 // 经过田径场东侧入口时留在平路上，避开台阶顶端的闸机和护栏。
 [[[-138.3,-14],[-137.25,-50],[-137.25,-76],[-138.15,-123]]],
 [[[62,-10],[126,-10]]]
]
export function routes(site){return site==='old'?oldPaths:newPaths}
// 在教室对着外窗的后墙留出一个角，不占座位、讲台或开门的范围。
function nook(w,building,number){
 const b=w.buildings.find(o=>o.id===building)
 const level=b?.levels[1],r=level?.rooms.find(o=>o.unit===number&&o.open)
 if(!r)return null
 return {x:r.x+r.axis*(r.w/2-.68),z:b.N+.68,y:level.y+.005,dir:-r.axis*.42,b,r}
}
const fixed=(x,z,y,dir)=>({x,z,y,dir})
export function residents(w,random=Math.random){
 const pick=list=>list[Math.floor(random()*list.length)]
 if(w.data.id==='old'){
  const street=['grey','socks','tuxedo','calico','black']
  // 每次进校时决定哪两只休息，花花始终在路上。
  const restA=pick(['grey','calico','black']),restB=pick(street.filter(k=>k!==restA))
  const nap=nook(w,'ying','202'),rest=nook(w,'li','204')
  const patrol=['tabby',...street.filter(k=>k!==restA&&k!==restB)]
  const list=patrol.map((id,i)=>({id,roads:oldPaths[i===3&&random()>.5?4:i]}))
  list.push({id:restA,pose:'curl',spot:nap},{id:restB,pose:'loaf',spot:rest},
   {id:'white',pose:'crouch',spot:fixed(92.615,6.747,.049,-Math.PI/2)},
   {id:'orange',pose:'arch',spot:fixed(91.38,6.747,.049,Math.PI/2)})
  return list.map((o,i)=>({...o,name:home[o.id],roads:o.spot?null:o.roads||oldPaths[4],pair:i>=6}))
 }
 const rivals=['calico','tuxedo']
 const roads=newPaths.slice(),keys=Object.keys(coats).filter(id=>!rivals.includes(id))
 const one=arr=>arr.splice(Math.floor(random()*arr.length),1)[0]
 const list=Array.from({length:4},()=>({id:one(keys),roads:one(roads)}))
 const spot=nook(w,pick(['westclass','eclass']),pick(['202','201','203']))
 if(spot)list.push({id:one(keys),pose:random()<.61?'curl':'loaf',spot})
 for(const [i,[x,z]] of gateCats.entries()){
  list.push({id:rivals[i],pose:i?'arch':'crouch',spot:fixed(x,z,.055,i?-Math.PI/2:Math.PI/2),pair:true})
 }
 return list
}

const angle=n=>Math.atan2(Math.sin(n),Math.cos(n))
export function patrol(paths,random=Math.random){
 const destinations=new Map()
 function node(x,z){
  const k=x+' '+z
  if(!destinations.has(k))destinations.set(k,{x,z,next:[]})
  return destinations.get(k)
 }
 for(let path of paths){
  let start=node(...path[0])
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i],a=start.x,b=start.z,count=Math.ceil(Math.hypot(x-a,z-b)/13)
   for(let j=1;j<=count;j++){
    const end=j===count?node(x,z):node(a+(x-a)*j/count,b+(z-b)*j/count)
    end.next.push(start);start.next.push(end);start=end
   }
  }
 }
 let from=[...destinations.values()][Math.floor(random()*destinations.size)],to=null
 let length,step=0,wait=0,speed=0,dist=0,lastDir=0
 const p={x:from.x,z:from.z,dir:0,stride:0,phase:0}
 function choose(){
  const next=from.next
  const pool=next.length>1&&random()>.08?next.filter(d=>d!==to):next
  to=pool[Math.floor(random()*pool.length)]
  length=Math.hypot(to.x-from.x,to.z-from.z)
  speed=.48+random()*.54
  step=0
  lastDir=Math.atan2(to.x-from.x,to.z-from.z)
 }
 choose();p.dir=lastDir
 function tick(dt){
  if(wait>0){
   const pause=Math.min(wait,dt)
   wait-=pause;dt-=pause
  }
  const delta=angle(lastDir-p.dir)
  p.dir+=Math.min(1,dt*4.5)*delta
  const inc=Math.min(length-step,Math.max(0,Math.cos(delta))*speed*dt)
  step+=inc;dist+=inc
  p.phase=dist*2*Math.PI/.316
  p.stride=Math.min(1,Math.min(step,length-step)*5)
  p.x=from.x+(to.x-from.x)*step/length
  p.z=from.z+(to.z-from.z)*step/length
  if(step>=length-.000001){
   const old=from
   from=to;to=old
   choose()
   if(random()<.38)wait=1.66+random()*6.2
  }
 }
 return {p,advance(dt){
  dt=Math.min(dt,28)
  while(dt>0){const step=Math.min(.2,dt);tick(step);dt-=step}
  return p
 }}
}
