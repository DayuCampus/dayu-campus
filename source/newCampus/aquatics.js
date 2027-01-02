import {W,at,beam,box,cyl,face,mark,block,pad,shadow,wall,zone} from '../world.js'
import {PI} from '../data.js'
import {ballFence} from '../sports.js'
import {petalLamp} from '../fitness.js'
import {milk,terra,glazedDoor,pane,roofName} from './forms.js'

function ladder(x,z,dir){
 at(x,z,dir,()=>{
  for(const s of [-.286,.286]){
   const p=t=>[s,.217+.547*Math.sin(t),-.21-.413*Math.cos(t)]
   for(let i=0;i<8;i++)beam(p(i*PI/8),p((i+1)*PI/8),.028,'#bec6cb','stainless',8)
   cyl(s,.226,-.63,.069,.052,'#b9c1c7','metal')
   cyl(s,.15,.195,.026,.208,'#b9c1c7','metal')
  }
  box(0,.183,.195,.62,.047,.174,'#acb6be','stainless')
  block(0,-.207,.689,.924,.79)
 })
}
function deck(){
 // 室外泳池在红砖门房后。照片只辨得池壁和蓝色池底，保留空池，不模拟游泳。
 const sand='#e1d1af',blue='#6cb4d7',white='#f7f5ed'
 const w=24.1,d=12.45
 pad(0,0,31,20,.064,sand,'paving')
 mark(0,0,31,20,'#dbcbac',2)
 pad(0,0,w,d,.082,blue,'galleryTile')
 mark(0,0,w,d,'#7cbad0',3)
 block(0,0,w+.3,d+.3,1.03)
 for(const s of [-1,1]){
  for(const [offset,width,col,y] of [[.234,.468,white,.274],[.599,.256,'#adb1ac',.226],[2.169,2.903,sand,.222]]){
   box(0,y-.119,(d*.5+offset)*s,w,.238,width,col,'paving')
   box((w*.5+offset)*s,y-.119,0,width,.238,d+7.24,col,'paving')
  }
  for(const x of [-9.968,9.968])ladder(x,d/2*s,s>0?PI:0)
  for(let i=0;i<6;i++){
   const z=(i-2.5)*d/6
   box(s*(w/2+.873),.336,z,.648,.281,.731,'#e7e4d7','stone')
   box(s*(w/2+.873),.491,z,.685,.076,.762,'#527799')
   box(s*(w/2-1),.095,z,.162,.025,.78,'#376d96','line')
   if(s>0)box(0,.095,z,w-1.929,.024,.139,'#396e99','line')
  }
 }
 for(let i=-2;i<=2;i++)box(0,.11,d/6*i,w-.1,.028,.054,'#e4f0f6','line')
}
export function swimmingHall(){
 at(-192,-270,0,()=>{
  W.part='游泳馆'
  zone('pool',-.5,6,39,11,4.48)
  // 南面的低房有四组白框小窗、深色排门、湖蓝色防撞带。
  const width=35.026,depth=7.611,front=15.502
  pad(-1,8,41,20,.069,'#cec4b6','paving')
  mark(-1,8,41,20,'#dbd3bf',1.5)
  at(-1,front-depth*.5,0,()=>{
   wall(0,0,width,depth,4.49,terra,'brick')
   mark(0,0,width,depth,'#b36756',4,.1)
   box(0,4.497,0,width+.233,.238,depth+.245,'#979595','metal')
   box(0,4.651,0,width+.251,.089,depth+.263,milk)
   box(0,4.511,0,width-.32,.202,depth-.33,'#9dabb4','metal')
   for(const s of [-1,1]){
    at(0,0,s>0?0:PI,()=>{
     for(const x of [-13.681,-7.995,7.995,13.681])pane(x,2.29,depth*.5+.023,2.597,1.384,{color:'#829eb1'})
     glazedDoor(0,depth*.5+.127,7.824,3.354,8,'#58bdc4')
    })
    box(3.994*s,1.764,depth*.5+.152,.145,3.6,.264,milk)
    at(s*width*.5,0,s*PI/2,()=>pane(0,2.288,.032,2.574,1.39))
    cyl(s*4.831,2.114,depth*.5+.099,.046,4.219,'#c4bdb3','metal',.046,7)
   }
   box(0,3.898,depth*.5+.719,8.967,.348,1.762,milk)
   shadow(0,depth*.5+.784,10.15,3.527,.54,.086)
   roofName('游泳馆',5.407,depth*.5-.139,2.198,1.441)
   pad(0,depth*.5+2.049,9.413,4.168,.094,'#b7b3a6','stone')
  })
  at(-2,-4.478,0,deck)
  ballFence([[-18.285,7.792],[-18.285,-15.291],[14.218,-15.291],[14.218,7.792]])
  for(const i of [-1,1]){
   petalLamp(i*14,17.578,4.24)
   for(const z of [-12,3]){
    cyl(i*15.771,2.684,z,.058,5.369,'#aaaaa1','metal',.043)
    box(i*15.771,5.419,z,.816,.207,.276,'#868a85','metal')
    block(i*15.771,z,.148,.148,5.6)
   }
  }
 })
}
export function courtGates(){
 W.part='篮球场'
 const mesh='#214f45'
 // 两处双开门向场外展开。半扇留在门口一侧，内外沿网线都留行走口。
 for(const s of [-1,1]){
  const z=-203+33.64*s
  box(-186,3.296,z,4.279,.126,.116,mesh,'metal')
  for(const dir of [-1,1]){
   at(-186+dir*2.08,z,dir*s*1.399,()=>{
    const end=-dir*2.026
    for(const x of [0,end])box(x,1.677,0,.081,3.061,.091,mesh,'metal')
    for(const y of [.216,3.186])box(end/2,y,0,2.108,.08,.082,mesh,'metal')
    face([[0,.229,0],[end,.229,0],[end,3.155,0],[0,3.155,0]],mesh,'cyclone',[[0,0],[4,0],[4,6],[0,6]])
    box(end*.913,1.211,0,.318,.081,.156,'#313f3e','metal')
    block(end/2,0,2.14,.145,3.261)
   })
  }
 }
 ballFence([[-232,-228.9],[-232,-169.36]])
 // 靠教学区一侧的球场门在两排交界处。
 for(const s of [-1,1])ballFence([[-139.08,-203+s*2.131],[-139.08,-203+s*33.64]])
}
