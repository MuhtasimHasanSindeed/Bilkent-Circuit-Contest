/* Generated from ../t6.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
const { C } = BCC, PI = Math.PI, dB = g => 20 * Math.log10(g), D = 180 / PI;
/* explore helpers */
const serSrc = p => `V_s VAC 0,0 0,4 10 flip show="10∠0° V"
R1 R 0,0 4,0 ${p.R} i="I"
L1 L 4,0 8,0 10m
C1 C 8,0 8,4 ${p.C}u
W 0,4 8,4
GND 0,4`;
const filt = { lp: (R, c) => `V_i VAC 0,0 0,4 1 flip show="V_i"  name=""
R1 R 0,0 5,0 ${R}k
C1 C 5,0 5,4 ${c}n v="V_o "
W 0,4 5,4
GND 0,4
N 5,0 A t show=""`, hp: (R, c) => `V_i VAC 0,0 0,4 1 flip show="V_i" name=""
C1 C 0,0 5,0 ${c}n
R1 R 5,0 5,4 ${R}k v="V_o "
W 0,4 5,4
GND 0,4
N 5,0 A t show=""` };
const H1 = x => 1 / Math.hypot(1, x);
/* square wave +-5 V, its harmonics, and the exact RC response in the periodic state */
const sq = u => (((u % 1) + 1) % 1) < .5 ? 5 : -5;
const harm = (u, N) => { let s = 0; for (let k = 1; k <= N; k += 2) s += 20 / (PI * k) * Math.sin(2 * PI * k * u); return s; };
const harmLP = (u, N, q) => { let s = 0; for (let k = 1; k <= N; k += 2) s += 20 / (PI * k) * H1(k * q) * Math.sin(2 * PI * k * u - Math.atan(k * q)); return s; };
const exactLP = (u, q) => { const w = ((u % 1) + 1) % 1, a = Math.exp(-PI / q), h = w < .5, V = h ? 5 : -5, v0 = -V * (1 - a) / (1 + a); return V + (v0 - V) * Math.exp(-2 * PI * (h ? w : w - .5) / q); };

