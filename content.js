'use strict';
/* ===== helpers ===== */
const U={
  rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},
  pick(r,arr){return arr[Math.floor(r()*arr.length)]},
  chem(s){return s.replace(/([A-Za-z\)])(\d+)/g,'$1<sub>$2</sub>')},
  fmt(n,d,L){let s=Number(n).toFixed(d);if(L==='uk')s=s.replace('.',',');return s.replace('-','−')},
  esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))},
  phColor(p){return p<3?'#FF4D4D':p<5?'#FF9A1F':p<7?'#FFE600':p<9?'#C6F432':p<11?'#27C4E8':'#8A5CF6'}
};
const lg=Math.log10;

/* ===== UI strings ===== */
const UI={
 uk:{app:'Хімія для медиків',topics:'Теми',cab:'Кабінет',start:'Почати',next:'Далі',back:'Назад',
  h1a:'Хімія, яку ',h1b:'розумієш',h1c:' самостійно',
  lead:'Візуалізації, задачі з покроковими розв’язками й теорія-мінімум для студентів-медиків. Перша задача — за хвилину, без інструкцій.',
  step1:'Крок 1 з 2 · Оберіть версію',step2:'Крок 2 з 2 · Ваш університет',
  ua:'Україна',uaS:'Українською',uaD:'Контент за програмою першого курсу українських медичних університетів.',
  wd:'Світ',wdS:'In English',wdD:'General course for pre-med and international students.',
  uni:'Оберіть університет',other:'Інший університет',otherPh:'Назва вашого університету',general:'Загальна програма України',
  name:'Як вас звати? (необов’язково)',namePh:'Ім’я',course:'1 курс · Загальна й біоорганічна хімія',
  trust1:'Розрахунки виконує код, а не «ШІ в голові»',trust2:'Задачі з покроковими розв’язками й підказками',trust3:'Усе, що ви вносите, зберігається у вашому кабінеті',
  hello:'Привіт',hello2:'Тут усе, що ви вже робили',cont:'Продовжити',contTopic:'Продовжити тему',scale:'Шкала курсу',course_:'Теми першого курсу',
  viz:'Візуалізація',theory:'Теорія',tasks:'Задачі',task:'Задача',nextTask:'Наступна задача →',pwH:'Тему засвоєно: ви розв’язали 5 задач',pwP:'Це безкоштовний ліміт у темі. Щоб практикуватись далі, відкрийте безліміт.',pwF1:'Безліміт задач із новими числами в усіх темах',pwF2:'Підказки й покрокові розв’язки без обмежень',pwF3:'Прогрес, історія й нотатки в кабінеті',buy:'Оформити',pwNote:'Оплата підписки — на 1–12 місяців. Після оплати доступ відкривається одразу.',buyH:'Оформлення підписки',buyD:'Платіжний сервіс ще не підключено, тому це демо: гроші не списуються. Натисніть, щоб відкрити доступ і побачити, як усе працюватиме.',buyYes:'Відкрити демо-доступ',subT:'Підписка',subFree:'Безкоштовно: до 5 задач у кожній темі',subOn:'Активна (демо)',subGet:'Оформити підписку',subOff:'Вимкнути демо-доступ',unlocked:'Доступ відкрито',ex:'Розбір задач',plain:'Простими словами',med:'У медицині',terms:'Ключові терміни',mist:'Типові помилки',chk:'Перевірте себе',reveal:'Показати відповідь',why:'Чому',toEx:'До розбору задач',toTasks:'До задач',exLead:'Спершу розбираємо разом: кожен крок із поясненням. Потім розв’язуєте самі.',exN:'Приклад',watch:'Пильнуйте',
  check:'Перевірити',hint:'Підказка',showSol:'Показати розв’язок',newTask:'Нова задача',answer:'Ваша відповідь',
  correct:'Правильно',wrong:'Ще не те',tryAgain:'Перевірте розрахунок і спробуйте ще раз.',expected:'Правильна відповідь',
  solved:'розв’язано',of:'з',stepBy:'Розв’язок крок за кроком',cond:'Умова',
  done:'Тему засвоєно',inprog:'У процесі',newT:'Нова',
  profile:'Профіль',region:'Регіон',change:'Змінити',stats:'Статистика',solvedAll:'Розв’язано задач',attempts:'Спроб',days:'Днів занять',
  progress:'Прогрес за темами',history:'Історія відповідей',noHist:'Поки що порожньо. Розв’яжіть першу задачу.',notes:'Мої нотатки',notesPh:'Ваші формули, помилки, що повторити…',
  saved:'Збережено',export:'Скопіювати мої дані',reset:'Стерти всі дані',resetQ:'Стерти всі дані?',resetD:'Це видалить прогрес, історію й нотатки у цьому браузері. Дію не можна скасувати.',cancel:'Скасувати',confirm:'Так, стерти',
  saveNote:'Прогрес зберігається у вашому кабінеті.',saveNoteLocal:'Прогрес зберігається на цьому пристрої. Створіть кабінет, щоб мати його всюди.',
  mnem:'Мнемоніка',formulas:'Ключове',
  foot:'Освітній інструмент. Не дає медичних порад.',
  soon:'Скоро',lang:'uk'},
 en:{app:'Chemistry for Medics',topics:'Topics',cab:'My space',start:'Start',next:'Next',back:'Back',
  h1a:'Chemistry you ',h1b:'understand',h1c:' on your own',
  lead:'Visualizations, step-by-step problems and a theory minimum for medical students. Your first problem in a minute, no manual needed.',
  step1:'Step 1 of 2 · Choose a version',step2:'Step 2 of 2 · Your level',
  ua:'Україна',uaS:'Українською',uaD:'Content for the first-year program of Ukrainian medical universities.',
  wd:'World',wdS:'In English',wdD:'General course for pre-med and international students.',
  uni:'Choose university',other:'Other university',otherPh:'Your university',general:'General program',
  name:'What should we call you? (optional)',namePh:'Name',course:'Year 1 · General chemistry',
  trust1:'Calculations are done by code, not “AI in its head”',trust2:'Problems with step-by-step solutions and hints',trust3:'Everything you enter is saved in your space',
  hello:'Hi',hello2:'Everything you have done so far',cont:'Continue',contTopic:'Continue topic',scale:'Course scale',course_:'First-year topics',
  viz:'Visualization',theory:'Theory',tasks:'Problems',task:'Problem',nextTask:'Next problem →',pwH:'Topic mastered: you solved 5 problems',pwP:'This is the free limit per topic. Unlock unlimited practice to keep going.',pwF1:'Unlimited problems with fresh numbers in every topic',pwF2:'Unlimited hints and step-by-step solutions',pwF3:'Progress, history and notes in your space',buy:'Subscribe',pwNote:'Subscription for 1–12 months. Access opens right after payment.',buyH:'Subscribe',buyD:'No payment provider is connected yet, so this is a demo: nothing is charged. Press to unlock access and see how it will work.',buyYes:'Unlock demo access',subT:'Subscription',subFree:'Free: up to 5 problems per topic',subOn:'Active (demo)',subGet:'Subscribe',subOff:'Turn off demo access',unlocked:'Access unlocked',ex:'Worked examples',plain:'In plain words',med:'In medicine',terms:'Key terms',mist:'Common mistakes',chk:'Test yourself',reveal:'Show answer',why:'Why',toEx:'To worked examples',toTasks:'To problems',exLead:'First we work through examples together, every step explained. Then you solve on your own.',exN:'Example',watch:'Watch out',
  check:'Check',hint:'Hint',showSol:'Show solution',newTask:'New problem',answer:'Your answer',
  correct:'Correct',wrong:'Not yet',tryAgain:'Check your calculation and try again.',expected:'Correct answer',
  solved:'solved',of:'of',stepBy:'Step-by-step solution',cond:'Problem',
  done:'Topic mastered',inprog:'In progress',newT:'New',
  profile:'Profile',region:'Region',change:'Change',stats:'Statistics',solvedAll:'Problems solved',attempts:'Attempts',days:'Study days',
  progress:'Progress by topic',history:'Answer history',noHist:'Nothing yet. Solve your first problem.',notes:'My notes',notesPh:'Your formulas, mistakes, what to review…',
  saved:'Saved',export:'Copy my data',reset:'Erase all data',resetQ:'Erase all data?',resetD:'This deletes progress, history and notes in this browser. It cannot be undone.',cancel:'Cancel',confirm:'Yes, erase',
  saveNote:'Your progress is saved in your account.',saveNoteLocal:'Progress is saved on this device. Create an account to have it everywhere.',
  mnem:'Mnemonic',formulas:'Key formulas',
  foot:'Educational tool. Gives no medical advice.',
  soon:'Soon',lang:'en'}
};
const UNIS=['НМУ імені О. О. Богомольця','ЛНМУ імені Данила Галицького','Івано-Франківський НМУ','Буковинський ДМУ','Вінницький НМУ імені М. І. Пирогова','Тернопільський НМУ імені І. Я. Горбачевського','Харківський НМУ','Одеський НМУ','Запорізький ДМУ','Дніпровський ДМУ'];

