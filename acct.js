
'use strict';
/* acct: кабінет за поштою, коди доступу, перенос прогресу файлом */
const DEMO=false;                         /* demo-кнопка «Купити»: вимкнути перед запуском продажів */
const PAY={contact:'Telegram @chemistryformedics_bot (t.me/chemistryformedics_bot)',link:'',name:'ГРЕЙДА ОЛЬГА ВАСИЛІВНА',iban:'UA423052990262036400943558712'};         /* link — https-посилання на сторінку оплати ФОП (банк); не номер картки */                  /* напр. 'Telegram @name' — показується біля кодів доступу */
const ACC={SECRET:'1cc8c698eab92461803d10b7',EPOCH:Date.UTC(2026,0,1)};
const API='https://script.google.com/macros/s/AKfycbyfSrQTBOuK_Q3h51dVwCfwEF_T7JMidDf72wad2MkElky978extOczhVLG5e7pOG99bg/exec';                              /* адреса веб-застосунку Google Apps Script (див. інструкцію); порожньо = без сервера */
const accKey=e=>'hdm-acc:'+e;
/* --- облік відвідувань (анонімний, без пошти й імені): випадковий ID браузера + короткі події --- */
const VID=(()=>{let v='',n=0;try{v=localStorage.getItem('hdm-vid')||'';if(!v){v=Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem('hdm-vid',v);n=1}}catch(e){v='x'+Math.random().toString(36).slice(2,10);n=1}return{v,n}})();
const _tr=new Set(),noTrack=()=>{try{return !!localStorage.getItem('hdm-notrack')}catch(e){return false}};
function track(ev,a,b,c){if(!API||noTrack())return;try{const k=ev+'|'+(a||'');if(_tr.has(k))return;_tr.add(k);fetch(API,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({act:'hit',vid:VID.v,ev,a:String(a||'').slice(0,60),b:String(b||'').slice(0,60),c:String(c||'').slice(0,30)})}).catch(()=>{})}catch(e){}}
function trackVisit(){try{if(sessionStorage.getItem('hdm-sv'))return;sessionStorage.setItem('hdm-sv','1')}catch(e){}
  let ref='direct';try{const h=new URL(document.referrer).hostname;if(h&&h!==location.hostname)ref=h.replace(/^www\./,'')}catch(e){}
  const lg=(typeof S!=='undefined'&&S.lang)||(typeof ob!=='undefined'&&ob.ui)||'uk';
  track('visit',ref,(location.pathname.split('/').pop()||'index').replace(/\.html$/,'')+(location.hash.match(/^#t=/)?'#t':''),(S.tok?1:0)+'|'+VID.n+'|'+lg)}
async function apiPost(o){
  if(!API)return null;
  try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),30000);
    const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o),signal:c.signal,redirect:'follow'});
    clearTimeout(tm);return await r.json()}catch(e){return null}}
function applySrv(r){
  if(!r||!r.ok||r.verified===false)return false;
  const now=Date.now();let ch=false;
  if(r.exp>now){
    const cur=S.sub?(S.sub.rc?S.sub.exp:((chkCode(S.email,S.sub.code)||{}).exp||0)):0;
    if(r.exp>cur+1000){S.sub={plan:r.plan,rc:'srv',exp:r.exp,ts:now};ch=true}}
  else if(r.revokedAt&&S.sub&&(S.sub.ts||0)<r.revokedAt){delete S.sub;ch=true}
  if(ch){save();render(true)}return ch}
const solvedN=()=>Object.values(S.solved||{}).reduce((n,x)=>n+(x||[]).length,0),solvedT=()=>Object.keys(S.solved||{}).filter(k=>(S.solved[k]||[]).length).join(',');
async function srvSync(){
  if(!API||!S.email)return;
  const r=await apiPost({act:'sync',email:S.email,tok:S.tok,have:S.supd||0,name:S.name,region:S.region,uni:S.uni,solved:solvedN(),topics:solvedT()});
  if(!r||!r.ok)return;
  if(r.verified===false&&S.tok){delete S.tok;save();render(true);return}
  if(r.verified&&r.state){mergeState(r.state);S.supd=r.upd||S.supd;save();if(S.region&&view==='onb'&&!ob.chg)view='home';render(true)}
  applySrv(r)}
const CONS=()=>API?`<p class="muted" style="font-size:13px;margin-top:8px;max-width:520px">${T('Ми зберігаємо вашу пошту, ім’я й статус підписки, щоб відкривати доступ на різних пристроях. Дані не передаємо третім особам. ','We store your email, name and subscription status to open access on different devices. We do not share them with third parties. ')}<a href="pryvatnist.html" target="_blank">${T('Політика конфіденційності','Privacy policy')}</a></p>`:'';

const okMail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
function hh(s){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return((h2>>>0).toString(36)+(h1>>>0).toString(36)).toUpperCase().padStart(6,'0').slice(0,6)}
function mkCode(email,plan,expMs){
  const d=Math.floor((expMs-ACC.EPOCH)/864e5),e=d.toString(36).toUpperCase().padStart(3,'0'),p=plan.toUpperCase();
  return p+e+'-'+hh(email.trim().toLowerCase()+'|'+p+e+'|'+ACC.SECRET)}
function chkCode(email,code){
  const m=/^([MSY])([0-9A-Z]{3})-([0-9A-Z]{6})$/.exec(String(code||'').trim().toUpperCase());if(!m||!email)return null;
  if(hh(email.trim().toLowerCase()+'|'+m[1]+m[2]+'|'+ACC.SECRET)!==m[3])return null;
  return{plan:m[1].toLowerCase(),exp:ACC.EPOCH+parseInt(m[2],36)*864e5+864e5-1}}
function normSub(){
  if(!S.sub)return;
  if(S.sub.demo){if(!DEMO){delete S.sub;save()}return}
  if(S.sub.rc){if(!(S.sub.exp>Date.now())){delete S.sub;save()}return}
  const r=chkCode(S.email,S.sub.code);if(!r||Date.now()>r.exp){delete S.sub;save()}}
const dFmt=ms=>new Date(ms).toLocaleDateString(L()==='uk'?'uk-UA':'en-GB');
function subText(){
  if(S.sub&&S.sub.demo)return t('subOn');
  const r=S.sub&&(S.sub.rc?{exp:S.sub.exp}:chkCode(S.email,S.sub.code));return T('Активна до ','Active until ')+(r?dFmt(r.exp):'')}
