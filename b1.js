'use strict';
/* b1: Т1 s/p-елементи, Т2 d-елементи, Т3 комплексні сполуки, Т5 розчини електролітів */
const SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹';const sup=n=>String(n).split('').map(c=>SUPD[+c]).join('');

TOPICS.push(
{id:'sp',
 uk:{t:'Біогенні s- та p-елементи',s:'Na, K, Ca, Mg, Cl, I: роль в організмі',
  th:['<p><b>s-Елементи</b> (Na, K, Mg, Ca) створюють «електричну» основу життя: різниця концентрацій іонів по обидва боки мембрани керує нервами, м’язами й серцем. <b>p-Елементи</b> (C, N, O, P, S, Cl, I, F) будують білки, нуклеїнові кислоти й гормони.</p>',
  '<p>Рівноважний потенціал іона на мембрані дає <b>рівняння Нернста</b>:</p><p class="m"><span class="hl now">E = (RT / zF) · ln([X]<sub>зовн</sub> / [X]<sub>внутр</sub>)</span></p><p>При 37 °C для z = 1: <span class="m"><span class="hl now">E ≈ 61,5 · lg([X]<sub>зовн</sub> / [X]<sub>внутр</sub>)</span></span> мВ.</p>',
  '<ul><li><b>Na<sup>+</sup></b>: ззовні ≈ 145, всередині ≈ 12 ммоль/л. <b>K<sup>+</sup></b>: ззовні ≈ 4,5, всередині ≈ 140 ммоль/л.</li><li><b>Na<sup>+</sup>/K<sup>+</sup>-АТФаза</b> виносить 3 Na<sup>+</sup> і вносить 2 K<sup>+</sup>, підтримуючи ці градієнти.</li><li><b>Ca<sup>2+</sup></b>: ззовні ≈ 1,2, у цитоплазмі лише ≈ 10<sup>−4</sup> ммоль/л — тому короткий вхід кальцію працює як сигнал (скорочення м’яза).</li></ul>',
  '<ul><li><b>Ca</b>: кістки (гідроксиапатит Ca<sub>5</sub>(PO<sub>4</sub>)<sub>3</sub>OH), зсідання крові. <b>Mg</b>: кофактор ферментів АТФ.</li><li><b>I</b>: гормони щитоподібної залози T<sub>3</sub> і T<sub>4</sub>; <b>F</b>: емаль (фторапатит); <b>Cl<sup>−</sup></b>: основний аніон плазми, HCl шлункового соку (pH 1–2).</li></ul>'],
  mn:'«Натрій назовні, калій усередину»: Na⁺ ззовні клітини, K⁺ всередині; Nernst: lg-відношення × 61,5 мВ.'},
 en:{t:'Biogenic s- and p-elements',s:'Na, K, Ca, Mg, Cl, I in the body',
  th:['<p><b>s-Elements</b> (Na, K, Mg, Ca) form the “electrical” basis of life: ion concentration differences across a membrane drive nerves, muscles and the heart. <b>p-Elements</b> (C, N, O, P, S, Cl, I, F) build proteins, nucleic acids and hormones.</p>',
  '<p>The equilibrium potential of an ion across a membrane is given by the <b>Nernst equation</b>:</p><p class="m"><span class="hl now">E = (RT / zF) · ln([X]<sub>out</sub> / [X]<sub>in</sub>)</span></p><p>At 37 °C for z = 1: <span class="m"><span class="hl now">E ≈ 61.5 · lg([X]<sub>out</sub> / [X]<sub>in</sub>)</span></span> mV.</p>',
  '<ul><li><b>Na<sup>+</sup></b>: outside ≈ 145, inside ≈ 12 mmol/L. <b>K<sup>+</sup></b>: outside ≈ 4.5, inside ≈ 140 mmol/L.</li><li>The <b>Na<sup>+</sup>/K<sup>+</sup>-ATPase</b> pumps 3 Na<sup>+</sup> out and 2 K<sup>+</sup> in, maintaining these gradients.</li><li><b>Ca<sup>2+</sup></b>: ≈ 1.2 outside but only ≈ 10<sup>−4</sup> mmol/L in the cytosol, so a brief calcium influx works as a signal (muscle contraction).</li></ul>',
  '<ul><li><b>Ca</b>: bone (hydroxyapatite Ca<sub>5</sub>(PO<sub>4</sub>)<sub>3</sub>OH), blood clotting. <b>Mg</b>: cofactor of ATP-dependent enzymes.</li><li><b>I</b>: thyroid hormones T<sub>3</sub> and T<sub>4</sub>; <b>F</b>: enamel (fluorapatite); <b>Cl<sup>−</sup></b>: main plasma anion, gastric HCl (pH 1–2).</li></ul>'],
  mn:'“Sodium stays out, potassium goes in”: Na⁺ outside the cell, K⁺ inside; Nernst: lg of the ratio × 61.5 mV.'}},
{id:'dd',
 uk:{t:'Біогенні d-елементи',s:'Fe, Cu, Zn, Mn, Co: будова й роль',
  th:['<p>У <b>d-елементів</b> електрони заповнюють передостанній 3d-підрівень. Тому вони мають змінні ступені окиснення (Fe<sup>2+</sup>/Fe<sup>3+</sup>, Cu<sup>+</sup>/Cu<sup>2+</sup>), утворюють комплекси й часто мають <b>неспарені електрони</b>.</p>',
  '<p>Конфігурації: Fe — [Ar] 3d<sup>6</sup>4s<sup>2</sup>; Cr — [Ar] 3d<sup>5</sup>4s<sup>1</sup> і Cu — [Ar] 3d<sup>10</sup>4s<sup>1</sup> («провал» електрона, бо напівзаповнений і заповнений d-рівні стійкі). Катіони втрачають електрони спершу з <b>4s</b>.</p><p class="m"><span class="hl now">μ = √(n(n + 2))</span> магнетона Бора, де n — число неспарених електронів.</p>',
  '<ul><li><b>Fe</b>: гемоглобін (O<sub>2</sub>), цитохроми. <b>Cu</b>: цитохромоксидаза, церулоплазмін. <b>Zn</b>: ≈ 300 ферментів, інсулін. <b>Co</b>: вітамін B<sub>12</sub>. <b>Mn</b>, <b>Mo</b>: окисно-відновні ферменти.</li><li>Гемоглобін містить ≈ 0,34 % Fe (4 атоми Fe у молекулі).</li></ul>'],
  mn:'«Спершу 4s, потім 3d»: катіон віддає електрони з 4s раніше, ніж з 3d. Хунд: по одному у кожну клітинку.'},
 en:{t:'Biogenic d-elements',s:'Fe, Cu, Zn, Mn, Co: structure and role',
  th:['<p>In <b>d-elements</b> electrons fill the penultimate 3d sublevel. As a result they show variable oxidation states (Fe<sup>2+</sup>/Fe<sup>3+</sup>, Cu<sup>+</sup>/Cu<sup>2+</sup>), form complexes and often have <b>unpaired electrons</b>.</p>',
  '<p>Configurations: Fe — [Ar] 3d<sup>6</sup>4s<sup>2</sup>; Cr — [Ar] 3d<sup>5</sup>4s<sup>1</sup> and Cu — [Ar] 3d<sup>10</sup>4s<sup>1</sup> (half-filled and filled d shells are extra stable). Cations lose electrons from <b>4s</b> first.</p><p class="m"><span class="hl now">μ = √(n(n + 2))</span> Bohr magnetons, where n is the number of unpaired electrons.</p>',
  '<ul><li><b>Fe</b>: haemoglobin (O<sub>2</sub>), cytochromes. <b>Cu</b>: cytochrome oxidase, ceruloplasmin. <b>Zn</b>: ≈ 300 enzymes, insulin. <b>Co</b>: vitamin B<sub>12</sub>. <b>Mn</b>, <b>Mo</b>: redox enzymes.</li><li>Haemoglobin contains ≈ 0.34 % Fe (4 Fe atoms per molecule).</li></ul>'],
  mn:'“4s leaves first, then 3d”: a cation loses 4s electrons before 3d. Hund: one electron per box first.'}},
{id:'cx',
 uk:{t:'Комплексні сполуки',s:'Центральний іон, ліганди, координація',
  th:['<p>У комплексі <b>центральний іон</b> (комплексоутворювач, зазвичай катіон d-металу) оточений <b>лігандами</b>, які мають неподілену пару електронів (NH<sub>3</sub>, H<sub>2</sub>O, CN<sup>−</sup>, Cl<sup>−</sup>). Число сполучень ліганда з іоном — <b>координаційне число</b>.</p>',
  '<p>Формула: K<sub>4</sub>[Fe(CN)<sub>6</sub>] — <b>внутрішня сфера</b> [Fe(CN)<sub>6</sub>]<sup>4−</sup> у дужках, <b>зовнішня</b> — 4 K<sup>+</sup>. Заряд комплексу — сума зарядів іона й лігандів:</p><p class="m"><span class="hl now">z = z(M) + Σ z(L)</span></p>',
  '<p>Стійкість комплексу — через <b>константу нестійкості</b> (чим менша, тим міцніший комплекс):</p><p class="m"><span class="hl now">[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> ⇌ Ag<sup>+</sup> + 2NH<sub>3</sub>, K<sub>н</sub> = [Ag<sup>+</sup>][NH<sub>3</sub>]<sup>2</sup> / [комплекс]</span></p>',
  '<ul><li><b>Хелати</b> — ліганд захоплює іон кількома атомами, як «клешня»: гем у гемоглобіні, ЕДТА (виводить Pb<sup>2+</sup>, Ca<sup>2+</sup>).</li><li><b>Цисплатин</b> [PtCl<sub>2</sub>(NH<sub>3</sub>)<sub>2</sub>] — протипухлинний препарат; <b>берлінська блакить</b> і K<sub>4</sub>[Fe(CN)<sub>6</sub>]: ціанід «зв’язаний», тому не отруйний.</li></ul>'],
  mn:'«Сума зарядів»: заряд комплексу = заряд іона + заряди лігандів; NH₃ і H₂O нейтральні, CN⁻ і Cl⁻ дають −1.'},
 en:{t:'Coordination compounds',s:'Central ion, ligands, coordination',
  th:['<p>In a complex a <b>central ion</b> (usually a d-metal cation) is surrounded by <b>ligands</b> that carry a lone pair (NH<sub>3</sub>, H<sub>2</sub>O, CN<sup>−</sup>, Cl<sup>−</sup>). The number of ligand attachments to the ion is the <b>coordination number</b>.</p>',
  '<p>Formula: K<sub>4</sub>[Fe(CN)<sub>6</sub>] — the <b>inner sphere</b> [Fe(CN)<sub>6</sub>]<sup>4−</sup> is in brackets, the <b>outer sphere</b> is 4 K<sup>+</sup>. The charge of the complex is the sum of the ion and ligand charges:</p><p class="m"><span class="hl now">z = z(M) + Σ z(L)</span></p>',
  '<p>Stability is described by the <b>instability constant</b> (the smaller it is, the stronger the complex):</p><p class="m"><span class="hl now">[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> ⇌ Ag<sup>+</sup> + 2NH<sub>3</sub>, K<sub>inst</sub> = [Ag<sup>+</sup>][NH<sub>3</sub>]<sup>2</sup> / [complex]</span></p>',
  '<ul><li><b>Chelates</b> — a ligand grips the ion with several atoms like a claw: haem in haemoglobin, EDTA (removes Pb<sup>2+</sup>, Ca<sup>2+</sup>).</li><li><b>Cisplatin</b> [PtCl<sub>2</sub>(NH<sub>3</sub>)<sub>2</sub>] is an anticancer drug; in K<sub>4</sub>[Fe(CN)<sub>6</sub>] cyanide is “locked in” the complex, so it is not poisonous.</li></ul>'],
  mn:'“Sum of charges”: complex charge = ion charge + ligand charges; NH₃ and H₂O are neutral, CN⁻ and Cl⁻ give −1.'}},
{id:'el',
 uk:{t:'Розчини електролітів',s:'Ступінь дисоціації, іонна сила, активність',
  th:['<p><b>Сильні електроліти</b> (HCl, NaOH, більшість солей) дисоціюють майже повністю; <b>слабкі</b> (CH<sub>3</sub>COOH, NH<sub>3</sub>·H<sub>2</sub>O) — частково. Частку розпавшихся молекул дає <b>ступінь дисоціації</b> α.</p>',
  '<p><b>Закон розведення Оствальда</b> для слабкого електроліту:</p><p class="m"><span class="hl now">K = α²C / (1 − α) ≈ α²C</span></p><p>Тобто що розведеніший розчин, то більший α.</p>',
  '<p>У сильних електролітах іони «заважають» одне одному, тому ефективна концентрація — <b>активність</b> a = γ·C. Вплив іонів описує <b>іонна сила</b>:</p><p class="m"><span class="hl now">I = ½ Σ C<sub>i</sub> z<sub>i</sub>²</span> &nbsp; <span class="hl now">lg γ = −0,51 z² √I</span></p>',
  '<ul><li>Ізотонічний коефіцієнт Вант-Гоффа: i = 1 + α(ν − 1), де ν — число іонів з однієї формульної одиниці.</li><li>Гідроліз солей: сіль слабкої кислоти й сильної основи дає лужне середовище (CH<sub>3</sub>COONa), слабкої основи й сильної кислоти — кисле (NH<sub>4</sub>Cl).</li></ul>'],
  mn:'«Розведи — розпадеться»: чим менша концентрація слабкого електроліту, тим більший α (Оствальд).'},
 en:{t:'Electrolyte solutions',s:'Degree of dissociation, ionic strength, activity',
  th:['<p><b>Strong electrolytes</b> (HCl, NaOH, most salts) dissociate almost completely; <b>weak</b> ones (CH<sub>3</sub>COOH, NH<sub>3</sub>·H<sub>2</sub>O) only partly. The fraction of molecules that dissociate is the <b>degree of dissociation</b> α.</p>',
  '<p><b>Ostwald dilution law</b> for a weak electrolyte:</p><p class="m"><span class="hl now">K = α²C / (1 − α) ≈ α²C</span></p><p>So the more dilute the solution, the larger α.</p>',
  '<p>In strong electrolytes ions interfere with each other, so the effective concentration is the <b>activity</b> a = γ·C. The influence of the ions is described by <b>ionic strength</b>:</p><p class="m"><span class="hl now">I = ½ Σ C<sub>i</sub> z<sub>i</sub>²</span> &nbsp; <span class="hl now">lg γ = −0.51 z² √I</span></p>',
  '<ul><li>Van’t Hoff factor: i = 1 + α(ν − 1), where ν is the number of ions per formula unit.</li><li>Salt hydrolysis: a salt of a weak acid and strong base gives an alkaline solution (CH<sub>3</sub>COONa), of a weak base and strong acid an acidic one (NH<sub>4</sub>Cl).</li></ul>'],
  mn:'“Dilute and it breaks apart”: the lower the concentration of a weak electrolyte, the larger α (Ostwald).'}}
);

