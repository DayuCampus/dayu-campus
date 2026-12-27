import {locationOf} from './replies.js'
import {elevation} from './front.js'
const ns='http://www.w3.org/2000/svg'
const song='"STZhongsong","Songti SC",SimSun,serif',sans='"Microsoft YaHei","PingFang SC",sans-serif'
export function labelRoom(cell,rows){
 const plate=cell.querySelector('.plaque')
 if(!plate||!rows.length)return
 const x=Number(plate.getAttribute('x')),w=Number(plate.getAttribute('width')),y=Number(plate.getAttribute('y')),h=Number(plate.getAttribute('height'))
 const p=plate.parentNode, code=cell.dataset.id
 const admission=rows.length===2&&rows.some(q=>q.id==='B202'&&q.year==='2019 年入学')&&rows.some(q=>q.id==='B202'&&q.year==='2019 级 · 分班图')
 const line=admission?'高一2班·理2':rows.length!==1?rows.length+' 条记录':(rows[0].usage||'见补充')+(rows[0].guess?'？':'')
 const compact=line.replace(/([一二三四五六])\s*[(（]\s*(\d{1,3})\s*[)）]\s*班/g,'$1$2班')
 const count=Array.from(compact).length,limit=Math.max(4,Math.floor((w-8)/12))
 const short=count>limit?Array.from(compact).slice(0,limit-1).join('')+'…':compact
 plate.setAttribute('fill','#983e26')
 plate.setAttribute('stroke','#fff8cf')
 plate.removeAttribute('stroke-dasharray')
 const extra=h<42?8:6
 plate.setAttribute('y',y-extra)
 plate.setAttribute('height',h+extra*1.5)
 p.querySelectorAll('text').forEach(q=>q.remove())
 const mid=x+w/2
 function text(v,z,size,color,font){
  const t=document.createElementNS(ns,'text')
  for(let [k,j]of Object.entries({x:mid,y:z,'font-size':size,'font-weight':'700','text-anchor':'middle',fill:color,'font-family':font}))t.setAttribute(k,j)
  t.textContent=v;p.append(t)
 }
 text(code,y+h*.29,Math.min(20,w*.26),'#ffecb4','Arial')
 text(short,y+h*.86,Math.min(25,h*.53,(w-8)/Array.from(short).length),'white',sans)
 const title=document.createElementNS(ns,'title')
 title.textContent=rows.map(r=>[r.id,r.year,r.usage,r.detail,r.guess?'记不准':''].filter(Boolean).join(' · ')).join('\n')
 cell.append(title)
 cell.setAttribute('aria-label',code+' '+short)
}
const title=(b)=>'大余中学 · '+(b.site==='new'?'庾岭大道新校区':'建桂街老校区')
function layout(c,s,max){
 let list=[],v=''
 for(const char of s){
  if(c.measureText(v+char).width>max&&v){list.push(v);v=''}
  v+=char
 }
 if(v)list.push(v)
 return list
}
// 仅把当前楼、选定学年的公开字段放上图。不把浏览器数据、文件名或来源图写入图片。
export async function makePicture(b,source,filter,heading=''){
 const rows=source.filter(r=>locationOf(r.id)?.b===b.code&&(!filter||r.year===filter))
 if(rows.length>100)throw Error('这栋楼记录较多，请选一个学年再出图。')
 const temp=document.createElement('div');temp.innerHTML=elevation(b,false,'save')
 const svg=temp.firstElementChild
 for(let node of svg.querySelectorAll('[data-id]'))labelRoom(node,rows.filter(r=>r.id===node.dataset.id||r.id.slice(0,-1)===node.dataset.id))
 svg.setAttribute('width',2880);svg.setAttribute('height',1448)
 svg.setAttribute('font-family',sans)
 const data=new XMLSerializer().serializeToString(svg)
 const a=new Image();a.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(data)
 await a.decode()
 const cv=document.createElement('canvas'),c=cv.getContext('2d')
 c.font='500 25px '+sans
 const list=rows.map(q=>[q.id,layout(c,[q.year,q.usage,q.detail,q.guess?'记不准':''].filter(Boolean).join('　·　'),1240)])
 const h=896+list.reduce((v,x)=>v+x[1].length*35+15,0)
 if(h>7600)throw Error('图片需要分页，请选一个学年，或导出文字。')
 // 兼顾手机上 WebKit 的画布面积上限
 const k=Math.min(2,Math.sqrt(14500000/(1504*h)))
 cv.width=Math.ceil(1504*k);cv.height=Math.ceil(h*k);c.scale(k,k)
 c.fillStyle='#f8f6ee';c.fillRect(0,0,1504,h)
 c.font='700 34px '+song;c.fillStyle='#144e40';c.fillText(title(b),38,52)
 c.textAlign='right';c.fillStyle='#9e462b';c.font='700 25px '+sans
 c.fillText(filter||heading||'房间回忆　/　定位编号',1465,49,720)
 c.textAlign='left'
 c.drawImage(a,32,78,1440,724)
 let y=843
 for(let [id,lines]of list){
  c.font='700 25px Arial';c.fillStyle='#9d462b';c.fillText(id,53,y)
  c.fillStyle='#183d35';c.font='500 25px '+sans
  for(let text of lines){c.fillText(text,203,y);y+=35}
  c.fillStyle='#d6d9cd';c.fillRect(46,y-18,1412,1.6);y+=15
 }
 c.fillStyle='#586860';c.font='500 23px '+sans
 c.fillText(rows.length?'按回忆标注，年份和原话见上方。虚线表示大致分区，编号用于找位置。':'回复「编号＋年份或届别＋当年的班级或用途」。虚线表示大致分区，楼层和间数都可以补。',48,y+9)
 return new Promise((ok,fail)=>cv.toBlob(b=>b?ok(b):fail(Error('保存图片失败，请选较少的记录。')),'image/png'))
}
