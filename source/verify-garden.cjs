const esbuild=require('esbuild')
const src=`
import assert from 'node:assert/strict'
import {oldSite} from './old.js'
import {newSite} from './new.js'
import {groundBase} from './landscape.js'
import {BODY,Navigator} from './nav.js'
import {use,envelopes} from './world.js'
import {campuses} from './data.js'
import {arrive,groupNames} from './rooms/doors.js'
import {byCode} from './rooms/catalog.js'
import {recollections} from './rooms/memories.js'
import {stepY,floorY,route3} from './storey.js'
import {homeY,roomPose} from './decks.js'
let failures=[]
const check=(v,...message)=>{if(!v)failures.push(message)}
function test(id){
 const w=use(campuses[id]);groundBase(w.data)
 if(id==='old')oldSite();else newSite()
 w.nav=new Navigator(w)
 const areas=envelopes(w)
 let tested=0,overlaps=0
 for(let [key,group]of Object.entries(w.batches)){
  let [tag,mat]=key.split(':')
  if(!['leaves','canopy','bark'].includes(mat))continue
  for(const [[x,y,z],[sx,sy,sz],,,q]of group){
   let r=Math.max(sx,sz)*(tag==='plane'?.5:1)
   let dx=r+(q?Math.abs(q[0])*sy*.5:0),dz=r+(q?Math.abs(q[2])*sy*.5:0)
   for(const [l,e,n,s,h]of areas){
    tested++
    if(x+dx>l&&x-dx<e&&z+dz>n&&z-dz<s&&y-sy>0&&y-sy<h)overlaps++
   }
  }
 }
 console.log(id,'plant bounds tested',tested,'adjusted',w.trimCount,'overlaps',overlaps)
 check(!overlaps,'trees',id,overlaps)
 if(id==='new')return
 function pass(x,start,end,title,y0=floorY(w,x,start)){
  let y=y0,N=Math.ceil(Math.abs(end-start)/.074)
  for(let i=0;i<=N;i++){
   let z=start+(end-start)*i/N
   const p=stepY(w,x,z,y,BODY)
   if(p==null||Math.abs(p-y)>.249||Math.abs(p-y0)>.34){let bars=w.obs.filter(o=>Math.abs(x-o.x)<o.w+BODY&&Math.abs(z-o.z)<o.d+BODY).map(o=>[o.x,o.z,o.w,o.d,o.b,o.h].map(v=>+v.toFixed(3)))
    failures.push([title,'blocked',x,z,y,p,JSON.stringify(bars)]);return}
   y=p
  }
 }
 let count=0
 for(let b of w.buildings)for(let s of b.stairs)if(s.rear){
   count++
   for(let k of [-.22,0,.22]){
    const x=s.x-1.06+k
    pass(x,b.N-7,b.F+1,b.id+' rear')
    pass(x,b.F+1,b.N-7,b.id+' return')
   }
   check(stepY(w,s.x+1,b.N,homeY,BODY)==null,b.id,'stair left')
 }
 assert.equal(count,3)
 let li=w.buildings.find(b=>b.id==='li')
 assert(Math.abs(li.stairs[1].x-li.x-5.70)<.1&&Math.abs(li.stairs[0].x-li.x+5.70)<.1)
 for(let d of [0,-2.694,2.694])pass(li.x+d,li.N-2,li.F+1,'B103')
 for(let l of li.levels)for(let r of l.rooms)if(r.kind==='C'){
  const dir=[-1,1,-1,-1,1][r.index]
  assert.equal(Math.sign(r.boardX-r.x),dir)
  assert.equal(Math.sign(roomPose(li,l.f,r).tx-r.x),dir)
 }
 for(let x of [-42.4,-42.4-4.17,-42.4+4.17])pass(x,42.9,22,'library')
 for(let x of [-42.4+9.18,-42.4+15.12])pass(x,41.55,36.81,'service')
 const labels=groupNames(recollections,'')
 assert.equal(labels.size,52)
 for(let [key,label]of labels){
  let p=arrive(w,byCode(key),true)
  check(p&&stepY(w,p.vx,p.vz,p.fy??floorY(w,p.vx,p.vz),BODY)!=null,key,'approach',p?.vx,p?.vz)
 }
 assert.equal(w.flags.filter(f=>f[4]==='school').length,2)
 assert.equal(w.flags.filter(f=>f[4]==='national').length,1)
}
test('old');test('new')
if(failures.length){console.log(failures.slice(0,28));throw Error(failures.length+' failures')}
console.log('PASS rear, stairs, arch, library, flags, trees, desks, memories')
`
eval(esbuild.buildSync({stdin:{contents:src,resolveDir:process.cwd()},bundle:true,write:false,format:'iife',platform:'node'}).outputFiles[0].text)
