import {roomIndex,byCode,sections,target} from './catalog.js'
const clip=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n):''
export const idOf=c=>String(c).normalize('NFKC').toUpperCase().replace(/[\s-]/g,'')
export function locationOf(id){
 let cid=idOf(id),cell=byCode(cid)
 if(cell)return cell
 const raw=cid.match(/^([A-Z]{1,2}\d{3})([A-Z])$/)
 if(raw&&byCode(raw[1]))return {...byCode(raw[1]),id:raw[1]+raw[2].toLowerCase(),part:raw[2].toLowerCase()}
 let other=sections.find(b=>b.code+'+'===cid)
 return other?{id:other.code+'+',building:other,b:other.code,f:'',extra:true}:null
}
export function clean(v){
 let c=locationOf(v?.id)
 if(!c)return
 let a={id:c.id,year:clip(v.year,32),usage:clip(v.usage,90),detail:clip(v.detail,220),guess:v.guess===true}
 if(a.usage||a.detail)return a
}
export function unique(rows){
 let res=new Map
 for(let v of rows){let a=clean(v);if(a)res.set(JSON.stringify(a),a)}
 return [...res.values()].sort((a,b)=>a.id.localeCompare(b.id,'en')||a.year.localeCompare(b.year,'zh'))
}
export function readJSON(s){
 let doc=JSON.parse(s)
 if(!['dayu.rooms.1','dayu.responses.1'].includes(doc?.schema)||!Array.isArray(doc.rows)||doc.rows.length>10000)throw Error('不是本项目的标注文件')
 return unique(doc.rows)
}
const pack=s=>s?.replace(/[|｜]/g,'、')||'—'
export function line(a){return [a.id,pack(a.year),pack(a.usage),...(a.detail?[pack(a.detail)]:[]),...(a.guess?['记不准']:[])].join(' ｜ ')}
export function parse(s){
 const found=[],missing=[]
 for(let raw of s.trim().split(/\r?\n/)){
  let a=raw.trim().replace(/｜/g,'|').replace(/^[Ａ-Ｚａ-ｚ０-９＋-]+/u,p=>p.normalize('NFKC'))
  if(!a||a.includes('大余中学 · 房间回忆')||/^【.*】$/.test(a))continue
  const match=a.match(/^(?:[•*·-]\s*)?([A-Z]{1,2}(?:-?\d{3}[a-z]?|\+))\s*(?:[|:：,，;=\t\- ]\s*)?(.+)$/i)
  if(!match||!locationOf(match[1])){missing.push(a);continue}
  let parts=match[2].split('|').map(p=>p.trim()).map(p=>p==='—'?'':p)
  const guess=parts.at(-1)==='记不准'&&parts.length>2
  if(guess)parts.pop()
  if(parts.length===1){
   const natural=parts[0].match(/^((?:20)?\d{2}[^,，、\t；;]{0,12})[,，、\t；;]\s*(.+)$/)
   if(natural)parts=natural.slice(1)
  }
  if(parts.length===1){
   let m=parts[0].match(/^((?:20)?\d{2}(?:年|届|级|学年|秋|春)?(?:学期|秋|春)?)\s+(.+)$/)
   if(m)parts=m.slice(1);else parts.unshift('')
  }
  const v=clean({id:match[1],year:parts[0],usage:parts[1],detail:parts.slice(2).join('、'),guess})
  if(v)found.push(v);else missing.push(a)
 }
 return {rows:unique(found),missing}
}
export function variants(rows){
 let counts=new Map
 for(let a of rows){
  let key=a.id+'|'+a.year,set=counts.get(key)||new Set
  set.add(a.usage+'|'+a.detail);counts.set(key,set)
 }
 return new Set([...counts].filter(([k,v])=>v.size>1).map(([k])=>k))
}
export function csv(rows){
 const diff=variants(rows)
 const data=[['编号','校区','楼栋','层','学年或届别','班级或用途','补充','记不准','同年多种说法','场景附近位置']]
 for(let a of rows){
  let c=locationOf(a.id),b=c.building
  data.push([a.id,b.site==='old'?'老校区':'新校区',b.name,c.f,a.year,a.usage,a.detail,a.guess?'是':'',diff.has(a.id+'|'+a.year)?'是':'',c.extra||c.aux?'':target(c)])
 }
 const quote=v=>'"'+(/^[\s]*[=+@-]/.test(String(v))?"'":'')+String(v).replace(/"/g,'""')+'"'
 return '\ufeff'+data.map(r=>r.map(quote).join(',')).join('\r\n')
}
