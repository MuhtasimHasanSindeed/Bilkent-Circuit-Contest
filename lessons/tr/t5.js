/* Generated from ../t5.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
const { C } = BCC, PI = Math.PI, rad = d => d * PI / 180, cosd = d => Math.cos(rad(d)), sind = d => Math.sin(rad(d));
/* explore helpers */
const rcSrc = p => `V_s VAC 0,0 0,4 10 flip show="10 cos ωt V"
R1 R 0,0 5,0 ${p.R}
C1 C 5,0 5,4 1u ic=${p.v0} v="v_C "
W 0,4 5,4
GND 0,4`;
const rcRun = p => BCC.sim(rcSrc(p), { V_s: { val: t => 10 * Math.cos(p.w * t) } }).tran({ T: .02, n: 1600, ic: true });
const rlcSrc = p => `V_s VAC 0,0 0,4 10 flip show="10∠0° V"
R1 R 0,0 4,0 ${p.R} i="I"
L1 L 4,0 8,0 ${p.L}m
C1 C 8,0 8,4 ${p.C}u
W 0,4 8,4
GND 0,4`;
/* circuits used more than once */
const twoSrc = 'V_1 VAC 0,0 0,4 20 flip\nR1 R 0,0 5,0 10\nC1 C 5,0 5,4 100u show="−j5 Ω"\nL1 L 5,0 10,0 5m show="j10 Ω"\nV_2 VAC 10,0 10,4 10 ph=90\nW 0,4 10,4\nGND 5,4\nN 5,0 A';

