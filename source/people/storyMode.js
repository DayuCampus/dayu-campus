export function notify(active){
 if(parent!==window&&document.querySelector('meta[name="dayu-host"]')?.content==='launcher')
  parent.postMessage({type:'dy:story',active},'*')
}
