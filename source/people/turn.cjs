const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright-core'),es=require('esbuild')
async function test(){
 const js=es.buildSync({stdin:{contents:"import {photoStudio,portrait} from './people/studio.js'; window.studio=photoStudio(document.createElement('canvas'),[710,1020]);window.show=(q,t,a,full,y=0)=>{let img=document.createElement('canvas');img.width=370;img.height=532;img.getContext('2d').drawImage(full?studio.show(q,t,a,true,y):portrait(studio,q),0,0,img.width,img.height);document.body.append(img)}",resolveDir:process.cwd()},bundle:true,write:false,format:'iife'}).outputFiles[0].text
 let br=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'})
 try{
 const page=await br.newPage({offline:true,viewport:{width:1850,height:2128}})
 page.on('pageerror',e=>console.error(e.stack))
 await page.setContent('<style>body{margin:0;background:#deecde;display:flex;flex-wrap:wrap}</style>')
 await page.addScriptTag({content:js})
 await page.evaluate(()=>{
  for(let [kit,build,style] of [[1,50,0],[2,50,0],[0,93,1]])for(let yaw of [-1.571,-.68,0,1.57,3.14])show({kit,build,style,hair:style?4:0},0,0,true,yaw)
  for(let i=1;i<6;i++)show({kit:i%3,hair:i,style:i>2?1:0},.41,i,true,-.4)
 })
 await page.screenshot({path:'test-images/rotate-test.jpg',quality:95})
 }finally{await br.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
