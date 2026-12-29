'use strict'
const assert=require('node:assert/strict')
const {run}=require('./dev.cjs')
const src=require('esbuild').buildSync({stdin:{
 contents:"export * from './penalty.js';export {trackSite,oldGoal} from './data.js'",resolveDir:__dirname
},bundle:true,platform:'node',write:false,format:'cjs'}).outputFiles[0].text
const mod={exports:{}}
new Function('module',src)(mod)
const {trackSite,oldGoal:g,advanceBall,kick,kickoff,fieldPoint,localPlayer,powerFor,chargeTime,canKick,atSpot}=mod.exports
const angle=trackSite.angle+Math.PI
function attempt(power,aim=0,dt=1/60){
 const b=kickoff()
 kick(b,Math.PI+aim,power)
 let goals=0
 for(let i=0;i<12/dt;i++)if(advanceBall(b,dt,null))goals++
 return {...b,goals}
}
function physics(){
 const p=localPlayer({...fieldPoint(1.2,21),yaw:angle})
 assert(Math.abs(p.x-1.2)<1e-8&&Math.abs(p.z-21)<1e-8&&Math.abs(p.yaw-Math.PI)<1e-8)
 assert.equal(powerFor(chargeTime/2),.5)
 assert.equal(powerFor(10),1)
 for(const d of [0,1.9,2.2]){
  const p={x:0,z:g.spot-d,jump:0}
  assert.equal(canKick(kickoff(),p),atSpot(p))
  assert.equal(atSpot(p),d<=2.05)
 }
 const soft=attempt(0)
 assert.equal(soft.goals,0);assert(soft.z>g.spot&&soft.z<g.z&&soft.vz===0)
 const full=attempt(1)
 assert.equal(full.goals,1);assert(full.vz===0)
 for(const dt of [1/240,1/60,.04,.12]){
  const shot=attempt(1,0,dt)
  assert.equal(shot.goals,1)
  assert(Math.abs(shot.z-full.z)<.22)
  for(const side of [-1,1]){
   const miss=attempt(.94,side*.36,dt)
   assert.equal(miss.goals,0);assert(miss.x*side>g.half)
   const post=attempt(.94,side*Math.atan2(g.half,g.z-g.spot),dt)
   assert.equal(post.goals,0);assert(post.z<g.z)
  }
 }
 const cross=(x,y,z,vz,dt=.08)=>{
  const b={...kickoff(),x,y,z,vz}
  const result=advanceBall(b,dt,null)
  return [result,b.vz]
 }
 assert.equal(cross(0,.3,g.z+.5,-12)[0],false)
 assert.equal(cross(0,.3,g.z-.1,2)[0],false)
 assert.equal(cross(0,g.bar+.6,g.z-.5,12)[0],false)
 const [goal,reflected]=cross(0,g.bar,g.z-.5,12)
 assert(!goal&&reflected<0)
 const b=kickoff(),a={x:0,z:g.spot-.54,jump:0},d={...a,z:g.spot-.18}
 advanceBall(b,.08,{...d,jump:.7},a);assert.equal(b.z,g.spot)
 advanceBall(b,.08,d,a);assert(b.z>g.spot&&b.vz>0)
 const home=kickoff()
 advanceBall(home,.1,d,d);assert.equal(home.z,g.spot)
 console.log('PASS 物理轨迹、双侧门柱、横梁、偏出、全球越线、反向、脚下碰撞和时步')
}
physics()


