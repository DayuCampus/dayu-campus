// 老校区局部坐标，单位 m。数字是还原模型的取值，并非竣工测量。
// x 从光华楼指向东门，z 向实验楼。地面金球中心 (140, -10)。
// 光华楼楼长来自 18 级卫星影像，侧跨与梯间来自航拍和篮球场镜头的窗列透视拟合。
// 萤竹楼和梅国楼走廊口标高一致。机房、退台和顶层分间不能由工程总面积唯一确定。
export const dimensions={
 guang:{x:-116.8,z:-15.5,width:61.2,depth:10.38,H:3.9,corridor:2.38,stair:3.9,outer:12.9,run:3.64,steps:13},
 li:{x:-42.8,z:-15.6,width:54.6,depth:10.38,H:3.75,corridor:2.39,stair:4.14,run:3.6,steps:12},
 ying:{x:40.4,z:-14.95,width:77.4,depth:11.78,H:3.8,corridor:2.48,stair:4.38,run:3.6,steps:12},
 mei:{x:103.22,z:-14.37,width:47.56,depth:10.62,H:3.8,corridor:2.48,stair:4.08,run:3.6,steps:12}
}
export const southBlock={depth:14.13,H:4.02,corridor:3.01,stair:4.38,run:3.86,steps:13}

export const scienceII={x:-111.6,z:30.8,width:51,depth:14,H:4.025,floors:4}
