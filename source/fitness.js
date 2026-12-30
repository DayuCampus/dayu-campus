import {W,face,polyMark,at,box,cyl,ell} from './world.js'
import {yardRoads} from './fitnessPlan.js'

// 保留图中两块空地，不给未标用途的场地添加跑道、匝道或车位。
export function fitness(drawRoad){
 W.part='生活区东侧场地'
 for(const pts of [
  [[17,-277],[66,-312],[93,-273],[36,-239]],
  [[143,-194],[166,-216],[193,-161],[143,-148]]
 ]){
  face(pts.map(([x,z])=>[x,.035,z]),'#c9bd99','stone')
  polyMark(pts,'#e7e0c5',1)
 }
 for(const path of Object.values(yardRoads))drawRoad(path,5.6)
 for(const [x,z] of [[41,-354],[49,-342],[58,-328],[77,-292],[88,-278],[108,-247]]){
  at(x,z,0,()=>{
   cyl(0,2.62,0,.09,5.24,'#65716f','metal')
   box(0,5.11,0,.62,.13,.62,'#444f51','metal')
   ell(0,5.31,0,.25,.2,.25,'#fff6da','light')
  })
 }
}
