// 默认只做本机双向配对。--lan 使用回环地址，--online 才连接公共信令服务。
// 不将邀请、配对内容或真实身份写到日志。
'use strict'
const fs=require("fs"),{chromium}=require('playwright-core'),path=require('path'),assert=require('node:assert/strict')
const {buildSync}=require('esbuild')
require('./test-wire.cjs')
const wire={}
const source=buildSync({entryPoints:[path.resolve(__dirname,'wire.js')],platform:'node',format:'cjs',bundle:true,write:false}).outputFiles[0]
new Function('module',source.text)(wire)
const {pack,valid,unpack,nickname,roster}=wire.exports
const sample=pack('同学',{style:1,grade:'班级',photo:'证件照'},{x:1,y:1.685,z:0,yaw:0,level:0,pitch:-.17,secret:'校牌'},'old',1.685,false)
assert.equal(valid(sample),true)
assert.equal(unpack(sample).look.style,1)
assert.equal(nickname('甲<>乙'), '甲乙')
assert.equal(roster([[0,sample],[1,sample]],1).size,2)
assert.equal(roster([[0,sample],[0,sample]],1),null)
assert.equal(valid(['同学',sample[1],['old',NaN]]),false)
assert.equal(valid(['同学',sample[1],sample[2],'额外字段']),false)
assert.equal(valid(['同学',Array(16).fill(999),null]),false)
assert.doesNotMatch(JSON.stringify(sample),/班级|证件照|校牌/)

