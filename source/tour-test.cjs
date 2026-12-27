const pw=require('playwright-core'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('url'),assert=require('node:assert/strict')
const html=pathToFileURL(path.resolve('../outputs/大余中学·双校区漫游3.0.html')).href
const tab=process.argv[2]||'both'
;(async()=>{
 let b=await pw.chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',headless:true})
 let errors=[]
 try{
  let page=await b.newPage({viewport:{width:1116,height:720},deviceScaleFactor:1})
  page.on('pageerror',e=>{console.error(e);errors.push(e)})
  page.on('console',m=>{if(m.type()==='error'){console.error(m.text());errors.push(m.text())}})
  page.setDefaultTimeout(30000)
  await require('./people/fixture.cjs')(page)
  await page.goto(html)
  const ready=async()=>page.waitForSelector('#loading[hidden]',{state:'attached',timeout:45000})
  const click=async s=>page.locator('#'+s).click()
  fs.mkdirSync('./test-images',{recursive:true})
  const shot=async s=>page.screenshot({path:'test-images/tour_'+s+'.jpg',quality:87})
  await ready()
  await page.evaluate(()=>{
   window.tourIntervals=[];let last=0
   function count(t){if(last)window.tourIntervals.push(t-last);last=t;requestAnimationFrame(count)}requestAnimationFrame(count)
  })
  for(let id of (tab==='both'?['new','old']:[tab])){
   await click(id);await ready()
   await page.waitForTimeout(280)
   await click('tour')
   for(let i=0;i<4&&await page.locator('#speed').innerText()!=='3×';i++)await click('speed')
   assert.equal(await page.locator('#speed').innerText(),'3×')
   let name='',leg='',stops=[]
   let t0=Date.now()
   let observed=false,mapChecked=false,changed=t0
   while(Date.now()-t0<875000){
    let v=await page.evaluate(()=>['travel','travelName','travelDist','travelNo','miniName'].map((s,i)=>{let el=document.getElementById(s);return i?el.textContent:el.hidden}))
    if(v[0])break
    if(Date.now()-changed>130000)throw new Error(id+' 导览停留超时 '+JSON.stringify(v))
    if(v[1]!==name){
     changed=Date.now()
     name=v[1];leg=v[3].split(' / ')[0]
     let move=name.startsWith('前往')
     console.log(id,((Date.now()-t0)/1000).toFixed(1),leg,name,v[2])
     if(!move){
      stops.push(name);await page.waitForTimeout(910);await shot(id+'_'+leg)
     }else{
      if(!observed){
        await click('pause')
        await page.waitForTimeout(518)
        assert.equal(await page.locator('#travelDist').textContent(),'已暂停')
        await click('pause');observed=true
      }
      if(!mapChecked&&leg==='04'){
       await click('openTourMap');await page.waitForTimeout(340);await shot(id+'_route')
       await click('closeMap')
       assert.equal(await page.locator('#travelDist').textContent(),'已暂停')
       await click('pause');mapChecked=true
      }
      if(['02','05','07','08','09','10','11','12'].includes(leg)){
       await page.waitForTimeout(1350);await shot(id+'_'+leg+'_moving')
      }
     }
    }
    await page.waitForTimeout(180)
   }
   console.log(await page.evaluate(()=>{
     const frames=window.tourIntervals;let elapsed=frames.reduce((a,b)=>a+b,0),n=frames.length
     let f=frames.sort((a,b)=>a-b);window.tourIntervals=[]
     return {seconds:elapsed/1000,frames:n,mean:n*1000/elapsed,median:1000/f[Math.floor(n/2)],p90Ms:f[Math.floor(n*.9)]}
    }))
   assert.equal(await page.locator('#travel').isHidden(),true)
   assert(observed&&mapChecked,'pause and route map controls')
   assert.equal(stops.length,id==='new'?11:12)
   console.log('PASS',id,stops.join(' '))
  }
  assert.equal(errors.length,0)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