Object.assign(X,{
sp:{
 plain:['Клітина — як акумулятор: усередині багато K⁺, ззовні багато Na⁺. Різниця концентрацій створює напругу на мембрані, яку виміряти можна за рівнянням Нернста.','A cell is like a battery: lots of K⁺ inside, lots of Na⁺ outside. The concentration difference creates a voltage across the membrane, which the Nernst equation predicts.'],
 med:['Підвищений K⁺ у крові (гіперкаліємія) зменшує різницю концентрацій, тому мембранний потенціал стає менш від’ємним, а серце може зупинитися. Тому калій не вводять струминно, а лише повільною інфузією.','High blood K⁺ (hyperkalaemia) shrinks the concentration difference, so the membrane potential becomes less negative and the heart can stop. That is why potassium is never given as a quick bolus but as a slow infusion.'],
 terms:[['Мембранний потенціал','Різниця електричних потенціалів між внутрішньою й зовнішньою сторонами мембрани (у спокої ≈ −70…−90 мВ).','Membrane potential','Electric potential difference across the membrane (≈ −70…−90 mV at rest).'],['Рівняння Нернста','Потенціал, при якому потік іона через мембрану врівноважений: E = 61,5 · lg(зовн/внутр) / z.','Nernst equation','Potential at which the flux of an ion across the membrane is balanced: E = 61.5 · lg(out/in) / z.'],['Na⁺/K⁺-АТФаза','Насос, що витрачає АТФ, щоб підтримувати різницю Na⁺ і K⁺.','Na⁺/K⁺-ATPase','A pump that spends ATP to maintain the Na⁺ and K⁺ gradients.'],['Гіперкаліємія','K⁺ у плазмі вище норми (> 5,5 ммоль/л): небезпечна для серця.','Hyperkalaemia','Plasma K⁺ above normal (> 5.5 mmol/L): dangerous for the heart.']],
 mist:[['Забувають поділити на z: для двозарядного Ca²⁺ потенціал удвічі менший на одиницю lg.','Forgetting to divide by z: for doubly charged Ca²⁺ the potential per unit of lg is halved.'],['Плутають знак: це відношення «зовні / всередині», а не навпаки.','Mixing the ratio: it is “outside / inside”, not the other way round.']],
 ex:[{q:['Всередині клітини K⁺ 140 ммоль/л, ззовні 5 ммоль/л. Знайдіть E(K⁺) при 37 °C.','Inside the cell K⁺ is 140 mmol/L, outside 5 mmol/L. Find E(K⁺) at 37 °C.'],
  st:[[['z = +1, [K⁺]зовн / [K⁺]внутр = 5 / 140 = 0,0357','z = +1, [K⁺]out / [K⁺]in = 5 / 140 = 0.0357'],['Спершу відношення: зовні поділити на всередині.','First the ratio: outside divided by inside.']],[['lg 0,0357 = −1,447','lg 0.0357 = −1.447'],['Десятковий логарифм від’ємний, бо відношення менше за 1.','The decimal log is negative because the ratio is below 1.']],[['E = 61,5 · (−1,447) ≈ −89 мВ','E = 61.5 · (−1.447) ≈ −89 mV'],['Помножуємо на 61,5 мВ (і ділимо на z = 1).','Multiply by 61.5 mV (and divide by z = 1).']]],
  a:['Відповідь: E(K⁺) ≈ −89 мВ.','Answer: E(K⁺) ≈ −89 mV.']}],
 chk:[['Чому в спокої мембрана «ближча» до E(K⁺)?','Бо в спокої мембрана найбільш проникна для K⁺.','Why is the resting membrane closest to E(K⁺)?','Because at rest the membrane is most permeable to K⁺.'],['Що буде з E(K⁺), якщо [K⁺]зовн зросте?','Стане менш від’ємним (деполяризація).','What happens to E(K⁺) if [K⁺]out rises?','It becomes less negative (depolarisation).']]},
dd:{
 plain:['d-Елементи мають електрони на d-орбіталях, і саме вони роблять метали «гнучкими»: Fe легко переходить між Fe²⁺ і Fe³⁺, тому переносить кисень і електрони.','d-Elements have electrons in d orbitals, and these make the metals “flexible”: Fe switches easily between Fe²⁺ and Fe³⁺, so it can carry oxygen and electrons.'],
 med:['Fe²⁺ у гемі зв’язує O₂; Fe³⁺ у метгемоглобіні вже не переносить кисень (метгемоглобінемія). Кількість неспарених електронів визначає магнітні властивості: окси- і дезоксигемоглобін відрізняються за магнітною поведінкою.','Fe²⁺ in haem binds O₂; Fe³⁺ in methaemoglobin no longer carries oxygen (methaemoglobinaemia). The number of unpaired electrons sets the magnetic behaviour: oxy- and deoxyhaemoglobin differ in magnetism.'],
 terms:[['Правило Хунда','Електрони займають орбіталі підрівня по одному з однаковим спіном, і лише потім утворюють пари.','Hund’s rule','Electrons occupy the orbitals of a sublevel singly with parallel spins before pairing up.'],['Неспарений електрон','Електрон, що сам на орбіталі; створює парамагнетизм.','Unpaired electron','An electron alone in an orbital; causes paramagnetism.'],['Парамагнетик','Речовина, що втягується в магнітне поле (є неспарені електрони).','Paramagnetic','A substance drawn into a magnetic field (has unpaired electrons).'],['Змінний ступінь окиснення','Здатність d-елемента утворювати кілька катіонів (Fe²⁺, Fe³⁺).','Variable oxidation state','Ability of a d-element to form several cations (Fe²⁺, Fe³⁺).']],
 mist:[['Віднімають електрони спершу з 3d, а не з 4s.','Removing electrons from 3d first instead of 4s.'],['Забувають, що Cr і Cu мають «провал» електрона з 4s на 3d.','Forgetting that Cr and Cu promote an electron from 4s to 3d.']],
 ex:[{q:['Скільки неспарених електронів у Fe³⁺ і чому дорівнює μ(spin-only)?','How many unpaired electrons does Fe³⁺ have and what is μ (spin-only)?'],
  st:[[['Fe: [Ar] 3d⁶4s²; Fe³⁺ втрачає 4s² і ще один 3d електрон → 3d⁵','Fe: [Ar] 3d⁶4s²; Fe³⁺ loses 4s² and one 3d electron → 3d⁵'],['Спершу йдуть електрони 4s, потім з 3d.','The 4s electrons leave first, then one from 3d.']],[['3d⁵: п’ять клітинок, у кожній по одному електрону, n = 5','3d⁵: five boxes with one electron each, n = 5'],['За правилом Хунда пари не утворюються, поки є вільні клітинки.','By Hund’s rule no pairs form while free boxes remain.']],[['μ = √(5·7) = √35 ≈ 5,92 μB','μ = √(5·7) = √35 ≈ 5.92 μB'],['Підставляємо n у μ = √(n(n+2)).','Plug n into μ = √(n(n+2)).']]],
  a:['Відповідь: 5 неспарених електронів, μ ≈ 5,9 μB.','Answer: 5 unpaired electrons, μ ≈ 5.9 μB.']}],
 chk:[['Чому Cu має конфігурацію 3d¹⁰4s¹, а не 3d⁹4s²?','Заповнений 3d-підрівень стійкіший.','Why is Cu 3d¹⁰4s¹ and not 3d⁹4s²?','A completely filled 3d sublevel is more stable.'],['Чи парамагнітний Zn²⁺?','Ні: 3d¹⁰, неспарених електронів нема.','Is Zn²⁺ paramagnetic?','No: 3d¹⁰, no unpaired electrons.']]},
cx:{
 plain:['Комплекс — це «іон у кошику з лігандів». Ліганди своїми парами електронів прикріплюються до іона, а число прикріплень — координаційне число.','A complex is an “ion in a basket of ligands”. Ligands attach to the ion with their electron pairs, and the number of attachments is the coordination number.'],
 med:['Платина цисплатину зв’язується з ДНК пухлинних клітин. ЕДТА утворює міцні хелати з Pb²⁺ і Ca²⁺ — його застосовують при отруєнні свинцем. Вітамін B₁₂ — комплекс кобальту.','The platinum of cisplatin binds to the DNA of tumour cells. EDTA forms strong chelates with Pb²⁺ and Ca²⁺ and is used in lead poisoning. Vitamin B₁₂ is a cobalt complex.'],
 terms:[['Комплексоутворювач','Центральний іон (зазвичай катіон d-металу).','Central ion','The metal ion at the centre (usually a d-metal cation).'],['Ліганд','Частинка з неподіленою парою електронів: NH₃, H₂O, CN⁻, Cl⁻.','Ligand','A species with a lone pair: NH₃, H₂O, CN⁻, Cl⁻.'],['Координаційне число','Скільки зв’язків ліганд–іон утворено (2, 4, 6).','Coordination number','How many ligand–ion bonds are formed (2, 4, 6).'],['Константа нестійкості','Міра розпаду комплексу: чим менша, тим стійкіший.','Instability constant','Measure of complex dissociation: the smaller, the more stable.']],
 mist:[['Плутають заряд комплексу із зарядом іона: треба додати заряди лігандів.','Confusing the complex charge with the ion charge: ligand charges must be added.'],['Рахують K⁺ у зовнішній сфері як частину комплексу.','Counting outer-sphere K⁺ as part of the complex.']],
 ex:[{q:['Знайдіть ступінь окиснення заліза в K₃[Fe(CN)₆].','Find the oxidation state of iron in K₃[Fe(CN)₆].'],
  st:[[['3 іони K⁺ → заряд комплексного іона −3: [Fe(CN)₆]³⁻','3 K⁺ ions → the complex ion has charge −3: [Fe(CN)₆]³⁻'],['Сполука нейтральна, тому комплекс врівноважує зовнішню сферу.','The compound is neutral, so the complex balances the outer sphere.']],[['6 лігандів CN⁻ дають 6·(−1) = −6','6 CN⁻ ligands give 6·(−1) = −6'],['Кожен ціанід несе заряд −1.','Each cyanide carries charge −1.']],[['x + (−6) = −3, звідси x = +3','x + (−6) = −3, so x = +3'],['Заряд комплексу = заряд іона + заряди лігандів.','Complex charge = ion charge + ligand charges.']]],
  a:['Відповідь: Fe(+3).','Answer: Fe(+3).']}],
 chk:[['Яке координаційне число в [Cu(NH₃)₄]²⁺?','4.','What is the coordination number in [Cu(NH₃)₄]²⁺?','4.'],['Що міцніший: комплекс з K_н = 10⁻³⁷ чи 10⁻⁸?','З 10⁻³⁷ (менша K_н — менше розпаду).','Which is stronger: K_inst = 10⁻³⁷ or 10⁻⁸?','10⁻³⁷ (smaller K_inst means less dissociation).']]},
el:{
 plain:['Сильний електроліт у воді «розсипається» на іони майже весь. Слабкий — лише трохи; решта лишається молекулами. Розбавляючи, ми допомагаємо слабкому розпастися.','A strong electrolyte breaks into ions almost entirely in water. A weak one only a little; the rest stay as molecules. Diluting helps a weak electrolyte dissociate.'],
 med:['Плазма крові — розчин електролітів з іонною силою ≈ 0,15 моль/л. Від іонної сили залежать активності іонів, тому лабораторні прилади вимірюють саме активності (іон-селективні електроди K⁺, Na⁺, Ca²⁺).','Blood plasma is an electrolyte solution with ionic strength ≈ 0.15 mol/L. Ion activities depend on it, which is why analysers measure activities (ion-selective electrodes for K⁺, Na⁺, Ca²⁺).'],
 terms:[['Ступінь дисоціації α','Частка молекул, що розпалися на іони (0…1 або %).','Degree of dissociation α','Fraction of molecules that dissociated into ions (0…1 or %).'],['Іонна сила I','I = ½ Σ C z²: міра сумарного електричного поля іонів.','Ionic strength I','I = ½ Σ C z²: a measure of the total electric field of the ions.'],['Активність a','Ефективна концентрація: a = γC.','Activity a','Effective concentration: a = γC.'],['Ізотонічний коефіцієнт i','Скільки разів «частинок» більше, ніж формульних одиниць.','Van’t Hoff factor i','How many times more particles than formula units.']],
 mist:[['Беруть C у мг/л замість моль/л.','Using C in mg/L instead of mol/L.'],['Для CaCl₂ рахують I = C, а не 3C (z² для Ca²⁺ дорівнює 4).','Using I = C for CaCl₂ instead of 3C (z² for Ca²⁺ is 4).']],
 ex:[{q:['Яка іонна сила розчину CaCl₂ з C = 0,01 моль/л?','What is the ionic strength of 0.01 mol/L CaCl₂?'],
  st:[[['CaCl₂ → Ca²⁺ + 2Cl⁻: [Ca²⁺] = 0,01; [Cl⁻] = 0,02','CaCl₂ → Ca²⁺ + 2Cl⁻: [Ca²⁺] = 0.01; [Cl⁻] = 0.02'],['Кожна формульна одиниця дає 1 катіон і 2 аніони.','Each formula unit gives 1 cation and 2 anions.']],[['I = ½ (0,01·2² + 0,02·1²)','I = ½ (0.01·2² + 0.02·1²)'],['Кожну концентрацію множимо на z².','Each concentration is multiplied by z².']],[['I = ½ (0,04 + 0,02) = 0,03 моль/л','I = ½ (0.04 + 0.02) = 0.03 mol/L'],['Підсумовуємо й беремо половину.','Add up and take one half.']]],
  a:['Відповідь: I = 0,03 моль/л (= 3C).','Answer: I = 0.03 mol/L (= 3C).']}],
 chk:[['Як зміниться α слабкої кислоти при розведенні?','Зросте.','How does α of a weak acid change on dilution?','It increases.'],['Чому дорівнює I для NaCl з C?','I = C.','What is I for NaCl of concentration C?','I = C.']]}
});

