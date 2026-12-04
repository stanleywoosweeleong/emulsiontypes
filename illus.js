/* FormuLab illustrations — all inline SVG, palette matched to the app.
   Loaded before the main script; reads the global `lang` at call time. */
(function(){
const C={water:'#1b5e6e',waterBg:'#e3f0f3',waterSoft:'#dceef2',oil:'#e9b04a',oilLine:'#c98a1b',oilBg:'#f6e1a8',
  solvent:'#fbe9c2',milk:'#fbf6ec',part:'#8a8578',partLine:'#5b574d',gran:'#d6cfbb',line:'#c8d2cf',ink:'#10241f',
  ok:'#2e7d4f',warn:'#b8471b',leaf:'#5f9e5a',leafDark:'#3f7a3c',soil:'#8b6b4a',sky:'#eef5f8',white:'#fff'};

/* ---------- labels ---------- */
const IL={
zh:{bottle:'瓶里',tank:'兑水后（药桶里）',tankOil:'兑油后',sprayed:'喷出去',field:'施用后',water:'+ 水',oil:'+ 油',none:'不稀释',dry:'直接撒',seed:'拌种',
  seedOn:'种子上',leg:{oilc:'油滴（载体油，不含药）',oil:'油滴（含药）',wdrop:'水滴',part:'固体药粒',cap:'微囊',dis:'已溶在水里的药',disA:'溶在溶剂里的药',gran:'颗粒',pow:'粉末',fine:'析出的细晶'},
  emu:['油 + 水','用力摇','几分钟后','加乳化剂'],surf:['润湿剂','分散剂','乳化剂'],head:'亲水头',tail:'亲油尾',
  settle:'同样时间内的沉降',speed:'沉降速度',water3:['硬水','pH','水温'],hard:'钙镁离子抢走助剂',phGood:'最稳定',cold:'常温',hot:'>30°C',
  cov:['雾滴太粗：漏喷','细雾均匀：最好','喷到流：浪费'],drone:['地面喷雾','无人机'],same:'同样克数的有效成分',conc:'桶里浓 25 倍',
  jar:['1 L 实际用水','按顺序加','静置 15 分钟','通过 / 不通过'],load:'倒进药桶的有效成分一样多'},
en:{bottle:'In the bottle',tank:'In the spray tank',tankOil:'Diluted in oil',sprayed:'As sprayed',field:'In the field',water:'+ water',oil:'+ oil',none:'undiluted',dry:'applied dry',seed:'on seed',
  seedOn:'On the seed',leg:{oilc:'oil droplet (carrier oil, no active)',oil:'oil droplet carrying active',wdrop:'water droplet',part:'solid active particle',cap:'microcapsule',dis:'active dissolved in water',disA:'active dissolved in solvent',gran:'granule',pow:'powder',fine:'fine crystals forming'},
  emu:['Oil + water','Shake hard','Minutes later','With emulsifier'],surf:['Wetter','Dispersant','Emulsifier'],head:'water-loving head',tail:'oil-loving tail',
  settle:'Settled in the same time',speed:'settling speed',water3:['Hard water','pH','Temperature'],hard:'Ca and Mg grab the surfactants',phGood:'most stable',cold:'ambient',hot:'>30°C',
  cov:['Too coarse: gaps','Fine and even: best','Run-off: wasted'],drone:['Ground spray','Drone'],same:'Same grams of active',conc:'25× stronger in the tank',
  jar:['1 L your water','Add in order','Stand 15 min','Pass / fail'],load:'Same active goes into the tank'},
ms:{bottle:'Dalam botol',tank:'Dalam tangki semburan',tankOil:'Dicairkan dalam minyak',sprayed:'Semasa disembur',field:'Di ladang',water:'+ air',oil:'+ minyak',none:'tanpa cair',dry:'tabur kering',seed:'salut benih',
  seedOn:'Pada benih',leg:{oilc:'titisan minyak pembawa (tanpa bahan aktif)',oil:'titisan minyak berisi bahan aktif',wdrop:'titisan air',part:'zarah pepejal bahan aktif',cap:'mikrokapsul',dis:'bahan aktif larut dalam air',disA:'bahan aktif larut dalam pelarut',gran:'butiran',pow:'serbuk',fine:'hablur halus terbentuk'},
  emu:['Minyak + air','Goncang kuat','Beberapa minit kemudian','Dengan pengemulsi'],surf:['Pembasah','Penyebar','Pengemulsi'],head:'kepala suka air',tail:'ekor suka minyak',
  settle:'Mendap dalam masa yang sama',speed:'kelajuan mendap',water3:['Air keras','pH','Suhu'],hard:'Ca dan Mg merampas surfaktan',phGood:'paling stabil',cold:'suhu bilik',hot:'>30°C',
  cov:['Terlalu kasar: tompok','Halus dan sekata: terbaik','Meleleh: membazir'],drone:['Semburan darat','Dron'],same:'Gram bahan aktif yang sama',conc:'25× lebih pekat dalam tangki',
  jar:['1 L air sebenar','Ikut turutan','Biar 15 minit','Lulus / gagal'],load:'Bahan aktif sama masuk ke tangki'}
};
const T=()=>IL[(typeof lang!=='undefined'&&IL[lang])?lang:'en'];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------- seeded random ---------- */
function rng(seed){ let h=2166136261; for(const ch of seed){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619); }
  return ()=>{ h+=0x6D2B79F5; let t=h; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; }
const f1=n=>Math.round(n*10)/10;

/* ---------- primitives ---------- */
const P={
  oil:(x,y,r)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${C.oil}" stroke="${C.oilLine}" stroke-width="${r>3?1:.6}"/>`+(r>3.2?`<circle cx="${f1(x-r*.35)}" cy="${f1(y-r*.35)}" r="${f1(r*.28)}" fill="#fff" opacity=".65"/>`:''),
  oilc:(x,y,r)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#f8e7b8" stroke="#d9b866" stroke-width="1" stroke-dasharray="2 1.5"/>`,
  wdrop:(x,y,r)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#a9d6e2" stroke="${C.water}" stroke-width=".9"/><circle cx="${f1(x-r*.35)}" cy="${f1(y-r*.35)}" r="${f1(r*.28)}" fill="#fff" opacity=".75"/>`,
  part:(x,y,r,R)=>{ const n=5+Math.floor(R()*3), a0=R()*6.28; let d=''; for(let i=0;i<n;i++){ const a=a0+i*6.283/n, rr=r*(.7+R()*.35); d+=(i?'L':'M')+f1(x+Math.cos(a)*rr)+' '+f1(y+Math.sin(a)*rr); }
    return `<path d="${d}Z" fill="${C.part}" stroke="${C.partLine}" stroke-width=".8" stroke-linejoin="round"/>`; },
  cap:(x,y,r)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fffdf8" stroke="${C.water}" stroke-width="1.8"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.55)}" fill="${C.oil}"/>`,
  dis:(x,y,r,R,col)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="1.3" fill="${col||C.water}" opacity=".7"/>`,
  disA:(x,y)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="1.4" fill="${C.oilLine}" opacity=".8"/>`,
  fine:(x,y,r,R)=>P.part(x,y,2,R),
  gran:(x,y,r,R)=>{ const rot=Math.round(R()*180); return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})"><ellipse rx="${f1(r)}" ry="${f1(r*.72)}" fill="${C.gran}" stroke="${C.part}" stroke-width="1.2"/><circle cx="${f1(-r*.3)}" cy="${f1(-r*.15)}" r="1.1" fill="${C.part}"/><circle cx="${f1(r*.25)}" cy="${f1(r*.2)}" r="1" fill="${C.part}"/><circle cx="${f1(r*.05)}" cy="${f1(-r*.35)}" r=".9" fill="${C.part}"/></g>`; }
};
/* scatter items inside a circle of radius R without overlap */
function scatter(seed,R,groups,opts){
  const rnd=rng(seed); const placed=[]; let out='';
  const yMin=(opts&&opts.yMin!=null)?opts.yMin:-R, yMax=(opts&&opts.yMax!=null)?opts.yMax:R;
  const list=[]; groups.forEach(([type,n,rmin,rmax])=>{ for(let i=0;i<n;i++) list.push([type,rmin+(rmax-rmin)*rnd()]); });
  list.sort((a,b)=>b[1]-a[1]);
  for(const [type,r] of list){
    for(let tries=0;tries<120;tries++){
      const x=(rnd()*2-1)*(R-r-2), y=yMin+r+2+rnd()*(yMax-yMin-2*r-4);
      if(Math.hypot(x,y)>R-r-2) continue;
      const pad=(type==='dis'||type==='disA')?1.2:1.8;
      if(placed.some(p=>Math.hypot(p[0]-x,p[1]-y)<p[2]+r+pad)) continue;
      placed.push([x,y,r]); out+=P[type](x,y,r,rnd); break;
    }
  }
  return out;
}

/* ---------- lens (microscope circle) ---------- */
const LR=54;
function lensSVG(seed,scene,size){
  const s=size||110;
  return `<svg class="lens" width="${s}" height="${s}" viewBox="-60 -60 120 120" aria-hidden="true">`+
    `<circle r="58" fill="#fffdf8" stroke="${C.line}" stroke-width="3"/>`+scene(seed)+
    `<circle r="${LR}" fill="none" stroke="#000" stroke-opacity=".06" stroke-width="5"/>`+
    `<path d="M-40 -30 A50 50 0 0 1 -18 -48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></svg>`;
}
const bg=c=>`<circle r="${LR}" fill="${c}"/>`;
const SC={
  fluid:(col,groups)=>seed=>bg(col)+scatter(seed,LR,groups),
  pile:(col,speck)=>seed=>{ const R=rng(seed); let d=''; for(let i=0;i<70;i++){ const x=-44+R()*88, h=24*Math.cos(x/44*1.45); const y=46-R()*h; d+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(.8+R()*1.1)}" fill="${speck}"/>`; }
    return bg('#f5f3ee')+`<path d="M-52 48 Q-30 14 0 18 Q30 14 52 48 A54 54 0 0 1 -52 48Z" fill="${col}"/>`+d; },
  grans:()=>seed=>bg('#f5f3ee')+scatter(seed,LR,[['gran',11,8,10]],{yMin:-6}),
  dust:()=>seed=>{ const R=rng(seed); let d=''; for(let i=0;i<60;i++){ d+=`<circle cx="${f1(-40+R()*80)}" cy="${f1(-40+R()*55)}" r="${f1(.6+R()*1.3)}" fill="${C.part}" opacity="${f1(.4+R()*.5)}"/>`; }
    return bg(C.sky)+`<path d="M-50 40 Q-10 0 46 18 Q20 46 -50 40Z" fill="${C.leaf}"/><path d="M-50 40 Q0 22 46 18" stroke="${C.leafDark}" stroke-width="1.5" fill="none"/>`+d+
      [[-20,30],[0,24],[14,26],[-30,34],[24,22],[6,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${C.part}"/>`).join(''); },
  soil:()=>seed=>bg(C.sky)+`<path d="M-54 10 H54 V12 A54 54 0 0 1 -54 12Z" fill="${C.soil}"/><path d="M-54 10 Q-20 4 0 10 T54 8 V14 H-54Z" fill="#a4825d"/>`+
    `<path d="M8 10 V-22" stroke="${C.leafDark}" stroke-width="3"/><path d="M8 -10 Q-12 -18 -16 -34 Q2 -30 8 -14Z M8 -16 Q24 -26 30 -42 Q12 -38 8 -20Z" fill="${C.leaf}"/>`+
    [[-34,18],[-16,24],[22,20],[36,30],[-4,34],[14,40],[-26,38]].map(([x,y],i)=>P.gran(x,y,6,rng(seed+i))).join(''),
  seeds:()=>()=>bg(C.sky)+[[-20,-12,-25],[16,-18,20],[-6,18,10],[26,16,-35]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="16" ry="10" fill="#c2577a" stroke="#8e3556" stroke-width="1.5"/><ellipse rx="10" ry="5" cx="-3" cy="-2" fill="#fff" opacity=".25"/><circle cx="6" cy="2" r="1.2" fill="#8e3556"/><circle cx="-4" cy="4" r="1" fill="#8e3556"/></g>`).join(''),
  mist:()=>seed=>{ const R=rng(seed); let d=''; for(let i=0;i<32;i++){ d+=P.oil(-44+R()*88,-44+R()*64,1+R()*1.8); }
    return bg(C.sky)+d+`<path d="M-54 30 Q-10 18 54 34 V40 A54 54 0 0 1 -54 40Z" fill="${C.leaf}"/>`; }
};
const SP={ /* code: [bottle scene, tank scene, via, legend keys] */
  EC:[SC.fluid(C.solvent,[['disA',55,1,1]]),SC.fluid(C.milk,[['oil',15,4,7]]),'water',['disA','oil']],
  EW:[SC.fluid(C.waterBg,[['oil',22,5,8]]),SC.fluid(C.waterBg,[['oil',9,5,8]]),'water',['oil']],
  ME:[SC.fluid(C.waterBg,[['oil',70,1.4,2.4]]),SC.fluid(C.waterBg,[['oil',28,1.4,2.4]]),'water',['oil']],
  SC:[SC.fluid(C.waterBg,[['part',40,2.6,4]]),SC.fluid(C.waterBg,[['part',16,2.6,4]]),'water',['part']],
  SE:[SC.fluid(C.waterBg,[['part',18,2.6,4],['oil',11,5,7]]),SC.fluid(C.waterBg,[['part',8,2.6,4],['oil',5,5,7]]),'water',['part','oil']],
  OD:[SC.fluid(C.oilBg,[['part',38,2.6,4]]),SC.fluid(C.waterBg,[['part',14,2.6,4],['oilc',8,4,7]]),'water',['part','oilc']],
  CS:[SC.fluid(C.waterBg,[['cap',14,7,9]]),SC.fluid(C.waterBg,[['cap',6,7,9]]),'water',['cap']],
  ZC:[SC.fluid(C.waterBg,[['cap',8,7,9],['part',16,2.6,4]]),SC.fluid(C.waterBg,[['cap',4,7,9],['part',7,2.6,4]]),'water',['cap','part']],
  ZW:[SC.fluid(C.waterBg,[['cap',8,7,9],['oil',10,4,6]]),SC.fluid(C.waterBg,[['cap',4,7,9],['oil',5,4,6]]),'water',['cap','oil']],
  ZE:[SC.fluid(C.waterBg,[['cap',6,7,9],['oil',7,4,6],['part',12,2.6,4]]),SC.fluid(C.waterBg,[['cap',3,7,9],['oil',4,4,6],['part',6,2.6,4]]),'water',['cap','oil','part']],
  EO:[SC.fluid(C.oilBg,[['wdrop',16,5,8]]),SC.fluid(C.milk,[['oil',13,4,7]]),'water',['wdrop','oil']],
  EG:[SC.grans(),SC.fluid(C.milk,[['oil',13,4,7]]),'water',['gran','oil']],
  EP:[SC.pile('#eae4d2','#c7bda3'),SC.fluid(C.milk,[['oil',13,4,7]]),'water',['pow','oil']],
  ES:[SC.fluid(C.waterBg,[['oil',18,5,8]]),SC.seeds(),'seed',['oil']],
  OL:[SC.fluid(C.oilBg,[['disA',60,1,1]]),SC.fluid('#fbefd2',[['disA',22,1,1]]),'oil',['disA']],
  OF:[SC.fluid(C.oilBg,[['part',38,2.6,4]]),SC.fluid('#fbefd2',[['part',15,2.6,4]]),'oil',['part']],
  UL:[SC.fluid(C.oilBg,[['disA',70,1,1]]),SC.mist(),'none',['disA','oil']],
  SL:[SC.fluid(C.waterSoft,[['dis',70,1,1]]),SC.fluid(C.waterBg,[['dis',24,1,1]]),'water',['dis']],
  DC:[SC.fluid('#f4ecd8',[['disA',60,1,1]]),SC.fluid(C.waterBg,[['fine',45,2,2]]),'water',['disA','fine']],
  WP:[SC.pile('#e2ddd0',C.part),SC.fluid(C.waterBg,[['part',10,5.5,10]]),'water',['pow','part']],
  WG:[SC.grans(),SC.fluid(C.waterBg,[['part',10,5,9.5]]),'water',['gran','part']],
  SP:[SC.pile('#e6eef0','#9fbec6'),SC.fluid(C.waterBg,[['dis',26,1,1]]),'water',['pow','dis']],
  SG:[SC.grans(),SC.fluid(C.waterBg,[['dis',26,1,1]]),'water',['gran','dis']],
  DP:[SC.pile('#e2ddd0',C.part),SC.dust(),'dry',['pow']],
  GR:[SC.grans(),SC.soil(),'dry',['gran']]
};
function legendIcon(k){
  const R=rng(k);
  const body={oilc:P.oilc(0,0,6),oil:P.oil(0,0,6),wdrop:P.wdrop(0,0,6),part:P.part(0,0,6,R),cap:P.cap(0,0,6.5),dis:`<circle r="7" fill="${C.waterSoft}"/>`+P.dis(-2.5,-1)+P.dis(2.5,1.5)+P.dis(0,-3.5)+P.dis(-1,3),
    disA:`<circle r="7" fill="${C.solvent}"/>`+P.disA(-2.5,-1)+P.disA(2.5,1.5)+P.disA(0,-3.5)+P.disA(-1,3),gran:P.gran(0,0,6.5,R),
    pow:`<path d="M-8 6 Q0 -6 8 6Z" fill="#e2ddd0"/>`+P.dis(-2,3,0,0,C.part)+P.dis(2,2,0,0,C.part)+P.dis(0,0,0,0,C.part),fine:P.part(-3,-2,2,R)+P.part(3,1,2,R)+P.part(-1,4,2,R)}[k];
  return `<svg width="18" height="18" viewBox="-9 -9 18 18" aria-hidden="true">${body}</svg>`;
}
function viaSVG(via){
  const drop=c=>`<path d="M24 6 C20 13 16 17 16 22 a8 8 0 0 0 16 0 C32 17 28 13 24 6Z" fill="${c}"/>`;
  const icon=via==='water'?drop('#8cc6d4'):via==='oil'?drop(C.oil):via==='seed'?`<ellipse cx="24" cy="18" rx="9" ry="6" fill="#c2577a"/>`:via==='dry'?`<circle cx="18" cy="14" r="2" fill="${C.part}"/><circle cx="25" cy="20" r="2" fill="${C.part}"/><circle cx="30" cy="12" r="2" fill="${C.part}"/><circle cx="22" cy="8" r="1.6" fill="${C.part}"/>`:`<rect x="8" y="10" width="12" height="6" rx="2" fill="${C.ink}"/><path d="M20 13 L26 13" stroke="${C.ink}" stroke-width="3"/><g fill="${C.oil}"><circle cx="31" cy="9" r="1.5"/><circle cx="34" cy="13" r="1.5"/><circle cx="31" cy="17" r="1.5"/><circle cx="38" cy="8" r="1.2"/><circle cx="39" cy="14" r="1.2"/><circle cx="37" cy="19" r="1.2"/></g>`;
  return `<svg width="48" height="44" viewBox="0 0 48 44" aria-hidden="true">${icon}<path d="M6 36 H38" stroke="${C.water}" stroke-width="3" stroke-linecap="round"/><path d="M34 30 L42 36 L34 42" fill="none" stroke="${C.water}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function microHTML(code){
  const s=SP[code]; if(!s) return '';
  const L=T(); const [b,tk,via,leg]=s;
  const viaL={water:L.water,oil:L.oil,none:L.none,dry:L.dry,seed:L.seed}[via];
  const tankL=via==='oil'?L.tankOil:via==='none'?L.sprayed:via==='water'?L.tank:via==='seed'?L.seedOn:L.field;
  return `<div class="micro"><figure>${lensSVG(code+'b',b)}<figcaption>${L.bottle}</figcaption></figure>`+
    `<div class="mvia">${viaSVG(via)}<span>${viaL}</span></div>`+
    `<figure>${lensSVG(code+'t',tk)}<figcaption>${tankL}</figcaption></figure></div>`+
    `<div class="mleg">${leg.map(k=>`<span>${legendIcon(k)}${L.leg[k]}</span>`).join('')}</div>`;
}
function microThumb(code,size){ const s=SP[code]; return s?lensSVG(code+'t',s[1],size||46):''; }

/* ---------- mix step icons (textless) ---------- */
function tank(level,liquid,extra){
  const top=52-level*36;
  return `<svg class="sicon" width="52" height="52" viewBox="0 0 56 56" aria-hidden="true">`+
  `<path d="M10 16 H46 V48 a4 4 0 0 1 -4 4 H14 a4 4 0 0 1 -4 -4Z" fill="#fffdf8" stroke="${C.water}" stroke-width="2.4"/>`+
  (level>0?`<path d="M11.2 ${f1(top)} H44.8 V48 a2.8 2.8 0 0 1 -2.8 2.8 H14 a2.8 2.8 0 0 1 -2.8 -2.8Z" fill="${liquid||'#cfe7ee'}"/>`:'')+
  `<path d="M8 16 H48" stroke="${C.water}" stroke-width="3" stroke-linecap="round"/>`+(extra||'')+`</svg>`;
}
const pourBottle=(fill,stream)=>`<g transform="translate(34 2) rotate(35)"><rect x="0" y="4" width="12" height="16" rx="2.5" fill="#fffdf8" stroke="${C.ink}" stroke-width="1.4"/><rect x="3" y="0" width="6" height="5" fill="${C.ink}"/><rect x="1.5" y="10" width="9" height="8.5" rx="1.5" fill="${fill}"/></g><path d="M31 10 Q29 18 28 28" stroke="${stream}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
const swirl=`<path d="M20 40 a8 4 0 1 0 16 0" fill="none" stroke="${C.water}" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M34 37 l3 3 -4 1.5" fill="none" stroke="${C.water}" stroke-width="1.6"/>`;
const STEP={
  fill:()=>tank(.5,null,`<path d="M4 4 H18 V9" stroke="${C.ink}" stroke-width="3" fill="none"/><path d="M18 10 V30" stroke="#8cc6d4" stroke-width="3" stroke-dasharray="4 2"/>`+swirl),
  cond:()=>tank(.5,null,pourBottle('#d6ecf1','#8cc6d4')+swirl),
  dry:()=>tank(.5,'#dde3e1',`<g transform="translate(30 0) rotate(25)"><path d="M0 2 H16 L14 18 H2Z" fill="#ebe8e0" stroke="${C.part}" stroke-width="1.4"/><path d="M0 2 H16" stroke="${C.part}" stroke-width="2.4"/></g>`+[[30,20],[28,25],[31,29],[27,33]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${C.part}"/>`).join('')+swirl),
  flow:()=>tank(.55,'#dcdcd4',pourBottle('#bdb8ab','#a8a397')+swirl),
  emul:()=>tank(.6,'#f6eedd',pourBottle(C.oil,C.oil)+swirl),
  sol:()=>tank(.65,'#cfe7ee',pourBottle('#bfe0e8','#9fd0dc')+swirl),
  adj:()=>tank(.7,'#e8efe6',`<g transform="translate(30 0) rotate(20)"><rect x="2" y="0" width="7" height="6" rx="3" fill="${C.warn}"/><path d="M3 6 H8 L7 20 H4Z" fill="#fffdf8" stroke="${C.ink}" stroke-width="1.2"/></g><path d="M29 24 c-1.6 2.4 -2.4 3.6 -2.4 4.8 a2.4 2.4 0 0 0 4.8 0 c0 -1.2 -.8 -2.4 -2.4 -4.8Z" fill="#7fb27a"/>`+swirl),
  top:()=>tank(.92,null,`<path d="M4 4 H18 V9" stroke="${C.ink}" stroke-width="3" fill="none"/><path d="M18 10 V18" stroke="#8cc6d4" stroke-width="3"/>`+swirl),
  rinse:()=>tank(.2,null,`<path d="M28 6 a10 10 0 1 1 -9.5 7" fill="none" stroke="${C.ok}" stroke-width="2.4"/><path d="M15 9 l3.5 4.5 4.5 -3" fill="none" stroke="${C.ok}" stroke-width="2.4" stroke-linecap="round"/><text x="28" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ok}">×3</text>`)
};
function stepIcon(k){ return STEP[k]?STEP[k]():''; }

/* ---------- bottle symptoms ---------- */
function bottle(inner,extra){
  return `<svg class="bicon" width="34" height="44" viewBox="0 0 40 52" aria-hidden="true">`+
  `<rect x="14" y="1" width="12" height="7" rx="1.5" fill="${C.water}"/><path d="M15 8 H25 V12 Q33 14 33 22 V46 a4 4 0 0 1 -4 4 H11 a4 4 0 0 1 -4 -4 V22 Q7 14 15 12Z" fill="#fffdf8" stroke="${C.line}" stroke-width="2"/>`+
  inner+(extra||'')+`</svg>`;
}
const bodyFill=(c,y)=>`<path d="M8.5 ${y||22} H31.5 V46 a3 3 0 0 1 -3 3 H11.5 a3 3 0 0 1 -3 -3Z" fill="${c}"/>`;
const BOT=[
  ()=>bottle(bodyFill('#efe9dc')+`<rect x="8.5" y="22" width="23" height="6" fill="${C.oil}"/>`),
  ()=>bottle(bodyFill('#ecebe6')+`<path d="M8.5 42 Q20 38 31.5 42 V46 a3 3 0 0 1 -3 3 H11.5 a3 3 0 0 1 -3 -3Z" fill="#b5b0a3"/>`+[[13,40],[18,38],[24,39],[28,40],[21,35]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1" fill="${C.part}"/>`).join(''),`<path d="M2 26 q-2 6 0 12 M38 26 q2 6 0 12" stroke="${C.water}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
  ()=>bottle(bodyFill('#f1f1ee')+`<path d="M8.5 38 H31.5 V46 a3 3 0 0 1 -3 3 H11.5 a3 3 0 0 1 -3 -3Z" fill="#6f6a5e"/><path d="M14 39 l3 4 -1 4 M25 39 l-2 5 3 3" stroke="#eee" stroke-width="1" fill="none"/>`),
  ()=>bottle(bodyFill('#ecebe6')+[[13,27],[22,30],[28,25],[16,36],[26,38],[12,44],[21,44],[29,44]].map(([x,y],i)=>P.part(x,y,2.6,rng('g'+i))).join('')),
  ()=>bottle(`<path d="M8.5 22 Q14 18 20 22 T31.5 20 V46 a3 3 0 0 1 -3 3 H11.5 a3 3 0 0 1 -3 -3Z" fill="#d9c89c"/><circle cx="15" cy="32" r="3" fill="#c8b582"/><circle cx="24" cy="38" r="3.5" fill="#c8b582"/>`,`<path d="M22 2 L20 34" stroke="${C.soil}" stroke-width="2.4" stroke-linecap="round"/>`),
  ()=>`<svg class="bicon" width="34" height="44" viewBox="0 0 40 52" aria-hidden="true"><path d="M6 10 H34 L32 48 H8Z" fill="#ebe8e0" stroke="${C.part}" stroke-width="1.6"/><path d="M6 10 H34" stroke="${C.part}" stroke-width="3"/><circle cx="15" cy="26" r="4.5" fill="#bdb6a3"/><circle cx="25" cy="34" r="5" fill="#bdb6a3"/><circle cx="17" cy="40" r="3.4" fill="#bdb6a3"/><path d="M28 16 c-1.6 2.4 -2.4 3.6 -2.4 4.8 a2.4 2.4 0 0 0 4.8 0 c0 -1.2 -.8 -2.4 -2.4 -4.8Z" fill="#8cc6d4"/></svg>`,
  ()=>bottle(bodyFill('#b88b4f'),`<path d="M30 6 q3 -2 0 -4 M34 9 q3 -2 0 -4" stroke="${C.warn}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`),
  ()=>bottle(bodyFill('#e3edef'),`<circle cx="31" cy="42" r="8" fill="${C.ok}"/><path d="M27 42 l3 3 5 -6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)
];
function bottleIcon(i){ return BOT[i]?BOT[i]():''; }

/* ---------- sprayers ---------- */
const SPRAYER=[
  /* 0 knapsack */ `<svg class="spicon" width="64" height="44" viewBox="0 0 64 44" aria-hidden="true"><rect x="6" y="6" width="18" height="30" rx="5" fill="${C.water}"/><rect x="10" y="2" width="10" height="5" rx="2" fill="${C.ink}"/><rect x="9" y="12" width="12" height="3" rx="1.5" fill="#fff" opacity=".5"/><path d="M15 34 Q22 42 34 30 L50 16" stroke="${C.ink}" stroke-width="2.2" fill="none"/><path d="M50 16 l4 -3" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><g fill="#8cc6d4"><circle cx="58" cy="10" r="1.6"/><circle cx="61" cy="14" r="1.3"/><circle cx="59" cy="6" r="1.2"/><circle cx="62" cy="9" r="1"/></g></svg>`,
  /* 1 mist blower */ `<svg class="spicon" width="64" height="44" viewBox="0 0 64 44" aria-hidden="true"><rect x="4" y="14" width="20" height="22" rx="4" fill="${C.oilLine}"/><circle cx="14" cy="30" r="5" fill="${C.ink}"/><path d="M22 20 Q30 18 34 14 L44 10" stroke="${C.ink}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M46 4 Q60 2 62 10 Q60 18 46 16" fill="#cfe7ee" opacity=".9"/><path d="M48 6 Q58 6 60 10 M48 14 Q58 14 60 10" stroke="#8cc6d4" stroke-width="1.2" fill="none"/><rect x="6" y="8" width="10" height="7" rx="2" fill="${C.water}"/></svg>`,
  /* 2 drone */ `<svg class="spicon" width="64" height="44" viewBox="0 0 64 44" aria-hidden="true"><path d="M10 12 H54" stroke="${C.ink}" stroke-width="2.4"/><ellipse cx="10" cy="9" rx="9" ry="2" fill="#9aa9a5"/><ellipse cx="54" cy="9" rx="9" ry="2" fill="#9aa9a5"/><rect x="22" y="10" width="20" height="12" rx="4" fill="${C.water}"/><rect x="27" y="22" width="10" height="7" rx="2" fill="#cfe7ee" stroke="${C.water}" stroke-width="1.2"/><path d="M24 22 L20 28 M40 22 L44 28" stroke="${C.ink}" stroke-width="1.8"/><g fill="#8cc6d4"><circle cx="24" cy="34" r="1.3"/><circle cx="32" cy="36" r="1.3"/><circle cx="40" cy="34" r="1.3"/><circle cx="28" cy="40" r="1.1"/><circle cx="36" cy="41" r="1.1"/></g></svg>`,
  /* 3 high-pressure pump + hose */ `<svg class="spicon" width="64" height="44" viewBox="0 0 64 44" aria-hidden="true"><rect x="2" y="22" width="22" height="16" rx="3" fill="${C.warn}"/><circle cx="9" cy="40" r="3" fill="${C.ink}"/><circle cx="19" cy="40" r="3" fill="${C.ink}"/><rect x="6" y="16" width="10" height="7" rx="2" fill="${C.ink}"/><path d="M24 28 C36 40 30 12 42 20 S46 30 52 22" stroke="${C.ink}" stroke-width="2.2" fill="none"/><path d="M52 22 L58 14" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><path d="M58 14 L63 4 M58 14 L64 10 M58 14 L61 2" stroke="#8cc6d4" stroke-width="1.6" stroke-linecap="round"/></svg>`
];
function sprayerIcon(i){ return SPRAYER[i]||''; }
/* decorate any rendered sprayer seg: buttons call set...('N') */
function decorateSprayers(id){
  const el=document.getElementById(id); if(!el) return;
  el.querySelectorAll('button').forEach(b=>{ const m=(b.getAttribute('onclick')||'').match(/'(\d)'\)/); if(!m||b.querySelector('.spicon')) return;
    b.classList.add('withicon'); b.innerHTML=sprayerIcon(+m[1])+`<span>${b.innerHTML}</span>`; });
}

/* ---------- science section figures ---------- */
const txt=(x,y,s,o)=>`<text x="${x}" y="${y}" text-anchor="${(o&&o.a)||'middle'}" font-size="${(o&&o.fs)||11}" font-weight="${(o&&o.fw)||700}" fill="${(o&&o.c)||C.ink}">${esc(s)}</text>`;
function jarShape(x,y,inner){ return `<g transform="translate(${x} ${y})"><path d="M4 0 H40 V6 H44 V70 a6 6 0 0 1 -6 6 H6 a6 6 0 0 1 -6 -6 V6 H4Z" fill="#fffdf8" stroke="${C.line}" stroke-width="2"/>${inner}</g>`; }
function txtW(x,y,str,max,o){ const words=String(str).split(' '); const lines=[]; let cur='';
  words.forEach(w=>{ if(cur&&(cur+' '+w).length>max){ lines.push(cur); cur=w; } else cur=cur?cur+' '+w:w; }); if(cur) lines.push(cur);
  const lh=((o&&o.fs)||11)*1.2; return lines.map((l,i)=>txt(x,y+i*lh,l,o)).join(''); }
const fig=(vb,body,cls)=>`<figure class="ifig ${cls||''}"><svg viewBox="${vb}" role="img" aria-hidden="true">${body}</svg></figure>`;
function surfactant(x,y,ang,scale){ const s=scale||1; return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="M0 0 l3 -3 3 3 3 -3 3 3 3 -3" stroke="${C.oilLine}" stroke-width="1.6" fill="none" stroke-linejoin="round"/><circle cx="-3" cy="0" r="3.4" fill="${C.water}"/></g>`; }
const SCI={
0:()=>{ const L=T(); const w=86; let b='';
  const panels=[
    `<rect x="2" y="10" width="40" height="22" fill="${C.oilBg}"/><rect x="2" y="32" width="40" height="40" fill="${C.waterBg}"/>`,
    `<rect x="2" y="10" width="40" height="62" fill="${C.waterBg}"/><g transform="translate(22 42)">${scatter('e1',20,[['oil',12,2,4]])}</g>`,
    `<rect x="2" y="10" width="40" height="62" fill="${C.waterBg}"/><rect x="2" y="10" width="40" height="12" fill="${C.oilBg}"/>`+P.oil(14,30,6)+P.oil(28,26,5)+P.oil(22,44,4),
    `<rect x="2" y="10" width="40" height="62" fill="${C.milk}"/>`+[[12,22],[30,26],[20,38],[10,52],[32,50],[22,62],[34,64]].map(([x,y])=>P.oil(x,y,4.5)+[0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180;return `<circle cx="${f1(x+Math.cos(r)*6)}" cy="${f1(y+Math.sin(r)*6)}" r="1.2" fill="${C.water}"/>`;}).join('')).join('')
  ];
  panels.forEach((p,i)=>{ const x=10+i*w; b+=jarShape(x,6,p)+txtW(x+22,102,L.emu[i],14,{fs:10.5}); if(i<3) b+=`<path d="M${x+52} 44 h18 m-5 -5 l5 5 -5 5" stroke="${C.water}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; });
  return fig('0 0 352 126',b); },
2:()=>{ const codes=['EC','EW','ME','EO','SE','ZW','ZC','ZE','CS']; return `<div class="lensgrid">${codes.map(c=>`<div>${lensSVG(c+'b',SP[c][0],64)}<b>${c}</b></div>`).join('')}</div>`; },
3:()=>{ const L=T(); let b='';
  /* wetter: powder sinking */
  b+=`<rect x="6" y="18" width="100" height="74" rx="8" fill="${C.waterBg}"/><path d="M6 26 H106" stroke="#8cc6d4" stroke-width="2"/>`+[[20,24],[34,22],[50,25],[66,23],[82,24],[94,22]].map(([x,y],i)=>P.part(x,y,4,rng('w'+i))).join('')+
     [[30,52],[56,62],[80,48],[46,80],[72,84]].map(([x,y],i)=>P.part(x,y,4,rng('v'+i))).join('')+`<path d="M40 34 v12 m-4 -4 l4 4 4 -4 M66 34 v14 m-4 -4 l4 4 4 -4" stroke="${C.water}" stroke-width="1.6" fill="none"/>`;
  /* dispersant: coated particles repelling */
  b+=`<rect x="122" y="18" width="100" height="74" rx="8" fill="${C.waterBg}"/>`+[[150,44],[196,40],[172,74]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${C.water}" stroke-width="1.4" stroke-dasharray="2 2"/>`+P.part(x,y,8,rng('d'+i))).join('')+
     `<path d="M162 42 h22 m-18 -4 l-4 4 4 4 m14 -8 l4 4 -4 4" stroke="${C.warn}" stroke-width="1.6" fill="none"/>`;
  /* emulsifier: droplet with surfactants */
  b+=`<rect x="238" y="18" width="100" height="74" rx="8" fill="${C.waterBg}"/>`+P.oil(288,55,20);
  for(let a=0;a<360;a+=30){ const r=a*Math.PI/180; b+=surfactant(288+Math.cos(r)*27,55+Math.sin(r)*27,a+180,1); }
  b+=txt(56,108,L.surf[0])+txt(172,108,L.surf[1])+txt(288,108,L.surf[2]);
  b+=surfactant(118,10,0,1.4)+txt(108,13,L.head,{a:'end',fs:10,c:C.water})+txt(140,13,L.tail,{a:'start',fs:10,c:C.oilLine});
  return fig('0 0 344 116',b); },
4:()=>`<div class="bstrip">${[0,1,2,3,4].map(i=>bottleIcon(i)).join('')}</div>`,
5:()=>{ const L=T(); let b=''; const sizes=[2,4,8];
  sizes.forEach((d,i)=>{ const x=20+i*112; const sed=[2,8,30][i]; const n=[22,12,5][i];
    b+=`<rect x="${x}" y="8" width="60" height="84" rx="6" fill="${C.waterBg}" stroke="${C.line}" stroke-width="2"/>`;
    b+=`<rect x="${x+2}" y="${90-sed}" width="56" height="${sed}" fill="#b5b0a3"/>`;
    const R=rng('s'+i); for(let k=0;k<n;k++){ b+=P.part(x+8+R()*44,14+R()*(70-sed),d*0.9+1,R); }
    const len=[4,16,62][i]; b+=`<path d="M${x+74} 16 v${len}" stroke="${C.warn}" stroke-width="3" stroke-linecap="round"/><path d="M${x+70} ${12+len} l4 5 4 -5" stroke="${C.warn}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    b+=txt(x+30,108,d+' µm',{fs:12})+txt(x+30,122,'×'+(d*d/4),{fs:11,c:C.warn});
  });
  b+=txt(176,138,L.speed+' ∝ d²',{fs:11,fw:600,c:'#2f4640'});
  return fig('0 0 352 144',b); },
6:()=>{ const L=T(); let b=''; const x0=[6,94,182,270];
  b+=jarShape(x0[0]+12,6,`<rect x="2" y="16" width="40" height="56" fill="${C.waterBg}"/>`)+txt(x0[0]+34,58,'1 L',{fs:12,c:C.water});
  b+=jarShape(x0[1]+12,6,`<rect x="2" y="16" width="40" height="56" fill="${C.milk}"/>`+P.oil(14,40,4)+P.oil(28,52,4)+P.part(20,62,3.5,rng('j')))+[1,2,3].map((n,i)=>`<g><circle cx="${x0[1]+68}" cy="${20+i*18}" r="7" fill="${C.water}"/>${txt(x0[1]+68,24+i*18,String(n),{fs:10,c:'#fff'})}</g>`).join('');
  b+=`<circle cx="${x0[2]+40}" cy="44" r="28" fill="#fffdf8" stroke="${C.water}" stroke-width="3"/><path d="M${x0[2]+40} 44 V24 M${x0[2]+40} 44 L${x0[2]+54} 44" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><path d="M${x0[2]+40} 16 A28 28 0 0 1 ${x0[2]+68} 44 L${x0[2]+40} 44Z" fill="${C.water}" opacity=".18"/>`+txt(x0[2]+40,88,'15 min',{fs:11,c:C.water});
  b+=jarShape(x0[3]+2,10,`<rect x="2" y="16" width="40" height="56" fill="${C.milk}"/>`)+`<circle cx="${x0[3]+38}" cy="12" r="8" fill="${C.ok}"/><path d="M${x0[3]+34} 12 l3 3 5 -6" stroke="#fff" stroke-width="2" fill="none"/>`;
  b+=`<g transform="translate(${x0[3]+40} 30) scale(.62)">`+jarShape(0,0,`<rect x="2" y="16" width="40" height="56" fill="${C.waterBg}"/><rect x="2" y="16" width="40" height="8" fill="${C.oil}"/><rect x="2" y="62" width="40" height="10" fill="#8a8578"/>`+P.part(14,40,4,rng('f1'))+P.part(30,48,5,rng('f2')))+`</g><circle cx="${x0[3]+70}" cy="34" r="7" fill="${C.warn}"/><path d="M${x0[3]+67} 31 l6 6 m0 -6 l-6 6" stroke="#fff" stroke-width="2"/>`;
  L.jar.forEach((s,i)=>{ b+=txt(x0[i]+40,106,s,{fs:9.5,fw:600}); });
  return fig('0 0 358 114',b); },
7:()=>{ const L=T(); let b='';
  const bot=(x,h,lbl,vol,fill)=>`<g transform="translate(${x} 0)"><rect x="12" y="${86-h-10}" width="16" height="10" rx="2" fill="${C.water}"/><rect x="0" y="${86-h}" width="40" height="${h}" rx="6" fill="#fffdf8" stroke="${C.line}" stroke-width="2"/><rect x="2" y="${86-h+10}" width="36" height="${h-12}" rx="4" fill="${fill}"/>${txt(20,100,lbl,{fs:10.5})}${txt(20,113,vol,{fs:10.5,c:C.water})}</g>`;
  b+=bot(20,70,'250 g/L','1 L',C.oil)+bot(96,44,'430 g/L','0.58 L','#d9922a');
  b+=`<path d="M146 54 H186 m-6 -6 l6 6 -6 6" stroke="${C.water}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  b+=`<path d="M200 30 H300 V92 a6 6 0 0 1 -6 6 H206 a6 6 0 0 1 -6 -6Z" fill="#fffdf8" stroke="${C.water}" stroke-width="2.4"/><rect x="202" y="46" width="96" height="50" rx="4" fill="#f6eedd"/>`+txt(250,76,'= 250 g',{fs:16,fw:800,c:C.oilLine})+txt(250,116,L.load,{fs:10,fw:600});
  return fig('0 0 330 122',b); },
8:()=>{ const L=T(); let b='';
  b+=`<rect x="4" y="6" width="104" height="84" rx="8" fill="${C.waterBg}"/>`+P.oil(40,40,12)+P.oil(70,58,10)+[[22,24,'Ca'],[60,22,'Mg'],[88,34,'Ca'],[30,70,'Mg'],[90,78,'Ca']].map(([x,y,s])=>`<circle cx="${x}" cy="${y}" r="9" fill="#fffdf8" stroke="${C.warn}" stroke-width="1.6"/>`+txt(x,y+3.5,s,{fs:8.5,c:C.warn})).join('');
  const sc=['#d9534f','#e8893a','#f0c419','#9acd32','#4caf50','#2e9e8f','#2a7fb8','#3f51b5','#6a3fa0'];
  sc.forEach((c,i)=>{ b+=`<rect x="${124+i*12}" y="34" width="12" height="22" fill="${c}"/>`; });
  b+=`<rect x="158" y="28" width="16" height="34" rx="3" fill="none" stroke="${C.ink}" stroke-width="2.4"/>`+txt(130,76,'3',{fs:10})+txt(166,76,'5.5–6.5',{fs:10,c:C.ok})+txt(226,76,'11',{fs:10})+txt(166,22,L.phGood,{fs:9.5,fw:600,c:C.ok});
  b+=`<g transform="translate(270 6)"><rect x="12" y="4" width="12" height="62" rx="6" fill="#fffdf8" stroke="${C.ink}" stroke-width="2"/><circle cx="18" cy="72" r="10" fill="${C.warn}" stroke="${C.ink}" stroke-width="2"/><rect x="15.5" y="26" width="5" height="44" fill="${C.warn}"/><path d="M28 14 H40 M28 26 H36 M28 38 H40 M28 50 H36" stroke="${C.ink}" stroke-width="1.4"/></g>`+txt(318,22,L.hot,{a:'start',fs:9.5,c:C.warn});
  b+=txt(56,106,L.water3[0])+txt(178,106,L.water3[1])+txt(290,106,L.water3[2]);
  return fig('0 0 352 112',b); },
9:()=>{ const L=T(); let b='';
  const leaf=x=>`<path d="M${x} 70 Q${x+20} 10 ${x+96} 20 Q${x+80} 80 ${x} 70Z" fill="${C.leaf}"/><path d="M${x} 70 Q${x+40} 40 ${x+96} 20" stroke="${C.leafDark}" stroke-width="1.6" fill="none"/>`;
  b+=leaf(8)+[[36,46,7],[70,34,8],[58,58,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#cfe7ee" stroke="#fff" stroke-width="1.2" opacity=".95"/>`).join('');
  b+=leaf(128); { const R=rng('cov'); for(let i=0;i<46;i++){ const t=R(), x=132+t*84, y=66-t*42+(R()-.5)*30; if(y<18||y>76) continue; b+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.4+R())}" fill="#cfe7ee" stroke="#fff" stroke-width=".6"/>`; } }
  b+=leaf(248)+`<path d="M258 58 Q300 30 340 26 Q332 50 300 62 Q276 70 258 66Z" fill="#cfe7ee" opacity=".9"/><path d="M262 70 v10 m0 6 v4 M276 72 v8 m0 6 v3" stroke="#8cc6d4" stroke-width="2.4" stroke-linecap="round"/>`;
  b+=txtW(56,98,L.cov[0],16,{fs:10})+txtW(176,98,L.cov[1],16,{fs:10,c:C.ok})+txtW(296,98,L.cov[2],16,{fs:10,c:C.warn});
  b+=`<circle cx="226" cy="14" r="9" fill="${C.ok}"/><path d="M222 14 l3 3 5 -6" stroke="#fff" stroke-width="2" fill="none"/>`;
  return fig('0 0 352 122',b); },
10:()=>{ const L=T(); return fig('0 0 300 70',surfactant(118,34,0,4)+txt(104,62,L.head,{fs:11,c:C.water,a:'middle'})+txt(196,62,L.tail,{fs:11,c:C.oilLine,a:'middle'})); },
11:()=>{ const L=T(); let b='';
  b+=`<g transform="translate(156 2)"><path d="M6 6 H34 L30 40 H10Z" fill="#ebe8e0" stroke="${C.part}" stroke-width="1.6"/><path d="M6 6 H34" stroke="${C.part}" stroke-width="3"/>${txt(20,30,'g',{fs:15,fw:800,c:C.part})}</g>`+txt(176,58,L.same,{fs:10,fw:700});
  b+=`<path d="M150 28 Q100 30 80 58 m-1 -9 l1 9 8 -4 M202 28 Q250 30 266 58 m-8 -5 l8 5 1 -9" stroke="${C.water}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  b+=`<g transform="translate(14 66)"><path d="M0 0 H124 V48 a6 6 0 0 1 -6 6 H6 a6 6 0 0 1 -6 -6Z" fill="#fffdf8" stroke="${C.water}" stroke-width="2.4"/><rect x="2" y="8" width="120" height="44" rx="4" fill="#cfe7ee"/><g transform="translate(16 30)">${scatter('d1',11,[['oil',3,2,3]])}</g><g transform="translate(108 30)">${scatter('d2',11,[['oil',3,2,3]])}</g></g>`+txt(76,102,'300 L',{fs:16,fw:800,c:C.water});
  b+=`<g transform="translate(232 60) scale(1.1)">`+SPRAYER[2].replace(/<svg[^>]*>|<\/svg>/g,'')+`</g><rect x="262" y="84" width="22" height="16" rx="3" fill="${C.oil}" stroke="${C.oilLine}" stroke-width="1.6"/>`+txt(312,98,'15 L',{fs:16,fw:800,c:C.water});
  b+=txt(76,136,L.drone[0],{fs:11})+txt(272,136,L.drone[1],{fs:11})+txt(272,150,L.conc,{fs:10,c:C.warn});
  return fig('0 0 352 156',b); },
12:()=>`<div style="text-align:center">${SPRAYER[2].replace('width="64" height="44"','width="128" height="88"')}</div>`
};
function sciFigure(i){ try{ return SCI[i]?SCI[i]():''; }catch(e){ return ''; } }

/* ---------- view banners (textless) ---------- */
function heroLib(){
  const codes=[['EC','solv'],['SC','sus'],['WG','gran'],['SL','sol'],['CS','cap'],['OD','od'],['EW','emu2']];
  let b=`<rect x="0" y="76" width="360" height="8" rx="2" fill="#b98a5a"/><rect x="0" y="84" width="360" height="4" fill="#8b6b4a"/>`;
  codes.forEach(([c,k],i)=>{ const x=14+i*49, h=[60,52,46,58,50,56,54][i], y=76-h;
    if(k==='gran'){ b+=`<path d="M${x} ${y+6} H${x+36} L${x+33} 76 H${x+3}Z" fill="#ebe8e0" stroke="${C.part}" stroke-width="1.6"/><path d="M${x} ${y+6} H${x+36}" stroke="${C.part}" stroke-width="3"/>`+P.gran(x+12,y+40,5,rng(c))+P.gran(x+24,y+46,5,rng(c+1))+txt(x+18,y+24,c,{fs:10,fw:800,c:C.ink}); return; }
    const fill={solv:C.solvent,emu:C.milk,sus:'#dcdcd4',sol:'#cfe7ee',cap:C.waterBg,od:C.oilBg,emu2:C.milk}[k];
    b+=`<rect x="${x+11}" y="${y-8}" width="14" height="9" rx="2" fill="${C.water}"/><rect x="${x}" y="${y}" width="36" height="${h}" rx="7" fill="#fffdf8" stroke="${C.line}" stroke-width="2"/><rect x="${x+3}" y="${y+18}" width="30" height="${h-21}" rx="5" fill="${fill}"/>`;
    const R=rng(c); const inner=k==='emu'||k==='emu2'?(i=>P.oil(x+8+R()*20,y+24+R()*(h-30),2.4)):k==='sus'?(()=>P.part(x+8+R()*20,y+24+R()*(h-30),2.4,R)):k==='cap'?(()=>P.cap(x+9+R()*18,y+26+R()*(h-34),3.6)):k==='od'?(()=>P.part(x+8+R()*20,y+24+R()*(h-30),2.4,R)):k==='solv'?(()=>P.disA(x+8+R()*20,y+24+R()*(h-30))):(()=>P.dis(x+8+R()*20,y+24+R()*(h-30)));
    for(let n=0;n<(k==='cap'?3:k==='solv'?14:6);n++) b+=inner();
    b+=`<rect x="${x+4}" y="${y+4}" width="28" height="12" rx="2" fill="#fff"/>`+txt(x+18,y+14,c,{fs:10,fw:800,c:C.water});
  });
  return b;
}
function heroPick(){
  let b=`<rect x="0" y="80" width="360" height="10" rx="3" fill="#cfe3c9"/>`;
  b+=`<path d="M60 80 V50" stroke="#7a5a3a" stroke-width="7"/><circle cx="60" cy="36" r="26" fill="${C.leaf}"/><circle cx="42" cy="44" r="16" fill="${C.leafDark}"/><circle cx="78" cy="42" r="16" fill="#6faa69"/>`+
     [[50,30],[70,48],[44,52]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="5" fill="#a8b53b"/><path d="M-4 -2 l-2 -1 M4 -2 l2 -1 M0 -5 v-2" stroke="#6b7420" stroke-width="1.2"/></g>`).join('');
  b+=`<g transform="translate(92 0) scale(.9)">`+SPRAYER[2].replace(/<svg[^>]*>|<\/svg>/g,'')+`</g>`;
  const pod=[[200,40,'1',C.water],[150,54,'2','#6c9aa5'],[250,62,'3','#a6c2c8']];
  pod.forEach(([x,y,n,c])=>{ b+=`<rect x="${x}" y="${y}" width="46" height="${80-y}" rx="3" fill="${c}"/>`+txt(x+23,y+18,n,{fs:15,fw:800,c:'#fff'}); });
  b+=`<g transform="translate(211 6)"><rect x="6" y="0" width="12" height="7" rx="2" fill="${C.ink}"/><rect x="0" y="6" width="24" height="28" rx="5" fill="#fffdf8" stroke="${C.line}" stroke-width="2"/><rect x="3" y="16" width="18" height="15" rx="3" fill="${C.milk}"/>${P.oil(9,22,2.4)}${P.oil(15,27,2.4)}</g>`;
  b+=`<path d="M300 20 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1Z" fill="${C.oil}"/>`;
  return b;
}
function heroMix(){
  let b=`<rect x="0" y="82" width="360" height="6" rx="3" fill="#dfe6e4"/>`;
  b+=`<path d="M120 20 H240 V74 a8 8 0 0 1 -8 8 H128 a8 8 0 0 1 -8 -8Z" fill="#fffdf8" stroke="${C.water}" stroke-width="3"/><path d="M122.5 38 H237.5 V74 a5.5 5.5 0 0 1 -5.5 5.5 H128 a5.5 5.5 0 0 1 -5.5 -5.5Z" fill="#cfe7ee"/><path d="M114 20 H246" stroke="${C.water}" stroke-width="4" stroke-linecap="round"/>`;
  b+=`<path d="M160 62 a20 7 0 1 0 40 0" fill="none" stroke="${C.water}" stroke-width="2" stroke-dasharray="4 3"/><path d="M196 58 l5 4 -6 2" fill="none" stroke="${C.water}" stroke-width="2"/>`;
  const items=[[20,'#ebe8e0','1'],[60,'#bdb8ab','2'],[280,C.oil,'3'],[320,'#bfe0e8','4']];
  items.forEach(([x,c,n],i)=>{ b+=`<rect x="${x+8}" y="20" width="12" height="7" rx="2" fill="${C.ink}"/><rect x="${x}" y="26" width="28" height="40" rx="6" fill="#fffdf8" stroke="${C.line}" stroke-width="2"/><rect x="${x+3}" y="38" width="22" height="25" rx="4" fill="${c}"/><circle cx="${x+14}" cy="78" r="8" fill="${C.water}"/>`+txt(x+14,82,n,{fs:10,fw:800,c:'#fff'}); });
  b+=`<path d="M92 44 Q108 30 124 34 m-6 -6 l6 6 -8 2" stroke="${C.water}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M276 44 Q256 30 238 34 m6 -6 l-6 6 8 2" stroke="${C.water}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  return b;
}
function heroSci(){
  let b=`<rect x="0" y="82" width="360" height="6" rx="3" fill="#dfe6e4"/>`;
  /* microscope */
  b+=`<g transform="translate(40 4)"><rect x="0" y="70" width="60" height="8" rx="3" fill="${C.ink}"/><path d="M40 70 V30" stroke="${C.ink}" stroke-width="8"/><rect x="8" y="48" width="44" height="6" rx="2" fill="${C.water}"/><g transform="rotate(-25 30 20)"><rect x="22" y="0" width="14" height="40" rx="3" fill="${C.water}"/><rect x="20" y="-4" width="18" height="8" rx="2" fill="${C.ink}"/></g></g>`;
  b+=`<path d="M108 30 Q130 20 150 34" stroke="${C.line}" stroke-width="2" stroke-dasharray="4 3" fill="none"/>`;
  b+=`<g transform="translate(190 44) scale(.68)"><circle r="58" fill="#fffdf8" stroke="${C.line}" stroke-width="3"/>${bg(C.waterBg)}${scatter('hero',LR,[['oil',7,5,9],['part',6,5,8],['cap',4,7,9]])}</g>`;
  /* flask */
  b+=`<g transform="translate(270 10)"><path d="M18 0 H38 V6 H34 V28 L52 64 a6 6 0 0 1 -5 9 H9 a6 6 0 0 1 -5 -9 L22 28 V6 H18Z" fill="#fffdf8" stroke="${C.ink}" stroke-width="2"/><path d="M12 48 H44 L50 64 a4 4 0 0 1 -4 6 H10 a4 4 0 0 1 -4 -6Z" fill="#cfe7ee"/>${P.oil(18,58,3)}${P.oil(32,62,3.5)}${P.oil(26,52,2.4)}</g>`;
  return b;
}
const HERO={lib:heroLib,pick:heroPick,mix:heroMix,sci:heroSci};
function renderHeroes(){ document.querySelectorAll('[data-hero]').forEach(el=>{ if(el.dataset.done) return; const f=HERO[el.dataset.hero]; if(f){ el.innerHTML=`<svg viewBox="0 0 360 92" aria-hidden="true">${f()}</svg>`; el.dataset.done='1'; } }); }

/* group header icons in the library */
const GRP_ICON={emu:'EW',sus:'SC',cap:'CS',sol:'SL',ulv:'UL',dry:'GR'};
function grpIcon(g){ const c=GRP_ICON[g]; return c?microThumb(c,26):''; }

/* ---------- card header icons: packaging + contents badge ---------- */
const PACK={EC:'bottle',EW:'bottle',ME:'bottle',SC:'bottle',SE:'bottle',OD:'bottle',CS:'bottle',ZC:'bottle',ZW:'bottle',ZE:'bottle',EO:'bottle',DC:'bottle',SL:'bottle',
  ES:'seedbottle',OL:'can',OF:'can',UL:'can',WP:'sachet',SP:'sachet',EP:'sachet',DP:'sachet',WG:'tub',SG:'tub',EG:'tub',GR:'sack'};
const FILL={EC:C.solvent,EW:C.milk,ME:'#eef4f0',SC:'#dcdcd4',SE:'#e4dccb',OD:C.oilBg,CS:C.waterBg,ZC:'#dde3e1',ZW:'#e6ecea',ZE:'#e2e3dc',EO:C.oilBg,DC:'#f4ecd8',SL:'#cfe7ee',ES:'#e9b3c6',OL:C.oilBg,OF:'#efd59a',UL:'#f3d88c',
  WP:'#e2ddd0',SP:'#e6eef0',EP:'#eae4d2',DP:'#e2ddd0',WG:C.gran,SG:'#cfe0e4',EG:'#ecdcb2',GR:'#c9b48f'};
function packSVG(kind,fill,code){
  const lbl=`<rect x="11" y="27" width="20" height="9" rx="1.5" fill="#fff" opacity=".9"/><path d="M14 31.5 H28" stroke="${C.water}" stroke-width="1.6"/>`;
  if(kind==='bottle'||kind==='seedbottle') return `<rect x="15" y="4" width="12" height="6" rx="1.5" fill="${C.water}"/><path d="M16 10 H26 V13 Q35 15 35 23 V46 a4 4 0 0 1 -4 4 H11 a4 4 0 0 1 -4 -4 V23 Q7 15 16 13Z" fill="#fffdf8" stroke="${C.line}" stroke-width="2"/><path d="M8.5 22 H33.5 V46 a3 3 0 0 1 -3 3 H11.5 a3 3 0 0 1 -3 -3Z" fill="${fill}"/>`+lbl+
    (kind==='seedbottle'?[[6,51],[14,53],[22,52]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="2.6" fill="#c2577a" stroke="#8e3556" stroke-width=".8"/>`).join(''):'');
  if(kind==='can') return `<path d="M26 8 L34 2 L36 5 L29 10Z" fill="${C.ink}"/><path d="M8 12 H28 L32 16 V48 a3 3 0 0 1 -3 3 H11 a3 3 0 0 1 -3 -3Z" fill="${fill}" stroke="${C.oilLine}" stroke-width="2"/><rect x="12" y="8" width="10" height="5" rx="1.5" fill="${C.oilLine}"/><path d="M10 20 H30" stroke="${C.oilLine}" stroke-width="1" opacity=".6"/>`+lbl;
  if(kind==='sachet') return `<path d="M7 9 l3 -3 3 3 3 -3 3 3 3 -3 3 3 3 -3 3 3 3 -3 V48 a3 3 0 0 1 -3 3 H10 a3 3 0 0 1 -3 -3Z" fill="#dfe7e5" stroke="${C.line}" stroke-width="2" stroke-linejoin="round"/><rect x="10" y="14" width="22" height="34" rx="3" fill="${fill}"/><path d="M12 18 L18 44" stroke="#fff" stroke-width="2" opacity=".5"/>`+lbl;
  if(kind==='tub') return `<rect x="5" y="10" width="32" height="7" rx="2" fill="${C.water}"/><path d="M7 17 H35 L32 50 H10Z" fill="#fffdf8" stroke="${C.line}" stroke-width="2"/><path d="M9 24 H33 L31 48 H11Z" fill="${fill}"/>`+[[15,40],[22,44],[28,39],[19,34]].map(([x,y],i)=>P.gran(x,y,3,rng(code+i))).join('')+`<rect x="11" y="21" width="20" height="8" rx="1.5" fill="#fff" opacity=".9"/><path d="M14 25 H28" stroke="${C.water}" stroke-width="1.6"/>`;
  if(kind==='sack') return `<path d="M9 8 Q21 4 33 8 L31 14 Q38 30 35 46 a4 4 0 0 1 -4 4 H11 a4 4 0 0 1 -4 -4 Q4 30 11 14Z" fill="${fill}" stroke="#8b6b4a" stroke-width="2"/><path d="M11 14 Q21 17 31 14" stroke="#8b6b4a" stroke-width="2" fill="none"/>`+lbl;
  return '';
}
function headIcon(code,size){
  const sc=SP[code]; const k=PACK[code]; if(!sc||!k) return '';
  const s=size||50;
  return `<svg class="hicon" width="${s}" height="${s}" viewBox="0 0 56 56" aria-hidden="true">${packSVG(k,FILL[code],code)}`+
    `<g transform="translate(42 41)"><circle r="14" fill="#fffdf8" stroke="${C.line}" stroke-width="1.6"/><g transform="scale(.235)">${sc[0](code+'b')}</g></g></svg>`;
}

/* ---------- option icons (40x40, textless) ---------- */
const ic=b=>`<svg class="oicon" width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">${b}</svg>`;
const leafP=(x,y,sc,col)=>`<g transform="translate(${x} ${y}) scale(${sc||1})"><path d="M-14 10 Q-12 -10 14 -12 Q12 10 -14 10Z" fill="${col||C.leaf}"/><path d="M-14 10 Q0 -2 14 -12" stroke="${C.leafDark}" stroke-width="1.4" fill="none"/></g>`;
const skipI=ic(`<circle cx="20" cy="20" r="13" fill="none" stroke="${C.line}" stroke-width="3" stroke-dasharray="5 4"/>`);
const bug=(x,y,sc,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot||0}) scale(${sc||1})"><path d="M-6 -4 l-5 -3 M-6 0 h-6 M-6 4 l-5 3 M6 -4 l5 -3 M6 0 h6 M6 4 l5 3 M-2 -9 l-3 -4 M2 -9 l3 -4" stroke="${C.ink}" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="0" cy="2" rx="7" ry="9" fill="#a8432a"/><circle cx="0" cy="-8" r="3.6" fill="${C.ink}"/><path d="M0 -6 V11" stroke="${C.ink}" stroke-width="1"/><circle cx="-3" cy="2" r="1.4" fill="${C.ink}"/><circle cx="3" cy="5" r="1.4" fill="${C.ink}"/></g>`;
const shield=(x,y,sc)=>`<g transform="translate(${x} ${y}) scale(${sc||1})"><path d="M0 -10 L9 -6 V1 Q9 8 0 12 Q-9 8 -9 1 V-6Z" fill="${C.water}"/><path d="M-4 1 l3 3 5 -6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
const clock=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf8" stroke="${C.water}" stroke-width="2"/><path d="M${x} ${y} V${y-r*.6} M${x} ${y} H${x+r*.5}" stroke="${C.ink}" stroke-width="1.8" stroke-linecap="round"/>`;
const sun=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f0b429"/>`+[0,45,90,135,180,225,270,315].map(a=>{const q=a*Math.PI/180;return `<path d="M${f1(x+Math.cos(q)*(r+2))} ${f1(y+Math.sin(q)*(r+2))} L${f1(x+Math.cos(q)*(r+5))} ${f1(y+Math.sin(q)*(r+5))}" stroke="#f0b429" stroke-width="2" stroke-linecap="round"/>`;}).join('');
const dropP=(x,y,sc,col,line)=>`<g transform="translate(${x} ${y}) scale(${sc||1})"><path d="M0 -12 C-4 -5 -8 -1 -8 4 a8 8 0 0 0 16 0 C8 -1 4 -5 0 -12Z" fill="${col}" stroke="${line||'none'}" stroke-width="1.2"/><ellipse cx="-3" cy="2" rx="1.6" ry="2.6" fill="#fff" opacity=".6"/></g>`;
const spots=(pts,c)=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c||'#7a4a2a'}"/>`).join('');
const OI={
  kinds:[ic(leafP(20,21,1.15)+spots([[16,20,2.6],[22,16,2],[12,26,1.8]],'#7a4a2a')+spots([[16,20,1],[22,16,.8]],'#c9b48f')), ic(leafP(20,24,1.1)+bug(22,15,.95,20))],
  purpose:[skipI, ic(leafP(16,24,1)+shield(28,14,1)), ic(leafP(18,22,1.1)+spots([[16,20,2.8]],'#7a4a2a')+`<circle cx="29" cy="11" r="7" fill="${C.ok}"/><path d="M29 7 V15 M25 11 H33" stroke="#fff" stroke-width="2.4"/>`),
    ic(leafP(18,22,1.1)+spots([[10,26,2.6],[16,20,3.2],[22,15,2.6],[18,26,2],[24,21,2]],'#6b3a1e')+`<circle cx="30" cy="10" r="7" fill="${C.warn}"/><path d="M27 7 l6 6 M33 7 l-6 6" stroke="#fff" stroke-width="2.2"/>`)],
  purposeI:[skipI, ic(bug(18,22,1,170)+`<path d="M30 6 L25 17 H31 L26 28" stroke="${C.oil}" stroke-width="3" fill="none" stroke-linejoin="round"/>`),
    ic(leafP(17,24,1.1)+`<path d="M7 26 Q14 14 27 13" stroke="#fff" stroke-width="3" opacity=".7" fill="none"/>`+clock(30,11,7)),
    ic(`<path d="M18 38 V12" stroke="${C.leafDark}" stroke-width="3"/><path d="M18 22 Q6 18 4 8 Q16 10 18 18Z M18 16 Q28 10 34 2 Q34 14 18 20Z" fill="${C.leaf}"/><path d="M14 36 V28 m-3 3 l3 -3 3 3" stroke="${C.water}" stroke-width="2" fill="none"/><ellipse cx="28" cy="30" rx="4.5" ry="3.4" fill="#9cbf3b"/><path d="M24 30 l-3 2 M32 30 l3 2 M26 27 l-1 -3" stroke="#6b7420" stroke-width="1.2"/>`)],
  ai:[skipI, ic(dropP(20,22,1.25,C.oil,C.oilLine)), ic(P.part(20,20,12,rng('ai2'))), ic(dropP(20,22,1.25,'#a9d6e2',C.water)+P.dis(17,25)+P.dis(23,22)+P.dis(20,28)+P.dis(22,18))],
  pri:[
    ic(leafP(18,24,1.1)+`<path d="M30 4 V18 m-5 -5 l5 5 5 -5" stroke="${C.water}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`),
    ic(leafP(18,24,1.1)+`<path d="M6 28 Q14 12 32 10" stroke="${C.oil}" stroke-width="3" fill="none" opacity=".8"/>`+shield(31,28,.8)),
    ic(`<path d="M8 14 a6 6 0 0 1 8 -7 a7 7 0 0 1 13 2 a5 5 0 0 1 2 10 H10 a5 5 0 0 1 -2 -5Z" fill="#b8c9cf"/><path d="M12 22 l-2 4 M20 22 l-2 4 M28 22 l-2 4" stroke="${C.water}" stroke-width="2" stroke-linecap="round"/>`+leafP(20,32,.8)+`<circle cx="21" cy="29" r="2.2" fill="${C.oil}"/>`),
    ic(`<circle cx="20" cy="12" r="7" fill="#e0b48c"/><path d="M8 38 Q8 22 20 22 Q32 22 32 38Z" fill="${C.water}"/><path d="M14 13 Q20 19 26 13 V16 Q20 22 14 16Z" fill="#fffdf8" stroke="${C.line}" stroke-width="1"/><rect x="13" y="7" width="14" height="3" rx="1.5" fill="${C.ink}" opacity=".6"/>`),
    ic(sun(11,11,5)+`<rect x="23" y="6" width="8" height="24" rx="4" fill="#fffdf8" stroke="${C.ink}" stroke-width="1.6"/><circle cx="27" cy="31" r="6" fill="${C.warn}" stroke="${C.ink}" stroke-width="1.6"/><rect x="25.5" y="16" width="3" height="14" fill="${C.warn}"/>`),
    ic(`<path d="M20 38 V24" stroke="${C.leafDark}" stroke-width="2.4"/><circle cx="20" cy="17" r="11" fill="#9cbf3b"/><path d="M14 15 l-2 -2 M20 10 v-3 M26 15 l2 -2 M16 22 l-2 2 M24 22 l2 2" stroke="#6b7420" stroke-width="1.4" stroke-linecap="round"/><circle cx="31" cy="30" r="7" fill="${C.ok}"/><path d="M28 30 l2.4 2.4 4 -4.6" stroke="#fff" stroke-width="2" fill="none"/>`),
    ic(`<path d="M10 8 H30 L27 36 H13Z" fill="#fffdf8" stroke="${C.ink}" stroke-width="1.8"/><path d="M11.4 18 H28.6 L27 36 H13Z" fill="#cfe7ee"/><path d="M24 14 h4 M24 20 h4 M24 26 h4 M24 32 h3" stroke="${C.water}" stroke-width="1.6"/>`),
    ic(`<path d="M8 12 H32 V32 a4 4 0 0 1 -4 4 H12 a4 4 0 0 1 -4 -4Z" fill="#cfe7ee" stroke="${C.water}" stroke-width="2"/><path d="M14 26 a6 3 0 1 0 12 0" stroke="${C.water}" stroke-width="1.6" fill="none"/><path d="M5 5 L35 35" stroke="${C.warn}" stroke-width="3" stroke-linecap="round"/>`),
    ic(`<rect x="4" y="14" width="16" height="10" rx="2" fill="${C.ink}"/><path d="M20 16 H26 L30 12 V26 L26 22 H20Z" fill="#9aa9a5"/><path d="M31 15 L38 10 M31 19 L39 19 M31 23 L38 28" stroke="#8cc6d4" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="30" r="5" fill="none" stroke="${C.ok}" stroke-width="2"/><path d="M9.6 30 l1.8 1.8 3 -3.4" stroke="${C.ok}" stroke-width="1.6" fill="none"/>`),
    ic(`<circle cx="16" cy="22" r="11" fill="#f0c44c" stroke="${C.oilLine}" stroke-width="2"/><circle cx="25" cy="17" r="11" fill="#f6d36b" stroke="${C.oilLine}" stroke-width="2"/><text x="25" y="20.5" text-anchor="middle" font-size="9" font-weight="800" fill="#7a5210">RM</text>`),
    ic(`<path d="M4 16 L8 6 H32 L36 16Z" fill="${C.warn}"/><path d="M4 16 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0" fill="#fffdf8" stroke="${C.warn}" stroke-width="1.4"/><rect x="7" y="18" width="26" height="18" fill="#fffdf8" stroke="${C.ink}" stroke-width="1.6"/><rect x="11" y="24" width="7" height="12" fill="${C.water}"/><rect x="22" y="23" width="7" height="6" fill="#cfe7ee" stroke="${C.water}" stroke-width="1"/>`)],
  stages:[ic(`<path d="M20 38 V22" stroke="#7a5a3a" stroke-width="4"/><circle cx="20" cy="15" r="12" fill="${C.leaf}"/><circle cx="12" cy="20" r="7" fill="${C.leafDark}"/><circle cx="28" cy="19" r="7" fill="#6faa69"/>`),
    ic(`<path d="M20 38 V16" stroke="${C.leafDark}" stroke-width="2.6"/><path d="M20 26 Q8 24 6 14 Q18 16 20 24Z" fill="${C.leaf}"/><path d="M20 20 Q30 14 34 4 Q24 6 20 16Z" fill="#c98f6a"/><path d="M20 16 Q16 8 18 2 Q22 8 20 14Z" fill="#e2a782"/>`),
    ic(`<path d="M6 8 Q20 12 34 8" stroke="#7a5a3a" stroke-width="2.6" fill="none"/><path d="M12 10 V16 M26 10 V20" stroke="#7a5a3a" stroke-width="1.4"/>`+[0,72,144,216,288].map(a=>{const q=a*Math.PI/180;return `<ellipse cx="${f1(12+Math.cos(q)*4)}" cy="${f1(21+Math.sin(q)*4)}" rx="3" ry="2.2" transform="rotate(${a} ${f1(12+Math.cos(q)*4)} ${f1(21+Math.sin(q)*4)})" fill="#f7f1d8" stroke="#d9c98c" stroke-width=".8"/>`;}).join('')+`<circle cx="12" cy="21" r="2" fill="#e0b13a"/><circle cx="26" cy="27" r="7" fill="#9cbf3b"/><path d="M21 25 l-2 -1 M26 20 v-2 M31 25 l2 -1" stroke="#6b7420" stroke-width="1.2"/>`)],
  stores:[ic(`<path d="M4 18 L20 6 L36 18" stroke="${C.water}" stroke-width="3" fill="none" stroke-linejoin="round"/><rect x="8" y="17" width="24" height="19" fill="#fffdf8" stroke="${C.water}" stroke-width="2"/><path d="M20 21 V33 M14.8 24 L25.2 30 M25.2 24 L14.8 30" stroke="#5aa9c4" stroke-width="2" stroke-linecap="round"/>`),
    ic(sun(31,8,4)+`<path d="M2 18 L20 10 L38 18" fill="#b9c2c4" stroke="#7d878a" stroke-width="1.6"/><path d="M6 17 V36 H34 V17" fill="#e8ecec" stroke="#7d878a" stroke-width="1.6"/><path d="M14 30 q2 -3 0 -6 q-2 -3 0 -6 M20 30 q2 -3 0 -6 q-2 -3 0 -6 M26 30 q2 -3 0 -6 q-2 -3 0 -6" stroke="${C.warn}" stroke-width="1.6" fill="none"/>`),
    ic(sun(28,10,6)+`<rect x="7" y="17" width="6" height="4" fill="${C.water}"/><rect x="4" y="20" width="12" height="16" rx="3" fill="#fffdf8" stroke="${C.line}" stroke-width="1.6"/><rect x="5.5" y="26" width="9" height="8.5" rx="2" fill="${C.oil}"/><path d="M18 36 H38" stroke="#c9b48f" stroke-width="3"/>`)],
  ages:[1,2,3].map(n=>ic([...Array(n)].map((_,i)=>`<g transform="translate(${10-(n-1)*3+i*6} ${6+i*3})"><rect width="18" height="20" rx="2" fill="#fffdf8" stroke="${C.water}" stroke-width="1.6"/><rect width="18" height="5" rx="2" fill="${i===n-1?C.warn:C.water}"/></g>`).join('')))
};
const MIXI={cond:ic(`<rect x="14" y="4" width="10" height="5" rx="1.5" fill="${C.water}"/><rect x="10" y="9" width="18" height="27" rx="4" fill="#fffdf8" stroke="${C.line}" stroke-width="1.6"/><rect x="12" y="18" width="14" height="16" rx="2" fill="#d6ecf1"/><circle cx="30" cy="28" r="7" fill="#fffdf8" stroke="${C.warn}" stroke-width="1.6"/><text x="30" y="31" text-anchor="middle" font-size="7" font-weight="800" fill="${C.warn}">Ca</text><path d="M25 33 L35 23" stroke="${C.warn}" stroke-width="1.6"/>`),
  adj:ic(`<rect x="17" y="2" width="8" height="8" rx="4" fill="${C.warn}"/><path d="M18 10 H24 L22.5 28 H19.5Z" fill="#fffdf8" stroke="${C.ink}" stroke-width="1.4"/>`+dropP(21,35,.42,'#7fb27a')),
  foliar:ic(leafP(20,20,1.1)+[[14,22],[20,17],[25,13],[18,26]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#e0e8f0" stroke="#8aa0b4" stroke-width=".8"/>`).join('')),
  oil:ic(dropP(20,22,1.25,C.oil,C.oilLine)),
  humic:ic(`<rect x="15" y="4" width="10" height="5" rx="1.5" fill="${C.ink}"/><rect x="11" y="9" width="18" height="27" rx="4" fill="#fffdf8" stroke="${C.line}" stroke-width="1.6"/><rect x="13" y="16" width="14" height="18" rx="2" fill="#5c3b1e"/>`),
  faa:ic(`<path d="M6 20 Q16 8 28 20 Q16 32 6 20Z" fill="#8aa6b4"/><path d="M28 20 L36 13 V27Z" fill="#8aa6b4"/><circle cx="12" cy="18" r="1.6" fill="${C.ink}"/><path d="M16 14 q3 6 0 12" stroke="#fff" stroke-width="1.2" fill="none"/>`),
  neem:ic(`<path d="M6 34 Q20 20 34 6" stroke="${C.leafDark}" stroke-width="1.8" fill="none"/>`+[[10,30,-40],[16,24,-40],[22,18,-40],[28,12,-40]].map(([x,y,r])=>`<ellipse cx="${x-4}" cy="${y-4}" rx="5" ry="2" transform="rotate(${r+90} ${x-4} ${y-4})" fill="${C.leaf}"/><ellipse cx="${x+4}" cy="${y+4}" rx="5" ry="2" transform="rotate(${r+90} ${x+4} ${y+4})" fill="${C.leaf}"/>`).join('')),
  orange:ic(`<circle cx="20" cy="23" r="13" fill="#f0952a"/><circle cx="16" cy="19" r="3" fill="#fff" opacity=".35"/><path d="M20 10 Q24 4 30 6 Q26 12 20 10Z" fill="${C.leaf}"/>`),
  dish:ic(`<rect x="13" y="4" width="8" height="6" rx="1.5" fill="${C.ink}"/><path d="M11 10 H23 L26 36 H8Z" fill="#9fd36a" stroke="${C.ink}" stroke-width="1.4"/><circle cx="30" cy="10" r="4" fill="#fffdf8" stroke="#8cc6d4"/><circle cx="34" cy="18" r="3" fill="#fffdf8" stroke="#8cc6d4"/><circle cx="28" cy="20" r="2.4" fill="#fffdf8" stroke="#8cc6d4"/>`)};
function addIcon(el,svg,stack){ if(!el||!svg||el.querySelector('.oicon,.hicon')) return;
  const wrap=document.createElement('span'); wrap.innerHTML=svg; const node=wrap.firstChild;
  if(el.tagName==='LABEL'){ const inp=el.querySelector('input'); inp?inp.after(node):el.prepend(node); el.classList.add('hasicon'); }
  else { if(!el.querySelector(':scope>span')) el.innerHTML=`<span>${el.innerHTML}</span>`; el.prepend(node); el.classList.add(stack?'stackicon':'withicon'); } }
function decorateSeg(container,icons){ if(!container) return; const seg=container.querySelector('.seg')||container; const cols=(seg.style.gridTemplateColumns.match(/repeat\((\d+)/)||[])[1]||1;
  seg.querySelectorAll(':scope>button').forEach((b,i)=>{ const m=(b.getAttribute('onclick')||'').match(/'(\d+)'\)\s*$/); addIcon(b,icons[m?+m[1]:i],+cols>1); }); }
function decoratePick(){
  const kind=sessionStorage.getItem('fx_kind')||'0', g=id=>document.getElementById(id);
  decorateSeg(g('kind'),OI.kinds); decorateSeg(g('purpose'),kind==='1'?OI.purposeI:OI.purpose); decorateSeg(g('aiType'),OI.ai);
  g('priList')&&g('priList').querySelectorAll('label.opt').forEach((l,i)=>addIcon(l,OI.pri[i]));
}
function decorateMix(){
  const g=id=>document.getElementById(id); decorateSeg(g('stageSel'),OI.stages);
  g('mixList')&&g('mixList').querySelectorAll('label.opt,button.opt').forEach(l=>{ const inp=l.querySelector('input'); const k=inp?inp.name.replace('mix-',''):'dish';
    if(typeof SP!=='undefined'&&SP[k]) return; const svg=MIXI[k]; const sp=l.querySelector(':scope>span'); if(l.tagName==='LABEL'&&sp&&svg&&!sp.querySelector('.oicon,.hicon')){ (sp.querySelector(':scope>b')||sp).insertAdjacentHTML('afterbegin',svg.replace(/^<svg class="(oicon|hicon)"/,'<svg class="$1 inl"')); return; } if(l.tagName==='BUTTON'){ if(!l.querySelector('.oicon')){ l.querySelector('.x')&&l.querySelector('.x').remove(); l.insertAdjacentHTML('afterbegin',svg); l.classList.add('withicon'); } } else addIcon(l,svg); });
}
function decorateSci(){
  document.querySelectorAll('#sciList .seg').forEach(seg=>{ const b=seg.querySelector('button'); const oc=b&&b.getAttribute('onclick')||'';
    if(oc.includes("bottleSet('store'")) decorateSeg(seg,OI.stores); else if(oc.includes("bottleSet('age'")) decorateSeg(seg,OI.ages); });
}
function emptyArt(kind){
  if(kind==='pick') return `<svg class="emptyart" width="96" height="72" viewBox="0 0 96 72" aria-hidden="true"><rect x="20" y="6" width="56" height="62" rx="6" fill="#fffdf8" stroke="${C.line}" stroke-width="2"/><rect x="36" y="2" width="24" height="9" rx="3" fill="${C.water}"/>`+[0,1,2].map(i=>`<rect x="28" y="${20+i*15}" width="9" height="9" rx="2" fill="${i===0?C.water:'#fff'}" stroke="${C.water}" stroke-width="1.6"/>${i===0?'<path d="M30 '+(24.5)+' l2 2 3.4 -4" stroke="#fff" stroke-width="1.6" fill="none"/>':''}<rect x="42" y="${22+i*15}" width="${26-i*6}" height="4" rx="2" fill="${C.line}"/>`).join('')+`</svg>`;
  return `<svg class="emptyart" width="96" height="72" viewBox="0 0 96 72" aria-hidden="true"><path d="M24 14 H72 V60 a6 6 0 0 1 -6 6 H30 a6 6 0 0 1 -6 -6Z" fill="#fffdf8" stroke="${C.water}" stroke-width="2.6"/><path d="M20 14 H76" stroke="${C.water}" stroke-width="3.4" stroke-linecap="round"/><path d="M26 50 H70 V60 a4 4 0 0 1 -4 4 H30 a4 4 0 0 1 -4 -4Z" fill="#cfe7ee"/><path d="M48 24 v14 m-6 -6 l6 6 6 -6" stroke="${C.oil}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

Object.assign(window,{decoratePick,decorateMix,decorateSci,emptyArt,headIcon,microHTML,microThumb,stepIcon,bottleIcon,sprayerIcon,decorateSprayers,sciFigure,renderHeroes,grpIcon});
})();
