'use strict';
/* b2: Т8 кінетика, Т9 електропровідність, Т10 поверхневі явища, Т11 дисперсні системи, Т12 ВМС */
TOPICS.push(
{id:'kin',
 uk:{t:'Кінетика хімічних реакцій',s:'Швидкість, порядок, період піврозпаду, Ареніус',
  th:['<p><b>Швидкість реакції</b> — зміна концентрації за час: v = −ΔC/Δt. Вона залежить від концентрацій, температури й каталізатора (у живому — <b>ферменту</b>).</p>',
  '<p>Для реакції <b>першого порядку</b> (виведення багатьох ліків) концентрація спадає експоненційно:</p><p class="m"><span class="hl now">C = C<sub>0</sub>·e<sup>−kt</sup></span> &nbsp; <span class="hl now">t<sub>½</sub> = ln 2 / k = 0,693 / k</span></p><p>Для <b>нульового порядку</b> (насичений фермент, як з етанолом) швидкість стала: <span class="m"><span class="hl now">C = C<sub>0</sub> − kt</span></span>.</p>',
  '<p>Температура: <b>правило Вант-Гоффа</b> та рівняння <b>Ареніуса</b>:</p><p class="m"><span class="hl now">v<sub>2</sub>/v<sub>1</sub> = γ<sup>(T<sub>2</sub>−T<sub>1</sub>)/10</sup></span> &nbsp; <span class="hl now">k = A·e<sup>−E<sub>a</sub>/RT</sup></span></p><ul><li>γ (температурний коефіцієнт) зазвичай 2–4; для ферментів ≈ 2.</li><li>Каталізатор (фермент) знижує енергію активації E<sub>a</sub> і не зміщує рівновагу.</li></ul>'],
  mn:'«Піврозпад не залежить від кількості»: у першому порядку t½ однаковий для 100 і для 10 мг.'},
 en:{t:'Chemical kinetics',s:'Rate, order, half-life, Arrhenius',
  th:['<p>The <b>reaction rate</b> is the change of concentration with time: v = −ΔC/Δt. It depends on concentrations, temperature and a catalyst (in the body, an <b>enzyme</b>).</p>',
  '<p>For a <b>first-order</b> reaction (elimination of many drugs) concentration falls exponentially:</p><p class="m"><span class="hl now">C = C<sub>0</sub>·e<sup>−kt</sup></span> &nbsp; <span class="hl now">t<sub>½</sub> = ln 2 / k = 0.693 / k</span></p><p>For <b>zero order</b> (a saturated enzyme, as with ethanol) the rate is constant: <span class="m"><span class="hl now">C = C<sub>0</sub> − kt</span></span>.</p>',
  '<p>Temperature: <b>van’t Hoff rule</b> and the <b>Arrhenius</b> equation:</p><p class="m"><span class="hl now">v<sub>2</sub>/v<sub>1</sub> = γ<sup>(T<sub>2</sub>−T<sub>1</sub>)/10</sup></span> &nbsp; <span class="hl now">k = A·e<sup>−E<sub>a</sub>/RT</sup></span></p><ul><li>γ (temperature coefficient) is usually 2–4; for enzymes ≈ 2.</li><li>A catalyst (enzyme) lowers the activation energy E<sub>a</sub> and does not shift the equilibrium.</li></ul>'],
  mn:'“Half-life does not care how much there is”: in first order t½ is the same for 100 and for 10 mg.'}},
{id:'cond',
 uk:{t:'Електропровідність розчинів',s:'Питома, молярна, граничні рухливості',
  th:['<p>Розчини електролітів проводять струм іонами. <b>Питома електропровідність</b> κ (См/см) залежить від кількості іонів; <b>молярна</b> Λ рахується на 1 моль:</p><p class="m"><span class="hl now">Λ = 1000·κ / C</span> &nbsp; (κ у См/см, C у моль/л, Λ у См·см²/моль)</p>',
  '<p><b>Закон Кольрауша</b>: при нескінченному розведенні іони не заважають одне одному:</p><p class="m"><span class="hl now">Λ<sub>0</sub> = λ<sub>0</sub>(+) + λ<sub>0</sub>(−)</span></p><p>Для слабкого електроліту <span class="m"><span class="hl now">α = Λ / Λ<sub>0</sub></span></span>. Для сильного Λ повільно зростає при розведенні: Λ = Λ<sub>0</sub> − A√C.</p>',
  '<ul><li>λ<sub>0</sub> (25 °C, См·см²/моль): H<sup>+</sup> 349,8; OH<sup>−</sup> 198,3; K<sup>+</sup> 73,5; Cl<sup>−</sup> 76,3; Na<sup>+</sup> 50,1; CH<sub>3</sub>COO<sup>−</sup> 40,9.</li><li>H<sup>+</sup> і OH<sup>−</sup> «біжать» естафетою по водних містках, тому їхні рухливості найбільші.</li><li>Кондуктометрія в клініці: «потовий тест» на муковісцидоз — високий Cl<sup>−</sup> у поті.</li></ul>'],
  mn:'«Λ — це κ на моль»: Λ = 1000κ / C; α = Λ / Λ₀.'},
 en:{t:'Conductivity of solutions',s:'Specific, molar, limiting mobilities',
  th:['<p>Electrolyte solutions conduct current by ions. <b>Specific conductivity</b> κ (S/cm) depends on the number of ions; <b>molar</b> conductivity Λ is per mole:</p><p class="m"><span class="hl now">Λ = 1000·κ / C</span> &nbsp; (κ in S/cm, C in mol/L, Λ in S·cm²/mol)</p>',
  '<p><b>Kohlrausch’s law</b>: at infinite dilution ions do not hinder each other:</p><p class="m"><span class="hl now">Λ<sub>0</sub> = λ<sub>0</sub>(+) + λ<sub>0</sub>(−)</span></p><p>For a weak electrolyte <span class="m"><span class="hl now">α = Λ / Λ<sub>0</sub></span></span>. For a strong one Λ rises slowly on dilution: Λ = Λ<sub>0</sub> − A√C.</p>',
  '<ul><li>λ<sub>0</sub> (25 °C, S·cm²/mol): H<sup>+</sup> 349.8; OH<sup>−</sup> 198.3; K<sup>+</sup> 73.5; Cl<sup>−</sup> 76.3; Na<sup>+</sup> 50.1; CH<sub>3</sub>COO<sup>−</sup> 40.9.</li><li>H<sup>+</sup> and OH<sup>−</sup> “hop” along chains of water molecules, so their mobilities are the highest.</li><li>Clinical conductometry: the “sweat test” for cystic fibrosis detects high Cl<sup>−</sup> in sweat.</li></ul>'],
  mn:'“Λ is κ per mole”: Λ = 1000κ / C; α = Λ / Λ₀.'}},
{id:'surf',
 uk:{t:'Поверхневі явища',s:'Поверхневий натяг, адсорбція, сурфактанти',
  th:['<p>Молекули на поверхні рідини «втягуються» всередину, тому поверхня прагне стиснутись. Ця сила на одиницю довжини — <b>поверхневий натяг</b> σ (мН/м); у води при 20 °C σ ≈ 72,8 мН/м.</p>',
  '<p><b>Поверхнево-активні речовини</b> (ПАР: жирні кислоти, жовчні кислоти, фосфоліпіди) збираються на межі фаз і знижують σ. Правило Дюкло–Траубе: кожна додаткова група CH<sub>2</sub> збільшує поверхневу активність у ≈ 3,2 раза.</p><p class="m"><span class="hl now">Γ = Γ<sub>∞</sub>·KC / (1 + KC)</span> <span class="muted">(ізотерма Ленгмюра)</span></p>',
  '<p><b>Тиск Лапласа</b> для сферичної бульбашки з однією поверхнею (альвеола):</p><p class="m"><span class="hl now">ΔP = 2σ / r</span></p><ul><li>Сурфактант легенів знижує σ і не дає дрібним альвеолам «схлопнутися». У недоношених немовлят його мало — респіраторний дистрес-синдром.</li><li>Активоване вугілля й ентеросорбенти адсорбують токсини; хроматографія розділяє суміші за здатністю до адсорбції.</li></ul>'],
  mn:'«ПАР — на межі, хвіст у повітря»: гідрофільна голова у воді, гідрофобний хвіст назовні.'},
 en:{t:'Surface phenomena',s:'Surface tension, adsorption, surfactants',
  th:['<p>Molecules at a liquid surface are pulled inward, so the surface tends to contract. This force per unit length is the <b>surface tension</b> σ (mN/m); for water at 20 °C σ ≈ 72.8 mN/m.</p>',
  '<p><b>Surface-active substances</b> (surfactants: fatty acids, bile acids, phospholipids) gather at interfaces and lower σ. Traube’s rule: each extra CH<sub>2</sub> group raises surface activity ≈ 3.2 times.</p><p class="m"><span class="hl now">Γ = Γ<sub>∞</sub>·KC / (1 + KC)</span> <span class="muted">(Langmuir isotherm)</span></p>',
  '<p><b>Laplace pressure</b> for a spherical bubble with one surface (an alveolus):</p><p class="m"><span class="hl now">ΔP = 2σ / r</span></p><ul><li>Lung surfactant lowers σ and stops small alveoli from collapsing. Premature infants lack it — respiratory distress syndrome.</li><li>Activated charcoal and enterosorbents adsorb toxins; chromatography separates mixtures by their adsorption.</li></ul>'],
  mn:'“Surfactant at the border, tail to the air”: hydrophilic head in water, hydrophobic tail outside.'}},
{id:'dis',
 uk:{t:'Дисперсні системи',s:'Колоїди, ефект Тіндаля, коагуляція',
  th:['<p><b>Дисперсна система</b> — речовина (дисперсна фаза), розподілена в іншій (дисперсійному середовищі). За розміром частинок: <b>істинні розчини</b> (&lt; 1 нм), <b>колоїдні</b> (1–100 нм), <b>грубодисперсні</b> (&gt; 100 нм: суспензії, емульсії).</p>',
  '<p>Колоїдні частинки розсіюють світло — <b>ефект Тіндаля</b>. Їхню стійкість дає заряд міцели: наприклад, золь AgI: {[AgI]<sub>m</sub>·nI<sup>−</sup>·(n−x)K<sup>+</sup>}<sup>x−</sup>·xK<sup>+</sup>.</p>',
  '<p><b>Коагуляція</b> — злипання частинок під дією електролітів. <b>Правило Шульце–Гарді</b>: коагулює іон із зарядом, протилежним заряду частинки, і поріг коагуляції зменшується як z<sup>−6</sup>:</p><p class="m"><span class="hl now">γ = C<sub>ел</sub>·V<sub>ел</sub> / (V<sub>золю</sub> + V<sub>ел</sub>)</span> &nbsp; <span class="hl now">γ(1) : γ(2) : γ(3) = 1 : 1/64 : 1/729</span></p>',
  '<ul><li><b>Колоїдний захист</b>: білки захищають гідрозолі від коагуляції (захищають, наприклад, колоїдне золото чи срібло у ліках).</li><li>Кров — колоїдно-дисперсна система; зсідання — біологічна коагуляція. Питома поверхня S = 6/d зростає, коли частинки дрібнішають.</li></ul>'],
  mn:'«Зарядом сильніший — порогом нижчий»: іон Al³⁺ коагулює у 729 разів «дешевше», ніж Na⁺.'},
 en:{t:'Disperse systems',s:'Colloids, Tyndall effect, coagulation',
  th:['<p>A <b>disperse system</b> is a substance (the dispersed phase) distributed in another (the dispersion medium). By particle size: <b>true solutions</b> (&lt; 1 nm), <b>colloids</b> (1–100 nm), <b>coarse dispersions</b> (&gt; 100 nm: suspensions, emulsions).</p>',
  '<p>Colloidal particles scatter light — the <b>Tyndall effect</b>. Their stability comes from the charge of the micelle, e.g. an AgI sol: {[AgI]<sub>m</sub>·nI<sup>−</sup>·(n−x)K<sup>+</sup>}<sup>x−</sup>·xK<sup>+</sup>.</p>',
  '<p><b>Coagulation</b> is the sticking together of particles under electrolytes. <b>Schulze–Hardy rule</b>: the ion with charge opposite to the particle coagulates, and the coagulation threshold falls as z<sup>−6</sup>:</p><p class="m"><span class="hl now">γ = C<sub>el</sub>·V<sub>el</sub> / (V<sub>sol</sub> + V<sub>el</sub>)</span> &nbsp; <span class="hl now">γ(1) : γ(2) : γ(3) = 1 : 1/64 : 1/729</span></p>',
  '<ul><li><b>Colloidal protection</b>: proteins protect hydrosols from coagulation (used in colloidal silver and gold preparations).</li><li>Blood is a colloidal system; clotting is biological coagulation. Specific surface S = 6/d grows as particles get smaller.</li></ul>'],
  mn:'“Stronger charge — lower threshold”: Al³⁺ coagulates 729 times more “cheaply” than Na⁺.'}},
{id:'hmc',
 uk:{t:'Високомолекулярні сполуки',s:'Полімери, ступінь полімеризації, осмометрія',
  th:['<p><b>ВМС</b> (полімери) — молекули з десятків тисяч і більше атомів, побудовані з повторюваних ланок. Біополімери: <b>білки</b> (залишки амінокислот), <b>полісахариди</b> (глюкоза), <b>нуклеїнові кислоти</b> (нуклеотиди).</p>',
  '<p>Молярна маса й <b>ступінь полімеризації</b> n:</p><p class="m"><span class="hl now">M = n · M<sub>0</sub></span></p><p>Полімерні зразки <b>полідисперсні</b>, тому беруть середні: <span class="m"><span class="hl now">M<sub>n</sub> = Σ n<sub>i</sub>M<sub>i</sub> / Σ n<sub>i</sub></span></span>.</p>',
  '<p>Молярну масу ВМС визначають за осмотичним тиском розбавленого розчину (<b>осмометрія</b>):</p><p class="m"><span class="hl now">π = (c / M)·R·T</span></p><ul><li>Розчини ВМС дуже в’язкі, мають набухання (обмежене й необмежене) та утворюють гелі.</li><li>Онкотичний тиск плазми створюють білки (≈ 3,5 кПа) — він утримує воду в судинах.</li></ul>'],
  mn:'«Багато ланок — важка нитка»: M = n · M₀; чим більший n, тим менший осмотичний тиск при тій самій масовій концентрації.'},
 en:{t:'Macromolecular compounds',s:'Polymers, degree of polymerisation, osmometry',
  th:['<p><b>Macromolecular compounds</b> (polymers) have molecules of tens of thousands of atoms or more, built from repeating units. Biopolymers: <b>proteins</b> (amino acid residues), <b>polysaccharides</b> (glucose), <b>nucleic acids</b> (nucleotides).</p>',
  '<p>Molar mass and <b>degree of polymerisation</b> n:</p><p class="m"><span class="hl now">M = n · M<sub>0</sub></span></p><p>Polymer samples are <b>polydisperse</b>, so averages are used: <span class="m"><span class="hl now">M<sub>n</sub> = Σ n<sub>i</sub>M<sub>i</sub> / Σ n<sub>i</sub></span></span>.</p>',
  '<p>The molar mass of a polymer is found from the osmotic pressure of a dilute solution (<b>osmometry</b>):</p><p class="m"><span class="hl now">π = (c / M)·R·T</span></p><ul><li>Polymer solutions are very viscous, swell (limited or unlimited) and form gels.</li><li>Plasma oncotic pressure is created by proteins (≈ 3.5 kPa) and keeps water in vessels.</li></ul>'],
  mn:'“Many units — a heavy thread”: M = n · M₀; the larger n, the lower the osmotic pressure at the same mass concentration.'}}
);