BCC.lesson({
  id: 't6',
  intro: 'Empedans frekansa bağlıdır. Bu derste bu özellikten yararlanan devreler incelenmektedir: pek çok radyo istasyonu arasından birini seçen rezonans devreleri ve düşük frekanslı işaretleri geçirip yüksek frekanslıları bastıran ya da bunun tersini yapan filtreler.',
  goals: [
    'Seri ve paralel devrelerin rezonans frekansını bulmak',
    'L ve C üzerindeki, kaynak geriliminin birçok katına ulaşabilen gerilimleri hesaplamak',
    'Yarı güç frekanslarının ve bant genişliğinin ifadelerini türetmek, bunları $Q$ ile ilişkilendirmek',
    '$Q$\'yü enerji kavramıyla açıklamak',
    'Paralel devrede, sargı direnci olan gerçek bir bobini incelemek',
    'RC ve RL filtrelerinin kazancını, fazını ve kesim frekansını, yük bağlı olduğu durumda da bulmak',
    'Desibel ile işlem yapmak ve Bode diyagramını doğru parçalarıyla çizmek',
    'Verilen bir kesim frekansına ya da verilen merkez frekansı ve $Q$ değerine göre filtre tasarlamak ve filtreyi karışık işaretlerle sınamak',
  ],
  prereqs: [
    { title: 'Önceki dersten: fazörler ve empedans', body: [
      r`Kalıcı durumda bir sinüs dalgası bir fazör ile gösterilir. Fazör, uzunluğu genliğe, açısı faza eşit olan bir karmaşık sayıdır ([5. ders](#/lesson/t5/5)).`,
      { eq: r`Z_R = R,\qquad Z_L = j\omega L,\qquad Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C}` },
      r`- $V = ZI$ bağıntısı geçerlidir; seri ve paralel bağlama kuralları dirençlerdekiyle aynıdır.
- $|a+jb| = \sqrt{a^2+b^2}$ olur. Açı, $\tan\theta = b/a$ bağıntısından bulunur.
- Bir bölümün büyüklüğü, büyüklüklerin bölümüne eşittir; açılar ise birbirinden çıkarılır.
- $R$'de harcanan ortalama güç $\frac12R\,|I|^2$ olur. Burada $|I|$ tepe değeridir.`,
      { ask: { q: r`$\left|\dfrac{1}{1+j2}\right|$ ifadesinin değeri nedir?`, ans: 0.4472, unit: '', why: r`$1/\sqrt{1+4} = 0.447$.` } },
    ] },
    { title: 'İkinci dereceden denklemler', body: [
      r`$p$ ve $q$ pozitif olmak üzere $x^2+px-q = 0$ denkleminin çözümü gereklidir.`,
      { derive: [
        [r`x^2+px = q`, '$q$ terimi sağ tarafa geçirilir.'],
        [r`x^2+px+\frac{p^2}{4} = q+\frac{p^2}{4}`, 'Sol taraf tam kare olacak şekilde iki tarafa aynı sayı eklenir.'],
        [r`\left(x+\frac p2\right)^2 = q+\frac{p^2}{4}`, 'Çarpım açılarak eşitlik doğrulanır.'],
        [r`x = -\frac p2\pm\sqrt{\frac{p^2}{4}+q}`, 'Karekök alınır. Artı işareti için $x$ pozitif, eksi işareti için negatif bulunur. Frekans pozitif olması gerektiğinden artı işareti seçilir.'],
      ] },
      { ask: { q: r`$x^2+6x-16 = 0$ denkleminin pozitif çözümü nedir?`, ans: 2, unit: '', why: r`$-3+\sqrt{9+16} = 2$.` } },
    ] },
    { title: 'On sayısının kuvvetleri ve logaritmaları', body: [
      r`$\log x$ (10 tabanında), $x$ sayısını elde etmek için 10'un yükseltilmesi gereken kuvvettir: $10^3 = 1000$ olduğundan $\log1000 = 3$ olur. $\ln$ için [1. Turun 6. dersinde](#/lesson/s6/0) verilen kurallar burada da geçerlidir.`,
      { eq: r`\log(ab) = \log a+\log b,\qquad \log\frac ab = \log a-\log b,\qquad \log a^n = n\log a` },
      { table: [['$x$', '0.01', '0.1', '0.5', '1', '2', '10', '100'], ['$\\log x$', '−2', '−1', '−0.301', '0', '0.301', '1', '2']] },
      r`**Logaritmik eksende** eşit *çarpanlar* eşit uzaklıklarla gösterilir: 10 ile 100 arasındaki uzaklık, 100 ile 1000 arasındaki uzaklığa eşittir. Frekansta on katlık bir aralığa **dekad** denir. Böyle bir eksende hem 20 Hz hem de 20 kHz kolayca okunabilir; doğrusal bir eksende bu mümkün değildir.`,
      { ask: { q: r`$\log2 = 0.301$ olduğuna göre $\log 20$ kaçtır?`, ans: 1.301, unit: '', why: r`$\log(2\cdot10) = 0.301+1$.` } },
    ] },
    { title: 'İki sinüsün çarpımı', body: [
      { derive: [
        [r`\cos(a-b) \qquad = \cos a\cos b+\sin a\sin b`, 'Önceki derste verilen toplam formülü.'],
        [r`\cos(a+b) \qquad = \cos a\cos b-\sin a\sin b`, 'Aynı formülün artı işaretli biçimi.'],
        [r`\sin a\sin b \qquad = \tfrac12\bigl[\cos(a-b)-\cos(a+b)\bigr]`, 'İki eşitlik taraf tarafa çıkarılır.'],
      ] },
      r`Buna göre **farklı** frekanslı iki sinüsün çarpımının ortalaması sıfır, $\sin^2$'nin ortalaması ise $\frac12$'dir. Bu sonuç, kare dalganın incelenmesinde bir kez kullanılacaktır.`,
    ] },
    { title: 'L ve C\'de enerji', body: [
      r`Depolanan enerjiler $w_L = \frac12L\,i^2$ ([indüktörler](#/lesson/t1/0)) ve $w_C = \frac12C\,v^2$ ([kondansatörler](#/lesson/s5/0)) ile verilir. Dirençsiz bir LC devresinde enerji, $\omega_0 = \frac{1}{\sqrt{LC}}$ açısal frekansıyla bu iki eleman arasında gidip gelir ([RLC devrelerinde doğal tepki](#/lesson/t3/0)).`,
    ] },
  ],
  sections: [
    { title: 'Seri rezonans', body: [
      'Frekansı ayarlanabilen bir kaynak, seri bağlı R, L ve C elemanlarını beslemektedir. Akım hangi frekansta en büyük değerini alır?',
      { fig: 'V_s VAC 0,0 0,4 V_s flip name=""\nR1 R 0,0 4,0 R name="" i="I"\nL1 L 4,0 8,0 L name=""\nC1 C 8,0 8,4 C name=""\nW 0,4 8,4', alt: 'R, L ve C ile seri bağlı sinüzoidal gerilim kaynağı V_s' },
      { derive: [
        [r`Z = R+j\left(\omega L-\frac{1}{\omega C}\right)`, 'Üç empedans toplanır. İndüktörün reaktansı pozitif, kondansatörün reaktansı negatiftir.'],
        [r`|I| = \frac{|V_s|}{\sqrt{R^2+\left(\omega L-\frac{1}{\omega C}\right)^2}}`, 'Genlikler için Ohm yasası yazılır.'],
        [r`\omega L = \frac{1}{\omega C}`, 'Parantez içindeki ifade sıfır olduğunda akım en büyük değerini alır. Bu durumda iki reaktans birbirini götürür.'],
        [r`\omega_0 = \frac{1}{\sqrt{LC}},\qquad f_0 = \frac{1}{2\pi\sqrt{LC}}`, '$\\omega^2LC = 1$ denklemi çözülür. Bulunan frekans, **rezonans frekansıdır**.'],
      ], title: 'Reaktansların birbirini götürmesi' },
      { plot: { x: [0, 3], y: [-3, 3], xl: 'ω / ω₀', yl: 'reaktans / (ω₀L)', alt: 'İndüktörün reaktansı doğrusal olarak artar, kondansatörün reaktansı negatiftir ve sıfıra doğru yükselir; toplamları omega 0\'da sıfırdan geçer', series: [{ name: '$\\omega L$', f: x => x, c: 2 }, { name: '$-\\frac{1}{\\omega C}$', f: x => x < .1 ? NaN : -1 / x, c: 3 }, { name: 'toplam', f: x => x < .1 ? NaN : x - 1 / x, c: 1 }], marks: [{ x: 1, y: 0, label: '', side: 't' }], v: [{ x: 1, label: 'rezonans' }] }, cap: '$\\omega_0$\'ın altında kondansatörün, $\\omega_0$\'ın üstünde indüktörün reaktansı baskındır. $\\omega_0$\'da toplam sıfırdır.' },
      { h: 'Rezonansın özellikleri' },
      r`- $Z = R$ olur. Empedans gerçeldir ve alabileceği en küçük değerdedir.
- Akım, alabileceği en büyük değerdedir: $I_0 = V_s/R$. Bu değer, L ve C'nin bulunmadığı devredeki akıma eşittir.
- Akım, kaynak gerilimiyle **aynı fazdadır**. Güç katsayısı 1'dir.`,
      { video: 'resonance' },
      r`$\omega_0$, [serbest salınımda](#/lesson/t3/0) bulunan değerin aynısıdır. Bu bir rastlantı değildir: LC devresinin bir doğal frekansı vardır ve devre, bu frekansta uyarıldığında en büyük tepkiyi verir. Uygun aralıklarla itilen bir salıncak da aynı şekilde davranır.`,
      { table: [['Frekans', 'Reaktans', 'Devrenin özelliği', 'Akım'], ['$\\omega_0$\'ın altında', 'negatif', 'kapasitif', 'kaynaktan ileridedir'], ['$\\omega_0$\'da', 'sıfır', 'dirençsel', 'aynı fazda, en büyük'], ['$\\omega_0$\'ın üstünde', 'pozitif', 'indüktif', 'kaynaktan geridedir']] },
      { trap: r`$\omega_0$'ın birimi rad/s, $f_0$'ın birimi Hz'tir. Aralarında $2\pi = 6.28$ çarpanı vardır. Hesaba başlamadan önce soruda hangisinin istendiği belirlenmelidir.` },
      { ask: { q: r`$L = 10$ mH ve $C = 1\ \mu$F seri bağlıdır. $\omega_0$ değeri nedir?`, ans: 10000, unit: 'rad/s', why: r`$1/\sqrt{10^{-2}\cdot10^{-6}} = 1/10^{-4} = 10^4$ rad/s olur. Buradan $f_0 = 1592$ Hz bulunur.` } },
    ] },
    { title: 'Kaynak geriliminden büyük gerilimler', body: [
      r`Rezonansta L ve C'nin gerilimleri **birlikte** alındığında birbirini götürür. Ancak her iki elemandan da akımın tamamı geçer ve her birinin uçlarında bir gerilim bulunur.`,
      { derive: [
        [r`|V_L| = \omega_0L\,I_0 = \frac{\omega_0L}{R}\,|V_s|`, '$I_0 = V_s/R$ yerine yazılır.'],
        [r`|V_C| = \frac{I_0}{\omega_0C} = \frac{1}{\omega_0RC}\,|V_s|`, 'Aynı işlem kondansatör için yapılır.'],
        [r`\omega_0L = \frac{1}{\omega_0C}`, 'Bu eşitlik rezonans koşuludur. Buna göre iki gerilimin büyüklükleri eşittir.'],
        [r`Q = \frac{\omega_0L}{R} = \frac{1}{\omega_0RC} = \frac1R\sqrt{\frac LC}`, 'Bu orana **kalite katsayısı** denir. Kalite katsayısı birimsizdir. Son biçim, $\\omega_0 = 1/\\sqrt{LC}$ yazılarak elde edilir.'],
      ], title: 'Kalite katsayısı Q' },
      { key: r`Seri rezonansta $|V_L| = |V_C| = Q\,|V_s|$ olur ve bu iki gerilim zıt işaretlidir. Kaynak geriliminin tamamı direncin uçlarındadır.` },
      { example: 'on voltluk kaynak, yüz voltluk eleman gerilimi', text: r`Kaynak, rezonans frekansına ayarlanmıştır. Akımı ve bütün gerilimleri bulunuz.`, fig2: 'V_s VAC 0,0 0,4 10 flip\nR1 R 0,0 4,0 10 i="I"\nL1 L 4,0 8,0 10m\nC1 C 8,0 8,4 1u v="V_C\u00a0"\nW 0,4 8,4', alt: 'Seri bağlı 10 voltluk kaynak, 10 ohmluk direnç, 10 milihenrilik indüktör ve 1 mikrofaradlık kondansatör', steps: [
        ['Rezonans frekansı.', r`\omega_0 = \frac{1}{\sqrt{0.01\times10^{-6}}} = 10^4\ \text{rad/s}`],
        ['Reaktanslar.', r`\omega_0L = 100\ \Omega,\qquad \frac{1}{\omega_0C} = 100\ \Omega`, 'V_s VAC 0,0 0,4 10 flip\nR1 R 0,0 4,0 10 i="I"\nL1 L 4,0 8,0 10m show="j100 Ω"\nC1 C 8,0 8,4 1u show="−j100 Ω"\nW 0,4 8,4', 'Rezonansta devrenin empedanslarla gösterimi'],
        ['Akım: yalnızca $R$ belirleyicidir.', r`I = \frac{10}{10} = 1\ \text{A}`],
        ['Gerilimler.', r`V_R = 10\ \text{V},\qquad V_L = +j100\ \text{V},\qquad V_C = -j100\ \text{V}`],
        ['Kalite katsayısı.', r`Q = \frac{100}{10} = 10`],
        ['KGY: $10+j100-j100 = 10$ V. Yasa sağlanmaktadır.', ''],
      ] },
      { phasor: { items: [{ m: 0, a: 0 }, { m: 30, a: 0, from: 0, name: 'V_R', c: 1 }, { m: 100, a: 90, from: 0, name: 'V_L', c: 2 }, { m: 100, a: -90, from: 0, name: 'V_C', c: 3 }], alt: 'V_L yukarı, V_C aşağı yönlüdür ve uzunlukları eşittir. V_R sağa yönlüdür ve kaynak gerilimine eşittir.' }, cap: '$V_L$ ve $V_C$ eşit büyüklükte ve zıt yönlüdür; bu nedenle $V_R$ tek başına kaynak gerilimine eşittir. ($V_R$, görülebilmesi için üç kat uzun çizilmiştir.)' },
      r`Bu özellik, antenin yalnızca mikrovolt düzeyinde gerilim verdiği radyo alıcılarında yararlıdır. Güç devrelerinde ise tehlikelidir: kondansatör, kaynak gerilimine değil, kaynak geriliminin $Q$ katına dayanmalıdır.`,
      { trap: r`“$V_C$ kaynak gerilimini aşamaz” ifadesi, dirençli devreler ve kalıcı durumdaki basit RC devreleri için geçerlidir. L ve C'nin birlikte bulunduğu devrelerde yanlıştır. $V_L$ ve $V_C$ her an zıt işaretli olduğundan KGY yine sağlanır.` },
      { ask: { q: r`Seri bir devrede $R = 5\ \Omega$ ve rezonansta $\omega_0L = 200\ \Omega$'dur. Kaynak gerilimi 0.5 V'tur. $|V_C|$ değeri nedir?`, ans: 20, unit: 'V', why: r`$Q = 200/5 = 40$ ve $40\times0.5 = 20$ V bulunur.` } },
    ] },
    { title: 'Akımın frekansla değişimi: bant genişliği', body: [
      r`Kaynağın frekansı değiştirildiğinde akımın genliği de değişir ve $\omega_0$'da bir tepe oluşur. Bu bölümde tepenin **genişliği** incelenmektedir.`,
      { explore: { title: 'Rezonans eğrisi', text: 'Kaynak gerilimi 10 V, $L = 10$ mH\'dir. Eğrinin her noktası devre çözücüsüyle hesaplanmaktadır.', params: [{ k: 'R', label: 'Direnç', min: 5, max: 100, step: 5, val: 20, unit: 'Ω' }, { k: 'C', label: 'Sığa', min: 0.4, max: 4, step: 0.1, val: 1, unit: 'µF' }], live: false, circuit: serSrc, alt: 'R, 10 milihenrilik indüktör ve C ile seri bağlı 10 voltluk kaynak',
        read: p => { const w0 = 1 / Math.sqrt(1e-2 * p.C * 1e-6), B = p.R / 1e-2; return [['Rezonans $\\omega_0$', w0, 'rad/s'], ['Akımın tepe değeri', 10 / p.R, 'A'], ['$Q$', (w0 / B).toFixed(1)], ['Bant genişliği $R/L$', B, 'rad/s'], ['Rezonansta $|V_C|$', 10 * w0 / B, 'V']]; },
        plot: (p, s) => { const w0 = 1 / Math.sqrt(1e-2 * p.C * 1e-6), h = p.R / 2e-2, m = Math.hypot(h, w0), pk = 10 / p.R; const xs = Array.from({ length: 150 }, (_, k) => 200 + k * 119).concat([w0, w0 - h / 2, w0 + h / 2, w0 - h, w0 + h]).filter(x => x > 0).sort((a, b) => a - b); return { x: [0, 18000], y: [0, pk * 1.12], xl: 'ω (rad/s)', yl: 'akımın genliği (A)', alt: 'Akımın açısal frekansla değişimi ve yarı güç frekansları', series: [{ pts: xs.map(w => [w, C.abs(s.ac(w).i('R1'))]), c: 1 }], h: [{ y: pk / Math.SQRT2, label: 'tepe değerinin 0.707 katı' }], v: [{ x: m - h, label: 'ω₁' }, { x: m + h, label: 'ω₂' }] }; },
        note: p => p.R <= 10 ? 'Küçük direnç: yüksek ve dar bir tepe oluşur.' : p.R >= 60 ? 'Büyük direnç: alçak ve geniş bir tepe oluşur. Devrenin seçiciliği çok düşüktür.' : 'Direnç, tepenin yüksekliğini ve genişliğini değiştirir, yerini değiştirmez. Sığa ise tepenin yerini değiştirir.' } },
      { h: 'Yarı güç' },
      r`Tepenin nerede “bittiğini” belirleyen bir ölçüt gereklidir. Genellikle $R$'de harcanan **gücün** yarıya düştüğü noktalar alınır. Güç $|I|^2$ ile orantılı olduğundan akım bu noktalarda tepe değerinin $\frac{1}{\sqrt2} = 0.707$ katıdır.`,
      { derive: [
        [r`\frac{V_s}{\sqrt{R^2+X^2}} = \frac{1}{\sqrt2}\,\frac{V_s}{R}`, '$X = \\omega L-\\frac{1}{\\omega C}$ olmak üzere yarı güç koşulu.'],
        [r`R^2+X^2 = 2R^2 \;\Rightarrow\; X = \pm R`, 'İki tarafın karesi alınır ve ifade sadeleştirilir. Yarı güç noktalarında net reaktansın büyüklüğü dirence eşittir.'],
        [r`\omega L-\frac{1}{\omega C} = +R`, 'Önce artı işareti alınır. Bu, üst yarı güç frekansı $\\omega_2$\'yi verir.'],
        [r`\omega^2-\frac RL\,\omega-\frac{1}{LC} = 0`, 'Denklem $\\omega/L$ ile çarpılır ve düzenlenir.'],
        [r`\omega_2 = +\frac{R}{2L}+\sqrt{\left(\frac{R}{2L}\right)^2+\frac{1}{LC}}`, 'İkinci dereceden denklemin kök formülü uygulanır. Yalnızca pozitif çözüm geçerlidir.'],
        [r`\omega_1 = -\frac{R}{2L}+\sqrt{\left(\frac{R}{2L}\right)^2+\frac{1}{LC}}`, 'Eksi işareti ($X=-R$), aynı denklemi $+\\frac RL\\omega$ terimiyle verir. Bu, alt yarı güç frekansıdır.'],
        [r`B = \omega_2-\omega_1 = \frac RL`, 'Kareköklü terimler birbirini götürür. Elde edilen fark **bant genişliğidir** ve bu sonuç kesindir.'],
        [r`B = \frac{\omega_0}{Q}`, '$Q = \\omega_0L/R$ olduğundan bu biçim elde edilir. Büyük $Q$, dar bir tepe anlamına gelir.'],
      ], title: 'Yarı güç frekansları' },
      { h: 'Tepenin yarı güç frekanslarına göre yeri' },
      { derive: [
        [r`\omega_1\omega_2 = \frac{1}{LC} = \omega_0^2`, 'İki sonuç çarpılır. $(\\sqrt{\\dots}-a)(\\sqrt{\\dots}+a) = (\\dots)-a^2$ özdeşliği kullanılır. Buna göre $\\omega_0 = \\sqrt{\\omega_1\\omega_2}$ eşitliği kesindir; rezonans frekansı, bu iki frekansın aritmetik ortalaması değildir.'],
        [r`\omega_{1,2} \approx \omega_0\mp\frac B2`, '$Q$ yaklaşık 10 veya daha büyükse $\\left(\\frac{R}{2L}\\right)^2$, $\\omega_0^2$\'nin yanında çok küçüktür ve karekök içinde ihmal edilebilir.'],
      ] },
      r`$R=10\ \Omega$, $L=10$ mH ve $C=1\ \mu$F için $B = 1000$ rad/s olur. Kesin değerler $\omega_1 = 9512$ ve $\omega_2 = 10\,512$ rad/s'dir. Yaklaşık formül 9500 ve 10 500 sonuçlarını verir.`,
      r`[Geçici tepkide](#/lesson/t3/0) $\alpha = \frac{R}{2L}$ olarak bulunmuştu. Karşılaştırma yapılırsa $B = 2\alpha$ ve $Q = \frac{\omega_0}{2\alpha}$ elde edilir. Uyarıldıktan sonra uzun süre salınım yapan bir devrenin rezonans tepesi de dardır.`,
      { iso: 'tuner', alt: 'Eski bir radyo: ayarlı kondansatör çevrildiğinde rezonans frekansı istasyonların frekansları boyunca kayar', cap: 'Göstergenin ibresi A ya da B istasyonunda yükselinceye kadar düğmeyi çeviriniz. Ardından düşük Q değerini seçiniz. Tepe genişler ve bir istasyonun yakınındayken diğer istasyon da alınmaya başlar.' },
      { h: 'Eğrinin tek formülle ifadesi' },
      { derive: [
        [r`\omega L = \frac{\omega}{\omega_0}\,\omega_0L = \frac{\omega}{\omega_0}\,QR,\qquad \frac{1}{\omega C} = \frac{\omega_0}{\omega}\,QR`, 'İki reaktans da $Q$ cinsinden yazılır.'],
        [r`\frac{I}{I_0} = \frac{R}{Z} = \frac{1}{1+jQ\left(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\right)}`, 'Pay ve payda $R$\'ye bölünür. Sonuç yalnızca $Q$\'ye ve $\\omega/\\omega_0$ oranına bağlıdır.'],
      ] },
      { trap: r`$\omega_0/Q$ ile bulunan $B$'nin birimi rad/s'dir. Hz cinsinden değer için $f_0/Q$ kullanılır. Bu iki birim karıştırılmamalı, örneğin $f_0$ ile $R/L$ aynı işlemde kullanılmamalıdır.` },
      { ask: { q: r`Seri bir devrenin rezonans frekansı $f_0 = 1$ MHz, kalite katsayısı $Q = 50$'dir. Bant genişliği kaç kHz'tir?`, ans: 20, unit: 'kHz', why: r`$1000/50 = 20$ kHz olur. Devre yaklaşık 990 kHz ile 1010 kHz arasını geçirir.` } },
    ] },
    { title: 'Q\'nün enerji ile ilişkisi', body: [
      r`$Q$'nün enerjiye dayanan daha temel bir anlamı vardır. Bunu görmek için rezonanstaki enerji alışverişi incelenir.`,
      { derive: [
        [r`i = I_0\cos\omega_0t`, 'Akım referans olarak seçilir.'],
        [r`v_C = \frac{I_0}{\omega_0C}\sin\omega_0t`, 'Kondansatör gerilimi akımdan 90° geridedir ve $\\cos(x-90^\\circ) = \\sin x$ olur.'],
        [r`w_L = \tfrac12LI_0^2\cos^2\omega_0t`, 'Manyetik enerji.'],
        [r`w_C = \tfrac12C\,\frac{I_0^2}{\omega_0^2C^2}\sin^2\omega_0t \qquad = \tfrac12LI_0^2\sin^2\omega_0t`, 'Elektrik enerjisi. $\\frac{1}{\\omega_0^2C} = L$ eşitliği kullanılmıştır.'],
        [r`w = w_L+w_C = \tfrac12LI_0^2`, '$\\cos^2+\\sin^2 = 1$ olduğundan **toplam enerji sabittir.** Enerji L ile C arasında gidip gelir; kaynak yalnızca $R$\'de harcanan enerjiyi karşılar.'],
      ], title: 'Depolanan enerji' },
      { plot: { x: [0, 1], y: [0, 1.15], xl: 't / T', yl: 'enerji / toplam', height: 260, alt: 'Manyetik enerji ile elektrik enerjisi birbirine zıt yönde değişir, toplamları sabittir', series: [{ name: 'indüktörde', f: t => Math.cos(2 * PI * t) ** 2, c: 2 }, { name: 'kondansatörde', f: t => Math.sin(2 * PI * t) ** 2, c: 3 }, { name: 'toplam', f: () => 1, c: 1 }] } },
      { derive: [
        [r`P = \tfrac12R\,I_0^2`, 'Dirençte harcanan ortalama güç.'],
        [r`w_{lost} = P\,T = \tfrac12RI_0^2\cdot\frac{2\pi}{\omega_0}`, 'Bir periyotta, yani $T = 2\\pi/\\omega_0$ süresinde harcanan enerji.'],
        [r`\frac{w}{w_{lost}} = \frac{\frac12LI_0^2}{\frac12RI_0^2}\cdot\frac{\omega_0}{2\pi} = \frac{1}{2\pi}\cdot\frac{\omega_0L}{R}`, 'Depolanan enerjinin bir periyotta harcanan enerjiye oranı.'],
        [r`Q = 2\pi\,\frac{\text{depolanan enerji}}{\text{bir periyotta harcanan enerji}}`, '$Q$\'nün enerjiye dayanan tanımı elde edilir.'],
      ], title: 'Depolanan enerjinin harcanan enerjiye oranı' },
      r`$Q = 10$ için devre, depolanan enerjinin her periyotta $2\pi/10 = \%63$ kadarını kaybeder ve kaynak bu kaybı karşılamak zorundadır. Kalite katsayısı çok yüksek bir devrede, örneğin $Q = 1000$ için, kayıp yalnızca %0.6 olur. Kol saatlerindeki kuvars kristalinde $Q$ değeri 10 000'in üzerine çıkar. Bu tanım, $L$ ve $R$ içermeyen salıncak veya çan gibi sistemler için de geçerlidir.`,
      { trap: r`$2\pi$ çarpanı tanımın bir parçasıdır. Depolanan enerjinin bir periyotta harcanan enerjiye oranı $Q$ değil, $Q/2\pi$'dir.` },
      { ask: { q: r`Bir rezonans devresinde 5 mJ enerji depolanmaktadır ve $Q = 100$'dür. Devre bir periyotta kaç mJ enerji kaybeder?`, ans: 0.3142, unit: 'mJ', why: r`$2\pi\times5/100 = 0.314$ mJ bulunur.` } },
    ] },
    { title: 'Paralel rezonans ve gerçek bobin', body: [
      'Bu bölümde R, L ve C paralel bağlıdır ve bir akım kaynağıyla beslenmektedir.',
      { fig: 'I_s IAC 0,4 0,0 I_s flip name=""\nW 0,0 12,0\nR1 R 4,0 4,4 R name="" i="I_R"\nL1 L 8,0 8,4 L name="" i="I_L"\nC1 C 12,0 12,4 C name="" i="I_C"\nW 0,4 12,4', alt: 'Paralel bağlı R, L ve C elemanlarını besleyen akım kaynağı I_s' },
      { derive: [
        [r`Y = \frac1R+j\left(\omega C-\frac{1}{\omega L}\right)`, 'Paralel bağlı elemanların admitansları toplanır.'],
        [r`\omega_0 = \frac{1}{\sqrt{LC}}`, 'Parantez içindeki ifade, seri devredekiyle aynı frekansta sıfır olur.'],
        [r`V = \frac{I_s}{Y},\qquad |V|_{max} = R\,I_s`, 'Rezonansta $Y$ en küçük değerindedir; bu nedenle empedans ve gerilim **en büyük** değerlerini alır. L ve C birlikte açık devre gibi davranır.'],
        [r`\frac{|I_L|}{I_s} = \frac{RI_s/(\omega_0L)}{I_s} = \frac{R}{\omega_0L} = Q`, 'Bu devrede L ve C\'nin **akımları** kaynak akımının $Q$ katıdır. Bu akımlar, L ve C\'nin oluşturduğu çevrede dolaşır.'],
        [r`Q = \frac{R}{\omega_0L} = \omega_0RC,\qquad B = \frac{\omega_0}{Q} = \frac{1}{RC}`, 'Denklemin biçimi öncekiyle aynıdır; yalnızca $R\\to\\frac1R$, $L\\to C$ ve $C\\to L$ dönüşümleri yapılır. Böylece bant genişliği $\\frac RL$ yerine $\\frac{1}{RC}$ olur.'],
      ], title: 'Seri ve paralel rezonansın karşılaştırılması' },
      { table: [['', 'Seri', 'Paralel'], ['$\\omega_0$\'da', '$Z$ en küçük, $=R$', '$Z$ en büyük, $=R$'], ['$Q$ katına çıkan büyüklükler', 'L ve C\'nin gerilimleri', 'L ve C\'nin akımları'], ['$Q$', '$\\omega_0L/R$', '$R/(\\omega_0L)$'], ['$B$', '$R/L$', '$1/(RC)$'], ['yüksek $Q$ için gerekli koşul', 'küçük $R$', 'büyük $R$']] },
      { trap: r`**Paralel** devrede **büyük** direnç yüksek $Q$ sağlar. Seri ve paralel devrelerin $Q$ formülleri birbirinin çarpmaya göre tersidir. Formül seçilirken, direncin artmasının kaybı artırıp artırmadığına bakılmalıdır. Paralel devrede daha büyük bir $R$ daha az akım çeker ve daha az kayba yol açar.` },
      { h: 'Gerçek bobin' },
      r`Bobin telden sarılır ve telin bir direnci vardır. Gerçek bir paralel devrede bu $r$ direnci **L ile seri bağlıdır**.`,
      { fig: 'I_s IAC 0,7 0,0 I_s flip name=""\nW 0,0 10,0\nL1 L 5,0 5,4 L name="" i="I_L"\nR1 R 5,4 5,7 r name=""\nC1 C 10,0 10,7 C name="" i="I_C"\nW 0,7 10,7', alt: 'Seri direnci r olan L bobinini ve ona paralel bağlı C kondansatörünü besleyen akım kaynağı' },
      { derive: [
        [r`Y = \frac{1}{r+j\omega L}+j\omega C`, 'Paralel bağlı iki kolun admitansı.'],
        [r`\frac{1}{r+j\omega L} = \frac{r-j\omega L}{r^2+\omega^2L^2}`, 'Pay ve payda, paydanın eşleniğiyle çarpılır.'],
        [r`Y = \frac{r}{r^2+\omega^2L^2} \qquad +\,j\Bigl(\omega C-\frac{\omega L}{r^2+\omega^2L^2}\Bigr)`, 'Gerçel ve sanal kısımlar ayrılır.'],
        [r`r^2+\omega^2L^2 = \frac LC`, 'Rezonansta gerilim ile akım aynı fazdadır, yani sanal kısım sıfırdır. Denklem $\\omega$\'ya bölünür ve çözülür.'],
        [r`\omega_r = \sqrt{\frac{1}{LC}-\left(\frac rL\right)^2}`, 'Bu değer $\\frac{1}{\\sqrt{LC}}$\'den küçüktür. $r$, $\\sqrt{L/C}$\'den büyükse böyle bir frekans yoktur.'],
        [r`Z(\omega_r) = \frac{r^2+\omega_r^2L^2}{r} = \frac{L}{rC}`, '$Y$\'nin yalnızca gerçel kısmı kalır. Dördüncü satırdaki sonuç kullanılır. **Küçük** bir $r$ değeri **büyük** bir empedans verir.'],
      ], title: 'Gerçek bobinli devrede rezonans' },
      r`Burada “rezonans”, gerilim ile akımın aynı fazda olması anlamına gelir. $|Z|$'nin en büyük değeri biraz farklı bir frekanstadır. Kayıpları küçük olan bobinlerde bu fark ihmal edilebilir.`,
      { example: 'Direnci 10 Ω olan bobin', text: r`$L = 1$ mH, $r = 10\ \Omega$ ve $C = 1\ \mu$F'dır. Rezonans frekansında devrenin uçlarındaki gerilim 10 V'tur. Bütün akımları bulunuz.`, steps: [
        ['Rezonans frekansı. $\\frac{1}{LC} = 10^9$ ve $\\frac rL = 10^4$.', r`\omega_r = \sqrt{10^9-10^8} = 30\,000\ \text{rad/s}`],
        ['$r$ olmasaydı bu değer 31 623 rad/s olurdu.', ''],
        ['Bobinin empedansı.', r`r+j\omega_rL = 10+j30\ \Omega`],
        ['Bobin akımı.', r`I_L = \frac{10}{10+j30} = \frac{10\,(10-j30)}{1000} \qquad = 0.1-j0.3\ \text{A}`],
        ['Kondansatör akımı. $\\omega_rC = 0.03$ S.', r`I_C = j0.03\times10 = j0.3\ \text{A}`],
        ['Toplam akım: sanal kısımlar birbirini götürür.', r`I_s = 0.1\ \text{A},\qquad Z = \frac{10}{0.1} = 100\ \Omega`],
        ['Sağlama: $\\frac{L}{rC} = \\frac{10^{-3}}{10\\times10^{-6}} = 100\\ \\Omega$.', ''],
      ] },
      { phasor: { items: [{ m: 0, a: 0 }, { m: 316, a: -71.57, name: 'I_L', c: 2 }, { m: 300, a: 90, from: 1, name: 'I_C', c: 3 }, { m: 100, a: 0, from: 0, name: 'I_s', c: 1 }], alt: '316 miliamperlik bobin akımı gerilimden 72 derece geridedir. 300 miliamperlik kondansatör akımı yukarı yönlüdür; toplam, gerçel eksen üzerinde 100 miliamperdir.' }, cap: 'Gerilim gerçel eksen üzerindedir. Kollardan 316 mA ve 300 mA geçerken kaynaktan yalnızca 100 mA çekilir. Bu durum, güç katsayısının düzeltilmesine bir başka örnektir.' },
      { ask: { q: r`Direnci $r = 5\ \Omega$ olan 2 mH'lik bir bobin, 4 nF'lık bir kondansatöre paralel bağlıdır. Rezonansta empedans kaç kΩ'dur?`, ans: 100, unit: 'kΩ', why: r`$\dfrac{L}{rC} = \dfrac{2\times10^{-3}}{5\times4\times10^{-9}} = 10^5\ \Omega$.` } },
    ] },
    { title: 'Birinci dereceden filtreler', body: [
      r`Filtre, oranı frekansa bağlı olan bir gerilim bölücüdür. Filtrenin **kazancı**, çıkış fazörünün giriş fazörüne oranıdır.`,
      { eq: r`H = \frac{V_o}{V_i},\qquad |H| = \frac{\text{çıkış genliği}}{\text{giriş genliği}},\qquad \angle H = \text{faz kayması}` },
      { h: 'RC alçak geçiren filtre' },
      { fig: 'P 0,0 "" l\nP 0,4 "" l\nT -0.7,2 "V_i"\nR1 R 0,0 5,0 R name=""\nC1 C 5,0 5,4 C name=""\nW 5,0 8,0\nP 8,0 "" r\nW 0,4 8,4\nP 8,4 "" r\nT 8.8,2 "V_o"', alt: 'RC alçak geçiren filtre: giriş V_i, seri direnç R, çıkış V_o ise C kondansatörünün uçlarındadır' },
      { derive: [
        [r`H = \frac{\frac{1}{j\omega C}}{R+\frac{1}{j\omega C}} = \frac{1}{1+j\omega RC}`, 'Gerilim bölücü bağıntısı yazılır. Ardından pay ve payda $j\\omega C$ ile çarpılır.'],
        [r`\omega_c = \frac{1}{RC}`, 'Bu özel frekansa **kesim frekansı** denir. Kesim frekansı, zaman sabitinin çarpmaya göre tersidir.'],
        [r`H = \frac{1}{1+j\,\omega/\omega_c}`, 'Kazanç yalnızca $\\omega/\\omega_c$ oranına bağlıdır.'],
        [r`|H| = \frac{1}{\sqrt{1+(\omega/\omega_c)^2}}`, 'Büyüklük.'],
        [r`\varphi = -\tan^{-1}\frac{\omega}{\omega_c}`, 'Faz, paydanın açısının eksi işaretlisidir. Çıkış, girişten geridedir.'],
      ], title: 'Kazanç ve faz' },
      r`Düşük frekanslarda ($\omega\ll\omega_c$) $|H|\approx1$ olur ve dalgalar geçer. Yüksek frekanslarda ($\omega\gg\omega_c$) $|H|\approx\omega_c/\omega$ olur; bu değer küçüktür. Filtreye bu nedenle alçak geçiren filtre denir.`,
      { h: 'Kesim frekansının anlamı' },
      r`$\omega = \omega_c$'de $|H| = \frac{1}{\sqrt2} = 0.707$ ve $\varphi = -45^\circ$ olur. Genliğin karesi yarıya indiğinden, çıkışa bağlı bir dirençte en büyük gücün yarısı harcanır. Bu, bant genişliğinin tanımında kullanılan yarı güç ölçütünün aynısıdır.`,
      { h: 'RC yüksek geçiren filtre' },
      { fig: 'P 0,0 "" l\nP 0,4 "" l\nT -0.7,2 "V_i"\nC1 C 0,0 5,0 C name=""\nR1 R 5,0 5,4 R name=""\nW 5,0 8,0\nP 8,0 "" r\nW 0,4 8,4\nP 8,4 "" r\nT 8.8,2 "V_o"', alt: 'RC yüksek geçiren filtre: kondansatör seri bağlıdır, çıkış direncin uçlarındadır' },
      { derive: [
        [r`H = \frac{R}{R+\frac{1}{j\omega C}} = \frac{j\omega RC}{1+j\omega RC}`, 'Bu devrede çıkış, direncin uçlarından alınır.'],
        [r`|H| = \frac{\omega/\omega_c}{\sqrt{1+(\omega/\omega_c)^2}}`, '$\\omega_c = \\frac{1}{RC}$ değeri değişmez. Bu kez düşük frekanslı dalgalar bastırılır.'],
        [r`\varphi = 90^\circ-\tan^{-1}\frac{\omega}{\omega_c}`, 'Paydaki $j$ çarpanı faza $+90^\\circ$ ekler. Çıkış, girişten ileridedir.'],
      ] },
      { h: 'İndüktörlü filtreler' },
      { fig: 'V1 VAC 0,0 0,4 V_i flip name=""\nL1 L 0,0 4,0 L name=""\nR1 R 4,0 4,4 R name="" v="V_o "\nW 0,4 4,4\nT 2,5.2 "alçak geçiren"\nV2 VAC 10,0 10,4 V_i flip name=""\nR2 R 10,0 14,0 R name=""\nL2 L 14,0 14,4 L name="" v="V_o "\nW 10,4 14,4\nT 12,5.2 "yüksek geçiren"', alt: 'Solda indüktör seri bağlıdır ve çıkış direncin uçlarındadır: alçak geçiren filtre. Sağda direnç seri bağlıdır ve çıkış indüktörün uçlarındadır: yüksek geçiren filtre.' },
      { derive: [
        [r`H = \frac{R}{R+j\omega L} = \frac{1}{1+j\,\omega/\omega_c},\qquad \omega_c = \frac RL`, 'Çıkış $R$\'nin uçlarındadır: alçak geçiren filtrenin formülü, farklı bir kesim frekansıyla elde edilir.'],
        [r`H = \frac{j\omega L}{R+j\omega L} = \frac{j\,\omega/\omega_c}{1+j\,\omega/\omega_c}`, 'Çıkış $L$\'nin uçlarındadır: yüksek geçiren filtrenin formülü elde edilir.'],
      ] },
      { key: r`$\omega_c = \dfrac{1}{RC}$ veya $\dfrac RL$'dir; her iki durumda da $\dfrac1\tau$'ya eşittir. $\omega_c$'de kazanç 0.707, faz $\mp45^\circ$ olur.` },
      { video: 'filter' },
      { h: 'Filtre türünün iki uç frekansta incelenerek belirlenmesi' },
      r`Filtrenin türü formül kullanılmadan belirlenebilir. $\omega\to0$ için kondansatör açık devre, indüktör kısa devredir. $\omega\to\infty$ için durum tersine döner. Her iki eşdeğer devre çizilir ve çıkış geriliminin hangisinde sıfırdan farklı kaldığına bakılır.`,
      { trap: r`$\omega = 2\omega_c$'de $|H|$, $\frac{1}{\sqrt5} = 0.447$ olur; bu değer ne 0.707'nin yarısı ne de sıfırdır. Kesim frekansında kazanç aniden sıfıra inmez. Birinci dereceden bir filtrenin kazancı frekansla kademeli olarak azalır.` },
      { ask: { q: r`Bir RC alçak geçiren filtrede $R = 1$ kΩ ve $C = 1\ \mu$F'dır. Giriş $5\cos(3000t)$ V'tur. Çıkışın genliği nedir?`, ans: 1.581, unit: 'V', why: r`$\omega_c = 1000$ rad/s olduğundan $\omega/\omega_c = 3$ ve $|H| = 1/\sqrt{10} = 0.316$ bulunur.` } },
      { ask: { q: 'Bir devrede giriş, seri bağlı bir indüktörü beslemekte; çıkış, indüktörden sonra gelen kondansatörün uçlarından alınmaktadır. Bu devre çok yüksek frekansları nasıl etkiler?', options: ['Geçirir', 'Bastırır'], answer: 1, why: 'Çok yüksek frekanslarda indüktör açık devre, kondansatör kısa devre gibi davranır. Çıkış gerilimi sıfıra yaklaşır.', wrong: ['L yerine açık devre, C yerine kısa devre yerleştirip devreyi yeniden inceleyiniz.', ''] } },
    ] },
    { title: 'Desibel ve Bode diyagramları', body: [
      r`Kazanç değerleri 1'den 0.0001'e ve daha küçük değerlere kadar uzanır. Doğrusal bir eksende küçük değerlerin tümü ayırt edilemez hâle gelir. Bu nedenle logaritmik bir ölçek kullanılır.`,
      { eq: r`G_{dB} = 20\log_{10}|H|` },
      r`Birim **desibeldir** (dB). 20 çarpanı şöyle açıklanır: bel, iki *gücün* oranının logaritmasıdır; desibel ise belin onda biridir: $10\log\frac{P_2}{P_1}$. Eşit dirençlerde güç $V^2$ ile orantılı olduğundan $10\log|H|^2 = 20\log|H|$ elde edilir.`,
      { table: [['$|H|$', '10', '2', '1', '0.707', '0.5', '0.1', '0.01'], ['dB', '+20', '+6.02', '0', '−3.01', '−6.02', '−20', '−40']] },
      { derive: [
        [r`20\log|H_1H_2| \qquad = 20\log|H_1|+20\log|H_2|`, 'Art arda bağlı katların kazançları çarpılır, desibel değerleri **toplanır** (bir katın diğerini etkilememesi koşuluyla; sonraki bölüme bakınız).'],
        [r`|H| = 10^{\,G_{dB}/20}`, 'Ters dönüşüm.'],
      ] },
      { h: 'Alçak geçiren filtrenin iki doğruyla çizilmesi' },
      { derive: [
        [r`G_{dB} = -20\log\sqrt{1+(\omega/\omega_c)^2}`, 'Alçak geçiren filtrenin desibel cinsinden kazancı.'],
        [r`\omega\ll\omega_c:\qquad G_{dB}\approx-20\log1 = 0`, 'Kareli terim 1\'in yanında ihmal edilir. 0 dB\'de yatay bir doğru elde edilir.'],
        [r`\omega\gg\omega_c:\qquad G_{dB}\approx-20\log\frac{\omega}{\omega_c}`, 'Bu bölgede 1 ihmal edilir. $\\omega$\'nın her 10 katlık artışında kazanç 20 dB azalır. Logaritmik eksende bu bağıntı, eğimi **dekad başına −20 dB** olan bir doğrudur.'],
        [r`\omega = \omega_c:\qquad G_{dB} = -3.01`, 'İki doğru bu frekansta, 0 dB\'de kesişir. Gerçek eğri 3 dB aşağıdadır. En büyük hata bu noktadadır.'],
      ], title: 'Asimptotlar ve köşe frekansı' },
      r`Kazancın desibel cinsinden ve fazın $\log\omega$'ya göre çizildiği bu gösterime **Bode diyagramı** denir. Faz için $0.1\,\omega_c$'ye kadar $0^\circ$ alınır; ardından $\omega_c$'de $-45^\circ$'den geçen bir doğru, $10\,\omega_c$'den sonra da $-90^\circ$ çizilir. Bu yaklaşımın hatası hiçbir frekansta 6°'yi aşmaz.`,
      { explore: { title: 'RC filtresinin Bode diyagramı', params: [{ k: 't', label: 'Tür', options: [['alçak geçiren', 'lp'], ['yüksek geçiren', 'hp']], val: 'lp' }, { k: 'R', label: 'Direnç', min: 1, max: 100, val: 10, unit: 'kΩ', log: true }, { k: 'C', label: 'Sığa', min: 1, max: 100, val: 10, unit: 'nF', log: true }, { k: 'f', label: 'İncelenen frekans', min: 10, max: 100000, val: 5000, unit: 'Hz', log: true }], live: false, circuit: p => filt[p.t](p.R, p.C), alt: 'Girişi V_i, çıkışı V_o olan RC filtresi',
        read: (p, s) => { const h = s.ac(2 * PI * p.f).v('A'); return [['Kesim frekansı $f_c$', 1e6 / (2 * PI * p.R * p.C), 'Hz'], ['Bu frekansta $|H|$', C.abs(h).toFixed(3)], ['Bu frekansta kazanç', dB(C.abs(h)).toFixed(1).replace('-', '−') + ' dB'], ['Bu frekansta faz', C.deg(h).toFixed(1).replace('-', '−') + '°']]; },
        plot: (p, s) => { const fc = 1e6 / (2 * PI * p.R * p.C), g = f => dB(C.abs(s.ac(2 * PI * f).v('A'))), lo = p.t === 'lp', pts = Array.from({ length: 121 }, (_, k) => { const f = 10 ** (1 + k / 30); return [f, g(f)]; }), S = f => lo ? (f < fc ? 0 : dB(fc / f)) : (f > fc ? 0 : dB(f / fc)); return { x: [10, 1e5], y: [-60, 5], logx: true, xl: 'frekans (Hz)', yl: 'kazanç (dB)', alt: 'Logaritmik frekans ekseninde desibel cinsinden kazanç ve doğrularla yapılan yaklaşık çizim', series: [{ name: 'gerçek kazanç', pts, c: 1 }, { name: 'doğrularla yaklaşım', f: S, c: 2, dash: 1 }], marks: [{ x: p.f, y: Math.max(-60, g(p.f)), label: '' }] }; },
        note: p => { const x = p.f * 2 * PI * p.R * p.C * 1e-6; return Math.abs(Math.log10(x)) < .1 ? 'İncelenen frekans köşe frekansındadır. Gerçek eğri, yaklaşık çizimin yaklaşık 3 dB altındadır.' : (x > 1) === (p.t === 'lp') ? 'İncelenen frekans durdurma bandındadır. Köşe frekansından on kat daha uzaklaşıldığında kazanç 20 dB daha azalır.' : 'İncelenen frekans geçirme bandındadır. Dalga hemen hemen değişmeden geçer.'; } } },
      { h: 'Alçak geçiren filtrenin fazı' },
      { plot: { x: [10, 1e5], y: [-100, 10], logx: true, xl: 'frekans (Hz), kesim frekansı 1 kHz', yl: 'faz (°)', height: 260, alt: 'Alçak geçiren filtrenin fazı 0\'dan eksi 90 dereceye iner ve kesim frekansında eksi 45 dereceden geçer', series: [{ name: 'gerçek faz', f: x => -Math.atan(x / 1e3) * D, c: 1 }, { name: 'doğrularla yaklaşım', f: x => x < 100 ? 0 : x > 1e4 ? -90 : -45 - 45 * Math.log10(x / 1e3), c: 2, dash: 1 }], marks: [{ x: 1000, y: -45, label: '−45°' }] } },
      r`Yüksek geçiren filtrenin diyagramı bunun simetriğidir: kazanç $\omega_c$'ye kadar dekad başına +20 dB ile artar, sonra sabit kalır. Faz $+90^\circ$'den $0^\circ$'ye iner.`,
      { trap: r`−3 dB, “%3 azalma” anlamına gelmez. Gerilimde 0.707, güçte 0.5 çarpanına karşılık gelir. −20 dB ise gerilimin yüzde birine değil, onda birine karşılık gelir.` },
      { ask: { q: r`Bir RC alçak geçiren filtrede $f_c = 100$ Hz'tir. Doğrularla yapılan yaklaşık çizime göre 10 kHz'teki kazanç kaç dB'dir?`, ans: -40, unit: 'dB', why: r`100 Hz ile 10 kHz arasında iki dekad vardır: $2\times(-20) = -40$ dB, yani 0.01 çarpanı elde edilir.` } },
    ] },
    { title: 'Yüklü filtreler, bant geçiren ve bant durduran filtreler', body: [
      { h: 'Yük bağlı filtre' },
      r`Buraya kadar çıkışa herhangi bir eleman bağlanmamıştır. Gerçek bir $R_L$ yükü akım çeker ve filtrenin özelliklerini değiştirir.`,
      { example: 'Değeri R\'ye eşit olan yük', text: r`$R = 1$ kΩ ve $C = 1\ \mu$F olan bir RC alçak geçiren filtre, 1 kΩ'luk bir yükü beslemektedir. Düşük frekanslardaki kazancı ve kesim frekansını bulunuz.`, fig2: 'V_i VAC 0,0 0,4 V_i flip name=""\nR1 R 0,0 5,0 1k\nC1 C 5,0 5,4 1u\nW 5,0 9,0\nR_L R 9,0 9,4 1k v="V_o\u00a0"\nW 0,4 9,4', alt: 'Çıkışına 1 kiloohmluk yük direnci bağlı, 1 kiloohm ve 1 mikrofaraddan oluşan alçak geçiren filtre', steps: [
        ['Kondansatör devreden çıkarılır ve kaynak, $R$ ve $R_L$\'den oluşan kısmın Thévenin eşdeğeri bulunur.', r`V_{th} = V_i\,\frac{R_L}{R+R_L} = \tfrac12V_i,\qquad R_{th} = \frac{R\,R_L}{R+R_L} = 500\ \Omega`, 'V_t VAC 0,0 0,4 ½V_i flip name=""\nR1 R 0,0 5,0 500\nC1 C 5,0 5,4 1u v="V_o\u00a0"\nW 0,4 5,4', 'Thévenin eşdeğeri: giriş geriliminin yarısı, 500 ohmluk direnç ve kondansatör'],
        ['Elde edilen devre yine basit bir alçak geçiren filtredir; ancak girişi ve direnci daha küçüktür.', r`\omega_c = \frac{1}{R_{th}C} = 2000\ \text{rad/s}`],
        ['Buna göre yük, geçirme bandındaki kazancı yarıya indirir (−6 dB) ve kesim frekansını iki katına çıkarır.', r`H = \frac{0.5}{1+j\,\omega/2000}`],
      ] },
      { key: r`Yük bağlı durumda geçirme bandı kazancı $\dfrac{R_L}{R+R_L}$, kesim frekansı $\dfrac{1}{(R\,\|\,R_L)\,C}$ olur. $R_L\ge10R$ ise yükün etkisi küçüktür.` },
      { trap: r`Art arda bağlı iki eş RC katının toplam kazancı $H\cdot H$ **değildir**. İkinci kat birinci katı yükler. Çarpım kuralı, yalnızca ikinci katın empedansı birincininkinden çok daha büyük olduğunda geçerlidir.` },
      { h: 'Seri RLC devresiyle bant geçiren filtre' },
      r`Çıkış, $R$'nin uçlarından alınır. Çıkış gerilimi $R\,I$ olduğundan rezonans eğrisini izler.`,
      { fig: 'V_i VAC 0,0 0,4 V_i flip name=""\nL1 L 0,0 4,0 L name=""\nC1 C 4,0 8,0 C name=""\nR1 R 8,0 8,4 R name="" v="V_o\u00a0"\nW 0,4 8,4', alt: 'Seri bağlı L ve C, çıkış R\'nin uçlarında: bant geçiren filtre' },
      { eq: r`H = \frac{R}{R+j\Bigl(\omega L-\frac{1}{\omega C}\Bigr)} \qquad = \frac{1}{1+jQ\Bigl(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\Bigr)}` },
      r`Kazanç $\omega_0$'da 1, $\omega_1$ ve $\omega_2$'de 0.707'dir. Geçirme bandının genişliği $B = \omega_0/Q$'dür. Düşük frekansları kondansatör, yüksek frekansları indüktör engeller.`,
      { h: 'Bant durduran filtre' },
      r`Çıkış, seri bağlı L ve C'nin birlikte uçlarından alınır. $\omega_0$'da bu seri kolun empedansı sıfırdır ve çıkış kısa devre olur. Böylece tek bir frekans, örneğin şebekeden kaynaklanan 50 Hz'lik gürültü bastırılır.`,
      { fig: 'V_i VAC 0,0 0,6 V_i flip name=""\nR1 R 0,0 5,0 R name=""\nL1 L 5,0 5,3 L name=""\nC1 C 5,3 5,6 C name=""\nW 5,0 8,0\nP 8,0 "" r\nW 0,6 8,6\nP 8,6 "" r\nT 8.8,3 "V_o"', alt: 'Seri R direnci, çıkış seri bağlı L ve C\'nin uçlarında: bant durduran filtre' },
      { derive: [
        [r`H = \frac{j\left(\omega L-\frac{1}{\omega C}\right)}{R+j\left(\omega L-\frac{1}{\omega C}\right)}`, 'Gerilim bölücü bağıntısı.'],
        [r`|H| = \frac{|X|}{\sqrt{R^2+X^2}}`, 'Burada $X = \\omega L-\\frac{1}{\\omega C}$\'dir. Kazanç $X=0$ için 0 olur, rezonanstan uzaklaşıldıkça her iki yanda 1\'e yaklaşır.'],
        [r`|X| = R \;\Rightarrow\; |H| = 0.707`, 'Öncekilerle aynı $\\omega_1$ ve $\\omega_2$ frekansları bulunur. $B = R/L$ olur.'],
      ] },
      { plot: { x: [100, 1e4], y: [0, 1.1], logx: true, xl: 'frekans (Hz), rezonans frekansı 1 kHz', yl: 'kazanç |H|', alt: 'Bant geçiren filtrenin kazancı omega 0\'da en büyük değeri olan 1\'e ulaşır, bant durduran filtrenin kazancı aynı frekansta sıfıra iner. Q değeri 3\'tür.', series: [{ name: 'bant geçiren, $Q=3$', f: x => 1 / Math.hypot(1, 3 * (x / 1e3 - 1e3 / x)), c: 1 }, { name: 'bant durduran, $Q=3$', f: x => { const u = 3 * (x / 1e3 - 1e3 / x); return Math.abs(u) / Math.hypot(1, u); }, c: 2 }], h: [{ y: Math.SQRT1_2, label: '0.707' }] }, cap: 'İki eğri, yarı güç frekanslarında kesişir.' },
      { h: 'Gerçek bobinli filtreler' },
      { derive: [
        [r`|H(\omega_0)| = \frac{R}{R+r}`, 'Bant geçiren filtre: gerilimin bir kısmı bobinin $r$ direnci üzerine düşer; bu nedenle tepe kazancı 1\'den küçüktür.'],
        [r`|H(\omega_0)| = \frac{r}{R+r}`, 'Bant durduran filtre: L ve C\'den oluşan kolda $r$ direnci kalır. Bu nedenle çentikte kazanç sıfıra inmez.'],
        [r`Q = \frac{\omega_0L}{R+r},\qquad B = \frac{R+r}{L}`, 'Bant genişliğini çevrenin **toplam** direnci belirler.'],
      ] },
      { ask: { q: r`Bir bant geçiren filtrede $R = 45\ \Omega$, bobinin direnci $r = 5\ \Omega$ ve indüktansı $L = 5$ mH'dir. Bant genişliği nedir?`, ans: 10000, unit: 'rad/s', why: r`$B = \dfrac{45+5}{0.005} = 10^4$ rad/s.` } },
    ] },
    { title: 'Filtre tasarımı ve sınanması', body: [
      r`Çözümlemede eleman değerlerinden devrenin davranışına gidilir. Tasarımda ise ters yön izlenir. Genellikle eleman sayısı koşul sayısından fazla olduğundan bir değer **seçilir**, diğerleri hesaplanır.`,
      { h: 'Birinci dereceden filtre: bir koşul' },
      r`$f_c$ verilmiştir. $R$, yük direncinden çok küçük (onda biri veya daha azı), kaynağın iç direncinden çok büyük seçilir. Ardından $C = \dfrac{1}{2\pi f_cR}$ hesaplanır.`,
      r`Örnek: $f_c = 2$ kHz ve yük 100 kΩ olsun. $R = 5$ kΩ seçilirse $C = \dfrac{1}{2\pi\cdot2000\cdot5000} = 15.9$ nF bulunur. $R$'nin 20 katı olan yük, kazancı yalnızca $\frac{100}{105} = 0.95$ değerine düşürür.`,
      { h: 'İkinci dereceden filtre: iki koşul' },
      { derive: [
        [r`Q = \frac{f_0}{B_f}`, 'İstenen merkez frekansı ve bant genişliği, her ikisi de Hz cinsinden kullanılır.'],
        [r`L = \frac{Q\,R_{total}}{\omega_0}`, 'Toplam direnç seçilir; indüktans, $Q = \\omega_0L/R$ bağıntısından bulunur.'],
        [r`C = \frac{1}{\omega_0^2L}`, 'Rezonans koşulundan bulunur.'],
      ], title: 'Verilen $f_0$ ve $B$ için seri RLC devresi' },
      { example: '10 kHz merkez frekanslı bant geçiren filtre', text: r`Merkez frekansı 10 kHz, bant genişliği 500 Hz olacaktır. Kullanılacak bobinin direnci yaklaşık 8 Ω'dur. Toplam direnci 50 Ω alarak filtreyi tasarlayınız.`, steps: [
        ['Kalite katsayısı.', r`Q = \frac{10\,000}{500} = 20`],
        ['Açısal frekans.', r`\omega_0 = 2\pi\times10^4 = 62\,830\ \text{rad/s}`],
        ['İndüktör.', r`L = \frac{20\times50}{62\,830} = 15.9\ \text{mH}`],
        ['Kondansatör.', r`C = \frac{1}{62\,830^2\times0.0159} = 15.9\ \text{nF}`],
        ['Bobinin 8 Ω\'luk direnci bulunduğundan çıkış direnci $50-8 = 42\\ \\Omega$ olur. Tepe kazancı $\\frac{42}{50} = 0.84$\'tür.', '', 'V_i VAC 0,0 0,4 V_i flip name=""\nL1 L 0,0 4,0 15.9m\nr R 4,0 8,0 8\nC1 C 8,0 12,0 15.9n\nR1 R 12,0 12,4 42 v="V_o\u00a0"\nW 0,4 12,4', 'Bobin direnci 8 ohm, çıkış direnci 42 ohm olan tamamlanmış bant geçiren filtre'],
      ] },
      { h: 'Sınama 1: iki frekanslı giriş' },
      r`Filtreler doğrusal olduğundan süperpozisyon ilkesi geçerlidir. Her dalganın kazancı ve fazı ayrıdır. $\omega_c = 2000$ rad/s olan bir alçak geçiren filtreye $v_i = 2\cos(1000t)+2\cos(20\,000t)$ V gerilimi uygulanmaktadır.`,
      { table: [['Dalga', '$\\omega/\\omega_c$', '$|H|$', 'faz', 'çıkış'], ['1000 rad/s', '0.5', '0.894', '−26.6°', '1.79 V'], ['20 000 rad/s', '10', '0.0995', '−84.3°', '0.20 V']] },
      { plot: { x: [0, 12], y: [-4.5, 4.5], xl: 't (ms)', yl: 'gerilim (V)', alt: 'Giriş: düşük frekanslı bir dalga ile aynı genlikte yüksek frekanslı bir dalganın toplamı. Çıkış: üzerinde küçük bir dalgalanma bulunan düşük frekanslı dalga.', series: [{ name: 'giriş', f: t => 2 * Math.cos(t) + 2 * Math.cos(20 * t), c: 4 }, { name: 'çıkış', f: t => 1.789 * Math.cos(t - .4636) + .199 * Math.cos(20 * t - 1.4711), c: 1 }] }, cap: 'Girişte iki dalganın genlikleri eşittir; çıkışta oranları dokuza birdir.' },
      { h: 'Sınama 2: kare dalga' },
      r`Herhangi bir biçimdeki periyodik dalga, frekansları $f_1$, $2f_1$, $3f_1$, ... olan sinüs dalgalarının toplamı olarak yazılabilir. Bu bileşenlere dalganın **harmonikleri** denir. Bu bilgi kanıtlanmadan kabul edilecek ve periyodun ilk yarısında $+V$, ikinci yarısında $-V$ olan kare dalganın harmonik genlikleri bulunacaktır. $\theta = \omega_1t$ olsun.`,
      { derive: [
        [r`v = b_1\sin\theta+b_2\sin2\theta+\dots`, 'Dalga $\\theta=0$\'a göre yansıtıldığında sinüsler gibi işaret değiştirdiğinden toplamda yalnızca sinüs terimleri bulunur.'],
        [r`\overline{v\sin k\theta} = \tfrac12b_k`, 'Her terim $\\sin k\\theta$ ile çarpılır ve bir periyot üzerinden ortalaması alınır. Farklı frekanslı sinüslerin çarpımlarının ortalaması sıfırdır. Geriye yalnızca ortalaması $\\frac12$ olan $\\sin^2k\\theta$ terimi kalır.'],
        [r`\overline{v\sin k\theta} \qquad = \frac V\pi\cdot\text{eğrinin altındaki alan: }\sin k\theta \qquad (\text{aralık: }0\text{ – }\pi)`, 'Aynı ortalama doğrudan hesaplanır. $k$ tek ise ikinci yarıda iki çarpan da işaret değiştirir; bu nedenle ikinci yarı, birinci yarıyla aynı sonucu verir. $k$ çift ise iki yarının katkıları birbirini götürür.'],
        [r`\text{alan} = \frac{1-\cos k\pi}{k} = \frac2k`, '$-\\frac1k\\cos k\\theta$ fonksiyonunun türevi $\\sin k\\theta$\'dır; alan, türevi verilen fonksiyona eşit olan bu fonksiyonun iki sınır arasındaki değişimidir. $k$ tek ise $\\cos k\\pi=-1$ olur.'],
        [r`b_k = \frac{4V}{\pi k},\qquad k = 1,3,5,\dots`, 'Sonuçlar birleştirilir. Yalnızca tek harmonikler bulunur ve genlikleri $\\frac1k$ ile orantılı olarak azalır.'],
      ], title: 'Kare dalganın harmonikleri' },
      { explore: { title: 'Alçak geçiren filtreye uygulanan kare dalga', text: 'Giriş ±5 V\'luk bir kare dalgadır. Çıkış, her biri kendi kazancı ve fazıyla alınan harmoniklerin toplamıdır. Kesikli eğri, 1. Turda bulunan üstel çözümdür.', params: [{ k: 'q', label: 'Kesim frekansının dalganın frekansına oranı', min: 0.1, max: 30, val: 1, log: true }, { k: 'N', label: 'Kullanılan en yüksek harmonik', min: 1, max: 41, step: 2, val: 5 }],
        read: p => [1, 3, 5].map(k => [`${k}. harmonik: giriş, çıkış`, `${(20 / PI / k).toFixed(2)} V, ${(20 / PI / k * H1(k / p.q)).toFixed(2)} V`]),
        plot: p => ({ x: [0, 2], y: [-7, 7], xl: 't / T', yl: 'gerilim (V)', alt: 'Kare dalga, çıkıştaki harmoniklerin toplamı ve kesin çıkış', series: [{ name: 'giriş', f: sq, c: 4 }, { name: 'harmoniklerin toplamı', f: u => harmLP(u, p.N, 1 / p.q), c: 1 }, { name: 'kesin çıkış', f: u => exactLP(u, 1 / p.q), c: 2, dash: 1 }] }),
        note: p => p.q > 10 ? 'Yüksek kesim frekansı: harmoniklerin çoğu geçer ve çıkış kare dalgaya yakındır. Bu durumda çıkışı göstermek için birkaç harmonik yeterli değildir.' : p.q < .4 ? 'Düşük kesim frekansı: her harmonik, frekansıyla orantılı olarak zayıflatılır. Çıkış, küçük genlikli bir üçgen dalgaya dönüşür.' : 'En çok yüksek harmonikler zayıflatılır. Keskin kenarları bu harmonikler oluşturduğundan kenarlar yuvarlaklaşır.' } },
      r`Aynı devre iki biçimde incelenebilir: zaman bölgesinde $\tau = RC$ zaman sabitli bir üstel tepki, frekans bölgesinde $\omega_c = 1/\tau$ kesim frekanslı bir alçak geçiren filtre. Soruda daha kısa çözüm veren gösterim seçilmelidir.`,
      { trap: r`$H$, “$\omega = \omega_1$” alınarak kare dalganın bütününe uygulanamaz. Her harmoniğin frekansı ve kazancı ayrıdır.` },
      { ask: { q: r`Frekansı $f_1 = 1$ kHz olan ±10 V'luk bir kare dalga, merkez frekansı 5 kHz ve tepe kazancı 1 olan çok dar bantlı bir bant geçiren filtreye uygulanmaktadır. Çıkışın genliği nedir?`, ans: 2.546, unit: 'V', why: r`Yalnızca beşinci harmonik geçer: $\dfrac{4\times10}{5\pi} = 2.55$ V. Çıkış, 5 kHz'lik bir sinüs dalgasıdır.` } },
    ] },
  ],
  recall: [
    ['Seri R, L, C devresinin rezonansı: koşul ve frekans', r`Koşul $\omega L = \dfrac{1}{\omega C}$'dir; buradan $\omega_0 = \dfrac{1}{\sqrt{LC}}$ bulunur. Bu durumda $Z = R$ olur.`],
    ['Seri rezonansta L ve C\'nin gerilimleri', r`Her biri kaynak geriliminin $Q$ katıdır ve işaretleri zıttır.`],
    ['Seri ve paralel devrede $Q$', r`Seri: $\omega_0L/R$. Paralel: $R/(\omega_0L)$.`],
    ['Yarı güç frekansları nasıl tanımlanır?', r`Bu frekanslarda güç, tepe değerinin yarısı; genlik ise 0.707 katıdır. Seri devrede $|X| = R$ olur.`],
    ['Bant genişliği', r`$B = \omega_2-\omega_1 = \omega_0/Q$. Seri devrede $R/L$, paralel devrede $1/(RC)$.`],
    ['$\\omega_1$, $\\omega_2$ ve $\\omega_0$ arasındaki ilişki nedir?', r`Kesin bağıntı $\omega_0 = \sqrt{\omega_1\omega_2}$'dir. $Q\ge10$ için frekanslar yaklaşık olarak $\omega_0\pm B/2$'dir.`],
    ['$Q$\'nün enerjiye dayanan tanımı', r`$2\pi\times$ depolanan enerji / bir periyotta harcanan enerji.`],
    ['Paralel bağlı L ve C $\\omega_0$\'da nasıl davranır?', 'Birlikte açık devre gibi davranırlar. Empedans en büyük değerindedir; L ve C\'nin akımları kaynak akımının $Q$ katıdır.'],
    ['Seri direnci $r$ olan ve C\'ye paralel bağlı bobin: rezonanstaki empedans', r`$\omega_r = \sqrt{\dfrac{1}{LC}-\left(\dfrac rL\right)^2}$ frekansında $\dfrac{L}{rC}$ olur.`],
    ['RC ve RL filtrelerinin kesim frekansı', r`$\omega_c = \dfrac{1}{RC}$ veya $\dfrac RL$, yani $1/\tau$. Bu frekansta $|H| = 0.707$, faz $\mp45^\circ$'dir.`],
    ['Birinci dereceden alçak geçiren filtrenin kazancı', r`$H = \dfrac{1}{1+j\omega/\omega_c}$`],
    ['Filtrenin alçak geçiren mi yüksek geçiren mi olduğu formül kullanılmadan nasıl belirlenir?', 'Devre, ω → 0 için (C açık devre, L kısa devre) ve ω → ∞ için (C kısa devre, L açık devre) çizilir. Çıkış geriliminin hangisinde sıfırdan farklı kaldığına bakılır.'],
    ['Desibel', r`$20\log_{10}|H|$. 10 kat 20 dB'ye, 2 kat 6 dB'ye, 0.707 ise −3 dB'ye karşılık gelir.`],
    ['Birinci dereceden bir filtrenin durdurma bandındaki eğimi', 'Dekad başına 20 dB (oktav başına, yani frekansın 2 katına çıkması başına 6 dB).'],
    ['$R_L$ yükü, bir RC alçak geçiren filtreyi nasıl etkiler?', r`Geçirme bandı kazancı $\dfrac{R_L}{R+R_L}$, kesim frekansı $\dfrac{1}{(R\|R_L)C}$ olur. Yük, kesim frekansını yükseltir.`],
    ['Seri RLC devresinde bant geçiren ve bant durduran çıkışlar nereden alınır?', 'R\'nin uçlarından: bant geçiren. L ve C\'nin birlikte uçlarından: bant durduran.'],
    ['±V\'luk kare dalganın harmonikleri', r`Yalnızca tek harmonikler bulunur; genlikleri $\dfrac{4V}{\pi k}$ olur.`],
  ],
  formulas: [
    ['Rezonans frekansı', r`\omega_0 = \frac{1}{\sqrt{LC}},\; f_0 = \frac{\omega_0}{2\pi}`, 'Seri devre ile ideal L ve C\'li paralel devre için.'],
    ['Q, seri devre', r`Q = \frac{\omega_0L}{R} = \frac1R\sqrt{\frac LC}`, 'R, çevrenin toplam direncidir.'],
    ['Q, paralel devre', r`Q = \frac{R}{\omega_0L} = \omega_0RC`, 'R, L ve C birbirine paraleldir.'],
    ['Bant genişliği', r`B = \frac{\omega_0}{Q}`, 'rad/s cinsinden. Seri devrede R/L, paralel devrede 1/RC.'],
    ['Yarı güç frekansları', r`\omega_{1,2} = \mp\frac B2+\sqrt{\left(\frac B2\right)^2+\omega_0^2}`, 'Kesin değer. Q ≥ 10 için yaklaşık ω₀ ∓ B/2.'],
    ['Rezonans eğrisi', r`\frac{I}{I_0} = \frac{1}{1+jQ\left(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\right)}`, 'Bant geçiren filtrenin kazancı da aynı biçimdedir.'],
    ['C\'ye paralel bağlı gerçek bobin', r`\omega_r = \sqrt{\tfrac{1}{LC}-\left(\tfrac rL\right)^2},\; Z = \tfrac{L}{rC}`, 'r, L ile seridir.'],
    ['Alçak geçiren filtre', r`H = \frac{1}{1+j\omega/\omega_c}`, 'RC: çıkış C\'nin uçlarında. RL: çıkış R\'nin uçlarında.'],
    ['Yüksek geçiren filtre', r`H = \frac{j\omega/\omega_c}{1+j\omega/\omega_c}`, 'RC: çıkış R\'nin uçlarında. RL: çıkış L\'nin uçlarında.'],
    ['Kesim frekansı', r`\omega_c = \frac{1}{RC}\ \text{ya da}\ \frac RL`, 'Kazanç 0.707, yani −3 dB.'],
    ['Desibel', r`G_{dB} = 20\log_{10}\left|\frac{V_o}{V_i}\right|`, 'Ters dönüşüm: |H| = 10^(G/20).'],
    ['Yüklü RC alçak geçiren filtre', r`H = \frac{R_L}{R+R_L}\cdot\frac{1}{1+j\omega(R\|R_L)C}`, 'Yük, kondansatörün uçlarına bağlıdır.'],
    ['±V\'luk kare dalga', r`b_k = \frac{4V}{\pi k},\; k = 1,3,5,\dots`, 'k\'inci harmoniğin genliği.'],
  ],
  problems: [
    { level: 1, title: 'Yüksek Q değerli seri devre', text: 'Kaynağın frekansı, devrenin rezonans frekansına ayarlanmıştır.',
      fig: 'V_s VAC 0,0 0,4 2 flip\nR1 R 0,0 4,0 25\nL1 L 4,0 8,0 5m\nC1 C 8,0 8,4 20n v="V_C\u00a0"\nW 0,4 8,4', alt: 'Seri bağlı 2 voltluk kaynak, 25 ohmluk direnç, 5 milihenrilik indüktör ve 20 nanofaradlık kondansatör',
      ask: [{ q: 'Rezonans frekansı $f_0$ nedir?', ans: 15.92, unit: 'kHz' }, { q: '$Q$ değeri nedir?', ans: 20, unit: '' }, { q: 'Bant genişliği kaç rad/s\'dir?', ans: 5000, unit: 'rad/s' }, { q: '$V_C$\'nin genliği nedir?', ans: 40, unit: 'V' }],
      hints: ['Önce $\\omega_0$\'ı bulunuz, sonra $2\\pi$\'ye bölünüz.'],
      steps: [['Rezonans frekansı.', r`\omega_0 = \frac{1}{\sqrt{5\times10^{-3}\times20\times10^{-9}}} \qquad = \frac{1}{\sqrt{10^{-10}}} \qquad = 10^5\ \text{rad/s}`], ['Hertz cinsinden.', r`f_0 = \frac{10^5}{2\pi} = 15.9\ \text{kHz}`], ['Kalite katsayısı.', r`Q = \frac{10^5\times0.005}{25} = \frac{500}{25} \qquad = 20`], ['Bant genişliği.', r`B = \frac{R}{L} = \frac{25}{0.005} \qquad = 5000\ \text{rad/s}`], ['Kondansatör gerilimi.', r`|V_C| = Q\,V_s = 40\ \text{V}`]],
      check_note: '$\\omega_0/B = 10^5/5000 = 20$ olur; aynı $Q$ değeri bulunur.',
      check: ({ sim, C }) => { const s = sim(), X = w => s.ac(w).i('R1')[1]; const z = (lo, hi, f) => { for (let k = 0; k < 70; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return lo; }; const w0 = z(2e4, 5e5, X), I = w => C.abs(s.ac(w).i('R1')), h = I(w0) / Math.SQRT2, w1 = z(w0, 2e4, w => I(w) - h), w2 = z(w0, 5e5, w => I(w) - h); return [w0 / 2 / PI / 1e3, w0 / (w2 - w1), w2 - w1, I(w0) / (w0 * 20e-9)]; } },
    { level: 1, title: 'Alçak geçiren filtrenin tek bir frekanstaki kazancı', text: r`Giriş, 3 kHz frekanslı bir sinüs dalgasıdır.`,
      fig: 'V_i VAC 0,0 0,4 1 flip show="V_i" name=""\nR1 R 0,0 5,0 1.6k\nC1 C 5,0 5,4 0.1u v="V_o\u00a0"\nW 0,4 5,4\nGND 0,4\nN 5,0 A t show=""', alt: '1.6 kiloohm ve 0.1 mikrofaraddan oluşan RC alçak geçiren filtre',
      ask: [{ q: 'Kesim frekansı $f_c$ nedir?', ans: 994.7, unit: 'Hz' }, { q: '3 kHz\'te $|H|$ değeri nedir?', ans: 0.3147, unit: '' }, { q: 'Bu değer kaç desibeldir?', ans: -10.04, unit: 'dB' }, { q: 'Çıkışın girişe göre fazı nedir?', ans: -71.65, unit: '°' }],
      hints: ['Yalnızca $f/f_c$ oranı gereklidir.'],
      steps: [['Kesim frekansı.', r`f_c = \frac{1}{2\pi RC} \qquad = \frac{1}{2\pi\times1600\times10^{-7}} \qquad = 995\ \text{Hz}`], ['Oran.', r`\frac{f}{f_c} = 3.016`], ['Büyüklük.', r`|H| = \frac{1}{\sqrt{1+3.016^2}} = 0.315`], ['Desibel cinsinden kazanç.', r`20\log0.315 = -10.0\ \text{dB}`], ['Faz.', r`\varphi = -\tan^{-1}3.016 = -71.7^\circ`]],
      check_note: 'Doğrularla yapılan yaklaşık çizim $-20\\log3.016 = -9.6$ dB verir; bu değer kesin sonuca yakındır.',
      check: ({ sim, C }) => { const s = sim(), g = f => s.ac(2 * PI * f).v('A'); let lo = 10, hi = 1e5; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (C.abs(g(m)) > Math.SQRT1_2) lo = m; else hi = m; } const h = g(3000); return [lo, C.abs(h), dB(C.abs(h)), C.deg(h)]; } },
    { level: 1, title: 'Bode diyagramının okunması', text: 'Diyagramda, birinci dereceden bir RC alçak geçiren filtrenin kazancı doğrularla yaklaşık olarak çizilmiştir. Giriş, genliği 5 V olan bir sinüs dalgasıdır.',
      plot: { x: [10, 1e5], y: [-60, 10], logx: true, xl: 'frekans (Hz)', yl: 'kazanç (dB)', alt: 'Kazanç 200 hertze kadar 0 desibeldir, sonra dekad başına 20 desibel azalır ve 20 kilohertzte eksi 40 desibel olur', series: [{ f: x => x < 200 ? 0 : dB(200 / x) }], marks: [{ x: 200, y: 0, label: '200 Hz', side: 't' }, { x: 20000, y: -40, label: '20 kHz\'te −40 dB', side: 'l' }] },
      ask: [{ q: '20 kHz\'te çıkışın genliği nedir?', ans: 50, unit: 'mV' }, { q: '400 Hz\'te çıkışın gerçek genliği nedir (yaklaşık çizimden okunan değer değil)?', ans: 2.236, unit: 'V' }, { q: r`$R = 2$ kΩ olduğuna göre $C$ değeri nedir?`, ans: 0.3979, unit: 'µF' }],
      hints: ['−40 dB, 0.01 çarpanına karşılık gelir.', 'İkinci şıkta kesin formülde $f/f_c = 2$ alınız.'],
      steps: [['Köşe frekansının iki dekad üstünde kazanç −40 dB\'dir.', r`|H| = 10^{-40/20} = 0.01,\qquad 5\times0.01 = 50\ \text{mV}`], ['Köşe frekansının yakınında yaklaşık çizimin hatası büyüktür. Kesin hesap yapılır:', r`|H| = \frac{1}{\sqrt{1+2^2}} = 0.447,\qquad 5\times0.447 = 2.24\ \text{V}`], ['Köşe frekansı $f_c = 200$ Hz\'tir.', r`C = \frac{1}{2\pi\times200\times2000} \qquad = 0.398\ \mu\text{F}`]],
      check_note: 'Yaklaşık çizim 400 Hz\'te −6 dB, yani 2.5 V verir. Gerçek değer yaklaşık 1 dB daha düşüktür.',
      check: ({ sim, C }) => { const g = (c, f) => C.abs(sim(`V1 VAC 0,0 0,4 5
R1 R 0,0 4,0 2k
C1 C 4,0 4,4 ${c}u
W 0,4 4,4
GND 0,4
N 4,0 A`).ac(2 * PI * f).v('A')); let lo = .01, hi = 5; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (g(m, 200) > 5 * Math.SQRT1_2) lo = m; else hi = m; } return [g(lo, 20000) * 1e3, g(lo, 400), lo]; } },
    { level: 2, title: 'Gerçek bobinli paralel devre', text: r`Frekans, $V$ gerilimi ile kaynak akımı aynı fazda olacak şekilde ayarlanmıştır.`,
      fig: 'I_s IAC 0,7 0,0 60m flip\nW 0,0 10,0\nL1 L 5,0 5,4 0.4m i="I_L"\nR1 R 5,4 5,7 30\nC1 C 10,0 10,7 0.16u v="V\u00a0"\nW 0,7 10,7\nGND 0,7\nN 5,0 A t show=""', alt: 'İndüktansı 0.4 milihenri, direnci 30 ohm olan bobini ve ona paralel bağlı 0.16 mikrofaradlık kondansatörü besleyen 60 miliamperlik akım kaynağı',
      ask: [{ q: 'Bu açısal frekans nedir?', ans: 100, unit: 'krad/s' }, { q: 'Bu frekansta devrenin toplam empedansı nedir?', ans: 83.33, unit: 'Ω' }, { q: '$V$\'nin genliği nedir?', ans: 5, unit: 'V' }, { q: 'Bobin akımı $I_L$\'nin genliği nedir?', ans: 100, unit: 'mA' }],
      hints: ['İki kolun toplam admitansı $Y$\'yi yazınız ve sanal kısmını sıfıra eşitleyiniz.', '$r$ küçük olmadığından $1/\\sqrt{LC}$ formülü burada geçerli değildir.'],
      steps: [
        ['Admitans.', r`Y = \frac{r-j\omega L}{r^2+\omega^2L^2}+j\omega C`],
        ['Sanal kısım sıfıra eşitlenir.', r`r^2+\omega^2L^2 = \frac LC \qquad = \frac{4\times10^{-4}}{1.6\times10^{-7}} \qquad = 2500\ \Omega^2`],
        ['Denklem, bobinin reaktansı için çözülür.', r`\omega L = \sqrt{2500-900} = 40\ \Omega`],
        ['Frekans.', r`\omega = \frac{40}{4\times10^{-4}} = 10^5\ \text{rad/s}`],
        ['Empedans: $Y$\'nin yalnızca gerçel kısmı kalır.', r`Z = \frac{r^2+\omega^2L^2}{r} = \frac{2500}{30} \qquad = 83.3\ \Omega`],
        ['Gerilim.', r`|V| = 0.06\times83.3 = 5\ \text{V}`],
        ['Bobin akımı. $|30+j40| = 50\\ \\Omega$.', r`|I_L| = \frac{5}{50} = 100\ \text{mA}`],
      ],
      check_note: 'Kondansatörden $5\\times10^5\\times0.16\\times10^{-6} = 80$ mA geçer. Bobin akımının 60 mA\'lik bileşeni gerilimle aynı fazda, 80 mA\'lik bileşeni ise gerilime dik ve geridedir: $\\sqrt{60^2+80^2} = 100$. İdeal formül 125 krad/s sonucunu verirdi; bu değer %25 hatalıdır.',
      check: ({ sim, C }) => { const s = sim(); let lo = 2e4, hi = 3e5; /* below resonance the coil wins: V leads */ for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (s.ac(m).v('A')[1] > 0) lo = m; else hi = m; } const a = s.ac(lo); return [lo / 1e3, C.abs(a.v('A')) / .06, C.abs(a.v('A')), C.abs(a.i('L1')) * 1e3]; } },
    { level: 2, title: 'Yükün filtreye etkisi', text: r`Bir alçak geçiren filtre, $R_L$ yükü dikkate alınmadan tasarlanmıştır. Giriş, genliği 3 V olan bir sinüs dalgasıdır.`,
      fig: 'V_i VAC 0,0 0,4 3 flip show="3∠0° V"\nR1 R 0,0 5,0 3k\nC1 C 5,0 5,4 10n\nW 5,0 9,0\nR_L R 9,0 9,4 6k v="V_o\u00a0"\nW 0,4 9,4\nGND 0,4\nN 5,0 A t show=""', alt: '3 voltluk kaynak, 3 kiloohmluk direnç, 10 nanofaradlık kondansatör ve kondansatörün uçlarına bağlı 6 kiloohmluk yük',
      ask: [{ q: 'Yük olmasaydı kesim frekansı ne olurdu?', ans: 5305, unit: 'Hz' }, { q: 'Yük bağlıyken kesim frekansı nedir?', ans: 7958, unit: 'Hz' }, { q: 'Yük bağlıyken yeni kesim frekansında çıkışın genliği nedir?', ans: 1.414, unit: 'V' }, { q: 'Düşük frekanslardaki kazancın 0.95 olması için $R_L$ en az ne kadar olmalıdır?', ans: 57, unit: 'kΩ' }],
      hints: ['Kondansatörün uçlarından görülen Thévenin eşdeğerini bulunuz.', 'Kesim frekansı, kazancın **düşük frekanslardaki değerinin** 0.707 katına indiği frekanstır.'],
      steps: [
        ['Yük yokken kesim frekansı.', r`f_c = \frac{1}{2\pi\times3000\times10^{-8}} \qquad = 5305\ \text{Hz}`],
        ['Yük bağlıyken kaynak, $R_1$ ve $R_L$\'nin Thévenin eşdeğeri bulunur.', r`V_{th} = 3\times\frac69 = 2\ \text{V},\qquad R_{th} = \frac{3\times6}{9} = 2\ \text{k}\Omega`, 'V_t VAC 0,0 0,4 2 flip name=""\nR1 R 0,0 5,0 2k\nC1 C 5,0 5,4 10n v="V_o\u00a0"\nW 0,4 5,4', '2 voltluk kaynak ve 2 kiloohmluk dirençten oluşan Thévenin eşdeğeri'],
        ['Yeni kesim frekansı.', r`f_c = \frac{1}{2\pi\times2000\times10^{-8}} \qquad = 7958\ \text{Hz}`],
        ['Kesim frekansında genlik, 2 V\'un 0.707 katıdır.', r`|V_o| = \frac{2}{\sqrt2} = 1.41\ \text{V}`],
        ['Düşük frekans kazancı en az 0.95 olmalıdır.', r`\frac{R_L}{3+R_L} = 0.95 \qquad \Rightarrow\; R_L = \frac{0.95\times3}{0.05} = 57\ \text{k}\Omega`],
      ],
      check_note: 'Uygulamada kullanılan “yük, $R$\'nin en az on katı olmalıdır” kuralı 30 kΩ ve 0.91 kazanç verir. 0.95 için $R$\'nin 19 katı gereklidir.',
      check: ({ sim, C }) => { const f = q => { const s = sim(q === undefined ? undefined : `V1 VAC 0,0 0,4 3
R1 R 0,0 5,0 3k
C1 C 5,0 5,4 10n
W 0,4 5,4
GND 0,4
N 5,0 A`), g = x => C.abs(s.ac(2 * PI * x).v('A')), h = g(.01) / Math.SQRT2; let lo = 100, hi = 1e5; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (g(m) > h) lo = m; else hi = m; } return [lo, g(lo)]; }; const L = f(); let lo = 1, hi = 500; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; const v = sim(`V1 V 0,0 0,4 1
R1 R 0,0 5,0 3k
R2 R 5,0 5,4 ${m}k
W 0,4 5,4
GND 0,4
N 5,0 A`).dc().v('A'); if (v < .95) lo = m; else hi = m; } return [f(1)[0], L[0], L[1], lo]; } },
    { level: 2, title: 'Bant geçiren filtre tasarımı', text: r`Seri RLC devresinden oluşan bir bant geçiren filtrenin merkez frekansı 20 kHz, bant genişliği (yarı güç frekansları arası) 1 kHz olacaktır. Çevrenin toplam direnci 50 Ω olmalıdır. Bobinin 10 Ω'luk direnci bu 50 Ω'a dâhildir. Kalan kısım, çıkış direnci $R$'dir.`,
      fig: 'V_i VAC 0,0 0,4 V_i flip name=""\nL1 L 0,0 4,0 L name=""\nr1 R 4,0 8,0 10 name=""\nC1 C 8,0 12,0 C name=""\nR1 R 12,0 12,4 R name="" v="V_o\u00a0"\nW 0,4 12,4', alt: 'Seri bağlı giriş kaynağı, direnci 10 ohm olan L bobini, C kondansatörü ve çıkış direnci R',
      ask: [{ q: 'Gerekli $Q$ değeri nedir?', ans: 20, unit: '' }, { q: '$L$ değeri nedir?', ans: 7.958, unit: 'mH' }, { q: '$C$ değeri nedir?', ans: 7.958, unit: 'nF' }, { q: '20 kHz\'teki kazanç nedir?', ans: 0.8, unit: '' }, { q: '19 kHz\'teki kazanç nedir?', ans: 0.3504, unit: '' }],
      hints: ['$Q = f_0/B$ bağıntısında iki frekansı da aynı birimde yazınız.', 'Son şıkta $\\frac{f}{f_0}-\\frac{f_0}{f}$ ifadesini kullanınız.'],
      steps: [
        ['Kalite katsayısı.', r`Q = \frac{20}{1} = 20`],
        ['İndüktans, toplam dirençle hesaplanır.', r`L = \frac{Q\,R_{total}}{\omega_0} = \frac{20\times50}{2\pi\times20\,000} \qquad = 7.96\ \text{mH}`],
        ['Sığa. Rezonansta kondansatörün reaktansı da 1000 Ω\'dur.', r`C = \frac{1}{\omega_0\times1000} \qquad = \frac{1}{125\,664\times1000} \qquad = 7.96\ \text{nF}`],
        ['Çıkış direnci 40 Ω\'dur.', r`|H(\omega_0)| = \frac{40}{50} = 0.8`],
        ['19 kHz\'teki kazanç.', r`Q\Bigl(\frac{19}{20}-\frac{20}{19}\Bigr) \qquad = 20\times(-0.1026) \qquad = -2.053`],
        ['Tepe kazancı olan 0.8, bu oranda küçülür.', r`|H| = \frac{0.8}{\sqrt{1+2.053^2}} = \frac{0.8}{2.283} \qquad = 0.350`],
      ],
      check_note: '19 kHz\'in merkez frekansına uzaklığı, 19.5 kHz\'teki yarı güç frekansının uzaklığının iki katıdır. Bu frekansta net reaktans yaklaşık $2R$ olduğundan kazanç yaklaşık $0.8/\\sqrt5 = 0.36$ bulunur.',
      check: ({ sim, C }) => { const mk = L => sim(`V1 VAC 0,0 0,4 1
L1 L 0,0 4,0 ${L}m
r1 R 4,0 8,0 10
C1 C 8,0 12,0 ${1e12 / ((2 * PI * 2e4) ** 2 * L)}n
R1 R 12,0 12,4 40
W 0,4 12,4
GND 0,4
N 12,0 A`); const bw = s => { const g = f => C.abs(s.ac(2 * PI * f).v('A')), h = g(2e4) / Math.SQRT2, z = (a, b) => { for (let k = 0; k < 50; k++) { const m = (a + b) / 2; if (g(m) > h) a = m; else b = m; } return a; }; return z(2e4, 6e4) - z(2e4, 5e3); }; let lo = 1, hi = 40; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (bw(mk(m)) > 1000) lo = m; else hi = m; } const s = mk(lo); return [2e4 / bw(s), lo, 1e12 / ((2 * PI * 2e4) ** 2 * lo), C.abs(s.ac(2 * PI * 2e4).v('A')), C.abs(s.ac(2 * PI * 1.9e4).v('A'))]; } },
    { level: 3, title: 'Bozucu bir işaretin bastırılması', text: r`Yararlı bir dalga ile bozucu bir dalga birlikte uygulanmaktadır: $v_i = 2\cos(1000t)+2\cos(5000t)$ V. L ve C'nin bulunduğu kol, ikinci dalgayı bastırmak için kullanılmaktadır. Bobinin direnci 5 Ω'dur.`,
      fig: 'V_i VAC 0,0 0,8 2 flip name="" show="v_i"\nR1 R 0,0 5,0 45\nL1 L 5,0 5,3 20m\nr1 R 5,3 5,5 5 name=""\nC1 C 5,5 5,8 2u\nW 5,0 9,0\nP 9,0 "" r\nW 0,8 9,8\nP 9,8 "" r\nT 9.8,4 "v_o"\nGND 0,8\nN 5,0 A t show=""', alt: 'Kaynak v_i, seri 45 ohmluk direnç ve çıkışın uçlarında 20 milihenri, 5 ohm ve 2 mikrofaradın seri bağlanmasından oluşan kol',
      ask: [{ q: 'Kolun en çok bastırdığı $\\omega$ değeri nedir?', ans: 5000, unit: 'rad/s' }, { q: 'Bozucu dalganın çıkıştaki genliği nedir?', ans: 0.2, unit: 'V' }, { q: 'Yararlı dalganın çıkıştaki genliği nedir?', ans: 1.989, unit: 'V' }, { q: r`Bozucu dalganın çıkışta yalnızca 0.04 V olması istenmektedir. Gerekli $R_1$ değeri nedir?`, ans: 245, unit: 'Ω' }, { q: r`Bu yeni $R_1$ değeriyle yararlı dalganın çıkıştaki genliği nedir?`, ans: 1.774, unit: 'V' }],
      hints: ['Süperpozisyon uygulayınız: her frekans için ayrı bir hesap yapınız.', 'Rezonansta kolda yalnızca bobinin 5 Ω\'luk direnci kalır.', '1000 rad/s\'de kol, yaklaşık olarak bir kondansatör gibi davranır.'],
      steps: [
        ['Kolun rezonans frekansı.', r`\omega_0 = \frac{1}{\sqrt{0.02\times2\times10^{-6}}} \qquad = 5000\ \text{rad/s}`],
        ['Buna göre bozucu dalganın frekansı tam çentiktedir. Kolun empedansı 5 Ω\'dur.', r`|V_o| = 2\times\frac{5}{45+5} = 0.2\ \text{V}`, 'V_i VAC 0,0 0,4 2 flip name=""\nR1 R 0,0 5,0 45\nr1 R 5,0 5,4 5 v="V_o\u00a0" name=""\nW 0,4 5,4', '5000 rad/s\'de L ve C birbirini götürür, geriye 5 ohm kalır'],
        ['Yararlı dalga, 1000 rad/s: $\\omega L = 20\\ \\Omega$, $\\frac{1}{\\omega C} = 500\\ \\Omega$.', r`Z_{branch} = 5+j20-j500 \qquad = 5-j480\ \Omega`],
        ['Gerilim bölücü bağıntısı.', r`|V_o| = 2\times\frac{|5-j480|}{|50-j480|} \qquad = 2\times\frac{480.0}{482.6} \qquad = 1.989\ \text{V}`],
        ['**Yeni koşul.** 2 V\'un 0.04 V\'a inmesi, 0.02 çarpanı anlamına gelir.', r`\frac{5}{R_1+5} = 0.02 \qquad \Rightarrow\; R_1+5 = 250 \qquad  \qquad \Rightarrow\; R_1 = 245\ \Omega`],
        ['Yeni dirençle yararlı dalganın genliği.', r`|V_o| = 2\times\frac{480.0}{|250-j480|} \qquad = 2\times\frac{480.0}{541.2} \qquad = 1.774\ \text{V}`],
        ['Çentik daha derindir, ancak daha da geniştir: 2500 yerine $B = \\frac{250}{0.02} = 12\\,500$ rad/s olur. Bu durumda yararlı dalga da zayıflamaya başlar.', ''],
      ],
      check_note: 'Desibel cinsinden bozucu dalga birinci durumda 20 dB, ikinci durumda 34 dB zayıflar. Derin bir çentik elde etmenin daha iyi yolu, direnci daha küçük bir bobin kullanmaktır.',
      check: ({ sim, C }) => { const mk = R => sim(`V1 VAC 0,0 0,8 2
R1 R 0,0 5,0 ${R}
L1 L 5,0 5,3 20m
r1 R 5,3 5,5 5
C1 C 5,5 5,8 2u
W 0,8 5,8
GND 0,8
N 5,0 A`), g = (R, w) => C.abs(mk(R).ac(w).v('A')); let b = [9, 0]; for (let w = 4000; w < 6000; w += 5) { const v = g(45, w); if (v < b[0]) b = [v, w]; } let lo = 45, hi = 2000; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (g(m, 5000) > .04) lo = m; else hi = m; } return [b[1], g(45, 5000), g(45, 1000), lo, g(lo, 1000)]; } },
    { level: 3, title: 'Art arda bağlı iki filtre katı', text: r`İki RC alçak geçiren filtre art arda bağlanmıştır. **Durum 1:** her iki katta $R = 1$ kΩ ve $C = 100$ nF'dır. **Durum 2:** ikinci katta 10 kΩ ve 10 nF bulunur; $RC$ çarpımı aynıdır. $x = \omega RC$ alınız.`,
      fig: 'V_i VAC 0,0 0,4 1 flip show="V_i" name=""\nR1 R 0,0 4,0 1k\nC1 C 4,0 4,4 100n\nR2 R 4,0 9,0 1k\nC2 C 9,0 9,4 100n v="V_o\u00a0"\nW 0,4 9,4\nGND 0,4\nN 4,0 A t\nN 9,0 B t', alt: 'Art arda bağlı iki RC alçak geçiren filtre katı; aralarında A düğümü, çıkışta B düğümü vardır',
      ask: [{ q: 'Durum 1: $x=1$ için $|H|$ değeri nedir?', ans: 0.3333, unit: '' }, { q: 'Durum 1: $x=1$ için çıkışın fazı nedir?', ans: -90, unit: '°' }, { q: 'Durum 1: hangi $f$ frekansında $|H| = 0.707$ olur?', ans: 595.6, unit: 'Hz' }, { q: 'Durum 2: $x=1$ için $|H|$ değeri nedir?', ans: 0.4762, unit: '' }, { q: 'Durum 2: hangi $f$ frekansında $|H| = 0.707$ olur?', ans: 956.1, unit: 'Hz' }],
      hints: ['Çıkıştan başlayınız. $V_o$\'yu biliniyor kabul ederek $V_i$\'ye doğru ilerleyiniz: $C_2$\'nin akımı, A\'daki gerilim, $R_1$\'in akımı.', 'Durum 1 için $V_i = (1-x^2+j3x)\\,V_o$ sonucu elde edilmelidir.', 'Her iki durumun son sorusunda koşul, $x^2$ için ikinci dereceden bir denklemdir.'],
      steps: [
        ['**Durum 1, çıkıştan girişe doğru.** $C_2$\'nin akımı $R_2$\'den de geçer.', r`I_2 = j\omega C\,V_o`],
        ['A\'daki gerilim.', r`V_A = V_o+R\,I_2 \qquad = (1+jx)\,V_o`],
        ['$R_1$\'in akımı, $C_1$\'in akımı ile $I_2$\'nin toplamıdır.', r`R\,I_1 = jx\,V_A+jx\,V_o \qquad = (j2x-x^2)\,V_o`],
        ['Giriş gerilimi.', r`V_i = V_A+R\,I_1 \qquad = (1-x^2+j3x)\,V_o`],
        ['$x=1$ için gerçel kısım sıfır olur.', r`H = \frac{1}{j3} = 0.333\angle{-90^\circ}`],
        ['Birbirini etkilemeyen iki kat $0.707^2 = 0.5$ verirdi. Burada ikinci kat birinci katı yükler.', ''],
        ['Kesim koşulu: parantezin büyüklüğü $\\sqrt2$\'dir.', r`(1-x^2)^2+9x^2 = 2 \qquad \Rightarrow\; x^4+7x^2-1 = 0`],
        ['$x^2$\'ye göre ikinci dereceden denklem.', r`x^2 = -3.5+\sqrt{12.25+1} \qquad = 0.1401,\qquad x = 0.3742`],
        ['Frekans. $\\frac{1}{2\\pi RC} = 1592$ Hz.', r`f = 0.3742\times1592 \qquad = 596\ \text{Hz}`],
        ['**Durum 2.** $I_2$ on kat daha küçüktür; bu nedenle üçüncü satırdaki katkısı yalnızca $j0.1x\\,V_o$ olur.', r`V_i = (1+jx)V_o \qquad +\,\bigl[jx(1+jx)+j0.1x\bigr]V_o \qquad = (1-x^2+j2.1x)\,V_o`],
        ['$x=1$ için.', r`|H| = \frac{1}{2.1} = 0.476`],
        ['Kesim frekansı.', r`x^4+2.41x^2-1 = 0,\qquad x^2 = -1.205+\sqrt{1.452+1} \qquad = 0.3609`],
        ['Frekans.', r`f = 0.6008\times1592 \qquad = 956\ \text{Hz}`],
      ],
      check_note: 'Yükleme olmasaydı parantez $(1+jx)^2 = 1-x^2+j2x$ olurdu. $jx$\'in katsayısı yüklemenin etkisini gösterir: 3, 2.1 ve 2. Yükleme olmasaydı kesim $x = 0.644$\'te, yani 1024 Hz\'te olurdu.',
      check: ({ sim, C }) => { const mk = (R, c) => sim({ R2: R, C2: c }), w1 = 1e4; const cut = s => { let lo = 50, hi = 5000; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (C.abs(s.ac(2 * PI * m).v('B')) > Math.SQRT1_2) lo = m; else hi = m; } return lo; }; const a = mk(1e3, 1e-7), b = mk(1e4, 1e-8), h = a.ac(w1).v('B'); return [C.abs(h), C.deg(h), cut(a), C.abs(b.ac(w1).v('B')), cut(b)]; } },
    { level: 4, title: 'Kare dalgadan üç kat frekanslı sinüs dalgası elde edilmesi', text: r`Bir üreteç, $\omega_1 = 10\,000$ rad/s olan ±10 V'luk bir kare dalga vermektedir. Bu dalgadan, frekansı bunun **üç katı** olan temiz bir sinüs dalgası elde edilmek istenmektedir. Seri bir RLC devresi $3\omega_1$'e ayarlanmış ve çıkış 40 Ω'luk direncin uçlarından alınmıştır. Bobinin direnci 5 Ω'dur.

Koşul: çıkışta temel bileşenin ($\omega_1$) genliği, üçüncü harmoniğin genliğinin en çok %5'i olmalıdır. Bütün şıklarda bu koşulu sağlayan en küçük $Q$ değerini kullanınız.`,
      fig: 'V_i V 0,0 0,4 10 flip name="" show="±10 V"\nL1 L 0,0 4,0 L name=""\nr1 R 4,0 8,0 5 name=""\nC1 C 8,0 12,0 C name=""\nR1 R 12,0 12,4 40 name="" v="v_o\u00a0"\nW 0,4 12,4', alt: 'Seri bağlı artı eksi 10 voltluk kare dalga kaynağı, direnci 5 ohm olan L bobini, C kondansatörü ve 40 ohmluk çıkış direnci',
      ask: [{ q: 'En küçük $Q$ değeri nedir?', ans: 22.5, unit: '' }, { q: 'Bu durumda $L$ değeri nedir?', ans: 33.75, unit: 'mH' }, { q: 'Üçüncü harmoniğin çıkıştaki genliği nedir?', ans: 3.773, unit: 'V' }, { q: 'Yalnızca kondansatörün uçlarındaki üçüncü harmonik geriliminin genliği nedir?', ans: 95.5, unit: 'V' }, { q: r`Üretecin frekansı kayarak %1 artmaktadır. Filtre değiştirilmemiştir. Bu durumda üçüncü harmoniğin çıkıştaki genliği nedir?`, ans: 3.443, unit: 'V' }],
      hints: ['Kare dalganın harmonik genlikleri $\\frac{4V}{\\pi k}$ ile verilir.', 'Filtrenin kazancı $Q\\left(\\frac{\\omega}{\\omega_0}-\\frac{\\omega_0}{\\omega}\\right)$ ifadesine bağlıdır. $\\omega = \\omega_1$ ve $\\omega_0 = 3\\omega_1$ için parantezin değerini bulunuz.', 'İki çıkışın oranında tepe kazancı sadeleşir. Giriş genlikleri ise sadeleşmez: temel bileşenin giriş genliği üç kat büyüktür.', 'Devrenin $Q$ değeri, çevrenin toplam direnciyle hesaplanır.'],
      steps: [
        ['Birinci ve üçüncü harmoniğin giriş genlikleri.', r`b_1 = \frac{40}{\pi} = 12.73\ \text{V},\qquad b_3 = \frac{40}{3\pi} = 4.244\ \text{V}`],
        ['Filtre $\\omega_0 = 3\\omega_1 = 30\\,000$ rad/s\'ye ayarlıdır. Temel bileşen için parantezin değeri:', r`\frac13-3 = -\frac83`],
        ['Temel bileşenin kazancının tepe kazancına oranı.', r`g_1 = \frac{1}{\sqrt{1+\frac{64}{9}Q^2}}`],
        ['Üçüncü harmonik, tepe kazancıyla geçer. Çıkış genliklerinin oranı için koşul:', r`\frac{b_1}{b_3}\,g_1 = 3\,g_1\le0.05 \qquad \Rightarrow\; \sqrt{1+\tfrac{64}{9}Q^2}\ge60`],
        ['Denklem $Q$ için çözülür.', r`Q\ge\frac38\sqrt{3600-1} = 22.5`],
        ['Beşinci harmonik bu sınırı aşmamalıdır. Bu harmonik için parantez $\\frac53-\\frac35 = \\frac{16}{15}$, giriş genliği ise $0.6\\,b_3$\'tür.', r`\frac{0.6}{\sqrt{1+(22.5\times1.067)^2}} \qquad = \frac{0.6}{24.0} \qquad = 2.5\,\%`],
        ['Beşinci harmonik, temel bileşenden daha zayıftır. **İndüktans**, 45 Ω\'luk toplam dirençle hesaplanır:', r`L = \frac{Q\,(R+r)}{\omega_0} = \frac{22.5\times45}{30\,000} \qquad = 33.75\ \text{mH}`],
        ['**Çıkış.** Rezonansta L ve C birbirini götürür. Toplam 45 ohmun 40 ohmu çıkış direncidir.', r`|V_o| = 4.244\times\frac{40}{45} = 3.77\ \text{V}`, 'V_3 VAC 0,0 0,4 4.244 flip name=""\nr1 R 0,0 5,0 5 name=""\nR1 R 5,0 5,4 40 name="" v="V_o\u00a0"\nW 0,4 5,4', 'Üçüncü harmonik için devre: 4.244 voltluk kaynak, 5 ohm ve 40 ohm'],
        ['**Kondansatör gerilimi.** Çevreye uygulanan gerilimin $Q$ katıdır.', r`|V_C| = 22.5\times4.244 \qquad = 95.5\ \text{V}`],
        ['Bu değer, üretecin ±10 V\'luk geriliminin dokuz katından fazladır. 50 V\'luk bir kondansatör bu gerilimde bozulur.', ''],
        ['**Frekans kayması.** Üçüncü harmoniğin frekansı $1.01\\,\\omega_0$ olur.', r`Q\Bigl(1.01-\frac{1}{1.01}\Bigr) \qquad = 22.5\times0.01990 \qquad = 0.448`],
        ['Kazancın tepe kazancına oranı.', r`\frac{1}{\sqrt{1+0.448^2}} = 0.913`],
        ['Yeni çıkış genliği.', r`3.773\times0.913 = 3.44\ \text{V}`],
      ],
      check_note: '%1\'lik bir kayma, genliği yaklaşık %9 azaltır. Bu, yüksek $Q$ değerinin olumsuz sonucudur. Bant genişliği $\\omega_0/Q = 1333$ rad/s olduğundan yarı güç noktası merkezden yaklaşık %2.2 uzaktadır; %1\'lik kayma bandın içinde kalır.',
      check: ({ sim, C }) => { /* harmonics by numerical averaging, filter by the solver */ const b = k => { let s = 0; const n = 20000; for (let i = 0; i < n; i++) { const th = 2 * PI * (i + .5) / n; s += (th < PI ? 10 : -10) * Math.sin(k * th); } return 2 * s / n; }; const w = 1e4, mk = L => sim(`V1 VAC 0,0 0,4 1
L1 L 0,0 4,0 ${L}m
r1 R 4,0 8,0 5
C1 C 8,0 12,0 ${1e12 / (9 * w * w * L)}n
R1 R 12,0 12,4 40
W 0,4 12,4
GND 0,4
N 12,0 A
N 8,0 B`); const o = (L, k, q = 1) => b(k) * C.abs(mk(L).ac(k * w * q).v('A')); let lo = 1, hi = 200; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (o(m, 1) / o(m, 3) > .05) lo = m; else hi = m; } return [3 * w * lo * 1e-3 / 45, lo, o(lo, 3), b(3) * C.abs(mk(lo).ac(3 * w).v('B', 'A')), o(lo, 3, 1.01)]; } },
  ],
});
})();
