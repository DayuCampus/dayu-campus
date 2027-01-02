// 一段前台漫游使用一张随机票。对外只提供汇总，没有按票或按人查询的路由。
const games = ['https://dayucampus.github.io'];
const devices = ['android','harmony','ios','desktop','other'];
const starts = ['quick','normal','long','flat'];
const activities = ['photo','meet','letter','festival','slow'];
const validAreas = 31;
const lifetime = 95;
const minGroup = 5;
const isLocal = (host: string) => host === '127.0.0.1' || host === 'localhost' || host === '[::1]';
const hourOf = (seconds:number) => Math.floor((seconds + 8 * 3600) / 3600);
const dayOf = (seconds:number) => Math.floor(hourOf(seconds) / 24);
type Item = {ticket:string, op:'enter'|'beat'|'leave'|'failed', seq:number, device?:number, load?:number, events?:number[], area?:number};
const integer = (n:unknown, max:number) => Number.isSafeInteger(n) && Number(n)>=0 && Number(n)<=max;

function valid(p: Item) {
 if (!p || typeof p!=='object' || Array.isArray(p) || typeof p.ticket!=='string' || !/^[a-f0-9]{32}$/.test(p.ticket))return false;
 if(Object.keys(p).some(k=>!/^[A-Za-z]+$/.test(k)))return false;
 const fields = Object.keys(p).sort().join(' ');
 if(p.op==='failed')return p.seq===0 && fields==='op seq ticket';
 if(p.op==='enter')return fields==='device load op seq ticket' && p.seq===0 && integer(p.device,devices.length-1) && integer(p.load,starts.length-1);
 return (p.op==='beat'||p.op==='leave') && fields==='area events op seq ticket' && integer(p.seq,1000000) && p.seq>0 &&
  integer(p.area,validAreas) && Array.isArray(p.events) && p.events.length===activities.length &&
  p.events.every((n,i)=>integer(n,[40,4,4,3,1][i]));
}

function statements(db: D1Database,now: number){
 const cut=now-lifetime;
 const sql=(query:string,...args:(string|number)[])=>db.prepare(query).bind(...args);
 // 浏览器被直接杀掉时用最后一次前台回报估算离开，不多计超时等待的 95 秒。
 const sweep=[
  sql(`INSERT INTO gates(hour,exits,seconds)
   SELECT CAST((seen+28800)/3600 AS INTEGER),COUNT(*),SUM(MAX(0,seen-since))
   FROM active WHERE seen<=? AND done=0 GROUP BY 1
   ON CONFLICT(hour) DO UPDATE SET exits=exits+excluded.exits,seconds=seconds+excluded.seconds`,cut),
  sql('DELETE FROM active WHERE seen<=?',cut)
 ];
 const count=sql('SELECT COUNT(*) AS online FROM active WHERE done=0 AND seen>?',cut);
 return {sql,sweep,count};
}

async function record(db:D1Database,now:number,p:Item){
 const {sql,sweep,count}=statements(db,now);
 const day=dayOf(now),hour=hourOf(now);
 const add=sweep.slice();
 const inc=' ON CONFLICT(day,label) DO UPDATE SET n=n+excluded.n';
 const {ticket,op,seq}=p;
 // 每次批处理同时改票与总数。重传、并发、乱序和过期的回报均不会叠加。
 if(op==='enter'||op==='failed'){
  const allowed='NOT EXISTS (SELECT 1 FROM active WHERE ticket=?) AND (SELECT COUNT(*) FROM active WHERE since>=?) < 300';
  const params=[ticket,now-60] as const;
  if(op==='enter'){
   add.push(sql(`INSERT INTO gates(hour,entries) SELECT ?,1 WHERE ${allowed}
    ON CONFLICT(hour) DO UPDATE SET entries=entries+1`,hour,...params));
  }
  for(const label of op==='failed'?['failed']:[devices[p.device!],starts[p.load!]]){
   add.push(sql(`INSERT INTO marks(day,label,n) SELECT ?,?,1 WHERE ${allowed}`+inc,day,label,...params));
  }
  add.push(sql(`INSERT INTO active(ticket,since,seen,seq,done) SELECT ?,?,?,0,? WHERE ${allowed}`,ticket,now,now,Number(op==='failed'),...params));
 }else{
  const eligible='ticket=? AND done=0 AND seq<? AND seen<=?';
  const params=[ticket,seq,now-(op==='leave'?0:14)] as const;
  const note=(label:string,n:number)=>{
   if(n>0)add.push(sql(`INSERT INTO marks(day,label,n) SELECT ?,?,? FROM active WHERE ${eligible}`+inc,day,label,n,...params));
  };
  p.events!.forEach((n,i)=>note(activities[i],n));
  if(p.area)note('area'+p.area,1);
  if(op==='leave')add.push(sql(`INSERT INTO gates(hour,exits,seconds)
   SELECT ?,1,MAX(0,?-since) FROM active WHERE ${eligible}
   ON CONFLICT(hour) DO UPDATE SET exits=exits+1,seconds=seconds+excluded.seconds`,hour,now,...params));
  add.push(sql(`UPDATE active SET seq=?,seen=?,done=? WHERE ${eligible}`,seq,now,Number(op==='leave'),...params));
 }
 add.push(sql('SELECT seq,done FROM active WHERE ticket=?',ticket),count);
 const batch=await db.batch<Record<string,number|string|null>>(add);
 const own=batch.at(-2)!.results[0];
 return {online:batch.at(-1)!.results[0].online,now,active:own?.done===0,received:own?.seq===seq};
}

