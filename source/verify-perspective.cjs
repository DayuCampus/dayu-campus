const assert=require('node:assert/strict')
const {run}=require('./dev.cjs')
run(async({page,call,click,ready,shot})=>{
 for(const site of ['old','new']){
  if(site==='new'){
   await call('site',site);await ready()
   await page.setViewportSize({width:375,height:812})
  }
  await page.evaluate(()=>{
   const p=art.session().c.points.find(p=>p.id==='track')||art.session().c.points[0]
   art.view(p.vx,p.vz,0)
  })
  const button=page.locator('#perspective')
  await button.waitFor()
  assert.equal(await button.getAttribute('aria-pressed'),'false')
  const location=()=>page.evaluate(()=>{const {x,y,z,yaw}=art.session().foot;return [x,y,z,yaw]})
  const start=await location()
  await click('perspective')
  await page.waitForFunction(()=>art.session().viewer.avatar?.root.visible)
  assert.deepEqual(await location(),start)
  assert(await page.evaluate(()=>{
   const {camera,w,foot}=art.session()
   const solid=w.solid
   try{
    w.solid=(x,z)=>Math.hypot(x-foot.x,z-foot.z)>1.6
    const near=camera().follow
    w.solid=()=>true
    return near&&Math.hypot(near.x-foot.x,near.z-foot.z)<=1.6&&!camera().follow
   }finally{w.solid=solid}
  }))
  await shot('follow-'+site)
  await click('perspective')
  await page.waitForFunction(()=>!art.session().viewer.avatar.root.visible)
  assert.deepEqual(await location(),start)
  console.log(site,'PASS')
 }
})
