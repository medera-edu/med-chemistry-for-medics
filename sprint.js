'use strict';
/* Інтенсив «Модуль за 3 дні»: діагностика → практика слабких тем → пробний модуль на час.
   Питання беруться з авторських генераторів задач платформи (без реальних питань і білетів модуля). */
const SPR={price:149,early:99,until:'2026-12-16',days:14,upg:150,dxN:20,tmN:25,tmMin:40,weak:.6,need:5};
/* until: останній день раннього тарифу у форматі 'РРРР-ММ-ДД' (порожньо = ранньої ціни немає) */
const sprEarly=()=>!!SPR.until&&Date.now()<new Date(SPR.until+'T23:59:59').getTime();
const sprPrice=()=>sprEarly()?SPR.early:SPR.price;
const sprActive=()=>!!(S.sub&&S.sub.plan==='i'&&S.sub.exp>Date.now());
const sp=()=>S.sp||(S.sp={top:[],dx:null,d2:null,d3:null,run:null});
const sprOK=(k,raw)=>{const v=parseFloat(String(raw||'').replace(/\s/g,'').replace(',','.').replace('−','-'));if(isNaN(v))return false;return k.abs!=null?Math.abs(v-k.ans)<=k.abs:Math.abs(v-k.ans)<=k.rel*Math.abs(k.ans)};
const sprK=q=>G[q.id][q.g](U.rng(q.seed),L());
function sprBuild(ids,n){
  const out=[],used={};
  for(let i=0;i<n;i++){const id=ids[i%ids.length],len=G[id].length;used[id]=used[id]||[];
    let g=Math.floor(Math.random()*len),tries=0;while(used[id].includes(g)&&tries++<len)g=(g+1)%len;used[id].push(g);
    out.push({id,g,seed:Math.floor(Math.random()*1e9)})}
  for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
  return out}
const sprDays=()=>{const s=sp();return[!!s.dx,!!(s.d2&&s.d2.done),!!s.d3]};
function sprWeak(){const s=sp();if(!s.dx)return[];const r=Object.entries(s.dx.res).map(([id,[a,n]])=>({id,p:n?a/n:0})).sort((x,y)=>x.p-y.p);
  let w=r.filter(x=>x.p<SPR.weak);if(!w.length)w=r.slice(0,2);return w.slice(0,4).map(x=>x.id)}
const tn=id=>topic(id)[L()].t;
function sprFin(kind){
  const s=sp(),r=s.run;if(!r)return;const raw=r.ans.slice(),res={};let ok=0;
  r.qs.forEach((q,i)=>{const k=sprK(q),good=sprOK(k,raw[i]);res[q.id]=res[q.id]||[0,0];res[q.id][1]++;if(good){res[q.id][0]++;ok++}});
  const secs=Math.min(Math.round((Date.now()-r.t0)/1000),r.dur?r.dur*60:1e9);
  if(kind==='dx')s.dx={ts:Date.now(),ok,n:r.qs.length,res};
  else s.d3={ts:Date.now(),ok,n:r.qs.length,res,secs,qs:r.qs,ans:raw};
  s.run=null;mark();save();window._sprShow=kind}
function sprFmt(sec){const m=Math.floor(sec/60),s=sec%60;return m+':'+String(s).padStart(2,'0')}
const sprBar=(p,c)=>`<div style="height:12px;border:2px solid #101820;border-radius:8px;background:#fff;overflow:hidden"><b style="display:block;height:100%;width:${Math.round(p*100)}%;background:${c||'#C6F432'}"></b></div>`;
const sprRes=res=>Object.entries(res).map(([id,[a,n]])=>{const p=n?a/n:0,weak=p<SPR.weak;return `<div style="margin-top:10px"><div class="row" style="justify-content:space-between;font-weight:700"><span>${esc(tn(id))}</span><span class="num" style="color:${weak?'#B3261E':'#101820'}">${a}/${n}${weak?' · '+T('слабка тема','weak topic'):''}</span></div>${sprBar(p,weak?'#FF9A1F':'#C6F432')}</div>`}).join('');

