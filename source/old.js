import {use,W,random as R,choose,loc,pos,at,mark,polyMark,lineMark,block,curb,item,box,ell,cyl,beam,face,sign,seg,strip,arc,rounded,pad,shadow,wall,zone,floorplan,stair} from './world.js'
import {TAU,PI,D,clamp,mix,rng,inside,trackSite,flagCourt} from './data.js'
import {tree,smallTree,planter,hedge,bench,flowerbed,lamp,flag,fence,street,rowTrees,parking} from './landscape.js'
import {cycleYard,shadeCourt,libraryGarden,sidelines,labGarden} from './oldGarden.js'
import {labI,labII,comprehensive,dorm} from './heritage.js'
import {canteen} from './canteen.js'
import {oldHalls} from './dimensions.js'
import {schoolBlocks} from './school.js'
import {library,utilWing,glass,windowRow,paneDoor,pitched,arch,archWindow,ivory,white,red,brick,blue,tile,gold,roof,iron,footing} from './architecture.js'
import {nameWall,gateStreet,southGate} from './gateDetails.js'
import {stadium,basketball,oldCourts} from './sports.js'
const gray='#a7a699',pave='#e1d5c4'
function eastGate(){
 at(190,-9,PI/2,()=>{
  const c='#ad3b2d',s='#e6ddc9'
  W.part='东大门'
  zone('east',0,0,24,4,13)
  pad(0,7,27,12,.089,'#a38f83','asphalt')
  for(let a of [-1,1])for(let i=0;i<10;i++)seg([-12+i*2.17,3],[-8+i*2.17,11],l=>{
   if(a===1)box(0,.102,0,l,.015,.089,'#f5cb62','line')
  })
  for(let i=0;i<10;i++)seg([-8+i*2.17,3],[-12+i*2.17,11],l=>box(0,.104,0,l,.015,.089,'#f5cb62','line'))
  for(let j of [3,11])box(-.2,.115,j,24,.012,.089,'#f5cb62','line')
  nameWall()
  wall(-6.38,0,2.17,2.21,10.91,c,'brick')
  box(-6.38,12.67,0,2.28,2.14,2.28,c,'brick')
  for(let j of [-.8,.8])for(let i of [-.77,.77])box(-6.38+i,11.37,j,.391,1,.38,c,'brick')
  for(let j of [-.82,.82])box(-6.38+j,14.06,0,.43,.93,1.99,c,'brick')
  ell(-6.38,14.575,0,.646,.646,.646,'#c6c9b8','metal','globe')
  cyl(-6.38,16.05,0,.228,2.39,'#d7d5bf','metal',.01,16)
  wall(8.52,-.88,5.94,5.46,3.33,c,'brick')
  for(let i=0;i<2;i++)at(8.52,-.88,i*PI,()=>glass(0,1.976,2.752,4.71,1.36))
  glass(5.524,1.99,-1.47,3.32,1.39,-PI/2)
  box(8.1,3.54,-.95,7.34,.46,6.78,c,'brick')
  for(let j of [-1,1]){
   box(8.09+j*3.24,3.96,-.86,.817,.67,6.46,c,'brick')
   for(let k=0;k<9;k++){
    let t=k/9,u=(k+1)/9
    face([[8.1+j*t*3.2,3.687,2.474],[8.1+j*u*3.2,3.687,2.474],[8.1+j*u*3.2,3.74+u**3*.719,2.474],[8.1+j*t*3.2,3.74+t**3*.719,2.474]],c,'flat')
   }
  }
  box(5.76,1.785,1.956,.72,3.14,.56,c,'brick')
  sign('江西省大余中学',5.76,1.84,2.246,.46,2.88,'#283939','#f8eace',0,'kai',true)
  for(let s of [-1,1]){
   let x=s*5.4
   for(let k=0;k<6;k++){
    let xx=x-s*k*.28
    box(xx,.93,-.51,.073,1.61,.155,'#87938f','metal')
    if(k<5)for(let v of [-1,1])beam([xx,.91-.64*v,-.51],[xx-s*.28,.91+.64*v,-.51],.035,'#acb4ab','metal',6)
   }
  }
  // 从校内回望城上路，门口左右各有一座低矮的平顶遮棚。
  for(let side of [-1,1])at(side*6.18,-8.69,0,()=>{
   for(let s of [-1,1])for(let t of [-1,1]){
    wall(s*1.714,t*2.317,.092,.097,2.976,'#737970','metal')
    beam([s*1.71,2.57,t*2.32],[s*1.17,2.931,t*2.32],.037,'#afb0ac','metal',5)
   }
   box(0,3,0,4.745,.156,6.259,'#e9e9dc','metal')
   for(let k=-10;k<=10;k++)box(.219*k,3.089,0,.042,.04,6.211,'#cfcfc5','metal')
   for(let k of [-1,1]){
    box(k*2.381,2.914,0,.076,.228,6.316,'#d1d1c9','metal')
    box(0,2.885,k*2.324,4.476,.109,.084,'#999a96','metal')
   }
   box(side*.931,.808,.06,1.077,.099,2.78,'#948676','stone')
   for(let k of [-1,1])box(side*.931,.389,k*1.258,.963,.761,.131,'#777a76')
   block(side*.931,.06,1.077,2.78,.903)
   mark(0,0,4.745,6.259,'#c5c4be',4)
   shadow(0,0,7.61,7.19,.64,.21)
  })
  mark(-8.3,0,8,2.4,'#b05841',5)
  mark(8.35,-.61,6.66,6.4,'#b05841',5)
  shadow(0,0,35,10,.7,.12)
 })
}
export function oldSite(){
 const oldWall='#a68965',grass='#97b363'
 // 东门与主路。北侧一列教学楼和南侧实验区之间留出完整步行道。
 pad(137,-6,142,28,.049,pave,'paving',7)
 pad(139,-10,37,53,.068,'#c6c1b6','paving',9)
 pad(166,-9,66,28,.073,'#888681','asphalt',4)
 gateStreet()
 pad(192,-8,18,20,.082,'#8d867a','paving')
 strip([[201,-42],[199,-48],[191,-49]],10,.075,'#858479','asphalt')
 pad(-5,0,330,24,.044,'#ddd7c8','paving',2)
 pad(-43,39,23,96,.063,'#e2dece','paving')
 pad(35,34,46,70,.058,'#d7d4c3','paving')
 pad(-105,26,75,56,.04,'#d7daca','paving')
 pad(-46.49,-48,77.96,37,.046,'#dfdacb','paving')
 pad(-34.84,-97,100.028,17,.041,pave,'paving')
 pad(-148.616,-75.316,8.135,96,.036,pave,'paving')
 pad(-119,-141.347,51,19.175,.054,pave,'paving',2)
 pad(33,-53,125,38,.045,pave,'paving')
 pad(167,-31,48,27,.048,pave,'stone')
 street([[-79,80],[-79,-118],[-88,-143]],6.18,.074)
 street([[-4,82],[-4,-51.5],[45,-51.5]],6.44,.077)
 street([[-141,56],[-141,73],[-81,74],[-12,69],[49,63],[123,44]],5.5,.07)
 street([[134,0],[150,13],[150,34],[116,47],[112,13]],5.08,.083)
 street([[-84.92,-41],[70,-41],[127,-34],[144,-19]],6.2,.084)
 street([[-151,0],[117,0]],10,.095,true,true)
 street([[117,0],[126,-1.1],[141,.8],[155,-1.5],[164,-9],[191,-9]],6.8,.094)
 for(let x of [171,177,183])pad(x,-9,3.6,.148,.128,'#f5cb6a','line')
 for(let x of [181,165]){
   pad(x,-9.68,3.37,.133,.148,'#f1efe4','line')
   face([[x-2.41,.148,-9.68],[x-1.239,.148,-10.441],[x-1.239,.148,-8.901]],'#f1efe4','paint')
 }
 strip([[151,-6.4],[151,-13.75],[160,-9],[151,-6.4]],.163,.131,'#eeeae0','line')
 for(let i=0;i<7;i++){
  let x=151.558+1.061*i
  strip([[x,-13.369+i*.574],[x,-6.751-i*.281]],.133,.133,'#efece3','line')
 }
 street([[118,-1],[124,-15],[134,-20.7],[148,-20.3],[164,-9]],6.34,.09)
 pad(82,2,50,6,.103,'#797c7a','asphalt')
 for(let x=60;x<105;x+=6)pad(x,0,2.72,.16,.112,'#f8d673','line')
 for(let z of [-9,38,68])pad(-42,z,7.6,16,.119,pave,'paving')
 lineMark([[-42,-57],[-42,87]],6,'#fefff2',2.25)
 for(let k of [-117,-67,-40,29,83])cyl(k,.107,-2.956,.374,.019,'#656361','metal',.374,16)
 lineMark([[145,-10],[193,-9]],12,'#fff9ee',2.11)
 // 田径场与河湾。
 stadium(trackSite.x,trackSite.z,trackSite.angle,false)
 W.part='篮球场'
 // 俯视影像中，西侧场地长边横向，东排顺着通往田径场的方向。
 pad(-116.7,-24.477,63.7,7.406,.069,'#939795','asphalt')
 oldCourts()
 zone('court',-116.55,-83.9,53.1,93.5,.36)
 pad(-120.5,-150.97,31,33.4,.079,'#cfcebb','paving',3)
 for(let i=0;i<4;i++)for(let j=0;j<5;j++){
  let x=-130.242+i*5.712,z=-139.23-j*5.327
  if(i===0&&j>2)continue
  if(i===1&&j>3)continue
  for(let v of [-.82,.82])box(x,.50,z+v,.924,.78,.44,'#adada2','stone')
  box(x,.926,z,1.54,.073,2.74,(i+j)%3?'#5f8e9b':'#abb8b3')
  for(let t of [-.726,.726])box(x+t,.966,z,.024,.009,2.66,'#fbf8ea')
  box(x,.966,z,.024,.008,2.68,'#fcfaf0')
  box(x,1.036,z,1.652,.171,.022,'#d3e3dc')
  box(x,1.125,z,1.65,.014,.026,'#fff7e4')
  block(x,z,1.54,2.79,1.12)
 }
 W.part='道路与绿化'
 street([[-79,-40],[-79,-114],[-89,-142],[-82,-150]],4.86,.083)
 const riverside=[[-108,-275],[-89,-290],[-69,-300],[-13,-212],[25,-147],[53,-115],[75,-100],[110,-82],[166,-65],[197,-53]]
 strip(riverside,6,.068,'#cbb899','paving');lineMark(riverside,5,'#dfddbd',2)
 fence([[-154,-245],[-110,-279],[-89,-295],[-68,-311],[-10,-218],[31,-148],[57,-116],[76,-101],[112,-83],[166,-67],[195,-56]],1.08,'#736d62',oldWall,0,false)
 for(let k=0;k<3;k++)at(6.22-k*4.7,-184.4-k*7.6,-1.038,()=>{
   pad(0,0,9.8,6.32,.075,'#cbb898','paving')
 })
 for(let i=0;i<11;i++){
  let x=45+i*11,z=-117+Math.min(i,3)*6+Math.max(0,i-3)*3.95
  smallTree(x,z+8,R(5,10))
 }
 for(let i=0;i<9;i++)smallTree(-162+i*2,-266+i*11,R(7,12))
 for(let i=0;i<5;i++)bench(2+i*8,-184+i*13,.51)
 rowTrees([[-68,-285],[-19,-216]],13,7.5,'pop')
 rowTrees([[-18,-208],[22,-144],[58,-114],[119,-78],[179,-56]],10.7,9.95)
 for(let j=0;j<5;j++){
  let x=70+j*10
  tree(x,-59-R(0,8),R(10,14))
  planter(x,-60,9.6,18,2.9,0,true)
 }
 rowTrees([[-155,-230],[-132,-176]],9.5,11.6)
 rowTrees([[-118,-139],[-53,-131]],9.5,8.2)
 rowTrees([[106,41],[93,53],[59,54]],12,8.7)
 rowTrees([[-77,-101],[-76,-56]],11,7.4)
 rowTrees([[-142,42],[-84,43]],8.6,7.7)
 rowTrees([[150,-37],[175,-31]],7.4,10.2)
 for(let j=0;j<3;j++)tree(-146+j*7.2,20,6.9)
 for(let j=0;j<4;j++)tree(179-j*5.5,-24-j*.5,8.78)
 for(let j=0;j<10;j++)tree(-152,-117+j*11,10,'regular')
 rowTrees([[-146,-157],[-147,-21]],10,7.1,'pop')
 street([[-122,-156],[-91,-136.4],[-78,-126],[9,-117],[43,-120]],4.7,.071)
 street([[-17,-41],[-17,-79],[-6,-82],[1,-82]],5.2,.079)
 street([[1.337,-82],[1.337,-103],[5,-117],[29,-131]],2.142,.079)
 street([[75,-104],[56,-105],[47,-121],[26,-144]],4.9,.075)
 // 门与两排教学建筑。
 eastGate();southGate();sculpture()
 schoolBlocks();cycleYard()
 labI();labII();comprehensive()
 library()
 // 北侧宿舍错开布置，食堂临河。
 W.part='学生宿舍'
 for(const name of ['dormK','dormL','dormN','dormM'])dorm(oldHalls[name],name)
 canteen()
 pad(-12.52,-68.52,35,40,.058,'#ceccc3','paving')
 for(let [x,z,h] of [[-23,-79,13.8],[-11,-73,12.2],[-5,-78,12.8],[-8.513,-63.24,12.1],[15,-48,12],[40,-49.63,11.25]])tree(x,z,h)
 W.part='附属用房'
 at(162,-49,-.183,()=>{
   wall(0,0,47,9.2,6.9,'#deceb3','cream')
   for(let i=0;i<2;i++)windowRow(45,13,1.9+i*3.36,4.65,1.72,2.23)
   pitched(47,9.2,7.19,1.62,'#837a69')
   floorplan(47,9.2)
 })
 at(166,21,.017,()=>{
  utilWing(0,0,32,8,5,0)
  utilWing(2,16,26,8,3,0)
 })
 shadeCourt();libraryGarden();sidelines()
 W.part='道路与绿化'
 parking(10,71,48,9,.14,0,.29)
 parking(-115,53,43,10,0,0,.25)
 // 香樟、树池、南门前院和路边座椅。
 for(let x of [-137,-130,-121,-99,-91,-85,-66,5,20,38,54,71,87,102,115.9]){
  let z=x===5?11:x<-80?R(9.35,11.18):R(8.64,11.55),a=x===5
  planter(x,z,a?6:3.9,a?4.67:3.56,.32,0,false)
  tree(x,z,a?16.5:x<-80?R(7.68,10.58):R(8.6,12.1),a?'old':'regular')
 }
 for(let [x,z,scale] of [[8.6,9,1.9],[15,12,1.4],[130.8,-23.4,2.44]]){
  ell(x,scale*.53,z,scale*.69,scale*.76,scale*.438,'#a99a80','stone','rock2')
  block(x,z,scale*1.17,scale*.76,1.88)
 }
 for(let [x,z] of [[-66,56],[-64,68],[10,43],[49,46],[62,44],[96,40],[130.67,16.73],[-88,-27],[-84.45,-32.39],[-7,-20],[84,-51],[98,-53],[56,-67],[74,-75],[26,-109],[173,-30],[152,21],[-71.4,-32]]){
   tree(x,z,R(8,14))
 }
 for(let x of [-68,-53,-31,-16]){
   hedge(x,69.5,2.3,15,.67)
   for(let j=0;j<3;j++)tree(x,63+j*5.7,6,'pop')
 }
 for(let x of [-133,-96,-58,-27,5,42,69,94,117,158]){
   lamp(x,6.44,4.57,1)
   if(x<113&&x!==-58)bench(x+6,7.46,PI)
 }
 for(let j=0;j<4;j++)lamp(-83.34,-52.24-j*23.52,6)
 for(let x of [-67,-16,0,34,74,106,162])lamp(x,-36,4.84,0)
 for(let z of [55,67,81])for(let i of [-1,1])lamp(-42+i*(z===81?11.4:5.226),z,4.37,1)
 for(let x of [50,111.26])flowerbed(x,16.6,7,1.38)
 for(let j=0;j<4;j++)planter(121+j*6,32,4.19,6,1.83)
 // 从金球往第一实验楼看，升旗台在主路另一侧的香樟之间。
 W.part='升旗台'
 const {x:fx,z:fz,spacing}=flagCourt
 at(fx,fz,0,()=>{
  zone('flags',0,0,11.75,3.6,15.55)
  pad(0,.45,16,10.8,.105,'#cfc7b9','paving')
  for(let j=0;j<3;j++)box(0,.18+j*.148,0,11.84-j*.54,.149,3.76-j*.55,j===2?'#dbcebc':'#974841','stone')
  block(0,0,11.36,3.51,.56)
  for(const i of [-1,0,1])flag(i*spacing,0,i===0?15.54:13.93,i===0?'national':'school',.544)
  for(let j of [-1,1])flowerbed(6.98*j,.04,1.87,3.62)
  mark(0,0,11.84,3.76,'#be644c',5)
 })
 W.part='道路与绿化'
 for(let k=0;k<4;k++)bench(-62+k*14,-33,PI)
 fence([[-169,-253],[-144,-174],[-151,-109],[-155,6],[-151,45],[-142,65],[-110,90],[-56,87]],1.93,iron,'#b6a38b',0,false)
 fence([[-28,87],[34,78],[119,52],[192,43],[190,5.4]],1.86,iron,'#bf9a78')
 fence([[191,-20],[191,-52]],1.58,iron,'#bd6d45')
 for(let x of [-138,-104,-60,-23,9,56,79,105,161])tree(x,x<35?81.5:73-(x-35)*.25,7.68)
 labGarden()
 // 城上路东门的香樟。枝叶越过墙头，给沿街树灯提供着落。
 W.part='东门行道树'
 const saved=W.rand;W.rand=rng(1923)
 for(let [x,z,h] of [[192.53,-21.71,11.8],[192.52,-15.07,12.66],[189.35,-26.92,10.8],[188.68,-34.19,12.41],[189.5,-41.88,11.35],[189.3,-47.43,11.63],[132.27,13,11.23],[117.17,13.79,10.8]]){
   tree(x,z,h)
 }
 W.rand=saved
 W.seal()
}
function sculpture(){
 at(140,-10,PI/2,()=>{
  W.part='金球雕塑'
  zone('sculpt',0,0,15,15,9)
  shadow(0,0,21,21,.93,.109)
  for(let [y,r,h,c,m] of [[.27,7.25,.439,'#bb8b66','brick'],[.51,7.29,.154,'#dfb395','stone'],[.58,6.64,.096,'#4cabb8','water']])cyl(0,y,0,r,h,c,m,r,68)
  for(let i=0;i<7;i++)cyl(0,.714+i*.134,0,4.54-i*.349,.139,i===6?'#bb9e96':i%2?'#4b5558':'#656a6e','stone',4.498-i*.349,8)
  for(let i=0;i<119;i++){
   let a=i*TAU/119
   ell(Math.sin(a)*6.953,.731,Math.cos(a)*6.953,.33,R(.26,.364),.341,choose(['#6b8537','#9ba548','#627a3a']),'hedge','bush')
   if(i%2===0)ell(Math.sin(a)*6.984,1.008,Math.cos(a)*6.984,.092,.091,.09,'#d9644d','flat','tiny')
  }
  const stops=[[1.527,0,0,.636,.15],[2.5,-.14,.06,.93,.02],[3.39,-1.239,.48,2.278,-.23],[4.09,-1.42,.636,2.368,-.57],[4.671,.93,1.19,1.268,-.54],[5.41,1.62,.41,.78,-.51],[5.91,.86,-.636,.829,-.73],[6.4,-.99,-.49,.71,-.71],[7.31,-.795,.12,.537,-.53],[8.72,.69,.18,.251,-.38],[10.416,3.479,.53,.016,0]]
  let rows=[]
  for(let i=0;i<stops.length-1;i++)for(let s=0;s<9;s++){
   let t=s/9
   let [y,x,z,w,a]=stops[i].map((b,k)=>{
    let a=stops[Math.max(0,i-1)][k],c=stops[i+1][k],d=stops[Math.min(i+2,stops.length-1)][k]
    return b+.5*((c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*(b-c)+d-a)*t*t*t)
   })
   rows.push(Array.from({length:8},(_,i)=>{
    let v=i/7*2-1
    return [x+Math.cos(a)*v*w,y+v*.174*w,z+Math.sin(a)*v*w+(1-v*v)*.65*w]
   }))
  }
  for(let i=1;i<rows.length;i++){
   for(let j=1;j<8;j++)face([rows[i-1][j-1],rows[i-1][j],rows[i][j],rows[i][j-1]],j<=2?'#a6b4b9':'#e2e8e5','metal')
   for(let k of [0,7])beam(rows[i-1][k],rows[i][k],.052,'#cdd3d2','metal',5)
  }
  ell(.07,5.638,.026,1.245,1.245,1.245,'#eec155','brass','globe')
  for(let i=0;i<32;i++){
    let a=TAU*i/32
    cyl(Math.cos(a)*5.88,.705,Math.sin(a)*5.88,.052,.232,iron,'metal',.044,7)
  }
  curb(0,0,7.45,.91)
  mark(0,0,14.53,14.53,'#50a7aa',4,7.24)
 })
}
