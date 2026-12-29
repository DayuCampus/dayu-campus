import {W,at,box,ell,beam,face,block,mark,pad} from './world.js'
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
