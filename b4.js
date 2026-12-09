'use strict';
/* b4: Т17 вуглеводи, Т18 амінокислоти й білки, Т19 гетероцикли, Т20 нуклеїнові кислоти */
TOPICS.push(
{id:'sac',
 uk:{t:'Моно- та полісахариди',s:'Глюкоза, аномери, глікозидний зв’язок, крохмаль',
  th:['<p><b>Моносахариди</b> — поліоксикарбонільні сполуки: <b>альдози</b> (глюкоза, галактоза, рибоза) і <b>кетози</b> (фруктоза). Кількість стереоізомерів 2<sup>n</sup>, де n — число хіральних центрів: D-глюкоза має n = 4, тож 16 ізомерів.</p>',
  '<p>У розчині глюкоза замикається в <b>піранозне кільце</b> (напівацеталь). Новий центр C1 дає два <b>аномери</b>: α (OH при C1 вниз у проєкції Хеворса) і β (вгору). Вони взаємно перетворюються — <b>мутаротація</b>; рівновага ≈ 36 % α і 64 % β, питоме обертання змінюється від +112° до +52,7°.</p>',
  '<ul><li><b>Дисахариди</b>: мальтоза (α-1,4, відновний), лактоза (β-1,4 Gal–Glc, відновний), сахароза (α-1,β-2, <b>невідновний</b>).</li><li><b>Полісахариди</b>: крохмаль (амілоза α-1,4 + амілопектин з α-1,6 розгалуженням), глікоген (розгалужений частіше), целюлоза (β-1,4, не перетравлюється людиною).</li><li>Глюкоза крові натще: 3,9–5,5 ммоль/л; 1 ммоль/л ≈ 18 мг/дл.</li></ul>'],
  mn:'«α вниз, β вгору»: у D-глюкопіранозі OH при C1 у α-формі дивиться вниз, у β-формі — вгору.'},
 en:{t:'Mono- and polysaccharides',s:'Glucose, anomers, glycosidic bond, starch',
  th:['<p><b>Monosaccharides</b> are polyhydroxy carbonyl compounds: <b>aldoses</b> (glucose, galactose, ribose) and <b>ketoses</b> (fructose). The number of stereoisomers is 2<sup>n</sup>, where n is the number of chiral centres: D-glucose has n = 4, so 16 isomers.</p>',
  '<p>In solution glucose closes into a <b>pyranose ring</b> (a hemiacetal). The new centre C1 gives two <b>anomers</b>: α (OH on C1 down in the Haworth projection) and β (up). They interconvert — <b>mutarotation</b>; equilibrium ≈ 36 % α and 64 % β, and the specific rotation changes from +112° to +52.7°.</p>',
  '<ul><li><b>Disaccharides</b>: maltose (α-1,4, reducing), lactose (β-1,4 Gal–Glc, reducing), sucrose (α-1,β-2, <b>non-reducing</b>).</li><li><b>Polysaccharides</b>: starch (amylose α-1,4 + amylopectin with α-1,6 branching), glycogen (branched more often), cellulose (β-1,4, indigestible for humans).</li><li>Fasting blood glucose: 3.9–5.5 mmol/L; 1 mmol/L ≈ 18 mg/dL.</li></ul>'],
  mn:'“α down, β up”: in D-glucopyranose the OH on C1 points down in the α form and up in the β form.'}},
{id:'aa',
 uk:{t:'Амінокислоти, пептиди, білки',s:'Цвіттер-іон, pI, пептидний зв’язок',
  th:['<p><b>α-Амінокислоти</b> мають групи –NH<sub>2</sub> і –COOH при одному вуглеці. У воді вони існують як <b>цвіттер-іони</b> H<sub>3</sub>N<sup>+</sup>–CHR–COO<sup>−</sup> і є амфотерними: у кислому середовищі набувають заряду «+», у лужному «−».</p>',
  '<p><b>Ізоелектрична точка pI</b> — pH, при якому сумарний заряд дорівнює нулю. Для нейтральної амінокислоти й для кислої/основної (з іонізованою групою R):</p><p class="m"><span class="hl now">pI = (pK<sub>a1</sub> + pK<sub>a2</sub>) / 2</span> <span class="muted">(беруть два pK, між якими нейтральна форма)</span></p><p>При pH &lt; pI білок рухається до катода (−), при pH &gt; pI — до анода (+).</p>',
  '<ul><li><b>Пептидний зв’язок</b> –CO–NH– планарний; маса пептиду: <span class="m"><span class="hl now">M = ΣM(aa) − (n − 1)·18,015</span></span>.</li><li>Структури білка: первинна (послідовність), вторинна (α-спіраль, β-складка), третинна, четвертинна.</li><li>Реакції: нінгідринова (синьо-фіолетова), біуретова (фіолетова, на пептидні зв’язки).</li></ul>'],
  mn:'«Нижче pI — плюс, вище pI — мінус»: pH < pI → катіон (до катода), pH > pI → аніон (до анода).'},
 en:{t:'Amino acids, peptides, proteins',s:'Zwitterion, pI, peptide bond',
  th:['<p><b>α-Amino acids</b> carry –NH<sub>2</sub> and –COOH on the same carbon. In water they exist as <b>zwitterions</b> H<sub>3</sub>N<sup>+</sup>–CHR–COO<sup>−</sup> and are amphoteric: positive in acid, negative in base.</p>',
  '<p>The <b>isoelectric point pI</b> is the pH at which the net charge is zero. For a neutral amino acid, and for acidic/basic ones (with an ionisable R group):</p><p class="m"><span class="hl now">pI = (pK<sub>a1</sub> + pK<sub>a2</sub>) / 2</span> <span class="muted">(take the two pK values around the neutral form)</span></p><p>At pH &lt; pI a protein moves to the cathode (−), at pH &gt; pI to the anode (+).</p>',
  '<ul><li>The <b>peptide bond</b> –CO–NH– is planar; peptide mass: <span class="m"><span class="hl now">M = ΣM(aa) − (n − 1)·18.015</span></span>.</li><li>Protein structure: primary (sequence), secondary (α-helix, β-sheet), tertiary, quaternary.</li><li>Tests: ninhydrin (blue-violet), biuret (violet, for peptide bonds).</li></ul>'],
  mn:'“Below pI plus, above pI minus”: pH < pI → cation (to the cathode), pH > pI → anion (to the anode).'}},
{id:'het',
 uk:{t:'Гетероциклічні сполуки',s:'Пірол, імідазол, піридин, пурин та їхня роль',
  th:['<p><b>Гетероцикли</b> містять у кільці, крім C, атоми N, O або S. Вони ароматичні, якщо кільце плоске й має <b>4n + 2 = 6</b> (або 10) π-електронів.</p>',
  '<ul><li><b>Пірол, фуран, тіофен</b>: гетероатом віддає в систему <b>неподілену пару</b> (разом 4 + 2 = 6 e⁻), тому пірол <b>не основний</b>.</li><li><b>Піридин, піримідин</b>: N має неподілену пару <b>поза кільцем</b> (вона не входить до π-системи) — це <b>основа</b> (pK<sub>a</sub>(BH<sup>+</sup>) піридину 5,2).</li><li><b>Імідазол</b> має обидва типи N: «піролоподібний» NH і «піридиноподібний» N; pK<sub>a</sub> ≈ 7,0.</li><li><b>Індол</b> (бензен + пірол) і <b>пурин</b> (піримідин + імідазол): 10 π-електронів.</li></ul>',
  '<p>Роль: пірол — гем і порфірини; імідазол — гістидин, гістамін; піридин — нікотинамід (NAD<sup>+</sup>), вітамін B<sub>6</sub>; піримідин — C, T, U; пурин — A, G, кофеїн, сечова кислота; індол — триптофан, серотонін.</p>'],
  mn:'«Пірол — пара у кільці, піридин — пара збоку»: перший не основний, другий основний.'},
 en:{t:'Heterocyclic compounds',s:'Pyrrole, imidazole, pyridine, purine and their roles',
  th:['<p><b>Heterocycles</b> contain, besides C, N, O or S atoms in the ring. They are aromatic if the ring is flat and has <b>4n + 2 = 6</b> (or 10) π electrons.</p>',
  '<ul><li><b>Pyrrole, furan, thiophene</b>: the heteroatom donates its <b>lone pair</b> into the system (4 + 2 = 6 e⁻), so pyrrole is <b>not basic</b>.</li><li><b>Pyridine, pyrimidine</b>: N has a lone pair <b>outside the ring</b> (it is not part of the π system) — it is a <b>base</b> (pK<sub>a</sub>(BH<sup>+</sup>) of pyridine 5.2).</li><li><b>Imidazole</b> has both types of N: “pyrrole-like” NH and “pyridine-like” N; pK<sub>a</sub> ≈ 7.0.</li><li><b>Indole</b> (benzene + pyrrole) and <b>purine</b> (pyrimidine + imidazole): 10 π electrons.</li></ul>',
  '<p>Roles: pyrrole — haem and porphyrins; imidazole — histidine, histamine; pyridine — nicotinamide (NAD<sup>+</sup>), vitamin B<sub>6</sub>; pyrimidine — C, T, U; purine — A, G, caffeine, uric acid; indole — tryptophan, serotonin.</p>'],
  mn:'“Pyrrole — the pair is in the ring, pyridine — the pair is on the side”: the first is not basic, the second is.'}},
{id:'nuc',
 uk:{t:'Нуклеїнові кислоти',s:'Нуклеотиди, подвійна спіраль, Tm',
  th:['<p><b>Нуклеотид</b> = азотиста основа + пентоза + фосфат. У <b>ДНК</b> пентоза — дезоксирибоза, основи A, T, G, C; в <b>РНК</b> — рибоза, основи A, U, G, C. Нуклеотиди з’єднані <b>фосфодіестерним</b> зв’язком 3′–5′.</p>',
  '<p><b>Подвійна спіраль ДНК</b>: два антипаралельні ланцюги, A–T (2 водневі зв’язки) і G–C (3). <b>Правила Чаргаффа</b>: A = T, G = C, тому A + G = T + C.</p><p class="m"><span class="hl now">Tm = 2(A+T) + 4(G+C)</span> <span class="muted">(олігонуклеотиди, правило Воллеса)</span><br><span class="hl now">Tm = 64,9 + 41·(G+C − 16,4) / N</span> <span class="muted">(довші)</span></p>',
  '<ul><li>Крок спіралі 3,4 нм (≈ 10,5 пар основ на виток), відстань між парами 0,34 нм; середня маса пари основ ≈ 650 Да.</li><li>ДНК зберігає, РНК передає (мРНК), переносить амінокислоти (тРНК) і будує рибосоми (рРНК). Реплікація → транскрипція → трансляція.</li><li>PCR підбирає праймери за Tm; GC-багаті ділянки плавляться важче.</li></ul>'],
  mn:'«GC — три, AT — два»: G–C тримають три водневі зв’язки, A–T — два; більше GC — вищий Tm.'},
 en:{t:'Nucleic acids',s:'Nucleotides, double helix, Tm',
  th:['<p>A <b>nucleotide</b> = nitrogenous base + pentose + phosphate. In <b>DNA</b> the pentose is deoxyribose, bases A, T, G, C; in <b>RNA</b> ribose, bases A, U, G, C. Nucleotides are joined by <b>phosphodiester</b> 3′–5′ bonds.</p>',
  '<p><b>The DNA double helix</b>: two antiparallel strands, A–T (2 hydrogen bonds) and G–C (3). <b>Chargaff’s rules</b>: A = T, G = C, so A + G = T + C.</p><p class="m"><span class="hl now">Tm = 2(A+T) + 4(G+C)</span> <span class="muted">(oligonucleotides, Wallace rule)</span><br><span class="hl now">Tm = 64.9 + 41·(G+C − 16.4) / N</span> <span class="muted">(longer)</span></p>',
  '<ul><li>Helix pitch 3.4 nm (≈ 10.5 bp per turn), 0.34 nm between pairs; the average mass of a base pair ≈ 650 Da.</li><li>DNA stores, mRNA transmits, tRNA carries amino acids and rRNA builds ribosomes. Replication → transcription → translation.</li><li>PCR primers are chosen by Tm; GC-rich regions melt harder.</li></ul>'],
  mn:'“GC three, AT two”: G–C has three hydrogen bonds, A–T two; more GC means a higher Tm.'}}
);

