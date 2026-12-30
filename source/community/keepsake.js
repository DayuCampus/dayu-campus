import {asBlob,readyPrint,withFooter,downloadBlob,photoArea,printSize,footer} from '../camera/print.js'
import {letters,measure,perLine,baseRows} from './grid.cjs'

const song='"STZhongsong","Songti SC","SimSun","Noto Serif CJK SC",serif'
const kai='"STKaiti","KaiTi","FangSong","Songti SC","SimSun",serif'
const green='#155649',ink='#2a302b',vermilion='#a44134'
function label(g,text,x,y,size,alignment='left',color=green,font=song,max=4000){
 g.font=size+'px '+font;g.textAlign=alignment;g.textBaseline='middle';g.fillStyle=color
 g.fillText(text,x,y,max)
}
function rule(g,x,y,x1,y1,color='#baa982',line=2){
 g.beginPath();g.moveTo(x,y);g.lineTo(x1,y1);g.lineWidth=line;g.strokeStyle=color;g.stroke()
}
function autograph(g,row,x,y,w,size){
 const text=[row.alias?.trim(),row.year?.trim()].filter(Boolean).join('　')
 const day=row.writtenOn||row.publishedOn||row.date
 const dayText=day?(row.writtenOn?'':row.publishedOn?'首发于 ':'收录于 ')+day.replaceAll('-',' · '):row.credit
 const mask=row.hiddenName
 if(!mask)label(g,text,x,y,size,'right',ink,kai,w)
 else{
  const suffix=row.year?.trim()?'　'+row.year.trim():''
  g.save()
  g.font=size+'px '+kai
  const length=g.measureText(mask.surname+suffix).width+mask.size*size
  g.translate(x,y);g.scale(Math.min(1,w/length),1)
  label(g,mask.surname,-length,0,size,'left',ink,kai)
  const right=-g.measureText(suffix).width
  g.fillStyle='#989b98'
  for(let i=0;i<mask.size;i++)g.fillRect(right-(i+.9)*size,-.43*size,.78*size,.86*size)
  if(suffix)label(g,suffix,0,0,size,'right',ink,kai)
  g.restore()
 }
 if(dayText)label(g,dayText,x,y+(text?1.45:0)*size,size*.76,'right','#6f604b',song,w)
}
function page(w,h,fill){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const g=c.getContext('2d')
 g.fillStyle=fill;g.fillRect(0,0,w,h)
 return {c,g}
}
function note(row,color){
 const w=1340
 const {c,g}=page(w,w,'#fffdf4')
 const layer=(x,y,k)=>{
  g.fillStyle=k
  g.beginPath();g.roundRect(x,y,1200,1186,9);g.fill()
 }
 g.save()
 g.shadowBlur=28;g.shadowOffsetY=10;g.shadowColor='#47280d30'
 layer(76,94,'#d2bf9f');g.restore()
 layer(74,87,'#eee0bb');layer(72,80,'#cdbda1');layer(70,73,color)
 label(g,row.series||'余 中 寄 语',151,159,34,'left',green,song)
 label(g,'便 笺',1185,159,33,'right',green)
 rule(g,150,221,1190,221,'#80492549')
 const title=letters((row.title||'').trim()),heading=Math.ceil(title.length/16)
 const max=row.dense?16:12,rows=row.dense?10:6,dx=1032/max,dy=(795-heading*56)/rows
 // 短句靠近纸心，较长的信自然排满，不改变作者主动换行的位置。
 const used=row.body.split('\n').reduce((n,line)=>n+Math.max(1,Math.ceil(letters(line).length/max)),0)
 const offset=Math.max(0,(rows-used)*dy*.42)
 for(let i=0;i<heading;i++){
  const part=title.slice(i*16,(i+1)*16)
  label(g,part.join(''),670,280+56*i+offset,46,'center',vermilion,song,1055)
 }
 let x=0,y=0
 for(const a of letters(row.body)){
  if(a==='\n'){x=0;y++;continue}
  if(x===max){x=0;y++}
  if(y>=rows)throw Error('便签已经写满，请转到答题卡保存。')
  label(g,a,154+(x+.5)*dx,240+heading*56+(y+.5)*dy+offset,Math.min(dx*.82,dy*.79),'center',ink,kai,dx-1)
  x++
 }
 autograph(g,row,1186,1087,1030,44)
 return c
}
function letter(row){
 const {c,g}=page(2440,1720,'#fffae7')
 printLetter(g,row)
 return c
}
function printLetter(g,row){
 const title=(row.title||'').trim(),body=row.body,fit=measure(body,title)
 if(!fit.fits)throw Error('文字超出答题卡，请先调整。')
 const left=84,top=198,step=48,yStep=52,w=perLine*step,h=baseRows*yStep
 label(g,'写 给 余 中',left,98,59)
 label(g,row.series||'校 友 寄 语　 /　答 题 卡',2356,96,33,'right',green,song,1325)
 rule(g,left,160,2356,160,green,3)
 for(let i=0;i<3;i++){
  const x=left+i*776
  g.fillStyle='#fffdf3';g.fillRect(x,top,w,h)
  g.strokeStyle='#b27962';g.lineWidth=2;g.strokeRect(x,top,w,h)
  for(let j=1;j<baseRows;j++)rule(g,x,top+j*yStep,x+w,top+j*yStep,'#cb977e',1.45)
  for(let k=1;k<perLine;k++)rule(g,x+step*k,top,x+step*k,top+h,'#d7b097',1)
 }
 const heading=letters(title)
 for(let l=0;l<fit.head;l++){
  const bits=heading.slice(l*perLine,(l+1)*perLine)
  bits.forEach((a,i)=>label(g,a,left+(i+(perLine-bits.length+1)*.5)*step,top+(l+.55)*yStep,40,'center',vermilion,song,step-2))
 }
 let col=0,line=fit.head
 for(const a of letters(body)){
  if(a==='\n'){line++;col=0;continue}
  if(col===perLine){line++;col=0}
  const x=left+Math.floor(line/baseRows)*776+(col+.5)*step
  label(g,a,x,top+(line%baseRows+.54)*yStep,39,'center',ink,kai,step-2);col++
 }
 label(g,row.page||'大 余 中 学 数 字 计 划',left,1604,32,'left','#806b4e')
 autograph(g,row,2355,1576,1540,42)
}
export async function saveLetter(row,slipColor,picture){
 if(!row.body.trim())throw Error('请先写几句话。')
 await readyPrint()
 let c=slipColor?note(row,slipColor):letter(row)
 if(picture){
  const image=await createImageBitmap(picture)
  try{
   const {pad,w,h}=photoArea(image),vertical=h>w*1.12
   const gap=Math.round(c.width*.021)
   const scale=vertical?c.height/h:Math.min(c.width/w,c.width*.82/h)
   const dw=Math.round(w*scale),dh=Math.round(h*scale)
   const dst=page(c.width+(vertical?dw+gap:0),c.height+(vertical?0:dh+gap),'white')
   dst.g.drawImage(c,0,0)
   dst.g.drawImage(image,pad,pad,w,h,vertical?c.width+gap:(c.width-dw)/2,vertical?0:c.height+gap,dw,dh)
   c=dst.c
  }finally{image.close()}
 }
 return downloadBlob(await asBlob(withFooter(c,row.publicShot)),'余中寄语 · '+(slipColor?'便签':'答题卡')+' · '+(row.writtenOn||row.publishedOn||row.date||'留念')+'.png')
}

