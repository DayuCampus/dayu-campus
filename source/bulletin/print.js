// 把每一版当作一张独立的校刊剪页。先测字排完，再按整页高度决定输出倍率。
const width=1080,margin=68,ink='#203f38',green='#115448',seal='#a2392c'
const song='"Songti SC","STSong","SimSun","Noto Serif CJK SC",serif'
const sans='system-ui,"Microsoft YaHei",sans-serif'
function lines(ctx,text,max){
 const result=[],terms=text.match(/[\da-zA-Z]+(?:\.[\da-zA-Z]+)*|./gu)||[]
 let row='',len=0
 for(const token of terms){
  const w=ctx.measureText(token).width
  if(row&&len+w>max&&row.length>1){
   const keep=/[“「《（]$/u.test(row)||/^[。，！；、？：”」》）]/u.test(token)
   // 把标点前面的字一起带到下一行，避免一行开头只剩句号。
   const tail=keep?Array.from(row).pop():''
   result.push(row.slice(0,row.length-tail.length).trimEnd())
   row=tail;len=ctx.measureText(row).width
  }
  if(!row&&!token.trim())continue
  row+=token;len+=w
 }
 if(row)result.push(row.trimEnd())
 return result
}
function compose(ctx,items,compact){
 const multiple=items.length>1
 const size=compact?34:39,step=compact?53:65,col=width-2*margin
 const blocks=[]
 let y=multiple?179:207
 for(const item of items){
  const top=y,head=(compact?43:49)+'px '+song
  ctx.font='bold '+head
  const titles=lines(ctx,item.title,col-184)
  y+=titles.length*(compact?57:69)+17
  ctx.font=size+'px '+sans
  const paragraphs=item.body.split('　').filter(Boolean).map(t=>lines(ctx,t,col-3))
  const bodyTop=y
  y+=paragraphs.reduce((h,p)=>h+p.length*step,0)+(paragraphs.length-1)*18
  blocks.push({top,item,titles,bodyTop,paragraphs,head})
  y+=compact?72:96
 }
 return {blocks,size,step,height:y+(compact?60:78)}
}
function paint(ctx,layout,items){
 const {blocks,height,size,step}=layout
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const write=(t,x,y,font,c,end=false)=>{
  ctx.fillStyle=c;ctx.font=font;ctx.textAlign=end==='center'?'center':end?'right':'left'
  ctx.fillText(t,x,y)
 }
 ctx.textBaseline='middle'
 rect(0,0,width,height,'#fffdf4')
 rect(0,0,width,16,green)
 rect(0,16,width,5,'#d3b076')
 const right=width-margin
 // 校刊报头与红色期号印章。
 const single=items.length===1
 const mid=single?98:85
 write('大余中学',margin,mid,'bold 52px '+song,green)
 rect(margin+238,mid-20,2,40,'#a69474')
 write('双校区漫游  ·  校园公告栏',margin+266,mid,'bold 31px '+sans,green)
 ctx.save();ctx.translate(right-105,mid);ctx.rotate(-.044)
 ctx.lineWidth=3;ctx.strokeStyle=seal;ctx.strokeRect(-103,-33,206,66);ctx.strokeRect(-97,-27,194,54)
 write(single?'更 新 留 念':'合 订 · '+items.length+' 期',0,0,'bold 31px '+song,seal,'center')
 ctx.restore()
 rect(margin,mid+57,width-2*margin,3,green)
 for(const {top,item,titles,bodyTop,paragraphs,head} of blocks){
  if(top!==blocks[0].top){
   for(let x=margin;x<right-6;x+=18)rect(x,top-29,9,2,'#c5bca8')
  }
  write(item.version,margin,top+28,'bold 38px '+sans,seal)
  let y=top+28
  for(const t of titles){write(t,margin+178,y,'bold '+head,green);y+=size===34?57:69}
  y=bodyTop+step/2
  for(const p of paragraphs){
   for(const t of p){write(t,margin,y,size+'px '+sans,ink);y+=step}
   y+=18
  }
 }
 rect(margin,height-115,width-2*margin,2,green)
 write('建桂街   /   庾岭大道',margin,height-65,'bold 28px '+song,green)
 write('dayucampus.github.io/dayu-campus/',right,height-65,'26px '+sans,green,true)
}
export async function printHistory(items){
 if(!items.length)throw Error('请先选一条更新')
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false})
 if(!ctx)throw Error('请换浏览器保存图片')
 const layout=compose(ctx,items,items.length>=8)
 // 同时限制长边与总像素，给手机的编码缓冲区留余量。绝不按固定高度裁掉页尾。
 const scale=Math.min(1,15700/layout.height,Math.sqrt(14500000/(layout.height*width)))
 try{
  for(const ratio of [scale,scale*.72,scale*.5]){
   try{
    canvas.width=Math.ceil(width*ratio);canvas.height=Math.ceil(layout.height*ratio)
    ctx.setTransform(canvas.width/width,0,0,canvas.height/layout.height,0,0)
    paint(ctx,layout,items)
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
    if(blob?.size)return blob
   }catch{/* 部分浏览器会直接拒绝大画布，按比例重绘同一份排版。 */}
  }
  throw Error('图片太长了，可以分两次选取，或选择逐张保存')
 }finally{canvas.width=canvas.height=1}
}