Object.assign(X,{
kin:{
 plain:['Кінетика відповідає на питання «як швидко?». Для ліків це «скільки часу до половини дози». Перший порядок — у кожен момент розпадається та сама частка речовини.','Kinetics answers “how fast?”. For a drug this means “how long until half the dose is left”. In first order the same fraction of the substance disappears in each period.'],
 med:['Період піврозпаду ліку визначає, як часто його приймати. Етанол виводиться за нульовим порядком (≈ 0,15 г/л за годину), бо фермент алкогольдегідрогеназа насичений.','A drug’s half-life determines how often it is taken. Ethanol is eliminated at zero order (≈ 0.15 g/L per hour) because the enzyme alcohol dehydrogenase is saturated.'],
 terms:[['Константа швидкості k','Коефіцієнт у рівнянні швидкості; залежить від T і каталізатора.','Rate constant k','Coefficient in the rate equation; depends on T and the catalyst.'],['Період піврозпаду t½','Час, за який концентрація зменшується вдвічі.','Half-life t½','Time for the concentration to fall by half.'],['Енергія активації Ea','Мінімальна енергія для переходу реагентів у продукти.','Activation energy Ea','Minimum energy needed for reactants to become products.'],['Каталізатор','Прискорює реакцію, знижуючи Ea, і не витрачається.','Catalyst','Speeds a reaction by lowering Ea and is not consumed.']],
 mist:[['Плутають періоди піврозпаду з половиною часу повного виведення.','Mixing up half-life with half of the total elimination time.'],['Застосовують t½ = 0,693/k до реакції нульового порядку.','Using t½ = 0.693/k for a zero-order reaction.']],
 ex:[{q:['t½ ліку 4 год, початкова доза 200 мг. Скільки залишиться через 10 год?','A drug has t½ = 4 h and the initial dose is 200 mg. How much remains after 10 h?'],
  st:[[['Кількість піврозпадів: 10 / 4 = 2,5','Number of half-lives: 10 / 4 = 2.5'],['Час ділимо на t½.','Divide the time by t½.']],[['C = 200 · 2^(−2,5)','C = 200 · 2^(−2.5)'],['Кожен піврозпад зменшує кількість удвічі.','Each half-life halves the amount.']],[['C = 200 · 0,177 ≈ 35,4 мг','C = 200 · 0.177 ≈ 35.4 mg'],['2^(−2,5) ≈ 0,177.','2^(−2.5) ≈ 0.177.']]],
  a:['Відповідь: ≈ 35 мг.','Answer: ≈ 35 mg.']}],
 chk:[['Яка форма кривої першого порядку?','Експонента, що спадає.','What shape is a first-order curve?','A decaying exponential.'],['Що змінює каталізатор: Ea чи положення рівноваги?','Ea (рівновагу не змінює).','What does a catalyst change: Ea or the equilibrium position?','Ea (not the equilibrium).']]},
cond:{
 plain:['Струм у розчині несуть іони. Чим більше іонів і чим вони «швидші», тим краще розчин проводить. Молярна провідність показує внесок одного моля.','Ions carry current in a solution. The more ions and the faster they move, the better the solution conducts. Molar conductivity shows the contribution of one mole.'],
 med:['У пацієнтів із муковісцидозом піт містить багато Cl⁻ (> 60 ммоль/л) — це видно за провідністю. Імпедансні прилади оцінюють частку води й жиру в тілі за електропровідністю тканин.','In cystic fibrosis sweat contains a lot of Cl⁻ (> 60 mmol/L), visible as high conductivity. Impedance devices estimate body water and fat from tissue conductivity.'],
 terms:[['Питома електропровідність κ','Провідність 1 см³ розчину, См/см.','Specific conductivity κ','Conductance of 1 cm³ of solution, S/cm.'],['Молярна електропровідність Λ','Λ = 1000κ/C: провідність на 1 моль.','Molar conductivity Λ','Λ = 1000κ/C: conductance per mole.'],['Граничні рухливості λ₀','Внески іонів при нескінченному розведенні.','Limiting mobilities λ₀','Ion contributions at infinite dilution.'],['Закон Кольрауша','Λ₀ = λ₀(+) + λ₀(−).','Kohlrausch’s law','Λ₀ = λ₀(+) + λ₀(−).']],
 mist:[['Не переводять мСм у См або C у моль/дм³.','Not converting mS to S, or C to mol/L.'],['Беруть Λ₀ однієї речовини для іншої.','Using Λ₀ of one substance for another.']],
 ex:[{q:['Розчин CH₃COOH 0,1 моль/л має Λ = 5,2 См·см²/моль, Λ₀ = 390,7. Знайдіть α.','A 0.1 mol/L CH₃COOH solution has Λ = 5.2 S·cm²/mol, Λ₀ = 390.7. Find α.'],
  st:[[['α = Λ / Λ₀','α = Λ / Λ₀'],['Для слабкого електроліту ступінь дисоціації — це відношення провідностей.','For a weak electrolyte the degree of dissociation is the ratio of conductivities.']],[['α = 5,2 / 390,7 = 0,0133','α = 5.2 / 390.7 = 0.0133'],['Підставляємо числа.','Plug in the numbers.']],[['α ≈ 1,3 %','α ≈ 1.3 %'],['Множимо на 100, щоб отримати відсотки.','Multiply by 100 to get percent.']]],
  a:['Відповідь: α ≈ 1,3 %.','Answer: α ≈ 1.3 %.']}],
 chk:[['Як змінюється Λ слабкого електроліту при розведенні?','Зростає (α збільшується).','How does Λ of a weak electrolyte change on dilution?','It rises (α increases).'],['Чому λ₀(H⁺) така велика?','Протон переміщується естафетою по містках води.','Why is λ₀(H⁺) so large?','The proton hops along water chains.']]},
surf:{
 plain:['На поверхні води молекулам «тісно» і неохоче: вода прагне стиснути поверхню. ПАР влаштовуються на межі й послаблюють цей стиск.','At the surface water molecules are pulled inward and the surface tries to shrink. Surfactants settle at the boundary and weaken that pull.'],
 med:['Сурфактант легенів — суміш фосфоліпідів, що знижує σ у альвеолах. Жовчні кислоти емульгують жири в кишечнику, а мило й антисептики також працюють як ПАР.','Lung surfactant is a mixture of phospholipids that lowers σ in alveoli. Bile acids emulsify fats in the gut, and soaps and antiseptics also act as surfactants.'],
 terms:[['Поверхневий натяг σ','Сила на одиницю довжини, що стискає поверхню, мН/м.','Surface tension σ','Force per unit length that contracts the surface, mN/m.'],['Адсорбція','Накопичення речовини на межі поділу фаз.','Adsorption','Accumulation of a substance at an interface.'],['ПАР','Речовина, що знижує σ: дифільна (голова + хвіст).','Surfactant','A substance that lowers σ: amphiphilic (head + tail).'],['Ізотерма Ленгмюра','Залежність заповнення поверхні від концентрації.','Langmuir isotherm','Surface coverage versus concentration.']],
 mist:[['Радіус беруть у мм, а σ в мН/м, не переводячи в СІ.','Using mm and mN/m without converting to SI.'],['Вважають, що адсорбція росте необмежено: є насичення Γ∞.','Thinking adsorption grows without limit: there is a saturation Γ∞.']],
 ex:[{q:['Альвеола радіусом 100 мкм, σ = 50 мН/м. Яким буде ΔP? А при σ = 10 мН/м?','An alveolus has r = 100 µm and σ = 50 mN/m. Find ΔP. And at σ = 10 mN/m?'],
  st:[[['σ = 0,05 Н/м; r = 10⁻⁴ м','σ = 0.05 N/m; r = 10⁻⁴ m'],['Переводимо в СІ: мН/м → Н/м, мкм → м.','Convert to SI: mN/m → N/m, µm → m.']],[['ΔP = 2σ / r = 2·0,05 / 10⁻⁴ = 1000 Па','ΔP = 2σ / r = 2·0.05 / 10⁻⁴ = 1000 Pa'],['Тиск Лапласа для однієї поверхні.','Laplace pressure for a single surface.']],[['При σ = 0,01 Н/м: ΔP = 200 Па','At σ = 0.01 N/m: ΔP = 200 Pa'],['Сурфактант знижує тиск у 5 разів.','Surfactant lowers the pressure 5-fold.']]],
  a:['Відповідь: 1000 Па без сурфактанта, 200 Па з ним.','Answer: 1000 Pa without surfactant, 200 Pa with it.']}],
 chk:[['Що робить сурфактант з σ?','Знижує.','What does a surfactant do to σ?','Lowers it.'],['До чого прагне θ при великій C?','До 1 (насичення поверхні).','What does θ approach at high C?','1 (surface saturation).']]},
dis:{
 plain:['Колоїд — «невидимі» частинки, які не осідають, бо їх тримають однойменні заряди. Додамо солі — заряди екрануються, частинки злипаються й падають.','A colloid is made of “invisible” particles that do not settle because like charges keep them apart. Add salt and the charges are screened, so the particles stick together and fall.'],
 med:['Золь серед ліків (коларгол — колоїдне срібло) стабілізують білками. Кров’яний сироватковий альбумін — природний колоїдний захист. Фізіологічний розчин осмотично безпечний, а надлишок Ca²⁺ коагулює білки.','Sols among drugs (collargol, colloidal silver) are stabilised with proteins. Serum albumin is a natural colloidal protector. Saline is osmotically safe, while excess Ca²⁺ coagulates proteins.'],
 terms:[['Дисперсна фаза','Речовина, розподілена у вигляді частинок.','Dispersed phase','The substance spread out as particles.'],['Міцела','Колоїдна частинка з подвійним електричним шаром.','Micelle','A colloidal particle with an electric double layer.'],['Поріг коагуляції','Мінімальна концентрація електроліту, що викликає коагуляцію.','Coagulation threshold','Minimum electrolyte concentration that causes coagulation.'],['Ефект Тіндаля','Розсіювання світла колоїдними частинками (конус світла).','Tyndall effect','Scattering of light by colloidal particles (a light cone).']],
 mist:[['Беруть V золю й V електроліту окремо, а в знаменнику — суму об’ємів.','Using the sol volume alone in the denominator instead of the total volume.'],['Забувають, що коагулює іон, протилежний за знаком заряду частинки.','Forgetting that the coagulating ion has the sign opposite to the particle charge.']],
 ex:[{q:['До 10 мл золю додали 1,0 мл NaCl 1 моль/л — почалась коагуляція. Знайдіть поріг коагуляції.','1.0 mL of 1 mol/L NaCl was added to 10 mL of sol and coagulation began. Find the coagulation threshold.'],
  st:[[['V = 10 + 1,0 = 11 мл','V = 10 + 1.0 = 11 mL'],['Об’єм суміші — сума об’ємів.','The mixture volume is the sum of the volumes.']],[['γ = C·V<sub>ел</sub> / V = 1·1,0 / 11 = 0,0909 моль/л','γ = C·V<sub>el</sub> / V = 1·1.0 / 11 = 0.0909 mol/L'],['Скільки електроліту припадає на літр суміші.','How much electrolyte per litre of mixture.']],[['γ ≈ 91 ммоль/л','γ ≈ 91 mmol/L'],['Переводимо в ммоль/л.','Convert to mmol/L.']]],
  a:['Відповідь: γ ≈ 91 ммоль/л.','Answer: γ ≈ 91 mmol/L.']}],
 chk:[['Чому Al³⁺ коагулює краще за Na⁺?','Більший заряд: поріг ∝ 1/z⁶.','Why does Al³⁺ coagulate better than Na⁺?','Higher charge: threshold ∝ 1/z⁶.'],['Чи є ефект Тіндаля в істинного розчину?','Ні (частинки < 1 нм).','Does a true solution show the Tyndall effect?','No (particles < 1 nm).']]},
hmc:{
 plain:['Полімер — довгий ланцюг однакових «намистин». Що більше намистин, то важча молекула; а при тій самій масі розчиненого полімеру частинок мало, тому осмотичний тиск малий.','A polymer is a long chain of identical “beads”. More beads mean a heavier molecule; for the same dissolved mass there are few particles, so osmotic pressure is small.'],
 med:['Альбумін (M ≈ 66 500) створює майже весь онкотичний тиск плазми. Декстрани й гідроксіетилкрохмаль — ВМС, що вводять як плазмозамінники. Целюлоза не перетравлюється, а крохмаль і глікоген — резерв глюкози.','Albumin (M ≈ 66,500) creates most of the plasma oncotic pressure. Dextrans and hydroxyethyl starch are polymers used as plasma expanders. Cellulose is indigestible, while starch and glycogen store glucose.'],
 terms:[['Мономер','Низькомолекулярна речовина, з якої будують полімер.','Monomer','A small molecule from which a polymer is made.'],['Ступінь полімеризації n','Число ланок у ланцюгу.','Degree of polymerisation n','Number of units in the chain.'],['Полідисперсність','Нерівність молекул за масою в одному зразку.','Polydispersity','Molecules of different mass in one sample.'],['Онкотичний тиск','Осмотичний тиск, створений білками.','Oncotic pressure','Osmotic pressure created by proteins.']],
 mist:[['Беруть c у г/л і не ділять на M, коли шукають кількість частинок.','Using c in g/L without dividing by M when counting particles.'],['Плутають Mn і Mw: Mn рахує частинки, Mw — масу.','Mixing up Mn and Mw: Mn counts particles, Mw weights by mass.']],
 ex:[{q:['Розчин 10 г/л білка при 25 °C має π = 354 Па. Знайдіть M.','A 10 g/L protein solution at 25 °C has π = 354 Pa. Find M.'],
  st:[[['π = (c/M)RT, тому M = cRT / π','π = (c/M)RT, so M = cRT / π'],['Виражаємо M з рівняння осмометрії.','Solve the osmometry equation for M.']],[['c = 10 г/л = 10 000 г/м³; RT = 8,314·298 = 2478 Дж/моль','c = 10 g/L = 10,000 g/m³; RT = 8.314·298 = 2478 J/mol'],['Усе в СІ: об’єм у м³.','Everything in SI: volume in m³.']],[['M = 10 000 · 2478 / 354 ≈ 70 000 г/моль','M = 10,000 · 2478 / 354 ≈ 70,000 g/mol'],['Це порядок маси гемоглобіну/альбуміну.','That is the order of the mass of haemoglobin/albumin.']]],
  a:['Відповідь: M ≈ 7·10⁴ г/моль.','Answer: M ≈ 7·10⁴ g/mol.']}],
 chk:[['Що більше: Mn чи Mw для полідисперсного зразка?','Mw ≥ Mn.','Which is larger for a polydisperse sample: Mn or Mw?','Mw ≥ Mn.'],['Чому розчини ВМС в’язкі?','Довгі ланцюги заплутуються й гальмують потік.','Why are polymer solutions viscous?','Long chains tangle and hinder flow.']]}
});

