import {sections,groups,byCode,floorCN} from './catalog.js'
import {head,strip,compass,diagram,keyline} from './diagram.js'
import {orientation,elevation,locationDiagram} from './front.js'
import {parse,readJSON,line,csv,variants,clean,unique,locationOf,idOf} from './replies.js'
const $=k=>document.getElementById(k),on=(k,fn)=>$(k).onclick=fn, text=(k,v)=>$(k).textContent=v
const find=k=>sections.find(b=>b.code===k)
let table=false,noNumbers=false,current,items=[],batch=[],edited,cursor=-1,timer,lastYear='',local=true,unread=[]
const key='dayu.rooms.personal.v1'
if(/^https?:$/.test(location.protocol))$('onLinks').hidden=false
function notify(s){
 const t=$('toast'),parent=document.querySelector('dialog[open]')||document.body
 parent.append(t);text('toast',s);t.hidden=false
 clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,3400)
}
const save=(rows,schema='dayu.rooms.1')=>JSON.stringify({schema,rows},null,2)
try{items=readJSON(localStorage.getItem(key)||save([]));lastYear=items.at(-1)?.year||''}catch{local=false}
function store(){
 try{localStorage.setItem(key,save(items));local=true}catch{local=false}
 render()
}
function render(){
 let b=current
 if(!b)return
 document.querySelectorAll('#sites button').forEach(a=>a.setAttribute('aria-pressed',a.dataset.site===b.site))
 $('which').innerHTML=groups.filter(([,ids])=>find(ids[0]).site===b.site).map(([name,ids])=>'<optgroup label="'+name+'">'+ids.map(k=>'<option value="'+k+'">'+k+'　'+find(k).name+'</option>').join('')+'</optgroup>').join('')
 $('which').value=b.code
 const paper=$('paper')
 paper.className='tone'+b.group+(paper.classList.contains('big')?' big':'')
 const a0=orientation(b)
 const landmarks='<div class="landmarks"><strong>← 左边　'+a0.left+'</strong><span>'+a0.stance+'</span><strong>右边　'+a0.right+' →</strong></div>'
 let face=strip(b)+landmarks+'<div class="roll">'+elevation(b,true)+'</div>'
 let grid=head(b)+strip(b)+compass(b)+'<div class="roll">'+diagram(b,true)+'</div>'
 paper.innerHTML=(table?grid:face)+'<div class="bottomInfo"><div><p class="cardText">'+b.note+'</p><p class="legend">'+(table?keyline(b):'虚线牌只分区。点图中编号填写，左右滑动可看放大图。')+'</p></div><div class="whereMap"><b>在校园里的位置　·　左西右东</b>'+locationDiagram(b,true)+'</div></div>'
 paper.classList.toggle('noNumbers',noNumbers&&!table)
 text('styleToggle',table?'看楼正面':'切到简表');$('hideNo').hidden=table
 text('hideNo',noNumbers?'显示编号':'隐藏编号')
 let n=0
 for(let el of paper.querySelectorAll('[data-id]')){
  const code=el.dataset.id, matches=items.filter(r=>r.id===code||r.id.slice(0,-1)===code)
  el.onclick=()=>open(code)
  el.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&el.classList.contains('frontCell')){e.preventDefault();open(code)}}
  if(matches.length){n++;el.classList.add('done');if(el.querySelector('.fill'))el.querySelector('.fill').textContent=matches.length>1?matches.length+' 条':matches[0].usage||'已补记'}
 }
 const rail=paper.querySelector('.strip'),a=rail.querySelector('.here')
 if(a)rail.scrollLeft=Math.max(0,a.offsetLeft-rail.offsetLeft-rail.clientWidth*.42)
 text('figure','本图记下 '+n+' 格')
 $('mine').replaceChildren()
 items.forEach((row,i)=>{
  let btn=document.createElement('button'),lab=document.createElement('b'),s=document.createElement('span'),ed=document.createElement('i')
  btn.className='record';lab.textContent=row.id;s.textContent=[row.year,row.usage,row.detail,row.guess?'记不准':''].filter(Boolean).join(' · ');ed.textContent='编辑'
  btn.append(lab,s,ed);btn.onclick=()=>{choose(locationOf(row.id).b);open(row.id,i)};$('mine').append(btn)
 })
 text('ownCount',items.length?'· '+items.length+' 条':'')
 text('status',items.length?'记下 '+items.length+' 条':'还没填')
 text('notice',local?'只保存在当前浏览器。再次点同一格可补不同年份，点下方条目可编辑。':'这个浏览器暂时不能保存。离开页面前请先复制文字或导出文件。')
 for(let k of ['copy','review','json','saveTxt','withMine'])$(k).disabled=!items.length
}
function choose(id,hash=true){
 const next=find(id)
 if(!next)return
 current=next;render()
 if(hash&&location.hash!=='#'+id){try{history.replaceState(null,'','#'+id)}catch{}}
}
function locate(v){
 const code=idOf(v),b=find(code),c=locationOf(code)
 if(b){choose(code);return}
 if(c){choose(c.b);open(c.id);return}
 notify('没找到这个编号。可以试试 A303，或选择“补一处没画的”。')
}
$('which').onchange=e=>choose(e.target.value)
$('sites').onclick=e=>{if(e.target.dataset.site)choose(e.target.dataset.site==='old'?'A':'XA')}
$('paper').onclick=e=>{
 let a=e.target.closest('.strip a,.locatorBtn')
 if(a){e.preventDefault();choose(a.getAttribute('href').slice(1))}
}
$('locate').onsubmit=e=>{e.preventDefault();$('lookup').blur();locate($('lookup').value)}
on('zoom',()=>{let b=$('paper').classList.toggle('big');text('zoom',b?'还原大小':'放大看图');if(b)notify('可左右滑动查看整层')})
on('extra',()=>open(current.code+'+'))
on('styleToggle',()=>{table=!table;render()})
on('hideNo',()=>{noNumbers=!noNumbers;$('paper').classList.toggle('noNumbers',noNumbers);text('hideNo',noNumbers?'显示编号':'隐藏编号')})
function open(code,i=-1){
 let c=locationOf(code)
 if(!c)return
 let row=items[i]||{},f=$('editor').elements
 cursor=i;edited=c.id;text('editorCode',c.id)
 text('title',c.building.name+' · '+(c.extra?'补画位置':floorCN(c.f)+(c.label?' '+c.label:'')))
 text('sub',c.extra?'请写哪一层、哪个方向，或最靠近图上的哪一格。':i>=0?'编辑这条。其他年份的记录保持原样。':items.some(v=>v.id===c.id)?'这里已填过。可再添一个年份，也可回到下面的列表改原记录。':c.loose?'这格是大致区域。可以连写它有几间、分别作什么用。':'按当时的记忆填。图中编号只用来定位。')
 f.year.value=row.year??lastYear
 for(let k of ['usage','detail'])f[k].value=row[k]||''
 f.guess.checked=!!row.guess;text('editorError','')
 $('remove').hidden=i<0;$('remove').textContent='删除这条'
 $('edit').showModal()
}
$('editor').onsubmit=e=>{
 e.preventDefault()
 let f=e.target.elements
 let obj=clean({id:edited,year:f.year.value,usage:f.usage.value,detail:f.detail.value,guess:f.guess.checked})
 if(!obj){text('editorError','请写一下班级、用途或位置补充。');return}
 if(items.some((a,i)=>i!==cursor&&JSON.stringify(a)===JSON.stringify(obj))){text('editorError','这一条已在下面的列表里。');return}
 if(cursor>=0)items[cursor]=obj;else items.push(obj)
 lastYear=obj.year;$('edit').close();store();notify('已记下 '+edited+'，还可以点其他位置')
}
on('remove',()=>{
 if($('remove').textContent!=='确定删除'){text('remove','确定删除');return}
 if(cursor>=0){items.splice(cursor,1);$('edit').close();store()}
})
for(let btn of document.querySelectorAll('[data-close]'))btn.onclick=()=>btn.closest('dialog').close()
const reply=()=>['大余中学 · 房间回忆',...unique(items).map(line)].join('\n')
function preview(){ $('out').value=reply();if(!$('reply').open)$('reply').showModal() }
async function copy(){
 try{await navigator.clipboard.writeText(reply());$('reply').close();notify('已复制，粘贴到群里就好')}
 catch{
  preview();$('out').focus();$('out').select()
  let copied=false
  try{copied=document.execCommand('copy')}catch{}
  if(copied){$('reply').close();notify('已复制，粘贴到群里就好')}
  else notify('浏览器没能复制。请长按选中文字，再点复制。')
 }
}
on('review',preview);on('copy',copy);on('copyAll',copy)
function download(name,contents){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([contents],{type:'application/octet-stream'}))
 a.href=url;a.download='大余中学·'+name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000)
}
on('json',()=>download('房间标注.json',save(items)))
on('saveTxt',()=>download('房间回忆.txt',reply()))
on('csv',()=>download('房间回忆汇总.csv',csv(batch)))
on('mergedJson',()=>download('房间回忆汇总.json',save(batch,'dayu.responses.1')))
function refresh(){
 const diff=variants(batch)
 text('stats','共 '+batch.length+' 条 · '+(new Set(batch.map(a=>a.id))).size+' 处 · 同年多种说法 '+diff.size+' 组'+(unread.length?' · 未识别 '+unread.length+' 行，留在输入框内':''))
 $('merged').replaceChildren()
 for(let r of batch){
  let p=document.createElement('p');p.textContent=line(r)
  if(diff.has(r.id+'|'+r.year))p.className='diff'
  $('merged').append(p)
 }
 for(let k of ['csv','mergedJson'])$(k).disabled=!batch.length
}
on('responses',()=>{refresh();$('merge').showModal()})
on('withMine',()=>{batch=unique([...batch,...items]);refresh()})
on('parse',()=>{
 const r=parse($('paste').value)
 unread=r.missing;$('paste').value=unread.join('\n')
 batch=unique([...batch,...r.rows]);refresh()
})
on('importer',()=>$('myFile').click())
on('readBatch',()=>$('batch').click())
for(let n of ['myFile','batch'])$(n).onchange=async e=>{
 let input=e.target,rows=[],invalid=0,missing=[]
 for(let file of input.files){
  try{
   if(file.size>4000000)throw Error('文件太大')
   let data=(await file.text()).replace(/^\uFEFF/,'')
   if(file.name.toLowerCase().endsWith('.json'))rows.push(...readJSON(data))
   else if(n==='batch'){let r=parse(data);rows.push(...r.rows);missing.push(...r.missing)}
   else invalid++
  }catch{invalid++}
 }
 input.value=''
 if(n==='myFile'){items=unique([...items,...rows]);store()}
 else{batch=unique([...batch,...rows]);if(missing.length){unread=missing;$('paste').value+=('\n'+missing.join('\n')).trimStart()}refresh()}
 notify('读到 '+rows.length+' 条，重复内容已合并'+(invalid?'。有 '+invalid+' 个文件无法读取':''))
}
function boot(){
 let id=location.hash.slice(1).toUpperCase()
 if(!find(id)&&!locationOf(id))id='A'
 choose(find(id)?id:locationOf(id).b,false)
 if(locationOf(id))open(id)
}
boot()
addEventListener('hashchange',boot)
