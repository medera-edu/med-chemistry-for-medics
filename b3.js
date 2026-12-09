'use strict';
/* b3: Т13 класифікація й вуглеводні, Т14 спирти, Т15 карбонільні, Т16 кислоти й ліпіди */
const SUB='₀₁₂₃₄₅₆₇₈₉',sb=n=>String(n).split('').map(c=>SUB[+c]).join('');
/* розмістити молекулу по центру: hl — індекси зв'язків для підсвічування */
function placeMol(m,cx,cy,w,h,maxS,hl){
  const xs=m.A.map(a=>a.x),ys=m.A.map(a=>a.y),x0=Math.min(...xs)-14,x1=Math.max(...xs)+14,y0=Math.min(...ys)-14,y1=Math.max(...ys)+14;
  const s=Math.min(maxS||1.5,w/(x1-x0),h/(y1-y0)),ox=cx-(x0+x1)/2*s,oy=cy-(y0+y1)/2*s;
  let hs='';(hl||[]).forEach(i=>{const b=m.B[i],a=m.A[b[0]],c=m.A[b[1]];hs+=`<circle cx="${(a.x+c.x)/2}" cy="${(a.y+c.y)/2}" r="15" fill="#FFE600" opacity=".75" stroke="none"/>`});
  return `<g transform="translate(${ox.toFixed(1)} ${oy.toFixed(1)}) scale(${s.toFixed(3)})">${hs}</g>`+drawMol(m,ox,oy,s);
}

