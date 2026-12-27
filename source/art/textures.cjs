// 用现有模型的程序材质制作可直接解码的小贴图。移动端不再逐像素重画。
const {chromium}=require('playwright-core'),fs=require('node:fs'),path=require('node:path'),es=require('esbuild')
process.chdir(path.resolve(__dirname,'..'))
const keys=['grass','canopy','water','marble']
async function go(){
 const browser=await chromium.launch({headless:true,channel:process.env.BROWSER_CHANNEL||'chrome'})
 try{
  const page=await browser.newPage({offline:true})
  const module=es.buildSync({stdin:{contents:"import {tile} from './materials.js';window.draw=key=>tile(key).image",resolveDir:process.cwd()},write:false,bundle:true,minify:true,format:'iife'}).outputFiles[0].text
  await page.addScriptTag({content:module})
  const [tiles,ms]=await page.evaluate(keys=>{
    const set={},ms={}
    for(let k of keys){
      const t=performance.now(),cv=draw(k);ms[k]=Math.round(performance.now()-t)
      const quality=k==='grass'?.68:k==='canopy'?.72:k==='marble'?.78:.6
      set[k]=cv.toDataURL('image/webp',quality)
    }
    return [set,ms]
  },keys)
  console.log(JSON.stringify(ms))
  const data='// 由 art/textures.cjs 从 materials.js 生成。\nexport const tiles='+JSON.stringify(tiles)+'\n'
  console.log('KiB',Math.round(data.length/1024),keys.map(k=>[k,Math.round(tiles[k].length/1024)].join('=')).join(' '))
  fs.writeFileSync('art/baked.js',data)
 }finally{await browser.close()}
}
go().catch(e=>{console.error(e);process.exitCode=1})
