// 老校区局部坐标，单位 m。数字是还原模型的取值，并非竣工测量。
// x 从光华楼指向东门，z 向实验楼。地面金球中心 (140, -10)。
// 光华楼楼长来自 18 级卫星影像，侧跨与梯间来自航拍和篮球场镜头的窗列透视拟合。
// 萤竹楼和梅国楼走廊口标高一致。机房、退台和顶层分间不能由工程总面积唯一确定。
export const dimensions={
 guang:{x:-116.8,z:-15.5,width:61.2,depth:10.38,H:3.9,corridor:2.38,stair:3.9,outer:12.9,run:3.64,steps:13},
 li:{x:-41.14,z:-15.15,width:54,depth:10.05,H:3.62,corridor:2.39,stair:3.94,outer:9.72,centre:7.46,run:3.6,steps:12},
 ying:{x:40.09,z:-14.68,width:77,depth:11.48,H:3.78,corridor:2.48,stair:4.38,run:3.6,steps:12},
 mei:{x:103.46,z:-14.01,width:47.88,depth:10.14,H:3.78,corridor:2.48,stair:4.08,run:3.6,steps:12}
}
export const southBlock={depth:14.13,H:4.02,corridor:3.01,stair:4.38,run:3.86,steps:13}

export const scienceII={x:-111.6,z:30.8,width:51,depth:14,H:4.025,floors:4}
export const southCourt={x:-42.4,z:31.05,width:47,depth:15.4,H:3.83,floors:4}
export const pavilion={x:-24.15,z:49.6,width:6.36,depth:6.36,height:5.31}
export const oldHalls={
 lab2:scienceII,library:southCourt,
 general:{x:26.48,z:30.1,width:50.4,depth:18.55,H:3.91,floors:5},
 lab1w:{x:69.45,z:20.8,width:30.8,depth:10.14,H:3.84,floors:3},
 lab1e:{x:94.25,z:20.8,width:18.8,depth:10.14,H:3.84,floors:4},
 dining:{x:24.5,z:-72.6,width:45,depth:34,H:4.08,floors:5},
 dormK:{x:-51.75,z:-92.9,width:46,depth:10.55,H:3.25,floors:4},
 dormL:{x:-50.7,z:-70.65,width:43.7,depth:10.54,H:3.25,floors:4},
 dormN:{x:-13.7,z:-92.9,width:27.4,depth:10.48,H:3.25,floors:4},
 dormM:{x:-52,z:-53.5,width:34.5,depth:9.7,H:3.25,floors:4,uncertain:true}
}