TOPICS.push(
{id:'org',
 uk:{t:'Органічні сполуки: вуглеводні',s:'Класифікація, номенклатура, алкани, алкени, арени',
  th:['<p>Органічні сполуки класифікують за <b>вуглецевим скелетом</b> (ациклічні, циклічні, ароматичні) і за <b>функціональною групою</b> (–OH, C=O, –COOH, –NH<sub>2</sub>). Назву за ІЮПАК складають з: <b>префікси</b> (замісники за алфавітом) + <b>корінь</b> (довжина головного ланцюга) + <b>суфікс</b> (клас).</p>',
  '<p>Корені: мет-, ет-, проп-, бут-, пент-, гекс-, гепт-, окт-, нон-, дек-. Нумерація — з кінця, де найменші локанти.</p><ul><li><b>Алкани</b> C<sub>n</sub>H<sub>2n+2</sub>, sp<sup>3</sup>, зв’язки σ; реагують <b>радикальним заміщенням</b> (Cl<sub>2</sub>, hν).</li><li><b>Алкени</b> C<sub>n</sub>H<sub>2n</sub>, sp<sup>2</sup>, є π-зв’язок; <b>електрофільне приєднання</b> (HBr, Br<sub>2</sub>, H<sub>2</sub>O), правило Марковникова.</li><li><b>Алкіни</b> C<sub>n</sub>H<sub>2n−2</sub>, sp, потрійний зв’язок.</li></ul>',
  '<p><b>Арени</b> — ароматичні: бензен C<sub>6</sub>H<sub>6</sub> має 6 π-електронів на плоскому кільці (правило Хюккеля 4n + 2). Тому він вибирає не приєднання, а <b>електрофільне заміщення</b> (нітрування, галогенування). Ненасиченість:</p><p class="m"><span class="hl now">DBE = (2C + 2 − H) / 2</span></p>'],
  mn:'«Один зв’язок — σ, двічі — ще π»: алкан CnH2n+2, алкен CnH2n, алкін CnH2n−2; бензен — 6 π-електронів.'},
 en:{t:'Organic compounds: hydrocarbons',s:'Classification, nomenclature, alkanes, alkenes, arenes',
  th:['<p>Organic compounds are classified by <b>carbon skeleton</b> (acyclic, cyclic, aromatic) and by <b>functional group</b> (–OH, C=O, –COOH, –NH<sub>2</sub>). An IUPAC name is built from <b>prefixes</b> (substituents in alphabetical order) + <b>root</b> (length of the main chain) + <b>suffix</b> (class).</p>',
  '<p>Roots: meth-, eth-, prop-, but-, pent-, hex-, hept-, oct-, non-, dec-. Number from the end that gives the lowest locants.</p><ul><li><b>Alkanes</b> C<sub>n</sub>H<sub>2n+2</sub>, sp<sup>3</sup>, σ bonds; react by <b>radical substitution</b> (Cl<sub>2</sub>, hν).</li><li><b>Alkenes</b> C<sub>n</sub>H<sub>2n</sub>, sp<sup>2</sup>, have a π bond; <b>electrophilic addition</b> (HBr, Br<sub>2</sub>, H<sub>2</sub>O), Markovnikov’s rule.</li><li><b>Alkynes</b> C<sub>n</sub>H<sub>2n−2</sub>, sp, triple bond.</li></ul>',
  '<p><b>Arenes</b> are aromatic: benzene C<sub>6</sub>H<sub>6</sub> has 6 π electrons on a flat ring (Hückel’s 4n + 2 rule). Therefore it prefers not addition but <b>electrophilic substitution</b> (nitration, halogenation). Unsaturation:</p><p class="m"><span class="hl now">DBE = (2C + 2 − H) / 2</span></p>'],
  mn:'“One bond is σ, a double one adds π”: alkane CnH2n+2, alkene CnH2n, alkyne CnH2n−2; benzene has 6 π electrons.'}},
{id:'alc',
 uk:{t:'Спирти',s:'Класифікація, окиснення, метаболізм етанолу',
  th:['<p><b>Спирти</b> містять групу –OH при sp<sup>3</sup>-вуглеці. За типом вуглецю: <b>первинні</b> (R–CH<sub>2</sub>OH), <b>вторинні</b> (R<sub>2</sub>CH–OH), <b>третинні</b> (R<sub>3</sub>C–OH). Водневі зв’язки дають високу температуру кипіння й розчинність нижчих спиртів у воді.</p>',
  '<p><b>Окиснення</b> залежить від типу: первинний → альдегід → кислота; вторинний → кетон; третинний не окиснюється м’яко. Інші реакції: з Na (алкоголят), етерифікація (з RCOOH), дегідратація (170 °C → алкен; 140 °C → етер).</p><ul><li><b>Гліцерин</b> (триол) з Cu(OH)<sub>2</sub> дає яскраво-синій розчин — якісна реакція на багатоатомні спирти.</li></ul>',
  '<p>В організмі алкогольдегідрогеназа (АДГ) окиснює <b>етанол → ацетальдегід → ацетат</b>. <b>Метанол</b> дає формальдегід і мурашину кислоту (сліпота, ацидоз); антидот — етанол або фомепізол, що займають АДГ. Концентрацію алкоголю в крові (формула Відмарка) і швидкість виведення:</p><p class="m"><span class="hl now">C = A / (r·m)</span> &nbsp; <span class="hl now">t = C / β</span>, β ≈ 0,15 г/л за год</p>'],
  mn:'«Первинний — у кислоту, вторинний — у кетон, третинний — стоп»: ступінь окиснення залежить від числа H при C–OH.'},
 en:{t:'Alcohols',s:'Classification, oxidation, ethanol metabolism',
  th:['<p><b>Alcohols</b> contain an –OH group on an sp<sup>3</sup> carbon. By carbon type: <b>primary</b> (R–CH<sub>2</sub>OH), <b>secondary</b> (R<sub>2</sub>CH–OH), <b>tertiary</b> (R<sub>3</sub>C–OH). Hydrogen bonds give high boiling points and solubility of lower alcohols in water.</p>',
  '<p><b>Oxidation</b> depends on the type: primary → aldehyde → acid; secondary → ketone; tertiary resists mild oxidation. Other reactions: with Na (alkoxide), esterification (with RCOOH), dehydration (170 °C → alkene; 140 °C → ether).</p><ul><li><b>Glycerol</b> (a triol) with Cu(OH)<sub>2</sub> gives a bright blue solution — the test for polyhydric alcohols.</li></ul>',
  '<p>In the body alcohol dehydrogenase (ADH) oxidises <b>ethanol → acetaldehyde → acetate</b>. <b>Methanol</b> gives formaldehyde and formic acid (blindness, acidosis); the antidote is ethanol or fomepizole, which occupy ADH. Blood alcohol (Widmark formula) and elimination time:</p><p class="m"><span class="hl now">C = A / (r·m)</span> &nbsp; <span class="hl now">t = C / β</span>, β ≈ 0.15 g/L per h</p>'],
  mn:'“Primary to acid, secondary to ketone, tertiary stops”: oxidation depends on the number of H on the C–OH carbon.'}},
{id:'carb',
 uk:{t:'Альдегіди й кетони',s:'Реакції окиснення, якісні проби, кетонові тіла',
  th:['<p>Карбонільна група C=O: в <b>альдегідів</b> R–CHO вона на кінці ланцюга, у <b>кетонів</b> R–CO–R′ — всередині. Атом вуглецю карбонілу бідний на електрони, тому реакція — <b>нуклеофільне приєднання</b> (H<sub>2</sub>O, спирти, HCN, NaBH<sub>4</sub>).</p>',
  '<p>Головна відмінність: <b>альдегіди легко окиснюються, кетони — ні</b>. На цьому базуються проби:</p><ul><li><b>Реакція срібного дзеркала</b> (Толленса): RCHO + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]OH → RCOONH<sub>4</sub> + 2Ag↓ + 3NH<sub>3</sub> + H<sub>2</sub>O.</li><li><b>Реакція Фелінга</b>: RCHO + 2Cu(OH)<sub>2</sub> → RCOOH + Cu<sub>2</sub>O↓ (цегляно-червоний) + 2H<sub>2</sub>O.</li><li><b>Йодоформна проба</b>: для CH<sub>3</sub>–C(=O)– (ацетон, ацетальдегід) — жовтий CHI<sub>3</sub>.</li></ul>',
  '<ul><li>Відновлення NaBH<sub>4</sub>: альдегід → первинний спирт, кетон → вторинний.</li><li><b>Формалін</b> — 37–40 % розчин HCHO, консервант і дезінфектант.</li><li><b>Кетонові тіла</b> (ацетон, ацетооцтова й β-гідроксимасляна кислоти) накопичуються при діабеті й голодуванні; запах ацетону з рота й кетони в сечі — діагностичні ознаки.</li></ul>'],
  mn:'«Альдегід — відновник, кетон — ні»: тільки альдегід дає срібло й Cu₂O; йодоформ дає CH₃CO–.'},
 en:{t:'Aldehydes and ketones',s:'Oxidation reactions, qualitative tests, ketone bodies',
  th:['<p>Carbonyl group C=O: in <b>aldehydes</b> R–CHO it is at the end of the chain, in <b>ketones</b> R–CO–R′ inside it. The carbonyl carbon is electron-poor, so the typical reaction is <b>nucleophilic addition</b> (H<sub>2</sub>O, alcohols, HCN, NaBH<sub>4</sub>).</p>',
  '<p>Key difference: <b>aldehydes oxidise easily, ketones do not</b>. Tests are built on this:</p><ul><li><b>Silver mirror</b> (Tollens): RCHO + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]OH → RCOONH<sub>4</sub> + 2Ag↓ + 3NH<sub>3</sub> + H<sub>2</sub>O.</li><li><b>Fehling</b>: RCHO + 2Cu(OH)<sub>2</sub> → RCOOH + Cu<sub>2</sub>O↓ (brick red) + 2H<sub>2</sub>O.</li><li><b>Iodoform test</b>: for CH<sub>3</sub>–C(=O)– (acetone, acetaldehyde) — yellow CHI<sub>3</sub>.</li></ul>',
  '<ul><li>NaBH<sub>4</sub> reduction: aldehyde → primary alcohol, ketone → secondary.</li><li><b>Formalin</b> is a 37–40 % solution of HCHO, a preservative and disinfectant.</li><li><b>Ketone bodies</b> (acetone, acetoacetic and β-hydroxybutyric acids) accumulate in diabetes and starvation; acetone breath and urine ketones are diagnostic signs.</li></ul>'],
  mn:'“An aldehyde is a reducing agent, a ketone is not”: only aldehydes give silver and Cu₂O; CH₃CO– gives iodoform.'}},
{id:'lip',
 uk:{t:'Карбонові кислоти й ліпіди',s:'Жирні кислоти, жири, число йоду й омилення',
  th:['<p><b>Карбонові кислоти</b> R–COOH слабкі (pK<sub>a</sub> ≈ 4,8) завдяки резонансу карбоксилат-іона. Утворюють естери (з R′OH), аміди, солі. <b>Жирні кислоти</b> — довгі (C<sub>12</sub>–C<sub>20</sub>) кислоти: насичені (пальмітинова C16:0, стеаринова C18:0) та ненасичені з <b>цис</b>-подвійними зв’язками (олеїнова C18:1, лінолева C18:2, ліноленова C18:3).</p>',
  '<p><b>Жири</b> — естери гліцерину й трьох жирних кислот (тригліцериди). Лужний гідроліз — <b>омилення</b>: жир + 3NaOH → гліцерин + 3 мила. Показники:</p><p class="m"><span class="hl now">число омилення = 3·56,1·1000 / M</span> (мг KOH на 1 г жиру)<br><span class="hl now">число йоду = n(C=C)·253,8·100 / M</span> (г I<sub>2</sub> на 100 г)</p>',
  '<ul><li>Цис-подвійний зв’язок «згинає» ланцюг, тож ненасичені жири (олії) рідкі, насичені — тверді.</li><li><b>Гідрування</b> олій дає маргарин; <b>окиснення</b> ненасичених кислот — згіркнення, перекисне окиснення ліпідів.</li><li>Фосфоліпіди утворюють мембрани; ω-3 кислоти (ліноленова) — важливі для серця й мозку.</li></ul>'],
  mn:'«Подвійний зв’язок — згин»: цис-C=C скручує ланцюг, тому жир рідкий; число йоду рахує C=C.'},
 en:{t:'Carboxylic acids and lipids',s:'Fatty acids, fats, iodine and saponification values',
  th:['<p><b>Carboxylic acids</b> R–COOH are weak (pK<sub>a</sub> ≈ 4.8) thanks to resonance in the carboxylate ion. They form esters (with R′OH), amides and salts. <b>Fatty acids</b> are long (C<sub>12</sub>–C<sub>20</sub>) acids: saturated (palmitic C16:0, stearic C18:0) and unsaturated with <b>cis</b> double bonds (oleic C18:1, linoleic C18:2, linolenic C18:3).</p>',
  '<p><b>Fats</b> are esters of glycerol and three fatty acids (triglycerides). Alkaline hydrolysis is <b>saponification</b>: fat + 3NaOH → glycerol + 3 soaps. Indices:</p><p class="m"><span class="hl now">saponification value = 3·56.1·1000 / M</span> (mg KOH per 1 g of fat)<br><span class="hl now">iodine value = n(C=C)·253.8·100 / M</span> (g I<sub>2</sub> per 100 g)</p>',
  '<ul><li>A cis double bond “kinks” the chain, so unsaturated fats (oils) are liquid and saturated ones solid.</li><li><b>Hydrogenation</b> of oils gives margarine; <b>oxidation</b> of unsaturated acids causes rancidity and lipid peroxidation.</li><li>Phospholipids build membranes; ω-3 acids (linolenic) matter for heart and brain.</li></ul>'],
  mn:'“A double bond is a kink”: cis C=C bends the chain, so the fat is liquid; the iodine value counts C=C.'}}
);

