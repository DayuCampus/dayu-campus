import {W,at,box,ell,beam,face,block,mark,pad,seg,stair,lineMark} from './world.js'
import {ground,rng} from './data.js'
import {steps} from './architecture.js'
import {tree,lamp} from './landscape.js'

// 道源书院前的中段是白色斜墙，须从两翼绕行。各段标高由 data.js 的同一断面给出。
export function terrace(){
 const X=-53,g=t=>ground(X,-t,'new'),rand=rng(24819)
 const edge='#e3ddcf',warm='#be8965'
 at(X,0,0,()=>{
  W.part='道源书院 · 台地'
  function flight(x,start,end,width,count,color){
   const low=g(start)+.071,high=g(end)+.071
   steps(x,-(start+end)/2,width,end-start,high-low,count,low,color)
   for(const side of [-1,1]){
    const u=x+width*.5*side
    beam([u,low+.054,-start],[u,high+.054,-end],.117,edge,'stone',6)
   }
  }
  function landing(a,b,width){
   const h=g(a)+.079
   pad(0,-(a+b)/2,width,b-a+.024,h,'#d4cec5','stone')
   mark(0,-(a+b)/2,width,b-a,'#ded1bf',2)
  }
  flight(0,158,174,9.04,23,warm)
  landing(174,177,60)
  landing(192,195.5,34.2)
  const front=-176.992,back=-192.017,low=g(177)+.094,high=g(192)+.194
  face([[-7.13,low,front],[7.13,low,front],[6.23,high,back],[-6.23,high,back]],'#f2f0ee','stone')
  for(let i=0;i<5;i++){
   let d=i/5
   block(0,front-(i+.5)*3,14.3-1.8*d,3.024,high+.236)
  }
  mark(0,-184.5,13.4,15,'#e5e4dc',2)
  for(let [y,z,r] of [[low,front,7.13],[high,back,6.23]]){
   box(0,y+.057,z,2*r+.245,.172,.192,edge,'stone')
  }
  for(let i of [-1,1]){
   beam([7.13*i,low+.064,front],[6.23*i,high+.064,back],.135,edge,'stone',5)
   flight(11.15*i,177,192,7.1,23,'#c9bbae')
   tree(22.3*i,-158,5.28,'regular',g(158)-.025)
   // 两侧宽阶席，深色嵌条间隔错开，东端不跨入环山路。
   const width=14,x=23*i
   const run=i===1?13:15
   steps(x,-177-run/2,width,run,g(192)-g(177),23,g(177)+.071,'#d6d0c4')
   beam([30*i,g(177)+.12,-177],[30*i,g(192)+.12,-177-run],.18,'#93674c','block',6)
   for(let k=2;k<23;k+=4){
    const t=(k+1)/23
    for(let u of [-4.4,0,4.4]){
     box(x+u+i*(k%8===2?.48:-.48),g(177+15*t)+.085,-177-run*(k+.53)/23,3.06,.042,.21,'#84766d','stone')
    }
   }
   for(let d of [159,165.2,171.8,193.51,197.6,201.3]){
    if(i===1&&d===193.51)continue // 环山路接入东平台
    let x=(d<174?6.976:d>195?8.59:18)*i
    const y=g(d)
    for(let j=0;j<6;j++){
      ell(x+rand()*1.04-.52,y+.46+rand()*.34,-d+rand()*.82-.41,.65,.59,.72,['#749d3c','#739044','#637d34'][j%3],'hedge','bush')
    }
    block(x,-d,1.48,1.38,y+1.11)
   }
   for(let n=0;n<9;n++){
    const x=(11.9+n*1.195)*i
    ell(x,9.84,-202.434+rand()*.29,.82,.522,.82,n%2?'#5f792e':'#77933b','hedge','bush')
   }
   lamp(22.96*i,-151.674,6.2,2,g(151.674))
  }
  flight(0,195.5,203,11.83,17,'#c6b5a7')
 })
}

// 从东面向西看，坡中向右（北）折，再折向西。折点、级数按航拍与现有环路标高估算。
// 门柱用书院局部坐标，梯段用校园坐标。三米净开口和东园挡墙共用两端点。
const half=1.5,upperZ=-236,lowerZ=-226,turnX=6.5
export const eastGate=[-half,half].map(d=>[28,upperZ+224+d])
export function northEastStairs(top){
 W.part='道源书院 · 东北折梯'
 const gateX=eastGate[0][0]-53
 const stone='#d9d2bf',brick='#996855',cap='#f0e9d9',metal='#53483f'
 function rail(a,b,low,high=low){
  seg(a,b,l=>{
   // 侧墙下埋到草坡，石压顶与扶手沿踏步坡度连续上升。
   const p=-l/2,q=l/2
   face([[p,low-3,0],[q,high-3,0],[q,high+.23,0],[p,low+.23,0]],brick,'block')
   for(const [h,r,c] of [[.24,.105,cap],[.57,.024,metal],[1.01,.047,metal]]){
    beam([p,low+h,0],[q,high+h,0],r,c,'metal',8)
   }
   const n=Math.ceil(l/1.26)
   for(let k=0;k<=n;k++)box(p+l*k/n,low+(high-low)*k/n+.62,0,.057,.81,.057,metal,'metal')
   block(0,0,l,.18,high+1.06,low-3)
  })
 }
 function flight(x,z,run,rise,count,y,north=false){
  at(x,z,north?0:Math.PI/2,()=>{
   steps(0,-run/2,half*2-.08,run,rise,count,y,stone)
   for(const s of [-half,half])rail([s,0],[s,-run],y,y+rise)
  })
 }
 function turn(z,y,dir){
  at(turnX,z,0,()=>{
   box(0,y-1.5,0,2.92,3,2.92,brick,'block')
   pad(0,0,2.92,2.92,y+.016,stone,'stone')
   stair(0,0,3,3,y,y)
   mark(0,0,3,3,stone,3)
   rail([-dir*half,-half],[-dir*half,half],y)
   rail([-half,dir*half],[half,dir*half],y)
  })
 }
 const foot=28,first=3.98,second=4.95
 const outer=-6,inner=-18
 const roadEast=ground(outer,upperZ,'new')+.066,roadWest=ground(inner,upperZ,'new')+.068
 pad(34,lowerZ,12,3,.104,stone,'stone')
 flight(foot,lowerZ,foot-turnX-half,first-.07,26,.07)
 turn(lowerZ,first,1)
 flight(turnX,lowerZ-half,lowerZ-upperZ-2*half,second-first,7,first,true)
 turn(upperZ,second,-1)
 flight(turnX-half,upperZ,turnX-half-outer,roadEast-second,9,second)
 // 环路本身保持原有横坡和车道净宽，两侧踏步止于路肩。
 // 石铺路肩贴着地形收进沥青面下，避免梯口与路缘之间露出草地。
 const edge=(x,d)=>[x,ground(x,upperZ+d,'new')+.078,upperZ+d]
 for(let x=inner;x<outer;x+=.5){
  for(const d of [-half,half])face([edge(x,0),edge(x,d),edge(x+.5,d),edge(x+.5,0)],stone,'stone')
 }
 flight(inner,upperZ,inner-gateX,top-roadWest,23,roadWest)
 // 收口石遮住步道面层与末级之间的高差。
 box(gateX,top+.054,upperZ,.14,.132,half*2,cap,'stone')
 lineMark([[42,lowerZ],[turnX,lowerZ],[turnX,upperZ],[gateX-1,upperZ]],3,'#eee3d0',3)
}
