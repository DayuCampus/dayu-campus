import {W,at,block,curb,box,ell,cyl,beam,face,sign,mark,pad,shadow,wall,zone} from './world.js'
import {PI,TAU,rng} from './data.js'
import {inscription} from './art/inscription.js'
import {tree} from './landscape.js'
import {arch,iron} from './architecture.js'

function lantern(x,y,z,r){
 const red='#cb2b23',gold='#efba52'
 cyl(x,y+r*1.5,z,r*.028,r*1.37,red,'flat',r*.028,6)
 ell(x,y,z,r,r*.859,r,red,'flat','ball')
 for(let u of [-1,1])cyl(x,y+u*r*.802,z,r*.491,r*.178,gold,'brass',r*.475,10)
 for(let i=0;i<10;i++){
  let a=i*TAU/10
  let p=t=>[x+r*1.004*Math.cos(t)*Math.sin(a),y+r*.858*Math.sin(t),z+r*1.004*Math.cos(t)*Math.cos(a)]
  for(let j=0;j<5;j++)beam(p(-1+j*.4),p(-.6+j*.4),.009,gold,'brass',4)
 }
 cyl(x,y-r*1.235,z,r*.08,r*.68,red,'flat',r*.034,8)
}

// 从校外看，东门石墙的右边缘向内收分，绿篱和三条矮花带依次降低。
export function nameWall(){
 const oldRand=W.rand, r=rng(41039); W.rand=r
 const granite='#513e40', X=-10.49
 let a=-15.37,b=-5.47,t=-6.312,h=2.787
 const slope=.229, front=y=>1.74-slope*y
 for(let [lo,hi] of [[front(0),front(h)],[-1.04,-1.04]]){
  face([[a,0,lo],[b,0,lo],[t,h,hi],[a,h,hi]],granite,'stone',[[0,0],[10,0],[9,h],[0,h]])
 }
 for(let [l,u] of [[b,t],[a,a]])face([[l,0,-1.04],[l,0,front(0)],[u,h,front(h)],[u,h,-1.04]],'#493b3d','stone')
 box((a+t)/2,h,.066,t-a+.081,.068,2.28,'#44383b','stone')
 block(-10.42,.32,9.9,2.85,h)
 for(let i=1;i<=6;i++){
  let x=a+i*1.31
  beam([x,0,front(0)],[x,h,front(h)],.006,'#352e31','flat',4)
 }
 for(let i=0;i<3;i++){
  let y=.692+i*.695,r=b+(t-b)*y/h
  box((a+r)/2,y,front(y)+.002,r-a,.01,.008,'#372a2e')
 }
 box((a+t)/2,h+.046,front(h)+.071,t-a+.04,.059,.092,'#6e645c','metal')
 box((a+t)/2,h+.054,front(h)+.119,t-a,.024,.016,'#fff3db','light')
 inscription(-10.612,1.752,front(1.752)+.015,8.154,1.043,.069,slope)
 tree(-15.128,2.553,8.79)
 lantern(-12.471,4.08,2.69,.268);lantern(-13.264,4.46,2.04,.303)
 pad(-10.543,2.968,10.84,3.5,.239,'#d2c7b6','stone',.322)
 pad(-10.543,2.968,10.65,3.264,.262,'#6e8231','grass',.3)
 for(let i=0;i<13;i++){
  let x=-15.36+.835*i
  if(Math.abs(x+15.128)<.57)continue
  ell(x,.535,1.816,.46,.354+r()*.085,.437,['#536d28','#50652d','#668438'][i%3],'hedge','bush')
 }
 for(let i=0;i<3;i++) {
  let z=2.969+i*.58, h=.535-i*.055
  box(-10.524,h-.14,z,10.466,.22,.58,'#69822e','hedge')
  let col=i===1?['#a80e30','#ae2535','#c31834']:['#f89912','#f58111','#ffbd34']
  for(let k=0;k<125;k++){
   let x=-15.68+r()*10.337
   ell(x,h+r()*.108,z+(r()-.5)*.489,.066+r()*.066,i===1?.177:.09,.096,col[k%3],'flat','tiny')
  }
 }
 block(-10.543,2.967,10.85,3.394,.773)
 mark(-10.543,2.967,10.85,3.394,'#8ba354',4,.4)
 W.rand=oldRand
}