Object.assign(X,{
org:{
 plain:['Органічна хімія — це хімія вуглецю. Довжина ланцюга й тип зв’язків визначають, як молекула реагує: насичений алкан майже інертний, подвійний зв’язок «чекає» на реагент, бензен захищений ароматичністю.','Organic chemistry is the chemistry of carbon. Chain length and bond type decide how a molecule reacts: a saturated alkane is nearly inert, a double bond “waits” for a reagent, benzene is protected by aromaticity.'],
 med:['Вуглеводневі «хвости» жирних кислот і холестерину роблять мембрани гідрофобними. Бензенове кільце є в багатьох ліках (аспірин, парацетамол), а також у токсичному бензені, який уражає кровотворення.','Hydrocarbon “tails” of fatty acids and cholesterol make membranes hydrophobic. The benzene ring is in many drugs (aspirin, paracetamol) and also in toxic benzene, which damages haematopoiesis.'],
 terms:[['Функціональна група','Атом або група, що визначає властивості класу (–OH, C=O, –COOH).','Functional group','An atom or group that defines a class (–OH, C=O, –COOH).'],['σ- і π-зв’язок','σ — вздовж осі; π — бокове перекриття p-орбіталей, слабший.','σ and π bond','σ lies along the axis; π is side overlap of p orbitals, weaker.'],['Ароматичність','Плоске кільце з 4n+2 делокалізованих π-електронів.','Aromaticity','A flat ring with 4n+2 delocalised π electrons.'],['Ненасиченість (DBE)','Число подвійних зв’язків і кілець у молекулі.','Degree of unsaturation (DBE)','Number of double bonds and rings in a molecule.']],
 mist:[['Нумерують ланцюг з «неправильного» боку.','Numbering the chain from the wrong end.'],['Вважають, що бензен реагує приєднанням, як алкен.','Thinking benzene reacts by addition like an alkene.']],
 ex:[{q:['Знайдіть ненасиченість C₈H₁₀ (етилбензен) і поясніть її.','Find the degree of unsaturation of C₈H₁₀ (ethylbenzene) and explain it.'],
  st:[[['DBE = (2·8 + 2 − 10) / 2','DBE = (2·8 + 2 − 10) / 2'],['Підставляємо C = 8, H = 10 у формулу.','Plug C = 8, H = 10 into the formula.']],[['DBE = 8 / 2 = 4','DBE = 8 / 2 = 4'],['Рахуємо результат.','Evaluate.']],[['4 = кільце (1) + 3 подвійні зв’язки бензену','4 = ring (1) + 3 double bonds of benzene'],['Кожне кільце і кожен π-зв’язок додають по одиниці.','Each ring and each π bond adds one.']]],
  a:['Відповідь: DBE = 4 (бензенове кільце).','Answer: DBE = 4 (a benzene ring).']}],
 chk:[['Яка загальна формула алкенів?','CₙH₂ₙ.','What is the general formula of alkenes?','CₙH₂ₙ.'],['Чому бензен не приєднує Br₂ як алкен?','Це зруйнувало б ароматичну систему; він заміщується.','Why does benzene not add Br₂ like an alkene?','Addition would destroy the aromatic system; it substitutes instead.']]},
alc:{
 plain:['Спирт — це вуглеводень із групою –OH. Скільки водню залишилось біля вуглецю з OH, стільки «кроків» окиснення можливо: у первинного два, у вторинного один, у третинного жодного.','An alcohol is a hydrocarbon carrying an –OH group. The number of H left on the carbon with OH sets how far oxidation can go: primary two steps, secondary one, tertiary none.'],
 med:['Етанол метаболізується зі сталою швидкістю ≈ 0,15 г/л за год, тому час виведення пропорційний концентрації в крові. При отруєнні метанолом або етиленгліколем антидот — етанол чи фомепізол, що блокують АДГ.','Ethanol is metabolised at a constant rate ≈ 0.15 g/L per hour, so the clearing time is proportional to the blood level. In methanol or ethylene glycol poisoning the antidote is ethanol or fomepizole, which block ADH.'],
 terms:[['Первинний/вторинний/третинний','Скільки C сусідить із вуглецем, що несе OH.','Primary/secondary/tertiary','How many carbons neighbour the carbon bearing OH.'],['АДГ','Алкогольдегідрогеназа: окиснює спирти до альдегідів.','ADH','Alcohol dehydrogenase: oxidises alcohols to aldehydes.'],['Багатоатомний спирт','Кілька OH: гліцерин, етиленгліколь.','Polyhydric alcohol','Several OH groups: glycerol, ethylene glycol.'],['Формула Відмарка','C = A / (r·m): алкоголь у крові, г/л.','Widmark formula','C = A / (r·m): blood alcohol, g/L.']],
 mist:[['Беруть об’єм напою, а не масу чистого етанолу (V · % · 0,789).','Using the drink volume instead of the mass of pure ethanol (V · % · 0.789).'],['Використовують масу тіла в грамах замість кілограмів (маса в кг і r у л/кг).','Using body mass in grams instead of kilograms.']],
 ex:[{q:['Чоловік 70 кг випив 40 г етанолу (r = 0,7). Яка концентрація в крові й за скільки годин організм її виведе (β = 0,15 г/л за год)?','A 70 kg man drank 40 g of ethanol (r = 0.7). What is the blood concentration and how long until it is cleared (β = 0.15 g/L per h)?'],
  st:[[['C = A / (r·m) = 40 / (0,7·70) = 0,816 г/л','C = A / (r·m) = 40 / (0.7·70) = 0.816 g/L'],['Формула Відмарка: маса алкоголю ділиться на «об’єм розподілу».','Widmark: the mass of alcohol divided by the “distribution volume”.']],[['t = C / β = 0,816 / 0,15','t = C / β = 0.816 / 0.15'],['Нульовий порядок: стала швидкість, тому час — це ділення.','Zero order: a constant rate, so time is a division.']],[['t ≈ 5,4 год','t ≈ 5.4 h'],['Приблизно п’ять з половиною годин.','About five and a half hours.']]],
  a:['Відповідь: ≈ 0,82 г/л; ≈ 5,4 год.','Answer: ≈ 0.82 g/L; ≈ 5.4 h.']}],
 chk:[['Що утвориться при окисненні пропан-2-олу?','Ацетон (кетон).','What forms on oxidising propan-2-ol?','Acetone (a ketone).'],['Чому третинний спирт не окиснюється м’яко?','У C–OH немає атома H.','Why does a tertiary alcohol resist mild oxidation?','The C–OH carbon has no H atom.']]},
carb:{
 plain:['C=O — «магніт» для нуклеофілів. Альдегід має ще один H на карбонілі й тому легко віддає електрони (окиснюється) — саме це видно як срібне дзеркало.','C=O is a “magnet” for nucleophiles. An aldehyde has an H on the carbonyl and gives up electrons easily (it oxidises) — which is what the silver mirror shows.'],
 med:['У діабетиків при нестачі інсуліну печінка продукує кетонові тіла (ацетон, ацетооцтова й β-гідроксибутират). Експрес-тест сечі на кетони виявляє ацетооцтову кислоту й ацетон — сигнал кетоацидозу.','In diabetes with insulin shortage the liver produces ketone bodies (acetone, acetoacetate, β-hydroxybutyrate). A urine ketone strip detects acetoacetate and acetone, signalling ketoacidosis.'],
 terms:[['Карбонільна група','C=O: вуглець, подвійно зв’язаний з киснем.','Carbonyl group','C=O: a carbon double-bonded to oxygen.'],['Нуклеофільне приєднання','Нуклеофіл атакує електронодефіцитний вуглець C=O.','Nucleophilic addition','A nucleophile attacks the electron-poor carbon of C=O.'],['Реакція срібного дзеркала','Якісна проба на альдегід: Ag↓ на стінках.','Silver mirror test','Qualitative test for an aldehyde: Ag deposited on the walls.'],['Кетонові тіла','Ацетон, ацетооцтова й β-гідроксимасляна кислоти.','Ketone bodies','Acetone, acetoacetic and β-hydroxybutyric acids.']],
 mist:[['Очікують срібне дзеркало від кетону.','Expecting a silver mirror from a ketone.'],['Для HCHO беруть 2 Ag, а виходить 4 (мурашина кислота окиснюється далі).','Taking 2 Ag for HCHO when it gives 4 (formic acid is oxidised further).']],
 ex:[{q:['Скільки срібла утвориться з 4,4 г ацетальдегіду (M = 44) у реакції срібного дзеркала?','How much silver forms from 4.4 g of acetaldehyde (M = 44) in the silver mirror reaction?'],
  st:[[['n(CH₃CHO) = 4,4 / 44 = 0,1 моль','n(CH₃CHO) = 4.4 / 44 = 0.1 mol'],['Спершу кількість речовини альдегіду.','First the amount of aldehyde.']],[['CH₃CHO + 2[Ag(NH₃)₂]OH → … + 2Ag','CH₃CHO + 2[Ag(NH₃)₂]OH → … + 2Ag'],['З 1 моль альдегіду виходить 2 моль срібла.','1 mol of aldehyde gives 2 mol of silver.']],[['n(Ag) = 0,2 моль; m = 0,2 · 107,87 ≈ 21,6 г','n(Ag) = 0.2 mol; m = 0.2 · 107.87 ≈ 21.6 g'],['Множимо на молярну масу срібла.','Multiply by the molar mass of silver.']]],
  a:['Відповідь: ≈ 21,6 г Ag.','Answer: ≈ 21.6 g Ag.']}],
 chk:[['Який продукт відновлення ацетону NaBH₄?','Пропан-2-ол.','What does NaBH₄ reduction of acetone give?','Propan-2-ol.'],['Які сполуки дають йодоформну пробу?','З групою CH₃–C(=O)–: ацетон, ацетальдегід.','Which compounds give the iodoform test?','Those with CH₃–C(=O)–: acetone, acetaldehyde.']]},
lip:{
 plain:['Жир — це «гліцериновий гачок» із трьома жирними хвостами. Прямі хвости щільно упаковуються (тверде сало), а цис-згини заважають (рідка олія).','A fat is a “glycerol hook” with three fatty-acid tails. Straight tails pack tightly (solid lard), while cis kinks get in the way (liquid oil).'],
 med:['Число йоду показує ненасиченість олії, число омилення — середню довжину ланцюгів. Високий рівень холестерину й транс-жирів підвищує ризик атеросклерозу; ω-3 жирні кислоти знижують тригліцериди.','The iodine value shows the unsaturation of an oil, the saponification value the average chain length. High cholesterol and trans fats raise atherosclerosis risk; ω-3 fatty acids lower triglycerides.'],
 terms:[['Тригліцерид','Естер гліцерину й трьох жирних кислот.','Triglyceride','An ester of glycerol and three fatty acids.'],['Число омилення','Мг KOH, потрібних на омилення 1 г жиру.','Saponification value','mg of KOH needed to saponify 1 g of fat.'],['Число йоду','Г I₂, що приєднується до 100 г жиру.','Iodine value','g of I₂ added to 100 g of fat.'],['Цис-ізомерія','Замісники при C=C по один бік площини.','Cis isomerism','Substituents on the same side of the C=C plane.']],
 mist:[['Рахують лише 1 моль KOH на 1 моль жиру: потрібно 3.','Using 1 mol KOH per mol of fat: it takes 3.'],['Плутають число йоду (на 100 г жиру) з числом омилення (на 1 г).','Mixing up the iodine value (per 100 g) with the saponification value (per 1 g).']],
 ex:[{q:['Знайдіть число йоду тріолеїну (M = 885,4), що містить 3 залишки олеїнової кислоти (по 1 C=C).','Find the iodine value of triolein (M = 885.4) with 3 oleic acid residues (1 C=C each).'],
  st:[[['n(C=C) = 3, бо 3 залишки по 1','n(C=C) = 3, since 3 residues with 1 each'],['Кожен C=C приєднує одну молекулу I₂.','Each C=C adds one I₂ molecule.']],[['m(I₂) на 1 моль жиру = 3 · 253,8 = 761,4 г','m(I₂) per mole of fat = 3 · 253.8 = 761.4 g'],['Масу I₂ на 1 моль жиру беремо за кількістю подвійних зв’язків.','The I₂ mass per mole of fat follows from the number of double bonds.']],[['Число йоду = 761,4 · 100 / 885,4 ≈ 86','Iodine value = 761.4 · 100 / 885.4 ≈ 86'],['Перераховуємо на 100 г жиру.','Convert to 100 g of fat.']]],
  a:['Відповідь: ≈ 86 г I₂ / 100 г.','Answer: ≈ 86 g I₂ / 100 g.']}],
 chk:[['Чому олії рідкі?','Цис-C=C «згинають» ланцюги, їх важче упакувати.','Why are oils liquid?','Cis C=C bonds kink the chains, which pack poorly.'],['Скільки NaOH на 1 моль жиру при омиленні?','3 моль.','How much NaOH per mole of fat in saponification?','3 mol.']]}
});

