import {roadSection} from './academyRoad.js'
import {hillScale} from './dimensions.js'
import {yardXY,dormStart,yardCorners,yardTurn} from './fitnessPlan.js'

// 按鸟瞰图两条直线定宿舍区边界，横路端点由交点计算。
export const westEnd=yardXY(-102,-43),westBend=yardXY(-102,-230),westTip=[-175,-530]
const eastEnd=yardXY(...yardCorners[2]),eastTip=yardXY(0,dormStart)
function intersection([x,z],[a,b],level){
 return [x+(a-x)*(level-z)/(b-z),level]
}
const west=z=>z<westBend[1]?intersection(westBend,westTip,z):intersection(westEnd,westBend,z),east=z=>intersection(eastEnd,eastTip,z)
export const foodTurn=west(-322)
export const dormRoads={
 westDorm:[westTip,westBend,westEnd,[-38,-280],[-17,-279]],
 eastDorm:[eastTip,eastEnd]
}
// 蓝线总平面图。芷宾楼中心 (835,991) 对应 (0,-118)，图上楼栋长轴向右上。
// 按约 2.32 像素/米配准，交点落在实际柱廊净空和坡顶。每条支路只画一次。
// 书院双弯道和生活区东侧的路复用各自带标高的断面。
const northRoad=[westTip,[-148,-532],[-131,-553],eastTip]
// 每片大理石铺地首点为三角扇中心，其余点沿围合道路排列。
export const courts=[
 [[-65,-408],...northRoad,yardXY(...yardCorners[1]),yardTurn,[-17,-279],westEnd,westBend,westTip],
 [[-116,-309],[-169,-315],[-157,-324],[-119,-348],west(-363),foodTurn,[-66,-303],[-72,-282],[-82,-282],[-105,-276],[-126,-256],[-133,-254],[-145,-264],[-160,-297],[-169,-315]],
 [foodTurn,westEnd,[-72,-282],[-66,-303]]
]
export const lanes=[
 // 校门内侧横路、教学区两翼、办公楼前后
 [[-137,-6],[-96,-6],[-44,-7],[0,-8],[44,-8],[136,-6]],
 [[-137,-6],[-136,-48.5],[-134,-92],[-132,-132]],
 [[-132,-132],[-44,-134],[36,-134],[46,-132],[136,-132]],
 [[-44,-134],[-44,-80],[-44,-7]], [[-44,-80],[0,-78],[44,-80]],
 [[46,-132],[44,-92],[44,-55],[44,-8]],
 [[136,-6],[136,-55],[136,-92],[136,-132],[135,-195],[135,-212]],
 // 球场南沿止于看台北端，泳馆前与食堂西侧在书院外弯汇合
 [[-241.44,-137.28],[-239.9,-141.5],[-238,-145.6],[-235.6,-149.5],[-232.7,-153],[-229.2,-156.1],[-225.2,-158.6],[-220.8,-160.5],[-216.2,-161.6],[-211.2,-162],[-182.2,-162],[-163,-160],[-132,-157],[-132,-151]],
 [[-199,-248],[-158,-244],[-144,-246],[-126,-256]],
 [[-169,-315],[-160,-297],[-145,-264],[-133,-254],[-126,-256]],
 [[-169,-315],[-157,-324],[-119,-348],west(-363),foodTurn,[-66,-303],[-72,-282]],

 // 宿舍区两侧直路，保留楼间横路和山脚连接
 dormRoads.westDorm,
 northRoad,
 [west(-503),[-119,-499]],
 [west(-482),[-108,-477],east(-480)],
 [west(-443),east(-445)],
 [west(-405),[-53,-405],east(-405)],
 [west(-363),[-28,-363],east(-366)]
]
// 由南向北。倒数第二排在西侧另有一栋短楼，与东段错开。
export const dormRows=[
 [-8,-303,48],[-19,-342,84],[-44,-383,96],[-67,-422,96],
 [-85,-463,84],[-90,-501,52],[-136,-518,48],[-110,-536,48]
]

// 由环路走向山脚。折点为平台中心，首尾分别接两条道路。
export const stairHalf=1.5
export const academyStairs=[
 {name:'北梯',path:[[-46,-253],[-46,-266],[-57,-268],[-53,-282]],levels:[4.71,2.98,1.55,.11]},
 {name:'东北梯',apron:3.2,path:[[-17,-244],[-9,-254],[3,-248],[16,-258]],levels:[5.81,4.44,2.22,.11]}
]
for(const plan of academyStairs){
 plan.levels=plan.levels.map(h=>.11+(h-.11)*hillScale)
 plan.runs=plan.path.slice(1).map(([u,v],i)=>{
  const [x,z]=plan.path[i],length=Math.hypot(u-x,v-z),dx=(u-x)/length,dz=(v-z)/length
  const start=i?2.25:5.25,end=length-(i===2?5.5:2.25)
  const point=(s,t=0)=>[x+s*dx-t*dz,z+s*dz+t*dx]
  return {x,z,dx,dz,length,start,end,point,top:plan.levels[i],base:plan.levels[i+1]}
 })
}
// 就近取梯段断面，转角平台共用标高。栏外留土肩，再平滑接回原坡。
export function stairCut(x,z,h){
 if(x< -64||x>22||z> -238||z< -288)return h
 let best=6,target=h
 for(const {runs} of academyStairs)for(const r of runs){
  const u=x-r.x,v=z-r.z,s=u*r.dx+v*r.dz
  const along=Math.max(0,r===runs[0]?1.9+2*(3.25-s):-s,s-r.length)
  const dist=Math.hypot(along,v*r.dx-u*r.dz)
  if(dist>=best)continue
  best=dist
  const k=Math.max(0,Math.min(1,(s-r.start)/(r.end-r.start)))
  target=r.top+(r.base-r.top)*k-.09
 }
 if(best===6)return h
 const t=Math.max(0,Math.min(1,(6-best)/4.1,(roadSection(x,z,1).distance-3.6)/.16))
 return h+(target-h)*t*t*(3-2*t)
}

// 旧版山坡存档只有绝对高度。仅匹配原断面的步行点，仍由 stepY 检查落脚。
export function savedHillLevel(x,z,level,current){
 if(x< -111||x>16||z< -282||z> -132||level<=0||Math.abs(current-level)<=.32)return level
 return Math.abs(current-level*hillScale)<.18?current:level
}
