import {PI} from '../data.js'

// 旗杆和教室共用一个三十乘二十的绘图坐标系。
export function nationalFlag(g,w,h){
 g.save()
 g.fillStyle='#ed2330';g.fillRect(0,0,w,h);g.fillStyle='#ffe05d'
 g.scale(w/30,h/20)
 for(const [x,y,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
  g.beginPath()
  for(let j=0;j<10;j++){
   let a=(x===5?-PI/2:Math.atan2(5-y,5-x))+j*PI/5,R=j%2===0?r:.382*r
   g.lineTo(x+R*Math.cos(a),y+R*Math.sin(a))
  }
  g.fill()
 }
 g.restore()
}

// 独立绘制课堂板书，保留电子屏与两侧深色板面的不同质感。
export function display(g,w,h){
 g.save()
 g.scale(w/700,h/385)
 const bg=g.createLinearGradient(20,0,608,390)
 bg.addColorStop(0,'#24363e');bg.addColorStop(.41,'#29454e');bg.addColorStop(1,'#15282d')
 g.fillStyle=bg;g.fillRect(0,0,700,385)
 g.textAlign='left'
 const note=(text,x,y,size,color='#dcecef')=>{
  g.font=size+'px "KaiTi","STKaiti","Noto Serif SC",serif';g.fillStyle=color;g.fillText(text,x,y)
 }
 const line=(x,y,X,Y,c='#9bafb0',size=1.5)=>{
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=size;g.stroke()
 }
 note('数 学    /    抛物线与切线',32,40,23,'#f1d69d')
 line(29,64,669,64,'#65828b')
 note('已知   f(x) = x² − 2x，',32,105,25)
 note('求在点 P(2, 0) 处的切线方程。',32,150,23)
 note('解    f ′(x) = 2x − 2',32,214,25)
 note('       k = f ′(2) = 2',32,259,24)
 note('       y = 2(x − 2)',32,308,28,'#fae1b8')
 for(let i=0;i<8;i++){
  line(410+i*33,92,410+i*33,324,'#344f56')
  line(410,92+i*33,642,92+i*33,'#344f56')
 }
 line(403,257,672,257);line(465,90,465,328)
 note('O',446,272,14);note('x',665,275,17);note('y',448,92,17)
 const p=u=>[465+54*u,257-52*u*(u-2)]
 for(let i=0;i<84;i++){
  const x=i/24-.75
  line(...p(x),...p(x+1/24),'#f4f1e7',2.6)
 }
 line(542,317,649,111,'#ffbf85',2.5)
 g.fillStyle='#ffba75';g.beginPath();g.arc(573,257,5,0,Math.PI*2);g.fill()
 note('P',584,271,17,'#ffddab')
 g.fillStyle='#182b36';g.fillRect(0,359,700,26)
 for(let i=0;i<9;i++){g.fillStyle=['#b3dadc','#83bebf','#456876','#f5c97b'][i%4];g.fillRect(9+i*20,366,11,11)}
 g.restore()
}