const NAM={uk:['мет','ет','проп','бут','пент','гекс','гепт','окт','нон','дек'],en:['meth','eth','prop','but','pent','hex','hept','oct','non','dec']};
Object.assign(G,{
org:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),n=U.pick(r,[5,6,7,8,9,10,12,16]),M=12.011*n+1.008*(2*n+2);
 return{q:L==='uk'?`Знайдіть молярну масу алкану C<sub>${n}</sub>H<sub>${2*n+2}</sub> (Ar(C) = 12,011; Ar(H) = 1,008).`:`Find the molar mass of the alkane C<sub>${n}</sub>H<sub>${2*n+2}</sub> (Ar(C) = 12.011; Ar(H) = 1.008).`,
 ans:M,unit:L==='uk'?'г/моль':'g/mol',rel:.005,d:2,steps:[`M = ${n}·12${L==='uk'?',':'.'}011 + ${2*n+2}·1${L==='uk'?',':'.'}008`,`M = ${f(M,2)}`],
 hints:L==='uk'?['Помножте число атомів на атомні маси й додайте.']:['Multiply atom counts by atomic masses and add.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),F=U.pick(r,[[6,6,'бензен','benzene'],[8,10,'етилбензен','ethylbenzene'],[4,6,'бутин','butyne'],[10,8,'нафталін','naphthalene'],[7,8,'толуен','toluene'],[3,6,'пропен','propene'],[6,12,'циклогексан','cyclohexane']]),d=(2*F[0]+2-F[1])/2;
 return{q:L==='uk'?`Розрахуйте ненасиченість (число подвійних зв’язків і кілець) для ${F[2]}, C<sub>${F[0]}</sub>H<sub>${F[1]}</sub>.`:`Calculate the degree of unsaturation (double bonds plus rings) for ${F[3]}, C<sub>${F[0]}</sub>H<sub>${F[1]}</sub>.`,
 ans:d,unit:'',abs:.01,d:0,steps:[`DBE = (2·${F[0]} + 2 − ${F[1]}) / 2`,`DBE = ${f(d,0)}`],
 hints:L==='uk'?['DBE = (2C + 2 − H) / 2.']:['DBE = (2C + 2 − H) / 2.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),n=U.pick(r,[2,3,4,6,10]),w=12.011*n/(12.011*n+1.008*(2*n+2))*100;
 return{q:L==='uk'?`Знайдіть масову частку вуглецю (%) в алкані C<sub>${n}</sub>H<sub>${2*n+2}</sub>.`:`Find the mass fraction of carbon (%) in the alkane C<sub>${n}</sub>H<sub>${2*n+2}</sub>.`,
 ans:w,unit:'%',rel:.01,d:1,steps:[`M = ${f(12.011*n+1.008*(2*n+2),2)}`,`w(C) = ${f(12.011*n,2)} / ${f(12.011*n+1.008*(2*n+2),2)} = ${f(w,1)} %`],
 hints:L==='uk'?['Спершу M, потім маса C / M · 100 %.']:['First M, then mass of C / M · 100 %.']}}],
alc:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),A=U.pick(r,[20,30,40,50]),m=U.pick(r,[60,70,80,90]),rr=U.pick(r,[0.7,0.6]),C=A/(rr*m);
 return{q:L==='uk'?`Людина масою ${f(m,0)} кг (r = ${f(rr,1)}) випила ${f(A,0)} г чистого етанолу. Яка концентрація алкоголю в крові за Відмарком?`:`A person of ${f(m,0)} kg (r = ${f(rr,1)}) drank ${f(A,0)} g of pure ethanol. What is the blood alcohol concentration by Widmark?`,
 ans:C,unit:L==='uk'?'г/л':'g/L',rel:.02,d:2,steps:[`C = A / (r·m) = ${f(A,0)} / (${f(rr,1)}·${f(m,0)})`,`C = ${f(C,2)}`],
 hints:L==='uk'?['C = A / (r · m).','m у кілограмах.']:['C = A / (r · m).','m in kilograms.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),V=U.pick(r,[50,100,150,200]),p=U.pick(r,[40,12,5]),A=V*p/100*0.789;
 return{q:L==='uk'?`Скільки грамів чистого етанолу в ${f(V,0)} мл напою міцністю ${f(p,0)} % (за об’ємом)? ρ(етанолу) = 0,789 г/мл.`:`How many grams of pure ethanol are in ${f(V,0)} mL of a ${f(p,0)} % (by volume) drink? ρ(ethanol) = 0.789 g/mL.`,
 ans:A,unit:L==='uk'?'г':'g',rel:.02,d:1,steps:L==='uk'?[`V(етанолу) = ${f(V,0)}·${f(p/100,2)} = ${f(V*p/100,1)} мл`,`m = ${f(V*p/100,1)}·0,789 = ${f(A,1)} г`]:[`V(ethanol) = ${f(V,0)}·${f(p/100,2)} = ${f(V*p/100,1)} mL`,`m = ${f(V*p/100,1)}·0.789 = ${f(A,1)} g`],
 hints:L==='uk'?['Об’єм етанолу = об’єм напою × частка.','Масу знайдіть через густину.']:['Ethanol volume = drink volume × fraction.','Find the mass with the density.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[0.45,0.6,0.9,1.2,1.5]),t=C/0.15;
 return{q:L==='uk'?`Концентрація алкоголю в крові ${f(C,2)} г/л. Етанол виводиться зі сталою швидкістю 0,15 г/л за годину (нульовий порядок). Через скільки годин кров стане «чистою»?`:`Blood alcohol is ${f(C,2)} g/L. Ethanol is cleared at a constant 0.15 g/L per hour (zero order). After how many hours is the blood clear?`,
 ans:t,unit:L==='uk'?'год':'h',rel:.02,d:1,steps:[`t = C / β = ${f(C,2)} / 0${L==='uk'?',':'.'}15`,`t = ${f(t,1)}`],
 hints:L==='uk'?['Нульовий порядок: C = C₀ − βt.','Час — C₀ / β.']:['Zero order: C = C₀ − βt.','The time is C₀ / β.']}}],
carb:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),S=U.pick(r,[['ацетальдегід','acetaldehyde',44.05],['пропаналь','propanal',58.08]]),m=U.pick(r,[1,2,5,10]),ans=m/S[2]*2*107.87;
 return{q:L==='uk'?`Скільки грамів срібла дасть реакція срібного дзеркала з ${f(m,0)} г речовини «${S[0]}» (M = ${f(S[2],2)})? RCHO дає 2Ag. Ar(Ag) = 107,87.`:`How many grams of silver does the silver mirror reaction give from ${f(m,0)} g of ${S[1]} (M = ${f(S[2],2)})? RCHO gives 2Ag. Ar(Ag) = 107.87.`,
 ans,unit:L==='uk'?'г':'g',rel:.02,d:2,steps:L==='uk'?[`n(RCHO) = ${f(m,0)} / ${f(S[2],2)} = ${f(m/S[2],4)} моль`,`n(Ag) = 2n = ${f(2*m/S[2],4)} моль; m = ${f(ans,2)} г`]:[`n(RCHO) = ${f(m,0)} / ${f(S[2],2)} = ${f(m/S[2],4)} mol`,`n(Ag) = 2n = ${f(2*m/S[2],4)} mol; m = ${f(ans,2)} g`],
 hints:L==='uk'?['Спершу n = m / M.','Срібла вдвічі більше за кількістю.']:['First n = m / M.','There is twice as much silver by moles.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),V=U.pick(r,[10,25,50,100]),m=V*1.09*0.37;
 return{q:L==='uk'?`Формалін — 37 % розчин HCHO (ρ = 1,09 г/мл). Скільки грамів формальдегіду в ${f(V,0)} мл формаліну?`:`Formalin is a 37 % solution of HCHO (ρ = 1.09 g/mL). How many grams of formaldehyde are in ${f(V,0)} mL of formalin?`,
 ans:m,unit:L==='uk'?'г':'g',rel:.02,d:1,steps:L==='uk'?[`m(розчину) = ${f(V,0)}·1,09 = ${f(V*1.09,1)} г`,`m(HCHO) = ${f(V*1.09,1)}·0,37 = ${f(m,1)} г`]:[`m(solution) = ${f(V,0)}·1.09 = ${f(V*1.09,1)} g`,`m(HCHO) = ${f(V*1.09,1)}·0.37 = ${f(m,1)} g`],
 hints:L==='uk'?['Масу розчину знайдіть через густину.','Потім помножте на 0,37.']:['Find the solution mass with the density.','Then multiply by 0.37.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),c=U.pick(r,[1.5,3,5,8]),ans=c*104.1/10;
 return{q:L==='uk'?`Концентрація β-гідроксибутирату в крові ${f(c,1)} ммоль/л (M = 104,1). Виразіть у мг/дл.`:`Blood β-hydroxybutyrate is ${f(c,1)} mmol/L (M = 104.1). Express it in mg/dL.`,
 ans,unit:L==='uk'?'мг/дл':'mg/dL',rel:.02,d:1,steps:L==='uk'?[`${f(c,1)}·104,1 = ${f(c*104.1,1)} мг/л`,`÷ 10 = ${f(ans,1)} мг/дл`]:[`${f(c,1)}·104.1 = ${f(c*104.1,1)} mg/L`,`÷ 10 = ${f(ans,1)} mg/dL`],
 hints:L==='uk'?['ммоль/л · г/моль = мг/л.','1 л = 10 дл.']:['mmol/L · g/mol = mg/L.','1 L = 10 dL.']}}],
lip:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),F=U.pick(r,[['тріолеїн','triolein',885.43,3],['трилінолеїн','trilinolein',879.38,6],['триліноленоїн','trilinolenin',873.33,9]]),ans=F[3]*253.81*100/F[2];
 return{q:L==='uk'?`Знайдіть число йоду жиру ${F[0]} (M = ${f(F[2],2)}), що має ${F[3]} подвійних зв’язків C=C у молекулі. M(I₂) = 253,81.`:`Find the iodine value of ${F[1]} (M = ${f(F[2],2)}) with ${F[3]} C=C double bonds per molecule. M(I₂) = 253.81.`,
 ans,unit:L==='uk'?'г I₂ / 100 г':'g I₂ / 100 g',rel:.02,d:1,steps:[`${F[3]} · 253${L==='uk'?',':'.'}81 · 100 / ${f(F[2],2)}`,`= ${f(ans,1)}`],
 hints:L==='uk'?['Кожен C=C приєднує 1 молекулу I₂.','Число йоду = n(C=C)·M(I₂)·100 / M(жиру).']:['Each C=C adds one I₂.','Iodine value = n(C=C)·M(I₂)·100 / M(fat).']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),F=U.pick(r,[['трипальмітин','tripalmitin',807.32],['тріолеїн','triolein',885.43],['тристеарин','tristearin',891.48]]),ans=3*56.11*1000/F[2];
 return{q:L==='uk'?`Розрахуйте число омилення ${F[0]}у (M = ${f(F[2],2)}), якщо на 1 моль жиру йде 3 моль KOH (M(KOH) = 56,11). Відповідь у мг KOH на 1 г жиру.`:`Calculate the saponification value of ${F[1]} (M = ${f(F[2],2)}) if 3 mol of KOH are used per mole of fat (M(KOH) = 56.11). Give mg KOH per 1 g of fat.`,
 ans,unit:L==='uk'?'мг/г':'mg/g',rel:.02,d:1,steps:[`3 · 56${L==='uk'?',':'.'}11 · 1000 / ${f(F[2],2)}`,`= ${f(ans,1)}`],
 hints:L==='uk'?['Маса KOH на 1 моль жиру: 3·56,11 г.','Перерахуйте на 1 г жиру й переведіть у мг.']:['Mass of KOH per mole of fat: 3·56.11 g.','Convert to 1 g of fat and to mg.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),m=U.pick(r,[100,200,442.7,500]),ans=m/885.43*3*40;
 return{q:L==='uk'?`Скільки грамів NaOH потрібно для повного омилення ${f(m,0)} г тріолеїну (M = 885,43)? M(NaOH) = 40.`:`How many grams of NaOH are needed to saponify ${f(m,0)} g of triolein (M = 885.43) completely? M(NaOH) = 40.`,
 ans,unit:L==='uk'?'г':'g',rel:.02,d:1,steps:L==='uk'?[`n(жиру) = ${f(m,0)} / 885,43 = ${f(m/885.43,4)} моль`,`n(NaOH) = 3n = ${f(3*m/885.43,4)} моль; m = ${f(ans,1)} г`]:[`n(fat) = ${f(m,0)} / 885.43 = ${f(m/885.43,4)} mol`,`n(NaOH) = 3n = ${f(3*m/885.43,4)} mol; m = ${f(ans,1)} g`],
 hints:L==='uk'?['На 1 моль жиру — 3 моль NaOH.']:['3 mol of NaOH per mole of fat.']}}]
});

/* ---------- візуалізації ---------- */
VZ.org={
 init:()=>({c:0,n:4}),
 ctl:(vs,L,f,T)=>[{k:'c',type:'select',label:T('Клас','Class'),opts:[[0,T('алкан','alkane')],[1,T('алкен','alkene')],[2,T('алкін','alkyne')],[3,T('арен (бензен)','arene (benzene)')]]},{k:'n',label:T('Число атомів C (n)','Number of carbons (n)'),min:1,max:10,step:1,fmt:v=>f(v,0)}],
 draw(vs,L,f,T){
  let c=vs.c,n=vs.n;if(c>0&&c<3&&n<2)n=2;
  const pf=T(NAM.uk[n-1],NAM.en[n-1]);let name,fm,H,hyb,rx;
  if(c===3){n=6;name=T('бензен','benzene');fm='C₆H₆';H=6;hyb='sp²';rx=T('електрофільне заміщення (HNO₃/H₂SO₄, Br₂/FeBr₃)','electrophilic substitution (HNO₃/H₂SO₄, Br₂/FeBr₃)')}
  else if(c===0){H=2*n+2;name=pf+T('ан','ane');fm='C'+(n>1?sb(n):'')+'H'+sb(H);hyb='sp³';rx=T('радикальне заміщення (Cl₂, hν)','radical substitution (Cl₂, hν)')}
  else if(c===1){H=2*n;name=n<=3?(n===2?T('етен','ethene'):T('пропен','propene')):pf+T('-1-ен','-1-ene');fm='C'+sb(n)+'H'+sb(H);hyb='sp²';rx=T('електрофільне приєднання (HBr, Br₂, H₂O)','electrophilic addition (HBr, Br₂, H₂O)')}
  else{H=2*n-2;name=n===2?T('етин','ethyne'):n===3?T('пропін','propyne'):pf+T('-1-ін','-1-yne');fm='C'+sb(n)+'H'+sb(H);hyb='sp';rx=T('приєднання (двічі), кислотність ≡C–H','addition (twice), acidic ≡C–H')}
  const M=12.011*n+1.008*H;let g='';
  if(c===3){const P=polyPts(6,62,320,140,90),m={A:P,B:[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1]]};g=drawMol(m,0,0,1)+`<circle cx="320" cy="140" r="38" fill="none" stroke="#101820" stroke-width="3.5"/>`}
  else if(n===1)g=`<text x="320" y="160" text-anchor="middle" font-size="60" font-weight="800">CH₄</text>`;
  else{const sp={n,ord:c===1?{0:2}:c===2?{0:3}:{}},m=zig(sp);g=placeMol(m,320,130,560,170,2.6,c?[0]:[])}
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Скелетна формула','Skeletal formula')}">${g}<text x="320" y="262" text-anchor="middle" font-size="26" font-weight="800">${name}</text><text x="320" y="282" text-anchor="middle" font-size="13" font-weight="600" fill="#5B665F">${T('кожна вершина — атом C, атоми H не показані','each vertex is a C atom, H atoms are not shown')}</text></svg>`;
  return{svg,read:[[T('Формула','Formula'),fm],[T('M, г/моль','M, g/mol'),f(M,2)],[T('Гібридизація C','C hybridisation'),hyb],[T('DBE','DBE'),f((2*n+2-H)/2,0)],[T('Типова реакція','Typical reaction'),rx]],legend:[['#FFE600',T('кратний зв’язок (π)','multiple bond (π)')]]};
 }};

const ALCS=[
 {n:['метанол','methanol'],sp:{n:2,lab:{1:'OH'}},cl:['первинний','primary'],pr:['формальдегід','formaldehyde'],ps:{n:1,br:[[0,'O',2]]},nx:['→ мурашина кислота: сліпота, ацидоз','→ formic acid: blindness, acidosis'],tox:['дуже токсичний','very toxic']},
 {n:['етанол','ethanol'],sp:{n:3,lab:{2:'OH'}},cl:['первинний','primary'],pr:['ацетальдегід','acetaldehyde'],ps:{n:2,br:[[1,'O',2]]},nx:['→ оцтова кислота (ацетат)','→ acetic acid (acetate)'],tox:['залежить від дози','dose-dependent']},
 {n:['пропан-1-ол','propan-1-ol'],sp:{n:4,lab:{3:'OH'}},cl:['первинний','primary'],pr:['пропаналь','propanal'],ps:{n:3,br:[[2,'O',2]]},nx:['→ пропанова кислота','→ propanoic acid'],tox:['помірно токсичний','moderately toxic']},
 {n:['пропан-2-ол','propan-2-ol'],sp:{n:3,br:[[1,'OH',1]]},cl:['вторинний','secondary'],pr:['ацетон (кетон)','acetone (a ketone)'],ps:{n:3,br:[[1,'O',2]]},nx:['кетон далі не окиснюється','the ketone is not oxidised further'],tox:['антисептик (ізопропанол)','antiseptic (isopropanol)']},
 {n:['2-метилпропан-2-ол','2-methylpropan-2-ol'],sp:{n:3,br:[[1,'OH',1],[1,'',1,1]]},cl:['третинний','tertiary'],pr:null,nx:['немає H при C–OH: не окиснюється','no H on the C–OH carbon: not oxidised'],tox:['—','—']},
 {n:['гліцерин','glycerol'],sp:{n:3,lab:{0:'OH',2:'OH'},br:[[1,'OH',1]]},cl:['триол (3 OH)','triol (3 OH)'],pr:null,nx:['+ Cu(OH)₂ → яскраво-синій розчин','+ Cu(OH)₂ → bright blue solution'],tox:['нетоксичний','non-toxic']}
];
VZ.alc={
 init:()=>({a:1,dr:4,m:70,t:2}),
 ctl:(vs,L,f,T)=>[{k:'a',type:'select',label:T('Спирт','Alcohol'),opts:ALCS.map((q,i)=>[i,T(q.n[0],q.n[1])])},{k:'dr',label:T('Етанол: випито порцій (по 10 г)','Ethanol: drinks (10 g each)'),min:0,max:8,step:1,fmt:v=>f(v,0)},{k:'m',label:T('Маса тіла, кг','Body mass, kg'),min:50,max:110,step:5,fmt:v=>f(v,0)},{k:'t',label:T('Минуло годин','Hours since drinking'),min:0,max:10,step:0.5,fmt:v=>f(v,1)}],
 draw(vs,L,f,T){
  const a=ALCS[vs.a],A=vs.dr*10,C0=A/(0.7*vs.m),C=Math.max(0,C0-0.15*vs.t),tz=C0/0.15;
  const m1=zig(a.sp),left=placeMol(m1,150,115,230,150,1.3);
  let right;
  if(a.ps){right=placeMol(zig(a.ps),490,115,230,150,1.3)}
  else right=`<text x="490" y="105" text-anchor="middle" font-size="16" font-weight="800">${a.pr===null&&vs.a===5?T('«клешня» OH–OH–OH','“claw” OH–OH–OH'):T('реакції немає','no reaction')}</text>`;
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Окиснення спирту','Alcohol oxidation')}">${left}<path d="M262 115h110m-14 -12l14 12-14 12" fill="none" stroke="#101820" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="317" y="98" text-anchor="middle" font-size="14" font-weight="800">${T('АДГ, [O]','ADH, [O]')}</text>${right}<text x="150" y="205" text-anchor="middle" font-size="16" font-weight="800">${T(a.n[0],a.n[1])}</text><text x="490" y="205" text-anchor="middle" font-size="16" font-weight="800">${a.pr?T(a.pr[0],a.pr[1]):'—'}</text><text x="320" y="240" text-anchor="middle" font-size="14" font-weight="700" fill="#5B665F">${T(a.nx[0],a.nx[1])}</text><text x="320" y="270" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">${T(a.cl[0],a.cl[1])} · ${T(a.tox[0],a.tox[1])}</text></svg>`;
  return{svg,read:[[T('Тип','Type'),T(a.cl[0],a.cl[1])],[T('Алкоголь (Відмарк)','Blood alcohol (Widmark)'),f(C0,2)+' '+T('г/л','g/L')],[T('Зараз у крові','Now in blood'),f(C,2)+' '+T('г/л','g/L')],[T('Чисто через','Clear after'),f(Math.max(0,tz-vs.t),1)+' '+T('год','h')]],legend:[['#C62828','O'],['#101820','C']]};
 }};

const CARB=[
 {n:['формальдегід','formaldehyde'],sp:{n:1,br:[[0,'O',2]]},al:1,io:0,red:{n:2,lab:{1:'OH'},nm:['метанол','methanol']}},
 {n:['ацетальдегід','acetaldehyde'],sp:{n:2,br:[[1,'O',2]]},al:1,io:1,red:{n:3,lab:{2:'OH'},nm:['етанол','ethanol']}},
 {n:['пропаналь','propanal'],sp:{n:3,br:[[2,'O',2]]},al:1,io:0,red:{n:4,lab:{3:'OH'},nm:['пропан-1-ол','propan-1-ol']}},
 {n:['ацетон','acetone'],sp:{n:3,br:[[1,'O',2]]},al:0,io:1,red:{n:3,br:[[1,'OH',1]],nm:['пропан-2-ол','propan-2-ol']}},
 {n:['бутанон','butanone'],sp:{n:4,br:[[1,'O',2]]},al:0,io:1,red:{n:4,br:[[1,'OH',1]],nm:['бутан-2-ол','butan-2-ol']}}
];
function tube(cx,cy,fill,ppt,mirror,lab,T){
  const path='M-30 0V120Q-30 152 0 152Q30 152 30 120V0';
  let s=`<g transform="translate(${cx} ${cy})"><clipPath id="tb"><path d="${path}Z"/></clipPath><rect x="-30" y="30" width="60" height="130" fill="${fill}" clip-path="url(#tb)"/>`;
  if(ppt)for(let i=0;i<26;i++){const x=-22+(i*17%44),y=118+(i*29%32);s+=`<circle cx="${x}" cy="${y}" r="4" fill="${ppt}" stroke="#101820" stroke-width="1.5" clip-path="url(#tb)"/>`}
  if(mirror)s+=`<path d="${path}" fill="none" stroke="#A9B4BC" stroke-width="9" clip-path="url(#tb)"/><path d="${path}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".9" transform="translate(-3 0)" clip-path="url(#tb)"/>`;
  s+=`<path d="${path}" fill="none" stroke="#101820" stroke-width="4.5" stroke-linecap="round"/><line x1="-36" y1="0" x2="36" y2="0" stroke="#101820" stroke-width="4.5" stroke-linecap="round"/><text y="182" text-anchor="middle" font-size="14" font-weight="800">${lab}</text></g>`;
  return s;
}
VZ.carb={
 init:()=>({c:1,t:0}),
 ctl:(vs,L,f,T)=>[{k:'c',type:'select',label:T('Сполука','Compound'),opts:CARB.map((q,i)=>[i,T(q.n[0],q.n[1])])},{k:'t',type:'select',label:T('Реактив','Reagent'),opts:[[0,T('Толленса (срібне дзеркало)','Tollens (silver mirror)')],[1,T('Фелінга (Cu(OH)₂)','Fehling (Cu(OH)₂)')],[2,T('I₂ / NaOH (йодоформ)','I₂ / NaOH (iodoform)')],[3,T('NaBH₄ (відновлення)','NaBH₄ (reduction)')]]}],
 draw(vs,L,f,T){
  const q=CARB[vs.c],left=placeMol(zig(q.sp),130,115,200,140,1.3);let right='',res='';
  if(vs.t===3){right=placeMol(zig(q.red),520,115,200,140,1.3)+`<text x="520" y="205" text-anchor="middle" font-size="16" font-weight="800">${T(q.red.nm[0],q.red.nm[1])}</text>`;res=T(q.al?'альдегід → первинний спирт':'кетон → вторинний спирт',q.al?'aldehyde → primary alcohol':'ketone → secondary alcohol')}
  else if(vs.t===0){const ok=q.al;right=tube(520,40,'#EAF6FF',null,ok,ok?T('срібне дзеркало','silver mirror'):T('без змін','no change'),T);res=ok?T('Є альдегідна група: Ag⁺ → Ag↓','Aldehyde present: Ag⁺ → Ag↓'):T('Кетон: не окиснюється','Ketone: not oxidised')}
  else if(vs.t===1){const ok=q.al;right=tube(520,40,ok?'#C8553D':'#2E6BFF',ok?'#B5382A':null,false,ok?T('Cu₂O цегляно-червоний','Cu₂O brick red'):T('синій: без змін','blue: no change'),T);res=ok?T('Альдегід: Cu²⁺ → Cu₂O↓','Aldehyde: Cu²⁺ → Cu₂O↓'):T('Кетон: реакції немає','Ketone: no reaction')}
  else{const ok=q.io;right=tube(520,40,ok?'#FFF3A8':'#C98B2B',ok?'#FFE600':null,false,ok?T('жовтий CHI₃↓','yellow CHI₃↓'):T('без осаду','no precipitate'),T);res=ok?T('Є група CH₃–C(=O)–','Has the CH₃–C(=O)– group'):T('Немає CH₃–C(=O)–','No CH₃–C(=O)– group')}
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Якісна реакція карбонільної сполуки','Qualitative test of a carbonyl compound')}">${left}<text x="130" y="205" text-anchor="middle" font-size="16" font-weight="800">${T(q.n[0],q.n[1])}</text><path d="M240 115h130m-14 -12l14 12-14 12" fill="none" stroke="#101820" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="305" y="98" text-anchor="middle" font-size="13" font-weight="800">${vs.t===0?'[Ag(NH₃)₂]OH':vs.t===1?'Cu(OH)₂':vs.t===2?'I₂ / NaOH':'NaBH₄'}</text>${right}<text x="320" y="272" text-anchor="middle" font-size="15" font-weight="700" fill="#5B665F">${res}</text></svg>`;
  return{svg,read:[[T('Клас','Class'),q.al?T('альдегід','aldehyde'):T('кетон','ketone')],[T('Дає Ag-дзеркало','Silver mirror'),q.al?T('так','yes'):T('ні','no')],[T('Дає йодоформ','Iodoform'),q.io?T('так','yes'):T('ні','no')],[T('Продукт відновлення','Reduction product'),T(q.red.nm[0],q.red.nm[1])]],legend:[['#C62828','O']]};
 }};

const FAS=[
 {n:['пальмітинова C16:0','palmitic C16:0'],c:16,db:[],M:256.43,mp:63},
 {n:['стеаринова C18:0','stearic C18:0'],c:18,db:[],M:284.48,mp:70},
 {n:['олеїнова C18:1','oleic C18:1'],c:18,db:[8],M:282.46,mp:13},
 {n:['лінолева C18:2','linoleic C18:2'],c:18,db:[8,11],M:280.45,mp:-5},
 {n:['ліноленова C18:3','linolenic C18:3'],c:18,db:[8,11,14],M:278.43,mp:-11}
];
VZ.lip={
 init:()=>({a:2}),
 ctl:(vs,L,f,T)=>[{k:'a',type:'select',label:T('Жирна кислота','Fatty acid'),opts:FAS.map((q,i)=>[i,T(q.n[0],q.n[1])])}],
 draw(vs,L,f,T){
  const q=FAS[vs.a],ord={};q.db.forEach(b=>ord[b]=2);
  const m=zig({n:q.c,lab:{0:'HOOC'},ord,cis:q.db,L:30}),svgm=placeMol(m,320,130,590,150,1.5,q.db);
  const nd=q.db.length,Mtg=3*q.M+92.09-3*18.015,IN=nd*253.81*100/q.M,SN=3*56.11*1000/Mtg;
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Скелетна формула жирної кислоти','Skeletal formula of a fatty acid')}">${svgm}<text x="320" y="252" text-anchor="middle" font-size="24" font-weight="800">${T(q.n[0],q.n[1])}</text><text x="320" y="276" text-anchor="middle" font-size="13" font-weight="600" fill="#5B665F">${nd?T('жовте коло — цис-C=C: ланцюг згинається','yellow circle — cis C=C: the chain bends'):T('прямий зигзаг: щільна упаковка','straight zigzag: tight packing')}</text></svg>`;
  return{svg,read:[[T('M кислоти','Acid M'),f(q.M,2)],[T('C=C','C=C'),nd],[T('Температура плавлення','Melting point'),f(q.mp,0)+' °C'],[T('Стан при 25 °C','State at 25 °C'),q.mp>25?T('твердий','solid'):T('рідкий','liquid')],[T('Число йоду (кислота)','Iodine value (acid)'),f(IN,1)],[T('Число омилення (жир із 3 таких)','Saponification value (fat of 3 such)'),f(SN,1)]],legend:[['#FFE600','C=C (cis)']]};
 }};
