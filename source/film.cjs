// 用本地模型逐帧渲染。node film.cjs check 预览每个镜头的两端，node film.cjs 输出 1080p 序列。
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const {run}=require('./dev.cjs')
const fps=24,check=process.argv.includes('check'),dir=check?'film-check-3':'filmframes-3'
// 影像视点、秒、地点、字幕、摄影机横移与推进（米）、摇摄角（弧度）、时段
const chapters=[
 ['建桂街','old',[
  ['gateway',5.5,'从东大门进去','江西省大余中学',1.19,.42,.084],
  ['gold',4,'金球雕塑','沿着主路往西走',-1.51,1.18,-.068],
  ['flagcourt',4,'升旗台','金球对面，第一实验楼旁',1.09,.75,.067],
  ['avenue',4.5,'主干道','隔着一条路，教学楼和实验楼遥遥相望',6.21,4.81,.064],
  ['north',3.75,'光华楼','从篮球场上空望向北窗',-6.9,2.19,-.064],
  ['stairway',3.5,'东梯','从这里上三楼',0,.37,.012],
  ['corridor',3.75,'三楼外廊','沿走廊往西，去 303 教室',0,1.97,.008],
  ['lesson',4.75,'光华楼 303','黑板、挂钟和木课桌',.225,.19,.029],
  ['archway',4,'丽泽楼','东西两座楼梯，夹着三道拱门',.87,1.88,.048],
  ['B202',4.25,'丽泽楼 202','2019 年秋，二楼的高一（2）班',-.28,.255,-.058],
  ['stonebench',4.5,'老樟树下','卵石路上，石桌旁还有空位',-.85,.84,-.068],
  ['southcourt',4,'图书馆','从南大门走来，左手是水池，右手是小亭',1.63,1.67,.051],
  ['pavilion',3.75,'图书馆小亭','树荫下的红柱和彩梁',-.83,.693,-.064],
  ['studyhall',3.875,'萤竹楼一楼','阅览室里的书架和长桌',-.21,.42,-.031],
  ['rear',4.5,'自行车场','灰砖地上的树池，楼梯旁能穿过去的后门',1.25,1.07,.077],
  ['bend',4.75,'章水河湾','从跑道的弯道望向河岸',-7.6,4.27,-.073,1]
 ]],
 ['庾岭大道','new',[
  ['atgate',5.25,'走上新校门的台阶','江西省大余中学',0,2.93,0],
  ['seal',4,'回望校门','校徽两边各有一棵松树',2.5,2.02,.048],
  ['inscription',4.25,'校训石','广场正对着芷宾楼',-1.59,1.58,-.059],
  ['woodhall',4,'萤竹楼','木格吊顶下，沿外廊走向教室',0,1.73,.018],
  ['newlesson',4.25,'数学课','从课桌间望向讲台',.193,.21,.026],
  ['eastlane',3.75,'教学楼东侧','花箱排成一列，一直向北',1.27,1.81,.053],
  ['sportsday',4,'田径场','第六十二届田径运动会',-2.36,1.29,-.057],
  ['courtline',3.75,'山脚下的篮球场','蓝色球架，红绿相间的球场',1.63,1.77,.05],
  ['hillfront',4.5,'道源书院','再上一段石阶，就到山门了',.96,2.07,.049,1]
 ]],
 ['百年校庆','old',[
  ['arcade',4.25,'百年校庆那天','光华楼前，挂满了兄弟学校的贺幅',1.44,.86,.051],
  ['reunion',4.75,'回到建桂街','大余中学建校一百周年',1.04,.68,.039,2],
  ['tablet',4.25,'樟雅书香　百年芳华','青瓦墙上方，树梢垂下灯串',-1.05,.56,-.066,2],
  ['book',4.25,'旗台下的纪念展台','红色书页翻开，旁边是金色的花',.95,.48,.047,2],
  ['fountain',5.125,'金球喷泉','水柱落下来，灯光照亮台阶',-.92,.55,-.051,2],
  ['wish',6,'欢迎校友回家','江西省大余中学　1923 — 2023',.56,.32,.058,2]
 ]]
]
const scenes=[]
let total=0
for(const [chapter,site,list] of chapters)for(const [id,duration,title,text,dx,dz,pan,time=0] of list){
 const n=Math.round(duration*fps)
 scenes.push({chapter,site,id,duration,title,text,dx,dz,pan,time,n,start:total})
 total+=n
}
function prepare(){
 const cv=document.createElement('canvas')
 cv.width=innerWidth;cv.height=innerHeight
 const g=cv.getContext('2d',{alpha:false})
 const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t)
 let base,sc,viewer
 window.filmSetup=spec=>{
  if(spec.id==='B202')art.jump('li',2,2)
  else if(!art.position(spec.id))throw Error('缺少取景 '+spec.id)
  sc=spec
  const api=art.session()
  if(api.c.id!==sc.site)throw Error(sc.id)
  if(api.viewer.time!==sc.time)art.time(sc.time)
  const dialog=document.getElementById('about')
  if(!dialog.open)dialog.showModal()
  viewer=api.viewer;base=api.camera()
  viewer.frame(base,0)
  if(viewer.r.domElement.width!==innerWidth)throw Error('渲染分辨率与视口不符')
 }
 window.filmDraw=([k,t,first,last,preview])=>{
  let u=k/(sc.n-1),p=(.34*u+.66*smooth(u))-.5
  let v={...base},c=Math.cos(base.yaw),a=Math.sin(base.yaw)
  v.x+=p*(c*sc.dx-a*sc.dz);v.z+=p*(-a*sc.dx-c*sc.dz);v.yaw+=p*sc.pan
  if(!v.ground){v.y-=p*1.26;v.pitch+=p*.013}
  viewer.frame(v,t)
  g.drawImage(viewer.r.domElement,0,0,cv.width,cv.height)
  g.save();g.scale(cv.width/1920,cv.height/1080)
  const gradient=g.createLinearGradient(0,745,0,1080)
  gradient.addColorStop(0,'#03191400');gradient.addColorStop(.55,'#00191686');gradient.addColorStop(1,'#001611f5')
  g.fillStyle=gradient;g.fillRect(0,745,1920,335)
  g.fillStyle='#ecd08b';g.fillRect(82,896,4,112)
  g.fillStyle='#fffdf1';g.font='bold 52px STZhongsong,"Microsoft YaHei",SimSun,serif'
  g.fillText(sc.title,115,941)
  g.font='29px "Microsoft YaHei",sans-serif';g.fillStyle='#eef5ee';g.fillText(sc.text,115,1001)
  g.font='bold 32px STZhongsong,"Microsoft YaHei",SimSun,serif';g.textAlign='right';g.fillStyle='#fff5dc'
  g.fillText(sc.chapter,1834,957)
  g.font='23px "Microsoft YaHei",sans-serif';g.fillStyle='#ededdf'
  g.fillText('大余中学   /   双校区三维漫游',1834,1001)
  g.restore()
  if(!preview){
   const alpha=first?1-smooth(k/19):last?1-smooth((sc.n-1-k)/29):0
   if(alpha>0){g.globalAlpha=alpha;g.fillStyle='#0c2d28';g.fillRect(0,0,cv.width,cv.height);g.globalAlpha=1}
  }
  return cv.toDataURL('image/jpeg',.955).split(',')[1]
 }
}
run(async({page,call,ready})=>{
 await page.evaluate(prepare)
 const start=Date.now()
 // 在重开进程时，仅复用本次输入完全相同的帧。
 let digest=crypto.createHash('sha256')
 for(const source of [__filename,'captures/dev.html'])digest.update(fs.readFileSync(source))
 const manifest=JSON.stringify({hash:digest.digest('hex'),count:total,fps,scenes},null,2)
 fs.mkdirSync(dir,{recursive:true})
 let history=path.join(dir,'frames.json')
 if(!check&&fs.existsSync(history)&&fs.readFileSync(history,'utf8')!==manifest)throw Error('渲染输入已变，请先另存原有帧目录')
 fs.writeFileSync(history,manifest)
 let campus='old'
 for(const sc of scenes){
  if(campus!==sc.site){campus=sc.site;await call('site',campus);await ready()}
  await page.evaluate(o=>filmSetup(o),sc)
  for(let k=0;k<sc.n;k++){
   if(check&&k!==0&&k!==sc.n-1)continue
   const file=path.join(dir,String(sc.start+k).padStart(5,'0')+'.jpg')
   if(!check&&fs.existsSync(file)&&fs.statSync(file).size>5000){
    const img=fs.readFileSync(file)
    if(img.readUInt16BE(0)===0xffd8&&img.readUInt16BE(img.length-2)===0xffd9)continue
   }
   const img=await page.evaluate(q=>filmDraw(q),[k,(sc.start+k)/fps,sc.start===0,sc.start+sc.n===total,check])
   if(!img||img.length<5500)throw Error(file)
   fs.writeFileSync(file,Buffer.from(img,'base64'))
  }
  console.log(sc.id,sc.start+sc.n,'/',total,Math.round((Date.now()-start)/1000)+' s')
 }
 console.log('done',total/fps,'seconds',fps,'FPS')
},{width:check?928:1920,height:check?522:1080}).catch(e=>{console.error(e.stack);process.exitCode=1})