Object.assign(G,{
sp:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),o=U.pick(r,[3,4,5,6.5,8]),E=RT37*Math.log10(o/140);
 return{q:L==='uk'?`У клітині K<sup>+</sup> 140 ммоль/л, у міжклітинній рідині ${f(o,1)} ммоль/л. Розрахуйте рівноважний потенціал K<sup>+</sup> при 37 °C (E = 61,5·lg(зовн/внутр) мВ).`:`Cell K<sup>+</sup> is 140 mmol/L, extracellular K<sup>+</sup> is ${f(o,1)} mmol/L. Calculate the K<sup>+</sup> equilibrium potential at 37 °C (E = 61.5·lg(out/in) mV).`,
 ans:E,unit:L==='uk'?'мВ':'mV',abs:1.5,d:1,steps:[`[K<sup>+</sup>]<sub>${L==='uk'?'зовн':'out'}</sub> / [K<sup>+</sup>]<sub>${L==='uk'?'внутр':'in'}</sub> = ${f(o,1)} / 140 = ${f(o/140,4)}`,`E = 61,5 · lg ${f(o/140,4)} = ${f(E,1)} ${L==='uk'?'мВ':'mV'}`.replace('61,5',L==='uk'?'61,5':'61.5')],
 hints:L==='uk'?['Відношення — зовні поділити на всередині.','E = 61,5 · lg(відношення); для K⁺ z = 1.']:['The ratio is outside divided by inside.','E = 61.5 · lg(ratio); for K⁺ z = 1.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),c=U.pick(r,[2.2,2.4,2.5,2.6]),ans=c*40.08/10;
 return{q:L==='uk'?`Загальний кальцій сироватки становить ${f(c,1)} ммоль/л. Виразіть його в мг/дл (M(Ca) = 40,08 г/моль).`:`Total serum calcium is ${f(c,1)} mmol/L. Express it in mg/dL (M(Ca) = 40.08 g/mol).`,
 ans,unit:L==='uk'?'мг/дл':'mg/dL',rel:.02,d:2,steps:L==='uk'?[`${f(c,1)} ммоль/л · 40,08 г/моль = ${f(c*40.08,1)} мг/л`,`1 дл = 0,1 л, тому ділимо на 10: ${f(ans,2)} мг/дл`]:[`${f(c,1)} mmol/L · 40.08 g/mol = ${f(c*40.08,1)} mg/L`,`1 dL = 0.1 L, so divide by 10: ${f(ans,2)} mg/dL`],
 hints:L==='uk'?['ммоль/л × г/моль = мг/л.','У літрі 10 децилітрів.']:['mmol/L × g/mol = mg/L.','A litre has 10 decilitres.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),m=U.pick(r,[20,30,40,50]),ans=m*1000*126.90/214.00;
 return{q:L==='uk'?`Йодована сіль містить ${f(m,0)} мг KIO<sub>3</sub> на 1 кг. Скільки мкг йоду в 1 кг солі? (M(KIO<sub>3</sub>) = 214,0; Ar(I) = 126,9)`:`Iodised salt contains ${f(m,0)} mg KIO<sub>3</sub> per kg. How many µg of iodine are in 1 kg of salt? (M(KIO<sub>3</sub>) = 214.0; Ar(I) = 126.9)`,
 ans,unit:L==='uk'?'мкг':'µg',rel:.02,d:0,steps:L==='uk'?[`w(I) = 126,9 / 214,0 = 0,593`,`m(I) = ${f(m,0)} мг · 0,593 = ${f(m*0.593,1)} мг = ${f(ans,0)} мкг`]:[`w(I) = 126.9 / 214.0 = 0.593`,`m(I) = ${f(m,0)} mg · 0.593 = ${f(m*0.593,1)} mg = ${f(ans,0)} µg`],
 hints:L==='uk'?['Масова частка йоду в KIO₃ = Ar(I) / M.','1 мг = 1000 мкг.']:['Mass fraction of iodine in KIO₃ = Ar(I) / M.','1 mg = 1000 µg.']}}],
dd:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),IO=U.pick(r,[['Fe²⁺',6,4],['Fe³⁺',5,5],['Mn²⁺',5,5],['Co²⁺',7,3],['Cu²⁺',9,1],['Ni²⁺',8,2],['Cr³⁺',3,3]]);
 return{q:L==='uk'?`Скільки неспарених електронів у іона ${IO[0]}? (підказка: його d-підрівень містить ${IO[1]} електронів)`:`How many unpaired electrons does ${IO[0]} have? (hint: its d sublevel holds ${IO[1]} electrons)`,
 ans:IO[2],unit:'',abs:.01,d:0,steps:L==='uk'?[`d${sup(IO[1])}: п’ять орбіталей, спершу по одному електрону`,`Неспарених: ${IO[1]<=5?IO[1]:'10 − '+IO[1]} = ${IO[2]}`]:[`d${sup(IO[1])}: five orbitals, one electron each first`,`Unpaired: ${IO[1]<=5?IO[1]:'10 − '+IO[1]} = ${IO[2]}`],
 hints:L==='uk'?['Правило Хунда: спершу заповнюємо всі 5 клітинок по одному.','Якщо електронів більше 5, неспарених 10 − n.']:['Hund’s rule: fill all 5 boxes singly first.','With more than 5 electrons, unpaired = 10 − n.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),n=U.pick(r,[1,2,3,4,5]),mu=Math.sqrt(n*(n+2));
 return{q:L==='uk'?`Іон має ${n} неспарен${n===1?'ий електрон':n<5?'і електрони':'их електронів'}. Розрахуйте магнітний момент μ (spin-only) у магнетонах Бора.`:`An ion has ${n} unpaired electron${n===1?'':'s'}. Calculate the spin-only magnetic moment μ in Bohr magnetons.`,
 ans:mu,unit:'μB',abs:.05,d:2,steps:[`μ = √(n(n+2)) = √(${n}·${n+2}) = √${n*(n+2)}`,`μ = ${f(mu,2)} μB`],
 hints:L==='uk'?['Формула: μ = √(n(n+2)).','Підставте n і візьміть корінь.']:['Formula: μ = √(n(n+2)).','Plug in n and take the root.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),c=U.pick(r,[120,140,150,160]),ans=c*5*0.0034;
 return{q:L==='uk'?`Концентрація гемоглобіну ${f(c,0)} г/л, об’єм крові 5 л, масова частка заліза в гемоглобіні 0,34 %. Скільки грамів заліза міститься в гемоглобіні крові?`:`Haemoglobin concentration is ${f(c,0)} g/L, blood volume 5 L, iron mass fraction in haemoglobin 0.34 %. How many grams of iron are in the blood haemoglobin?`,
 ans,unit:L==='uk'?'г':'g',rel:.03,d:2,steps:L==='uk'?[`m(Hb) = ${f(c,0)} г/л · 5 л = ${f(c*5,0)} г`,`m(Fe) = ${f(c*5,0)} · 0,0034 = ${f(ans,2)} г`]:[`m(Hb) = ${f(c,0)} g/L · 5 L = ${f(c*5,0)} g`,`m(Fe) = ${f(c*5,0)} · 0.0034 = ${f(ans,2)} g`],
 hints:L==='uk'?['Спочатку маса гемоглобіну: C · V.','Потім помножте на 0,0034 (0,34 %).']:['First the mass of haemoglobin: C · V.','Then multiply by 0.0034 (0.34 %).']}}],
cx:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[[ 'Fe²⁺','CN⁻',6,2,-1,'[Fe(CN)₆]'],['Fe³⁺','CN⁻',6,3,-1,'[Fe(CN)₆]'],['Cu²⁺','NH₃',4,2,0,'[Cu(NH₃)₄]'],['Co³⁺','NH₃',6,3,0,'[Co(NH₃)₆]'],['Pt²⁺','Cl⁻',4,2,-1,'[PtCl₄]'],['Ag⁺','NH₃',2,1,0,'[Ag(NH₃)₂]'],['Zn²⁺','OH⁻',4,2,-1,'[Zn(OH)₄]']]),z=C[3]+C[2]*C[4];
 return{q:L==='uk'?`Центральний іон ${C[0]} оточений ${C[2]} лігандами ${C[1]} (комплекс ${C[5]}). Який заряд комплексного іона?`:`The central ion ${C[0]} is surrounded by ${C[2]} ligands ${C[1]} (complex ${C[5]}). What is the charge of the complex ion?`,
 ans:z,unit:'',abs:.01,d:0,steps:L==='uk'?[`Заряд лігандів: ${C[2]} · (${C[4]}) = ${C[2]*C[4]}`,`z = ${C[3]} + (${C[2]*C[4]}) = ${z}`]:[`Ligand charge: ${C[2]} · (${C[4]}) = ${C[2]*C[4]}`,`z = ${C[3]} + (${C[2]*C[4]}) = ${z}`],
 hints:L==='uk'?['Додайте заряд іона до загального заряду лігандів.','NH₃ нейтральний, а CN⁻, Cl⁻, OH⁻ дають −1 кожен.']:['Add the ion charge to the total ligand charge.','NH₃ is neutral; CN⁻, Cl⁻ and OH⁻ give −1 each.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[['K₃[Fe(CN)₆]',3,-3,6,-1,'Fe'],['K₄[Fe(CN)₆]',4,-4,6,-1,'Fe'],['[Co(NH₃)₆]Cl₃',3,3,6,0,'Co'],['Na[Ag(CN)₂]',1,-1,2,-1,'Ag'],['K₂[PtCl₄]',2,-2,4,-1,'Pt']]),ox=C[2]-C[3]*C[4];
 return{q:L==='uk'?`Знайдіть ступінь окиснення центрального атома ${C[5]} у сполуці ${C[0]}.`:`Find the oxidation state of the central atom ${C[5]} in ${C[0]}.`,
 ans:ox,unit:'',abs:.01,d:0,steps:L==='uk'?[`Заряд комплексного іона: ${C[2]} (зовнішня сфера нейтралізує його)`,`x + ${C[3]}·(${C[4]}) = ${C[2]}, звідси x = ${ox}`]:[`Charge of the complex ion: ${C[2]} (the outer sphere neutralises it)`,`x + ${C[3]}·(${C[4]}) = ${C[2]}, so x = ${ox}`],
 hints:L==='uk'?['Зовнішня сфера: К⁺, Na⁺ (+1) або Cl⁻ (−1). З неї знайдіть заряд комплексу.','Потім: x + заряди лігандів = заряд комплексу.']:['Outer sphere: K⁺, Na⁺ (+1) or Cl⁻ (−1). From it find the complex charge.','Then: x + ligand charges = complex charge.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[0.05,0.1,0.2]),x=Math.cbrt(6.8e-8*C/4)*1000;
 return{q:L==='uk'?`Для [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> K<sub>н</sub> = 6,8·10<sup>−8</sup>. Знайдіть [Ag<sup>+</sup>] у розчині комплексу з C = ${f(C,2)} моль/л (врахуйте [NH<sub>3</sub>] = 2[Ag<sup>+</sup>]).`:`For [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> K<sub>inst</sub> = 6.8·10<sup>−8</sup>. Find [Ag<sup>+</sup>] in a ${f(C,2)} mol/L solution of the complex (take [NH<sub>3</sub>] = 2[Ag<sup>+</sup>]).`,
 ans:x,unit:L==='uk'?'ммоль/л':'mmol/L',rel:.05,d:3,steps:L==='uk'?[`K<sub>н</sub> = x·(2x)² / C = 4x³ / C`,`x = ∛(K<sub>н</sub>·C / 4) = ∛(6,8·10⁻⁸·${f(C,2)} / 4) = ${f(x,3)}·10⁻³ моль/л`]:[`K<sub>inst</sub> = x·(2x)² / C = 4x³ / C`,`x = ∛(K<sub>inst</sub>·C / 4) = ∛(6.8·10⁻⁸·${f(C,2)} / 4) = ${f(x,3)}·10⁻³ mol/L`],
 hints:L==='uk'?['Нехай [Ag⁺] = x, тоді [NH₃] = 2x, а [комплекс] ≈ C.','K = 4x³ / C — виразіть x кубічним коренем; відповідь у ммоль/л.']:['Let [Ag⁺] = x, then [NH₃] = 2x and [complex] ≈ C.','K = 4x³ / C — solve for x with a cube root; answer in mmol/L.']}}],
el:[
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[0.1,0.05,0.01,0.001]),Ka=1.74e-5,a=(-Ka+Math.sqrt(Ka*Ka+4*Ka*C))/(2*C),ans=a*100;
 return{q:L==='uk'?`Розрахуйте ступінь дисоціації оцтової кислоти (K<sub>a</sub> = 1,74·10<sup>−5</sup>) у розчині з C = ${f(C,3)} моль/л. Відповідь у %.`:`Calculate the degree of dissociation of acetic acid (K<sub>a</sub> = 1.74·10<sup>−5</sup>) at C = ${f(C,3)} mol/L. Give the answer in %.`,
 ans,unit:'%',rel:.04,d:2,steps:[`α ≈ √(K / C) = √(1,74·10⁻⁵ / ${f(C,3)}) = ${f(a,4)}`.replace(/1,74/,L==='uk'?'1,74':'1.74'),`α = ${f(ans,2)} %`],
 hints:L==='uk'?['Для слабкої кислоти α ≈ √(K / C).','Помножте на 100, щоб отримати %.']:['For a weak acid α ≈ √(K / C).','Multiply by 100 for %.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),S=U.pick(r,[['CaCl₂','3C',3],['K₂SO₄','3C',3],['NaCl','C',1],['MgSO₄','4C',4],['Na₃PO₄','6C',6]]),C=U.pick(r,[0.01,0.02,0.05,0.1]),I=S[2]*C;
 return{q:L==='uk'?`Розрахуйте іонну силу розчину ${S[0]} з концентрацією ${f(C,2)} моль/л.`:`Calculate the ionic strength of a ${f(C,2)} mol/L solution of ${S[0]}.`,
 ans:I,unit:L==='uk'?'моль/л':'mol/L',rel:.02,d:3,steps:L==='uk'?[`I = ½ Σ C<sub>i</sub>z<sub>i</sub>²: для ${S[0]} I = ${S[1]}`,`I = ${S[2]} · ${f(C,2)} = ${f(I,3)} моль/л`]:[`I = ½ Σ C<sub>i</sub>z<sub>i</sub>²: for ${S[0]} I = ${S[1]}`,`I = ${S[2]} · ${f(C,2)} = ${f(I,3)} mol/L`],
 hints:L==='uk'?['Запишіть іони й їхні концентрації та заряди.','Кожну C множимо на z², сумуємо, ділимо навпіл.']:['Write the ions with their concentrations and charges.','Multiply each C by z², sum, halve.']}},
(r,L)=>{const f=(n,d)=>U.fmt(n,d,L),C=U.pick(r,[0.1,0.05]),al=U.pick(r,[0.01,0.02,0.03]),K=al*al*C/(1-al)*1e5;
 return{q:L==='uk'?`Слабка кислота з C = ${f(C,2)} моль/л має ступінь дисоціації ${f(al*100,0)} %. Знайдіть K у одиницях 10<sup>−5</sup>.`:`A weak acid at C = ${f(C,2)} mol/L has a degree of dissociation of ${f(al*100,0)} %. Find K in units of 10<sup>−5</sup>.`,
 ans:K,unit:'·10⁻⁵',rel:.04,d:2,steps:[`K = α²C / (1 − α) = ${f(al,2)}² · ${f(C,2)} / ${f(1-al,2)}`,`K = ${f(K,2)}·10⁻⁵`],
 hints:L==='uk'?['α подаємо часткою: 2 % = 0,02.','K = α²C / (1 − α).']:['Write α as a fraction: 2 % = 0.02.','K = α²C / (1 − α).']}}]
});

/* ---------- візуалізації ---------- */
const IONS=[['K⁺',140,4.5,1,'#C6F432'],['Na⁺',12,145,1,'#27C4E8'],['Cl⁻',10,110,-1,'#FFE600'],['Ca²⁺',0.0001,1.2,2,'#FF9A1F']];
VZ.sp={
 init:()=>({i:0,x:1}),
 ctl:(vs,L,f,T)=>[{k:'i',type:'select',label:T('Іон','Ion'),opts:IONS.map((q,i)=>[i,q[0]])},{k:'x',label:T('Позаклітинна концентрація, × норма','Extracellular concentration, × normal'),min:0.3,max:3,step:0.1,fmt:v=>'× '+f(v,1)}],
 draw(vs,L,f,T){
  const q=IONS[vs.i],cin=q[1],cout=q[2]*vs.x,z=q[3],E=RT37/z*Math.log10(cout/cin),mx=Math.max(cin,cout);
  const nIn=cin/mx<0.002?0:Math.max(1,Math.round(24*cin/mx)),nOut=Math.max(1,Math.round(24*cout/mx));
  let dots='';
  for(let i=0;i<nIn;i++){const a=i*2.39996,rr=14+66*Math.sqrt((i+.5)/24);dots+=`<circle cx="${(190+rr*Math.cos(a)).toFixed(1)}" cy="${(145+rr*Math.sin(a)).toFixed(1)}" r="6" fill="${q[4]}" stroke="#101820" stroke-width="2"/>`}
  for(let i=0;i<nOut;i++){const a=i*2.39996+1,rr=108+34*Math.sqrt((i+.5)/24);dots+=`<circle cx="${(190+rr*Math.cos(a)).toFixed(1)}" cy="${(145+rr*Math.sin(a)).toFixed(1)}" r="6" fill="${q[4]}" stroke="#101820" stroke-width="2"/>`}
  const Xm=v=>400+(Math.max(-100,Math.min(150,v))+100)/250*210;
  const state=vs.i===0?(vs.x>1.5?T('гіперкаліємія: потенціал менш від’ємний','hyperkalaemia: potential less negative'):vs.x<0.6?T('гіпокаліємія: потенціал більш від’ємний','hypokalaemia: potential more negative'):T('норма','normal')):'—';
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Клітина з іонами та шкала мембранного потенціалу','Cell with ions and a membrane potential scale')}"><circle cx="190" cy="145" r="92" fill="#F6F8F4" stroke="#101820" stroke-width="5"/><text x="190" y="30" text-anchor="middle" font-size="14" font-weight="800">${T('зовні','outside')}: ${f(cout,cout<1?2:1)} ${T('ммоль/л','mmol/L')}</text><text x="190" y="152" text-anchor="middle" font-size="14" font-weight="800" fill="#101820" opacity="0">.</text>${dots}<text x="190" y="274" text-anchor="middle" font-size="14" font-weight="800">${T('всередині','inside')}: ${cin<0.01?sciT(cin,0):f(cin,cin<1?2:1)} ${T('ммоль/л','mmol/L')}</text>
  <text x="505" y="70" text-anchor="middle" font-size="15" font-weight="800">E(${q[0]})</text><rect x="400" y="110" width="210" height="26" rx="13" fill="#F6F8F4" stroke="#101820" stroke-width="3"/><line x1="${Xm(0)}" y1="104" x2="${Xm(0)}" y2="142" stroke="#101820" stroke-width="3"/><text x="${Xm(0)}" y="162" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">0</text><text x="400" y="162" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">−100</text><text x="610" y="162" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">+150</text>
  <path d="M${Xm(E)} 108l-10 -18h20z" fill="#101820"/><circle cx="${Xm(E)}" cy="123" r="9" fill="${q[4]}" stroke="#101820" stroke-width="3"/><text x="505" y="215" text-anchor="middle" font-size="28" font-weight="800">${f(E,0)} ${T('мВ','mV')}</text><text x="505" y="245" text-anchor="middle" font-size="13" font-weight="600" fill="#5B665F">E = 61,5/z · lg(${T('зовн/внутр','out/in')})</text></svg>`;
  return{svg,read:[[T('Усередині','Inside'),(cin<0.01?sciT(cin,0):f(cin,cin<1?2:1))+' '+T('ммоль/л','mmol/L')],[T('Ззовні','Outside'),f(cout,cout<1?2:1)+' '+T('ммоль/л','mmol/L')],[T('Потенціал Нернста','Nernst potential'),f(E,1)+' '+T('мВ','mV')],[T('Висновок','Result'),state]],legend:[[q[4],q[0]]]};
 }};

const DEL=[['Ti',2,2],['V',2,3],['Cr',1,5],['Mn',2,5],['Fe',2,6],['Co',2,7],['Ni',2,8],['Cu',1,10],['Zn',2,10]];
VZ.dd={
 init:()=>({e:4,q:2}),
 ctl:(vs,L,f,T)=>[{k:'e',type:'select',label:T('Елемент','Element'),opts:DEL.map((x,i)=>[i,x[0]])},{k:'q',type:'select',label:T('Заряд іона','Ion charge'),opts:[[0,T('нейтральний атом','neutral atom')],[2,'+2'],[3,'+3']]}],
 draw(vs,L,f,T){
  const el=DEL[vs.e];let s=el[1],d=el[2],rem=vs.q;const ts=Math.min(s,rem);s-=ts;rem-=ts;d-=rem;
  if(d<0){return{svg:SVGW(`<text x="320" y="150" text-anchor="middle" font-size="18" font-weight="800">${T('Такий іон нереальний: немає стількох електронів','Such an ion is not realistic: not enough electrons')}</text>`,'-'),read:[[T('Стан','State'),'—']],legend:[]}}
  const un=d<=5?d:10-d,mu=Math.sqrt(un*(un+2)),box=(x,lab,up,dn)=>`<rect x="${x}" y="110" width="58" height="66" rx="10" fill="${up&&!dn?'#C6F432':'#fff'}" stroke="#101820" stroke-width="3.5"/>${up?`<text x="${x+(dn?19:29)}" y="153" text-anchor="middle" font-size="36" font-weight="800">↑</text>`:''}${dn?`<text x="${x+39}" y="153" text-anchor="middle" font-size="36" font-weight="800">↓</text>`:''}`;
  let b4=box(40,'4s',s>=1,s>=2),b3='';for(let j=0;j<5;j++)b3+=box(190+j*68,'3d',j<Math.min(d,5),j<d-5);
  const cfg=`[Ar] ${d?'3d'+sup(d):''}${s?'4s'+sup(s):''}`||'[Ar]';
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Електронна конфігурація 4s і 3d','4s and 3d electron configuration')}"><text x="69" y="98" text-anchor="middle" font-size="16" font-weight="800">4s</text><text x="360" y="98" text-anchor="middle" font-size="16" font-weight="800">3d</text>${b4}${b3}<text x="320" y="230" text-anchor="middle" font-size="26" font-weight="800">${el[0]}${vs.q?'<tspan font-size="16" dy="-10">'+vs.q+'+</tspan>':''}<tspan dy="10">  ${cfg}</tspan></text><text x="320" y="268" text-anchor="middle" font-size="14" font-weight="600" fill="#5B665F">${T('зелена клітинка — неспарений електрон','green box — an unpaired electron')}</text></svg>`;
  return{svg,read:[[T('Конфігурація','Configuration'),cfg],[T('Неспарені електрони','Unpaired electrons'),un],[T('Магнітний момент (spin-only)','Magnetic moment (spin-only)'),f(mu,2)+' μB'],[T('Магнетизм','Magnetism'),un?T('парамагнетик','paramagnetic'):T('діамагнетик','diamagnetic')]],legend:[['#C6F432',T('неспарений','unpaired')],['#fff',T('пара або порожньо','pair or empty')]]};
 }};

const CPX=[
 {f:'[Ag(NH₃)₂]⁺',o:'[Ag(NH₃)₂]Cl',m:'Ag',ox:1,lg:['NH₃','NH₃'],n:2,ch:1,geo:['лінійна','linear'],K:6.8e-8},
 {f:'[Cu(NH₃)₄]²⁺',o:'[Cu(NH₃)₄]SO₄',m:'Cu',ox:2,lg:['NH₃','NH₃','NH₃','NH₃'],n:4,ch:2,geo:['квадратна','square planar'],K:2.1e-13},
 {f:'[Zn(NH₃)₄]²⁺',o:'[Zn(NH₃)₄]Cl₂',m:'Zn',ox:2,lg:['NH₃','NH₃','NH₃','NH₃'],n:4,ch:2,geo:['тетраедрична','tetrahedral'],K:3.5e-10,tet:1},
 {f:'[Fe(CN)₆]⁴⁻',o:'K₄[Fe(CN)₆]',m:'Fe',ox:2,lg:Array(6).fill('CN'),n:6,ch:-4,geo:['октаедрична','octahedral'],K:1e-37},
 {f:'[Fe(CN)₆]³⁻',o:'K₃[Fe(CN)₆]',m:'Fe',ox:3,lg:Array(6).fill('CN'),n:6,ch:-3,geo:['октаедрична','octahedral'],K:1e-44},
 {f:'[Co(NH₃)₆]³⁺',o:'[Co(NH₃)₆]Cl₃',m:'Co',ox:3,lg:Array(6).fill('NH₃'),n:6,ch:3,geo:['октаедрична','octahedral'],K:6.2e-36},
 {f:'[PtCl₂(NH₃)₂]',o:T0('цисплатин','cisplatin'),m:'Pt',ox:2,lg:['Cl','Cl','NH₃','NH₃'],n:4,ch:0,geo:['квадратна (цис)','square planar (cis)'],K:null}
];
function T0(a,b){return a+' / '+b}
VZ.cx={
 init:()=>({c:0,x:-2}),
 ctl:(vs,L,f,T)=>[{k:'c',type:'select',label:T('Комплекс','Complex'),opts:CPX.map((q,i)=>[i,q.f])},{k:'x',label:T('Концентрація комплексу C, моль/л','Complex concentration C, mol/L'),min:-3,max:-1,step:0.1,fmt:v=>sciT(Math.pow(10,v),1)}],
 draw(vs,L,f,T){
  const q=CPX[vs.c],C=Math.pow(10,vs.x),cx=200,cy=145;
  let pos;
  if(q.n===2)pos=[[-100,0],[100,0]];
  else if(q.n===4&&q.tet)pos=[[0,-100],[-86,66],[86,66],[70,-52]];
  else if(q.n===4)pos=[[0,-100],[100,0],[0,100],[-100,0]];
  else pos=[[0,-105],[0,105],[-105,0],[105,0],[-66,66],[62,-58]];
  const back=q.n===6?[5]:q.tet?[3]:[];
  let ls='',lc='';
  pos.forEach((p,i)=>{const nm=q.lg[i],x=cx+p[0],y=cy+p[1],isb=back.includes(i);
   ls+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#101820" stroke-width="${isb?3:4.5}" ${isb?'stroke-dasharray="6 5"':''}/>`;
   lc+=`<circle cx="${x}" cy="${y}" r="24" fill="${nm==='CN'?'#FFE600':nm==='Cl'?'#C6F432':'#27C4E8'}" stroke="#101820" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="${nm==='NH₃'?14:15}" font-weight="800">${nm}</text>`});
  let Kt='—',free='—';
  if(q.K){const nn=q.n,x=Math.pow(q.K*C/Math.pow(nn,nn),1/(nn+1));Kt=sciT(q.K,1);free=sciT(x,1)+' '+T('моль/л','mol/L')}
  const svg=`<svg viewBox="0 0 640 290" role="img" aria-label="${T('Будова комплексного іона','Structure of a complex ion')}">${ls}<circle cx="${cx}" cy="${cy}" r="30" fill="#8A5CF6" stroke="#101820" stroke-width="3.5"/><text x="${cx}" y="${cy+6}" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${q.m}</text>${lc}
  <path d="M370 40h-14v210h14M586 40h14v210h-14" fill="none" stroke="#101820" stroke-width="3" transform="translate(0 0)" opacity="0"/><text x="490" y="80" text-anchor="middle" font-size="26" font-weight="800">${q.f}</text><text x="490" y="112" text-anchor="middle" font-size="15" font-weight="600" fill="#5B665F">${T('внутрішня сфера','inner sphere')}</text><text x="490" y="170" text-anchor="middle" font-size="19" font-weight="800">${q.o}</text><text x="490" y="196" text-anchor="middle" font-size="15" font-weight="600" fill="#5B665F">${T('сполука','compound')}</text></svg>`;
  return{svg,read:[[T('Ступінь окиснення','Oxidation state'),(q.ox>0?'+':'')+q.ox],[T('Координаційне число','Coordination number'),q.n],[T('Заряд комплексу','Complex charge'),(q.ch>0?'+':q.ch<0?'−':'')+Math.abs(q.ch)],[T('Геометрія','Geometry'),T(q.geo[0],q.geo[1])],[T('K нестійкості','K instability'),Kt],[T('Вільний іон металу','Free metal ion'),free]],legend:[['#8A5CF6',T('центральний іон','central ion')],['#27C4E8','NH₃'],['#FFE600','CN⁻'],['#C6F432','Cl⁻']]};
 }};

const ACIDS=[['CH₃COOH',1.74e-5],['HCOOH',1.8e-4],['HF',6.8e-4],['H₂CO₃',4.5e-7]];
const alphaOf=(K,C)=>(-K+Math.sqrt(K*K+4*K*C))/(2*C);
VZ.el={
 init:()=>({a:0,x:-2}),
 ctl:(vs,L,f,T)=>[{k:'a',type:'select',label:T('Слабка кислота','Weak acid'),opts:ACIDS.map((q,i)=>[i,q[0]])},{k:'x',label:T('Концентрація C, моль/л','Concentration C, mol/L'),min:-4,max:0,step:0.1,fmt:v=>sciT(Math.pow(10,v),1)}],
 draw(vs,L,f,T){
  const K=ACIDS[vs.a][1],C=Math.pow(10,vs.x),al=alphaOf(K,C);
  const pts=[];for(let x=-4;x<=0.001;x+=0.1)pts.push([x,alphaOf(K,Math.pow(10,x))*100]);
  const svg=SVGW(plot({x0:-4,x1:0,y0:0,y1:100,xt:[[-4,'10⁻⁴'],[-3,'10⁻³'],[-2,'10⁻²'],[-1,'10⁻¹'],[0,'1']],yt:[[0,'0'],[25,'25'],[50,'50'],[75,'75'],[100,'100']],xl:T('C, моль/л (логарифмічна шкала)','C, mol/L (log scale)'),yl:'α, %',curves:[{pts,c:'#8A5CF6'}],pt:[vs.x,al*100,'#C6F432'],vx:[[vs.x,'#5B665F']]}),T('Залежність ступеня дисоціації від концентрації','Degree of dissociation versus concentration'));
  const n=Math.round(al*100);let dots='';
  for(let i=0;i<100;i++){const x=22+(i%50)*12.4,y=16+Math.floor(i/50)*26,ion=i<n;dots+=ion?`<circle cx="${x}" cy="${y}" r="4.6" fill="#FFE600" stroke="#101820" stroke-width="1.6"/><circle cx="${x+0}" cy="${y+11}" r="4.6" fill="#27C4E8" stroke="#101820" stroke-width="1.6"/>`:`<circle cx="${x}" cy="${y+5}" r="5" fill="#fff" stroke="#101820" stroke-width="1.6"/>`}
  const after=`<svg viewBox="0 0 640 70" style="max-width:640px;min-width:600px" role="img" aria-label="${T('100 молекул кислоти: розпалися жовті й блакитні','100 acid molecules: dissociated ones are yellow and cyan')}">${dots}</svg>`;
  return{svg,after,read:[[T('Ступінь дисоціації','Degree of dissociation'),f(al*100,al<0.01?3:2)+' %'],[T('[H⁺]','[H⁺]'),sciT(al*C,1)+' '+T('моль/л','mol/L')],[T('pH','pH'),f(-Math.log10(al*C),2)],[T('Розпалося з 100','Dissociated of 100'),n]],legend:[['#FFE600','H⁺'],['#27C4E8',T('A⁻','A⁻')],['#fff',T('молекули HA','HA molecules')]]};
 }};