async function readBoard(db:D1Database,now:number){
 const {sql,sweep,count}=statements(db,now),day=dayOf(now);
 const batch=await db.batch<Record<string,number|string|null>>([
  ...sweep,count,
  sql('SELECT MIN(hour) AS first,COALESCE(SUM(entries),0) AS total FROM gates'),
  sql('SELECT hour,entries,exits FROM gates WHERE hour>=? AND hour<? ORDER BY hour',day*24,(day+1)*24),
  sql(`SELECT CAST(hour/24 AS INTEGER) AS day,SUM(entries) AS entries,SUM(exits) AS exits,
   SUM(seconds) AS seconds FROM gates WHERE hour>=? AND hour<? GROUP BY 1 ORDER BY 1`, (day-365)*24, (day+1)*24),
  sql('SELECT day,label,n FROM marks WHERE day>=? AND day<=?',day-29,day),
  sql('DELETE FROM marks WHERE day<?',day-29)
 ]);
 const [live,all,hours,days,marks]=batch.slice(sweep.length);
 const periods=[1,7,30].map(span=>{
  const rows=days.results.filter(r=>Number(r.day)>day-span);
  const entries=rows.reduce((s,r)=>s+Number(r.entries),0);
  const exits=rows.reduce((s,r)=>s+Number(r.exits),0);
  const seconds=rows.reduce((s,r)=>s+Number(r.seconds),0);
  const values:Record<string,number>={};
  if(entries>=minGroup){
   for(const m of marks.results){
    if(Number(m.day)<=day-span)continue;
    const label=String(m.label);
    values[label]=(values[label]||0)+Number(m.n);
   }
   for(const name of Object.keys(values))if(name.startsWith('area')&&values[name]<3)delete values[name];
  }
  return {span,entries,exits,minutes:exits>=minGroup?Math.round(seconds/(60*exits)*10)/10:null,values:entries>=minGroup?values:null};
 });
 return {now,day,online:live.results[0].online,total:all.results[0].total,first:all.results[0].first,
  hours:hours.results.map(r=>[Number(r.hour)%24,r.entries,r.exits]),
  days:days.results.map(r=>[r.day,r.entries,r.exits]),periods};
}

export async function duty(request:Request,db?:D1Database,now=Math.floor(Date.now()/1000)){
 const url=new URL(request.url);
 const origin=request.headers.get('origin')||'';
 const allowed=games.includes(origin)||origin===url.origin||(isLocal(url.hostname)&&/^http:\/\/(localhost|127\.0\.0\.1):\d{1,5}$/.test(origin));
 const headers=new Headers({'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Vary':'Origin'});
 const reply=(value:unknown,status=200)=>Response.json(value,{status,headers});
 const bad=(status:number)=>reply({ok:false},status);
 if(url.search||url.hash)return bad(400);
 const write=url.pathname==='/api/visit';
 if(!write&&url.pathname!=='/api/board'&&url.pathname!=='/api/live')return bad(404);
 if(write&&!allowed)return bad(403);
 headers.set('Access-Control-Allow-Origin',write?origin:'*');
 if(request.method==='OPTIONS'){
  headers.set('Access-Control-Allow-Methods',write?'POST':'GET');
  headers.set('Access-Control-Allow-Headers','Content-Type');
  return new Response(null,{status:204,headers});
 }
 if(request.method!==(write?'POST':'GET'))return bad(405);
 if(!db)return bad(503);
 try{
  if(write){
   if(request.headers.get('sec-gpc')==='1'||request.headers.get('dnt')==='1')return bad(403);
   if(!/^text\/plain(?:;|$)/i.test(request.headers.get('content-type')||''))return bad(415);
   const bytes=Number(request.headers.get('content-length')||0);
   if(bytes>512||!request.body)return bad(413);
   let data:Item;
   try{
    const reader=request.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});
    let total=0,body='';
    for(;;){
     const {value,done}=await reader.read();
     if(done)break;
     total+=value.byteLength;
     if(total>512){void reader.cancel().catch(()=>{});return bad(413)}
     body+=decoder.decode(value,{stream:true});
    }
    data=JSON.parse(body+decoder.decode());
   }catch{return bad(400)}
   if(!valid(data))return bad(400);
   return reply(await record(db,now,data));
  }
  if(url.pathname==='/api/live'){
   const {count,sweep,sql}=statements(db,now);
   // 仅有读者、没有新入校时也清理过期票。无过期记录的查询只需一次只读批处理。
   const [live,expired]=await db.batch<Record<string,number|string|null>>([count,sql('SELECT 1 FROM active WHERE seen<=? LIMIT 1',now-lifetime)]);
   if(expired.results.length)await db.batch<Record<string,number|string|null>>(sweep);
   return reply({online:live.results[0].online,now});
  }
  return reply(await readBoard(db,now));
 }catch{return bad(503)}
}
