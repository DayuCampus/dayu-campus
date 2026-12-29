// 用临时的内存留言册、模拟 API 和只读页面走完投递流程。不会向 GitHub 发议题。
'use strict'
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs')
const {chromium}=require('playwright-core')
const {readFile,parseIssue,issueText,readContent,publicEntry}=require('./mail.cjs')
const {checkBoard,validatePlace}=require('./validate.cjs')
const {accepted,openLetter,fingerprint}=require('./review.cjs')
const owner=process.argv.includes('--owner'),live=process.argv.includes('--live')
const docs=path.resolve(__dirname,'../../docs'),screens=path.resolve(__dirname,'../test-images')
const {kid}=require('./mailbox.json')
const host='https://dayucampus.github.io/dayu-campus/'
const base=host+'join.html'
const example={schema:'dayu.mail.1',site:'old',type:'note',alias:'小纸条',year:'2019 级',room:'B202',spot:'',body:'临时测试用文字',allow:true,evidence:'',guess:false}
const stamp='2026-12-28'
const key=owner?require('./key.cjs').openKey():null
const sample=i=>publicEntry({...example,body:i===1?'<strong>样例文本</strong>':'第 '+i+' 行'},i.toString(16).padStart(32,'0'),stamp)
const board={schema:'dayu.board.1',entries:Array.from({length:11},(_,i)=>sample(i+1))}
board.entries.push({...sample(12),type:'place',room:'',spot:'view-kuixing'})
checkBoard(board)
for(const mistake of [{allow:false},{body:''},{body:'请联系 sample@example.com'},{body:'网站 https://example.com'},{body:'一'.repeat(401)},{type:'place',room:''},{alias:'@aaa'},{body:'\u202E换向符'},{site:'new',room:'B202'}]){
 assert.throws(()=>validatePlace(readContent({...example,...mistake})))
}
for(const extra of [{evidence:'不公开'},{room:'Q999'},{unknown:1},{id:'a'}]){
 assert.throws(()=>checkBoard({schema:board.schema,entries:[{...sample(1),...extra}]}))
}
assert.throws(()=>checkBoard({...board,entries:[sample(1),sample(1)]}))
const scratch=async(page,id)=>{
 await page.evaluate(()=>document.fonts.ready)
 const bad=await page.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,Array.from(document.querySelectorAll('button,a,input,select,textarea')).filter(n=>n.getBoundingClientRect().right>innerWidth+2&&n.offsetWidth).map(e=>e.id||e.tagName)])
 assert(bad[0]<=2&&bad[1].length===0,'页面出现横向滚动 '+id+' '+JSON.stringify(bad))
 if(!live)await page.screenshot({path:path.join(screens,'community-'+id+'.jpg'),type:'jpeg',quality:90,fullPage:true})
}
async function draft(page,source,kind,mail){
 mail.fail=kind==='note'?'wrong':''
 await page.fill('#body',source)
 await page.check('#allow')
 await page.click('#seal')
 await page.waitForSelector('#delivery:not([hidden]),#error:not([hidden])')
 assert.equal(await page.innerText('#error'),'')
 await page.waitForSelector('#sendStatus[data-phase="'+(mail.fail?'fail':'ok')+'"]')
 await page.click('#sentPaper summary')
 assert.equal(await page.innerText('#preview'),source)
 const token=mail.sent.at(-1)
 if(mail.fail)await page.click('.postBackup summary')
 else await mail.check(token,page.locator('.postReceipt'))
 assert(!token.includes(source)&&!token.includes('仅用来核对的出处'))
 assert.equal(token,parseIssue(issueText(token).replaceAll('\n','\r\n')))
 const hdr=JSON.parse(Buffer.from(token.split('.')[0],'base64url').toString('utf8'))
 assert.deepEqual(hdr,{alg:'RSA-OAEP-256',enc:'A256GCM',typ:'dayu.mail.1',kid})
 if(owner){
  const letter=await openLetter(token,key)
  assert.equal(letter.content.body,source)
  assert.equal(letter.content.type,kind)
  assert.equal(letter.content.alias,kind==='note'?'同桌':'')
  if(kind==='note')for(const k of ['site','room','spot'])assert(!Object.hasOwn(letter.content,k))
  if(kind==='place'){
   assert.equal(letter.content.room,'C504')
   assert(letter.content.guess)
   assert.equal(letter.content.evidence,'仅用来核对的出处')
  }
  assert.throws(()=>accepted([],letter,'旧内容',stamp))
  const rows=accepted([],letter,fingerprint(token),stamp)
  assert.equal(rows.length,1)
  assert(!Object.hasOwn(rows[0],'evidence'))
  assert.throws(()=>accepted(rows,letter,letter.version,stamp))
  checkBoard({schema:'dayu.board.1',entries:rows})
 }
 return token
}
// 用虚构的一段正文演练双信排版，不需要未发表的信件或真实投递。
async function paired(browser){
 const tab=await browser.newPage({viewport:{width:320,height:680}})
 try{
  const code=require('esbuild').buildSync({stdin:{
   contents:`import {specialLetters} from './special.js'
    import issue from './special.json'
    specialLetters(document.querySelector('section'),{desk:true,letters:{...issue,
     author:{title:"测试用稿",name:"测试署名",role:"样例",paragraphs:["一段文字"]}}})`,
   resolveDir:__dirname},bundle:true,write:false,charset:'utf8'}).outputFiles[0].text
  await tab.setContent('<section></section>')
  await tab.addScriptTag({content:code})
  assert.equal(await tab.locator('.specialCover').count(),2)
  await tab.click('.specialCover[href$="#letter-author"]')
  const ps=tab.locator('.postscript')
  assert.equal(await ps.innerText(),'你好人类，点我看看呗')
  await ps.click()
  assert.equal(await tab.innerText('.specialBy b'),'ChatGPT')
  await ps.click()
  assert.equal(await tab.innerText('.specialBy b'),'测试署名')
  assert.equal(await tab.innerText('.campusNote p'),'一段文字')
  await tab.click('.specialCover[href$="#letter-author"]')
  assert(!await tab.isVisible('.campusNote'))
 }finally{await tab.close()}
}
async function run(){
 fs.mkdirSync(screens,{recursive:true})
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'})
 const failures=[]
 try{
  await paired(browser)
  const page=await browser.newPage({viewport:{width:1366,height:844},serviceWorkers:'block'})
  page.setDefaultTimeout(15000)
  page.on('pageerror',e=>failures.push(e.message))
  page.on('console',m=>{if(m.type()==='error')failures.push(m.text().slice(0,200))})
  let simulated=false,broken=false
  await page.route('**/*',async route=>{
   const req=route.request(),url=req.url()
   if(req.method()!=='GET'){failures.push(req.method());return route.abort()}
   if(url.startsWith('https://api.github.com/repos/DayuCampus/dayu-campus/issues?')){
    return route.fulfill({headers:{'Access-Control-Allow-Origin':'*'},json:[{number:3,state:'open',title:'外部未经审核',body:'测试内容'}, {number:4,state:'closed',pull_request:{merged_at:stamp}}, {number:'五',state:'open'}]})
   }
   if(!url.startsWith(host)){failures.push('非预期请求 '+new URL(url).origin);return route.abort()}
   const name=new URL(url).pathname.slice('/dayu-campus/'.length)
   if(simulated&&name==='community.json')return route.fulfill({json:broken?{schema:'bad'}:board})
   if(live)return route.continue()
   if(!/^(?:join\.html|community\.json|film\/[a-zA-Z0-9]+\.webp)$/.test(name)){
    failures.push('非预期资源 '+name);return route.abort()
   }
   return route.fulfill({path:path.join(docs,name)})
  })
  const go=async suffix=>{
   await page.goto(base+suffix)
   await page.waitForSelector('nav [aria-current]')
  }
  await go('#home')
  assert.equal(await page.locator('#steps button').count(),8)
  for(const gallery of ['axis','meal']){
   await page.click('[data-gallery="'+gallery+'"]')
   assert((await page.getAttribute('#walk','href')).endsWith('walk/'+gallery))
   for(let i=0;i<8;i++){
    await page.locator('#steps button').nth(i).click()
    await page.locator('#view').evaluate(img=>img.decode())
    assert.equal(await page.innerText('#counter'),(i+1)+' / 8')
    assert.match(await page.getAttribute('#stay','href'),/still=1#old\/view\//)
   }
   await page.click('#next')
   assert.equal(await page.innerText('#counter'),'1 / 8')
  }
  await scratch(page,'home')
  await go('?site=old&spot=view-lunchwish#board')
  await page.waitForFunction(()=>document.querySelector('#state').textContent.includes('条留言'))
  assert(await page.isHidden('#addLocation'))
  assert.equal(await page.locator('#where').count(),0)
  assert.equal(await page.getAttribute('#body','maxlength'),'400')
  await scratch(page,'board')
  const issue=require('./special.json')
  const covers=page.locator('#boardLetters .specialCover')
  assert.deepEqual(await covers.evaluateAll(links=>links.map(a=>a.hash)),['#letter-author','#letter-chatgpt'])
  await page.fill('#body','先写半句')
  const paper=page.locator('#boardLetters .campusNote')
  async function checkLetter(id){
   const {title,name,paragraphs}=issue[id]
   await page.waitForURL(url=>url.hash==='#letter-'+id)
   await paper.locator('h2').filter({hasText:title}).waitFor()
   assert.equal(await page.title(),title+' · 余中共建簿')
   assert.equal(await paper.locator('.specialBy b').innerText(),name)
   assert.deepEqual(await paper.locator('p').allTextContents(),paragraphs)
   assert.equal(await page.inputValue('#body'),'先写半句')
  }
  await covers.first().click()
  await checkLetter('author')
  assert.equal(await paper.locator('.photoList').count(),0)
  const ps=paper.locator('.postscript')
  assert.equal(await ps.innerText(),'你好人类，点我看看呗')
  await ps.click()
  await checkLetter('chatgpt')
  assert.match(await page.innerText('.campusNote'),/我就是那个额度用不完的 AI/)
  assert.equal(await paper.locator('.groupNumber').textContent(),'1141948197')
  const photos=paper.locator('.photoList')
  assert(!await photos.evaluate(e=>e.open))
  await photos.locator('summary').click()
  assert.equal(await photos.locator('.northSheet').getAttribute('href'),host+'print/north-a4.pdf')
  assert.deepEqual(await photos.locator('h3').allTextContents(),['老校区 · 建桂街','新校区 · 庾岭大道'])
  assert.equal(await photos.locator('dd').count(),issue.chatgpt.photoGuide.sections.flatMap(s=>s.shots).length)
  for(const width of [320,390,768,1024,1280]){
   await page.setViewportSize({width,height:785})
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
   assert(await covers.locator('small,b').evaluateAll(labels=>labels.every(e=>e.clientHeight<=parseFloat(getComputedStyle(e).lineHeight)+1)))
  }
  await photos.locator('summary').click()
  await ps.click()
  await checkLetter('author')
  await page.locator('.campusNote .returnToBoard').last().click()
  await page.waitForSelector('.campusNote[hidden]',{state:'attached'})
  assert.equal(await page.title(),(await page.innerText('nav [aria-current]'))+' · 余中共建簿')
  assert.equal(await page.inputValue('#body'),'先写半句')
  await page.fill('#body','')
  const mail=require('./test-delivery.cjs')(page);await mail.ready
  await page.fill('#alias','同桌')
  await page.fill('#body','sample@example.com')
  await page.check('#allow');await page.click('#seal')
  assert.match(await page.innerText('#error'),/联系方式/)
  await page.fill('#body','新内容')
  assert(!await page.isChecked('#allow'))
  const first=await draft(page,'窗台上的一排书【模拟留言】','note',mail)
  const [download]=await Promise.all([page.waitForEvent('download'),page.click('#download')])
  const raw=fs.readFileSync(await download.path())
  assert.equal(readFile(JSON.parse(raw)),first)
  await page.click('#edit')
  assert(!await page.isChecked('#allow'))
  await page.click('nav [href="#add"]')
  await page.waitForSelector('nav [href="#add"][aria-current]')
  assert.equal(await page.inputValue('#body'),'')
  await page.click('nav [href="#board"]')
  await page.waitForSelector('nav [href="#board"][aria-current]')
  assert.equal(await page.inputValue('#body'),'窗台上的一排书【模拟留言】')
  await page.click('#relay summary')
  await page.setInputFiles('#envelopeFile',{name:'sample.sealed.json',mimeType:'application/json',buffer:raw})
  await page.waitForSelector('#delivery:not([hidden])')
  assert(await page.isHidden('#preview'))
  assert.equal(mail.sent.length,1)
  mail.fail=''
  await page.click('[data-field=retry]')
  await page.waitForSelector('#sendStatus[data-phase=ok]')
  assert.equal(first,mail.sent.at(-1))
  await mail.check(first,page.locator('.postReceipt'))
  await page.click('#edit')
  await go('?site=old&room=B202#add')
  assert.equal(await page.inputValue('#room'),'B202')
  assert.match(await page.getAttribute('#check','href'),/#B202$/)
  await page.fill('#room','XA303');await page.locator('#selected').filter({hasText:'新校区'}).waitFor()
  assert.equal(await page.inputValue('#site'),'new')
  await page.click('.import summary')
  const file={schema:'dayu.rooms.1',rows:[{id:'C504',year:'2022',usage:'教室',detail:'与 C505 共墙',guess:true},{id:'E302',usage:'实验室'}]}
  await page.setInputFiles('#roomFile',{name:'rooms.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(file))})
  await page.click('#insert')
  assert.equal(await page.inputValue('#room'),'C504')
  assert(await page.isChecked('#guess'))
  assert.equal(await page.inputValue('#body'),'教室。与 C505 共墙')
  await page.fill('#evidence','仅用来核对的出处')
  const second=await draft(page,'与隔壁教室共用一面墙【模拟提议】','place',mail)
  assert.notEqual(first,second)
  assert.equal(mail.sent.length,3)
  await scratch(page,'delivery')
  await page.click('#edit')
  simulated=true
  await page.click('nav [href="#board"]')
  await page.waitForSelector('nav [href="#board"][aria-current]')
  await page.click('#reload')
  await page.waitForSelector('#notes .entry')
  assert.equal(await page.locator('#notes .entry').count(),8)
  assert.equal(await page.locator('#notes strong').count(),0)
  await page.click('#more')
  assert.equal(await page.locator('#notes .entry').count(),11)
  await page.fill('#filter','样例文本')
  assert.equal(await page.locator('#notes .entry').count(),1)
  assert.equal(await page.locator('#notes .chips').count(),0)
  await page.click('#randomNote')
  const firstPick=await page.innerText('#notes')
  await page.click('#reload');await page.waitForSelector('#reload:not(:disabled)')
  assert.equal(await page.innerText('#notes'),firstPick)
  await page.click('#randomNote');assert.notEqual(await page.innerText('#notes'),firstPick)
  assert.equal(await page.locator('#notes .entry').count(),1)
  await page.click('#more')
  assert.equal(await page.locator('#notes .entry').count(),11)
  await page.fill('#filter','样例文本')
  broken=true;await page.click('#reload')
  await page.waitForSelector('#state[data-failed]')
  assert.equal(await page.locator('#notes .entry').count(),1)
  broken=false
  await page.click('nav [href="#progress"]')
  await page.waitForSelector('#recent .activity')
  assert.equal(await page.locator('#recent .activity').count(),2)
  assert.doesNotMatch(await page.innerText('#recent'),/未经审核|测试内容/)
  assert.match(await page.innerText('#recent'),/已合并/)
  assert.match(await page.getAttribute('#added a','href'),/view\/kuixing$/)
  for(const width of [1280,768,390,320]){
   await page.setViewportSize({width,height:785})
   for(const hash of ['progress','home','add','board']){
    await page.click('nav a[href="#'+hash+'"]')
    await page.waitForSelector('nav [aria-current][href="#'+hash+'"]')
    await scratch(page,hash+'-'+width)
   }
  }
  assert.deepEqual(failures,[])
  console.log('PASS',live?'Pages':'local','gallery, board, notes, room import, protected relay, filtering, approval, 320–1366px',owner?'owner roundtrip':'public key')
 }catch(e){console.error(failures);throw e}finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