process.chdir(path.resolve(__dirname,'..'))
fs.mkdirSync('test-images',{recursive:true})
const online=process.argv.includes('--online')
const checkLan=process.argv.includes('--lan')
const file=require('url').pathToFileURL(path.resolve('../outputs/大余中学·双校区漫游3.0.html')).href
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']})
const err=[],socks=[]
try{
const wait=t=>new Promise(r=>setTimeout(r,t))
const open=async(i,width=1130,height=717,hash='old/east',fixture=true)=>{
 const ctx=await browser.newContext({viewport:{width,height},acceptDownloads:true})
 if(fixture)await require('../people/fixture.cjs')(ctx)
 const p=await ctx.newPage()
 p.on('pageerror',e=>{console.log('page error',i,e.message.slice(0,150),e.stack?.slice(0,222));err.push(e.message)})
 p.on('websocket',s=>{socks.push(new URL(s.url()).hostname)})
 p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('ERR_FAILED'))console.log('console',i,m.text().slice(0,145))})
 p.setDefaultTimeout(30000)
 await p.route('https://**',r=>r.abort())
 await p.goto(file+'?walk=1&t=meet'+i+'#'+hash,{waitUntil:'domcontentloaded'})
 await p.locator('#friendsBtn:not([hidden])').waitFor({state:'attached',timeout:62000})
 await wait(600)
 console.log('open',i)
 return p
}
async function shot(p,id){
 await wait(460)
 await p.screenshot({path:'test-images/meet-'+id+'.jpg',quality:91})
 console.log(id,await p.locator('#meetNote').textContent())
}
const press=(p,id)=>p.locator('#meet'+id).click()
const visible=(p,id)=>p.locator('#meet'+id).waitFor({state:'visible',timeout:29000})
const code=async p=>{await visible(p,'Code');return p.locator('#meetCode').inputValue()}
const put=async(p,body)=>{await p.fill('#meetPaste',body);await press(p,'Go')}
const verify=async(p)=>p.waitForFunction(()=>document.querySelectorAll('#meetRoster strong').length===2)
if(process.argv.includes('--chalk')||process.argv.includes('--pass')){
 await require('./test-collab.cjs')({open,wait,visible,put,verify,press,code,shot,err,socks})
}else if(checkLan){
 const {spawn}=require('node:child_process'),file=path.resolve('../outputs/distribution/DayuLAN.exe')
 const child=spawn(file,['-loopback'],{stdio:['ignore','pipe','pipe'],windowsHide:true})
 let hostURL
 child.stdout.on('data',b=>{const m=b.toString().match(/LOCAL-QA (http:\S+)/);if(m)hostURL=m[1]})
 child.stderr.on('data',b=>console.error(String(b).slice(0,200)))
 try{
  for(let i=0;i<100&&!hostURL;i++)await wait(100)
  assert.ok(hostURL)
  const windows=[]
  async function launch(addr,width,height){
   const page=await browser.newPage({viewport:{width,height}})
   page.setDefaultTimeout(44000)
   windows.push(page)
   page.on('console',m=>{if(m.type()==='error')err.push(m.text().slice(0,138))})
   page.on('pageerror',e=>{err.push(e.message);console.warn('script',e.message.slice(0,160))})
   page.on('websocket',s=>socks.push(new URL(s.url()).hostname))
   await page.route('**/*',async r=>{
    const u=new URL(r.request().url())
    if(u.protocol==='http:'&&/^127\.0\.0\.[12]$/.test(u.hostname))return r.continue()
    if(!['blob:','data:'].includes(u.protocol)){err.push('external '+u.hostname);return r.abort()}
    return r.continue()
   })
   await page.goto(addr,{waitUntil:'domcontentloaded'});await visible(page,'Invite')
   return page
  }
  const a=await launch(hostURL,1150,767)
  await shot(a,'wifi-home')
  assert.equal((await a.textContent('#meetAccept')),'打开房间')
  await a.fill('#meetName','知行');await press(a,'Accept')
  const link=await code(a)
  assert.match(link,/^http:\/\/127\.0\.0\.2:\d+\/#old\/meet\/[a-f0-9]{48}$/)
  assert.ok(await a.isVisible('#meetQR'))
  const b=await launch(link,375,766)
  assert.equal(await b.textContent('#meetAccept'),'加入同学的房间')
  await b.fill('#meetName','莲子');await b.selectOption('#meetStyle','1')
  await press(b,'Accept')
  await verify(b);await verify(a);await wait(900)
  await shot(b,'wifi-guest')
  await press(a,'LensBtn');await shot(a,'wifi-photo')
  await b.click('#shot');await shot(b,'wifi-portrait')
  await a.click('#mlExit');await b.click('#mlExit')
  await a.keyboard.press("u");await visible(a,'Live')
  await press(a,'Quit')
  await b.waitForFunction(()=>!document.querySelector('#friendsBtn').classList.contains('meetOn'))
  console.log('offline',socks,err)
  assert.deepEqual(socks,['127.0.0.1','127.0.0.2']);assert.deepEqual(err,[])
 }finally{child.kill()}
}else if(online){
 const a=await open('host-online',990,721,'old/east')
 await a.keyboard.press('u')
 await visible(a,'Home')
 assert.equal(socks.length,0)
 await a.fill('#meetName','小树')
 await press(a,'Create')
 const link=await code(a)
 assert.match(link,/^https:\/\/dayucampus\.github\.io\/dayu-campus\/#old\/meet\/[a-f0-9]{48}$/)
 const b=await open('guest-online',875,573,link.split('#')[1],false)
 assert.ok(socks.length&&socks.every(h=>h==='0.peerjs.com'))
 await visible(b,'Invite')
 await b.fill('#meetName','新同学')
 await press(b,'Accept')
 await verify(b);await verify(a)
 console.log('both ready',socks,err)
 await shot(b,'online')
 await press(a,'Walk');await b.keyboard.press('u');await visible(b,'Live')
 await b.locator('#meetRoster button').first().click()
 await wait(650)
 await a.keyboard.press('u');await visible(a,'Live')
 await a.locator('#meetRoster .mDanger').first().click()
 await a.locator('#meetRoster .mDanger').first().click()
 await a.waitForFunction(()=>document.querySelectorAll('#meetRoster strong').length===1)
 await b.waitForFunction(()=>!document.querySelector('#friendsBtn').classList.contains('meetOn'))
 console.log('removed',socks,err)
 assert.ok(socks.every(h=>h==='0.peerjs.com'));assert.deepEqual(err,[])
}else{
 const a=await open('host',1102,715)
 await a.keyboard.press("u");await visible(a,'Home');await a.fill('#meetName','小橙子')
 await press(a,'Local');const inv=await code(a)
 assert.ok(inv.startsWith('DZ4A0'));assert.equal(await a.locator('#meetQR').isVisible(),true)
 const b=await open('guest',390,844,'old/meet/'+'1'.repeat(48),false)
 await shot(b,'visitor')
 await press(b,'Decline');await b.fill('#meetName','青梅')
 await b.selectOption('#meetStyle','1')
 await press(b,'Scan')
 async function scan(src,dst){
  const bytes=await src.locator('#meetQR').evaluate(c=>c.toDataURL().split(',')[1])
  await dst.locator('#meetFile').setInputFiles({name:'card.png',mimeType:'image/png',buffer:Buffer.from(bytes,'base64')})
 }
 await scan(a,b);await visible(b,'Invite')
 await shot(b,'confirm');await press(b,'Accept')
 const reply=await code(b);assert.ok(reply.startsWith("DZ4B0"))
 assert.ok(reply.length>=80)
 await put(a,inv)
 assert.match(await a.textContent('#meetNote'),/对上/)
 await scan(b,a);await verify(a);await verify(b);await wait(980)
 await shot(a,'roster');await shot(b,'arrive')
 await press(a,'LensBtn');await shot(a,'front')
 const save=async(p,k)=>{
  const dl=p.waitForEvent('download')
  await p.click('#mlSnap')
  const d=await dl
  assert.match(d.suggestedFilename(),/\.png$/)
  await d.saveAs('test-images/meet-'+k+'.png')
 }
 for(const k of ['all','none','self','others']){
  await a.selectOption('#mlNames',k)
  await save(a,k)
 }
 const files=['all','none','self','others'].map(k=>fs.readFileSync('test-images/meet-'+k+'.png'))
 assert.ok(files.every(p=>p.readUInt32BE(16)>=1600))
 assert.equal(new Set(files.map(p=>p.toString('base64'))).size,4)
 await a.selectOption('#mlNames','all')
 await a.selectOption('#mlMode','behind');await shot(a,'behind')
 await a.selectOption('#mlMode','peer');await shot(a,'second')
 await a.selectOption('#mlMode','front');await a.selectOption('#mlNames','none');await shot(a,'private')
 await b.click('#shot');await shot(b,'lens-phone')
 await a.keyboard.press("Escape");await b.click('#mlExit');await b.keyboard.press("y")
 await b.keyboard.down('d');await wait(500);await b.keyboard.up('d')
 await wait(550);await shot(a,'walking')
 await b.click('#friendsBtn');await visible(b,'Live');await shot(b,'phone-roster')
 await press(b,'Quit');await a.waitForFunction(()=>document.querySelectorAll('#meetRoster strong').length===1)
 console.log('outside',socks,err);assert.deepEqual(socks,[]);assert.deepEqual(err,[])
}
}finally{await browser.close()}})()