function acctHave(){return `<p style="margin-top:14px"><button class="btn s sm" data-a="cab">${T('Є код доступу? Ввести в кабінеті','Have an access code? Enter it in your space')}</button></p>`}
function acctCards(){
  const em=S.email,pay=PAY.contact?`<p class="muted" style="margin-top:10px;font-size:15px">${T('Щоб отримати код, оплатіть підписку й напишіть: ','To get a code, pay for the subscription and write to: ')}<b>${esc(PAY.contact)}</b>. ${T('У боті натисніть «Почати» й одразу напишіть — не чекайте відповіді бота.','In the bot press “Start” and write right away — no need to wait for a reply.')}</p>`:'';
  const acc=API?(S.tok?`<div class="row" style="justify-content:space-between;align-items:center"><div style="min-width:240px"><span class="lab">${T('Ви увійшли','Signed in')}</span><p style="font-weight:800;font-size:20px;margin-top:4px;overflow-wrap:anywhere">${esc(em)}</p><p class="muted" style="font-size:15px;margin-top:6px;max-width:560px">${T('Прогрес і підписка зберігаються на сервері: увійдіть тією ж поштою й паролем на будь-якому пристрої.','Progress and subscription are stored online: sign in with the same email and password on any device.')}</p></div><button class="btn s sm" data-a="logout">${T('Вийти','Sign out')}</button></div>`:`<span class="lab">${T('Особистий кабінет','Your account')}</span><p style="font-weight:800;font-size:22px;margin-top:6px">${T('Увійдіть або створіть кабінет','Sign in or create an account')}</p><ul class="muted" style="margin:10px 0 0 18px;font-size:16px;line-height:1.6"><li>${T('прогрес і нотатки збережуться назавжди','your progress and notes are saved for good')}</li><li>${T('підписка діє на всіх ваших пристроях','your subscription works on all devices')}</li><li>${T('вхід за поштою й паролем, без файлів','sign in with email and password, no files')}</li></ul>${em?`<p class="muted" style="margin-top:10px;font-size:15px">${T('Поточний прогрес у цьому браузері (','Current progress in this browser (')}${esc(em)}${T(') збережеться в кабінеті.',') will be saved to your account.')}</p>`:''}<div class="row" style="margin-top:16px"><button class="btn" data-a="authm" data-v="login">${T('Увійти','Sign in')}</button><button class="btn s" data-a="authm" data-v="reg">${T('Створити кабінет','Create account')}</button></div>`):em?`<div class="row" style="justify-content:space-between;align-items:center"><div style="min-width:240px"><span class="lab">${T('Акаунт','Account')}</span><p style="font-weight:800;font-size:20px;margin-top:4px;overflow-wrap:anywhere">${esc(em)}</p><p class="muted" style="font-size:15px;margin-top:6px;max-width:560px">${T('Прогрес цього акаунта зберігається в цьому браузері. Щоб продовжити на іншому пристрої, збережіть прогрес у файл і відновіть його там.','This account\'s progress is saved in this browser. To continue on another device, save your progress to a file and restore it there.')}</p></div><button class="btn s sm" data-a="logout">${T('Вийти','Sign out')}</button></div>`
  :`<span class="lab">${T('Акаунт за поштою','Account by email')}</span><p class="muted" style="margin-top:6px;font-size:16px;max-width:600px">${T('Вкажіть пошту: прогрес збережеться під нею, а код доступу прив’яжеться до цієї пошти.','Enter your email: progress is saved under it and your access code is tied to it.')}</p><div class="row" style="margin-top:14px;align-items:flex-end"><div style="flex:1;min-width:240px;max-width:380px"><label class="f" for="em">Email</label><input id="em" type="email" autocomplete="email" placeholder="name@gmail.com"></div><button class="btn sm" data-a="login">${T('Зберегти й увійти','Save & sign in')}</button></div>${CONS()}`;
  const code=S.sub&&!S.sub.demo?'':`<div class="sec" style="padding-bottom:0"><div class="card"><span class="lab">${T('Код доступу','Access code')}</span><p class="muted" style="margin-top:6px;font-size:16px">${T('Після оплати ви отримуєте код. Він відкриває всі теми й PDF-конспекти на термін підписки.','After payment you receive a code. It unlocks all topics and PDF study sheets for the subscription period.')}</p>${pay}<div class="row" style="margin-top:14px;align-items:flex-end"><div style="flex:1;min-width:220px;max-width:320px"><label class="f" for="cd">${T('Код','Code')}</label><input id="cd" type="text" autocomplete="off" placeholder="M1AB-XXXXXX" style="text-transform:uppercase"></div><button class="btn sm" data-a="redeem">${T('Активувати','Activate')}</button></div></div></div>`;
  const file=`<div class="sec" style="padding-bottom:0"><div class="card"><span class="lab">${T('Перенос прогресу','Move your progress')}</span><div class="row" style="margin-top:12px"><button class="btn s sm" data-a="savefile">${T('Зберегти прогрес у файл','Save progress to a file')}</button><label class="btn s sm" for="impf" style="cursor:pointer">${T('Відновити з файлу','Restore from a file')}</label><input id="impf" type="file" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></div></div></div>`;
  const ver=false&&API&&em&&!S.tok?`<div class="sec" style="padding-bottom:0"><div class="card" style="background:#FFFBD6"><span class="lab">${T('Підтвердіть пошту','Confirm your email')}</span><p class="muted" style="margin-top:6px;font-size:16px;max-width:600px">${T('Після підтвердження доступ підписки автоматично з’являтиметься на всіх ваших пристроях.','After confirming, your subscription opens automatically on all your devices.')}</p><p style="margin-top:12px"><button class="btn sm" data-a="otpask">${T('Надіслати код на пошту','Send a code to my email')}</button></p></div></div>`:'';
  return `<div class="sec" style="padding-bottom:0"><div class="card k">${acc}</div></div>${ver}${code}${file}<div id="ownbox"></div>`}
function acctOnbLogin(){
  if(API)return S.tok?'':`<div class="card" style="margin-top:26px;max-width:560px;background:#FFFBD6"><span class="lab">${T('Особистий кабінет','Your account')}</span><p style="font-weight:700;font-size:18px;margin-top:6px">${T('Вже користуєтесь або купили підписку?','Already a user or bought a subscription?')}</p><p class="muted" style="font-size:15px;margin-top:4px">${T('Увійдіть — прогрес і доступ підтягнуться на будь-якому пристрої.','Sign in and your progress and access follow you to any device.')}</p><div class="row" style="margin-top:14px"><button class="btn" data-a="authm" data-v="login">${T('Увійти','Sign in')}</button><button class="btn s" data-a="authm" data-v="reg">${T('Створити кабінет','Create account')}</button></div></div>`;
  return ob.login?`<div class="card" style="margin-top:22px;max-width:520px"><label class="f" for="em">${T('Пошта вашого кабінету','Your account email')}</label><div class="row" style="margin-top:8px"><input id="em" type="email" autocomplete="email" placeholder="name@gmail.com" style="flex:1;min-width:200px"><button class="btn sm" data-a="obgo">${T('Увійти','Sign in')}</button></div><p class="muted" style="font-size:14px;margin-top:8px">${T('Працює, якщо ви вже входили з цього браузера. На новому пристрої відновіть прогрес із файлу в кабінеті.','Works if you signed in from this browser before. On a new device restore your progress from a file in your space.')}</p></div>`:`<p style="margin-top:18px"><button class="back" data-a="oblogin">${T('Вже маєте кабінет? Увійти за поштою','Already have a space? Sign in with email')}</button></p>`}
function acctSwitch(email){
  const prev=S.email;if(prev){try{localStorage.setItem(accKey(prev),JSON.stringify(S))}catch(e){}}
  let st=null;try{st=JSON.parse(localStorage.getItem(accKey(email)))}catch(e){}
  if(st&&st.v===1){S=st}else{S.email=email}
  S.email=email;save();normSub()}
