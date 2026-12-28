const assert=require('node:assert/strict')
const {run}=require('./dev.cjs')
run(async({page,call,ready})=>{
 for(const site of ['old','new']){
  if(site==='new'){await call('site',site);await ready()}
  const result=await page.evaluate(()=>{
   const {w,stepY}=art.session()
   const b=w.benches.find(b=>[1.55,-1.55].every(d=>w.walk(b.x+d*b.s,b.z+d*b.c,.23)))
   const {x,z,s,c,angle}=b
   art.view(x+s*1.55,z+c*1.55,angle)
   const {foot,tickManual,moveBy}=art.session()
   const key=(code,down)=>document.body.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,bubbles:true}))
   const tick=n=>{for(let i=0;i<n;i++)tickManual(.01,performance.now())}
   const distance=()=>(foot.x-x)*s+(foot.z-z)*c
   const start={...foot}
   const reset=()=>Object.assign(foot,start,{jump:null})
   moveBy(-s*3,-c*3)
   const blocked=distance()
   reset()
   key('Space',true);key('KeyW',true)
   tick(80)
   const crossed=distance()
   key('KeyW',false)
   tick(55)
   const second=foot.jump?.height
   tick(90)
   const third=foot.jump?.height
   key('Space',false);tick(70)
   const landed=!foot.jump
   reset()
   key('Space',true);key('Space',false);tick(43)
   moveBy(-s*1.55,-c*1.55);tick(70)
   const top=foot.jump?.height
   moveBy(-s*1.55,-c*1.55);tick(60)
   const clear=!foot.jump&&stepY(w,foot.x,foot.z,foot.level)!=null
   reset()
   // Raise the same collider above the jump limit, keeping its footprint.
   const wall=w.obs.find(o=>o.x===x&&o.z===z&&o.w===1.025)
   const oldHeight=wall.h
   wall.h=foot.level+1.3
   key('Space',true);key('Space',false);tick(30)
   const before=foot.jump.speed
   key('Space',true);key('Space',false)
   const noBoost=before===foot.jump.speed
   tick(15);moveBy(-s*3,-c*3)
   const stopped=distance()>0
   wall.h=oldHeight
   tick(60)
   return {noBoost,stopped,blocked,crossed,second,third,landed,top,clear}
  })
  console.log(site,result)
  assert(result.noBoost&&result.stopped)
  assert(result.blocked>0&&result.crossed<-.55)
  assert(result.second>1.2&&result.third>1.2&&result.landed)
  assert(result.top>.4&&result.clear)
 }
}).catch(e=>{console.error(e);process.exitCode=1})