/* ---------- сторінка ---------- */
function vSprint(){
  const s=sp(),d=sprDays(),done=d.filter(Boolean).length,paid=!!S.sub,act=sprActive(),r=s.run;
  if(r)return sprRun();
  const intro=`<div style="padding:36px 0 8px"><div class="lab">${T('Інтенсив','Intensive')}</div><h1 style="font-size:clamp(32px,5vw,50px);margin-top:10px">${T('Модуль за 3 дні','Module in 3 days')}</h1><p class="muted" style="margin-top:12px;max-width:680px;font-size:19px">${T('Покроковий план перед модулем: діагностика покаже слабкі теми, потім практика саме на них, а на третій день — пробний модуль на час із розбором кожної помилки.','A step-by-step plan before your exam: a diagnostic finds weak topics, then focused practice, then a timed trial module with every mistake explained.')}</p></div>`;
  const price=act?`<div class="card k" style="max-width:820px"><b style="font-size:20px">${T('Інтенсив активний до ','Intensive active until ')}${dFmt(S.sub.exp)}</b><p class="muted" style="margin-top:8px">${T('Хочете вчитися далі? Семестр зараз за ','Want to keep going? A semester is now ')}<b>${SPR.upg} ${T('грн замість 299','UAH instead of 299')}</b>.</p><div class="row" style="margin-top:12px"><button class="btn sm" data-a="buy" data-v="s">${T('Семестр за ','Semester for ')}${SPR.upg} ${T('грн','UAH')}</button></div></div>`
   :paid?'':`<div class="card k" style="max-width:820px"><div class="row" style="justify-content:space-between;align-items:center"><div><span class="lab">${T('Разовий доступ на ','One-time access for ')}${SPR.days} ${T('днів','days')}</span><div style="margin-top:6px;display:flex;gap:12px;align-items:baseline;flex-wrap:wrap"><b class="num" style="font-size:40px;font-weight:800">${sprPrice()} ${T('грн','UAH')}</b>${sprEarly()?`<s class="muted" style="font-size:20px">${SPR.price} ${T('грн','UAH')}</s><span class="badge b-new">${T('ранній тариф до ','early price until ')}${new Date(SPR.until+'T12:00:00').toLocaleDateString('uk-UA',{day:'numeric',month:'long'})}</span>`:''}</div></div><button class="btn" style="min-height:52px" data-a="buy" data-v="i">${T('Отримати інтенсив','Get the intensive')}</button></div><p class="muted" style="margin-top:10px;font-size:14px">${T('Одна оплата відкриває всі дні інтенсиву на '+SPR.days+' днів. Діагностика безкоштовна. Після інтенсиву семестр коштує ','The diagnostic is free. After the intensive a semester costs ')}${SPR.upg} ${T('грн замість 299.','UAH instead of 299.')}</p></div>`;
  const topSel=`<div class="card" style="max-width:820px"><span class="lab">${T('Крок 0 · теми вашого модуля','Step 0 · your module topics')}</span><p class="muted" style="margin-top:6px;font-size:15px">${T('Оберіть теми, які входять у ваш модуль (дивіться робочу програму кафедри). Мінімум дві.','Choose the topics in your module (see your department syllabus). At least two.')}</p><div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">${TOPICS.map(x=>`<button class="pill" role="checkbox" aria-checked="${s.top.includes(x.id)}" data-a="sprT" data-v="${x.id}">${esc(x[L()].t)}</button>`).join('')}</div><div class="row" style="margin-top:12px"><button class="btn s sm" data-a="sprAll">${T('Обрати всі','Select all')}</button><button class="btn s sm" data-a="sprNone">${T('Скинути','Clear')}</button></div></div>`;
  const ok2=s.top.length>=2;
  const c1=`<div class="card" style="max-width:820px"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><span class="lab">${T('День 1 · безкоштовно','Day 1 · free')}</span><h3 style="margin-top:6px">${T('Діагностика','Diagnostic')}${d[0]?' ✓':''}</h3><p class="muted" style="margin-top:6px;font-size:15px">${T(SPR.dxN+' питань з усіх обраних тем. Результат покаже «червоні» теми.',SPR.dxN+' questions across your topics. The result shows your weak topics.')}</p></div><button class="btn ${d[0]?'s':''}" data-a="sprDx" ${ok2?'':'disabled'}>${d[0]?T('Пройти ще раз','Retake'):T('Почати діагностику','Start the diagnostic')}</button></div>${d[0]?`<div style="margin-top:14px"><b>${s.dx.ok}/${s.dx.n}</b> ${T('правильних','correct')}${sprRes(s.dx.res)}</div>`:''}</div>`;
  const w=sprWeak(),lockMsg=paid?'':` <span class="badge b-pre">${lockI()}${T('після оплати','after payment')}</span>`;
  const base=(s.d2&&s.d2.base)||{},got=id=>Math.max(0,cnt(id)-(base[id]||0));
  const c2=`<div class="card" style="max-width:820px;${d[0]?'':'opacity:.55'}"><span class="lab">${T('День 2','Day 2')}${lockMsg}</span><h3 style="margin-top:6px">${T('Практика слабких тем','Practice your weak topics')}${d[1]?' ✓':''}</h3><p class="muted" style="margin-top:6px;font-size:15px">${T('Розв’яжіть щонайменше '+SPR.need+' нових задач у кожній слабкій темі (можна й більше, задач безліч). Задачі генеруються з новими числами, до кожної є підказки й покроковий розв’язок.','Solve at least '+SPR.need+' new problems in each weak topic (more is fine, there is no limit). Numbers are fresh each time, with hints and step-by-step solutions.')}</p>
   ${d[0]&&paid?(s.d2?w.map(id=>`<div style="margin-top:12px"><div class="row" style="justify-content:space-between;font-weight:700"><span>${esc(tn(id))}</span><span class="num">${Math.min(got(id),SPR.need)}/${SPR.need}</span></div>${sprBar(Math.min(1,got(id)/SPR.need))}<div class="row" style="margin-top:8px"><button class="btn s sm" data-a="sprGo" data-v="${id}">${T('Відкрити задачі','Open problems')}</button></div></div>`).join('')+(d[1]?'':`<div class="row" style="margin-top:12px"><button class="btn sm" data-a="sprCheck2">${T('Перевірити прогрес','Check progress')}</button></div>`):`<div class="row" style="margin-top:12px"><button class="btn" data-a="sprStart2">${T('Почати день 2','Start day 2')}</button></div>`):''}${d[0]&&!paid?`<div class="row" style="margin-top:12px"><button class="btn" data-a="buy" data-v="i">${T('Відкрити дні 2–3: одна оплата '+sprPrice()+' грн','Unlock days 2–3: one payment of '+sprPrice()+' UAH')}</button></div>`:''}</div>`;
  const c3=`<div class="card" style="max-width:820px;${d[0]?'':'opacity:.55'}"><span class="lab">${T('День 3','Day 3')}${lockMsg}</span><h3 style="margin-top:6px">${T('Пробний модуль','Trial module')}${d[2]?' ✓':''}</h3><p class="muted" style="margin-top:6px;font-size:15px">${T(SPR.tmN+' питань за '+SPR.tmMin+' хвилин. Після завершення — бал і розбір кожної помилки, а також шпаргалка формул зі слабких тем.',SPR.tmN+' questions in '+SPR.tmMin+' minutes. Afterwards: your score, every mistake explained and a formula sheet for weak topics.')}</p>
   ${d[2]?`<div style="margin-top:14px"><b>${s.d3.ok}/${s.d3.n}</b> · ${Math.round(s.d3.ok/s.d3.n*100)}% · ${sprFmt(s.d3.secs)}${sprRes(s.d3.res)}</div>`:''}${paid&&d[0]?`<div class="row" style="margin-top:12px;gap:8px"><button class="btn ${d[2]?'s':''}" data-a="sprTm">${d[2]?T('Пройти ще раз','Retake'):T('Почати пробний модуль','Start the trial module')}</button>${d[2]?`<button class="btn s" data-a="sprRev">${T('Розбір помилок і шпаргалка','Mistakes and formula sheet')}</button>`:''}</div>`:''}${!paid&&d[0]?`<div class="row" style="margin-top:12px"><button class="btn" data-a="buy" data-v="i">${T('Відкрити дні 2–3: одна оплата '+sprPrice()+' грн','Unlock days 2–3: one payment of '+sprPrice()+' UAH')}</button></div>`:''}</div>`;
  const show=window._sprShow;window._sprShow=null;
  const after=show==='dx'&&!paid?`<div class="card k" style="max-width:820px" role="status"><b style="font-size:20px">${T('Є слабкі теми: '+sprWeak().map(tn).join(', ')+'.','Weak topics: '+sprWeak().map(tn).join(', ')+'.')}</b><p class="muted" style="margin-top:6px">${T('Закрийте їх за 3 дні: практика, пробний модуль і розбір помилок.','Close them in 3 days: practice, trial module and mistake review.')}</p><div class="row" style="margin-top:12px"><button class="btn" data-a="buy" data-v="i">${T('Закрити їх за 3 дні — '+sprPrice()+' грн','Close them in 3 days — '+sprPrice()+' UAH')}</button></div></div>`:'';
  return `<main id="main" class="wrap fade" style="padding-bottom:64px">${intro}<div style="display:grid;gap:16px;margin-top:8px">${after}${price}<div class="card" style="max-width:820px"><div class="row" style="justify-content:space-between;font-weight:800"><span>${T('Прогрес інтенсиву','Intensive progress')}</span><span class="num">${done}/3</span></div>${sprBar(done/3)}</div>${topSel}${c1}${c2}${c3}</div><p class="muted" style="margin-top:20px;font-size:14px;max-width:820px">${T('Усі питання створені автором платформи як типові задачі за темами. Реальних питань чи білетів модуля тут немає.','All questions are original typical problems by topic. No real exam questions or tickets are used here.')}</p>${buyDlg()}</main>`}

