// 取景数据。空拍采用拟合的相机位置，行走视点固定在可通行表面。
// 俯仰和水平角以弧度记录，末项为垂直视场角。取景参考链接只在手动访问时联网。
const album='https://www.meipian.cn/4wzeleq9'
const original='https://www.meipian.cn/563uzcws'
const campus='https://www.bilibili.com/video/BV1mJ41157Eq/?t='
const teen='https://www.bilibili.com/video/BV1B14y167ai/?t='
const high='https://www.bilibili.com/video/BV1zs4117781/?t='
const newAlbum='https://www.toutiao.com/article/7588712180075102766/'
const AMap='https://uri.amap.com/search?keyword=江西省大余中学&city=赣州市'
export const shots=[
 {id:'north',name:'光华楼 · 球场上空',source:'校园航拍 00′56″',link:campus+56,desc:'两端各四组窗，两道梯间夹着中间九组窗。',pivot:14.13,air:[-107.9765,-99.228,3.0075,-.37,47.2623,38.8586]},
 {id:'avenue',name:'光华楼 · 主路上空',source:'校园航拍 00′39″',link:campus+39,desc:'教学楼、主路、实验楼和球场的前后关系。',pivot:12.35,air:[-36.9267,43.1231,1.076,-.3839,49.8449,37.0647]},
 {id:'arcade',name:'光华楼 · 连拱',source:'校庆相册 10:41',link:album,desc:'二层连拱、顶层中段拱廊与竖排楼名。',party:true,walk:[-86.334,5.813,1.041,.417,73]},
 {id:'court',name:'光华楼 · 北窗',source:'学生短片 00′20″',link:teen+20,desc:'从篮球场回望梯间、雨棚和窗下外机。',walk:[-99.8016,-102.4732,3.0046,.0499,29.8928]},
 {id:'stairway',name:'光华楼 · 东梯',source:'毕业影像 00′56″',link:high+56,desc:'左侧向上，转过窗前的平台，沿扶手回到二楼。楼梯位置和踏步为推演。',walk:[-102.11,-11.5,0,.114,73]},
 {id:'corridor',name:'光华楼 · 三楼外廊',source:'毕业影像 00′56″',link:high+56,desc:'楼梯和外廊按影像特征推演，可以沿廊进教室。',room:['guang',3,0,-138.43,1]},
 {id:'lesson',name:'光华楼 · 303 教室',source:'毕业影像 01′14″',link:high+74,desc:'毕业前的空教室，桌面已收净，门上有拱形木格。室号为模型编号。',room:['guang',3,3]},
 {id:'desks',name:'光华楼 · 四楼教室',source:'2021 年教室影像',link:'https://www.bilibili.com/video/BV1C54y1a777/',desc:'与三楼的空教室相比，这里保留书堆、讲桌与板书。家具按影像推演。',room:['guang',4,5]},
 {id:'lize',name:'丽泽楼 · 三扇圆窗',source:'校庆相册 10:34',link:album,desc:'从图书馆一侧看门洞、圆窗和顶层的拱窗。',party:true,walk:[-41.14,4.54,.003,.368,67]},
 {id:'bay',name:'丽泽楼 · 北穿堂',source:'校庆相册 10:34',link:album,desc:'蓝色凸窗夹着三道拱门，可穿楼走到主路。',party:true,walk:[-41.25,-29.51,3.137,.32,65]},
 {id:'camphor',name:'古樟与卵石庭院',source:'校园短片 00′00″',link:teen+0,desc:'樟树下的景石和卵石铺装，前方是丽泽楼。',poi:'tree'},
 {id:'ying',name:'萤竹楼 · 西端',source:'2019 年扩建图集',link:'https://www.sohu.com/a/356951868_682279',desc:'西端狭长横窗、玻璃竖窗和高处的白色竖栅。',walk:[-11.78,-.39,-1.07,.388,68]},
 {id:'door',name:'萤竹楼 · 阅览室',source:'校庆相册 10:49',link:album,desc:'金属浅雨篷、两道入口和右手边的竖牌。',party:true,walk:[40.32,1.68,0,.34,66]},
 {id:'studyhall',name:'萤竹楼 · 书架与长桌',source:'2024 年试场示意图',link:'https://ygteacher.com/article/90db555a7907ebe15fe106047338a68a.html',desc:'一层的公共阅览区横向连通。书架、桌椅和通道作了示意。',poi:'study'},
 {id:'rear',name:'楼后 · 自行车场',source:'校友回忆',link:'./rooms.html#D',desc:'灰砖车场和水泥树池，朝教学楼看，楼梯在左，右侧穿到外廊。',walk:[111.72,-36.88,2.594,.198,69]},
 {id:'archway',name:'丽泽楼 · 双梯与穿堂',source:'校友回忆',link:'./rooms.html#B',desc:'三道拱门的两侧各有一座楼梯，靠梯教室的讲台朝楼梯。',walk:[-41.14,5.27,0,.352,68]},
 {id:'southcourt',name:'图书馆 · 南门方向',source:'校友回忆',link:'./rooms.html#F',desc:'面朝图书馆，左手是水池，右手是小亭。',walk:[-42.4,71.26,0,.245,64]},
 {id:'mei',name:'梅国楼 · 白栏外廊',source:'校庆相册 10:53',link:album,desc:'一层的柱列、上层细栏与校庆条幅。',party:true,walk:[80.37,1.564,-1.148,.336,69]},
 {id:'lab',name:'第二实验楼',source:'校庆相册 10:45',link:album,desc:'两座圆窗梯塔与转角窗，底层为内凹入口。',walk:[-111.58,5.636,3.14,.337,67]},
 {id:'physics',name:'第一实验楼',source:'校园航拍 01′46″',link:campus+106,desc:'从主路看门前的平挑檐、敞开的楼梯和长外廊。',poi:'lab1'},
 {id:'faculty',name:'综合教学楼',source:'校园航拍 03′13″',link:campus+193,desc:'从广场望向正面。屋顶红色折线夹在两条竖向白框之间。',walk:[9.62,64.12,-.511,.235,52]},
 {id:'pavilion',name:'图书馆正面 · 右手小亭',source:'校园航拍 02′24″',link:campus+144,desc:'小亭在图书馆面朝南门的一侧，池在西，亭在东。',poi:'pav'},
 {id:'sheds',name:'蓝顶自行车棚',source:'校园航拍 00′36″',link:campus+36,desc:'第二实验楼背后并排的蓝色屋面。车棚内摆放了成排自行车。',poi:'bikes'},
 {id:'dorms',name:'篮球场东侧宿舍',source:'校园航拍 00′40″',link:campus+40,desc:'从食堂一侧回看宿舍院，辨认几排相互错开的楼体。',poi:'dorm'},
 {id:'bend',name:'田径场与章水河湾',source:'校园航拍 00′46″',link:campus+46,desc:'足球场南端铺有红色扇面，靠近章水一侧的直道向外延伸。',pivot:0,air:[-77.928,-62.07,-.0467,-.3679,60.951,29.4924]},
 {id:'dining',name:'老食堂 · 窗口',source:'校庆相册 11:08',link:album,desc:'打饭窗口旁的银灰长桌、蓝圆凳和绿色立柱。',poi:'canteen'},
 {id:'gold',name:'金球与水池',source:'校园航拍 00′20″',link:campus+20,desc:'金球外的银色曲面、台阶与圆形花带。',poi:'sculpt'},
 {id:'flagcourt',name:'金球对面 · 升旗台',source:'校友回忆',link:'./rooms.html#H',desc:'国旗居中，左右两面校旗。第一实验楼在旗台旁边。',walk:[123.7,-5.46,3.19,.35,62]},
 {id:'gateway',name:'东大门 · 校名石墙',source:'老校区影集',link:original,desc:'深色斜石墙上是毛体金字“江西省大余中学”，花带沿墙脚展开。',walk:[198.32,1.055,1.64,.038,48]},
 {id:'reunion',name:'校庆之夜 · 东门',source:'校友实拍 · 2023',link:album,desc:'暖灯沿着红砖塔亮起，门架下是两盏红灯笼。',party:true,night:true,walk:[207.213,-8.139,1.52,.239,56]},
 {id:'wish',name:'欢迎校友回家',source:'校友实拍 · 2023',link:album,desc:'门卫室外的回家展板与花带。顺城上路往北是青瓦墙。',party:true,night:true,walk:[200.56,-15.661,1.372,.095,46]},
 {id:'tablet',name:'青瓦墙 · 百年芳华',source:'校友实拍 · 2023',link:album,desc:'从右往左读，两块横匾中间是百年校庆纪念图案。墙段位置按照片推定。',party:true,night:true,walk:[204.3,-35.4,1.57,.092,48]},
 {id:'book',name:'旗台 · 百年纪念展台',source:'校友实拍 · 2023',link:album,desc:'旗台前是展开的红色书页，左边一朵金色五瓣花。',party:true,night:true,walk:[124.73,-5.418,3.135,.334,57]},
 {id:'fountain',name:'金球 · 灯光喷泉',source:'校友实拍 · 2023',link:album,desc:'水柱交替落向台阶，灯光把雕塑映成金色。',party:true,night:true,walk:[155.139,-6.507,1.35,.157,48]},
 {id:'south',name:'南大门 · 红柱',source:'老校区影集',link:original,desc:'拱洞、两根朱红圆柱和上方曲墙。',poi:'south'},
 {id:'hall',name:'图书馆与双拱屋顶',source:'校园航拍 02′20″',link:campus+140,desc:'双拱屋顶、檐前立柱和附近的小亭。',pivot:14.756,air:[-11.65,77.89,.673,-.459,36.72,45]},
 {id:'entrance',site:'new',name:'正大门与台阶',source:'2024 年开学影像',link:'https://www.newskj.com/news/system/2024/09/04/030701004.shtml',desc:'由庾岭大道一侧拾级而上，从门塔之间进入校园。',poi:'main'},
 {id:'atgate',site:'new',name:'从台阶仰望校门',source:'校友实拍 · 门楼',desc:'立柱、门楣上的七个金字，和通向校门的不锈钢扶手。',walk:[0,30.54,0,.217,52]},
 {id:'seal',site:'new',name:'校徽与旗台',source:'校友实拍 · 广场',desc:'站在办公楼的台阶上，透过校旗、国旗和校旗回望校门。',walk:[0,-98,3.14159,.045,38]},
 {id:'inscription',site:'new',name:'校训石与办公楼',source:'新校区图集',link:newAlbum,desc:'横向石纹、红色校训和广场中轴上的办公楼。',walk:[0,-4.91,0,.083,41]},
 {id:'chime',site:'new',name:'广场东侧钟楼',source:'新校区图集',link:newAlbum,desc:'角部红砖塔、竖向玻璃窗和上方钟面。',poi:'clock'},
 {id:'office',site:'new',name:'办公楼正面',source:'校园相册',link:'https://www.meipian.cn/5kl3txkf',desc:'芷宾楼的正门、宽台阶和玻璃窗前的三块红匾。',poi:'office'},
 {id:'terrace',site:'new',name:'萤竹楼南楼',source:'新校区图集',link:newAlbum,desc:'南北两排教学楼围出庭院，二层连廊按图像推演。',poi:'westclass'},
 {id:'newlesson',site:'new',name:'萤竹楼 · 教室',source:'教学楼外观',link:newAlbum,desc:'根据红砖立面与新楼开间布置的示意教室，室内陈设由模型补足。',poi:'room'},
 {id:'foodhall',site:'new',name:'学生食堂',source:'校园图集',link:newAlbum,desc:'沿坡向北走，食堂入口朝向教学区，外墙在这里转成圆弧。',poi:'food'},
 {id:'tent',site:'new',name:'田径场 · 四个膜顶',source:'高德地点照片',link:AMap,desc:'中心膜顶、拉索、台下横窗和两端看台。',walk:[-181.63,-68.41,1.621,.051,32]},
 {id:'stage',site:'new',name:'西看台 · 桁架',source:'高德地点照片',link:AMap,desc:'顺着跑道走，能从两侧红色阶梯登台。',poi:'stand'},
 {id:'academy',site:'new',name:'道源书院',source:'书院影像',link:'https://www.sohu.com/a/1031796163_121106832',desc:'沿坡道上行，看白墙、灰瓦和起翘的檐角。',poi:'academy'},
 {id:'courtHall',site:'new',name:'道源书院 · 内庭',source:'书院介绍',link:'https://www.jxdy.gov.cn/dyxzf/c104368/202511/6dd80bad760743bab064d98f93b2e993.shtml',desc:'门廊以内的院子、正厅和两侧木色廊柱。院内陈设为推演。',poi:'courtHall'}
].map(q=>({site:'old',...q}))