function acctDo(a,b){
  if(a==='login'||a==='obgo'){
    const e=($('#em')||{}).value||'',m=e.trim().toLowerCase();
    if(!okMail(m)){toast(T('Введіть правильну пошту','Enter a valid email'));return true}
    acctSwitch(m);srvSync();if(a==='obgo'){ob.login=false;view=S.region?'home':'onb'}render();toast(T('Готово','Done'));return true}
  if(a==='oblogin'){ob.login=true;render(true);return true}
  if(a==='logout'){const tk=S.tok;
    if(S.tok)pushNow();
    try{const c=Object.assign({},S);delete c.tok;localStorage.setItem(accKey(S.email),JSON.stringify(c));localStorage.removeItem(KEY)}catch(e){}
    S=load();ob={step:1,region:null,uni:'',other:'',name:''};view='onb';render();return true}
  if(a==='redeem'){
    if(!S.email){toast(T('Спершу вкажіть пошту вище','Enter your email above first'));return true}
    const c=(($('#cd')||{}).value||'').trim().toUpperCase(),r=chkCode(S.email,c);
    if(!r){toast(T('Код не підходить до цієї пошти','This code does not match your email'));return true}
    if(Date.now()>r.exp){toast(T('Термін коду вичерпано','This code has expired'));return true}
    S.sub={plan:r.plan,code:c,ts:Date.now()};save();render(true);toast(T('Доступ відкрито до ','Access until ')+dFmt(r.exp));return true}
  if(a==='savefile'){acctExport();return true}
  if(a==='gen'){
    const em=(($('#ge')||{}).value||'').trim().toLowerCase(),pl=$('#gp').value,mo=+$('#gm').value;
    if(!okMail(em)){toast('email?');return true}
    const d=new Date();d.setMonth(d.getMonth()+mo);const c=mkCode(em,pl,d.getTime());
    $('#gout').textContent=c+'  ·  '+em+'  ·  → '+dFmt(d.getTime());
    try{navigator.clipboard.writeText(c).catch(()=>{})}catch(e){}return true}
  return false}
async function acctExport(){
  const o=JSON.parse(JSON.stringify(S));delete o.tok;if(!o.sub||!(o.sub.code||o.sub.rc))delete o.sub;
  const data=JSON.stringify(o,null,2),name='hdm-progress'+(S.email?'-'+S.email.replace(/[^a-z0-9]+/gi,'_'):'')+'.json';
  let dl=null;try{dl=window.claude&&await window.claude.use('downloads')}catch(e){}
  try{
    if(dl){await dl.save({filename:name,data});toast(T('Файл збережено','File saved'))}
    else{const u=URL.createObjectURL(new Blob([data],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6000)}
  }catch(e){if(!(e&&e.code==='declined'))toast(T('Не вдалося зберегти файл тут','Could not save the file here'))}}
function acctImport(file){
  const r=new FileReader();r.onload=()=>{try{
    const o=JSON.parse(r.result);if(!o||o.v!==1||typeof o.solved!=='object')throw 0;
    S=Object.assign({v:1,name:'',region:null,uni:'',lang:'uk',solved:{},task:{},hist:[],notes:{},days:[],att:0,last:null},o);
    normSub();save();view=S.region?'home':'onb';render();toast(T('Прогрес відновлено','Progress restored'))
  }catch(e){toast(T('Це не файл прогресу платформи','This is not a platform progress file'))}};r.readAsText(file)}
async function acctMountOwner(){
  try{let own=false;try{const u=window.claude&&await window.claude.use('user');own=!!u&&await u.isOwner()}catch(e){}
    if(!own)return;
    const b=$('#ownbox');if(!b)return;
    b.innerHTML=`<div class="sec" style="padding-bottom:0"><div class="card" style="background:#FFFBD6;border:2px solid #101820"><span class="lab">Тільки для власниці · генератор кодів</span><div class="row" style="margin-top:12px;align-items:flex-end"><div style="flex:1;min-width:220px"><label class="f" for="ge">Email студента</label><input id="ge" type="email"></div><div><label class="f" for="gp">План</label><select id="gp"><option value="M">Місяць</option><option value="S">Семестр</option><option value="Y">Рік</option></select></div><div><label class="f" for="gm">Місяців</label><select id="gm"><option>1</option><option>2</option><option>4</option><option selected>5</option><option>6</option><option>12</option></select></div><button class="btn sm" data-a="gen">Створити код</button></div><p id="gout" class="num" style="margin-top:14px;font-weight:800;overflow-wrap:anywhere"></p><p class="muted" style="font-size:14px;margin-top:6px">Код прив’язаний до пошти студента й діє до вказаної дати. Надсилайте його після оплати.</p></div></div>`
  }catch(e){}}


/* ---- вхід адміністратора (прихований; пароль перевіряється за хешем PBKDF2) ---- */
const ADM={salt:'418c4bf0b2cc578b3d77a2bc7e2c9870',hash:'11629c279eff4c898a2dda30b3865275db2f62702486d1ea0cb04b8b7f91da0b',it:200000};
let admOK=false;
const hexb=u=>[...new Uint8Array(u)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function admHash(pw){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
  const s=new Uint8Array(ADM.salt.match(/../g).map(x=>parseInt(x,16)));
  return hexb(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:ADM.it},k,256))}
function admDlg(){
  let d=$('#dlgadm');if(!d){d=document.createElement('dialog');d.id='dlgadm';d.style.cssText='max-width:560px;width:calc(100% - 32px);border:2px solid #101820;border-radius:20px;padding:24px;max-height:calc(100dvh - 24px);overflow:auto';document.body.appendChild(d)}
  return d}
