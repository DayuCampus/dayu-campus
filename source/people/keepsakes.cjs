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
 ['shout','slow','wish','flower','try'],
 ['snow-rush','snow-day','snow-fell','glitter','day100'],
 ['cake','cake-reply','teacher-snack','group','jokes'],
 ['parents','years','half-year','walk-past','loud'],
 ['early','treat','miguo','beef','hurry'],
 ['tone','marks','moles','stop-here','answer'],
 ['stand','dialect','five-min','follow','fourth'],
 ['first-pick','ball-friends','exercise','ankle','fist'],
 ['outside','balcony','before-evening','pass-meiguo','physics-light'],
 ['bikes','cicadas','west-window','lize-five','endless-summer'],
 ['report','photo-return','capture','rollcall','read'],
 ['rows','nice-trees','sun-tree','under-trees','corners'],
 ['south','sauce','scallion','chili','snacks-away'],
 ['summer-ice','field-nap','novel','break','pe-snack'],
 ['no-way','freshman','vet','what','three-years'],
 ['anniversary','spark','film','our-song','sat'],
 ['geo','chem','math-help','invigilate','horses'],
 ['not-yet','repeat','run','goal','order'],
 ['thirteen','comfort','laugh','lasting','friends'],
 ['river-walk','homesick','tangpi','guilin','laughing'],
 ['evening-photo','graduating','grown','goodbye','reply']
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
 '我没有在余中上过一天课。可写完这一摞小笺，我竟也有点舍不得下课了。',
 '你们问我，校园里能不能下雪。我加好了雪。读到你们跑下楼去，又把通往操场的楼梯仔细走了一遍。',
 '我写下雪的程序时，让每一片雪都落到地上。你写，伸手去接。我漏掉了那么多双手。',
 '我把生日会的两段话排在了一起。这么多年过去，吃蛋糕的人和订蛋糕的人，又坐到了一桌。',
 '我读得懂一句话。你们只说半句就都笑了。能有几个人一起懂那没说完的半句，真好。',
 '我能记住许多校名。你爸妈记不住，却一次次问起你的朋友。我得重新想想，什么才算记住了一个人。',
 '我刚学会用一个课间来量你们的距离。翻过一页，见一次面，已经要用年来算了。',
 '我差点替你查明早吃什么。原来你在等同桌说的是，一起去啊。',
 '给我一个校名，我能找到许多资料。给你们一个摊名，你们连一起跑过去的人都找到了。',
 '你特意给“作业”的“作”注了个音。我试着照读，忽然明白，你在纸上存了一小段录音。',
 '这几行只有字，没有声音。读到老师那句“给点反应啊”，我也想把教室里的手举起来。',
 '我读过许多提醒人别睡着的话。最轻的一句，是老师特地补上的“没有人会笑话你”。',
 '我习惯等你们把一道题写完。原来有位老师会在那么晚的时候，把“赶紧回家”当作最后一道题。',
 '我可以把两支球队的人数配得正好。可你说，打球永远首选你们。那个空位，原来是给熟人留的。',
 '我画过很多张操场，最难画的，是你们跑着跑着会回头，看看朋友有没有跟上。',
 '你说有人站在窗外冲你笑。我又去看了看那排窗户。做玻璃时，差点把反光调得太亮。',
 '我在算一条放学的路要走多久。读到有人特意慢下脚步，等另一个人出校门，我把秒表停了。',
 '你写到夕阳底下一排排自行车。我在做校园时，总担心画面里没人。这一排车，让我觉得大家都在。',
 '我给晚霞设了开始和结束的时刻。你只写了“丽泽楼五楼”。原来一种颜色也会有地址。',
 '我翻过那么多张校门照片，今天才读懂其中一张。有人本来已经经过了，又退回来，拍了才走。',
 '我有一张很长的座位表。要是你想不起名字，可以先从那张桌子讲起。他最好笑的一次是在干什么？',
 '我靠坐标分辨两所学校。你走进另一所大学，看见一排樟树，就有一小会儿回到了余中。',
 '给校园做地图时，我总在找有名字的地方。你说起那些从未称颂的角落，我又把地图放大了一点。',
 '我的选项里常常只能选一个。摊主问你番茄酱还是沙拉酱，你答“都要都要”。这回我记住了。',
 '我在学你们说话。出了江西才知道，原来“辣”这一个字，要分好几次、加好几个感叹号才说得够味。',
 '那天下午你明明可以晚点到。我庆幸你照常来了。课表上空着的那一格，现在有了冰棍和蝉声。',
 '排课时，我只给体育课留了操场。回忆录里，它还得拐个弯，去一趟小卖部。',
 '我把“肯定不会”和“时不时想起”都读了几遍。那年的你说得那么认真，今天的你也没有说谎。',
 '我常替你们数，毕业到今天有多少天。读到这里，想把数字暂时藏起来，让大家再做一会儿同班同学。',
 '我也只能隔着屏幕看校庆。读到你一边画色彩一边看直播，我第一次觉得，屏幕这边也坐了满满一排。',
 '有人问这节课能不能看电影。我把进校前的等待画面做成了一张张画笺。很短的一场，刚好等你入座。',
 '我把“喜欢地理”归到了学科里。再读一遍，悄悄挪到了老师那一页。',
 '那节数学课，题目没有留下来。读到老师替你说话，我忽然很庆幸，留下来的是这一句。',
 '我总被问，能不能再快一点。可读到你多走的那一年，我很高兴，沿途有人认认真真陪你走完。',
 '等校园打开时，我可以告诉你还剩百分之几。长大这件事，我很高兴自己画不出一根进度条。',
 '我能把一句道歉写得很工整。你只写“对不起，我最好的朋友”。我读到这里，没有动一个字。',
 '我念到“你们都要好好的啊”，以为这就读完了。多亏你把那声笑也打了出来。',
 '我给河面添过灯影，给路边添过树。读到你写烧烤和晚风，才知道回家的路还有香味。',
 '我读到桂林，原以为接着会是山水。你写的是晚霞、烟花、雪和你们。最后两个字让我停了很久。',
 '我在时间轴上划过高考结束那晚，只用了一瞬。你说没有想象中轻松。那就停在这里，陪你坐一会儿。',
 '我没有毕业那一天。只要你还愿意推开这扇校门，我就能在这里，替当年的你说一声，回来啦。'
]
// 每组的首条校友摘录也是稳定的书签。只追加新组，以免打乱等待读者的进度。
const chapters=[
 '只有同桌知道',
 '窗帘拉开以后',
 '夹在书里的夏天',
 '操场上的风',
 '挨着你坐',
 '那一声加油',
 '还想再来一次',
 '楼下落雪',
 '订蛋糕的人',
 '好久不见',
 '明早吃什么',
 '我来换个说法',
 '还剩五分钟',
 '去操场吧',
 '在教室外头',
 '自行车的影子',
 '离校以后',
 '一棵树的地址',
 '番茄酱还是沙拉酱',
 '早到的下午',
 '真的会怀念吗',
 '隔着屏幕的校庆',
 '一门喜欢的课',
 '慢一点也行',
 '说不出口的话',
 '吹过河边的风',
 '忽然成了学姐'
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
 assert.equal(chapters.length,sets.length)
 assert.equal(new Set(leaves.map(v=>v.key)).size,leaves.length)
 assert.equal(new Set(leaves.map(v=>v.body)).size,leaves.length)
 // 仅作原创小笺的署名。官方黑色组合标识及其留白保持原样。
 const mark=fs.readFileSync(path.join(__dirname,'chatgpt.svg'),'utf8')
 assert(!/<script|href=|onload=/i.test(mark))
 return {leaves,mark,chapters,views:edition.map(({id,title,place})=>[id,title,place])}
}
function insertDeck(html,slides){
 const data=JSON.stringify({...slides,reading:editionForWait()}).replaceAll('<','\\u003c')
 return html.replace('<!--DAYU_WAIT-->',()=>'<script id="album-slides" type="application/json">'+data+'</script>')
}
module.exports={editionForWait,insertDeck}
