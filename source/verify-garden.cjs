const esbuild=require('esbuild')
const src=`
import assert from 'node:assert/strict'
import {dormAxis,dormFront} from './heritage.js'
import {oldSite} from './old.js'
import {yardRoofs} from './cycleShelters.js'
import {newSite} from './new.js'
import {groundBase} from './landscape.js'
import {BODY,Navigator} from './nav.js'
import {use,envelopes} from './world.js'
import {campuses,trackRoad,courtEast,oldCourt,ground,trackSite,diningRoad,oldEdge,inside} from './data.js'
import {brickHouse,oldHalls,diningWestZ} from './dimensions.js'
import {riverDeck,historicBank} from './riverWalls.js'
import {arrive,groupNames} from './rooms/doors.js'
import {byCode} from './rooms/catalog.js'
import {recollections} from './rooms/memories.js'
import {stepY,floorY,route3,stairFlight} from './storey.js'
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
 // 按步行的碰撞半径双向试走，不只比较模型和地图上的端点。
 function traverse(pts,title,limit=.26){
  for(const path of [pts,pts.slice().reverse()]){
   let y=path[0][2]??floorY(w,...path[0])
   for(let j=1;j<path.length;j++){
    const [x,z]=path[j-1],dx=path[j][0]-x,dz=path[j][1]-z,n=Math.ceil(Math.hypot(dx,dz)/.1)
    for(let k=1;k<=n;k++){
     const u=x+dx*k/n,v=z+dz*k/n,h=stepY(w,u,v,y,BODY)
     if(h==null||Math.abs(h-y)>limit){failures.push([title,u,v,y,h]);return}
     y=h
    }
   }
  }
 }
 assert.equal(oldCourt.drop,1)
 assert.equal(oldCourt.steps,4)
 for(const [x,z] of [[-120,-80],[-115,-127],[-115,-139],[-117,-158],[-93.78,-138.98],[-92.4,-156],[trackSite.x,trackSite.z]])assert(Math.abs(ground(x,z,'old')+1)<1e-8)
 for(const z of [-123,-96,-82,-44,-35]){
  const x=courtEast(z)
  traverse([[x+1,z],[x-3,z]],'court east')
  for(let j=0;j<=4;j++)assert.equal(w.height(x-(j+.5)*oldCourt.run/4,z)+j/4,0)
 }
 for(const x of [-145,-121,-99])traverse([[x,-29],[x,-36]],'court south')
 traverse(trackRoad,'corner slope',.025)
 traverse([[-92,-124],[-113,-131],[-109,-142]],'level court link',.001)
 const b=brickHouse
 check(!w.steps.some(({p:[x,z]})=>x>b.x&&x<b.x+20&&Math.abs(z-b.z-4)<2.8),'no stair at bastion')
 check(!w.steps.some(({p:[x,z]})=>Math.hypot(x+118.24,z+191.24)<9),'stage without stairs')
 traverse([...riverDeck.slice(1),[126,-60],[140,-56.7],[165,-51],[192,-45]],'river wall and ramp',.1)
 assert.equal(w.height(...riverDeck[3])-w.height(trackSite.x,trackSite.z),3)
 check(w.obs.some(o=>Math.abs(o.h-1.51)<.001&&Math.abs(o.x-historicBank[0][0])<5),'historic riverside wall')
 traverse([[-16,-57.32],[-16,-80]],'dorm gate')
 const {dormK:K,dormL:L,dormM:M,dormN:N}=oldHalls
 assert.equal(N.z,K.z)
 assert(Math.abs(L.z-K.z-21.3)<.1&&Math.abs(K.z-M.z-15.7)<.1)
 const lastDoor=M.z+1.9
 for(const x of [dormAxis,dormAxis-.74,dormAxis+.74])traverse([[x,96],[x,lastDoor]],'south gate to last dorm')
 traverse([[-34,-79.9],[-24,-79.9]],'east partition arch')
 traverse([[-68,-99.8],[-35,-99.8]],'riverside dorm gap')
 traverse([[-73,-57.32],[8,-57.32]],'outside dorm wall')
 traverse([[-16.64,-57.32],[-16.64,-61.12],[-10,-61.12],[-4,-62.31]],'gate house side door')
 traverse([[-16.64,-63.6],[-13,-79],[-6,diningWestZ],[6,diningWestZ],[6,-86.62],[44.5,-86.62]],'courtyard to dining west door and north aisle')
 check(!w.walk(2.18,-86.95,BODY),'former west entrance closed by window')
 for(const dz of [-1.45,0,1.45])traverse([[-4,diningWestZ+dz],[7,diningWestZ+dz]],'west entrance clearance')
 for(let x=-19.8;x<=-13.04;x+=.2)check(w.clear([x,-58],[x,-64.6],BODY),'open beside gate house',x)
 for(let x=-12.5;x<=2.2;x+=.1)check(!w.clear([x,-58],[x,-64.6],BODY),'gap beside gate house',x)
 check(!w.walk(-12.52,-62.67,BODY),'west window of gate house')
 traverse([[-71,-61.43],[-30,-61.43]],'inside dorm wall')
 check(!w.walk(-33,dormFront,BODY)&&!w.walk(-52,dormFront,BODY),'solid dorm walls')
 check(!w.walk(-76,-90,BODY)&&!w.walk(-24,dormFront,BODY),'dorm perimeter')
 check(!w.plan.some(p=>p.paint==='#fcfbef'&&p.pts?.some(([x,z])=>x> -73&&x< -15&&z< -112&&z> -130)),'unverified dorm back road')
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
 for(const key of ['south','library','li'])assert.equal(w.zones.find(a=>a.id===key).p[0],dormAxis)
 assert(Math.abs(li.levels[0].rooms.find(r=>r.kind==='P').x-dormAxis)<1e-6)
 assert(Math.abs(li.stairs[1].x-li.x-5.70)<.1&&Math.abs(li.stairs[0].x-li.x+5.70)<.1)
 for(let d of [0,-2.694,2.694])pass(li.x+d,li.N-2,li.F+1,'B103')
 for(const s of li.stairs){
  check(!w.clear([s.x,li.F+1],[s.x,li.hall],BODY),'solid wall in front of stair',s.x)
  const first=stairFlight(li,s,0),upper=stairFlight(li,s,1)
  assert.equal(first.filter((p,i)=>i&&p[2]>first[i-1][2]).length,2,'exactly two ascending flights')
  assert.equal(first[1][1],first[2][1])
  assert(first[1][1]>li.B&&first[1][1]<li.front,'first flight beside the front corridor')
  traverse([[s.l,li.hall],[s.r,li.hall]],'clear corridor alongside handrails')
  assert((first[2][0]-first[1][0])*(s.x-li.x)>0&&first[2][2]>first[1][2])
  assert(upper[1][0]===upper[2][0]&&upper[2][1]<upper[1][1])
  traverse([[li.x,li.F+2],[li.x,first[0][1]],...first],'lateral stair from centre passage')
  check(!w.walk(s.x,li.front,BODY),'cannot cross corridor handrail')
 }
 for(let l of li.levels)for(let r of l.rooms)if(r.kind==='C'){
  const dir=[-1,1,-1,-1,1][r.index]
  assert.equal(Math.sign(r.boardX-r.x),dir)
  assert.equal(Math.sign(roomPose(li,l.f,r).tx-r.x),dir)
 }
 for(let x of [dormAxis,dormAxis-4.17,dormAxis+4.17])pass(x,42.9,22,'library')
 // 三跨在柱间横向连通，不能被纵深方向的实墙隔断。
 for(const z of [26.1,31.05,36]){
  for(let i=-44;i<=44;i++){
   const x=dormAxis+i*.1
   check(stepY(w,x,z,floorY(w,x,z),BODY)!=null,'library cross aisle',x,z)
  }
 }
 for(let x of [dormAxis+9.18,dormAxis+15.12])pass(x,41.55,36.81,'service')
 // 食堂东侧五块招牌朝西，面向窗口从左到右即从北到南。
 const menus=['口口鲜','正宗兰州拉面','关东水煮','石磨肠粉','老台門']
 const stalls=w.signs.filter(s=>s.part==='食堂 · 一层'&&menus.includes(s.t)).sort((a,b)=>a.p[2]-b.p[2])
 assert.deepEqual(stalls.map(s=>s.t),menus)
 for(const s of stalls)check(s.p[0]>40&&Math.sin(s.a)<-.99,'east counter',s.t,s.p,s.a)
 // 正门直通餐厅中轴，西门对着宿舍，东门与招牌齐平。南面两旁原来的门已复原为窗。
 pass(24.5,-54.1,-89.5,'main dining entrance')
 for(const z of [-57.2,-56.5,-54.1])check(w.clear([0,z],[76,z],BODY),'road in front of dining hall',z)
 for(const [x,n] of yardRoofs)if(x<=47)check(n+59.66>=6,'canopy clearance',x,n)
 for(const x of [10.9,38.1])check(!w.walk(x,-62.244,BODY),'south window open',x)
 for(const s of stalls)check(s.p[0]>46.4,'counter recessed behind corridor',s.t)
 check(w.clear([24.5,-77],[53,-77],BODY),'east dining passage')
 check(route3(w,[-6,diningWestZ],[51,-77]),'west entrance to east courtyard')
 for(const x of [52,56.5,57.4])pass(x,-77,-56.5,'open yard outside east door')
 // 同一片棚下的车列应始终留出中线。13 号有实拍的树池，绕行走邻棚。
 traverse(diningRoad,'food hall to east gate')
 traverse([[.7,-21.53],[78.8,-21.53],[81,-20.28],[112.8,-20.28]],'narrow passage behind classrooms')
 for(const [x,,z] of yardRoofs){
  const gap=(x<79?-20.42:-19.08)-z
  check(gap>1.8&&gap<2.5,'rear clearance',x,gap)
 }
 check(!w.walk(122.06,-33.34,BODY),'stones at bend')
 assert.equal(yardRoofs.length,18)
 const roofs=w.plan.filter(p=>p.layer===3.25&&p.w)
 assert.equal(roofs.length,26)
 for(const {x:[x,z],r,w:width,d} of roofs){
  const c=Math.cos(r),s=Math.sin(r)
  const local=(u,v)=>[x+c*u+s*v,z-s*u+c*v]
  for(const a of [-1,1])for(const b of [-1,1])check(inside(oldEdge,...local(a*width/2,b*d/2)),'roof outside wall',x,z)
  if(width<4||x<0||x>130){
   const u=width<4?-.91:0
   traverse([local(u,-d/2),local(u,d/2)],'shelter aisle '+x)
  }
 }
 for(const [x,n,s,width,number] of yardRoofs){
  if(number!==13&&!(width<4))pass(x,n+.3,s-.3,'bike aisle')
 }
 check(w.trees.some(([x,z,r])=>x>14&&x<21&&z< -58.5&&z> -60.35&&r>=8),'camphor on right of dining exit')
 check(w.trees.some(([x,z,r])=>Math.hypot(x+73.75,z+56.14)<3&&r>=12),'large camphor beside court')
 for(const [x,z] of w.trees)for(const [u,n,s,width=4.9,number] of yardRoofs){
   if(Math.abs(x-u)<width/2&&z>n&&z<s)
    check(number===13&&Math.abs(x-u)<.1,'tree through roof',x,z)
 }
 pass(28.625,-89.5,-63.5,'dining cross aisle')
 pass(42.15,-87.5,-67.5,'counter queue')
 check(route3(w,[28.625,-77],[49,-77]),'route from dining aisle through raised shutter to yard')
 // 中间过道穿过卷帘门直达东墙外，另一条通至售卖窗前。
 for(const [z,end] of [[-77,49],[-79.5,42.15]])for(let i=0;i<=Math.ceil((end-28.625)*10);i++){
   const x=28.625+i*.1
   check(stepY(w,x,z,floorY(w,x,z),BODY)!=null,'east dining aisle',x,z)
 }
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
console.log('PASS rear, steps, ramp, bastion, river, dorm, arch, library, flags, trees, desks, memories')
`
eval(esbuild.buildSync({stdin:{contents:src,resolveDir:process.cwd()},bundle:true,write:false,format:'iife',platform:'node'}).outputFiles[0].text)