let admKey='',admData=null,admQ='',admSt=null;
const dl=ms=>ms?new Date(ms).toLocaleDateString('uk-UA'):'—';
function admTable(){
  const now=Date.now(),q=admQ.trim().toLowerCase(),U=(admData&&admData.users)||[];
  const L=U.filter(u=>!q||(u.email+' '+u.name+' '+u.uni).toLowerCase().includes(q)).sort((x,y)=>y.lastSeen-x.lastSeen).slice(0,100);
  const bt=(t,e,m)=>`<button class="btn s sm" style="min-height:32px;padding:0 10px" data-a="admgr" data-e="${esc(e)}" data-m="${m}">${t}</button>`;
  return L.length?`<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr style="text-align:left"><th>Пошта (✓ є кабінет)</th><th>Регіон / ВНЗ</th><th>Створено</th><th>Був</th><th>Тариф</th><th></th></tr></thead><tbody>${L.map(u=>`<tr style="border-top:1px solid #E1E6E2"><td style="padding:8px 6px;overflow-wrap:anywhere"><b>${esc(u.email)}</b> ${u.hasPw?'<span title="Має кабінет із паролем">✓</span>':'<span class="muted" title="Без пароля">○</span>'}${u.name?'<br><span class="muted">'+esc(u.name)+'</span>':''}</td><td>${esc(u.region)} ${esc(u.uni)}</td><td>${dl(u.created)}</td><td>${dl(u.lastSeen)}</td><td>${u.exp>now?'<b style="background:#C6F432;padding:2px 8px;border-radius:99px">Платний</b><br><span class="muted">до '+dl(u.exp)+'</span>':'<span class="muted">Безкоштовний</span>'}</td><td style="white-space:nowrap">${bt('+1',u.email,1)} ${bt('+5',u.email,5)} ${bt('+12',u.email,12)} <button class="btn s sm" style="min-height:32px;padding:0 10px" data-a="admrv" data-e="${esc(u.email)}">Забрати</button>${u.hasPw?` <button class="btn s sm" style="min-height:32px;padding:0 10px" data-a="admpw" data-e="${esc(u.email)}">Скинути пароль</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Нікого не знайдено</p>'}
function admVisits(){
  const st=admSt;if(!st)return '';
  if(st.err)return `<div class="card" style="margin-top:14px;background:#FFFBD6"><span class="lab">Відвідування</span><p style="margin-top:8px;font-size:14px">${st.err==='act'?'Щоб побачити відвідування, замініть код у Apps Script на новий Code.gs і зробіть «Нова версія» (інструкція в чаті).':'Не вдалося завантажити статистику ('+esc(st.err)+').'}</p></div>`;
  const card=(l,v,sub)=>`<div class="card" style="flex:1;min-width:120px;padding:12px"><span class="lab">${l}</span><b class="num" style="display:block;font-size:28px;font-weight:800">${v}</b>${sub?`<span class="muted" style="font-size:12px">${sub}</span>`:''}</div>`;
  const V=st.visitors||0,pc=n=>V?Math.round(n/V*100)+'%':'—';
  const D=st.days||[],mx=Math.max(1,...D.map(x=>x.v)),bw=100/Math.max(1,D.length);
  const chart=`<svg viewBox="0 0 100 40" preserveAspectRatio="none" style="width:100%;height:90px;display:block" role="img" aria-label="Відвідувачі за 14 днів">${D.map((x,i)=>`<rect x="${(i*bw+.6).toFixed(2)}" y="${(38-x.v/mx*34).toFixed(2)}" width="${(bw-1.2).toFixed(2)}" height="${(x.v/mx*34+.5).toFixed(2)}" fill="#27C4E8" stroke="#101820" stroke-width=".4"><title>${x.v}</title></rect>`).join('')}</svg><div style="display:flex;justify-content:space-between;font-size:12px" class="muted"><span>${D.length?new Date(D[0].d).toLocaleDateString('uk-UA',{day:'2-digit',month:'2-digit'}):''}</span><span>сьогодні: ${D.length?D[D.length-1].v:0}</span></div>`;
  const lst=a=>a&&a.length?a.map(([k,n])=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:4px 0;border-bottom:1px solid #E1E6E2;font-size:14px"><span style="overflow-wrap:anywhere">${esc(k)}</span><b>${n}</b></div>`).join(''):'<p class="muted">—</p>';
  const FN={visit:'Зайшли на сайт',start:'Пройшли вступ («Почати»)',topic:'Відкрили тему',spr_open:'Відкрили «Інтенсив»',auth_open:'Відкрили реєстрацію/вхід',reg_ok:'Зареєструвались',pay_open:'Відкрили оплату',paid:'Оплатили'};
  const fn=Object.keys(FN).map(k=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:4px 0;border-bottom:1px solid #E1E6E2;font-size:14px"><span>${FN[k]}</span><b>${(st.funnel||{})[k]||0} <span class="muted">(${pc((st.funnel||{})[k]||0)})</span></b></div>`).join('');
  return `<div class="card" style="margin-top:14px"><span class="lab">Відвідування сайту</span>
  <div class="row" style="margin-top:10px;align-items:stretch">${card('Відвідувачів усього',V,'з '+(st.since?new Date(st.since).toLocaleDateString('uk-UA'):'—'))}${card('Сьогодні',st.today||0)}${card('За 7 днів',st.d7||0)}${card('За 30 днів',st.d30||0)}</div>
  <div class="row" style="margin-top:12px;align-items:stretch">${card('Лише зайшли',st.bounced||0,'нічого не клацали · '+pc(st.bounced||0))}${card('Клацали, без реєстрації',st.engaged||0,pc(st.engaged||0)+' від усіх')}${card('Зареєстровані',st.acc||0,pc(st.acc||0)+' від усіх')}${card('Оплатили',st.paid||0,pc(st.paid||0)+' від усіх')}</div>
  <div style="margin-top:12px">${chart}</div>
  <div class="row" style="margin-top:12px;align-items:stretch"><div class="card" style="flex:1;min-width:240px"><span class="lab">Воронка (людей)</span><div style="margin-top:6px">${fn}</div></div><div class="card" style="flex:1;min-width:200px"><span class="lab">Звідки прийшли</span><div style="margin-top:6px">${lst(st.refs)}</div><span class="lab" style="margin-top:12px;display:block">Мова</span><div style="margin-top:6px">${lst(st.langs)}</div></div><div class="card" style="flex:1;min-width:200px"><span class="lab">Перша сторінка</span><div style="margin-top:6px">${lst(st.pages)}</div><span class="lab" style="margin-top:12px;display:block">Відкривали теми</span><div style="margin-top:6px">${lst((st.topics||[]).map(([k,n])=>[((TOPICS.find(x=>x.id===k)||{}).uk||{}).t||k,n]))}</div></div></div>
  <p class="muted" style="font-size:12px;margin-top:10px">Відвідувач — це окремий браузер (випадковий ID, без пошти й імені). Один студент з телефона й ноутбука рахується двічі. Ваші власні візити з цього браузера не рахуються.${st.trunc?' Показано останні події (таблиця велика).':''}</p></div>`}
function admUsers(){
  if(!API)return `<p class="muted" style="margin-top:12px;font-size:14px">Список користувачів з’явиться після підключення серверної таблиці (інструкція в архіві).</p>`;
  if(!admData)return '<p style="margin-top:12px">Завантаження…</p>';
  if(admData.err)return `<p role="alert" style="color:#B3261E;font-weight:700;margin-top:12px">Не вдалося завантажити (${esc(admData.err)}). Перевірте ADMIN_KEY у скрипті.</p>`;
  const now=Date.now(),D=864e5,U=admData.users,P=admData.pays||[],prem=U.filter(u=>u.exp>now).length;
  const act=d=>U.filter(u=>now-u.lastSeen<d*D).length;
  const pr=(u,pl,m)=>({ua:{m:99,s:299,y:299,i:149},world:{m:7.99,y:39,s:39,i:0}}[u&&u.region==='world'?'world':'ua'])[pl]*(pl==='m'?m:1);
  const byE={};U.forEach(x=>byE[x.email]=x);
  const rev=P.reduce((s,p)=>s+(byE[p.email]&&byE[p.email].region==='world'?0:pr(byE[p.email],p.plan,p.months)),0),revW=P.reduce((s,p)=>s+(byE[p.email]&&byE[p.email].region==='world'?pr(byE[p.email],p.plan,p.months):0),0);
  const solved=U.reduce((s,u)=>s+(u.solved||0),0),conv=U.length?Math.round(prem/U.length*100):0;
  const card=(l,v,sub)=>`<div class="card" style="flex:1;min-width:120px;padding:12px"><span class="lab">${l}</span><b class="num" style="display:block;font-size:28px;font-weight:800">${v}</b>${sub?`<span class="muted" style="font-size:12px">${sub}</span>`:''}</div>`;
  const days=[];for(let i=13;i>=0;i--){const d0=new Date();d0.setHours(0,0,0,0);const s=d0.getTime()-i*D;days.push({s,n:U.filter(u=>u.created>=s&&u.created<s+D).length})}
  const mx=Math.max(1,...days.map(x=>x.n)),bw=100/14;
  const chart=`<svg viewBox="0 0 100 40" preserveAspectRatio="none" style="width:100%;height:90px;display:block" role="img" aria-label="Нові користувачі за 14 днів">${days.map((x,i)=>`<rect x="${(i*bw+.6).toFixed(2)}" y="${(38-x.n/mx*34).toFixed(2)}" width="${(bw-1.2).toFixed(2)}" height="${(x.n/mx*34+.5).toFixed(2)}" fill="#C6F432" stroke="#101820" stroke-width=".4"/>`).join('')}</svg><div style="display:flex;justify-content:space-between;font-size:12px" class="muted"><span>${new Date(days[0].s).toLocaleDateString('uk-UA',{day:'2-digit',month:'2-digit'})}</span><span>нові за 14 днів (макс. ${mx}/день)</span><span>сьогодні</span></div>`;
  const grp=(f)=>{const m={};U.forEach(u=>{const k=f(u)||'—';(m[k]=m[k]||{n:0,p:0});m[k].n++;if(u.exp>now)m[k].p++});return Object.entries(m).sort((a,b)=>b[1].n-a[1].n).slice(0,8)};
  const list=g=>g.length?g.map(([k,v])=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:4px 0;border-bottom:1px solid #E1E6E2;font-size:14px"><span style="overflow-wrap:anywhere">${esc(k)}</span><b>${v.n}${v.p?` <span class="muted">(${v.p} платн.)</span>`:''}</b></div>`).join(''):'<p class="muted">—</p>';
  const tm={};U.forEach(u=>String(u.topics||'').split(',').filter(Boolean).forEach(t=>tm[t]=(tm[t]||0)+1));
  const tl=Object.entries(tm).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v])=>[((TOPICS.find(x=>x.id===k)||{}).uk||{}).t||k,{n:v,p:0}]);
  return `${admVisits()}<div class="row" style="margin-top:14px;align-items:stretch">${card('Усього',U.length)}${card('З кабінетом',U.filter(u=>u.hasPw).length,'є пароль')}${card('З підпискою',prem,conv+'% від усіх')}${card('Активні 24 год',act(1))}${card('Активні 7 днів',act(7))}${card('Активні 30 днів',act(30))}${card('Нові за 7 днів',U.filter(u=>now-u.created<7*D).length)}</div>
  <div class="row" style="margin-top:12px">${card('Розв’язано задач',solved,U.length?'≈'+(solved/U.length).toFixed(1)+' на людину':'')}${card('Дохід (грн)',Math.round(rev),'за оплатами в журналі, орієнт.')}${card('Дохід ($)',revW.toFixed(2),'міжнародні, орієнт.')}</div>
  <div class="card" style="margin-top:12px"><span class="lab">Реєстрації</span><div style="margin-top:8px">${chart}</div></div>
  <div class="row" style="margin-top:12px;align-items:stretch"><div class="card" style="flex:1;min-width:240px"><span class="lab">За ВНЗ / типом</span><div style="margin-top:6px">${list(grp(u=>u.uni))}</div></div><div class="card" style="flex:1;min-width:200px"><span class="lab">За регіоном</span><div style="margin-top:6px">${list(grp(u=>u.region==='world'?'Світ':u.region==='ua'?'Україна':''))}</div></div><div class="card" style="flex:1;min-width:200px"><span class="lab">Популярні теми (людей)</span><div style="margin-top:6px">${list(tl)}</div></div></div>
  <div class="card" style="margin-top:14px"><span class="lab">Видати доступ</span><div class="row" style="margin-top:10px;align-items:flex-end"><div style="flex:1;min-width:200px"><label class="f" for="gae">Email</label><input id="gae" type="email"></div><div><label class="f" for="gam">Місяців</label><select id="gam"><option>1</option><option>2</option><option>3</option><option selected>5</option><option>6</option><option>12</option></select></div><button class="btn sm" data-a="admg">Видати</button></div></div>
  <div class="card" style="margin-top:14px"><span class="lab">Користувачі</span><input id="admq" type="text" placeholder="Пошук за поштою, ім’ям, ВНЗ" style="margin:10px 0" value="${esc(admQ)}"><div id="admtab">${admTable()}</div></div>
  <div class="card" style="margin-top:14px"><span class="lab">Останні оплати (звірте з банком)</span>${admData.pays.length?`<table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:8px">${admData.pays.slice(0,15).map(p=>`<tr style="border-top:1px solid #E1E6E2"><td style="padding:6px">${dl(p.ts)}</td><td style="overflow-wrap:anywhere">${esc(p.email)}</td><td>${esc(p.plan)} · ${p.months} міс.</td><td><button class="btn s sm" style="min-height:30px;padding:0 10px" data-a="admrv" data-e="${esc(p.email)}">Відкликати</button></td></tr>`).join('')}</table>`:'<p class="muted">Поки немає</p>'}</div>`}