Object.assign(X,{
sac:{
 plain:['Глюкоза в розчині постійно «перемикається» між двома дзеркальними кільцями — α і β. Крохмаль і целюлоза складаються з тієї самої глюкози, але з’єднаної по-різному: α — для їжі, β — для опори.','In solution glucose constantly “switches” between two ring forms — α and β. Starch and cellulose are made of the same glucose joined differently: α for fuel, β for structure.'],
 med:['Глюкоза крові — головний показник цукрового діабету: натще понад 7,0 ммоль/л або після їжі понад 11,1 — діагностичні межі. Лактоза не перетравлюється без лактази (непереносимість молока). Сахароза не дає «срібного дзеркала», бо в ній немає вільного напівацетального OH.','Blood glucose is the key marker of diabetes: fasting above 7.0 mmol/L or above 11.1 after a meal is diagnostic. Lactose is not digested without lactase (milk intolerance). Sucrose gives no silver mirror because it has no free hemiacetal OH.'],
 terms:[['Аномери','Ізомери, що відрізняються конфігурацією C1 (α і β).','Anomers','Isomers differing at C1 (α and β).'],['Мутаротація','Взаємоперехід аномерів, що змінює оптичне обертання.','Mutarotation','Interconversion of anomers changing the optical rotation.'],['Відновний цукор','Має вільний напівацетальний OH (глюкоза, лактоза, мальтоза).','Reducing sugar','Has a free hemiacetal OH (glucose, lactose, maltose).'],['Глікозидний зв’язок','Зв’язок C–O–C між залишками цукрів.','Glycosidic bond','A C–O–C link between sugar residues.']],
 mist:[['Вважають сахарозу відновним цукром.','Treating sucrose as a reducing sugar.'],['Забувають, що 1 ммоль/л глюкози — це 18 мг/дл, а не 1 мг/дл.','Forgetting that 1 mmol/L of glucose is 18 mg/dL, not 1.']],
 ex:[{q:['Переведіть 5,5 ммоль/л глюкози в мг/дл (M = 180,16).','Convert 5.5 mmol/L of glucose to mg/dL (M = 180.16).'],
  st:[[['5,5 ммоль/л · 180,16 = 991 мг/л','5.5 mmol/L · 180.16 = 991 mg/L'],['ммоль/л × г/моль = мг/л.','mmol/L × g/mol = mg/L.']],[['1 дл = 0,1 л, тож ділимо на 10','1 dL = 0.1 L, so divide by 10'],['У літрі десять децилітрів.','A litre has ten decilitres.']],[['991 / 10 ≈ 99 мг/дл','991 / 10 ≈ 99 mg/dL'],['Це верхня межа норми натще.','This is the upper limit of the fasting norm.']]],
  a:['Відповідь: ≈ 99 мг/дл.','Answer: ≈ 99 mg/dL.']}],
 chk:[['Скільки хіральних центрів у D-глюкози (відкрита форма)?','Чотири (C2–C5), тому 2⁴ = 16 ізомерів.','How many chiral centres does open-chain D-glucose have?','Four (C2–C5), hence 2⁴ = 16 isomers.'],['Чому целюлоза не перетравлюється?','β-1,4-зв’язки: у людини немає відповідного ферменту.','Why is cellulose indigestible?','Its β-1,4 bonds: humans lack the enzyme.']]},
aa:{
 plain:['Амінокислота — «кульки з двома руками»: одна рука кисла, інша основна. Залежно від pH вони віддають або приєднують H⁺, і заряд молекули змінюється. pI — точка, де плюс і мінус урівноважені.','An amino acid is a “bead with two hands”: one acidic, one basic. Depending on pH they give or take H⁺, and the molecule’s charge changes. pI is where plus and minus balance.'],
 med:['Електрофорез білків сироватки розділяє білки за зарядом при pH 8,6: альбумін, α₁-, α₂-, β-, γ-глобуліни — це основа лабораторної діагностики. Буферна дія білків (гемоглобін) допомагає тримати pH крові 7,4.','Serum protein electrophoresis separates proteins by charge at pH 8.6: albumin, α₁-, α₂-, β-, γ-globulins — a basis of lab diagnostics. The buffering of proteins (haemoglobin) helps hold blood pH at 7.4.'],
 terms:[['Цвіттер-іон','Молекула з «+» і «−» одночасно, сумарно нейтральна.','Zwitterion','A molecule with both “+” and “−”, neutral overall.'],['Ізоелектрична точка','pH, при якому сумарний заряд = 0.','Isoelectric point','The pH at which the net charge is 0.'],['Пептидний зв’язок','–CO–NH– між залишками амінокислот; виділяється H₂O.','Peptide bond','–CO–NH– between residues; H₂O is released.'],['Електрофорез','Рух заряджених частинок в електричному полі.','Electrophoresis','Movement of charged particles in an electric field.']],
 mist:[['Для Glu і Lys беруть pK₁ і pK₂ замість «двох сусідніх навколо нульового заряду».','Using pK₁ and pK₂ for Glu and Lys instead of the two around the zero-charge form.'],['Віднімають n молекул води замість (n − 1).','Subtracting n waters instead of (n − 1).']],
 ex:[{q:['Знайдіть pI глутамінової кислоти (pK₁ = 2,19; pKR = 4,25; pK₃ = 9,67).','Find the pI of glutamic acid (pK₁ = 2.19; pKR = 4.25; pK₃ = 9.67).'],
  st:[[['Нульовий заряд — між формою «+0» і «−1»: це між pK₁ і pKR','Net zero lies between the “+0” and “−1” forms: between pK₁ and pKR'],['Нейтральна форма існує між двома найкислотнішими групами.','The neutral form exists between the two most acidic groups.']],[['pI = (2,19 + 4,25) / 2','pI = (2.19 + 4.25) / 2'],['Середнє двох pK навколо нейтральної форми.','The mean of the two pK values around the neutral form.']],[['pI = 3,22','pI = 3.22'],['Кисла амінокислота має кислий pI.','An acidic amino acid has an acidic pI.']]],
  a:['Відповідь: pI ≈ 3,22.','Answer: pI ≈ 3.22.']}],
 chk:[['Куди рухається Lys при pH 7 (pI = 9,74)?','До катода (−): pH < pI, заряд «+».','Where does Lys move at pH 7 (pI = 9.74)?','To the cathode (−): pH < pI, charge “+”.'],['Скільки пептидних зв’язків у трипептиді?','Два.','How many peptide bonds are in a tripeptide?','Two.']]},
het:{
 plain:['Гетероцикл — кільце, де один чи кілька вуглецевих атомів замінили на N, O або S. Якщо кільце «має шість електронів на кільцевому кораблі» — воно ароматичне й дуже стабільне.','A heterocycle is a ring where one or more carbons are replaced by N, O or S. If the ring “carries six π electrons” it is aromatic and very stable.'],
 med:['Багато ліків — гетероцикли: ізоніазид (піридин), метронідазол (імідазол), фторурацил (піримідин), кофеїн (пурин). Гістамін — імідазольна похідна гістидину; антигістамінні блокують його рецептори. Сечова кислота — кінцевий продукт обміну пуринів (подагра).','Many drugs are heterocycles: isoniazid (pyridine), metronidazole (imidazole), fluorouracil (pyrimidine), caffeine (purine). Histamine is an imidazole derivative of histidine; antihistamines block its receptors. Uric acid is the end product of purine metabolism (gout).'],
 terms:[['Ароматичність','Плоске кільце з 4n+2 π-електронами.','Aromaticity','A flat ring with 4n+2 π electrons.'],['Піролоподібний азот','N–H, пара входить у π-систему: не основний.','Pyrrole-type nitrogen','N–H, the pair is in the π system: not basic.'],['Піридиноподібний азот','N з парою поза кільцем: основний.','Pyridine-type nitrogen','N with the pair outside the ring: basic.'],['Нуклеотидна основа','Піримідин (C, T, U) або пурин (A, G).','Nucleobase','Pyrimidine (C, T, U) or purine (A, G).']],
 mist:[['Вважають піроловий N основним, бо «є пара».','Thinking pyrrole N is basic because “it has a pair”.'],['Рахують пару піридинового N у π-електронах.','Counting the pyridine N lone pair among the π electrons.']],
 ex:[{q:['Яка частка імідазольного кільця гістидину (pKa 6,0) протонована при pH 7,4?','What fraction of the histidine imidazole ring (pKa 6.0) is protonated at pH 7.4?'],
  st:[[['Хендерсон–Гассельбальх: частка BH⁺ = 1 / (1 + 10^(pH − pKa))','Henderson–Hasselbalch: fraction BH⁺ = 1 / (1 + 10^(pH − pKa))'],['Основа протонується тим менше, чим вище pH над її pKa.','A base is protonated less the more the pH exceeds its pKa.']],[['pH − pKa = 7,4 − 6,0 = 1,4; 10^1,4 = 25,1','pH − pKa = 7.4 − 6.0 = 1.4; 10^1.4 = 25.1'],['Різниця в одиницях pH.','The difference in pH units.']],[['1 / 26,1 ≈ 0,038 → ≈ 3,8 %','1 / 26.1 ≈ 0.038 → ≈ 3.8 %'],['У нейтральному середовищі переважно нейтральна форма.','At neutral pH the neutral form dominates.']]],
  a:['Відповідь: ≈ 4 % протоновано.','Answer: ≈ 4 % protonated.']}],
 chk:[['Чому пірол не основний?','Пара N входить у ароматичний секстет.','Why is pyrrole not basic?','The N lone pair is part of the aromatic sextet.'],['Скільки π-електронів у пурині?','10.','How many π electrons does purine have?','10.']]},
nuc:{
 plain:['ДНК — драбина, що скручена в спіраль: перекладини — пари основ, а «сходинки» тримаються водневими зв’язками. Три зв’язки G–C міцніші за два A–T, тому GC-багата ДНК плавиться при вищій температурі.','DNA is a ladder twisted into a helix: the rungs are base pairs held by hydrogen bonds. Three G–C bonds are stronger than two A–T bonds, so GC-rich DNA melts at a higher temperature.'],
 med:['PCR (ПЛР) — «ксерокс» ДНК: праймери підбирають за Tm. За правилами Чаргаффа, знаючи частку одного нуклеотиду, знаходять решту. Мутації й ген-терапія, секвенування, тести на інфекції (COVID-19) — усе спирається на комплементарність.','PCR is a DNA “photocopier”: primers are chosen by Tm. With Chargaff’s rules, knowing one nucleotide fraction gives all others. Mutations, gene therapy, sequencing and infection tests (COVID-19) all rely on complementarity.'],
 terms:[['Комплементарність','A парується з T, G — з C.','Complementarity','A pairs with T, G with C.'],['Фосфодіестерний зв’язок','Зв’язок між 3′-OH одного й 5′-фосфатом наступного нуклеотиду.','Phosphodiester bond','The link between the 3′-OH of one nucleotide and the 5′-phosphate of the next.'],['Tm','Температура, при якій половина дуплексу розплавлена.','Tm','The temperature at which half of the duplex is melted.'],['Правила Чаргаффа','A = T, G = C у дволанцюговій ДНК.','Chargaff’s rules','A = T, G = C in double-stranded DNA.']],
 mist:[['Забувають, що GC дають 3 зв’язки, а не 2.','Forgetting that GC gives 3 bonds, not 2.'],['Використовують Tm за Воллесом для довгих ДНК.','Using the Wallace Tm for long DNA.']],
 ex:[{q:['У ДНК 22 % аденіну. Яка частка гуаніну?','DNA contains 22 % adenine. What is the guanine fraction?'],
  st:[[['A = T = 22 %','A = T = 22 %'],['За правилом Чаргаффа T дорівнює A.','By Chargaff’s rule T equals A.']],[['A + T = 44 %, отже G + C = 100 − 44 = 56 %','A + T = 44 %, so G + C = 100 − 44 = 56 %'],['Решту складають G і C.','G and C make up the rest.']],[['G = C = 56 / 2 = 28 %','G = C = 56 / 2 = 28 %'],['G дорівнює C, тож ділимо навпіл.','G equals C, so divide by two.']]],
  a:['Відповідь: G = 28 %.','Answer: G = 28 %.']}],
 chk:[['Скільки H-зв’язків у парі G–C?','Три.','How many H bonds are in a G–C pair?','Three.'],['Чому ланцюги антипаралельні?','Один іде 5′→3′, інший 3′→5′: так утворюється спіраль.','Why are the strands antiparallel?','One runs 5′→3′, the other 3′→5′, which forms the helix.']]}
});

