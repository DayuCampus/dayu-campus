const esbuild=require('esbuild')
const src=`import {campuses,len,inside} from './data.js'
import {use} from './world.js'
import {Navigator,guidePath,BODY} from './nav.js'
import {route3} from './storey.js'
import {groundBase} from './landscape.js'
import {oldSite} from './old.js'
import {newSite} from './new.js'
const round=a=>a.map(t=>Math.round(t*100)/100)
for(let id of ['old','new']){
 let c=campuses[id],w=use(c);groundBase(c);if(id==='old')oldSite();else newSite()
 let buckets=new Map()
 for(let [tag,vs] of Object.entries(w.batches)){
  let box=tag.startsWith('box'),cyl=tag.startsWith('cyl')
  if(!box&&!cyl)continue
  for(let [p,d,col,a,q] of vs){
   if(q)continue
   let [x,y,z]=p,[dx,dy,dz]=d
   if(y+dy*.5<1.4+w.height(x,z)||y-dy*.5>2+w.height(x,z))continue
   const s=Math.sin(a),co=Math.cos(a)
   let obj={x,y,z,dx:dx*(box?.5:1),dy:dy*.5,dz:dz*(box?.5:1),co,s,tag,cyl}
   let b=Math.hypot(dx,dz)*.5+.52
   for(let i=Math.floor((x-b)/6);i<=Math.floor((x+b)/6);i++)for(let j=Math.floor((z-b)/6);j<=Math.floor((z+b)/6);j++){
    let k=i*1e4+j
    if(!buckets.has(k))buckets.set(k,[])
    buckets.get(k).push(obj)
   }
  }
 }
 let check=(x,z,r,base)=>{
  let arr=buckets.get(Math.floor(x/6)*1e4+Math.floor(z/6))||[],h=w.height(x,z)+base
  return arr.find(o=>Math.abs(h-o.y)<o.dy+r&&(o.cyl?Math.hypot(x-o.x,z-o.z)<o.dx+r:Math.abs((x-o.x)*o.co-(z-o.z)*o.s)<r+o.dx&&Math.abs((x-o.x)*o.s+(z-o.z)*o.co)<r+o.dz))
 }
 let hits=new Set(),log=(label,o,x,z)=>{
   if(!o||hits.has(o))return
   hits.add(o);console.log(id,label,'at',round([x,z]),o.tag,round([o.x,o.y,o.z]),'size',round([o.dx*2,o.dy*2,o.dz*2]))
 }
 for(let p of c.points){
  let a=[p.vx,p.vz],b=[p.tx,p.tz],d=len(a,b)
  for(let f=0;f<Math.min(3,d);f+=.1){
   let x=a[0]+(b[0]-a[0])*f/d,z=a[1]+(b[1]-a[1])*f/d
   log(p.id,check(x,z,.121,1.82),x,z)
  }
 }
 let prev=c.start.slice(0,2),nav=w.nav=new Navigator(w)
 function probe(path,label){
  if(!path)return
  for(let i=1;i<path.length;i++){
   let a=path[i-1],b=path[i],d=len(a,b)
   for(let j=0;j<d;j+=.16){
    let x=a[0]+(b[0]-a[0])*j/d,z=a[1]+(b[1]-a[1])*j/d
    let ob=check(x,z,.14,1.76)
    log(label,ob,x,z)
   }
  }
 }
 for(let key of c.tour){
  let p=c.points.find(q=>q.id===key),path=guidePath(w,prev,p)
  probe(path,'tour '+key)
  prev=[p.vx,p.vz]
 }
 if(process.argv.includes('all'))for(let p of c.points)for(let q of c.points)if(p!==q)probe(route3(w,[p.vx,p.vz],[q.vx,q.vz]),p.id+' → '+q.id)
 for(let x=w.bounds[0];x<w.bounds[2];x+=.42)for(let z=w.bounds[1];z<w.bounds[3];z+=.39){
  if(!w.walk(x,z,BODY))continue
  let ob=check(x,z,.038,1.82)
  if(ob)log('free',ob,x,z)
 }
 console.log(id,'intersections',hits.size)
 if(hits.size)process.exitCode=1
}
`
eval(esbuild.buildSync({stdin:{contents:src,resolveDir:process.cwd()},bundle:true,write:false,format:'iife',platform:'node'}).outputFiles[0].text)
