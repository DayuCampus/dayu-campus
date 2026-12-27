import {W,at,box,cyl,beam,ell,sign,wall,block,shadow,pad,mark,zone,floorplan,random as R} from './world.js'
import {PI,TAU} from './data.js'
import {oldHalls} from './dimensions.js'
import {glass,windowRow,paneDoor,pitched} from './architecture.js'
import {repeat,lampRow} from './interior.js'
const ivory='#faf8f3',green='#96bf48',light='#c8d986',dark='#41474b',iron='#7e8384',timber='#c9a889'
function table(x,z){
 let w=2.6,h=.796
 repeat('食堂餐桌',x,.153,z,()=>{
  box(0,h,.019,w,.058,.716,'#d0d3cc','metal')
  box(0,h-.055,.019,w-.145,.092,.619,iron,'metal')
  for(let m of [-1,1]){
   box(m*1.082,.392,0,.108,.755,.132,dark,'metal')
   box(m*1.082,.074,0,.083,.073,1.465,iron,'metal')
   box(0,.225,m*.687,2.249,.081,.065,dark,'metal')
   box(m*1.082,.172,m*.352,.071,.263,.769,dark)
   for(let i=0;i<4;i++){
    let u=(i-1.5)*.637
    cyl(u,.353,m*.687,.031,.239,iron,'metal',.031,6)
    cyl(u,.462,m*.687,.182,.054,'#247db9','flat',.193,16)
    cyl(u,.499,m*.687,.194,.035,'#268dcb','flat',.179,16)
   }
  }
 })
 block(x,z,2.591,1.706,.748)
}
function stall(x,z,width,n){
 let col='#dddcd2'
 wall(x,z,width,.368,1.272,timber,'cream')
 box(x,1.252,z+.148,width,.103,.605,'#dee1d9','metal')
 box(x,3.567,z,width,1.589,.362,timber,'cream')
 for(let j=0;j<n;j++){
  let u=x-width/2+(j+.5)*width/n,w=width/n
  box(u,1.971,z-.081,w,1.731,.113,'#b7c3b7','glass')
  box(u,1.982,z+.116,w,.073,.133,iron,'metal')
  for(let k of [-1,0,1])box(u+k*w*.495,2.02,z+.136,.068,1.537,.087,iron,'metal')
  for(let k=0;k<5;k++){
   let a=u+(k-2)*w*.174
   box(a,1.279,z+.312,w*.166,.068,.298,'#84908a','metal')
   box(a,1.32,z+.312,w*.135,.022,.235,['#d1a45b','#89a34d','#ba7556','#e8dec3','#638846'][k])
  }
  if(j%2===0){
   box(u+.639,2.752,z+.24,.995,.55,.163,dark)
   box(u+.639,2.753,z+.338,.94,.48,.044,'#22404e')
   box(u+.527,2.79,z+.378,.342,.053,.024,'#d6bb7b')
  }
  sign(String(j+1).padStart(2,'0'),u,3.313,z+.192,.681,.415,'#fff7ea','#994243',0,'sans')
  block(u,z+.026,w,.527,4.34)
 }
}
function fan(x,z){
 cyl(x,3.777,z,.025,.807,'#dadcd8','metal',.025,6)
 cyl(x,3.388,z,.11,.139,'#b7b6af','metal',.146,10)
 for(let k=0;k<3;k++)at(x,z,k*TAU/3+.492,()=>box(.368,3.423,0,.64,.026,.121,'#d6d9d2'))
}
export function canteen(){
 const {width:w,depth:d,x:cx,z:cz,H,floors:n}=oldHalls.dining
 W.part='食堂 · 一层'
 zone('dining',cx,cz,w,d,H*n)
 floorplan(w,d,cx,cz,'#b4a48d')
 pad(cx,cz,w,d,.153,'#a49e91','floor')
 shadow(cx,cz,w+2,d+2,.48,.119)
 at(cx-18,cz+78.5,0,groundHall)
 at(cx,cz,0,()=>upperHall(w,d,H,n))
}
function groundHall(){
 // 西侧备餐区和北侧档口，给两列餐桌之间留一条纵向过道。
 wall(-.28,-78.5,4.44,34,4.51,ivory)
 wall(18,-93.81,41,3.38,4.48,ivory)
 at(2.083,-77.524,PI/2,()=>stall(0,0,27.184,9))
 stall(14.106,-91.987,23.946,8)
 for(let i=0;i<4;i++){
  let x=5.79+i*5.29
  box(x,3.007,-91.725,4.679,1.223,.159,i%2?'#596167':'#aa3732')
  for(let j=0;j<3;j++)for(let k=0;k<4;k++)box(x+(k-1.5)*1.067,3.14-j*.234,-91.621,.683,.058,.019,'#eadcc1')
 }
 wall(32.196,-91.897,12.535,.27,4.459,ivory)
 for(let i=0;i<6;i++){
  let u=27.122+i*1.99
  box(u,2.487,-91.689,1.713,1.531,.089,i%2?'#a0ccab':'#efda9e')
  for(let k=0;k<4;k++)box(u,2.746-k*.156,-91.638,1.094,.033,.017,'#707062')
  box(u,2.992,-91.635,1.087,.088,.019,'#ae4934')
 }
 for(let side of [-1,1]){
  at(side<0?-2.525:38.392,-78.486,side*PI/2,()=>{
   for(let i=0;i<8;i++){
    let x=(i-3.5)*4.189
    if(side>0){
     wall(x,0,4.189,.263,1.066,ivory)
     box(x,3.893,0,4.189,1.147,.266,ivory,'cream')
     for(let j=-3;j<=3;j++)box(x+j*.65,2.218,0,.056,2.391,.073,iron)
     for(let j of [1.087,2.793,3.392])box(x,j,0,4.213,.062,.091,iron)
     wall(x+2.009,0,.252,.389,4.409,ivory)
    }else glass(x,2.14,0,3.563,2.195)
   }
  })
 }
 // 首层正面有三个通往餐厅的入口，玻璃窗之间保留灰白基座。
 for(let i=0;i<9;i++){
  let x=18+(i-4)*4.534,z=-61.644
  wall(x-2.193,z,.222,.319,4.406,ivory)
  box(x,3.85,z,4.54,1.231,.318,ivory)
  if([1,4,7].includes(i)){
    for(let k of [-1,1]){
      wall(x+k*1.853,z,.847,.283,3.38,ivory)
      box(x+k*1.432,1.702,z,.109,3.285,.338,iron)
      box(x+k*1.417,1.476,z-.772,.093,2.636,1.511,'#739393','glass')
      block(x+k*1.417,z-.771,.099,1.537,2.897)
    }
    box(x,3.012,z,2.741,.381,.16,'#507470','glass')
   }else{
    wall(x,z,4.531,.26,1.063,ivory)
    for(let j=-3;j<=3;j++)box(x+.63*j,2.111,z,.067,2.29,.077,iron)
    for(let j of [1.084,2.686,3.238])box(x,j,z,4.532,.083,.106,iron)
   }
 }
 for(let i=0;i<4;i++){
  let z=-65.262-i*7.237
  for(let x of [12.46,22.44,32.432]){
   wall(x,z,.636,.665,4.401,green,'flat')
   box(x,.862,z,.695,1.439,.707,'#e4ccaa','cream')
   box(x,1.599,z,.709,.099,.732,'#ebe1c5')
   box(x,3.96,z,.844,.486,.815,light)
  }
  box(20.312,4.134,z,36.075,.539,.574,ivory)
  box(20.312,3.853,z,36.075,.05,.511,green)
  for(let x of [6.33,17.182,27.292,35.58])fan(x,z)
 }
 for(let x of [7.405,12.46,17.456,22.44,27.47,32.432,37.449]){
   box(x,4.158,-76.719,.466,.47,30.589,ivory)
   box(x,3.899,-76.719,.432,.052,30.599,green)
   for(let i=0;i<4;i++)lampRow(x,4.136,-68.776-i*7.22)
 }
 for(let i=0;i<4;i++)for(let k=-1;k<=1;k++){
  let z=-68.873-i*7.237+k*2.235
  if(z<-89.23)continue
  for(let x of [8.53,11.18,14.728,17.378,20.578,24.537,27.207,30.016,34.49])table(x,z)
 }
 for(let x of [6.172,15.944,26.205,35.418])box(x,.167,-76.714,.084,.018,25.263,'#d7bb42')
 box(18,4.407,-78.5,41.283,.285,34.158,ivory,'cream')
 box(18,4.321,-60.24,20.73,.385,2.818,'#d7ccbf','stone')
 box(18,4.556,-58.91,13.332,1.065,.328,ivory)
 sign('食　堂',18,4.595,-58.72,3.995,.873,'#933931')
 for(let x of [8.056,27.944])wall(x,-59.293,.451,.467,4.308,ivory)
}
// 西南角为开敞转角平台，三面水平长窗。高起的外框从一楼直至顶层。
function upperHall(w,d,H,n){
 const x=w/2,z=d/2,y0=4.55,h=H*n,bay=(h-y0)/(n-1)
 const cream='#eee9da',pearl='#f9f5e5',metal='#798987'
 W.part='食堂 · 上部楼层'
 for(let s of [-1,1]){
  wall(s*(x-1.02),-1.55,2.12,d-3.18,y0,cream)
  for(let a of [-1,1])wall(s*(x-1),z-1.61+a*1.38,1.95,.245,y0,cream)
  glass(s*(x+.028),2.35,z-1.83,1.735,1.938,s*PI/2)
  box(s*(x-.495),h*.5,z-3.55,.978,h,.643,cream,'cream')
  box(s*(x-3.24),h*.5,z+.31,1.39,h+.035,1.25,pearl,'cream')
  box(s*(x-5.185),(h-3.22)/2,z+.168,1.473,h-3.22,.843,cream,'cream')
  box(s*(x-4.158),h*.5,z+.012,.272,h-.221,.334,'#706f66')
  for(let i=0;i<6;i++){
   glass(s*(x+.02),2.19,-14.079+4.361*i,3.387,2.241,s*PI/2)
  }
 }
 box(0,h-.246,z+.314,w-5.345,1.249,1.264,pearl,'cream')
 box(0,h-3.512,z+.213,w-9.34,1.01,1.041,pearl,'cream')
 box(0,(h+y0)/2,-1.036,w-4.492,h-y0,d-2.084,cream,'cream')
 for(let side of [-1,1])box(side*(x-2.34),h*.53,z-1.95,.305,h-.64,4.03,'#73746b','cream')
 const roof='#8a8b86'
 for(let j=1;j<n;j++){
  let y=y0+(j-1)*bay
  for(let k=0;k<10;k++){
   let u=(k-4.5)*3.366
   glass(u,y+1.927,z-2.05,3.153,j===n-1?1.975:2.315,0,false,false)
   box(u+1.642,y+1.793,z-1.946,.163,3.53,.276,pearl,'cream')
  }
  box(0,y+.09,0,w,.23,d,cream,'cream')
  box(0,y+.712,z-.41,w-6.26,1.17,.259,cream,'cream')
  box(0,y+.562,z-.21,w-6.421,.072,.24,'#cecfbc')
  for(let side of [-1,1]){
   at(side*x,0,side*PI/2,()=>{
    box(0,y+.451,-.048,d,.782,.18,cream,'cream')
    box(0,y+bay-.112,-.032,d,.38,.247,pearl,'cream')
    for(let k=0;k<=5;k++){
     let u=side*(13.52-4.453*k)
     glass(u,y+1.931,-2.207,4.221,2.061,0,false,false)
     if(k>=3||k===0)box(u+side*2.185,y+1.97,-1.055,.334,bay,2.349,cream,'cream')
    }
    box(-side*8.372,y+bay/2,-.934,.463,bay,2.11,cream,'cream')
   })
   box(side*(x-1.38),y+.69,z-.091,2.782,1.214,.185,pearl,'cream')
   for(let k=0;k<3;k++){
    let a=x-2.566+k*.831
    box(side*a,y+1.392,z-.077,.049,.241,.063,metal,'metal')
   }
   box(side*(x-1.38),y+1.491,z-.084,2.765,.046,.052,metal,'metal')
  }
  at(0,-z-.022,PI,()=>windowRow(w-5,12,y+1.976,0,2.166,2.944))
 }
 box(0,h-.056,0,w+.053,.315,d+.11,ivory,'cream')
 box(0,h+.125,0,w-.367,.108,d-.377,roof,'tar')
 for(let s of [-1,1]){
  box(0,h+.336,s*z,w,.652,.25,cream,'cream')
  box(s*x,h+.337,0,.227,.65,d,cream,'cream')
 }
 box(-11.33,h+1.015,-4.231,7.24,1.832,14.85,ivory,'cream')
 box(-11.336,h+2.067,-4.23,7.768,.341,15.334,'#c2c5bf','slate')
 for(let k=0;k<8;k++)for(let s of [-1,1])cyl(-3.31+k*3.09,h+.779,s*10.72,.093,1.21,metal,'metal',.112,7)
 cyl(-17.8,h+1.078,-12.17,.945,1.849,'#e2e2d6','metal',.945,16)
}
