import {rng} from './data.js'

// 操作触发后再生成短音效。只用噪声、瞬态和衰减的低频模拟发射、炸响及两侧楼面的回声。
export function fireSounds(){
 const BrowserAudio=window.AudioContext||window.webkitAudioContext
 if(!BrowserAudio)return null
 let ctx
 try{
  ctx=new BrowserAudio({latencyHint:'interactive'})
  ctx.resume().catch(()=>{})
  const gain=ctx.createGain(),limit=ctx.createDynamicsCompressor()
  gain.gain.value=.62
  limit.threshold.value=-15;limit.knee.value=9;limit.ratio.value=4.8
  limit.attack.value=.003;limit.release.value=.18
  gain.connect(limit).connect(ctx.destination)
  const random=rng(12282359),rate=24000,TAU=Math.PI*2
  function sample(duration,fn){
   const b=ctx.createBuffer(1,Math.ceil(duration*rate),rate)
   const a=b.getChannelData(0)
   let low=0,mid=0,deep=0
   for(let i=0;i<a.length;i++){
    const s=random()*2-1,t=i/rate
    mid+=.33*(s-mid);low+=.083*(mid-low);deep+=.021*(low-deep)
    a[i]=fn(t,s,mid,low,deep)*Math.min(1,i/32,(a.length-i)/480)
   }
   return b
  }
  const crack=sample(.21,(t,s,m,l)=>s*.68*Math.exp(-t*125)+(m-l)*.45*Math.exp(-t*27))
  const steps=sample(.19,(t,s,m,l)=>((m-l)*.32+l*.85+Math.sin(146*t*TAU)*.17)*Math.exp(-t*24))
  const launch=sample(1.33,(t,s,m,l,d)=>{
   const whoosh=Math.sin(Math.PI*Math.min(1,t/1.33))**.53
   return (l*1.3+Math.sin(t*TAU*(112-110*t))*.38)*Math.exp(-t*17)
     +whoosh*((m-l)*.205+Math.sin(TAU*t*(740+355*t+2.6*Math.sin(46*t)))*(.055+d*.094))
  })
  function report(deep){
   const f=deep?49:73
   return sample(2.85,(t,s,m,l,d)=>{
    const front=(s*.68+m*1.21)*Math.exp(-t*42)
    const weight=Math.sin((f*t+1.82*(1-Math.exp(-21*t)))*TAU)
    const tail=(d*2.9+l*.37)*Math.exp(-t*1.72)
    return front+(weight*.57+l*1.56)*Math.exp(-t*5.3)+tail
   })
  }
  const booms=[report(false),report(true)]
  let stopped=false
  function play(b,dt,level,rate,pan=0){
   if(stopped)return
   const source=ctx.createBufferSource(),g=ctx.createGain()
   source.buffer=b;source.playbackRate.value=rate;g.gain.value=level
   source.connect(g)
   if(ctx.createStereoPanner){
    const p=ctx.createStereoPanner();p.pan.value=pan;g.connect(p).connect(gain)
   }else g.connect(gain)
   source.start(ctx.currentTime+dt)
  }
  return {
   lift(flight,power,bearing){
    play(launch,0,.66*power,1.33/flight,bearing*.25)
   },
   burst(large,power,pan,scatter){
    const pitch=.89+random()*.22,b=booms[large?1:0]
    play(b,0,.86*power,pitch,pan)
    play(b,.142+random()*.055,.21*power,pitch*.94,-.63)
    play(b,.32+random()*.04,.095*power,pitch*.83,.64)
    for(let i=0;i<(scatter?32:9);i++){
     const age=random()**1.5
     play(crack,(scatter?.51:.08)+age*(scatter?1.18:.73),power*(.12+random()*.28)*(1-.6*age),.84+random()*.77,pan*.7+random()*.68-.34)
    }
   },
   step(){play(steps,0,.4,.82+random()*.29,-.68)},
   mute(yes){gain.gain.setTargetAtTime(yes?0:.62,ctx.currentTime,.023)},
   pause(hidden){if(!stopped)(hidden?ctx.suspend():ctx.resume()).catch(()=>{})},
   close(){
    if(stopped)return
    stopped=true
    gain.gain.setTargetAtTime(0,ctx.currentTime,.018)
    setTimeout(()=>ctx.close().catch(()=>{}),110)
   }
  }
 }catch{ctx?.close().catch(()=>{});return null}
}
