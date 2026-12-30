// 房主只维护短时、单向的传递许可。邀请包中没有笔迹和正文，接收后只转发给指定座位。
const ticket=s=>typeof s==='string'&&/^[0-9a-f]{24}$/.test(s)
export function relay(host,people,self,deliver,forward){
 const invites=new Map()
 function transmit(from,to,packet){
  if(to!==self())return forward(host?to:0,['pass',host?from:to,packet])
  deliver?.(from,packet)
  return true
 }
 function sweep(now){
  for(const [key,x]of invites)if(x.until<now||!people.has(x.src)||!people.has(x.dst))invites.delete(key)
 }
 function dispatch(from,to,packet){
  if(!Array.isArray(packet)||packet.length!==3||from===to||!Number.isSafeInteger(to)||to<0||!Number.isSafeInteger(from)||from<0)return false
  const [kind,code,body]=packet
  if(!ticket(code)||!['offer','take','no','stop','give','got'].includes(kind))return false
  if(kind==='give'?(!Array.isArray(body)||JSON.stringify(body).length>48000):body!==null)return false
  if(!people.has(to)||!people.has(from))return true
  if(host){
   const now=Date.now()
   sweep(now)
   if(kind==='offer'){
    if(invites.has(code))return true
    const all=[...invites.values()]
    if(all.filter(x=>x.src===from).length>=12||all.some(x=>x.dst===to&&x.src===from)){
     transmit(to,from,['no',code,null]);return true
    }
    invites.set(code,{src:from,dst:to,phase:'offer',until:now+130000})
   }else{
    const route=invites.get(code)
    if(!route)return true
    const back=kind==='no'||kind==='take'||kind==='got'
    if(route.src!==(back?to:from)||route.dst!==(back?from:to))return true
    if(kind==='take'||kind==='give'){
     if(route.phase!==(kind==='take'?'offer':'take'))return true
     route.phase=kind;route.until=now+60000
    }else{
     if(kind==='got'&&route.phase!=='give')return true
     if(kind==='stop'&&route.phase==='give')return true
     invites.delete(code)
    }
   }
  }
  return transmit(from,to,packet)
 }
 const post=(to,data)=>people.has(to)&&people.has(self())&&dispatch(self(),to,data)
 function receive(linkId,cmd){
  if(cmd.length!==3)return false
  return host?dispatch(linkId,cmd[1],cmd[2]):dispatch(cmd[1],self(),cmd[2])
 }
 return {post,receive,reset:()=>invites.clear(),sweep}
}
