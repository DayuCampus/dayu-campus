import {W,at,box,cyl,face,beam,mark,curb,pad,sign,shadow,wall,block,zone} from '../world.js'
import {PI} from '../data.js'

import {milk,terra,granite,iron,glazedDoor,grille,pane,roofName,roundPillar,whiteEaves,shrubBorder,overhead,silverBin,sheet} from './forms.js'

// 沿用航拍配准。局部 +Z 是圆厅端，西南短边对着农场，长边的两处门廊面向书院。
export const refectory={x:-124,z:-312,angle:2.12}
export function tableXY(u,v){
 const {x,z,angle:a}=refectory
 return [x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v]
}
function portico(w,d,title){
 const top=5.054,front=d-.66
 pad(0,d*.5,w+1.26,d+.68,.095,'#cfc8bf','terrazzo')
 shadow(0,d*.48,w*1.204,d*1.961,.726,.103)
 for(const x of [-w*.387,0,w*.387]){
  roundPillar(x,front,top-.178,.333)
  box(x,top-.04,d*.5,.52,.37,d-.19,milk)
 }
 box(0,top,d/2,w,.412,d,milk)
 box(0,top+.246,d/2,w+.267,.121,d+.18,'#e1e0dc')
 box(0,top+.419,d/2,w+.36,.299,d+.277,milk)
 for(let j=-5;j<=5;j++)box(j*w/11,top-.22,d-.542,.234,.523,.71,milk)
 const h=top+.584
 face([[-w/2,h,d],[w/2,h,d],[w/2-1.12,h+.661,d-1.201],[-w/2+1.12,h+.661,d-1.201]],'#73787e','slate')
 for(const s of [-1,1]){
  face([[s*w/2,h,.04],[s*w/2,h,d],[s*(w/2-1.12),h+.661,d-1.201],[s*(w/2-1.12),h+.661,.04]],'#727981','slate')
  beam([s*w/2,h+.04,d],[s*(w/2-1.12),h+.718,d-1.201],.074,'#8b8e91','metal')
 }
 box(0,h+.691,(d-1.146)/2,w-2.138,.172,d-1.173,'#b6b2aa')
 box(0,h+.841,d-1.2,w-2.064,.49,.278,milk)
 box(0,h+1.121,d-1.2,w-1.893,.129,.384,'#ddd9d4')
 for(const s of [-1,1]){
  box(s*(w*.5-1.13),h+.99,d-1.209,.463,.78,.464,milk)
  box(s*(w*.5-1.13),h+1.401,d-1.209,.551,.093,.568,milk)
  cyl(s*w*.198,top-.235,d*.414,.186,.07,'#fff1b8','light',.181,12)
 }
 if(title)roofName('食堂',h+2.083,d-1.259,3.259,1.79)
 for(const s of [-1,1])pane(s*(title?5.27:3.91),2.536,.032,1.246,4.059,{lit:true})
 glazedDoor(0,.22,5.16,4.009,6)
 box(-3.486,1.867,.18,.969,.562,.064,'#556974')
 sign('文明用餐',-3.486,1.87,.227,.837,.23,milk,'',0,'sans')
}
function roundRoom(){
 at(0,27.78,0,()=>{
  const r=17.78,h=9.68
  // 底层是红砖窗间墙，二层为连续白窗带。按弦长排窗，底座和挑檐独立出挑。
  const n=14,da=PI/n,chord=2*r*Math.tan(da/2)
  cyl(0,.367,0,r+.164,.746,granite,'stone',r+.164,56)
  cyl(0,2.82,0,r,4.25,terra,'brick',r,56)
  cyl(0,7.289,0,r,4.753,milk,'cream',r,56)
  for(const [y,add,thick] of [[.778,.186,.146],[4.84,.178,.162],[h,.783,.398],[h+.323,1.244,.259],[h+.55,1.336,.196]]){
   cyl(0,y,0,r+add,thick,milk,'stone',r+add,56)
  }
  cyl(0,h+.689,0,r-.087,.128,'#a9a6a1','stone',r-.087,56)
  for(let k=0;k<n;k++)at(0,0,(k-(n-1)/2)*da,()=>{
   pane(0,2.568,r+.016,chord-.843,3.126,{lit:k%4===0,color:'#98acb1'})
   pane(0,7.077,r+.026,chord-.996,3.951,{lit:k%5===0})
   box(0,9.402,r+.466,.167,.392,.813,milk)
   box(0,.794,r+.166,chord+.08,.134,.17,milk)
  })
  mark(0,0,r*2,r*2,'#ba765c',4,r)
  curb(0,0,r+.203,h)
  for(let i=0;i<14;i++)at(0,0,(i-6.5)*da,()=>block(0,r-.109,chord+.08,.7,h))
 })
}
function archWindow(x,y,z,w,h){
 const rise=.177*w,base=y+h-rise
 sheet(x,y+(h-rise)/2,z+.057,w,h-rise,'#95abba','glass')
 const point=t=>[x+(t-.5)*w,base+4*t*(1-t)*rise,z+.056]
 for(let j=0;j<8;j++)face([[x,base,z+.056],point(j/8),point((j+1)/8)],'#455462')
 box(x,base,z+.081,w,.051,.073,iron)
 box(x,base+rise/2,z+.073,.054,rise,.043,iron)
}
function front(){
 // 左右两条白框竖窗将入口的砖墙单独围出来。招牌仅在主入口。
 for(const v of [-13.94,8.83]){
  box(v,6.94,.224,4.598,11.965,.661,terra,'brick')
  pane(v,5.512,.593,2.759,9.19)
  for(const y of [3.592,6.844,9.019])box(v,y,.738,2.76,.116,.046,iron,'metal')
 }
 for(let j=0;j<4;j++)archWindow(-9.12+j*4.306,9.41,.099,2.229,2.866)
 for(const x of [-29.77,-25.76,-21.75,-17.84,13.043,27.511]){
  for(const i of [0,1])pane(x,2.419+i*4.094,.016,2.586,2.917,{lit:i===0})
  archWindow(x,9.376,.067,2.558,2.879)
 }
 for(const x of [17,21,25])archWindow(x,9.376,.037,1.55,2.845)
 grille(-6.944,10.764,.089,1.035,2.776)
 at(-2.57,0,0,()=>portico(18.364,5.649,true))
 at(20.13,0,0,()=>portico(11.22,5.12,false))
 shrubBorder(-21.064,2.004,12,1.946,.653)
 shrubBorder(10.39,2.305,4.442,1.86,.51,'#667638')
 silverBin(-13.48,7.721,0)
 for(const x of [-10,-6,6,10])box(x,.056,9,.189,.093,15,'#ddd8cf','stone')
}
function back(){
 for(const x of [-26.38,-22.27,-18.16,-13.95,-9.64,-5.53,-1.42,2.69,6.8,10.91,15.02,19.13,23.24,27.35]){
  const door=[-18.16,2.69,19.13].includes(x)
  if(door){
   glazedDoor(x,.156,2.37,3.64,2)
   overhead(x,1.023,0,3.55,4.011)
   pad(x,1.229,2.853,2.509,.111,'#cbc4b9','paving')
  }else pane(x,2.48,.029,2.422,2.95,{grill:true})
  pane(x,6.752,.031,2.421,3.244,{open:x===15.02})
  archWindow(x,9.51,.072,2.416,2.815)
 }
 for(const x of [-24,-9,12])shrubBorder(x,1.523,6.413,1.397,.502,'#667a32')
}
export function diningHall(){
 const {x,z,angle}=refectory
 at(x,z,angle,()=>{
  W.part='学生食堂'
  zone('food',0,0,39,65,13.62)
  mark(0,0,39,65,'#c07762',4,.3)
  pad(0,0,45,70,.057,'#d4cdc0','paving')
  pad(-25.75,-2,15.21,63,.063,'#cdc6bb','paving')
  pad(0,47,17,7,.065,'#cfc9be','paving')
  wall(0,0,39,65,9.11,terra,'brick')
  box(0,.405,0,39.236,.799,65.184,granite,'stone')
  box(0,.829,0,39.407,.142,65.346,milk)
  box(0,10.938,0,39,3.818,65,milk,'cream')
  box(0,9.08,0,39.34,.192,65.34,milk)
  whiteEaves(39,65,12.99)
  for(const v of [-16,15]){
   box(4,14.087,v,6.575,1.081,8.535,milk,'cream')
   box(4,14.71,v,7.273,.216,9.127,milk)
  }
  at(-19.5,0,-PI/2,front)
  at(19.5,0,PI/2,back)
  at(0,-32.5,PI,()=>{
   for(const s of [-1,1])for(let j=0;j<4;j++){
    const x=s*(4.333+j*4.206)
    for(const y of [2.425,6.743])pane(x,y,.023,2.964,2.911,{lit:j===2})
    archWindow(x,9.47,.066,2.5,2.831)
   }
   glazedDoor(0,.197,3.948,3.301,4)
   overhead(0,1,0,5.268,3.621)
  })
  roundRoom()
  for(const s of [-1,1])shrubBorder(s*9.266,-34.629,10.032,1.148,.417)
 })
}