// 小笺沿用等候页的留白、字标和字形。把标点留在上一行，末行尽量不落单字。
export async function saveShort(row,brand){
 await readyPrint()
 await brand.decode()
 const {c,g}=page(1580,958,'#f0f2f1')
 g.fillStyle='#fff';g.beginPath();g.roundRect(20,20,1540,918,64);g.fill()
 g.drawImage(brand,1226,40,296,296*brand.naturalHeight/brand.naturalWidth)
 const text=letters(row.body),lines=[]
 const close=/^[，。！？、；：”’…）》]/u,open=/^[（“‘《]/u
 while(text.length){
  let end=Math.ceil(text.length/Math.ceil(text.length/17))
  if(end<text.length){
   for(let i=end;i>=end-3&&i>=1;i--)if(close.test(text[i-1])){end=i;break}
   if(open.test(text[end-1]))end--
   while(end<text.length&&close.test(text[end]))end++
  }
  lines.push(text.splice(0,Math.max(1,end)).join(''))
 }
 const size=lines.length<=2?76:68,step=size*1.78
 for(const [i,line] of lines.entries())label(g,line,790,497+(i-(lines.length-1)/2)*step,size,'center','#262828',song,1324)
 return downloadBlob(await asBlob(withFooter(c)),'余中小笺 · ChatGPT · '+row.key.slice(4)+'.png')
}

