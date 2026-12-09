'use strict';
/* ===== visualizations ===== */
const VZ={};
const VS={};
const FLASK="M70 16H130V80L182 188Q190 208 170 214H30Q10 208 18 188L70 80Z";
function flaskG(id,color,level,tx,ty,sc,extra){
  return `<g transform="translate(${tx} ${ty}) scale(${sc})"><defs><clipPath id="${id}"><path d="${FLASK}"/></clipPath></defs><rect x="0" y="${level}" width="200" height="130" fill="${color}" clip-path="url(#${id})" style="transition:y .4s ease-out"/><g clip-path="url(#${id})">${extra||''}</g><path d="${FLASK}" fill="none" stroke="#101820" stroke-width="4" stroke-linejoin="round"/><rect x="60" y="8" width="80" height="12" rx="6" fill="#fff" stroke="#101820" stroke-width="4"/></g>`;
}
function ionDot(x,y,fill,sign){return `<g><circle cx="${x}" cy="${y}" r="8" fill="${fill}" stroke="#101820" stroke-width="2"/>${sign?`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="14" font-weight="800" fill="#101820">${sign}</text>`:''}</g>`}
function solveH(fn){let lo=-14,hi=0;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(fn(Math.pow(10,m))>0)hi=m;else lo=m}return Math.pow(10,(lo+hi)/2)}
const KA=1.74e-5,KW=1e-14;
function titrPH(mode,Vb){
  const Va=25,na=2.5,nb=0.1*Vb,V=Va+Vb;
  if(mode===0){const d=na-nb;if(Math.abs(d)<1e-9)return 7;return d>0?-lg(d/V):14+lg(-d/V)}
  const cNa=nb/V,cT=na/V;
  const h=solveH(h=>h+cNa-cT*KA/(KA+h)-KW/h);return -lg(h);
}
function bufPH(pKa,a,b,x){
  if(x>=0){if(b-x>1e-9)return pKa+lg((b-x)/(a+x));const ex=x-b;return ex<1e-9?0.5*(pKa-lg(0.01*(a+b))):-lg(ex*0.01)}
  const y=-x;if(a-y>1e-9)return pKa+lg((b+y)/(a-y));const ex=y-a;return ex<1e-9?7+0.5*(pKa+lg(0.01*(a+b))):14+lg(ex*0.01);
}
function waterPH(x){if(x===0)return 7;return x>0?-lg(x*0.01):14+lg(-x*0.01)}

