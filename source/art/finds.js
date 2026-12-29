import * as T from 'three'

// 仅在第一次找到对应物品时渲染。物品栏和手中展示共用同一件模型。
export const findNames={roe:'乌鱼子酱',heart:'欧洲之心',tear:'沙漠之泪'}
const tau=Math.PI*2
const mat=(color,props)=>new T.MeshStandardMaterial({color,roughness:.68,...props})
function mesh(group,geometry,material,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material)
 m.position.set(x,y,z);group.add(m);return m
}
function painted(n,draw){
 const c=document.createElement('canvas')
 c.width=c.height=n
 draw(c.getContext('2d'),n)
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
function tin(){
 const tin=new T.Group()
 const gold=mat(0xc68538,{roughness:.35}),pale=mat(0xf1c880,{roughness:.28})
 const label=painted(256,g=>{
  g.translate(128,128)
  g.fillStyle='#0f2331';g.fillRect(-128,-128,256,256)
  g.strokeStyle=g.fillStyle='#ecc480'
  for(let r of [87,110,115,125]){
   g.lineWidth=r===110?3:1.5
   g.beginPath();g.arc(0,0,r,0,tau);g.stroke()
  }
  for(let i=0;i<72;i++){
   g.rotate(tau/72);g.fillRect(-.8,92,1.6,i%6===0?11:6)
  }
  g.textAlign='center'
  g.font='bold 37px Georgia';g.fillText('CAVIAR',0,10)
  g.font='bold 19px serif';g.fillText('乌 鱼 子 酱',0,42)
  g.beginPath();g.moveTo(-48,-26);g.quadraticCurveTo(9,-58,46,-33)
  g.quadraticCurveTo(18,-16,-36,-31);g.lineTo(-50,-43);g.closePath();g.fill()
 })
 for(const [y,r,h,m] of [[-.018,.738,.62,gold],[-.31,.747,.04,pale],[.187,.776,.042,pale],[.232,.78,.038,mat(0x5e3215)],[.305,.795,.118,gold],[.36,.791,.023,pale]]){
  mesh(tin,new T.CylinderGeometry(r,r*.993,h,64),m,0,y)
 }
 for(let r of [.76,.7,.586,.535])mesh(tin,new T.TorusGeometry(r,.018,8,64),pale,0,.37).rotation.x=-Math.PI/2
 mesh(tin,new T.CircleGeometry(.52,56),mat(0xffffff,{map:label}),0,.379).rotation.x=-Math.PI/2
 for(let i=0;i<80;i++){
  const a=i*tau/80
  mesh(tin,new T.BoxGeometry(.017,.081,.014),pale,Math.sin(a)*.789,.301,Math.cos(a)*.789).rotation.y=a
 }
 tin.rotation.set(.68,-.08,-.075)
 return tin
}
function brilliant(){
 // 梨形冠部和亭部透出的明暗三角，顶面有两道不规则白色反光。
 const g=new T.BufferGeometry(),v=[],rgb=[]
 const palette=[0xe1ebf8,0x646375,0xf7f9ff,0xb3bed0,0xa29fab,0xffffff,0x464654,0x777990,0xebf2fa,0x3c3c41,0x807d8b]
 const facet=(a,b,c,i)=>{
  v.push(...a,...b,...c)
  const col=new T.Color(palette[i%palette.length])
  for(let j=0;j<3;j++)rgb.push(...col.toArray())
 }
 const ring=(r,z,shift)=>Array.from({length:24},(_,i)=>{
  const a=tau*i/24+shift
  return [.69*r*Math.sin(a)*(1+.38*Math.cos(a)),r*(.84*Math.cos(a)-.05),z]
 })
 const rows=[ring(1,0,0),ring(.84,.2,tau/48),ring(.54,.32,0),ring(.31,.34,-tau/96),ring(.16,.35,0)]
 // 细小切面随冠部曲面错开，避免切线集中成放射纹。
 for(const [j,row] of rows.entries())if(j>0)row.forEach((point,i)=>{
  point[0]+=.052*Math.sin(23*i+7*j)
  point[1]-=.103+.042*Math.cos(i*27+j)
 })
 for(let i=0;i<24;i++){
  const j=(i+1)%24
  for(let k=0;k<4;k++){
   const a=rows[k],b=rows[k+1]
   facet(a[i],b[i],a[j],(i*7+k*5+3*i*k)%11)
   facet(a[j],b[i],b[j],(i*i+k*3+i*k)%11)
  }
  facet(rows[4][i],[.026,-.132,.365],rows[4][j],i*4+2)
  facet(rows[0][i],rows[0][j],[0,0,-.51],i+1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.computeVertexNormals()
 const stone=new T.Group()
 mesh(stone,g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 const edges=new T.LineSegments(new T.EdgesGeometry(g,1),new T.LineBasicMaterial({color:0xeffaff,transparent:true,opacity:.31}))
 stone.add(edges)
 stone.rotation.set(-.14,.05,-.55);stone.scale.setScalar(1.04)
 return stone
}
function pearl(){
 // 黑珍珠的薄层干涉色和天光反射，纹理按球面经纬绘制。
 const pearl=new T.Group()
 const map=painted(512,(ctx,n)=>{
  const img=ctx.createImageData(n,n),d=img.data
  const glint=(t,s)=>Math.exp(-t*t/s)
  let seed=10
  for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k+=4){
   const a=(i/n-.25)*tau,b=j*Math.PI/n,x=Math.sin(a)*Math.sin(b),y=Math.cos(b),z=Math.cos(a)*Math.sin(b)
   const fleck=((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296-.5)*9
   const h=y+.14*x+.32*(1-z)
   const t=glint(h-.52,.025)*glint(x,.46),sky=glint(h-.41,.085)*glint(x+.2,.48),violet=glint(h+.37,.032),rim=glint(z-.16,.038)
   const gold=glint(h+.08,.12)*glint(x+.32,.13)
   const dot=glint(x-.25,.006)*glint(h-.5,.003)*195+glint(x+.33,.03)*glint(h-.57,.005)*92
   const gleam=dot+rim*39+fleck*(1+gold*2)
   d[k]=11+gleam+32*t+20*violet+gold*19
   d[k+1]=10+gleam+89*t+sky*68+gold*49+21*rim
   d[k+2]=24+gleam+t*61+sky*104+violet*36+rim*30
   d[k+3]=255
  }
  ctx.putImageData(img,0,0)
 })
 mesh(pearl,new T.SphereGeometry(.743,64,40),new T.MeshBasicMaterial({map}))
 return pearl
}
export function collectible(id){
 const o=({heart:brilliant,tear:pearl,roe:tin})[id]()
 o.name=findNames[id]
 return o
}

// 用连续截面衔接手背、指节和指腹。食指在上，拇指从靠近相机的一侧托住底部。
function glove(gap){
 const hand=new T.Group()
 const rubber=mat(0x20292c),fabric=mat(0x414c4b),stitch=mat(0x627170),pad=mat(0x303939),cuff=mat(0x28615e)
 const tube=(stations,m)=>{
  const points=stations.map(([x,y,z])=>new T.Vector3(x,y,z))
  const path=new T.CatmullRomCurve3(points,false,'catmullrom',.38)
  const seg=14,count=(points.length-1)*4,v=[],index=[]
  for(let i=0;i<=count;i++){
   const t=i/count,p=path.getPoint(t),dir=path.getTangent(t)
   const u=new T.Vector3(-dir.y,dir.x,0).normalize(),b=new T.Vector3().crossVectors(dir,u)
   const j=Math.min(points.length-2,Math.floor(i/4)),mix=i/4-j
   const r=k=>stations[j][k]*(1-mix)+stations[j+1][k]*mix
   for(let h=0;h<seg;h++){
    const a=h*tau/seg,q=p.clone().addScaledVector(u,r(3)*Math.cos(a)).addScaledVector(b,r(4)*Math.sin(a))
    v.push(q.x,q.y,q.z)
    const l=i*seg+h,n=i*seg+(h+1)%seg
    if(i<count)index.push(l,n,l+seg,n,n+seg,l+seg)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(index);geo.computeVertexNormals()
  mesh(hand,geo,m)
 }
 function seam(points,m=stitch,r=.01){
  mesh(hand,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),24,r,6,false),m)
 }
 const index=.82-gap,thumb=-.81+gap
 tube([[-3.75,-2.51,-.05,.59,.52],[-2.5,-1.28,0,.43,.36],[-2.11,-.89,0,.39,.28],[-1.68,-.42,-.04,.37,.25]],cuff)
 tube([[-2.52,-1.35,0,.47,.37],[-2.44,-1.27,0,.49,.4],[-2.26,-1.1,0,.48,.4],[-2.13,-.98,0,.455,.35]],rubber)
 tube([[-2.34,-1.2,0,.45,.34],[-2.03,-.85,0,.51,.37],[-1.77,-.53,0,.63,.42],[-1.51,-.18,0,.66,.39],[-1.3,.14,-.03,.51,.34],[-1.14,.41,-.03,.37,.29],[-1.06,.6,-.01,.15,.2],[-1.02,.63,0,.01,.02]],fabric)
 for(let i=0;i<3;i++){
  const x=-1.22+i*.16,y=-.64+i*.38
  tube([[x-.44,y-.31,-.18,.19,.18],[x,y+.03,-.24,.212,.19],[x+.34,y+.26,-.39,.184,.19],[x+.58,y+.2,-.54,.17,.16],[x+.43,y-.1,-.62,.14,.16],[x+.31,y-.16,-.61,.01,.01]],pad)
 }
 tube([[-1.48,.16,0,.33,.29],[-1.15,.51,.01,.282,.254],[-.92,index+.13,0,.22,.205],[-.54,index+.23,.02,.219,.19],[-.175,index+.144,.035,.17,.16],[.21,index+.077,.045,.16,.168],[.365,index+.06,.048,.105,.114],[.428,index+.065,.046,.008,.01]],fabric)
 tube([[-1.71,-.7,.01,.32,.274],[-1.19,-.77,.045,.294,.249],[-.82,-.852,.126,.24,.214],[-.47,thumb-.027,.21,.216,.181],[-.03,thumb-.046,.234,.179,.18],[.4,thumb-.076,.197,.149,.159],[.624,thumb-.101,.164,.109,.128],[.692,thumb-.113,.155,.008,.008]],fabric)
 tube([[-.641,thumb-.076,.234,.219,.20],[-.545,thumb-.051,.24,.23,.211],[-.24,thumb-.037,.24,.206,.19],[-.19,thumb-.038,.24,.197,.177]],cuff)
 for(let i of [-1,0,1])seam([[-.73+i*.044,index+.21,.18],[-.69+i*.044,index+.15,.203],[-.68+i*.044,index+.08,.167]],rubber,.013)
 seam([[-2.18,-.91,.336],[-1.93,-.44,.392],[-1.6,.08,.334],[-1.23,.485,.252],[-.98,index+.1,.223],[-.81,index+.18,.211]])
 seam([[-1.46,-.99,.163],[-1.14,-.94,.226],[-.895,-.964,.297],[-.65,-.965,.364]],stitch,.014)
 seam([[-.54,index+.238,.22],[-.21,index+.16,.21],[.08,index+.11,.215],[.31,index+.082,.18]],stitch,.011)
 const patch=mesh(hand,new T.SphereGeometry(1,28,16),pad,-1.68,-.33,.353)
 patch.scale.set(.362,.43,.103);patch.rotation.z=-.51
 const edge=mesh(hand,new T.TorusGeometry(.354,.017,8,40),rubber,-1.68,-.33,.396)
 edge.scale.y=1.17;edge.rotation.z=-.51
 return hand
}

function snapshot(renderer,scene,camera,canvas,n){
 const rt=new T.WebGLRenderTarget(n,n,{samples:2})
 rt.texture.colorSpace=T.SRGBColorSpace
 const target=renderer.getRenderTarget(),clear=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha()
 const rgba=new Uint8Array(n*n*4)
 try{
  renderer.setRenderTarget(rt)
  renderer.setClearColor(0,0);renderer.render(scene,camera)
  renderer.readRenderTargetPixels(rt,0,0,n,n,rgba)
 }finally{
  renderer.setRenderTarget(target);renderer.setClearColor(clear,alpha);rt.dispose()
 }
 canvas.width=canvas.height=n
 const ctx=canvas.getContext('2d'),img=ctx.createImageData(n,n)
 for(let i=0;i<n;i++)img.data.set(rgba.subarray(i*n*4,(i+1)*n*4),(n-1-i)*n*4)
 ctx.putImageData(img,0,0)
}
export function displayFind(renderer,id,icon,held){
 const scene=new T.Scene(),sun=new T.DirectionalLight(0xfff2d4,2.35),rim=new T.DirectionalLight(0xdeefff,2.2)
 sun.position.set(-2,4,4);rim.position.set(3,4,-2)
 const prize=collectible(id)
 scene.add(sun,rim,new T.HemisphereLight(0xf1f7ff,0xcac3bb,1.57),prize)
 function render(canvas,x,y,half,n){
  const cam=new T.OrthographicCamera(x-half,x+half,y+half,y-half,.01,20)
  cam.position.z=6
  snapshot(renderer,scene,cam,canvas,n)
 }
 try{
  render(icon,0,0,.91,180)
  scene.add(glove(id==='roe'?.118:id==='heart'?.039:0))
  render(held,-.83,-.72,2.04,640)
 }finally{
  const free=new Set()
  scene.traverse(o=>{if(o.geometry){free.add(o.geometry);free.add(o.material);if(o.material.map)free.add(o.material.map)}})
  for(const a of free)a.dispose()
 }
}
