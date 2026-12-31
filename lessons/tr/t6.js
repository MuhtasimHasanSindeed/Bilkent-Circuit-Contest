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
  intro: 'Empedans frekansa bağlıdır. Bu derste bundan bilerek yararlanacağız: pek çok radyo istasyonundan birini seçen devreler ve yavaş dalgaları geçirip hızlıları durduran, ya da tam tersini yapan filtreler.',
  goals: [
    'Seri ve paralel devrenin rezonans frekansını bulmak',
    'L ve C üzerindeki gerilimleri hesaplamak (bunlar kaynak geriliminin kat kat üstüne çıkabilir)',
    'Yarı güç frekanslarını ve bant genişliğini çıkarmak, bunları $Q$ ile ilişkilendirmek',
    '$Q$\'yü enerji üzerinden açıklamak',
    'Paralel devrede direnci olan gerçek bir bobini ele almak',
    'RC ve RL filtrelerinin kazancını, fazını ve kesim frekansını, yük bağlıyken de bulmak',
    'Desibelle çalışmak ve Bode diyagramını doğru parçalarıyla çizmek',
    'Verilen bir kesim frekansına ya da verilen merkez frekansı ve $Q$ değerine göre filtre tasarlamak, filtreyi karışık sinyallerle sınamak',
  ],
  prereqs: [
    { title: 'Geçen dersten: fazörler ve empedans', body: [
      r`Kalıcı durumda bir sinüs dalgası bir fazörle gösterilir. Fazör, uzunluğu genliğe, açısı faza eşit olan karmaşık sayıdır ([5. ders](#/lesson/t5/5)).`,
      { eq: r`Z_R = R,\qquad Z_L = j\omega L,\qquad Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C}` },
      r`- $V = ZI$ geçerlidir; seri ve paralel bağlama dirençlerdeki gibi hesaplanır.
- $|a+jb| = \sqrt{a^2+b^2}$. Açı için $\tan\theta = b/a$ olur.
- Bir bölümün büyüklüğü, büyüklüklerin bölümüdür; açılar ise çıkarılır.
- $R$'deki ortalama güç $\frac12R\,|I|^2$ olur. Burada $|I|$ tepe değeridir.`,
      { ask: { q: r`$\left|\dfrac{1}{1+j2}\right|$ kaçtır?`, ans: 0.4472, unit: '', why: r`$1/\sqrt{1+4} = 0.447$.` } },
    ] },
    { title: 'İkinci dereceden denklemler', body: [
      r`$p$ ve $q$ pozitifken $x^2+px-q = 0$ denkleminin çözümüne ihtiyacımız var.`,
      { derive: [
        [r`x^2+px = q`, '$q$\'yü sağ tarafa geçir.'],
        [r`x^2+px+\frac{p^2}{4} = q+\frac{p^2}{4}`, 'İki tarafa aynı sayıyı ekle. Bu sayıyı, sol taraf tam kare olacak şekilde seç.'],
        [r`\left(x+\frac p2\right)^2 = q+\frac{p^2}{4}`, 'Kontrol etmek için çarpıp aç.'],
        [r`x = -\frac p2\pm\sqrt{\frac{p^2}{4}+q}`, 'Karekök al. Artı işaretiyle $x$ pozitif, eksi işaretiyle negatif çıkar. Frekans pozitif olmak zorundadır, bu yüzden artıyı alırız.'],
      ] },
      { ask: { q: r`$x^2+6x-16 = 0$ denkleminin pozitif çözümü nedir?`, ans: 2, unit: '', why: r`$-3+\sqrt{9+16} = 2$.` } },
    ] },
    { title: 'Onun kuvvetleri ve logaritmaları', body: [
      r`$\log x$ (10 tabanında), 10'un $x$ olması için gereken üstür: $10^3 = 1000$ olduğu için $\log1000 = 3$ olur. Kuralları, [1. Turun 6. dersindeki](#/lesson/s6/0) $\ln$ ile aynıdır.`,
      { eq: r`\log(ab) = \log a+\log b,\qquad \log\frac ab = \log a-\log b,\qquad \log a^n = n\log a` },
      { table: [['$x$', '0.01', '0.1', '0.5', '1', '2', '10', '100'], ['$\\log x$', '−2', '−1', '−0.301', '0', '0.301', '1', '2']] },
      r`**Logaritmik eksen**, eşit *çarpanları* eşit uzaklıklara koyar: 10'dan 100'e olan uzaklık, 100'den 1000'e olan uzaklık kadardır. Frekansta on katlık bir aralığa **dekad** denir. Böyle bir eksende hem 20 Hz hem 20 kHz rahatça okunur; sıradan bir eksende bu mümkün değildir.`,
      { ask: { q: r`$\log2 = 0.301$ ise $\log 20$ kaçtır?`, ans: 1.301, unit: '', why: r`$\log(2\cdot10) = 0.301+1$.` } },
    ] },
    { title: 'İki sinüsün çarpımı', body: [
      { derive: [
        [r`\cos(a-b) \qquad = \cos a\cos b+\sin a\sin b`, 'Geçen dersteki toplam formülü.'],
        [r`\cos(a+b) \qquad = \cos a\cos b-\sin a\sin b`, 'Aynısı artı işaretiyle.'],
        [r`\sin a\sin b \qquad = \tfrac12\bigl[\cos(a-b)-\cos(a+b)\bigr]`, 'İkisini birbirinden çıkar.'],
      ] },
      r`Demek ki **farklı** frekanslı iki sinüsün çarpımının ortalaması sıfırdır, $\sin^2$'nin ortalaması ise $\frac12$'dir. Bunu bir kez, kare dalgada kullanacağız.`,
    ] },
    { title: 'L ve C\'de enerji', body: [
      r`$w_L = \frac12L\,i^2$ ([indüktörler](#/lesson/t1/0)) ve $w_C = \frac12C\,v^2$ ([kondansatörler](#/lesson/s5/0)). Dirençsiz bir LC devresinde enerji ikisi arasında $\omega_0 = \frac{1}{\sqrt{LC}}$ ile gidip gelir ([RLC devrelerinde doğal tepki](#/lesson/t3/0)).`,
    ] },
  ],
  sections: [
    { title: 'Seri rezonans', body: [
      'Frekansı ayarlanabilen bir kaynak, seri bağlı R, L ve C\'yi besliyor. Akım hangi frekansta en büyük olur?',
      { fig: 'V_s VAC 0,0 0,4 V_s flip name=""\nR1 R 0,0 4,0 R name="" i="I"\nL1 L 4,0 8,0 L name=""\nC1 C 8,0 8,4 C name=""\nW 0,4 8,4', alt: 'R, L ve C ile seri bağlı sinüs kaynağı V_s' },
      { derive: [
        [r`Z = R+j\left(\omega L-\frac{1}{\omega C}\right)`, 'Üç empedansı topla. İndüktör pozitif, kondansatör negatif reaktans verir.'],
        [r`|I| = \frac{|V_s|}{\sqrt{R^2+\left(\omega L-\frac{1}{\omega C}\right)^2}}`, 'Genlikler için Ohm yasası.'],
        [r`\omega L = \frac{1}{\omega C}`, 'Parantez sıfır olduğunda akım en büyüktür. İki reaktans birbirini götürür.'],
        [r`\omega_0 = \frac{1}{\sqrt{LC}},\qquad f_0 = \frac{1}{2\pi\sqrt{LC}}`, '$\\omega^2LC = 1$ denklemini çöz. Bu, **rezonans frekansıdır**.'],
      ], title: 'Reaktansların birbirini götürdüğü yer' },
      { plot: { x: [0, 3], y: [-3, 3], xl: 'ω / ω₀', yl: 'reaktans / (ω₀L)', alt: 'İndüktörün reaktansı düz bir doğru boyunca artar, kondansatörünki negatiftir ve sıfıra doğru yükselir, toplamları omega 0\'da sıfırdan geçer', series: [{ name: '$\\omega L$', f: x => x, c: 2 }, { name: '$-\\frac{1}{\\omega C}$', f: x => x < .1 ? NaN : -1 / x, c: 3 }, { name: 'toplam', f: x => x < .1 ? NaN : x - 1 / x, c: 1 }], marks: [{ x: 1, y: 0, label: '', side: 't' }], v: [{ x: 1, label: 'rezonans' }] }, cap: '$\\omega_0$\'ın altında kondansatör baskındır, $\\omega_0$\'ın üstünde indüktör. $\\omega_0$\'da toplam sıfırdır.' },
      { h: 'Rezonansın özelliği ne?' },
      r`- $Z = R$ olur. Empedans gerçeldir ve alabileceği en küçük değerdedir.
- Akım alabileceği en büyük değerdedir: $I_0 = V_s/R$. Sanki L ve C hiç yokmuş gibi.
- Akım kaynakla **aynı fazdadır**. Güç katsayısı 1'dir.`,
      { video: 'resonance' },
      r`$\omega_0$, [serbest salınımdaki](#/lesson/t3/0) sayının aynısıdır. Bu bir rastlantı değil: LC devresinin kendi ritmi vardır ve kaynak onu bu ritimle ittiğinde en güçlü yanıtı verir, tıpkı bir salıncak gibi.`,
      { table: [['Frekans', 'Reaktans', 'Devrenin görünüşü', 'Akım'], ['$\\omega_0$\'ın altında', 'negatif', 'kapasitif', 'kaynaktan ileridedir'], ['$\\omega_0$\'da', 'sıfır', 'dirençsel', 'aynı fazda, en büyük'], ['$\\omega_0$\'ın üstünde', 'pozitif', 'indüktif', 'kaynaktan geridedir']] },
      { trap: r`$\omega_0$'ın birimi rad/s, $f_0$'ın birimi Hz'dir. Aralarında $2\pi = 6.28$ kat fark vardır. Hesap makinesine dokunmadan önce sorunun hangisini istediğine karar ver.` },
      { ask: { q: r`$L = 10$ mH ve $C = 1\ \mu$F seri bağlı. $\omega_0$ kaçtır?`, ans: 10000, unit: 'rad/s', why: r`$1/\sqrt{10^{-2}\cdot10^{-6}} = 1/10^{-4} = 10^4$ rad/s, yani $f_0 = 1592$ Hz.` } },
    ] },
    { title: 'Kaynaktan büyük gerilimler', body: [
      r`Rezonansta L ve C birbirini **çift olarak** götürür. Ama her birinden yine akımın tamamı geçer ve her birinin üzerinde bir gerilim vardır.`,
      { derive: [
        [r`|V_L| = \omega_0L\,I_0 = \frac{\omega_0L}{R}\,|V_s|`, '$I_0 = V_s/R$\'yi yerine koy.'],
        [r`|V_C| = \frac{I_0}{\omega_0C} = \frac{1}{\omega_0RC}\,|V_s|`, 'Kondansatör için de aynısı.'],
        [r`\omega_0L = \frac{1}{\omega_0C}`, 'Bu, rezonans koşulunun ta kendisiydi. Demek ki iki gerilimin büyüklüğü eşittir.'],
        [r`Q = \frac{\omega_0L}{R} = \frac{1}{\omega_0RC} = \frac1R\sqrt{\frac LC}`, 'Bu orana **kalite katsayısı** denir. Birimi yoktur. Son biçim $\\omega_0 = 1/\\sqrt{LC}$\'den gelir.'],
      ], title: 'Q katsayısı' },
      { key: r`Seri rezonansta $|V_L| = |V_C| = Q\,|V_s|$ olur, işaretleri zıttır. Kaynak geriliminin tamamı direncin üzerindedir.` },
      { example: 'on volt girer, içeride yüz volt olur', text: r`Kaynak rezonans frekansına ayarlanmış. Akımı ve bütün gerilimleri bul.`, fig2: 'V_s VAC 0,0 0,4 10 flip\nR1 R 0,0 4,0 10 i="I"\nL1 L 4,0 8,0 10m\nC1 C 8,0 8,4 1u v="V_C\u00a0"\nW 0,4 8,4', alt: 'Seri bağlı 10 voltluk kaynak, 10 ohm, 10 milihenri ve 1 mikrofarad', steps: [
        ['Rezonans frekansı.', r`\omega_0 = \frac{1}{\sqrt{0.01\times10^{-6}}} = 10^4\ \text{rad/s}`],
        ['Reaktanslar.', r`\omega_0L = 100\ \Omega,\qquad \frac{1}{\omega_0C} = 100\ \Omega`, 'V_s VAC 0,0 0,4 10 flip\nR1 R 0,0 4,0 10 i="I"\nL1 L 4,0 8,0 10m show="j100 Ω"\nC1 C 8,0 8,4 1u show="−j100 Ω"\nW 0,4 8,4', 'Rezonansta devrenin empedanslarla gösterimi'],
        ['Akım: yalnızca $R$ etkilidir.', r`I = \frac{10}{10} = 1\ \text{A}`],
        ['Gerilimler.', r`V_R = 10\ \text{V},\qquad V_L = +j100\ \text{V},\qquad V_C = -j100\ \text{V}`],
        ['Kalite katsayısı.', r`Q = \frac{100}{10} = 10`],
        ['KGY: $10+j100-j100 = 10$ V. Tutuyor.', ''],
      ] },
      { phasor: { items: [{ m: 0, a: 0 }, { m: 30, a: 0, from: 0, name: 'V_R', c: 1 }, { m: 100, a: 90, from: 0, name: 'V_L', c: 2 }, { m: 100, a: -90, from: 0, name: 'V_C', c: 3 }], alt: 'V_L yukarı, V_C aşağı bakar, boyları eşittir. V_R sağa bakar ve kaynak gerilimine eşittir.' }, cap: '$V_L$ ve $V_C$ eşit ve zıttır, bu yüzden $V_R$ tek başına kaynak gerilimine eşittir. ($V_R$ üç kat uzun çizildi, yoksa zor görünürdü.)' },
      r`Bu, antenin yalnızca mikrovoltlar verdiği radyoda işe yarar. Güç devresinde ise tehlikelidir: kondansatörün kaynak gerilimine değil, onun $Q$ katına dayanması gerekir.`,
      { trap: r`“$V_C$ kaynağı aşamaz” kuralı dirençler ve kalıcı durumdaki basit RC devreleri için geçerlidir. L ve C bir aradayken yanlıştır. KGY yine sağlanır, çünkü $V_L$ ve $V_C$ her an zıt işaretlidir.` },
      { ask: { q: r`Seri bir devrede $R = 5\ \Omega$ ve rezonansta $\omega_0L = 200\ \Omega$. Kaynak 0.5 V. $|V_C|$ kaçtır?`, ans: 20, unit: 'V', why: r`$Q = 200/5 = 40$ ve $40\times0.5 = 20$ V.` } },
    ] },
    { title: 'Frekansa göre akım: bant genişliği', body: [
      r`Şimdi frekans düğmesini çevir ve akımın genliğini izle. $\omega_0$'da bir tepe var. Bu tepe ne kadar **geniş**?`,
      { explore: { title: 'Rezonans eğrisi', text: 'Kaynak 10 V ve $L = 10$ mH. Her noktayı çözücü hesaplıyor.', params: [{ k: 'R', label: 'Direnç', min: 5, max: 100, step: 5, val: 20, unit: 'Ω' }, { k: 'C', label: 'Sığa', min: 0.4, max: 4, step: 0.1, val: 1, unit: 'µF' }], live: false, circuit: serSrc, alt: 'R, 10 milihenri ve C ile seri bağlı 10 voltluk kaynak',
        read: p => { const w0 = 1 / Math.sqrt(1e-2 * p.C * 1e-6), B = p.R / 1e-2; return [['Rezonans $\\omega_0$', w0, 'rad/s'], ['Tepe akımı', 10 / p.R, 'A'], ['$Q$', (w0 / B).toFixed(1)], ['Bant genişliği $R/L$', B, 'rad/s'], ['Rezonansta $|V_C|$', 10 * w0 / B, 'V']]; },
        plot: (p, s) => { const w0 = 1 / Math.sqrt(1e-2 * p.C * 1e-6), h = p.R / 2e-2, m = Math.hypot(h, w0), pk = 10 / p.R; const xs = Array.from({ length: 150 }, (_, k) => 200 + k * 119).concat([w0, w0 - h / 2, w0 + h / 2, w0 - h, w0 + h]).filter(x => x > 0).sort((a, b) => a - b); return { x: [0, 18000], y: [0, pk * 1.12], xl: 'ω (rad/s)', yl: 'akımın genliği (A)', alt: 'Açısal frekansa göre akım, yarı güç frekanslarıyla birlikte', series: [{ pts: xs.map(w => [w, C.abs(s.ac(w).i('R1'))]), c: 1 }], h: [{ y: pk / Math.SQRT2, label: 'tepenin 0.707\'si' }], v: [{ x: m - h, label: 'ω₁' }, { x: m + h, label: 'ω₂' }] }; },
        note: p => p.R <= 10 ? 'Küçük direnç: yüksek ve dar bir tepe.' : p.R >= 60 ? 'Büyük direnç: alçak ve geniş bir tepe. Devre neredeyse hiç seçim yapmıyor.' : 'Direnç tepenin yüksekliğini ve genişliğini değiştirir, yerini değiştirmez. Sığa ise tepeyi kaydırır.' } },
      { h: 'Yarı güç' },
      r`Tepenin nerede “bittiğini” söyleyen bir kurala ihtiyacımız var. Genel seçim: $R$'deki **gücün** yarıya düştüğü yer. Güç $|I|^2$ ile orantılıdır, bu yüzden orada akım tepe değerinin $\frac{1}{\sqrt2} = 0.707$ katıdır.`,
      { derive: [
        [r`\frac{V_s}{\sqrt{R^2+X^2}} = \frac{1}{\sqrt2}\,\frac{V_s}{R}`, 'Koşul, $X = \\omega L-\\frac{1}{\\omega C}$ ile.'],
        [r`R^2+X^2 = 2R^2 \;\Rightarrow\; X = \pm R`, 'Kare al ve sadeleştir. Yarı güç noktalarında net reaktans direnç kadardır.'],
        [r`\omega L-\frac{1}{\omega C} = +R`, 'Önce artı işaretini al. Bu üst noktadır, $\\omega_2$.'],
        [r`\omega^2-\frac RL\,\omega-\frac{1}{LC} = 0`, '$\\omega/L$ ile çarp ve düzenle.'],
        [r`\omega_2 = +\frac{R}{2L}+\sqrt{\left(\frac{R}{2L}\right)^2+\frac{1}{LC}}`, 'İkinci dereceden denklemin kök formülü. Yalnızca pozitif çözüm geçerlidir.'],
        [r`\omega_1 = -\frac{R}{2L}+\sqrt{\left(\frac{R}{2L}\right)^2+\frac{1}{LC}}`, 'Eksi işareti ($X=-R$) aynı denklemi $+\\frac RL\\omega$ ile verir. Bu alt noktadır.'],
        [r`B = \omega_2-\omega_1 = \frac RL`, 'Kareköklü terimler birbirini götürür. Bu, **bant genişliğidir**, hem de tam olarak.'],
        [r`B = \frac{\omega_0}{Q}`, 'Çünkü $Q = \\omega_0L/R$. Büyük $Q$ dar tepe demektir.'],
      ], title: 'Yarı güç frekansları' },
      { h: 'Tepe bu ikisinin neresinde?' },
      { derive: [
        [r`\omega_1\omega_2 = \frac{1}{LC} = \omega_0^2`, 'İki sonucu çarp. $(\\sqrt{\\dots}-a)(\\sqrt{\\dots}+a) = (\\dots)-a^2$. Demek ki $\\omega_0 = \\sqrt{\\omega_1\\omega_2}$ eşitliği tamdır; rezonans frekansı bu ikisinin ortalaması değildir.'],
        [r`\omega_{1,2} \approx \omega_0\mp\frac B2`, '$Q$ yaklaşık 10 veya daha büyükse $\\left(\\frac{R}{2L}\\right)^2$, $\\omega_0^2$\'nin yanında çok küçük kalır ve karekökün içinden atılabilir.'],
      ] },
      r`$R=10\ \Omega$, $L=10$ mH, $C=1\ \mu$F için $B = 1000$ rad/s. Tam değerler: $\omega_1 = 9512$ ve $\omega_2 = 10\,512$ rad/s. Yaklaşık formül 9500 ve 10 500 verir.`,
      r`[Geçici rejimle](#/lesson/t3/0) karşılaştır: orada $\alpha = \frac{R}{2L}$ idi. Demek ki $B = 2\alpha$ ve $Q = \frac{\omega_0}{2\alpha}$. Bir darbeden sonra uzun süre çınlayan devre, aynı zamanda tepesi dar olan devredir.`,
      { iso: 'tuner', alt: 'Eski bir radyo: ayarlı kondansatörü çevirmek rezonansı istasyonların üzerinden kaydırır', cap: 'A ya da B istasyonunda ibre sıçrayana kadar düğmeyi çevir. Sonra düşük Q\'ye geç. Tepe genişler ve bir istasyonun yakınındayken ötekini de almaya başlarsın.' },
      { h: 'Bütün eğri tek formülde' },
      { derive: [
        [r`\omega L = \frac{\omega}{\omega_0}\,\omega_0L = \frac{\omega}{\omega_0}\,QR,\qquad \frac{1}{\omega C} = \frac{\omega_0}{\omega}\,QR`, 'İki reaktansı da $Q$ ile yaz.'],
        [r`\frac{I}{I_0} = \frac{R}{Z} = \frac{1}{1+jQ\left(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\right)}`, 'Payı ve paydayı $R$\'ye böl. Yalnızca $Q$ ve $\\omega/\\omega_0$ oranı önemlidir.'],
      ] },
      { trap: r`$\omega_0/Q$'den bulunan $B$'nin birimi rad/s'dir. Hz istiyorsan $f_0/Q$'yü kullan. İkisini karıştırma, örneğin $f_0$ ile $R/L$'yi bir arada kullanma.` },
      { ask: { q: r`Seri bir devrenin rezonansı $f_0 = 1$ MHz'te ve $Q = 50$. Bant genişliği kaç kHz'tir?`, ans: 20, unit: 'kHz', why: r`$1000/50 = 20$ kHz. Kabaca 990 ile 1010 kHz arasını geçirir.` } },
    ] },
    { title: 'Q aslında enerjiyle ilgilidir', body: [
      r`$Q$'nün arkasında daha derin bir anlam var. Rezonansta enerjiyi izle.`,
      { derive: [
        [r`i = I_0\cos\omega_0t`, 'Akımı referans al.'],
        [r`v_C = \frac{I_0}{\omega_0C}\sin\omega_0t`, 'Kondansatör gerilimi 90° geridedir ve $\\cos(x-90^\\circ) = \\sin x$.'],
        [r`w_L = \tfrac12LI_0^2\cos^2\omega_0t`, 'Manyetik enerji.'],
        [r`w_C = \tfrac12C\,\frac{I_0^2}{\omega_0^2C^2}\sin^2\omega_0t \qquad = \tfrac12LI_0^2\sin^2\omega_0t`, 'Elektrik enerjisi. $\\frac{1}{\\omega_0^2C} = L$ eşitliğini kullandık.'],
        [r`w = w_L+w_C = \tfrac12LI_0^2`, '$\\cos^2+\\sin^2 = 1$. **Toplam sabittir.** Enerji L ile C arasında gidip gelir, kaynak yalnızca $R$\'nin aldığını yerine koyar.'],
      ], title: 'Depolanan enerji' },
      { plot: { x: [0, 1], y: [0, 1.15], xl: 't / T', yl: 'enerji / toplam', height: 260, alt: 'Manyetik ve elektrik enerjisi zıt yönde salınır, toplamları sabittir', series: [{ name: 'indüktörde', f: t => Math.cos(2 * PI * t) ** 2, c: 2 }, { name: 'kondansatörde', f: t => Math.sin(2 * PI * t) ** 2, c: 3 }, { name: 'toplam', f: () => 1, c: 1 }] } },
      { derive: [
        [r`P = \tfrac12R\,I_0^2`, 'Dirençte kaybolan ortalama güç.'],
        [r`w_{lost} = P\,T = \tfrac12RI_0^2\cdot\frac{2\pi}{\omega_0}`, 'Bir periyotta, yani $T = 2\\pi/\\omega_0$ süresinde kaybolan enerji.'],
        [r`\frac{w}{w_{lost}} = \frac{\frac12LI_0^2}{\frac12RI_0^2}\cdot\frac{\omega_0}{2\pi} = \frac{1}{2\pi}\cdot\frac{\omega_0L}{R}`, 'Depolanan enerji bölü bir periyotta kaybolan enerji.'],
        [r`Q = 2\pi\,\frac{\text{depolanan enerji}}{\text{bir periyotta kaybolan enerji}}`, 'İşte $Q$\'nün söylediği şey budur.'],
      ], title: 'Depolanan bölü kaybolan' },
      r`$Q = 10$: devre her periyotta depolanan enerjinin $2\pi/10 = \%63$ kadarını kaybeder ve kaynak bunu yerine koymak zorundadır. $Q = 1000$, yani son derece iyi bir devre: yalnızca %0.6. Kol saatindeki kuvars kristalinin $Q$ değeri 10 000'in üstüne çıkar. Bu tanım, içinde $L$ de $R$ de bulunmayan bir salıncak ya da çan için de geçerlidir.`,
      { trap: r`$2\pi$ çarpanı tanımın bir parçasıdır. “Depolanan bölü bir periyotta kaybolan” $Q$ değil, $Q/2\pi$'dir.` },
      { ask: { q: r`Bir rezonans devresi 5 mJ depoluyor ve $Q = 100$. Bir periyotta kaç mJ enerji kaybeder?`, ans: 0.3142, unit: 'mJ', why: r`$2\pi\times5/100 = 0.314$ mJ.` } },
    ] },
    { title: 'Paralel rezonans ve gerçek bobin', body: [
      'Şimdi R, L ve C paralel bağlı ve bir akım kaynağıyla besleniyor.',
      { fig: 'I_s IAC 0,4 0,0 I_s flip name=""\nW 0,0 12,0\nR1 R 4,0 4,4 R name="" i="I_R"\nL1 L 8,0 8,4 L name="" i="I_L"\nC1 C 12,0 12,4 C name="" i="I_C"\nW 0,4 12,4', alt: 'Paralel bağlı R, L ve C\'yi besleyen akım kaynağı I_s' },
      { derive: [
        [r`Y = \frac1R+j\left(\omega C-\frac{1}{\omega L}\right)`, 'Paralel bağlı admitanslar toplanır.'],
        [r`\omega_0 = \frac{1}{\sqrt{LC}}`, 'Parantez, seri devredekiyle aynı frekansta sıfır olur.'],
        [r`V = \frac{I_s}{Y},\qquad |V|_{max} = R\,I_s`, 'Rezonansta $Y$ en küçüktür, bu yüzden empedans ve gerilim **en büyüktür**. L ve C birlikte açık devre gibi davranır.'],
        [r`\frac{|I_L|}{I_s} = \frac{RI_s/(\omega_0L)}{I_s} = \frac{R}{\omega_0L} = Q`, 'Burada L ve C\'deki **akımlar** kaynak akımının $Q$ katıdır. Bu akımlar L ve C\'nin oluşturduğu çevrede dolaşır.'],
        [r`Q = \frac{R}{\omega_0L} = \omega_0RC,\qquad B = \frac{\omega_0}{Q} = \frac{1}{RC}`, 'Denklemin biçimi öncekiyle aynıdır, yalnızca $R\\to\\frac1R$, $L\\to C$, $C\\to L$ olur. Böylece bant genişliği $\\frac RL$ yerine $\\frac{1}{RC}$ olur.'],
      ], title: 'Aynı hikâye, aynadaki hâliyle' },
      { table: [['', 'Seri', 'Paralel'], ['$\\omega_0$\'da', '$Z$ en küçük, $=R$', '$Z$ en büyük, $=R$'], ['$Q$ kat büyüyen', 'L ve C\'nin gerilimleri', 'L ve C\'nin akımları'], ['$Q$', '$\\omega_0L/R$', '$R/(\\omega_0L)$'], ['$B$', '$R/L$', '$1/(RC)$'], ['yüksek $Q$ için gereken', 'küçük $R$', 'büyük $R$']] },
      { trap: r`**Paralel** devrede yüksek $Q$'yü **büyük** direnç verir. $Q$'nün iki formülü birbirinin tersidir. Kendine sor: burada direncin artması daha çok kayıp mı demek, daha az mı? Paralelde daha büyük $R$ daha az akım çeker ve daha az kaybettirir.` },
      { h: 'Gerçek bir bobin' },
      r`Bobin telden yapılır ve telin direnci vardır. Gerçek bir paralel devrede $r$ direnci **L ile seridir**.`,
      { fig: 'I_s IAC 0,7 0,0 I_s flip name=""\nW 0,0 10,0\nL1 L 5,0 5,4 L name="" i="I_L"\nR1 R 5,4 5,7 r name=""\nC1 C 10,0 10,7 C name="" i="I_C"\nW 0,7 10,7', alt: 'Seri direnci r olan L bobinini, ona paralel C kondansatörüyle birlikte besleyen akım kaynağı' },
      { derive: [
        [r`Y = \frac{1}{r+j\omega L}+j\omega C`, 'Paralel iki kol.'],
        [r`\frac{1}{r+j\omega L} = \frac{r-j\omega L}{r^2+\omega^2L^2}`, 'Payı ve paydayı eşlenikle çarp.'],
        [r`Y = \frac{r}{r^2+\omega^2L^2} \qquad +\,j\Bigl(\omega C-\frac{\omega L}{r^2+\omega^2L^2}\Bigr)`, 'Gerçel ve sanal kısım.'],
        [r`r^2+\omega^2L^2 = \frac LC`, 'Rezonans şu demektir: gerilim ile akım aynı fazdadır, sanal kısım sıfırdır. $\\omega$\'ya böl ve çöz.'],
        [r`\omega_r = \sqrt{\frac{1}{LC}-\left(\frac rL\right)^2}`, '$\\frac{1}{\\sqrt{LC}}$\'den küçüktür. $r$, $\\sqrt{L/C}$\'den büyükse böyle bir frekans hiç yoktur.'],
        [r`Z(\omega_r) = \frac{r^2+\omega_r^2L^2}{r} = \frac{L}{rC}`, '$Y$\'den geriye gerçel kısmı kalır. Dördüncü satırı kullan. **Küçük** $r$, **büyük** empedans verir.'],
      ], title: 'Gerçek bobinle rezonans' },
      r`Bir uyarı: burada “rezonans”, gerilim ile akımın aynı fazda olması demektir. $|Z|$'nin en büyük değeri biraz farklı bir frekanstadır. İyi bobinlerde bu fark ihmal edilebilir.`,
      { example: '10 Ω\'luk bobin', text: r`$L = 1$ mH, $r = 10\ \Omega$, $C = 1\ \mu$F. Rezonans frekansında devrenin uçlarındaki gerilim 10 V. Bütün akımları bul.`, steps: [
        ['Rezonans frekansı. $\\frac{1}{LC} = 10^9$ ve $\\frac rL = 10^4$.', r`\omega_r = \sqrt{10^9-10^8} = 30\,000\ \text{rad/s}`],
        ['$r$ olmasaydı 31 623 rad/s olurdu.', ''],
        ['Bobinin empedansı.', r`r+j\omega_rL = 10+j30\ \Omega`],
        ['Bobin akımı.', r`I_L = \frac{10}{10+j30} = \frac{10\,(10-j30)}{1000} \qquad = 0.1-j0.3\ \text{A}`],
        ['Kondansatör akımı. $\\omega_rC = 0.03$ S.', r`I_C = j0.03\times10 = j0.3\ \text{A}`],
        ['Toplam: sanal kısımlar birbirini götürür.', r`I_s = 0.1\ \text{A},\qquad Z = \frac{10}{0.1} = 100\ \Omega`],
        ['Kontrol: $\\frac{L}{rC} = \\frac{10^{-3}}{10\\times10^{-6}} = 100\\ \\Omega$.', ''],
      ] },
      { phasor: { items: [{ m: 0, a: 0 }, { m: 316, a: -71.57, name: 'I_L', c: 2 }, { m: 300, a: 90, from: 1, name: 'I_C', c: 3 }, { m: 100, a: 0, from: 0, name: 'I_s', c: 1 }], alt: '316 miliamperlik bobin akımı 72 derece geridedir. 300 miliamperlik kondansatör akımı yukarı bakar ve toplamı gerçel eksen üzerinde 100 miliampere getirir.' }, cap: 'Gerilim gerçel eksen boyuncadır. İçeride 316 mA ve 300 mA akar, kaynaktan yalnızca 100 mA gelir. Bu, güç katsayısı düzeltmesinin bir başka örneğidir.' },
      { ask: { q: r`2 mH'lik, $r = 5\ \Omega$ dirençli bir bobin 4 nF ile paralel bağlı. Rezonansta empedans kaç kΩ'dur?`, ans: 100, unit: 'kΩ', why: r`$\dfrac{L}{rC} = \dfrac{2\times10^{-3}}{5\times4\times10^{-9}} = 10^5\ \Omega$.` } },
    ] },
    { title: 'Birinci dereceden filtreler', body: [
      r`Filtre, oranı frekansa bağlı olan bir gerilim bölücüdür. **Kazancı**, çıkış fazörünün giriş fazörüne oranıdır.`,
      { eq: r`H = \frac{V_o}{V_i},\qquad |H| = \frac{\text{çıkış genliği}}{\text{giriş genliği}},\qquad \angle H = \text{faz kayması}` },
      { h: 'RC alçak geçiren' },
      { fig: 'P 0,0 "" l\nP 0,4 "" l\nT -0.7,2 "V_i"\nR1 R 0,0 5,0 R name=""\nC1 C 5,0 5,4 C name=""\nW 5,0 8,0\nP 8,0 "" r\nW 0,4 8,4\nP 8,4 "" r\nT 8.8,2 "V_o"', alt: 'RC alçak geçiren: giriş V_i, seri direnç R, C kondansatörünün uçlarında çıkış V_o' },
      { derive: [
        [r`H = \frac{\frac{1}{j\omega C}}{R+\frac{1}{j\omega C}} = \frac{1}{1+j\omega RC}`, 'Gerilim bölücü. Sonra payı ve paydayı $j\\omega C$ ile çarp.'],
        [r`\omega_c = \frac{1}{RC}`, 'Bu özel frekansa bir ad ver: **kesim frekansı**. Bir bölü zaman sabitine eşittir.'],
        [r`H = \frac{1}{1+j\,\omega/\omega_c}`, 'Yalnızca $\\omega/\\omega_c$ oranı önemlidir.'],
        [r`|H| = \frac{1}{\sqrt{1+(\omega/\omega_c)^2}}`, 'Büyüklük.'],
        [r`\varphi = -\tan^{-1}\frac{\omega}{\omega_c}`, 'Paydanın açısı, eksi işaretiyle. Çıkış geridedir.'],
      ], title: 'Kazanç ve faz' },
      r`Yavaş dalgalar ($\omega\ll\omega_c$): $|H|\approx1$. Bunlar geçer. Hızlı dalgalar ($\omega\gg\omega_c$): $|H|\approx\omega_c/\omega$, yani küçük. Adı bu yüzden alçak geçirendir.`,
      { h: 'Kesim neden tam orada?' },
      r`$\omega = \omega_c$'de $|H| = \frac{1}{\sqrt2} = 0.707$ ve $\varphi = -45^\circ$ olur. Genliğin karesi yarıya iner, yani çıkıştaki bir direnç en büyük gücün yarısını alırdı. Bu, bant genişliğindeki yarı güç kuralının aynısıdır.`,
      { h: 'RC yüksek geçiren' },
      { fig: 'P 0,0 "" l\nP 0,4 "" l\nT -0.7,2 "V_i"\nC1 C 0,0 5,0 C name=""\nR1 R 5,0 5,4 R name=""\nW 5,0 8,0\nP 8,0 "" r\nW 0,4 8,4\nP 8,4 "" r\nT 8.8,2 "V_o"', alt: 'RC yüksek geçiren: kondansatör seri, çıkış direncin uçlarında' },
      { derive: [
        [r`H = \frac{R}{R+\frac{1}{j\omega C}} = \frac{j\omega RC}{1+j\omega RC}`, 'Bu kez çıkışı dirençten al.'],
        [r`|H| = \frac{\omega/\omega_c}{\sqrt{1+(\omega/\omega_c)^2}}`, '$\\omega_c = \\frac{1}{RC}$ aynı kalır. Şimdi yavaş dalgalar durdurulur.'],
        [r`\varphi = 90^\circ-\tan^{-1}\frac{\omega}{\omega_c}`, 'Paydaki $j$ çarpanı $+90^\\circ$ verir. Çıkış ileridedir.'],
      ] },
      { h: 'Aynısı indüktörle' },
      { fig: 'V1 VAC 0,0 0,4 V_i flip name=""\nL1 L 0,0 4,0 L name=""\nR1 R 4,0 4,4 R name="" v="V_o "\nW 0,4 4,4\nT 2,5.2 "alçak geçiren"\nV2 VAC 10,0 10,4 V_i flip name=""\nR2 R 10,0 14,0 R name=""\nL2 L 14,0 14,4 L name="" v="V_o "\nW 10,4 14,4\nT 12,5.2 "yüksek geçiren"', alt: 'Solda: indüktör seri, çıkış direncin uçlarında, alçak geçiren. Sağda: direnç seri, çıkış indüktörün uçlarında, yüksek geçiren.' },
      { derive: [
        [r`H = \frac{R}{R+j\omega L} = \frac{1}{1+j\,\omega/\omega_c},\qquad \omega_c = \frac RL`, 'Çıkış $R$\'nin uçlarında: tam olarak alçak geçiren formülü, yalnızca kesim frekansı farklı.'],
        [r`H = \frac{j\omega L}{R+j\omega L} = \frac{j\,\omega/\omega_c}{1+j\,\omega/\omega_c}`, 'Çıkış $L$\'nin uçlarında: yüksek geçiren formülü.'],
      ] },
      { key: r`$\omega_c = \dfrac{1}{RC}$ ya da $\dfrac RL$, her zaman $\dfrac1\tau$. $\omega_c$'de kazanç 0.707, faz $\mp45^\circ$ olur.` },
      { video: 'filter' },
      { h: 'Alçak mı yüksek mi geçirir? İki uca bak' },
      r`Formüle gerek yok. $\omega\to0$ iken kondansatör açık devre, indüktör teldir. $\omega\to\infty$ iken tam tersi olur. İki devreyi de çiz ve çıkış geriliminin hangisinde kaldığına bak.`,
      { trap: r`$\omega = 2\omega_c$'de $|H|$, $\frac{1}{\sqrt5} = 0.447$ olur; ne 0.707'nin yarısıdır ne de sıfır. Kesim bir duvar değildir. Birinci dereceden filtre yavaş yavaş zayıflatır.` },
      { ask: { q: r`Bir RC alçak geçirende $R = 1$ kΩ ve $C = 1\ \mu$F. Giriş $5\cos(3000t)$ V. Çıkışın genliği kaçtır?`, ans: 1.581, unit: 'V', why: r`$\omega_c = 1000$ rad/s olduğundan $\omega/\omega_c = 3$ ve $|H| = 1/\sqrt{10} = 0.316$.` } },
      { ask: { q: 'Bir devrede giriş, seri bağlı bir indüktörü besliyor; çıkış ise ondan sonra gelen kondansatörün uçlarından alınıyor. Çok yüksek frekanslara ne olur?', options: ['Geçerler', 'Durdurulurlar'], answer: 1, why: 'İndüktör açık devreye, kondansatör tele dönüşür. Çıkışa hiçbir şey ulaşmaz.', wrong: ['L yerine açık devre, C yerine tel koy ve yeniden bak.', ''] } },
    ] },
    { title: 'Desibel ve Bode diyagramları', body: [
      r`Kazançlar 1'den 0.0001'e ve daha aşağıya kadar iner. Sıradan bir eksende küçük değerlerin hepsi kaybolur. Logaritma burada işe yarar.`,
      { eq: r`G_{dB} = 20\log_{10}|H|` },
      r`Birim **desibeldir** (dB). Neden 20? Bel, iki *gücün* oranının logaritmasıdır; desibel onun onda biridir: $10\log\frac{P_2}{P_1}$. Eşit dirençlerde güç $V^2$ ile orantılıdır ve $10\log|H|^2 = 20\log|H|$ olur.`,
      { table: [['$|H|$', '10', '2', '1', '0.707', '0.5', '0.1', '0.01'], ['dB', '+20', '+6.02', '0', '−3.01', '−6.02', '−20', '−40']] },
      { derive: [
        [r`20\log|H_1H_2| \qquad = 20\log|H_1|+20\log|H_2|`, 'Art arda bağlı katların kazançları çarpılır, desibelleri **toplanır** (bir kat ötekini etkilemiyorsa; sonraki bölüme bak).'],
        [r`|H| = 10^{\,G_{dB}/20}`, 'Geri dönüş.'],
      ] },
      { h: 'Alçak geçireni iki doğruyla çizmek' },
      { derive: [
        [r`G_{dB} = -20\log\sqrt{1+(\omega/\omega_c)^2}`, 'Alçak geçirenin desibel cinsinden kazancı.'],
        [r`\omega\ll\omega_c:\qquad G_{dB}\approx-20\log1 = 0`, 'Karesi 1\'in yanında ihmal edilebilir. 0 dB\'de yatay bir doğru.'],
        [r`\omega\gg\omega_c:\qquad G_{dB}\approx-20\log\frac{\omega}{\omega_c}`, 'Şimdi 1 ihmal edilebilir. $\\omega$\'daki her 10 katlık artış 20 dB götürür. Logaritmik eksende bu, eğimi **dekad başına −20 dB** olan bir doğrudur.'],
        [r`\omega = \omega_c:\qquad G_{dB} = -3.01`, 'İki doğru burada, 0 dB\'de buluşur. Gerçek eğri 3 dB aşağıdadır. En büyük hata budur.'],
      ], title: 'İki uç ve bir köşe' },
      r`Desibelin ve fazın $\log\omega$'ya göre böyle çizilmesine **Bode diyagramı** denir. Faz için şöyle çizilir: $0.1\,\omega_c$'ye kadar $0^\circ$, sonra $\omega_c$'de $-45^\circ$'den geçen bir doğru, $10\,\omega_c$'den itibaren $-90^\circ$. Hata hiçbir yerde 6°'yi aşmaz.`,
      { explore: { title: 'RC filtrenin Bode diyagramı', params: [{ k: 't', label: 'Tür', options: [['alçak geçiren', 'lp'], ['yüksek geçiren', 'hp']], val: 'lp' }, { k: 'R', label: 'Direnç', min: 1, max: 100, val: 10, unit: 'kΩ', log: true }, { k: 'C', label: 'Sığa', min: 1, max: 100, val: 10, unit: 'nF', log: true }, { k: 'f', label: 'Bakılan frekans', min: 10, max: 100000, val: 5000, unit: 'Hz', log: true }], live: false, circuit: p => filt[p.t](p.R, p.C), alt: 'Girişi V_i, çıkışı V_o olan RC filtre',
        read: (p, s) => { const h = s.ac(2 * PI * p.f).v('A'); return [['Kesim $f_c$', 1e6 / (2 * PI * p.R * p.C), 'Hz'], ['Burada $|H|$', C.abs(h).toFixed(3)], ['Burada kazanç', dB(C.abs(h)).toFixed(1).replace('-', '−') + ' dB'], ['Burada faz', C.deg(h).toFixed(1).replace('-', '−') + '°']]; },
        plot: (p, s) => { const fc = 1e6 / (2 * PI * p.R * p.C), g = f => dB(C.abs(s.ac(2 * PI * f).v('A'))), lo = p.t === 'lp', pts = Array.from({ length: 121 }, (_, k) => { const f = 10 ** (1 + k / 30); return [f, g(f)]; }), S = f => lo ? (f < fc ? 0 : dB(fc / f)) : (f > fc ? 0 : dB(f / fc)); return { x: [10, 1e5], y: [-60, 5], logx: true, xl: 'frekans (Hz)', yl: 'kazanç (dB)', alt: 'Logaritmik eksende frekansa göre desibel cinsinden kazanç, doğrularla yapılan çizimle birlikte', series: [{ name: 'gerçek kazanç', pts, c: 1 }, { name: 'doğrular', f: S, c: 2, dash: 1 }], marks: [{ x: p.f, y: Math.max(-60, g(p.f)), label: '' }] }; },
        note: p => { const x = p.f * 2 * PI * p.R * p.C * 1e-6; return Math.abs(Math.log10(x)) < .1 ? 'Köşedesin. Gerçek eğri, doğrularla yapılan çizimin yaklaşık 3 dB altında.' : (x > 1) === (p.t === 'lp') ? 'Durdurma bandındasın. Köşeden on kat daha uzaklaşmak 20 dB daha götürür.' : 'Geçirme bandındasın. Dalga neredeyse hiç değişmeden geçiyor.'; } } },
      { h: 'Alçak geçirenin fazı' },
      { plot: { x: [10, 1e5], y: [-100, 10], logx: true, xl: 'frekans (Hz), kesim 1 kHz\'te', yl: 'faz (°)', height: 260, alt: 'Alçak geçirenin fazı 0\'dan eksi 90 dereceye iner, kesimde eksi 45\'ten geçer', series: [{ name: 'gerçek faz', f: x => -Math.atan(x / 1e3) * D, c: 1 }, { name: 'doğrular', f: x => x < 100 ? 0 : x > 1e4 ? -90 : -45 - 45 * Math.log10(x / 1e3), c: 2, dash: 1 }], marks: [{ x: 1000, y: -45, label: '−45°' }] } },
      r`Yüksek geçiren bunun ayna görüntüsüdür: $\omega_c$'ye kadar dekad başına +20 dB ile yükselir, sonra yatay gider. Fazı $+90^\circ$'den $0^\circ$'ye iner.`,
      { trap: r`−3 dB, “%3 daha az” demek değildir. Gerilimde 0.707, güçte 0.5 çarpanıdır. −20 dB de gerilimin yüzde biri değil, onda biridir.` },
      { ask: { q: r`Bir RC alçak geçirende $f_c = 100$ Hz. Doğrularla yapılan çizime göre 10 kHz'te kazanç kaç dB'dir?`, ans: -40, unit: 'dB', why: r`100 Hz'ten 10 kHz'e iki dekad vardır: $2\times(-20) = -40$ dB, yani 0.01 çarpanı.` } },
    ] },
    { title: 'Yüklü filtreler, bant geçiren ve bant durduran', body: [
      { h: 'Yük bağlı bir filtre' },
      r`Buraya kadar çıkışa hiçbir şey bağlı değildi. Gerçek bir $R_L$ yükü akım çeker ve filtreyi değiştirir.`,
      { example: 'R kadar büyük bir yük', text: r`$R = 1$ kΩ ve $C = 1\ \mu$F olan bir RC alçak geçiren, 1 kΩ'luk bir yükü besliyor. Düşük frekanslardaki kazancı ve kesim frekansını bul.`, fig2: 'V_i VAC 0,0 0,4 V_i flip name=""\nR1 R 0,0 5,0 1k\nC1 C 5,0 5,4 1u\nW 5,0 9,0\nR_L R 9,0 9,4 1k v="V_o\u00a0"\nW 0,4 9,4', alt: '1 kiloohm ve 1 mikrofaradlık alçak geçiren, çıkışında 1 kiloohmluk yük direnci', steps: [
        ['Kondansatörü çıkar ve geri kalanın, yani kaynak, $R$ ve $R_L$\'nin Thévenin eşdeğerini bul.', r`V_{th} = V_i\,\frac{R_L}{R+R_L} = \tfrac12V_i,\qquad R_{th} = \frac{R\,R_L}{R+R_L} = 500\ \Omega`, 'V_t VAC 0,0 0,4 ½V_i flip name=""\nR1 R 0,0 5,0 500\nC1 C 5,0 5,4 1u v="V_o\u00a0"\nW 0,4 5,4', 'Thévenin eşdeğeri: girişin yarısı, 500 ohm ve kondansatör'],
        ['Bu yine sıradan bir alçak geçirendir, yalnızca girişi ve direnci daha küçüktür.', r`\omega_c = \frac{1}{R_{th}C} = 2000\ \text{rad/s}`],
        ['Demek ki yük, geçirme bandındaki kazancı yarıya indirir (−6 dB) ve kesim frekansını iki katına çıkarır.', r`H = \frac{0.5}{1+j\,\omega/2000}`],
      ] },
      { key: r`Yük varken: geçirme bandı kazancı $\dfrac{R_L}{R+R_L}$, kesim frekansı $\dfrac{1}{(R\,\|\,R_L)\,C}$. $R_L\ge10R$ ise yükün etkisi azdır.` },
      { trap: r`Art arda bağlı iki eş RC katının kazancı $H\cdot H$ **değildir**. İkinci kat birinciyi yükler. Çarpım kuralı ancak ikinci katın empedansı birincininkinden çok daha büyükse geçerlidir.` },
      { h: 'Seri RLC devresinden bant geçiren' },
      r`Çıkışı $R$'nin uçlarından al. Çıkış gerilimi $R\,I$'dir, bu yüzden rezonans eğrisini izler.`,
      { fig: 'V_i VAC 0,0 0,4 V_i flip name=""\nL1 L 0,0 4,0 L name=""\nC1 C 4,0 8,0 C name=""\nR1 R 8,0 8,4 R name="" v="V_o\u00a0"\nW 0,4 8,4', alt: 'Seri L ve C, çıkış R\'nin uçlarında: bant geçiren' },
      { eq: r`H = \frac{R}{R+j\Bigl(\omega L-\frac{1}{\omega C}\Bigr)} \qquad = \frac{1}{1+jQ\Bigl(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\Bigr)}` },
      r`Kazanç $\omega_0$'da 1, $\omega_1$ ve $\omega_2$'de 0.707'dir. Geçirme bandının genişliği $B = \omega_0/Q$'dür. Düşük frekansları kondansatör, yüksek frekansları indüktör durdurur.`,
      { h: 'Bant durduran' },
      r`Çıkışı L ve C'nin ikisinin birden uçlarından al. $\omega_0$'da bu çiftin empedansı sıfırdır: çıkış kısa devre olur. Tek bir frekans kesilip atılır, örneğin şebekenin 50 Hz'lik uğultusu.`,
      { fig: 'V_i VAC 0,0 0,6 V_i flip name=""\nR1 R 0,0 5,0 R name=""\nL1 L 5,0 5,3 L name=""\nC1 C 5,3 5,6 C name=""\nW 5,0 8,0\nP 8,0 "" r\nW 0,6 8,6\nP 8,6 "" r\nT 8.8,3 "V_o"', alt: 'R direnci seri, çıkış seri L ve C çiftinin uçlarında: bant durduran' },
      { derive: [
        [r`H = \frac{j\left(\omega L-\frac{1}{\omega C}\right)}{R+j\left(\omega L-\frac{1}{\omega C}\right)}`, 'Gerilim bölücü.'],
        [r`|H| = \frac{|X|}{\sqrt{R^2+X^2}}`, 'Burada $X = \\omega L-\\frac{1}{\\omega C}$. Kazanç $X=0$ için 0\'dır, iki yanda uzakta 1\'e yakındır.'],
        [r`|X| = R \;\Rightarrow\; |H| = 0.707`, 'Öncekiyle aynı iki frekans, $\\omega_1$ ve $\\omega_2$. $B = R/L$.'],
      ] },
      { plot: { x: [100, 1e4], y: [0, 1.1], logx: true, xl: 'frekans (Hz), rezonans 1 kHz\'te', yl: 'kazanç |H|', alt: 'Bant geçirenin kazancı omega 0\'da 1\'lik bir tepe yapar, bant durduranın kazancı orada sıfıra iner. Q 3\'tür.', series: [{ name: 'bant geçiren, $Q=3$', f: x => 1 / Math.hypot(1, 3 * (x / 1e3 - 1e3 / x)), c: 1 }, { name: 'bant durduran, $Q=3$', f: x => { const u = 3 * (x / 1e3 - 1e3 / x); return Math.abs(u) / Math.hypot(1, u); }, c: 2 }], h: [{ y: Math.SQRT1_2, label: '0.707' }] }, cap: 'İki eğri yarı güç frekanslarında kesişir.' },
      { h: 'Gerçek bir bobinle' },
      { derive: [
        [r`|H(\omega_0)| = \frac{R}{R+r}`, 'Bant geçiren: bobinin $r$ direnci gerilimin bir kısmını alır, bu yüzden tepe 1\'in altında kalır.'],
        [r`|H(\omega_0)| = \frac{r}{R+r}`, 'Bant durduran: L, C çiftinde hâlâ $r$ direnci vardır. Çentik sıfıra kadar inmez.'],
        [r`Q = \frac{\omega_0L}{R+r},\qquad B = \frac{R+r}{L}`, 'Genişlik için çevrenin **toplam** direnci önemlidir.'],
      ] },
      { ask: { q: r`Bir bant geçirende $R = 45\ \Omega$; bobinin direnci $r = 5\ \Omega$, indüktansı $L = 5$ mH. Bant genişliği nedir?`, ans: 10000, unit: 'rad/s', why: r`$B = \dfrac{45+5}{0.005} = 10^4$ rad/s.` } },
    ] },
    { title: 'Filtre tasarlamak ve sınamak', body: [
      r`Çözümleme elemanlardan davranışa gider. Tasarım ters yönde ilerler. Çoğu zaman eleman sayısı koşul sayısından fazladır, bu yüzden bir değeri sen **seçer**, gerisini hesaplarsın.`,
      { h: 'Birinci derece: bir koşul' },
      r`$f_c$ verilmiş. $R$'yi yükün epey altında (onda biri ya da daha azı) ve kaynağın direncinin epey üstünde seç. Sonra $C = \dfrac{1}{2\pi f_cR}$.`,
      r`Örnek: $f_c = 2$ kHz, yük 100 kΩ. $R = 5$ kΩ seç. O zaman $C = \dfrac{1}{2\pi\cdot2000\cdot5000} = 15.9$ nF. $R$'nin 20 katı olan yük, kazancı yalnızca $\frac{100}{105} = 0.95$'e düşürür.`,
      { h: 'İkinci derece: iki koşul' },
      { derive: [
        [r`Q = \frac{f_0}{B_f}`, 'İstenen merkez frekansından ve bant genişliğinden, ikisi de Hz cinsinden.'],
        [r`L = \frac{Q\,R_{total}}{\omega_0}`, 'Toplam direnci seç, sonra bu $Q = \\omega_0L/R$\'den çıkar.'],
        [r`C = \frac{1}{\omega_0^2L}`, 'Rezonans koşulundan.'],
      ], title: 'Verilen $f_0$ ve $B$ için seri RLC' },
      { example: '10 kHz için bir bant geçiren', text: r`Merkez 10 kHz, bant genişliği 500 Hz. Kullanılacak bobinin direnci yaklaşık 8 Ω. Toplam direnci 50 Ω seç.`, steps: [
        ['Kalite katsayısı.', r`Q = \frac{10\,000}{500} = 20`],
        ['Açısal frekans.', r`\omega_0 = 2\pi\times10^4 = 62\,830\ \text{rad/s}`],
        ['İndüktör.', r`L = \frac{20\times50}{62\,830} = 15.9\ \text{mH}`],
        ['Kondansatör.', r`C = \frac{1}{62\,830^2\times0.0159} = 15.9\ \text{nF}`],
        ['Bobinin zaten 8 Ω\'u var, bu yüzden direnç $50-8 = 42\\ \\Omega$ olur. Tepe kazancı $\\frac{42}{50} = 0.84$.', '', 'V_i VAC 0,0 0,4 V_i flip name=""\nL1 L 0,0 4,0 15.9m\nr R 4,0 8,0 8\nC1 C 8,0 12,0 15.9n\nR1 R 12,0 12,4 42 v="V_o\u00a0"\nW 0,4 12,4', 'Bobin direnci 8 ohm, çıkış direnci 42 ohm olan bitmiş bant geçiren'],
      ] },
      { h: 'Deneme 1: aynı anda iki ton' },
      r`Filtreler doğrusaldır, bu yüzden süperpozisyon geçerlidir. Her dalganın kendi kazancı ve kendi fazı vardır. Giriş: $\omega_c = 2000$ rad/s olan bir alçak geçirene $v_i = 2\cos(1000t)+2\cos(20\,000t)$ V.`,
      { table: [['Dalga', '$\\omega/\\omega_c$', '$|H|$', 'faz', 'çıkış'], ['1000 rad/s', '0.5', '0.894', '−26.6°', '1.79 V'], ['20 000 rad/s', '10', '0.0995', '−84.3°', '0.20 V']] },
      { plot: { x: [0, 12], y: [-4.5, 4.5], xl: 't (ms)', yl: 'gerilim (V)', alt: 'Giriş: yavaş bir dalganın üzerine binmiş, aynı büyüklükte hızlı bir dalga. Çıkış: üzerinde küçük bir dalgalanma olan yavaş dalga.', series: [{ name: 'giriş', f: t => 2 * Math.cos(t) + 2 * Math.cos(20 * t), c: 4 }, { name: 'çıkış', f: t => 1.789 * Math.cos(t - .4636) + .199 * Math.cos(20 * t - 1.4711), c: 1 }] }, cap: 'Girişte büyüklükleri eşit, çıkışta dokuza bir.' },
      { h: 'Deneme 2: kare dalga' },
      r`Hangi biçimde olursa olsun periyodik bir dalga, frekansları $f_1$, $2f_1$, $3f_1$, ... olan sinüs dalgalarının toplamı olarak yazılabilir. Bunlara o dalganın **harmonikleri** denir. Bu bilgiyi kabul edip, periyodun ilk yarısında $+V$, ikinci yarısında $-V$ olan kare dalga için genlikleri bulalım. $\theta = \omega_1t$ olsun.`,
      { derive: [
        [r`v = b_1\sin\theta+b_2\sin2\theta+\dots`, 'Yalnızca sinüsler var, çünkü dalga $\\theta=0$\'a göre yansıtıldığında sinüsler gibi işaret değiştirir.'],
        [r`\overline{v\sin k\theta} = \tfrac12b_k`, 'Her şeyi $\\sin k\\theta$ ile çarp ve bir periyot üzerinden ortalamasını al. Farklı sinüslerin çarpımlarının ortalaması sıfırdır. Geriye yalnızca, ortalaması $\\frac12$ olan $\\sin^2k\\theta$ kalır.'],
        [r`\overline{v\sin k\theta} \qquad = \frac V\pi\cdot\text{altındaki alan: }\sin k\theta \qquad (\text{aralık: }0\text{ – }\pi)`, 'Aynı ortalamayı doğrudan hesapla. $k$ tek ise ikinci yarıda iki çarpan da işaret değiştirir, bu yüzden ikinci yarı birinciyle aynı sonucu verir. $k$ çift ise iki yarı birbirini götürür.'],
        [r`\text{alan} = \frac{1-\cos k\pi}{k} = \frac2k`, '$-\\frac1k\\cos k\\theta$\'nın eğimi $\\sin k\\theta$\'dır; alan da, eğimi elimizdeki fonksiyon olan eğrinin değişimidir. $k$ tek ise $\\cos k\\pi=-1$ olur.'],
        [r`b_k = \frac{4V}{\pi k},\qquad k = 1,3,5,\dots`, 'Birleştir. Yalnızca tek harmonikler vardır ve $\\frac1k$ ile zayıflarlar.'],
      ], title: 'Kare dalga nelerden oluşur?' },
      { explore: { title: 'Alçak geçirenden geçen kare dalga', text: 'Giriş: ±5 V. Çıkış, her biri kendi kazancını ve fazını alan harmoniklerden kuruluyor. Kesikli eğri, 1. Turdaki üstel çözümdür.', params: [{ k: 'q', label: 'Kesim frekansı bölü dalganın frekansı', min: 0.1, max: 30, val: 1, log: true }, { k: 'N', label: 'Kullanılan en yüksek harmonik', min: 1, max: 41, step: 2, val: 5 }],
        read: p => [1, 3, 5].map(k => [`${k}. harmonik: giriş, çıkış`, `${(20 / PI / k).toFixed(2)} V, ${(20 / PI / k * H1(k / p.q)).toFixed(2)} V`]),
        plot: p => ({ x: [0, 2], y: [-7, 7], xl: 't / T', yl: 'gerilim (V)', alt: 'Kare dalga, çıkıştaki harmoniklerin toplamı ve gerçek çıkış', series: [{ name: 'giriş', f: sq, c: 4 }, { name: 'harmoniklerden çıkış', f: u => harmLP(u, p.N, 1 / p.q), c: 1 }, { name: 'tam çıkış', f: u => exactLP(u, 1 / p.q), c: 2, dash: 1 }] }),
        note: p => p.q > 10 ? 'Yüksek kesim: pek çok harmonik geçer ve çıkış neredeyse karedir. O zaman birkaç harmonik onu çizmeye yetmez.' : p.q < .4 ? 'Alçak kesim: her harmonik, frekansıyla orantılı olarak zayıflar. Çıkış küçük bir üçgene dönüşür.' : 'En çok yüksek harmonikler zayıflar. Keskin kenarları onlar oluşturur, bu yüzden kenarlar yuvarlanır.' } },
      r`Aynı şeye iki bakış: zamanda, $\tau = RC$ olan bir üstel. Frekansta, $\omega_c = 1/\tau$ olan bir alçak geçiren. Soruyu hangisi kısaltıyorsa onu kullan.`,
      { trap: r`$H$'yi “$\omega = \omega_1$” diyerek kare dalganın bütününe uygulayamazsın. Her harmoniğin kendi frekansı ve kendi kazancı vardır.` },
      { ask: { q: r`$f_1 = 1$ kHz olan ±10 V'luk bir kare dalga, 5 kHz'te tepe kazancı 1 olan çok dar bir bant geçirene giriyor. Çıkıştaki genlik nedir?`, ans: 2.546, unit: 'V', why: r`Yalnızca beşinci harmonik geçer: $\dfrac{4\times10}{5\pi} = 2.55$ V. Çıkış 5 kHz'lik bir sinüstür.` } },
    ] },
  ],
  recall: [
    ['Seri R, L, C\'nin rezonansı: koşul ve frekans', r`$\omega L = \dfrac{1}{\omega C}$, buradan $\omega_0 = \dfrac{1}{\sqrt{LC}}$. O zaman $Z = R$.`],
    ['Seri rezonansta L ve C\'nin gerilimleri', r`Her biri kaynak geriliminin $Q$ katıdır, işaretleri zıttır.`],
    ['Seri ve paralel devrede $Q$', r`Seri: $\omega_0L/R$. Paralel: $R/(\omega_0L)$.`],
    ['Yarı güç frekanslarını ne belirler?', r`Güç tepe değerinin yarısıdır, genlik 0.707 katıdır. Seri devrede $|X| = R$ olur.`],
    ['Bant genişliği', r`$B = \omega_2-\omega_1 = \omega_0/Q$. Seri devrede $R/L$, paralel devrede $1/(RC)$.`],
    ['$\\omega_1$, $\\omega_2$ ve $\\omega_0$ arasındaki ilişki nedir?', r`Tam olarak $\omega_0 = \sqrt{\omega_1\omega_2}$. $Q\ge10$ için yaklaşık $\omega_0\pm B/2$.`],
    ['$Q$\'nün enerji anlamı', r`$2\pi\times$ depolanan enerji / bir periyotta kaybolan enerji.`],
    ['Paralel L ve C\'ye $\\omega_0$\'da ne olur?', 'Birlikte açık devre gibi davranırlar. Empedans en büyüktür; L ve C\'deki akımlar kaynak akımının $Q$ katıdır.'],
    ['Seri direnci $r$ olan bobin, C ile paralel: rezonanstaki empedans', r`$\omega_r = \sqrt{\dfrac{1}{LC}-\left(\dfrac rL\right)^2}$'de $\dfrac{L}{rC}$.`],
    ['RC ve RL filtrelerinin kesim frekansı', r`$\omega_c = \dfrac{1}{RC}$ ya da $\dfrac RL$, yani $1/\tau$. Orada $|H| = 0.707$, faz $\mp45^\circ$.`],
    ['Birinci dereceden alçak geçirenin kazancı', r`$H = \dfrac{1}{1+j\omega/\omega_c}$`],
    ['Formülsüz: alçak geçiren mi, yüksek geçiren mi?', 'Devreyi ω → 0 için (C açık, L tel) ve ω → ∞ için (C tel, L açık) çiz. Çıkışın hangisinde kaldığına bak.'],
    ['Desibel', r`$20\log_{10}|H|$. 10 kat 20 dB, 2 kat 6 dB, 0.707 ise −3 dB'dir.`],
    ['Birinci dereceden filtrenin durdurma bandındaki eğimi', 'Dekad başına 20 dB (oktav başına, yani frekansta 2 kat başına 6 dB).'],
    ['$R_L$ yükü bir RC alçak geçireni nasıl etkiler?', r`Geçirme bandı kazancı $\dfrac{R_L}{R+R_L}$, kesim frekansı $\dfrac{1}{(R\|R_L)C}$ olur; bu daha yüksektir.`],
    ['Seri RLC: bant geçiren ve bant durduran çıkışı nerede?', 'R\'nin uçlarında: bant geçiren. L ve C\'nin ikisinin birden uçlarında: bant durduran.'],
    ['±V kare dalgasının harmonikleri', r`Yalnızca tek olanlar, genlikleri $\dfrac{4V}{\pi k}$.`],
  ],
  formulas: [
    ['Rezonans frekansı', r`\omega_0 = \frac{1}{\sqrt{LC}},\; f_0 = \frac{\omega_0}{2\pi}`, 'Seri devre ve ideal L ile C\'li paralel devre.'],
    ['Q, seri', r`Q = \frac{\omega_0L}{R} = \frac1R\sqrt{\frac LC}`, 'R, çevrenin toplam direncidir.'],
    ['Q, paralel', r`Q = \frac{R}{\omega_0L} = \omega_0RC`, 'R, L ve C\'ye paralel.'],
    ['Bant genişliği', r`B = \frac{\omega_0}{Q}`, 'rad/s cinsinden. Seride R/L, paralelde 1/RC.'],
    ['Yarı güç frekansları', r`\omega_{1,2} = \mp\frac B2+\sqrt{\left(\frac B2\right)^2+\omega_0^2}`, 'Tam değer. Q ≥ 10 için yaklaşık ω₀ ∓ B/2.'],
    ['Rezonans eğrisi', r`\frac{I}{I_0} = \frac{1}{1+jQ\left(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\right)}`, 'Aynı zamanda bant geçirenin kazancı.'],
    ['C\'ye paralel gerçek bobin', r`\omega_r = \sqrt{\tfrac{1}{LC}-\left(\tfrac rL\right)^2},\; Z = \tfrac{L}{rC}`, 'r, L ile seri.'],
    ['Alçak geçiren', r`H = \frac{1}{1+j\omega/\omega_c}`, 'RC: çıkış C\'de. RL: çıkış R\'de.'],
    ['Yüksek geçiren', r`H = \frac{j\omega/\omega_c}{1+j\omega/\omega_c}`, 'RC: çıkış R\'de. RL: çıkış L\'de.'],
    ['Kesim', r`\omega_c = \frac{1}{RC}\ \text{ya da}\ \frac RL`, 'Kazanç 0.707, yani −3 dB.'],
    ['Desibel', r`G_{dB} = 20\log_{10}\left|\frac{V_o}{V_i}\right|`, 'Geri dönüş: |H| = 10^(G/20).'],
    ['Yüklü RC alçak geçiren', r`H = \frac{R_L}{R+R_L}\cdot\frac{1}{1+j\omega(R\|R_L)C}`, 'Yük kondansatörün uçlarında.'],
    ['±V kare dalgası', r`b_k = \frac{4V}{\pi k},\; k = 1,3,5,\dots`, 'k. harmoniğin genliği.'],
  ],
  problems: [
    { level: 1, title: 'Keskin bir seri devre', text: 'Kaynağın frekansı rezonansa ayarlanmış.',
      fig: 'V_s VAC 0,0 0,4 2 flip\nR1 R 0,0 4,0 25\nL1 L 4,0 8,0 5m\nC1 C 8,0 8,4 20n v="V_C\u00a0"\nW 0,4 8,4', alt: 'Seri bağlı 2 voltluk kaynak, 25 ohm, 5 milihenri ve 20 nanofarad',
      ask: [{ q: 'Rezonans frekansı $f_0$ kaçtır?', ans: 15.92, unit: 'kHz' }, { q: '$Q$ kaçtır?', ans: 20, unit: '' }, { q: 'Bant genişliği kaç rad/s\'dir?', ans: 5000, unit: 'rad/s' }, { q: '$V_C$\'nin genliği kaçtır?', ans: 40, unit: 'V' }],
      hints: ['Önce $\\omega_0$\'ı bul, sonra $2\\pi$\'ye böl.'],
      steps: [['Rezonans.', r`\omega_0 = \frac{1}{\sqrt{5\times10^{-3}\times20\times10^{-9}}} \qquad = \frac{1}{\sqrt{10^{-10}}} \qquad = 10^5\ \text{rad/s}`], ['Hertz cinsinden.', r`f_0 = \frac{10^5}{2\pi} = 15.9\ \text{kHz}`], ['Kalite katsayısı.', r`Q = \frac{10^5\times0.005}{25} = \frac{500}{25} \qquad = 20`], ['Bant genişliği.', r`B = \frac{R}{L} = \frac{25}{0.005} \qquad = 5000\ \text{rad/s}`], ['Kondansatör gerilimi.', r`|V_C| = Q\,V_s = 40\ \text{V}`]],
      check_note: '$\\omega_0/B = 10^5/5000 = 20$, aynı $Q$.',
      check: ({ sim, C }) => { const s = sim(), X = w => s.ac(w).i('R1')[1]; const z = (lo, hi, f) => { for (let k = 0; k < 70; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return lo; }; const w0 = z(2e4, 5e5, X), I = w => C.abs(s.ac(w).i('R1')), h = I(w0) / Math.SQRT2, w1 = z(w0, 2e4, w => I(w) - h), w2 = z(w0, 5e5, w => I(w) - h); return [w0 / 2 / PI / 1e3, w0 / (w2 - w1), w2 - w1, I(w0) / (w0 * 20e-9)]; } },
    { level: 1, title: 'Tek frekansta bir alçak geçiren', text: r`Giriş 3 kHz'lik bir sinüs dalgası.`,
      fig: 'V_i VAC 0,0 0,4 1 flip show="V_i" name=""\nR1 R 0,0 5,0 1.6k\nC1 C 5,0 5,4 0.1u v="V_o\u00a0"\nW 0,4 5,4\nGND 0,4\nN 5,0 A t show=""', alt: '1.6 kiloohm ve 0.1 mikrofaradlık RC alçak geçiren',
      ask: [{ q: 'Kesim frekansı $f_c$ kaçtır?', ans: 994.7, unit: 'Hz' }, { q: '3 kHz\'te $|H|$ kaçtır?', ans: 0.3147, unit: '' }, { q: 'Bu kaç desibeldir?', ans: -10.04, unit: 'dB' }, { q: 'Çıkışın girişe göre fazı kaçtır?', ans: -71.65, unit: '°' }],
      hints: ['Sana yalnızca $f/f_c$ oranı gerekiyor.'],
      steps: [['Kesim.', r`f_c = \frac{1}{2\pi RC} \qquad = \frac{1}{2\pi\times1600\times10^{-7}} \qquad = 995\ \text{Hz}`], ['Oran.', r`\frac{f}{f_c} = 3.016`], ['Büyüklük.', r`|H| = \frac{1}{\sqrt{1+3.016^2}} = 0.315`], ['Desibel.', r`20\log0.315 = -10.0\ \text{dB}`], ['Faz.', r`\varphi = -\tan^{-1}3.016 = -71.7^\circ`]],
      check_note: 'Doğrularla yapılan çizim $-20\\log3.016 = -9.6$ dB verir, yani yakındır.',
      check: ({ sim, C }) => { const s = sim(), g = f => s.ac(2 * PI * f).v('A'); let lo = 10, hi = 1e5; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (C.abs(g(m)) > Math.SQRT1_2) lo = m; else hi = m; } const h = g(3000); return [lo, C.abs(h), dB(C.abs(h)), C.deg(h)]; } },
    { level: 1, title: 'Bode diyagramı okumak', text: 'Diyagram, birinci dereceden bir RC alçak geçirenin kazancını doğrularla çizilmiş olarak gösteriyor. Giriş, genliği 5 V olan bir sinüs dalgası.',
      plot: { x: [10, 1e5], y: [-60, 10], logx: true, xl: 'frekans (Hz)', yl: 'kazanç (dB)', alt: 'Kazanç 200 hertze kadar 0 desibel, sonra dekad başına 20 desibel düşüyor, 20 kilohertzte eksi 40 desibel', series: [{ f: x => x < 200 ? 0 : dB(200 / x) }], marks: [{ x: 200, y: 0, label: '200 Hz', side: 't' }, { x: 20000, y: -40, label: '20 kHz\'te −40 dB', side: 'l' }] },
      ask: [{ q: '20 kHz\'te çıkış genliği kaçtır?', ans: 50, unit: 'mV' }, { q: '400 Hz\'te gerçek çıkış genliği kaçtır (çizimden değil)?', ans: 2.236, unit: 'V' }, { q: r`$R = 2$ kΩ. $C$ kaçtır?`, ans: 0.3979, unit: 'µF' }],
      hints: ['−40 dB, 0.01 çarpanıdır.', 'İkinci şıkta tam formülde $f/f_c = 2$ kullan.'],
      steps: [['Köşenin iki dekad üstü: −40 dB.', r`|H| = 10^{-40/20} = 0.01,\qquad 5\times0.01 = 50\ \text{mV}`], ['Köşeye yakın yerde çizim çok kabadır. Tam hesap:', r`|H| = \frac{1}{\sqrt{1+2^2}} = 0.447,\qquad 5\times0.447 = 2.24\ \text{V}`], ['Köşe $f_c = 200$ Hz\'te.', r`C = \frac{1}{2\pi\times200\times2000} \qquad = 0.398\ \mu\text{F}`]],
      check_note: 'Çizim 400 Hz\'te −6 dB, yani 2.5 V verir. Gerçek değer yaklaşık 1 dB daha düşüktür.',
      check: ({ sim, C }) => { const g = (c, f) => C.abs(sim(`V1 VAC 0,0 0,4 5
R1 R 0,0 4,0 2k
C1 C 4,0 4,4 ${c}u
W 0,4 4,4
GND 0,4
N 4,0 A`).ac(2 * PI * f).v('A')); let lo = .01, hi = 5; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (g(m, 200) > 5 * Math.SQRT1_2) lo = m; else hi = m; } return [g(lo, 20000) * 1e3, g(lo, 400), lo]; } },
    { level: 2, title: 'Gerçek bobinli bir paralel devre', text: r`Frekans, $V$ gerilimi ile kaynak akımı aynı fazda olacak şekilde ayarlanmış.`,
      fig: 'I_s IAC 0,7 0,0 60m flip\nW 0,0 10,0\nL1 L 5,0 5,4 0.4m i="I_L"\nR1 R 5,4 5,7 30\nC1 C 10,0 10,7 0.16u v="V\u00a0"\nW 0,7 10,7\nGND 0,7\nN 5,0 A t show=""', alt: '0.4 milihenri ve 30 ohmluk bir bobini, ona paralel 0.16 mikrofaradla birlikte besleyen 60 miliamperlik akım kaynağı',
      ask: [{ q: 'Bu açısal frekans kaçtır?', ans: 100, unit: 'krad/s' }, { q: 'Orada bütün devrenin empedansı kaçtır?', ans: 83.33, unit: 'Ω' }, { q: '$V$\'nin genliği kaçtır?', ans: 5, unit: 'V' }, { q: 'Bobin akımı $I_L$\'nin genliği kaçtır?', ans: 100, unit: 'mA' }],
      hints: ['İki kolun $Y$\'sini yaz ve sanal kısmı sıfıra eşitle.', '$1/\\sqrt{LC}$ formülü burada geçerli değildir, çünkü $r$ küçük değildir.'],
      steps: [
        ['Admitans.', r`Y = \frac{r-j\omega L}{r^2+\omega^2L^2}+j\omega C`],
        ['Sanal kısım sıfır.', r`r^2+\omega^2L^2 = \frac LC \qquad = \frac{4\times10^{-4}}{1.6\times10^{-7}} \qquad = 2500\ \Omega^2`],
        ['Bobinin reaktansını çöz.', r`\omega L = \sqrt{2500-900} = 40\ \Omega`],
        ['Frekans.', r`\omega = \frac{40}{4\times10^{-4}} = 10^5\ \text{rad/s}`],
        ['Empedans: $Y$\'nin yalnızca gerçel kısmı kalır.', r`Z = \frac{r^2+\omega^2L^2}{r} = \frac{2500}{30} \qquad = 83.3\ \Omega`],
        ['Gerilim.', r`|V| = 0.06\times83.3 = 5\ \text{V}`],
        ['Bobin akımı. $|30+j40| = 50\\ \\Omega$.', r`|I_L| = \frac{5}{50} = 100\ \text{mA}`],
      ],
      check_note: 'Kondansatörden $5\\times10^5\\times0.16\\times10^{-6} = 80$ mA geçer. Bobin akımının 60 mA\'lik kısmı aynı fazda, 80 mA\'lik kısmı geridedir: $\\sqrt{60^2+80^2} = 100$. İdeal formül 125 krad/s verirdi, bu da %25 hatalıdır.',
      check: ({ sim, C }) => { const s = sim(); let lo = 2e4, hi = 3e5; /* below resonance the coil wins: V leads */ for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (s.ac(m).v('A')[1] > 0) lo = m; else hi = m; } const a = s.ac(lo); return [lo / 1e3, C.abs(a.v('A')) / .06, C.abs(a.v('A')), C.abs(a.i('L1')) * 1e3]; } },
    { level: 2, title: 'Yük neyi değiştirir?', text: r`Bir alçak geçiren, $R_L$ yükü düşünülmeden tasarlanmış. Giriş, genliği 3 V olan bir sinüs dalgası.`,
      fig: 'V_i VAC 0,0 0,4 3 flip show="3∠0° V"\nR1 R 0,0 5,0 3k\nC1 C 5,0 5,4 10n\nW 5,0 9,0\nR_L R 9,0 9,4 6k v="V_o\u00a0"\nW 0,4 9,4\nGND 0,4\nN 5,0 A t show=""', alt: '3 voltluk kaynak, 3 kiloohm, 10 nanofarad ve kondansatörün uçlarında 6 kiloohmluk yük',
      ask: [{ q: 'Yük olmasaydı kesim frekansı kaç olurdu?', ans: 5305, unit: 'Hz' }, { q: 'Yük varken kesim frekansı kaçtır?', ans: 7958, unit: 'Hz' }, { q: 'Yeni kesim frekansında çıkış genliği (yük bağlıyken) kaçtır?', ans: 1.414, unit: 'V' }, { q: 'Düşük frekanslardaki kazancın 0.95 olması için $R_L$ en az kaç olmalıdır?', ans: 57, unit: 'kΩ' }],
      hints: ['Kondansatörün gördüğü Thévenin eşdeğeri.', 'Kesim, kazancın **düşük frekanslardaki değerinin** 0.707 katına indiği yerdir.'],
      steps: [
        ['Yük yokken.', r`f_c = \frac{1}{2\pi\times3000\times10^{-8}} \qquad = 5305\ \text{Hz}`],
        ['Yük varken: kaynak, $R_1$ ve $R_L$\'nin Thévenin eşdeğeri.', r`V_{th} = 3\times\frac69 = 2\ \text{V},\qquad R_{th} = \frac{3\times6}{9} = 2\ \text{k}\Omega`, 'V_t VAC 0,0 0,4 2 flip name=""\nR1 R 0,0 5,0 2k\nC1 C 5,0 5,4 10n v="V_o\u00a0"\nW 0,4 5,4', '2 volt ve 2 kiloohmluk Thévenin eşdeğeri'],
        ['Yeni kesim frekansı.', r`f_c = \frac{1}{2\pi\times2000\times10^{-8}} \qquad = 7958\ \text{Hz}`],
        ['Kesimde: 2 V\'un 0.707 katı.', r`|V_o| = \frac{2}{\sqrt2} = 1.41\ \text{V}`],
        ['Düşük frekans kazancı en az 0.95.', r`\frac{R_L}{3+R_L} = 0.95 \qquad \Rightarrow\; R_L = \frac{0.95\times3}{0.05} = 57\ \text{k}\Omega`],
      ],
      check_note: 'Pratikteki “yük $R$\'nin en az on katı olsun” kuralı 30 kΩ ve 0.91 kazanç verir. 0.95 için $R$\'nin 19 katı gerekir.',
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
    { level: 2, title: 'Bant geçiren tasarla', text: r`Seri RLC'li bir bant geçirenin merkez frekansı 20 kHz, bant genişliği (yarı güç frekansları arası) 1 kHz olacak. Çevredeki toplam direnç 50 Ω olacak. Bobinin direnci 10 Ω ve bu, 50 Ω'un içindedir. Gerisi çıkış direnci $R$'dir.`,
      fig: 'V_i VAC 0,0 0,4 V_i flip name=""\nL1 L 0,0 4,0 L name=""\nr1 R 4,0 8,0 10 name=""\nC1 C 8,0 12,0 C name=""\nR1 R 12,0 12,4 R name="" v="V_o\u00a0"\nW 0,4 12,4', alt: 'Seri bağlı giriş kaynağı, 10 ohmluk L bobini, C kondansatörü ve çıkış direnci R',
      ask: [{ q: 'Hangi $Q$ gerekir?', ans: 20, unit: '' }, { q: '$L$ kaçtır?', ans: 7.958, unit: 'mH' }, { q: '$C$ kaçtır?', ans: 7.958, unit: 'nF' }, { q: '20 kHz\'te kazanç kaçtır?', ans: 0.8, unit: '' }, { q: '19 kHz\'te kazanç kaçtır?', ans: 0.3504, unit: '' }],
      hints: ['$Q = f_0/B$, ikisi de aynı birimde.', 'Son şıkta $\\frac{f}{f_0}-\\frac{f_0}{f}$ kullan.'],
      steps: [
        ['Kalite katsayısı.', r`Q = \frac{20}{1} = 20`],
        ['İndüktör, toplam dirençle.', r`L = \frac{Q\,R_{total}}{\omega_0} = \frac{20\times50}{2\pi\times20\,000} \qquad = 7.96\ \text{mH}`],
        ['Kondansatör. Rezonansta onun reaktansı da 1000 Ω\'dur.', r`C = \frac{1}{\omega_0\times1000} \qquad = \frac{1}{125\,664\times1000} \qquad = 7.96\ \text{nF}`],
        ['Çıkış direnci 40 Ω\'dur.', r`|H(\omega_0)| = \frac{40}{50} = 0.8`],
        ['19 kHz\'te.', r`Q\Bigl(\frac{19}{20}-\frac{20}{19}\Bigr) \qquad = 20\times(-0.1026) \qquad = -2.053`],
        ['0.8\'lik tepe değeri buna göre küçülür.', r`|H| = \frac{0.8}{\sqrt{1+2.053^2}} = \frac{0.8}{2.283} \qquad = 0.350`],
      ],
      check_note: '19 kHz, merkeze 19.5 kHz\'teki yarı güç frekansının iki katı uzaklıktadır. Orada net reaktans yaklaşık $2R$\'dir, bu yüzden kazanç yaklaşık $0.8/\\sqrt5 = 0.36$ olur.',
      check: ({ sim, C }) => { const mk = L => sim(`V1 VAC 0,0 0,4 1
L1 L 0,0 4,0 ${L}m
r1 R 4,0 8,0 10
C1 C 8,0 12,0 ${1e12 / ((2 * PI * 2e4) ** 2 * L)}n
R1 R 12,0 12,4 40
W 0,4 12,4
GND 0,4
N 12,0 A`); const bw = s => { const g = f => C.abs(s.ac(2 * PI * f).v('A')), h = g(2e4) / Math.SQRT2, z = (a, b) => { for (let k = 0; k < 50; k++) { const m = (a + b) / 2; if (g(m) > h) a = m; else b = m; } return a; }; return z(2e4, 6e4) - z(2e4, 5e3); }; let lo = 1, hi = 40; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (bw(mk(m)) > 1000) lo = m; else hi = m; } const s = mk(lo); return [2e4 / bw(s), lo, 1e12 / ((2 * PI * 2e4) ** 2 * lo), C.abs(s.ac(2 * PI * 2e4).v('A')), C.abs(s.ac(2 * PI * 1.9e4).v('A'))]; } },
    { level: 3, title: 'Bir paraziti kesip atmak', text: r`Yararlı bir dalga ile bir parazit birlikte geliyor: $v_i = 2\cos(1000t)+2\cos(5000t)$ V. L ve C'li kolun görevi ikincisini yok etmek. Bobinin direnci 5 Ω.`,
      fig: 'V_i VAC 0,0 0,8 2 flip name="" show="v_i"\nR1 R 0,0 5,0 45\nL1 L 5,0 5,3 20m\nr1 R 5,3 5,5 5 name=""\nC1 C 5,5 5,8 2u\nW 5,0 9,0\nP 9,0 "" r\nW 0,8 9,8\nP 9,8 "" r\nT 9.8,4 "v_o"\nGND 0,8\nN 5,0 A t show=""', alt: 'Kaynak v_i, seri 45 ohm, sonra çıkışın uçlarında seri bağlı 20 milihenri, 5 ohm ve 2 mikrofaraddan oluşan bir kol',
      ask: [{ q: 'Kol en çok hangi $\\omega$\'da zayıflatır?', ans: 5000, unit: 'rad/s' }, { q: 'Parazitin çıkıştaki genliği kaçtır?', ans: 0.2, unit: 'V' }, { q: 'Yararlı dalganın çıkıştaki genliği kaçtır?', ans: 1.989, unit: 'V' }, { q: r`Parazitin çıkışta yalnızca 0.04 V olması isteniyor. Hangi $R_1$ gerekir?`, ans: 245, unit: 'Ω' }, { q: r`Bu yeni $R_1$ ile yararlı dalganın genliği kaçtır?`, ans: 1.774, unit: 'V' }],
      hints: ['Süperpozisyon: her frekans için ayrı bir hesap.', 'Rezonansta kolda yalnızca bobinin 5 Ω\'u kalır.', '1000 rad/s\'de kol neredeyse bir kondansatördür.'],
      steps: [
        ['Kolun rezonansı.', r`\omega_0 = \frac{1}{\sqrt{0.02\times2\times10^{-6}}} \qquad = 5000\ \text{rad/s}`],
        ['Demek ki parazit tam çentiğin içinde. Kolun empedansı 5 Ω.', r`|V_o| = 2\times\frac{5}{45+5} = 0.2\ \text{V}`, 'V_i VAC 0,0 0,4 2 flip name=""\nR1 R 0,0 5,0 45\nr1 R 5,0 5,4 5 v="V_o\u00a0" name=""\nW 0,4 5,4', '5000 rad/s\'de: L ve C birbirini götürür, 5 ohm kalır'],
        ['Yararlı dalga, 1000 rad/s: $\\omega L = 20\\ \\Omega$, $\\frac{1}{\\omega C} = 500\\ \\Omega$.', r`Z_{branch} = 5+j20-j500 \qquad = 5-j480\ \Omega`],
        ['Bölücü.', r`|V_o| = 2\times\frac{|5-j480|}{|50-j480|} \qquad = 2\times\frac{480.0}{482.6} \qquad = 1.989\ \text{V}`],
        ['**Yeni koşul.** 2 V\'tan 0.04 V kalması, 0.02 çarpanı demektir.', r`\frac{5}{R_1+5} = 0.02 \qquad \Rightarrow\; R_1+5 = 250 \qquad  \qquad \Rightarrow\; R_1 = 245\ \Omega`],
        ['Bu dirençle yararlı dalga.', r`|V_o| = 2\times\frac{480.0}{|250-j480|} \qquad = 2\times\frac{480.0}{541.2} \qquad = 1.774\ \text{V}`],
        ['Çentik daha derin ama aynı zamanda daha geniş: 2500 yerine $B = \\frac{250}{0.02} = 12\\,500$ rad/s. Artık yararlı dalgayı da zayıflatmaya başlar.', ''],
      ],
      check_note: 'Desibel olarak parazit birinci durumda 20 dB, ikincisinde 34 dB düşer. Derin bir çentik için daha iyi yol, direnci daha küçük bir bobindir.',
      check: ({ sim, C }) => { const mk = R => sim(`V1 VAC 0,0 0,8 2
R1 R 0,0 5,0 ${R}
L1 L 5,0 5,3 20m
r1 R 5,3 5,5 5
C1 C 5,5 5,8 2u
W 0,8 5,8
GND 0,8
N 5,0 A`), g = (R, w) => C.abs(mk(R).ac(w).v('A')); let b = [9, 0]; for (let w = 4000; w < 6000; w += 5) { const v = g(45, w); if (v < b[0]) b = [v, w]; } let lo = 45, hi = 2000; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (g(m, 5000) > .04) lo = m; else hi = m; } return [b[1], g(45, 5000), g(45, 1000), lo, g(lo, 1000)]; } },
    { level: 3, title: 'Art arda iki kat', text: r`İki RC alçak geçiren art arda bağlı. **Durum 1:** iki katta da $R = 1$ kΩ ve $C = 100$ nF. **Durum 2:** ikinci katta 10 kΩ ve 10 nF var, yani $RC$ çarpımı aynı. $x = \omega RC$ yaz.`,
      fig: 'V_i VAC 0,0 0,4 1 flip show="V_i" name=""\nR1 R 0,0 4,0 1k\nC1 C 4,0 4,4 100n\nR2 R 4,0 9,0 1k\nC2 C 9,0 9,4 100n v="V_o\u00a0"\nW 0,4 9,4\nGND 0,4\nN 4,0 A t\nN 9,0 B t', alt: 'Art arda bağlı iki RC alçak geçiren kat, aralarında A düğümü, çıkış B düğümünde',
      ask: [{ q: 'Durum 1: $x=1$ iken $|H|$ kaçtır?', ans: 0.3333, unit: '' }, { q: 'Durum 1: $x=1$ iken çıkışın fazı kaçtır?', ans: -90, unit: '°' }, { q: 'Durum 1: hangi $f$ frekansında $|H| = 0.707$ olur?', ans: 595.6, unit: 'Hz' }, { q: 'Durum 2: $x=1$ iken $|H|$ kaçtır?', ans: 0.4762, unit: '' }, { q: 'Durum 2: hangi $f$ frekansında $|H| = 0.707$ olur?', ans: 956.1, unit: 'Hz' }],
      hints: ['Çıkıştan başla. $V_o$\'yu biliniyor say ve $V_i$\'ye doğru geri git: $C_2$\'deki akım, A\'daki gerilim, $R_1$\'deki akım.', 'Durum 1 için $V_i = (1-x^2+j3x)\\,V_o$ sonucuna ulaşmalısın.', 'İki durumun da son şıkkında koşul, $x^2$ için bir denklemdir. İkinci derecedendir.'],
      steps: [
        ['**Durum 1, sondan başa.** $C_2$\'deki akım $R_2$\'den de geçer.', r`I_2 = j\omega C\,V_o`],
        ['A\'daki gerilim.', r`V_A = V_o+R\,I_2 \qquad = (1+jx)\,V_o`],
        ['$R_1$\'deki akım: $C_1$\'in akımı artı $I_2$.', r`R\,I_1 = jx\,V_A+jx\,V_o \qquad = (j2x-x^2)\,V_o`],
        ['Giriş gerilimi.', r`V_i = V_A+R\,I_1 \qquad = (1-x^2+j3x)\,V_o`],
        ['$x=1$\'de gerçel kısım yok olur.', r`H = \frac{1}{j3} = 0.333\angle{-90^\circ}`],
        ['Birbirinden ayrı iki kat $0.707^2 = 0.5$ verirdi. İkinci kat birinciyi yükler.', ''],
        ['Kesim: parantezin büyüklüğü $\\sqrt2$\'dir.', r`(1-x^2)^2+9x^2 = 2 \qquad \Rightarrow\; x^4+7x^2-1 = 0`],
        ['$x^2$\'ye göre ikinci dereceden.', r`x^2 = -3.5+\sqrt{12.25+1} \qquad = 0.1401,\qquad x = 0.3742`],
        ['Frekans. $\\frac{1}{2\\pi RC} = 1592$ Hz.', r`f = 0.3742\times1592 \qquad = 596\ \text{Hz}`],
        ['**Durum 2.** $I_2$ on kat daha küçüktür, bu yüzden üçüncü satırdaki payı yalnızca $j0.1x\\,V_o$ olur.', r`V_i = (1+jx)V_o \qquad +\,\bigl[jx(1+jx)+j0.1x\bigr]V_o \qquad = (1-x^2+j2.1x)\,V_o`],
        ['$x=1$\'de.', r`|H| = \frac{1}{2.1} = 0.476`],
        ['Kesim.', r`x^4+2.41x^2-1 = 0,\qquad x^2 = -1.205+\sqrt{1.452+1} \qquad = 0.3609`],
        ['Frekans.', r`f = 0.6008\times1592 \qquad = 956\ \text{Hz}`],
      ],
      check_note: 'Hiç yükleme olmasaydı parantez $(1+jx)^2 = 1-x^2+j2x$ olurdu. $jx$\'in önündeki çarpan yüklemeyi gösterir: 3, 2.1 ve 2. Yükleme olmasaydı kesim $x = 0.644$\'te, yani 1024 Hz\'te olurdu.',
      check: ({ sim, C }) => { const mk = (R, c) => sim({ R2: R, C2: c }), w1 = 1e4; const cut = s => { let lo = 50, hi = 5000; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (C.abs(s.ac(2 * PI * m).v('B')) > Math.SQRT1_2) lo = m; else hi = m; } return lo; }; const a = mk(1e3, 1e-7), b = mk(1e4, 1e-8), h = a.ac(w1).v('B'); return [C.abs(h), C.deg(h), cut(a), C.abs(b.ac(w1).v('B')), cut(b)]; } },
    { level: 4, title: 'Üç kat hızlı bir sinüs dalgası', text: r`Bir üreteç, $\omega_1 = 10\,000$ rad/s olan ±10 V'luk bir kare dalga veriyor. Bundan, frekansı bunun **üç katı** olan temiz bir sinüs dalgası elde etmek istiyorsun. Seri bir RLC devresi $3\omega_1$'e ayarlanıyor ve çıkış 40 Ω'luk direncin uçlarından alınıyor. Bobinin direnci 5 Ω.

Koşul: çıkışta temel bileşenin ($\omega_1$) genliği, üçüncü harmoniğin genliğinin en çok %5 kadarı olacak. Bütün şıklarda bu koşulu sağlayan en küçük $Q$'yü kullan.`,
      fig: 'V_i V 0,0 0,4 10 flip name="" show="±10 V"\nL1 L 0,0 4,0 L name=""\nr1 R 4,0 8,0 5 name=""\nC1 C 8,0 12,0 C name=""\nR1 R 12,0 12,4 40 name="" v="v_o\u00a0"\nW 0,4 12,4', alt: 'Seri bağlı artı eksi 10 voltluk kare dalga kaynağı, 5 ohmluk L bobini, C kondansatörü ve 40 ohmluk çıkış direnci',
      ask: [{ q: 'En küçük $Q$ kaçtır?', ans: 22.5, unit: '' }, { q: 'O zaman $L$ kaçtır?', ans: 33.75, unit: 'mH' }, { q: 'Üçüncü harmoniğin çıkıştaki genliği kaçtır?', ans: 3.773, unit: 'V' }, { q: 'Yalnız kondansatörün uçlarındaki üçüncü harmonik geriliminin genliği kaçtır?', ans: 95.5, unit: 'V' }, { q: r`Üretecin frekansı kayıyor ve %1 hızlanıyor. Filtre olduğu gibi kalıyor. Şimdi üçüncü harmoniğin çıkıştaki genliği kaçtır?`, ans: 3.443, unit: 'V' }],
      hints: ['Kare dalganın harmoniklerinin genlikleri: $\\frac{4V}{\\pi k}$.', 'Filtrenin kazancı $Q\\left(\\frac{\\omega}{\\omega_0}-\\frac{\\omega_0}{\\omega}\\right)$ ifadesine bağlıdır. $\\omega = \\omega_1$ ve $\\omega_0 = 3\\omega_1$ için parantez kaçtır?', 'İki çıkışın oranında tepe kazancı sadeleşir. Giriş genlikleri sadeleşmez: temel bileşen işe üç kat büyük başlar.', 'Devrenin $Q$\'sünde çevrenin toplam direnci vardır.'],
      steps: [
        ['Birinci ve üçüncü harmoniğin giriş genlikleri.', r`b_1 = \frac{40}{\pi} = 12.73\ \text{V},\qquad b_3 = \frac{40}{3\pi} = 4.244\ \text{V}`],
        ['Filtre $\\omega_0 = 3\\omega_1 = 30\\,000$ rad/s\'ye ayarlı. Temel bileşen için parantez:', r`\frac13-3 = -\frac83`],
        ['Tepe kazancına göre kazancı.', r`g_1 = \frac{1}{\sqrt{1+\frac{64}{9}Q^2}}`],
        ['Üçüncü harmonik tepe kazancını alır. Çıkışların oranı için koşul:', r`\frac{b_1}{b_3}\,g_1 = 3\,g_1\le0.05 \qquad \Rightarrow\; \sqrt{1+\tfrac{64}{9}Q^2}\ge60`],
        ['$Q$\'yü çöz.', r`Q\ge\frac38\sqrt{3600-1} = 22.5`],
        ['Beşinci harmonik bundan kötü olmamalı. Onun parantezi $\\frac53-\\frac35 = \\frac{16}{15}$\'tir ve $0.6\\,b_3$ ile başlar.', r`\frac{0.6}{\sqrt{1+(22.5\times1.067)^2}} \qquad = \frac{0.6}{24.0} \qquad = 2.5\,\%`],
        ['Temel bileşenden daha zayıf. **İndüktör**, 45 Ω\'luk toplam dirençle:', r`L = \frac{Q\,(R+r)}{\omega_0} = \frac{22.5\times45}{30\,000} \qquad = 33.75\ \text{mH}`],
        ['**Çıkış.** Rezonansta L ve C birbirini götürür. 45 ohmun 40\'ı çıkışa aittir.', r`|V_o| = 4.244\times\frac{40}{45} = 3.77\ \text{V}`, 'V_3 VAC 0,0 0,4 4.244 flip name=""\nr1 R 0,0 5,0 5 name=""\nR1 R 5,0 5,4 40 name="" v="V_o\u00a0"\nW 0,4 5,4', 'Üçüncü harmonik için devre: 4.244 volt, 5 ohm ve 40 ohm'],
        ['**Kondansatör gerilimi.** Çevreyi süren gerilimin $Q$ katı.', r`|V_C| = 22.5\times4.244 \qquad = 95.5\ \text{V}`],
        ['Üretecin ±10 V\'unun dokuz katından fazla. 50 V\'luk bir kondansatör bozulurdu.', ''],
        ['**Kayma.** Üçüncü harmonik artık $1.01\\,\\omega_0$\'dadır.', r`Q\Bigl(1.01-\frac{1}{1.01}\Bigr) \qquad = 22.5\times0.01990 \qquad = 0.448`],
        ['Tepeye göre kazanç.', r`\frac{1}{\sqrt{1+0.448^2}} = 0.913`],
        ['Yeni çıkış.', r`3.773\times0.913 = 3.44\ \text{V}`],
      ],
      check_note: '%1\'lik bir kayma genliğin neredeyse %9\'una mal olur. Yüksek $Q$\'nün bedeli budur. Bant genişliği $\\omega_0/Q = 1333$ rad/s\'dir, yani yarı güç noktası merkezden yaklaşık %2.2 uzaktadır; %1 ise rahatça bandın içindedir.',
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
