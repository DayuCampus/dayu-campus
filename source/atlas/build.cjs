'use strict'
const fs=require('node:fs'),path=require('node:path'),es=require('esbuild')
process.chdir(path.join(__dirname,'..'))
const gather=`
import {buildings,reference} from './atlas/model.js'
import {use} from './world.js'
import {oldSite} from './old.js'
import {campuses} from './data.js'
import {groundBase} from './landscape.js'
import {pairTable} from './atlas/scale.js'
const w=use(campuses.old)
w.render=false
groundBase(w.data)
oldSite()
const data=buildings()
export const config={data,reference,world:{trees:w.trees,plan:w.plan,bounds:w.bounds,edge:w.edge,data:{id:'old',edge:w.data.edge}}}
export const csv=pairTable(data)
`
const moduleData={}
Function('module',es.buildSync({stdin:{contents:gather,resolveDir:process.cwd()},bundle:true,platform:'node',format:'cjs',write:false}).outputFiles[0].text)(moduleData)
let {config,csv}=moduleData.exports
const data=JSON.stringify(config,(_,s)=>typeof s==='number'?Math.round(s*1e5)/1e5:s)
const script=es.buildSync({entryPoints:['atlas/app.js'],bundle:true,write:false,target:'es2020',minify:true,charset:'utf8',legalComments:'none'}).outputFiles[0].text
const page=fs.readFileSync('atlas/page.html','utf8')
 .replace('/*SHEET*/',()=>fs.readFileSync('atlas/sheet.css','utf8'))
 .replace('/*DATA*/',()=>data.replace(/<\//g,'<\\/')).replace('/*CODE*/',()=>script.replace(/<\/script/gi,'<\\/script'))
const target=path.resolve('../outputs')
fs.mkdirSync(target,{recursive:true})
const out=path.join(target,'建桂街·逐栋楼与高德对照3.0.html')
fs.writeFileSync(out,require('../art/brand.cjs')(page))
fs.writeFileSync(path.join(target,'建桂街·楼距表.csv'),'\uFEFF'+csv)
console.log(out,fs.statSync(out).size,config.data.length+' buildings',config.world.plan.length+' outlines',config.world.trees.length+' trees')
