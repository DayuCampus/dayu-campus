const fs=require('node:fs'), esbuild=require('esbuild'), path=require('node:path');
process.chdir(__dirname)
const target=path.resolve(__dirname,'../outputs/大余中学·双校区漫游3.0.html');
fs.mkdirSync(path.dirname(target),{recursive:true});
const js=esbuild.buildSync({entryPoints:['app.js'],bundle:true,minify:true,legalComments:'none',charset:'utf8',write:false,format:'iife',target:['es2020']}).outputFiles[0].text;
const code=fs.readFileSync('index.html','utf8').replace('/*STYLE*/',()=>fs.readFileSync('style.css','utf8')+fs.readFileSync('floor.css','utf8')+fs.readFileSync('people/issue.css','utf8')+fs.readFileSync('people/mail.css','utf8')+fs.readFileSync('controls.css','utf8')+fs.readFileSync('people/club.css','utf8')+fs.readFileSync('community/desk.css','utf8')+fs.readFileSync('community/reply.css','utf8')).replace('/*LICENSE*/',()=>fs.readFileSync('node_modules/three/LICENSE','utf8')+'\n'+fs.readFileSync('node_modules/fflate/LICENSE','utf8')).replace('/*APP*/',()=>js.replace(/<\/script/gi,'<\\/script'));
const html=require('./art/brand.cjs')(require('./people/preface.cjs')(code))
fs.writeFileSync(target,html)
const review=html.replace('<html ', '<html data-local-review ').replace('<title>','<title>快速检查 · ')
fs.writeFileSync(path.join(path.dirname(target),'老校区·快速检查.html'),review)
console.log(target,(Buffer.byteLength(html)/1024).toFixed(1)+' KiB');
