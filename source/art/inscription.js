import {ShapeUtils,Vector2} from 'three'
import {face,W} from '../world.js'
import {outlines} from './letters.js'

// 同一笔迹落在倾斜的老校门花岗石与黄龙校门的砖墙上。字面、金边和厚度分别建模。
export function inscription(x,y,z,w,h,depth,slope=0,writing=outlines,paint=null){
 if(!W.render)return
 for(const group of writing){
  const rings=group.map(ring=>ring.map(([u,v])=>new Vector2(u*w/10000,v*h/1000)))
  const triangles=ShapeUtils.triangulateShape(rings[0],rings.slice(1))
  const points=rings.flat(), point=(p,d)=>[x+p.x,y+p.y+slope*d,z-p.y*slope+d]
  for(const tri of triangles)face(tri.map(i=>point(points[i],depth)),paint?.[0]||'#f4c367',paint?'flat':'brass')
  for(const ring of rings)for(let i=0;i<ring.length;i++){
   const p=ring[i],q=ring[(i+1)%ring.length]
   const edge=(a,b,c,m)=>face([point(p,a),point(q,a),point(q,b),point(p,b)],c,m)
   edge(0,depth*.8,paint?.[1]||'#805122',paint?'flat':'brass')
   edge(depth*.8,depth,paint?.[2]||'#ffe59a',paint?'flat':'brass')
  }
 }
}
