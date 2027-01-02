// 由新校门的双塔、白拱和放学路上的山形勾出页眉。独立页与漫游共用这幅小插画。
export function gateArt(){
 const both=[-1,1]
 const arch=(x,y,w)=>'<path d="M'+x+' '+y+'v-16a'+w+' '+w+' 0 0 1 '+(2*w)+' 0v16" fill="#295856" stroke="#ffe5bb" stroke-width="3.6"/>'
 const tree=(x,y,size,tone)=>'<g transform="translate('+x+' '+y+') scale('+size+')"><path d="M-2 0 0-33 2 0" fill="#385753"/><path d="M-23-26Q-35-39-20-50Q-20-68-2-66Q15-75 19-53Q40-39 25-27T0-18Q-15-14-23-26" fill="'+tone+'"/><path d="M0-15v-29m0 15 13-11m-13 5-10-9" stroke="#f8e3b5" opacity=".45" stroke-width="1.5" fill="none"/></g>'
 return '<svg class="drawing" aria-hidden="true" viewBox="0 0 790 232" fill="none" xmlns="http://www.w3.org/2000/svg">'+
  '<defs><linearGradient id="mist"><stop stop-color="#f7f3e9" stop-opacity="0"/><stop offset=".37" stop-color="white"/></linearGradient><mask id="fade"><path fill="url(#mist)" d="M0 0h790v232H0z"/></mask></defs>'+
  '<g mask="url(#fade)"><circle fill="#ffe8a8" cx="590" cy="89" r="57"/>'+
  '<path d="M98 113Q162 74 219 95T289 93Q331 72 412 87T562 97L647 69 716 86 789 49V235H0V163Z" fill="#a3c8b8"/>'+
  '<path d="m14 174 177-56 78 6 97-30 128 16 113-19 57 8 88-30 40 6v160H0Z" fill="#77a698"/>'+
  '<path d="M-3 179Q83 146 147 148C249 133 285 80 348 119S480 160 542 103Q600 80 667 119T800 103V239H-3Z" fill="#477971"/>'+
  '<path d="M286 56h103M628 44h97m-29-8h19M345 47h14" stroke="#fff9ed" stroke-linecap="round" stroke-width="4"/>'+
  '<path d="m419 53q7-2 10 5 2-9 9-9m-47-11q6 0 8 5 3-8 10-8" stroke="#44736f" stroke-width="2"/>'+
  '<g transform="translate(472 193)"><path fill="#377467" d="M-492-9H345v51h-837z"/>'+
  '<path fill="#f8edde" d="m-121 0-73 39h390L121 0z"/>'+
  both.map(s=>'<g transform="scale('+s+' 1)">'+
   '<path d="M98-51h171V0H98Z" fill="#b66647"/><path d="M96-56h177v7H96Z" fill="#f9edd8"/>'+
   [136,179,222].map(x=>arch(x,-1,15)).join('')+
   '<path fill="#f6e2c8" d="M64-102h58V0H64z"/><path fill="#b86642" d="M70-97h46V0H70z"/>'+
   '<path d="M116-98 132-92V0h-16Z" fill="#985033"/>'+
   '<path d="M59-103h70l9 4h-78zM55-109h73v6H55zM64-59h59v5H64Z" fill="#fff5e2"/>'+
   '<rect x="79" y="-90" width="28" height="26" fill="#435e5b" stroke="#ffefd7" stroke-width="3"/>'+
   '<path d="M93-90v26M79-80h28" stroke="#ffe9b9" stroke-width="1.5"/>'+
   arch(78,-.5,15)+'</g>').join('')+
  '<path d="M-66-43H66v5H-66zM-68-76H68v5H-68z" fill="#fff8e7"/><path d="M-65-72H65v27H-65Z" fill="#aa513b"/>'+
  '<text text-anchor="middle" y="-54" fill="#fff1ba" font-size="11" font-weight="bold" letter-spacing="3">江西省大余中学</text>'+
  '<circle cx="93" cy="-77" r="10" fill="#fff4d4"/><path d="M93-85v8l5 3" stroke="#615544" stroke-width="1.7"/>'+
  '<path d="M-140 0h280v4h-280z" fill="#e5d6bc"/><path d="M-158 6h316v5h-316zM-170 13h340v5h-340zM-181 20h362v6h-362z" fill="#fbf3e4"/>'+
  '</g>'+tree(266,203,1.14,'#5c8764')+tree(225,211,1.44,'#356c59')+tree(686,203,1.4,'#406d57')+tree(745,206,1.78,'#2f6456')+
  '<path d="M-16 210Q208 170 334 232H-16ZM624 232Q662 186 794 186V237Z" fill="#24594d"/>'+
  '<path d="M3 225Q104 192 182 222T304 229M692 214Q723 190 799 195" stroke="#7b9b64" stroke-width="3"/></g></svg>'
}
