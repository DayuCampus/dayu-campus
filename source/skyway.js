// 新校区教学组团内的廊桥。按总图估计走向，标高取模型二层，各端都能接到外廊。
// 同一组中心线用于建模、碰撞、点地行走与楼间寻路。
import {W,at,box,cyl,beam,face,sign,mark,shadow,block} from './world.js'
import {homeY} from './decks.js'
import {southBlock} from './dimensions.js'
import {PI,clamp} from './data.js'
export const skyY=homeY+southBlock.H
const center=52.7, half=1.826, pass=1.363
const pearl='#f9f8f1',red='#964d42',iron='#8b9799',blue='#729997'
export function passage(b){
 const side=Math.sign(b.x),x=side>0?b.left:b.right
 return {b,x,side,axis:side*center,entry:[x+side*.807,b.hall,skyY],knee:[side*center,b.hall,skyY]}
}
export function linkSite(w){
 w.sky=[]
 for(let side of [-1,1]){
  let branches=w.buildings.filter(b=>side*b.x>0).sort((a,b)=>a.hall-b.hall).map(passage)
  let L=branches[0].b.hall-half,R=branches.at(-1).b.hall+half
  let main=side*center
  w.sky.push({side,main,L,R,branches})
 }
}
export function onLink(w,x,z,y,r=.31){
 if(!w.sky||Math.abs(y-skyY)>.241)return null
 let s=w.sky[x<0?0:1]
 if(!s||z<s.L+.129+r||z>s.R-.129-r)return null
 if(Math.abs(x-s.main)<half-r-.173)return s
 if(Math.abs(x)<center)return null
 for(let p of s.branches){
  if(Math.abs(z-p.b.hall)<pass-r-.122&&Math.abs(x)<=Math.abs(p.x)+.005)return s
 }
 return null
}
export function bend(s,pt){
 let [x,z]=pt
 // 站在横向支廊时先回到纵向廊道的中心，避免抄过墙角。
 if(Math.abs(x-s.main)>half-.59){
  let t=s.branches.find(p=>Math.abs(p.b.hall-z)<pass)
  if(t)z=t.b.hall
 }
 return [s.main,clamp(z,s.L+.786,s.R-.786),skyY]
}
function panel(x1,z1,x2,z2,blank=false){
 let size=Math.hypot(x2-x1,z2-z1)
 if(size<.05)return
 at((x2+x1)*.5,(z2+z1)*.5,-Math.atan2(z2-z1,x2-x1),()=>{
  let n=Math.max(1,Math.ceil(size/4.41))
  box(0,skyY+.384,0,size,.769,.236,red,'brick')
  box(0,skyY+.775,0,size,.099,.297,pearl)
  box(0,skyY+1.084,0,size,.066,.123,iron)
  box(0,skyY+2.942,0,size,.23,.269,pearl)
  for(let i=0;i<n;i++){
   let a=(i/n-.5)*size,b=a+size/n
   box(a,skyY+1.48,0,.234,3.07,.269,pearl)
   for(let t of [.25,.5,.75])box(a+t*(b-a),skyY+1.886,0,.05,2.044,.073,iron)
   box((a+b)*.5,skyY+2.513,0,b-a,.069,.084,iron)
   if(!blank)face([[a,skyY+.825,0],[b,skyY+.825,0],[b,skyY+2.863,0],[a,skyY+2.863,0]],blue,'backboard')
  }
  box(size*.5,skyY+1.48,0,.238,3.055,.268,pearl)
 })
}
export function links(){
 linkSite(W)
 for(let s of W.sky){
  let {main:x,side:k,L,R,branches}=s
  W.part=k>0?'教学东区 · 二层连廊':'教学西区 · 二层连廊'
  let z=.5*(L+R),length=R-L
  box(x,skyY-.189,z,half*2+.271,.377,length+.25,pearl)
  box(x,skyY+.005,z,half*2,.027,length,'#d4d3cb','floor')
  box(x,skyY+3.149,z,half*2+.558,.31,length+.622,pearl)
  box(x,skyY+3.389,z,half*2+.625,.201,length+.673,'#606c74','slate')
  panel(x-k*half,L,x-k*half,R)
  for(let a of [L,R])panel(x-half,a,x+half,a)
  let start=L
  for(let {x:edge,b} of branches){
   let center=.5*(edge+x+k*half),w=Math.abs(x+k*half-edge),t=b.hall
   panel(x+k*half,start,x+k*half,t-pass)
   start=t+pass
   for(let v of [-pass,pass])panel(x+k*half,t+v,edge,t+v)
   box(center,skyY-.162,t,w+.02,.331,2*pass+.202,pearl)
   box(center,skyY+.01,t,w,.019,2*pass,'#d3cfc7','floor')
   box(center,skyY+3.15,t,w+.124,.306,2*pass+.56,pearl)
   box(center,skyY+3.384,t,w+.026,.204,2*pass+.61,'#636b71','slate')
   box(x+k*half,skyY+2.731,t,.254,.581,2*pass,pearl)
   sign(b.name,x+k*(half-.143),skyY+2.727,t,1.55,.357,'#fffcf4','#226352',-k*PI/2,'sans')
   mark(center,t,w,2*pass,'#ccc0a7',3.9)
  }
  panel(x+k*half,start,x+k*half,R)
  let n=Math.ceil(length/6.646)
  for(let i=0;i<=n;i++){
   let t=L+length*i/n
   for(let v of [-half,half]){
    let u=x+v
    box(u,(skyY-.336)/2,t,.411,skyY-.334,.431,'#f3f0e4','cream')
    box(u,.354,t,.609,.704,.617,'#c1b3a0','block')
    box(u,skyY-.55,t,.585,.41,.697,pearl)
    block(u,t,.595,.617,skyY)
   }
   box(x,skyY-.486,t,half*2+.4,.29,.237,pearl)
   box(x,skyY+2.933,t,.295,.127,1.417,'#f9f5e1','light')
  }
  shadow(x,z,7.454,length+10,.544,.113)
  mark(x,z,half*2,length,'#d4cbb5',3.95)
 }
}
