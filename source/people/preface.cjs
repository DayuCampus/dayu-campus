// 大文件还在传输时先画出签收桌。模版与正式界面共享同一份插图和布置。
// 隔离这份只读底图，避免重复表单、ID、键盘焦点和外层页面样式互相干扰。
const fs=require('node:fs'),path=require('node:path')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
function preface(shell=false){
 const code=require('esbuild').buildSync({absWorkingDir:__dirname,entryPoints:['mailArt.js'],bundle:true,write:false,platform:'node',format:'cjs'}).outputFiles[0].text
 const mod={}
 new Function('module',code)(mod)
 const art=mod.exports.mailArt()
 const front=art.slice(0,art.indexOf('<div id="noticeBox"'))
  .replace(/<section id="arrival" hidden/,'<section id="arrival"')
  .replace(/<div class="packetBack">[\s\S]*?(?=\n    <\/div>\s*<\/div>\s*<\/div>\s*<form id="receipt")/,'')
  .replace(/(<text id="mailFaceYear"[^>]*>)<\/text>/,'$1新生录取通知书</text>')
  .replace(/(<button [^>]*id="signMail"[^>]*>)[\s\S]*?<\/button>/,'$1正在取信…</button>')
  .replace(/<div id="returnMail" hidden>[\s\S]*?(?=<div id="registerMail">)/,'')
  +art.slice(art.indexOf('<small class="postByline">'))
 if(!front.includes('正在取信')||front.includes('noticePaper'))throw Error('签收桌模板与首屏不一致')
 const vars=read('../style.css').split('\n').filter(line=>/^(:root|\*|svg|i|button|\[hidden\]|h1,h2,h3,p)\{/.test(line)).join('\n').replace(':root{',':host{')
 const css=vars+'\n:host{font:14px var(--ui)}#issue b{font-weight:600}\n'+read('mail.css')+
  '\n#arrival{pointer-events:none}#signMail{cursor:wait}#issue input{user-select:none}'
 const badge='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><symbol id="badge" viewBox="0 0 280 280"><image width="280" height="280" href="__SCHOOL_EMBLEM__"/></symbol></defs></svg>'
 const allowed=shell?'!/^#(guide|atlas|role)$/.test(location.hash)':"!document.documentElement.hasAttribute('data-local-review')"
 return `<div id="firstDesk" hidden role="status" aria-label="正在取信" style="position:fixed;inset:0;z-index:2147483646;cursor:wait;background:#e2dac6">
 <template><style>${css}</style>${badge}<div id="issue" class="mailOpen" inert aria-hidden="true">${front}</div></template></div>
 <script>(()=>{const el=document.getElementById('firstDesk');if(${allowed}&&el.attachShadow){el.attachShadow({mode:'closed'}).append(el.querySelector('template').content.cloneNode(true));el.hidden=false}})()</script>`
}
module.exports=(html,shell=false)=>html.replace('<body>',()=>'<body>\n'+preface(shell))