const AAM={Gly:75.07,Ala:89.09,Ser:105.09,Val:117.15,Leu:131.17,Glu:147.13,Lys:146.19,Phe:165.19};
Object.assign(G,{
sac:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),S=U.pick(r,[['альдогексоза (напр. глюкоза)','aldohexose (e.g. glucose)',4],['кетогексоза (фруктоза)','ketohexose (fructose)',3],['альдопентоза (рибоза)','aldopentose (ribose)',3],['альдотетроза','aldotetrose',2]]),x=Math.pow(2,S[2]);
 return{q:L==='uk'?`Скільки стереоізомерів має ${S[0]}, якщо вона містить ${S[2]} хіральні центри?`:`How many stereoisomers does an ${S[1]} have if it contains ${S[2]} chiral centres?`,
 ans:x,unit:'',abs:.01,d:0,steps:[`N = 2<sup>n</sup> = 2<sup>${S[2]}</sup> = ${x}`],
 hints:L==='uk'?['N = 2ⁿ, де n — число хіральних центрів.']:['N = 2ⁿ, where n is the number of chiral centres.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),c=U.pick(r,[3.9,4.4,5.5,7.0,11.1]),a=c*180.16/10;
 return{q:L==='uk'?`Глюкоза крові ${f(c,1)} ммоль/л. Виразіть у мг/дл (M = 180,16).`:`Blood glucose is ${f(c,1)} mmol/L. Express it in mg/dL (M = 180.16).`,
 ans:a,unit:L==='uk'?'мг/дл':'mg/dL',rel:.02,d:0,steps:L==='uk'?[`${f(c,1)}·180,16 = ${f(c*180.16,0)} мг/л`,`÷ 10 = ${f(a,0)} мг/дл`]:[`${f(c,1)}·180.16 = ${f(c*180.16,0)} mg/L`,`÷ 10 = ${f(a,0)} mg/dL`],
 hints:L==='uk'?['ммоль/л · г/моль = мг/л, потім ділимо на 10.']:['mmol/L · g/mol = mg/L, then divide by 10.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),g=U.pick(r,[70,90,110,126,180,200]),m=g*10/180.16;
 return{q:L==='uk'?`Глюкоза крові ${f(g,0)} мг/дл. Виразіть у ммоль/л (M = 180,16).`:`Blood glucose is ${f(g,0)} mg/dL. Express it in mmol/L (M = 180.16).`,
 ans:m,unit:L==='uk'?'ммоль/л':'mmol/L',rel:.02,d:2,steps:L==='uk'?[`${f(g,0)} мг/дл · 10 = ${f(g*10,0)} мг/л`,`÷ 180,16 = ${f(m,2)} ммоль/л`]:[`${f(g,0)} mg/dL · 10 = ${f(g*10,0)} mg/L`,`÷ 180.16 = ${f(m,2)} mmol/L`],
 hints:L==='uk'?['Спершу мг/дл → мг/л (× 10).','Потім поділіть на M.']:['First mg/dL → mg/L (× 10).','Then divide by M.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),m=U.pick(r,[17.1,34.2,68.4,100]),a=m*2*180.16/342.30;
 return{q:L==='uk'?`Сахароза гідролізується: C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> + H<sub>2</sub>O → глюкоза + фруктоза. Яка маса суміші моносахаридів утвориться з ${f(m,1)} г сахарози (M = 342,30)?`:`Sucrose hydrolyses: C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> + H<sub>2</sub>O → glucose + fructose. What mass of monosaccharides forms from ${f(m,1)} g of sucrose (M = 342.30)?`,
 ans:a,unit:L==='uk'?'г':'g',rel:.02,d:1,steps:L==='uk'?[`n(сахарози) = ${f(m,1)} / 342,30 = ${f(m/342.3,4)} моль`,`m = 2 · ${f(m/342.3,4)} · 180,16 = ${f(a,1)} г`]:[`n(sucrose) = ${f(m,1)} / 342.30 = ${f(m/342.3,4)} mol`,`m = 2 · ${f(m/342.3,4)} · 180.16 = ${f(a,1)} g`],
 hints:L==='uk'?['З 1 моль сахарози — 2 моль моносахаридів (по M = 180,16).','Маса зростає на масу води.']:['1 mol of sucrose gives 2 mol of monosaccharides (M = 180.16 each).','The mass rises by the mass of water.']}}],
aa:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),S=U.pick(r,[['Gly',2.34,9.60],['Ala',2.34,9.69],['Val',2.32,9.62],['Ser',2.21,9.15],['Leu',2.36,9.60],['Glu',2.19,4.25],['Lys',8.95,10.53],['Asp',1.88,3.65]]),pI=(S[1]+S[2])/2,note=S[0]==='Glu'||S[0]==='Asp'?(L==='uk'?'(кисла: беремо pK₁ і pKR)':'(acidic: take pK₁ and pKR)'):S[0]==='Lys'?(L==='uk'?'(основна: беремо pKR і pK₃)':'(basic: take pKR and pK₃)'):'';
 return{q:L==='uk'?`Знайдіть pI амінокислоти ${S[0]}: два потрібні pK дорівнюють ${f(S[1],2)} і ${f(S[2],2)} ${note}.`:`Find the pI of ${S[0]}: the two relevant pK values are ${f(S[1],2)} and ${f(S[2],2)} ${note}.`,
 ans:pI,unit:'pH',abs:.03,d:2,steps:[`pI = (${f(S[1],2)} + ${f(S[2],2)}) / 2`,`pI = ${f(pI,2)}`],
 hints:L==='uk'?['pI = (pK₁ + pK₂) / 2.']:['pI = (pK₁ + pK₂) / 2.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),keys=Object.keys(AAM),n=U.pick(r,[3,4]),seq=[];for(let i=0;i<n;i++)seq.push(U.pick(r,keys));const M=seq.reduce((a,k)=>a+AAM[k],0)-(n-1)*18.015;
 return{q:L==='uk'?`Знайдіть молярну масу пептиду ${seq.join('–')} (маси амінокислот: ${[...new Set(seq)].map(k=>k+' '+f(AAM[k],2)).join('; ')}; M(H₂O) = 18,015).`:`Find the molar mass of the peptide ${seq.join('–')} (amino acid masses: ${[...new Set(seq)].map(k=>k+' '+f(AAM[k],2)).join('; ')}; M(H₂O) = 18.015).`,
 ans:M,unit:L==='uk'?'г/моль':'g/mol',rel:.005,d:2,steps:[`Σ M(aa) = ${f(seq.reduce((a,k)=>a+AAM[k],0),2)}`,`M = ${f(seq.reduce((a,k)=>a+AAM[k],0),2)} − ${n-1}·18${L==='uk'?',':'.'}015 = ${f(M,2)}`],
 hints:L==='uk'?['Додайте маси всіх амінокислот.','Відніміть (n − 1) молекул води.']:['Add the masses of all amino acids.','Subtract (n − 1) water molecules.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),pH=U.pick(r,[8,9,9.6,10,11]),p=100/(1+Math.pow(10,pH-9.6));
 return{q:L==='uk'?`Група –NH<sub>3</sub><sup>+</sup> гліцину має pK<sub>a</sub> = 9,60. Яка частка (%) груп залишається протонованою при pH = ${f(pH,1)}?`:`The –NH<sub>3</sub><sup>+</sup> group of glycine has pK<sub>a</sub> = 9.60. What percentage of the groups stays protonated at pH = ${f(pH,1)}?`,
 ans:p,unit:'%',abs:.6,d:1,steps:[`10<sup>(pH − pKa)</sup> = 10<sup>${f(pH-9.6,2)}</sup> = ${f(Math.pow(10,pH-9.6),3)}`,`${L==='uk'?'Частка':'Fraction'} = 1 / (1 + ${f(Math.pow(10,pH-9.6),3)}) = ${f(p,1)} %`],
 hints:L==='uk'?['Для катіонної кислоти BH⁺: частка = 1 / (1 + 10^(pH − pKa)).']:['For the cationic acid BH⁺: fraction = 1 / (1 + 10^(pH − pKa)).']}}],
het:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),B=U.pick(r,[['імідазолу','imidazole',7.0],['піридину','pyridine',5.2],['імідазольного кільця гістидину','the histidine imidazole ring',6.0]]),pH=U.pick(r,[4,5,6,7,7.4,8]),p=100/(1+Math.pow(10,pH-B[2]));
 return{q:L==='uk'?`pK<sub>a</sub> спряженої кислоти ${B[0]} становить ${f(B[2],1)}. Яка частка (%) протонована при pH = ${f(pH,1)}?`:`The conjugate acid of ${B[1]} has pK<sub>a</sub> = ${f(B[2],1)}. What percentage is protonated at pH = ${f(pH,1)}?`,
 ans:p,unit:'%',abs:.6,d:1,steps:[`pH − pK<sub>a</sub> = ${f(pH-B[2],2)}`,`${L==='uk'?'Частка':'Fraction'} = 1 / (1 + 10<sup>${f(pH-B[2],2)}</sup>) = ${f(p,1)} %`],
 hints:L==='uk'?['Частка протонованої форми: 1 / (1 + 10^(pH − pKa)).']:['Fraction protonated: 1 / (1 + 10^(pH − pKa)).']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),S=U.pick(r,[['аденін','adenine',135.13],['гуанін','guanine',151.13],['сечова кислота','uric acid',168.11],['кофеїн','caffeine',194.19],['нікотинамід','nicotinamide',122.12]]),m=U.pick(r,[10,50,100,250]),n=m/S[2]*1000;
 return{q:L==='uk'?`Скільки мкмоль міститься в ${f(m,0)} мг речовини «${S[0]}» (M = ${f(S[2],2)})?`:`How many µmol are in ${f(m,0)} mg of ${S[1]} (M = ${f(S[2],2)})?`,
 ans:n,unit:L==='uk'?'мкмоль':'µmol',rel:.02,d:1,steps:[`n = m / M = ${f(m,0)} мг / ${f(S[2],2)} г/моль = ${f(m/S[2],4)} ммоль`.replace('мг',L==='uk'?'мг':'mg').replace('г/моль',L==='uk'?'г/моль':'g/mol').replace('ммоль',L==='uk'?'ммоль':'mmol'),`= ${f(n,1)} ${L==='uk'?'мкмоль':'µmol'}`],
 hints:L==='uk'?['мг / (г/моль) = ммоль; ×1000 — мкмоль.']:['mg / (g/mol) = mmol; ×1000 gives µmol.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),S=U.pick(r,[['піридин','pyridine','C₅H₅N',1,79.10],['імідазол','imidazole','C₃H₄N₂',2,68.08],['піримідин','pyrimidine','C₄H₄N₂',2,80.09],['пурин','purine','C₅H₄N₄',4,120.11],['індол','indole','C₈H₇N',1,117.15]]),w=S[3]*14.007/S[4]*100;
 return{q:L==='uk'?`Знайдіть масову частку азоту (%) у ${S[0]}і ${S[2]} (M = ${f(S[4],2)}; Ar(N) = 14,007).`:`Find the mass fraction of nitrogen (%) in ${S[1]} ${S[2]} (M = ${f(S[4],2)}; Ar(N) = 14.007).`,
 ans:w,unit:'%',rel:.01,d:1,steps:[`m(N) = ${S[3]}·14${L==='uk'?',':'.'}007 = ${f(S[3]*14.007,2)}`,`w(N) = ${f(S[3]*14.007,2)} / ${f(S[4],2)} = ${f(w,1)} %`],
 hints:L==='uk'?['Скільки атомів N у формулі?','w = m(N) / M · 100 %.']:['How many N atoms are in the formula?','w = m(N) / M · 100 %.']}}],
nuc:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),A=U.pick(r,[18,20,22,26,30,32]),G_=50-A;
 return{q:L==='uk'?`У дволанцюговій ДНК ${f(A,0)} % аденіну. Яка частка гуаніну (%)?`:`Double-stranded DNA contains ${f(A,0)} % adenine. What is the guanine fraction (%)?`,
 ans:G_,unit:'%',abs:.01,d:0,steps:[`A = T = ${f(A,0)} %; A + T = ${f(2*A,0)} %`,`G + C = ${f(100-2*A,0)} %, G = ${f(G_,0)} %`],
 hints:L==='uk'?['За Чаргаффом T = A, G = C.','A + G = 50 %.']:['By Chargaff T = A, G = C.','A + G = 50 %.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),N=U.pick(r,[20,30,40,50]),gc=U.pick(r,[40,50,60,30]),nGC=N*gc/100,H=2*(N-nGC)+3*nGC;
 return{q:L==='uk'?`Фрагмент ДНК має ${f(N,0)} пар основ, ${f(gc,0)} % з яких — G–C. Скільки всього водневих зв’язків між ланцюгами?`:`A DNA fragment has ${f(N,0)} base pairs, ${f(gc,0)} % of them G–C. How many hydrogen bonds hold the strands together?`,
 ans:H,unit:'',abs:.01,d:0,steps:[`G–C: ${f(nGC,0)} пар · 3 = ${f(3*nGC,0)}; A–T: ${f(N-nGC,0)} · 2 = ${f(2*(N-nGC),0)}`.replace('пар',L==='uk'?'пар':'pairs'),`${L==='uk'?'Разом':'Total'}: ${f(H,0)}`],
 hints:L==='uk'?['G–C — 3 зв’язки, A–T — 2.']:['G–C has 3 bonds, A–T has 2.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),N=U.pick(r,[16,18,20]),k=U.pick(r,[6,8,10,12]),Tm=2*(N-k)+4*k;
 return{q:L==='uk'?`Олігонуклеотид довжиною ${f(N,0)} пар основ містить ${f(k,0)} пар G–C. Оцініть Tm за правилом Воллеса: Tm = 2(A+T) + 4(G+C).`:`An oligonucleotide of ${f(N,0)} bp contains ${f(k,0)} G–C pairs. Estimate Tm by the Wallace rule: Tm = 2(A+T) + 4(G+C).`,
 ans:Tm,unit:'°C',abs:.5,d:0,steps:[`A+T = ${f(N-k,0)}; G+C = ${f(k,0)}`,`Tm = 2·${f(N-k,0)} + 4·${f(k,0)} = ${f(Tm,0)} °C`],
 hints:L==='uk'?['Спершу A+T = N − (G+C).','Підставте в формулу Воллеса.']:['First A+T = N − (G+C).','Plug into the Wallace formula.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),N=U.pick(r,[1000,1500,3000,5000]),M=N*650/1000;
 return{q:L==='uk'?`Ген має ${f(N,0)} пар основ. Оцініть його молярну масу в кДа, якщо середня маса пари основ 650 Да.`:`A gene has ${f(N,0)} base pairs. Estimate its molar mass in kDa if the average base pair mass is 650 Da.`,
 ans:M,unit:'kDa',rel:.01,d:0,steps:[`M = ${f(N,0)} · 650 = ${f(N*650,0)} Da`,`= ${f(M,0)} kDa`],
 hints:L==='uk'?['Помножте на 650 і поділіть на 1000.']:['Multiply by 650 and divide by 1000.']}}]
});

/* ---------- візуалізації ---------- */
function haw(ox,oy,beta){
  const A=[{x:30,y:-28,l:'O'},{x:55,y:0,l:''},{x:30,y:28,l:''},{x:-30,y:28,l:''},{x:-55,y:0,l:''},{x:-30,y:-28,l:''}];
  const B=[[0,1,1],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1]];
  const sub=(i,dy,l,dx)=>{const a=A[i];A.push({x:a.x+(dx||0),y:a.y+dy,l});B.push([i,A.length-1,1])};
  sub(1,beta?-30:30,'OH',10);sub(2,30,'OH');sub(3,-30,'OH');sub(4,30,'OH');sub(5,-30,'CH₂OH');
  return drawMol({A,B},ox,oy,1)+`<line x1="${ox+30}" y1="${oy+28}" x2="${ox-30}" y2="${oy+28}" stroke="#101820" stroke-width="7" stroke-linecap="round"/>`;
}
VZ.sac={
 init:()=>({s:0,t:20}),
 ctl:(vs,L,f,T)=>[{k:'s',type:'select',label:T('Початкова форма','Starting form'),opts:[[0,T('чистий α-аномер','pure α anomer')],[1,T('чистий β-аномер','pure β anomer')]]},{k:'t',label:T('Час мутаротації, хв (умовно)','Mutarotation time, min (illustrative)'),min:0,max:120,step:1,fmt:v=>f(v,0)}],
 draw(vs,L,f,T){
  const k=0.04,f0=vs.s===0?1:0,fa=0.36+(f0-0.36)*Math.exp(-k*vs.t),rot=112.2*fa+18.7*(1-fa);
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Піраноза: α і β аномери глюкози','Pyranose: α and β anomers of glucose')}">${haw(150,100,false)}${haw(490,100,true)}<text x="150" y="185" text-anchor="middle" font-size="17" font-weight="800">α-D-${T('глюкопіраноза','glucopyranose')}</text><text x="490" y="185" text-anchor="middle" font-size="17" font-weight="800">β-D-${T('глюкопіраноза','glucopyranose')}</text><path d="M240 95h100m-12 -10l12 10-12 10M340 115h-100m12 -10l-12 10 12 10" fill="none" stroke="#101820" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" transform="translate(30 0)"/>
  <rect x="60" y="205" width="520" height="24" rx="12" fill="#fff" stroke="#101820" stroke-width="3"/><rect x="60" y="205" width="${520*fa}" height="24" rx="12" fill="#C6F432" stroke="#101820" stroke-width="3" style="transition:width .3s ease-out"/><text x="60" y="250" font-size="14" font-weight="800">α ${f(fa*100,0)} %</text><text x="580" y="250" text-anchor="end" font-size="14" font-weight="800">β ${f((1-fa)*100,0)} %</text><text x="320" y="276" text-anchor="middle" font-size="13" font-weight="600" fill="#5B665F">${T('рівновага: ≈ 36 % α і 64 % β','equilibrium: ≈ 36 % α and 64 % β')}</text></svg>`;
  return{svg,read:[[T('Альфа-аномер','Alpha anomer'),f(fa*100,1)+' %'],[T('Бета-аномер','Beta anomer'),f((1-fa)*100,1)+' %'],[T('Питоме обертання','Specific rotation'),'+'+f(rot,1)+'°'],[T('Стан','State'),Math.abs(fa-0.36)<0.02?T('рівновага','equilibrium'):T('триває мутаротація','mutarotation in progress')]],legend:[['#C6F432','α']]};
 }};

const AMS=[
 {n:'Gly',g:[['a',2.34],['b',9.60]]},{n:'Ala',g:[['a',2.34],['b',9.69]]},{n:'Glu',g:[['a',2.19],['a',4.25],['b',9.67]]},{n:'Lys',g:[['a',2.18],['b',8.95],['b',10.53]]},{n:'His',g:[['a',1.82],['b',6.00],['b',9.17]]}
];
const netQ=(am,pH)=>am.g.reduce((s,[t,pk])=>s+(t==='a'?-1/(1+Math.pow(10,pk-pH)):1/(1+Math.pow(10,pH-pk))),0);
const pIof=am=>{let lo=0,hi=14;for(let i=0;i<50;i++){const m=(lo+hi)/2;if(netQ(am,m)>0)lo=m;else hi=m}return(lo+hi)/2};
VZ.aa={
 init:()=>({a:0,pH:7.4}),
 ctl:(vs,L,f,T)=>[{k:'a',type:'select',label:T('Амінокислота','Amino acid'),opts:AMS.map((q,i)=>[i,q.n])},{k:'pH',label:'pH',min:0,max:14,step:0.1,fmt:v=>f(v,1)}],
 draw(vs,L,f,T){
  const am=AMS[vs.a],q=netQ(am,vs.pH),pI=pIof(am),pts=[];for(let p=0;p<=14.001;p+=0.2)pts.push([p,netQ(am,p)]);
  const svg=SVGW(plot({x0:0,x1:14,y0:-2.5,y1:2.5,xt:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[8,'8'],[10,'10'],[12,'12'],[14,'14']],yt:[[-2,'−2'],[-1,'−1'],[0,'0'],[1,'+1'],[2,'+2']],xl:'pH',yl:T('сумарний заряд','net charge'),hy:[[0,'#5B665F']],vx:[[pI,'#FF9A1F']],curves:[{pts,c:'#8A5CF6'}],pt:[vs.pH,q,'#C6F432']}),T('Заряд амінокислоти залежно від pH','Amino acid charge versus pH'));
  const dir=Math.abs(q)<0.15?T('не рухається (pH ≈ pI)','does not move (pH ≈ pI)'):q>0?T('до катода (−)','to the cathode (−)'):T('до анода (+)','to the anode (+)');
  return{svg,read:[[T('Ізоелектрична точка','Isoelectric point'),f(pI,2)],[T('Заряд при цьому pH','Charge at this pH'),(q>0?'+':'')+f(q,2)],[T('Електрофорез','Electrophoresis'),dir],[T('Домінантна форма','Dominant form'),q>0.5?T('катіон','cation'):q<-0.5?T('аніон','anion'):T('цвіттер-іон / нейтральна','zwitterion / neutral')]],legend:[['#8A5CF6',T('заряд','charge')],['#FF9A1F','pI']]};
 }};

const HET=[
 {n:['пірол','pyrrole'],k:'p5',N:['NH'],pi:6,pk:null,f:'C₄H₅N',role:['гем, порфірини','haem, porphyrins'],dbl:[[1,2],[3,4]]},
 {n:['фуран','furan'],k:'p5',N:['O'],pi:6,pk:null,f:'C₄H₄O',role:['нітрофурани (антимікробні)','nitrofurans (antimicrobials)'],dbl:[[1,2],[3,4]]},
 {n:['тіофен','thiophene'],k:'p5',N:['S'],pi:6,pk:null,f:'C₄H₄S',role:['фрагмент багатьох ліків','part of many drugs'],dbl:[[1,2],[3,4]]},
 {n:['імідазол','imidazole'],k:'p5',N:['NH',0,'N'],pi:6,pk:7.0,f:'C₃H₄N₂',role:['гістидин, гістамін','histidine, histamine'],dbl:[[1,2],[3,4]]},
 {n:['піридин','pyridine'],k:'h6',N:['N'],pi:6,pk:5.2,f:'C₅H₅N',role:['NAD⁺, вітамін B₆, ізоніазид','NAD⁺, vitamin B₆, isoniazid'],dbl:[[0,1],[2,3],[4,5]]},
 {n:['піримідин','pyrimidine'],k:'h6',N:['N'],pi:6,pk:1.3,f:'C₄H₄N₂',role:['цитозин, тимін, урацил','cytosine, thymine, uracil'],dbl:[[0,1],[2,3],[4,5]]},
 {n:['індол','indole'],k:'ind',pi:10,pk:null,f:'C₈H₇N',role:['триптофан, серотонін','tryptophan, serotonin']},
 {n:['пурин','purine'],k:'pur',pi:10,pk:2.4,f:'C₅H₄N₄',role:['аденін, гуанін, кофеїн','adenine, guanine, caffeine']}
];
function hetMol(h){
  const R=46;let A=[],B=[],C=[];
  if(h.k==='p5'){A=polyPts(5,R*0.8507,320,135,90);C=[[320,135]];A[0].l=h.N[0];if(h.N[2])A[2].l='N';for(let i=0;i<5;i++)B.push([i,(i+1)%5,h.dbl.some(d=>(d[0]===i&&d[1]===(i+1)%5))?2:1,'in'])}
  else if(h.k==='h6'){A=polyPts(6,R,320,135,90);C=[[320,135]];if(h.n[1]==='pyridine')A[0].l='N';else{A[1].l='N';A[5].l='N'}for(let i=0;i<6;i++)B.push([i,(i+1)%6,h.dbl.some(d=>(d[0]===i&&d[1]===(i+1)%6))?2:1,'in'])}
  else{const r=40,cx=320-0.767*r,cy=135,H=polyPts(6,r,cx,cy,90),cp=[cx+0.866*r+0.688*r,cy],r5=0.8507*r;
   const P72={x:cp[0]+r5*Math.cos(72*Math.PI/180),y:cp[1]-r5*Math.sin(72*Math.PI/180),l:''},P0={x:cp[0]+r5,y:cp[1],l:''},P288={x:cp[0]+r5*Math.cos(288*Math.PI/180),y:cp[1]-r5*Math.sin(288*Math.PI/180),l:''};
   A=[...H,P72,P0,P288];C=[[cx,cy],cp];
   // індекси гексагона (pointy-top, a0=90): 0 верх,1 верх-ліво,2 низ-ліво,3 низ,4 низ-право,5 верх-право
   const e=(i,j,o)=>B.push([i,j,o,'in']);
   e(0,1,2);e(1,2,1);e(2,3,2);e(3,4,1);e(4,5,2);e(5,0,1);
   e(5,6,1);e(6,7,2);e(7,8,1);e(8,4,1);
   if(h.k==='ind'){A[8].l='NH'}
   else{A[1].l='N';A[3].l='N';A[6].l='N';A[8].l='NH'}}
  return{A,B,C};
}
VZ.het={
 init:()=>({h:3,pH:7.4}),
 ctl:(vs,L,f,T)=>[{k:'h',type:'select',label:T('Гетероцикл','Heterocycle'),opts:HET.map((q,i)=>[i,T(q.n[0],q.n[1])])},{k:'pH',label:'pH',min:1,max:10,step:0.1,fmt:v=>f(v,1)}],
 draw(vs,L,f,T){
  const h=HET[vs.h],m=hetMol(h),sc=h.k==='p5'?1.9:h.k==='h6'?1.8:1.5,g=drawMol({A:m.A,B:m.B},320*(1-sc),135*(1-sc),sc,m.C);
  const prot=h.pk==null?T('не основний (пара в π-системі)','not basic (pair in the π system)'):f(100/(1+Math.pow(10,vs.pH-h.pk)),1)+' %';
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Структура гетероцикла','Heterocycle structure')}"><g transform="translate(0 6)">${g}</g><text x="320" y="248" text-anchor="middle" font-size="24" font-weight="800">${T(h.n[0],h.n[1])} · ${h.f}</text><text x="320" y="274" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">${T('роль','role')}: ${T(h.role[0],h.role[1])}</text></svg>`;
  return{svg,read:[[T('π-електронів','π electrons'),h.pi],[T('Ароматичність (4n+2)','Aromaticity (4n+2)'),h.pi===6?'n = 1':'n = 2'],[T('Кислотність спряженої кислоти (pKa)','Conjugate acid acidity (pKa)'),h.pk==null?'—':f(h.pk,1)],[T('Протоновано при цьому pH','Protonated at this pH'),prot]],legend:[['#2A4BD7','N'],['#C62828','O']]};
 }};

const BASE={A:['#C6F432','T'],T:['#FFE600','A'],G:['#27C4E8','C'],C:['#C9B5FA','G']};
VZ.nuc={
 init:()=>({gc:50,N:20}),
 ctl:(vs,L,f,T)=>[{k:'gc',label:T('Частка G–C, %','G–C content, %'),min:20,max:80,step:5,fmt:v=>f(v,0)},{k:'N',label:T('Довжина, пар основ','Length, base pairs'),min:8,max:60,step:1,fmt:v=>f(v,0)}],
 draw(vs,L,f,T){
  const N=vs.N,nGC=Math.round(N*vs.gc/100),nAT=N-nGC,H=2*nAT+3*nGC,Tm=N<14?2*nAT+4*nGC:64.9+41*(nGC-16.4)/N,m=Math.min(N,20),sp=28;
  let s='';
  for(let i=0;i<m;i++){
   const isGC=((i*37+11)%100)<vs.gc,top=isGC?(i%2?'G':'C'):(i%2?'A':'T'),bot=BASE[top][1],x=34+i*sp+(m<20?(20-m)*sp/2:0);
   const bonds=isGC?3:2;let d='';for(let b=0;b<bonds;b++)d+=`<line x1="${x-5+b*5}" y1="${100}" x2="${x-5+b*5}" y2="${128}" stroke="#101820" stroke-width="2" stroke-dasharray="3 3"/>`;
   s+=`<rect x="${x-12}" y="64" width="24" height="36" rx="6" fill="${BASE[top][0]}" stroke="#101820" stroke-width="2.5"/><text x="${x}" y="88" text-anchor="middle" font-size="16" font-weight="800">${top}</text>${d}<rect x="${x-12}" y="128" width="24" height="36" rx="6" fill="${BASE[bot][0]}" stroke="#101820" stroke-width="2.5"/><text x="${x}" y="152" text-anchor="middle" font-size="16" font-weight="800">${bot}</text><circle cx="${x}" cy="50" r="5" fill="#101820"/><circle cx="${x}" cy="178" r="5" fill="#101820"/>`}
  const x0=34+(m<20?(20-m)*sp/2:0);
  s+=`<path d="M${x0} 50H${x0+(m-1)*sp}M${x0} 178H${x0+(m-1)*sp}" stroke="#101820" stroke-width="3.5"/><text x="${x0-18}" y="54" text-anchor="end" font-size="13" font-weight="800">5′</text><text x="${x0+(m-1)*sp+18}" y="54" font-size="13" font-weight="800">3′</text><text x="${x0-18}" y="182" text-anchor="end" font-size="13" font-weight="800">3′</text><text x="${x0+(m-1)*sp+18}" y="182" font-size="13" font-weight="800">5′</text>`;
  if(N>m)s+=`<text x="320" y="222" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">${T('показано перші 20 з ','first 20 of ')}${N}${T(' пар',' bp')}</text>`;
  s+=`<text x="320" y="262" text-anchor="middle" font-size="15" font-weight="700">G–C: ${T('3 водневі зв’язки','3 hydrogen bonds')} · A–T: ${T('2','2')}</text>`;
  return{svg:`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Фрагмент подвійної спіралі ДНК','A fragment of the DNA double helix')}">${s}</svg>`,read:[[T('G–C пар','G–C pairs'),nGC],[T('Водневих зв’язків','Hydrogen bonds'),H],[T('Температура плавлення (Tm)','Melting temperature (Tm)'),f(Tm,1)+' °C'],[T('Довжина','Length'),f(N*0.34,1)+' '+T('нм','nm')],[T('Витків (10,5 п.н.)','Turns (10.5 bp)'),f(N/10.5,1)],[T('Маса ≈','Mass ≈'),f(N*650/1000,2)+' kDa']],legend:[['#C6F432','A'],['#FFE600','T'],['#27C4E8','G'],['#C9B5FA','C']]};
 }};