async function admLoad(){
  if(!API)return;
  const [r,st]=await Promise.all([apiPost({act:'list',key:admKey}),apiPost({act:'stats',key:admKey,tz:new Date().getTimezoneOffset()})]);
  admData=r&&r.ok?r:{err:r?r.err:'net'};admSt=st&&st.ok?st:{err:st?st.err:'net'};admView()}
function admView(){
  const d=admDlg();d.style.maxWidth=API?'960px':'560px';
  if(!admOK){
    d.innerHTML=`<h3>Вхід адміністратора</h3><label class="f" for="adp" style="margin-top:14px">Пароль</label><input id="adp" type="password" autocomplete="off" spellcheck="false"><p id="ader" role="alert" style="color:#B3261E;font-weight:700;margin-top:10px"></p><div class="row" style="margin-top:16px"><button class="btn s sm" data-a="admx">Закрити</button><button class="btn sm" data-a="admin">Увійти</button></div>`;
  }else{
    d.innerHTML=`<h3>Панель адміністратора</h3>${admUsers()}
    <div class="card" style="background:#FFFBD6;margin-top:14px"><span class="lab">Створити код доступу (для тих, хто не може увійти)</span>
    <label class="f" for="ge" style="margin-top:12px">Email студента</label><input id="ge" type="email">
    <div class="row" style="margin-top:12px;align-items:flex-end"><div><label class="f" for="gp">План</label><select id="gp"><option value="M">Місяць</option><option value="S">Семестр</option><option value="Y">Рік</option></select></div><div><label class="f" for="gm">Місяців</label><select id="gm"><option>1</option><option>2</option><option>3</option><option>4</option><option selected>5</option><option>6</option><option>9</option><option>12</option></select></div><button class="btn sm" data-a="gen">Створити код</button></div>
    <p id="gout" class="num" style="margin-top:14px;font-weight:800;overflow-wrap:anywhere"></p></div>
    <div class="card" style="margin-top:14px"><span class="lab">Перевірити код</span>
    <div class="row" style="margin-top:10px;align-items:flex-end"><div style="flex:1;min-width:180px"><label class="f" for="ce">Email</label><input id="ce" type="email"></div><div style="flex:1;min-width:140px"><label class="f" for="cc">Код</label><input id="cc" type="text" autocomplete="off"></div><button class="btn s sm" data-a="admchk">Перевірити</button></div>
    <p id="cout" style="margin-top:10px;font-weight:700"></p></div>
    <div class="row" style="margin-top:16px"><button class="btn s sm" data-a="admout">Вийти</button><button class="btn s sm" data-a="admx">Закрити</button></div>`}
  if(!d.open)d.showModal();
  const f=!admOK&&d.querySelector('input');if(f)f.focus()}
document.addEventListener('input',e=>{if(e.target.id==='admq'){admQ=e.target.value;const t=$('#admtab');if(t)t.innerHTML=admTable()}});
async function admAct(act,email,months){
  const r=await apiPost({act,key:admKey,email,months});
  toast(r&&r.ok?'Готово':'Помилка: '+(r&&r.err||'мережа'));await admLoad()}
/* ---- реєстрація й вхід за поштою та паролем (сервер) ---- */
let au={mode:'login',email:'',pw:'',code:'',step:1,err:'',busy:false,show:false};
const hexs=u=>[...new Uint8Array(u)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function pwDerive(email,pw){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
  return hexs(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode('hdm1|'+email),iterations:150000},k,256))}
function statePack(){
  const o=JSON.parse(JSON.stringify(S));['sub','tok','supd','email'].forEach(k=>delete o[k]);
  let j=JSON.stringify(o);if(j.length>46000){delete o.hist;j=JSON.stringify(o)}if(j.length>46000){delete o.notes}
  return o}
