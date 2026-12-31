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
  intro: 'Şebeke gerilimi, radyo sinyalleri ve hoparlörlere uygulanan sinyaller sinüs dalgalarıyla ifade edilir. Bu derste, bir sinüs dalgasının R, L ve C\'den oluşan her devrede neden sinüs biçimini koruduğu açıklanmaktadır. Ayrıca karmaşık sayılar yardımıyla, bu devrelerdeki türevli denklemlerin DC devrelerden bilinen cebirsel denklemlere nasıl dönüştürüldüğü gösterilmektedir.',
  goals: [
    'Bir grafikten genliği, frekansı ve fazı okumak ve hangi dalganın ileride olduğunu belirlemek',
    'Karmaşık sayılarla dik ve kutupsal biçimde hesap yapmak',
    'Sinüs dalgalarını fazörlere, fazörleri sinüs dalgalarına dönüştürmek',
    '$R$, $j\\omega L$ ve $1/(j\\omega C)$ empedanslarını türetmek ve kullanmak',
    'Bölücü bağıntılarını, düğüm gerilimleri yöntemini, Thévenin eşdeğerini ve süperpozisyonu fazörlerle uygulamak',
    'Etkin değeri (RMS), ortalama gücü ve güç katsayısını hesaplamak',
    'Maksimum güç için yükü, güç katsayısının düzeltilmesi için kondansatörü seçmek',
  ],
  prereqs: [
    { title: 'Çember üzerinde sinüs ve kosinüs', body: [
      r`Merkezi orijinde, yarıçapı 1 olan bir çember alınsın. Çember üzerindeki bir nokta, sağdaki $(1,0)$ noktasından başlayarak saat yönünün tersine hareket etsin. Noktayı merkeze birleştiren doğru $x$ açısı kadar döndüğünde noktanın koordinatları şunlardır:`,
      { eq: r`(\cos x,\ \sin x)` },
      'İki fonksiyonun tanımı budur: **kosinüs noktanın yatay, sinüs düşey koordinatıdır**. Sol ve aşağı yönler negatif alınır.',
      { phasor: { items: [{ m: 0, a: 0 }, { m: 1, a: 35, name: 'nokta', c: 1 }, { m: cosd(35), a: 0, from: 0, name: 'cos x', c: 2 }, { m: sind(35), a: 90, from: 2, name: 'sin x', c: 3 }], alt: 'Yarıçapı 35 derecelik açıyla çizilmiş birim çember. Yarıçapın yatay bileşeni cos x, düşey bileşeni sin x\'tir.' }, cap: 'Yatay okun uzunluğu $\\cos x$, düşey okun uzunluğu $\\sin x$\'tir.' },
      { h: 'Radyan' },
      r`Bir açı, yarıçapı 1 olan çember üzerinde **alınan yolun uzunluğu** ile ölçülebilir. Bu sayı, açının radyan cinsinden değeridir. Tam bir tur, çemberin çevresinin tamamına karşılık gelir.`,
      { eq: r`360^\circ = 2\pi\ \text{rad},\qquad 1\ \text{rad} = \frac{180^\circ}{\pi} = 57.3^\circ` },
      { table: [['Açı', '0°', '30°', '45°', '60°', '90°', '180°'], ['radyan', '0', '0.524', '0.785', '1.047', '1.571', '3.142'], ['cos', '1', '0.866', '0.707', '0.5', '0', '−1'], ['sin', '0', '0.5', '0.707', '0.866', '1', '0']] },
      { derive: [
        [r`\cos^2x+\sin^2x = 1`, 'Dik kenarları $\\cos x$ ve $\\sin x$, hipotenüsü 1 olan üçgende Pisagor teoremi uygulanır.'],
        [r`\cos(-x) = \cos x,\qquad \sin(-x) = -\sin x`, 'Hareket saat yönünde olursa noktanın yatay koordinatı aynı kalır, düşey koordinatının işareti değişir.'],
        [r`\tan x = \frac{\sin x}{\cos x}`, 'Düşey koordinatın yatay koordinata oranı, merkezden noktaya çizilen doğrunun eğimidir. Hesap makinesindeki $\\tan^{-1}$ (veya arctan) tuşu, eğimden açıyı verir.'],
      ] },
      { ask: { q: 'Çember üzerinde $(0.6,\\,0.8)$ noktası verilmiştir. Bu noktanın açısı kaç derecedir?', ans: 53.13, unit: '°', why: r`$\tan^{-1}(0.8/0.6) = 53.13^\circ$ bulunur. 53.13° ve 36.87° açıları 3-4-5 üçgenine aittir ve devre sorularında sık kullanılır.` } },
    ] },
    { title: 'Açıların toplamı', body: [
      r`$\cos(a+b)$ ifadesi, $\cos a+\cos b$ toplamına **eşit değildir**. Doğru ifade, şeklin döndürülmesiyle bulunur.`,
      { derive: [
        [r`P_b = \cos b\cdot(1,0)+\sin b\cdot(0,1)`, '$b$ açısındaki noktaya, $\\cos b$ kadar sağa ve $\\sin b$ kadar yukarı gidilerek ulaşılır.'],
        [r`(1,0)\to(\cos a,\sin a)`, 'Şeklin tamamı $a$ açısı kadar döndürülür. Sağa yönelen ok, $a$ açısındaki ok olur.'],
        [r`(0,1)\to(-\sin a,\cos a)`, 'Yukarı yönelen ok, $a+90^\\circ$ açısındaki ok olur. Çeyrek tur, (sağ, yukarı) bileşenlerini (−yukarı, sağ) bileşenlerine dönüştürür.'],
        [r`P_{a+b} = \cos b\,(\cos a,\sin a) \qquad +\sin b\,(-\sin a,\cos a)`, 'Döndürülmüş nokta, döndürülmüş okların aynı uzunluklarla toplanmasıyla elde edilir. Bu noktanın açısı $a+b$\'dir.'],
        [r`\cos(a+b) \qquad = \cos a\cos b-\sin a\sin b`, 'Noktanın yatay koordinatı yazılır.'],
        [r`\sin(a+b) \qquad = \sin a\cos b+\cos a\sin b`, 'Noktanın düşey koordinatı yazılır.'],
      ], title: 'Toplam formülleri' },
      { h: 'Toplam formüllerinin üç sonucu' },
      { derive: [
        [r`\sin x = \cos(x-90^\circ)`, 'Birinci formülde $b=-90^\\circ$ yazılır. Sinüs, çeyrek tur gecikmiş bir kosinüstür.'],
        [r`-\cos x = \cos(x\pm180^\circ)`, 'Yarım tur, işareti değiştirir.'],
        [r`\cos a\cos b \qquad = \tfrac12\bigl[\cos(a-b)+\cos(a+b)\bigr]`, 'Birinci formül $a+b$ ve $a-b$ için yazılır, iki eşitlik toplanır. Sinüs terimleri birbirini götürür.'],
        [r`\cos^2x = \tfrac12\left(1+\cos2x\right)`, 'Aynı işlem $a=b=x$ için yapılır; $\\cos0 = 1$\'dir. Bu sonuç güç hesabında kullanılacaktır.'],
      ] },
      { ask: { q: r`$5\sin(\omega t+30^\circ)$ ifadesini $5\cos(\omega t+\varphi)$ biçiminde yazınız. $\varphi$ kaç derecedir?`, ans: -60, unit: '°', why: r`90° çıkarılır: $30^\circ-90^\circ = -60^\circ$.` } },
    ] },
    { title: 'Bir kosinüs ile bir sinüsün tek bir kosinüs olarak yazılması', body: [
      r`$A\cos x+B\sin x$ toplamı yine tek bir kosinüstür. Kanıta sonuçtan, yani tek kosinüsten başlanır.`,
      { derive: [
        [r`M\cos(x-\delta) \qquad = M\cos\delta\,\cos x \qquad +M\sin\delta\,\sin x`, 'Toplam formülü uygulanır.'],
        [r`A = M\cos\delta,\qquad B = M\sin\delta`, 'Bu iki eşitlik sağlanırsa ifade $A\\cos x+B\\sin x$ ile aynı olur.'],
        [r`M = \sqrt{A^2+B^2}`, 'İki eşitliğin de karesi alınır ve toplanır. $\\cos^2\\delta+\\sin^2\\delta = 1$\'dir.'],
        [r`\tan\delta = \frac BA`, 'İkinci eşitlik birinciye bölünür.'],
      ] },
      r`Örnek: $6\cos x+8\sin x = 10\cos(x-53.13^\circ)$.`,
      { trap: r`Hesap makinesi $\tan^{-1}$ için yalnızca $-90^\circ$ ile $90^\circ$ arasında bir değer verir. $A$ negatifse $(A,B)$ noktası düzlemin sol yarısındadır ve bulunan açıya 180° eklenmelidir. $-6\cos x+8\sin x$ için hesap makinesi $-53.13^\circ$ verir, doğru açı ise $126.87^\circ$'dir.` },
      { ask: { q: r`$5\cos x+12\sin x$ ifadesinin genliği kaçtır?`, ans: 13, unit: '', why: r`$\sqrt{25+144} = 13$ bulunur. Genlik 17 değildir, çünkü iki terim tepe değerlerine aynı anda ulaşmaz.` } },
    ] },
    { title: 'Sinüs ve kosinüsün eğimleri', body: [
      r`Bir nokta çember üzerinde 1 hızıyla hareket etsin. $x$ süresi sonunda alınan yolun uzunluğu $x$ olur, dolayısıyla nokta $x$ açısındadır.`,
      { derive: [
        [r`\text{konum} = (\cos x,\ \sin x)`, 'Tanım gereğidir.'],
        [r`\text{hız} = (-\sin x,\ \cos x)`, 'Çember üzerindeki hareketin yönü, merkezden noktaya çizilen doğruya her zaman diktir. Bu nedenle hız vektörü, konum vektörünün çeyrek tur döndürülmüş hâlidir. Uzunluğu, hızın büyüklüğüne, yani 1\'e eşittir.'],
        [r`\frac{d}{dx}\cos x = -\sin x,\qquad \frac{d}{dx}\sin x = \cos x`, 'Yatay yöndeki hız, yatay koordinatın eğimidir. Düşey yön için de aynı durum geçerlidir.'],
        [r`\frac{d}{dt}\cos(\omega t+\varphi) \qquad = -\omega\sin(\omega t+\varphi)`, 'Dönme $\\omega$ kat hızlı olursa bütün değişim hızları da $\\omega$ katına çıkar.'],
      ] },
      'Bu sonuç yalnızca radyan cinsinden açılar için geçerlidir. Açı derece cinsinden alınsaydı çember üzerindeki hız 1 olmazdı.',
    ] },
    { title: 'Önceki derslerden', body: [
      r`- **Kondansatör** ([5. ders](#/lesson/s5/0)): $i = C\,\frac{dv}{dt}$.
- **İndüktör** ([Bu turun 1. dersi](#/lesson/t1/0)): $v = L\,\frac{di}{dt}$.
- **Üstel fonksiyon** ([6. ders](#/lesson/s6/0)): $e^{kt}$'nin eğimi $k\,e^{kt}$'dir ve $e^0 = 1$'dir. Bir eğri, başlangıç değeri ve eğim kuralıyla tam olarak belirlenir.
- **Geçici durum** ([6. ders](#/lesson/s6/3)): dirençli bir devrede kaynak yoksa gerilimler ve akımlar zamanla söner.
- **Yöntemler** ([3. ders](#/lesson/s3/0), [4. ders](#/lesson/s4/0)): düğüm gerilimleri yöntemi, süperpozisyon ve Thévenin eşdeğeri. Bu yöntemler yalnızca Kirchhoff yasalarına ve gerilimi akımıyla orantılı olan elemanlara dayanır.`,
    ] },
  ],
  sections: [
    { title: 'Sinüs dalgası', body: [
      'Bir kol sabit hızla döndürülür ve üzerindeki noktanın yüksekliği, hareket eden bir kâğıt şeride çizilirse bir sinüs dalgası elde edilir.',
      { iso: 'crank', alt: 'Bir kol, üzerinde iki pim bulunan bir çarkı döndürür. Her pim, kâğıt şerit üzerine bir sinüs dalgası çizer.', cap: 'Aynı çark üzerinde iki pim vardır. Çarkı adım adım döndürünüz: her pim kendi yüksekliğini kâğıda çizer. Ardından 2 numaralı pimin yerini kaydırıcıyla değiştiriniz ve dalgasının, 1 numaralı pimin dalgasına göre nasıl kaydığını gözlemleyiniz. Bu kayma fazdır.' },
      r`Elektrik santrallerindeki jeneratörlerde de benzer bir durum vardır: dönen bir mıknatıs, sinüs biçiminde değişen bir gerilim üretir. Ortak bir referans kullanmak amacıyla bu dalgaların tümü **kosinüs** olarak yazılır.`,
      { eq: r`v(t) = V_m\cos(\omega t+\varphi)` },
      { table: [['Simge', 'Ad', 'Birim', 'Çarktaki karşılığı'], ['$V_m$', 'genlik veya tepe değeri', 'V', 'pimin merkeze uzaklığı'], ['$\\omega$', 'açısal frekans', 'rad/s', 'bir saniyede dönülen açı'], ['$T$', 'periyot', 's', 'bir turun süresi'], ['$f$', 'frekans', 'Hz = 1/s', 'bir saniyedeki tur sayısı'], ['$\\varphi$', 'faz', '° veya rad', '$t=0$ anındaki açı']] },
      { derive: [
        [r`f = \frac1T`, 'Bir tur saniyenin ellide biri kadar sürüyorsa bir saniyede 50 tur tamamlanır.'],
        [r`\omega = 2\pi f = \frac{2\pi}{T}`, 'Her tur $2\\pi$ radyandır. Frekansı $f = 50$ Hz olan şebekede $\\omega = 314$ rad/s\'dir.'],
      ] },
      { h: 'Faz, ileri faz ve geri faz' },
      'Aynı frekanslı iki dalga arasında zaman kayması olabilir. Tepe değerine **önce** ulaşan dalga ileridedir, diğeri geridedir.',
      { plot: { x: [0, 25], y: [-11, 11], xl: 't (ms)', yl: 'gerilim (V)', alt: 'Periyodu 20 milisaniye olan iki kosinüs dalgası. Birincisi tepe değerine 0\'da, ikincisi 2.5 milisaniyede ulaşır.', series: [{ name: '$v_1 = 10\\cos\\omega t$', f: t => 10 * Math.cos(2 * PI * t / 20), c: 1 }, { name: '$v_2 = 7\\cos(\\omega t-45^\\circ)$', f: t => 7 * Math.cos(2 * PI * t / 20 - PI / 4), c: 2 }], marks: [{ x: 20, y: 10, label: 'v_1 tepesi', side: 'l' }, { x: 22.5, y: 7, label: '', side: 'r' }] }, cap: '$v_2$, tepe değerine $v_1$\'den 2.5 ms sonra ulaşır. Bu süre periyodun sekizde biridir, dolayısıyla $v_2$ 45° geridedir.' },
      { derive: [
        [r`\omega t_p+\varphi = 0`, 'Bir kosinüs, açısının sıfır olduğu anda tepe değerini alır. Bu an $t_p$ ile gösterilir.'],
        [r`\varphi = -\omega t_p = -360^\circ\,\frac{t_p}{T}`, 'Tepe değerine $t=0$\'dan **sonra** ulaşılması, fazın negatif olduğunu gösterir. Grafikte faz $-360^\\circ\\times2.5/20 = -45^\\circ$\'dir.'],
        [r`\Delta\varphi = 360^\circ\,\frac{\Delta t}{T}`, 'Aynı bağıntı, iki tepe arasındaki süreden iki dalga arasındaki açıyı verir.'],
      ], title: 'Grafikten faz açısının bulunması' },
      { trap: r`İki faz karşılaştırılmadan önce her iki dalga da pozitif genlikli kosinüs olarak yazılmalıdır. $\sin$, $-90^\circ$ eklenerek $\cos$ olarak yazılır; eksi işareti ise $\pm180^\circ$'ye karşılık gelir. Karşılaştırma ancak iki dalganın frekansı aynıysa anlamlıdır.` },
      { trap: r`$\cos(1000t+30^\circ)$ ifadesinde birinci terim **radyan**, ikinci terim derece cinsindendir. Sayısal değer bulmak için terimlerden biri diğerinin birimine çevrilmelidir. $t=1$ ms anında açı $1\ \text{rad}+30^\circ = 57.3^\circ+30^\circ = 87.3^\circ$'dir.` },
      { ask: { q: r`$v = 4\cos(\omega t+20^\circ)$ ve $i = 3\sin(\omega t+50^\circ)$ veriliyor. Hangi dalga kaç derece ileridedir?`, options: ['$i$, 30° ileridedir', '$v$, 60° ileridedir', '$i$, 60° ileridedir', '$v$, 30° ileridedir'], answer: 1, why: r`$3\sin(\omega t+50^\circ) = 3\cos(\omega t-40^\circ)$ yazılır. $-40^\circ$ ile $+20^\circ$ arasındaki fark 60°'dir ve $v$'nin fazı daha büyüktür.`, wrong: ['Burada bir sinüs ile bir kosinüs doğrudan karşılaştırılmıştır. Önce sinüs, kosinüse çevrilmelidir.', '', 'Açının büyüklüğü doğrudur. Ancak fazı büyük olan dalga ileridedir.', 'Önce sinüs, 90° çıkarılarak kosinüse çevrilmelidir.'] } },
    ] },
    { title: 'Sinüs kaynağına verilen tepki', body: [
      r`Bir sinüs kaynağı, seri bir direnç ve kondansatöre bağlanmıştır. Bu devrede $v_C$'nin zamanla değişimi incelenmektedir.`,
      { fig: 'V_s VAC 0,0 0,4 V_s flip show="V_m cos ωt" name=""\nR1 R 0,0 5,0 R name="" i="i"\nC1 C 5,0 5,4 C name="" v="v\u00a0"\nW 0,4 5,4', alt: 'V_m cos omega t sinüs kaynağı, R direnci ve gerilimi v olan C kondansatörü seri bağlıdır' },
      { derive: [
        [r`V_m\cos\omega t = R\,i+v`, 'Çevreye KGY uygulanır.'],
        [r`V_m\cos\omega t = RC\,\frac{dv}{dt}+v`, '$i = C\\,\\frac{dv}{dt}$ olduğundan bu denklem elde edilir.'],
      ], title: 'Devrenin denklemi' },
      r`Kendisi ile eğiminin $RC$ katının toplamı bir kosinüs olan bir $v$ fonksiyonu aranmaktadır. Sinüsün eğimi kosinüs, kosinüsün eğimi ise (negatif) sinüstür ve $\omega$ değişmez. Bu nedenle ikisinin toplamı bir çözüm olabilir. Başka frekanslı bir fonksiyon ise çözüm olamaz.`,
      { derive: [
        [r`v = A\cos\omega t+B\sin\omega t`, 'Çözüm için bu biçim önerilir. $A$ ve $B$ bilinmeyen sayılardır.'],
        [r`\frac{dv}{dt} = -\omega A\sin\omega t+\omega B\cos\omega t`, 'Önerilen çözümün eğimi alınır.'],
        [r`V_m\cos\omega t \qquad = (xB+A)\cos\omega t \qquad +\,(B-xA)\sin\omega t`, 'İkisi de denklemde yerine yazılır ve terimler düzenlenir. $\\omega RC$ yerine $x$ yazılmıştır.'],
        [r`xB+A = V_m,\qquad B-xA = 0`, 'Eşitlik her an sağlanmalıdır. $t=0$\'da sinüs 0\'dır; buradan birinci denklem elde edilir. Çeyrek periyot sonra kosinüs 0\'dır; buradan ikinci denklem elde edilir.'],
        [r`B = xA,\qquad A = \frac{V_m}{1+x^2}`, 'Denklemler çözülür.'],
        [r`v = \frac{V_m}{\sqrt{1+x^2}}\,\cos\left(\omega t-\delta\right)`, 'Sonuç tek bir kosinüs olarak yazılır: $\\sqrt{A^2+B^2} = A\\sqrt{1+x^2}$.'],
        [r`\tan\delta = \frac BA = x = \omega RC`, 'Kondansatör gerilimi kaynaktan geridedir.'],
      ], title: 'Kosinüs ve sinüs toplamı biçiminde çözüm' },
      r`Sayısal örnek olarak $V_m = 10$ V, $R = 750\ \Omega$, $C = 1\ \mu$F ve $\omega = 1000$ rad/s alınırsa $x = 0.75$, $A = 6.4$ V, $B = 4.8$ V ve $v = 8\cos(\omega t-36.87^\circ)$ V bulunur.`,
      { h: 'Kondansatörün başlangıç geriliminin etkisi' },
      r`Bulunan çözümün $t=0$'daki değeri, kondansatörün gerçek başlangıç gerilimine eşit olmayabilir. Gerçek gerilim $v_{real}$, aradaki fark $d = v_{real}-v$ ile gösterilsin.`,
      { derive: [
        [r`RC\,\frac{dd}{dt}+d \qquad = V_m\cos\omega t-V_m\cos\omega t \qquad = 0`, 'İki gerilim de aynı denklemi sağlar. Denklemler taraf tarafa çıkarılırsa kaynak terimi sadeleşir.'],
        [r`d(t) = d(0)\,e^{-t/RC}`, 'Bu, 6. derste elde edilen boşalma denklemidir. Fark, birkaç zaman sabiti içinde söner.'],
      ] },
      { key: 'Dirençli bir devrede, başlangıç koşulları ne olursa olsun, birkaç zaman sabitinden sonra **her gerilim ve akım, kaynakla aynı frekansta bir sinüs dalgasıdır**. Devrenin farklı yerlerindeki büyüklükler yalnızca genlik ve faz bakımından farklıdır. Bu duruma **sinüzoidal kalıcı durum** veya AC kalıcı durum denir.' },
      { explore: { title: 'Başlangıç koşullarının etkisinin sönmesi', text: 'Çözücü, gerçek devreyi $t=0$\'dan başlayarak hesaplamaktadır. Kesikli eğri, yukarıdaki formülün verdiği sinüs dalgasıdır.', params: [{ k: 'v0', label: '$t=0$\'da kondansatör gerilimi', min: -10, max: 10, step: 1, val: -10, unit: 'V' }, { k: 'w', label: 'Açısal frekans $\\omega$', min: 400, max: 3000, step: 100, val: 1000, unit: 'rad/s' }, { k: 'R', label: 'Direnç', min: 250, max: 4000, step: 250, val: 2000, unit: 'Ω' }], live: false, circuit: rcSrc, alt: 'Sinüs kaynağı, direnç ve 1 mikrofaradlık kondansatör',
        read: p => { const x = p.w * p.R * 1e-6; return [['$\\omega RC$', x.toFixed(2)], ['Zaman sabiti', p.R * 1e-6, 's'], ['$v_C$\'nin genliği', 10 / Math.hypot(1, x), 'V'], ['Gecikme', (Math.atan(x) * 180 / PI).toFixed(1) + '°']]; },
        plot: p => { const s = rcRun(p), x = p.w * p.R * 1e-6; return { x: [0, 20], y: [-11, 11], xl: 't (ms)', yl: 'gerilim (V)', alt: 'Kaynak gerilimi, gerçek kondansatör gerilimi ve kalıcı durumdaki sinüs dalgası', series: [{ name: 'kaynak', f: t => 10 * Math.cos(p.w * t * 1e-3), c: 4 }, { name: 'gerçek $v_C$', pts: s.t.map((t, k) => [t * 1e3, s.frames[k].vd('C1')]), c: 1 }, { name: 'kalıcı durum sinüsü', f: t => 10 / Math.hypot(1, x) * Math.cos(p.w * t * 1e-3 - Math.atan(x)), c: 2, dash: 1 }] }; },
        note: p => p.w * p.R * 1e-6 > 3 ? 'Kaynak gerilimi, bu devrenin zaman sabitine göre çok hızlı değişmektedir. Kondansatördeki dalganın genliği küçüktür ve dalga yaklaşık 90° geridedir.' : 'İki eğri birkaç zaman sabitinden sonra çakışır. Frekans artırıldığında kondansatör geriliminin genliği azalır, gecikme açısı artar.' } },
      r`Bu yöntem doğru sonuç verir, ancak tek bir gerilim için iki bilinmeyenin bulunmasını gerektirir. Bu tür üç eleman içeren bir devrede işlemler çok uzar. Karmaşık sayılar, daha kısa bir yöntem sağlar.`,
      { ask: { q: r`$V_m = 20$ V, $R = 4$ kΩ, $C = 0.5$ µF ve $\omega = 500$ rad/s için $v_C$'nin kalıcı durumdaki genliği kaçtır?`, ans: 14.14, unit: 'V', why: r`$\omega RC = 1$ olduğundan genlik $20/\sqrt2 = 14.14$ V, gecikme açısı 45°'dir.` } },
    ] },
    { title: 'Karmaşık sayıların temelleri', body: [
      r`Bir sinüs dalgası **iki** sayıyla belirlenir: genlik ve faz. Bu nedenle iki kısımdan oluşan ve bilinen cebir kurallarına uyan bir sayı türü kullanmak yararlıdır.`,
      r`Karesi $-1$ olan bir gerçel sayı yoktur. Bu nedenle karesi bu değere eşit olan yeni bir sayı tanımlanır ve $j$ ile gösterilir. (Matematikte $i$ simgesi kullanılır. Devre analizinde $i$ akımı gösterir.)`,
      { eq: r`j^2 = -1` },
      r`$a$ ve $b$ gerçel sayılar olmak üzere $z = a+jb$ biçimindeki sayıya **karmaşık sayı** denir. $a$ **gerçel kısım**, $b$ **sanal kısımdır**. $b$'nin kendisinin de gerçel bir sayı olduğuna dikkat edilmelidir. “Sanal” adı, bu sayıların gerçekte bulunmadığı anlamına gelmez.`,
      { h: 'Dört işlem: cebir kuralları ve bir ek kural' },
      { derive: [
        [r`(3+j4)+(1-j2) = 4+j2`, 'Gerçel kısımlar kendi aralarında, sanal kısımlar kendi aralarında toplanır.'],
        [r`(3+j4)(1-j2) \qquad = 3-j6+j4-j^2\,8`, 'Parantezler bilinen kurallarla açılır.'],
        [r`= 3+8-j2 = 11-j2`, '$j^2$ yerine $-1$ yazılır, böylece $-j^2\\,8 = +8$ olur.'],
        [r`\frac1j = \frac{j}{j\cdot j} = -j`, 'Pay ve payda $j$ ile çarpılır. Bu sonuç ileride sık sık kullanılacaktır.'],
      ] },
      { h: 'Bölme' },
      r`Sanal kısmın işareti değiştirildiğinde $z^* = a-jb$ **eşleniği** elde edilir. Bir sayının eşleniğiyle çarpımı $j$ içermez:`,
      { derive: [
        [r`(a+jb)(a-jb) = a^2-j^2b^2 \qquad = a^2+b^2`, 'Çapraz terimler birbirini götürür.'],
        [r`\frac{10}{3+j4} = \frac{10\,(3-j4)}{(3+j4)(3-j4)}`, 'Bölme işleminde pay ve payda, paydanın eşleniğiyle çarpılır.'],
        [r`= \frac{30-j40}{25} = 1.2-j1.6`, 'Payda artık gerçel bir sayıdır.'],
      ] },
      { h: 'Karmaşık düzlem' },
      r`Karmaşık bir sayı, düzlemde bir noktayla gösterilebilir: $a$ yatay, $b$ düşey eksende alınır. Orijinden bu noktaya bir ok çizilir. İki sayının toplamı, okların uç uca eklenmesiyle bulunur.`,
      { phasor: { items: [{ m: 5, a: 53.13, name: '3+j4', c: 1 }, { m: Math.hypot(1, 2), a: -63.43, from: 0, name: '1−j2', c: 2 }, { m: Math.hypot(4, 2), a: 26.57, name: '4+j2', c: 3 }], alt: '3 artı j4 oku, bu okun ucundan başlayan 1 eksi j2 oku ve toplamları olan 4 artı j2 oku' }, cap: 'Okların uç uca eklenmesi: $(3+j4)+(1-j2) = 4+j2$.' },
      { derive: [
        [r`|z| = \sqrt{a^2+b^2}`, 'Okun uzunluğuna **büyüklük** denir. Pisagor teoreminden bulunur.'],
        [r`|z|^2 = z\,z^*`, 'Bu, bölme işleminde elde edilen sayının aynısıdır.'],
        [r`\text{açı: } \tan\theta = \frac ba`, 'Açı, gerçel eksenden başlanarak saat yönünün tersine ölçülür. Düzlemin sol yarısında, hesap makinesinin verdiği değere 180° eklenir.'],
      ], title: 'Uzunluk ve açı' },
      { trap: r`Bir toplamın büyüklüğü, büyüklüklerin toplamına **eşit değildir**. $|3+j4| = 5$'tir, 7 değildir. Bu nedenle AC devrelerinde, bir çevredeki voltmetre değerleri doğrudan toplanamaz.` },
      { ask: { q: r`$\dfrac{50}{4-j3}$ sayısının gerçel kısmı kaçtır?`, ans: 8, unit: '', why: r`$\dfrac{50(4+j3)}{16+9} = 8+j6$.` } },
      { ask: { q: r`$-3+j3$ sayısının açısı kaçtır?`, ans: 135, unit: '°', why: r`Nokta, düzlemin sol üst bölgesindedir. Hesap makinesi $-45^\circ$ verir; bu değere 180° eklenir.` } },
    ] },
    { title: 'Kutupsal biçim ve Euler formülü', body: [
      r`Bir ok, $r$ uzunluğu ve $\theta$ açısıyla da belirtilebilir. Gerçel kısmı $r\cos\theta$, sanal kısmı $r\sin\theta$'dır.`,
      { eq: r`z = r\,(\cos\theta+j\sin\theta) = r\angle\theta` },
      r`$r\angle\theta$ kısa yazımı “$r$ açı $\theta$” diye okunur ve bu yazıma **kutupsal biçim** denir.`,
      { h: 'Çarpmanın geometrik anlamı: döndürme ve uzatma' },
      { derive: [
        [r`(\cos a+j\sin a)(\cos b+j\sin b)`, 'Uzunluğu 1 olan iki ok alınır.'],
        [r`\text{gerçel: }\cos a\cos b-\sin a\sin b`, 'Parantezler açılır. Eksi işareti $j^2=-1$ eşitliğinden gelir.'],
        [r`\text{sanal: }\sin a\cos b+\cos a\sin b`, '$j$ içeren iki çapraz terim sanal kısmı oluşturur.'],
        [r`= \cos(a+b)+j\sin(a+b)`, 'Bunlar iki toplam formülüdür. **Açılar toplanır.**'],
        [r`r_1\angle a\,\cdot\,r_2\angle b = r_1r_2\,\angle(a+b)`, 'Uzunluklar gerçel çarpanlardır ve birbiriyle çarpılır.'],
        [r`\frac{r_1\angle a}{r_2\angle b} = \frac{r_1}{r_2}\,\angle(a-b)`, 'Bölme, çarpmanın ters işlemidir.'],
      ], title: 'Açıların toplanmasının nedeni' },
      r`Buna göre $r\angle\theta$ ile çarpmak, **oku $r$ kat uzatmak ve $\theta$ kadar döndürmek** anlamına gelir. Özel olarak $j = 1\angle90^\circ$'dir. $j$ ile çarpma, saat yönünün tersine çeyrek turdur. İki çeyrek tur yarım tur eder; bu da $j^2=-1$ eşitliğine karşılık gelir. Böylece başta verilen kural geometrik bir anlam kazanır.`,
      { explore: { title: 'İki karmaşık sayının çarpımı', text: 'Birinci sayı $2\\angle30^\\circ$ olarak sabittir. İkinci sayıyı seçiniz ve çarpımın nasıl değiştiğini gözlemleyiniz.', params: [{ k: 'm', label: 'İkinci sayının uzunluğu', min: 0.5, max: 2, step: 0.1, val: 1.5 }, { k: 'a', label: 'İkinci sayının açısı (°)', min: -180, max: 180, step: 5, val: 60 }],
        read: p => { const z = C.mul(C.polar(2, 30), C.polar(p.m, p.a)); return [['Çarpım (kutupsal)', `${+(2 * p.m).toFixed(2)}∠${C.deg(z).toFixed(0).replace('-', '−')}°`], ['Çarpım (dik)', BCC.cshow([+z[0].toFixed(2), +z[1].toFixed(2)])]]; },
        phasor: p => ({ max: 4, items: [{ m: 2, a: 30, name: 'z', c: 1 }, { m: p.m, a: p.a, name: 'w', c: 2 }, { m: 2 * p.m, a: 30 + p.a, name: 'zw', c: 3 }] }),
        note: p => p.a === 90 ? 'Dönme çeyrek turdur. Uzunluk 1 olsaydı işlem, $j$ ile çarpma olurdu.' : p.a === 0 ? 'Açı sıfırdır. Ok yalnızca uzar, dönmez. Çarpan, pozitif bir gerçel sayıdır.' : `$z$ oku ${p.a}° döndürülmüş ve ${p.m} kat uzatılmıştır.` } },
      { h: 'Uygun biçimin seçilmesi' },
      { table: [['İşlem', 'Uygun biçim', 'Neden'], ['toplama veya çıkarma', '$a+jb$', 'kısımlar ayrı ayrı toplanır'], ['çarpma veya bölme', '$r\\angle\\theta$', 'uzunluklar çarpılır, açılar toplanır']] },
      { h: 'Euler formülü' },
      r`Bu sayılar **çarpıldığında** açıları **toplanır**. Üstel fonksiyon da aynı özelliğe sahiptir: $e^a\cdot e^b = e^{a+b}$. Bu benzerliğin nedeni, eğim incelenerek bulunur.`,
      { derive: [
        [r`g(x) = \cos x+j\sin x`, '$x$ açısındaki, uzunluğu 1 olan ok alınır; $x$ radyan cinsindendir.'],
        [r`\frac{dg}{dx} = -\sin x+j\cos x`, 'Her kısmın eğimi alınır.'],
        [r`= j\,(\cos x+j\sin x) = j\,g(x)`, 'Sağlama: $j\\cdot j\\sin x = -\\sin x$. Eğim, fonksiyonun değerinin $j$ katıdır.'],
        [r`g(0) = 1`, 'Başlangıç değeri yazılır.'],
        [r`g(x) = e^{jx}`, 'Başlangıç değeri 1 olan ve eğimi kendi değerinin $k$ katına eşit olan fonksiyon $e^{kx}$\'tir (6. ders). Burada $k=j$\'dir. $e^{jx}$ bu özellikle tanımlanır. Açıların toplanması kuralının da gösterdiği gibi, üslü sayılara ilişkin bütün kurallar geçerliliğini korur.'],
      ], title: 'Euler formülünün türetilmesi' },
      { key: r`$e^{jx} = \cos x+j\sin x$

$e^{jx}$, $x$ açısındaki, uzunluğu 1 olan bir oktur. Buna göre $r\angle\theta$ ile $r\,e^{j\theta}$ aynı sayıdır.` },
      r`Formül, eğim kullanılmadan sayısal olarak da kontrol edilebilir. Gerçel üslerde olduğu gibi, büyük $n$ değerleri için $e^{jx}$ yaklaşık olarak $\left(1+\frac{jx}{n}\right)^n$ olmalıdır. Her $1+\frac{jx}{n}$ çarpanı, küçük $\frac xn$ açısında, uzunluğu yaklaşık 1 olan bir oktur. Bu çarpanlardan $n$ tanesi çarpıldığında açıların toplamı $x$ olur. Sonuç, $x$ açısındaki oktur.`,
      { ask: { q: r`$\left(2\angle40^\circ\right)\cdot\left(3\angle{-100^\circ}\right) = 6\angle\theta$ eşitliğinde $\theta$ kaçtır?`, ans: -60, unit: '°', why: r`$40^\circ-100^\circ = -60^\circ$.` } },
      { ask: { q: r`$10\,e^{j\,30^\circ}$ sayısının sanal kısmı kaçtır?`, ans: 5, unit: '', why: r`$10\sin30^\circ = 5$.` } },
    ] },
    { title: 'Fazörler', body: [
      r`$V_m\,e^{j(\omega t+\varphi)}$ oku ele alınsın. Bu ok zamanla $\omega$ açısal hızıyla döner. Gerçel kısmı $V_m\cos(\omega t+\varphi)$'dir. Buna göre sinüs dalgası, **dönen bir okun gerçel eksen üzerindeki izdüşümüdür**.`,
      { video: 'phasor' },
      { derive: [
        [r`v(t) = \operatorname{Re}\left\{V_m\,e^{j(\omega t+\varphi)}\right\}`, 'Re, “gerçel kısım” anlamına gelir.'],
        [r`= \operatorname{Re}\left\{V_m\,e^{j\varphi}\;e^{j\omega t}\right\}`, 'Üslü çarpım kuralı uygulanır. Dönme, ayrı bir çarpan olarak yazılmıştır.'],
        [r`V = V_m\,e^{j\varphi} = V_m\angle\varphi`, 'Diğer çarpan sabit bir karmaşık sayıdır. Genliği ve fazı, yani dalgaları birbirinden ayıran bütün bilgileri içerir. Bu sayıya $v(t)$\'nin **fazörü** denir.'],
      ], title: 'Dönme çarpanının ayrılması' },
      { key: r`$v(t) = V_m\cos(\omega t+\varphi)\quad\longleftrightarrow\quad V = V_m\angle\varphi$

Büyük harf fazörü, yani zaman içermeyen bir karmaşık sayıyı gösterir. Küçük harf, zamana bağlı dalgayı gösterir. Bu derslerde fazörün uzunluğu **tepe** değerine eşittir ve referans kosinüstür.` },
      { h: 'Fazörlerle işlem yapılabilmesinin nedeni' },
      { derive: [
        [r`v_1+v_2 = \operatorname{Re}\{(V_1+V_2)\,e^{j\omega t}\}`, 'Bir toplamın gerçel kısmı, gerçel kısımların toplamına eşittir. Dalgaların $\\omega$ değerleri aynıysa **dalgaların toplamına, fazörlerin toplamı karşılık gelir**.'],
        [r`k\,v = \operatorname{Re}\{k\,V\,e^{j\omega t}\}`, 'Gerçel bir $k$ çarpanı için de aynı özellik geçerlidir.'],
        [r`\text{aynı dalga} \Rightarrow \text{aynı fazör}`, 'Eşit dalgalarda $t=0$ anında $V$ fazörlerinin gerçel kısımları eşittir. Çeyrek tur sonra izdüşüm, sanal kısmın eksi işaretlisine eşittir; bu nedenle sanal kısımlar da eşittir.'],
      ] },
      { example: 'dalgaların toplanması', text: r`$v = 6\cos(\omega t)+8\cos(\omega t+90^\circ)-3\sin(\omega t)$ ifadesini tek bir kosinüs olarak yazınız.`, steps: [
        ['Her terim kosinüs olarak yazılır ve fazörler belirlenir. $-3\\sin\\omega t = 3\\cos(\\omega t+90^\\circ)$\'dir, çünkü $\\sin$ için $-90^\\circ$, eksi işareti için $+180^\\circ$ alınır.', r`V = 6\angle0^\circ+8\angle90^\circ+3\angle90^\circ`],
        ['Fazörler dik biçimde toplanır.', r`V = 6+j8+j3 = 6+j11`],
        ['Sonuç kutupsal biçime dönüştürülür.', r`|V| = \sqrt{36+121} = 12.53,\qquad \varphi = \tan^{-1}\frac{11}{6} = 61.4^\circ`],
        ['Zaman bölgesine geçilir.', r`v = 12.53\cos(\omega t+61.4^\circ)`],
      ] },
      { h: 'Türevin bir çarpana dönüşmesi' },
      { derive: [
        [r`v = \operatorname{Re}\{V\,e^{j\omega t}\}`, 'Açısal frekansı $\\omega$ olan herhangi bir dalga alınır.'],
        [r`\frac{dv}{dt} = \operatorname{Re}\{V\,j\omega\,e^{j\omega t}\}`, '$e^{kt}$\'nin eğimi $k\\,e^{kt}$\'dir; burada $k = j\\omega$\'dır. $V$ zamana bağlı değildir.'],
        [r`\frac{dv}{dt}\quad\longleftrightarrow\quad j\omega\,V`, '$e^{j\\omega t}$\'nin katsayısı, eğimin fazörüdür.'],
      ], title: 'Türevin fazörü' },
      r`Sonuç, bilinen türevle karşılaştırılabilir: $j\omega V$, $\omega$ kat uzatılmış ve $+90^\circ$ döndürülmüş oktur. Bu ok $\omega V_m\cos(\omega t+\varphi+90^\circ) = -\omega V_m\sin(\omega t+\varphi)$ dalgasına karşılık gelir; bu da doğru eğimdir.`,
      { h: 'RC devresinin fazörlerle çözümü' },
      { derive: [
        [r`V_m\cos\omega t = RC\,\frac{dv}{dt}+v`, '2. bölümdeki denklem yazılır.'],
        [r`V_m = j\omega RC\,V+V`, 'Her terim fazörlerle yazılır.'],
        [r`V = \frac{V_m}{1+j\omega RC}`, 'Denklem çözülür. $V_m=10$ ve $\\omega RC=0.75$ için $V = \\frac{10}{1.25\\angle36.87^\\circ} = 8\\angle{-36.87^\\circ}$ bulunur. Bu, önceki sonuçla aynıdır.'],
      ] },
      { trap: r`$v(t) = 8\angle{-36.87^\circ}$ yazılmamalıdır. Sol taraf zamanla değişir, sağ taraf değişmez. Fazör, dalganın değerini değil, genliğini ve fazını belirtir. Ayrıca $\omega$ değerleri farklı olan fazörler toplanmamalıdır.` },
      { ask: { q: r`$v = 5\cos(200t+10^\circ)$ V ise $\frac{dv}{dt}$'nin genliği kaçtır?`, ans: 1000, unit: 'V/s', why: r`$|j\omega V| = 200\times5 = 1000$ V/s'dir; fazı 100°'dir.` } },
    ] },
    { title: 'Empedans', body: [
      r`Bu bölümde R, L ve C'nin eleman denklemleri fazörlerle yazılmaktadır. Her elemanda $i$ akımı, $v$ geriliminin + ucundan girer (pasif işaret kuralı).`,
      { fig: 'R1 R 0,0 0,4 R name="" v="V" i="I"\nL1 L 6,0 6,4 L name="" v="V" i="I"\nC1 C 12,0 12,4 C name="" v="V" i="I"', alt: 'Bir direnç, bir indüktör ve bir kondansatör; her birinde + ucu üstte olan V gerilimi ve üst uçtan giren I akımı gösterilmiştir' },
      { derive: [
        [r`v = R\,i\;\Rightarrow\;V = R\,I`, 'Direnç. Çarpan gerçeldir; gerilim ile akım aynı fazdadır.'],
        [r`v = L\,\frac{di}{dt}\;\Rightarrow\;V = j\omega L\,I`, 'İndüktör. Eğimin yerini $j\\omega$ çarpanı alır. $j$ çarpanı nedeniyle gerilim, akımdan 90° ileridedir.'],
        [r`i = C\,\frac{dv}{dt}\;\Rightarrow\;I = j\omega C\,V`, 'Kondansatör. Bu elemanda akım, gerilimden 90° ileridedir.'],
        [r`V = \frac{1}{j\omega C}\,I = -\frac{j}{\omega C}\,I`, 'Denklem $V$ için çözülür; $\\frac1j=-j$\'dir.'],
      ], title: 'Üç eleman için ortak bağıntı' },
      r`Üç denklem de Ohm yasası biçimindedir: $V = Z\,I$. $Z$ çarpanına **empedans** denir; birimi ohm'dur.`,
      { table: [['Eleman', '$Z$', 'Faz', 'çok düşük $\\omega$', 'çok yüksek $\\omega$'], ['R', '$R$', '$V$ ve $I$ aynı fazdadır', '$R$', '$R$'], ['L', '$j\\omega L$', '$I$, $V$\'den 90° geridedir', 'kısa devre', 'açık devre'], ['C', '$\\dfrac{1}{j\\omega C}$', '$I$, $V$\'den 90° ileridedir', 'açık devre', 'kısa devre']] },
      r`Düşük $\omega$ sütunu, DC devrelerde bilinen davranışla uyumludur. Yüksek $\omega$ değerlerinde indüktör akımın hızlı değişimini engeller, kondansatör ise hızlı değişen akımları geçirir.`,
      { video: 'impedance' },
      { h: 'Fazörler için Kirchhoff yasaları' },
      { derive: [
        [r`v_1+v_2+v_3 = 0 \qquad \Rightarrow\;V_1+V_2+V_3 = 0`, 'Dalgaların toplamına, fazörlerin toplamı karşılık gelir. Dalgaların toplamı her an sıfırsa fazörlerin toplamı da sıfırdır. Bir düğümdeki akımlar için de aynı durum geçerlidir.'],
        [r`V = Z_1I+Z_2I = (Z_1+Z_2)\,I`, 'Seri elemanlardan aynı akım geçer. Bu nedenle seri empedanslar toplanır.'],
      ] },
      { key: r`Kirchhoff yasaları geçerlidir ve her eleman $V = ZI$ bağıntısını sağlar. Bu nedenle **DC dirençli devreler için kullanılan bütün yöntemler AC için de geçerlidir**. Yalnızca gerçel sayıların yerine karmaşık sayılar kullanılır.` },
      { h: 'Direnç ve reaktans' },
      r`Genel olarak $Z = R+jX$'tir. Gerçel kısım $R$ dirençtir. Sanal kısım $X$'e **reaktans** denir. $X>0$ ise reaktans indüktif, $X<0$ ise kapasitiftir. $|Z|$, gerilim ve akım genliklerinin oranıdır. $Z$'nin açısı, gerilimin akımdan kaç derece ileride olduğunu gösterir.`,
      { example: 'seri RLC devresi', text: 'Kalıcı durumdaki akımı ve bütün gerilimleri bulunuz.', fig2: 'V_s VAC 0,0 0,4 100 flip show="100 cos(1000t) V"\nR1 R 0,0 4,0 30 i="i"\nL1 L 4,0 8,0 60m\nC1 C 8,0 8,4 50u\nW 0,4 8,4', alt: 'Birbirine seri 100 cos 1000 t voltluk kaynak, 30 ohm, 60 milihenri ve 50 mikrofarad', steps: [
        ['Elemanlar empedanslarla gösterilir. $\\omega L = 1000\\times0.06 = 60$ ve $\\frac{1}{\\omega C} = \\frac{1}{1000\\times50\\times10^{-6}} = 20$ bulunur.', r`Z_L = j60\ \Omega,\qquad Z_C = -j20\ \Omega`, 'V_s VAC 0,0 0,4 100 flip\nR1 R 0,0 4,0 30 i="I"\nL1 L 4,0 8,0 60m show="j60 Ω"\nC1 C 8,0 8,4 50u show="−j20 Ω"\nW 0,4 8,4', 'Aynı devrenin empedanslarla gösterimi'],
        ['Empedanslar toplanır.', r`Z = 30+j60-j20 = 30+j40 \qquad = 50\angle53.13^\circ\ \Omega`],
        ['Ohm yasası uygulanır.', r`I = \frac{100\angle0^\circ}{50\angle53.13^\circ} = 2\angle{-53.13^\circ}\ \text{A}`],
        ['Her elemanın gerilimi, $I$ ile elemanın empedansının çarpımıdır.', r`V_R = 60\angle{-53.13^\circ}\ \text{V}`],
        ['$j$ çarpanı, açıya 90° ekler.', r`V_L = 60\angle90^\circ\cdot2\angle{-53.13^\circ} \qquad = 120\angle36.87^\circ\ \text{V}`],
        ['$-j$ çarpanı, açıdan 90° çıkarır.', r`V_C = 20\angle{-90^\circ}\cdot2\angle{-53.13^\circ} \qquad = 40\angle{-143.13^\circ}\ \text{V}`],
        ['Zaman bölgesine geçilir.', r`i = 2\cos(1000t-53.13^\circ)\ \text{A}`],
      ] },
      { h: 'Fazör diyagramı' },
      'Seri devrede akım ortak olduğundan $I$ gerçel eksen üzerinde alınır. Bu durumda $V_R$ sağa, $V_L$ yukarıya, $V_C$ aşağıya yönelir. Oklar uç uca eklendiğinde toplamları $V_s$ olur.',
      { phasor: { items: [{ m: 0, a: 0 }, { m: 60, a: 0, from: 0, name: 'V_R', c: 1 }, { m: 120, a: 90, from: 1, name: 'V_L', c: 2 }, { m: 40, a: -90, from: 2, name: 'V_C', c: 3 }, { m: 100, a: 53.13, from: 0, name: 'V_s', c: 4 }], max: 135, alt: 'Sağa yönelen 60 voltluk V_R, yukarıya yönelen 120 voltluk V_L, aşağıya yönelen 40 voltluk V_C ve orijinden son uca çizilen 100 voltluk V_s' }, cap: 'Akım sağa yönelir. Son uç $60+j80$ noktasındadır ve orijine uzaklığı 100\'dür. $V_C$, $V_L$ ile çakışık görünür, çünkü ikisi ters yönlüdür.' },
      { trap: r`Elemanların gerilim genlikleri 60, 120 ve 40 V, kaynağınki ise 100 V'tur. Genliklerin toplamı 100 etmez, hatta $V_L$ kaynak geriliminden büyüktür. Bu bir çelişki değildir: üç dalga tepe değerlerine farklı anlarda ulaşır. Yalnızca fazörler toplanabilir. Bu konu [6. derste](#/lesson/t6/1) ayrıntılı olarak incelenmektedir.` },
      { explore: { title: 'Seri devrenin frekansa bağlı davranışı', text: 'Oklar, akım sağa yönelecek biçimde çizilmiştir.', params: [{ k: 'w', label: 'Açısal frekans $\\omega$', min: 200, max: 3000, step: 50, val: 1000, unit: 'rad/s' }, { k: 'R', label: 'Direnç', min: 10, max: 100, step: 5, val: 40, unit: 'Ω' }, { k: 'L', label: 'İndüktans', min: 10, max: 100, step: 5, val: 60, unit: 'mH' }, { k: 'C', label: 'Sığa', min: 5, max: 50, step: 5, val: 20, unit: 'µF' }], live: false, circuit: rlcSrc, alt: 'Birbirine seri 10 voltluk kaynak, R, L ve C',
        read: (p, s) => { const i = s.ac(p.w).i('R1'), z = C.div([10, 0], i); return [['$Z$', BCC.cshow([+z[0].toFixed(1), +z[1].toFixed(1)]) + ' Ω'], ['$I$\'nın genliği', C.abs(i), 'A'], ['$I$\'nın fazı', C.deg(i).toFixed(1).replace('-', '−') + '°'], ['$V_L$\'nin genliği', C.abs(i) * p.w * p.L * 1e-3, 'V'], ['$V_C$\'nin genliği', C.abs(i) / (p.w * p.C * 1e-6), 'V']]; },
        phasor: (p, s) => { const i = C.abs(s.ac(p.w).i('R1')), xl = p.w * p.L * 1e-3, xc = 1e6 / (p.w * p.C); return { items: [{ m: 0, a: 0 }, { m: i * p.R, a: 0, from: 0, name: 'V_R', c: 1 }, { m: i * xl, a: 90, from: 1, name: 'V_L', c: 2 }, { m: i * xc, a: -90, from: 2, name: 'V_C', c: 3 }, { m: 10, a: C.deg([p.R, xl - xc]), name: 'V_s', c: 4 }] }; },
        note: p => { const x = p.w * p.L * 1e-3 - 1e6 / (p.w * p.C); return Math.abs(x) < .15 * p.R ? 'Bu durumda $V_L$ ve $V_C$ birbirini hemen hemen götürür. Akım en büyük değerine yakındır ve kaynakla yaklaşık aynı fazdadır.' : x > 0 ? 'İndüktörün reaktansı daha büyüktür: $X>0$ olur ve akım, kaynak geriliminden geridedir.' : 'Kondansatörün reaktansı mutlak değerce daha büyüktür: $X<0$ olur ve akım, kaynak geriliminden ileridedir.'; } } },
      { ask: { q: r`5 µF'lık bir kondansatörün $\omega = 2000$ rad/s'deki reaktansı, işaretiyle birlikte kaç ohmdur?`, ans: -100, unit: 'Ω', why: r`$-\dfrac{1}{2000\times5\times10^{-6}} = -100\ \Omega$.` } },
    ] },
    { title: 'Seri ve paralel bağlama, bölücüler', body: [
      '2. dersteki kurallar KAY, KGY ve $V=RI$ bağıntılarından türetilmişti. Aynı türetme $Z$ için de aynı kuralları verir.',
      { derive: [
        [r`Z = Z_1+Z_2`, 'Seri bağlama.'],
        [r`I = \frac{V}{Z_1}+\frac{V}{Z_2}\;\Rightarrow\;\frac1Z = \frac1{Z_1}+\frac1{Z_2}`, 'Paralel bağlama: gerilim ortaktır, akımlar toplanır.'],
        [r`Z = \frac{Z_1Z_2}{Z_1+Z_2}`, 'Paralel bağlı iki eleman için yazılır.'],
        [r`V_2 = V\,\frac{Z_2}{Z_1+Z_2}`, 'Gerilim bölücü.'],
        [r`I_2 = I\,\frac{Z_1}{Z_1+Z_2}`, 'Akım bölücü. Dirençlerde olduğu gibi payda **diğer** empedans yer alır.'],
      ] },
      r`Paralel devrelerde empedansın tersini kullanmak kolaylık sağlar. $Y = \frac1Z$ büyüklüğüne **admitans** denir; birimi siemens'tir ve $Y = G+jB$ biçiminde yazılır. Paralel admitanslar toplanır. $Y_R = \frac1R$, $Y_L = \frac{1}{j\omega L} = -\frac{j}{\omega L}$ ve $Y_C = j\omega C$'dir.`,
      { h: 'Büyüklükleri eşit, türleri farklı iki eleman' },
      r`10 Ω ile $-j10\ \Omega$ paralel bağlandığında empedans $\dfrac{10\,(-j10)}{10-j10}$ olur. Pay ve payda, paydanın eşleniğiyle çarpılabilir veya $Y = 0.1+j0.1$ olduğundan $Z = \dfrac{1}{0.1+j0.1} = \dfrac{0.1-j0.1}{0.02} = 5-j5\ \Omega$ yazılabilir. Buna göre paralel bağlı bu iki eleman, yalnızca bu frekansta, 5 Ω ile $-j5\ \Omega$'un **seri** bağlanmasına eşdeğerdir. Başka bir frekansta bu değerler değişir.`,
      { example: 'çıkışında paralel RC yükü bulunan bobin', text: 'Kaynak akımını, çıkış gerilimini ve sağdaki iki kolun akımlarını bulunuz.', fig2: 'V_s VAC 0,0 0,4 40 flip show="40 cos(1000t) V"\nR1 R 0,0 4,0 3 i="i"\nL1 L 4,0 8,0 11m\nR2 R 8,0 8,4 10\nW 8,0 12,0\nC1 C 12,0 12,4 100u v="v_o\u00a0"\nW 0,4 12,4', alt: '40 cos 1000 t voltluk kaynak, birbirine seri 3 ohm ve 11 milihenri, ardından birbirine paralel 10 ohm ve 100 mikrofarad', steps: [
        ['$\\omega = 1000$ rad/s\'deki empedanslar hesaplanır.', r`Z_L = j11\ \Omega,\qquad Z_C = -j10\ \Omega`, 'V_s VAC 0,0 0,4 40 flip\nR1 R 0,0 4,0 3 i="I"\nL1 L 4,0 8,0 11m show="j11 Ω"\nR2 R 8,0 8,4 10\nW 8,0 12,0\nC1 C 12,0 12,4 100u show="−j10 Ω" v="V_o\u00a0"\nW 0,4 12,4', 'Devrenin empedanslarla gösterimi'],
        ['Paralel bağlı iki elemanın empedansı, yukarıda hesaplandığı gibi $5-j5\\ \\Omega$\'dur.', r`Z = 3+j11+5-j5 = 8+j6 \qquad = 10\angle36.87^\circ\ \Omega`, 'V_s VAC 0,0 0,4 40 flip\nZ_1 Z 0,0 4,0 3+11j\nZ_2 Z 4,0 4,4 5-5j v="V_o\u00a0"\nW 0,4 4,4', 'Seri iki empedans'],
        ['Kaynak akımı hesaplanır.', r`I = \frac{40\angle0^\circ}{10\angle36.87^\circ} = 4\angle{-36.87^\circ}\ \text{A}`],
        ['Çıkış gerilimi hesaplanır; $5-j5 = 7.071\\angle{-45^\\circ}$\'dir.', r`V_o = 4\angle{-36.87^\circ}\cdot7.071\angle{-45^\circ} \qquad = 28.28\angle{-81.87^\circ}\ \text{V}`],
        ['Dirençteki akımın açısı, $V_o$\'nun açısına eşittir.', r`I_R = \frac{V_o}{10} = 2.828\angle{-81.87^\circ}\ \text{A}`],
        ['Kondansatördeki akım, $V_o$\'dan 90° ileridedir.', r`I_C = \frac{V_o}{-j10} = 2.828\angle8.13^\circ\ \text{A}`],
        ['KAY ile sağlama yapılır: uzunlukları 2.828 olan ve birbirine dik iki okun toplamının uzunluğu $2.828\\sqrt2 = 4$\'tür.', ''],
      ] },
      { phasor: { items: [{ m: 28.28, a: -81.87, name: 'V_o', c: 1 }, { m: 28.28, a: 8.13, name: '10 I_C', c: 2 }, { m: 40, a: -36.87, name: '10 I', c: 3 }], alt: 'V_o eksi 82 derecede, I_C artı 8 derecede, toplam akım eksi 37 derecede çizilmiştir' }, cap: 'Akımlar on kat büyütülerek çizilmiştir (1 A\'lik okun uzunluğu, 10 V\'luk okunkine eşittir). Kaynak gerilimi gerçel eksen üzerindedir. $I_R$ (çizilmemiştir) $V_o$ ile aynı doğrultudadır. $I_C$ ise buna diktir.' },
      { h: 'Fazör diyagramının çizilmesi' },
      '1. Referans seçilir: seri devrede **akım**, paralel devrede **gerilim** referans alınır.\n2. Her direncin gerilimi ve akımı aynı yönde çizilir.\n3. İndüktörün akımı, geriliminden 90° geride (saat yönünde) çizilir. Kondansatörün akımı, geriliminden 90° ileride çizilir.\n4. Fazörler KGY veya KAY\'a göre uç uca eklenerek toplanır.',
      { trap: r`$\dfrac{Z_1Z_2}{Z_1+Z_2}$ ifadesinde bütün işlemler karmaşık sayılarla yapılmalıdır. **Büyüklükleri** eşit olan 10 Ω ile $-j10\ \Omega$ paralel bağlandığında 5 Ω elde edilmez. $j10$ ile $-j10$ paralel bağlandığında da sonuç $5$ değildir; payda sıfır olur ve devre açık devreye eşdeğerdir. Bu durum sonraki derste incelenmektedir.` },
      { ask: { q: r`30 Ω'luk bir direnç ile empedansı $Z = j40\ \Omega$ olan bir indüktör, 100 V'luk (tepe) bir kaynağa seri bağlanmıştır. İndüktör geriliminin genliği kaçtır?`, ans: 80, unit: 'V', why: r`$100\times\dfrac{40}{|30+j40|} = 100\times\dfrac{40}{50} = 80$ V.` } },
    ] },
    { title: 'Düğüm gerilimleri, Thévenin, süperpozisyon', body: [
      'Genel çözüm yöntemleri de fazörlerle aynı biçimde uygulanır. Aşağıdaki devre üç ayrı yoldan çözülmektedir:',
      { fig: twoSrc, alt: 'Fazı 0 derece olan 20 voltluk V_1 kaynağı, 10 ohm üzerinden A düğümüne bağlıdır. A ile toprak arasında eksi j5 ohmluk kondansatör vardır. A ile fazı 90 derece olan 10 voltluk V_2 kaynağı arasında j10 ohmluk indüktör vardır.', cap: 'Her iki kaynakta da $\\omega = 1000$ rad/s\'dir.' },
      { example: 'A düğümünün gerilimi', steps: [
        ['A düğümüne KAY uygulanır. A\'dan çıkan akımların toplamı sıfırdır. $V_2 = 10\\angle90^\\circ = j10$ V\'tur.', r`\frac{V_A-20}{10}+\frac{V_A}{-j5}+\frac{V_A-j10}{j10} = 0`],
        ['Kesirler çarpan olarak yazılır: $\\frac{1}{-j5} = j0.2$ ve $\\frac{1}{j10} = -j0.1$.', r`(0.1+j0.2-j0.1)\,V_A = 2+1`],
        ['$\\frac{j10}{j10} = 1$ olduğuna dikkat edilir ve bölme yapılır.', r`V_A = \frac{3}{0.1+j0.1} = \frac{3\,(0.1-j0.1)}{0.02} \qquad = 15-j15\ \text{V}`],
        ['Sonuç, kutupsal biçimde ve zaman bölgesinde yazılır.', r`V_A = 21.2\angle{-45^\circ}\ \text{V},\qquad v_A = 21.2\cos(1000t-45^\circ)\ \text{V}`],
      ] },
      { example: 'yük kondansatör iken Thévenin eşdeğeri', steps: [
        ['Kondansatör devreden çıkarılır. Bir kaynaktan diğerine akım geçer. Kondansatörsüz devrede A düğümüne KAY uygulanır:', r`(0.1-j0.1)\,V_{th} = 3 \qquad \Rightarrow\; V_{th} = 15+j15 = 21.2\angle45^\circ\ \text{V}`, 'V_1 VAC 0,0 0,4 20 flip\nR1 R 0,0 5,0 10\nP 5,0 a t\nP 5,4 b b\nL1 L 5,0 10,0 5m show="j10 Ω"\nV_2 VAC 10,0 10,4 10 ph=90\nW 0,4 10,4', 'Kondansatörün çıkarıldığı devre; a ve b uçları'],
        ['Kaynaklar etkisiz hâle getirilir. 10 Ω ve $j10\\ \\Omega$ elemanlarının ikisi de a ile b arasında kalır.', r`Z_{th} = \frac{1}{0.1-j0.1} = 5+j5\ \Omega`],
        ['Kondansatör yeniden bağlanır ve gerilim bölücü bağıntısı uygulanır.', r`V_A = V_{th}\,\frac{-j5}{5+j5-j5} \qquad = (15+j15)(-j) \qquad = 15-j15\ \text{V}`, 'V_th VAC 0,0 0,4 21.2 ph=45 flip name="V_{th}"\nZ_th Z 0,0 5,0 5+5j name="Z_{th}"\nC1 C 5,0 5,4 100u show="−j5 Ω"\nW 0,4 5,4\nN 5,0 A t', 'Thévenin kaynağı, Thévenin empedansı ve kondansatör'],
      ] },
      { example: 'süperpozisyon', steps: [
        ['Yalnızca $V_1$ etkindir, $V_2$ yerine kısa devre konur. $V_A$\'nın katsayısı değişmez.', r`V_A' = \frac{2}{0.1+j0.1} = 10-j10\ \text{V}`],
        ['Yalnızca $V_2$ etkindir.', r`V_A'' = \frac{1}{0.1+j0.1} = 5-j5\ \text{V}`],
        ['İki sonuç toplanır.', r`V_A = 15-j15\ \text{V}`],
      ] },
      { h: 'Farklı frekanslı kaynaklar' },
      r`Frekanslar farklı olduğunda süperpozisyon kullanmak zorunludur. $j\omega L$ ve $\frac{1}{j\omega C}$ için **tek** bir $\omega$ değeri gerekir. İki farklı frekans varsa her frekans için ayrı bir devre çözülmeli ve sonuçlar **zamana bağlı dalgalar olarak** toplanmalıdır.`,
      { example: 'bir DC kaynak ve bir sinüs kaynağı içeren devre', text: 'Kalıcı durumdaki $v(t)$ gerilimini bulunuz.', fig2: 'V1 V 0,0 0,4 12 flip name=""\nR1 R 0,0 5,0 2k\nC1 C 5,0 5,4 1u v="v\u00a0"\nR2 R 5,0 10,0 2k\nV2 VAC 10,0 10,4 12 name="" show="12 cos(1000t) V"\nW 0,4 10,4', alt: '12 voltluk pil 2 kiloohm üzerinden, 12 cos 1000 t voltluk kaynak 2 kiloohm üzerinden aynı 1 mikrofaradlık kondansatöre bağlıdır', steps: [
        ['**Yalnızca DC** ($\\omega=0$). Sinüs kaynağının yerine kısa devre konur, kondansatör açık devredir. Geriye bir gerilim bölücü kalır.', r`v' = 12\times\frac{2}{2+2} = 6\ \text{V}`, 'V1 V 0,0 0,4 12 flip name=""\nR1 R 0,0 5,0 2k\nCo OPEN 5,0 5,4 v="v\'"\nW 5,0 9,0\nR2 R 9,0 9,4 2k\nW 0,4 9,4', 'DC devresi: kondansatörün açık devre olduğu gerilim bölücü'],
        ['**Yalnızca sinüs** ($\\omega = 1000$ rad/s). Pilin yerine kısa devre konur. Kondansatörün uçlarından görülen Thévenin eşdeğerinde gerilim, kaynak geriliminin yarısı, direnç ise $2\\,\\|\\,2 = 1$ kΩ\'dur. Kondansatörün empedansı $-j1$ kΩ\'dur.', r`V'' = 6\cdot\frac{-j1}{1-j1} = \frac{6}{1+j} \qquad = 4.24\angle{-45^\circ}\ \text{V}`, 'V2 VAC 0,0 0,4 6 flip name=""\nR1 R 0,0 5,0 1k\nC1 C 5,0 5,4 1u show="−j1 kΩ" v="V\'\' "\nW 0,4 5,4', 'Thévenin eşdeğeriyle çizilmiş sinüs devresi: 6 volt, 1 kiloohm ve kondansatör'],
        ['Sonuçlar zaman bölgesinde toplanır.', r`v(t) = 6+4.24\cos(1000t-45^\circ)\ \text{V}`],
      ] },
      { trap: r`Farklı frekanslı fazörler toplanmamalıdır. 6 ile $4.24\angle{-45^\circ} = 3-j3$ toplanarak $9-j3$ biçiminde bir “fazör” elde edilmesi anlamsızdır. Oklar farklı hızlarda döndüğünden aralarındaki açı sürekli değişir.` },
      { ask: { q: 'Bir devrede 50 Hz\'lik ve 150 Hz\'lik birer kaynak vardır. Çözüm için kaç ayrı fazör devresi gerekir?', options: ['Bir; ortalama frekans kullanılır', 'İki; her frekans için bir devre kullanılır', 'Bir; devrede iki kaynak birlikte bulunur'], answer: 1, why: 'Empedanslar her frekansta farklıdır. Devre iki kez çözülür ve dalgalar zaman bölgesinde toplanır.', wrong: ['Hiçbir eleman “ortalama frekansta” çalışmaz.', '', '$j\\omega L$ için tek bir $\\omega$ değeri gerekir; bu devrede ise iki farklı değer vardır.'] } },
    ] },
    { title: 'Etkin değer (RMS) ve ortalama güç', body: [
      r`Bir sinüs geriliminin ortalaması sıfırdır. Buna rağmen gerilim bir direnci ısıtır, çünkü ısı gücü $v^2$ ile orantılıdır. Aynı ısıyı veren **sabit** gerilimin değeri aranmaktadır.`,
      { derive: [
        [r`P = \text{ortalama: }\frac{v^2}{R} = \frac{\overline{v^2}}{R}`, 'Üstteki çizgi, bir periyot üzerinden alınan ortalamayı gösterir.'],
        [r`P = \frac{V_{rms}^2}{R}`, 'Aranan büyüklük, aynı gücü veren $V_{rms}$ DC gerilimidir.'],
        [r`V_{rms} = \sqrt{\overline{v^2}}`, 'Buna göre gerilimin karesi, sonra karenin ortalaması, son olarak ortalamanın karekökü alınır. RMS kısaltması buradan gelir (**r**oot **m**ean **s**quare).'],
      ], title: 'Etkin değerin (RMS) anlamı' },
      { h: 'Sinüs dalgasının etkin değeri' },
      { derive: [
        [r`v^2 = V_m^2\cos^2(\omega t+\varphi) \qquad = \frac{V_m^2}{2}\bigl[1+\cos(2\omega t+2\varphi)\bigr]`, 'Ön bilgiler bölümündeki $\\cos^2$ formülü kullanılır.'],
        [r`\overline{v^2} = \frac{V_m^2}{2}`, 'Kosinüsün ortalaması sıfırdır, çünkü pozitif ve negatif yarım periyotlar birbirini götürür.'],
        [r`V_{rms} = \frac{V_m}{\sqrt2} = 0.707\,V_m`, 'Bu çarpan yalnızca sinüs dalgaları için geçerlidir.'],
      ] },
      r`Prizdeki “230 V” değeri, etkin değerdir (RMS). Tepe değeri $230\sqrt2 = 325$ V'tur. AC voltmetreler ve ampermetreler de etkin değeri gösterir.`,
      { h: 'İki uçlu bir devrenin gücü' },
      r`$v = V_m\cos(\omega t+\theta_v)$ ve $i = I_m\cos(\omega t+\theta_i)$ olsun; $i$ akımı + ucundan girsin. Her an için $p = v\,i$'dir.`,
      { derive: [
        [r`p = V_mI_m\cos(\omega t+\theta_v)\cos(\omega t+\theta_i)`, 'Anlık güç yazılır.'],
        [r`p = \tfrac12V_mI_m\cos\theta \qquad +\,\tfrac12V_mI_m\cos(2\omega t+\theta_v+\theta_i)`, 'İki kosinüsün çarpımına ilişkin formül uygulanır; $\\theta = \\theta_v-\\theta_i$\'dir.'],
        [r`P = \tfrac12V_mI_m\cos\theta`, 'İkinci terim iki kat frekansla salınır ve ortalaması sıfırdır. Geriye sabit terim kalır.'],
        [r`P = V_{rms}\,I_{rms}\cos\theta`, '$\\frac12 = \\frac{1}{\\sqrt2}\\cdot\\frac{1}{\\sqrt2}$ yazılır ve çarpanlar gerilim ile akım arasında paylaştırılır.'],
      ], title: 'Ortalama güç' },
      { video: 'ac-power' },
      r`$\theta$, gerilimin akımdan kaç derece ileride olduğunu gösterir ve $Z$'nin açısına eşittir. $\cos\theta$ değerine **güç katsayısı** denir. Kosinüs çarpanı içermeyen $V_{rms}I_{rms}$ çarpımına **görünür güç** denir; birimi volt-amperdir (VA).`,
      { explore: { title: 'Gücün zamanla değişimi', text: 'Gerilimin tepe değeri 10 V, akımın tepe değeri 1 A\'dir. Aralarındaki açıyı değiştiriniz.', params: [{ k: 'a', label: 'Gerilimin akıma göre faz farkı (°)', min: -90, max: 90, step: 5, val: 60 }],
        read: p => [['Güç katsayısı', cosd(p.a).toFixed(3)], ['Ortalama güç', 5 * cosd(p.a), 'W'], ['En büyük $p$', 5 * cosd(p.a) + 5, 'W'], ['En küçük $p$', 5 * cosd(p.a) - 5, 'W']],
        plot: p => ({ x: [0, 1.5], y: [-11, 11], xl: 't / T', yl: 'V, A × 5, W', alt: 'Gerilim, akım ve gücün zamana göre değişimi; ortalama güç yatay bir çizgiyle gösterilmiştir', series: [{ name: '$v$ (V)', f: t => 10 * Math.cos(2 * PI * t), c: 1 }, { name: '$i$ (A, beş kat büyütülmüş)', f: t => 5 * Math.cos(2 * PI * t - rad(p.a)), c: 2 }, { name: '$p$ (W)', f: t => 10 * Math.cos(2 * PI * t) * Math.cos(2 * PI * t - rad(p.a)), c: 3 }], h: [{ y: 5 * cosd(p.a), label: 'ortalama' }] }),
        note: p => Math.abs(p.a) === 90 ? 'Eleman, ideal bir indüktör veya kondansatördür. Güç, sıfırın üstünde ve altında eşit miktarda salınır: eleman çeyrek periyot boyunca enerji alır, sonraki çeyrek periyotta bu enerjiyi geri verir.' : p.a === 0 ? 'Eleman bir dirençtir. Güç hiçbir zaman negatif olmaz.' : '$p$ negatif olduğu sürece yük, kaynağa enerji geri verir.' } },
      { h: 'R, L ve C' },
      { derive: [
        [r`\text{R: }\theta = 0,\qquad P = \tfrac12R\,I_m^2 = R\,I_{rms}^2`, 'Dirençte ortalama gücün tamamı harcanır.'],
        [r`\text{L: }\theta = 90^\circ,\qquad P = 0`, '$\\cos90^\\circ=0$\'dır. Manyetik alan enerji depolar ve bu enerjinin tamamını geri verir.'],
        [r`\text{C: }\theta = -90^\circ,\qquad P = 0`, 'Elektrik alanı için de aynı durum geçerlidir.'],
        [r`P = \tfrac12I_m^2\,|Z|\cos\theta = \tfrac12I_m^2\operatorname{Re}Z`, 'Herhangi bir $Z=R+jX$ için $V_m = |Z|\\,I_m$ kullanılır. Ortalama gücü yalnızca empedansın gerçel kısmı çeker.'],
      ] },
      { h: 'Fazörlerden gücün hesaplanması ve reaktif güç' },
      { derive: [
        [r`\tfrac12V\,I^* = \tfrac12V_mI_m\,\angle(\theta_v-\theta_i)`, '$I^*$ eşleniğinde, akımın açısının işareti değişir. Böylece çarpımın açısı $\\theta$ olur.'],
        [r`S = \tfrac12V\,I^* = P+jQ`, 'Gerçel kısım, watt cinsinden $P$ ortalama gücüdür. Sanal kısma, yani $Q = \\frac12V_mI_m\\sin\\theta$ büyüklüğüne **reaktif güç** denir; birimi VAR\'dır. Reaktif güç, kaynak ile yük arasında gidip gelen enerjinin ölçüsüdür.'],
        [r`|S| = V_{rms}I_{rms} = \sqrt{P^2+Q^2}`, 'Bu, görünür güçtür. $P$, $Q$ ve $|S|$ bir dik üçgen oluşturur.'],
      ] },
      r`($Q$ harfi sonraki derste “kalite katsayısı” için de kullanılmaktadır. Hangi anlamda kullanıldığı bağlamdan anlaşılır.) KAY ve KGY fazörler için geçerli olduğundan bir devredeki bütün elemanların $P$ değerlerinin toplamı sıfırdır. $Q$ değerlerinin toplamı da sıfırdır.`,
      { h: 'Birden çok frekans' },
      r`$(v_1+v_2)^2$ ifadesindeki $2v_1v_2$ terimi, frekansları farklı iki kosinüsün çarpımıdır. Çarpım formülüne göre bu terim iki dalganın toplamıdır ve her ikisinin de ortalaması sıfırdır. Bu nedenle karelerin ortalamaları toplanır: $V_{rms} = \sqrt{V_{1,rms}^2+V_{2,rms}^2}$. Farklı frekanslara ait ortalama güçler de toplanır. Önceki bölümdeki $v = 6+4.24\cos(\dots)$ V için $V_{rms} = \sqrt{36+9} = 6.71$ V bulunur.`,
      { trap: r`Ortalama güçler yalnızca **farklı** frekanslar için toplanabilir. Aynı frekanslı iki kaynak varsa önce fazörler toplanmalı, sonra güç hesaplanmalıdır. Aynı fazdaki iki eşit dalga birlikte, tek dalganın gücünün iki katını değil, dört katını verir.` },
      { trap: r`Tepe değeri ile etkin değer (RMS) karıştırılmamalıdır; bu hata sonucu 2 kat değiştirir. Tepe değerli fazörlerde $\frac12$ çarpanı kullanılır, etkin değerlerde kullanılmaz.` },
      { ask: { q: r`$Z = 6+j8\ \Omega$ empedansından 4 A'lik (tepe) bir akım geçmektedir. Ortalama güç kaçtır?`, ans: 48, unit: 'W', why: r`$\frac12\times16\times6 = 48$ W bulunur. 8 Ω'luk reaktans ortalama güç çekmez.` } },
      { ask: { q: 'Bu durumda güç katsayısı kaçtır?', ans: 0.6, unit: '', why: r`$\cos\theta = R/|Z| = 6/10$.` } },
    ] },
    { title: 'Maksimum güç aktarımı ve güç katsayısı', body: [
      { h: 'En büyük gücü çeken yük' },
      r`DC devreler için sonuç, [4. derste](#/lesson/s4/0) $R_L = R_{th}$ olarak bulunmuştu. AC'de kaynağın empedansı $Z_{th} = R_{th}+jX_{th}$'dir ve $Z_L = R_L+jX_L$ yükü seçilebilir.`,
      { fig: 'V_th VAC 0,0 0,4 V_{th} flip name=""\nZ_th Z 0,0 5,0 Z name="" show="Z_{th}" i="I"\nZ_L Z 5,0 5,4 Z name="" show="Z_L"\nW 0,4 5,4', alt: 'Z_L yük empedansına bağlı, Z_th empedanslı Thévenin kaynağı' },
      { derive: [
        [r`|I| = \frac{|V_{th}|}{\sqrt{(R_{th}+R_L)^2+(X_{th}+X_L)^2}}`, 'Akım, gerilimin toplam empedansa oranıdır.'],
        [r`P = \tfrac12|I|^2R_L \qquad = \frac{\frac12|V_{th}|^2\,R_L}{(R_{th}+R_L)^2+(X_{th}+X_L)^2}`, 'Ortalama gücü yalnızca $R_L$ çeker.'],
        [r`X_L = -X_{th}`, 'Reaktanslar yalnızca paydadaki kareli terimde bulunur. $R_L$\'nin değeri ne olursa olsun, güç bu terim sıfır olduğunda en büyüktür.'],
        [r`P = \tfrac12|V_{th}|^2\,\frac{R_L}{(R_{th}+R_L)^2}`, 'Geriye, DC devrelerdeki maksimum güç problemi kalır.'],
        [r`(R_{th}+R_L)^2 \qquad = (R_{th}-R_L)^2+4R_{th}R_L \qquad \ge\ 4R_{th}R_L`, 'Bir kare negatif olamaz. Bu nedenle kesir en çok $\\frac{1}{4R_{th}}$ olabilir ve bu değere $R_L=R_{th}$ iken ulaşır.'],
        [r`P_{max} = \frac{|V_{th}|^2}{8R_{th}} = \frac{V_{th,rms}^2}{4R_{th}}`, 'En büyük ortalama güç elde edilir.'],
      ], title: 'Maksimum güç koşulu' },
      { key: r`$Z_L = Z_{th}^*$. Yük empedansı, Thévenin empedansının eşleniğidir: dirençler eşit, reaktanslar ters işaretlidir.` },
      { h: 'Yükün yalnızca dirençten oluşması durumu' },
      { derive: [
        [r`P = \frac{\frac12|V_{th}|^2R_L}{(R_{th}+R_L)^2+X_{th}^2} \qquad = \frac{\frac12|V_{th}|^2}{2R_{th}+\Bigl(R_L+\frac{|Z_{th}|^2}{R_L}\Bigr)}`, '$X_L=0$ yazılır, parantez açılır, pay ve payda $R_L$\'ye bölünür. Burada $R_{th}^2+X_{th}^2 = |Z_{th}|^2$\'dir.'],
        [r`R_L+\frac{|Z_{th}|^2}{R_L}\ \ge\ 2|Z_{th}|`, '$\\left(\\sqrt{R_L}-|Z_{th}|/\\sqrt{R_L}\\right)^2\\ge0$ olduğundan bu eşitsizlik yazılabilir. İfade, parantez sıfır olduğunda en küçük değerini alır.'],
        [r`R_L = |Z_{th}|`, 'En büyük gücü çeken direnç, kaynak empedansının **büyüklüğüne** eşittir.'],
      ] },
      { trap: r`Yalnızca dirençten oluşan bir yük için en uygun değer $R_{th}$ değil, $|Z_{th}|$'dir. Bu durumda $P_{max} = |V_{th}|^2/(8R_{th})$ bağıntısı da geçerli değildir.` },
      { h: 'Güç katsayısının düzeltilmesi' },
      r`Motorlar bobin içerir. Motor akımı gerilimden geride olduğundan güç katsayısı 1'den küçüktür (örneğin “0.5 **geri**” biçiminde belirtilir). Bu motorlar aynı $P$ için daha büyük bir akım, $I_{rms} = \dfrac{P}{V_{rms}\cos\theta}$ çeker ve iletkenlerdeki ısı kaybı artar. Bu kayıp, **paralel** bağlanan bir kondansatörle azaltılabilir: Kondansatörün akımı gerilimden ileridedir ve geride olan akımın bir kısmını götürür. Motorun gerilimi değişmediğinden motorun çalışması etkilenmez.`,
      { fig: 'V_s VAC 0,0 0,6 V_s flip name=""\nW 0,0 5,0\nC1 C 5,0 5,6 C name="" i="I_C"\nW 5,0 11,0\nR1 R 11,0 11,3 R name="" i="I_M"\nL1 L 11,3 11,6 L name=""\nW 0,6 11,6\nT 2,-0.8 "I"\nT 3,-0.8 "→"', alt: 'Kaynak, C kondansatörü ve bunlara paralel, seri direnç ve indüktör olarak çizilmiş bir motor' },
      { phasor: { items: [{ m: 0, a: 0 }, { m: 20, a: -60, name: 'I_M', c: 1 }, { m: 17.32, a: 90, from: 1, name: 'I_C', c: 2 }, { m: 10, a: 0, from: 0, name: 'I', c: 3 }], alt: '20 amperlik motor akımı 60 derece geridedir. 17.3 amperlik kondansatör akımı yukarıya yönelir ve toplam akımı, gerilimle aynı fazda 10 ampere düşürür.' }, cap: 'Gerilim gerçel eksen üzerindedir. Motorun tek başına çektiği 20 A\'lik akım, gerilimden 60° geridedir. Kondansatör bağlandığında şebekeden çekilen akım, gerilimle aynı fazda yalnızca 10 A\'dir.' },
      { derive: [
        [r`Q_1 = P\tan\theta_1`, 'Yükün reaktif gücü yazılır. $P$ ve $Q$ ile çizilen üçgende $\\tan\\theta = Q/P$\'dir.'],
        [r`Q_2 = P\tan\theta_2`, 'İstenen reaktif güç yazılır. Kondansatör ortalama güç çekmediğinden $P$ değişmez.'],
        [r`I_{C,rms} = \omega C\,V_{rms},\qquad Q_C = \omega C\,V_{rms}^2`, 'Kondansatör akımı ile gerilim arasında 90° vardır. Bu nedenle $V_{rms}I_{C,rms}$ çarpımının tamamı reaktif güçtür ve işareti terstir.'],
        [r`\omega C\,V_{rms}^2 = P\,(\tan\theta_1-\tan\theta_2)`, 'Aradaki fark, kondansatör tarafından karşılanmalıdır.'],
        [r`C = \frac{P\,(\tan\theta_1-\tan\theta_2)}{\omega\,V_{rms}^2}`, 'Denklem $C$ için çözülür.'],
      ], title: 'Gerekli sığanın hesabı' },
      { example: 'şebekeden beslenen bir motor', text: 'Bir motor, 230 V (RMS), 50 Hz\'lik şebekeden 0.5 geri güç katsayısıyla 2300 W çekmektedir. Güç katsayısını 1 ve 0.95 yapan kondansatörlerin sığalarını bulunuz.', steps: [
        ['Kondansatör yokken akım hesaplanır.', r`I_{rms} = \frac{2300}{230\times0.5} = 20\ \text{A}`],
        ['Açı bulunur.', r`\theta_1 = \cos^{-1}0.5 = 60^\circ,\qquad \tan\theta_1 = 1.732`],
        ['Güç katsayısının 1 olması için $\\tan\\theta_2 = 0$ olmalıdır.', r`C = \frac{2300\times1.732}{314.2\times230^2} = 240\ \mu\text{F}`],
        ['Yeni akım hesaplanır.', r`I_{rms} = \frac{2300}{230} = 10\ \text{A}`],
        ['0.95 için $\\theta_2 = 18.19^\\circ$ ve $\\tan\\theta_2 = 0.329$ bulunur.', r`C = \frac{2300\times(1.732-0.329)}{314.2\times230^2} \qquad = 194\ \mu\text{F}`],
        ['Bu durumda akım 10.5 A olur. Son %5\'lik iyileştirme için 46 µF daha gerekir. Bu nedenle uygulamada güç katsayısı 1\'in biraz altında bırakılır.'],
      ] },
      { trap: 'Kondansatörün gereğinden büyük seçilmesi güç katsayısını yeniden düşürür: Bu durumda akım gerilimden **ileride** olur ve güç katsayısı, ileri yönde 1\'in altına iner.' },
      { ask: { q: r`Bir kaynağın Thévenin eşdeğerinde $V_{th} = 20$ V (tepe) ve $Z_{th} = 5-j12\ \Omega$'dur. Bu kaynağın verebileceği en büyük ortalama güç kaçtır?`, ans: 10, unit: 'W', why: r`$Z_L = 5+j12\ \Omega$ seçilirse $20^2/(8\times5) = 10$ W bulunur.` } },
      { ask: { q: 'Aynı kaynağa bağlanacak yük yalnızca bir direnç olabilmektedir. En büyük güç için bu direncin değeri kaç olmalıdır?', ans: 13, unit: 'Ω', why: r`$|Z_{th}| = \sqrt{25+144} = 13\ \Omega$.` } },
    ] },
  ],
  recall: [
    ['ω, f ve T arasındaki ilişki nedir?', r`$\omega = 2\pi f = 2\pi/T$; burada $f = 1/T$'dir.`],
    ['Tepe değerine sıfırdan $t_p$ kadar sonra ulaşan bir dalganın fazı nedir?', r`$\varphi = -360^\circ\,t_p/T$ (referans kosinüs).`],
    ['Sinüsün kosinüse çevrilmesi', r`$\sin x = \cos(x-90^\circ)$. Eksi işareti $\pm180^\circ$'ye karşılık gelir.`],
    ['Sinüs kaynağıyla beslenen bir devrede kalıcı durum nedir?', 'Her gerilim ve akım, kaynakla aynı frekansta bir sinüs dalgasıdır. Başlangıç koşullarının etkisi birkaç zaman sabitinden sonra söner.'],
    ['$1/j$ = ?', '$-j$'],
    ['Bir sayı $a+jb$\'ye nasıl bölünür?', r`Pay ve payda, $a-jb$ eşleniğiyle çarpılır. Payda $a^2+b^2$ olur.`],
    ['Bir okun $r\\angle\\theta$ ile çarpılmasının etkisi nedir?', 'Ok $r$ kat uzar ve saat yönünün tersine $\\theta$ kadar döner. $j$ ile çarpma, çeyrek tur dönmedir.'],
    ['Euler formülü', r`$e^{jx} = \cos x+j\sin x$`],
    ['$V_m\\cos(\\omega t+\\varphi)$ dalgasının fazörü', r`$V_m\angle\varphi$ (tepe değeri, referans kosinüs).`],
    ['Fazörlerde d/dt işleminin karşılığı nedir?', r`$j\omega$ ile çarpma.`],
    ['R, L ve C\'nin empedansları', r`$R$, $\;j\omega L$, $\;\dfrac{1}{j\omega C} = -\dfrac{j}{\omega C}$`],
    ['L ve C\'de V ile I arasındaki faz', 'L: akım 90° geridedir. C: akım 90° ileridedir.'],
    ['Farklı frekanslı iki kaynak içeren bir devre nasıl çözülür?', 'Her frekans için ayrı bir fazör devresi çözülür. Sonuçlar fazör olarak değil, zamana bağlı dalgalar olarak toplanır.'],
    ['Etkin değerin (RMS) tanımı ve sinüs dalgası için değeri', r`Karenin ortalamasının kareköküdür. Sinüs dalgası için $V_m/\sqrt2$'dir.`],
    ['Ortalama güç', r`$P = \frac12V_mI_m\cos\theta = V_{rms}I_{rms}\cos\theta = \frac12I_m^2\operatorname{Re}Z$`],
    ['En büyük ortalama gücü çeken yük', r`$Z_L = Z_{th}^*$; güç $|V_{th}|^2/(8R_{th})$ olur. Yük yalnızca direnç olabiliyorsa $R_L = |Z_{th}|$ seçilir.`],
    ['Güç katsayısının düzeltilmesi için gereken kondansatör', r`$C = \dfrac{P(\tan\theta_1-\tan\theta_2)}{\omega V_{rms}^2}$; kondansatör yüke paralel bağlanır.`],
  ],
  formulas: [
    ['Sinüs dalgası', r`v = V_m\cos(\omega t+\varphi),\;\omega = 2\pi f`, 'Referans kosinüs.'],
    ['Fazör', r`V = V_m\angle\varphi = V_m e^{j\varphi}`, 'Tepe değeri kullanılır. Yalnızca tek frekans için geçerlidir.'],
    ['Euler', r`e^{jx} = \cos x+j\sin x`, 'x radyan cinsindendir.'],
    ['Eğim', r`\tfrac{d}{dt}\;\leftrightarrow\;j\omega`, 'Açısal frekansı ω olan kalıcı durum için.'],
    ['Empedanslar', r`Z_R = R,\; Z_L = j\omega L,\; Z_C = \tfrac{1}{j\omega C}`, 'Pasif işaret kuralıyla V = ZI.'],
    ['Seri ve paralel', r`Z = Z_1+Z_2,\;\; Z = \frac{Z_1Z_2}{Z_1+Z_2}`, 'Bütün işlemler karmaşık sayılarla yapılır.'],
    ['Sinüsün etkin değeri (RMS)', r`V_{rms} = \frac{V_m}{\sqrt2}`, 'Yalnızca sinüs dalgaları için geçerlidir.'],
    ['Farklı frekanslı bileşenlerin toplam etkin değeri (RMS)', r`V_{rms} = \sqrt{V_{1,rms}^2+V_{2,rms}^2}`, 'Frekanslar farklı olmalıdır. DC de ayrı bir frekans sayılır.'],
    ['Ortalama güç', r`P = \tfrac12V_mI_m\cos\theta`, 'θ, V\'nin açısı ile I\'nın açısının farkıdır. cos θ güç katsayısıdır.'],
    ['Karmaşık güç', r`S = \tfrac12VI^* = P+jQ`, 'Tepe değerli fazörler kullanılır. P\'nin birimi W, Q\'nun birimi VAR\'dır.'],
    ['Maksimum güç için yük', r`Z_L = Z_{th}^*,\; P_{max} = \frac{|V_{th}|^2}{8R_{th}}`, 'V_th, tepe değeridir.'],
    ['Maksimum güç için yük direnci', r`R_L = |Z_{th}|`, 'Yükün reaktansı yoksa kullanılır.'],
    ['Güç katsayısının düzeltilmesi', r`C = \frac{P(\tan\theta_1-\tan\theta_2)}{\omega V_{rms}^2}`, 'Kondansatör, akımı geride olan yüke paralel bağlanır.'],
  ],
  problems: [
    { level: 1, title: 'Grafikten sinüs dalgasının belirlenmesi', text: 'Grafikte $v(t) = V_m\\cos(\\omega t+\\varphi)$ gerilimi gösterilmektedir.',
      plot: { x: [0, 30], y: [-10, 10], xl: 't (ms)', yl: 'v (V)', alt: 'Tepe değeri 8 volt olan ve bu değere 2.5 ile 22.5 milisaniyede ulaşan kosinüs dalgası', series: [{ f: t => 8 * Math.cos(2 * PI * (t - 2.5) / 20) }], marks: [{ x: 2.5, y: 8, label: '2.5 ms', side: 'r' }, { x: 22.5, y: 8, label: '22.5 ms', side: 'r' }], h: [{ y: 8, label: '' }] },
      ask: [{ q: 'Açısal frekans $\\omega$ kaçtır?', ans: 314.2, unit: 'rad/s' }, { q: '−180° ile 180° arasındaki $\\varphi$ fazı kaçtır?', ans: -45, unit: '°' }, { q: '$t=0$\'da $v$ kaçtır?', ans: 5.657, unit: 'V' }, { q: 'Etkin değeri (RMS) kaçtır?', ans: 5.657, unit: 'V' }],
      hints: ['Periyot, ardışık iki tepe arasındaki süredir.', 'Fazı sıfır olan bir kosinüs, tepe değerine $t=0$\'da ulaşır. Bu dalga tepe değerine daha geç ulaşmaktadır.'],
      steps: [['Periyot, ardışık iki tepe arasındaki süreden bulunur.', r`T = 22.5-2.5 = 20\ \text{ms}`], ['Bir periyotta bir tur tamamlanır.', r`\omega = \frac{2\pi}{0.02} = 314\ \text{rad/s}`], ['Tepe değerine 2.5 ms geç ulaşılır.', r`\varphi = -360^\circ\times\frac{2.5}{20} = -45^\circ`], ['$t=0$ yazılır.', r`v(0) = 8\cos(-45^\circ) \qquad = 5.66\ \text{V}`], ['Sinüs dalgasının etkin değeri (RMS) hesaplanır.', r`V_{rms} = \frac{8}{\sqrt2} = 5.66\ \text{V}`]],
      check_note: 'Son iki değerin eşit çıkması, fazın 45° olmasından kaynaklanan özel bir durumdur; genel bir kural değildir.',
      check: () => { const f = t => 8 * Math.cos(2 * PI * (t - 2.5) / 20); const pk = []; let s = 0; for (let k = 1; k < 3000; k++) if (f(k / 100) >= f((k - 1) / 100) && f(k / 100) > f((k + 1) / 100)) pk.push(k / 100); for (let k = 0; k < 2000; k++) s += f(k / 100) ** 2; const T = pk[1] - pk[0]; return [2 * PI / T * 1e3, -360 * pk[0] / T, f(0), Math.sqrt(s / 2000)]; } },
    { level: 1, title: 'Seri direnç ve kondansatör', text: 'Devre kalıcı durumdadır.',
      fig: 'V_s VAC 0,0 0,4 50 flip show="50 cos(1250t) V"\nR1 R 0,0 5,0 60 i="i"\nC1 C 5,0 5,4 10u v="v_C\u00a0"\nW 0,4 5,4', alt: '50 cos 1250 t voltluk kaynak, 60 ohm ve 10 mikrofarad tek çevrede seridir',
      ask: [{ q: 'Seri direnç ve kondansatörün $|Z|$ değeri kaçtır?', ans: 100, unit: 'Ω' }, { q: '$i$\'nin genliği kaçtır?', ans: 0.5, unit: 'A' }, { q: '$i$, kaynak geriliminden kaç derece ileridedir?', ans: 53.13, unit: '°' }, { q: '$v_C$\'nin genliği kaçtır?', ans: 40, unit: 'V' }],
      hints: ['Önce $\\frac{1}{\\omega C}$ değerini hesaplayınız.', 'Büyüklüğü Pisagor teoremiyle bulunuz.'],
      steps: [['Kondansatörün reaktansı hesaplanır.', r`\frac{1}{\omega C} = \frac{1}{1250\times10^{-5}} = 80\ \Omega`], ['Seri empedanslar toplanır.', r`Z = 60-j80 \qquad = 100\angle{-53.13^\circ}\ \Omega`, 'V_s VAC 0,0 0,4 50 flip\nR1 R 0,0 5,0 60 i="I"\nC1 C 5,0 5,4 10u show="−j80 Ω"\nW 0,4 5,4', 'Devrenin empedanslarla gösterimi'], ['Akım hesaplanır.', r`I = \frac{50}{100\angle{-53.13^\circ}} \qquad = 0.5\angle53.13^\circ\ \text{A}`], ['Kondansatör gerilimi hesaplanır.', r`|V_C| = 0.5\times80 = 40\ \text{V}`]],
      check_note: 'Direncin gerilim genliği 30 V\'tur. $\\sqrt{30^2+40^2} = 50$ V bulunur.',
      check: ({ sim, C }) => { const a = sim().ac(1250), i = a.i('R1'); return [50 / C.abs(i), C.abs(i), C.deg(i), C.abs(a.i('C1')) * 80]; } },
    { level: 1, title: 'Şebekeye bağlı bir yük', text: r`Empedansı $Z = 16+j12\ \Omega$ olan bir yük 120 V'luk (RMS) bir gerilime bağlıdır.`,
      ask: [{ q: 'Akımın etkin değeri (RMS) kaçtır?', ans: 6, unit: 'A' }, { q: 'Güç katsayısı kaçtır?', ans: 0.8, unit: '' }, { q: 'Yükün çektiği ortalama güç kaçtır?', ans: 576, unit: 'W' }, { q: 'Güç katsayısı ileri midir, geri midir?', options: ['ileri', 'geri'], answer: 1, why: 'Reaktans pozitif olduğundan yük indüktiftir ve akım gerilimden geridedir.', wrong: ['Pozitif reaktans, indüktif bir yükü gösterir. İndüktif yükte akımın gerilime göre fazı incelenmelidir.', ''] }],
      hints: ['Bütün işlemleri etkin değerlerle (RMS) yapınız. Bu durumda $\\frac12$ çarpanı kullanılmaz.'],
      steps: [['Empedansın büyüklüğü hesaplanır.', r`|Z| = \sqrt{16^2+12^2} = 20\ \Omega`], ['Akımın etkin değeri, gerilimin etkin değerinden bulunur.', r`I_{rms} = \frac{120}{20} = 6\ \text{A}`], ['Güç katsayısı hesaplanır.', r`\cos\theta = \frac{16}{20} = 0.8`], ['Ortalama güç hesaplanır.', r`P = 120\times6\times0.8 = 576\ \text{W}`], ['$X>0$ olduğundan akım gerilimden geridedir. Güç katsayısı 0.8 geridir.']],
      check_note: 'Ortalama gücü yalnızca direnç çeker: $6^2\\times16 = 576$ W.',
      check: ({ sim, C }) => { const a = sim(`V1 VAC 0,0 0,4 ${120 * Math.SQRT2}
Z1 Z 4,0 4,4 16+12j
W 0,0 4,0
W 0,4 4,4
GND 0,4`).ac(1), i = a.i('Z1'), s = a.s('Z1'); return [C.abs(i) / Math.SQRT2, s[0] / C.abs(s), s[0], C.deg(i) < 0 ? 1 : 0]; } },
    { level: 2, title: 'Paralel RC yüküne seri indüktör', text: 'Devre kalıcı durumdadır.',
      fig: 'V_s VAC 0,0 0,4 30 flip show="30 cos(1000t) V"\nL1 L 0,0 5,0 10m i="i"\nR1 R 5,0 5,4 20\nW 5,0 9,0\nC1 C 9,0 9,4 50u v="v_o\u00a0"\nW 0,4 9,4', alt: '30 cos 1000 t voltluk kaynak, seri 10 milihenri, ardından birbirine paralel 20 ohm ve 50 mikrofarad',
      ask: [{ q: 'Kaynağın uçlarından görülen empedans kaçtır? (Sonuç gerçel bir sayıdır.)', ans: 10, unit: 'Ω' }, { q: '$i$\'nin genliği kaçtır?', ans: 3, unit: 'A' }, { q: '$v_o$\'nun genliği kaçtır?', ans: 42.43, unit: 'V' }, { q: '$v_o$\'nun kaynağa göre fazı kaçtır?', ans: -45, unit: '°' }, { q: 'Kaynağın verdiği ortalama güç kaçtır?', ans: 45, unit: 'W' }],
      hints: ['Önce direnç ile kondansatörü birleştiriniz. Admitansları kullanınız.', 'Güç, kaynaktan veya dirençten hesaplanabilir.'],
      steps: [
        ['Empedanslar $j\\omega L = j10\\ \\Omega$ ve $\\frac{1}{j\\omega C} = -j20\\ \\Omega$\'dur. Paralel direnç ve kondansatörün empedansı bulunur:', r`Y = \frac1{20}+\frac{j}{20} \qquad  \qquad  \qquad \Rightarrow\; Z_p = \frac{20}{1+j} = 10-j10\ \Omega`, 'V_s VAC 0,0 0,4 30 flip\nL1 L 0,0 5,0 10m show="j10 Ω" i="I"\nZ_p Z 5,0 5,4 10-10j v="V_o\u00a0"\nW 0,4 5,4', '10 eksi j10 ohma seri indüktör'],
        ['İndüktörün empedansı eklenir. Reaktanslar birbirini götürür.', r`Z = j10+10-j10 = 10\ \Omega`],
        ['Akım hesaplanır; kaynakla aynı fazdadır.', r`I = \frac{30}{10} = 3\angle0^\circ\ \text{A}`],
        ['Çıkış gerilimi hesaplanır.', r`V_o = 3\,(10-j10) = 30-j30 \qquad = 42.4\angle{-45^\circ}\ \text{V}`],
        ['Ortalama güç hesaplanır.', r`P = \tfrac12\times30\times3\times\cos0^\circ \qquad = 45\ \text{W}`],
      ],
      check_note: r`Bu gücün tamamını direnç çekmelidir: $42.4^2/(2\times20) = 45$ W. Çıkış geriliminin giriş geriliminden büyük olması mümkündür, çünkü çevrede indüktörün gerilimi de ($3\times j10 = j30$ V) vardır. Bu durum enerji kazanıldığı anlamına gelmez.`,
      check: ({ sim, C }) => { const a = sim().ac(1000), i = a.i('L1'), v = C.sub([30, 0], C.mul(i, [0, 10])); return [30 / C.abs(i), C.abs(i), C.abs(v), C.deg(v), -a.s('V_s')[0]]; } },
    { level: 2, title: 'DC ve sinüs kaynağı içeren bir devre', text: 'Her iki kaynak da uzun süredir devreye bağlıdır.',
      fig: 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 5,0 6\nR2 R 5,0 5,4 3\nL1 L 5,0 10,0 2m i="i"\nV2 VAC 10,0 10,4 12 name="" show="12 cos(1000t) V"\nW 0,4 10,4\nGND 5,4\nN 5,0 A', alt: '24 voltluk pil 6 ohm üzerinden A düğümüne bağlıdır. A ile toprak arasında 3 ohm, A ile 12 cos 1000 t voltluk kaynak arasında 2 milihenri vardır',
      ask: [{ q: '$i$\'nin sabit bileşeni kaçtır?', ans: 4, unit: 'A' }, { q: '$i$\'nin değişken bileşeninin genliği kaçtır?', ans: 4.243, unit: 'A' }, { q: '$i$\'nin etkin değeri (RMS) kaçtır?', ans: 5, unit: 'A' }, { q: '$R_1$\'in çektiği ortalama güç kaçtır?', ans: 102, unit: 'W' }],
      hints: ['Biri $\\omega=0$, diğeri $\\omega=1000$ rad/s için olmak üzere iki ayrı devre çiziniz.', 'DC\'de indüktör kısa devredir ve sinüs kaynağının gerilimi 0 V alınır. Buna göre A düğümünün gerilimini belirleyiniz.', 'Farklı frekanslara ait ortalama güçler toplanır.'],
      steps: [
        ['**DC.** İndüktör ve sinüs kaynağı kısa devredir. A düğümünün gerilimi 0 V\'tur. $R_2$\'nin gerilimi sıfırdır.', r`i' = \frac{24}{6} = 4\ \text{A}`, 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 5,0 6\nR2 R 5,0 5,4 3\nW 5,0 9,0 9,4 0,4\nN 5,0 A t', 'DC devresi: A düğümü, indüktör ve kaynak üzerinden toprağa bağlıdır'],
        ['**Sinüs.** Pilin yerine kısa devre konur. $R_1$ ve $R_2$ paraleldir: 2 Ω. İndüktörün empedansı $j2\\ \\Omega$\'dur.', r`Z = 2+j2 = 2.828\angle45^\circ\ \Omega`, 'R1 R 0,0 0,4 2 flip name=""\nL1 L 0,0 5,0 2m show="j2 Ω" i="I" irev\nV2 VAC 5,0 5,4 12 name=""\nW 0,4 5,4\nN 0,0 A t', 'Sinüs devresi: kaynağa seri 2 ohm ve j2 ohm'],
        ['Genlik hesaplanır. Sinüs kaynağının verdiği akım A düğümüne doğru, yani seçilen ok yönüne ters geçer. Bu nedenle bu bileşenin işareti eksidir. Genlik bundan etkilenmez.', r`I = \frac{12}{2.828} = 4.243\ \text{A}`],
        ['Toplam akım yazılır.', r`i = 4-4.243\cos(1000t-45^\circ)\ \text{A}`],
        ['Etkin değer (RMS) hesaplanır; karelerin ortalamaları toplanır.', r`I_{rms} = \sqrt{4^2+\tfrac12\times4.243^2} \qquad = \sqrt{16+9} \qquad = 5\ \text{A}`],
        ['$R_1$\'in gerilimi DC devresinde 24 V\'tur. Sinüs devresinde ise 2 Ω\'luk eşdeğer direncin gerilimine eşittir; genliği $4.243\\times2 = 8.485$ V\'tur.', r`P = \frac{24^2}{6}+\frac{8.485^2}{2\times6} = 96+6 \qquad = 102\ \text{W}`],
      ],
      check_note: 'Güç dengesi: pil $24\\times4 = 96$ W, sinüs kaynağı $\\frac12\\times12\\times4.243\\times\\cos45^\\circ = 18$ W, birlikte 114 W verir. $R_1$ 102 W, $R_2$ ise $8.485^2/(2\\times3) = 12$ W çeker.',
      check: ({ sim, C }) => { const d = sim().dc(), a = sim().ac(1000), i0 = d.i('L1'), i1 = C.abs(a.i('L1')); return [i0, i1, Math.hypot(i0, i1 / Math.SQRT2), d.p('R1') + a.s('R1')[0]]; } },
    { level: 2, title: 'Maksimum güç koşulu', text: r`a ve b uçları arasına bir $Z_L$ yükü bağlanacaktır.`,
      fig: 'V_s VAC 0,0 0,4 40 flip show="40 cos(1000t) V"\nR1 R 0,0 5,0 10\nC1 C 5,0 5,4 100u\nL1 L 5,0 10,0 15m\nP 10,0 a r\nW 0,4 10,4\nP 10,4 b r', alt: '40 cos 1000 t voltluk kaynak, 10 ohm, alt tele bağlı 100 mikrofarad ve ardından a ucuna seri 15 milihenri',
      ask: [{ q: 'Açık devre geriliminin genliği kaçtır?', ans: 28.28, unit: 'V' }, { q: '$Z_{th}$\'nin gerçel kısmı kaçtır?', ans: 5, unit: 'Ω' }, { q: '$Z_{th}$\'nin sanal kısmı kaçtır?', ans: 10, unit: 'Ω' }, { q: 'Bir yükün çekebileceği en büyük ortalama güç kaçtır?', ans: 20, unit: 'W' }, { q: 'Yük yalnızca bir direnç olabiliyorsa çekebileceği en büyük ortalama güç kaçtır?', ans: 12.36, unit: 'W' }],
      hints: ['a ve b uçları açıkken indüktörden akım geçmez.', 'Yalnızca dirençten oluşan yük için en uygun değer $|Z_{th}|$\'dir. Ardından akımı hesaplayınız.'],
      steps: [
        ['Uçlar açık devredir; 10 Ω ve $-j10\\ \\Omega$ bir gerilim bölücü oluşturur. İndüktörden akım geçmez.', r`V_{th} = 40\cdot\frac{-j10}{10-j10} \qquad = 20-j20 \qquad = 28.3\angle{-45^\circ}\ \text{V}`],
        ['Kaynak etkisiz hâle getirilir. a ucundan bakıldığında indüktör, birbirine paralel 10 Ω ve kondansatöre ($5-j5\\ \\Omega$) seridir.', r`Z_{th} = j15+5-j5 \qquad = 5+j10\ \Omega`, 'R1 R 0,0 0,4 10 flip\nW 0,0 5,0\nC1 C 5,0 5,4 100u show="−j10 Ω"\nL1 L 5,0 10,0 15m show="j15 Ω"\nP 10,0 a r\nW 0,4 10,4\nP 10,4 b r', 'Kaynağı etkisiz hâle getirilmiş devrenin a ve b uçlarından görünüşü'],
        ['En büyük gücü çeken yük, eşlenik empedanstır: $5-j10\\ \\Omega$. Bu empedans, örneğin 5 Ω ile 100 µF\'ın seri bağlanmasıyla elde edilir.', r`P_{max} = \frac{28.28^2}{8\times5} = \frac{800}{40} \qquad = 20\ \text{W}`, 'V_th VAC 0,0 0,4 28.28 ph=-45 flip name="V_{th}"\nZ_th Z 0,0 5,0 5+10j name="Z_{th}"\nZ_L Z 5,0 5,4 5-10j\nW 0,4 5,4', 'Eşlenik yüke bağlı Thévenin eşdeğeri'],
        ['Yalnızca dirençten oluşan yük için en uygun değer hesaplanır.', r`R_L = |5+j10| = 11.18\ \Omega`],
        ['Bu yükün gücü hesaplanır.', r`P = \frac{\frac12\times800\times11.18}{(5+11.18)^2+10^2} \qquad = \frac{4472}{361.8} \qquad = 12.4\ \text{W}`],
      ],
      check_note: 'Son formülde 5 Ω ve 20 Ω\'luk dirençler kullanılırsa 10.0 W ve 11.0 W bulunur. Her iki değer de 12.4 W\'tan küçüktür.',
      check: ({ sim, C }) => { const s = sim(), z = s.z(1000, 'a', 'b'), v = s.ac(1000).v('a', 'b'); const load = q => { const t = sim(`V_s VAC 0,0 0,4 40
R1 R 0,0 5,0 10
C1 C 5,0 5,4 100u
L1 L 5,0 10,0 15m
Z_L Z 10,0 10,4 ${q}
W 0,4 10,4
GND 0,4`); return t.ac(1000).s('Z_L')[0]; }; let m = 0; for (let R = 2; R < 40; R += .05) m = Math.max(m, load(R.toFixed(2))); return [C.abs(v), z[0], z[1], load('5-10j'), m]; } },
    { level: 3, title: 'Uzun bir kabloyla beslenen motor ve ısıtıcı', text: r`230 V (RMS), 50 Hz'lik bir şebeke, birbirine paralel iki cihazı beslemektedir: 0.6 geri güç katsayısıyla 1500 W çeken bir motor ve 1000 W çeken bir ısıtıcı (direnç). Bunlara paralel bir kondansatör eklenebilir. Cihazlara giden kablonun toplam direnci 0.8 Ω'dur. Bütün şıklarda cihazların uçlarındaki gerilimi 230 V alınız.`,
      fig: 'P 0,0 "" l\nP 0,5 "" l\nR_c R 0,0 4,0 0.8 name=""\nC1 C 5,0 5,5 C name=""\nW 4,0 15,0\nZ_m Z 10,0 10,5 Z name="" show="motor"\nR_h R 15,0 15,5 R name="" show="ısıtıcı"\nW 0,5 15,5', alt: 'Şebeke uçları, 0.8 ohmluk kablo direnci, ardından birbirine paralel kondansatör, motor ve ısıtıcı',
      ask: [{ q: 'Motorun reaktif gücü kaçtır?', ans: 2000, unit: 'VAR' }, { q: 'Kondansatör yokken kablodaki akımın etkin değeri (RMS) kaçtır?', ans: 13.92, unit: 'A' }, { q: 'İki cihazın toplam güç katsayısı kaçtır?', ans: 0.7809, unit: '' }, { q: 'Bu güç katsayısını 0.95 geri yapan sığa kaçtır?', ans: 70.9, unit: 'µF' }, { q: 'Bu durumda kablodaki ısı gücü ne kadar azalır?', ans: 50.3, unit: 'W', tol: 0.04 }],
      hints: ['$P$ değerleri kendi aralarında, $Q$ değerleri kendi aralarında toplanır. Güç katsayıları ve akımlar doğrudan toplanmamalıdır.', 'Isıtıcı için $Q=0$\'dır.', 'Kablodaki ısı gücü $R\\,I_{rms}^2$\'dir.'],
      steps: [
        ['Motor için $\\cos\\theta = 0.6$ olduğundan $\\sin\\theta = 0.8$ ve $\\tan\\theta = \\frac43$\'tür.', r`Q = 1500\times\tfrac43 = 2000\ \text{VAR}`],
        ['Isıtıcının gücü eklenir.', r`P = 1500+1000 \qquad = 2500\ \text{W},\qquad Q = 2000\ \text{VAR}`],
        ['Görünür güç hesaplanır.', r`|S| = \sqrt{2500^2+2000^2} \qquad = 3202\ \text{VA}`],
        ['Akım ve güç katsayısı hesaplanır.', r`I_{rms} = \frac{3202}{230} = 13.92\ \text{A},\qquad \cos\theta = \frac{2500}{3202} = 0.781`],
        ['0.95 güç katsayısı için izin verilen reaktif güç bulunur; $\\tan\\theta_2 = 0.3287$\'dir.', r`Q_2 = 2500\times0.3287 \qquad = 822\ \text{VAR}`],
        ['Aradaki farkı kondansatör karşılar.', r`C = \frac{2000-822}{314.2\times230^2} \qquad = 70.9\ \mu\text{F}`],
        ['Yeni akım hesaplanır.', r`I_{rms} = \frac{2500}{230\times0.95} \qquad = 11.44\ \text{A}`],
        ['Kablodaki ısı gücü, kondansatörsüz ve kondansatörlü durum için hesaplanır.', r`0.8\,(13.92^2-11.44^2) \qquad = 155.0-104.7 \qquad = 50.3\ \text{W}`],
      ],
      check_note: 'Motorun akımı tek başına $1500/(230\\times0.6) = 10.87$ A, ısıtıcının akımı 4.35 A\'dir. Etkin değerlerin doğrudan toplamı 15.2 A olur ve bu değer 13.92 A\'den büyüktür. Akım fazörleri aynı yönde olmadığından bu sonuç beklenir.',
      check: ({ sim, C }) => { const V = 230 * Math.SQRT2, w = 100 * PI, Zm = C.polar(230 * 230 * .6 / 1500, Math.acos(.6) * 180 / PI), Rh = 52.9; const run = c => sim(`V1 VAC 0,0 0,4 ${V}
Ra AM 0,0 3,0
Z1 Z 3,0 3,4 ${Zm[0]}+${Zm[1]}j
R2 R 6,0 6,4 ${Rh}
C1 C 9,0 9,4 ${c}u
W 3,0 9,0
W 0,4 9,4
GND 0,4`).ac(w); const pf = c => { const s = run(c).s('V1'); return -s[0] / C.abs(s); }; const I = c => C.abs(run(c).i('V1')) / Math.SQRT2; let lo = 0, hi = 118; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (pf(m) < .95) lo = m; else hi = m; } return [run(1e-9).s('Z1')[1], I(1e-9), pf(1e-9), lo, .8 * (I(1e-9) ** 2 - I(lo) ** 2)]; } },
    { level: 3, title: 'Fazör bölgesinde bağımlı kaynak', text: r`Bağımlı kaynak, A düğümüne $2i_x$ akımını vermektedir. Devre kalıcı durumdadır.`,
      fig: 'V_s VAC 0,0 0,4 10 flip show="10 cos(5000t) V"\nR1 R 0,0 5,0 2k i="i_x"\nF1 F 5,4 5,0 2 sense=R1 show="2i_x"\nW 5,0 13,0\nR2 R 9,0 9,4 2k\nC1 C 13,0 13,4 0.3u\nW 0,4 13,4\nGND 0,4\nN 5,0 A', alt: '10 cos 5000 t voltluk kaynak; A düğümüne giden ve akımı i_x olan 2 kiloohm; A\'ya 2 i_x akımını veren bağımlı kaynak; A\'dan toprağa 2 kiloohm ve 0.3 mikrofarad',
      ask: [{ q: '$v_A$\'nın genliği kaçtır?', ans: 6, unit: 'V' }, { q: '$v_A$\'nın fazı kaçtır?', ans: -36.87, unit: '°' }, { q: '$i_x$\'in genliği kaçtır?', ans: 3.162, unit: 'mA' }, { q: 'Bağımlı kaynağın verdiği ortalama güç kaçtır?', ans: 6, unit: 'mW' }, { q: r`$R_2$ ve $C$'nin yerine, en büyük ortalama gücü çeken yük bağlanmaktadır. Bu güç kaçtır?`, ans: 18.75, unit: 'mW' }],
      hints: ['V, mA ve kΩ birimlerini kullanınız. Kondansatörün admitansı $j\\omega C = j1.5$ mS\'dir.', 'A düğümüne sol kısımdan $3I_x$ akımı gelir.', 'Son şık için $R_2$\'nin solunda kalan devrenin $V_{th}$ ve $Z_{th}$ değerlerini bulunuz.'],
      steps: [
        ['$I_x$ akımı, bilinmeyen $V_A$ cinsinden yazılır.', r`I_x = \frac{10-V_A}{2}`],
        ['A düğümüne KAY uygulanır: soldan $I_x+2I_x$ girer, akım $R_2$ ve $C$ üzerinden çıkar.', r`3\cdot\frac{10-V_A}{2} = \frac{V_A}{2}+j1.5\,V_A`],
        ['Terimler düzenlenir.', r`15 = (2+j1.5)\,V_A \qquad = 2.5\angle36.87^\circ\;V_A`],
        ['Düğüm gerilimi hesaplanır.', r`V_A = 6\angle{-36.87^\circ} \qquad = 4.8-j3.6\ \text{V}`],
        ['Akım hesaplanır.', r`I_x = \frac{10-4.8+j3.6}{2} \qquad = 2.6+j1.8\ \text{mA},\qquad |I_x| = 3.162\ \text{mA}`],
        ['Bağımlı kaynak, $V_A$ geriliminde $2I_x$ akımını verir.', r`P = \tfrac12\operatorname{Re}\{V_A\,(2I_x)^*\} \qquad = \operatorname{Re}\{(4.8-j3.6)(2.6-j1.8)\}`],
        ['Çarpma yapılır: $(-j3.6)(-j1.8) = -6.48$.', r`P = 12.48-6.48 = 6\ \text{mW}`],
        ['**Maksimum güç için yük.** $R_2$ ve $C$ devreden çıkarılır. Uçlar açıkken $3I_x = 0$ olur, bu nedenle $R_1$\'den akım geçmez.', r`V_{th} = 10\ \text{V}`],
        ['A ile toprak kısa devre edilir: $V_A=0$.', r`I_{sc} = 3\times\frac{10}{2} = 15\ \text{mA},\qquad Z_{th} = \frac{10}{15} = 0.667\ \text{k}\Omega`],
        ['Empedans gerçel olduğundan en büyük gücü çeken yük 667 Ω\'luk bir dirençtir.', r`P_{max} = \frac{10^2}{8\times0.667} \qquad = 18.75\ \text{mW}`],
      ],
      check_note: 'İlk devrede güç dengesi: kaynak $\\frac12\\times10\\times2.6 = 13$ mW, bağımlı kaynak 6 mW verir. $R_1$ $\\frac12\\times10\\times2 = 10$ mW, $R_2$ ise $\\frac12\\times36/2 = 9$ mW çeker. Her iki toplam da 19 mW\'tır.',
      check: ({ sim, C }) => { const a = sim().ac(5000), v = a.v('A'), i = a.i('R1'); const L = R => sim(`V_s VAC 0,0 0,4 10
R1 R 0,0 5,0 2k
F1 F 5,4 5,0 2 sense=R1
R2 R 9,0 9,4 ${R}
W 5,0 9,0
W 0,4 9,4
GND 0,4`).ac(5000).s('R2')[0]; let m = 0; for (let R = 300; R < 1200; R += 2) m = Math.max(m, L(R)); return [C.abs(v), C.deg(v), C.abs(i) * 1e3, C.mul(v, [i[0], -i[1]])[0] * 1e3, m * 1e3]; } },
    { level: 4, title: 'Kapalı bir devrenin üç ölçümle belirlenmesi', text: r`İki ucu bulunan kapalı bir kutunun içinde birbirine seri ideal bir sinüs kaynağı, bir direnç ve bir indüktör vardır. Ölçümler, yalnızca **etkin değeri (RMS)** gösteren ve akım çekmeyen bir voltmetreyle yapılmaktadır. Voltmetre, fazlar hakkında bilgi vermemektedir.

$\omega = 1000$ rad/s iken voltmetre şu değerleri göstermektedir:

- uçlara başka hiçbir eleman bağlı değilken 60.00 V,
- uçlar arasında 50 Ω'luk bir direnç varken 33.54 V,
- uçlar arasında (tek başına) 20 µF'lık bir kondansatör varken 94.87 V.`,
      fig: 'V_s VAC 0,0 0,4 V_s flip name=""\nR1 R 0,0 4,0 R name=""\nL1 L 4,0 8,0 L name=""\nP 8,0 a r\nW 0,4 8,4\nP 8,4 b r', alt: 'Kutunun içi: a ve b uçları arasında birbirine seri kaynak, R direnci ve L indüktörü',
      ask: [{ q: 'Kutunun içindeki $R$ direnci kaçtır?', ans: 30, unit: 'Ω' }, { q: '$L$ indüktansı kaçtır?', ans: 40, unit: 'mH' }, { q: r`Kutunun $\omega = 1000$ rad/s'de verebileceği en büyük ortalama güç kaçtır?`, ans: 30, unit: 'W' }, { q: r`En büyük gücü çeken yük, **seri** bir direnç ve kondansatörle oluşturulmaktadır. Ardından kutudaki kaynağın gerilimi aynı kalmakta, açısal frekansı $\omega = 2000$ rad/s olmaktadır. Yükün bu frekansta çektiği ortalama güç kaçtır?`, ans: 15, unit: 'W' }, { q: r`En büyük gücü çeken yük (1000 rad/s için), bunun yerine **paralel** bir direnç ve kondansatörle oluşturulsaydı yükün 2000 rad/s'de çektiği ortalama güç kaç olurdu?`, ans: 8.427, unit: 'W' }],
      hints: ['Kutu için $Z = R+jX$ yazınız. Yüklü ölçümlerin her biri, $R+jX+Z_{load}$ empedansının büyüklüğü için bir denklem verir.', 'İki denklemin de karesini alınız ve denklemleri taraf tarafa çıkarınız. $R$ ve $X$\'in kareleri birbirini götürür; $R$ ile $X$ arasında basit bir bağıntı kalır.', 'En büyük gücü çeken seri yük $R-jX$\'tir. Paralel biçim için $Y = 1/(R-jX)$ admitansını hesaplayınız ve iki kısmını belirleyiniz.', '2000 rad/s\'de kutunun içindeki ve dışındaki bütün reaktansların değiştiğine dikkat ediniz.'],
      steps: [
        ['$X = \\omega L$ olmak üzere $Z = R+jX$ olsun. **Dirençle yapılan ölçüm.** Akım $33.54/50 = 0.6708$ A\'dir ve bu akımı 60 V\'luk kaynak sağlar.', r`|R+50+jX| = \frac{60}{0.6708} \qquad = 89.44\ \Omega`],
        ['İki tarafın karesi alınır.', r`(R+50)^2+X^2 = 8000`],
        ['**Kondansatörle yapılan ölçüm.** Kondansatörün empedansı $-j50\\ \\Omega$\'dur, bu nedenle akım $94.87/50 = 1.897$ A\'dir.', r`|R+j(X-50)| = \frac{60}{1.897} \qquad = 31.62\ \Omega`],
        ['İki tarafın karesi alınır.', r`R^2+(X-50)^2 = 1000`],
        ['Her iki denklemde de parantezler açılır. Parantezlerden gelen 2500 sağ tarafa geçirilir.', r`R^2+X^2+100R = 5500,\qquad R^2+X^2-100X = -1500`],
        ['Denklemler taraf tarafa çıkarılır. Kareli terimler birbirini götürür.', r`100R+100X = 7000 \qquad \Rightarrow\; X = 70-R`],
        ['Bulunan bağıntı birinci denklemde yerine yazılır.', r`R^2+(70-R)^2+100R \qquad = 5500 \qquad \Rightarrow\; R^2-20R-300 = 0`],
        ['Çarpanlara ayrılır: $(R-30)(R+10) = 0$. Direnç negatif olamaz.', r`R = 30\ \Omega,\qquad X = 40\ \Omega,\qquad L = \frac{40}{1000} = 40\ \text{mH}`],
        ['**En büyük güç.** Etkin değerlerle (RMS) $\\frac12$ çarpanı kullanılmaz, bu nedenle formülde 8 yerine 4 bulunur.', r`P_{max} = \frac{60^2}{4\times30} = 30\ \text{W}`],
        ['**Seri yük.** 1000 rad/s\'de yük 30 Ω ve $-j40\\ \\Omega$\'dur. 2000 rad/s\'de kondansatörün reaktansı yarıya iner, kutudaki indüktörün reaktansı iki katına çıkar.', r`Z_{total} = 30+j80+30-j20 \qquad = 60+j60\ \Omega`, 'V_s VAC 0,0 0,4 60 flip show="60 V RMS"\nR1 R 0,0 4,0 30\nL1 L 4,0 8,0 40m show="j80 Ω"\nR2 R 8,0 8,3 30\nC1 C 8,3 8,6 25u show="−j20 Ω"\nW 0,4 0,6 8,6', '2000 rad/s\'de seri yük'],
        ['Yükün 30 Ω\'luk direncinin çektiği güç hesaplanır.', r`I_{rms}^2 = \frac{60^2}{60^2+60^2} = 0.5\ \text{A}^2,\qquad P = 0.5\times30 = 15\ \text{W}`],
        ['**Paralel yük.** 1000 rad/s\'deki aynı $30-j40\\ \\Omega$ empedansı, admitans olarak yazılır.', r`Y = \frac{1}{30-j40} = \frac{30+j40}{2500} \qquad = 0.012+j0.016\ \text{S}`],
        ['Buna göre direnç $1/0.012 = 83.3\\ \\Omega$, sığa $0.016/1000 = 16$ µF\'tır. 2000 rad/s\'de admitansın kondansatörden gelen kısmı iki katına çıkar.', r`Y = 0.012+j0.032\ \text{S} \qquad  \qquad  \qquad \Rightarrow\; Z = \frac{0.012-j0.032}{0.001168} \qquad = 10.27-j27.40\ \Omega`, 'V_s VAC 0,0 0,4 60 flip show="60 V RMS"\nR1 R 0,0 4,0 30\nL1 L 4,0 8,0 40m show="j80 Ω"\nR2 R 8,0 8,4 83.3\nW 8,0 12,0\nC1 C 12,0 12,4 16u\nW 0,4 12,4', '2000 rad/s\'de paralel yük'],
        ['Toplam empedans ve akım hesaplanır.', r`Z_{total} = 40.27+j52.60\ \Omega,\qquad I_{rms}^2 = \frac{3600}{4389} = 0.820\ \text{A}^2`],
        ['Ortalama gücü yalnızca yükün gerçel kısmı çeker.', r`P = 0.820\times10.27 \qquad = 8.43\ \text{W}`],
      ],
      check_note: 'İlk şıkkın sağlaması: 30 Ω ve 40 Ω ile $\\sqrt{80^2+40^2} = 89.44$ ve $\\sqrt{30^2+10^2} = 31.62$ bulunur. Son iki sonuç, bir frekansta empedansları eşit olan iki yükün farklı devreler olduğunu gösterir.',
      check: ({ sim, C }) => { /* search R and X from the readings by brute force */ let best = [1e9]; for (let R = 1; R < 90; R += .1) for (let X = 1; X < 90; X += .1) { const e = Math.abs(3000 / Math.hypot(R + 50, X) - 33.54) + Math.abs(3000 / Math.hypot(R, X - 50) - 94.87); if (e < best[0]) best = [e, R, X]; } const [, R, X] = best, V = 60 * Math.SQRT2, box = `V1 VAC 0,0 0,4 ${V}
R1 R 0,0 4,0 30
L1 L 4,0 8,0 40m
W 0,4 12,4
GND 0,4
`; const s1 = sim(box + 'R2 R 8,0 8,2 30\nC1 C 8,2 8,4 25u'), s2 = sim(box + 'R2 R 8,0 8,4 83.3333\nW 8,0 12,0\nC1 C 12,0 12,4 16u'); const y = C.inv([R, -X]), eq = Math.abs(1 / y[0] - 83.33) < 1; return [R, X, s1.ac(1000).s('R2')[0], s1.ac(2000).s('R2')[0], eq ? s2.ac(2000).s('R2')[0] : NaN]; } },
  ],
});
})();
