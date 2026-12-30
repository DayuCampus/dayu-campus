'use strict'
// 只给项目随附的信与小笺加 ChatGPT 标识。公开稿的署名可自由填写，不能当作来源。
const notes=require('../people/ai-notes.json')
const cards=notes.map((body,i)=>({id:'gpt-'+(i+1),key:'gpt-'+(i+1),ai:true,body}))
const reply={id:'letter-chatgpt'}
const originals=new Set([reply,...cards])
const isOriginal=r=>originals.has(r)

function drawLetters(random=Math.random){
 let step,lettersUntilReply,stack=[]
 const seen=new Map()
 const index=n=>Math.floor(random()*n)
 function short(last){
  if(!stack.length)stack=cards.slice()
  let i=index(stack.length)
  if(stack[i].id===last&&stack.length>1)i=(i+1)%stack.length
  return stack.splice(i,1)[0]
 }
 return function draw(rows,kind,last){
  if(kind==='all'){
   // 每七抽五篇校友文字、两份 AI 原创。首轮能遇到长信和小笺，此后长信隔五张小笺再出现。
   if(step===undefined){step=index(7);lettersUntilReply=index(2)}
   const turn=step++%7
   if(turn===0||turn===3||!rows.length){
    if(lettersUntilReply===0&&last!==reply.id){lettersUntilReply=5;return reply}
    if(lettersUntilReply>0)lettersUntilReply--
    return short(last)
   }
  }
  // 会话中按来源记已抽的编号，刷新后新增来信可以直接参与。
  if(!rows.length)return
  if(!seen.has(kind))seen.set(kind,new Set())
  const used=seen.get(kind),eligible=rows.length>1?rows.filter(r=>r.id!==last):rows
  let choices=eligible.filter(r=>!used.has(r.id))
  if(!choices.length){used.clear();choices=eligible}
  const item=choices[index(choices.length)]
  used.add(item.id)
  return item
 }
}
module.exports={drawLetters,reply,isOriginal}