function mergeState(sv){
  if(!sv||typeof sv!=='object')return;
  const R=x=>x&&typeof x==='object'?x:{};
  S.solved=R(S.solved);Object.keys(R(sv.solved)).forEach(k=>{S.solved[k]=[...new Set([...(S.solved[k]||[]),...(sv.solved[k]||[])])]});
  S.notes=Object.assign({},R(sv.notes),R(S.notes));S.task=Object.assign({},R(sv.task),R(S.task));
  S.days=[...new Set([...(S.days||[]),...(sv.days||[])])];
  if(!(S.hist&&S.hist.length))S.hist=sv.hist||[];
  ['name','region','uni','lang'].forEach(k=>{if(!S[k]&&sv[k])S[k]=sv[k]});
  if(!S.sp&&sv.sp)S.sp=sv.sp;
  S.att=Math.max(S.att||0,sv.att||0)}
let pushT;
function pushSoon(){if(!API||!S.tok||!S.email)return;clearTimeout(pushT);pushT=setTimeout(pushNow,4000)}
async function pushNow(){
  if(!API||!S.tok||!S.email)return;
  const r=await apiPost({act:'push',email:S.email,tok:S.tok,state:statePack(),name:S.name,region:S.region,uni:S.uni,solved:solvedN(),topics:solvedT()});
  if(r&&r.ok&&r.upd){S.supd=r.upd;try{const j=JSON.stringify(S);localStorage.setItem(KEY,j);localStorage.setItem(accKey(S.email),j)}catch(e){}}}
function authOpen(mode,email){track('auth_open',mode);au={mode,email:email||S.email||'',pw:'',code:'',step:1,err:'',busy:false,show:false};authView()}
function authRead(){const v=id=>{const e=$(id);return e?e.value:null},e=v('#aue'),p=v('#aup'),c=v('#auc');if(e!==null)au.email=e.trim().toLowerCase();if(p!==null)au.pw=p;if(c!==null)au.code=c}
function authView(){
  let d=$('#dlgauth');if(!d){d=document.createElement('dialog');d.id='dlgauth';d.style.cssText='max-width:480px;width:calc(100% - 32px);border:2px solid #101820;border-radius:20px;padding:24px;max-height:calc(100dvh - 24px);overflow:auto';document.body.appendChild(d)}
  const m=au.mode,tab=(k,l)=>`<button class="pill" role="tab" aria-selected="${m===k}" aria-checked="${m===k}" data-a="authm" data-v="${k}">${l}</button>`;
  const err=`<p role="alert" style="color:#B3261E;font-weight:700;margin-top:12px;min-height:22px">${au.err||''}</p>`;
  const pwf=(lab)=>`<label class="f" for="aup" style="margin-top:14px">${lab}</label><input id="aup" type="${au.show?'text':'password'}" autocomplete="${m==='login'?'current-password':'new-password'}" value="${esc(au.pw)}"><label style="display:flex;gap:8px;align-items:center;margin-top:8px;font-size:14px;cursor:pointer"><input type="checkbox" data-a="authshow" ${au.show?'checked':''} style="width:18px;height:18px"> ${T('Показати пароль','Show password')}</label>`;
  const emf=`<label class="f" for="aue" style="margin-top:14px">Email</label><input id="aue" type="email" autocomplete="email" value="${esc(au.email)}" placeholder="name@gmail.com" ${au.step===2?'readonly':''}>`;
  const busy=au.busy?' disabled':'';
  let h='';
  if(m==='reset'){
    h=`<h3>${T('Відновлення пароля','Reset password')}</h3>${au.step===1?`<p class="muted" style="margin-top:8px">${T('Вкажіть пошту, ми надішлемо код підтвердження.','Enter your email and we will send you a code.')}</p>${emf}`:`<p class="muted" style="margin-top:8px">${T('Ми надіслали код на ','We sent a code to ')}<b>${esc(au.email)}</b>${T('. Перевірте також «Спам».','. Check Spam too.')}</p>${emf}<label class="f" for="auc" style="margin-top:14px">${T('Код з листа','Code from the email')}</label><input id="auc" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="${esc(au.code)}">${pwf(T('Новий пароль (мінімум 8 символів)','New password (at least 8 characters)'))}`}${err}<div class="row" style="margin-top:12px"><button class="btn s sm" data-a="authm" data-v="login">${T('Назад','Back')}</button><button class="btn sm" data-a="authgo"${busy}>${au.busy?T('Зачекайте…','Please wait…'):au.step===1?T('Надіслати код','Send code'):T('Зберегти пароль і увійти','Save password & sign in')}</button></div>`;
  }else{
    h=`<h3>${m==='login'?T('Вхід у кабінет','Sign in'):T('Створити кабінет','Create your account')}</h3><div class="row" role="tablist" style="margin-top:12px">${tab('login',T('Вхід','Sign in'))}${tab('reg',T('Реєстрація','Sign up'))}</div>`;
    if(m==='reg'&&au.step===2)h+=`<p class="muted" style="margin-top:12px">${T('Ми надіслали 6-значний код на ','We sent a 6-digit code to ')}<b>${esc(au.email)}</b>${T('. Перевірте також «Спам».','. Check Spam too.')}</p>${emf}<label class="f" for="auc" style="margin-top:14px">${T('Код з листа','Code from the email')}</label><input id="auc" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="${esc(au.code)}">`;
    else h+=(m==='reg'?`<p class="muted" style="margin-top:12px;font-size:15px">${T('Прогрес і підписка збережуться, і ви зможете увійти з будь-якого пристрою.','Your progress and subscription are saved, and you can sign in from any device.')}</p>`:'')+emf+pwf(m==='login'?T('Пароль','Password'):T('Придумайте пароль (мінімум 8 символів)','Create a password (at least 8 characters)'))+(m==='login'?`<p style="margin-top:10px"><button class="back" data-a="authm" data-v="reset">${T('Забули пароль?','Forgot your password?')}</button></p>`:'');
    h+=err+CONS()+`<div class="row" style="margin-top:12px"><button class="btn s sm" data-a="authx">${T('Скасувати','Cancel')}</button><button class="btn sm" data-a="authgo"${busy}>${au.busy?T('Зачекайте…','Please wait…'):m==='login'?T('Увійти','Sign in'):au.step===1?T('Створити кабінет','Create account'):T('Підтвердити','Confirm')}</button></div>`}
  d.innerHTML=h;if(!d.open)d.showModal();
  const f=d.querySelector(au.step===2?'#auc':au.email?'#aup':'#aue');if(f&&!au.busy&&!d._f){f.focus()}d._f=0}
function authDone(r,email){
  const d=$('#dlgauth');if(d)d.close();
  if(S.email!==email)acctSwitch(email);
  S.tok=r.tok;mergeState(r.state);S.supd=r.upd||S.supd||0;
  applySrv(Object.assign({},r,{verified:true}));
  if(S.region&&view==='onb'&&!ob.chg)view='home';
  save();render();toast(T('Ви увійшли','Signed in'));pushSoon()}
