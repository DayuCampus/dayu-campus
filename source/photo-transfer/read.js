import {unpackPhoto,dimensions,readAsData,instructions} from './packet.js'
const $=id=>document.getElementById(id)
const box=$('code'),pic=$('pic'),file=$('file'),share=$('share')
let token=0,url
$('note').hidden=!/QQ\/|MicroMessenger|Weibo|\bwv\b/i.test(navigator.userAgent)
function say(t,ok=false){$('msg').className=ok?'ok':'';$('msg').textContent=t}
function clear(){
 token++
 if(url)URL.revokeObjectURL(url)
 url=undefined
 file.removeAttribute('href');pic.removeAttribute('src')
 share.hidden=true;share.onclick=null
 box.value='';$('ready').hidden=true;$('enter').hidden=false
 say('')
}
$('again').onclick=()=>{clear();box.focus()}
window.addEventListener('pagehide',clear)
file.onclick=()=>say('已请求下载。浏览器有时会把图片放在“文件管理”的下载目录里。',true)
async function receive(value){
 clear()
 const own=token
 say('正在本机还原图片…',true)
 try{
  const blob=typeof value==='string'?unpackPhoto(value):value
  const {width,height}=await dimensions(blob)
  const src=await readAsData(blob)
  if(own!==token)return
  pic.src=src
  await pic.decode()
  if(own!==token)return
  const name='大余中学_'+Date.now()+(blob.type==='image/jpeg'?'.jpg':'.png')
  file.download=name;file.href=url=URL.createObjectURL(blob)
  file.textContent='下载 '+(blob.type==='image/jpeg'?'JPG':'PNG')
  $('size').textContent=width+' × '+height+' · '+Math.ceil(blob.size/1024)+' KB'
  try{
   const data={files:[new File([blob],name,{type:blob.type})]}
   if(navigator.share&&navigator.canShare?.(data)){
    share.hidden=false
    share.onclick=async()=>{
     try{await navigator.share(data);say('已交给系统，请在所选位置查看。',true)}
     catch(e){say(e.name==='AbortError'?'已取消，照片仍在这里。':'这台设备不能分享，请长按图片。')}
    }
   }
  }catch{}
  box.blur();$('enter').hidden=true;$('ready').hidden=false
  say('');window.scrollTo(0,0)
 }catch(e){
  if(own===token){clear();say(e.name==='Error'?e.message:'没有读到完整图片，请重新复制照片码。')}
 }
}
document.addEventListener('paste',e=>{
 const data=e.clipboardData
 if(!data)return
 const blob=Array.from(data.files||[]).find(f=>['image/png','image/jpeg'].includes(f.type))
 const text=blob||data.getData('text/plain')
 if(!text)return
 e.preventDefault()
 receive(text)
})
box.oninput=()=>{if(box.value.trim())receive(box.value)}
if(navigator.clipboard?.readText){
 $('paste').hidden=false
 $('paste').onclick=async()=>{
  const own=token
  try{
   const text=await navigator.clipboard.readText()
   if(own===token)receive(text)
  }catch{if(own===token)say('请长按上面的输入框，选“粘贴”。'+instructions)}
 }
}
