import {W,face,polyMark,beam,item,loc} from './world.js'
import {walkEdge,walkWidth} from './academyRoad.js'
import {academyStairs} from './newPlan.js'
import {ground,rng} from './data.js'

const outer=walkEdge(0),inner=walkEdge(walkWidth)
const mouths=academyStairs.map(p=>p.runs.at(-1))
function nearSteps([x,z]){
 return mouths.some(r=>{
  const s=Math.max(0,Math.min(r.exit,(x-r.x)*r.dx+(z-r.z)*r.dz))
  return distance([x,z],r.point(s))<2.15
 })
}
const lerp=(a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const tones=['#ce1833','#ffcf36','#fff9eb']

// 沿折线累计里程，跨过接缝仍保持株距，梯口留出栏杆和转身空间。
export function rosePlants(){
 const rand=rng(15235),plants=[]
 for(let row=0;row<2;row++){
  const line=walkEdge(walkWidth+.35+row*.46)
  let next=.35+row*.25
  for(let i=1;i<line.length;i++){
   const a=line[i-1],b=line[i],length=distance(a,b)
   for(;next<length;next+=.5){
    const p=lerp(a,b,next/length)
    if(nearSteps(p))continue
    plants.push({x:p[0],z:p[1],height:.5+rand()*.5,color:tones[Math.floor(rand()*3)]})
   }
   next-=length
  }
 }
 return plants
}
export function roseWalk(){
 W.part='道源书院 · 水泥步道'
 const at=(p,y=.093)=>[p[0],y,p[1]]
 for(let i=1;i<outer.length;i++){
  const a=outer[i-1],b=outer[i],c=inner[i],d=inner[i-1]
  face([a,b,c,d].map(p=>at(p)),'#c9c6ba','ground')
  polyMark([a,b,c,d],'#dedacc',2)
  const n=Math.ceil(distance(a,b)/3)
  for(let j=0;j<n;j++)beam(at(lerp(a,b,j/n)),at(lerp(d,c,j/n)),.012,'#96978e','stone',4)
 }
 W.part='道源书院 · 三色月季'
 const rand=rng(69201)
 for(const {x,z,height:h,color} of rosePlants()){
  const y=ground(x,z,'new')-.05,a=rand()*Math.PI*2
  const leaf=rand()<.5?'#386539':'#52763b'
  beam([x,y-.06,z],[x,y+h-.07,z],.012,'#426336','bark',4)
  item('roseLeaves','petal',leaf,loc(x,y,z),[1,h,1],a)
  for(let k=0;k<3;k++){
   const angle=a+k*2.4,u=Math.cos(angle),v=Math.sin(angle),r=k?.14:0
   const X=x+r*u,Z=z+r*v,size=.061+.026*rand(),Y=y+h-size-(k?h*(.12+.15*rand()):0)
   if(k)beam([x,y+h*.32,z],[X,Y,Z],.009,'#497036','bark',4)
   for(const s of [-1,1])item('glossLeaf','petal',leaf,loc(X,Y-.083,Z),[.123,.11,.075],angle+s*.81)
   item('gardenRose','petal',color,loc(X,Y,Z),[size,size,size],0,[u*.53,.848,v*.53])
  }
 }
}