async function authDo(a,b){
  if(a==='authx'){const d=$('#dlgauth');if(d)d.close();return}
  if(a==='authshow'){authRead();au.show=!au.show;authView();return}
  if(a==='authm'){authRead();au.mode=b.dataset.v;au.step=1;au.err='';au.pw='';au.code='';authView();return}
  if(a==='authgo'){
    if(au.busy)return;authRead();const m=au.mode,em=au.email;
    if(!okMail(em)){au.err=T('Введіть правильну пошту','Enter a valid email');authView();return}
    const needPw=m==='login'||(m==='reg'&&au.step===1)||(m==='reset'&&au.step===2);
    if(needPw&&(au.pw||'').length<(m==='login'?1:8)){au.err=m==='login'?T('Введіть пароль','Enter your password'):T('Пароль має містити щонайменше 8 символів','The password must be at least 8 characters');authView();return}
    if(((m==='reg'&&au.step===2)||(m==='reset'&&au.step===2))&&!/^\d{6}$/.test(au.code.replace(/\D/g,''))){au.err=T('Введіть 6 цифр з листа','Enter the 6 digits from the email');authView();return}
    au.busy=true;au.err='';authView();
    const E={exists:T('Ця пошта вже зареєстрована. Увійдіть або відновіть пароль.','This email is already registered. Sign in or reset your password.'),nouser:T('Кабінету з такою поштою немає. Створіть його у вкладці «Реєстрація».','No account with this email. Create one in the Sign up tab.'),auth:T('Неправильна пошта або пароль','Incorrect email or password'),locked:T('Забагато спроб. Спробуйте за 15 хвилин.','Too many attempts. Try again in 15 minutes.'),code:T('Неправильний або прострочений код','Incorrect or expired code'),wait:T('Зачекайте хвилину перед новою спробою','Wait a minute before trying again')};
    let r=null,ph='';
    try{
      if(m==='login'){ph=await pwDerive(em,au.pw);r=await apiPost({act:'login',email:em,ph})}
      else if((m==='reg'||m==='reset')&&au.step===1){r=await apiPost({act:'otp',email:em,purpose:m==='reg'?'reg':'reset'});if(r&&r.ok){au.busy=false;au.step=2;if(m==='reg'){au.err=''}authView();return}}
      else{ph=await pwDerive(em,au.pw);r=await apiPost({act:m==='reg'?'register':'reset',email:em,code:au.code.replace(/\D/g,''),ph,name:S.name,region:S.region,uni:S.uni})}
    }catch(e){r=null}
    au.busy=false;
    if(r&&r.ok&&r.tok){track(m==='login'?'login_ok':m==='reg'?'reg_ok':'reset_ok');authDone(r,em);return}
    au.err=!r?T('Немає зв’язку із сервером. Спробуйте ще раз.','No connection to the server. Try again.'):(E[r.err]||T('Помилка сервера: ','Server error: ')+esc(String(r.err||'')));
    if(r&&r.err==='exists'&&m==='reg'){au.step=1}
    authView()}}

