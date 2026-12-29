import * as T from 'three'
import {doorParts} from './washroom.js'

// 一批实例绘制所有隔间。靠近时门扇向隔间里转，离开后回位，不占用过道。
export function stallDoors(doors,group,material,geometry){
 if(!doors?.length)return null
 const list=doors.map(d=>({...d,parts:doorParts(d.s),angle:0}))
 const mesh=new T.InstancedMesh(geometry,material,list.length*list[0].parts.length)
 mesh.name='萤竹楼 · 隔间门'
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const m=new T.Object3D(),color=new T.Color()
 for(const [i,o] of list.entries()){
  o.base=i*o.parts.length
  o.parts.forEach((p,j)=>mesh.setColorAt(o.base+j,color.set(p[6])))
  place(o)
 }
 mesh.computeBoundingSphere()
 mesh.boundingSphere.radius+=1
 group.add(mesh)
 function place(o){
  let c=Math.cos(o.angle),s=Math.sin(o.angle)
  m.rotation.y=o.angle
  o.parts.forEach(([u,t,d,w,h,l],j)=>{
   m.position.set(o.x+c*u-s*d,o.y+t,o.z-u*s-c*d)
   m.scale.set(w,h,l)
   m.updateMatrix()
   mesh.setMatrixAt(o.base+j,m.matrix)
  })
 }
 let prev=0
 return (p,t,fast)=>{
  let dt=Math.max(.011,Math.min(.1,t-prev)),changed=false
  prev=t
  for(let o of list){
   let dx=(p.x-o.x)*o.s,dz=Math.abs(p.z-o.z+.4)
   // 先让开入口，再回弹。相邻排与楼上楼下的门互不影响。
   const near=Math.abs(p.y-o.y-1.68)<1.17&&dx>-.951&&dx<.406&&dz<.94
   const goal=near?-o.s*Math.PI/2:0
   if(o.angle===goal)continue
   o.angle=fast||Math.abs(goal-o.angle)<.008?goal:o.angle+(goal-o.angle)*(1-Math.exp(-dt*(near?21:11)))
   place(o);changed=true
  }
  if(changed)mesh.instanceMatrix.needsUpdate=true
 }
}

// 使用一个实例批次显示两端六层的入口扇。直达或倒退时按当前位置开合。
export function entranceDoors(w,group,material,geometry){
 if(!w.washEntries?.length)return
 const list=w.washEntries.map(d=>{
  const a=d.width
  return {...d,angle:null,parts:[
   [a/2,1.212,0,a,2.35,.058,'#819e95'],
   [a/2,1.846,0,a-.194,.578,.074,'#c8d4cf'],
   [a/2,1.508,0,a-.105,.063,.085,'#496661'],
   [a-.134,1.12,0,.052,.264,.172,'#d9dad4'],
   ...Array.from({length:6},(_,j)=>[a/2,.303+j*.069,0,a-.389,.029,.078,'#56766d'])
  ]}
 })
 const count=list[0].parts.length,mesh=new T.InstancedMesh(geometry,material,list.length*count)
 mesh.name='萤竹楼 · 卫生间入口门'
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const m=new T.Object3D(),tone=new T.Color()
 const update=p=>{
  let dirty=false
  for(const [i,o] of list.entries()){
   const dx=Math.abs(p.x-o.x+o.s*o.width/2),dz=p.z-o.z
   const permitted=w.washStyle==null||w.washStyle===(o.s>0?1:0)
   const distance=Math.max(dx*1.36,Math.abs(dz+.434))
   const angle=permitted&&Math.abs(p.y-o.y-1.68)<1.32?-o.s*Math.PI/2*(1-T.MathUtils.smoothstep(distance,1.63,2.57)):0
   if(angle===o.angle)continue
   m.rotation.y=angle
   o.parts.forEach(([u,y,z,a,b,d,c],j)=>{
    const index=i*count+j
    if(o.angle===null)mesh.setColorAt(index,tone.set(c))
    m.position.set(o.x-o.s*u*Math.cos(angle),o.y+y,o.z+o.s*u*Math.sin(angle))
    m.scale.set(a,b,d)
    m.updateMatrix()
    mesh.setMatrixAt(index,m.matrix)
   })
   o.angle=angle;dirty=true
  }
  if(dirty)mesh.instanceMatrix.needsUpdate=true
 }
 update({x:0,y:0,z:0})
 mesh.computeBoundingSphere()
 mesh.boundingSphere.radius+=1.6
 group.add(mesh)
 return update
}