/* ===== topics ===== */
const TOPICS=[
{id:'sol',
 uk:{t:'Розчини й концентрації',s:'Моль, молярність, розведення',
  th:['<p>Розчин — суміш розчиненої речовини й розчинника. Скільки речовини в літрі — і є <b>молярна концентрація</b>.</p>',
  '<p class="m"><span class="hl now">n = m / M</span> &nbsp; <span class="hl now">C = n / V</span></p>',
  '<ul><li><b>m</b> — маса, г; <b>M</b> — молярна маса, г/моль; <b>V</b> — об’єм у <b>літрах</b>.</li><li>Фізіологічний розчин NaCl (0,9 %) — приблизно 0,154 моль/л.</li></ul>',
  '<p>Розведення: кількість речовини не змінюється, тому</p><p class="m"><span class="hl now">C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub></span></p>'],
  mn:'«Моль — маса на масу молярну»: n = m / M, а концентрація — це n на літр.'},
 en:{t:'Solutions & concentration',s:'Mole, molarity, dilution',
  th:['<p>A solution is a solute dissolved in a solvent. How much solute is in a litre is the <b>molar concentration</b>.</p>',
  '<p class="m"><span class="hl now">n = m / M</span> &nbsp; <span class="hl now">C = n / V</span></p>',
  '<ul><li><b>m</b> — mass, g; <b>M</b> — molar mass, g/mol; <b>V</b> — volume in <b>litres</b>.</li><li>Physiological saline (0.9 % NaCl) is about 0.154 mol/L.</li></ul>',
  '<p>Dilution: the amount of solute stays the same, so</p><p class="m"><span class="hl now">C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub></span></p>'],
  mn:'“Moles are mass over molar mass”: n = m / M, concentration is n per litre.'}},
{id:'ph',
 uk:{t:'Електролітична дисоціація й pH',s:'Сильні й слабкі електроліти',
  th:['<p><b>pH</b> показує кислотність: що менше число, то більше іонів H<sup>+</sup>.</p>',
  '<p class="m"><span class="hl now">pH = −lg [H<sup>+</sup>]</span> &nbsp; <span class="hl now">pH + pOH = 14</span></p>',
  '<ul><li>Сильні кислоти й луги дисоціюють повністю: [H<sup>+</sup>] = C (для HCl).</li><li>Для лугу NaOH: pOH = −lg C, тому pH = 14 + lg C.</li><li>Слабка кислота (CH<sub>3</sub>COOH): <span class="m"><span class="hl now">[H<sup>+</sup>] = √(K<sub>a</sub>·C)</span></span>, pK<sub>a</sub> = 4,76.</li></ul>'],
  mn:'«Кислота кусає кількістю H⁺»: pH менший за 7 — кисле, більший — лужне. Кров: pH ≈ 7,4.'},
 en:{t:'Dissociation & pH',s:'Strong and weak electrolytes',
  th:['<p><b>pH</b> measures acidity: the lower the number, the more H<sup>+</sup> ions.</p>',
  '<p class="m"><span class="hl now">pH = −lg [H<sup>+</sup>]</span> &nbsp; <span class="hl now">pH + pOH = 14</span></p>',
  '<ul><li>Strong acids and bases dissociate fully: [H<sup>+</sup>] = C (for HCl).</li><li>For NaOH: pOH = −lg C, so pH = 14 + lg C.</li><li>Weak acid (CH<sub>3</sub>COOH): <span class="m"><span class="hl now">[H<sup>+</sup>] = √(K<sub>a</sub>·C)</span></span>, pK<sub>a</sub> = 4.76.</li></ul>'],
  mn:'“Acid bites with H⁺”: pH below 7 is acidic, above 7 is basic. Blood: pH ≈ 7.4.'}},
{id:'buf',
 uk:{t:'Буферні системи',s:'Гендерсон–Хассельбах, буферна ємність',
  th:['<p>Буфер — це слабка кислота й її сіль. Він «гасить» додавання кислоти чи лугу, тож pH майже не змінюється. Так працює кров.</p>',
  '<p class="m"><span class="hl now">pH = pK<sub>a</sub> + lg ([A<sup>−</sup>] / [HA])</span></p>',
  '<ul><li>Додали сильну кислоту: сіль <b>зменшується</b>, кислоти <b>більшає</b>.</li><li>Додали луг: навпаки.</li><li>Буфер працює, поки є обидва компоненти (pH ≈ pK<sub>a</sub> ± 1).</li></ul>'],
  mn:'«Сіль угору — pH угору»: більше солі (A⁻) — вищий pH.'},
 en:{t:'Buffer systems',s:'Henderson–Hasselbalch, capacity',
  th:['<p>A buffer is a weak acid with its salt. It “absorbs” added acid or base, so pH barely changes. This is how blood works.</p>',
  '<p class="m"><span class="hl now">pH = pK<sub>a</sub> + lg ([A<sup>−</sup>] / [HA])</span></p>',
  '<ul><li>Add strong acid: salt <b>decreases</b>, acid <b>increases</b>.</li><li>Add base: the opposite.</li><li>A buffer works while both parts remain (pH ≈ pK<sub>a</sub> ± 1).</li></ul>'],
  mn:'“Salt up, pH up”: more salt (A⁻) means higher pH.'}},
{id:'tit',
 uk:{t:'Титрування',s:'Криві, точка еквівалентності',
  th:['<p>Титрування — точне вимірювання концентрації: до кислоти по краплі додають луг відомої концентрації до <b>точки еквівалентності</b>.</p>',
  '<p class="m"><span class="hl now">C<sub>a</sub>V<sub>a</sub> = C<sub>b</sub>V<sub>b</sub></span></p>',
  '<ul><li>Сильна кислота + сильний луг: у точці еквівалентності pH = 7.</li><li>Слабка кислота + сильний луг: pH &gt; 7, а на половині титрування <span class="hl now">pH = pK<sub>a</sub></span>.</li><li>Індикатор обирають так, щоб він змінював колір поблизу стрибка pH.</li></ul>'],
  mn:'«Рівні в еквіваленті»: у точці еквівалентності кількість кислоти дорівнює кількості лугу.'},
 en:{t:'Titration',s:'Curves, equivalence point',
  th:['<p>Titration measures concentration precisely: a base of known concentration is added to an acid drop by drop up to the <b>equivalence point</b>.</p>',
  '<p class="m"><span class="hl now">C<sub>a</sub>V<sub>a</sub> = C<sub>b</sub>V<sub>b</sub></span></p>',
  '<ul><li>Strong acid + strong base: pH = 7 at the equivalence point.</li><li>Weak acid + strong base: pH &gt; 7, and at half-titration <span class="hl now">pH = pK<sub>a</sub></span>.</li><li>Choose an indicator that changes colour near the pH jump.</li></ul>'],
  mn:'“Equal at equivalence”: at the equivalence point moles of acid equal moles of base.'}},
{id:'osm',
 uk:{t:'Осмос і колігативні властивості',s:'Осмотичний тиск, ізотонічні розчини',
  th:['<p>Вода проходить крізь напівпроникну мембрану в бік <b>більш концентрованого</b> розчину. Тиск, що це зупиняє, — осмотичний.</p>',
  '<p class="m"><span class="hl now">π = i · C · R · T</span></p>',
  '<ul><li>R = 8,314 л·кПа/(моль·К), T у кельвінах (37 °C = 310 К).</li><li><b>i</b> — кількість часток: глюкоза i = 1, NaCl i = 2.</li><li>Ізотонічні розчини мають однаковий <b>осмотичний тиск</b> (як у клітинах крові).</li></ul>'],
  mn:'«Вода йде до солі»: вода тече туди, де розчинених часток більше.'},
 en:{t:'Osmosis & colligative properties',s:'Osmotic pressure, isotonic solutions',
  th:['<p>Water crosses a semipermeable membrane toward the <b>more concentrated</b> solution. The pressure that stops it is osmotic pressure.</p>',
  '<p class="m"><span class="hl now">π = i · C · R · T</span></p>',
  '<ul><li>R = 8.314 L·kPa/(mol·K), T in kelvin (37 °C = 310 K).</li><li><b>i</b> counts particles: glucose i = 1, NaCl i = 2.</li><li>Isotonic solutions have equal <b>osmotic pressure</b> (like blood cells).</li></ul>'],
  mn:'“Water goes to salt”: water flows toward more dissolved particles.'}},
{id:'eq',
 uk:{t:'Хімічна рівновага',s:'Kc, принцип Ле Шательє',
  th:['<p>У рівновазі прямa й зворотна реакції йдуть з однаковою швидкістю, а концентрації не змінюються.</p>',
  '<p class="m"><span class="hl now">N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub></span> &nbsp; <span class="hl now">K<sub>c</sub> = [NO<sub>2</sub>]<sup>2</sup> / [N<sub>2</sub>O<sub>4</sub>]</span></p>',
  '<ul><li>Q &lt; K: реакція йде вправо. Q &gt; K: вліво.</li><li>Збільшили тиск (стиснули): рівновага зміщується до <b>меншої кількості молів газу</b>.</li></ul>'],
  mn:'«Система опирається»: Ле Шательє — будь-яка зміна викликає протидію.'},
 en:{t:'Chemical equilibrium',s:'Kc, Le Chatelier’s principle',
  th:['<p>At equilibrium the forward and reverse reactions run at equal rates and concentrations stay constant.</p>',
  '<p class="m"><span class="hl now">N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub></span> &nbsp; <span class="hl now">K<sub>c</sub> = [NO<sub>2</sub>]<sup>2</sup> / [N<sub>2</sub>O<sub>4</sub>]</span></p>',
  '<ul><li>Q &lt; K: the reaction goes right. Q &gt; K: left.</li><li>Increase pressure (compress): equilibrium shifts toward <b>fewer moles of gas</b>.</li></ul>'],
  mn:'“The system resists”: Le Chatelier — every change provokes an opposing shift.'}},
{id:'thr',
 uk:{t:'Хімічна термодинаміка',s:'ΔH, ΔS, ΔG і самочинність',
  th:['<p>Чи піде реакція сама? Це визначає <b>вільна енергія Гіббса</b>: якщо ΔG &lt; 0 — реакція самочинна.</p>',
  '<p class="m"><span class="hl now">ΔG = ΔH − T·ΔS</span></p>',
  '<ul><li>ΔH — кДж/моль, ΔS — Дж/(моль·К), тому ΔS ділимо на 1000.</li><li>ΔG = 0 при <span class="m"><span class="hl now">T = ΔH / ΔS</span></span> — межа самочинності.</li></ul>'],
  mn:'«Гіббс — ентальпія мінус Т на ентропію»: ΔG = ΔH − TΔS.'},
 en:{t:'Chemical thermodynamics',s:'ΔH, ΔS, ΔG and spontaneity',
  th:['<p>Will a reaction go on its own? <b>Gibbs free energy</b> decides: if ΔG &lt; 0 the reaction is spontaneous.</p>',
  '<p class="m"><span class="hl now">ΔG = ΔH − T·ΔS</span></p>',
  '<ul><li>ΔH is in kJ/mol, ΔS in J/(mol·K), so divide ΔS by 1000.</li><li>ΔG = 0 at <span class="m"><span class="hl now">T = ΔH / ΔS</span></span> — the spontaneity boundary.</li></ul>'],
  mn:'“Gibbs is enthalpy minus T times entropy”: ΔG = ΔH − TΔS.'}}
];

