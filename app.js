'use strict';
const KEY='hdm-v1';
const $=s=>document.querySelector(s);
const esc=U.esc;
let S=load();
let ob={step:1,region:'ua',uni:'',other:'',name:''};
let view=S.region?'home':'onb',cur=null,tab='viz',dlg=false,buyPlan=null;
const L=()=>view==='onb'?(ob.step===2?(ob.region==='world'?'en':'uk'):(ob.ui||'uk')):(S.lang||'uk');
const t=k=>UI[L()][k];
const T=(a,b)=>L()==='uk'?a:b;
const f=(n,d)=>U.fmt(n,d,L());
const topic=id=>TOPICS.find(x=>x.id===id);
const TC0=['#C6F432','#27C4E8','#FFE600','#8A5CF6','#FF9A1F','#27C4E8','#C6F432'];const TC=Array.from({length:40},(_,i)=>TC0[i%7]);

function load(){
  try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return s}catch(e){}
  return{v:1,name:'',region:null,uni:'',lang:'uk',solved:{},task:{},hist:[],notes:{},days:[],att:0,last:null};
}
function save(){try{const j=JSON.stringify(S);localStorage.setItem(KEY,j);if(S.email)localStorage.setItem('hdm-acc:'+S.email,j)}catch(e){}
  try{pushSoon()}catch(e){}}
function today(){return new Date().toISOString().slice(0,10)}
function mark(){const d=today();if(!S.days.includes(d))S.days.push(d)}