/* ---------- проходження тесту ---------- */
function sprRun(){
  const r=sp().run,i=r.i,q=r.qs[i],k=sprK(q),last=i===r.qs.length-1,tm=r.kind==='tm';
  const dots=r.qs.map((x,j)=>`<span style="display:inline-block;width:12px;height:12px;border-radius:50%;border:2px solid #101820;background:${r.ans[j]!==''&&r.ans[j]!=null?'#C6F432':'#fff'};${j===i?'outline:2px solid #101820;outline-offset:2px':''}"></span>`).join('');
  return `<main id="main" class="wrap fade" style="padding:28px 0 64px;max-width:820px"><div class="row" style="justify-content:space-between;align-items:center"><span class="lab">${tm?T('Пробний модуль','Trial module'):T('Діагностика','Diagnostic')} · ${T('питання','question')} ${i+1}/${r.qs.length}</span>${tm?`<b class="num" id="sprT" style="font-size:24px">${sprFmt(Math.max(0,Math.round((r.t0+r.dur*60000-Date.now())/1000)))}</b>`:''}</div>
  <div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap" aria-hidden="true">${dots}</div>
  <div class="card cloud" style="padding:20px 24px;margin-top:16px"><div class="lab">${esc(tn(q.id))}</div><p class="qtext" style="margin-top:6px">${k.q}</p></div>
  <label class="f" for="sprIn" style="margin-top:16px">${t('answer')}</label><div class="ans"><input id="sprIn" type="text" inputmode="decimal" autocomplete="off" value="${esc(r.ans[i]||'')}"><span class="unit">${k.unit}</span></div>
  <div class="row" style="margin-top:18px;gap:8px"><button class="btn s" data-a="sprPrev" ${i?'':'disabled'}>${T('Назад','Back')}</button>${last?`<button class="btn" data-a="sprDone">${T('Завершити','Finish')}</button>`:`<button class="btn" data-a="sprNext">${T('Далі','Next')}</button>`}<button class="btn s" data-a="sprQuit">${T('Вийти без результату','Exit without result')}</button></div></main>`}
