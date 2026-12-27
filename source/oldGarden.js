import {W,random as R,choose,pos,loc,at,mark,lineMark,block,curb,item,box,ell,cyl,beam,face,sign,seg,strip,arc,pad,shadow,wall,zone,stair} from './world.js'
import {TAU,PI,D,rng} from './data.js'
import {tree,smallTree,planter,hedge,bench,flowerbed,lamp,rowTrees} from './landscape.js'
import {pavilion} from './dimensions.js'
import {repeat} from './interior.js'
const iron='#5d6667',field='#a6ac6d',wood='#79533e',bark='#70523c',terracotta='#ba6957',slate='#545d62',pale='#ede8d7',red='#a4392d'
function ancient(x,z,lean,h,thick=.78,well=true){
 // 老樟树的树干带白灰、外露树根和向外倾斜的粗枝。树冠沿四周分叉而非竖直排列。
 const seed=rng(Math.round((x+200)*121+(z+50)*17))
 const base=[x,.16,z],low=[x+lean*.236,1.59,z+.163],trunk=[x+lean*1.357,h*.261,z-.336]
 let paint='#e4e1d1',color=choose(['#634633','#835b3c','#6b5340'])
 beam(base,low,thick*1.16,paint,'bark',14,thick*.94)
 beam([low[0],low[1]-.145,low[2]],trunk,thick*.965,color,'bark',14,thick*.821)
 ell(...trunk,.91*thick,1.143*thick,.88*thick,color,'bark')
 for(let j=0;j<11;j++){
  let a=j*2.398+.166
  beam([x+.148*lean,well?1.136:.879,z+.1],[x+Math.cos(a)*(1.12+.8*seed()),.205,z+Math.sin(a)*1.621],thick*(well?.53:.419),paint,'bark',8,.081)
 }
 for(let j=0;j<9;j++){
  let a=j*2.404+.5*seed(),u=Math.cos(a),v=Math.sin(a)
  let d=h*(.298+.265*seed())
  let branch=[trunk[0]+u*.334*d,h*(.317+.13*seed()),z+v*d*.306]
  let high=[trunk[0]+u*.752*d,h*(.518+.231*seed()),z+v*d*.681]
  let leaf=[trunk[0]+u*d,h*(.581+.288*seed()),z+v*d]
  const bend=p=>{let d=p[2]-z;if(d>0)p[2]=z+3.54*Math.tanh(d/4.8);return p}
  bend(high);bend(leaf)
  beam(trunk,branch,thick*.633,color,'bark',9,thick*.431)
  beam(branch,high,thick*.432,bark,'bark',9,thick*.236)
  beam(high,leaf,thick*.236,color,'bark',7,.054)
  ell(...branch,thick*.445,thick*.523,thick*.488,bark,'bark')
  let end=[high[0]+3.01*v,high[1]+h*.158,high[2]-2.667*u]
  bend(end)
  beam(branch,end,thick*.248,bark,'bark',8,.075)
  for(let [k,p] of [leaf,high,end].entries()){
   let c=choose(['#6b8b38','#698745','#4e733d','#547538','#658b3a','#799446'])
   let size=h*(.153+.062*seed())
   ell(...p,size*1.26,size*.899,size*1.163,c,'canopy','crown'+(j%3),a)
   for(let q=0;q<4;q++){
     let m=a+q*1.51
     item('plane','leaves',choose(['#64832d','#638b39','#62833c','#88a649']),[p[0]+Math.cos(m)*size,p[1]-.54*size,p[2]+Math.sin(m)*size],[size*1.51,size*1.44,1],-m+PI/2)
   }
  }
 }
 ell(trunk[0],h*.81,trunk[2],h*.317,h*.203,h*.302,'#638b39','canopy','crown2')
 W.trees.push([x,z,h*.498])
 if(well){
 cyl(x,.213,z,2.236,.325,'#caa589','stone',2.285,42)
 cyl(x,.374,z,2.081,.064,'#85865b','grass',2.065,42)
 }
 curb(x+lean*.22,z+.073,thick*1.29,4.87)
 shadow(x,z,8.55,7.463,.893,.379)
 mark(x,z,4.348,4.348,'#8caa6b',3,2.15)
}
function rock(x,z,w,h,d,txt='',a=0){
 at(x,z,a,()=>{
   ell(0,h*.482,0,w*.563,h*.663,d*.54,choose(['#928675','#b0a98b','#beb094','#99896f']),'stone','rock2')
   if(txt){
     let u=d*.476
     box(0,h*.527,u,.508,Math.min(h*.87,2.143),.205,'#c7b196','stone')
     sign(txt,0,h*.531,u+.107,.436,Math.min(1.998,h*.846),red,'',0,'kai',true)
   }
   block(0,0,w*.954,d*.971,h+.127)
   shadow(0,0,w*1.985,d*2.48,.868,.202)
 })
}
export function shadeCourt(){
 W.part='丽泽楼北 · 香樟庭院'
 pad(-38,-30.46,53.2,17.681,.117,'#d9cfbe','paving',1.24)
 for(let [x,w] of [[-55.424,17.52],[-28.57,19.963]]){
   pad(x,-30.513,w+.441,14.698,.141,'#bbb5a3','stone',1.49)
   box(x,.087,-30.513,w,.149,14.235,'#ece8db','pebble')
 }
 pad(-42.168,-30.79,7.198,18.243,.148,'#b0a99a','stone')
 lineMark([[-42.131,-21.96],[-42.144,-43.445]],5.221,'#f7f5e9',2.4)
 ancient(-34.956,-28.69,.914,16.5,.768)
 ancient(-54.36,-29.14,-1.154,17.638,.822)
 zone('tree',-34.94,-27.9,25.66,11.224,14.17)
 rock(-30.57,-34.576,3.166,2.071,1.871)
 rock(-38.166,-26.391,1.773,.568,.879)
 rock(-48.343,-28.268,1.833,.812,.986)
 rock(-50.354,-34.265,3.548,2.415,1.483,'饮水思源',.8)
 rock(-60.283,-32.915,2.177,1.678,1.564)
 rock(-33.348,-31.345,1.321,.668,.857)
 rock(-24.753,-33.692,1.621,.939,.855)
 for(let [x,z] of [[-23.65,-26.16],[-49.193,-36.317],[-59.12,-36.39],[-35.51,-36.166],[-65.86,-28.4]]){
   cyl(x,.197,z,1.466,.264,'#bc9b82','stone',1.528,18)
   cyl(x,.344,z,1.375,.06,'#849e62','grass',1.349,18)
   tree(x,z,R(5.7,10.6))
 }
 hedge(-30.95,-37.31,13.319,1.442,.58)
 hedge(-55.943,-37.62,12.632,1.031,.611)
 for(let u of [-62.513,-25.755]){
  box(u,1.061,-23.026,3.649,1.163,.139,'#eae4d7')
  sign('博 学　审 问　慎 思　明 辨　笃 行',u,1.118,-23.106,3.53,.388,'#72593e','',PI,'kai')
  for(let k of [-1,1])wall(u+k*1.643,-23.048,.111,.111,1.724,wood)
  block(u,-23.048,3.629,.212,1.736)
 }
}
function gardenRoof(){
 const count=6
 for(let k=0;k<count;k++){
   let a=k*TAU/count,b=(k+1)*TAU/count
   const p=(a,d,y)=>[Math.cos(a)*d,y,Math.sin(a)*d]
   let prev=null
   for(let i=0;i<=8;i++){
    let t=i/8,d=.012+3.657*t,h=3.44+1.69*(1-t)**2.12
    let row=[]
    for(let j=0;j<=12;j++){
     let u=j/12,r=2*Math.abs(u-.5)
     row.push([d*((1-u)*Math.cos(a)+u*Math.cos(b)),h+.963*(r*t)**3.52,d*((1-u)*Math.sin(a)+u*Math.sin(b))])
    }
    if(prev)for(let j=1;j<=12;j++){
      face([prev[j-1],row[j-1],row[j],prev[j]],j%2?'#c74337':'#c95740')
      if(j<12)beam(prev[j],row[j],.047,'#df6455','flat',6)
    }
    if(prev)beam(prev[0],row[0],.098,'#b02d30')
    if(i===8)for(let j=0;j<12;j++){
      beam(row[j],row[j+1],.074,'#a72824')
      if(j)beam(row[j],[row[j][0]*1.035,row[j][1]-.028,row[j][2]*1.035],.069,'#d45343','flat',7)
    }
    prev=row
   }
   let [x,y,z]=p(a,2.63,0)
   cyl(x,1.844,z,.144,3.184,'#ad3432','flat',.134,14)
   cyl(x,.395,z,.194,.418,'#b1987f','stone',.185,10)
   block(x,z,.322,.323,3.659)
   for(let [y,w,h,c] of [[2.85,.172,.117,'#cc9a5b'],[3.114,.166,.434,'#273669'],[3.385,.192,.106,'#148083']])cyl(x,y,z,w,h,c)
   const ca=(a+b)/2
   at(0,0,PI*.5-ca,()=>{
    const z=2.277
    box(0,3.451,z,2.737,.157,.255,'#1e3e76')
    box(0,3.134,z,2.403,.538,.137,'#823736')
    for(let s of [-1,1]){
     box(0,3.134+s*.269,z,2.52,.105,.184,'#30517f')
     box(0,3.134+s*.223,z+.086,2.421,.022,.034,'#dbaf76')
     box(s*1.123,3.134,z+.096,.037,.437,.027,'#d6b36d')
     box(s*1.026,3.134,z+.097,.067,.421,.052,'#b17052')
     beam([s*1.238,2.635,z],[s*.847,2.879,z],.052,'#197575','flat',7)
    }
    // 蓝地彩梁和金色花饰。题字在参考画面上过小，保留装饰位置。
    for(let i=-1;i<=1;i++){
      const c=i*.567
      box(c,3.137,z+.078,.371,.272,.032,k%2?'#235d76':'#8b2d32')
      for(let n=0;n<5;n++){
       const angle=n*TAU/5
       ell(c+.073*Math.sin(angle),3.138+.073*Math.cos(angle),z+.106,.054,.047,.017,'#efd59c')
      }
      ell(c,3.135,z+.119,.044,.048,.023,'#e3a650')
    }
    for(let n=-5;n<=5;n++)box(n*.202,2.867,z+.108,.083,.041,.021,n%2?'#e8b677':'#4f9c99')
    beam([0,3.425,.1],[0,3.382,3.192],.078,'#8b3428','flat',7)
   })
   beam(p(a,2.5,3.44),p(a,3.554,4.17),.093,'#233957','flat')
   beam(p(a,3.536,4.187),p(a,3.74,4.628),.086,'#c7423a','flat',7,.04)
   if(k!==2&&k!==5){
    beam(p(a,2.628,.669),p(b,2.628,.669),.207,'#9c412e','wood',5)
    let x0=p(a,2.631,0),x1=p(b,2.631,0)
    seg([x0[0],x0[2]],[x1[0],x1[2]],l=>block(0,0,l,.423,.833))
   }
 }
 cyl(0,5.206,0,.172,.425,'#9a3730','flat',.081,10)
 ell(0,5.397,0,.106,.114,.106,'#c45942')
}
function pool(x,z){
 at(x,z,0,()=>{
  const edge=(t,rad,y)=>{let r=rad*(1+.098*Math.sin(5*t));return [Math.cos(t)*r,y,Math.sin(t)*r*.79]}
  for(let i=0;i<50;i++){
   let a=i*TAU/50,b=(i+1)*TAU/50
   face([edge(a,3.504,.147),edge(a,3.504,.657),edge(b,3.504,.657),edge(b,3.504,.147)],'#898b8a')
   face([edge(a,3.504,.655),edge(a,3.18,.655),edge(b,3.18,.655),edge(b,3.504,.655)],pale)
   face([edge(a,3.18,.657),edge(a,3.18,.482),edge(b,3.18,.482),edge(b,3.18,.657)],'#6f8789')
   face([[0,.486,0],edge(a,3.19,.486),edge(b,3.19,.486)],'#5f9da4','water')
  }
  for(let i=0;i<8;i++){
   let a=TAU*i/8,r=R(.26,1.75),h=R(1.031,2.371)
   ell(Math.cos(a)*r,h*.513+.35,Math.sin(a)*r*.794,.683,h*.637,.505,choose(['#665249','#64574b','#826957']),'stone','rock2',a)
  }
  block(0,0,6.735,5.46,2.92)
  mark(0,0,6.939,5.494,'#82a8a7',3,2.714)
 })
}
export function libraryGarden(){
 W.part='图书馆庭院'
 // 航拍可见挑檐下的门廊、门前水池及东侧林间小亭，保留中轴的连续步行空间。
 const {x,z}=pavilion
 pad(-42.4,49.56,54.8,19.33,.083,'#d7d4c7','stone',2.41)
 pad(-42.4,63.22,7.71,40.24,.118,'#ddd7cc','paving')
 pool(-49.48,48.82)
 planter(x+1.84,z-3.25,10.62,9.46,3.18,0,false)
 at(x,z,-PI/6,()=>{
   cyl(0,.157,0,3.401,.277,'#cbbb9f','stone',3.252,6)
   gardenRoof()
   zone('pav',0,0,6.197,6.19,4.63)
   mark(0,0,5.195,5.195,'#b95846',4,2.18)
 })
 for(let [u,v] of [[-28.86,46.12],[-18.43,45.41],[-19.3,51.37]]){
   tree(u,v,R(9.15,13.3))
 }
 for(let u of [-57.332,-26.824]){
   flowerbed(u,10.72,6.85,1.116)
   hedge(u,11.69,6.68,.834,.693)
 }
 for(let u of [-63.1,-55.4,-29.7,-21.6])tree(u,11.3,9.7)
 rock(-16.2,47.8,3.129,2.843,1.472,'立德树人',-.867)
 box(-16.2,.388,47.8,3.725,.695,2.112,'#9a6554','block',-.867)
 // 图书馆门前的卵石空地、石桌和相邻的樟树树池。
 pad(-56.94,58.32,18.7,11.01,.131,'#aea08f','pebble',2.26)
 ancient(-59.54,52.12,-1.024,13.4,.576,false)
 ancient(-56.97,51.84,.71,14.5,.528,false)
 ancient(-52.26,54.19,.914,15.34,.63,false)
 for(let [u,v,r] of [[-58.24,51.43,3.48],[-52.256,54.188,2.163]]){
  cyl(u,.292,v,r,.41,'#aaa59b','stone',r,36)
  cyl(u,.501,v,r+.037,.089,'#cbc9bd','stone',r+.06,36)
  cyl(u,.552,v,r-.163,.047,'#899461','grass',r-.163,36)
  curb(u,v,r-.06,.53)
 }
 for(let [u,v]of [[-55.5,56.9],[-28.9,54.1]]){
  box(u,.512,v,.392,.742,.429,'#aba9a6','stone')
  box(u,.927,v,1.548,.11,1.13,'#b9b8b3','stone')
  block(u,v,1.38,1.38,1.08)
  for(let n=0;n<4;n++){
   const tx=u+Math.cos(n*1.57+.36)*1.26,tz=v+Math.sin(n*1.57+.36)*1.26
   if(n===2){
    cyl(tx,.365,tz,.167,.445,'#a3a7a4','stone',.137,9)
    cyl(tx,.59,tz,.202,.069,'#bdbfbb','stone',.197,12)
   }else{
    box(tx,.356,tz,.291,.445,.322,'#8f928e','stone')
    box(tx,.571,tz,.346,.059,.372,'#aaa8a5','stone')
   }
   block(tx,tz,.4,.4,.642)
  }
 }
}
function ring(x,y,z,r){
 for(let i=0;i<10;i++){
  let a=i*TAU/10,b=a+TAU/10
  beam([x+r*Math.cos(a),y+r*Math.sin(a),z],[x+r*Math.cos(b),y+r*Math.sin(b),z],.023,'#414846','metal',5)
 }
}
function bicycle(x,z,k){
 let tone=['#548082','#98846e','#52677b','#aa5244','#548494'][k%5],iron='#47494a'
 ring(x-.503,.428,z,.321);ring(x+.503,.428,z,.321)
 for(let u of [-1,1])for(let v of [-1,1])beam([x+u*.496-.199,.428+v*.216,z],[x+u*.496+.199,.428-v*.216,z],.008,'#a3aaa9','metal',5)
 for(let [i,j] of [[[-.51,.428],[-.17,.921]],[[-.17,.921],[.016,.438]],[[.016,.438],[-.501,.429]],[[.016,.438],[.4,.947]],[[.4,.947],[-.139,.894]],[[.506,.428],[.374,1.126]]])beam([x+i[0],i[1],z],[x+j[0],j[1],z],.027,tone,'metal',6)
 box(x-.17,.979,z,.243,.074,.14,iron)
 box(x+.413,1.11,z,.089,.044,.418,iron)
 if(k%2===0)box(x+.613,.926,z,.31,.211,.29,'#8c938e','metal')
}
export function cycleYard(){
 W.part='萤竹楼、梅国楼北 · 自行车场'
 const blocks=W.buildings.filter(b=>b.group==='east')
 const openings=blocks.flatMap(b=>b.stairs.filter(s=>s.rear).map(s=>s.x-1.06))
 const trees=[11,19.4,27.8,36.2,44.6,53,61.4,76.1,83.5,96.6,104,110.6,123.3]
 W.cycleYard={openings,trees}
 // 铺到车道边缘，东端随道路收窄，保留东西向步行道。
 const edge=x=>Math.max(-37.97,-37.97+(x-70)*7/57)
 for(let [a,b] of [[1.24,70],[70,128.4]]){
  const v=a===70?-18.96:-20.16
  const poly=[[a,v],[a,edge(a)],[b,edge(b)],[b,v]]
  face(poly.map(([x,z])=>[x,.098,z]),'#b5b7b6','block')
  lineMark([[(a+b)/2,v],[(a+b)/2,(edge(a)+edge(b))/2]],b-a,'#c6c6c2',1.2)
  seg([a,edge(a)],[b,edge(b)],l=>box(0,.11,0,l,.048,.19,'#c1c1b9','stone'))
 }
 for(const x of trees){
   const z=x>77?-30.93+(x-77)*.052:-31.5
   tree(x,z,x<70?8.6:9.7)
   for(let k=0;k<4;k++)at(x,z,k*PI/2,()=>{
     box(0,.19,1.114,2.427,.196,.221,'#aaa9a1','stone')
     box(0,.301,1.087,2.397,.082,.24,'#d2d0c8','stone')
   })
   pad(x,z,1.957,1.957,.157,'#827664','stone')
   block(x,z,2.407,2.407,.364)
   mark(x,z,2.387,2.387,'#adb68a',3,.3)
 }
 // 自行车在车架内斜放，背门到道路的整条带状空间都留空。
 for(const [j,z] of [-23.89,-34.96].entries()){
  for(let i=0;i<29;i++){
   const x=4.1+i*4.23
   if(edge(x)>z-1.39||openings.some(u=>Math.abs(x-u)<4.2)||i%9===8)continue
   if(j===1&&Math.abs(x-34)<3)continue
   const side=j===0?1:-1
   const v=z+.761*side
   for(const y of [.31,.58])box(x,y,v,3.801,.044,.05,'#7d8585','metal')
   for(let k of [-1,1])box(x+1.826*k,.367,v,.059,.546,.068,'#5f6968','metal')
   repeat('楼后单车'+(i%4)+'-'+j,x,.031,z,()=>{
     for(let n=0;n<(i%4===0?3:5);n++)at((n-2)*.792,0,(j===0?-1.28:1.34)+.071*((i+n)%3),()=>bicycle(0,0,i%4+n))
   })
   block(x,z,3.929,1.94,1.163)
   shadow(x,z,4.22,2.26,.63,.115)
   mark(x,z,3.86,1.8,'#969f9f',2.92,.17)
  }
 }
}
function racks(x,z,n,wide,blue=true){
 let w=n*4.211
 at(x,z,0,()=>{
  for(let j=0;j<=n;j++){
   let u=-w*.5+4.211*j
   for(let k of [-1,1])wall(u,k*wide*.403,.09,.096,2.644,iron,'metal')
  }
  for(let s of [-1,1]){
   let c=blue?'#6795b6':'#a4acac',d=wide/2
   face([[-w/2,3.027,0],[w/2,3.027,0],[w/2,2.647,s*d],[-w/2,2.647,s*d]],c)
   for(let i=0;i<=n;i++)beam([i*4.211-w/2,3.028,0],[i*4.211-w/2,2.651,s*d],.066,'#70899c','metal',6)
   box(0,2.632,s*d,w,.131,.142,'#638192','metal')
  }
  pad(0,0,w,wide,.139,'#b4ada1','stone')
  mark(0,0,w,wide,blue?'#80a2b7':'#989b97',4,.419)
 })
 // 车架在地面视角下按组显示。
 for(let j=0;j<n;j++)for(let s of [-1,1]){
   let q=x-w/2+j*4.211+2.106,u=z+s*1.191
   repeat('自行车组'+(j%3),q,.068,u,()=>{
    for(let i=0;i<5;i++)at((i-2)*.791,0,1.23+(i%2)*.17,()=>bicycle(0,0,j+i))
   })
   block(q,u,3.938,1.894,1.211)
 }
}
export function sidelines(){
 W.part='自行车棚'
 racks(-110.211,74.131,12,5.241)
 racks(-110.214,80.512,12,5.243)
 racks(52.694,58.747,8,4.924)
 racks(151.323,-36.966,7,5.412,false)
 zone('bikes',-109.821,76.92,51.6,11.152,3.23)
 W.part='球场看台与老城墙'
 for(let i=0;i<7;i++){
  let z=-53.8-i*10.385
  tree(-82.699,z,8.632)
  planter(-82.699,z,2.237,2.47,.511)
 }
 for(let i=0;i<4;i++){
  let x=-86.74+i*1.49
  wall(x,-120.387,1.838,4.874,5.422+i*.24,'#826d58','block')
  box(x,5.429+i*.24,-120.389,1.598,.139,4.958,'#67695a')
  for(let k=0;k<6;k++)ell(x+R(-.891,.867),5.092+i*.243+R(-1.75,.411),-117.94,.473,R(.694,1.179),.331,choose(['#64783a','#788948','#91a15a']),'hedge','bush')
 }
 for(let [x,z] of [[-146.284,-107.264],[-147.269,-81.351],[-119.957,-26.03]])bench(x,z,PI)
 // 航拍 00′54″ 至 00′56″，球场西侧长条形浅红色附房，前沿有低矮花池。
 W.part='篮球场西附房'
 at(-149.27,-46.148,PI/2,()=>{
  const w=27.619,c='#d99b90'
  floorWest()
  function floorWest(){
   wall(0,0,w,5.279,3.226,c,'cream')
   mark(0,0,w,5.279,'#c68d80',4,.114)
   box(0,3.295,0,w+.281,.232,5.653,'#e4b4a8','cream')
   box(0,3.439,0,w-.315,.067,5.063,'#b6aca7','stone')
   box(0,3.805,.297,w-6.1,.713,1.371,'#ba9b8b','cream')
   box(0,4.263,.291,w-5.884,.224,1.693,'#ddd7ce','stone')
   for(let s of [-1,1]){
    wall(s*11.836,3.396,3.047,1.885,3.071,c,'cream')
    box(s*11.836,3.162,3.563,3.501,.229,2.036,'#f3d2bd')
    box(s*11.836,1.344,4.361,1.518,2.647,.074,'#744e45','wood')
    box(s*11.836,1.379,4.42,.056,2.681,.044,'#bda998')
   }
   for(let i=-5;i<=5;i++){
    box(i*1.681,2.218,2.672,1.145,.565,.084,'#624e47','glass')
    box(i*1.681,2.211,2.754,.038,.566,.045,'#dca497')
   }
   wall(0,3.635,19.612,1.711,.312,'#bf8670')
   hedge(0,3.615,19.312,1.397,.828,.19)
  }
 })
 W.part='球场旁乒乓区'
 pad(-116.391,-134.416,29.865,8.486,.11,'#af6d61','sport')
 for(let i=0;i<22;i++)for(let j=0;j<6;j++)if((i+j)%2===0)pad(-130.641+i*1.338,-137.638+j*1.291,1.335,1.289,.123,'#e9dfcb','paving')
}


