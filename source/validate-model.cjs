const fs=require('node:fs'),path=require('node:path'),validator=require('gltf-validator')
;(async()=>{
 let dir=path.resolve(process.argv[2]||'./models')
 let files=fs.readdirSync(dir).filter(f=>f.endsWith('.glb'))
 if(files.length!==2)throw Error('没有找到两份 GLB 文件')
 for(let file of files){
  let data=fs.readFileSync(path.join(dir,file))
  const doc=JSON.parse(data.subarray(20,20+data.readUInt32LE(12)))
  console.log(file,'groups',doc.scenes[0].nodes.map(i=>doc.nodes[i].name).join('，'))
  let report=await validator.validateBytes(new Uint8Array(data.buffer,data.byteOffset,data.byteLength),{uri:file,maxIssues:250})
  let {numErrors,numWarnings,numInfos,numHints,messages}=report.issues
  console.log(file,{numErrors,numWarnings,numInfos,numHints},report.info.totalTriangleCount,report.info.totalVertexCount)
  for(let code of new Set(messages.map(a=>a.code)))console.log(messages.find(a=>a.code===code))
  if(numErrors)process.exitCode=1
 }
})().catch(e=>{console.error(e);process.exitCode=1})