/* --- 1. solutions --- */
const SUBS=[['NaCl',58.44],['KCl',74.55],['NaHCO₃',84.01],['C₆H₁₂O₆',180.16]];
VZ.sol={
 init:()=>({s:0,m:9,V:0.5}),
 ctl:(vs,L,f,T)=>[{k:'s',type:'select',label:T('Речовина','Substance'),opts:SUBS.map((x,i)=>[i,x[0]+' · M = '+f(x[1],2)])},
  {k:'m',label:T('Маса, г','Mass, g'),min:0.5,max:60,step:0.5,fmt:v=>f(v,1)+' g'},
  {k:'V',label:T('Об’єм, л','Volume, L'),min:0.1,max:1,step:0.05,fmt:v=>f(v,2)+' L'}],
 draw(vs,L,f,T){
  const M=SUBS[vs.s][1],n=vs.m/M,C=n/vs.V,hL=40+(vs.V-0.1)/0.9*190,y0=270-hL,r=U.rng(11),N=Math.min(150,Math.round(C*70));
  let d='';for(let i=0;i<N;i++){const x=76+r()*168,y=y0+12+r()*(hL-24);d+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#fff" stroke="#101820" stroke-width="2"/>`}
  const op=(0.12+0.5*Math.min(C/1.5,1)).toFixed(2);
  let ticks='';[0.25,0.5,0.75,1].forEach(v=>{const y=270-(40+(v-0.1)/0.9*190);ticks+=`<path d="M60 ${y}H78" stroke="#101820" stroke-width="2.5"/><text x="44" y="${y+4}" text-anchor="end" font-size="14" font-weight="600" fill="#5B665F">${f(v,2)}</text>`});
  const svg=`<svg viewBox="0 0 320 300" role="img" aria-label="${T('Хімічний стакан із розчином','Beaker with solution')}"><defs><clipPath id="bk"><path d="M60 30V250Q60 270 80 270H240Q260 270 260 250V30Z"/></clipPath></defs><rect x="60" y="${y0}" width="200" height="${hL}" fill="#27C4E8" opacity="${op}" clip-path="url(#bk)" style="transition:all .35s ease-out"/>${d}${ticks}<path d="M60 30V250Q60 270 80 270H240Q260 270 260 250V30" fill="none" stroke="#101820" stroke-width="4" stroke-linejoin="round"/></svg>`;
  return{svg,read:[[T('Кількість n','Amount n'),f(n,3)+' '+T('моль','mol')],['C = n / V',f(C,3)+' '+T('моль/л','mol/L')]],legend:[['#fff',T('частинки розчиненої речовини','solute particles')]]};
 }};

/* --- 2. pH --- */
VZ.ph={
 init:()=>({t:0,x:-2}),
 ctl:(vs,L,f,T)=>[{k:'t',type:'select',label:T('Речовина','Substance'),opts:[[0,T('HCl — сильна кислота','HCl — strong acid')],[1,T('CH₃COOH — слабка кислота','CH₃COOH — weak acid')],[2,T('NaOH — сильний луг','NaOH — strong base')]]},
  {k:'x',label:T('Концентрація lg C','Concentration lg C'),min:-4,max:0,step:0.1,fmt:v=>'C = '+Math.pow(10,v).toPrecision(2).replace('.',L==='uk'?',':'.')+' M'}],
 draw(vs,L,f,T){
  const c=Math.pow(10,vs.x);let h,ph,alpha=1;
  if(vs.t===0){h=(c+Math.sqrt(c*c+4*KW))/2;ph=-lg(h)}
  else if(vs.t===1){h=solveH(h=>h-KW/h-c*KA/(KA+h));ph=-lg(h);alpha=Math.min(1,h/c)}
  else{const oh=(c+Math.sqrt(c*c+4*KW))/2;h=KW/oh;ph=-lg(h)}
  const N=Math.round(8+(vs.x+4)*7),ions=Math.max(vs.t===1?1:0,Math.round(N*alpha)),r=U.rng(5);
  const pos=()=>{const y=128+r()*68,w=(y-80)*52/108,x=70-w+12+r()*(60+2*w-24);return[x,y]};
  const cat=vs.t===2?'#fff':'#FFE600',an=vs.t===2?'#8A5CF6':'#27C4E8';
  let d='';for(let i=0;i<ions;i++){let[x,y]=pos();d+=ionDot(x,y,cat,'+');[x,y]=pos();d+=ionDot(x,y,an,'−')}
  for(let i=ions;i<N&&vs.t!==2;i++){const[x,y]=pos();d+=ionDot(x,y,'#fff','')}
  const col=U.phColor(ph);
  const svg=`<svg viewBox="0 0 200 240" style="max-height:340px" role="img" aria-label="${T('Колба з розчином, pH','Flask with solution, pH')} ${f(ph,2)}">${flaskG('f2',col,98,0,0,1,d)}</svg>`;
  const lg2=vs.t===1?[['#fff',T('молекули CH₃COOH (не розпались)','CH₃COOH molecules (intact)')],['#FFE600','H⁺'],['#27C4E8',T('CH₃COO⁻','CH₃COO⁻')]]:vs.t===0?[['#FFE600','H⁺'],['#27C4E8','Cl⁻']]:[['#8A5CF6','OH⁻'],['#fff','Na⁺']];
  return{svg,ph,read:[['pH',f(ph,2)],['[H⁺], '+T('моль/л','mol/L'),h.toExponential(1).replace('.',L==='uk'?',':'.')],...(vs.t===1?[[T('Розпалось','Dissociated'),f(alpha*100,1)+' %']]:[])],legend:lg2};
 }};

/* --- 3. buffer --- */
VZ.buf={
 init:()=>({s:0,a:30,b:30,x:0}),
 ctl:(vs,L,f,T)=>[{k:'s',type:'select',label:T('Буферна система','Buffer system'),opts:BUFS.map((b,i)=>[i,b[0].replace(/(\d)/g,m=>'₀₁₂₃₄₅₆₇₈₉'[m])+' / '+b[1].replace(/(\d)/g,m=>'₀₁₂₃₄₅₆₇₈₉'[m])+' · pKa '+f(b[2],2)])},
  {k:'a',label:T('Кислота (HA), ммоль','Acid (HA), mmol'),min:5,max:50,step:1,fmt:v=>f(v,0)},
  {k:'b',label:T('Сіль (A⁻), ммоль','Salt (A⁻), mmol'),min:5,max:50,step:1,fmt:v=>f(v,0)},
  {k:'x',label:T('Додано HCl (+) або NaOH (−), ммоль','Added HCl (+) or NaOH (−), mmol'),min:-30,max:30,step:1,fmt:v=>(v>0?'+':'')+f(v,0)}],
 draw(vs,L,f,T){
  const pK=BUFS[vs.s][2],{a,b,x}=vs,p=bufPH(pK,a,b,x),pw=waterPH(x),ex=(x>b)||(-x>a);
  const px=v=>270+(v+30)/60*350,py=v=>220-Math.max(0,Math.min(14,v))/14*200;
  let cb='',cw='';for(let v=-30;v<=30;v+=0.5){const X=px(v).toFixed(1);cb+=(v===-30?'M':'L')+X+' '+py(bufPH(pK,a,b,v)).toFixed(1);cw+=(v===-30?'M':'L')+X+' '+py(waterPH(v)).toFixed(1)}
  let grid='';[0,7,14].forEach(v=>grid+=`<path d="M270 ${py(v)}H620" stroke="#E3E8E0" stroke-width="2"/><text x="258" y="${py(v)+4}" text-anchor="end" font-size="15" font-weight="600" fill="#5B665F">${v}</text>`);
  const chart=`${grid}<path d="M270 20V220H620" fill="none" stroke="#101820" stroke-width="3"/><path d="M${px(0)} 20V220" stroke="#101820" stroke-width="1.5" stroke-dasharray="4 4" transform="translate(0 0)"/><path d="${cw}" fill="none" stroke="#101820" stroke-width="2.5" stroke-dasharray="6 5"/><path d="${cb}" fill="none" stroke="#8A5CF6" stroke-width="5" stroke-linecap="round"/><circle cx="${px(x)}" cy="${py(pw)}" r="8" fill="#fff" stroke="#101820" stroke-width="3"/><circle cx="${px(x)}" cy="${py(p)}" r="9" fill="#C6F432" stroke="#101820" stroke-width="3"/><text x="445" y="258" text-anchor="middle" font-size="15" font-weight="600" fill="#5B665F">${T('NaOH ← додано → HCl, ммоль','NaOH ← added → HCl, mmol')}</text><text x="278" y="12" font-size="15" font-weight="600" fill="#5B665F">pH</text><text x="600" y="${py(bufPH(pK,a,b,30))-10}" text-anchor="end" font-size="15" font-weight="800" fill="#101820">${T('буфер','buffer')}</text>`;
  const svg=`<svg viewBox="0 0 640 270" role="img" aria-label="${T('Крива зміни pH буфера та води','pH change of buffer vs water')}">${flaskG('f3',U.phColor(p),100,10,20,1)}${chart}</svg>`;
  return{svg,ph:p,read:[[T('pH буфера','Buffer pH'),f(p,2)],[T('pH води з тим самим додаванням','Water pH, same addition'),f(pw,2)],...(ex?[[T('Увага','Notice'),T('Буфер вичерпано','Buffer exhausted')]]:[])],legend:[['#C6F432',T('буфер','buffer')],['#fff',T('чиста вода (пунктир)','pure water (dashed)')]]};
 }};

/* --- 4. titration --- */
VZ.tit={
 init:()=>({m:1,V:12.5}),
 ctl:(vs,L,f,T)=>[{k:'m',type:'select',label:T('Система','System'),opts:[[0,T('HCl + NaOH (сильна кислота)','HCl + NaOH (strong acid)')],[1,T('CH₃COOH + NaOH (слабка кислота)','CH₃COOH + NaOH (weak acid)')]]},
  {k:'V',label:T('Додано NaOH, мл','NaOH added, mL'),min:0,max:50,step:0.1,fmt:v=>f(v,1)+' mL'}],
 draw(vs,L,f,T){
  const p=titrPH(vs.m,vs.V),px=v=>70+v/50*540,py=v=>220-Math.max(0,Math.min(14,v))/14*200;
  let full='',part='';for(let v=0;v<=50.001;v+=0.25){const s=(v===0?'M':'L')+px(v).toFixed(1)+' '+py(titrPH(vs.m,v)).toFixed(1);full+=s;if(v<=vs.V+1e-9)part+=(part?s:'M'+s.slice(1))}
  let grid='';[0,7,14].forEach(v=>grid+=`<path d="M70 ${py(v)}H610" stroke="#E3E8E0" stroke-width="2"/><text x="58" y="${py(v)+4}" text-anchor="end" font-size="15" font-weight="600" fill="#5B665F">${v}</text>`);
  const stage=Math.abs(vs.V-25)<0.15?T('Точка еквівалентності','Equivalence point'):vs.V<25?T('До еквівалентності','Before equivalence'):T('Після еквівалентності','After equivalence');
  const svg=`<svg viewBox="0 0 640 270" role="img" aria-label="${T('Крива титрування','Titration curve')}">${grid}<path d="M70 20V220H610" fill="none" stroke="#101820" stroke-width="3"/><path d="M${px(25)} 20V220" stroke="#101820" stroke-width="2" stroke-dasharray="5 5"/><text x="${px(25)+8}" y="38" font-size="15" font-weight="800" fill="#101820">${T('еквівалентність','equivalence')}</text><path d="${full}" fill="none" stroke="#E3E8E0" stroke-width="4"/>${part?`<path d="${part}" fill="none" stroke="#8A5CF6" stroke-width="5" stroke-linecap="round"/>`:''}<circle cx="${px(vs.V)}" cy="${py(p)}" r="9" fill="#C6F432" stroke="#101820" stroke-width="3"/><text x="340" y="258" text-anchor="middle" font-size="15" font-weight="600" fill="#5B665F">V(NaOH), ${T('мл','mL')}</text><text x="76" y="12" font-size="15" font-weight="600" fill="#5B665F">pH</text></svg>`;
  const fl=`<svg viewBox="0 0 200 240" style="max-height:200px" role="img" aria-label="${T('Колба','Flask')}">${flaskG('f4',U.phColor(p),110,0,0,1)}</svg>`;
  return{svg,after:fl,ph:p,read:[['pH',f(p,2)],['V(NaOH)',f(vs.V,1)+' '+T('мл','mL')],[T('Етап','Stage'),stage]],legend:[['#C6F432',T('поточна точка','current point')],['#8A5CF6',T('пройдена частина кривої','curve so far')]]};
 }};

/* --- 5. osmosis --- */
VZ.osm={
 init:()=>({c1:0.3,c2:0.15}),
 ctl:(vs,L,f,T)=>[{k:'c1',label:T('Ліворуч: глюкоза, моль/л','Left: glucose, mol/L'),min:0,max:0.6,step:0.01,fmt:v=>f(v,2)},{k:'c2',label:T('Праворуч: NaCl, моль/л (i = 2)','Right: NaCl, mol/L (i = 2)'),min:0,max:0.4,step:0.01,fmt:v=>f(v,2)}],
 draw(vs,L,f,T){
  const oL=vs.c1,oR=2*vs.c2,dl=oR-oL,sh=Math.max(-55,Math.min(55,dl*140)),yL=130+sh,yR=130-sh,pi=Math.abs(dl)*8.314*310;
  const cell=0.3,rc=30+Math.max(-12,Math.min(16,(cell-oR)*60));
  const verdict=Math.abs(dl)<0.01?T('Ізотонічні: рівновага','Isotonic: balanced'):dl>0?T('Вода йде праворуч','Water moves right'):T('Вода йде ліворуч','Water moves left');
  const cs=Math.abs(oR-cell)<0.02?T('норма','normal'):oR>cell?T('зморщується','shrinks'):T('набрякає','swells');
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('U-подібна трубка з мембраною та клітина','U-tube with membrane and a cell')}"><rect x="62" y="${yL}" width="76" height="${250-yL}" fill="#27C4E8" opacity=".35" style="transition:all .4s ease-out"/><rect x="138" y="202" width="42" height="46" fill="#27C4E8" opacity=".35"/><rect x="180" y="202" width="42" height="46" fill="#C6F432" opacity=".6"/><rect x="222" y="${yR}" width="76" height="${250-yR}" fill="#C6F432" opacity=".6" style="transition:all .4s ease-out"/><path d="M60 50V250H300V50M140 50V200H220V50" fill="none" stroke="#101820" stroke-width="4" stroke-linejoin="round"/><path d="M180 200V250" stroke="#101820" stroke-width="4" stroke-dasharray="5 5"/><text x="100" y="40" text-anchor="middle" font-size="14" font-weight="800">${T('глюкоза','glucose')}</text><text x="260" y="40" text-anchor="middle" font-size="14" font-weight="800">NaCl</text><text x="180" y="278" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">${T('напівпроникна мембрана','semipermeable membrane')}</text><path d="${dl>0?'M150 120h20m-8 -8l8 8-8 8':dl<0?'M190 120h-20m8 -8l-8 8 8 8':''}" fill="none" stroke="#101820" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(470 130)"><circle r="${rc}" fill="#FF9A1F" opacity=".35" stroke="#101820" stroke-width="4" stroke-dasharray="${oR>cell+0.02?'5 5':'0'}" style="transition:r .4s ease-out"/><text y="${rc+30}" text-anchor="middle" font-size="14" font-weight="800">${T('Клітина в розчині NaCl','Cell in NaCl solution')}: ${cs}</text><text y="${rc+50}" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">${T('усередині 0,30 осмоль/л','inside 0.30 osmol/L')}</text></g></svg>`;
  return{svg,read:[[T('Осмотичність ліворуч','Left osmolarity'),f(oL,2)],[T('Осмотичність праворуч','Right osmolarity'),f(oR,2)],[T('Різниця тиску','Pressure difference'),f(pi,0)+' '+T('кПа','kPa')],[T('Висновок','Result'),verdict]],legend:[['#27C4E8',T('глюкоза','glucose')],['#C6F432','NaCl']]};
 }};