async function game(touch){
 await run(async({page:p,call,wait,shot,ready})=>{
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const view=async(x,z,yaw=angle,pitch=-.407)=>{
   const pos=fieldPoint(x,z)
   await call('view',pos.x,pos.z,yaw,pitch)
   await wait(135)
  }
  const state=()=>p.evaluate(()=>{const game=art.session().viewer.football;return game?{...game.ball,charge:game.charging,goal:game.celebrating}:null})
  const press=k=>p.keyboard.press(k)
  const show=id=>p.locator('#'+id).waitFor({timeout:8000})
  const goal=()=>p.waitForFunction(()=>art.session().viewer.football.celebrating,null,{timeout:12000})
  const reset=async()=>{
   if(touch)await p.tap('#returnBall')
   else await press('e')
   const b=await state()
   assert.equal(b.z,g.spot);assert.equal(b.vz,0);assert.equal(b.x,0)
   assert(!b.charge&&!b.goal)
  }
  const start=localPlayer(await call('pose'))
  assert(Math.abs(start.x)<.01&&Math.abs(start.z-(g.spot-1.94))<.01)
  await show('shootBall')
  assert.equal((await state()).z,g.spot)
  const label=touch?'mobile':'desktop'
  await shot('penalty-'+label)
  if(touch){
   assert(!await p.locator('#rail').isVisible())
   const cdp=await p.context().newCDPSession(p)
   const {x,y,width,height}=await p.locator('#shootBall').boundingBox()
   const tap=type=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchStart'?[{x:x+width/2,y:y+height/2}]:[]})
   await tap('touchStart');await show('shotCharge')
   await wait(720);await shot('penalty-touch-held')
   await tap('touchEnd')
   await goal();await shot('penalty-mobile-goal');await reset()
   await tap('touchStart');await show('shotCharge');await tap('touchCancel')
   assert(!(await state()).charge)
   assert.equal((await state()).z,g.spot)
   for(const [width,height] of [[320,640],[500,320],[568,320],[667,375],[844,390]]){
    await p.setViewportSize({width,height})
    await wait(350)
    await shot('penalty-'+width)
    const rect=await p.locator('#penalty').boundingBox()
    assert(rect.x>=0&&rect.x+rect.width<=width&&rect.y>=0&&rect.y+rect.height<=height)
    const ball=await p.evaluate(([x,y,z])=>{
     const {cam}=art.session().viewer
     const pos=cam.position.clone().set(x,y,z).project(cam)
     return [(1+pos.x)*innerWidth/2,(1-pos.y)*innerHeight/2]
    },[fieldPoint(0,g.spot).x,kickoff().y,fieldPoint(0,g.spot).z])
    for(const id of ['shootBall','returnBall','bar']){
     const b=await p.locator('#'+id).boundingBox()
     if(b)assert(ball[0]<b.x||ball[0]>b.x+b.width||ball[1]<b.y||ball[1]>b.y+b.height,id+' 遮住足球 '+width+JSON.stringify([ball,b]))
    }
    for(const id of ['jumpBtn','stick','bar']){
     const b=await p.locator('#'+id).boundingBox()
     if(b)assert(b.x+b.width<=rect.x||b.x>=rect.x+rect.width||b.y+b.height<=rect.y||b.y>=rect.y+rect.height,id+' 挡住射门区 '+width+JSON.stringify([b,rect]))
    }
   }
  }else{
   await p.keyboard.down('f');await show('shotCharge')
   const first=await p.locator('#shotCharge').evaluate(e=>e.value)
   await wait(480);await shot('penalty-charge')
   await p.keyboard.down('f')
   const next=await p.locator('#shotCharge').evaluate(e=>e.value)
   assert(next>first&&next<=100)
   await p.keyboard.up('f')
   assert(!await p.evaluate(()=>!!document.fullscreenElement))
   await goal();await show('shotGoal');await wait(150);await shot('penalty-score')
   await reset()
   await press('y');await wait(320);await shot('penalty-follow')
   await p.keyboard.down('f')
   await p.waitForFunction(()=>document.getElementById('shotCharge').value===100)
   await p.keyboard.up('f');await goal();await reset()
   await p.keyboard.down('f');await show('shotCharge')
   await p.evaluate(()=>window.dispatchEvent(new Event('blur')))
   await p.keyboard.up('f')
   assert.equal((await state()).z,g.spot)
   await p.keyboard.down('f');await show('shotCharge')
   await press('m');await p.keyboard.up('f')
   assert.equal((await state()).z,g.spot)
   await press('Escape');await wait(420)
   await view(0,g.spot-1.39)
   await p.keyboard.down('w')
   try{await p.waitForFunction(()=>art.session().viewer.football.ball.z>21.2,null,{timeout:8000})}
   finally{await p.keyboard.up('w')}
   await view(6,g.spot)
   await press('e')
   assert((await state()).z>g.spot+.1)
   await view(0,g.spot-1.55);await reset()
   await p.keyboard.down('f');await show('shotCharge')
   await call('site','new');await p.keyboard.up('f');await ready()
   assert.equal(await state(),null)
   assert(await p.locator('#penalty').isHidden())
  }
  assert.deepEqual(errors,[])
  console.log('PASS 足球 '+label)
 },{hash:'#old/track/penalty',...touch?{width:390,height:844,settings:{hasTouch:true,isMobile:true}}:{width:1152,height:720}})
}
if(!process.argv.includes('--physics'))game(false).then(()=>game(true)).catch(e=>{console.error(e);process.exitCode=1})