/* ===== task generators: (r,L) => {q, ans, unit, rel|abs, d, steps[], hints[]} ===== */
const G={};
G.sol=[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),S=U.pick(r,[['NaCl',58.44],['KCl',74.55],['NaHCO3',84.01],['C6H12O6',180.16]]),m=U.pick(r,[4.5,9,18,36]),V=U.pick(r,[0.25,0.5,1]),n=m/S[1],C=n/V,ch=U.chem(S[0]);
 return{q:L==='uk'?`У ${f(V,2)} л розчину міститься ${f(m,1)} г ${ch} (M = ${f(S[1],2)} г/моль). Знайдіть молярну концентрацію розчину.`:`${f(V,2)} L of solution contains ${f(m,1)} g of ${ch} (M = ${f(S[1],2)} g/mol). Find the molar concentration.`,
 ans:C,unit:L==='uk'?'моль/л':'mol/L',rel:.02,d:3,
 steps:L==='uk'?[`n = m / M = ${f(m,1)} / ${f(S[1],2)} = ${f(n,3)} моль`,`C = n / V = ${f(n,3)} / ${f(V,2)} = ${f(C,3)} моль/л`]:[`n = m / M = ${f(m,1)} / ${f(S[1],2)} = ${f(n,3)} mol`,`C = n / V = ${f(n,3)} / ${f(V,2)} = ${f(C,3)} mol/L`],
 hints:L==='uk'?['Спочатку знайдіть кількість речовини: n = m / M.','Потім C = n / V, де V — у літрах.']:['First find the amount: n = m / M.','Then C = n / V, with V in litres.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C1=U.pick(r,[2,5,10]),C2=U.pick(r,[0.1,0.2,0.5,1]),V2=U.pick(r,[100,200,250,500]),V1=C2*V2/C1;
 return{q:L==='uk'?`Із розчину ${f(C1,0)} моль/л треба приготувати ${f(V2,0)} мл розчину ${f(C2,1)} моль/л. Який об’єм вихідного розчину потрібно взяти?`:`You need ${f(V2,0)} mL of a ${f(C2,1)} mol/L solution made from a ${f(C1,0)} mol/L stock. What volume of stock is required?`,
 ans:V1,unit:L==='uk'?'мл':'mL',rel:.02,d:1,
 steps:[`C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub>`,`V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub> / C<sub>1</sub> = ${f(C2,1)}·${f(V2,0)} / ${f(C1,0)} = ${f(V1,1)} ${L==='uk'?'мл':'mL'}`],
 hints:L==='uk'?['Під час розведення кількість речовини не змінюється: C₁V₁ = C₂V₂.','Виразіть V₁ й підставте числа.']:['Moles do not change on dilution: C₁V₁ = C₂V₂.','Solve for V₁ and plug in.']}}];

