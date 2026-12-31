const fs=require('node:fs'),path=require('node:path')
const build=()=>{
 const js=require('esbuild').buildSync({absWorkingDir:__dirname,entryPoints:['read.js'],bundle:true,minify:true,charset:'utf8',format:'iife',target:'es2020',write:false}).outputFiles[0].text
 const hash=require('node:crypto').createHash('sha256').update(js).digest('base64')
 const icon='data:image/png;base64,'+fs.readFileSync(path.join(__dirname,'../art/favicon.png')).toString('base64')
 return fs.readFileSync(path.join(__dirname,'index.html'),'utf8').replace(/\r\n/g,'\n').replace('/*APP*/',()=>js)
  .replace('__HASH__',hash).replaceAll('__ICON__',icon)
}
function write(dir){
 fs.mkdirSync(path.join(dir,'save'),{recursive:true})
 fs.writeFileSync(path.join(dir,'save/index.html'),build())
}
if(require.main===module)write(path.resolve(__dirname,'../../docs'))
module.exports={build,write}
