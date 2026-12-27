import * as T from 'three'
import {shells} from './passart.js'
const V=T.Vector3,pi=Math.PI
function shape(w,h,rad,dx=0,dy=0){
 const path=new T.Shape(),x=dx-w/2,y=dy-h/2,r=rad,a=x+w,b=y+h
 path.moveTo(x+r,y)
 path.lineTo(a-r,y);path.quadraticCurveTo(a,y,a,y+r)
 path.lineTo(a,b-r);path.quadraticCurveTo(a,b,a-r,b)
 path.lineTo(x+r,b);path.quadraticCurveTo(x,b,x,b-r)
 path.lineTo(x,y+r);path.quadraticCurveTo(x,y,x+r,y)
 path.closePath()
 return path
}
// 沿手腕、指节和指尖作封闭的椭圆截面。
function skinMesh(rows,n=24){
 const points=[],index=[]
 for(let i=0;i<rows.length;i++){
  let [x,y,z,u,v,rot=0]=rows[i],a=rows[Math.max(0,i-1)],b=rows[Math.min(rows.length-1,i+1)]
  let tangent=new V(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),side=new V().crossVectors(tangent,new V(0,0,1)).normalize()
  side.applyAxisAngle(tangent,rot)
  let front=new V().crossVectors(side,tangent)
  for(let j=0;j<n;j++){
   let angle=j*(2*pi/n),s=Math.cos(angle)*u,t=Math.sin(angle)*v
   points.push(x+s*side.x+t*front.x,y+s*side.y+t*front.y,z+s*side.z+t*front.z)
   if(i){
    let f=(i-1)*n+j,g=(i-1)*n+(j+1)%n
    index.push(f,f+n,g,g,f+n,g+n)
   }
  }
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(index);geo.computeVertexNormals()
 return geo
}
function fabric(path,w){
 const curve=new T.CatmullRomCurve3(path.map(p=>new V(...p))),g=new T.BufferGeometry()
 let coords=[],uv=[],faces=[]
 const n=70
 for(let i=0;i<=n;i++){
  let k=i/n,v=curve.getPointAt(k),t=curve.getTangentAt(k),d=new V().crossVectors(t,new V(0,0,1)).normalize()
  d.applyAxisAngle(t,.23+.39*Math.sin(k*2.1*pi)+.06*Math.cos(k*10*pi))
  for(let j=0;j<=4;j++){
   let u=j/4,q=v.clone().addScaledVector(d,w*(u-.5));q.z+=.0028*Math.sin(u*pi)
   coords.push(q.x,q.y,q.z);uv.push(u,k)
   let ix=i*5+j
   if(j&&i)faces.push(ix-6,ix-1,ix,ix-6,ix,ix-5)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces);g.computeVertexNormals()
 return g
}
export function holder(profile,paper){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(27,1,.05,30)
 const grip=new T.Group();scene.add(grip)
 const [,main,shade,shine]=shells[profile.shell]
 let materials=new Map()
 const mesh=(g,c,x=0,y=0,z=0)=>{
  if(typeof c==='string'&&!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.68}))
  let m=new T.Mesh(g,typeof c==='string'?materials.get(c):c)
  m.position.set(x,y,z);grip.add(m);return m
 }
 const plastic=(color,roughness=.34)=>new T.MeshPhongMaterial({color,specular:0x72635b,shininess:95*(1-roughness)})
 const bright=plastic(main),dark=plastic(shade),clip=plastic('#f5f5ea')
 function solid(out,holes,z,d,bevel,mat){
  out.holes=holes
  let geo=new T.ExtrudeGeometry(out,{depth:d,bevelEnabled:!!bevel,bevelSize:bevel,bevelThickness:bevel*.84,bevelSegments:5,curveSegments:10})
  return mesh(geo,mat,0,0,z)
 }
 const aperture=()=>shape(.176,.052,.024,0,.504)
 solid(shape(.718,1.126,.046),[aperture()],-.042,.019,.009,dark)
 solid(shape(.706,1.119,.047),[shape(.602,.959,.023,0,-.046),aperture()],-.017,.024,.012,bright)
 solid(shape(.651,1.006,.031,0,-.046),[shape(.612,.969,.026,0,-.046)],.014,.004,.004,bright)
 solid(shape(.616,.974,.025,0,-.046),[shape(.589,.946,.016,0,-.046)],-.01,.011,.002,dark)
 // 透明卡套带来窄边阴影和一条反光带，文字始终保持原来的方向。
 const canvas=document.createElement('canvas')
 canvas.width=paper.width;canvas.height=paper.height
 let ctx=canvas.getContext('2d')
 ctx.drawImage(paper,0,0)
 const wash=ctx.createLinearGradient(310,600,547,1125)
 ;['#ffffff00','#ffffff08','#ffffff2c','#ffffff08','#ffffff00'].forEach((v,i)=>wash.addColorStop(i/4,v))
 ctx.fillStyle=wash;ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.shadowColor='#28151bd6';ctx.shadowBlur=31;ctx.shadowOffsetY=9;ctx.lineWidth=16;ctx.strokeStyle='#100d1744';ctx.strokeRect(2,2,canvas.width-4,canvas.height-4)
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6
 const print=mesh(new T.PlaneGeometry(.602,.958),new T.MeshBasicMaterial({map:tex}),0,-.046,-.0058)
 solid(shape(.103,.088,.015,0,.533),[],.006,.027,.007,clip)
 solid(shape(.082,.086,.012,0,.535),[],-.071,.034,.006,clip)
 solid(shape(.098,.038,.011,0,.564),[],-.048,.057,.005,clip)
 solid(shape(.086,.004,.001,0,.504),[],.039,.002,0,'#b7b6ae')
 // 挂带由带纹理的窄幅曲面组成。两边向同一枚白扣折回。
 const cloth=document.createElement('canvas');cloth.width=128;cloth.height=1024
 let cc=cloth.getContext('2d');cc.fillStyle=main;cc.fillRect(0,0,128,1024)
 cc.fillStyle=shade;cc.fillRect(0,0,4,1024);cc.fillRect(124,0,4,1024)
 cc.globalAlpha=.43;cc.fillStyle=shine
 for(let i=0;i<1024;i+=6)cc.fillRect(0,i,128,2)
 cc.fillRect(6,0,3,1024);cc.fillRect(119,0,3,1024)
 let band=new T.CanvasTexture(cloth);band.colorSpace=T.SRGBColorSpace;band.anisotropy=4
 const belt=new T.MeshStandardMaterial({map:band,roughness:.85,side:T.DoubleSide})
 mesh(fabric([[0,.50,-.064],[.035,.414,-.103],[.21,.22,-.109],[.361,.018,-.085],[.395,-.258,-.059],[.505,-.544,-.063],[.782,-.91,-.127],[.62,-1.18,-.178],[.421,-.976,-.245],[.39,-.556,-.192],[.324,.082,-.167],[.144,.302,-.133],[0,.514,-.065]],.101),belt)
 const tone=profile.look.skin
 const skin=['#f3c6a7','#e6a67e','#cb855d','#965c40'][tone]
 const crease=['#d59373','#c9805d','#a85c48','#7a4939'][tone]
 const nail=['#f8d3bf','#efc0a4','#dda587','#ba826e'][tone]
 mesh(skinMesh([[-.491,-1.63,-.19,.19,.136],[-.414,-1.114,-.15,.17,.129],[-.319,-.81,-.135,.158,.121],[-.28,-.635,-.142,.178,.12],[-.249,-.49,-.143,.199,.109],[-.217,-.368,-.143,.235,.091],[-.217,-.27,-.13,.227,.075],[-.21,-.064,-.142,.159,.078],[-.19,.017,-.142,.058,.043]]),skin)
 for(let j=0;j<4;j++){
  let y=.126-j*.131,x=.291-.029*j
  mesh(skinMesh([[-.289,y-.237,-.149,.082,.076],[-.112,y-.145,-.118,.081,.07],[.076,y-.058,-.104,.072,.061],[x-.026,y-.016,-.089,.067,.052],[x+.054,y,-.096,.063,.051],[x+.08,y+.009,-.085,.062,.049],[x+.096,y+.018,-.079,.058,.046],[x+.107,y+.029,-.072,.051,.043],[x+.114,y+.043,-.066,.038,.035],[x+.118,y+.051,-.062,.023,.023],[x+.119,y+.055,-.061,.009,.009]],18),skin)
 }
 mesh(skinMesh([[-.316,-.66,-.129,.117,.09],[-.337,-.54,-.128,.118,.083],[-.361,-.469,-.112,.107,.084],[-.395,-.405,-.097,.095,.086],[-.419,-.353,-.066,.091,.078],[-.438,-.308,-.024,.088,.077],[-.446,-.271,.016,.086,.076],[-.44,-.237,.054,.084,.073],[-.421,-.205,.078,.079,.074],[-.384,-.170,.096,.073,.073],[-.345,-.144,.105,.068,.07],[-.317,-.117,.111,.067,.067],[-.284,-.087,.113,.065,.064],[-.254,-.065,.111,.061,.06],[-.231,-.05,.106,.054,.051],[-.217,-.04,.101,.045,.043],[-.204,-.03,.095,.029,.031],[-.199,-.025,.093,.017,.017],[-.197,-.023,.092,.001,.001]],32),skin)
 const oval=(x,y,z,w,h,d,c,ang)=>{const o=mesh(new T.SphereGeometry(1,24,18).scale(w,h,d),c,x,y,z);o.rotation.set(-.33,.27,ang);return o}
 oval(-.267,-.075,.168,.042,.034,.012,nail,.58)
 function seam(pts,c,r){mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new V(...a))),12,r,6,false),c)}
 seam([[-.354,-.082,.146],[-.333,-.114,.173],[-.31,-.14,.17]],crease,.0011)
 const key=new T.DirectionalLight(0xfff5ec,2.28);key.position.set(-3.2,3.2,4.5)
 const rim=new T.DirectionalLight(0xfff9f4,1.5);rim.position.set(5,3,-5)
 const hemi=new T.HemisphereLight(0xfbfcff,0xd7deef,1.6)
 scene.add(key,rim,hemi)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let now=()=>performance.now()/1000,start=-9,open=false,side=-1,big=false
 function draw(r,t,time,steady=false){
  if(!open)return
  let u=steady||reduced?1:Math.min(1,Math.max(0,(t-start)/.74))
  let lift=1-(1-u)**3+Math.sin(u*pi)*.08
  const aspect=innerWidth/innerHeight,small=aspect<.84
  const size=big?Math.min(.834,aspect*1.10):Math.min(.564,.758*aspect)
  let h=1.16/size,d=h/(2*Math.tan(pi*camera.fov/360))
  if(camera.aspect!==aspect){camera.aspect=aspect;camera.updateProjectionMatrix()}
  const x=side*Math.max(0,h*aspect*(big?.285:.44)-.413)
  const y=-h*.5+.622+(small?.087:.046)*h
  camera.position.set(0,0,d)
  const wave=steady||reduced?0:Math.sin(t*1.73)
  grip.position.set(x+.006*wave,y+.008*wave-(1-lift)*1.82,0)
  grip.rotation.set(-.072-.59*(1-lift),-.64*Math.atan2(x,d),side*(.097-.017*wave+.21*(1-lift)),'YXZ')
  grip.scale.x=-side;print.scale.x=-side
  hemi.intensity=[1.63,1.22,.8][time];key.intensity=[2.31,1.86,1.09][time]
  key.color.set([0xfff6ef,0xffd3ae,0xd5e2ff][time]);rim.intensity=time===1?1.94:1.2
  const saved=r.autoClear
  r.autoClear=false
  try{r.clearDepth();r.render(scene,camera)}finally{r.autoClear=saved}
 }
 return {
  draw,get right(){return side===1},get visible(){return open},get big(){return big},
  toggle(force=!open){open=force;start=now();return open},swap(){side*=-1},
  zoom(){big=!big;return big},
  animate:t=>open&&!reduced&&(t-start<.85||!document.hidden),
  fast:t=>open&&t-start<.85,
  dispose(){let seen=new Set();grip.traverse(o=>{o.geometry?.dispose();if(o.material&&!seen.has(o.material)){o.material.map?.dispose();o.material.dispose();seen.add(o.material)}})}
 }
}