export function gateStreet(){
 // 城上路入口点落在门外通行带。采用局部路面，不绘制未核实的路口。
 pad(193.93,-33.316,3.785,29.61,.09,'#a49f97','paving')
 pad(202.8,1,13.6,101,.077,'#817f79','asphalt')
 for(let x of [195.72,209.78]){
  pad(x,0,1.97,98,.084,'#a49f97','paving')
  for(let z of [18,-32])pad(x+(x<200?1.13:-1.13),z,.116,23,.097,'#f5f0dc','line')
 }
 for(let z=-45;z<49;z+=5.4)if(z<-23||z>7)pad(202.33,z,.115,2.49,.112,'#f8da74','line')
 for(let z of [-46.1,21.46])for(let k=0;k<13;k++)pad(196.9+k*.923,z,.477,3,.108,'#edece1','line')
 for(let z of [-47.71,19.13]){
   cyl(195.53,1.92,z,.064,3.73,'#71777a','metal',.05,10)
   box(195.53,3.46,z,.101,.53,2.32,'#256990','flat')
   for(let a of [-1,1])sign('城 上 路',195.53+.063*a,3.469,z,1.962,.391,'#f5fbff','',a*PI/2,'sans')
   block(195.53,z,.13,.13,3.9)
 }
}

function tiledHall(){
 // 屋脊、筒瓦、檐口和曲线封火墙分开绘制。
 let cap='#9b3a32', dark='#712f2c', tile='#b84237'
 for(let k of [-1,0,1]){
  const x=k*6.541,w=k?4.881:8.21,a=x-w*.5,b=x+w*.5,m=-3.32
  let ridge=u=>7.892-Math.max(0,Math.abs(u)-4.1)*.359-(k?.281:0),slope=(u,z)=>ridge(u)-Math.abs(z-m)*.337
  for(let side of [-1,1]){
    let e=side>0?.096:-6.845
    const p=(u,z)=>[u,slope(u,z),z]
    face([p(a,m),p(b,m),p(b,e),p(a,e)],tile,'brick')
    beam(p(a,e),p(b,e),.104,cap,'flat',7)
    let count=Math.ceil(w/.168)
    for(let j=0;j<=count;j++){
     let u=a+j*w/count
     beam(p(u,m),p(u,e),.04,j%3?cap:'#cd5145','flat',6)
    }
    for(let j=0;j<9;j++){
     let z=m+(e-m)*j/9
     beam(p(a,z),p(b,z),.02,dark,'flat',5)
    }
  }
  beam([a,ridge(a)+.051,m],[b,ridge(b)+.051,m],.129,cap,'flat',8)
  let h=slope(x,-6.791)
  if(k)box(x,h/2,-6.439,w,h,.473,'#c8996b','block')
  if(k===0){
    // 拱洞贯通，背面留出同宽的出口。
    arch(0,-6.439,1.752,3.05,h,.509,'#c99060','block',.083)
  }
 }
}

