import {W,random as R,choose,loc,pos,at,mark,polyMark,lineMark,block,curb,item,box,ell,cyl,beam,face,sign,seg,strip,arc,rounded,pad,shadow,wall,zone,floorplan,stair} from './world.js'
import {TAU,PI,D,clamp,mix,rng} from './data.js'
import {tree,smallTree,planter,hedge,bench,flowerbed,lamp} from './landscape.js'
import {glass,windowRow,paneDoor,pitched,arch,archWindow,ivory,white,red,brick,blue,tile,gold,roof,iron,footing} from './architecture.js'
import {oldHalls,scienceII} from './dimensions.js'
import {cooling} from './details.js'
const shade='#99998d',emboss='#a2a09c',edge='#696b69',full='#f3f2ed',deep='#5d605a',warm='#d9cbbd'
function roundOpening(x,y,z,r){
 item('cyl26_1','flat',shade,loc(x,y,z),[r+.081,.061,r+.081],0,[W.s,0,W.c])
 item('cyl26_1','flat','#497a73',loc(x,y,z+.029),[r,.058,r],0,[W.s,0,W.c])
 for(let j=-1;j<=1;j++)box(x+j*r*.54,y,z+.075,.048,2*r*(j?.84:1),.052,ivory)
}
function rail(x,y,z,w,round=false){
 let h=round?.367:.954
 box(x,y+h/2,z,w,h,.204,full,'cream')
 box(x,y+h,z,w,.068,.24,'#c7c6bb')
 if(round){
  for(let j=0;j<3;j++)box(x,y+.543+j*.245,z,w,.05,.092,'#969a94','metal')
  for(let j=0;j<5;j++)box(x+(j-2)*w*.243,y+.694,z,.058,.731,.06,iron,'metal')
 }
}
export function labII(){
 const {x,z,width:w,depth:d,H,floors:n}=scienceII,h=n*H
 at(x,z,0,()=>{
  W.part='第二实验楼'
  zone('lab2',0,0,w,d,h+.73)
  floorplan(w,d,0,0,'#ad9e87');footing(w,d)
  wall(0,-1.26,w,11.48,h,full,'cream')
  for(let j=0;j<n;j++){
   let y=H*j
   at(0,-7.069,PI,()=>windowRow(w-1,16,2.111+y,0,2.05,2.288,false,false))
   for(let s of [-1,1])glass(s*(w/2+.09),y+2.031,-1.178,4.972,2.203,s*PI/2)
   for(let k=-7;k<=7;k++){
    let u=k*3.312
    if(Math.abs(k)===4||k===0)paneDoor(u,y+.105,4.52,1.325,2.581,'#425d55')
    else glass(u,y+2.081,4.548,2.511,1.985)
   }
   if(j){
    for(let k of [-1,1]){
      rail(k*20.471,y,6.927,10.18)
      for(let q=0;q<3;q++)box(k*(16.262+q*3.162),y+.528,7.04,.271,.388,.127,'#babdb3')
    }
    rail(0,y,6.917,21.818)
   }
   box(0,y+.028,5.661,w,.247,2.759,full,'cream')
   box(0,y-.113,6.969,w,.072,.212,shade)
   for(let k of [-1,1])for(let dx of [10.94,15.951,25.245])wall(k*dx,6.927,.302,.342,H,white,'cream',y)
  }
  for(let k of [-1,1]){
   let u=k*13.125
   wall(u,6.931,3.697,3.468,h+.36,'#edece5')
   wall(u-k*2.17,8.29,1.136,.746,h+.348,full)
   box(u,h+.51,7.638,5.015,.305,4.095,full)
   box(u,h+.688,7.628,4.783,.094,4.011,shade)
   for(let j=1;j<4;j++){
     let y=H*j
     roundOpening(u,y+1.997,8.705,.672)
     at(u+k*2.084,7.785,k*.698,()=>{
      box(0,y+1.998,0,1.93,2.519,.311,'#699b8e','glass')
      for(let v of [-.894,0,.894])box(v,y+1.992,.174,.067,2.54,.092,'#689080','metal')
      box(0,y+2.576,.18,1.89,.071,.074,'#92aba3','metal')
     })
     box(u-k*2.074,y+.217,7.769,2.96,.419,2.121,full)
     box(u-k*2.549,y+H*.485,8.517,1.421,H*.623,.233,'#728483','glass')
   }
   wall(k*17.68,8.597,15.925,.31,2.88,'#cfcfc6','cream')
   box(k*17.68,3.021,8.612,15.972,.208,.438,'#876052')
   for(let i=0;i<4;i++)box(k*(10.054+i*4.179),1.425,8.828,.287,2.85,.28,'#dfded5')
   for(let p of [3.196,6.906]){
    let xx=k*p
    wall(xx,9.181,.58,.548,3.743,'#d1dcdf','cream')
    for(let i=0;i<3;i++)box(xx,.897+i*.975,9.19,.605,.074,.578,iron)
   }
   box(k*13.254,1.648,8.86,1.8,.986,.135,'#708584')
   cyl(k*12.321,7.38,8.744,.053,14.682,'#caccc5','metal',.053,8)
  }
  box(0,3.842,7.313,14.379,.403,4.886,'#d8d7cc','cream')
  box(0,4.109,9.617,14.498,.223,.407,'#e8e5db')
  box(0,8.007,7.058,10.81,1.421,.249,full)
  sign('第二实验楼',0,8.129,7.211,6.896,1.183,'#392b28')
  box(0,h+.007,0,w+.799,.465,d+.794,full,'cream')
  box(0,h+.273,0,w-.22,.102,d-.196,'#6c6a68','tar')
  for(let k of [-1,1]){
   box(k*(w/2-.036),h+.399,0,.175,.459,d+.05,'#797671')
   box(0,h+.399,.5*d*k,w,.395,.187,'#777471')
   box(0,h+.608,.5*d*k,w+.12,.047,.251,'#aaa9a0')
   // 航拍 00′36″ 至 00′39″，背面有两处带格窗的外凸梯间与钢蓝色雨篷。
   const u=k*13.183
   wall(u,-7.949,5.181,2.17,h-.096,full,'cream')
   wall(u+k*2.733,-7.965,.383,2.411,h+.386,full,'cream')
   for(let j=0;j<4;j++){
    let v=H*j+2.036
    box(u,v,-9.068,4.474,2.326,.127,'#609294','glass')
    for(let i=-3;i<=3;i++)box(u+i*.74,v,-9.157,.056,2.344,.053,'#d9e1d8')
    for(let row of [-.144,1.164,-1.164])box(u,v+row,-9.157,4.561,.056,.054,'#d9e1d8')
    box(u+k*2.943,v,-8.048,.065,2.416,1.846,'#6e9e9f','glass')
    box(u+k*2.993,v,-8.046,.065,2.425,.067,full)
    box(u+k*2.993,v+.143,-8.046,.068,.066,1.883,full)
    box(u,v+1.418,-8.088,5.833,.146,2.538,full)
   }
   box(u,h+.036,-8.103,5.981,.426,2.655,full)
   box(u,h+.312,-8.106,5.913,.081,2.563,'#62625d','tar')
   box(u,h+.396,-9.42,5.937,.416,.143,edge)
   box(u,3.529,-10.708,6.974,.163,3.347,'#759db8','metal')
   for(let s of [-1,1])beam([u+s*2.377,3.526,-12.265],[u+s*2.377,4.768,-9.139],.037,iron)
  }
  for(let k of [-1,1])box(k*18.966,h+.38,6.946,11.625,.166,.371,'#606660')
  for(let i=0;i<3;i++)box(0,.12-i*.044,9.778+i*.506,13.727,.221,.697,'#aba59b','stone')
 })
}
function exposedStair(x,z,h,n){
 for(let i=0;i<n;i++){
  let y=i*h
  for(let j=0;j<13;j++){
   let u=x-2.27+j*.373,v=y+.25+j*.234
   box(u,v,z,.38,.269,1.34,'#acaeaa','stone')
   box(u,v+.436,z+.667,.044,.921,.067,iron,'metal')
  }
  beam([x-2.31,y+1.173,z+.69],[x+2.24,y+3.976,z+.69],.047,'#7c6957','metal',8)
 }
}
export function labI(){
 let w=43.1,d=14.846,H=3.659
 at(81,27,PI,()=>{
  W.part='第一实验楼'
  zone('lab1',0,0,w,d,14.54)
  floorplan(w,d,0,0,'#b6a490');footing(w,d)
  wall(0,-1.945,w,d-3.893,3*H,'#e3e2d9')
  wall(10.764,-.372,21.58,d-1.188,4*H,'#ecede7')
  box(0,1.641,4.998,6.315,3.249,2.824,'#616964')
  block(0,4.431,6.311,2.797,3.29)
  for(let side of [-1,1])at(side*(w/2+.084),-.988,side*PI/2,()=>{
    for(let i=0;i<(side===1?4:3);i++)windowRow(10.95,3,i*H+2.101,0,1.984,2.489)
  })
  for(let i=0;i<4;i++){
   let y=i*H
   at(i===3?10.76:0,-7.526,PI,()=>windowRow(i===3?20.889:w-.618,i===3?7:13,y+1.926,0,1.809,2.23))
   for(let j=0;j<5;j++){
    let u=2.793+j*4.091
    glass(u,y+1.938,6.522,2.91,1.905)
    box(u+1.851,y+1.867,6.81,.426,H,.598,white,'cream')
   }
   if(i===3)continue
   for(let j=0;j<5;j++){
    let u=-19.558+j*3.13
    if(j%2===0)paneDoor(u,.144+y,3.579,1.31,2.558)
    else glass(u,1.897+y,3.585,2.173,1.813)
   }
   box(-10.767,y,5.48,21.572,.328,3.938,white)
   if(i>0)rail(-10.806,y,7.122,21.498,true)
   for(let j=0;j<=6;j++)wall(-21.224+j*3.464,7.11,.296,.324,H,white,'cream',y)
  }
  exposedStair(-3.1,4.61,H,3)
  block(-3.081,4.721,4.963,1.39,3.3)
  for(let k of [-1,1]){
   let x=k*5.307
   wall(x,10.239,.519,.49,3.852,'#d6d8d2','cream')
   cyl(x,3.774,10.258,.393,.226,ivory)
   for(let i=0;i<2;i++)paneDoor(1.271*k+2.347*(i-.5),.26,6.633,1.093,2.661)
  }
  box(0,3.983,8.114,11.387,.486,4.945,'#deddd2','cream')
  box(0,4.285,10.477,11.701,.19,.291,'#bbb8ae')
  sign('第一实验楼',0,3.953,10.617,4.426,.566,'#473932')
  box(-10.9,H*3,-.039,22.117,.564,15.709,full,'cream')
  box(-10.9,H*3+.376,-.039,21.83,.209,15.4,edge,'stone')
  box(10.628,H*4,.118,22.227,.694,15.671,full,'cream')
  box(10.628,H*4+.361,.118,21.727,.073,15.119,edge,'stone')
  for(let k of [-1,1])box(10.76+k*10.814,H*4+.51,0,.336,.517,15.317,full)
  for(let k=0;k<3;k++)box(0,.217-k*.055,10.843+k*.389,10.178,.104,.421,'#bdb7af','stone')
 })
}
export function comprehensive(){
 const {width:w,depth:d,H,x,z}=oldHalls.general,h=5*H
 at(x,z,0,()=>{
  W.part='综合楼'
  floorplan(w,d,0,0,'#aa9c87');footing(w,d);zone('general',0,0,w,d,h+3.96)
  wall(0,0,w,d,h,'#f0f1ee','cream')
  for(let s of [-1,1]){
   at(0,s*d/2,s===1?0:PI,()=>{
    for(let j=0;j<5;j++){
     let y=j*H
     for(let k=-17;k<=17;k++){
       if(j===0&&Math.abs(k)<5)continue
       let u=k*1.446
       box(u,y+2.167,.118,1.391,2.019,.139,'#bac5ca','glass')
       box(u-.715,y+2.13,.241,.048,2.15,.047,iron)
       box(u,y+2.686,.221,1.43,.055,.048,'#a4aaad')
     }
     box(0,y+1.095,.135,w-.8,.117,.258,'#ebeee6')
    }
    for(let a of [-1,1]){
     let u=a*9.514
     box(u,h*.531,.639,3.417,h*1.061,1.319,full,'cream')
     box(u,h*.49,1.316,1.216,h*.964,.114,'#8d9b9a','glass')
     for(let k of [-1,1])box(u+k*1.354,h*.558,1.496,.895,h*1.115,.804,white,'cream')
     for(let j=0;j<4;j++)box(u,19.084+.76*j,1.628,3.94,.196,.592,white)
     for(let j=1;j<5;j++)box(u,j*H,1.412,1.286,.208,.226,full)
    }
    for(let i=0;i<12;i++){
     let x=-7.38+i*1.214
     beam([x,20.116,.628],[x+.613,21.582,.629],.081,'#9c4b43')
     beam([x+.613,21.582,.629],[x+1.202,20.116,.628],.081,'#914a45')
    }
    box(0,21.7,.619,15.502,.26,.331,white)
    box(0,19.967,.518,15.635,.568,.62,white)
    for(let j=-2;j<=2;j++)paneDoor(j*1.76,.187,.279,1.617,3.044)
    for(let k of [-1,1])wall(k*5.974,1.525,.897,.76,6.969,full)
    box(0,6.077,1.058,12.885,1.816,1.938,full)
    if(s===1)sign('综合教学楼',0,6.14,2.043,8.845,1.346,'#363031')
   })
   at(s*w/2,0,s*PI/2,()=>{
    for(let j=0;j<5;j++){
     const y=j*H
     for(let k of [-1,0,1]){
      if(j===4&&k)continue
      let wide=k?5.445:2.019
      glass(k*5.703,y+2.121,.019,wide,2.027,0,false,false)
      if(k)for(let i=-2;i<=2;i++)box(k*5.703+i*1.091,y+2.102,.167,.042,2.028,.073,'#929fa2')
     }
    }
   })
   box(s*8.907,h+1.234,0,1.032,2.479,d+.41,white)
  }
  box(0,h+.05,0,w+.483,.376,d+.382,white)
  box(0,h+.251,0,w-.154,.133,d-.16,'#797672','stone')
  box(0,h+1.357,0,16.968,2.45,d-.638,white,'cream')
  box(0,h+2.65,0,17.217,.218,d-.497,'#a2c2da','metal')
  for(let i=0;i<30;i++)box(-8.264+.563*i,h+2.758,0,.042,.044,d-.445,'#6b9ebe')
  for(let k of [-1,1]){
   planter(13.883*k,13.49,12.663,5.231,.792)
   hedge(13.786*k,14.843,13.675,.837,.858)
  }
 })
}
export function dorm(x,z,w,d,n,id=''){
 at(x,z,0,()=>{
  let H=3.373,h=n*H,col='#e0d9c8',rust='#b46150'
  if(id)zone(id,0,0,w,d,h)
  floorplan(w,d);footing(w,d)
  wall(0,-.763,w,d-1.526,h,col)
  for(let j=0;j<n;j++){
   let y=H*j
   at(0,-d/2-.031,PI,()=>windowRow(w-.841,Math.round(w/3.784),y+1.864,0,1.586,2.096))
   let k=Math.max(3,Math.floor(w/4.274))
   for(let i=0;i<k;i++){
    let u=-w/2+w*(i+.5)/k
    glass(u-.661,y+1.862,d/2-1.465,1.303,1.614,0,false,false)
    paneDoor(u+.804,y+.073,d/2-1.451,1.029,2.442,'#3a5454')
    if(j&&i%4===0)box(u-.487,y+1.84,d/2+.083,w/k-.251,.039,1.18,iron,'metal')
    if(j)rail(u,y,d/2-.062,w/k,true)
    wall(u-w/(k*2),d/2-.157,.265,.267,H,white,'cream',y)
   }
   box(0,y,d/2-.658,w,.219,1.765,white)
   for(let s of [-1,1]){
    glass(s*(w/2+.014),y+1.763,-1.262,2.194,1.728,s*PI/2)
    if(w>20)cooling(s*(w/2+.284),y+1.178,.966,s*PI/2)
   }
  }
  box(0,h+.057,0,w+.491,.258,d+.468,white)
  box(0,h+.258,0,w-.112,.147,d-.219,'#827b71','stone')
  for(let j of [-1,1]){
   box(0,h+.641,j*d/2,w+.26,.785,.244,rust,'block')
   box(j*w/2,h+.618,0,.286,.738,d,rust,'block')
   for(let k=0;k<w/3;k++)box(-w/2+k*2.98,h+.736,j*d/2,.421,1.092,.376,col)
  }
 })
}
