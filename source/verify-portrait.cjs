const {run}=require('./dev.cjs')
run(async({page,call,ready,shot})=>{
 const list=(await call('viewset')).filter(s=>s.portrait)
 let logged='old'
 const errors=[]
 for(const {id,site,portrait} of list){
  if(logged!==site){await call('site',site);await ready();logged=site}
  await call('position',id)
  const blocked=await page.evaluate(()=>{
    const {w,stepY,foot}=art.session()
    return stepY(w,foot.x,foot.z,foot.level,.305)==null
  })
  if(blocked)errors.push(id)
  const check=await page.evaluate(()=>{
   const rect=id=>document.getElementById(id).getBoundingClientRect()
   const r=rect('rail'),s=rect('stick')
   return {time:document.getElementById('time').innerText,overlap:r.left<s.right&&s.top<r.bottom&&s.bottom>r.top}
  })
  if(check.overlap||site==='new'&&check.time.includes('入夜'))errors.push(id+JSON.stringify(check))
  await shot('mobile_'+id,150)
 }
 if(errors.length)throw Error('竖屏视点受阻 '+errors.join(','))
 console.log('PASS',list.length,'portrait cameras')
},{width:375,height:812,settings:{hasTouch:true,isMobile:true}}).catch(e=>{console.error(e);process.exitCode=1})
