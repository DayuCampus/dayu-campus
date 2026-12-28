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
   // Use the full bench for the high obstacle and a low rail at the same site.
   key('Space',true);key('Space',false);tick(27)
   const peak=art.session().camera().y-start.y
   moveBy(-s*3,-c*3)
   const stopped=distance()>0
   tick(30);reset()
   const parts=w.obs.filter(o=>Math.hypot(o.x-x,o.z-z)<.3)
   const originals=parts.map(o=>({...o}))
   for(const o of parts)Object.assign(o,{x,z,d:.08,h:foot.level+.56})
   moveBy(-s*3,-c*3)
   const blocked=distance()
   reset()
   moveBy(-s*.51,-c*.51)
   key('Space',true);key('KeyW',true)
   tick(54)
   const crossed=distance()
   key('KeyW',false)
   tick(27)
   const second=foot.jump?.height
   tick(54)
   const third=foot.jump?.height
   key('Space',false);tick(35)
   const landed=!foot.jump
   reset()
   key('Space',true);key('Space',false);tick(27)
   moveBy(-s*1.55,-c*1.55);tick(50)
   const top=foot.jump?.height
   moveBy(-s*1.55,-c*1.55);tick(60)
   const clear=!foot.jump&&stepY(w,foot.x,foot.z,foot.level)!=null
   parts.forEach((o,i)=>Object.assign(o,originals[i]))
   reset()
   key('Space',true);key('Space',false);tick(15)
   const before=foot.jump.speed
   key('Space',true);key('Space',false)
   const noBoost=before===foot.jump.speed
   tick(60)
   return {peak,noBoost,stopped,blocked,crossed,second,third,landed,top,clear}
  })
  console.log(site,result)
  assert(result.noBoost&&result.stopped)
  assert(result.blocked>0&&result.crossed<-.55)
  assert(result.peak>.38&&result.peak<.42)
  assert(result.second>.7&&result.third>.7&&result.landed)
  assert(result.top>.4&&result.clear)
 }
 // Check real multi-touch input independently of the keyboard simulation.
 page.setDefaultTimeout(6000)
 await page.touchscreen.tap(195,420)
 await call('jump','main')
 const client=await page.context().newCDPSession(page)
 const touch=(type,...touchPoints)=>client.send('Input.dispatchTouchEvent',{type,touchPoints})
 const center=async(selector,id)=>{
  const b=await page.locator(selector).boundingBox()
  return {id,x:b.x+b.width/2,y:b.y+b.height/2}
 }
 const button=page.locator('#jumpBtn')
 await button.tap()
 await page.waitForFunction(()=>art.pose().jump?.height>.1)
 await page.waitForFunction(()=>!art.pose().jump)
 const left=await center('#stick',1),right=await center('#jumpBtn',2)
 const start=await call('pose')
 await touch('touchStart',left)
 const forward={...left,y:left.y-36}
 await touch('touchMove',forward)
 await touch('touchStart',forward,right)
 await page.waitForFunction(()=>art.pose().jump?.speed<0)
 await page.waitForFunction(()=>art.pose().jump?.speed>0)
 const moved=await call('pose')
 assert(Math.hypot(start.x-moved.x,start.z-moved.z)>1)
 await touch('touchMove',{...left,x:left.x+36},right)
 await page.waitForFunction(x=>Math.abs(art.pose().x-x)>.25,moved.x)
 await touch('touchEnd',right)
 await page.waitForFunction(()=>!art.pose().jump)
 assert.equal(await button.getAttribute('aria-pressed'),'false')
 assert((await page.locator('#thumb').getAttribute('style')).includes('translate'))
 await touch('touchEnd')
 await page.setViewportSize({width:812,height:375})
 await touch('touchStart',await center('#jumpBtn',1))
 await page.waitForFunction(()=>art.pose().jump?.height>.1)
 await touch('touchCancel')
 await page.waitForFunction(()=>!art.pose().jump)
 assert.equal(await button.getAttribute('aria-pressed'),'false')
 console.log('PASS touch tap, hold, simultaneous steering, release and cancellation')
},{width:390,height:844,settings:{isMobile:true,hasTouch:true}}).catch(e=>{console.error(e);process.exitCode=1})
