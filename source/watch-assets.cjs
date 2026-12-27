// 复用视点册原图，按成片帧号生成静看与播放共用的地点目录。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {run}=require('./dev.cjs')
const dir=path.resolve(process.argv[2]||'../docs/film')
const data=JSON.parse(fs.readFileSync('filmframes-3/frames.json','utf8'))
const shots=data.scenes.map(({chapter,site,id,start,title,text})=>({chapter,site,id,at:start/data.fps,title,text}))
const ids=new Set()
for(const [i,{id,at,site}] of shots.entries()){
 assert(/^[A-Za-z0-9]+$/.test(id)&&!ids.has(id)&&['old','new'].includes(site))
 assert(i?at>shots[i-1].at:at===0)
 ids.add(id)
}
fs.mkdirSync(dir,{recursive:true})
async function build(){
 if(ids.has('B202')){
  await run(async({page})=>{
   const picture=await page.evaluate(()=>{
    art.jump('li',2,2)
    const {viewer,camera}=art.session()
    viewer.frame(camera(),3.5)
    return viewer.r.domElement.toDataURL('image/webp',.858)
   })
   assert(picture.startsWith('data:image/webp')&&picture.length>8000)
   fs.writeFileSync(path.join(dir,'B202.webp'),Buffer.from(picture.split(',')[1],'base64'))
  },{width:1600,height:900})
 }
 for(const id of ids){
  if(id!=='B202')fs.copyFileSync('captures/vp_'+id+'.webp',path.join(dir,id+'.webp'))
 }
 fs.copyFileSync('art/favicon.png',path.join(dir,'badge.png'))
 fs.writeFileSync(path.join(dir,'shots.js'),'// 根据 filmframes-3/frames.json 生成。\nconst filmShots='+JSON.stringify(shots,null,1)+'\n')
 console.log(shots.length+' 个地点，'+data.count/data.fps+' 秒')
}
build().catch(e=>{console.error(e);process.exitCode=1})
