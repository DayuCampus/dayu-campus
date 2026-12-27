const es=require('esbuild')
const src=`
import {campuses} from './data.js'
import {use} from './world.js'
import {oldSite} from './old.js'
import {newSite} from './new.js'
import {groundBase} from './landscape.js'
import {BODY} from './nav.js'
import {stepY,inspectFloor,floorY} from './storey.js'
import {roomIndex} from './rooms/catalog.js'
import {arrive,cellInfo,codeOf} from './rooms/doors.js'
import {locatePeer} from './people/peers.js'
let count=0,fails=0
function issue(...args){if(fails++<35)console.log('FAIL',...args)}
for(const site of ['old','new']){
 const c=campuses[site],w=use(c)
 groundBase(c);if(site==='old')oldSite();else newSite()
 const check=(a,id)=>{
  if(!a)return issue(id,'No location')
  if(stepY(w,a.vx,a.vz,a.fy??floorY(w,a.vx,a.vz),BODY)==null)issue(id,'in wall',a.vx,a.vz)
 }
 let n=0
 for(const v of roomIndex.values()){
  if(v.building.site!==site)continue
  const info=cellInfo(w,v)
  if(v.building.wing&&!info)issue(v.id,'No wing')
  if(info&&codeOf(info.b,info.f,info.r)!==v.id)issue(v.id,'ID mismatch')
  for(let mode of [true,false]){
   let pos=arrive(w,v,mode)
   check(pos,v.id+(mode?' 门':' 室'))
  }
  for(let spot of (info?[1,2,3]:[0])){
   let a=locatePeer(w,{name:'测试',place:{room:v.id,site,spot,face:0,point:v.building.point}})
   check(a?.cam,v.id+':'+spot)
   if(info&&a){
    let r=inspectFloor(w,a.x,a.z,a.y)
    if(!r||r.f!==info.f||r.b.id!==info.b.id)issue(v.id,'错误楼层')
    else if(spot>=2&&info.r.unit&&r.r?.unit!==info.r.unit)issue(v.id,'不在预期教室',spot,r.r?.unit)
   }
   n++
  }
  count++
 }
 for(let p of c.points){
  const a=locatePeer(w,{name:'路人',place:{room:'',site,spot:0,point:p.id,face:0}})
  check(a?.cam,p.id)
 }
 console.log(site,n,'种站位',c.points.length,'地标')
}
console.log('编号',count,'问题',fails)
if(fails)process.exitCode=1
`
const js=es.buildSync({stdin:{contents:src,resolveDir:__dirname},bundle:true,platform:'node',format:'cjs',write:false}).outputFiles[0].text
Function('require',js)(require)