function sprReview(){
  const s=sp(),d=s.d3;if(!d)return '';
  const wr=d.qs.map((q,i)=>({q,i,k:sprK(q),a:d.ans[i]})).filter(x=>!sprOK(x.k,x.a));
  const weak=[...new Set(wr.map(x=>x.q.id))];
  const forms=weak.map(id=>{const th=topic(id)[L()].th.filter(h=>/class="m"/.test(h));return `<div style="margin-top:14px"><b>${esc(tn(id))}</b>${th.join('')}</div>`}).join('');
  return `<main id="main" class="wrap fade" style="padding:28px 0 64px;max-width:820px"><div class="row noprint" style="justify-content:space-between"><button class="btn s sm" data-a="sprBack">← ${T('До інтенсиву','Back to the intensive')}</button><button class="btn sm" data-a="sprPrint">${T('Друкувати шпаргалку / зберегти PDF','Print sheet / save as PDF')}</button></div>
  <h1 style="font-size:clamp(28px,4vw,40px);margin-top:18px">${T('Розбір пробного модуля','Trial module review')}</h1><p style="font-size:20px;margin-top:8px"><b class="num">${d.ok}/${d.n}</b> · ${Math.round(d.ok/d.n*100)}% · ${sprFmt(d.secs)}</p>
  <div class="card cloud" style="margin-top:16px" id="sprSheet"><span class="lab">${T('Шпаргалка формул зі слабких тем','Formula sheet for weak topics')}</span>${forms||`<p class="muted" style="margin-top:6px">${T('Помилок немає, слабких тем теж.','No mistakes, no weak topics.')}</p>`}</div>
  ${wr.map(x=>`<div class="card" style="margin-top:14px"><span class="lab">${esc(tn(x.q.id))} · ${T('питання','question')} ${x.i+1}</span><p class="qtext" style="margin-top:6px">${x.k.q}</p><p style="margin-top:8px;font-weight:700;color:#B3261E">${T('Ваша відповідь','Your answer')}: ${esc(x.a||'—')} ${x.a?x.k.unit:''}</p><div class="steps" style="margin-top:10px">${x.k.steps.map((st,j)=>`<div class="step"><span class="n">${j+1}</span><span class="m"><span class="hl now">${st}</span></span></div>`).join('')}</div><p class="muted" style="margin-top:8px;font-size:15px">${t('expected')}: <b class="num" style="color:#101820">${f(x.k.ans,x.k.d)} ${x.k.unit}</b></p></div>`).join('')}${wr.length?'':`<p style="margin-top:16px;font-weight:700">${T('Усі відповіді правильні. Чудово!','All answers correct. Great!')}</p>`}</main>`}

