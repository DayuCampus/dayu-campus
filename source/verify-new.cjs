const src=`
import {strict as assert} from 'node:assert'
import {campuses,len} from './data.js'
import {use} from './world.js'
import {groundBase} from './landscape.js'
import {Navigator,guidePath,BODY} from './nav.js'
import {stepY,route3} from './storey.js'
import {washApproach,wrongSide} from './washroomPlan.js'
import {codeOf,cellInfo} from './rooms/doors.js'
import {byCode} from './rooms/catalog.js'
import {lanes} from './newPlan.js'
import {newSite} from './new.js'
const c=campuses.new,w=use(c)
groundBase(c);newSite()
w.nav=new Navigator(w)
for(const b of w.buildings)for(const l of b.levels)for(const r of l.cells){
 if(r.kind==='S')continue
 const code=codeOf(b,l.f,r)
 assert.equal(cellInfo(w,byCode(code))?.r,r,code)
 if(r.kind!=='W')continue
 const p=washApproach(w,b,l.f,r)
 for(const style of [0,1]){
  w.washStyle=style
  const blocked=r.key!=='a'&&style!==(r.key==='g'?1:0)
  assert.equal(wrongSide(w,r.x,b.front-1,p.fy),blocked,code)
  if(!blocked)for(let z=p.vz;z>b.front-1.5;z-=.1)assert.equal(stepY(w,p.vx,z,p.fy,BODY),p.fy,code)
 }
}
w.washStyle=null
function follow(path,desc){
 assert(path?.length,desc)
 let y=w.height(...path[0]),count=0,max=0
 for(let j=1;j<path.length;j++){
  const a=path[j-1],b=path[j],n=Math.ceil(len(a,b)/.067)
  for(let i=0;i<=n;i++){
   const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n
   const next=stepY(w,x,z,y,BODY)
   assert(next!=null,desc+' 堵塞 '+[x,z,y,w.height(x,z)])
   max=Math.max(max,Math.abs(y-next));y=next;count++
  }
 }
 assert(max<.146,desc+' 高差 '+max)
 console.log(desc,count,Math.round(max*100)+'cm')
}
const test=(path,desc)=>{follow(path,desc);follow([...path].reverse(),desc+' 回程')}
// 蓝线与可走区域逐段核对，路心和两侧都不能被树、花坛或楼角截断。
for(const [id,path] of lanes.entries()){
 test(path,'蓝线 '+id)
 assert(w.plan.some(p=>p.w===5.6&&JSON.stringify(p.pts)===JSON.stringify(path)), '地图道路 '+id)
 for(let j=1;j<path.length;j++){
  const [x,z]=path[j-1],[u,v]=path[j],d=Math.hypot(u-x,v-z)
  for(const s of [-1.5,0,1.5]){
   const dx=(v-z)*s/d,dz=(x-u)*s/d
   assert(w.clear([x+dx,z+dz],[u+dx,v+dz],BODY),'蓝线 '+id+' 段 '+j+' 偏移 '+s)
  }
 }
}
// 西坡脚距环路中心约 14 米，东坡在折梯外收平，院基仍保持原高。
for(const z of [-165,-190,-215]){
 assert(Math.abs(w.height(-112,z))<.01)
 assert(w.height(-101,z)>w.height(-109,z))
 assert(Math.abs(w.height(9,z))<.01)
}
assert(Math.abs(w.height(-53,-221)-9.62)<.01)
const courtFlags=w.flags.filter(q=>Math.abs(q[0][0])<6)
assert.deepEqual(courtFlags.map(q=>q[4]),['school','national','school'])
assert.deepEqual(courtFlags.map(q=>q[5]),[true,false,false])
assert(courtFlags[1][0][1]>courtFlags[0][0][1])
assert(w.flags.some(q=>q[4]==='national'&&Math.abs(q[0][0]+147.28)<.01))
assert(w.badges.some(b=>b.p[2]<-65&&b.gilt))
assert(w.signs.some(o=>o.t==='大余县第二中学'))
for(const x of [-7.62,0,7.62])test([[x,44],[x,13],[x,0],[x,-12]],'大门 '+x)
for(const side of [-1,1]){
 const x=-53+side*12.566
 test([[-53,-137],[-53,-175.5],[x,-175.5],[x,-193.6],[-53,-193.6],[-53,-221]],'书院 '+side)
}
for(const side of [-1,1]){
 const x=-53+side*23
 test([[x,-175.5],[x,side===1?-193.75:-192]],'书院阶席 '+side)
}
test([[-53,-206],[-30,-206],[-24,-211],[-22,-218],[-23,-229],[-28,-239]],'书院东园')
assert.equal(w.walk(-20,-219,BODY),false)
const eastFoot=[42,-226],court=[-53,-221]
const folds=[eastFoot,[6.5,-226],[6.5,-236],[-27,-236],[-23,-229],[-22,-218],[-24,-211],[-30,-206],[-53,-206],court]
test(folds,'东北山脚经折梯到内庭')
const eastRoute=route3(w,eastFoot,court)
for(const d of [-1,1]){
 test([[40,-226+d],[6.5+d,-226+d],[6.5+d,-236+d],[-26,-236+d]],'东北梯靠边 '+d)
 assert(!w.walk(15,-226+1.5*d,BODY)&&!w.walk(-21,-236+1.5*d,BODY),'扶栏碰撞')
}
assert(eastRoute.some(([x,z])=>Math.abs(x-6.5)<1.5&&z<-227.5&&z>-234.5),'自动路线经过折梯')
test(eastRoute,'东北山脚自动进院')
follow(route3(w,court,eastFoot),'内庭自动下山东行')
assert.equal(w.walk(-53,-183,BODY),false)
test(route3(w,[-53,-137],[-53,-221]),'书院自动路线')
test(route3(w,[0,45],[0,-74]),'校门到办公楼')
console.log('PASS')
`
eval(require('esbuild').buildSync({stdin:{contents:src,resolveDir:process.cwd()},platform:'node',format:'iife',write:false,bundle:true}).outputFiles[0].text)