G.ph=[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),c=U.pick(r,[0.1,0.05,0.01,0.002,0.001,0.0005]),p=-lg(c);
 return{q:L==='uk'?`Розрахуйте pH розчину HCl з концентрацією ${f(c,4).replace(/0+$/,'').replace(/[,.]$/,'')} моль/л (сильна кислота).`:`Calculate the pH of a ${f(c,4).replace(/0+$/,'').replace(/[,.]$/,'')} mol/L HCl solution (strong acid).`,
 ans:p,unit:'pH',abs:.03,d:2,steps:[`[H<sup>+</sup>] = C = ${f(c,4).replace(/0+$/,'')}`,`pH = −lg ${f(c,4).replace(/0+$/,'')} = ${f(p,2)}`],
 hints:L==='uk'?['HCl — сильна кислота: [H⁺] = C.','pH = −lg [H⁺].']:['HCl is a strong acid: [H⁺] = C.','pH = −lg [H⁺].']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),c=U.pick(r,[0.1,0.01,0.001,0.005,0.02]),p=14+lg(c),cs=f(c,3).replace(/0+$/,'');
 return{q:L==='uk'?`Розрахуйте pH розчину NaOH з концентрацією ${cs} моль/л (сильний луг).`:`Calculate the pH of a ${cs} mol/L NaOH solution (strong base).`,
 ans:p,unit:'pH',abs:.03,d:2,steps:[`pOH = −lg ${cs} = ${f(-lg(c),2)}`,`pH = 14 − pOH = ${f(p,2)}`],
 hints:L==='uk'?['Спочатку знайдіть pOH = −lg [OH⁻].','pH = 14 − pOH.']:['First pOH = −lg [OH⁻].','pH = 14 − pOH.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),c=U.pick(r,[0.1,0.05,0.01,0.2]),h=Math.sqrt(1.74e-5*c),p=-lg(h);
 return{q:L==='uk'?`Розрахуйте pH розчину оцтової кислоти CH<sub>3</sub>COOH, C = ${f(c,2)} моль/л (K<sub>a</sub> = 1,74·10<sup>−5</sup>, pK<sub>a</sub> = 4,76).`:`Calculate the pH of acetic acid CH<sub>3</sub>COOH, C = ${f(c,2)} mol/L (K<sub>a</sub> = 1.74·10<sup>−5</sup>, pK<sub>a</sub> = 4.76).`,
 ans:p,unit:'pH',abs:.04,d:2,steps:[`[H<sup>+</sup>] = √(K<sub>a</sub>·C) = √(1,74·10<sup>−5</sup>·${f(c,2)}) = ${sci(h,2).replace('.',L==='uk'?',':'.')}`,`pH = −lg [H<sup>+</sup>] = ${f(p,2)}`],
 hints:L==='uk'?['Кислота слабка: [H⁺] = √(Ka·C).','Потім pH = −lg [H⁺].']:['The acid is weak: [H⁺] = √(Ka·C).','Then pH = −lg [H⁺].']}}];

