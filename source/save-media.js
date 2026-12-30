// 手机下载目录和系统相册是两个位置。先就地显示成片，再由读者长按、调用系统或取原文件。
export function handheld(){
 return !!navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(navigator.userAgent)||
  navigator.maxTouchPoints>0&&(matchMedia('(pointer:coarse)').matches||navigator.platform==='MacIntel')
}
function direct(blob,name){
 const link=document.createElement('a'),url=URL.createObjectURL(blob)
 link.href=url;link.download=name
 document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(url),60000)
}
const formats={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','video/mp4':'mp4','video/webm':'webm'}
const kind=b=>b.type.split(';')[0].toLowerCase()
const hostId='dayuSave'
const css=`
:host{all:initial;display:block;color-scheme:light}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
[hidden],dialog:not([open]){display:none!important}
dialog{position:fixed;inset:0;margin:auto;max-width:none;max-height:none;width:var(--paper-w);height:var(--paper-h);
 display:flex;flex-direction:column;gap:10px;overflow:auto;padding:14px 16px 16px;background:#fffef9;color:#163c35;border:0;border-radius:22px;
 box-shadow:0 18px 70px #001e2060;font:15px/1.5 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:0;text-align:left;overscroll-behavior:contain;
 pointer-events:auto;-webkit-text-size-adjust:100%;touch-action:auto}
dialog::backdrop{background:#0b2525bf}
header,footer{display:flex;align-items:center;justify-content:space-between;gap:8px}
h2{font:700 21px/1.3 "STZhongsong","Songti SC",serif;letter-spacing:.06em;margin:0}
button{border:1px solid #cbdad4;min-height:44px;border-radius:24px;background:#f4f7f2;color:#104f44;line-height:1.25;font-family:inherit;font-size:15px;font-weight:600;padding:7px;cursor:pointer;touch-action:manipulation}
button:focus-visible{outline:2px solid #147462;outline-offset:1px}
button:disabled{opacity:.6}
button:active{transform:scale(.98)}
header button{width:44px;height:44px;font-size:24px;line-height:1;background:none;border:none}
footer button{flex:1 0 0;white-space:nowrap}
footer button:first-child{background:#075b4d;border-color:#075b4d;color:white}
figure{display:grid;place-items:center;flex:auto;min-height:104px;min-width:0;position:relative;margin:0;background:#ebf0ea;border-radius:12px;overflow:hidden}
img,video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:auto;touch-action:pinch-zoom;-webkit-user-select:auto;user-select:auto;-webkit-touch-callout:default}
img{cursor:zoom-in}
p{margin:0}
#saveHint{font-weight:600}
#saveState{font-size:13px;color:#495e59;line-height:1.45;min-height:2.9em}
dialog.large{padding:0;gap:0;width:var(--screen-w);height:var(--screen-h);border-radius:0;background:#172426}
.large figure{border-radius:0;background:transparent}
.large header,.large p,.large footer{display:none}
.large img{cursor:zoom-out}
.tall.large figure{display:block;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y pinch-zoom}
.tall.large img{position:static;width:100%;height:auto;display:block;touch-action:pan-y pinch-zoom}
#back{display:none}
.large #back{display:block;position:absolute;top:max(8px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));background:#fffef9e8;padding:0 16px}
dialog.compact:not(.large){padding:8px 12px 12px;gap:6px;border-radius:14px}.compact h2{font-size:19px}.compact #saveHint{font-size:14px}
dialog.wide:not(.large){display:grid;grid-template-columns:minmax(105px,1fr) minmax(230px,36%);grid-template-rows:auto 1fr auto auto;gap:7px 14px}
.wide figure{grid-column:1;grid-row:1/5}.wide :is(header,p,footer){grid-column:2}
@media(forced-colors:active){button,dialog{border:1px solid ButtonText}}
`
let current=null
function preview(blob,filename){
 const type=kind(blob),movie=type.startsWith('video/'),ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>0
 const host=document.createElement('div')
 host.id=hostId
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<style>${css}</style><dialog aria-labelledby="saveTitle" aria-describedby="saveHint">
  <header><h2 id="saveTitle">保存${movie?'录像':'图片'}</h2><button type="button" id="saveClose" aria-label="关闭保存窗口" autofocus>×</button></header>
  <figure></figure><button type="button" id="back">返回</button>
  <p id="saveHint"></p><footer><button type="button" id="saveShare" hidden>系统分享</button>
  <button type="button" id="saveFile">下载文件</button></footer><p role="status" id="saveState"></p>
 </dialog>`
 const $=id=>root.getElementById(id),dialog=root.querySelector('dialog')
 const media=document.createElement(movie?'video':'img')
 const say=t=>{$('saveState').textContent=t}
 const name=filename.replace(/[\\/<>:"|?*\u0000-\u001f\u007f]/g,'_')
 const hint=ios?'打开“文件”App，在“浏览”中找“下载”文件夹。':'下载文件可在浏览器下载记录或“文件管理 → 下载”里找。'
 if(movie){media.controls=true;media.playsInline=true;media.preload='metadata'}
 else{
  media.alt='可长按保存的原图'
  media.onload=()=>dialog.classList.toggle('tall',media.naturalHeight>media.naturalWidth*2)
  media.onclick=()=>{dialog.classList.toggle('large');media.parentElement.scrollTop=0}
  $('back').onclick=()=>dialog.classList.remove('large')
 }
 $('saveHint').textContent=movie?'这是原片。保存到相册的选项由手机系统提供。':'长按上图，选择“保存图片”或“保存到相册”。轻点可看大图。'
 const share=$('saveShare')
 let payload
 try{
  payload={files:[new File([blob],name,{type})]}
  share.hidden=!(navigator.share&&navigator.canShare?.(payload))
 }catch{}
 if(!share.hidden&&ios)share.textContent=movie?'分享或存视频':'分享或存图'
 say((share.hidden?'':ios?'点分享后选择“存储'+(movie?'视频':'图像')+'”。':'系统分享可选择接收应用。')+hint)
 share.onclick=async()=>{
  share.disabled=true
  try{
   await navigator.share(payload)
   say('已交给系统处理，请在你选择的位置查看。')
  }catch(e){
   say(e.name==='AbortError'?'已取消，原件还在这里。':'当前浏览器不能分享这份文件。'+(movie?'请点“下载文件”。':'请长按图片，也可以点“下载文件”。'))
  }finally{share.disabled=false}
 }
 $('saveFile').onclick=()=>{
  try{
   direct(blob,name)
   say('已请求下载，未必会出现在相册。'+hint+(movie?'':'没有反应时可长按上图保存。'))
  }catch{say(movie?'浏览器未能下载，请用系统浏览器打开。':'浏览器未能下载，请长按上图保存。')}
 }
 root.querySelector('figure').append(media)
 const url=URL.createObjectURL(blob)
 let reader
 media.onerror=()=>{
  if(media.src!==url){media.src=url;return}
  say('当前浏览器无法预览，仍可下载原文件。')
 }
 // 小图也备作内嵌图片，让不认识 blob 链接的手机长按菜单可以读取。文件和分享始终使用原件。
 if(!movie&&blob.size<=8*1024*1024){
  reader=new FileReader()
  reader.onload=()=>{media.src=reader.result}
  reader.onerror=()=>{media.src=url}
  reader.readAsDataURL(blob)
 }else media.src=url
 // 部分 WebKit 在切换横竖屏后，影子树的 vw 和 vh 仍按旧视口计算。
 const fit=()=>{
  const v=window.visualViewport
  const w=innerWidth,h=v?.scale===1?Math.min(v.height,innerHeight):innerHeight
  const wide=w>=h*1.2&&h<=600&&w>=410
  dialog.classList.toggle('compact',w<=350||h<=550)
  dialog.classList.toggle('wide',wide)
  dialog.style.setProperty('--screen-w',w+'px')
  dialog.style.setProperty('--screen-h',h+'px')
  dialog.style.setProperty('--paper-w',Math.min(w*(wide?.97:.96),wide?920:560)+'px')
  dialog.style.setProperty('--paper-h',Math.min(h*.94,880)+'px')
 }
 const close=()=>dialog.close()
 $('saveClose').onclick=close
 dialog.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.key==='Escape'&&dialog.classList.contains('large')){e.preventDefault();dialog.classList.remove('large')}
 })
 dialog.oncancel=e=>{if(dialog.classList.contains('large')){e.preventDefault();dialog.classList.remove('large')}}
 const release=()=>{
  window.removeEventListener('resize',fit)
  window.visualViewport?.removeEventListener('resize',fit)
  if(current===close)current=null
  if(reader?.readyState===1)reader.abort()
  media.onerror=null
  if(movie)media.pause()
  media.removeAttribute('src')
  URL.revokeObjectURL(url)
  host.remove()
 }
 current?.()
 document.body.append(host)
 dialog.onclose=release
 fit()
 window.addEventListener('resize',fit)
 window.visualViewport?.addEventListener('resize',fit)
 try{dialog.showModal();current=close}
 catch{release();throw Error('暂时无法打开原图。')}
}
// 标准版场景是独立沙盒。由外层网页显示真正的图片和按钮，保留点击手势，不放宽整个场景的权限。
export function receiveMedia(e,frame){
 const port=e.ports[0]
 if(!port||!frame||frame.hidden||e.source!==frame.contentWindow||!handheld())return
 const stop=setTimeout(()=>port.close(),5000)
 port.onmessage=({data})=>{
  clearTimeout(stop)
  const {blob,name}=data||{}
  try{
   if(e.source!==frame.contentWindow||!frame.isConnected||frame.hidden||!(blob instanceof Blob)||!blob.size||
    !Object.hasOwn(formats,kind(blob))||typeof name!=='string'||name.length>220||
    (name.toLowerCase().split('.').at(-1).replace(/^jpeg$/,'jpg')!==formats[kind(blob)]))throw Error()
   preview(blob,name)
   port.postMessage('shown')
  }catch{port.postMessage('fallback')}
  finally{port.close()}
 }
 port.postMessage('ready')
}
export function saveMedia(blob,name){
 if(!blob?.size)throw Error('未能生成文件，请重试。')
 if(!handheld()||!Object.hasOwn(formats,kind(blob))){direct(blob,name);return false}
 function local(){try{preview(blob,name)}catch{direct(blob,name)}}
 if(parent!==window&&location.href.split('#')[0]==='about:srcdoc'&&
    document.querySelector('meta[name="dayu-host"]')?.content==='launcher'){
  const {port1,port2}=new MessageChannel()
  const finish=ok=>{clearTimeout(timer);port1.close();if(!ok)local()}
  let timer=setTimeout(()=>finish(false),1000)
  port1.onmessage=({data})=>{
   if(data==='ready'){
    clearTimeout(timer);timer=setTimeout(()=>finish(false),4000)
    port1.postMessage({blob,name})
   }else finish(data==='shown')
  }
  parent.postMessage({type:'dy:save-media'},'*',[port2])
 }else local()
 return true
}
