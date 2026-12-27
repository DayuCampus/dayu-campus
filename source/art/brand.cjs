// 校徽来自校友提供的图样，独立于代码和原创模型的开源许可。
const fs=require('node:fs'),path=require('node:path')
const uri=(f,t)=>'data:image/'+t+';base64,'+fs.readFileSync(path.join(__dirname,f)).toString('base64')
const badge=uri('school.webp','webp')
const icon=uri('favicon.png','png')
module.exports=html=>html.replaceAll('__SCHOOL_EMBLEM__',badge).replace('</title>','</title>\n<link rel="icon" type="image/png" sizes="64x64" href="'+icon+'">')