// 长信按自然段分页，保留标题、出处和页码，按阅读顺序拼成一张相纸。
export async function saveEdition(r,status){
 await readyPrint()
 const pages=[],body=r.paragraphs
 let group=[]
 function flush(){if(group.length){pages.push(group.join('\n'));group=[]}}
 for(const para of body){
  if(!measure([...group,para].join('\n'),r.title).fits)flush()
  if(!measure(para,r.title).fits){
   let part=''
   for(const ch of letters(para)){
    if(!measure(part+ch,r.title).fits){group=[part];flush();part=''}
    part+=ch
   }
   group.push(part)
  }else group.push(para)
 }
 flush()
 const heading={series:'致 余 中 校 友　 /　特别来信',title:r.title,alias:r.name,year:r.role,publishedOn:r.publishedOn}
 if(pages.length===1)return saveLetter({...heading,body:pages[0]})
 // 在最终画布上逐页排印。五页只占一块约 15 MP 的画布，手机不用同时持有五张原图。
 const frame=printSize(2440,1720)
 const gap=12
 const maxScale=Math.min(1,1920/frame.w,(8064-gap*(pages.length-1))/(frame.h*pages.length))
 async function longImage(scale){
  const width=Math.floor(frame.w*scale),height=Math.ceil(frame.h*scale)
  const pad=Math.round(frame.pad*scale),foot=Math.round(frame.footer*scale)
  const c=document.createElement('canvas')
  c.width=width;c.height=(height+gap)*pages.length-gap
  try{
   const g=c.getContext('2d',{alpha:false})
   if(!g)throw Error('无法创建长图。')
   g.fillStyle='#e3e9e6';g.fillRect(0,0,c.width,c.height)
   for(const [i,body] of pages.entries()){
    status('正在拼成长图 · 第 '+(i+1)+' / '+pages.length+' 页')
    await new Promise(done=>setTimeout(done,0))
    const page='大余中学数字计划　·　'+(i+1)+' / '+pages.length
    g.save()
    g.translate(0,(height+gap)*i)
    g.fillStyle='white';g.fillRect(0,0,width,height)
    g.save()
    g.translate(pad,pad);g.scale((width-pad*2)/2440,(height-foot-pad)/1720)
    g.fillStyle='#fffae7';g.fillRect(0,0,2440,1720)
    printLetter(g,{...heading,body,page})
    g.restore()
    footer(g,width,height-foot,foot,pad*.72,true)
    g.restore()
   }
   status('正在保存整封信…')
   return await asBlob(c)
  }finally{c.width=c.height=1}
 }
 let picture
 try{picture=await longImage(maxScale)}
 catch{picture=await longImage(maxScale*.72)}
 return downloadBlob(picture,r.name+' · '+r.title+' · '+pages.length+'页长图.png')
}
