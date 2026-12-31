// 跨应用传图只走用户主动复制的剪贴板，不把照片放进网址、站点存储或网络请求。
export const maxBytes=12*1024*1024
const maxText=4*Math.ceil(maxBytes/3)+64
export const instructions='请粘贴校园里复制的照片码，或直接粘贴一张 PNG、JPG 图片。'
export function readAsData(blob){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader()
  reader.onerror=reader.onabort=()=>reject(Error('读图失败，请回原图再试。'))
  reader.onload=()=>resolve(reader.result)
  reader.readAsDataURL(blob)
 })
}
export function packPhoto(url,size){
 return 'DAYUIMG1|'+size+'|'+url+'|END'
}
export function unpackPhoto(text){
 if(!text||text.length>maxText)throw Error(text?'这张照片太大，请改复制轻巧版。':instructions)
 const match=/^DAYUIMG1\|([1-9]\d{0,7})\|data:image\/(jpeg|png);base64,([0-9a-zA-Z+/]+={0,2})\|END$/.exec(text.trim())
 if(!match)throw Error(text.trim().startsWith('DAYUIMG1|')?'照片码没有复制完整。请回到校园，选轻巧版再试。':instructions)
 const [,count,ext,data]=match
 if(+count>maxBytes||data.length!==4*Math.ceil(+count/3))throw Error('照片码长度不对，请重新复制。')
 const raw=atob(data)
 if(raw.length!==+count)throw Error('照片码不完整，请重新复制。')
 const bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return new Blob([bytes],{type:'image/'+ext})
}
// 在解码前核验类型和像素尺寸，避免超大图片耗尽手机内存。
export async function dimensions(blob){
 if(!blob?.size||!['image/jpeg','image/png'].includes(blob.type))throw Error(instructions)
 if(blob.size>maxBytes)throw Error('请使用不超过 12 MB 的 PNG 或 JPG 图片。')
 const bytes=new Uint8Array(await blob.slice(0,524288).arrayBuffer())
 const v=new DataView(bytes.buffer)
 let width,height
 if(blob.type==='image/png'&&bytes.length>=33&&v.getUint32(0)===0x89504e47&&v.getUint32(4)===0x0d0a1a0a&&v.getUint32(12)===0x49484452){
  width=v.getUint32(16);height=v.getUint32(20)
 }else if(blob.type==='image/jpeg'&&bytes[0]===255&&bytes[1]===216){
  let i=2
  while(i+9<bytes.length&&bytes[i]===255){
   while(bytes[i]===255)i++
   const tag=bytes[i++]
   if(i+7>=bytes.length||tag===218||tag===217)break
   const length=v.getUint16(i)
   if(length<2||i+length>bytes.length)break
   if([192,193,194].includes(tag)&&length>=8){
    width=v.getUint16(i+5);height=v.getUint16(i+3);break
   }
   i+=length
  }
 }
 if(!width||!height)throw Error('图片格式不完整，请重新复制。')
 if(width*height>24000000||Math.max(width,height)>16384)throw Error('图片尺寸过大，请复制轻巧版。')
 return {width,height}
}
