export function pi(name){
 const shapes={
  bike:'<circle cx="5" cy="17.5" r="3.3"/><circle cx="19" cy="17.5" r="3.3"/><path d="M2 13Q8 9 10 16H14L17 12 15 5H19M4 9H9M13 5h2"/>',
  heart:'<path d="M12 21 4.1 13.3C-1.4 8.1 5.5 0 12 6.3 18.5 0 25.4 8.1 19.9 13.3Z"/>',
  flag:'<path d="M4 22V4c7-4 9 3 16-1v11c-7 4-9-3-16 1"/>',
  pen:'<path d="m16 4 4 4M3 21l1.3-5.5L17 2.8a2 2 0 0 1 3 0l1.2 1.3a2 2 0 0 1 0 2.9L8.4 19.8Z"/>',
  letter:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
  book:'<path d="M12 5q-5-3-10-1v15q5-2 10 1 5-3 10-1V4q-5-2-10 1Zm0 0v15"/>',
  stack:'<rect x="5" y="7" width="17" height="14" rx="2"/><path d="M2 16V5q0-2 2-2h12M5 17l6-5 4 4 2-1 5 4"/><circle cx="17.5" cy="11.5" r="1"/>',
  pin:'<path d="m3 10 18-7-7.4 18-2.2-8.4z"/>',
  check:'<path d="m4 12 5.5 5.5L20 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 6q6 6 0 12"/>',
  gear:'<circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="8"/><path d="M12 2v2m0 16v2m10-10h-2M4 12H2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  phone:'<rect x="6.2" y="1.8" width="11.6" height="20.4" rx="3"/><path d="M10 5h4m-3 14h2"/>',
  tablet:'<rect x="1.7" y="4.6" width="20.6" height="14.8" rx="2.7"/><path d="M19 11v2"/>',
  loc:'<path d="M20 10c0 5-6 11-8 12-2-1-8-7-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  map:'<path d="M2 5.5 8.5 3l7 2.5L22 3v15.5L15.5 21l-7-2.5L2 21zM8.5 3v15.5m7-13V21"/>',
  camera:'<path d="M4 6.5h3.2l1.8-3h6l1.8 3H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/><path d="M18.8 9.7h.05"/>',
  back:'<path d="m14 5-7 7 7 7"/>',arrow:'<path d="m10 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
  close:'<path d="M6 6 18 18M6 18 18 6"/>', sun:'<circle cx="12" cy="12" r="4.25"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6M18.4 18.4 20 20M4 20l1.6-1.6M18.4 5.6 20 4"/>',
  walk:'<circle cx="14" cy="3.5" r="1.9"/><path d="M5 13V9l6-2 4 4 4 .5M11.5 7 10 14l5 2.5L17 22M10 14l-2 4-4 3"/>',
  air:'<path d="m1.8 7.5 10.2-5 10.2 5L12 12.7zM2 12l10 5 10-5M2 16.5l10 5 10-5"/>',
  view:'<path d="M2 12c5.5-9 14.5-9 20 0-5.5 9-14.5 9-20 0Z"/><circle cx="12" cy="12" r="3.2"/>',
  north:'<circle cx="12" cy="12" r="9.6"/><path d="m16.7 7.3-2.6 6.8-6.8 2.6 2.6-6.8z"/>',
  user:'<circle cx="12" cy="7.2" r="4.1"/><path d="M4 21v-1.2C4 16 7 14 12 14s8 2 8 5.8V21"/>',
  full:'<path d="M3 9V3h6M3 15v6h6m6 0h6v-6m0-6V3h-6"/>',
  hide:'<path d="m3 3 18 18M6 6.5Q3 9 2 12q6 9 14 5.8M10 5.8Q17 4 22 12q-.8 2.1-3.3 4M10 10a3 3 0 0 0 4 4"/>',
  tag:'<path d="M4 21V3m0 1q4-3 8 0t8 0v11q-4 3-8 0t-8 0"/>',
  zoomin:'<path d="M4 12h16M12 4v16"/>',zoomout:'<path d="M4 12h16"/>',
  home:'<path d="m2 11 10-9 10 9m-18-1v11h6v-7h4v7h6V10"/>',
  exit:'<path d="M12 4H4v16h8M10 12h12m-4-4 4 4-4 4"/>'
 }
 return '<svg class="pi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.88" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(shapes[name]||shapes.phone)+'</svg>'
}
// 一套为两所校园绘制的图标。每枚沿用同一张 60 格的底稿。
export function markArt(id){
 const ink='#184c47',w='#fffaf0',red='#cd5943',dark='#203d42',edge='#f4db9b',blue='#456d9b'
 const r=(x,y,b,h,c,z=2)=>'<rect x="'+x+'" y="'+y+'" width="'+b+'" height="'+h+'" rx="'+z+'" fill="'+c+'"/>'
 const c=(x,y,r,t)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+t+'"/>'
 const d=(s,f='none',st='none',width=1.8)=>'<path d="'+s+'" fill="'+f+'" stroke="'+st+'" stroke-width="'+width+'"/>'
 const ring=(x,y,r,t,sw)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+t+'" stroke-width="'+sw+'"/>'
 const bg=(col,col2,fg)=>'<svg viewBox="0 0 60 60" aria-hidden="true" class="markArt"><defs><linearGradient id="pkI'+id+'" x1="0" x2="0.4" y1="0" y2="1"><stop stop-color="'+col+'"/><stop offset="1" stop-color="'+col2+'"/></linearGradient></defs>'+r(1,1,58,58,'url(#pkI'+id+')',16)+'<g stroke-linejoin="round" stroke-linecap="round">'+fg+'</g></svg>'
 const arch=(x,y)=>d('M'+x+' '+y+'v-6a3 3 0 1 1 6 0v6Z',ink)
 const face=(x,y,shirt,skin,hair)=>d('M'+(x-10)+' '+(y+17)+'q0-11 10-11t10 11Z',shirt)+c(x,y,7.8,skin)+d('M'+(x-8)+' '+(y+.5)+'c-3-14 19-14 16 0q-3-1-6-4-2 3-10 4',hair)
 const flower=(x,y,t)=>Array.from({length:5},(_,i)=>c(x+3*Math.cos(i*1.257-1.57),y+3*Math.sin(i*1.257-1.57),2.6,t)).join('')+c(x,y,1.8,'#ffc950')
 const art={
  shot:()=>bg('#388781','#0b524f',r(9,17,42,29,w,6)+r(20,13,19,9,w,3)+r(9,25,42,14,'#d7d6c6',0)+c(30,31,12.7,dark)+ring(30,31,10,'#e6d9ad',1.35)+c(30,31,7.6,'#50878a')+c(30,31,5,ink)+c(27,28,2,'#f0ffff')+c(44,21,1.7,red)+r(14,20,6,2.5,dark,1.2)),
  gallery:()=>bg('#bcd9ec','#769cbe','<g transform="rotate(-12,27,30)">'+r(11,12,33,37,'#ffddb4',2)+r(14,15,27,26,'#cf9471',1)+'</g><g transform="rotate(8,32,33)">'+r(16,13,33,38,w,2)+r(19,16,27,27,'#8ccddc',1)+c(38,24,4,'#ffdd88')+d('M19 36l8-9 9 10 6-5 4 4v7H19Z','#3c7e71')+d('M19 34q9 8 18 3l9-2v8H19Z','#99bc84')+'</g>'),
  places:()=>bg('#a5d5ad','#4a9f8c',d('M9 18l14-5 14 5 14-5v29l-14 5-14-5-14 5Z',w)+d('M23 13l14 5v29l-14-5Z','#c2e2c3')+d('M11 36l12-8 14 12 12-8','none','#dfa14f',3)+d('M22 34c-2-7-9-15 0-21 6-4 15 2 12 8-1 4-7 11-9 13q-2 1-3 0',red)+c(25.1,20.3,3.5,w)),
  floors:()=>bg('#e8c274','#ce8054',d('M11 22h38v23H11z',w)+r(8,43,44,3.5,'#945137',1)+d('M7 22h46L30 10Z',ink)+c(30,17.5,2.7,w)+r(16,25,7,5,ink,1)+r(27,25,6,5,ink,1)+r(37,25,7,5,ink,1)+arch(16,43)+arch(27,43)+arch(38,43)),
  friendsBtn:()=>bg('#f1b67b','#cb684b',face(22,26,'#c8e6d9','#ffe3bd','#584035')+face(38,24,w,'#ffe2b5','#343c44')+d('M17 33l5 5 4-5M34 31l4 5 4-5','none',ink,2)),
  meet:()=>bg('#799ed0','#3e6091',d('M14 25Q30 10 46 25M20 31q10-10 20 0','none',w,3.6)+c(30,37.2,3.2,edge)+d('M10 35q0 11 12 11h16q12 0 12-11','none','#b5e2e1',2.4)+c(10,35,3.4,w)+c(50,35,3.4,w)),
  campusBoard:()=>bg('#ef9672','#b93b32',r(10,19,40,26,w,3.5)+d('m11 43 14-12m24 12L35 31','none','#dbb99a',1.4)+d('m10.5 21 17 12q2.5 2 5 0L49.5 21','none','#a65c49',2)+c(30,33,5,red)+flower(45,16,edge)),
  idBtn:()=>bg('#7ebdab','#207163',d('M27 6v12m6-12v12','none','#ffcf75',3)+r(14,14,32,35,w,4)+r(25,17,10,3,ink,1.5)+r(20,23,20,17,'#bedbd3',2)+c(30,30,4.8,'#f5bd8c')+d('M25 29q1-9 10-2v3l-4-3-6 3',dark)+d('M23 40q7-12 14 0',ink)+d('M23 44h14','none',ink,1.8)),
  openViews:()=>bg('#c0bdde','#766c9e',r(10,12,40,36,dark,4)+r(16,17,28,26,'#f5d4a3',1)+c(25,25,4.2,w)+d('m16 39 10-9 7 4 11-8v17H16Z','#387f76')+Array.from({length:5},(_,j)=>r(12,16+6*j,2.4,3.4,w,.5)+r(45.7,16+6*j,2.4,3.4,w,.5)).join('')),
  tour:()=>bg('#93c6bf','#327d77',c(30,30,20.8,w)+ring(30,30,17,'#9abbab',1.2)+d('M30 14v3m0 26v3M14 30h3m26 0h3','none',ink,1.7)+'<g transform="rotate(35,30,30)">'+d('M30 9l-6 21h12Z',red)+d('M30 51l-6-21h12Z',ink)+'</g>'+c(30,30,2.6,'#ffcb64')),
  festival:()=>bg('#e58465','#a52631',d('M30 6v8m-4 27v11m4-11v13m4-13v11','none',edge,2.3)+r(21,12,18,5,edge,2)+r(21,39,18,5,edge,2)+r(11,16,38,24,'#ffcb74',12)+r(17,16,26,24,'#f19738',12)+r(24,16,12,24,'#e05f2e',6)+flower(30,28,w)),
  help:()=>bg('#799296','#3e535a',Array.from({length:8},(_,i)=>'<g transform="rotate('+(i*45)+' 30 30)">'+r(26.7,9,6.6,9,w,1.8)+'</g>').join('')+c(30,30,16,w)+c(30,30,10,'#53757a')+c(30,30,6.2,'#b0d4ca'))
 }
 return art[id]()
}