export function southGate(){
 at(-42,86,0,()=>{
  const oldRand=W.rand;W.rand=rng(67513)
  let c='#cf976a',trim='#daa77e',deep='#9d644a',stone='#403a36'
  W.part='南大门'
  zone('south',0,0,18.8,7,9)
  pad(0,5,28,16.474,.137,'#605e5e','asphalt')
  pad(0,-9.46,24.429,9.4,.131,'#727271','asphalt')
  pad(0,-3.37,4.83,8.21,.139,'#786e66','paving')
  for(let z of [2.76,-8.58])pad(0,z,24,.063,.159,'#e9dfcc','line')
  tiledHall()
  for(let s of [-1,1]){
   wall(s*2.917,-3.06,2.385,6.859,6.41,c,'block')
   wall(s*3.132,0,2.808,1.14,8.49,c,'block')
   wall(s*6.753,0,4.947,.978,5.34,c,'block')
   wall(s*6.47,-3.33,4.746,5.89,4.457,c,'block')
   wall(s*8.937,-3.32,.39,6.046,4.839,c,'block')
   let f=t=>[s*(4.386+4.73*t),5.338+1.577*(1-t)**2.36]
   for(let j=0;j<18;j++){
    let [x,y]=f(j/18),[u,v]=f((j+1)/18)
    for(let e of [-1,1]){
     let z=e*.492
     face([[x,5.317,z],[u,5.317,z],[u,v,z],[x,y,z]],c,'block',[[x,5.317],[u,5.317],[u,v],[x,y]])
     beam([x,y,z],[u,v,z],.106,trim,'flat',7)
     beam([x,y-.185,z],[u,v-.185,z],.041,deep,'flat',5)
    }
    face([[x,y,.51],[u,v,.51],[u,v,-.51],[x,y,-.51]],'#817066','flat')
   }
   for(let x of [4.98,8.754])box(s*x,3.23,.502,.092,4.087,.107,trim)
   box(s*6.765,1.235,.503,3.729,.107,.118,deep)
   wall(9.16*s,0,.61,1.27,5.437,c,'block')
   box(s*9.16,5.433,0,.733,.199,1.355,deep)
   at(s*9.16,.06,0,()=>{wall(s*2.306,0,4.605,.45,2.87,c,'block');box(s*2.306,2.882,0,4.613,.12,.56,deep)})
   let u=3.392*s
   for(let [y,r,h,R,col] of [[.601,1.576,.963,1.577,stone],[1.165,1.63,.175,1.485,'#584940'],[1.341,1.476,.197,1.279,'#4e423e'],[1.503,1.308,.206,1.024,stone],[1.632,1.053,.104,.982,'#816558'],[8.611,1.073,.224,1.111,stone],[8.776,1.148,.137,1.152,'#e9d5bd'],[8.869,1.114,.099,1.11,stone]])cyl(u,y,.497,r,h,col,'stone',R,28)
   cyl(u,5.12,.497,.973,7.007,'#b93631','flat',.926,36)
   sign(s===1?'戴月披星酬夙愿':'培桃育李铸师魂',u,5.093,1.487,.851,6.287,'#fff1d3','',0,'kai',true)
   block(u,.5,3.14,3.16,8.9)
   lantern(s*1.266,3.206,-.646,.357)
   for(let z of [-10.55,-17.59]){
    let x=s*8.52
    cyl(x,.28,z,2,.36,'#dad3c2','stone',2,36)
    cyl(x,.467,z,1.813,.043,'#6c5d42','ground',1.801,36)
    tree(x,z,z< -15?8.27:10.248)
    curb(x,z,1.999,.511)
    mark(x,z,3.96,3.96,'#8ea362',4,1.957)
   }
   box(s*1.948,2.296,-3.389,.587,4.326,6.341,'#766259','block')
  }
  arch(0,0,1.73,3.034,8.5,1.14,c,'block',.083)
  box(0,5.807,-3.336,3.64,1.758,5.829,'#735143','block')
  box(0,8.517,0,9.207,.241,1.391,deep)
  box(0,8.736,0,7.86,.27,1.288,trim)
  box(0,8.921,0,5.627,.132,1.19,'#785f53')
  sign('江 西 省',0,7.484,.599,3.412,.691,'#674222')
  sign('大余中学',0,6.223,.599,4.522,1.082,'#75451f')
  for(let i=0;i<20;i++){
   let a=i*PI/19
   beam([0,3.592,.579],[1.68*Math.cos(a),3.047+Math.sin(a)*1.689,.579],.017,iron,'metal',5)
  }
  box(0,3.598,.579,3.22,.081,.121,iron)
  cyl(0,9.353,-2.11,.039,3.713,'#b1b0a4','metal',.029,9)
  W.flags.push([[ -42,10.632,83.89],1.777,1.164,PI-.08])
  shadow(0,-2.23,23,14,.772,.151)
  mark(0,-3.13,18.93,6.985,'#b9664d',5)
  W.rand=oldRand
 })
}
