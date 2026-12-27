import * as T from 'three'
import {PI,TAU,rng} from './data.js'
import {oldBlocks} from './decks.js'
import {paper} from './materials.js'
// 参考 2023 年百年校庆相册的布置。祝词为通用文本，不复刻落款和人名。
export function birthday(){
 const g=new T.Group();g.name='百年校庆';g.visible=false
 const seed=rng(19232023)
 const lines=['热烈庆祝江西省大余中学建校一百周年','祝母校大余中学百年华诞桃李满天下','庆祝大余中学建校百年再谱育人新篇','祝贺江西省大余中学建校一百周年']
 const map=paper(512,2048,(c,size)=>{
  c.textAlign='center';c.textBaseline='middle'
  for(let i=0;i<4;i++){
   let x=i*128,t=lines[i],grad=c.createLinearGradient(x,0,x+128,0)
   for(let [k,v] of [[0,'#ab2020'],[.13,'#c62522'],[.33,'#df332d'],[.63,'#ce2620'],[.91,'#dc3024'],[1,'#ae251c']])grad.addColorStop(k,v)
   c.fillStyle=grad;c.fillRect(x,0,128,2048)
   c.strokeStyle='#e8b257';c.lineWidth=3;c.strokeRect(x+7,16,114,2015)
   c.font='bold 90px "Microsoft YaHei","PingFang SC",sans-serif'
   c.fillStyle='#ffdf85'
   for(let j=0;j<t.length;j++)c.fillText(t[j],x+64,198+(1825-198)*j/(t.length-1))
   c.font='bold 33px "Segoe UI",sans-serif';c.fillText('100',x+64,83)
   c.fillStyle='#ffd798';c.font='bold 18px sans-serif';c.fillText('1923 · 2023',x+64,1954)
   for(let j=0;j<8500;j++){
    c.fillStyle=seed()>.5?'#ffe2c508':'#4f282508'
    c.fillRect(x+seed()*123,seed()*2048,5,2)
   }
  }
 })
 let p=[],uv=[],indices=[]
 function ribbon(x,upper,bottom,z,w,rise=.46){
  let first=p.length/3,k=Math.floor(seed()*4)
  for(let j=0;j<=16;j++){
   let t=j/16
   for(let i=0;i<=3;i++){
    let u=i/3,a=x+w*(u-.5)+.046*Math.sin(t*PI*2+x)
    p.push(a,upper+(bottom-upper)*t+.037*Math.sin(6*u+x)*t,z+rise*t+.083*Math.sin(PI*2*u+t*6)+.092*Math.sin(t*4+x))
    uv.push((k+.012+.976*u)/4,1-t)
    if(i&&j){let k=first+j*4+i;indices.push(k-5,k-1,k,k-5,k,k-4)}
   }
  }
 }
 // 光华楼挂幅主要密集在右侧题字两旁，丽泽楼中间圆窗和萤竹楼楼名留空。
 const [guang,li,ying,mei]=oldBlocks
 for(let i=0;i<17;i++)ribbon(guang.left+6.84+2.25*i,guang.y(4)-.11,4.527,guang.F+.248,1.37)
 for(let i=0;i<4;i++)ribbon(guang.stairs[1].x+3.11+2.372*i,guang.y(4)-.11,4.453,guang.F+.248,1.326)
 for(let s of [-1,1]){
  for(let i=0;i<6;i++)ribbon(li.x+s*(11.158+i*2.638),li.y(3),3.759,li.F+.268,1.283)
  for(let i=0;i<7;i++)ribbon(ying.x+s*(8.442+i*3.917),ying.y(4)+.57,4.283,ying.F+.923,1.29,.619)
 }
 for(let i=0;i<18;i++)ribbon(mei.left+2.28+i*2.52,mei.y(4)+.21,4.205,mei.F+.285,1.348,1.223)
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(indices);geo.computeVertexNormals()
 let material=new T.MeshLambertMaterial({map,side:T.DoubleSide,emissive:0x5a0903,emissiveIntensity:.22})
 material.userData.free=true
 let fabric=new T.Mesh(geo,material)
 fabric.receiveShadow=true;fabric.castShadow=true;g.add(fabric)
 const silk=new T.MeshLambertMaterial({color:0xe13a22,emissive:0x8a1910,emissiveIntensity:.31})
 const gold=new T.MeshLambertMaterial({color:0xebc566,emissive:0x923312,emissiveIntensity:.21})
 const twine=new T.MeshLambertMaterial({color:0x8f4123})
 const bulb=new T.SphereGeometry(1,22,13),cyl=new T.CylinderGeometry(1,1,1,11)
 function place(geo,m,x,y,z,w,h,d){
   let item=new T.Mesh(geo,m)
   item.position.set(x,y,z);item.scale.set(w,h,d);item.castShadow=true
   g.add(item)
 }
 function lantern(x,y,z,h=1.162,s=.445){
   place(cyl,twine,x,y+h*.52,z,.013,h,.013)
   place(bulb,silk,x,y,z,s,.89*s,s)
   for(let k of [-1,1])place(cyl,gold,x,y+k*.862*s,z,s*.408,s*.158,s*.408)
   place(cyl,silk,x,y-1.247*s,z,s*.089,.71*s,s*.089)
   place(cyl,gold,x,y-1.147*s,z,s*.098,.114*s,s*.098)
 }
 // 校庆时横绳系在行道树之间，两排灯笼错开，避免与枝叶重叠。
 const line=(a,b,r=.017)=>{
  const u=new T.Vector3(...a),v=new T.Vector3(...b),h=u.distanceTo(v)
  let rod=new T.Mesh(cyl,twine)
  rod.position.copy(u).lerp(v,.5)
  rod.scale.set(r,h,r)
  rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize())
  g.add(rod)
 }
 let points=[]
 for(let x of [-135,-126,-113,-95,-86,-66,-56,-28,-16,5,20,38,54,71,87,102,119]){
  let y=6.637+seed()*.511,z=8.177+seed()*.253
  for(let k of [-1,1]){
   let h=k<0?1.733:1.414,p=x+k*1.147
   lantern(p,y-h,z,h,.453)
   points.push([p,y,z])
  }
 }
 for(let j=1;j<points.length;j++)line(points[j-1],points[j])
 for(let p of [points[0],points.at(-1)])line(p,[p[0],8.98,10])
 for(let x of [li.x-2.733,li.x+2.733])lantern(x,2.957,li.F+.301,.832,.216)
 for(let s of [-1,1]){
  for(let i=0;i<5;i++)lantern(-42+s*6.374,4.487,41.726+i*8.742,1.415,.426)
  line([-42+s*6.374,5.899,40.24],[-42+s*6.374,5.899,79.09])
  for(let z of [40.24,79.09])line([-42+s*6.374,5.899,z],[-42+s*10,6.299,z+1.63])
 }
 return g
}
