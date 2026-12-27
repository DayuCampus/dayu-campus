import {W,at,box,cyl,beam,ell,sign,wall,block,shadow,pad,mark,zone,floorplan,random as R} from './world.js'
import {PI,TAU} from './data.js'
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
 W.part='食堂 · 一层'
 zone('dining',18,-78.5,41,34,10)
 floorplan(41,34,18,-78.5,'#b4a48d')
 pad(18,-78.5,41,34,.153,'#a49e91','floor')
 shadow(18,-78.5,43,36,.48,.119)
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
 W.part='食堂 · 二层'
 box(18,6.407,-78.5,41,3.763,34,ivory,'cream')
 for(let s of [-1,1]){
  at(18,-78.5,s>0?0:PI,()=>{windowRow(39.697,12,6.441,17.061,2.17,2.82)})
  at(18,-78.5,s*PI/2,()=>windowRow(32.483,9,6.441,20.54,2.16,3.094))
 }
 box(18,4.321,-60.24,20.73,.385,2.818,'#d7ccbf','stone')
 box(18,4.556,-58.91,13.332,1.065,.328,ivory)
 sign('食　堂',18,4.595,-58.72,3.995,.873,'#933931')
 for(let x of [8.056,27.944])wall(x,-59.293,.451,.467,4.308,ivory)
 box(18,8.443,-78.5,41.764,.417,34.677,ivory)
 box(18,8.705,-78.5,40.709,.181,33.941,'#868482','stone')
 for(let i=0;i<4;i++)box(8.494+i*6.236,9.002,-74.285,1.031,.674,4.071,'#c1cbce','metal')
}
