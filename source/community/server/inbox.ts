import { reader, kid } from './public-keys.json'

// The only public write is a compact, sealed letter. No plaintext, account,
// contact details, location data or user identifiers in the service schema.
const headers = { 'Cache-Control':'private, no-store', 'X-Content-Type-Options':'nosniff',
  'Referrer-Policy':'no-referrer', 'Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'" }
const cors = { ...headers, 'Access-Control-Allow-Origin':'*',
  'Access-Control-Allow-Headers':'Content-Type', 'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Access-Control-Max-Age':'3600' }
const answer = (value:unknown, status=200, isPublic=true) =>
  Response.json(value, {status,headers:isPublic?cors:headers})
const bytes = new TextEncoder()
const decode=(s:string)=> Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),x=>x.charCodeAt(0))
const match=/^[\w-]{40,360}\.[\w-]{512}\.[\w-]{16}\.[\w-]{110,5700}\.[\w-]{22}$/
function valid(data:string){
  if(!match.test(data))return false
  try{
    const obj=JSON.parse(atob(data.split('.',1)[0].replaceAll('-','+').replaceAll('_','/')))
    return obj.alg==='RSA-OAEP-256' && obj.enc==='A256GCM' && obj.typ==='dayu.mail.1'
      && obj.kid===kid && Object.keys(obj).length===4
  }catch{return false}
}
async function receipt(data:string){
  const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes.encode(data)))
  return 'DY-'+Array.from(hash.slice(0,8),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()
}
async function canRead(r:Request,url:URL) {
  const m=/^Dayu ([0-9]{13})\.([a-zA-Z0-9_-]{86})$/.exec(r.headers.get('authorization')||'')
  if(!m||Math.abs(Date.now()-Number(m[1]))>120000)return false
  try {
    const k=await crypto.subtle.importKey('spki',decode(reader),{name:'ECDSA',namedCurve:'P-256'},false,['verify'])
    return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,decode(m[2]),
      bytes.encode('dayu.read.1\n'+m[1]+'\n'+url.pathname+url.search))
  }catch{return false}
}
async function readSmall(r:Request) {
  if(!r.body||Number(r.headers.get('content-length')||0)>7500)return ''
  const stream=r.body.getReader(),buf=new Uint8Array(7500)
  let p=0
  for(;;){
    const {value,done}=await stream.read()
    if(done)return new TextDecoder().decode(buf.subarray(0,p))
    if(p+value.length>buf.length){void stream.cancel().catch(()=>{});return ''}
    buf.set(value,p);p+=value.length
  }
}
async function deliver(request:Request,db:D1Database){
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors})
  if(request.method!=='POST')return answer({error:'method'},405)
  if(!/^text\/plain(?:;|$)/i.test(request.headers.get('content-type')||''))return answer({error:'format'},415)
  const data=await readSmall(request)
  if(!valid(data))return answer({error:'envelope'},400)
  const id=await receipt(data),now=Date.now()
  // An offline retry resends exactly the same envelope. The unique receipt
  // and the insert share a transaction with the read-back confirmation.
  const write=db.prepare(
    'INSERT INTO letters(receipt,envelope,received) SELECT ?1,?2,?3 '+
    'WHERE NOT EXISTS(SELECT 1 FROM letters WHERE receipt=?1) '+
    'AND NOT EXISTS(SELECT 1 FROM letters WHERE received>?4 LIMIT 1 OFFSET 39) '+
    'AND NOT EXISTS(SELECT 1 FROM letters WHERE received>?5 LIMIT 1 OFFSET 599) '+
    'ON CONFLICT(receipt) DO NOTHING'
  ).bind(id,data,now,now-60000,now-3600000)
  const read=db.prepare('SELECT received, envelope=?1 AS matches FROM letters WHERE receipt=?2').bind(data,id)
  const [,result]=await db.batch<{received:number,matches:number}>([write,read])
  const row=result.results?.[0]
  if(!row)return answer({error:'busy'},429)
  if(!row.matches)return answer({error:'conflict'},409)
  return answer({schema:'dayu.received.1',receipt:id,received:row.received})
}
async function list(request:Request,db:D1Database,url:URL){
  if(request.method!=='GET'||!await canRead(request,url))return answer({error:'private'},403,false)
  const columns='SELECT seq,receipt,envelope,received FROM letters WHERE '
  let query:D1PreparedStatement
  if(/^\?receipt=DY-[0-9A-F]{16}$/.test(url.search)){
    query=db.prepare(columns+'receipt=?1').bind(url.searchParams.get('receipt'))
  }else if(/^\?after=[0-9]{1,15}$/.test(url.search)){
    query=db.prepare(columns+'seq>?1 ORDER BY seq ASC LIMIT 25').bind(Number(url.searchParams.get('after')))
  }else return answer({error:'query'},400,false)
  const result=await query.all()
  return answer({schema:'dayu.inbox.1',rows:result.results},200,false)
}
export async function inbox(request:Request,db:D1Database){
  const url=new URL(request.url)
  try{
    if(url.pathname==='/api/deliver'&&!url.search)return await deliver(request,db)
    if(url.pathname==='/api/inbox')return await list(request,db,url)
    if(url.pathname==='/api/health'&&request.method==='GET'){
      await db.prepare('SELECT seq FROM letters LIMIT 0').all()
      return answer({schema:'dayu.inbox.1',ready:true,kid})
    }
    return answer({error:'unknown'},404,false)
  }catch{return answer({error:'unavailable'},503,url.pathname==='/api/deliver')}
}
