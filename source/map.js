import {rongxing} from './fitnessPlan.js'
import {clamp,PI,TAU,len} from './data.js'
const sq=(p,x,y,w,h,r=0)=>{
 r=Math.min(w/2,h/2,r)
 p.beginPath()
 p.moveTo(x+r,y);p.arcTo(x+w,y,x+w,y+h,r);p.arcTo(x+w,y+h,x,y+h,r);p.arcTo(x,y+h,x,y,r);p.arcTo(x,y,x+w,y,r);p.closePath()
}
function disk(g,x,z,r,col,border,width){
 g.beginPath();g.arc(x,z,r,0,TAU);g.fillStyle=col;g.fill()
 if(border){g.strokeStyle=border;g.lineWidth=width;g.stroke()}
}
function path(g,pts,paint,d){
 if(!pts.length)return
 g.beginPath();g.moveTo(...pts[0])
 for(let i=1;i<pts.length;i++)g.lineTo(...pts[i])
 if(d){g.strokeStyle=paint;g.lineWidth=d;g.stroke()}
 else{g.closePath();g.fillStyle=paint;g.fill()}
}
const green='#155b50',dark='#153f39'
export class Plan{
 constructor(w){
  this.w=w
  let [x,z,u,v]=w.bounds
  this.fx=x-43;this.fz=z-36
  this.dx=u-x+86;this.dz=v-z+72
  this.image=document.createElement('canvas')
  let factor=3.12
  this.image.width=Math.round(factor*this.dx);this.image.height=Math.round(factor*this.dz)
  let g=this.image.getContext('2d')
  g.scale(factor,factor);g.translate(-this.fx,-this.fz);g.lineJoin='round';g.lineCap='round'
  g.fillStyle='#eef0e8';g.fillRect(this.fx,this.fz,this.dx,this.dz)
  let old=w.data.id==='old'
  if(old){
   path(g,[[-203,111],[-35,103],[19,94],[187,59],[263,42]],'#fffef8',11)
   path(g,[[203,75],[199,-86]],'#fefcf7',12)
   path(g,[[-198,-198],[-164,-95],[-167,39],[-142,97]],'#fffdf6',7)
  }else{
   path(g,[[-250,67],[218,67]],'#fffcf2',26)
   path(g,rongxing,'#fffdf8',14)
   path(g,[[-320,-36],[-290,-202],[-223,-286],[-202,-457],[-250,-587],[-330,-584]],'#d8e0ca')
  }
  path(g,w.data.edge,'#d6e4c7')
  path(g,[...w.data.edge,w.data.edge[0]],'#94ae8e',1.2)
  for(let p of w.plan.slice().sort((a,b)=>a.layer-b.layer)){
   if(p.pts){path(g,p.pts,p.paint,p.w);continue}
   if(!p.w||!p.d)continue
   g.save()
   g.translate(...p.x);g.rotate(-p.r)
   if(p.layer>=4){
    sq(g,-p.w/2+1.02,-p.d/2+1.4,p.w,p.d,p.round)
    g.fillStyle='rgba(64,54,42,.16)';g.fill()
   }
   sq(g,-p.w/2,-p.d/2,p.w,p.d,p.round)
   g.fillStyle=p.paint;g.fill()
   if(p.layer>=4){
    g.strokeStyle='rgba(66,47,30,.3)';g.lineWidth=.63;g.stroke()
    g.fillStyle='#ffffff4d'
    g.fillRect(-p.w/2+.9,-p.d/2+1,Math.max(.2,p.w-1.8),.64)
   }
   g.restore()
  }
  for(let [x,z,r] of w.trees)disk(g,x,z,clamp(r*.64,1.37,4.9),'#85a56c','#f0f1d380',.61)
  this.frames=new WeakMap()
 }
 draw(canvas,state,large=false){
  let {clientWidth:sw,clientHeight:sh}=canvas
  if(!sw||!sh)return
  const dens=Math.min(devicePixelRatio||1,2)*(large?1:1.33)
  if(canvas.width!==Math.round(sw*dens)||canvas.height!==Math.round(sh*dens)){
   canvas.width=Math.round(sw*dens);canvas.height=Math.round(sh*dens)
  }
  const g=canvas.getContext('2d')
  g.setTransform(dens,0,0,dens,0,0)
  g.fillStyle='#eef0e8';g.fillRect(0,0,sw,sh)
  let w=this.w,[left,top,right,bottom]=w.bounds
  let off=large?20:9
  let scale=Math.min((sw-2*off)/(right-left),(sh-2*off)/(bottom-top))
  let u1=sw*.5-(right+left)*.5*scale,v1=sh*.5-(bottom+top)*.5*scale
  let screen=([x,z])=>[x*scale+u1,z*scale+v1]
  let dots=[],axis=large?15:5
  this.frames.set(canvas,{sw,sh,scale,u1,v1,dots})
  g.imageSmoothingQuality='high'
  g.drawImage(this.image,u1+this.fx*scale,v1+this.fz*scale,this.dx*scale,this.dz*scale)
  g.lineJoin='round';g.lineCap='round'
  if(state.path?.length>1){
   let nodes=state.path.map(screen)
   path(g,nodes,'#fefbeb',large?6:3.3)
   path(g,nodes,'#148e7b',large?3.6:1.97)
   disk(g,...nodes.at(-1),large?5:3,'#fa9d49','white',1.4)
  }
  if(large){
   const tiny=sw<412||sh<400,R=tiny?8.5:11.9
   let idx=w.data.points
   for(let i=0;i<idx.length;i++){
    let p=idx[i]
    let [x,y]=screen([p.x,p.z]),ox=x,oy=y
    let tries=0
    while(dots.some(d=>Math.hypot(d.x-x,d.y-y)<R*2+1)&&tries<190){
     x=ox+(R*1.3+tries/5)*Math.sin(tries*1.21)
     y=oy+(R*1.3+tries/5)*Math.cos(tries*1.21)
     tries++
    }
    if(tries)path(g,[[ox,oy],[x,y]],dark,1.1)
    dots.push({x,y,p,i,r:R})
   }
   for(let active of [false,true])for(let d of dots){
    let {x,y,i,p}=d,sel=p.id===state.active
    if(sel!==active)continue
    g.shadowBlur=4;g.shadowColor='#001d2033';g.shadowOffsetY=2
    disk(g,x,y,R+(sel?2:0),sel?'#db6d3a':p.rank===4?'#775483':green,'#ffffff',1.44)
    g.shadowColor='transparent';g.shadowOffsetY=0
    g.font='bold '+(tiny?9:11.5)+'px "Segoe UI",sans-serif'
    g.textAlign='center';g.textBaseline='middle'
    g.fillStyle='white';g.fillText(i+1,x,y+.44)
   }
   g.save();g.translate(sw-28,32);g.rotate(w.data.angle)
   path(g,[[0,-11],[5,9],[0,6],[-5,9]],green)
   g.font='bold 11px "Segoe UI"';g.fillStyle=green;g.fillText('N',0,-19)
   g.restore()
   let meters=scale*50>78?25:50,x=16,y=sh-17
   path(g,[[x,y-4],[x,y],[x+meters*scale,y],[x+meters*scale,y-4]],dark,1.55)
   g.textAlign='left';g.textBaseline='bottom';g.font='11px "Microsoft YaHei",sans-serif';g.fillStyle=dark;g.fillText('约 '+meters+' 米',x,y-6)
  }else{
   for(let p of w.data.points){
    if(p.rank>=2&&p.id!==state.active)continue
    let xy=screen([p.x,p.z])
    disk(g,...xy,p.id===state.active?4.6:2.35,p.id===state.active?'#eb7d42':green,'#fff',1)
   }
  }
  let [x,y]=screen([state.x,state.z])
  g.save();g.translate(x,y);g.rotate(-state.yaw)
  let L=large?35:21
  let fade=g.createRadialGradient(0,0,3,0,0,L)
  fade.addColorStop(0,'#067ac2aa');fade.addColorStop(1,'#067ac20c')
  g.beginPath();g.moveTo(0,0);g.arc(0,0,L,-PI*.73,-PI*.27);g.closePath();g.fillStyle=fade;g.fill()
  if(!large||state.walk){
   disk(g,0,0,large?6.5:4.8,'#237dae','#fff',1.64)
   path(g,[[0,-11],[3.5,-5.6],[-3.5,-5.6]],'#196994')
  }
  g.restore()
 }
 pick(canvas,x,y){
  let state=this.frames.get(canvas)
  if(!state)return {}
  let {dots,u1,v1,scale}=state
  let near=null,dmin=Infinity
  for(let d of dots){
   let dist=Math.hypot(x-d.x,y-d.y)
   if(dist<d.r+7&&dist<dmin){near=d.p;dmin=dist}
  }
  return {place:near,pos:[(x-u1)/scale,(y-v1)/scale]}
 }
}