/* ---- icons / bits ---- */
const check=(c='#101820',s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const logoSvg=(s=36)=>`<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><defs><clipPath id="lgc"><path d="M15 4h10v10l11 19q2 4-3 4H7q-5 0-3-4l11-19z"/></clipPath></defs><rect x="0" y="22" width="40" height="18" fill="#C6F432" clip-path="url(#lgc)"/><path d="M15 4h10v10l11 19q2 4-3 4H7q-5 0-3-4l11-19z" fill="none" stroke="#101820" stroke-width="3" stroke-linejoin="round"/><path d="M12 4h16" stroke="#101820" stroke-width="3" stroke-linecap="round"/></svg>`;
const phBar=pos=>`<div class="phw"><span class="pt" style="left:${pos}%"></span><div class="ph" role="img" aria-label="${t('scale')}"><i style="background:#FF4D4D"></i><i style="background:#FF9A1F"></i><i style="background:#FFE600"></i><i style="background:#C6F432"></i><i style="background:#27C4E8"></i><i style="background:#8A5CF6"></i></div></div>`;
const prog=p=>`<div class="prog" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><b style="width:${p}%"></b></div>`;
const lvl=n=>`<span class="lvl" aria-hidden="true">${[0,1,2,3,4,5].map(i=>`<i style="${i<n?`background:${['#FF4D4D','#FF9A1F','#FFE600','#C6F432','#27C4E8','#8A5CF6'][i]};border:1.5px solid #101820`:''}"></i>`).join('')}</span>`;
const miniFlask=(c,s=56)=>`<svg width="${s}" height="${s*1.2}" viewBox="0 0 200 240" aria-hidden="true"><defs><clipPath id="mf${c.slice(1)}"><path d="${FLASK}"/></clipPath></defs><rect y="120" width="200" height="130" fill="${c}" clip-path="url(#mf${c.slice(1)})"/><path d="${FLASK}" fill="none" stroke="#101820" stroke-width="9" stroke-linejoin="round"/><rect x="58" y="8" width="84" height="14" rx="7" fill="#fff" stroke="#101820" stroke-width="9"/></svg>`;

/* ---- progress ---- */
const NEED=5;
const locked=id=>!S.sub&&!FREE.includes(id);
const lockI=(s=14)=>`<svg width="${s}" height="${s}" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="#101820"/><path d="M5.2 7V5a2.8 2.8 0 015.6 0v2" fill="none" stroke="#101820" stroke-width="1.8"/></svg>`;
const cnt=id=>(S.solved[id]||[]).length;
const pct=id=>Math.min(100,Math.round(cnt(id)/NEED*100));
const lv=id=>Math.min(6,Math.round(cnt(id)/NEED*6));
const total=()=>Math.round(TOPICS.reduce((a,x)=>a+pct(x.id),0)/TOPICS.length);
function status(id){if(locked(id))return `<span class="badge b-pre">${lockI()}${T('Преміум','Premium')}</span>`;const p=pct(id);return p>=100?`<span class="badge b-ok">${check('#101820',14)}${t('done')}</span>`:p>0?`<span class="badge b-new"><b aria-hidden="true">+</b>${t('inprog')}</span>`:`<span class="badge b-new"><b aria-hidden="true">+</b>${t('newT')}</span>`}

/* ---- tasks ---- */
function newTask(id){
  const n=G[id].length,prev=S.task[id]?S.task[id].g:-1;
  S.task[id]={seed:Math.floor(Math.random()*1e9),g:prev<0?Math.floor(Math.random()*n):(prev+1)%n,att:0,hint:0,shown:false,res:null,val:''};save();
}
function getTask(id){if(!S.task[id])newTask(id);const s=S.task[id];return{s,k:G[id][s.g](U.rng(s.seed),L())}}
function checkAns(id){
  const{s,k}=getTask(id),raw=($('#ansIn')?$('#ansIn').value:s.val)||'';s.val=raw;
  const v=parseFloat(raw.replace(/\s/g,'').replace(',','.').replace('−','-'));
  if(isNaN(v)){toast(T('Введіть число','Enter a number'));return}
  const ok=k.abs!=null?Math.abs(v-k.ans)<=k.abs:Math.abs(v-k.ans)<=k.rel*Math.abs(k.ans);
  s.att++;S.att++;s.res=ok?'ok':'no';
  S.hist.unshift({t:id,ts:Date.now(),v:raw,ans:+k.ans.toFixed(4),u:k.unit,ok,d:k.d});if(S.hist.length>200)S.hist.length=200;
  if(ok){S.solved[id]=S.solved[id]||[];if(!S.solved[id].includes(s.seed))S.solved[id].push(s.seed)}
  S.last=id;mark();save();render(true);
}

/* ---- views ---- */
function langTog(){
  const cur=view==='onb'?(ob.step===2?(ob.region==='world'?'en':'uk'):(ob.ui||'uk')):(S.lang||'uk');
  return `<div class="seg lg" role="group" aria-label="Language / Мова">${[['uk','UA','Українська'],['en','EN','English']].map(([k,s,n])=>`<button role="tab" aria-selected="${cur===k}" aria-label="${n}" title="${n}" data-a="lang" data-v="${k}">${s}</button>`).join('')}</div>`}
function header(){
  const reg=S.region?`${S.region==='ua'?'🇺🇦 ':''}${esc(S.uni||t(S.region==='ua'?'ua':'wd'))}`.replace('🇺🇦 ',''):'';
  return `<a class="skip" href="#main">${T('До змісту','Skip to content')}</a><header class="top"><div class="wrap in"><button class="logo" data-a="home" aria-label="${t('app')}">${logoSvg()}<span class="t">${t('app')}</span></button>${S.region?`<nav class="main" aria-label="${T('Основна навігація','Main')}"><button class="navb" data-a="home" ${view==='home'||view==='topic'?'aria-current="page"':''}>${t('topics')}</button>${S.region==='ua'?`<button class="navb" data-a="sprOpen" ${view==='sprint'||view==='sprrev'?'aria-current="page"':''}>${T('Інтенсив','Intensive')}</button>`:''}<button class="navb" data-a="cab" ${view==='cab'?'aria-current="page"':''}>${t('cab')}</button></nav><button class="chip" data-a="chreg" aria-label="${T('Змінити версію або університет','Change version or university')}" style="cursor:pointer;font-family:inherit">${reg} ⇄</button>`:''}${API&&!S.tok?`<button class="btn s sm" style="min-height:42px" data-a="authm" data-v="login">${T('Увійти','Sign in')}</button>`:''}${langTog()}</div></header>`;
}
function footer(){const tg='https://t.me/chemistryformedics_bot';return `<footer><div class="wrap"><p>${t('foot')} · ${S.tok?t('saveNote'):t('saveNoteLocal')} <button class="admb" data-a="adm" aria-label="Admin"></button></p>
<p style="margin-top:8px">${T('Створено разом із викладачкою кафедри біологічної та медичної хімії, кандидаткою наук.','Created together with a lecturer of the department of biological and medical chemistry (PhD).')}</p>
<p style="margin-top:8px">${T('Підтримка','Support')}: <a href="${tg}" target="_blank" rel="noopener">@chemistryformedics_bot</a> · <a href="oferta.html">${T('Оферта','Terms')}</a> · <a href="pryvatnist.html">${T('Конфіденційність','Privacy')}</a> · <a href="povernennia.html">${T('Повернення коштів','Refunds')}</a></p>
<p class="muted" style="margin-top:6px;font-size:14px">${T('У боті натисніть «Почати» й одразу напишіть своє питання — не чекайте відповіді бота. Відповідаємо пн–пт, 09:00–18:00 (за київським часом); у неробочий час повідомлення збережуться.','In the bot press “Start” and write your question right away — no need to wait for the bot to reply. We answer Mon–Fri, 09:00–18:00 (Kyiv time); messages sent outside these hours are saved.')}</p></div></footer>`}

function chgBar(){
  if(!ob.chg)return '';
  return `<div class="card k" style="display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:22px;background:#FFFBD6"><p style="font-weight:600;max-width:520px">${ob.step===2&&ob.region==='world'?'Your progress, history and notes stay saved — you can switch back any time.':'Ваш прогрес, історія й нотатки збережені — можна змінити вибір і будь-коли повернутися.'}</p><button class="btn s sm" data-a="cancelchg">${ob.step===2&&ob.region==='world'?'Cancel':'Скасувати'}</button></div>`;
}
function vOnb(){
  const uaSel=ob.region==='ua',wdSel=ob.region==='world';
  if(ob.step===1)return `<div class="wrap hero fade"><div>${chgBar()}<div class="lab">${T('Інтерактивна хімія для студентів-медиків','Interactive chemistry for medical students')}</div><h1 style="margin-top:16px">${t('h1a')}<span class="hl">${t('h1b')}</span>${t('h1c')}</h1><p class="muted" style="margin-top:22px;max-width:620px;font-size:20px">${t('lead')}</p>
  <p style="margin-top:18px;max-width:620px;font-weight:800;font-size:17px">${T('3 теми безкоштовно · Преміум 99 грн/міс або 299 грн/семестр','3 topics free · Premium $7.99/month or $39/year')}</p>
  <p class="muted" style="margin-top:6px;max-width:620px;font-size:16px">${T('Створено разом із викладачкою кафедри біологічної та медичної хімії, кандидаткою наук.','Created together with a lecturer of the department of biological and medical chemistry (PhD).')}</p>
  <div class="lab" style="margin-top:36px">${t('step1')}</div>
  <div class="regs" role="group" aria-label="${t('step1')}"><button class="reg" data-a="reg" data-v="ua" aria-pressed="${uaSel}"><span class="row" style="justify-content:space-between;flex-wrap:nowrap"><span><span class="lab">Українською</span><h3 style="margin-top:6px;font-size:28px">Україна</h3></span><span class="tick">${uaSel?check():''}</span></span><span class="muted" style="font-size:16px;line-height:1.5">${UI.uk.uaD}</span></button>
  ${wdSel?`<button class="reg" data-a="reg" data-v="world" aria-pressed="${wdSel}"><span class="row" style="justify-content:space-between;flex-wrap:nowrap"><span><span class="lab">In English</span><h3 style="margin-top:6px;font-size:28px">World</h3></span><span class="tick">${wdSel?check():''}</span></span><span class="muted" style="font-size:16px;line-height:1.5">${UI.en.wdD}</span></button>`:''}</div>
  <div class="row" style="margin-top:28px"><button class="btn" style="min-height:56px;font-size:18px;padding:0 36px" data-a="onb2" ${ob.region?'':'disabled'}>${ob.region==='world'?'Next':'Далі'}</button></div>${acctOnbLogin()}</div>${heroArt()}</div>`;
  const ua=ob.region==='ua',lang=ua?'uk':'en',tt=k=>UI[lang][k];
  const body=ua?`<div class="lab">${tt('uni')}</div><div class="unis" role="radiogroup" aria-label="${tt('uni')}">${UNIS.map((u,i)=>`<button class="pill" role="radio" aria-checked="${ob.uni===u}" data-a="uni" data-v="${i}">${esc(u)}</button>`).join('')}<button class="pill" role="radio" aria-checked="${ob.uni==='other'}" data-a="uni" data-v="other">${tt('other')}</button><button class="pill" role="radio" aria-checked="${ob.uni==='gen'}" data-a="uni" data-v="gen">${tt('general')}</button></div>${ob.uni==='other'?`<div style="margin-top:14px;max-width:460px"><label class="f" for="oth">${tt('other')}</label><input id="oth" type="text" value="${esc(ob.other)}" placeholder="${tt('otherPh')}" autocomplete="off"></div>`:''}`
  :`<div class="lab">Course level</div><div class="row" style="margin-top:14px"><span class="pill" aria-pressed="true">General Chemistry</span><span class="pill" style="opacity:.55">Organic · soon</span><span class="pill" style="opacity:.55">Biochem · soon</span></div><div class="lab" style="margin-top:28px">I am</div><div class="row" style="margin-top:14px" role="radiogroup"><button class="pill" role="radio" aria-checked="${ob.uni==='Pre-med'}" data-a="uni" data-v="pre">Pre-med student</button><button class="pill" role="radio" aria-checked="${ob.uni==='Intl'}" data-a="uni" data-v="intl">International student</button></div>`;
  const ready=ua?(ob.uni&&(ob.uni!=='other'||ob.other.trim())):!!ob.uni;
  return `<div class="wrap fade" style="padding:36px 0 80px;max-width:900px">${chgBar()}<button class="back" data-a="onb1">← ${tt('back')}</button><div class="lab" style="margin-top:16px">${tt('step2')}</div><h2 style="margin-top:8px">${ua?'Ваш університет':'Your level'}</h2><div style="margin-top:12px">${body}</div>
  <div style="margin-top:28px;max-width:460px"><label class="f" for="nm">${tt('name')}</label><input id="nm" type="text" value="${esc(ob.name)}" placeholder="${tt('namePh')}" autocomplete="given-name"></div>
  <div class="row" style="margin-top:32px"><button class="btn" style="min-height:56px;font-size:18px;padding:0 36px" data-a="start" ${ready?'':'disabled'}>${tt('start')}</button><span class="muted" style="font-size:15px">${tt('course')}</span></div></div>`;
}
function heroArt(){
  return `<div style="display:flex;flex-direction:column;gap:20px;align-items:center" aria-hidden="true"><svg viewBox="0 0 420 320" style="width:100%;max-width:440px"><defs><clipPath id="h1"><path d="${FLASK}"/></clipPath></defs><g transform="translate(110 10) scale(1.1)"><rect y="120" width="200" height="130" fill="#C6F432" clip-path="url(#h1)"/><circle cx="95" cy="160" r="7" fill="#fff" stroke="#101820" stroke-width="3"/><circle cx="120" cy="140" r="5" fill="#fff" stroke="#101820" stroke-width="3"/><path d="${FLASK}" fill="none" stroke="#101820" stroke-width="4" stroke-linejoin="round"/><rect x="60" y="8" width="80" height="12" rx="6" fill="#fff" stroke="#101820" stroke-width="4"/></g><path d="M20 120V250Q20 276 46 276Q72 276 72 250V120Z" fill="#27C4E8" stroke="#101820" stroke-width="4" stroke-linejoin="round"/><path d="M14 120H78" stroke="#101820" stroke-width="4" stroke-linecap="round"/><path d="M340 140V250Q340 268 358 268H392Q410 268 410 250V140Z" fill="#FFE600" stroke="#101820" stroke-width="4" stroke-linejoin="round"/></svg><div style="width:100%;max-width:440px">${phBar(36)}</div></div>`;
}

function tile(x,n){
  const i=TOPICS.indexOf(x),lk=locked(x.id);
  return `<button class="tc ${lk?'lk':''}" data-a="topic" data-v="${x.id}"><div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap">${miniFlask(TC[i],44)}${status(x.id)}</div>${n?`<span class="tn">${T('Тема','Topic')} ${n}</span>`:''}<h3>${x[L()].t}</h3><p class="muted" style="font-size:16px;line-height:1.5">${x[L()].s}</p><div style="margin-top:auto;display:grid;gap:10px">${lk?`<span class="lab">${T('Відкривається з підпискою','Unlocks with a subscription')}</span>`:`${!S.sub?`<span class="lab">${T('Безкоштовно','Free')}</span>`:''}${prog(pct(x.id))}<div class="row" style="justify-content:space-between;font-size:14px;font-weight:600"><span class="num">${cnt(x.id)} ${t('of')} ${NEED} ${t('solved')}</span>${lvl(lv(x.id))}</div>`}</div></button>`;
}
function soonTile(it){
  return `<div class="tc soon"><div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><span class="tn">${T('Тема','Topic')} ${it.n}</span><span class="badge b-soon">${T('Готується','In preparation')}</span></div><h3>${it[L()]}</h3></div>`;
}
function homeSecs(){
  return SECS.map(sc=>{
    const cards=sc.items.map(it=>it.ids?it.ids.map(id=>tile(topic(id),TNO[id])).join(''):soonTile(it)).join('');
    return `<section style="margin-top:34px"><h3 class="lab" style="font-size:15px">${sc[L()]}</h3><div class="grid" style="margin-top:14px">${cards}</div></section>`;
  }).join('')+`<p class="muted" style="margin-top:26px;font-size:15px">${T('Структура курсу відповідає програмі з медичної хімії. Нові теми додаємо поступово, і з підпискою вони відкриваються автоматично.','The course follows the medical chemistry syllabus. New topics are added gradually and unlock automatically with a subscription.')}</p>`;
}
function vHome(){
  const nm=S.name?`, ${esc(S.name)}`:'';
  const lastId=S.last&&topic(S.last)&&!locked(S.last)?S.last:(TOPICS.find(x=>pct(x.id)<100&&!locked(x.id))||TOPICS.find(x=>!locked(x.id))).id,lt=topic(lastId)[L()];
  return `<main id="main" class="wrap fade"><div style="padding:36px 0 8px"><div class="lab">${S.name?esc(S.name)+' · ':''}${esc(S.uni||'')} · ${t('course')}</div><h1 style="font-size:clamp(34px,5vw,52px);margin-top:10px">${t('hello')}!</h1></div>
  <div class="herocard" style="margin-top:20px"><div><div class="lab">${t('cont')}</div><h2 style="margin-top:8px">${lt.t}</h2><p style="margin-top:10px">${lt.s}. <span class="hl">${T('Продовжуйте з того місця, де зупинилися','Continue where you left off')}</span></p><div class="row" style="margin-top:22px"><button class="btn" style="min-height:56px;font-size:18px" data-a="topic" data-v="${lastId}">${t('contTopic')}</button><div style="width:150px">${prog(pct(lastId))}</div><span class="num" style="font-weight:600">${pct(lastId)}%</span></div></div>${miniFlask(TC[TOPICS.findIndex(x=>x.id===lastId)],120)}</div>
  ${S.region==='ua'?`<div class="card k" style="margin-top:20px"><div class="row" style="justify-content:space-between;align-items:center"><div style="max-width:560px"><span class="lab">${T('Новий інтенсив','New intensive')}</span><h3 style="margin-top:6px">${T('Модуль за 3 дні','Module in 3 days')}</h3><p class="muted" style="margin-top:6px">${T('Безкоштовна діагностика покаже слабкі теми, далі практика й пробний модуль на час.','A free diagnostic finds weak topics, then practice and a timed trial module.')}</p></div><button class="btn" data-a="sprOpen">${T('Пройти діагностику','Take the diagnostic')}</button></div></div>`:''}
  <div class="sec"><div class="row" style="justify-content:space-between;align-items:flex-end;margin-bottom:12px"><h2>${t('course_')}</h2><div style="width:min(320px,100%)"><div class="row" style="justify-content:space-between;font-size:14px;font-weight:600;margin-bottom:4px"><span>${t('scale')}</span><span class="num">${total()} %</span></div>${phBar(total())}</div></div>
  ${homeSecs()}</div></main>`;
}

function vTopic(){
  const tp=topic(cur),c=tp[L()];
  if(locked(cur))return vLocked(c);
  const tabs=[['viz',t('viz')],['theory',t('theory')],['ex',t('ex')],['tasks',t('tasks')],['cons',T('Конспект','Study sheet')]];
  return `<main id="main" class="wrap fade"><div style="padding:24px 0 8px"><button class="back" data-a="home">← ${t('topics')}</button><h1 style="font-size:clamp(32px,4.6vw,52px);margin-top:8px">${c.t}</h1><p class="muted" style="margin-top:8px">${c.s}</p></div>
  <div class="tabwrap" style="margin:18px 0 24px"><div class="seg tabs" role="tablist" aria-label="${c.t}">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${tab===k}" data-a="tab" data-v="${k}">${l}</button>`).join('')}</div></div>
  <div id="pane" role="tabpanel" style="padding-bottom:64px">${tab==='viz'?`<div class="vz"><div class="card ctl" id="vctl"></div><div><div class="stage" id="vout"></div><button class="btn s sm zbtn" data-a="zoom" aria-pressed="false">${T('Збільшити малюнок','Enlarge drawing')}</button></div></div>`:tab==='theory'?vTheory(c):tab==='ex'?vExamples():tab==='cons'?vCons(c):vTasks()}</div></main>`;
}
const P=(pair)=>pair[L()==='uk'?0:1];
function vTheory(c){
  const x=X[cur],i=L()==='uk'?0:2;
  return `<div class="th" style="max-width:780px"><div class="card cloud" style="font-size:clamp(19px,2vw,22px);line-height:1.6"><div class="lab" style="margin-bottom:8px">${t('plain')}</div>${P(x.plain)}</div>
  <div>${c.th.join('')}</div>
  <div class="card k"><div class="lab" style="margin-bottom:8px">${t('med')}</div><p>${P(x.med)}</p></div>
  <div><h3 style="margin-bottom:12px">${t('terms')}</h3><dl class="terms">${x.terms.map(r=>`<div><dt>${r[i]}</dt><dd>${r[i+1]}</dd></div>`).join('')}</dl></div>
  <div><h3 style="margin-bottom:12px">${t('mist')}</h3><div class="steps">${x.mist.map(m=>`<div class="step" style="font-size:17px;align-items:flex-start"><span class="n" style="background:#FF9A1F">!</span><span>${P(m)}</span></div>`).join('')}</div></div>
  <div class="mn"><div class="lab" style="color:#101820">${t('mnem')}</div>${c.mn}</div>
  <div><h3 style="margin-bottom:12px">${t('chk')}</h3><div class="steps">${x.chk.map(q=>`<details class="qa"><summary>${q[i]}</summary><p>${q[i+1]}</p></details>`).join('')}</div></div>
  <div><button class="btn" style="min-height:56px;font-size:18px" data-a="tab" data-v="ex">${t('toEx')} →</button></div></div>`;
}
function vExamples(){
  const x=X[cur];
  return `<div class="th" style="max-width:820px"><p class="muted" style="font-size:19px">${t('exLead')}</p>
  ${x.ex.map((e,n)=>`<div class="card k" style="padding:28px"><div class="lab">${t('exN')} ${n+1}</div><p class="qtext" style="margin-top:8px">${P(e.q)}</p><div class="steps" style="margin-top:18px">${e.st.map((s,j)=>`<div class="step" style="align-items:flex-start;flex-direction:column;gap:6px"><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:14px"><span class="n">${j+1}</span><span class="m"><span class="hl now">${P(s[0])}</span></span></div><div class="muted" style="font-size:16px;margin-left:48px;font-style:normal;font-family:'Montserrat',sans-serif"><b style="color:#101820">${t('why')}:</b> ${P(s[1])}</div></div>`).join('')}</div><p style="margin-top:16px;font-weight:800;font-size:19px"><span class="hl now">${P(e.a)}</span></p></div>`).join('')}
  <div class="card cloud"><span class="lab">${t('watch')}</span><p style="margin-top:6px;font-weight:600">${P(x.mist[0])}</p></div>
  <div><button class="btn" style="min-height:56px;font-size:18px" data-a="tab" data-v="tasks">${t('toTasks')} →</button></div></div>`;
}
function vTasks(){
  const{s,k}=getTask(cur);
  const hs=k.hints.slice(0,s.hint),show=s.res==='ok'||s.shown;
  const okMode=s.res==='ok';
  return `<div class="task" style="max-width:820px"><div class="row" style="justify-content:space-between"><span class="lab">${t('task')} ${s.res==='ok'?cnt(cur):cnt(cur)+1}</span><span class="badge ${cnt(cur)>=NEED?'b-ok':'b-new'}">${S.sub?cnt(cur)+' '+t('solved'):Math.min(cnt(cur),NEED)+' '+t('of')+' '+NEED+' '+t('solved')}</span></div>
  <div class="card cloud" style="padding:20px 24px"><div class="lab">${t('cond')}</div><p class="qtext" style="margin-top:6px">${k.q}</p></div>
  <div><label class="f" for="ansIn">${t('answer')}</label><div class="ans"><input id="ansIn" type="text" inputmode="decimal" autocomplete="off" value="${esc(s.val||'')}" ${okMode?'readonly':''}><span class="unit">${k.unit}</span></div></div>
  <div class="row"><button class="btn ${okMode?'s':''}" data-a="check" ${okMode?'disabled':''}>${t('check')}</button><button class="btn s" data-a="hint" ${s.hint>=k.hints.length?'disabled':''}>${t('hint')} ${s.hint}/${k.hints.length}</button><button class="btn s" data-a="sol">${t('showSol')}</button><button class="btn ${okMode?'':'s'}" data-a="newtask">${okMode?t('nextTask'):t('newTask')}</button></div>
  ${hs.map((h,i)=>`<div class="card cloud" style="padding:14px 18px"><span class="lab">${t('hint')} ${i+1}</span><p style="margin-top:4px;font-size:17px">${h}</p></div>`).join('')}
  ${s.res==='ok'&&!S.sub&&cnt(cur)>=NEED?`<div class="card k" role="status"><b>${T('Тему засвоєно. Далі — преміум-теми курсу.','Topic mastered. Premium topics are next.')}</b><div class="row" style="margin-top:12px"><button class="btn sm" data-a="buy" data-v="">${t('subGet')}</button><button class="btn s sm" data-a="home">${t('topics')}</button></div></div>${buyDlg()}`:''}
  ${s.res==='ok'?`<div class="res ok" role="status"><span class="ic">${check('#101820',22)}</span><div><b style="font-size:20px">${t('correct')}</b><div style="font-size:16px;font-weight:600">${t('answer')}: <span class="num">${esc(s.val)}</span> ${k.unit}</div></div></div>`:s.res==='no'?`<div class="res no" role="status"><span class="ic">!</span><div><b style="font-size:20px">${t('wrong')}</b><div style="font-size:16px;font-weight:600">${t('tryAgain')}</div></div></div>`:''}
  ${show?`<div><div class="lab" style="margin-bottom:10px">${t('stepBy')}</div><div class="steps">${k.steps.map((x,i)=>`<div class="step"><span class="n">${i+1}</span><span class="m"><span class="hl now">${x}</span></span></div>`).join('')}</div><p class="muted" style="margin-top:10px;font-size:15px">${t('expected')}: <b class="num" style="color:#101820">${f(k.ans,k.d)} ${k.unit}</b></p></div>`:''}</div>`;
}

function buyDlg(){return payDlg()}
function vLocked(c){
  const inside=[T('Інтерактивна візуалізація: змінюєте параметри й бачите результат','Interactive visualization: change parameters and watch the result'),T('Доступна теорія з мнемонікою','Plain-language theory with a mnemonic'),T('Розібрані приклади покроково, з поясненням «чому»','Worked examples with the “why” behind each step'),T('Задачі з новими числами та підказками','Problems with fresh numbers and hints'),T('Конспект теми, який можна скачати як PDF','A study sheet you can download as PDF')];
  return `<main id="main" class="wrap fade"><div style="padding:24px 0 8px"><button class="back" data-a="home">← ${t('topics')}</button><div class="row" style="margin-top:8px"><span class="badge b-pre">${lockI()}${T('Преміум','Premium')}</span></div><h1 style="font-size:clamp(32px,4.6vw,52px);margin-top:10px">${c.t}</h1><p class="muted" style="margin-top:8px">${c.s}</p></div>
  <div style="padding-bottom:64px"><div class="card" style="max-width:860px;margin-bottom:20px"><span class="lab">${T('Що в темі','What is inside')}</span><ul style="list-style:none;padding:0;margin:14px 0 0;display:grid;gap:10px">${inside.map(x=>`<li style="display:flex;gap:12px;align-items:flex-start;font-weight:600"><span style="flex:none;width:28px;height:28px;border-radius:8px;background:#C6F432;border:2px solid #101820;display:inline-flex;align-items:center;justify-content:center">${check('#101820',16)}</span>${x}</li>`).join('')}</ul></div>
  ${vPaywall(T('Ця тема — у підписці','This topic is part of the subscription'),T('Безкоштовно відкриті теми «Розчини», «pH» та «Осмос». Підписка відкриває решту тем курсу.','The Solutions, pH and Osmosis topics are free. A subscription unlocks the rest of the course.'),1)}</div></main>`;
}
function vPaywall(h,p,plain){
  const pl=PLANS[S.region==='ua'?'ua':'world'];
  return `<div class="card k" style="max-width:860px;padding:clamp(22px,4vw,40px)">${plain?'':`<span class="badge b-ok">${check('#101820',14)}${t('done')}</span>`}<h2 style="margin-top:${plain?0:16}px;font-size:clamp(26px,3.4vw,38px)">${h||t('pwH')}</h2><p class="muted" style="margin-top:10px;font-size:19px">${p||t('pwP')}</p>
  <ul style="list-style:none;padding:0;margin:20px 0;display:grid;gap:10px">${[t('pwF1'),t('pwF2'),t('pwF3')].map(x=>`<li style="display:flex;gap:12px;align-items:flex-start;font-weight:600"><span style="flex:none;width:28px;height:28px;border-radius:8px;background:#C6F432;border:2px solid #101820;display:inline-flex;align-items:center;justify-content:center">${check('#101820',16)}</span>${x}</li>`).join('')}</ul>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">${pl.map(p=>`<div class="card ${p.best?'k':''}" style="padding:22px;display:flex;flex-direction:column;gap:6px"><span class="lab">${p.n}</span><b class="num" style="font-size:38px;font-weight:800;letter-spacing:-.02em;line-height:1.15">${p.p}</b><span class="muted" style="font-size:15px">${p.s}</span><button class="btn ${p.best?'':'s'}" style="margin-top:14px" data-a="buy" data-v="${p.id}">${t('buy')}</button></div>`).join('')}</div>
  ${acctHave()}<p class="muted" style="margin-top:16px;font-size:14px">${t('pwNote')}</p></div>${buyDlg()}`;
}
function vCab(){
  const solved=Object.values(S.solved).reduce((a,x)=>a+x.length,0),h=S.hist.slice(0,25);
  return `<main id="main" class="wrap fade" style="padding-bottom:64px"><div style="padding:36px 0 8px"><div class="lab">${t('cab')}</div><h1 style="font-size:clamp(34px,5vw,52px);margin-top:8px">${S.name?esc(S.name):t('profile')}</h1></div>
  <div class="stats" style="margin-top:24px"><div class="card"><span class="lab">${t('solvedAll')}</span><b class="num">${solved}</b></div><div class="card"><span class="lab">${t('attempts')}</span><b class="num">${S.att}</b></div><div class="card"><span class="lab">${t('days')}</span><b class="num">${S.days.length}</b></div><div class="card"><span class="lab">${t('scale')}</span><b class="num">${total()} %</b><div style="margin-top:8px">${phBar(total())}</div></div></div>
  <div class="sec" style="padding-bottom:0"><div class="card k"><div class="row" style="justify-content:space-between;align-items:center"><div><span class="lab">${t('subT')}</span><p style="font-weight:800;font-size:20px;margin-top:4px">${S.sub?subText():t('subFree')}</p></div>${S.sub?(S.sub.demo?`<button class="btn s sm" data-a="suboff">${t('subOff')}</button>`:''):`<button class="btn sm" data-a="buy" data-v="">${t('subGet')}</button>`}</div></div></div>
  ${acctCards()}
  <div class="sec"><div class="card k"><div class="row" style="justify-content:space-between;align-items:flex-end"><div style="flex:1;min-width:240px"><span class="lab">${t('region')}</span><p style="font-weight:800;font-size:20px;margin-top:4px">${S.region==='ua'?'Україна':'World'} · ${esc(S.uni||'')}</p><label class="f" for="pname" style="margin-top:14px">${t('name')}</label><input id="pname" type="text" value="${esc(S.name)}" autocomplete="given-name" style="max-width:360px"></div><button class="btn s" data-a="chreg">${t('change')}</button></div></div></div>
  <div class="sec" style="padding-top:0"><h2 style="font-size:clamp(26px,3vw,36px)">${t('progress')}</h2><div class="grid" style="margin-top:18px">${TOPICS.map(x=>`<div class="card"><div class="row" style="justify-content:space-between;flex-wrap:nowrap;align-items:flex-start"><h3 style="font-size:20px">${x[L()].t}</h3>${status(x.id)}</div><div style="margin:14px 0 8px">${prog(pct(x.id))}</div><div class="row" style="justify-content:space-between;font-size:14px;font-weight:600;margin-bottom:14px"><span class="num">${cnt(x.id)} ${t('of')} ${NEED}</span>${lvl(lv(x.id))}</div><label class="f" for="n-${x.id}">${t('notes')}</label><textarea id="n-${x.id}" data-note="${x.id}" placeholder="${t('notesPh')}">${esc(S.notes[x.id]||'')}</textarea></div>`).join('')}</div></div>
  <div class="sec" style="padding-top:0"><h2 style="font-size:clamp(26px,3vw,36px)">${t('history')}</h2><div class="hist" style="margin-top:16px">${h.length?h.map(e=>`<div><span><b>${topic(e.t)[L()].t}</b><span class="muted"> · ${new Date(e.ts).toLocaleDateString(L()==='uk'?'uk-UA':'en-GB')}</span></span><span class="row" style="gap:10px"><span class="num">${esc(e.v)} ${e.u}</span>${e.ok?`<span class="badge b-ok">${check('#101820',14)}${t('correct')}</span>`:`<span class="badge b-warn"><b aria-hidden="true">!</b>${f(e.ans,e.d)}</span>`}</span></div>`).join(''):`<p class="muted">${t('noHist')}</p>`}</div></div>
  <div class="row"><button class="btn s sm" data-a="export">${t('export')}</button><button class="btn s sm" data-a="resetask">${t('reset')}</button></div>
  ${buyDlg()}<dialog id="dlg"><h3>${t('resetQ')}</h3><p class="muted" style="margin:10px 0 20px;font-size:16px">${t('resetD')}</p><div class="row"><button class="btn s sm" data-a="resetno">${t('cancel')}</button><button class="btn d sm" data-a="resetyes">${t('confirm')}</button></div></dialog></main>`;
}

/* ---- render ---- */
function render(keep){
  normSub();
  document.documentElement.lang=view==='onb'?(ob.region==='world'?'en':'uk'):L();
  const body=view==='onb'?vOnb():view==='home'?vHome():view==='topic'?vTopic():view==='sprint'?vSprint():view==='sprrev'?sprReview():vCab();
  const y=keep?scrollY:0;
  $('#app').innerHTML=header()+body+footer();
  if(keep)scrollTo(0,y);
  if(view==='topic'&&tab==='viz'&&!locked(cur))mountViz(cur);
  if(dlg==='reset'&&$('#dlg'))$('#dlg').showModal();if(dlg==='buy'&&$('#dlgbuy'))$('#dlgbuy').showModal();
  if(view==='cab')acctMountOwner();
  if(view==='sprint')sprMount();
  document.title=(view==='topic'?topic(cur)[L()].t+' · ':'')+t('app');
}
function mountViz(id){
  const vz=VZ[id];if(!VS[id])VS[id]=vz.init();const vs=VS[id],ctl=vz.ctl(vs,L(),f,T);
  const ce=$('#vctl'),out=$('#vout');
  ce.innerHTML=ctl.map(c=>c.type==='select'?`<div class="r"><label class="f" for="c-${c.k}" style="margin:0">${c.label}</label><select id="c-${c.k}" data-k="${c.k}">${c.opts.map(([v,l])=>`<option value="${v}" ${vs[c.k]==v?'selected':''}>${l}</option>`).join('')}</select></div>`:c.type==='buttons'?`<div class="r"><span class="lab">${T('Змініть систему','Disturb the system')}</span><div class="row">${c.btns.map(([a,l])=>`<button class="btn s sm" data-vact="${a}">${T(l[0],l[1])}</button>`).join('')}</div></div>`:`<div class="r"><div class="h"><label for="c-${c.k}">${c.label}</label><output id="o-${c.k}">${c.fmt(vs[c.k])}</output></div><input id="c-${c.k}" type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${vs[c.k]}"></div>`).join('');
  const draw=()=>{const r=vz.draw(vs,L(),f,T);
    out.innerHTML=r.svg+(r.ph!=null?`<div style="max-width:420px;margin:14px auto 0">${phBar(Math.max(0,Math.min(100,(r.ph-1)/12*100)))}<div class="row" style="justify-content:space-between;font-size:13px;font-weight:600;margin-top:4px"><span>pH 1</span><span>7</span><span>13</span></div></div>`:'')+(r.after?`<div style="text-align:center">${r.after}</div>`:'')+`<div class="read" aria-live="polite">${r.read.map(([a,b])=>`<div><span class="lab" style="font-size:12px">${a}</span><b class="num" style="${String(b).length>12?'font-size:18px':''}">${b}</b></div>`).join('')}</div><div class="legend">${r.legend.map(([c,l])=>`<span><i class="dot" style="background:${c}"></i>${l}</span>`).join('')}</div>`};
  ce.oninput=e=>{const k=e.target.dataset.k;if(!k)return;vs[k]=e.target.tagName==='SELECT'?+e.target.value:+e.target.value;const c=ctl.find(x=>x.k===k);const o=$('#o-'+k);if(o&&c.fmt)o.textContent=c.fmt(vs[k]);draw()};
  ce.onclick=e=>{const b=e.target.closest('[data-vact]');if(b)vz.act(b.dataset.vact,vs,draw)};
  draw();
}

/* ---- events ---- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
  if(a&&a.indexOf('adm')===0){admDo(a,b);return}
  if(a&&a.indexOf('auth')===0){authDo(a,b);return}
  if(a&&a.indexOf('spr')===0){sprDo(a,b);return}
  if(acctDo(a,b)||payDo(a,b))return;
  if(a==='zoom'){const o=$('#vout');if(o){const z=o.classList.toggle('zoomed');b.setAttribute('aria-pressed',z);b.textContent=z?T('Зменшити малюнок','Fit drawing'):T('Збільшити малюнок','Enlarge drawing')}return}
  if(a==='lang'){if(view==='onb'){ob.ui=v;if(ob.step===2){ob.region=v==='en'?'world':'ua';ob.uni=''}else if(!ob.chg){ob.region=v==='en'?'world':'ua';ob.uni=''}}else{S.lang=v;save()}render(true)}
  else if(a==='reg'){ob.region=v;ob.uni='';render(true)}
  else if(a==='onb2'){ob.step=2;render()}
  else if(a==='onb1'){ob.step=1;render()}
  else if(a==='uni'){if(ob.region==='ua')ob.uni=v==='other'?'other':v==='gen'?'gen':UNIS[+v];else ob.uni=v==='pre'?'Pre-med':'Intl';render(true)}
  else if(a==='start'){
    S.region=ob.region;S.lang=ob.region==='ua'?'uk':'en';S.name=ob.name.trim();
    S.uni=ob.region==='ua'?(ob.uni==='other'?ob.other.trim():ob.uni==='gen'?UI.uk.general:ob.uni):(ob.uni==='Pre-med'?'Pre-med student':'International student');
    ob.chg=false;save();track('start',S.region);view='home';render();window.scrollTo(0,0)}
  else if(a==='home'){view='home';render()}
  else if(a==='cab'){view='cab';render()}
  else if(a==='topic'){track('topic',v);cur=v;tab='viz';view='topic';S.last=v;save();render()}
  else if(a==='pdf'){if(consOK(cur))consPdf(cur)}
  else if(a==='tab'){tab=v;render(true)}
  else if(a==='check')checkAns(cur);
  else if(a==='hint'){const s=S.task[cur];s.hint++;save();render(true)}
  else if(a==='sol'){S.task[cur].shown=true;save();render(true)}
  else if(a==='newtask'){newTask(cur);render(true)}
  else if(a==='buyno'){dlg=false;$('#dlgbuy').close()}
  else if(a==='buyyes'){if(!DEMO)return;const pl=PLANS[S.region==='ua'?'ua':'world'];S.sub={plan:buyPlan||pl.find(x=>x.best).id,ts:Date.now(),demo:true};dlg=false;if(cur&&S.task[cur]&&view==='topic')newTask(cur);save();render(true);toast(t('unlocked'))}
  else if(a==='suboff'){delete S.sub;save();render(true)}
  else if(a==='chreg'){const ua=S.region==='ua';let u='',o='';if(ua){if(S.uni===UI.uk.general)u='gen';else if(UNIS.includes(S.uni))u=S.uni;else{u='other';o=S.uni||''}}else u=S.uni==='Pre-med student'?'Pre-med':'Intl';ob={step:1,region:S.region,uni:u,other:o,name:S.name,chg:true};view='onb';render();window.scrollTo(0,0)}
  else if(a==='cancelchg'){ob.chg=false;view='home';render()}
  else if(a==='export'){const j=JSON.stringify(S,null,2);const fb=()=>{if($('#exp'))return;const x=document.createElement('textarea');x.id='exp';x.readOnly=true;x.value=j;x.style.marginTop='16px';b.parentNode.after(x);x.select()};try{navigator.clipboard.writeText(j).then(()=>toast(T('Скопійовано','Copied')),fb)}catch(x){fb()}}
  else if(a==='resetask'){dlg='reset';$('#dlg').showModal()}
  else if(a==='resetno'){dlg=false;$('#dlg').close()}
  else if(a==='resetyes'){dlg=false;try{localStorage.removeItem(KEY)}catch(x){}S=load();ob={step:1,region:'ua',uni:'',other:'',name:''};view='onb';render()}
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='nm')ob.name=el.value;
  else if(el.id==='oth'){ob.other=el.value;const b=document.querySelector('[data-a=start]');if(b)b.disabled=!el.value.trim()}
  else if(el.id==='pname'){S.name=el.value;save()}
  else if(el.dataset&&el.dataset.note){S.notes[el.dataset.note]=el.value;save();flash()}
});
document.addEventListener('change',e=>{if(e.target.id==='impf'&&e.target.files[0])acctImport(e.target.files[0])});
document.addEventListener('close',()=>{dlg=false},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='ansIn')checkAns(cur);if(e.key==='Escape'&&dlg){dlg=false}});
let ft;function flash(){clearTimeout(ft);ft=setTimeout(()=>toast(t('saved')),700)}
function toast(m){const o=$('.toast');if(o)o.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),1600)}
/* глибокі посилання з SEO-сторінок: ?lang=en та #t=<id> */
(function(){try{const q=new URLSearchParams(location.search),h=location.hash.match(/^#t=([a-z]+)$/),lg=q.get('lang');
if(!S.region){if(lg==='en'||lg==='uk')ob.ui=lg;ob.region=lg==='en'?'world':'ua'}
else if(h&&typeof topic==='function'&&topic(h[1])){cur=h[1];tab='viz';view='topic'}}catch(e){}})();
render();
try{trackVisit()}catch(e){}
setTimeout(()=>{try{srvSync()}catch(e){}},400);