const BUFS=[['CH3COOH','CH3COO⁻',4.76],['H2PO4⁻','HPO4²⁻',7.21],['NH4⁺','NH3',9.25]];
G.buf=[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),B=U.pick(r,BUFS),ca=U.pick(r,[0.05,0.1,0.2]),cb=U.pick(r,[0.025,0.05,0.4,0.2,0.1].filter(x=>x!==ca)),p=B[2]+lg(cb/ca);
 return{q:L==='uk'?`Розрахуйте pH буферу: ${U.chem(B[0])} (${f(ca,3)} моль/л) і ${U.chem(B[1])} (${f(cb,3)} моль/л), pK<sub>a</sub> = ${f(B[2],2)}.`:`Calculate the pH of a buffer: ${U.chem(B[0])} (${f(ca,3)} mol/L) and ${U.chem(B[1])} (${f(cb,3)} mol/L), pK<sub>a</sub> = ${f(B[2],2)}.`,
 ans:p,unit:'pH',abs:.03,d:2,steps:[`pH = pK<sub>a</sub> + lg ([A<sup>−</sup>]/[HA])`,`pH = ${f(B[2],2)} + lg(${f(cb,3)}/${f(ca,3)}) = ${f(p,2)}`],
 hints:L==='uk'?['Формула Гендерсона–Хассельбаха: pH = pKa + lg(сіль/кислота).','Сіль — це основна форма (A⁻).']:['Henderson–Hasselbalch: pH = pKa + lg(salt/acid).','The salt is the base form (A⁻).']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),B=U.pick(r,BUFS),a=U.pick(r,[20,30,40]),b=U.pick(r,[20,30,40]),x=U.pick(r,[2,5,8,10]),p=B[2]+lg((b-x)/(a+x));
 return{q:L==='uk'?`Буфер містить ${a} ммоль ${U.chem(B[0])} і ${b} ммоль ${U.chem(B[1])} (pK<sub>a</sub> = ${f(B[2],2)}). Додали ${x} ммоль HCl. Яким став pH?`:`A buffer contains ${a} mmol ${U.chem(B[0])} and ${b} mmol ${U.chem(B[1])} (pK<sub>a</sub> = ${f(B[2],2)}). ${x} mmol of HCl is added. What is the new pH?`,
 ans:p,unit:'pH',abs:.03,d:2,steps:L==='uk'?[`Сіль зменшилась: ${b} − ${x} = ${b-x} ммоль; кислота зросла: ${a} + ${x} = ${a+x} ммоль`,`pH = ${f(B[2],2)} + lg(${b-x}/${a+x}) = ${f(p,2)}`]:[`Salt decreased: ${b} − ${x} = ${b-x} mmol; acid increased: ${a} + ${x} = ${a+x} mmol`,`pH = ${f(B[2],2)} + lg(${b-x}/${a+x}) = ${f(p,2)}`],
 hints:L==='uk'?['HCl реагує із сіллю (A⁻), перетворюючи її на кислоту.','Об’єм скорочується: можна рахувати відношення в ммоль.']:['HCl reacts with the salt (A⁻), turning it into acid.','Volume cancels: use the ratio in mmol.']}}];

