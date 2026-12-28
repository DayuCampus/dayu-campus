// 在手机触控环境里暂停人物和校园两批请求，验证首屏独立可用、断线续传和真正进校。
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs')
const {chromium}=require('playwright-core')
const folder=path.resolve(__dirname,'../../docs')
const publicSite='https://dayucampus.github.io/dayu-campus/'
const isLive=process.argv.includes('--live')
const direct=process.argv.includes('--direct')
const link=process.argv.find(v=>v.startsWith('--url='))?.slice(6)||publicSite+'scene.html?play=3'
const deferred=()=>{let open;const wait=new Promise(resolve=>open=resolve);return {wait,open}}
const output=path.join(__dirname,'../test-images')
const waitForNetwork=isLive?120000:35000
async function check(){
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',args:direct?['--no-proxy-server']:[]})
 const ctx=await browser.newContext({isMobile:true,hasTouch:true,viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:isLive?'reduce':'no-preference'})
 const page=await ctx.newPage(),errors=[],thumbs=new Set(),reqs=new Map()
 const studio=deferred(),campus=deferred()
 const started=Date.now(),timing=s=>console.log(s,Math.round((Date.now()-started)/10)/100+'s')
 page.setDefaultTimeout(waitForNetwork)
 page.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))console.log('console',m.text().slice(0,135))})
 const $=id=>page.locator(id)
 const tap=async key=>$(key).tap()
 const shot=async key=>{await page.waitForTimeout(340);await page.screenshot({path:path.join(output,'phone-'+(isLive?'live-':'')+key+'.jpg'),quality:90,timeout:14000})}
 let allow=false
 if(!isLive)await ctx.route('**/*',async route=>{
  const url=route.request().url()
  if(!url.startsWith(publicSite))return route.abort()
  const u=new URL(url),n=u.pathname.slice('/dayu-campus/'.length)||'index.html'
  if(n.includes('..'))return route.abort()
  if(n.startsWith('mobile/views/'))thumbs.add(n)
  if(n.endsWith('.bin')){
   reqs.set(n,(reqs.get(n)||0)+1)
   if(n.includes('studio'))await studio.wait
   else await campus.wait
   if(!allow&&n.endsWith('studio-01.bin'))return route.fulfill({body:'wrong version'})
  }
  if(!fs.existsSync(path.join(folder,n)))return route.fulfill({status:404,body:''})
  return route.fulfill({path:path.join(folder,n),headers:{'Cache-Control':'no-store'}})
 })
 try{
  await page.goto(link,{waitUntil:'commit',timeout:waitForNetwork})
  await $('#issue[open] #mailYearInput').waitFor()
  console.log('route',page.url())
  assert.equal(new URL(page.url()).pathname,'/dayu-campus/play.html')
  assert.equal(await $('html').getAttribute('data-light-campus'),require('../package.json').version)
  timing('签收桌')
  await shot('receipt')
  await $('#mailYearInput').fill('2023')
  await $('#mailName').fill('青禾')
  await tap('#signMail')
  await $('#arrival:not(.opening) #turnMail').waitFor()
  timing('封面')
  await tap('#turnMail')
  await $('#makePortrait').waitFor()
  assert.match(await $('#noticeText').textContent(),/青禾同学/)
  await page.waitForTimeout(820)
  await shot('reverse')
  if(!isLive){
   assert(!await page.evaluate(()=>performance.getEntriesByName('portrait-ready').length))
   const b=await $('#noticePaper').boundingBox()
   await page.mouse.move(b.x+b.width*.38,b.y+b.height*.55);await page.mouse.down()
   await page.mouse.move(b.x+b.width*.78,b.y+b.height*.22,{steps:8});await page.mouse.up()
   assert.equal(await $('#turnMail').getAttribute('aria-pressed'),'true')
  }
  await tap('#makePortrait')
  if(!isLive){
   await $('#waitAlbum').waitFor()
   await shot('waiting')
   studio.open()
   await $('.snapActions button').waitFor()
   await shot('retry')
   assert.equal(await page.evaluate(()=>performance.getEntriesByName('portrait-ready').length),0)
   assert.equal(reqs.get('mobile/studio-01.bin'),3)
   allow=true
   await tap('.snapActions button')
  }
  await $('#appearance').waitFor()
  timing('人物')
  assert.equal(await $('[name=nickname]').inputValue(),'青禾')
  assert.equal(await $('[name=entry]').inputValue(),'2023')
  if(!isLive){
   assert.equal(reqs.get('mobile/studio-00.bin'),1)
   assert.equal(reqs.get('mobile/studio-01.bin'),4)
   assert(!await $('#scene').count())
  }
  await shot('person')
  await tap('#idNext')
  await $('[name=group]').fill('3')
  await tap('#idNext');await tap('#idNext')
  if(!isLive){
   await $('#waitAlbum').waitFor();await shot('campus')
   assert(thumbs.size<=4)
   campus.open()
  }
  await $('#holding').waitFor()
  await page.waitForTimeout(1150)
  await tap('#putAway')
  await $('#jumpBtn').waitFor()
  timing('进校')
  await shot('jump')
  assert(!await $('#waitAlbum').isVisible())
  const b=await $('#jumpBtn').boundingBox(),client=await ctx.newCDPSession(page)
  await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:1,x:b.x+b.width/2,y:b.y+b.height/2}]})
  await page.waitForFunction(()=>document.getElementById('jumpBtn').getAttribute('aria-pressed')==='true')
  await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  await page.waitForFunction(()=>document.getElementById('jumpBtn').getAttribute('aria-pressed')!=='true')
  assert.deepEqual(errors,[])
  console.log('PASS 触屏签收、翻转、人物、校牌、跳跃',isLive?'正式站':'分段重试、相册延迟')
 }catch(e){
  console.log('stopped',page.url(),await page.locator('body').innerText({timeout:2500}).then(s=>s.slice(0,85)).catch(()=>''),[...reqs])
  await shot('failure').catch(()=>{})
  throw e
 }finally{allow=true;studio.open();campus.open();await browser.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})
