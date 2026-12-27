import {oldBlocks} from '../decks.js'
import {flagCourt,trackSite,campuses} from '../data.js'
import {oldHalls,pavilion} from '../dimensions.js'
import meters from './measurements.json'
const ids=['A','B','C','D']
const front=[
 ['arcade','五层。主干道看连拱，篮球场看北窗。中间九组窗位于两处楼梯间之间。'],
 ['archway','两端四层，中部五层。双楼梯夹着穿堂，穿过三拱门可走到樟树下。'],
 ['ying','六层，顶楼有浅色竖格栅。一楼是阅览室，东侧连梅国楼。'],
 ['mei','五层。两处楼梯都向楼后的车场开门，主楼与萤竹楼之间有连廊。']
]
const rows=[
 ['E','lab2','第二实验楼','lab','两端有竖向圆窗。看正面时，右手是图书馆。'],
 ['F','library','图书馆','southcourt','正面朝向南门。面朝馆门时，水池在左侧，小红亭在右侧，背面隔着主干道是丽泽楼。'],
 ['H西','lab1w','第一实验楼西段','physics','三层，二、三层有外廊。屋顶外轮廓在挑檐和楼梯间交界处有转折。','H'],
 ['H东','lab1e','第一实验楼东段','physics','四层，转角有竖向窗框。与西段相接，两段在模型中共享一条分界线。','H'],
 ['G','general','综合楼','faculty','中央有蓝顶和斜撑，层高取主楼，屋顶构架另计。'],
 ['J','dining','食堂','riversky','按临河航拍可见的五层体量绘制。首层保留打饭窗口和桌椅。','J','canteen'],
 ['K','dormK','宿舍北排','northrow','靠河一排。以搬迁前航拍为准，宿舍名称和内部房间仍需补充。','K','dorm1'],
 ['L','dormL','宿舍中排','dorms','外廊中央有浅色遮阳板，楼檐为暗红色。','L','dorm2'],
 ['M','dormM','宿舍南排','northrow','考点图另标一排，早期航拍辨认不清。所处年代、层数和形状均为推测。','M',null],
 ['N','dormN','宿舍东段','riversky','位于北排以东，靠近食堂。与北排是否有室内联系还待确认。','N','dorm3']
]
export function buildings(){
 const data=oldBlocks.map(({id,name,x,z,width,d,H,n},i)=>({
  key:ids[i],name,x,z,width,depth:d,H,floors:n,code:ids[i],view:front[i][0],note:front[i][1],
  measured:id==='li'?meters.licrown:meters[id],fit:id,cap:id==='li'?meters.li:undefined
 }))
 for(let [key,id,name,view,note,code=key,m=id]of rows){
  data.push({key,name,...oldHalls[id],code,view,note,measured:meters[m],fit:m})
 }
 return data.sort((a,b)=>a.key[0].localeCompare(b.key[0]))
}
export const reference={flagCourt,pavilion,trackSite,angle:campuses.old.angle}
