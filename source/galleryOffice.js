// 楼厅北侧的两间办公室、芷宾楼贯通方向来自现场指认。内部开间和家具为示意。
import {at,box,cyl,sign,wall,mark} from './world.js'
import {PI} from './data.js'

const trim='#435761',white='#f5f3e9',oak='#b68b5c',green='#1c5d50'
export function furnishOffice(s,y,width){
 const {x,door,back}=s.office,mid=Math.abs(x),half=width/2,gap=.94
 // 与环廊共用局部平面。只在三层登记隔断和家具，不影响楼下通行。
 const obstacle=(u,z,w,d)=>{
  const a=mid+s.side*u,c=door+z
  s.walls.push([a-w/2,a+w/2,c-d/2,c+d/2])
 }
 at(x,door,0,()=>{
  mark(0,(back-door)/2,width,door-back,'#b37b62',4)
  box(0,2.94,0,width,.94,.19,white,'cream')
  box(0,2.48,0,2*gap+.18,.13,.23,trim)
  sign('办公室',0,2.85,.107,1.38,.39,white,green,0,'sans')
  for(const j of [-1,1]){
   const u=j*(gap+half)/2,w=half-gap
   obstacle(u,0,w,.18)
   box(u,1.23,0,w,2.46,.18,white,'cream')
   box(u,.48,.09,w,.96,.055,'#d2d7cf','block')
   box(u,.1,.12,w,.2,.08,'#777f7d')
   box(j*gap,1.24,0,.13,2.48,.23,trim)
   box(u,1.75,.1,2.35,1.15,.085,trim)
   box(u,1.75,.15,2.21,1.02,.025,'#94acb4','glass')
   box(u,1.75,.18,.05,1.04,.055,trim)
   box(u,1.99,.18,2.25,.055,.055,trim)
   box(u,1.16,.17,2.51,.07,.24,white)
   // 双侧办公桌，中间通道从门口直达窗前。
   const p=j*2.23
   obstacle(p,-3.02,2.04,1.96)
   box(p,.77,-2.65,2.04,.09,.92,oak,'wood')
   box(p,.46,-2.28,1.93,.54,.075,'#98714f','wood')
   for(const m of [-1,1])box(p+m*.91,.37,-2.65,.11,.74,.85,oak,'wood')
   box(p,.43,-3.6,.56,.095,.55,trim)
   box(p,.78,-3.85,.57,.64,.08,trim)
   for(const m of [-1,1])for(const n of [-1,1])cyl(p+.21*m,.2,-3.6+.2*n,.024,.4,trim)
   box(p,.85,-2.62,.39,.055,.32,trim)
   box(p,1.04,-2.58,.068,.37,.07,trim)
   box(p,1.22,-2.58,.68,.43,.066,'#343c40')
   box(p,1.22,-2.618,.62,.37,.014,'#748fa2')
   for(let i=0;i<6;i++)box(p+.63*j,.841+i*.042,-2.68+i*.006,.38,.04,.49,i%2?white:'#436f6a')
   box(p-.63*j,.841,-2.7,.32,.033,.42,white)
  }
  const u=s.side*(half-.56)
  obstacle(u,-3.02,.65,3.2)
  box(u,1.01,-3.02,.65,2.02,3.2,'#abb4ad','metal')
  for(let i=-2;i<=2;i++){
   box(u-s.side*.33,1,-3.02+i*.62,.04,1.91,.59,'#dce0d9')
   box(u-s.side*.37,1.07,-2.82+i*.62,.05,.23,.055,trim)
  }
 },y)
}

// 办公楼原为整块实体，保留首层碰撞和其余楼层，仅掏出三层横廊。
export function officeShell(w,d,h,col,z,width,y){
 const top=y+3.1,half=width/2
 wall(0,0,w,d,y,col,'brick')
 box(0,(top+h)/2,0,w,h-top,d,col,'brick')
 for(const k of [-1,1]){
  const edge=z+k*half,end=k*d/2
  box(0,(y+top)/2,(edge+end)/2,w,top-y,Math.abs(end-edge),col,'brick')
  at(0,edge,k===1?PI:0,()=>{
   box(0,1.55,.04,w,3.1,.1,white,'cream')
   box(0,.53,.1,w,1.06,.06,'#c8d1cb','block')
   box(0,1.08,.12,w,.05,.08,'#939f99')
   box(0,.09,.13,w,.18,.08,'#697673')
   for(let i=-4;i<=4;i++){
    const x=i*8
    box(x,1.21,.13,1.36,2.42,.1,trim)
    box(x,1.16,.19,1.19,2.32,.04,'#ad8056','wood')
    box(x,1.72,.22,.94,.78,.04,'#617683','glass')
    box(x+.45,1.02,.25,.14,.04,.06,'#bfc1bf','metal')
    for(let j of [-1,1]){
     box(x+j*2.27,1.86,.12,2.32,1.09,.05,trim)
     box(x+j*2.27,1.86,.16,2.21,.97,.04,'#819299','glass')
     box(x+j*2.27,1.86,.19,.053,1,.04,trim)
    }
   }
  },y)
 }
 at(0,z,0,()=>{
  mark(0,0,w,width,'#d8c6a1',4.1)
  box(0,.004,0,w,.012,width,'#dad7ce','floor')
  box(0,3.1,0,w,.08,width,white)
  for(let i=-8;i<=8;i++){
   box(i*4.3,3,0,.47,.08,1.53,white)
   box(i*4.3,2.95,0,.4,.025,1.44,'#fffde9','light')
  }
  for(const k of [-1,1]){
   at(k*w/2,0,-k*PI/2,()=>{
    box(0,2.82,0,width,.42,.24,white)
    sign('芷宾楼 · 三层',0,2.81,-.13,1.8,.31,white,green,PI,'sans')
    sign(k>0?'丽泽楼':'萤竹楼',0,2.81,.13,1.43,.32,white,green,0,'sans')
   })
  }
 },y)
}
