// 同一张笺可在等候时读到，也可从画笺页重新翻阅。只在本机记到第几张。
const key='dayu-reading-v1'
let next=0
export function position(){
 try{
  const n=Number(localStorage.getItem(key)??next)
  if(Number.isSafeInteger(n)&&n>=0)return n
 }catch{}
 return next
}
export function nextIndex(){
 const index=position()
 next=index+1
 try{localStorage.setItem(key,String(next))}catch{}
 return index
}
export function takeLeaf(book,show){
 requestIndex(true,i=>show(book.leaves[i%book.leaves.length]))
}
export function requestIndex(advance,render){
 const local=()=>advance?nextIndex():position()
 if(parent===window||location.href.split('#')[0]!=='about:srcdoc'||
    document.querySelector('meta[name="dayu-host"]')?.content!=='launcher')return render(local())
 // 沙盒不直接访问外层页面的存储。取一个递增的数字就够了。
 const {port1,port2}=new MessageChannel()
 const finish=i=>{
  clearTimeout(timer);port1.close()
  render(Number.isSafeInteger(i)&&i>=0?i:local())
 }
 const timer=setTimeout(finish,1000)
 port1.onmessage=e=>finish(e.data)
 parent.postMessage({type:'dy:turn-leaf',advance},'*',[port2])
}
export function layLeaf(el,leaf,mark){
 el.classList.toggle('fromGPT',!!leaf.ai)
 el.dataset.key=leaf.key
 el.dataset.size=leaf.body.length<=22?'short':leaf.body.length>42?'long':'mid'
 const name=document.createElement('div'),words=document.createElement('p')
 name.className='leafBy'
 if(leaf.ai){
  const brand=document.createElement('img')
  brand.alt='ChatGPT'
  brand.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(mark)
  name.append(brand)
 }else name.textContent='《余中回忆录》'+(leaf.alias?'　·　'+leaf.alias:'')
 words.className='leafWords'
 words.textContent=leaf.body
 el.replaceChildren(name,words)
}