export function labGarden(){
 W.part='光华楼前小花园'
 // 主路南侧的树列下有分段绿带。中央留出第二实验楼入口。
 planter(-128.73,10.784,27.215,6.887,2.341,0,false)
 planter(-94.125,10.817,16.729,6.84,2.213,0,false)
 for(const [x,z,scale] of [[-118.732,9.296,2.294],[-120.07,9.712,.984],[-96.945,10.213,1.647]]){
  rock(x,z,scale*1.147,scale,scale*.743)
 }
 for(const [x,z,h] of [[-139.469,11.127,1.315],[-134.247,9.42,.972],[-127.739,9.069,1.335],[-125.033,11.761,.715],[-123.479,11.543,.746],[-122.627,12.793,.796],[-116.467,11.181,1.175],[-97.685,12.492,1.182],[-94.368,9.45,.836],[-88.46,11.19,1.183]]){
  ell(x,.586,z,h*1.313,h*.81,h,'#688040','hedge','crown2',h*.72)
  shadow(x,z,h*3.26,h*2.88,.67,.218)
  block(x,z,1.61*h,h*1.283,h)
 }
 // 篮球场东侧浓密的老树与阶梯。
 for(let [x,z,h] of [[-84.427,-42.865,13.928],[-87.389,-24.374,14.812],[-83.963,-34.261,14.557],[-83.675,-50.427,11.623],[-147.147,-27.104,11.97]]){
  tree(x,z,h)
  cyl(x,.197,z,.962,.191,'#bbb3a2','stone',1.04,14)
  cyl(x,.304,z,.911,.042,'#889457','grass',.911,14)
 }
}
