import {oldHalls} from '../dimensions.js'
// 南排沿用逐楼图的西东顺序。打印室和仓库各有门洞，楼上的办公室、实验室标在外墙对应开间。
export function southPosition(id){
 const {library:l,general:g,lab2:e}=oldHalls
 const service=l.z+l.depth/2
 const f={
  E302:[e.x-6.2,e.H*3-.44,e.z+e.depth/2+.41,-109.2,56.4],
  E303:[e.x+6.2,e.H*3-.44,e.z+e.depth/2+.41,-104,55.5],
  F103:[l.x+2.1,2.21,service+.134,l.x,l.z+10.6],
  F104:[l.x+9.18,2.956,service+.1,l.x+9.18,l.z+10.55],
  F105:[l.x+15.12,2.956,service+.1,l.x+15.12,l.z+10.55],
  F204:[l.x+9.18,4.661,service+.18,l.x+9.93,l.z+16.25],
  F205:[l.x+15.12,4.661,service+.18,l.x+14.74,l.z+16.25],
  G103:[g.x,3.53,g.z+g.depth/2+.19,g.x,g.z+14.86]
 }
 if(!Object.hasOwn(f,id))return null
 const [xx,yy,zz,vx,vz]=f[id]
 return {xx,yy,zz,vx,vz}
}