async function admDo(a,b){
  if(a==='adm'){admView();return true}
  if(a==='admg'){const e=(($('#gae')||{}).value||'').trim().toLowerCase(),m=+$('#gam').value;if(!okMail(e)){toast('email?');return true}await admAct('grant',e,m);return true}
  if(a==='admpw'){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Точно скинути?';return true}await admAct('resetpw',b.dataset.e);return true}
  if(a==='admgr'){await admAct('grant',b.dataset.e,+b.dataset.m);return true}
  if(a==='admrv'){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Точно забрати?';return true}await admAct('revoke',b.dataset.e);return true}
  if(a==='admx'){const d=$('#dlgadm');if(d)d.close();return true}
  if(a==='admout'){admOK=false;admKey='';admData=null;admView();return true}
  if(a==='admchk'){
    const em=($('#ce').value||'').trim().toLowerCase(),c=($('#cc').value||'').trim(),o=$('#cout');
    const r=okMail(em)&&c?chkCode(em,c):null;
    o.textContent=r?(Date.now()>r.exp?'Код справжній, але термін вичерпано ('+dFmt(r.exp)+')':'Код дійсний до '+dFmt(r.exp)):'Код не підходить до цієї пошти';return true}
  if(a==='admin'){
    const e=$('#ader'),p=($('#adp')||{}).value||'';
    let st={n:0,t:0};try{st=JSON.parse(localStorage.getItem('hdm-adl'))||st}catch(x){}
    if(st.t>Date.now()){e.textContent='Забагато спроб. Спробуйте пізніше.';return true}
    let ok=false;try{ok=p.length>0&&await admHash(p)===ADM.hash}catch(x){}
    if(ok){admOK=true;admKey=p;admData=null;admSt=null;try{localStorage.setItem('hdm-notrack','1')}catch(x){}try{localStorage.removeItem('hdm-adl')}catch(x){}admView();admLoad();return true}
    st.n=(st.n||0)+1;if(st.n>=5){st={n:0,t:Date.now()+15*60000}}
    try{localStorage.setItem('hdm-adl',JSON.stringify(st))}catch(x){}
    e.textContent='Неправильний пароль';$('#adp').value='';return true}
  return false}
if(location.hash==='#admin')setTimeout(()=>{try{admView()}catch(e){}},400);

/* ---- оплата: пошта → план → сума й реквізити → «Оплату виконано» → 16-значний код квитанції ---- */
const PRICE={ua:{m:99,s:299},world:{m:7.99,y:39}},PMON={m:1,s:5,y:12};
let pay={step:1,plan:'m',months:1,email:'',err:''};
const payUA=()=>S.region==='ua';
const payTotal=()=>{if(pay.plan==='i')return sprPrice();if(payUA()&&pay.plan==='s'&&sprActive())return SPR.upg;const pr=PRICE[payUA()?'ua':'world'][pay.plan],n=pay.plan==='m'?pay.months:1;return pr*n};
const payFmt=n=>payUA()?Math.round(n)+' грн':'$'+n.toFixed(2);
const payMonths=()=>pay.plan==='i'?SPR.days/30.5:pay.plan==='m'?pay.months:PMON[pay.plan];
const payDur=()=>pay.plan==='i'?SPR.days+' '+T('днів','days'):payMonths()+' '+T('міс.','mo.');
function payInit(plan){pay={step:1,plan:plan||(payUA()?'s':'y'),months:1,email:S.email||'',err:''}}
function payInner(){
  const pl=PLANS[payUA()?'ua':'world'],close=`<button class="btn s sm" data-a="buyno">${t('cancel')}</button>`;
  const err=pay.err?`<p role="alert" style="color:#B3261E;font-weight:700;margin-top:10px">${pay.err}</p>`:'';
  if(pay.step===1)return `<h3>${pay.plan==='i'?T('Інтенсив «Модуль за 3 дні»','“Module in 3 days” intensive'):T('Оформлення підписки','Subscribe')}</h3>
  <label class="f" for="pe" style="margin-top:14px">Email</label><input id="pe" type="email" autocomplete="email" value="${esc(pay.email)}" placeholder="name@gmail.com">${CONS()}
  ${pay.plan==='i'?'':`<label class="f" style="margin-top:14px">${T('План','Plan')}</label><div class="row" style="margin-top:6px" role="radiogroup">${pl.map(p=>`<button class="pill" role="radio" aria-checked="${pay.plan===p.id}" data-a="pplan" data-v="${p.id}">${p.n} · ${p.p}</button>`).join('')}</div>`}
  ${pay.plan==='m'?`<label class="f" for="pm" style="margin-top:14px">${T('На скільки місяців','For how many months')}</label><select id="pm">${[1,2,3,4,5,6,9,12].map(n=>`<option value="${n}" ${pay.months===n?'selected':''}>${n}</option>`).join('')}</select>`:''}
  <div class="card cloud" style="margin-top:18px"><span class="lab">${T('До сплати','To pay')}</span><b class="num" style="display:block;font-size:34px;font-weight:800">${payFmt(payTotal())}</b><span class="muted" style="font-size:14px">${T('Доступ на ','Access for ')}${payDur()}</span>${pay.plan==='s'&&sprActive()?`<span class="muted" style="display:block;font-size:14px">${T('Знижка для учасників інтенсиву: 150 грн замість 299','Intensive alumni price: 150 instead of 299 UAH')}</span>`:''}</div>${err}
  <div class="row" style="margin-top:20px">${close}<button class="btn sm" data-a="pnext1">${T('Далі до оплати','Continue to payment')}</button></div>
  ${DEMO?`<p style="margin-top:14px"><button class="back" data-a="buyyes">${T('Демо: відкрити доступ без оплати','Demo: unlock without paying')}</button></p>`:''}`;
  if(pay.step===2)return `<h3>${T('Оплата','Payment')}</h3><p style="margin-top:10px;font-size:18px">${T('Сплатіть','Pay')} <b class="num">${payFmt(payTotal())}</b> ${pay.plan==='i'?T('за інтенсив «Модуль за 3 дні», доступ на','for the “Module in 3 days” intensive, access for'):T('за підписку на','for a subscription of')} ${payDur()}</p>
  <div class="card cloud" style="margin-top:14px">${payUA()&&PAY.iban?payReq():PAY.link&&/^https:\/\//.test(PAY.link)?`<a class="btn" style="text-decoration:none" href="${esc(PAY.link)}" target="_blank" rel="noopener">${T('Перейти до оплати','Go to payment')}</a>`:`<p class="muted">${T('Оплата поки недоступна. Спробуйте пізніше.','Payments for international students are coming soon.')}</p>`}${PAY.iban&&payUA()?'':`<p class="muted" style="margin-top:10px;font-size:14px">${T('У призначенні платежу вкажіть: ','In the payment note write: ')}<b>${esc(pay.email)}</b></p>`}</div>
  <div class="row" style="margin-top:20px"><button class="btn s sm" data-a="pback">${T('Назад','Back')}</button><button class="btn sm" data-a="pnext2">${T('Оплату виконано','Payment done')}</button></div>`;
  return `<h3>${T('Код квитанції','Receipt code')}</h3><p class="muted" style="margin-top:8px;font-size:16px">${T('Введіть код квитанції з вашої оплати. Після цього доступ відкриється автоматично.','Enter the receipt code from your payment. Access opens automatically.')}</p>
  <label class="f" for="rc" style="margin-top:14px">${T('Код квитанції','Receipt code')}</label><input id="rc" type="text" inputmode="numeric" autocomplete="off" maxlength="40" placeholder="">${err}
  <div class="row" style="margin-top:20px"><button class="btn s sm" data-a="pback">${T('Назад','Back')}</button><button class="btn sm" data-a="pfin">${T('Відкрити доступ','Unlock access')}</button></div>`}
const payPurp=()=>(pay.plan==='i'?'Інтенсив Хімія для медиків, ':'Підписка Хімія для медиків, ')+pay.email;
function payReq(){
  const row=(l,v,k)=>`<div style="display:flex;gap:10px;align-items:flex-start;justify-content:space-between;padding:8px 0;border-bottom:1px solid #E1E6E2"><div><span class="lab">${l}</span><div class="num" style="font-weight:800;overflow-wrap:anywhere;margin-top:2px">${esc(v)}</div></div><button class="btn s sm" data-a="pcopy" data-k="${k}" style="min-height:36px;padding:0 12px">${T('Копіювати','Copy')}</button></div>`;
  return row(T('Отримувач','Recipient'),PAY.name,'name')+row('IBAN',PAY.iban,'iban')+row(T('Сума','Amount'),payTotal()+'.00 UAH','amt')+row(T('Призначення платежу','Payment purpose'),payPurp(),'purp')+`<p class="muted" style="font-size:13px;margin-top:10px">${T('Оплачуючи, ви приймаєте ','By paying you accept the ')}<a href="oferta.html" target="_blank">${T('публічну оферту','public offer')}</a>${T(' і ',' and ')}<a href="povernennia.html" target="_blank">${T('умови повернення коштів','refund terms')}</a>. ${T('Не пройшла оплата? Напишіть: ','Payment problem? Write: ')}<a href="https://t.me/chemistryformedics_bot" target="_blank" rel="noopener">@chemistryformedics_bot</a> (${T('у боті натисніть «Почати» й одразу пишіть','press “Start” in the bot and write right away')})</p>`}
const payDlg=()=>`<dialog id="dlgbuy">${payInner()}</dialog>`;
const payRef=()=>{const d=$('#dlgbuy');if(d)d.innerHTML=payInner()};
function payDo(a,b){
  if(a==='buy'){track('pay_open',b.dataset.v);payInit(b.dataset.v);payRef();dlg='buy';$('#dlgbuy').showModal();return true}
  if(a==='pcopy'){const k=b.dataset.k,v=k==='name'?PAY.name:k==='iban'?PAY.iban:k==='amt'?payTotal()+'.00':payPurp();try{navigator.clipboard.writeText(v).then(()=>toast(T('Скопійовано','Copied')),()=>toast(v))}catch(e){toast(v)}return true}
  if(a==='pplan'){if($('#pe'))pay.email=$('#pe').value;pay.plan=b.dataset.v;pay.err='';payRef();return true}
  if(a==='pback'){pay.step=Math.max(1,pay.step-1);pay.err='';payRef();return true}
  if(a==='pnext1'){
    const e=(($('#pe')||{}).value||'').trim().toLowerCase();pay.email=e;
    if(!okMail(e)){pay.err=T('Введіть правильну пошту','Enter a valid email');payRef();return true}
    pay.err='';pay.step=2;payRef();return true}
  if(a==='pnext2'){pay.err='';pay.step=3;payRef();return true}
  if(a==='pfin'){
    const d=(($('#rc')||{}).value||'').replace(/[\s-]/g,'');
    let used=[];try{used=JSON.parse(localStorage.getItem('hdm-rc'))||[]}catch(e){}
    const h=hh(d+'|rc');
    if(!/^\d{16}$/.test(d)||/^(\d)\1{15}$/.test(d)||'01234567890123456789'.includes(d)){pay.err=T('Неправильний код квитанції','Incorrect receipt code');payRef();return true}
    if(used.includes(h)){pay.err=T('Неправильний код квитанції','Incorrect receipt code');payRef();return true}
    if(S.email!==pay.email)acctSwitch(pay.email);
    const ex=S.sub&&S.sub.rc&&S.sub.exp>Date.now()?S.sub.exp:Date.now(),exp=ex+payMonths()*30.5*864e5;
    S.sub={plan:pay.plan,rc:h,exp,ts:Date.now()};used.push(h);try{localStorage.setItem('hdm-rc',JSON.stringify(used))}catch(e){}
    save();dlg=false;$('#dlgbuy').close();render(true);toast(T('Доступ відкрито до ','Access until ')+dFmt(exp));track('paid',pay.plan);
    if(API)apiPost({act:'pay',email:S.email,plan:pay.plan,months:payMonths(),rch:h,name:S.name,region:S.region,uni:S.uni,solved:solvedN(),topics:solvedT()}).then(r=>{applySrv(r);if(!S.tok)setTimeout(()=>authOpen('reg',S.email),900)});return true}
  return false}
document.addEventListener('change',e=>{if(e.target.id==='pm'){if($('#pe'))pay.email=$('#pe').value;pay.months=+e.target.value;payRef()}});