/* --- 6. equilibrium --- */
const KEQ=0.2;
VZ.eq={
 init:()=>({a:0.5,b:Math.sqrt(0.5*KEQ),note:'',tok:0}),
 ctl:()=>[{k:'btn',type:'buttons',btns:[['addA',['+ N₂O₄','+ N₂O₄']],['addB',['+ NO₂','+ NO₂']],['remB',['− NO₂','− NO₂']],['comp',['Стиснути ×2','Compress ×2']],['reset',['Скинути','Reset']]]}],
 act(id,vs,redraw){
  const eqx=()=>{let lo=-vs.b/2+1e-9,hi=vs.a-1e-9;for(let i=0;i<60;i++){const x=(lo+hi)/2;((vs.b+2*x)**2-KEQ*(vs.a-x)>0)?hi=x:lo=x}return(lo+hi)/2};
  const tok=++vs.tok;
  if(id==='reset'){vs.a=0.5;vs.b=Math.sqrt(0.5*KEQ);vs.dir=0;redraw();return}
  if(id==='addA')vs.a+=0.3;if(id==='addB')vs.b+=0.2;if(id==='remB')vs.b=Math.max(0.02,vs.b-0.15);if(id==='comp'){vs.a*=2;vs.b*=2}
  vs.dir=(vs.b*vs.b/vs.a<KEQ)?1:-1;redraw();
  const x=eqx(),a0=vs.a,b0=vs.b,reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(()=>{if(tok!==vs.tok)return;const t0=performance.now(),D=reduce?1:1000;
   const step=t=>{if(tok!==vs.tok)return;const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);vs.a=a0-x*e;vs.b=b0+2*x*e;redraw();if(k<1)requestAnimationFrame(step);else{vs.dir=0;redraw()}};requestAnimationFrame(step)},reduce?0:700);
 },
 draw(vs,L,f,T){
  const Q=vs.b*vs.b/vs.a,sc=170/1.6,hA=vs.a*sc,hB=vs.b*sc;
  const msg=vs.dir>0?T('Q < K: реакція йде вправо →','Q < K: reaction goes right →'):vs.dir<0?T('Q > K: реакція йде вліво ←','Q > K: reaction goes left ←'):T('Q = K: рівновага','Q = K: equilibrium');
  const bar=(x,h,c,l,v)=>`<rect x="${x}" y="${230-h}" width="110" height="${h}" fill="${c}" stroke="#101820" stroke-width="4" rx="6"/><text x="${x+55}" y="${222-h}" text-anchor="middle" font-size="16" font-weight="800">${f(v,2)}</text><text x="${x+55}" y="258" text-anchor="middle" font-size="15" font-weight="800">${l}</text>`;
  const svg=`<svg viewBox="0 0 640 275" role="img" aria-label="${T('Концентрації N₂O₄ і NO₂','Concentrations of N₂O₄ and NO₂')}"><path d="M60 20V230H600" fill="none" stroke="#101820" stroke-width="3"/>${bar(130,hA,'#27C4E8','N₂O₄',vs.a)}${bar(300,hB,'#FFE600','NO₂',vs.b)}<g transform="translate(470 80)"><text font-size="14" font-weight="600" fill="#5B665F">N₂O₄ ⇌ 2NO₂</text><text y="34" font-size="22" font-weight="800">K = ${f(KEQ,2)}</text><text y="68" font-size="22" font-weight="800">Q = ${f(Q,3)}</text></g></svg>`;
  return{svg,read:[[T('Стан','State'),msg],['Q',f(Q,3)],['K',f(KEQ,2)]],legend:[['#27C4E8','N₂O₄'],['#FFE600','NO₂']]};
 }};

