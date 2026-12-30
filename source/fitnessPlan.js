// 生活区按蓝线收口。两块浅色场地之间没有停车支路和下沉车道。
export const yardLevel=0
export const yardRoads={
 west:[[-47,-282],[-17,-279],[8,-277],[68,-319]],
 teaching:[[36,-134],[36,-194],[36,-233],[52,-243],[78,-255],[103,-257],[116,-249]],
 east:[[68,-319],[80,-295],[99,-272],[116,-249],[129,-221],[135,-212]],
 diagonal:[[36,-233],[46,-239],[99,-272]],
 dorm:[[37,-366],[51,-346],[68,-319]],
 cross:[[30,-323],[47,-319],[55,-310]]
}
// 同一个弯道切面用于铺路和计算高度，内弯不会在两段路之间跳变。
export function roadAxes(pts){
 const normals=pts.slice(1).map(([x,z],i)=>{
  const [a,b]=pts[i],l=Math.hypot(x-a,z-b)
  return [(b-z)/l,(x-a)/l]
 })
 return pts.map((_,i)=>{
  const [a,b]=normals[i-1]||normals[0],[c,d]=normals[i]||normals.at(-1),k=1/(1+a*c+b*d)
  return [(a+c)*k,(b+d)*k]
 })
}
// 荣兴路按同一中心线切分地面与步行高度。横向断面保留双向车道和路肩。
export const rongxing=[[322,76],[287,16],[227,-131],[205,-223],[131,-360],[19,-567],[-23,-649]]
export function roadX(z){
 let i=1
 while(i<rongxing.length-1&&z<rongxing[i][1])i++
 const [x,a]=rongxing[i-1],[y,b]=rongxing[i]
 return x+(y-x)*(z-a)/(b-a)
}
export const roadCut=(x,z)=>5*Math.max(0,Math.min(1,(24-Math.abs(x-roadX(z)))/12))
export function splitRoadBanks(poly){
 let parts=[poly]
 for(const offset of [-24,-12,12,24]){
  const next=[]
  for(const p of parts){
   const dist=([x,z])=>x-roadX(z)-offset
   if(p.every(q=>dist(q)>=0)||p.every(q=>dist(q)<=0)){next.push(p);continue}
   let a=p.at(-1),u=dist(a)
   const left=[],right=[]
   for(const b of p){
    const v=dist(b)
    if(u*v<0){
     const cut=a.map((n,i)=>n+(b[i]-n)*u/(u-v))
     left.push(cut);right.push(cut)
    }
    if(v<=0)left.push(b)
    if(v>=0)right.push(b)
    a=b;u=v
   }
   next.push(left,right)
  }
  parts=next
 }
 return parts
}
export const yardBanks=[10,20,38,46,48.5,50.8,78,94,98,99,104,109,112,115,117,119,121,123,124.7,126,128,130,132,134,136,138,140,144]
export const yardKnots=[...rongxing.map(p=>p[1]),-369,-366,-363,-300,-286,-271,-261,-257,-253,-250,-247,-245,-243,-241,-239,-238,-236,-234,-232,-230,-228,-226.2,-224,-222,-220,-216,-212,-209,-195,-161,-156,-147]
