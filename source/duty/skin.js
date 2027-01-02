export const skin=`
:host{display:block;background:#f4f4ed;color:#173d37;--teal:#075e55;--deep:#13463e;--muted:#596f68;--line:#d9dfd5;--paper:#fffefa;--warm:#c85d37;--song:"Songti SC","Noto Serif CJK SC","STSong","SimSun",serif;font:15px/1.6 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;letter-spacing:normal;font-variant-numeric:tabular-nums;text-align:left;-webkit-user-select:text;user-select:text;container-type:inline-size}
*{box-sizing:border-box}
h1,h2,h3,p,dl,dd,figure{margin:0}
[hidden]{display:none!important}
a,button,summary{color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
a{text-decoration:none}
button{display:inline-flex;align-items:center;justify-content:center;gap:7px;color:var(--teal);font:inherit;font-weight:600;font-size:14px;line-height:1.25;border:0;background:none;padding:7px 12px;min-height:38px;border-radius:22px;touch-action:manipulation}
button:hover,.back:hover{background:#e9f0e9}
button:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #c08233;outline-offset:2px}
button:disabled{cursor:default}
.shell{margin:auto;max-width:1076px;padding:0 clamp(15px,4vw,48px) 24px}
header,.brand,.back,.live,.heading,.tabs,.strip,.option,.sample,.barText,.zone{display:flex;align-items:center}
header,.strip,.option,.heading,.barText,.zone{justify-content:space-between;gap:12px}
:host([data-in-game]) header{position:sticky;top:0;z-index:10;background:#f4f4ed;border-bottom:1px solid var(--line);margin-bottom:10px;padding:10px 0}
header{padding:17px 0;color:var(--deep)}
.brand{gap:10px;font-size:14px;letter-spacing:1.5px;font-weight:540}
.brand span{font:bold 19px var(--song);letter-spacing:2px}
.brand i{height:14px;width:1px;background:#a1b3a7}
.back,header button{font-size:14px;font-weight:600;gap:7px;background:#fffefa;border:1px solid var(--line);border-radius:25px;padding:7px 16px}
header button b{font:24px/.78 system-ui}
header button{min-height:40px}
.banner{position:relative;isolation:isolate;overflow:hidden;min-height:191px;background:linear-gradient(116deg,#f6edcf 0,#f9eed5 40%,#d0e4db 100%);border-radius:20px 20px 0 0;display:flex;align-items:center}
.title{padding:29px 3.85%;z-index:1}
h1{font:800 clamp(30px,4.5vw,51px)/1.24 var(--song);letter-spacing:.09em;color:#163f34}
.live{gap:11px;margin-top:14px;font-weight:600;font-size:clamp(14px,1.62vw,17px);line-height:1.5}
.live i{width:8px;height:8px;border-radius:100%;background:#79837b;box-shadow:0 0 0 4px #25372713;margin-left:4px}
.live.connected i{background:#0a8167;box-shadow:0 0 0 4px #26936829}
.drawing{position:absolute;bottom:0;right:-2px;max-height:238px;width:74%;pointer-events:none}
.card,.metrics{background:var(--paper);border:1px solid #dde2d6;border-radius:16px;box-shadow:0 1px 2px #10342d05}
.metrics,.moments dl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.metrics{padding:21px 0 19px;border-radius:0 0 20px 20px}
.metrics div,.moments dl div{min-width:0;padding:0 16%;position:relative}
.metrics div+div:before,.moments dl div+div:before{content:"";position:absolute;left:0;top:7px;bottom:7px;width:1px;background:var(--line)}
dt,.explain,.interval,footer,.strip,.warning,.option{font-size:13px;color:var(--muted)}
dd{font:650 clamp(27px,3vw,34px)/1.32 system-ui;font-variant-numeric:tabular-nums;letter-spacing:-.025em;color:var(--teal);margin-top:3px;overflow-wrap:anywhere}
.strip{padding:4px 2px}
.strip button{padding-right:8px;font-size:13px}
.strip[aria-busy=true] button svg{animation:spin .76s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.warning{padding:12px 18px;background:#fff1d9;color:#834220;border-radius:12px}
.option{padding:4px 10px 4px 16px;border-top:1px dashed #d1d6cb;border-bottom:1px dashed #d1d6cb}
.option button{font-size:13px;text-decoration:underline;text-underline-offset:3px}
.heading{margin:28px 0 13px}
.strip+.warning[hidden]+.heading{margin-top:10px}
h2{font:700 23px/1.4 var(--song);letter-spacing:.045em}
h3{font-size:16px;line-height:1.4;margin-bottom:18px;color:var(--deep)}
.tabs{gap:2px;background:#e5e9df;padding:3px;border-radius:30px}
.tabs button{font-size:13px;font-weight:550;color:#4e645e;padding:7px 15px;min-height:33px}
.tabs button[aria-pressed=true]{color:white;background:var(--teal);box-shadow:0 1px 3px #082a2224}
.card{padding:22px 26px}
.sample{gap:16px;flex-wrap:wrap;font-size:13px;color:#405b55}
.sample span:before{content:"";display:inline-block;width:9px;height:9px;border-radius:3px;margin:0 6px 0 0;background:#197e6f}
.sample .out:before{background:#e28b55}
.summary{font-size:15px;font-weight:650}
.plot{position:relative;height:154px;margin:26px 4px 25px 42px}
.slots,.axis{position:absolute;inset:0}
.slots{display:flex;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none}
.axis span{position:absolute;left:0;right:0;border-top:1px solid #e2e4da}
.axis span b{position:absolute;right:calc(100% + 10px);top:0;transform:translateY(-50%);font-weight:500;font-size:12px;color:#68776e}
.slot{display:flex;gap:min(8%,3px);flex:1;align-items:flex-end;height:100%;min-width:0;position:relative;padding:0;border-radius:3px}
.slot i{display:block;width:29%;max-width:23px;border-radius:4px 4px 0 0;background:#197e6f}
.slot i+i{background:#e28b55}
.slot[aria-pressed=true]{background:#0b7f6410;box-shadow:0 2px var(--teal)}
.slot span{position:absolute;left:50%;top:calc(100% + 9px);transform:translateX(-50%);font-size:12px;font-weight:500;white-space:nowrap;color:#596d63}
.slot:disabled:hover{background:none}
.slot:disabled span{color:#919a94}
.maparea{display:grid;grid-template-columns:44% 1fr;align-items:center;gap:4%;padding:0 0 10px}
.map{isolation:isolate;position:relative;border-radius:14px;background:#d7e4d2;width:100%;max-width:354px;margin:auto}
.map svg{display:block;width:100%;height:100%;position:absolute;inset:0;overflow:hidden;border-radius:inherit;opacity:.73;filter:saturate(.73)}
.pin{position:absolute;top:var(--y);left:var(--x);padding:0;min-height:0;width:30px;height:30px;transform:translate(-50%,-50%);background:none!important;z-index:1}
.pin:after{content:"";width:var(--diam);height:var(--diam);border-radius:30px;box-shadow:0 0 0 4px #fb862a42,0 1px 5px #783f27a3;border:2px solid white;background:#c96335}
.pin.dim:after{background:#6c9186;box-shadow:0 1px 3px #26493b4f}
.pin[aria-pressed=true]{z-index:2}
.pin[aria-pressed=true]:after{background:#02574a;box-shadow:0 0 0 5px #08584d3b,0 0 0 10px #f4e3ae8f}
.map .tip{position:absolute;top:12px;right:11px;background:#fffef9ef;z-index:3;box-shadow:0 2px 8px #1239271a;padding:5px 10px;border-radius:8px;font-size:12px;pointer-events:none}
.zones{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px}
.zone{border-radius:8px;font-size:14px;gap:4px;padding:9px 12px;border-bottom:1px solid #e8e9e3;font-weight:500;color:var(--deep)}
.zone b{color:var(--teal)}
.zone[aria-pressed=true]{background:#e5f0e6}
.moments{padding:21px 0}
.moments dd{font-size:14px;font-weight:500;color:var(--muted)}
.moments dd b{font:600 25px/1.4 system-ui;color:var(--deep)}
.columns{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.columns .card{display:flex;flex-direction:column}
.explain{padding-top:11px;line-height:1.7}
.columns .explain{margin-top:auto}
.row{display:grid;gap:13px;grid-template-columns:104px 1fr minmax(32px,auto);align-items:center;font-size:14px;margin:9px 0;line-height:1.6}
.row i,.row b{display:block;border-radius:6px;background:#e3e9e1;height:8px}
.row b{background:#2c8773}
.speed b{background:#d48254}
.row strong{text-align:right}
.help{margin:26px 0 0;border-block:1px solid #d6ddcf}
.help summary{font-weight:600;color:var(--teal);padding:16px 0}
.help p{font-size:14px;line-height:1.9;margin-bottom:15px;color:#425c52}
footer{text-align:center;margin:23px auto 5px;letter-spacing:.03em}
@container (max-width:830px){
 .card{padding:18px}
 .moments{padding-inline:0}
 .metrics div,.moments dl div{padding:0 12%}
 .banner{min-height:170px}
 .title{padding:18px 4%}
 .drawing{width:76%}
 .maparea{gap:16px}
 .zones{gap:2px 5px}
 .barText{align-items:flex-start;flex-wrap:wrap;gap:6px}
 .zone{padding:6px 8px}
}
@container (max-width:640px){
 .shell{padding:0 14px 12px}
 header{padding:12px 1px}
 .brand{gap:6px;font-size:12px;letter-spacing:.4px}
 .brand span{font-size:16px;letter-spacing:1px}
 .brand svg{width:18px}
 header button,.back{font-size:13px;min-height:35px;padding:6px 11px;gap:4px}
 .banner{align-items:flex-start;height:clamp(194px,45vw,235px);border-radius:16px 16px 0 0}
 .title{padding:20px 22px}
 .live{margin-top:6px}
 .drawing{width:107%;height:58%;right:-4%;max-height:140px}
 .metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 0;padding:17px 0 15px;border-radius:0 0 16px 16px}
 .metrics div,.moments dl div{padding:0 13%}
 .metrics div:nth-child(3):before,.moments dl div:nth-child(3):before{display:none}
 .strip{gap:3px}
 .strip button{padding:0;margin:0 1px 0 0;gap:4px;font-size:12px}
 .strip time{font-size:12px}
 .card{padding:16px 15px}
 .heading{gap:8px;flex-wrap:wrap;margin:22px 0 10px}
 h2{font-size:20px}
 .tabs{gap:1px;max-width:100%}
 .tabs button{padding:7px 11px;font-size:12px;min-height:32px}
 .summary{font-size:14px}
 .sample{gap:4px 10px;font-size:12px}
 .sample span:before{width:7px;height:7px;margin-right:4px}
 .plot{height:130px;margin:19px 3px 27px 26px}
 .slot span,.axis span b{font-size:10px}
 .axis span b{right:calc(100% + 5px)}
 .maparea{grid-template-columns:1fr;padding-bottom:4px}
 .zones{gap:1px 10px}
 .zone{font-size:13px}
 .map{max-width:311px}
 .moments{padding:13px 0}
 .moments dl{grid-template-columns:1fr 1fr;row-gap:11px}
 .columns{grid-template-columns:1fr;gap:12px}
 .columns h3{margin-bottom:8px}
 .row{font-size:13px}
 .explain,.interval,footer{font-size:12px}
}
@container (max-width:370px){
 .shell{padding:0 10px 11px}
 .brand svg,header button span{display:none}
 .title{padding:16px 13px}
 .metrics dt{font-size:12px}
 .tabs{display:grid;grid-auto-flow:column;width:100%}
 .tabs button{padding:6px 4px}
 .option{padding:5px 0}
 .strip{flex-wrap:wrap}
}
@media (prefers-reduced-motion:reduce){.strip button svg{animation:none!important}}
`
