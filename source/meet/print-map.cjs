// 给纪念照里的两幅小地图取同版底图。另一校区未加载时也能放准图钉。
const path=require('path')
process.chdir(path.resolve(__dirname,'..'))
const src=`import {campuses} from './data.js'
import {use} from './world.js'
import {groundBase} from './landscape.js'
import {oldSite} from './old.js'
import {newSite} from './new.js'
const floors={}
for(const id of ['old','new']){
const c=campuses[id],w=use(c);groundBase(c);
(id==='old'?oldSite:newSite)()
const list=w.plan.map(({layer,pts,x,r,w,d,paint,round})=>({layer,pts,x,r,w,d,paint,round})).filter(p=>p.pts||p.w&&p.d)
const json=JSON.stringify(list,(k,v)=>typeof v==='number'?+v.toFixed(2):v)

floors[id]=JSON.parse(json)
}
require('fs').writeFileSync('meet/floors.json',JSON.stringify(floors)+'\\n')`
const buf=require('esbuild').buildSync({stdin:{contents:src,resolveDir:process.cwd()},bundle:true,format:'cjs',platform:'node',write:false})
new Function('require',buf.outputFiles[0].text)(require)