Object.assign(G,{
kin:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),th=U.pick(r,[2,4,6,8]),C0=U.pick(r,[100,200,400]),k=U.pick(r,[1.5,2,2.5,3]),t=th*k,C=C0*Math.pow(2,-k);
 return{q:L==='uk'?`Період піврозпаду ліку ${f(th,0)} год (перший порядок). Початкова кількість ${f(C0,0)} мг. Скільки залишиться через ${f(t,0)} год?`:`A drug has a half-life of ${f(th,0)} h (first order). The initial amount is ${f(C0,0)} mg. How much remains after ${f(t,0)} h?`,
 ans:C,unit:L==='uk'?'мг':'mg',rel:.03,d:1,steps:L==='uk'?[`Число піврозпадів: ${f(t,0)} / ${f(th,0)} = ${f(k,1)}`,`C = ${f(C0,0)} · 2<sup>−${f(k,1)}</sup> = ${f(C,1)} мг`]:[`Number of half-lives: ${f(t,0)} / ${f(th,0)} = ${f(k,1)}`,`C = ${f(C0,0)} · 2<sup>−${f(k,1)}</sup> = ${f(C,1)} mg`],
 hints:L==='uk'?['Спершу t / t½.','Кожен піврозпад ділить кількість на 2: C = C₀ · 2^(−t/t½).']:['First t / t½.','Each half-life halves the amount: C = C₀ · 2^(−t/t½).']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),g=U.pick(r,[2,3,4]),dT=U.pick(r,[10,20,30,5]),x=Math.pow(g,dT/10);
 return{q:L==='uk'?`Температурний коефіцієнт реакції γ = ${f(g,0)}. У скільки разів зросте швидкість, якщо температура підвищиться на ${f(dT,0)} °C?`:`A reaction has a temperature coefficient γ = ${f(g,0)}. By what factor does the rate rise when the temperature increases by ${f(dT,0)} °C?`,
 ans:x,unit:L==='uk'?'разів':'times',rel:.03,d:2,steps:[`v<sub>2</sub>/v<sub>1</sub> = γ<sup>ΔT/10</sup> = ${f(g,0)}<sup>${f(dT/10,1)}</sup>`,`= ${f(x,2)}`],
 hints:L==='uk'?['Правило Вант-Гоффа: v₂/v₁ = γ^(ΔT/10).','Показник степеня = ΔT / 10.']:['Van’t Hoff: v₂/v₁ = γ^(ΔT/10).','The exponent is ΔT / 10.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),Ea=U.pick(r,[40,50,60,75]),x=Math.exp(Ea*1000/8.314*(1/298.15-1/310.15));
 return{q:L==='uk'?`Енергія активації реакції ${f(Ea,0)} кДж/моль. У скільки разів константа швидкості при 37 °C більша, ніж при 25 °C? (R = 8,314 Дж/(моль·К))`:`The activation energy of a reaction is ${f(Ea,0)} kJ/mol. By what factor is the rate constant at 37 °C larger than at 25 °C? (R = 8.314 J/(mol·K))`,
 ans:x,unit:L==='uk'?'разів':'times',rel:.03,d:2,steps:L==='uk'?[`k₂/k₁ = exp[E<sub>a</sub>/R · (1/T₁ − 1/T₂)]; T₁ = 298,15; T₂ = 310,15 К`,`= exp[${f(Ea*1000/8.314,0)} · ${f(1/298.15-1/310.15,7)}] = ${f(x,2)}`]:[`k₂/k₁ = exp[E<sub>a</sub>/R · (1/T₁ − 1/T₂)]; T₁ = 298.15; T₂ = 310.15 K`,`= exp[${f(Ea*1000/8.314,0)} · ${f(1/298.15-1/310.15,7)}] = ${f(x,2)}`],
 hints:L==='uk'?['Температури в кельвінах: 298,15 і 310,15.','Ea переведіть у Дж/моль.']:['Temperatures in kelvin: 298.15 and 310.15.','Convert Ea to J/mol.']}}],
cond:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[0.01,0.05,0.1]),lam=126.4-62*Math.sqrt(C),k=Math.round(lam*C*10)/10,ans=k/C;
 return{q:L==='uk'?`Питома електропровідність розчину NaCl (C = ${f(C,2)} моль/л) дорівнює ${f(k,1)} мСм/см. Знайдіть молярну електропровідність Λ.`:`The specific conductivity of a NaCl solution (C = ${f(C,2)} mol/L) is ${f(k,1)} mS/cm. Find the molar conductivity Λ.`,
 ans,unit:L==='uk'?'См·см²/моль':'S·cm²/mol',rel:.02,d:1,steps:L==='uk'?[`κ = ${f(k,1)} мСм/см = ${f(k/1000,4)} См/см`,`Λ = 1000·κ / C = 1000·${f(k/1000,4)} / ${f(C,2)} = ${f(ans,1)} См·см²/моль`]:[`κ = ${f(k,1)} mS/cm = ${f(k/1000,4)} S/cm`,`Λ = 1000·κ / C = 1000·${f(k/1000,4)} / ${f(C,2)} = ${f(ans,1)} S·cm²/mol`],
 hints:L==='uk'?['Переведіть мСм у См (ділити на 1000).','Λ = 1000κ / C.']:['Convert mS to S (divide by 1000).','Λ = 1000κ / C.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),al=U.pick(r,[0.01,0.02,0.04]),Lm=Math.round(al*390.7*10)/10,a=Lm/390.7*100;
 return{q:L==='uk'?`Молярна електропровідність розчину оцтової кислоти ${f(Lm,1)} См·см²/моль, Λ<sub>0</sub> = 390,7. Знайдіть ступінь дисоціації α, %.`:`The molar conductivity of an acetic acid solution is ${f(Lm,1)} S·cm²/mol, Λ<sub>0</sub> = 390.7. Find the degree of dissociation α, %.`,
 ans:a,unit:'%',rel:.02,d:2,steps:[`α = Λ / Λ<sub>0</sub> = ${f(Lm,1)} / 390${L==='uk'?',':'.'}7 = ${f(a/100,4)}`,`α = ${f(a,2)} %`],
 hints:L==='uk'?['α = Λ / Λ₀.','Помножте на 100 для відсотків.']:['α = Λ / Λ₀.','Multiply by 100 for percent.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),S=U.pick(r,[['KCl',73.5,76.3],['NaCl',50.1,76.3],['HCl',349.8,76.3],['NaOH',50.1,198.3],['CH₃COOK',73.5,40.9]]),ans=S[1]+S[2];
 return{q:L==='uk'?`Використайте закон Кольрауша: λ<sub>0</sub>(катіона) = ${f(S[1],1)}, λ<sub>0</sub>(аніона) = ${f(S[2],1)} См·см²/моль. Знайдіть Λ<sub>0</sub> для ${S[0]}.`:`Use Kohlrausch’s law: λ<sub>0</sub>(cation) = ${f(S[1],1)}, λ<sub>0</sub>(anion) = ${f(S[2],1)} S·cm²/mol. Find Λ<sub>0</sub> for ${S[0]}.`,
 ans,unit:L==='uk'?'См·см²/моль':'S·cm²/mol',rel:.01,d:1,steps:[`Λ<sub>0</sub> = ${f(S[1],1)} + ${f(S[2],1)} = ${f(ans,1)}`],
 hints:L==='uk'?['Закон Кольрауша: Λ₀ = λ₀(+) + λ₀(−).']:['Kohlrausch: Λ₀ = λ₀(+) + λ₀(−).']}}],
surf:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),K=U.pick(r,[0.5,1,2,4]),C=U.pick(r,[0.5,1,2,5]),th=K*C/(1+K*C)*100;
 return{q:L==='uk'?`Адсорбція ПАР описується ізотермою Ленгмюра з K = ${f(K,1)} л/ммоль. Яка частка поверхні заповнена (θ, %) при C = ${f(C,1)} ммоль/л?`:`Surfactant adsorption follows the Langmuir isotherm with K = ${f(K,1)} L/mmol. What fraction of the surface is covered (θ, %) at C = ${f(C,1)} mmol/L?`,
 ans:th,unit:'%',rel:.02,d:1,steps:[`KC = ${f(K,1)} · ${f(C,1)} = ${f(K*C,2)}`,`θ = KC / (1 + KC) = ${f(K*C,2)} / ${f(1+K*C,2)} = ${f(th/100,3)} → ${f(th,1)} %`],
 hints:L==='uk'?['θ = Γ/Γ∞ = KC / (1 + KC).','Відповідь у відсотках.']:['θ = Γ/Γ∞ = KC / (1 + KC).','Give the answer in percent.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),s=U.pick(r,[5,10,25,50]),rr=U.pick(r,[100,150,200]),P=2*(s/1000)/(rr*1e-6);
 return{q:L==='uk'?`Альвеола радіусом ${f(rr,0)} мкм, поверхневий натяг ${f(s,0)} мН/м. Знайдіть тиск Лапласа ΔP = 2σ/r.`:`An alveolus has radius ${f(rr,0)} µm and surface tension ${f(s,0)} mN/m. Find the Laplace pressure ΔP = 2σ/r.`,
 ans:P,unit:L==='uk'?'Па':'Pa',rel:.02,d:0,steps:L==='uk'?[`σ = ${f(s/1000,3)} Н/м; r = ${f(rr,0)}·10⁻⁶ м`,`ΔP = 2·${f(s/1000,3)} / (${f(rr,0)}·10⁻⁶) = ${f(P,0)} Па`]:[`σ = ${f(s/1000,3)} N/m; r = ${f(rr,0)}·10⁻⁶ m`,`ΔP = 2·${f(s/1000,3)} / (${f(rr,0)}·10⁻⁶) = ${f(P,0)} Pa`],
 hints:L==='uk'?['Переведіть мН/м у Н/м, а мкм у м.','ΔP = 2σ / r.']:['Convert mN/m to N/m and µm to m.','ΔP = 2σ / r.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),n=U.pick(r,[2,3,4]),x=Math.pow(3.2,n);
 return{q:L==='uk'?`За правилом Траубе поверхнева активність зростає у 3,2 раза на кожну групу CH<sub>2</sub>. У скільки разів активніша кислота, що довша на ${f(n,0)} групи CH<sub>2</sub>?`:`By Traube’s rule surface activity rises 3.2 times per CH<sub>2</sub> group. How many times more active is an acid with ${f(n,0)} extra CH<sub>2</sub> groups?`,
 ans:x,unit:L==='uk'?'разів':'times',rel:.02,d:1,steps:[`3${L==='uk'?',':'.'}2<sup>${n}</sup> = ${f(x,1)}`],
 hints:L==='uk'?['Множник 3,2 береться в степені n.']:['The factor 3.2 is raised to the power n.']}}],
dis:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),Vs=U.pick(r,[10,10,20]),Ve=U.pick(r,[0.4,0.5,0.8,1.0]),C=U.pick(r,[1,1,2]),g=C*Ve/(Vs+Ve)*1000;
 return{q:L==='uk'?`До ${f(Vs,0)} мл золю додали ${f(Ve,1)} мл розчину NaCl ${f(C,0)} моль/л — почалась коагуляція. Знайдіть поріг коагуляції γ.`:`${f(Ve,1)} mL of ${f(C,0)} mol/L NaCl was added to ${f(Vs,0)} mL of sol and coagulation began. Find the coagulation threshold γ.`,
 ans:g,unit:L==='uk'?'ммоль/л':'mmol/L',rel:.03,d:1,steps:L==='uk'?[`V = ${f(Vs,0)} + ${f(Ve,1)} = ${f(Vs+Ve,1)} мл`,`γ = ${f(C,0)}·${f(Ve,1)} / ${f(Vs+Ve,1)} = ${f(g/1000,4)} моль/л = ${f(g,1)} ммоль/л`]:[`V = ${f(Vs,0)} + ${f(Ve,1)} = ${f(Vs+Ve,1)} mL`,`γ = ${f(C,0)}·${f(Ve,1)} / ${f(Vs+Ve,1)} = ${f(g/1000,4)} mol/L = ${f(g,1)} mmol/L`],
 hints:L==='uk'?['У знаменнику — об’єм суміші (золь + електроліт).','Відповідь у ммоль/л.']:['The denominator is the volume of the mixture (sol + electrolyte).','Give the answer in mmol/L.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),P=U.pick(r,[[1,2],[2,3],[1,3]]),x=Math.pow(P[1]/P[0],6);
 return{q:L==='uk'?`За правилом Шульце–Гарді поріг коагуляції ∝ z<sup>−6</sup>. У скільки разів поріг для іона із зарядом ${P[1]} менший, ніж для іона із зарядом ${P[0]}?`:`By the Schulze–Hardy rule the coagulation threshold ∝ z<sup>−6</sup>. By what factor is the threshold for an ion of charge ${P[1]} lower than for charge ${P[0]}?`,
 ans:x,unit:L==='uk'?'разів':'times',rel:.02,d:1,steps:[`(${P[1]} / ${P[0]})<sup>6</sup> = ${f(x,1)}`],
 hints:L==='uk'?['Відношення порогів = (z₂ / z₁)⁶.']:['Threshold ratio = (z₂ / z₁)⁶.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),d=U.pick(r,[20,50,100,200]),S=6/(d*1e-9)/1e7;
 return{q:L==='uk'?`Питома поверхня сферичних частинок S = 6/d. Знайдіть S (у 10<sup>7</sup> м<sup>−1</sup>) для частинок діаметром ${f(d,0)} нм.`:`The specific surface of spherical particles is S = 6/d. Find S (in 10<sup>7</sup> m<sup>−1</sup>) for particles of diameter ${f(d,0)} nm.`,
 ans:S,unit:'·10⁷ '+(L==='uk'?'м⁻¹':'m⁻¹'),rel:.02,d:1,steps:[`d = ${f(d,0)}·10⁻⁹ м`,`S = 6 / (${f(d,0)}·10⁻⁹) = ${f(S,1)}·10⁷`],
 hints:L==='uk'?['Переведіть нм у м: 1 нм = 10⁻⁹ м.','S = 6 / d.']:['Convert nm to m: 1 nm = 10⁻⁹ m.','S = 6 / d.']}}],
hmc:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),M=U.pick(r,[81070,162140,324280,486420]),n=M/162.14;
 return{q:L==='uk'?`Молярна маса целюлози ${f(M,0)} г/моль, ланка C<sub>6</sub>H<sub>10</sub>O<sub>5</sub> (M<sub>0</sub> = 162,14). Знайдіть ступінь полімеризації n.`:`The molar mass of cellulose is ${f(M,0)} g/mol, the unit is C<sub>6</sub>H<sub>10</sub>O<sub>5</sub> (M<sub>0</sub> = 162.14). Find the degree of polymerisation n.`,
 ans:n,unit:'',rel:.01,d:0,steps:[`n = M / M<sub>0</sub> = ${f(M,0)} / 162${L==='uk'?',':'.'}14`,`n = ${f(n,0)}`],
 hints:L==='uk'?['n = M / M₀.']:['n = M / M₀.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),M=U.pick(r,[20000,35000,50000,70000]),pi=10/M*1000*8.314*298;
 return{q:L==='uk'?`Розчин білка з c = 10 г/л має осмотичний тиск ${f(pi,0)} Па при 298 К. Знайдіть M білка (R = 8,314 Дж/(моль·К)).`:`A protein solution with c = 10 g/L has an osmotic pressure of ${f(pi,0)} Pa at 298 K. Find the protein molar mass (R = 8.314 J/(mol·K)).`,
 ans:M,unit:L==='uk'?'г/моль':'g/mol',rel:.03,d:0,steps:L==='uk'?[`M = cRT / π, c = 10 г/л = 10 000 г/м³`,`M = 10 000 · 8,314 · 298 / ${f(pi,0)} = ${f(M,0)} г/моль`]:[`M = cRT / π, c = 10 g/L = 10,000 g/m³`,`M = 10,000 · 8.314 · 298 / ${f(pi,0)} = ${f(M,0)} g/mol`],
 hints:L==='uk'?['π = (c/M)RT, тому M = cRT/π.','Переведіть c у г/м³: 1 г/л = 1000 г/м³.']:['π = (c/M)RT, so M = cRT/π.','Convert c to g/m³: 1 g/L = 1000 g/m³.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),n1=U.pick(r,[3,2,1]),n2=U.pick(r,[1,1,2]),M1=U.pick(r,[10000,20000]),M2=U.pick(r,[40000,60000]),Mn=(n1*M1+n2*M2)/(n1+n2);
 return{q:L==='uk'?`Зразок полімеру містить ${n1} моль фракції з M = ${f(M1,0)} і ${n2} моль фракції з M = ${f(M2,0)}. Знайдіть середньочислову M<sub>n</sub>.`:`A polymer sample contains ${n1} mol of a fraction with M = ${f(M1,0)} and ${n2} mol of a fraction with M = ${f(M2,0)}. Find the number-average M<sub>n</sub>.`,
 ans:Mn,unit:L==='uk'?'г/моль':'g/mol',rel:.01,d:0,steps:[`M<sub>n</sub> = (${n1}·${f(M1,0)} + ${n2}·${f(M2,0)}) / (${n1} + ${n2})`,`M<sub>n</sub> = ${f(Mn,0)}`],
 hints:L==='uk'?['Mn = Σnᵢ·Mᵢ / Σnᵢ (число молей — «вага»).']:['Mn = Σnᵢ·Mᵢ / Σnᵢ (moles are the weights).']}}]
});

/* ---------- візуалізації ---------- */
VZ.kin={
 init:()=>({o:1,k:0.25,T:37}),
 ctl:(vs,L,f,T)=>[{k:'o',type:'select',label:T('Порядок реакції','Reaction order'),opts:[[1,T('перший (ліки)','first (drug)')],[0,T('нульовий (етанол)','zero (ethanol)')]]},{k:'k',label:T('k при 37 °C, год⁻¹','k at 37 °C, h⁻¹'),min:0.05,max:0.7,step:0.01,fmt:v=>f(v,2)},{k:'T',label:T('Температура, °C','Temperature, °C'),min:27,max:47,step:1,fmt:v=>f(v,0)}],
 draw(vs,L,f,T){
  const Ea=60000,kk=vs.k*Math.exp(Ea/8.314*(1/310.15-1/(vs.T+273.15))),fn=(k,t)=>vs.o?Math.exp(-k*t)*100:Math.max(0,1-k*t)*100;
  const c1=[],c2=[];for(let t=0;t<=12.001;t+=0.25){c1.push([t,fn(vs.k,t)]);c2.push([t,fn(kk,t)])}
  const th=vs.o?Math.LN2/kk:0.5/kk,y6=fn(kk,6);
  const svg=SVGW(plot({x0:0,x1:12,y0:0,y1:100,xt:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[8,'8'],[10,'10'],[12,'12']],yt:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[100,'100']],xl:T('Час, год','Time, h'),yl:T('C / C₀, %','C / C₀, %'),hy:[[50,'#5B665F']],curves:[{pts:c1,c:'#5B665F',dash:1,w:3},{pts:c2,c:'#8A5CF6'}],pt:[Math.min(12,th),50,'#C6F432']}),T('Спад концентрації з часом','Concentration decay over time'));
  return{svg,read:[[T('Константа швидкості','Rate constant'),f(kk,3)+' '+T('год⁻¹','h⁻¹')],[T('Період піврозпаду','Half-life'),f(th,1)+' '+T('год','h')],[T('Залишок за 6 год','Left after 6 h'),f(y6,0)+' %'],[T('Швидкість vs 37 °C','Rate vs 37 °C'),'× '+f(kk/vs.k,2)]],legend:[['#5B665F',T('37 °C (еталон)','37 °C (reference)')],['#8A5CF6',T('поточна температура','current temperature')],['#C6F432','t½']]};
 }};

const ELC=[['NaCl',126.4,0,62],['KCl',149.9,0,66],['CH₃COOH',390.7,1,0]];
const lamOf=(e,C)=>e[2]?e[1]*alphaOf(1.74e-5,C):Math.max(10,e[1]-e[3]*Math.sqrt(C));
VZ.cond={
 init:()=>({e:2,x:-2}),
 ctl:(vs,L,f,T)=>[{k:'e',type:'select',label:T('Електроліт','Electrolyte'),opts:ELC.map((q,i)=>[i,q[0]])},{k:'x',label:T('Концентрація C, моль/л','Concentration C, mol/L'),min:-4,max:-1,step:0.1,fmt:v=>sciT(Math.pow(10,v),1)}],
 draw(vs,L,f,T){
  const e=ELC[vs.e],C=Math.pow(10,vs.x),lam=lamOf(e,C),cols=['#27C4E8','#FF9A1F','#8A5CF6'];
  const cur=ELC.map((q,i)=>{const p=[];for(let x=-4;x<=-0.999;x+=0.1)p.push([x,lamOf(q,Math.pow(10,x))]);return{pts:p,c:cols[i],w:i===vs.e?5:2.5}});
  const svg=SVGW(plot({x0:-4,x1:-1,y0:0,y1:400,xt:[[-4,'10⁻⁴'],[-3,'10⁻³'],[-2,'10⁻²'],[-1,'10⁻¹']],yt:[[0,'0'],[100,'100'],[200,'200'],[300,'300'],[400,'400']],xl:T('C, моль/л (логарифмічна шкала)','C, mol/L (log scale)'),yl:'Λ, S·cm²/mol',curves:cur,pt:[vs.x,lam,'#C6F432'],vx:[[vs.x,'#5B665F']]}),T('Молярна електропровідність залежно від концентрації','Molar conductivity versus concentration'));
  return{svg,read:[[T('Молярна провідність','Molar conductivity'),f(lam,1)+' S·cm²/mol'],[T('Питома провідність','Specific conductivity'),f(lam*C,3)+' '+T('мСм/см','mS/cm')],[T('Гранична провідність','Limiting conductivity'),f(e[1],1)],[T('Ступінь дисоціації','Degree of dissociation'),e[2]?f(lam/e[1]*100,2)+' %':T('≈ 100 % (сильний)','≈ 100 % (strong)')]],legend:ELC.map((q,i)=>[cols[i],q[0]])};
 }};

VZ.surf={
 init:()=>({K:1,C:2}),
 ctl:(vs,L,f,T)=>[{k:'K',label:T('K (спорідненість), л/ммоль','K (affinity), L/mmol'),min:0.1,max:5,step:0.1,fmt:v=>f(v,1)},{k:'C',label:T('Концентрація ПАР C, ммоль/л','Surfactant concentration C, mmol/L'),min:0,max:10,step:0.1,fmt:v=>f(v,1)}],
 draw(vs,L,f,T){
  const th=vs.K*vs.C/(1+vs.K*vs.C),pts=[];for(let c=0;c<=10.001;c+=0.2)pts.push([c,vs.K*c/(1+vs.K*c)*100]);
  const svg=SVGW(plot({x0:0,x1:10,y0:0,y1:100,xt:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[8,'8'],[10,'10']],yt:[[0,'0'],[50,'50'],[100,'100']],xl:T('C, ммоль/л','C, mmol/L'),yl:'θ = Γ/Γ∞, %',curves:[{pts,c:'#8A5CF6'}],hy:[[100,'#5B665F']],pt:[vs.C,th*100,'#C6F432']}),T('Ізотерма Ленгмюра','Langmuir isotherm'));
  const n=Math.round(th*24);let s=`<rect x="0" y="66" width="640" height="48" fill="#27C4E8" opacity=".25"/><line x1="0" y1="66" x2="640" y2="66" stroke="#101820" stroke-width="3"/>`;
  for(let i=0;i<24;i++){const x=30+i*25;s+=i<n?`<line x1="${x}" y1="70" x2="${x}" y2="26" stroke="#101820" stroke-width="3.5" stroke-linecap="round"/><circle cx="${x}" cy="80" r="9" fill="#FFE600" stroke="#101820" stroke-width="2.5"/>`:`<circle cx="${x}" cy="80" r="4" fill="none" stroke="#5B665F" stroke-width="2" stroke-dasharray="3 3"/>`}
  const after=`<svg viewBox="0 0 640 120" style="max-width:640px;min-width:600px" role="img" aria-label="${T('Поверхня води з адсорбованими молекулами ПАР','Water surface with adsorbed surfactant molecules')}">${s}<text x="8" y="108" font-size="13" font-weight="600" fill="#5B665F">${T('вода','water')}</text><text x="8" y="20" font-size="13" font-weight="600" fill="#5B665F">${T('повітря','air')}</text></svg>`;
  return{svg,after,read:[[T('Заповнення поверхні','Surface coverage'),f(th*100,1)+' %'],[T('Зайнято місць','Occupied sites'),n+' / 24'],[T('σ (якісно)','σ (qualitative)'),th<.25?T('майже як у води','near that of water'):th<.7?T('помітно знижений','clearly lowered'):T('мінімальний','at its minimum')]],legend:[['#FFE600',T('голова ПАР (у воді)','surfactant head (in water)')]]};
 }};

