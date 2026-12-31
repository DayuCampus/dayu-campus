import {maxBytes,packPhoto,readAsData} from './packet.js'
export const transferMarkup=`<section id="saveTransfer" hidden>
 <p>在聊天窗口里存不了图？把照片复制到剪贴板，用手机浏览器取回来。</p>
 <h3>1　复制照片码</h3>
 <p class="muted">照片码包含整张图，只留在自己的设备上。别发给别人，取图后可复制其他文字覆盖。</p>
 <div class="sizes"><button id="saveLight" type="button">轻巧版</button><button id="saveFull" type="button">原图</button></div>
 <p class="muted" id="saveInfo"></p>
 <button id="saveCode" class="main" type="button" disabled>复制照片码</button>
 <textarea id="saveText" readonly hidden aria-label="全选后手动复制照片码" autocapitalize="off" spellcheck="false"></textarea>
 <p role="status" id="copyState"></p>
 <h3>2　打开取图页</h3>
 <p class="muted">点下方按钮，再从右上角菜单选“浏览器打开”。在取图页粘贴，途中别复制网址。</p>
 <a id="savePage" rel="noreferrer noopener" target="_blank" href="https://dayucampus.github.io/dayu-campus/save/">打开取图页 ↗</a>
</section>`

function jpg(canvas,quality){
 return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error()),'image/jpeg',quality))
}
export async function compact(media){
 if(!media.naturalWidth)await media.decode()
 const w=media.naturalWidth,h=media.naturalHeight,canvas=document.createElement('canvas')
 // 先保留文字的分辨率，再视剪贴板体积降低质量。长图另留较长的边。
 const limit=w*2<h?6500:1920
 let zoom=Math.min(1,limit/Math.max(w,h),Math.sqrt(3600000/(w*h)))
 try{
  for(let i=0;i<7;i++){
   canvas.width=Math.max(1,Math.round(w*zoom));canvas.height=Math.max(1,Math.round(h*zoom))
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
   ctx.imageSmoothingQuality='high'
   ctx.drawImage(media,0,0,canvas.width,canvas.height)
   const blob=await jpg(canvas,i===0?.9:i===1?.83:.77)
   if(blob.size<=240*1024||i===6)return {blob,width:canvas.width,height:canvas.height}
   if(i>0)zoom*=Math.min(.88,Math.sqrt(220*1024/blob.size))
  }
 }finally{canvas.width=canvas.height=1}
}
export function transferPanel($,dialog,media,original,smaller){
 const text=$('saveText'),copy=$('saveCode'),state=$('copyState')
 const useOriginal=original.size<=maxBytes&&['image/png','image/jpeg'].includes(original.type)
 $('saveFull').hidden=!useOriginal
 const full=async()=>({blob:original,width:media.naturalWidth,height:media.naturalHeight})
 let pending=0,code
 async function select(raw){
  const serial=++pending
  code='';copy.disabled=true;text.value='';text.hidden=true;state.textContent=''
  $('saveFull').setAttribute('aria-pressed',String(raw))
  $('saveLight').setAttribute('aria-pressed',String(!raw))
  $('saveInfo').textContent='正在本机准备图片…'
  try{
   const {blob,width,height}=await (raw?full():smaller())
   const data=await readAsData(blob)
   if(serial!==pending||!dialog.open)return
   code=packPhoto(data,blob.size)
   $('saveInfo').textContent=(raw?'原图':'压缩 JPG')+' · '+width+' × '+height+' · '+Math.ceil(blob.size/1024)+' KB'+(raw&&blob.size>250000?'。复制不完整时可改用轻巧版。':'')
   copy.disabled=false
  }catch{if(serial===pending)$('saveInfo').textContent='暂时无法准备，请返回长按图片。'}
 }
 $('saveLight').onclick=()=>select(false)
 $('saveFull').onclick=()=>select(true)
 copy.onclick=async()=>{
  const serial=pending
  let ok=false
  try{await navigator.clipboard.writeText(code);ok=true}catch{}
  if(serial!==pending||!dialog.open)return
  if(!ok){
   text.hidden=false;text.value=code;text.focus();text.select()
   try{ok=document.execCommand('copy')}catch{}
  }
  text.hidden=ok
  if(ok){text.value='';$('savePage').focus({preventScroll:true})}
  state.textContent=ok?'照片码已复制。接着打开取图页。':'请长按文本框，选“全选”再点“复制”。'
  $('savePage').scrollIntoView({block:'nearest'})
 }
 return ()=>select(useOriginal&&original.size<=240*1024)
}