BCC.lesson({
  id: 't5',
  intro: 'Şebeke, radyo ve hoparlör hep sinüs dalgalarıyla çalışır. Bu derste bir sinüs dalgasının R, L ve C\'den oluşan her devrede neden sinüs dalgası kaldığını ve karmaşık sayıların, bu devrelerdeki türev hesabını DC\'den bildiğin cebire nasıl çevirdiğini öğreneceksin.',
  goals: [
    'Grafikten genliği, frekansı ve fazı okumak ve hangi dalganın ileride olduğunu söylemek',
    'Karmaşık sayılarla dik ve kutupsal biçimde hesap yapmak',
    'Sinüs dalgalarını fazöre, fazörleri sinüs dalgasına çevirmek',
    '$R$, $j\\omega L$ ve $1/(j\\omega C)$ empedanslarını çıkarmak ve kullanmak',
    'Bölücüleri, düğüm gerilimlerini, Thévenin\'i ve süperpozisyonu fazörlerle kullanmak',
    'Etkin değerleri (RMS), ortalama gücü ve güç katsayısını bulmak',
    'En büyük güç için yükü, güç katsayısını düzeltmek için kondansatörü seçmek',
  ],
  prereqs: [
    { title: 'Çember üzerinde sinüs ve kosinüs', body: [
      r`Merkezi orijinde, yarıçapı 1 olan bir çember çiz. Sağdaki $(1,0)$ noktasından başla ve merkeze giden doğru $x$ açısı kadar dönene dek çember boyunca saat yönünün tersine yürü. Durduğun yerin koordinatları şunlardır:`,
      { eq: r`(\cos x,\ \sin x)` },
      'İki fonksiyonun tanımı budur: **kosinüs ne kadar sağda, sinüs ne kadar yukarıda olduğundur**. Sol ve aşağı negatif sayılır.',
      { phasor: { items: [{ m: 0, a: 0 }, { m: 1, a: 35, name: 'sen', c: 1 }, { m: cosd(35), a: 0, from: 0, name: 'cos x', c: 2 }, { m: sind(35), a: 90, from: 2, name: 'sin x', c: 3 }], alt: 'Yarıçapı 35 derecede çizilmiş birim çember. Yatay kısmı cos x, düşey kısmı sin x.' }, cap: 'Yatay okun uzunluğu $\\cos x$, düşey okunki $\\sin x$\'tir.' },
      { h: 'Radyan' },
      r`Açıyı ölçmenin doğal yolu, yarıçapı 1 olan çember boyunca **yürüdüğün uzunluktur**. Bu sayı, açının radyan cinsinden değeridir. Tam tur, bütün çevre uzunluğudur.`,
      { eq: r`360^\circ = 2\pi\ \text{rad},\qquad 1\ \text{rad} = \frac{180^\circ}{\pi} = 57.3^\circ` },
      { table: [['Açı', '0°', '30°', '45°', '60°', '90°', '180°'], ['radyan', '0', '0.524', '0.785', '1.047', '1.571', '3.142'], ['cos', '1', '0.866', '0.707', '0.5', '0', '−1'], ['sin', '0', '0.5', '0.707', '0.866', '1', '0']] },
      { derive: [
        [r`\cos^2x+\sin^2x = 1`, 'Dik kenarları $\\cos x$ ve $\\sin x$, hipotenüsü 1 olan üçgende Pisagor.'],
        [r`\cos(-x) = \cos x,\qquad \sin(-x) = -\sin x`, 'Bu kez saat yönünde yürü. Yine aynı kadar sağdasın ama yukarıda değil, aşağıdasın.'],
        [r`\tan x = \frac{\sin x}{\cos x}`, 'Yukarı bölü sağ: merkezden sana gelen doğrunun dikliği. Hesap makinesindeki $\\tan^{-1}$ (veya arctan) tuşu diklikten açıya geri döner.'],
      ] },
      { ask: { q: 'Çemberin $(0.6,\\,0.8)$ noktasında duruyorsun. Açın kaç derece?', ans: 53.13, unit: '°', why: r`$\tan^{-1}(0.8/0.6) = 53.13^\circ$. 53.13° ve 36.87° açıları 3-4-5 üçgenine aittir. Onlarla sık sık karşılaşacaksın.` } },
    ] },
    { title: 'Açıları toplama', body: [
      r`$\cos(a+b)$ nedir? $\cos a+\cos b$ **değildir**. Bulmak için şekli döndür.`,
      { derive: [
        [r`P_b = \cos b\cdot(1,0)+\sin b\cdot(0,1)`, '$b$ açısındaki nokta: $\\cos b$ kadar sağa, $\\sin b$ kadar yukarı git.'],
        [r`(1,0)\to(\cos a,\sin a)`, 'Şimdi bütün kâğıdı $a$ açısı kadar döndür. Sağa giden ok, $a$ açısındaki ok olur.'],
        [r`(0,1)\to(-\sin a,\cos a)`, 'Yukarı giden ok, $a+90^\\circ$ açısındaki ok olur. Çeyrek tur, (sağ, yukarı) çiftini (−yukarı, sağ) yapar.'],
        [r`P_{a+b} = \cos b\,(\cos a,\sin a) \qquad +\sin b\,(-\sin a,\cos a)`, 'Dönmüş nokta, dönmüş oklardan aynı uzunluklarla oluşur. Açısı $a+b$\'dir.'],
        [r`\cos(a+b) \qquad = \cos a\cos b-\sin a\sin b`, 'Ne kadar sağda olduğunu oku.'],
        [r`\sin(a+b) \qquad = \sin a\cos b+\cos a\sin b`, 'Ne kadar yukarıda olduğunu oku.'],
      ], title: 'Toplam formülleri' },
      { h: 'Buradan çıkan üç sonuç' },
      { derive: [
        [r`\sin x = \cos(x-90^\circ)`, 'Birinci formülde $b=-90^\\circ$ yaz. Sinüs, çeyrek tur geç gelen bir kosinüstür.'],
        [r`-\cos x = \cos(x\pm180^\circ)`, 'Yarım tur işareti değiştirir.'],
        [r`\cos a\cos b \qquad = \tfrac12\bigl[\cos(a-b)+\cos(a+b)\bigr]`, 'Birinci formülü $a+b$ ve $a-b$ için yaz ve topla. Sinüs terimleri sadeleşir.'],
        [r`\cos^2x = \tfrac12\left(1+\cos2x\right)`, '$a=b=x$ ile aynısı, çünkü $\\cos0 = 1$. Güç için buna ihtiyacımız olacak.'],
      ] },
      { ask: { q: r`$5\sin(\omega t+30^\circ)$'yi $5\cos(\omega t+\varphi)$ biçiminde yaz. $\varphi$ kaç derecedir?`, ans: -60, unit: '°', why: r`90° çıkar: $30^\circ-90^\circ = -60^\circ$.` } },
    ] },
    { title: 'Bir kosinüs ve bir sinüsten tek kosinüs', body: [
      r`$A\cos x+B\sin x$ toplamı yine tek bir kosinüstür. Bunu sondan başa doğru gösteriyoruz.`,
      { derive: [
        [r`M\cos(x-\delta) \qquad = M\cos\delta\,\cos x \qquad +M\sin\delta\,\sin x`, 'Toplam formülü.'],
        [r`A = M\cos\delta,\qquad B = M\sin\delta`, 'Bu iki eşitlik sağlanırsa sonuç $A\\cos x+B\\sin x$ ile aynıdır.'],
        [r`M = \sqrt{A^2+B^2}`, 'İkisinin de karesini al ve topla. $\\cos^2\\delta+\\sin^2\\delta = 1$.'],
        [r`\tan\delta = \frac BA`, 'İkinciyi birinciye böl.'],
      ] },
      r`Örnek: $6\cos x+8\sin x = 10\cos(x-53.13^\circ)$.`,
      { trap: r`Hesap makinesi $\tan^{-1}$ için yalnızca $-90^\circ$ ile $90^\circ$ arasında bir değer verir. $A$ negatifse $(A,B)$ noktası soldadır. O zaman 180° ekle. $-6\cos x+8\sin x$ için hesap makinesi $-53.13^\circ$ der, ama açı $126.87^\circ$'dir.` },
      { ask: { q: r`$5\cos x+12\sin x$'in genliği kaçtır?`, ans: 13, unit: '', why: r`$\sqrt{25+144} = 13$. 17 değildir, çünkü ikisi aynı anda tepe yapmaz.` } },
    ] },
    { title: 'Sinüs ve kosinüsün eğimleri', body: [
      r`Çember boyunca 1 hızıyla yürü. $x$ süresi sonunda $x$ kadar yol almış olursun, yani $x$ açısındasın.`,
      { derive: [
        [r`\text{konum} = (\cos x,\ \sin x)`, 'Tanım.'],
        [r`\text{hız} = (-\sin x,\ \cos x)`, 'Çember üzerinde her zaman merkezden gelen doğruya dik hareket edersin. Bu yüzden hız oku, çeyrek tur döndürülmüş konum okudur. Uzunluğu hızın büyüklüğüdür: 1.'],
        [r`\frac{d}{dx}\cos x = -\sin x,\qquad \frac{d}{dx}\sin x = \cos x`, 'Sağa doğru hız, “sağ” koordinatının eğimidir; “yukarı” için de aynısı geçerlidir.'],
        [r`\frac{d}{dt}\cos(\omega t+\varphi) \qquad = -\omega\sin(\omega t+\varphi)`, '$\\omega$ kat hızlı dönersen her değişim hızı da $\\omega$ katına çıkar.'],
      ] },
      'Bu yalnızca radyan cinsinden açılarla çalışır. Derece kullansaydın çember boyunca hızın 1 olmazdı.',
    ] },
    { title: 'Önceki derslerden', body: [
      r`- **Kondansatör** ([5. ders](#/lesson/s5/0)): $i = C\,\frac{dv}{dt}$.
- **İndüktör** ([Bu turun 1. dersi](#/lesson/t1/0)): $v = L\,\frac{di}{dt}$.
- **Üstel** ([6. ders](#/lesson/s6/0)): $e^{kt}$'nin eğimi $k\,e^{kt}$'dir ve $e^0 = 1$'dir. Başlangıç değeri ile eğim kuralı bir eğriyi tümüyle belirler.
- **Geçici rejim** ([6. ders](#/lesson/s6/3)): dirençli bir devrede kaynak yoksa gerilimler ve akımlar söner.
- **Yöntemler** ([3. ders](#/lesson/s3/0), [4. ders](#/lesson/s4/0)): düğüm gerilimleri, süperpozisyon, Thévenin. Bunlar yalnızca Kirchhoff yasalarına ve gerilimi akımıyla orantılı olan elemanlara dayanır.`,
    ] },
  ],
  sections: [
    { title: 'Sinüs dalgası', body: [
      'Bir kolu sabit hızla çevir ve yüksekliğini hareket eden bir kâğıt şeride çiz. Bir sinüs dalgası elde edersin.',
      { iso: 'crank', alt: 'Bir kol, üzerinde iki pim olan bir çarkı çevirir. Her pim, kâğıt şeride bir sinüs dalgası çizer.', cap: 'Bir çarkın üzerinde iki pim var. Çarkı adım adım döndür: her pim kendi yüksekliğini kâğıda çizer. Sonra 2 numaralı pimi sürgüyle kaydır ve dalgasının 1 numaralı pimin dalgasına göre nasıl kaydığını izle. Bu kayma fazdır.' },
      r`Santraldeki jeneratör bunu gerçekten yapar: dönen bir mıknatıs, sinüs dalgası biçiminde bir gerilim verir. Ortak bir referans olsun diye bütün bu dalgaları **kosinüs** olarak yazıyoruz.`,
      { eq: r`v(t) = V_m\cos(\omega t+\varphi)` },
      { table: [['Simge', 'Ad', 'Birim', 'Çarkta'], ['$V_m$', 'genlik veya tepe değeri', 'V', 'pimin merkeze uzaklığı'], ['$\\omega$', 'açısal frekans', 'rad/s', 'saniyede dönülen açı'], ['$T$', 'periyot', 's', 'bir turun süresi'], ['$f$', 'frekans', 'Hz = 1/s', 'saniyedeki tur sayısı'], ['$\\varphi$', 'faz', '° veya rad', '$t=0$ anındaki açı']] },
      { derive: [
        [r`f = \frac1T`, 'Bir tur saniyenin ellide biri kadar sürerse saniyede 50 tur olur.'],
        [r`\omega = 2\pi f = \frac{2\pi}{T}`, 'Her tur $2\\pi$ radyandır. $f = 50$ Hz\'lik şebekede $\\omega = 314$ rad/s\'dir.'],
      ] },
      { h: 'Faz, ileride ve geride olma' },
      'Aynı frekanslı iki dalga birbirine göre kaymış olabilir. Tepesine **önce** ulaşan ileridedir. Öbürü geridedir.',
      { plot: { x: [0, 25], y: [-11, 11], xl: 't (ms)', yl: 'gerilim (V)', alt: 'Periyodu 20 milisaniye olan iki kosinüs dalgası. Birincisinin tepesi 0\'da, ikincisinin tepesi 2.5 milisaniyede.', series: [{ name: '$v_1 = 10\\cos\\omega t$', f: t => 10 * Math.cos(2 * PI * t / 20), c: 1 }, { name: '$v_2 = 7\\cos(\\omega t-45^\\circ)$', f: t => 7 * Math.cos(2 * PI * t / 20 - PI / 4), c: 2 }], marks: [{ x: 20, y: 10, label: 'v_1 tepesi', side: 'l' }, { x: 22.5, y: 7, label: '', side: 'r' }] }, cap: '$v_2$, $v_1$\'den 2.5 ms sonra tepe yapar. Bu, periyodun sekizde biridir; yani $v_2$ 45° geridedir.' },
      { derive: [
        [r`\omega t_p+\varphi = 0`, 'Bir kosinüs, açısı sıfır olunca tepe yapar. Bu ana $t_p$ de.'],
        [r`\varphi = -\omega t_p = -360^\circ\,\frac{t_p}{T}`, '$t=0$\'dan **sonra** gelen tepe negatif faz demektir. Grafikte: $-360^\\circ\\times2.5/20 = -45^\\circ$.'],
        [r`\Delta\varphi = 360^\circ\,\frac{\Delta t}{T}`, 'Aynı kural, iki tepe arasındaki süreyi iki dalga arasındaki açıya çevirir.'],
      ], title: 'Grafikten açıya' },
      { trap: r`İki fazı karşılaştırmadan önce iki dalgayı da pozitif genlikli kosinüs olarak yaz. $\sin$, $-90^\circ$ ile $\cos$ olur; eksi işareti $\pm180^\circ$ olur. Karşılaştırma ancak ikisinin frekansı aynıysa anlamlıdır.` },
      { trap: r`$\cos(1000t+30^\circ)$ ifadesinde birinci kısım **radyan**, ikinci kısım derecedir. Sayı bulmak için birini çevir. $t=1$ ms anında açı $1\ \text{rad}+30^\circ = 57.3^\circ+30^\circ = 87.3^\circ$'dir.` },
      { ask: { q: r`$v = 4\cos(\omega t+20^\circ)$ ve $i = 3\sin(\omega t+50^\circ)$. Hangisi ileride ve ne kadar?`, options: ['$i$ 30° ileride', '$v$ 60° ileride', '$i$ 60° ileride', '$v$ 30° ileride'], answer: 1, why: r`$3\sin(\omega t+50^\circ) = 3\cos(\omega t-40^\circ)$. $-40^\circ$'den $+20^\circ$'ye 60° vardır ve $v$'nin fazı daha büyüktür.`, wrong: ['Bir sinüsü bir kosinüsle karşılaştırdın. Önce sinüsü kosinüse çevir.', '', 'Büyüklük doğru. Fazı büyük olan ileridedir.', 'Önce sinüsü kosinüse çevir: 90° çıkar.'] } },
    ] },
    { title: 'Sinüs girer, sinüs çıkar', body: [
      r`Bir sinüs kaynağını bir dirence ve bir kondansatöre bağla. $v_C$ ne yapar?`,
      { fig: 'V_s VAC 0,0 0,4 V_s flip show="V_m cos ωt" name=""\nR1 R 0,0 5,0 R name="" i="i"\nC1 C 5,0 5,4 C name="" v="v\u00a0"\nW 0,4 5,4', alt: 'V_m cos omega t sinüs kaynağı, R direnci ve gerilimi v olan C kondansatörü seri' },
      { derive: [
        [r`V_m\cos\omega t = R\,i+v`, 'Çevrede KGY.'],
        [r`V_m\cos\omega t = RC\,\frac{dv}{dt}+v`, 'Çünkü $i = C\\,\\frac{dv}{dt}$.'],
      ], title: 'Denklem' },
      r`Öyle bir $v$ eğrisi gerekiyor ki kendisi ile eğiminin $RC$ katının toplamı bir kosinüs olsun. Sinüsün eğimi kosinüs, kosinüsün eğimi (eksi) sinüstür ve $\omega$ hep aynı kalır. Demek ki ikisinin karışımı işe yarayabilir. Başka frekanslı hiçbir şey yaramaz.`,
      { derive: [
        [r`v = A\cos\omega t+B\sin\omega t`, 'Denememiz. $A$ ve $B$ bilinmeyen sayılar.'],
        [r`\frac{dv}{dt} = -\omega A\sin\omega t+\omega B\cos\omega t`, 'Eğimi.'],
        [r`V_m\cos\omega t \qquad = (xB+A)\cos\omega t \qquad +\,(B-xA)\sin\omega t`, 'İkisini de yerine koy ve düzenle. $\\omega RC$ yerine $x$ yazıyoruz.'],
        [r`xB+A = V_m,\qquad B-xA = 0`, 'Bu, her an sağlanmalıdır. $t=0$\'da sinüs 0\'dır, bu birinci denklemi verir. Çeyrek periyot sonra kosinüs 0\'dır, bu ikinciyi verir.'],
        [r`B = xA,\qquad A = \frac{V_m}{1+x^2}`, 'Çöz.'],
        [r`v = \frac{V_m}{\sqrt{1+x^2}}\,\cos\left(\omega t-\delta\right)`, 'Tek kosinüste birleştir: $\\sqrt{A^2+B^2} = A\\sqrt{1+x^2}$.'],
        [r`\tan\delta = \frac BA = x = \omega RC`, 'Kondansatör gerilimi kaynaktan geridedir.'],
      ], title: 'Kosinüs ve sinüs karışımını dene' },
      r`Sayılarla: $V_m = 10$ V, $R = 750\ \Omega$, $C = 1\ \mu$F, $\omega = 1000$ rad/s. O zaman $x = 0.75$, $A = 6.4$ V, $B = 4.8$ V ve $v = 8\cos(\omega t-36.87^\circ)$ V olur.`,
      { h: 'Ama kondansatör herhangi bir gerilimden başlayabilir' },
      r`Denememizin $t=0$'da verdiği değer gerçek değer olmayabilir. $v_{real}$ gerçek gerilim, $d = v_{real}-v$ de aradaki fark olsun.`,
      { derive: [
        [r`RC\,\frac{dd}{dt}+d \qquad = V_m\cos\omega t-V_m\cos\omega t \qquad = 0`, 'İkisi de aynı denkleme uyar. Birini öbüründen çıkar. Kaynak sadeleşir.'],
        [r`d(t) = d(0)\,e^{-t/RC}`, '6. dersteki boşalma yasası. Fark birkaç zaman sabitinde söner.'],
      ] },
      { key: 'Dirençli bir devrede, başlangıç ne olursa olsun, birkaç zaman sabitinden sonra **her gerilim ve her akım, kaynağın frekansında bir sinüs dalgasıdır**. Yerden yere yalnızca genlik ve faz değişir. Buna **sinüzoidal kalıcı durum** veya AC kalıcı durum denir.' },
      { explore: { title: 'Başlangıç unutulur', text: 'Çözücü, gerçek devreyi $t=0$\'dan başlayarak hesaplıyor. Kesikli eğri, formülümüzün verdiği saf sinüs dalgasıdır.', params: [{ k: 'v0', label: '$t=0$\'da kondansatör gerilimi', min: -10, max: 10, step: 1, val: -10, unit: 'V' }, { k: 'w', label: 'Açısal frekans $\\omega$', min: 400, max: 3000, step: 100, val: 1000, unit: 'rad/s' }, { k: 'R', label: 'Direnç', min: 250, max: 4000, step: 250, val: 2000, unit: 'Ω' }], live: false, circuit: rcSrc, alt: 'Sinüs kaynağı, direnç ve 1 mikrofaradlık kondansatör',
        read: p => { const x = p.w * p.R * 1e-6; return [['$\\omega RC$', x.toFixed(2)], ['Zaman sabiti', p.R * 1e-6, 's'], ['$v_C$\'nin genliği', 10 / Math.hypot(1, x), 'V'], ['Gecikme', (Math.atan(x) * 180 / PI).toFixed(1) + '°']]; },
        plot: p => { const s = rcRun(p), x = p.w * p.R * 1e-6; return { x: [0, 20], y: [-11, 11], xl: 't (ms)', yl: 'gerilim (V)', alt: 'Kaynak gerilimi, gerçek kondansatör gerilimi ve kalıcı durumdaki sinüs dalgası', series: [{ name: 'kaynak', f: t => 10 * Math.cos(p.w * t * 1e-3), c: 4 }, { name: 'gerçek $v_C$', pts: s.t.map((t, k) => [t * 1e3, s.frames[k].vd('C1')]), c: 1 }, { name: 'saf sinüs dalgası', f: t => 10 / Math.hypot(1, x) * Math.cos(p.w * t * 1e-3 - Math.atan(x)), c: 2, dash: 1 }] }; },
        note: p => p.w * p.R * 1e-6 > 3 ? 'Kaynak bu kondansatör için çok hızlı değişiyor. Üzerindeki dalga küçük ve neredeyse 90° geride.' : 'İki eğri birkaç zaman sabitinden sonra birleşir. Frekansı artırırsan kondansatördeki dalga küçülür ve gecikir.' } },
      r`Yöntem işe yarıyor ama harcanan emeğe bak: tek bir gerilim için iki bilinmeyen. Böyle üç elemanlı bir devre sayfalar tutardı. Daha kısa bir yol istiyoruz ve karmaşık sayılar bize bunu veriyor.`,
      { ask: { q: r`$V_m = 20$ V, $R = 4$ kΩ, $C = 0.5$ µF, $\omega = 500$ rad/s. Kalıcı durumda $v_C$'nin genliği kaçtır?`, ans: 14.14, unit: 'V', why: r`$\omega RC = 1$, yani genlik $20/\sqrt2 = 14.14$ V ve gecikme 45°'dir.` } },
    ] },
    { title: 'Sıfırdan karmaşık sayılar', body: [
      r`Bir sinüs dalgası için **iki** sayı gerekir: genlik ve faz. O hâlde iki kısmı olan ama bildiğimiz cebire yine uyan bir sayı türü istiyoruz.`,
      r`Bildiğimiz hiçbir sayının karesi $-1$ değildir. Karesi bu olan yeni bir sayı tanımlıyor ve ona $j$ diyoruz. (Matematikte adı $i$'dir. Devrelerde $i$ zaten kullanılıyor.)`,
      { eq: r`j^2 = -1` },
      r`**Karmaşık sayı**, $a$ ve $b$ bildiğimiz sayılar olmak üzere $z = a+jb$'dir. $a$ **gerçel kısım**, $b$ **sanal kısımdır**. $b$'nin kendisinin bildiğimiz bir sayı olduğuna dikkat et. Adı talihsizdir: ortada hayalî bir şey yoktur.`,
      { h: 'Aritmetik: bildiğimiz cebir artı bir kural' },
      { derive: [
        [r`(3+j4)+(1-j2) = 4+j2`, 'Gerçel kısımları ve sanal kısımları topla.'],
        [r`(3+j4)(1-j2) \qquad = 3-j6+j4-j^2\,8`, 'Parantezleri her zamanki gibi aç.'],
        [r`= 3+8-j2 = 11-j2`, '$j^2$ yerine $-1$ yaz, yani $-j^2\\,8 = +8$.'],
        [r`\frac1j = \frac{j}{j\cdot j} = -j`, 'Payı ve paydayı $j$ ile çarp. Bunu sürekli kullanacaksın.'],
      ] },
      { h: 'Bölme' },
      r`Sanal kısmın işaretini değiştirirsen $z^* = a-jb$ **eşleniğini** elde edersin. Bir sayının eşleniğiyle çarpımında $j$ kalmaz:`,
      { derive: [
        [r`(a+jb)(a-jb) = a^2-j^2b^2 \qquad = a^2+b^2`, 'Karışık terimler sadeleşir.'],
        [r`\frac{10}{3+j4} = \frac{10\,(3-j4)}{(3+j4)(3-j4)}`, 'Bölmek için payı ve paydayı paydanın eşleniğiyle çarp.'],
        [r`= \frac{30-j40}{25} = 1.2-j1.6`, 'Payda artık bildiğimiz bir sayıdır.'],
      ] },
      { h: 'Düzlem' },
      r`İki kısım bir nokta olarak çizilebilir: $a$ sağa, $b$ yukarı. Orijinden o noktaya bir ok çiz. İki sayıyı toplamak, okları uç uca eklemek demektir.`,
      { phasor: { items: [{ m: 5, a: 53.13, name: '3+j4', c: 1 }, { m: Math.hypot(1, 2), a: -63.43, from: 0, name: '1−j2', c: 2 }, { m: Math.hypot(4, 2), a: 26.57, name: '4+j2', c: 3 }], alt: '3 artı j4 oku, onun ucundan 1 eksi j2 oku ve toplamları olan 4 artı j2' }, cap: 'Uç uca: $(3+j4)+(1-j2) = 4+j2$.' },
      { derive: [
        [r`|z| = \sqrt{a^2+b^2}`, 'Okun uzunluğuna **büyüklük** denir. Pisagor.'],
        [r`|z|^2 = z\,z^*`, 'Bölmede karşımıza çıkan sayının aynısı.'],
        [r`\text{açı: } \tan\theta = \frac ba`, 'Açı, gerçel eksenden başlayarak saat yönünün tersine ölçülür. Düzlemin sol yarısında hesap makinesinin verdiği değere 180° ekle.'],
      ], title: 'Uzunluk ve açı' },
      { trap: r`Bir toplamın büyüklüğü, büyüklüklerin toplamı **değildir**. $|3+j4| = 5$'tir, 7 değil. AC devrelerinde bu, bir çevredeki voltmetre değerlerinin öylece toplanamayacağı anlamına gelir.` },
      { ask: { q: r`$\dfrac{50}{4-j3}$ sayısının gerçel kısmı kaçtır?`, ans: 8, unit: '', why: r`$\dfrac{50(4+j3)}{16+9} = 8+j6$.` } },
      { ask: { q: r`$-3+j3$'ün açısı kaçtır?`, ans: 135, unit: '°', why: r`Nokta sol üstte. Hesap makinesi $-45^\circ$ der; 180° ekle.` } },
    ] },
    { title: 'Kutupsal biçim ve Euler formülü', body: [
      r`Bir ok, $r$ uzunluğu ve $\theta$ açısıyla da verilebilir. Gerçel kısmı $r\cos\theta$, sanal kısmı $r\sin\theta$'dır.`,
      { eq: r`z = r\,(\cos\theta+j\sin\theta) = r\angle\theta` },
      r`$r\angle\theta$ kısa yazımı “$\theta$ açısında $r$” diye okunur ve **kutupsal biçim** olarak adlandırılır.`,
      { h: 'Çarpma döndürür ve uzatır' },
      { derive: [
        [r`(\cos a+j\sin a)(\cos b+j\sin b)`, 'Uzunluğu 1 olan iki ok.'],
        [r`\text{gerçel: }\cos a\cos b-\sin a\sin b`, 'Parantezleri aç. Eksi işareti $j^2=-1$\'den gelir.'],
        [r`\text{sanal: }\sin a\cos b+\cos a\sin b`, '$j$, iki karışık terimdedir.'],
        [r`= \cos(a+b)+j\sin(a+b)`, 'Bunlar iki toplam formülüdür. **Açılar toplanır.**'],
        [r`r_1\angle a\,\cdot\,r_2\angle b = r_1r_2\,\angle(a+b)`, 'Uzunluklar bildiğimiz çarpanlardır ve çarpılır.'],
        [r`\frac{r_1\angle a}{r_2\angle b} = \frac{r_1}{r_2}\,\angle(a-b)`, 'Bölme, çarpmayı geri alır.'],
      ], title: 'Açılar neden toplanır?' },
      r`Demek ki $r\angle\theta$ ile çarpmak şudur: **$r$ kat uzat ve $\theta$ kadar döndür**. Özel olarak $j = 1\angle90^\circ$'dir. $j$ ile çarpmak sola doğru çeyrek turdur. İki çeyrek tur yarım tur eder, bu da $j^2=-1$ demektir. Tuhaf görünen kuralın düz geometri olduğu ortaya çıkar.`,
      { explore: { title: 'İki karmaşık sayıyı çarp', text: 'Birinci sayı $2\\angle30^\\circ$ olarak sabit. İkincisini seç ve çarpımı izle.', params: [{ k: 'm', label: 'İkinci sayının uzunluğu', min: 0.5, max: 2, step: 0.1, val: 1.5 }, { k: 'a', label: 'İkinci sayının açısı (°)', min: -180, max: 180, step: 5, val: 60 }],
        read: p => { const z = C.mul(C.polar(2, 30), C.polar(p.m, p.a)); return [['Çarpım, kutupsal', `${+(2 * p.m).toFixed(2)}∠${C.deg(z).toFixed(0).replace('-', '−')}°`], ['Çarpım, dik', BCC.cshow([+z[0].toFixed(2), +z[1].toFixed(2)])]]; },
        phasor: p => ({ max: 4, items: [{ m: 2, a: 30, name: 'z', c: 1 }, { m: p.m, a: p.a, name: 'w', c: 2 }, { m: 2 * p.m, a: 30 + p.a, name: 'zw', c: 3 }] }),
        note: p => p.a === 90 ? 'Çeyrek tur. Uzunluk 1 olsaydı bu, $j$ ile çarpma olurdu.' : p.a === 0 ? 'Açı sıfır: yalnızca uzatma var, dönme yok. Bu, bildiğimiz pozitif bir çarpandır.' : `$z$ oku ${p.a}° döndürüldü ve ${p.m} kat uzatıldı.` } },
      { h: 'Hangi biçim ne zaman?' },
      { table: [['Yapmak istediğin', 'Kullan', 'Çünkü'], ['toplama veya çıkarma', '$a+jb$', 'kısımlar ayrı ayrı toplanır'], ['çarpma veya bölme', '$r\\angle\\theta$', 'uzunluklar çarpılır, açılar toplanır']] },
      { h: 'Euler formülü' },
      r`Bu sayılar **çarpılınca** açıları **toplanır**. Böyle davranan başka bir şey daha biliyoruz: $e^a\cdot e^b = e^{a+b}$. Bu bir rastlantı mı? Eğime bak.`,
      { derive: [
        [r`g(x) = \cos x+j\sin x`, '$x$ açısında, uzunluğu 1 olan ok; $x$ radyan cinsinden.'],
        [r`\frac{dg}{dx} = -\sin x+j\cos x`, 'Her kısmın eğimi.'],
        [r`= j\,(\cos x+j\sin x) = j\,g(x)`, 'Kontrol et: $j\\cdot j\\sin x = -\\sin x$. Eğim, değerin $j$ katıdır.'],
        [r`g(0) = 1`, 'Başlangıç değeri.'],
        [r`g(x) = e^{jx}`, 'Başlangıç değeri 1, eğimi kendi değerinin $k$ katı olan fonksiyon $e^{kx}$\'tir (6. ders). Burada $k=j$. $e^{jx}$\'in anlamını böyle tanımlıyoruz. Açı kuralının da gösterdiği gibi, üslerle ilgili bütün kurallar geçerli kalır.'],
      ], title: 'Formül nereden geliyor?' },
      { key: r`$e^{jx} = \cos x+j\sin x$

$e^{jx}$, $x$ açısında, uzunluğu 1 olan bir oktur. Yani $r\angle\theta$ ile $r\,e^{j\theta}$ aynı sayıdır.` },
      r`Eğim kullanmadan sayısal bir kontrol: bildiğimiz üslerde olduğu gibi, büyük $n$ için $e^{jx}$ yaklaşık $\left(1+\frac{jx}{n}\right)^n$ olmalıdır. Her $1+\frac{jx}{n}$ çarpanı, küçük $\frac xn$ açısında, uzunluğu neredeyse 1 olan bir oktur. Bunlardan $n$ tanesini çarp: açıların toplamı $x$ olur. Bu da $x$ açısındaki oktur.`,
      { ask: { q: r`$\left(2\angle40^\circ\right)\cdot\left(3\angle{-100^\circ}\right) = 6\angle\theta$. $\theta$ kaçtır?`, ans: -60, unit: '°', why: r`$40^\circ-100^\circ = -60^\circ$.` } },
      { ask: { q: r`$10\,e^{j\,30^\circ}$ sayısının sanal kısmı kaçtır?`, ans: 5, unit: '', why: r`$10\sin30^\circ = 5$.` } },
    ] },
    { title: 'Fazörler', body: [
      r`$V_m\,e^{j(\omega t+\varphi)}$ okunu al. Zaman ilerledikçe $\omega$ açısal hızıyla döner. Gerçel kısmı $V_m\cos(\omega t+\varphi)$'dir. Bizim dalgamız budur: **dönen bir okun gerçel eksendeki gölgesi**.`,
      { video: 'phasor' },
      { derive: [
        [r`v(t) = \operatorname{Re}\left\{V_m\,e^{j(\omega t+\varphi)}\right\}`, 'Re, “gerçel kısmı” demektir.'],
        [r`= \operatorname{Re}\left\{V_m\,e^{j\varphi}\;e^{j\omega t}\right\}`, 'Üs kuralı. Dönme artık ayrı bir çarpanda.'],
        [r`V = V_m\,e^{j\varphi} = V_m\angle\varphi`, 'Geri kalan, sabit bir karmaşık sayıdır. Genliği ve fazı, yani dalgadan dalgaya değişen her şeyi içerir. Bu, $v(t)$\'nin **fazörüdür**.'],
      ], title: 'Dönmeyi ayırmak' },
      { key: r`$v(t) = V_m\cos(\omega t+\varphi)\quad\longleftrightarrow\quad V = V_m\angle\varphi$

Büyük harf: fazör, zaman içermeyen bir karmaşık sayı. Küçük harf: zamandaki dalga. Bu kursta fazörün uzunluğu **tepe** değeridir ve referans kosinüstür.` },
      { h: 'Fazörlerle neden hesap yapabiliriz?' },
      { derive: [
        [r`v_1+v_2 = \operatorname{Re}\{(V_1+V_2)\,e^{j\omega t}\}`, 'Bir toplamın gerçel kısmı, gerçel kısımların toplamıdır. İkisinin $\\omega$\'sı aynıysa **dalgalar, fazörleri gibi toplanır**.'],
        [r`k\,v = \operatorname{Re}\{k\,V\,e^{j\omega t}\}`, 'Bildiğimiz bir sayı olan $k$ çarpanı için de aynısı geçerlidir.'],
        [r`\text{aynı dalga} \Rightarrow \text{aynı fazör}`, '$t=0$\'da eşit dalgaların $V$\'lerinin gerçel kısımları eşittir. Çeyrek tur sonra gölge, eksi sanal kısımdır; demek ki bunlar da eşittir.'],
      ] },
      { example: 'iki dalgayı toplamak', text: r`$v = 6\cos(\omega t)+8\cos(\omega t+90^\circ)-3\sin(\omega t)$ için tek bir kosinüs bul.`, steps: [
        ['Her terimi kosinüs olarak yaz ve fazörleri oku. $-3\\sin\\omega t = 3\\cos(\\omega t+90^\\circ)$, çünkü $\\sin$ $-90^\\circ$, eksi işareti $+180^\\circ$ verir.', r`V = 6\angle0^\circ+8\angle90^\circ+3\angle90^\circ`],
        ['Dik biçimde topla.', r`V = 6+j8+j3 = 6+j11`],
        ['Sonucu kutupsal biçime çevir.', r`|V| = \sqrt{36+121} = 12.53,\qquad \varphi = \tan^{-1}\frac{11}{6} = 61.4^\circ`],
        ['Zamana geri dön.', r`v = 12.53\cos(\omega t+61.4^\circ)`],
      ] },
      { h: 'Eğim bir çarpan olur' },
      { derive: [
        [r`v = \operatorname{Re}\{V\,e^{j\omega t}\}`, 'Bu $\\omega$ ile herhangi bir dalga.'],
        [r`\frac{dv}{dt} = \operatorname{Re}\{V\,j\omega\,e^{j\omega t}\}`, '$e^{kt}$\'nin eğimi $k\\,e^{kt}$\'dir, burada $k = j\\omega$. $V$ zamana bağlı değildir.'],
        [r`\frac{dv}{dt}\quad\longleftrightarrow\quad j\omega\,V`, '$e^{j\\omega t}$\'nin önünde duran şey yeni fazördür.'],
      ], title: 'Kilit adım' },
      r`Bildiklerinle kontrol et: $j\omega V$, $\omega$ kat uzatılmış ve $+90^\circ$ döndürülmüş oktur. Bu da $\omega V_m\cos(\omega t+\varphi+90^\circ) = -\omega V_m\sin(\omega t+\varphi)$ eder, yani doğru eğim.`,
      { h: 'Yeniden RC devresi, üç satırda' },
      { derive: [
        [r`V_m\cos\omega t = RC\,\frac{dv}{dt}+v`, '2. bölümdeki denklem.'],
        [r`V_m = j\omega RC\,V+V`, 'Her terimi çevir.'],
        [r`V = \frac{V_m}{1+j\omega RC}`, 'Çöz. $V_m=10$ ve $\\omega RC=0.75$ ile: $V = \\frac{10}{1.25\\angle36.87^\\circ} = 8\\angle{-36.87^\\circ}$. Öncekiyle aynı sonuç.'],
      ] },
      { trap: r`Asla $v(t) = 8\angle{-36.87^\circ}$ yazma. Sol taraf zamanla değişir, sağ taraf değişmez. Fazör, dalganın değeri değil, betimidir. Ayrıca farklı $\omega$'lı fazörler asla toplanmaz.` },
      { ask: { q: r`$v = 5\cos(200t+10^\circ)$ V. $\frac{dv}{dt}$'nin genliği kaçtır?`, ans: 1000, unit: 'V/s', why: r`$|j\omega V| = 200\times5 = 1000$ V/s, fazı 100°.` } },
    ] },
    { title: 'Empedans', body: [
      r`Şimdi R, L ve C yasalarını çevir. Her birinde $i$ oku, $v$'nin + ucundan girer (pasif işaret kuralı).`,
      { fig: 'R1 R 0,0 0,4 R name="" v="V" i="I"\nL1 L 6,0 6,4 L name="" v="V" i="I"\nC1 C 12,0 12,4 C name="" v="V" i="I"', alt: 'Bir direnç, bir indüktör ve bir kondansatör; her birinde artısı üstte V gerilimi ve üstten giren I akımı' },
      { derive: [
        [r`v = R\,i\;\Rightarrow\;V = R\,I`, 'Direnç. Yalın bir çarpan: gerilim ve akım aynı fazdadır.'],
        [r`v = L\,\frac{di}{dt}\;\Rightarrow\;V = j\omega L\,I`, 'İndüktör. Eğim $j\\omega$ oldu. $j$, gerilimi akımın 90° ilerisine döndürür.'],
        [r`i = C\,\frac{dv}{dt}\;\Rightarrow\;I = j\omega C\,V`, 'Kondansatör. Burada akım gerilimden 90° ileridedir.'],
        [r`V = \frac{1}{j\omega C}\,I = -\frac{j}{\omega C}\,I`, '$V$ için çözülmüş hâli, $\\frac1j=-j$ ile.'],
      ], title: 'Üç eleman, tek tür yasa' },
      r`Üçü de artık Ohm yasası biçimindedir: $V = Z\,I$. $Z$ çarpanına **empedans** denir, birimi ohm'dur.`,
      { table: [['Eleman', '$Z$', 'Faz', 'çok düşük $\\omega$', 'çok yüksek $\\omega$'], ['R', '$R$', '$V$ ve $I$ aynı fazda', '$R$', '$R$'], ['L', '$j\\omega L$', '$I$, $V$\'den 90° geride', 'kısa devre', 'açık devre'], ['C', '$\\dfrac{1}{j\\omega C}$', '$I$, $V$\'den 90° ileride', 'açık devre', 'kısa devre']] },
      r`Düşük $\omega$ sütunu, DC'den bildiklerinle uyuşur. Yüksek $\omega$ için: indüktör akımın hızlı değişimlerine karşı koyar, kondansatör hızlı değişimleri geçirir.`,
      { video: 'impedance' },
      { h: 'Fazörler için Kirchhoff yasaları' },
      { derive: [
        [r`v_1+v_2+v_3 = 0 \qquad \Rightarrow\;V_1+V_2+V_3 = 0`, 'Dalgalar, fazörleri gibi toplanır. Dalgaların toplamı her an sıfırsa fazörlerin toplamı da sıfırdır. Bir düğümdeki akımlar için de aynısı geçerlidir.'],
        [r`V = Z_1I+Z_2I = (Z_1+Z_2)\,I`, 'Seri elemanlardan aynı akım geçer. Seri empedanslar toplanır.'],
      ] },
      { key: r`Kirchhoff yasaları geçerlidir ve her eleman $V = ZI$'ya uyar. Demek ki **DC dirençli devreler için bildiğin her yöntem AC için de çalışır**; yalnızca bildiğimiz sayıların yerini karmaşık sayılar alır.` },
      { h: 'Direnç ve reaktans' },
      r`Genel olarak $Z = R+jX$'tir. Gerçel kısım $R$ dirençtir. Sanal kısım $X$'e **reaktans** denir. $X>0$ ise indüktif, $X<0$ ise kapasitif denir. $|Z|$ genliklerin oranıdır; $Z$'nin açısı da gerilimin akımdan ne kadar ileride olduğunu gösterir.`,
      { example: 'seri R, L ve C', text: 'Kalıcı durumdaki akımı ve bütün gerilimleri bul.', fig2: 'V_s VAC 0,0 0,4 100 flip show="100 cos(1000t) V"\nR1 R 0,0 4,0 30 i="i"\nL1 L 4,0 8,0 60m\nC1 C 8,0 8,4 50u\nW 0,4 8,4', alt: 'Seri 100 cos 1000 t voltluk kaynak, 30 ohm, 60 milihenry ve 50 mikrofarad', steps: [
        ['Çevir. $\\omega L = 1000\\times0.06 = 60$ ve $\\frac{1}{\\omega C} = \\frac{1}{1000\\times50\\times10^{-6}} = 20$.', r`Z_L = j60\ \Omega,\qquad Z_C = -j20\ \Omega`, 'V_s VAC 0,0 0,4 100 flip\nR1 R 0,0 4,0 30 i="I"\nL1 L 4,0 8,0 60m show="j60 Ω"\nC1 C 8,0 8,4 50u show="−j20 Ω"\nW 0,4 8,4', 'Aynı devre, empedanslarla'],
        ['Empedansları topla.', r`Z = 30+j60-j20 = 30+j40 \qquad = 50\angle53.13^\circ\ \Omega`],
        ['Ohm yasası.', r`I = \frac{100\angle0^\circ}{50\angle53.13^\circ} = 2\angle{-53.13^\circ}\ \text{A}`],
        ['Her elemanın gerilimi: $I$\'yı empedansıyla çarp.', r`V_R = 60\angle{-53.13^\circ}\ \text{V}`],
        ['$j$ çarpanı 90° ekler.', r`V_L = 60\angle90^\circ\cdot2\angle{-53.13^\circ} \qquad = 120\angle36.87^\circ\ \text{V}`],
        ['$-j$ çarpanı 90° çıkarır.', r`V_C = 20\angle{-90^\circ}\cdot2\angle{-53.13^\circ} \qquad = 40\angle{-143.13^\circ}\ \text{V}`],
        ['Zamana dönüş.', r`i = 2\cos(1000t-53.13^\circ)\ \text{A}`],
      ] },
      { h: 'Fazör diyagramı' },
      'Seri devrede akım ortaktır, bu yüzden $I$\'yı gerçel eksene koy. O zaman $V_R$ sağa, $V_L$ yukarı, $V_C$ aşağı bakar. Onları uç uca ekle. Toplamları $V_s$\'dir.',
      { phasor: { items: [{ m: 0, a: 0 }, { m: 60, a: 0, from: 0, name: 'V_R', c: 1 }, { m: 120, a: 90, from: 1, name: 'V_L', c: 2 }, { m: 40, a: -90, from: 2, name: 'V_C', c: 3 }, { m: 100, a: 53.13, from: 0, name: 'V_s', c: 4 }], max: 135, alt: 'Sağa 60 voltluk V_R, yukarı 120 voltluk V_L, geri aşağı 40 voltluk V_C ve orijinden son uca 100 voltluk V_s' }, cap: 'Akım sağa bakar. Son uç $60+j80$\'dedir, uzunluğu 100\'dür. $V_C$, $V_L$\'nin üzerine düşer, çünkü ikisi ters yönlere bakar.' },
      { trap: r`Genlikler 60, 120 ve 40 V, kaynak ise 100 V. Toplamları 100 etmez, hatta $V_L$ kaynaktan bile büyüktür. Yanlış bir şey yok: üç dalga farklı anlarda tepe yapar. Yalnızca oklar toplanır. Bununla ilgili daha fazlası [6. derste](#/lesson/t6/1).` },
      { explore: { title: 'Herhangi bir frekansta seri devre', text: 'Oklar, akım sağa bakacak şekilde çizildi.', params: [{ k: 'w', label: 'Açısal frekans $\\omega$', min: 200, max: 3000, step: 50, val: 1000, unit: 'rad/s' }, { k: 'R', label: 'Direnç', min: 10, max: 100, step: 5, val: 40, unit: 'Ω' }, { k: 'L', label: 'İndüktans', min: 10, max: 100, step: 5, val: 60, unit: 'mH' }, { k: 'C', label: 'Sığa', min: 5, max: 50, step: 5, val: 20, unit: 'µF' }], live: false, circuit: rlcSrc, alt: 'R, L ve C ile seri 10 voltluk kaynak',
        read: (p, s) => { const i = s.ac(p.w).i('R1'), z = C.div([10, 0], i); return [['$Z$', BCC.cshow([+z[0].toFixed(1), +z[1].toFixed(1)]) + ' Ω'], ['$I$\'nın genliği', C.abs(i), 'A'], ['$I$\'nın fazı', C.deg(i).toFixed(1).replace('-', '−') + '°'], ['$V_L$\'nin genliği', C.abs(i) * p.w * p.L * 1e-3, 'V'], ['$V_C$\'nin genliği', C.abs(i) / (p.w * p.C * 1e-6), 'V']]; },
        phasor: (p, s) => { const i = C.abs(s.ac(p.w).i('R1')), xl = p.w * p.L * 1e-3, xc = 1e6 / (p.w * p.C); return { items: [{ m: 0, a: 0 }, { m: i * p.R, a: 0, from: 0, name: 'V_R', c: 1 }, { m: i * xl, a: 90, from: 1, name: 'V_L', c: 2 }, { m: i * xc, a: -90, from: 2, name: 'V_C', c: 3 }, { m: 10, a: C.deg([p.R, xl - xc]), name: 'V_s', c: 4 }] }; },
        note: p => { const x = p.w * p.L * 1e-3 - 1e6 / (p.w * p.C); return Math.abs(x) < .15 * p.R ? 'Burada $V_L$ ve $V_C$ birbirini neredeyse götürür. Akım en büyük değerine yakındır ve kaynakla aynı fazdadır.' : x > 0 ? 'İndüktör baskın: $X>0$ ve akım kaynaktan geridedir.' : 'Kondansatör baskın: $X<0$ ve akım kaynaktan ileridedir.'; } } },
      { ask: { q: r`5 µF'lık bir kondansatörün $\omega = 2000$ rad/s'deki reaktansı, işaretiyle birlikte kaçtır?`, ans: -100, unit: 'Ω', why: r`$-\dfrac{1}{2000\times5\times10^{-6}} = -100\ \Omega$.` } },
    ] },
    { title: 'Seri, paralel, bölücüler', body: [
      '2. dersteki kurallar KAY, KGY ve $V=RI$\'dan çıkarılmıştı. Aynı çıkarımlar şimdi $Z$ ile aynı kuralları verir.',
      { derive: [
        [r`Z = Z_1+Z_2`, 'Seri.'],
        [r`I = \frac{V}{Z_1}+\frac{V}{Z_2}\;\Rightarrow\;\frac1Z = \frac1{Z_1}+\frac1{Z_2}`, 'Paralel: gerilim aynı, akımlar toplanır.'],
        [r`Z = \frac{Z_1Z_2}{Z_1+Z_2}`, 'Paralel iki eleman için.'],
        [r`V_2 = V\,\frac{Z_2}{Z_1+Z_2}`, 'Gerilim bölücü.'],
        [r`I_2 = I\,\frac{Z_1}{Z_1+Z_2}`, 'Akım bölücü. Dirençlerde olduğu gibi payda **öbür** empedans vardır.'],
      ] },
      r`Paralel devrelerde empedansın tersi işe yarar. $Y = \frac1Z$'ye **admitans** denir, birimi siemens'tir ve $Y = G+jB$ diye yazılır. Paralel admitanslar toplanır. $Y_R = \frac1R$, $Y_L = \frac{1}{j\omega L} = -\frac{j}{\omega L}$, $Y_C = j\omega C$.`,
      { h: 'Büyüklükler eşit, türler farklı' },
      r`10 Ω ile paralel $-j10\ \Omega$, $\dfrac{10\,(-j10)}{10-j10}$ verir. Payı ve paydayı eşlenikle çarp ya da $Y = 0.1+j0.1$ olduğunu gör; buradan $Z = \dfrac{1}{0.1+j0.1} = \dfrac{0.1-j0.1}{0.02} = 5-j5\ \Omega$. Demek ki bu tek frekansta paralel ikili, $-j5\ \Omega$ ile **seri** 5 Ω gibi davranır. Başka bir frekansta değerler farklıdır.`,
      { example: 'yüklenmiş bir bobin', text: 'Kaynak akımını, çıkış gerilimini ve sağdaki iki akımı bul.', fig2: 'V_s VAC 0,0 0,4 40 flip show="40 cos(1000t) V"\nR1 R 0,0 4,0 3 i="i"\nL1 L 4,0 8,0 11m\nR2 R 8,0 8,4 10\nW 8,0 12,0\nC1 C 12,0 12,4 100u v="v_o\u00a0"\nW 0,4 12,4', alt: '40 cos 1000 t volt, seri 3 ohm ve 11 milihenry, sonra 100 mikrofarada paralel 10 ohm', steps: [
        ['$\\omega = 1000$ rad/s\'de empedanslar.', r`Z_L = j11\ \Omega,\qquad Z_C = -j10\ \Omega`, 'V_s VAC 0,0 0,4 40 flip\nR1 R 0,0 4,0 3 i="I"\nL1 L 4,0 8,0 11m show="j11 Ω"\nR2 R 8,0 8,4 10\nW 8,0 12,0\nC1 C 12,0 12,4 100u show="−j10 Ω" v="V_o\u00a0"\nW 0,4 12,4', 'Devre, empedanslarla'],
        ['Paralel ikili, yukarıda hesaplandığı gibi $5-j5\\ \\Omega$\'dur.', r`Z = 3+j11+5-j5 = 8+j6 \qquad = 10\angle36.87^\circ\ \Omega`, 'V_s VAC 0,0 0,4 40 flip\nZ_1 Z 0,0 4,0 3+11j\nZ_2 Z 4,0 4,4 5-5j v="V_o\u00a0"\nW 0,4 4,4', 'Seri iki empedans'],
        ['Kaynak akımı.', r`I = \frac{40\angle0^\circ}{10\angle36.87^\circ} = 4\angle{-36.87^\circ}\ \text{A}`],
        ['Çıkış gerilimi. $5-j5 = 7.071\\angle{-45^\\circ}$.', r`V_o = 4\angle{-36.87^\circ}\cdot7.071\angle{-45^\circ} \qquad = 28.28\angle{-81.87^\circ}\ \text{V}`],
        ['Dirençteki akım: açısı $V_o$\'nunkiyle aynı.', r`I_R = \frac{V_o}{10} = 2.828\angle{-81.87^\circ}\ \text{A}`],
        ['Kondansatördeki akım: $V_o$\'dan 90° ileride.', r`I_C = \frac{V_o}{-j10} = 2.828\angle8.13^\circ\ \text{A}`],
        ['KAY ile kontrol: uzunluğu 2.828 olan ve birbirine dik duran iki okun toplamının uzunluğu $2.828\\sqrt2 = 4$ olur.', ''],
      ] },
      { phasor: { items: [{ m: 28.28, a: -81.87, name: 'V_o', c: 1 }, { m: 28.28, a: 8.13, name: '10 I_C', c: 2 }, { m: 40, a: -36.87, name: '10 I', c: 3 }], alt: 'V_o eksi 82 derecede, I_C artı 8 derecede, toplam akım eksi 37 derecede' }, cap: 'Akımlar on kat büyütülmüş çizildi (1 A, 10 V kadar uzun). Kaynak gerilimi gerçel eksen boyunca bakar. $I_R$, $V_o$ boyunca uzanırdı. $I_C$ ona diktir.' },
      { h: 'Fazör diyagramı nasıl çizilir?' },
      '1. Referansı seç: seri devrede **akım**, paralel devrede **gerilim**.\n2. Her direnç için gerilimi ve akımı aynı yönde çiz.\n3. İndüktörde akım, geriliminden 90° geridedir (saat yönünde). Kondansatörde 90° ileridedir.\n4. KGY veya KAY ile uç uca topla.',
      { trap: r`$\dfrac{Z_1Z_2}{Z_1+Z_2}$ baştan sona karmaşık sayılarla hesaplanmalıdır. **Büyüklükleri** eşit olan 10 Ω ve $-j10\ \Omega$, 5 Ω vermez. $-j10$'a paralel $j10$ da $5$ değil, sıfıra bölme verir: açık devre. Bu durumla sonraki derste karşılaşacaksın.` },
      { ask: { q: r`30 Ω'luk bir direnç ve $Z = j40\ \Omega$ olan bir indüktör, 100 V'luk (tepe) bir kaynağa seri bağlı. İndüktör geriliminin genliği kaçtır?`, ans: 80, unit: 'V', why: r`$100\times\dfrac{40}{|30+j40|} = 100\times\dfrac{40}{50} = 80$ V.` } },
    ] },
    { title: 'Düğüm gerilimleri, Thévenin, süperpozisyon', body: [
      'Daha kapsamlı yöntemler de aynen geçerlidir. Tek devre, üç yol:',
      { fig: twoSrc, alt: '0 derecede 20 voltluk V_1 kaynağı, 10 ohm ile A düğümüne. A\'dan toprağa eksi j5 ohmluk kondansatör. A\'dan 90 derecede 10 voltluk V_2 kaynağına j10 ohmluk indüktör.', cap: 'İki kaynakta da $\\omega = 1000$ rad/s.' },
      { example: 'A\'daki düğüm gerilimi', steps: [
        ['A\'da KAY. A\'dan çıkan bütün akımların toplamı sıfırdır. $V_2 = 10\\angle90^\\circ = j10$ V.', r`\frac{V_A-20}{10}+\frac{V_A}{-j5}+\frac{V_A-j10}{j10} = 0`],
        ['Kesirleri çarpana çevir: $\\frac{1}{-j5} = j0.2$ ve $\\frac{1}{j10} = -j0.1$.', r`(0.1+j0.2-j0.1)\,V_A = 2+1`],
        ['$\\frac{j10}{j10} = 1$ olduğuna dikkat et. Böl.', r`V_A = \frac{3}{0.1+j0.1} = \frac{3\,(0.1-j0.1)}{0.02} \qquad = 15-j15\ \text{V}`],
        ['Kutupsal biçimde ve zamanda.', r`V_A = 21.2\angle{-45^\circ}\ \text{V},\qquad v_A = 21.2\cos(1000t-45^\circ)\ \text{V}`],
      ] },
      { example: 'Thévenin, yük olarak kondansatör', steps: [
        ['Kondansatörü çıkar. Bir kaynaktan öbürüne akım geçer. Kondansatörsüz A\'da KAY:', r`(0.1-j0.1)\,V_{th} = 3 \qquad \Rightarrow\; V_{th} = 15+j15 = 21.2\angle45^\circ\ \text{V}`, 'V_1 VAC 0,0 0,4 20 flip\nR1 R 0,0 5,0 10\nP 5,0 a t\nP 5,4 b b\nL1 L 5,0 10,0 5m show="j10 Ω"\nV_2 VAC 10,0 10,4 10 ph=90\nW 0,4 10,4', 'Kondansatör çıkarıldı; a ve b uçları'],
        ['Kaynaklar kapalı: 10 Ω da $j10\\ \\Omega$ da a\'dan b\'ye gider.', r`Z_{th} = \frac{1}{0.1-j0.1} = 5+j5\ \Omega`],
        ['Kondansatörü yeniden bağla: bir bölücü.', r`V_A = V_{th}\,\frac{-j5}{5+j5-j5} \qquad = (15+j15)(-j) \qquad = 15-j15\ \text{V}`, 'V_th VAC 0,0 0,4 21.2 ph=45 flip name="V_{th}"\nZ_th Z 0,0 5,0 5+5j name="Z_{th}"\nC1 C 5,0 5,4 100u show="−j5 Ω"\nW 0,4 5,4\nN 5,0 A t', 'Thévenin kaynağı, empedansı ve kondansatör'],
      ] },
      { example: 'süperpozisyon', steps: [
        ['Yalnızca $V_1$ açık. $V_2$ bir tel olur. $V_A$\'nın önündeki çarpan aynı kalır.', r`V_A' = \frac{2}{0.1+j0.1} = 10-j10\ \text{V}`],
        ['Yalnızca $V_2$ açık.', r`V_A'' = \frac{1}{0.1+j0.1} = 5-j5\ \text{V}`],
        ['Topla.', r`V_A = 15-j15\ \text{V}`],
      ] },
      { h: 'Farklı frekanslı kaynaklar' },
      r`Artık süperpozisyon bir tercih meselesi değildir. $j\omega L$ ve $\frac{1}{j\omega C}$ için **tek** bir $\omega$ değeri gerekir. İki frekans varsa her biri için ayrı bir devre çözmeli ve sonuçları **zamandaki dalgalar olarak** toplamalısın.`,
      { example: 'bir DC kaynak ve bir sinüs kaynağı', text: 'Kalıcı durumdaki $v(t)$\'yi bul.', fig2: 'V1 V 0,0 0,4 12 flip name=""\nR1 R 0,0 5,0 2k\nC1 C 5,0 5,4 1u v="v\u00a0"\nR2 R 5,0 10,0 2k\nV2 VAC 10,0 10,4 12 name="" show="12 cos(1000t) V"\nW 0,4 10,4', alt: '2 kiloohm üzerinden 12 voltluk pil ve 2 kiloohm üzerinden 12 cos 1000 t voltluk kaynak, aynı 1 mikrofaradlık kondansatöre bağlı', steps: [
        ['**Yalnızca DC** ($\\omega=0$). Sinüs kaynağı bir teldir, kondansatör açık devredir. Geriye bir bölücü kalır.', r`v' = 12\times\frac{2}{2+2} = 6\ \text{V}`, 'V1 V 0,0 0,4 12 flip name=""\nR1 R 0,0 5,0 2k\nCo OPEN 5,0 5,4 v="v\'"\nW 5,0 9,0\nR2 R 9,0 9,4 2k\nW 0,4 9,4', 'DC devresi: kondansatörü açık bir bölücü'],
        ['**Yalnızca sinüs** ($\\omega = 1000$ rad/s). Pil bir teldir. Kondansatörün gördüğü Thévenin eşdeğeri: kaynağın yarısı ve $2\\,\\|\\,2 = 1$ kΩ. Kondansatör $-j1$ kΩ\'dur.', r`V'' = 6\cdot\frac{-j1}{1-j1} = \frac{6}{1+j} \qquad = 4.24\angle{-45^\circ}\ \text{V}`, 'V2 VAC 0,0 0,4 6 flip name=""\nR1 R 0,0 5,0 1k\nC1 C 5,0 5,4 1u show="−j1 kΩ" v="V\'\' "\nW 0,4 5,4', 'Thévenin\'den sonra sinüs devresi: 6 volt, 1 kiloohm ve kondansatör'],
        ['Zamanda topla.', r`v(t) = 6+4.24\cos(1000t-45^\circ)\ \text{V}`],
      ] },
      { trap: r`Farklı frekanslı fazörleri toplama. 6 ile $4.24\angle{-45^\circ} = 3-j3$'ü toplayıp $9-j3$ diye bir “fazör” bulmak anlamsız olurdu. Oklar farklı hızlarda döner, bu yüzden aralarındaki açı sürekli değişir.` },
      { ask: { q: 'Bir devrede 50 Hz\'lik ve 150 Hz\'lik birer kaynak var. Kaç ayrı fazör devresi gerekir?', options: ['Bir, ortalama frekansla', 'İki, her frekans için bir tane', 'Bir, içinde iki kaynakla'], answer: 1, why: 'Her frekansta empedanslar farklıdır. İki kez çöz ve dalgaları zamanda topla.', wrong: ['Hiçbir eleman “ortalama frekansta” çalışmaz.', '', '$j\\omega L$ için hangi $\\omega$ değerini kullanırdın?'] } },
    ] },
    { title: 'Etkin değer (RMS) ve ortalama güç', body: [
      r`Bir sinüs geriliminin ortalaması sıfırdır. Yine de bir direnci ısıtır, çünkü ısı $v^2$ ile orantılıdır. Hangi **sabit** gerilim aynı ısıyı verirdi?`,
      { derive: [
        [r`P = \text{ortalama: }\frac{v^2}{R} = \frac{\overline{v^2}}{R}`, 'Üstteki çizgi, bir periyot boyunca ortalama demektir.'],
        [r`P = \frac{V_{rms}^2}{R}`, 'İstediğimiz şu: aynı gücü veren, $V_{rms}$ adlı bir DC gerilim.'],
        [r`V_{rms} = \sqrt{\overline{v^2}}`, 'Yani: karesini al, ortalamasını al, karekökünü al. RMS adı da buradan gelir (**r**oot **m**ean **s**quare).'],
      ], title: 'Etkin değerin (RMS) anlamı' },
      { h: 'Sinüs dalgası için' },
      { derive: [
        [r`v^2 = V_m^2\cos^2(\omega t+\varphi) \qquad = \frac{V_m^2}{2}\bigl[1+\cos(2\omega t+2\varphi)\bigr]`, 'Ön bilgilerdeki $\\cos^2$ formülü.'],
        [r`\overline{v^2} = \frac{V_m^2}{2}`, 'Kosinüsün ortalaması sıfırdır, çünkü sıfırın üstünde kaldığı süre altında kaldığı süreye eşittir.'],
        [r`V_{rms} = \frac{V_m}{\sqrt2} = 0.707\,V_m`, 'Bu çarpan yalnızca sinüs dalgaları için geçerlidir.'],
      ] },
      r`Prizdeki “230 V” etkin değerdir (RMS). Tepe değeri $230\sqrt2 = 325$ V'tur. AC voltmetreler ve ampermetreler de etkin değer gösterir.`,
      { h: 'İki uçlu herhangi bir devrede güç' },
      r`$v = V_m\cos(\omega t+\theta_v)$ ve $i = I_m\cos(\omega t+\theta_i)$ olsun; $i$ oku + ucundan girsin. Her an $p = v\,i$'dir.`,
      { derive: [
        [r`p = V_mI_m\cos(\omega t+\theta_v)\cos(\omega t+\theta_i)`, 'Anlık güç.'],
        [r`p = \tfrac12V_mI_m\cos\theta \qquad +\,\tfrac12V_mI_m\cos(2\omega t+\theta_v+\theta_i)`, 'İki kosinüsün çarpımı formülü, $\\theta = \\theta_v-\\theta_i$ ile.'],
        [r`P = \tfrac12V_mI_m\cos\theta`, 'İkinci kısım iki kat frekansla salınır ve ortalaması sıfırdır. Sabit kısım kalır.'],
        [r`P = V_{rms}\,I_{rms}\cos\theta`, '$\\frac12 = \\frac{1}{\\sqrt2}\\cdot\\frac{1}{\\sqrt2}$ çarpanını ikisi arasında paylaştır.'],
      ], title: 'Ortalama güç' },
      { video: 'ac-power' },
      r`$\theta$, gerilimin akımdan ne kadar ileride olduğunu gösteren açıdır. $Z$'nin açısıdır. $\cos\theta$ sayısına **güç katsayısı** denir. Kosinüssüz $V_{rms}I_{rms}$ çarpımı **görünür güçtür**, volt-amper (VA) ile ölçülür.`,
      { explore: { title: 'An an güç', text: 'Gerilimin tepe değeri 10 V, akımınki 1 A. Aralarındaki açıyı değiştir.', params: [{ k: 'a', label: 'Gerilimin akıma göre ilerisi (°)', min: -90, max: 90, step: 5, val: 60 }],
        read: p => [['Güç katsayısı', cosd(p.a).toFixed(3)], ['Ortalama güç', 5 * cosd(p.a), 'W'], ['En büyük $p$', 5 * cosd(p.a) + 5, 'W'], ['En küçük $p$', 5 * cosd(p.a) - 5, 'W']],
        plot: p => ({ x: [0, 1.5], y: [-11, 11], xl: 't / T', yl: 'V, A × 5, W', alt: 'Zamana göre gerilim, akım ve güç; ortalama güç yatay bir çizgi', series: [{ name: '$v$ (V)', f: t => 10 * Math.cos(2 * PI * t), c: 1 }, { name: '$i$ (A, beş kat büyütülmüş)', f: t => 5 * Math.cos(2 * PI * t - rad(p.a)), c: 2 }, { name: '$p$ (W)', f: t => 10 * Math.cos(2 * PI * t) * Math.cos(2 * PI * t - rad(p.a)), c: 3 }], h: [{ y: 5 * cosd(p.a), label: 'ortalama' }] }),
        note: p => Math.abs(p.a) === 90 ? 'Saf bir indüktör veya kondansatör. Güç, sıfırın üstünde ve altında eşit salınır: enerji çeyrek periyot boyunca girer, sonraki çeyrekte geri döner.' : p.a === 0 ? 'Bir direnç. Güç hiç negatif olmaz.' : '$p$ negatifken yük, enerjiyi kaynağa geri verir.' } },
      { h: 'R, L ve C' },
      { derive: [
        [r`\text{R: }\theta = 0,\qquad P = \tfrac12R\,I_m^2 = R\,I_{rms}^2`, 'Gücün tamamı harcanır.'],
        [r`\text{L: }\theta = 90^\circ,\qquad P = 0`, '$\\cos90^\\circ=0$. Manyetik alan enerji depolar ve hepsini geri verir.'],
        [r`\text{C: }\theta = -90^\circ,\qquad P = 0`, 'Elektrik alanı için de aynısı.'],
        [r`P = \tfrac12I_m^2\,|Z|\cos\theta = \tfrac12I_m^2\operatorname{Re}Z`, 'Herhangi bir $Z=R+jX$ için: $V_m = |Z|\\,I_m$ kullan. Empedansın yalnızca gerçel kısmı ortalama güç harcar.'],
      ] },
      { h: 'Fazörlerden güç ve reaktif güç' },
      { derive: [
        [r`\tfrac12V\,I^* = \tfrac12V_mI_m\,\angle(\theta_v-\theta_i)`, '$I^*$ eşleniği, akımın açısının işaretini değiştirir. Böylece çarpımın açısı tam $\\theta$ olur.'],
        [r`S = \tfrac12V\,I^* = P+jQ`, 'Gerçel kısmı, watt cinsinden $P$ ortalama gücüdür. Sanal kısma, yani $Q = \\frac12V_mI_m\\sin\\theta$\'ya **reaktif güç** denir, birimi VAR\'dır. İleri geri salınan enerjiyi ölçer.'],
        [r`|S| = V_{rms}I_{rms} = \sqrt{P^2+Q^2}`, 'Görünür güç. $P$, $Q$ ve $|S|$ bir dik üçgen oluşturur.'],
      ] },
      r`($Q$ harfi sonraki derste “kalite katsayısı” anlamına da gelecek. Hangisinin kastedildiğini bağlamdan anlarsın.) KAY ve KGY fazörler için geçerli olduğundan, bir devredeki bütün elemanların $P$'lerinin toplamı sıfırdır; $Q$'larının toplamı da öyle.`,
      { h: 'Birden çok frekans' },
      r`$(v_1+v_2)^2$ içindeki $2v_1v_2$ karışık terimi, frekansları farklı iki kosinüsün çarpımıdır. Çarpım formülüne göre iki dalganın toplamıdır ve ikisinin de ortalaması sıfırdır. Bu yüzden karelerin ortalamaları toplanır: $V_{rms} = \sqrt{V_{1,rms}^2+V_{2,rms}^2}$. Farklı frekansların ortalama güçleri de toplanır. Geçen bölümdeki $v = 6+4.24\cos(\dots)$ V için: $V_{rms} = \sqrt{36+9} = 6.71$ V.`,
      { trap: r`Ortalama güçler yalnızca **farklı** frekanslar için toplanabilir. Aynı frekanslı iki kaynakta önce fazörleri topla, sonra gücü hesapla. Aynı fazda iki eşit dalga, tek dalganın gücünün iki katını değil, dört katını verir.` },
      { trap: r`Tepe değeri ile etkin değeri (RMS) karıştırmak 2 katlık bir hata verir. Tepe değerli fazörlerle $\frac12$ kullan. Etkin değerlerle kullanma.` },
      { ask: { q: r`$Z = 6+j8\ \Omega$'dan 4 A'lik (tepe) bir akım geçiyor. Ortalama güç kaçtır?`, ans: 48, unit: 'W', why: r`$\frac12\times16\times6 = 48$ W. 8 Ω'luk reaktans hiç güç harcamaz.` } },
      { ask: { q: 'Bu durumda güç katsayısı kaçtır?', ans: 0.6, unit: '', why: r`$\cos\theta = R/|Z| = 6/10$.` } },
    ] },
    { title: 'En büyük güç ve güç katsayısı', body: [
      { h: 'En çok gücü hangi yük alır?' },
      r`[4. derste](#/lesson/s4/0) DC için cevap $R_L = R_{th}$ idi. AC'de kaynağın empedansı $Z_{th} = R_{th}+jX_{th}$'dir ve biz $Z_L = R_L+jX_L$'yi seçebiliriz.`,
      { fig: 'V_th VAC 0,0 0,4 V_{th} flip name=""\nZ_th Z 0,0 5,0 Z name="" show="Z_{th}" i="I"\nZ_L Z 5,0 5,4 Z name="" show="Z_L"\nW 0,4 5,4', alt: 'Z_th empedanslı Thévenin kaynağı, Z_L yük empedansına bağlı' },
      { derive: [
        [r`|I| = \frac{|V_{th}|}{\sqrt{(R_{th}+R_L)^2+(X_{th}+X_L)^2}}`, 'Gerilim bölü toplam empedans.'],
        [r`P = \tfrac12|I|^2R_L \qquad = \frac{\frac12|V_{th}|^2\,R_L}{(R_{th}+R_L)^2+(X_{th}+X_L)^2}`, 'Yalnızca $R_L$ ortalama güç harcar.'],
        [r`X_L = -X_{th}`, 'Reaktanslar yalnızca paydadaki bir karede görünür. $R_L$ ne olursa olsun onu sıfır yap.'],
        [r`P = \tfrac12|V_{th}|^2\,\frac{R_L}{(R_{th}+R_L)^2}`, 'Geriye, DC\'den bildiğin soru kalır.'],
        [r`(R_{th}+R_L)^2 \qquad = (R_{th}-R_L)^2+4R_{th}R_L \qquad \ge\ 4R_{th}R_L`, 'Bir kare asla negatif olmaz. Bu yüzden kesir en çok $\\frac{1}{4R_{th}}$ olabilir ve bu değere $R_L=R_{th}$ iken ulaşır.'],
        [r`P_{max} = \frac{|V_{th}|^2}{8R_{th}} = \frac{V_{th,rms}^2}{4R_{th}}`, 'En büyük ortalama güç.'],
      ], title: 'En iyi yük' },
      { key: r`$Z_L = Z_{th}^*$, yani eşlenik. Aynı direnç, ters işaretli reaktans.` },
      { h: 'Yük bir direnç olmak zorundaysa' },
      { derive: [
        [r`P = \frac{\frac12|V_{th}|^2R_L}{(R_{th}+R_L)^2+X_{th}^2} \qquad = \frac{\frac12|V_{th}|^2}{2R_{th}+\Bigl(R_L+\frac{|Z_{th}|^2}{R_L}\Bigr)}`, '$X_L=0$ yaz, parantezi aç, payı ve paydayı $R_L$\'ye böl. Burada $R_{th}^2+X_{th}^2 = |Z_{th}|^2$.'],
        [r`R_L+\frac{|Z_{th}|^2}{R_L}\ \ge\ 2|Z_{th}|`, 'Çünkü $\\left(\\sqrt{R_L}-|Z_{th}|/\\sqrt{R_L}\\right)^2\\ge0$. Parantez sıfır olunca en küçüktür.'],
        [r`R_L = |Z_{th}|`, 'En iyi direnç, kaynak empedansının **büyüklüğüne** eşittir.'],
      ] },
      { trap: r`Yalnızca dirençten oluşan bir yük için en iyi değer $R_{th}$ değil, $|Z_{th}|$'dir. $P_{max} = |V_{th}|^2/(8R_{th})$ de o zaman geçerli değildir.` },
      { h: 'Güç katsayısını düzeltmek' },
      r`Motorların içinde bobinler vardır. Akımları gerilimden geridedir, bu yüzden güç katsayısı 1'in altındadır (örneğin “0.5 **geri**” deriz). Aynı $P$ için daha büyük bir akım, $I_{rms} = \dfrac{P}{V_{rms}\cos\theta}$ çekerler ve teller boşuna ısınır. **Paralel** bir kondansatör yardımcı olur: ileride olan bir akım çeker, bu da gerideki akımın bir kısmını götürür. Motorun gerilimi değişmez, yani motor hiçbir şey fark etmez.`,
      { fig: 'V_s VAC 0,0 0,6 V_s flip name=""\nW 0,0 5,0\nC1 C 5,0 5,6 C name="" i="I_C"\nW 5,0 11,0\nR1 R 11,0 11,3 R name="" i="I_M"\nL1 L 11,3 11,6 L name=""\nW 0,6 11,6\nT 2,-0.8 "I"\nT 3,-0.8 "→"', alt: 'Kaynak ve C kondansatörü; buna paralel, seri direnç ve indüktör olarak çizilmiş bir motor' },
      { phasor: { items: [{ m: 0, a: 0 }, { m: 20, a: -60, name: 'I_M', c: 1 }, { m: 17.32, a: 90, from: 1, name: 'I_C', c: 2 }, { m: 10, a: 0, from: 0, name: 'I', c: 3 }], alt: '20 amperlik motor akımı 60 derece geridedir. 17.3 amperlik kondansatör akımı yukarı bakar ve toplamı, gerilimle aynı fazda 10 ampere indirir.' }, cap: 'Gerilim gerçel eksen boyunca bakar. Motor tek başına 60° geride 20 A çeker. Kondansatörle birlikte şebeke yalnızca, gerilimle aynı fazda 10 A verir.' },
      { derive: [
        [r`Q_1 = P\tan\theta_1`, 'Yükün reaktif gücü. $P$ ve $Q$\'lu üçgende $\\tan\\theta = Q/P$\'dir.'],
        [r`Q_2 = P\tan\theta_2`, 'Sonrasında istediğimiz. $P$ aynı kalır, çünkü kondansatör ortalama güç harcamaz.'],
        [r`I_{C,rms} = \omega C\,V_{rms},\qquad Q_C = \omega C\,V_{rms}^2`, 'Kondansatör akımı gerilime 90° açıdadır, bu yüzden $V_{rms}I_{C,rms}$\'nin tamamı reaktiftir ve ters işaretlidir.'],
        [r`\omega C\,V_{rms}^2 = P\,(\tan\theta_1-\tan\theta_2)`, 'Farkı kondansatör karşılamalıdır.'],
        [r`C = \frac{P\,(\tan\theta_1-\tan\theta_2)}{\omega\,V_{rms}^2}`, '$C$\'yi çöz.'],
      ], title: 'C ne kadar olmalı?' },
      { example: 'şebekede bir motor', text: 'Bir motor 230 V (RMS), 50 Hz\'te 0.5 geri güç katsayısıyla 2300 W çekiyor. Güç katsayısını 1 ve 0.95 yapacak kondansatörleri bul.', steps: [
        ['Kondansatörsüz akım.', r`I_{rms} = \frac{2300}{230\times0.5} = 20\ \text{A}`],
        ['Açı.', r`\theta_1 = \cos^{-1}0.5 = 60^\circ,\qquad \tan\theta_1 = 1.732`],
        ['Güç katsayısı 1 ise $\\tan\\theta_2 = 0$\'dır.', r`C = \frac{2300\times1.732}{314.2\times230^2} = 240\ \mu\text{F}`],
        ['Yeni akım.', r`I_{rms} = \frac{2300}{230} = 10\ \text{A}`],
        ['0.95 için: $\\theta_2 = 18.19^\\circ$, $\\tan\\theta_2 = 0.329$.', r`C = \frac{2300\times(1.732-0.329)}{314.2\times230^2} \qquad = 194\ \mu\text{F}`],
        ['O zaman akım 10.5 A olur. Son %5 için 46 µF daha gerekirdi. Bu yüzden 1\'in biraz altında durulur.'],
      ] },
      { trap: 'Fazla büyük bir kondansatör işleri yine kötüleştirir: o zaman akım **ileride** olur ve güç katsayısı öbür tarafta 1\'in altına düşer.' },
      { ask: { q: r`Bir kaynakta $V_{th} = 20$ V (tepe) ve $Z_{th} = 5-j12\ \Omega$. Verebileceği en büyük ortalama güç kaçtır?`, ans: 10, unit: 'W', why: r`$Z_L = 5+j12\ \Omega$ ile: $20^2/(8\times5) = 10$ W.` } },
      { ask: { q: 'Aynı kaynakta yük bir direnç olmak zorunda. En iyi değer kaçtır?', ans: 13, unit: 'Ω', why: r`$|Z_{th}| = \sqrt{25+144} = 13\ \Omega$.` } },
    ] },
  ],
  recall: [
    ['ω, f ve T arasındaki ilişki nedir?', r`$\omega = 2\pi f = 2\pi/T$, $f = 1/T$ ile.`],
    ['Bir dalga sıfırdan $t_p$ sonra tepe yapıyor. Fazı nedir?', r`$\varphi = -360^\circ\,t_p/T$ (referans kosinüs).`],
    ['Sinüsü kosinüse çevir', r`$\sin x = \cos(x-90^\circ)$. Eksi işareti $\pm180^\circ$'dir.`],
    ['Sinüs kaynağıyla kalıcı durum nedir?', 'Her gerilim ve akım, kaynağın frekansında bir sinüs dalgasıdır. Başlangıç koşulları birkaç zaman sabitinden sonra unutulur.'],
    ['$1/j$ = ?', '$-j$'],
    ['$a+jb$\'ye nasıl bölersin?', r`Payı ve paydayı $a-jb$ eşleniğiyle çarp. Payda $a^2+b^2$ olur.`],
    ['$r\\angle\\theta$ ile çarpmak bir oka ne yapar?', 'Onu $r$ kat uzatır ve saat yönünün tersine $\\theta$ kadar döndürür. $j$ ile çarpmak çeyrek turdur.'],
    ['Euler formülü', r`$e^{jx} = \cos x+j\sin x$`],
    ['$V_m\\cos(\\omega t+\\varphi)$\'nin fazörü', r`$V_m\angle\varphi$ (tepe değeri, referans kosinüs).`],
    ['Fazörlerde d/dt neye dönüşür?', r`$j\omega$ ile çarpmaya.`],
    ['R, L, C\'nin empedansları', r`$R$, $\;j\omega L$, $\;\dfrac{1}{j\omega C} = -\dfrac{j}{\omega C}$`],
    ['L ve C\'de V ile I arasındaki faz', 'L: akım 90° geridedir. C: akım 90° ileridedir.'],
    ['Farklı frekanslı iki kaynak: ne yapılır?', 'Her frekans için bir fazör devresi. Sonuçları zamandaki dalgalar olarak topla, asla fazör olarak değil.'],
    ['Etkin değer (RMS): tanımı ve sinüs için değeri', r`Karenin ortalamasının karekökü. Sinüs için $V_m/\sqrt2$.`],
    ['Ortalama güç', r`$P = \frac12V_mI_m\cos\theta = V_{rms}I_{rms}\cos\theta = \frac12I_m^2\operatorname{Re}Z$`],
    ['En büyük ortalama güç için yük', r`$Z_L = Z_{th}^*$, güç $|V_{th}|^2/(8R_{th})$ olur. Yalnızca dirence izin varsa: $R_L = |Z_{th}|$.`],
    ['Güç katsayısını düzelten kondansatör', r`$C = \dfrac{P(\tan\theta_1-\tan\theta_2)}{\omega V_{rms}^2}$, yüke paralel.`],
  ],
  formulas: [
    ['Sinüs dalgası', r`v = V_m\cos(\omega t+\varphi),\;\omega = 2\pi f`, 'Referans kosinüs.'],
    ['Fazör', r`V = V_m\angle\varphi = V_m e^{j\varphi}`, 'Tepe değeri. Yalnızca tek frekans.'],
    ['Euler', r`e^{jx} = \cos x+j\sin x`, 'x radyan cinsinden.'],
    ['Eğim', r`\tfrac{d}{dt}\;\leftrightarrow\;j\omega`, 'Açısal frekansı ω olan kalıcı durum.'],
    ['Empedanslar', r`Z_R = R,\; Z_L = j\omega L,\; Z_C = \tfrac{1}{j\omega C}`, 'Pasif işaret kuralıyla V = ZI.'],
    ['Seri ve paralel', r`Z = Z_1+Z_2,\;\; Z = \frac{Z_1Z_2}{Z_1+Z_2}`, 'Baştan sona karmaşık aritmetik.'],
    ['Sinüsün etkin değeri (RMS)', r`V_{rms} = \frac{V_m}{\sqrt2}`, 'Yalnızca sinüs dalgaları.'],
    ['Karışımın etkin değeri (RMS)', r`V_{rms} = \sqrt{V_{1,rms}^2+V_{2,rms}^2}`, 'Farklı frekanslar. DC de bunlardan biri sayılır.'],
    ['Ortalama güç', r`P = \tfrac12V_mI_m\cos\theta`, 'θ = V\'nin açısı eksi I\'nın açısı. cos θ güç katsayısıdır.'],
    ['Karmaşık güç', r`S = \tfrac12VI^* = P+jQ`, 'Tepe değerli fazörler. P W, Q VAR cinsinden.'],
    ['En iyi yük', r`Z_L = Z_{th}^*,\; P_{max} = \frac{|V_{th}|^2}{8R_{th}}`, 'V_th tepe değeri olarak.'],
    ['Yük olarak en iyi direnç', r`R_L = |Z_{th}|`, 'Yükün reaktansı yoksa.'],
    ['Güç katsayısını düzeltme', r`C = \frac{P(\tan\theta_1-\tan\theta_2)}{\omega V_{rms}^2}`, 'Akımı geride olan yüke paralel kondansatör.'],
  ],
  problems: [
    { level: 1, title: 'Bir dalgayı okumak', text: 'Grafik $v(t) = V_m\\cos(\\omega t+\\varphi)$ gerilimini gösteriyor.',
      plot: { x: [0, 30], y: [-10, 10], xl: 't (ms)', yl: 'v (V)', alt: 'Tepesi 2.5 milisaniyede ve yeniden 22.5 milisaniyede 8 volt olan kosinüs dalgası', series: [{ f: t => 8 * Math.cos(2 * PI * (t - 2.5) / 20) }], marks: [{ x: 2.5, y: 8, label: '2.5 ms', side: 'r' }, { x: 22.5, y: 8, label: '22.5 ms', side: 'r' }], h: [{ y: 8, label: '' }] },
      ask: [{ q: 'Açısal frekans $\\omega$ kaçtır?', ans: 314.2, unit: 'rad/s' }, { q: '−180° ile 180° arasında $\\varphi$ fazı kaçtır?', ans: -45, unit: '°' }, { q: '$t=0$\'da $v$ kaçtır?', ans: 5.657, unit: 'V' }, { q: 'Etkin değeri (RMS) kaçtır?', ans: 5.657, unit: 'V' }],
      hints: ['Bir periyot, komşu iki tepe arasındaki süredir.', 'Fazı sıfır olan bir kosinüs $t=0$\'da tepe yapar. Bu daha geç yapıyor.'],
      steps: [['Tepeden tepeye.', r`T = 22.5-2.5 = 20\ \text{ms}`], ['Periyot başına bir tur.', r`\omega = \frac{2\pi}{0.02} = 314\ \text{rad/s}`], ['Tepe 2.5 ms geç geliyor.', r`\varphi = -360^\circ\times\frac{2.5}{20} = -45^\circ`], ['$t=0$ yaz.', r`v(0) = 8\cos(-45^\circ) \qquad = 5.66\ \text{V}`], ['Sinüsün etkin değeri (RMS).', r`V_{rms} = \frac{8}{\sqrt2} = 5.66\ \text{V}`]],
      check_note: 'Son iki sayının aynı çıkması 45°\'nin yol açtığı bir rastlantıdır, kural değildir.',
      check: () => { const f = t => 8 * Math.cos(2 * PI * (t - 2.5) / 20); const pk = []; let s = 0; for (let k = 1; k < 3000; k++) if (f(k / 100) >= f((k - 1) / 100) && f(k / 100) > f((k + 1) / 100)) pk.push(k / 100); for (let k = 0; k < 2000; k++) s += f(k / 100) ** 2; const T = pk[1] - pk[0]; return [2 * PI / T * 1e3, -360 * pk[0] / T, f(0), Math.sqrt(s / 2000)]; } },
    { level: 1, title: 'Seri direnç ve kondansatör', text: 'Devre kalıcı durumda.',
      fig: 'V_s VAC 0,0 0,4 50 flip show="50 cos(1250t) V"\nR1 R 0,0 5,0 60 i="i"\nC1 C 5,0 5,4 10u v="v_C\u00a0"\nW 0,4 5,4', alt: '50 cos 1250 t voltluk kaynak, 60 ohm ve 10 mikrofarad tek çevrede',
      ask: [{ q: 'Seri ikilinin $|Z|$ değeri kaçtır?', ans: 100, unit: 'Ω' }, { q: '$i$\'nin genliği kaçtır?', ans: 0.5, unit: 'A' }, { q: '$i$, kaynak geriliminden kaç derece ileridedir?', ans: 53.13, unit: '°' }, { q: '$v_C$\'nin genliği kaçtır?', ans: 40, unit: 'V' }],
      hints: ['Önce $\\frac{1}{\\omega C}$.', 'Büyüklük için Pisagor gerekir.'],
      steps: [['Kondansatörün reaktansı.', r`\frac{1}{\omega C} = \frac{1}{1250\times10^{-5}} = 80\ \Omega`], ['Seri topla.', r`Z = 60-j80 \qquad = 100\angle{-53.13^\circ}\ \Omega`, 'V_s VAC 0,0 0,4 50 flip\nR1 R 0,0 5,0 60 i="I"\nC1 C 5,0 5,4 10u show="−j80 Ω"\nW 0,4 5,4', 'Empedanslarla devre'], ['Akım.', r`I = \frac{50}{100\angle{-53.13^\circ}} \qquad = 0.5\angle53.13^\circ\ \text{A}`], ['Kondansatör gerilimi.', r`|V_C| = 0.5\times80 = 40\ \text{V}`]],
      check_note: 'Direncin gerilimi 30 V\'tur. $\\sqrt{30^2+40^2} = 50$ V.',
      check: ({ sim, C }) => { const a = sim().ac(1250), i = a.i('R1'); return [50 / C.abs(i), C.abs(i), C.deg(i), C.abs(a.i('C1')) * 80]; } },
    { level: 1, title: 'Şebekede bir yük', text: r`$Z = 16+j12\ \Omega$ olan bir yük 120 V'a (RMS) bağlı.`,
      ask: [{ q: 'Akımın etkin değeri (RMS) kaçtır?', ans: 6, unit: 'A' }, { q: 'Güç katsayısı kaçtır?', ans: 0.8, unit: '' }, { q: 'Yük ne kadar ortalama güç harcar?', ans: 576, unit: 'W' }, { q: 'Güç katsayısı ileri mi, geri mi?', options: ['ileri', 'geri'], answer: 1, why: 'Reaktans pozitif, yani yük indüktiftir ve akım geridedir.', wrong: ['Pozitif reaktans indüktör demektir. Onun akımı ne yapar?', ''] }],
      hints: ['Baştan sona etkin değerlerle (RMS) çalış. O zaman $\\frac12$ çarpanı çıkmaz.'],
      steps: [['Büyüklük.', r`|Z| = \sqrt{16^2+12^2} = 20\ \Omega`], ['Gerilimin etkin değerinden akımın etkin değeri.', r`I_{rms} = \frac{120}{20} = 6\ \text{A}`], ['Güç katsayısı.', r`\cos\theta = \frac{16}{20} = 0.8`], ['Ortalama güç.', r`P = 120\times6\times0.8 = 576\ \text{W}`], ['$X>0$: akım gerilimden geridedir. Güç katsayısı 0.8 geridir.']],
      check_note: 'Yalnızca direnç güç harcar: $6^2\\times16 = 576$ W.',
      check: ({ sim, C }) => { const a = sim(`V1 VAC 0,0 0,4 ${120 * Math.SQRT2}
Z1 Z 4,0 4,4 16+12j
W 0,0 4,0
W 0,4 4,4
GND 0,4`).ac(1), i = a.i('Z1'), s = a.s('Z1'); return [C.abs(i) / Math.SQRT2, s[0] / C.abs(s), s[0], C.deg(i) < 0 ? 1 : 0]; } },
    { level: 2, title: 'Çıkışta girişten çok volt', text: 'Devre kalıcı durumda.',
      fig: 'V_s VAC 0,0 0,4 30 flip show="30 cos(1000t) V"\nL1 L 0,0 5,0 10m i="i"\nR1 R 5,0 5,4 20\nW 5,0 9,0\nC1 C 9,0 9,4 50u v="v_o\u00a0"\nW 0,4 9,4', alt: '30 cos 1000 t voltluk kaynak, seri 10 milihenry, sonra 50 mikrofarada paralel 20 ohm',
      ask: [{ q: 'Kaynak hangi empedansı görür? (Gerçel çıkıyor.)', ans: 10, unit: 'Ω' }, { q: '$i$\'nin genliği kaçtır?', ans: 3, unit: 'A' }, { q: '$v_o$\'nun genliği kaçtır?', ans: 42.43, unit: 'V' }, { q: '$v_o$\'nun kaynağa göre fazı kaçtır?', ans: -45, unit: '°' }, { q: 'Kaynak ne kadar ortalama güç verir?', ans: 45, unit: 'W' }],
      hints: ['Önce direnç ile kondansatörü birleştir. Admitans kullan.', 'Güç için kaynağı da kullanabilirsin, direnci de.'],
      steps: [
        ['Empedanslar: $j\\omega L = j10\\ \\Omega$ ve $\\frac{1}{j\\omega C} = -j20\\ \\Omega$. Paralel ikili:', r`Y = \frac1{20}+\frac{j}{20} \qquad  \qquad  \qquad \Rightarrow\; Z_p = \frac{20}{1+j} = 10-j10\ \Omega`, 'V_s VAC 0,0 0,4 30 flip\nL1 L 0,0 5,0 10m show="j10 Ω" i="I"\nZ_p Z 5,0 5,4 10-10j v="V_o\u00a0"\nW 0,4 5,4', '10 eksi j10 ohm ile seri indüktör'],
        ['İndüktörü ekle. Reaktanslar sadeleşir.', r`Z = j10+10-j10 = 10\ \Omega`],
        ['Akım, kaynakla aynı fazda.', r`I = \frac{30}{10} = 3\angle0^\circ\ \text{A}`],
        ['Çıkış gerilimi.', r`V_o = 3\,(10-j10) = 30-j30 \qquad = 42.4\angle{-45^\circ}\ \text{V}`],
        ['Ortalama güç.', r`P = \tfrac12\times30\times3\times\cos0^\circ \qquad = 45\ \text{W}`],
      ],
      check_note: r`Direnç bunun tamamını harcamalıdır: $42.4^2/(2\times20) = 45$ W. Çıkışın girişten büyük olması mümkündür, çünkü indüktör gerilimi de ($3\times j10 = j30$ V) çevrenin bir parçasıdır. Enerji kazanılmaz.`,
      check: ({ sim, C }) => { const a = sim().ac(1000), i = a.i('L1'), v = C.sub([30, 0], C.mul(i, [0, 10])); return [30 / C.abs(i), C.abs(i), C.abs(v), C.deg(v), -a.s('V_s')[0]]; } },
    { level: 2, title: 'Bir pil ve bir sinüs kaynağı', text: 'İki kaynak da uzun süredir açık.',
      fig: 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 5,0 6\nR2 R 5,0 5,4 3\nL1 L 5,0 10,0 2m i="i"\nV2 VAC 10,0 10,4 12 name="" show="12 cos(1000t) V"\nW 0,4 10,4\nGND 5,4\nN 5,0 A', alt: '6 ohm üzerinden A düğümüne 24 voltluk pil, A\'dan toprağa 3 ohm, A\'dan 12 cos 1000 t voltluk kaynağa 2 milihenry',
      ask: [{ q: '$i$\'nin sabit kısmı kaçtır?', ans: 4, unit: 'A' }, { q: '$i$\'nin değişen kısmının genliği kaçtır?', ans: 4.243, unit: 'A' }, { q: '$i$\'nin etkin değeri (RMS) kaçtır?', ans: 5, unit: 'A' }, { q: '$R_1$ ne kadar ortalama güç harcar?', ans: 102, unit: 'W' }],
      hints: ['İki devre: biri $\\omega=0$ ile, biri $\\omega=1000$ rad/s ile.', 'DC\'de indüktör bir teldir ve sinüs kaynağı 0 V sayılır. O hâlde A düğümü kaç voltta?', 'Farklı frekansların ortalama güçleri toplanır.'],
      steps: [
        ['**DC.** İndüktör bir tel, sinüs kaynağı da bir tel. A düğümü 0 V\'tadır. $R_2$\'nin gerilimi yoktur.', r`i' = \frac{24}{6} = 4\ \text{A}`, 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 5,0 6\nR2 R 5,0 5,4 3\nW 5,0 9,0 9,4 0,4\nN 5,0 A t', 'DC: A düğümü, indüktör ve kaynak üzerinden toprağa bağlı'],
        ['**Sinüs.** Pil bir teldir. $R_1$ ve $R_2$ paralel: 2 Ω. İndüktör $j2\\ \\Omega$\'dur.', r`Z = 2+j2 = 2.828\angle45^\circ\ \Omega`, 'R1 R 0,0 0,4 2 flip name=""\nL1 L 0,0 5,0 2m show="j2 Ω" i="I" irev\nV2 VAC 5,0 5,4 12 name=""\nW 0,4 5,4\nN 0,0 A t', 'Sinüs devresi: kaynağa seri 2 ohm ve j2 ohm'],
        ['Genlik. Sinüs kaynağının akıttığı akım A\'ya doğru, okumuza ters yönde akar; bu yüzden bu kısım eksi işaretlidir. Genlik bundan etkilenmez.', r`I = \frac{12}{2.828} = 4.243\ \text{A}`],
        ['Akımın tamamı.', r`i = 4-4.243\cos(1000t-45^\circ)\ \text{A}`],
        ['Etkin değer (RMS): karelerin ortalamaları toplanır.', r`I_{rms} = \sqrt{4^2+\tfrac12\times4.243^2} \qquad = \sqrt{16+9} \qquad = 5\ \text{A}`],
        ['$R_1$\'in gerilimi: DC devresinden 24 V. Sinüs devresinden ise 2 Ω\'un gerilimi, genliği $4.243\\times2 = 8.485$ V.', r`P = \frac{24^2}{6}+\frac{8.485^2}{2\times6} = 96+6 \qquad = 102\ \text{W}`],
      ],
      check_note: 'Güç dengesi: pil $24\\times4 = 96$ W, sinüs kaynağı $\\frac12\\times12\\times4.243\\times\\cos45^\\circ = 18$ W, birlikte 114 W verir. $R_1$ 102 W, $R_2$ ise $8.485^2/(2\\times3) = 12$ W harcar.',
      check: ({ sim, C }) => { const d = sim().dc(), a = sim().ac(1000), i0 = d.i('L1'), i1 = C.abs(a.i('L1')); return [i0, i1, Math.hypot(i0, i1 / Math.SQRT2), d.p('R1') + a.s('R1')[0]]; } },
    { level: 2, title: 'En iyi yük', text: r`a ile b arasına bir $Z_L$ yükü bağlanacak.`,
      fig: 'V_s VAC 0,0 0,4 40 flip show="40 cos(1000t) V"\nR1 R 0,0 5,0 10\nC1 C 5,0 5,4 100u\nL1 L 5,0 10,0 15m\nP 10,0 a r\nW 0,4 10,4\nP 10,4 b r', alt: '40 cos 1000 t voltluk kaynak, 10 ohm, alt tele 100 mikrofarad, sonra a ucuna seri 15 milihenry',
      ask: [{ q: 'Açık devre geriliminin genliği kaçtır?', ans: 28.28, unit: 'V' }, { q: '$Z_{th}$\'nin gerçel kısmı kaçtır?', ans: 5, unit: 'Ω' }, { q: '$Z_{th}$\'nin sanal kısmı kaçtır?', ans: 10, unit: 'Ω' }, { q: 'Bir yükün alabileceği en büyük ortalama güç kaçtır?', ans: 20, unit: 'W' }, { q: 'Yük yalnızca bir direnç olmak zorunda. En iyi durumda ne kadar güç alabilir?', ans: 12.36, unit: 'W' }],
      hints: ['a ve b açıkken indüktörden akım geçmez.', 'Yalnızca direnç için en iyi değer $|Z_{th}|$\'dir. Sonra akımı hesapla.'],
      steps: [
        ['Açık devre: 10 Ω ve $-j10\\ \\Omega$ ile bölücü. İndüktörden akım geçmez.', r`V_{th} = 40\cdot\frac{-j10}{10-j10} \qquad = 20-j20 \qquad = 28.3\angle{-45^\circ}\ \text{V}`],
        ['Kaynak kapalı. a\'dan bakınca: indüktör, sonra paralel 10 Ω ve kondansatör ($5-j5\\ \\Omega$).', r`Z_{th} = j15+5-j5 \qquad = 5+j10\ \Omega`, 'R1 R 0,0 0,4 10 flip\nW 0,0 5,0\nC1 C 5,0 5,4 100u show="−j10 Ω"\nL1 L 5,0 10,0 15m show="j15 Ω"\nP 10,0 a r\nW 0,4 10,4\nP 10,4 b r', 'Kaynağı kapatılmış devrenin a ve b\'den görünüşü'],
        ['En iyi yük: eşlenik, $5-j10\\ \\Omega$; örneğin 100 µF ile seri 5 Ω.', r`P_{max} = \frac{28.28^2}{8\times5} = \frac{800}{40} \qquad = 20\ \text{W}`, 'V_th VAC 0,0 0,4 28.28 ph=-45 flip name="V_{th}"\nZ_th Z 0,0 5,0 5+10j name="Z_{th}"\nZ_L Z 5,0 5,4 5-10j\nW 0,4 5,4', 'Eşlenik yüklü Thévenin eşdeğeri'],
        ['Yalnızca direnç olarak en iyi yük.', r`R_L = |5+j10| = 11.18\ \Omega`],
        ['Gücü.', r`P = \frac{\frac12\times800\times11.18}{(5+11.18)^2+10^2} \qquad = \frac{4472}{361.8} \qquad = 12.4\ \text{W}`],
      ],
      check_note: 'Son formülde 5 Ω veya 20 Ω\'luk bir direnç dene: 10.0 W ve 11.0 W. İkisi de 12.4 W\'ın altında.',
      check: ({ sim, C }) => { const s = sim(), z = s.z(1000, 'a', 'b'), v = s.ac(1000).v('a', 'b'); const load = q => { const t = sim(`V_s VAC 0,0 0,4 40
R1 R 0,0 5,0 10
C1 C 5,0 5,4 100u
L1 L 5,0 10,0 15m
Z_L Z 10,0 10,4 ${q}
W 0,4 10,4
GND 0,4`); return t.ac(1000).s('Z_L')[0]; }; let m = 0; for (let R = 2; R < 40; R += .05) m = Math.max(m, load(R.toFixed(2))); return [C.abs(v), z[0], z[1], load('5-10j'), m]; } },
    { level: 3, title: 'Motor, ısıtıcı ve uzun bir kablo', text: r`230 V (RMS), 50 Hz'lik bir şebeke iki paralel cihazı besliyor: 0.6 geri güç katsayısıyla 1500 W çeken bir motor ve 1000 W çeken bir ısıtıcı (bir direnç). Bunlara paralel bir kondansatör eklenebilir. Cihazlara giden kablonun toplam direnci 0.8 Ω. Bütün şıklarda cihazların gerilimini 230 V al.`,
      fig: 'P 0,0 "" l\nP 0,5 "" l\nR_c R 0,0 4,0 0.8 name=""\nC1 C 5,0 5,5 C name=""\nW 4,0 15,0\nZ_m Z 10,0 10,5 Z name="" show="motor"\nR_h R 15,0 15,5 R name="" show="ısıtıcı"\nW 0,5 15,5', alt: 'Şebeke uçları, 0.8 ohmluk kablo direnci, sonra paralel kondansatör, motor ve ısıtıcı',
      ask: [{ q: 'Motorun reaktif gücü kaçtır?', ans: 2000, unit: 'VAR' }, { q: 'Kondansatör yokken kablodaki akımın etkin değeri (RMS) kaçtır?', ans: 13.92, unit: 'A' }, { q: 'İki cihazın birlikte güç katsayısı kaçtır?', ans: 0.7809, unit: '' }, { q: 'Hangi sığa bunu 0.95 geri yapar?', ans: 70.9, unit: 'µF' }, { q: 'O zaman kabloda ne kadar az ısı açığa çıkar?', ans: 50.3, unit: 'W', tol: 0.04 }],
      hints: ['$P$\'ler toplanır, $Q$\'lar toplanır. Güç katsayılarını veya akımları toplama.', 'Isıtıcı için $Q=0$\'dır.', 'Kablodaki ısı gücü $R\\,I_{rms}^2$\'dir.'],
      steps: [
        ['Motor: $\\cos\\theta = 0.6$, yani $\\sin\\theta = 0.8$ ve $\\tan\\theta = \\frac43$.', r`Q = 1500\times\tfrac43 = 2000\ \text{VAR}`],
        ['Isıtıcıyla birlikte.', r`P = 1500+1000 \qquad = 2500\ \text{W},\qquad Q = 2000\ \text{VAR}`],
        ['Görünür güç.', r`|S| = \sqrt{2500^2+2000^2} \qquad = 3202\ \text{VA}`],
        ['Akım ve güç katsayısı.', r`I_{rms} = \frac{3202}{230} = 13.92\ \text{A},\qquad \cos\theta = \frac{2500}{3202} = 0.781`],
        ['0.95 için izin verilen reaktif güç: $\\tan\\theta_2 = 0.3287$.', r`Q_2 = 2500\times0.3287 \qquad = 822\ \text{VAR}`],
        ['Farkı kondansatör karşılar.', r`C = \frac{2000-822}{314.2\times230^2} \qquad = 70.9\ \mu\text{F}`],
        ['Yeni akım.', r`I_{rms} = \frac{2500}{230\times0.95} \qquad = 11.44\ \text{A}`],
        ['Kablodaki ısı, önce ve sonra.', r`0.8\,(13.92^2-11.44^2) \qquad = 155.0-104.7 \qquad = 50.3\ \text{W}`],
      ],
      check_note: 'Yalnızca motorun akımı $1500/(230\\times0.6) = 10.87$ A, ısıtıcının akımı 4.35 A\'dir. Düz toplamları 15.2 A eder. Bu, 13.92 A\'den büyüktür; aynı yöne bakmayan oklar için böyle olması gerekir.',
      check: ({ sim, C }) => { const V = 230 * Math.SQRT2, w = 100 * PI, Zm = C.polar(230 * 230 * .6 / 1500, Math.acos(.6) * 180 / PI), Rh = 52.9; const run = c => sim(`V1 VAC 0,0 0,4 ${V}
Ra AM 0,0 3,0
Z1 Z 3,0 3,4 ${Zm[0]}+${Zm[1]}j
R2 R 6,0 6,4 ${Rh}
C1 C 9,0 9,4 ${c}u
W 3,0 9,0
W 0,4 9,4
GND 0,4`).ac(w); const pf = c => { const s = run(c).s('V1'); return -s[0] / C.abs(s); }; const I = c => C.abs(run(c).i('V1')) / Math.SQRT2; let lo = 0, hi = 118; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (pf(m) < .95) lo = m; else hi = m; } return [run(1e-9).s('Z1')[1], I(1e-9), pf(1e-9), lo, .8 * (I(1e-9) ** 2 - I(lo) ** 2)]; } },
    { level: 3, title: 'Fazörlerle bağımlı kaynak', text: r`Bağımlı kaynak, A düğümüne $2i_x$ akımını basıyor. Devre kalıcı durumda.`,
      fig: 'V_s VAC 0,0 0,4 10 flip show="10 cos(5000t) V"\nR1 R 0,0 5,0 2k i="i_x"\nF1 F 5,4 5,0 2 sense=R1 show="2i_x"\nW 5,0 13,0\nR2 R 9,0 9,4 2k\nC1 C 13,0 13,4 0.3u\nW 0,4 13,4\nGND 0,4\nN 5,0 A', alt: '10 cos 5000 t voltluk kaynak, A düğümüne i_x taşıyan 2 kiloohm, A\'ya 2 i_x veren bağımlı kaynak, A\'dan toprağa 2 kiloohm ve 0.3 mikrofarad',
      ask: [{ q: '$v_A$\'nın genliği kaçtır?', ans: 6, unit: 'V' }, { q: '$v_A$\'nın fazı kaçtır?', ans: -36.87, unit: '°' }, { q: '$i_x$\'in genliği kaçtır?', ans: 3.162, unit: 'mA' }, { q: 'Bağımlı kaynak ne kadar ortalama güç verir?', ans: 6, unit: 'mW' }, { q: r`$R_2$ ve $C$'nin yerine, en büyük ortalama gücü alan yük konuyor. Bu güç kaçtır?`, ans: 18.75, unit: 'mW' }],
      hints: ['V, mA ve kΩ ile çalış. Kondansatörün admitansı $j\\omega C = j1.5$ mS\'dir.', 'A\'ya sol kısımdan $3I_x$ akımı gelir.', 'Son şık için $R_2$\'nin solundaki her şeyin $V_{th}$ ve $Z_{th}$ değerlerini bul.'],
      steps: [
        ['$I_x$ akımı, bilinmeyen $V_A$ cinsinden.', r`I_x = \frac{10-V_A}{2}`],
        ['A\'da KAY: soldan $I_x+2I_x$ girer, $R_2$ ve $C$ üzerinden çıkar.', r`3\cdot\frac{10-V_A}{2} = \frac{V_A}{2}+j1.5\,V_A`],
        ['Topla.', r`15 = (2+j1.5)\,V_A \qquad = 2.5\angle36.87^\circ\;V_A`],
        ['Düğüm gerilimi.', r`V_A = 6\angle{-36.87^\circ} \qquad = 4.8-j3.6\ \text{V}`],
        ['Akım.', r`I_x = \frac{10-4.8+j3.6}{2} \qquad = 2.6+j1.8\ \text{mA},\qquad |I_x| = 3.162\ \text{mA}`],
        ['Bağımlı kaynak, $V_A$ geriliminde $2I_x$ akımını verir.', r`P = \tfrac12\operatorname{Re}\{V_A\,(2I_x)^*\} \qquad = \operatorname{Re}\{(4.8-j3.6)(2.6-j1.8)\}`],
        ['Çarp. $(-j3.6)(-j1.8) = -6.48$.', r`P = 12.48-6.48 = 6\ \text{mW}`],
        ['**En iyi yük.** $R_2$ ve $C$\'yi çıkar. Uçlar açıkken $3I_x = 0$\'dır, yani $R_1$\'den akım geçmez.', r`V_{th} = 10\ \text{V}`],
        ['A\'dan toprağa kısa devre: $V_A=0$.', r`I_{sc} = 3\times\frac{10}{2} = 15\ \text{mA},\qquad Z_{th} = \frac{10}{15} = 0.667\ \text{k}\Omega`],
        ['Gerçel çıktı, bu yüzden en iyi yük 667 Ω\'luk bir dirençtir.', r`P_{max} = \frac{10^2}{8\times0.667} \qquad = 18.75\ \text{mW}`],
      ],
      check_note: 'İlk devrede güç dengesi: kaynak $\\frac12\\times10\\times2.6 = 13$ mW, bağımlı kaynak 6 mW verir. $R_1$ $\\frac12\\times10\\times2 = 10$ mW, $R_2$ $\\frac12\\times36/2 = 9$ mW harcar. İki toplam da 19 mW\'tır.',
      check: ({ sim, C }) => { const a = sim().ac(5000), v = a.v('A'), i = a.i('R1'); const L = R => sim(`V_s VAC 0,0 0,4 10
R1 R 0,0 5,0 2k
F1 F 5,4 5,0 2 sense=R1
R2 R 9,0 9,4 ${R}
W 5,0 9,0
W 0,4 9,4
GND 0,4`).ac(5000).s('R2')[0]; let m = 0; for (let R = 300; R < 1200; R += 2) m = Math.max(m, L(R)); return [C.abs(v), C.deg(v), C.abs(i) * 1e3, C.mul(v, [i[0], -i[1]])[0] * 1e3, m * 1e3]; } },
    { level: 4, title: 'Kapalı kutudan üç ölçüm', text: r`Kapalı bir kutunun iki ucu var. İçinde ideal bir sinüs kaynağı, bir direnç ve bir indüktör, hepsi seri. Elinde yalnızca **etkin değer (RMS)** gösteren ve akım çekmeyen bir voltmetre var. Fazlar hakkında hiçbir şey söylemiyor.

$\omega = 1000$ rad/s iken şunları gösteriyor:

- başka hiçbir şey bağlı değilken 60.00 V,
- uçlar arasında 50 Ω'luk bir direnç varken 33.54 V,
- uçlar arasında (tek başına) 20 µF'lık bir kondansatör varken 94.87 V.`,
      fig: 'V_s VAC 0,0 0,4 V_s flip name=""\nR1 R 0,0 4,0 R name=""\nL1 L 4,0 8,0 L name=""\nP 8,0 a r\nW 0,4 8,4\nP 8,4 b r', alt: 'Kutunun içi: a ve b uçları arasında seri kaynak, R direnci ve L indüktörü',
      ask: [{ q: 'Kutudaki $R$ direnci kaçtır?', ans: 30, unit: 'Ω' }, { q: '$L$ indüktansı kaçtır?', ans: 40, unit: 'mH' }, { q: r`Kutunun $\omega = 1000$ rad/s'de verebileceği en büyük ortalama güç kaçtır?`, ans: 30, unit: 'W' }, { q: r`En iyi yükü, **seri** bir direnç ve kondansatörden kuruyorsun. Sonra kutudaki kaynak aynı gerilimle $\omega = 2000$ rad/s'ye geçiyor. Yük şimdi ne kadar ortalama güç alır?`, ans: 15, unit: 'W' }, { q: r`En iyi yükü (1000 rad/s için) bunun yerine **paralel** bir direnç ve kondansatörden kurmuş olsaydın bu yük 2000 rad/s'de ne kadar ortalama güç alırdı?`, ans: 8.427, unit: 'W' }],
      hints: ['Kutu için $Z = R+jX$ yaz. Yüklü her ölçüm, $R+jX+Z_{load}$\'un büyüklüğü için bir denklem verir.', 'İki denklemin de karesini al ve birbirinden çıkar. $R$ ve $X$\'in kareleri sadeleşir, $R$ ile $X$ arasında basit bir bağıntı kalır.', 'En iyi seri yük $R-jX$\'tir. Paralel biçim için $Y = 1/(R-jX)$\'i hesapla ve iki kısmı oku.', '2000 rad/s\'de kutunun içindeki ve dışındaki bütün reaktanslar değişir.'],
      steps: [
        ['$X = \\omega L$ olmak üzere $Z = R+jX$ olsun. **Dirençle ölçüm.** Akım $33.54/50 = 0.6708$ A\'dir ve onu 60 V akıtır.', r`|R+50+jX| = \frac{60}{0.6708} \qquad = 89.44\ \Omega`],
        ['Karesini al.', r`(R+50)^2+X^2 = 8000`],
        ['**Kondansatörle ölçüm.** Empedansı $-j50\\ \\Omega$\'dur, bu yüzden akım $94.87/50 = 1.897$ A\'dir.', r`|R+j(X-50)| = \frac{60}{1.897} \qquad = 31.62\ \Omega`],
        ['Karesini al.', r`R^2+(X-50)^2 = 1000`],
        ['İkisinin de parantezlerini aç. Parantezlerden gelen 2500 sağ tarafa geçer.', r`R^2+X^2+100R = 5500,\qquad R^2+X^2-100X = -1500`],
        ['Çıkar. Kareler gitti.', r`100R+100X = 7000 \qquad \Rightarrow\; X = 70-R`],
        ['Birinci denklemde yerine koy.', r`R^2+(70-R)^2+100R \qquad = 5500 \qquad \Rightarrow\; R^2-20R-300 = 0`],
        ['Çarpanlara ayır: $(R-30)(R+10) = 0$. Direnç negatif olamaz.', r`R = 30\ \Omega,\qquad X = 40\ \Omega,\qquad L = \frac{40}{1000} = 40\ \text{mH}`],
        ['**En büyük güç.** Etkin değerlerle (RMS) $\\frac12$ çarpanı yoktur, bu yüzden formülde 8 yerine 4 vardır.', r`P_{max} = \frac{60^2}{4\times30} = 30\ \text{W}`],
        ['**Seri yük:** 1000 rad/s\'de 30 Ω ve $-j40\\ \\Omega$. 2000 rad/s\'de kondansatörün reaktansı yarıya iner, kutudaki indüktörün reaktansı iki katına çıkar.', r`Z_{total} = 30+j80+30-j20 \qquad = 60+j60\ \Omega`, 'V_s VAC 0,0 0,4 60 flip show="60 V RMS"\nR1 R 0,0 4,0 30\nL1 L 4,0 8,0 40m show="j80 Ω"\nR2 R 8,0 8,3 30\nC1 C 8,3 8,6 25u show="−j20 Ω"\nW 0,4 0,6 8,6', '2000 rad/s\'de seri yük'],
        ['Yükün 30 Ω\'undaki güç.', r`I_{rms}^2 = \frac{60^2}{60^2+60^2} = 0.5\ \text{A}^2,\qquad P = 0.5\times30 = 15\ \text{W}`],
        ['**Paralel yük.** 1000 rad/s\'de aynı $30-j40\\ \\Omega$ empedansı, admitans olarak yazılmış.', r`Y = \frac{1}{30-j40} = \frac{30+j40}{2500} \qquad = 0.012+j0.016\ \text{S}`],
        ['Demek ki direnç $1/0.012 = 83.3\\ \\Omega$, kondansatör $0.016/1000 = 16$ µF\'tır. 2000 rad/s\'de kondansatör kısmı iki katına çıkar.', r`Y = 0.012+j0.032\ \text{S} \qquad  \qquad  \qquad \Rightarrow\; Z = \frac{0.012-j0.032}{0.001168} \qquad = 10.27-j27.40\ \Omega`, 'V_s VAC 0,0 0,4 60 flip show="60 V RMS"\nR1 R 0,0 4,0 30\nL1 L 4,0 8,0 40m show="j80 Ω"\nR2 R 8,0 8,4 83.3\nW 8,0 12,0\nC1 C 12,0 12,4 16u\nW 0,4 12,4', '2000 rad/s\'de paralel yük'],
        ['Toplam empedans ve akım.', r`Z_{total} = 40.27+j52.60\ \Omega,\qquad I_{rms}^2 = \frac{3600}{4389} = 0.820\ \text{A}^2`],
        ['Yükün yalnızca gerçel kısmı güç harcar.', r`P = 0.820\times10.27 \qquad = 8.43\ \text{W}`],
      ],
      check_note: 'İlk kısmı sına: 30 Ω ve 40 Ω ile $\\sqrt{80^2+40^2} = 89.44$ ve $\\sqrt{30^2+10^2} = 31.62$. Bir frekansta eşit olan iki yük farklı devrelerdir; son iki cevap bunu gösterir.',
      check: ({ sim, C }) => { /* search R and X from the readings by brute force */ let best = [1e9]; for (let R = 1; R < 90; R += .1) for (let X = 1; X < 90; X += .1) { const e = Math.abs(3000 / Math.hypot(R + 50, X) - 33.54) + Math.abs(3000 / Math.hypot(R, X - 50) - 94.87); if (e < best[0]) best = [e, R, X]; } const [, R, X] = best, V = 60 * Math.SQRT2, box = `V1 VAC 0,0 0,4 ${V}
R1 R 0,0 4,0 30
L1 L 4,0 8,0 40m
W 0,4 12,4
GND 0,4
`; const s1 = sim(box + 'R2 R 8,0 8,2 30\nC1 C 8,2 8,4 25u'), s2 = sim(box + 'R2 R 8,0 8,4 83.3333\nW 8,0 12,0\nC1 C 12,0 12,4 16u'); const y = C.inv([R, -X]), eq = Math.abs(1 / y[0] - 83.33) < 1; return [R, X, s1.ac(1000).s('R2')[0], s1.ac(2000).s('R2')[0], eq ? s2.ac(2000).s('R2')[0] : NaN]; } },
  ],
});
})();