G.tit=[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),Va=U.pick(r,[10,20,25]),Cb=U.pick(r,[0.1,0.05]),Vb=U.pick(r,[8.4,12.6,15.2,18]),C=Cb*Vb/Va;
 return{q:L==='uk'?`На титрування ${f(Va,0)} мл розчину HCl витрачено ${f(Vb,1)} мл NaOH з концентрацією ${f(Cb,2)} моль/л. Знайдіть концентрацію HCl.`:`Titrating ${f(Va,0)} mL of HCl took ${f(Vb,1)} mL of ${f(Cb,2)} mol/L NaOH. Find the HCl concentration.`,
 ans:C,unit:L==='uk'?'моль/л':'mol/L',rel:.02,d:3,steps:[`C<sub>a</sub>V<sub>a</sub> = C<sub>b</sub>V<sub>b</sub>`,`C<sub>a</sub> = ${f(Cb,2)}·${f(Vb,1)} / ${f(Va,0)} = ${f(C,3)}`],
 hints:L==='uk'?['У точці еквівалентності CaVa = CbVb.','Виразіть Ca.']:['At equivalence CaVa = CbVb.','Solve for Ca.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),fr=U.pick(r,[0.25,0.4,0.6,0.75]),p=4.76+lg(fr/(1-fr));
 return{q:L==='uk'?`Оцтову кислоту (pK<sub>a</sub> = 4,76) відтитрували лугом на ${f(fr*100,0)} %. Який pH розчину?`:`Acetic acid (pK<sub>a</sub> = 4.76) is ${f(fr*100,0)} % titrated with base. What is the pH?`,
 ans:p,unit:'pH',abs:.03,d:2,steps:L==='uk'?[`Частка солі ${f(fr,2)}, кислоти ${f(1-fr,2)}`,`pH = 4,76 + lg(${f(fr,2)}/${f(1-fr,2)}) = ${f(p,2)}`]:[`Salt fraction ${f(fr,2)}, acid ${f(1-fr,2)}`,`pH = 4.76 + lg(${f(fr,2)}/${f(1-fr,2)}) = ${f(p,2)}`],
 hints:L==='uk'?['До точки еквівалентності розчин — буфер.','Сіль утворилась у частці fr, решта кислоти не прореагувала.']:['Before equivalence the mixture is a buffer.','Salt formed is fraction fr; the rest is unreacted acid.']}}];