const THR=z=>50/Math.pow(z,6);
VZ.dis={
 init:()=>({z:1,c:-1,d:1.5}),
 ctl:(vs,L,f,T)=>[{k:'z',type:'select',label:T('Заряд коагулюючого іона z','Coagulating ion charge z'),opts:[[1,'1 (Na⁺, Cl⁻)'],[2,'2 (Ca²⁺, SO₄²⁻)'],[3,'3 (Al³⁺, PO₄³⁻)']]},{k:'c',label:T('Електроліт C, ммоль/л','Electrolyte C, mmol/L'),min:-2,max:2,step:0.1,fmt:v=>sciT(Math.pow(10,v),1)},{k:'d',label:T('Розмір частинок d, нм','Particle size d, nm'),min:-0.5,max:4,step:0.1,fmt:v=>f(Math.pow(10,v),Math.pow(10,v)<10?1:0)}],
 draw(vs,L,f,T){
  const C=Math.pow(10,vs.c),d=Math.pow(10,vs.d),thr=THR(vs.z),coag=C>=thr,rad=Math.max(3,Math.min(13,2+3*(vs.d+0.5)));
  const cls=d<1?T('істинний розчин','true solution'):d<=100?T('колоїдна система','colloidal system'):T('грубодисперсна (суспензія/емульсія)','coarse (suspension/emulsion)');
  let ps='';
  for(let i=0;i<36;i++){const gx=i%6,gy=Math.floor(i/6),h=(i*2654435761>>>0)%1000/1000,h2=(i*40503>>>0)%1000/1000;
   let x=50+gx*46+(h-.5)*22,y=60+gy*30+(h2-.5)*14;
   if(coag){const gi=Math.floor(gx/2)+3*Math.floor(gy/2),cx=80+(gi%3)*90,cy=85+Math.floor(gi/3)*70,k=(gx%2)+(gy%2)*2;x=cx+(k%2)*rad*1.6-rad*.8;y=cy+Math.floor(k/2)*rad*1.6-rad*.8}
   ps+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" fill="${coag?'#FF9A1F':'#8A5CF6'}" stroke="#101820" stroke-width="2" style="transition:all .4s ease-out"/>`}
  const gx=v=>380+(v+2)/4*220,thx=gx(Math.log10(thr));
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Колоїдні частинки й поріг коагуляції','Colloidal particles and the coagulation threshold')}"><rect x="20" y="30" width="310" height="230" rx="16" fill="#F6F8F4" stroke="#101820" stroke-width="4"/>${ps}<text x="175" y="22" text-anchor="middle" font-size="14" font-weight="800">${coag?T('Коагуляція: частинки злиплись','Coagulation: particles stuck together'):T('Стійкий золь','Stable sol')}</text>
  <text x="490" y="60" text-anchor="middle" font-size="14" font-weight="800">${T('Електроліт vs поріг, ммоль/л','Electrolyte vs threshold, mmol/L')}</text><rect x="380" y="100" width="220" height="22" rx="11" fill="#F6F8F4" stroke="#101820" stroke-width="3"/><rect x="${thx}" y="100" width="${600-thx}" height="22" rx="11" fill="#FF9A1F" opacity=".5"/><line x1="${thx}" y1="90" x2="${thx}" y2="134" stroke="#101820" stroke-width="3" stroke-dasharray="4 3"/><circle cx="${gx(vs.c)}" cy="111" r="10" fill="#C6F432" stroke="#101820" stroke-width="3"/>
  <text x="380" y="154" text-anchor="middle" font-size="13" font-weight="600" fill="#5B665F">0,01</text><text x="600" y="154" text-anchor="middle" font-size="13" font-weight="600" fill="#5B665F">100</text><text x="${thx}" y="82" text-anchor="middle" font-size="13" font-weight="800">γ = ${f(thr,thr<1?2:1)}</text>
  <text x="490" y="200" text-anchor="middle" font-size="16" font-weight="800">${cls}</text><text x="490" y="226" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">${d>=1&&d<=100?T('ефект Тіндаля: є','Tyndall effect: yes'):T('ефект Тіндаля: немає','Tyndall effect: no')}</text></svg>`;
  return{svg,read:[[T('Поріг коагуляції','Coagulation threshold'),f(thr,thr<1?3:1)+' '+T('ммоль/л','mmol/L')],[T('Додано електроліту','Electrolyte added'),f(C,C<1?2:1)+' '+T('ммоль/л','mmol/L')],[T('Стан','State'),coag?T('коагуляція','coagulation'):T('стійкий','stable')],[T('Питома поверхня 6/d','Specific surface 6/d'),sciT(6/(d*1e-9),1)+' '+T('м⁻¹','m⁻¹')]],legend:[['#8A5CF6',T('частинки золю','sol particles')],['#FF9A1F',T('злиплі частинки','coagulated')]]};
 }};

const MON=[['C₂H₄',28.05,'#C6F432'],['C₂H₃Cl',62.50,'#FFE600'],['C₆H₁₀O₅',162.14,'#27C4E8'],['−NH–CHR–CO−',110,'#C9B5FA']];
VZ.hmc={
 init:()=>({m:2,n:1.7}),
 ctl:(vs,L,f,T)=>[{k:'m',type:'select',label:T('Ланка (мономер)','Repeating unit (monomer)'),opts:[[0,T('етилен → поліетилен','ethylene → polyethylene')],[1,T('вінілхлорид → ПВХ','vinyl chloride → PVC')],[2,T('глюкоза → крохмаль/целюлоза','glucose → starch/cellulose')],[3,T('амінокислота → білок','amino acid → protein')]]},{k:'n',label:T('Ступінь полімеризації n','Degree of polymerisation n'),min:0,max:3.5,step:0.05,fmt:v=>f(Math.round(Math.pow(10,v)),0)}],
 draw(vs,L,f,T){
  const m=MON[vs.m],n=Math.max(1,Math.round(Math.pow(10,vs.n))),M=n*m[1],pi=10/M*1000*8.314*298;
  const show=Math.min(n,45);let ch='',pts=[];
  for(let i=0;i<show;i++){const row=Math.floor(i/15),col=i%15,x=45+(row%2?14-col:col)*38,y=60+row*70;pts.push([x,y])}
  ch+=`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join('')}" fill="none" stroke="#101820" stroke-width="3.5"/>`;
  pts.forEach(p=>{ch+=`<circle cx="${p[0]}" cy="${p[1]}" r="12" fill="${m[2]}" stroke="#101820" stroke-width="3"/>`});
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Ланцюг полімеру з n ланок','A polymer chain of n units')}">${ch}<text x="320" y="255" text-anchor="middle" font-size="16" font-weight="800">${n>45?T('показано 45 ланок із ','45 of ')+f(n,0)+T(' ланок',' units shown'):f(n,0)+' '+T('ланок','units')}</text></svg>`;
  return{svg,read:[[T('Маса ланки','Unit mass'),f(m[1],2)],[T('Число ланок','Number of units'),f(n,0)],[T('Молярна маса','Molar mass'),M<1e6?f(M,0):sciT(M,2)],[T('Осмотичний тиск (10 г/л, 25 °C)','Osmotic pressure (10 g/L, 25 °C)'),f(pi,pi<10?2:0)+' '+T('Па','Pa')],[T('Клас','Class'),n<20?T('олігомер','oligomer'):T('полімер (ВМС)','polymer')]],legend:[[m[2],m[0]]]};
 }};
