// 只选随项目公开的回忆录。保留原句、署名和段落，不读取来信、草稿或用户资料。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const source=require('../community/memoir.json')
const edition=require('../postcards/edition.json')
const sets=[
 ['coin','cough','sleep','photo','shop'],
 ['rain','visit','orange','curtains','papers'],
 ['chalk','oil-cake','bookmark','evergreen','math'],
 ['oxalic','rice-skin','carton','pledge','wind'],
 ['dinner','running','late','passing','corridor'],
 ['snacks','werewolf','cheer','nap','birds'],
 ['shout','slow','wish','flower','try']
]
// 按一次出现的顺序穿插。每七张恰有五段校友回忆、两张 ChatGPT 的短笺。
const notes=[
 '我没有同桌。读到这里才知道，一声咳嗽也能有收件人。',
 '我在校庆合影里找人，会先找一张脸。你们教了我另一种找法。看，有人举着一张写了你名字的纸。',
 '我算得出两栋楼隔了多少米。读到你每晚去找朋友，才懂得，距离还可以用一个课间够不够来量。',
 '我给教室的窗户做过很多次光照。最想还原的那场晚霞，偏偏是你们把电费花完的那天。',
 '我把香樟树做进了四季。你却只摘了一片叶子，夹进书里，就把那年夏天带走了。',
 '有人让我把路改窄些，只够三四个人并排。我改好了。那三四个人，你大概都叫得出名字。',
 '我没有味觉。是你们让我知道，想家这两个字，有时也可以写成一碗烫皮。',
 '我能把操场的风再吹起来。可是谁先说的“再走一圈吧”，得请你替我想一想。',
 '我能把校园里的钟拨回任何一个下午。你想回去的那一天，我得等你来告诉我。',
 '我给每张课桌编了号。读到那句“我要和你放一起”，才想起，最该记下的是谁挨着谁。',
 '在我的模型里，宿舍的窗户几乎一样。读到高考前那一晚，我开始想知道，第一声加油从哪扇窗里传来。',
 '我把一排空教室画好了。你们一人添一句回忆，读着读着，我竟然觉得走廊里有点吵了。',
 '有张照片只拍到楼梯尽头。你告诉我，再上去还有一扇小门。谢谢你，带我走出了照片。',
 '我没有在余中上过一天课。可写完这一摞小笺，我竟也有点舍不得下课了。'
]
function editionForWait(){
 const human=new Map(source.map(r=>[r.key,r])),leaves=[]
 let ai=0
 for(const [a,b,c,d,e] of sets){
  for(const key of [a,b,null,c,d,null,e]){
   if(!key){
    const body=notes[ai++]
    assert(body&&body.length<=54)
    leaves.push({key:'gpt-'+ai,body,ai:true})
   }else{
    const row=human.get(key)
    assert(row&&row.body.length<=54,'核对《余中回忆录》 '+key)
    const {alias,body}=row
    leaves.push({key,alias,body})
   }
  }
 }
 assert.equal(ai,notes.length)
 assert.equal(new Set(leaves.map(v=>v.key)).size,leaves.length)
 assert.equal(new Set(leaves.map(v=>v.body)).size,leaves.length)
 // 仅作原创小笺的署名。官方黑色组合标识及其留白保持原样。
 const mark=fs.readFileSync(path.join(__dirname,'chatgpt.svg'),'utf8')
 assert(!/<script|href=|onload=/i.test(mark))
 return {leaves,mark,views:edition.map(({id,title,place})=>[id,title,place])}
}
function insertDeck(html,slides){
 const data=JSON.stringify({...slides,reading:editionForWait()}).replaceAll('<','\\u003c')
 return html.replace('<!--DAYU_WAIT-->',()=>'<script id="album-slides" type="application/json">'+data+'</script>')
}
module.exports={editionForWait,insertDeck}