G.osm=[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[0.1,0.2,0.3,0.5]),p=C*8.314*310;
 return{q:L==='uk'?`Розрахуйте осмотичний тиск розчину глюкози ${f(C,2)} моль/л при 37 °C (R = 8,314 л·кПа/(моль·К)).`:`Calculate the osmotic pressure of ${f(C,2)} mol/L glucose at 37 °C (R = 8.314 L·kPa/(mol·K)).`,
 ans:p,unit:'кПа',rel:.02,d:0,steps:[`T = 37 + 273 = 310 K`,`π = C·R·T = ${f(C,2)}·8,314·310 = ${f(p,0)} кПа`],
 hints:L==='uk'?['Температуру переведіть у кельвіни: T = 273 + t.','Глюкоза не дисоціює: i = 1.']:['Convert to kelvin: T = 273 + t.','Glucose does not dissociate: i = 1.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[0.1,0.15,0.2]),p=2*C*8.314*310;
 return{q:L==='uk'?`Розрахуйте осмотичний тиск розчину NaCl ${f(C,2)} моль/л при 37 °C (i = 2).`:`Calculate the osmotic pressure of ${f(C,2)} mol/L NaCl at 37 °C (i = 2).`,
 ans:p,unit:'кПа',rel:.02,d:0,steps:[`π = i·C·R·T`,`π = 2·${f(C,2)}·8,314·310 = ${f(p,0)} кПа`],
 hints:L==='uk'?['NaCl дає 2 частки: Na⁺ і Cl⁻, тому i = 2.','T = 310 К.']:['NaCl gives 2 particles, so i = 2.','T = 310 K.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[0.1,0.15,0.2]),g=2*C;
 return{q:L==='uk'?`Яка молярна концентрація розчину глюкози, ізотонічного розчину NaCl ${f(C,2)} моль/л (i = 2)?`:`What glucose molarity is isotonic with ${f(C,2)} mol/L NaCl (i = 2)?`,
 ans:g,unit:L==='uk'?'моль/л':'mol/L',rel:.02,d:2,steps:[`i<sub>1</sub>C<sub>1</sub> = i<sub>2</sub>C<sub>2</sub>`,`C(глюкози) = 2·${f(C,2)} / 1 = ${f(g,2)}`.replace('глюкози',L==='uk'?'глюкози':'glucose')],
 hints:L==='uk'?['Ізотонічні розчини мають однаковий осмотичний тиск.','Прирівняйте i·C для обох розчинів.']:['Isotonic solutions have equal osmotic pressure.','Equate i·C for both solutions.']}}];

G.eq=[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),a=U.pick(r,[0.02,0.04,0.05,0.1]),b=U.pick(r,[0.06,0.08,0.12,0.16]),K=b*b/a;
 return{q:L==='uk'?`У рівновазі N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub> концентрації: [N<sub>2</sub>O<sub>4</sub>] = ${f(a,2)} моль/л, [NO<sub>2</sub>] = ${f(b,2)} моль/л. Знайдіть K<sub>c</sub>.`:`At equilibrium N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub>: [N<sub>2</sub>O<sub>4</sub>] = ${f(a,2)} mol/L, [NO<sub>2</sub>] = ${f(b,2)} mol/L. Find K<sub>c</sub>.`,
 ans:K,unit:'',rel:.02,d:3,steps:[`K<sub>c</sub> = [NO<sub>2</sub>]<sup>2</sup> / [N<sub>2</sub>O<sub>4</sub>]`,`K<sub>c</sub> = ${f(b,2)}<sup>2</sup> / ${f(a,2)} = ${f(K,3)}`],
 hints:L==='uk'?['Коефіцієнт 2 стає степенем: [NO₂]².','Поділіть на концентрацію реагенту.']:['Coefficient 2 becomes the exponent: [NO₂]².','Divide by the reactant concentration.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),P=U.pick(r,[[0.2,0.05,0.1],[0.8,0.05,0.2],[0.4,0.1,0.2],[0.9,0.1,0.3],[1.6,0.1,0.4]]),[K,a,b]=P;
 return{q:L==='uk'?`Для N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub> K<sub>c</sub> = ${f(K,1)}. Яка рівноважна [NO<sub>2</sub>], якщо [N<sub>2</sub>O<sub>4</sub>] = ${f(a,2)} моль/л?`:`For N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub> K<sub>c</sub> = ${f(K,1)}. What is the equilibrium [NO<sub>2</sub>] if [N<sub>2</sub>O<sub>4</sub>] = ${f(a,2)} mol/L?`,
 ans:b,unit:L==='uk'?'моль/л':'mol/L',rel:.02,d:2,steps:[`[NO<sub>2</sub>] = √(K<sub>c</sub>·[N<sub>2</sub>O<sub>4</sub>])`,`[NO<sub>2</sub>] = √(${f(K,1)}·${f(a,2)}) = ${f(b,2)}`],
 hints:L==='uk'?['Запишіть Kc = [NO₂]² / [N₂O₄] й виразіть [NO₂].','Візьміть квадратний корінь.']:['Write Kc = [NO₂]² / [N₂O₄] and solve for [NO₂].','Take the square root.']}}];

G.thr=[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),P=U.pick(r,[[-92,-199],[-50,120],[40,-85],[-120,250],[-60,-100]]),T=U.pick(r,[298,310]),g=P[0]-T*P[1]/1000;
 return{q:L==='uk'?`Для реакції ΔH = ${f(P[0],0)} кДж/моль, ΔS = ${f(P[1],0)} Дж/(моль·К). Знайдіть ΔG при ${T} К.`:`For a reaction ΔH = ${f(P[0],0)} kJ/mol, ΔS = ${f(P[1],0)} J/(mol·K). Find ΔG at ${T} K.`,
 ans:g,unit:L==='uk'?'кДж/моль':'kJ/mol',rel:.02,d:1,steps:[`ΔG = ΔH − T·ΔS`,`ΔG = ${f(P[0],0)} − ${T}·${f(P[1]/1000,3)} = ${f(g,1)}`],
 hints:L==='uk'?['ΔS перерахуйте в кДж: Дж ÷ 1000.','ΔG = ΔH − T·ΔS.']:['Convert ΔS to kJ: J ÷ 1000.','ΔG = ΔH − T·ΔS.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),P=U.pick(r,[[40,120],[-92,-199],[60,150],[-30,-100]]),T=P[0]/P[1]*1000;
 return{q:L==='uk'?`При якій температурі ΔG = 0 для реакції з ΔH = ${f(P[0],0)} кДж/моль і ΔS = ${f(P[1],0)} Дж/(моль·К)?`:`At what temperature is ΔG = 0 for a reaction with ΔH = ${f(P[0],0)} kJ/mol and ΔS = ${f(P[1],0)} J/(mol·K)?`,
 ans:T,unit:'K',rel:.02,d:0,steps:[`ΔG = 0 ⇒ T = ΔH / ΔS`,`T = ${f(P[0]*1000,0)} / ${f(P[1],0)} = ${f(T,0)} K`],
 hints:L==='uk'?['Прирівняйте ΔG до нуля.','Приведіть ΔH до Дж: кДж × 1000.']:['Set ΔG to zero.','Convert ΔH to J: kJ × 1000.']}}];

const PLANS={ua:[{id:'m',n:'Місяць',p:'99 грн',s:'щомісяця'},{id:'s',n:'Семестр',p:'299 грн',s:'≈ 60 грн на місяць',best:1}],world:[{id:'m',n:'Month',p:'$7.99',s:'per month'},{id:'y',n:'Year',p:'$39',s:'≈ $3.25 per month',best:1}]};


/* ---- syllabus (за програмою курсу) ---- */
const FREE=['sol','ph','osm'];
const SECS=[
 {uk:'Розділ I · Біонеорганічна хімія',en:'Part I · Bioinorganic chemistry',items:[
  {n:1,ids:['sp'],uk:'Біогенні s- та p-елементи, біологічна роль, застосування в медицині',en:'Biogenic s- and p-elements: biological role and medical use'},
  {n:2,ids:['dd'],uk:'Біогенні d-елементи: біологічна роль, застосування в медицині',en:'Biogenic d-elements: biological role and medical use'},
  {n:3,ids:['cx'],uk:'Комплексні сполуки',en:'Coordination compounds'},
  {n:4,ids:['sol','ph','buf','tit'],uk:'Вчення про розчини. Кислотно-основна рівновага біологічних рідин',en:'Solutions. Acid–base balance of body fluids'},
  {n:5,ids:['el'],uk:'Розчини електролітів',en:'Electrolyte solutions'},
  {n:6,ids:['osm'],uk:'Колігативні властивості розчинів. Осмос',en:'Colligative properties. Osmosis'}]},
 {uk:'Розділ II · Фізична і колоїдна хімія',en:'Part II · Physical and colloid chemistry',items:[
  {n:7,ids:['thr','eq'],uk:'Термодинаміка і хімічна рівновага',en:'Thermodynamics and chemical equilibrium'},
  {n:8,ids:['kin'],uk:'Кінетика хімічних реакцій',en:'Chemical kinetics'},
  {n:9,ids:['cond'],uk:'Електроліти в організмі людини. Електропровідність розчинів',en:'Electrolytes in the body. Conductivity'},
  {n:10,ids:['surf'],uk:'Поверхневі явища',en:'Surface phenomena'},
  {n:11,ids:['dis'],uk:'Дисперсні системи',en:'Disperse systems'},
  {n:12,ids:['hmc'],uk:'Високомолекулярні сполуки',en:'Macromolecular compounds'}]},
 {uk:'Розділ III · Біоорганічна хімія',en:'Part III · Bioorganic chemistry',items:[
  {n:13,ids:['org'],uk:'Класифікація і номенклатура органічних сполук. Алкани, алкени, арени',en:'Classification and nomenclature. Alkanes, alkenes, arenes'},
  {n:14,ids:['alc'],uk:'Оксигенвмісні органічні сполуки. Спирти',en:'Oxygen-containing compounds. Alcohols'},
  {n:15,ids:['carb'],uk:'Карбонільні сполуки. Альдегіди і кетони',en:'Carbonyl compounds. Aldehydes and ketones'},
  {n:16,ids:['lip'],uk:'Карбонові кислоти. Ліпіди',en:'Carboxylic acids. Lipids'},
  {n:17,ids:['sac'],uk:'Моно- і полісахариди',en:'Mono- and polysaccharides'},
  {n:18,ids:['aa'],uk:'Гетерофункціональні сполуки: амінокислоти, пептиди, білки',en:'Heterofunctional compounds: amino acids, peptides, proteins'},
  {n:19,ids:['het'],uk:'Гетероциклічні сполуки',en:'Heterocyclic compounds'},
  {n:20,ids:['nuc'],uk:'Нуклеїнові кислоти',en:'Nucleic acids'}]}
];
// наскрізна нумерація: одна тема = один номер (1..N) у порядку програми
const TNO={};(function(){let k=0;SECS.forEach(sc=>sc.items.forEach(it=>(it.ids||[]).forEach(id=>{TNO[id]=++k})))})();