/* --- 7. thermodynamics --- */
VZ.thr={
 init:()=>({H:-92,S:-199,T:298}),
 ctl:(vs,L,f,T)=>[{k:'H',label:T('ΔH, кДж/моль','ΔH, kJ/mol'),min:-200,max:200,step:5,fmt:v=>f(v,0)},{k:'S',label:T('ΔS, Дж/(моль·К)','ΔS, J/(mol·K)'),min:-300,max:300,step:5,fmt:v=>f(v,0)},{k:'T',label:T('Температура T, К','Temperature T, K'),min:200,max:600,step:5,fmt:v=>f(v,0)}],
 draw(vs,L,f,T){
  const g=(t)=>vs.H-t*vs.S/1000,G0=g(vs.T),px=t=>70+(t-200)/400*540,py=v=>130-Math.max(-400,Math.min(400,v))/400*110;
  const T0=vs.S!==0?vs.H/vs.S*1000:null,hasT0=T0!==null&&T0>=200&&T0<=600;
  const ok=G0<0;
  const svg=`<svg viewBox="0 0 640 270" role="img" aria-label="${T('Залежність ΔG від температури','ΔG versus temperature')}"><rect x="70" y="130" width="540" height="110" fill="#C6F432" opacity=".28"/><path d="M70 20V240H610" fill="none" stroke="#101820" stroke-width="3"/><path d="M70 130H610" stroke="#101820" stroke-width="2" stroke-dasharray="5 5"/><text x="600" y="228" text-anchor="end" font-size="15" font-weight="800">ΔG &lt; 0 · ${T('самочинно','spontaneous')}</text><text x="600" y="146" text-anchor="end" font-size="15" font-weight="600" fill="#5B665F">ΔG = 0</text>${hasT0?`<path d="M${px(T0)} 20V240" stroke="#101820" stroke-width="2" stroke-dasharray="3 5"/><text x="${px(T0)+6}" y="34" font-size="15" font-weight="800">T = ${f(T0,0)} K</text>`:''}<path d="M${px(200)} ${py(g(200))}L${px(600)} ${py(g(600))}" stroke="#8A5CF6" stroke-width="5" stroke-linecap="round"/><circle cx="${px(vs.T)}" cy="${py(G0)}" r="9" fill="#C6F432" stroke="#101820" stroke-width="3"/><text x="340" y="262" text-anchor="middle" font-size="15" font-weight="600" fill="#5B665F">T, K</text><text x="76" y="12" font-size="15" font-weight="600" fill="#5B665F">ΔG</text></svg>`;
  return{svg,read:[['ΔG',f(G0,1)+' '+T('кДж/моль','kJ/mol')],[T('Висновок','Verdict'),(ok?'✓ ':'! ')+(ok?T('Самочинна','Spontaneous'):T('Не самочинна','Not spontaneous'))],...(hasT0?[['ΔG = 0 '+T('при','at'),f(T0,0)+' K']]:[])],legend:[['#C6F432',T('область ΔG < 0','ΔG < 0 region')],['#8A5CF6','ΔG(T)']]};
 }};
