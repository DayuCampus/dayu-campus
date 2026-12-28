const {run}=require('./dev.cjs')
const a=require('node:assert/strict')
run(async({page:p,call,click,wait,ready})=>{
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const show=selector=>p.waitForSelector(selector,{timeout:12000})
 const dest=id=>p.locator('[data-rampart="'+id+'"]').click()
 const press=k=>p.keyboard.press(k)
 const snap=async()=>{await wait(230);await call('still');await wait(90)}
 const near=(x,y)=>a.ok(Math.abs(x-y)<.05,x+' / '+y)
 const story=async()=>{
  await p.waitForSelector('#nightScreen.atFort',{timeout:33000})
  a.ok(await p.isHidden('#ui'));a.ok(await p.isHidden('#nightLine'))
  a.ok(await p.evaluate(()=>art.session().story?.backToGate))
 }
 const east=async()=>{
  await p.waitForSelector('#nightScreen[hidden]',{state:'attached',timeout:13000})
  await show('#ui')
  const pose=await call('pose'),gate=await p.evaluate(()=>art.session().points.get('east'))
  near(pose.x,gate.vx);near(pose.z,gate.vz);a.ok(!pose.travel)
  a.ok(await p.evaluate(()=>!art.session().viewer.inStory&&!art.session().story))
 }
 await call('position','wallview');await snap()
 a.equal(await p.locator('#wallLayer button:visible').count(),5)
 await click('wallToggle');a.ok(await p.isHidden('#wallLayer'));await press('l');await show('#wallLayer')
 await press('h');a.ok(await p.isHidden('#wallBar'));await press('h');await show('#wallBar')
 await p.locator('[data-edge=brickhouse]').click();await snap()
 a.equal((await call('pose')).shot.id,'brickhouse')
 await dest('fortstair');await show('#climb')
 await press('j');await click('findWall');await show('#wallLayer')
 for(const [width,height] of [[320,620],[360,740],[390,844],[768,1024],[820,940],[1024,768],[852,393],[1366,768]]){
  await p.setViewportSize({width,height});await wait(280)
  for(const id of ['wallview','fieldwall','fortstair']){
   await call('position',id);await snap()
   const report=await p.evaluate(()=>{
    let nodes=Array.from(document.querySelectorAll('#wallBar button,#wallLayer button,#climb')).filter(e=>e.offsetWidth)
    const rects=nodes.map(e=>e.getBoundingClientRect())
    const bad=[]
    for(let [i,r] of rects.entries()){
     let e=nodes[i]
     if(r.x<-.2||r.y<-.2||r.right>innerWidth+.2||r.bottom>innerHeight+.2||!e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))bad.push(e.textContent)
     for(const q of rects.slice(i+1))if(q.left<r.right-.5&&q.right>r.left+.5&&q.top<r.bottom-.5&&q.bottom>r.top+.5)bad.push('overlap '+e.textContent)
    }
    return {bad,n:nodes.filter(e=>e.dataset.edge).length,climb:nodes.some(e=>e.id==='climb'),path:document.getElementById('fortStroke').getAttribute('d')}
   })
   a.deepEqual(report.bad,[],[width,height,id,report.bad].join(' '))
   if(id==='fortstair')a.ok(report.climb)
   else{a.ok(report.n>=2,[width,height,id,report.n].join(' '));a.match(report.path,/^M.*L/)}
  }
 }
 console.log('PASS wall guide and controls at eight widths')
 await press('m');await p.fill('#query','烽火台');await p.locator('#atlas [data-key=fort]').click()
 await click('lookMap');await show('#wallLayer')
 await dest('fortstair');await show('#climb')
 await click('climb');await story()
 await p.waitForFunction(()=>getComputedStyle(document.getElementById('nightScreen'),'::after').opacity==='1')
 await east()
 console.log('PASS from map to stair, climb, cut to black, east gate')
 await call('position','fortstair');await snap()
 let levels=await p.evaluate(()=>{
   const {foot,moveBy,markDirty}=art.session(),angle=-.115,c=Math.cos(angle),s=Math.sin(angle)
   const go=(u,v)=>{moveBy(-82.85+u*c+v*s-foot.x,-142.55-u*s+v*c-foot.z);markDirty();return foot.level}
   return [go(6.4,8.4),go(6.4,4),go(6.4,-.64),go(3.1,-.64),go(1.65,-.64)]
 })
 a.ok(levels.every((h,i)=>i===0||h>levels[i-1]),JSON.stringify(levels))
 near(levels[4],7.453)
 await story();await press('Escape');await east()
 await call('position','fortstair');await snap();await press('e');await story();await click('nightScreen');await east()
 await press('m');await p.fill('#query','双杠');await p.locator('#atlas [data-key=exercise]').click()
 await click('gotoMap');await snap()
 const gym=await p.evaluate(()=>art.session().points.get('exercise'))
 near((await call('pose')).x,gym.vx)
 await call('site','new');await ready();await snap()
 a.ok(await p.isHidden('#climb')&&await p.isHidden('#wallLayer')&&await p.isHidden('#wallBar'))
 a.deepEqual(errors,[])
 console.log('PASS unassisted steps, skip, E and tap, exercise yard, second campus')
},{width:1366,height:768,hash:'?walk=1#old/view/wallview'}).catch(e=>{console.error(e);process.exitCode=1})
