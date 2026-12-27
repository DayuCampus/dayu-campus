// 仅供回归测试。在全新的 Playwright 浏览器环境中准备一张虚构校牌。
module.exports=async context=>context.addInitScript(()=>{
 if(!location.href.startsWith('file:'))return
 const req=indexedDB.open('dayu-personal',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('saved')
 req.onsuccess=()=>{
  const db=req.result,tx=db.transaction('saved','readwrite'),s=tx.objectStore('saved')
  const q=s.get('student')
  q.onsuccess=()=>{if(!q.result)s.add({schema:'dayu.student.1',name:'同学',year:'2020',grade:'8',kind:0,shell:0,look:{kit:1,skin:1}},'student')}
  tx.oncomplete=()=>db.close()
 }
})
