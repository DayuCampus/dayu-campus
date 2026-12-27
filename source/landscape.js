import {W,random as R,choose,loc,pos,at,mark,polyMark,lineMark,block,curb,item,box,ell,cyl,beam,face,sign,seg,strip,arc,rounded,pad,shadow,wall,zone} from './world.js'
import {TAU,PI,D,oldCourt,terraceBanks,terraceKnots,ground,clamp,mix,rng,smooth,inside} from './data.js'
const shades=['#709641','#48723a','#769c4b','#648839','#47733e','#658e4d','#91a845','#568347']
const bright=['#92b758','#7aa443','#628937','#61954c','#6f9d4a','#809947','#96b353','#74a545']
const bark=['#7b6448','#604f3b','#84705c','#80654a','#594531']
const pale='#e7dfc9', verge='#94af75',tile='#e6ded1',edge='#c6c5b4'
import {forest,oppositeBank} from './backdrop.js'
export function groundBase(c){
 // 郊野起伏和城镇远景由程序生成，保持校园本身的主轴和河岸轮廓。
 const modern=c.id==='new',cx=modern?-32:0,cz=modern?-202:-90
 const grid=modern?[ -320,-620,250,110,9 ]:[-710,-665,720,550,80]
 const [x0,z0,x1,z1,step]=grid
 if(modern){
  let xs=[-480,-344,-295,-250,-200,-161,-151,-148,-145,-142,-140,-137.7,-134,-126,-120,-70,-30,-28,-26,-24,-22,-20,-18,-16,0,16,18,20,22,24,26,28,30,33,37,41,45,49,90,165,270,330,450]
  let zs=[-675,-340,-302,-294,-287,-280,-269,-258,-246,-235,-224,-213,-202,-191,-180,-169,-158,-147,-134,-96,-40,0,2.4,3.8,5,6.5,8,10,11.8,13,16,19,22,25,28,30,34,42,51,72,112]
  xs=[...new Set(xs.concat(terraceBanks))].sort((a,b)=>a-b)
  zs=[...new Set(zs.concat(terraceKnots))].sort((a,b)=>a-b)
  for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
   face([[xs[i-1],zs[j-1]],[xs[i-1],zs[j]],[xs[i],zs[j]],[xs[i],zs[j-1]]].map(([x,z])=>[x,ground(x,z,c.id)-.049,z]),'#94b867','grass')
  }
  box(0,-4.45,0,1800,1.15,1800,'#819f55','grass')
 }else {
  // 章水沿校园北侧转弯，水面低于两岸。
  const bank=[[-709,-676],[-464,-564],[-284,-538],[-169,-491],[-91,-378],[-65,-336],[-44,-287],[-20,-231],[13,-183],[49,-131],[72,-108],[112,-86],[164,-71],[230,-43],[306,-21],[371,-23],[453,-59],[540,-107],[735,-131]]
  const far=[[-709,-800],[-464,-674],[-284,-671],[-169,-610],[-91,-522],[-65,-494],[-44,-446],[-20,-410],[13,-358],[49,-293],[72,-253],[112,-177],[164,-131],[230,-101],[306,-81],[371,-79],[453,-111],[540,-159],[735,-207]]
  for(let i=1;i<bank.length;i++){
    let a=bank[i-1],b=bank[i],u=far[i-1],v=far[i]
    // 球场低于楼后通道，先在草地剖出场地轮廓，保持四周台阶可见。
    const {west,east,north,south}=oldCourt
    function patch(l,r,t,bottom){
     if(r-l<.001)return
     face([[l,0,t],[l,0,bottom],[r,0,bottom],[r,0,t]],'#a7b97c','grass')
    }
    if(b[0]>west&&a[0]<east){
     face([[a[0],0,a[1]],[a[0],0,north],[b[0],0,north],[b[0],0,b[1]]],'#a7b97c','grass')
     patch(a[0],Math.min(b[0],west),north,760)
     patch(Math.max(a[0],east),b[0],north,760)
     patch(Math.max(a[0],west),Math.min(b[0],east),south,760)
    }else face([[a[0],0,a[1]],[a[0],0,760],[b[0],0,760],[b[0],0,b[1]]],'#a7b97c','grass')
    face([[u[0],0,-1050],[u[0],0,u[1]],[v[0],0,v[1]],[v[0],0,-1050]],'#98ab75','grass')
    for(let [m,n] of [[a,b],[u,v]])seg(m,n,L=>{
      box(0,-1,0,L+.35,2.3,2,'#908974','block')
      box(0,.21,0,L+.3,.3,2.3,'#d2be9b','stone')
    })
  }
  box(0,-1.87,-267,1510,.25,1210,'#6ab9ae','water')
  polyMark(bank.concat(far.slice().reverse()),'#8bcac8',2)
  for(let i=1;i<bank.length;i++){
   let a=bank[i-1],b=bank[i],u=far[i-1],v=far[i]
   for(let j=0;j<24;j++){
    let t=R(.01,.99),z=mix(mix(a[1],b[1],t),mix(u[1],v[1],t),R(.04,.95))
    box(mix(a[0],b[0],t),-1.73,z,R(.4,5),.012,R(.04,.18),choose(['#b7dacf','#97cabc','#ddeddb']),'water',R(-.09,.09))
   }
   let l=Math.hypot(a[0]-b[0],a[1]-b[1])
   for(let j=0;j<l;j+=R(4,9)){
    let t=j/l,x=mix(a[0],b[0],t),z=mix(a[1],b[1],t)
    if(x>-115&&x<199&&z>-313){
     ell(x,-.27,z+1.8,R(1,3),R(.7,1.6),R(.6,1.6),choose(shades),'hedge','bush')
    }
    if(x>-348&&x<408)smallTree(x,mix(u[1],v[1],t)-4,R(4,10))
   }
  }
  let bridge=(x,z,length,wide,ang)=>at(x,z,ang,()=>{
    box(0,.15,0,wide,.9,length,'#bcb7ab','asphalt')
    for(let side of [-1,1]){
     box(side*wide*.49,.98,0,.42,1,length,'#ebdfca')
     box(side*wide*.32,.63,0,.16,.04,length,'#ffefc1','line')
    }
    for(let j=-length/2;j<length/2;j+=15)box(0,-1.4,j,wide*.68,2.6,1.1,'#b4a995','stone')
    mark(0,0,wide,length,'#e9dfcb',3)
  })
  bridge(292,-53,107,14,-.19);bridge(243,-71,83,3,-.18);bridge(-41.58,-372.47,120.24,13.92,-1.017)
  // 校园内树列与建筑材料使用单独的随机序列，避免河岸细分影响庭院里的物件。
  W.rand=rng(1659633351)
  cityBlocks()
 }
 mountains(cx,cz,modern)
 if(modern)forest();else oppositeBank()
}
export function tree(x,z,h=8,style='regular',dy=0) {
 const historic=style==='old',pop=style==='pop',c=h*(historic?.54:pop?.155:R(.28,.4)),tr=h*(historic?.32:pop?.37:.43)
 const [X,Z]=pos(x,z),base=W.oy+dy
 if(!historic&&W.trees.some(t=>Math.hypot(X-t[0],Z-t[1])<Math.min(c,t[2])*1.25))return
 if(W.solid(X,Z,.46))return
 W.trees.push([X,Z,c]);let trunk=choose(bark),r=h*(historic?.055:pop?.016:.024)
 at(x,z,R(0,TAU),()=>{
  let lean=R(-.26,.4)
  beam([0,.05,0],[lean,tr+.35,0],r,trunk,'bark',historic?16:8,r*.62)
  cyl(0,.39,0,r*1.36,.7,trunk,'bark',r)
  block(0,0,r*1.92,r*1.92,h*.55)
  shadow(0,0,c*3.1,c*2.8,.67,.16)
  shadow(0,0,r*7+1.2,r*7+1.2,.94,.17)
  let n=historic?12:pop?5:7
  if(historic)for(let i=0;i<8;i++){
   let a=i*TAU/8
   beam([0,R(.7,1.5),0],[Math.cos(a)*R(1.4,2.9),.15,Math.sin(a)*R(1.4,2.9)],r*.56,trunk,'bark',9,r*.15)
  }
  let mode=choose([0,1,2])
  let cc=choose(shades)
  for(let i=0;i<n+2;i++){
   let a=i*2.4+R(-.13,.13),t=i<n?R(.36,.76):.08
   let u=c*t*Math.cos(a),v=c*t*Math.sin(a)
   let y=h*(i<n?R(.52,.76):.855)
   let w=c*R(.49,.74),height=h*R(.14,.223)
   if(pop){height*=1.5;w*=1.15;y=h*(.48+i*.063)}
   if(i<n){
    let p1=[lean,tr*R(.6,.94),0],p2=[u*.6+lean*.4,tr+(y-tr)*.32,v*.5],p3=[u,y-.24*height,v]
    beam(p1,p2,r*.51,trunk,'bark',6,r*.32)
    beam(p2,p3,r*.33,trunk,'bark',6,.034)
    if(historic){
     let ang=a+.9
     let tip=[p2[0]+Math.cos(ang)*c*.5,p2[1]+h*.22,p2[2]+Math.sin(ang)*c*.54]
     beam(p2,tip,r*.3,trunk,'bark',6,r*.13)
     ell(...tip,w*.72,height*.86,w*.76,choose(shades),'canopy','crown1')
    }
   }
   let tint=i<n?R()<.48?cc:choose(shades):choose(bright)
   ell(u,y,v,w,height,w*R(.76,1.1),tint,'canopy','crown'+(i%3),a)
   if(!pop){
    for(let j=0;j<(historic?7:3);j++){
     let a2=a+R(-2.1,2.1),xx=u+w*.75*Math.cos(a2),zz=v+w*.75*Math.sin(a2)
     let yy=y+height*R(-.6,.86)
     item('leaves','leaves',j===0?tint:choose(bright),loc(xx,yy,zz),[w*.83,height*.95,w*.87],W.a+R(0,5))
    }
   }
  }
 },dy)
}
export function smallTree(x,z,h,dy=0) {
 const [px,pz]=pos(x,z)
 if(inside(W.edge,px,pz)||[[.66,0],[-.66,0],[0,.66],[0,-.66]].some(([dx,dz])=>inside(W.edge,px+dx,pz+dz)))block(x,z,.053*h,.053*h,h)
 let s=R(.27,.45)*h
 cyl(x,dy+.26*h,z,.025*h,h*.55,'#745c44','ground',.012*h,5)
 for(let i=-1;i<=1;i++)ell(x+i*s*.55,dy+h*(i?.58:.72),z+R(-.35,.35)*s,s*.81,h*R(.27,.38),s,choose(shades),'canopy','tiny',i*.7)
}
export function hedge(x,z,w,d,h=.68,dy=0,blocking=false) {
 box(x,dy+h/2+.095,z,w,h,d,choose(['#75943b','#57783a','#6d8d43','#62863f']),'hedge')
 if(blocking)block(x,z,w,d,h)
 if(w*d<50)shadow(x,z,w*1.16+1,d*1.16+1,.7,dy+.165)
}
export function planter(x,z,w,d,r=.65,dy=0,shrubs=true) {
 pad(x,z,w+.38,d+.38,.165+dy,'#e1d9c3','stone',r+.12)
 pad(x,z,w,d,.19+dy,choose(['#9bb95b','#87b15d','#abc968']),'grass',r)
 mark(x,z,w,d,verge,3,r)
 if(shrubs){
  let n=Math.floor((w+d)/3)
  for(let j=0;j<n;j++){
   let xx=x+R(-.43,.43)*w,zz=z+R(-.34,.34)*d
   ell(xx,dy+.46,zz,R(.58,1.2),R(.48,.88),R(.55,1.04),choose(shades),'hedge','crown2')
   shadow(xx,zz,2.7,2.6,.63,dy+.23)
  }
 }
}
export function bench(x,z,angle=0,y=0){
 at(x,z,angle,()=>{
  for(let i of [-1,1]){
   box(.83*i,.34,0,.11,.53,.55,'#394247','metal')
   box(.83*i,.69,-.24,.07,.91,.07,'#3c484c','metal')
  }
  for(let i of [-1,0,1])box(0,.6,i*.175,2.12,.075,.153,'#b67643','wood')
  for(let i=0;i<2;i++)box(0,.89+i*.19,-.24,2.12,.155,.071,'#b67643','wood')
  block(0,0,2.05,.58,1);shadow(0,0,3.34,1.58,.94,.13)
 },y)
}
export function flowerbed(x,z,w,d,col='#dd5353',dy=0){
 hedge(x,z,w,d,.37,dy)
 let n=Math.floor(w*d*5.1+12)
 for(let i=0;i<n;i++)ell(x+R(-.48,.48)*w,.56+dy+R(-.04,.07),z+R(-.48,.48)*d,.136,.133,.129,R()<.75?col:'#ffbca2','flat','tiny')
}
export function lamp(x,z,h=4,style=0,dy=0){
 at(x,z,0,()=>{
  let col=style===2?'#b12e23':style===1?'#4d5756':'#435553'
  cyl(0,h/2,0,.09,h,col,'metal',.056,8)
  cyl(0,.47,0,.175,.75,col,'metal',.116,8)
  cyl(0,h-.18,0,.115,.17,'#b49b61','metal',.085)
  if(style===2){
   ell(0,h+.26,0,.48,.54,.48,'#e62e1d','silk')
   cyl(0,h+.76,0,.19,.09,'#f8c459','light')
   cyl(0,h-.32,0,.13,.12,'#efa74f','brass')
   cyl(0,h-.71,0,.055,.75,'#f5af36')
  }else if(style===1){
    for(let i of [-1,1]){
     beam([0,h-.65,0],[i*.56,h-.25,0],.04,col,'metal')
     cyl(.56*i,h-.19,0,.16,.13,'#997545','brass')
     ell(.56*i,h+.041,0,.241,.249,.241,'#fff2b7','light')
    }
    ell(0,h+.27,0,.297,.312,.297,'#ffedb0','light')
  }else{
    cyl(0,h+.2,0,.204,.68,'#fff1ce','light',.239,8)
    cyl(0,h+.619,0,.35,.22,col,'metal',.045,8)
  }
  W.flares.push([loc(0,h+.18,0),style===1?8.4:6.2])
  block(0,0,.2,.2,h)
 },dy)
}
export function flag(x,z,h=13,full=true,dy=0){
 at(x,z,0,()=>{
  box(0,.23,0,1.18,.42,1.18,'#b1aaa3','stone')
  cyl(0,h/2+.25,0,.095,h,'#d2d7d5','metal',.055,16)
  ell(0,h+.34,0,.12,.12,.12,'#dcb057','brass')
  if(full){
   const side=full==='school',w=side?2.72:3.56
   W.flags.push([loc(0,h+.095-w/3,0),w,w*2/3,W.a+.61,side?'school':'national'])
  }
  block(0,0,.8,.8,h)
 },dy)
}
export function fence(pts,h=1.9,c='#45665f',plinth='#ac7358',dy=0,bar=true){
 for(let i=1;i<pts.length;i++)seg(pts[i-1],pts[i],l=>{
  let n=Math.ceil(l/5.8)
  box(0,dy+.34,0,l,.65,.4,plinth,'brick')
  for(let j=0;j<=n;j++){
   let x=-l/2+j*l/n
   box(x,dy+h/2,0,.44,h+.22,.44,plinth,'brick')
   box(x,dy+h+.195,0,.57,.175,.57,pale,'flat')
  }
  if(bar){
   for(let y of [.76,h-.21])box(0,dy+y,0,l,.056,.082,c,'flat')
   for(let x=-l/2;x<l/2;x+=.285)box(x,dy+.34+h*.5,0,.034,h-.67,.034,c,'flat')
  }else box(0,dy+h*.54,0,l,h,.3,plinth,'block')
  block(0,0,l,.38,h)
 })
}
export function street(pts,w=7,h=.084,dash=false,edgeLines=false){
 strip(pts,w+.56,h-.037,'#dddbc9','stone')
 strip(pts,w,h,'#797c7a','asphalt')
 lineMark(pts,w,'#fcfbef',2)
 for(let i=1;i<pts.length;i++)seg(pts[i-1],pts[i],l=>{
  if(dash)for(let x=1.6;x<l-1;x+=6)box(x-l/2,h+.007,0,2.72,.01,.125,W.data.id==='old'?'#f3dec0':'#f7db72','line')
  if(edgeLines)for(let j of [-1,1])box(0,h+.006,j*(w/2-.256),l,.012,.10,'#faf6e2','line')
 })
}
export function rowTrees(pts,spacing,h,style='regular',dy=0){
 for(let i=1;i<pts.length;i++)seg(pts[i-1],pts[i],l=>{
  let n=Math.floor(l/spacing)
  for(let j=0;j<=n;j++)tree((j-n*.5)*spacing,R(-.25,.25),R(.88,1.14)*h,style,dy)
 })
}
export function parking(x,z,w,d,a=0,dy=0,count=.34,islands=[]){
 at(x,z,a,()=>{
  pad(0,0,w,d,.074,'#85898a','asphalt',2)
  mark(0,0,w,d,'#d0d5cb',2,2)
  let rows=Math.max(1,Math.floor(d/11))
  for(let j=0;j<rows;j++){
   let pz=(j-(rows-1)*.5)*11
   for(let i=-w/2+2;i<w/2-2;i+=2.7){
    if(islands.some(x=>Math.abs(x-i-1.35)<3.964))continue
    pad(i,pz,.093,5.14,.086,'#ebebdf','line')
    if(R()<count&&i<w/2-3)car(i+1.35,pz,R()>.48?0:PI)
   }
  }
 },dy)
}
function car(x,z,a){
 at(x,z,a,()=>{
  let c=choose(['#f3f4ee','#535c62','#202d38','#ececec','#5c7184','#8c4240','#e1e1da'])
  box(0,.685,0,1.83,.74,4.32,c)
  box(0,1.22,-.25,1.63,.57,2.66,'#384954','metal')
  box(0,1.553,-.25,1.67,.11,2.63,c)
  for(let i of [-1,1]){
    box(i*.56,.86,2.174,.46,.18,.03,'#f4eeda','light')
    for(let j of [-1,1])ell(.83*i,.407,j*1.37,.178,.36,.36,'#353839','ground','bush')
  }
  shadow(0,0,3.12,6.52,.96,.112);block(0,0,1.8,4.3,1.65)
 })
}
function mountains(cx,cz,modern){
 let ang=138,rows=modern?[285,345,408,466,546,622,705,810,925,1060,1240,1500]:[468,550,635,730,835,911,1040,1170,1330,1580]
 let grid=[]
 for(let k=0;k<rows.length;k++){
  let row=[]
  for(let j=0;j<ang;j++){
    let a=j/ang*TAU,r=rows[k]+R(-13,13)
    let x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r
    let v=modern?(1-smooth((z-30)/122)*.86):.82
    let h=modern?(-6+Math.min(136,k*28)*v):(-7+Math.min(143,k*34))
    if(!k)h=-18
    else h=h*(.76+.19*Math.cos(a*4.83+k*.36)+.18*Math.sin(a*7.92-k*.65)+.08*Math.cos(a*22+k*.2)+R(-.085,.085))+Math.max(0,k-6)*22
    if(modern&&x>-251&&x<205&&z>-622&&z<96)h=-16
    row.push([x,h,z])
  }grid.push(row)
 }
 for(let k=1;k<grid.length;k++)for(let j=0;j<ang;j++){
  let next=(j+1)%ang,a=grid[k-1][j],b=grid[k-1][next],c=grid[k][next],d=grid[k][j]
  let col=k>6?choose(['#5f837b','#547d77','#658677']):choose(['#698954','#608359','#6d8a53','#537650','#608756'])
  face([a,b,c],col,'grass');face([a,c,d],col,'grass')
  if(k<5)for(let q=0;q<4;q++){
    let u=R(),v=R();let [x,h,z]=a.map((p,i)=>mix(mix(p,b[i],u),mix(d[i],c[i],u),v))
    if(h>0) {
     let rx=R(8,16),ry=R(6,15),rz=R(9,14),col=choose(['#547b45','#5c8040','#577e4f','#638956'])
     if(q%2===0)ell(x,h-ry*.64,z,rx,ry*.95,rz,col,'canopy','grove')
    }
  }
 }
}
function cityBlocks(){
 // 周边以低层街坊表示，不对应具体住户和门牌。
  const district=rng(51087)
 let roof=['#916664','#74848c','#928c7c','#7998a3','#877f7b','#ac9780','#84736a']
 let wallColors=['#e0d4c3','#d0cbc1','#b1b2b2','#ce9e83','#ede7dc','#ccc4b9','#d3c1b3']
 let row=(x,z,a,n,depth=13,high=false,dist=false)=>at(x,z,a,()=>{
  for(let i=0,px=0;i<n;i++){
   let w=R(9,18),d=depth*R(.82,1.15),h=Math.floor(R(2.8,high?10:5.9))*3.1,x=px+w/2,z=R(-1,1)
   px+=w+R(.9,4)
       let rnd=district,pattern=rnd()
    box(x,h/2,z,w,h,d,choose(wallColors),dist?'ground':'cream')
   box(x,h+.16,z,w+.48,.4,d+.4,choose(roof),'slate')
       // 街坊上方的坡瓦、混凝土围边、蓝色遮阳顶和屋顶水箱只作为远景。
    let hut=R()>.33, hutColor=hut?choose(wallColors):null
    if(pattern<.32){
      let A=w*.5+.31,B=d*.5+.297,u=h+.369,v=u+1.77+rnd()*.86
      let shade=['#6e7479','#615953','#765e53','#8a7770','#867468','#7a6861'][Math.floor(rnd()*6)]
      for(let k of [-1,1]){
       face([[x-A,u,z+k*B],[x+A,u,z+k*B],[x+A*.76,v,z],[x-A*.76,v,z]],shade,'slate')
       face([[x+k*A,u,z-B],[x+k*A,u,z+B],[x+k*A*.76,v,z]],shade,'slate')
      }
      if(!dist){
       box(x,v,z,A*1.55,.156,.21,'#796e64')
       if(rnd()<.37)box(x+A*.4,h+1.79,z-B*.481,.694,2.893,.882,'#b6a390','brick')
      }
    }else{
      if(hut){
       let px=x+w*(rnd()-.5)*.42
       box(px,h+.977,z,w*.34,2,d*.436,hutColor,'ground')
       box(px,h+2.014,z,w*.37,.172,d*.47,pattern>.85?'#5489ad':'#928a83','slate')
      }
      if(!dist){
       let rim='#aba59a'
       for(let s of [-1,1]){
         box(x,h+.561,z+s*(d/2-.113),w,.414,.224,rim,'ground')
         box(x+s*(w/2-.102),h+.561,z,.204,.42,d,rim,'ground')
       }
       let u=x-w*.316,v=z+d*.294
       if(pattern>.78){
        for(let s of [-1,1])box(u+s*.836,h+1.274,v,.081,1.94,1.904,'#8d8c7c')
        box(u,h+2.31,v,3.363,.126,2.059,'#507a9b','metal')
       }else if(pattern>.48){
        cyl(u,h+1.334,v,.713,1.694,'#b2b2a9','metal',.713,11)
        for(let j=0;j<3;j++)cyl(u,h+.843+j*.579,v,.742,.062,'#948f83','metal',.742,10)
       }
      }
    }
   for(let side of [-1,1])for(let y=1.99;y<h;y+=3.12){
    box(x+side*(w/2+.05),y,z,.16,1.52,d*.67,'#bbcacb','glass')
    if(!dist)box(x+side*(w/2+.12),y-.819,z,.38,.14,d*.72,'#dad3c5','trim')
   }
   if(dist){
    for(let side of [-1,1])for(let y=2;y<h;y+=3.09)box(x,y,z+side*(d/2+.05),w*.79,1.45,.13,'#b3c4c6','glass')
    continue
   }
   for(let side of [-1,1])for(let y=2;y<h;y+=3.1){
     let z0=z+side*(d/2+.07)
     for(let j=-1;j<=1;j++)box(x+j*w*.3,y,z0,w*.18,1.32,.14,choose(['#d1d3ca','#ddd5c7','#a7acaa']),'glass')
           let trim=R()<.43
      if(pattern>.6&&y>2.1){
       let u=x+(pattern>.84?-1:1)*w*.246
       box(u,y-.905,z0+side*.367,w*.471,.189,1.238,'#c6bca8','ground')
       box(u,y-.475,z0+side*.982,w*.47,.645,.097,'#b1a496','ground')
       for(let a of [-1,1])box(u+a*w*.231,y-.455,z0+side*.457,.088,.729,1.027,'#c9bfb1')
       box(u,y-.051,z0+side*.968,w*.484,.076,.081,'#807a70')
      }else if(trim)box(x,y-.68,z0,w*.85,.258,.76,'#dacfc0','ground')
      if(y<2.1&&pattern>.33){
       let dx=x-w*.258
       box(dx,1.355,z0+.13*side,2.503,2.738,.185,'#747a72','glass')
       box(dx,2.861,z0+.541*side,3.56,.188,1.273,pattern>.82?'#4c85a3':'#9d6a5c')
      }
      if(y>2.1&&pattern<.424&&rnd()>.461){
        let u=x+w*.137
        box(u,y-.518,z0+side*.288,.833,.573,.445,'#d5d2c8')
        box(u,y-.513,z0+side*.517,.466,.385,.049,'#7d8280')
      }
   }
  }
 })
 for(let k=0;k<8;k++)row(-270,133+26*k,.045,37,18,false,k>=2)
 row(-211,-229,-PI/2,22,16,true);row(-172,-116,-PI/2,11,14)
 row(-173,48,-.85,5);row(-299,-352,-.97,13,12,true)
 row(212,60,.25,14);row(223,14,.15,6)
 row(57,-254,-.76,11,14,true);row(190,-160,-.34,18,17,false)
 for(let i=0;i<6;i++){
  row(-125,-456-i*43,-.32,38,18,true,true)
  row(-404+i*28,-376+i*24,-1.54,29,17,false,true)
 }
 for(let i=0;i<50;i++){smallTree(-250+R(-12,12),-290+i*8,R(5,15));smallTree(-184+R(-7,7),-215+i*6,R(7,14))}
 for(let i=0;i<47;i++)smallTree(-196+i*11,110+R(-3,2),R(6,11))
 // 章水对岸的城市道路与邻校。
 strip([[-300,110],[-140,108],[-30,103],[16,95],[185,58],[208,48],[350,30]],13,.05,'#96928b','asphalt')
 for(let n of [0,1,2]){
   let z=-12+20*n
   box(260,7,z,63,14,13,'#e1dfd7','cream')
   for(let i=0;i<4;i++)box(260,2.1+i*3.36,z+6.54,60,1.8,.13,'#c7d1d1','glass')
 }
}
