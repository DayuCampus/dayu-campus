import {W,at,block,box,ell,cyl,beam,face,sign,seg,mark,pad,shadow,wall,zone} from './world.js'
import {PI} from './data.js'
import {glass} from './architecture.js'
import {nameWall} from './gateDetails.js'

// 老校区影集 563uzcws 的正面照、百年校庆相册 4wzeleq9 的门前和塔下照片。
// 门轴和两条分流线以金球为基准，校庆门架仍沿用同一局部坐标。
function forecourt(){
 const yellow='#e0b55d',white='#f1ecda'
 pad(0,5.24,31.6,9.68,.111,'#8b8378','asphalt')
 // 将黄色禁停网格裁在门外的矩形内，避开花带和门卫室。
 const left=-15.9,right=15.5,back=4.94,front=9.91
 for(const z of [back,front])box((left+right)/2,.129,z,right-left,.013,.132,yellow,'line')
 for(const x of [left,right])box(x,.129,(back+front)/2,.132,.013,front-back,yellow,'line')
 for(let base=left-(front-back);base<right;base+=2.63){
  const a=Math.max(left,base),b=Math.min(right,base+front-back)
  for(const s of [-1,1]){
   const z=x=>s===1?back+x-base:front-x+base
   seg([a,z(a)],[b,z(b)],l=>box(0,.127,0,l,.014,.114,yellow,'line'))
  }
 }
 // 门内朝城上路的车道箭头及减速带。两边检查棚之间留出人行通路。
 for(const x of [-.44,3.74])box(x,.137,-3.2,.108,.013,7.06,yellow,'line')
 for(let i=0;i<15;i++){
  const x=-.157+i*.258
  box(x,.135,-5.08,.249,.066,.337,i%2?'#383939':'#d8b34e','block')
  box(x,.17,-5.08,.249,.015,.119,i%2?'#454640':'#ffde75','trim')
 }
 box(1.64,.147,-3.91,.138,.015,1.43,white,'line')
 face([[1.337,.155,-3.33],[1.623,.155,-2.64],[1.951,.155,-3.33]],white,'paint')
}

function guardWindow(x,z,angle,width){
 at(x,z,angle,()=>{
  const trim='#c7c6b9'
  box(0,1.938,0,width+.19,1.92,.11,trim,'metal')
  glass(0,1.938,-.029,width,1.78,0,false,false)
  const n=Math.ceil(width/.86)
  for(let i=0;i<=n;i++)box((i/n-.5)*width,1.938,.107,.048,1.81,.05,trim,'metal')
  box(0,2.487,.114,width,.054,.048,trim,'metal')
  box(0,1.001,.061,width+.27,.094,.292,'#d9cebb','stone')
 })
}

