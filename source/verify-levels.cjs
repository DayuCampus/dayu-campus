const esbuild=require('esbuild')
const root=`
import {campuses,len,mix} from './data.js'
import {use} from './world.js'
import {oldSite} from './old.js'
import {newSite} from './new.js'
import {groundBase} from './landscape.js'
import {BODY,Navigator} from './nav.js'
import {roomPose,hallPose,homeY,roomByExam} from './decks.js'
import {stepY,route3,stairFlight,inspectFloor,wingAt,floorY} from './storey.js'
let fail=0,order=0
function bad(...msg){fail++;if(fail<48)console.log('FAIL',...msg)}
function check(w,r,desc){
 order++
 if(!r){bad(desc,'无可用路径');return}
 let prev=r[0][2]
 for(let i=0;i<r.length;i++){
  const a=r[i-1]||r[i],b=r[i],n=Math.max(1,Math.ceil(len(a,b)/.087))
  for(let j=1;j<=n;j++){
    const x=mix(a[0],b[0],j/n),z=mix(a[1],b[1],j/n),y=mix(a[2],b[2],j/n)
    const h=stepY(w,x,z,prev,BODY-.001)
    if(h==null||Math.abs(h-y)>.245&&wingAt(w,x,z)){
      bad(desc,'台阶或碰撞',x.toFixed(3),z.toFixed(3),y.toFixed(3),h,prev,'段',a,b);return
    }
    prev=h
  }
 }
}
for(let i=1;i<=74;i++)if(!roomByExam(i))bad(i)
const point=p=>[p.vx,p.vz,p.fy]
for(let id of ['old','new']){
 let w=use(campuses[id])
 groundBase(w.data);if(id==='old')oldSite();else newSite()
 w.nav=new Navigator(w)
 let rooms=[],seen=new Set
 let start=order
 let gate=w.data.start.slice(0,2)
 for(let b of w.buildings){
   let street=[b.x,b.F+3.4,0]
   let before=order,enter=0
   if(!w.walk(...street.slice(0,2),.33))street=[b.x,b.F+2.01,0]
   for(let l of b.levels){
    let f=l.f
    for(let o of l.rooms){
      let a=point(roomPose(b,f,o)),desc=b.id+' '+(f+1)+'-'+o.short+' '+o.x
      let h=point(hallPose(b,f,o.x))
      if(o.exam){if(seen.has(o.exam))bad('duplicate',o.exam);seen.add(o.exam)}
      if(stepY(w,...a,.30)===null)bad(desc,'课室落点',a)
      if(stepY(w,...h,.30)===null)bad(desc,'走廊落点',h)
      check(w,route3(w,h,a),desc+' 从走廊进入')
      check(w,route3(w,street,a),desc+' 从楼下进入')
      check(w,route3(w,a,street),desc+' 离开')
      if(o.kind==='C'||o.kind==='B'){
       let door=[o.x-o.door,b.hall,l.y],inside=[o.x-o.door,b.front-1.62,l.y]
       check(w,[door,inside],desc+' 经前门')
       check(w,[[a[0],b.hall,l.y],a],desc+' 经后门')
      }
      if(o.kind!=='P')rooms.push(a)
      enter++
    }
    if(f===b.n-1)continue
    for(let s of b.stairs){
     let r=stairFlight(b,s,f)
     check(w,r,b.id+' '+f+' 上楼')
     check(w,r.slice().reverse(),b.id+' '+f+' 下楼')
     for(let j=1;j<r.length-1;j++){
      let p=r[j],q=r[j+1],m=p.map((a,i)=>(a+q[i])*.5)
      for(let t of [r[0],r.at(-1)])check(w,route3(w,m,t),b.id+' '+f+' 梯间续走 '+j)
     }
    }
   }
   console.log(b.name,enter,'open rooms',order-before,'tests',fail,'cumulative errors')
 }
 for(let p of w.data.points){
  let a=[p.vx,p.vz]
  check(w,route3(w,gate,a),p.name+' 校门')
 }
 if(process.argv.includes('all')){
   for(let j=0;j<rooms.length;j++)check(w,route3(w,rooms[j],rooms[(j*13+29)%rooms.length]),'跨楼 '+j)
 }
 if(id==='new'){
   for(let s of w.sky){
    for(let t of s.branches){
     let q=t.knee
     let below=stepY(w,q[0],q[1],0,.333)
     if(below==null||below>.15)bad('ground below bridge',q)
     let seat=point(roomPose(t.b,1,t.b.levels[1].rooms[2]))
     check(w,route3(w,q,seat),'连廊到教室')
     check(w,route3(w,seat,q),'教室到连廊')
     check(w,route3(w,q,gate),'连廊到校门')
     check(w,route3(w,gate,q),'校门到连廊')
     for(let u of s.branches){
      if(t===u)continue
      let dest=point(roomPose(u.b,1,u.b.levels[1].rooms[1]))
      let path=route3(w,seat,dest)
      check(w,path,'同侧二层通廊')
      if(!path?.every(p=>Math.abs(p[2]-seat[2])<.05))bad('楼间路线的高度有误',t.b.name,u.b.name)
      let mid=q.map((x,i)=>(x+u.knee[i])/2)
      check(w,route3(w,mid,dest),'连廊中途接续')
      check(w,route3(w,mid,gate),'连廊中途下楼')
     }
    }
   }
 }else{
   let a=w.buildings[2],b=w.buildings[3]
   for(let f=0;f<5;f++){
    let middle=[.5*(a.right+b.left),a.hall,a.y(f)]
    check(w,route3(w,middle,gate),'跨楼后返回校门')
    for(let t of [a,b])check(w,route3(w,middle,point(hallPose(t,f))),'外廊中途转向')
   }
 }
 console.log('PASS status',id,'routes',order-start,'exam',seen.size,'rooms',rooms.length,'stairs',w.buildings.reduce((a,b)=>a+b.stairs.length,0))
}
if(fail)throw Error(fail+' errors of '+order)
console.log('PASS',order)
`
eval(esbuild.buildSync({stdin:{contents:root,resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'iife'}).outputFiles[0].text)
