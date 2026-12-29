import {campuses} from '../data.js'
import {use} from '../world.js'
import {groundBase} from '../landscape.js'
import {oldSite} from '../old.js'
import {newSite} from '../new.js'
import {shots} from '../viewpoints.js'
import {campusLight,lightKeys} from '../sunlight.js'
import {covers} from '../coverSites.js'
import {skies,cssColor,seasonTint} from '../atmosphere.js'
import {lightZones} from '../nightZones.js'
export {skyGlow} from '../nightZones.js'
import {books} from '../bookList.js'

// 只取静态地图和公共模型字段。同学录、寄语、学生资料和个人存档都不参与导出。
export {modelData} from './modelData.js'
export {waterLayout} from '../art/waterStation.js'
export function publicSite(id){
 const c=campuses[id],w=use(c)
 groundBase(c)
 if(id==='old')oldSite();else newSite()
 const places=c.points.map(({id,name,x,z,vx,vz,tx,tz,pitch,rank})=>({id,name,x,z,vx,vz,tx,tz,pitch,rank}))
 const plan=w.plan.map(({x,r,w,d,pts,layer,round,paint})=>pts?{pts,w,paint,layer}:{x,r,w,d,layer,round,paint})
 const buildings=w.buildings.map(b=>({
  id:b.id,name:b.name,x:b.x,z:b.z,width:b.width,depth:b.d,heightPerFloor:b.H,
  levels:b.levels.map(({rooms},f)=>({floor:f+1,y:b.y(f),
   rooms:rooms.map(({index,unit,kind,open,cx,cz,w,axis,boardX})=>({index:index+1,unit,kind,open,cx,cz,width:w,axis,boardX}))
  }))
 }))
 const viewpoints=shots.filter(p=>p.site===id).map(({id,name,air,walk,room,poi,level,portrait,pivot,party,wall,night,dusk})=>({
  id,name,air,walk,room,poi,level,portrait,pivot,party:!!party,wall:!!wall,night:!!night,dusk:!!dusk
 }))
 return {
  schema:'dayu.campus.1',site:id,name:c.name,address:c.loc,epoch:c.stamp,unit:'m',northDegrees:c.angle*180/Math.PI,
  bounds:w.bounds,edge:c.edge,walkBoundary:w.edge,places,buildings,tour:c.tour,viewpoints,
  covers:covers[id].map(([name,x,z,y])=>({name,x,z,y})),trees:w.trees.map(([x,z,r])=>[x,z,r]),plan
 }
}
export function skyData(){
 const keys=['hour','sky','fog','hemi','base','light','halo','amb','key','cloud','day','far']
 const format=record=>Object.fromEntries(Object.entries(record).map(([k,v])=>
  [k,keys.slice(1,7).includes(k)?'#'+v.toString(16).padStart(6,'0'):v]))
 const palettes=skies.map(({id,name,top,rim,lit,beam,stretch,cover})=>({
  id,name,top:cssColor(top),rim:cssColor(rim),lit:cssColor(lit),beam:cssColor(beam),stretch,cover
 }))
 const zones=Object.fromEntries(Object.entries(lightZones).map(([site,values])=>[site,
  values.map(([name,x,z,radiusX,radiusZ,brightness])=>({name,x,z,radiusX,radiusZ,brightness}))]))
 const seasons=[80,172,266,355].map(day=>({day,leafTint:seasonTint(day)}))
 return {schema:'dayu.light.1',palettes,zones,seasons,keys:lightKeys.map(row=>format(Object.fromEntries(row.map((v,k)=>[keys[k],v])))),
  samples:['old','new'].flatMap(id=>[80,172,266,355].map(day=>({site:id,day,
   hours:Array.from({length:24},(_,i)=>format(campusLight(i*60,day,campuses[id].angle)))
  })))}
}
export {books}