export function eastGate(){
 at(190,-9,PI/2,()=>{
  const c='#bb3c2f'
  W.part='东大门'
  zone('east',0,0,24,4,13)
  forecourt()
  nameWall()
  wall(-6.38,0,2.17,2.21,10.91,c,'brick')
  box(-6.38,12.67,0,2.28,2.14,2.28,c,'brick')
  for(let j of [-.8,.8])for(let i of [-.77,.77])box(-6.38+i,11.27,j,.391,.78,.38,c,'brick')
  for(let y of [10.91,11.61,13.76])box(-6.38,y,0,2.321,.065,2.327,'#74332e','metal')
  cyl(-6.38,14.022,0,.404,.57,'#cac4b9','metal',.372,16)
  for(const y of [6.43,7.38]){
   beam([-5.36,y,.61],[-5.014,y+.19,.61],.034,'#666760','metal')
   box(-5.014,y+.194,.61,.224,.172,.364,'#484a47','metal')
   box(-4.898,y+.194,.61,.013,.129,.292,'#dfd6bc','light')
  }
  for(let j of [-.82,.82])box(-6.38+j,14.06,0,.43,.93,1.99,c,'brick')
  ell(-6.38,14.575,0,.646,.646,.646,'#c6c9b8','metal','globe')
  cyl(-6.38,16.05,0,.289,2.39,'#d7d5bf','metal',.01,16)
  wall(8.52,-.88,5.94,5.46,3.33,c,'brick')
  guardWindow(8.744,1.887,0,4.183)
  guardWindow(8.43,-3.643,PI,4.482)
  guardWindow(5.523,-1.023,-PI/2,4.033)
  box(8.1,3.296,-.95,7.42,.104,6.819,'#d7d1c4','metal')
  for(let i=0;i<3;i++)box(5.627+i*2.49,3.223,2.139,1.173,.049,.106,'#fff3d3','light')
  box(8.1,3.54,-.95,7.34,.46,6.78,c,'brick')
  for(let j of [-1,1]){
   box(8.09+j*3.24,3.96,-.86,.817,.67,6.46,c,'brick')
   for(let k=0;k<9;k++){
    let t=k/9,u=(k+1)/9
    face([[8.1+j*t*3.2,3.687,2.474],[8.1+j*u*3.2,3.687,2.474],[8.1+j*u*3.2,3.74+u**3*.719,2.474],[8.1+j*t*3.2,3.74+t**3*.719,2.474]],c,'flat')
   }
  }
  box(5.938,1.709,1.958,1.09,3.14,.56,c,'brick')
  box(5.938,1.72,2.249,.956,2.387,.044,'#85724c','metal')
  sign('江西省大余中学',5.709,1.719,2.281,.457,2.303,'#28201d','#f4e5c9',0,'kai',true)
  sign('中共大余中学委员会',6.168,1.719,2.281,.409,2.303,'#942d26','#f4e5c9',0,'song',true)
  box(10.9,.741,1.903,.564,.422,.041,'#164b83','metal')
  sign('城上路',10.9,.854,1.931,.453,.125,'#ffffff','',0,'sans')
  sign('81',10.9,.665,1.931,.366,.192,'#ffffff','',0,'sans')
  for(let s of [-1,1]){
   let x=s*5.4
   for(let k=0;k<6;k++){
    let xx=x-s*k*.28
    box(xx,.93,-.51,.073,1.61,.155,'#87938f','metal')
    for(const z of [-.67,-.35]){
     box(xx,.91,z,.052,1.469,.053,'#bfbbb3','metal')
     box(xx,.176,z,.089,.181,.073,'#383c3e','metal')
    }
    box(xx,1.715,-.51,.075,.093,.407,'#c2c7c7','metal')
    if(k<5)for(let v of [-1,1])beam([xx,.91-.64*v,-.51],[xx-s*.28,.91+.64*v,-.51],.035,'#acb4ab','metal',6)
   }
   box(s*3.955,.9,-.51,.246,1.577,.536,'#68716f','metal')
   box(s*3.955,1.274,-.222,.176,.33,.052,'#914038','metal')
   block(s*4.664,-.51,1.596,.431,1.74)
  }
  // 从校内回望城上路，门口左右各有一座低矮的平顶遮棚。
  for(let side of [-1,1])at(side*6.18,-8.69,0,()=>{
   for(let s of [-1,1])for(let t of [-1,1]){
    wall(s*1.714,t*2.317,.092,.097,2.976,'#737970','metal')
    beam([s*1.71,2.57,t*2.32],[s*1.17,2.931,t*2.32],.037,'#afb0ac','metal',5)
   }
   box(0,3,0,4.745,.156,6.259,'#e9e9dc','metal')
   for(let k=-10;k<=10;k++)box(.219*k,3.089,0,.042,.04,6.211,'#cfcfc5','metal')
   for(let k of [-1,1]){
    box(k*2.381,2.914,0,.076,.228,6.316,'#d1d1c9','metal')
    box(0,2.885,k*2.324,4.476,.109,.084,'#999a96','metal')
   }
   box(side*.931,.808,.06,1.077,.099,2.78,'#948676','stone')
   for(let k of [-1,1])box(side*.931,.389,k*1.258,.963,.761,.131,'#777a76')
   block(side*.931,.06,1.077,2.78,.903)
   mark(0,0,4.745,6.259,'#c5c4be',4)
   shadow(0,0,7.61,7.19,.64,.21)
  })
  mark(-8.3,0,8,2.4,'#b05841',5)
  mark(8.35,-.61,6.66,6.4,'#b05841',5)
  shadow(0,0,35,10,.7,.12)
 })
}