function sprMount(){
  clearInterval(window._sprT);const r=sp().run;
  if(r&&r.kind==='tm'){window._sprT=setInterval(()=>{const el=$('#sprT');if(!el||!sp().run){clearInterval(window._sprT);return}
    const left=Math.round((r.t0+r.dur*60000-Date.now())/1000);el.textContent=sprFmt(Math.max(0,left));if(left<=0){clearInterval(window._sprT);sprSave();sprFin('tm');view='sprint';render();toast(T('Час вийшов','Time is up'))}},1000)}
  if(r){const inp=$('#sprIn');if(inp)inp.focus()}}
function sprSave(){const r=sp().run,el=$('#sprIn');if(r&&el)r.ans[r.i]=el.value}
function sprDo(a,b){
  const s=sp(),v=b&&b.dataset.v;
  if(a==='sprT'){s.top=s.top.includes(v)?s.top.filter(x=>x!==v):[...s.top,v];save();render(true);return}
  if(a==='sprAll'){s.top=TOPICS.map(x=>x.id);save();render(true);return}
  if(a==='sprNone'){s.top=[];save();render(true);return}
  if(a==='sprDx'){if(s.top.length<2)return;s.run={kind:'dx',qs:sprBuild(s.top,SPR.dxN),i:0,ans:Array(SPR.dxN).fill(''),t0:Date.now(),dur:0};save();render();return}
  if(a==='sprTm'){if(!S.sub||s.top.length<2)return;s.run={kind:'tm',qs:sprBuild(s.top,SPR.tmN),i:0,ans:Array(SPR.tmN).fill(''),t0:Date.now(),dur:SPR.tmMin};save();render();return}
  if(a==='sprNext'||a==='sprPrev'){sprSave();s.run.i+=a==='sprNext'?1:-1;save();render();return}
  if(a==='sprDone'){sprSave();const k=s.run.kind;sprFin(k);view='sprint';render();window.scrollTo(0,0);return}
  if(a==='sprQuit'){s.run=null;save();render();return}
  if(a==='sprStart2'){const base={};sprWeak().forEach(id=>base[id]=cnt(id));s.d2={base,ts:Date.now(),done:false};save();render(true);return}
  if(a==='sprCheck2'){const w=sprWeak(),base=s.d2.base;if(w.every(id=>cnt(id)-(base[id]||0)>=SPR.need)){s.d2.done=true;save();toast(T('День 2 пройдено','Day 2 complete'))}else toast(T('Ще є задачі в слабких темах','Some problems are still open'));render(true);return}
  if(a==='sprGo'){cur=v;tab='tasks';view='topic';S.last=v;save();render();return}
  if(a==='sprRev'){view='sprrev';render();window.scrollTo(0,0);return}
  if(a==='sprBack'){view='sprint';render();return}
  if(a==='sprPrint'){window.print();return}
  if(a==='sprOpen'){track('spr_open');view='sprint';render();window.scrollTo(0,0);return}}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='sprIn'){const r=sp().run;if(!r)return;const nx=document.querySelector('[data-a="sprNext"]')||document.querySelector('[data-a="sprDone"]');if(nx)nx.click()}});
