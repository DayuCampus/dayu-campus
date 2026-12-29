import {W,at,seg,box,beam,face,block,rounded,sign,shadow} from './world.js'
import {oldWalls} from './data.js'

// 梅国楼后，车棚对面的墙角。由左墙起沿右墙排两只勾臂箱和一只小桶。
// 三只共用靠墙的后沿。按指认的墙段和参考外形估算箱体尺寸。
export function riverBins(){
 seg(oldWalls.bank[5],oldWalls.bank[6],length=>{
  W.part='梅国楼后 · 临河垃圾箱'
  const start=-length/2+.44,back=.65
  at(start+1.04,back+.64,0,skipBin)
  at(start+3.23,back+.64,0,skipBin)
  at(start+4.69,back+.37,0,wheelieBin)
 })
}

function wheel(x,z,r){
 const s=Math.sign(x)
 shadow(x,z,.31,.4,.95,.006)
 beam([x-.042,r,z],[x+.042,r,z],r,'#232b29','flat',12)
 beam([x+s*.042,r,z],[x+s*.05,r,z],r*.52,'#aab5a9','metal',10)
 beam([x+s*.05,r,z],[x+s*.056,r,z],r*.19,'#3e554c','metal',8)
}

function skipBin(){
 const paint='#079266',rim='#087350',lip='#21aa7e',dark='#064936'
 block(0,0,2.08,1.28,1.39)
 shadow(0,0,3.04,1.94,.88,.012)
 const profile=[[-.62,.22],[-.62,.93],[-.14,1.37],[.14,1.37],[.62,.93],[.62,.22]]
 const end=x=>profile.map(([z,y])=>[x,y,z]),a=end(-1.01),b=end(1.01)
 face(a.slice().reverse(),rim);face(b,rim)
 for(let i=0;i<a.length;i++){
  const j=(i+1)%a.length
  face([a[i],a[j],b[j],b[i]],paint)
 }
 for(const s of [-1,1]){
  for(const z of [-.465,.465]){
   wheel(s*.897,z,.099)
   box(s*.897,.21,z,.131,.104,.158,dark,'metal')
   box(s*.946,.147,z,.013,.117,.089,rim,'metal')
  }
  box(s*.997,.579,0,.083,.685,1.274,rim)
  box(s*.997,.603,0,.088,.488,.93,paint)
  box(s*.997,.69,0,.093,.069,1.214,rim)
  for(const z of [-.57,.57])box(s*.995,.59,z,.087,.696,.085,paint)
 }
 box(0,.258,0,2.08,.099,1.28,rim)
 box(0,.929,0,2.08,.055,1.28,lip)
 for(const x of [-.997,.997])for(const y of [.254,.863])beam([x,y,.638],[x,y,.65],.016,'#85ad94','metal',6)
 box(0,1.374,0,2.053,.03,.29,rim)
 for(const y of [.409,.776])box(0,y,.625,1.829,.04,.029,rim)
 for(const s of [-1,1])box(.901*s,.594,.625,.038,.354,.029,rim)
 sign('大余中学欢迎您',0,.595,.63,1.485,.188,'#f3fff6','',0,'avenue')

 // 倾斜的投放口及压边、铰链和提手，按斜面的进深排布。
 const lid=(x,t,h=0)=>[x,.93+.44*t+.737*h,.62-.48*t+.676*h]
 const plate=(w,t,b,h,c)=>face([lid(-w,t,h),lid(w,t,h),lid(w,b,h),lid(-w,b,h)],c)
 plate(.622,.071,.953,.006,dark)
 plate(.602,.1,.935,.014,lip)
 plate(.58,.146,.904,.02,'#0b986e')
 beam(lid(-.527,.154,.026),lid(.527,.154,.026),.012,rim,'metal')
 for(const s of [-1,1]){
  beam(lid(s*.527,.154,.026),lid(s*.527,.842,.026),.011,lip)
  beam(lid(s*.514,.947,.024),lid(s*.302,.947,.024),.023,rim,'metal')
  beam(lid(s*.083,.239,.02),lid(s*.083,.239,.077),.012,dark,'metal')
  // 盖板两边的禁投火种标志。
  const point=(x,y)=>lid(.811*s+x,.52+y/.651,.006)
  const line=(x,y,u,v)=>beam(point(x,y),point(u,v),.007,'#eefff5','flat',5)
  for(let i=0;i<16;i++){
   const t=i*Math.PI/8,n=t+Math.PI/8
   line(.096*Math.cos(t),.096*Math.sin(t),.096*Math.cos(n),.096*Math.sin(n))
  }
  line(-.069,.069,.069,-.069)
  face([point(-.04,-.02),point(-.009,-.053),point(.037,-.024),point(-.014,.063)],'#eefff5')
  face([point(.004,-.043),point(.042,-.012),point(.048,.032)],'#eefff5')
 }
 beam(lid(-.083,.239,.077),lid(.083,.239,.077),.012,dark,'metal')
}

function wheelieBin(){
 const green='#479c39',lid='#5caa40',rim='#316f2b',white='#fafcf1'
 block(0,0,.61,.74,1.048)
 shadow(0,0,.964,1.059,.79,.011)
 const ring=(y,w,d)=>rounded(0,0,w,d,.045,2).map(([x,z])=>[x,y,z])
 const base=ring(.002,.451,.503),top=ring(.941,.564,.65)
 for(let i=0;i<top.length;i++){
  const j=(i+1)%top.length
  face([base[i],base[j],top[j],top[i]],green)
 }
 for(const s of [-1,1]){
  wheel(s*.234,-.245,.098)
  box(s*.199,1.018,-.274,.069,.057,.167,rim)
  box(s*.26,.897,0,.049,.119,.64,green)
 }
 box(0,.94,0,.615,.067,.694,rim)
 box(0,.985,0,.604,.042,.694,green)
 box(0,1.012,0,.532,.043,.591,lid)
 box(0,.971,.342,.26,.037,.049,lid)
 beam([-.278,1.009,-.345],[.278,1.009,-.345],.024,rim,'flat',10)
 const fish=(x,y,u,v)=>beam([x,y,.257+.078*y],[u,v,.257+.078*v],.008,white,'flat',5)
 fish(-.092,.688,.051,.688)
 face([[.062,.637,.307],[.114,.688,.311],[.062,.739,.315]],white)
 for(const s of [-1,1]){
  fish(-.046,.688,-.098,.688+s*.059)
  fish(-.098,.688+s*.059,-.098,.688)
  fish(.019,.688,-.014,.688+s*.049)
  fish(.069,.688,.036,.688+s*.049)
 }
 sign('厨余垃圾',0,.554,.306,.272,.059,white,'',0,'avenue')
}
