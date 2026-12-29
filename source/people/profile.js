export const choices={
 style:['男生','女生'],hair:['短碎发','偏分短发','寸头','齐耳短发','高马尾','丸子头','披肩发'],
 glasses:['不戴','黑色方框','细圆框','半框','浅色椭圆框'],
 kit:['最新款 · 薄荷青','老款 · 藏青领','中间款 · 藏青袖'],bag:['不背包','双肩包','斜挎包'],
 skin:['浅肤色','自然肤色','小麦色','深肤色'],action:['站立','看书','拍球','挥手','点头','招手']
}
// 旧校牌和角色卡已经用 0 表示薄荷青、1 表示藏青领。只调整展示顺序。
export const kitOrder=[1,2,0]
const max=(n,d,m)=>Number.isFinite(+n)?Math.max(0,Math.min(m,Math.round(+n))):d
export function appearance(q={}){
 const o={}
 for(let k of ['style','hair','glasses','kit','bag','skin'])o[k]=max(q[k],k==='skin'?1:0,choices[k].length-1)
 o.build=max(q.build,50,100)
 return o
}
