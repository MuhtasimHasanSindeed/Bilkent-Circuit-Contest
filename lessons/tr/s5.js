/* Generated from ../s5.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
/* hand-drawn figures that are not circuits: plates, fields, slabs. Same classes as the schematics, so both themes work. */
const pic = (w, h, alt, cap, body) => ({ html: `<figure class="fig"><div class="figbox"><svg class="schem" viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.15)}px" role="img" aria-label="${alt}">${body}</svg></div><figcaption>${BCC.inline(cap)}</figcaption></figure>` });
const ln = (x1, y1, x2, y2, c = '') => `<path class="s ${c}" d="M${x1} ${y1}L${x2} ${y2}"/>`;
const tx = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const arr = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" style="stroke:var(--i);stroke-width:2;fill:none"/><path class="iarr" transform="translate(${x} ${y2}) rotate(${y2 > y1 ? 90 : -90})" d="M4 0L-6-5V5z"/>`;
const rect = (x, y, w, h, f, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:var(${f});fill-opacity:${o};stroke:var(--el);stroke-width:1.6"/>`;
const row = (x0, n, dx, y, s) => Array.from({ length: n }, (_, k) => tx(x0 + k * dx, y, s, 'pol')).join('');
const E0 = 8.854e-12;

/* capacitor network solved as a resistor network with R = 1/C: the same equations with charge in place of current */
const asR = (src) => src.replace(/^(\S+) C (\S+) (\S+) ([\d.]+)u?/gm, (_, n, a, b, c) => `${n} R ${a} ${b} ${1 / c}`);

const share = p => `C1 C 0,0 0,4 ${p.C1}u ic=${p.V1}
R1 R 0,0 5,0 ${p.R}
C2 C 5,0 5,4 ${p.C2}u ic=${p.V2}
W 0,4 5,4
GND 0,4
N 0,0 A
N 5,0 B`;
const shareRun = p => { const Cs = p.C1 * p.C2 / (p.C1 + p.C2) * 1e-6, T = 0.02, s = BCC.sim(share(p)).tran({ T, n: 400, ic: true }); return { s, T, tau: p.R * Cs }; };

BCC.lesson({
  id: 's5',
  intro: 'Kondansatör, elektrik yükünü ve bu yükle birlikte enerjiyi depolayan devre elemanıdır. Bu derste C = εA/d bağıntısının elde edilişi, kondansatörlerin birleştirilmesi, kondansatörlerin kalıcı durumdaki davranışı ve yüklü kondansatörlerin birbirine bağlandığı devrelerin çözümü ele alınmaktadır.',
  goals: [
    'Q = CV ve i = C dv/dt bağıntılarını kullanmak, kondansatör geriliminin neden ani olarak değişemeyeceğini açıklamak',
    'C = κε₀A/d bağıntısını açıklamak, aralığı kısmen dielektrikle dolu kondansatörleri çözmek',
    'Depolanan enerjiyi, üç formülden uygun olanını kullanarak hesaplamak',
    'Köprü, simetrik devre ve sonsuz merdiven devre biçimindekiler dâhil, kondansatör devrelerini sadeleştirmek',
    'Kondansatör içeren DC devreleri kalıcı durumda çözmek',
    'Yük paylaşımından sonraki gerilimleri ve kaybolan enerjiyi bulmak',
    'Levhalar birbirinden uzaklaştırılırken enerji dengesini doğru kurmak',
  ],
  prereqs: [
    { title: 'Yük ve enerji hesaplarında mikro, nano ve piko ön ekleri', body: [
      'Sığa değerleri farad cinsinden çok küçük sayılardır. Bu nedenle hesaplarda üç ön ek sık sık kullanılır.',
      { table: [['Ön ek', 'Çarpan', 'Örnek'], ['mikro, µ', '$10^{-6}$', '4.7 µF = 0.000 004 7 F'], ['nano, n', '$10^{-9}$', '100 nF = 0.1 µF'], ['piko, p', '$10^{-12}$', '330 pF = 0.33 nF']] },
      'Ön ekler hesap boyunca korunabildiğinden, üslü çarpanları açıkça yazmak çoğu zaman gerekmez:',
      r`- µF × V = µC
- µF × V² = µJ
- µC ÷ µF = V
- µF × V ÷ ms = mA, çünkü $10^{-6}/10^{-3} = 10^{-3}$`,
      r`Alan birimlerinin dönüştürülmesinde sık hata yapılır. 1 cm = $10^{-2}$ m olduğundan 1 cm² = $(10^{-2})^2 = 10^{-4}$ m² olur. Benzer şekilde 1 mm² = $10^{-6}$ m² olur.`,
      { ask: { q: r`$5\ \mu\text{F}\times 12\text{ V}$ çarpımının sonucu nedir?`, ans: 60, unit: 'µC', why: '5 × 12 = 60 bulunur, mikro ön eki sonuçta korunur.' } },
    ] },
    { title: 'Terslerin toplamı: 1/x = 1/a + 1/b denkleminin çözümü', body: [
      'Bu bağıntı paralel dirençlerde kullanılmıştı. Seri bağlı kondansatörlerde de aynı bağıntı geçerlidir. Sağ taraftaki kesirler ortak paydada toplanır.',
      { derive: [
        [r`\frac1x = \frac1a+\frac1b = \frac{b}{ab}+\frac{a}{ab}`, 'Her kesrin payı ve paydası, paydasında eksik olan çarpanla çarpılır. Kesrin değeri değişmez.'],
        [r`\frac1x = \frac{a+b}{ab}`, 'Paydalar eşit olduğundan paylar toplanır.'],
        [r`x = \frac{ab}{a+b}`, 'Her iki tarafın tersi alınır. Sonuç “çarpım bölü toplam” biçimindedir.'],
      ] },
      'Üç terim bulunduğunda önce $1/x$ hesaplanır, en sonda sonucun tersi alınır. “Çarpım bölü toplam” kuralı yalnızca iki terim için geçerlidir.',
    ] },
    { title: 'Eğim, alan ve dv/dt gösterimi', body: [
      r`$v$'nin $t$'ye göre grafiğinin eğimi $\frac{\Delta v}{\Delta t}$ oranıdır: gerilimdeki volt cinsinden artış, bu artışın saniye cinsinden süresine bölünür. Grafik eğri ise, seçilen anın çevresinde grafiğin doğru sayılabileceği kadar küçük bir aralık incelenir. O andaki eğim $\frac{dv}{dt}$ ile gösterilir, birimi volt/saniyedir.`,
      '$i$\'nin $t$\'ye göre grafiğinin altındaki alan, çok sayıda ince şeridin $i\\,\\Delta t$ alanlarının toplamıdır. Her şeridin alanı akım ile zamanın çarpımı, yani yüktür. Dolayısıyla grafiğin altındaki alan, taşınan toplam yükü verir. Bu konu 1. derste ayrıntılı olarak ele alınmıştır.',
      'Bir üçgenin alanı, onu çevreleyen dikdörtgenin alanının yarısıdır: dikdörtgen, köşegeni boyunca iki eş üçgene ayrılır.',
      { eq: r`\text{üçgen} = \tfrac12\times\text{taban}\times\text{yükseklik}` },
    ] },
    { title: 'Kuvvet, iş ve elektrik alan', body: [
      r`Bir cisme, hareket yönünde sabit bir $F$ kuvveti uygulanmakta ve cisim $d$ kadar yol almaktadır. Bu sırada harcanan enerjiye **iş** denir ve $W = Fd$ ile hesaplanır. Bir newton ile bir metrenin çarpımı bir joule'dür.`,
      'Yükler, birbirine dokunmadan kuvvet uygular: aynı işaretli yükler birbirini iter, zıt işaretli yükler birbirini çeker. Bu etkiyi tanımlamak için, belirli bir noktaya konan bir coulombluk yüke etki edecek kuvvet göz önüne alınır. Bu büyüklüğe o noktadaki **elektrik alan** denir ve $E$ ile gösterilir.',
      { eq: r`E = \frac{F}{q}\qquad\text{birimi newton/coulomb}` },
      r`Burada iki deneysel sonuç kullanılacaktır. Birincisi, iki küçük yük arasındaki kuvvet yüklerin her biriyle doğru, uzaklığın karesiyle ters orantılıdır ($F\propto q_1q_2/r^2$, Coulomb yasası). İkincisi, birden çok yük aynı anda etki ettiğinde kuvvetler vektörel olarak toplanır (süperpozisyon).`,
      'Elektrik alanın yönü, **pozitif** bir yüke etki eden kuvvetin yönüdür: alan + yükten dışarıya, − yüke doğrudur.',
    ] },
    { title: 'Gerekli iki cebir bilgisi', body: [
      { h: 'Toplamın ve farkın karesi' },
      { eq: r`(a+b)^2 = a^2+2ab+b^2,\qquad (a-b)^2 = a^2-2ab+b^2` },
      'Bu özdeşlikler, parantezlerin terim terim çarpılmasıyla doğrulanabilir. Yük paylaşımında kaybolan enerjinin hesabında kullanılacaktır.',
      { h: 'İkinci dereceden denklemin çözümü' },
      { derive: [
        [r`x^2+px = q`, 'İkinci dereceden her denklem bu biçime getirilebilir: denklem $x^2$\'nin katsayısına bölünür ve sabit terim sağ tarafa geçirilir.'],
        [r`x^2+px+\frac{p^2}{4} = q+\frac{p^2}{4}`, 'Her iki tarafa $p^2/4$ eklenir. Bu terim, sol tarafı tam kare yapacak şekilde seçilmiştir.'],
        [r`\left(x+\frac p2\right)^2 = q+\frac{p^2}{4}`, 'Sonuç, $(a+b)^2$ açılımında $a = x$ ve $b = p/2$ alınarak doğrulanabilir.'],
        [r`x = -\frac p2 \pm\sqrt{\frac{p^2}{4}+q}`, 'Her iki tarafın karekökü alınır. Denklemin iki çözümü vardır. Sığa hesabında pozitif çözüm alınır.'],
      ] },
      { ask: { q: '$x^2+x = 6$ denkleminin pozitif çözümünü bulunuz.', ans: 2, unit: '', why: r`$x=-\frac12+\sqrt{\frac14+6} = -0.5+2.5 = 2$ bulunur. Bu değer denklemde yerine yazılırsa $4+2=6$ elde edilir.` } },
    ] },
  ],
  sections: [
    { title: 'Kondansatörün temel bağıntısı: Q = CV', body: [
      'Birbirine değmeyen, karşılıklı iki metal levha ele alınsın. Levhaların arasında hava ya da başka bir yalıtkan bulunduğundan yük bir levhadan ötekine geçemez. Bu düzeneğe **kondansatör** denir.',
      'Levhalara bir pil bağlandığında pil, + ucuna bağlı levhadan elektron çeker ve aynı sayıda elektronu öteki levhaya gönderir. Böylece levhalardan birinin yükü $+Q$, ötekinin yükü $-Q$ olur.',
      pic(430, 210, 'Solda bir pil, sağda pile bağlı iki yatay levha. Üst levhada artı, alt levhada eksi işaretleri bulunmaktadır.', 'Pil, yükü dış devre üzerinden taşır. Levhalar arasındaki aralıktan yük geçmez. İki levhanın toplam yükü sıfır kalır.',
        ln(60, 40, 250, 40) + ln(60, 170, 250, 170) + ln(60, 40, 60, 89) + ln(60, 121, 60, 170) + '<circle class="s f" cx="60" cy="105" r="16"/>' + ln(56, 98, 64, 98, 'thin') + ln(60, 94, 60, 102, 'thin') + ln(56, 112, 64, 112, 'thin') + tx(34, 110, 'V', '') +
        ln(250, 40, 250, 75) + ln(250, 170, 250, 135) + ln(170, 75, 330, 75, 'b') + ln(170, 135, 330, 135, 'b') + row(185, 6, 26, 69, '+') + row(185, 6, 26, 152, '−') + tx(342, 80, '+Q', '', 'start') + tx(342, 140, '−Q', '', 'start')),
      'Levhalar arasındaki gerilim pilin gerilimine eşit olduğunda yük akışı durur. Bu durumda pil devreden çıkarılırsa yük levhalarda kalır: levhalardaki zıt işaretli yükler birbirini çeker ve yükün geri dönebileceği bir yol yoktur. Kondansatör artık **yüklüdür** ve gerilimini korur.',
      { derive: [
        [r`Q \to 2Q \;\Rightarrow\; F \to 2F`, 'İki levhadaki yük iki katına çıkarılsın. Yük dağılımının biçimi değişmez, yalnızca her noktadaki yük iki katına çıkar. Bu nedenle levhalar arasındaki bir deneme yüküne etki eden kuvvet de her noktada iki katına çıkar.'],
        [r`F\to 2F \;\Rightarrow\; V\to 2V`, 'Gerilim, birim yük başına yapılan iştir. Aynı yol boyunca kuvvet iki katına çıkarsa iş ve dolayısıyla gerilim de iki katına çıkar.'],
        [r`\frac{Q}{V} = \text{sabit} = C`, 'Buna göre yük ile gerilim doğru orantılıdır. $C$ orantı sabiti yalnızca levhaların geometrisine ve aradaki malzemeye bağlıdır. Bu sabite **sığa** denir.'],
        [r`Q = C\,V`, 'Bağıntı düzenlenir. Sığanın birimi faraddır: 1 F = 1 coulomb/volt.'],
      ], title: 'Yükün gerilimle doğru orantılı olmasının nedeni' },
      { fig: 'C1 C 0,0 0,4 C name="" v="V_{\u00a0}" i="i"\nP 0,0 "" t\nP 0,4 "" b', alt: 'Kondansatör sembolü: iki kısa paralel çizgi, her iki yanda birer bağlantı ucu, üstte artı işareti ve üst uçtan giren akım oku', cap: 'Kondansatörün sembolü. $Q$, her zaman + işaretinin bulunduğu taraftaki levhanın yüküdür. Öteki levhanın yükü $-Q$\'dur.' },
      { plot: { x: [0, 12], y: [0, 60], xl: 'gerilim V (volt)', yl: 'yük Q (µC)', alt: 'Orijinden geçen iki doğru. 5 mikrofaradlık kondansatörün doğrusu, 2 mikrofaradlık kondansatörün doğrusundan daha diktir.', series: [{ name: '5 µF', f: v => 5 * v }, { name: '2 µF', f: v => 2 * v }] }, cap: 'Doğrunun eğimi sığadır, yani volt başına depolanan yükü coulomb cinsinden verir.' },
      { video: 'capacitor' },
      'Bir farad çok büyük bir değerdir. Uygulamada kullanılan kondansatörlerin sığaları birkaç pikofarad ile birkaç bin mikrofarad arasındadır.',
      { trap: '“Kondansatörün yükü” ifadesi **tek** bir levhanın yükünü belirtir. Kondansatörün tamamı elektriksel olarak nötrdür. Gerilimi 10 V olan 2 µF\'lık bir kondansatörün yükü 20 µC\'dur, 40 µC ya da 0 değildir.' },
      { ask: { q: 'Bir kondansatörün gerilimi 9 V iken yükü 36 µC\'dur. Gerilim 15 V\'a çıkarılırsa yük ne olur?', ans: 60, unit: 'µC', why: r`$C = 36/9 = 4$ µF değeri değişmez. Buradan $Q = 4\times15 = 60$ µC bulunur.` } },
    ] },
    { title: 'Paralel levhalar ve dielektrikler', body: [
      'Birbirine yakın düzlemsel levhalar için $C$\'nin hangi büyüklüklere bağlı olduğu hesapla bulunabilir. Bunun için önce yükten elektrik alan, sonra elektrik alandan gerilim bulunur, son olarak yük gerilime bölünür.',
      { h: '1. adım: Yüklü tek bir büyük levha' },
      'Büyük ve düz bir levha üzerine düzgün dağılmış yük ele alınsın. Levhadan $r$ uzaklıktaki elektrik alanı bulmak için, levhanın bu noktadan çıkan dar bir koni içinde kalan parçası incelenir.',
      pic(470, 215, 'Yüklü düz bir levha ve levhaya farklı uzaklıkta iki nokta. İki kat uzaktaki noktadan çıkan koni, levha üzerinde iki kat geniş bir parçayı kapsamaktadır.', 'Uzaklık iki katına çıktığında aynı koninin levhadan ayırdığı parçanın hem eni hem boyu iki katına çıkar. Bu parçadaki yük dört katıdır.',
        ln(30, 180, 440, 180, 'b') + row(44, 16, 26, 199, '+') + `<path d="M130 110L95 180H165Z" style="fill:var(--film);fill-opacity:.6;stroke:var(--el);stroke-width:1.5"/><path d="M320 40L250 180H390Z" style="fill:var(--film);fill-opacity:.6;stroke:var(--el);stroke-width:1.5"/>` + '<circle class="dot" cx="130" cy="110" r="4"/><circle class="dot" cx="320" cy="40" r="4"/>' + tx(130, 97, 'uzaklık r', 'note') + tx(320, 27, 'uzaklık 2r', 'note') + tx(130, 172, 'parça A', '') + tx(320, 172, 'parça 4A', '')),
      { derive: [
        [r`\text{parçanın yükü}: \times 4`, 'Uzaklık $r$\'den $2r$\'ye çıktığında koninin içinde kalan parçanın alanı, dolayısıyla yükü dört katına çıkar.'],
        [r`\text{birim yükün uyguladığı kuvvet}: \times \tfrac14`, 'Coulomb yasasına göre uzaklık iki katına çıktığında kuvvet dörtte birine iner. İki etki birbirini götürür ve bu sonuç her koni için geçerlidir.'],
        [r`E_{\text{levha}} = \text{her uzaklıkta aynı}`, 'Buna göre çok büyük düz bir levhanın elektrik alanı uzaklıkla azalmaz. Simetri nedeniyle alan, levhanın her iki tarafında levhaya diktir ve levhadan dışarı doğrudur.'],
        [r`E_{\text{levha}} = \frac{\sigma}{2\varepsilon_0},\qquad \sigma=\frac QA`, r`Süperpozisyon nedeniyle elektrik alan, birim alandaki yükle doğru orantılıdır. Orantı sabiti burada türetilmemiştir, **ölçülerek** belirlenir. Bu sabit, $\varepsilon_0 = 8.85\times10^{-12}$ F/m kullanılarak yazılır. Bu değer, boşluğun elektriksel geçirgenliğidir.`],
      ], title: 'Elektrik alanın uzaklıktan bağımsız olması' },
      { h: '2. adım: Zıt yüklü iki levha' },
      pic(440, 220, 'Üstte artı, altta eksi yüklü iki levha. Levhaların arasında her iki levhanın alan okları aşağı yönlüdür. Levhaların dışında oklar zıt yönlüdür.', 'Kırmızı oklar + levhanın, mavi oklar − levhanın elektrik alanını göstermektedir. Levhaların arasında alanlar aynı yönlüdür ve toplanır. Levhaların dışında alanlar birbirini götürür.',
        ln(60, 75, 380, 75, 'b') + ln(60, 145, 380, 145, 'b') + row(80, 12, 26, 68, '+') + row(80, 12, 26, 162, '−') +
        [130, 290].map(x => arr(x, 85, 132) + arr(x, 48, 18) + arr(x, 172, 202)).join('') +
        [150, 310].map(x => [[85, 132], [18, 48], [202, 172]].map(([a, b]) => `<g style="--i:var(--c1)">${arr(x, a, b)}</g>`).join('')).join('') + tx(220, 38, 'sıfır', 'note') + tx(220, 115, 'toplam', 'note') + tx(220, 192, 'sıfır', 'note')),
      { derive: [
        [r`E = \frac{\sigma}{2\varepsilon_0}+\frac{\sigma}{2\varepsilon_0} = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}`, 'Levhaların arasında + levhanın itme kuvveti ile − levhanın çekme kuvveti aynı yöndedir (aşağı doğru). Süperpozisyona göre iki alan toplanır.'],
        [r`V = E\,d`, 'Gerilim, birim yük başına yapılan iştir. Bir coulombluk yüke etki eden kuvvet $E$\'dir ve yol boyunca sabittir. Alınan yol, levhalar arasındaki $d$ uzaklığıdır.'],
        [r`V = \frac{Q\,d}{\varepsilon_0 A}`, 'Elektrik alan ifadesi yerine yazılır.'],
        [r`C = \frac QV = \frac{\varepsilon_0 A}{d}`, 'Yük gerilime bölünür. Yük sadeleşir ve sığanın yükten bağımsız olduğu görülür.'],
      ], title: 'Elektrik alandan sığanın elde edilmesi' },
      'Bu sonuç beklenen davranışla uyumludur. Levha alanı büyüdükçe yük daha geniş bir yüzeye dağılır. Levhalar arasındaki uzaklık azaldıkça birim yük başına yapılan iş, dolayısıyla aynı yük için gereken gerilim azalır.',
      'Bu hesapta levhaların boyutlarının, aralarındaki uzaklığa göre çok büyük olduğu varsayılmıştır. Levhaların kenarlarında elektrik alan bir miktar dışa taşar. Soruların hemen hemen tümünde olduğu gibi bu derslerde de bu etki ihmal edilmektedir.',
      { h: '3. adım: Aralığın yalıtkanla doldurulması' },
      'Levhaların arasındaki yalıtkan malzemeye **dielektrik** denir. Dielektriğin elektronları moleküllerinden ayrılamaz, ancak elektrik alan her molekülün yük dağılımını bir miktar kaydırır. Malzemenin iç kısmında komşu + ve − uçlar birbirini götürür. İki yüzeyde ise ince birer yük tabakası oluşur.',
      pic(440, 200, 'Aralarında dielektrik bulunan levhalar. Moleküller alan doğrultusunda uzamıştır. Dielektriğin üst yüzeyi negatif, alt yüzeyi pozitif yüklüdür.', 'Dielektriğin yüzey yükü, karşısındaki levhanın yüküyle zıt işaretlidir ve dielektriğin içindeki elektrik alanı zayıflatır.',
        ln(70, 40, 370, 40, 'b') + ln(70, 160, 370, 160, 'b') + rect(80, 52, 280, 96, '--film', .5) + row(90, 11, 26, 34, '+') + row(90, 11, 26, 180, '−') +
        [0, 1].map(j => [0, 1, 2, 3, 4, 5].map(k => { const x = 103 + k * 47, y = 80 + j * 40; return `<ellipse class="s thin" cx="${x}" cy="${y}" rx="11" ry="16"/>` + tx(x, y - 2, '−', 'pol') + tx(x, y + 14, '+', 'pol'); }).join('')).join('')),
      { derive: [
        [r`E = \frac{1}{\kappa}\cdot\frac{Q}{\varepsilon_0A}`, r`Deneyler, levha yükü aynı kalırken elektrik alanın $\kappa$ (kappa) kat azaldığını gösterir. Bu sayıya **dielektrik sabiti** denir ve değeri malzemeye bağlıdır. Bazı kitaplarda $\varepsilon_r$ ile gösterilir.`],
        [r`V = E\,d = \frac{Q\,d}{\kappa\varepsilon_0A}`, 'Elektrik alan zayıfladığından aynı yük için gerilim daha küçük olur.'],
        [r`C = \frac{\kappa\,\varepsilon_0A}{d} = \frac{\varepsilon A}{d}`, r`Bu nedenle sığa $\kappa$ kat artar. $\varepsilon = \kappa\varepsilon_0$ çarpımına malzemenin elektriksel geçirgenliği denir.`],
      ] },
      { table: [['Malzeme', 'κ (yaklaşık)'], ['Boşluk', 'tam 1'], ['Hava', '1.0006, hesaplarda 1 alınır'], ['Kâğıt', '3 ile 4 arası'], ['Cam', '5 ile 10 arası'], ['Mika', '5 ile 7 arası'], ['Su', '80']] },
      { iso: 'capacitor', ratio: '3/2', alt: 'Ray üzerinde iki metal levha. Levhalar sürüklenerek aralık değiştirilebilir, araya dielektrik tabaka yerleştirilebilir, pil bağlanabilir ya da ayrılabilir.', cap: r`Levha alanı 0.04 m²'dir. Aralık 1 mm iken ve arada tabaka yokken $C = 8.85\times10^{-12}\times0.04/0.001 = 354$ pF olur. Aralık iki katına çıkarıldığında sığa yarıya iner. Dielektrik tabaka ($\kappa = 4$) yerleştirildiğinde sığa dört katına çıkar.` },
      { trap: r`$C=Q/V$ bağıntısından “gerilim arttıkça sığa azalır” sonucu çıkarılmamalıdır. $Q$, $V$ ile aynı oranda artar ve oran sabit kalır. $C$ yalnızca geometriye ve malzemeye bağlıdır.` },
      { ask: { q: 'Bir kondansatörün levha alanı iki katına çıkarılıyor, levhalar arasındaki uzaklık yarıya indiriliyor ve aralık κ = 3 olan bir malzemeyle dolduruluyor. Sığa kaç katına çıkar?', ans: 12, unit: '', why: r`$2\times2\times3 = 12$.` } },
    ] },
    { title: 'Akım-gerilim bağıntısı: i = C dv/dt', body: [
      'Levhalar arasındaki aralıktan yük geçmediği hâlde kondansatörden “geçen” akımdan söz edilir. Bunun nedeni, bir levhaya gelen her coulombluk yüke karşılık öteki levhadan bir coulombluk yük ayrılmasıdır. Dışarıdan bakıldığında akım bir uçtan girer, öteki uçtan çıkar.',
      { derive: [
        [r`i = \frac{dq}{dt}`, 'Akımın tanımı kullanılır. Birim zamanda gelen yük, levha yükü $q$\'nun artış hızıdır.'],
        [r`q = C\,v`, 'Yük ve gerilim zamanla değiştiğinden küçük harfler kullanılmıştır. $C$ sabittir.'],
        [r`i = C\,\frac{dv}{dt}`, 'Her an $q$, $v$\'nin $C$ katı olduğundan $q$\'nun eğimi de $v$\'nin eğiminin $C$ katıdır.'],
      ], title: 'Kondansatörün akım-gerilim bağıntısı' },
      '$i$ akımının oku, $v$ geriliminin + işaretli ucundan girer (pasif işaret kuralı). Bağıntıya göre **akım, gerilimin değişim hızıyla orantılıdır**. Akımın değeri, gerilimin o andaki büyüklüğüne bağlı değildir.',
      { explore: { title: 'Gerilim grafiğinden akım grafiğinin elde edilmesi', text: 'Gerilim sabit hızla yükselmekte, 2 ms boyunca sabit kalmakta, ardından 1 ms içinde sıfıra inmektedir. Birinci grafiğin eğimini ikinci grafiğin değeriyle karşılaştırınız.',
        params: [{ k: 'V', label: 'En yüksek gerilim', min: 2, max: 10, step: 1, val: 6, unit: 'V' }, { k: 't', label: 'Yükselme süresi', min: 0.5, max: 4, step: 0.5, val: 2, unit: 'ms' }, { k: 'C', label: 'Sığa', min: 1, max: 10, step: 1, val: 5, unit: 'µF' }],
        read: p => [['Yükselme sırasında akım', p.C * p.V / p.t * 1e-3, 'A'], ['Sabit bölümde akım', 0, 'A'], ['Düşme sırasında akım', -p.C * p.V * 1e-3, 'A']],
        plot: p => { const a = p.t, b = a + 2, c = b + 1, i1 = p.C * p.V / p.t, i2 = -p.C * p.V, m = Math.max(i1, -i2, 10) * 1.15; return { x: [0, 8], y: [-m, m], xl: 't (ms)', yl: 'v (V) ve i (mA)', alt: 'Yamuk biçimli gerilim ve bu gerilimin oluşturduğu basamak biçimli akım', series: [{ name: 'gerilim $v$, V', pts: [[0, 0], [a, p.V], [b, p.V], [c, 0], [8, 0]], c: 1 }, { name: 'akım $i$, mA', pts: [[0, i1], [a, i1], [a, 0], [b, 0], [b, i2], [c, i2], [c, 0], [8, 0]], c: 2 }] }; },
        note: p => `Yükselme sırasında akım: ${p.C} µF × ${p.V} V ÷ ${p.t} ms = ${BCC.eng(p.C * p.V / p.t)} mA. Yükselme sırasında giren yük (${p.C * p.V} µC), düşme sırasında geri çıkar.` } },
      { h: 'Akımdan gerilimin bulunması' },
      { derive: [
        [r`q(t) = q(0) + \text{grafiğin altındaki alan: } i`, 'Herhangi bir andaki yük, başlangıçtaki yük ile o ana kadar gelen yükün toplamıdır.'],
        [r`v(t) = v(0) + \frac1C\,\int_0^t i\,dt`, r`Eşitlik $C$'ye bölünür. $\int$ işareti, “$i$ grafiğinin 0 ile $t$ arasında altında kalan alan” ifadesinin kısa yazılışıdır.`],
      ] },
      'Akım sabit bir $I$ değerindeyse gerilim zamanla doğrusal olarak artar: $v = v(0) + It/C$.',
      { h: 'Soru çözümünde kullanılan iki temel sonuç' },
      { derive: [
        [r`\frac{dv}{dt}=0 \;\Rightarrow\; i = 0`, '**DC kalıcı durum.** Bütün gerilimler sabit değerlerine ulaştığında kondansatörden akım geçmez. Kondansatör **açık devre** gibi davranır.'],
        [r`\Delta v = \frac{i\,\Delta t}{C} \to 0 \text{ eğer } \Delta t\to0`, '**Gerilim ani olarak değişemez.** $v$\'nin değişmesi için levhalara yük taşınması gerekir ve sonlu bir akımla bu işlem belirli bir süre alır. Bu nedenle anahtar konum değiştirdikten hemen sonra her kondansatörün gerilimi, hemen önceki değerine eşittir.'],
      ] },
      'Kondansatörün **akımı** ise ani olarak değişebilir. Dirençlerin gerilimleri de ani olarak değişebilir.',
      { trap: 'Gerilimin sıfır olması, akımın da sıfır olduğu anlamına gelmez. Dolmaya başlayan yüksüz bir kondansatörde $v=0$ olduğu anda akım en büyük değerindedir. Akım, gerilim grafiğinin yatay olduğu yerlerde sıfırdır.' },
      { trap: 'Bir kondansatör ideal bir iletkenle doğrudan ideal bir pile ya da gerilimi farklı başka bir kondansatöre bağlanırsa model sonsuz bir akım öngörür. Bu durumda gerilim ani olarak değişir. Bu tür devreler, yük paylaşımı bölümünde yükün korunumuyla çözülecektir.' },
      { ask: { q: 'Başlangıç gerilimi 2 V olan 6 µF\'lık bir kondansatöre 3 mA\'lik sabit bir akım uygulanmaktadır. 10 ms sonra kondansatörün gerilimi ne olur?', ans: 7, unit: 'V', why: r`Gelen yük $3\text{ mA}\times10\text{ ms} = 30$ µC'dur. Bu yük gerilimi $30/6 = 5$ V artırır.` } },
    ] },
    { title: 'Depolanan enerji', body: [
      'Kondansatör doldukça yük taşımak için gereken enerji artar. Taşınan ilk yük için gerilim sıfır olduğundan enerji gerekmez. Son yük ise gerilimin tam değerine karşı taşınır. Bu nedenle depolanan enerji $QV$ çarpımına eşit **değildir**.',
      { plot: { x: [0, 70], y: [0, 14], xl: 'o ana kadar taşınan yük q (µC)', yl: 'gerilim v (V)', height: 290, alt: 'Orijinden 60 mikrocoulomb ve 12 volt noktasına uzanan bir doğru. Doğrunun altındaki alan bir üçgendir.', series: [{ pts: [[0, 0], [60, 12]], c: 1 }, { pts: [[60, 0], [60, 12]], c: 1, dash: 1 }, { pts: [[30, 0], [30, 6], [33, 6.6], [33, 0]], c: 2 }], marks: [{ x: 60, y: 12, label: '(Q, V)', side: 'r' }] }, cap: 'Gerilimi 12 V\'a kadar yükselen 5 µF\'lık kondansatör. Kırmızı şerit küçük bir adımı göstermektedir: gerilim v iken Δq kadar yük taşımak için v Δq kadar enerji gerekir. Şeritlerin tümü, doğrunun altındaki üçgeni doldurur.' },
      { derive: [
        [r`\Delta w = v\,\Delta q`, 'Gerilim, birim yük başına enerjidir. Gerilim $v$ iken $\\Delta q$ yükünü taşımak için gereken enerji bu çarpımdır. Bu değer, grafikte ince bir şeridin alanıdır.'],
        [r`w = \text{doğrunun altındaki alan}`, '$q=0$ ile $q=Q$ arasındaki bütün şeritlerin alanları toplanır.'],
        [r`w = \tfrac12\,Q\,V`, 'Grafik bir doğru olduğundan ($v=q/C$) alan, tabanı $Q$ ve yüksekliği $V$ olan bir üçgenin alanıdır.'],
        [r`w = \tfrac12\,C\,V^2`, '$Q$ yerine $CV$ yazılır. Gerilimin bilindiği durumlarda bu biçim uygundur.'],
        [r`w = \frac{Q^2}{2C}`, '$V$ yerine $Q/C$ yazılır. Yükün sabit olduğu durumlarda bu biçim uygundur.'],
      ], title: 'Enerjinin grafiğin altındaki alandan bulunması' },
      { h: 'Aynı sonucun güçten elde edilmesi' },
      { derive: [
        [r`p = v\,i = v\,C\,\frac{dv}{dt}`, 'Pasif işaret kuralına göre çekilen güç yazılır.'],
        [r`p\,\Delta t = C\,v\,\Delta v`, 'Kısa bir zaman aralığındaki enerji yazılır. Zaman sadeleşir: enerji, gerilim değişiminin hızına değil, yalnızca miktarına bağlıdır.'],
        [r`w = \tfrac12CV^2`, '$Cv\\,\\Delta v$ terimlerinin 0\'dan $V$\'ye kadar toplamı yine bir üçgenin alanını verir. Üçgenin tabanı $V$, yüksekliği $CV$\'dir.'],
      ] },
      'Kondansatör boşalırken bu enerjinin tamamını devreye geri verir. Kondansatör enerjiyi depolar, direnç ise ısıya dönüştürür. Fiziksel olarak enerji, levhalar arasındaki elektrik alanda depolanır.',
      { key: r`$w = \tfrac12QV = \tfrac12CV^2 = \dfrac{Q^2}{2C}$. Bu üç bağıntı da her zaman geçerlidir. Hesapta, bilinen ve sabit kalan büyüklükleri içeren bağıntı seçilir.` },
      { trap: r`Gerilimi 5 V'tan 10 V'a çıkarmak için gereken enerji $\tfrac12C(10^2-5^2)$ değerindedir, $\tfrac12C(10-5)^2$ **değildir**. Enerjilerin farkı alınmalı, gerilimlerin farkı formülde kullanılmamalıdır.` },
      { ask: { q: 'Bir kondansatörün gerilimi 4 V\'tan 12 V\'a çıkarılıyor. Enerjisi kaç katına çıkar?', ans: 9, unit: '', why: r`Enerji $V^2$ ile orantılıdır ve $(12/4)^2 = 9$ bulunur.` } },
    ] },
    { title: 'Paralel ve seri bağlama, kapasitif gerilim bölücü', body: [
      'Paralel ya da seri bağlı iki kondansatörün yerine tek bir eşdeğer kondansatör konabilir. Bağlama kuralları yükün korunumundan, KGY\'den ve KAY\'dan elde edilir.',
      { h: 'Paralel bağlama' },
      { fig: 'P 0,0 a l\nP 0,4 b l\nW 0,0 7,0\nW 0,4 7,4\nC1 C 3,0 3,4 C_1 name="" v="V_{\u00a0}"\nC2 C 7,0 7,4 C_2 name="" v="V_{\u00a0}"', alt: 'a ve b uçları arasında yan yana iki kondansatör', cap: 'Her iki kondansatör de aynı iki düğüme bağlıdır, dolayısıyla gerilimleri eşittir.' },
      { derive: [
        [r`Q_1 = C_1V,\quad Q_2 = C_2V`, 'Her iki kondansatörün gerilimi aynıdır.'],
        [r`Q = Q_1+Q_2 = (C_1+C_2)\,V`, 'Üst levhalar birbirine iletkenle bağlı olduğundan tek bir levha gibi davranır. Toplam yük, yüklerin toplamıdır.'],
        [r`C_{\text{par}} = C_1+C_2`, 'Toplam yük gerilime bölünür. Paralel bağlı iki kondansatör, levhaları birleşerek daha büyük tek bir levha oluşturmuş gibi düşünülebilir.'],
      ], title: 'Paralel bağlamada sığaların toplanması' },
      r`KAY ile de aynı sonuç elde edilir: $i = C_1\frac{dv}{dt}+C_2\frac{dv}{dt} = (C_1+C_2)\frac{dv}{dt}$.`,
      { h: 'Seri bağlama' },
      { fig: 'P 0,0 a l\nC1 C 0,0 4,0 C_1 name="" v="V_1"\nN 4,0 m t\nC2 C 4,0 8,0 C_2 name="" v="V_2"\nP 8,0 b r', alt: 'a ile b arasında seri bağlı iki kondansatör ve aralarındaki m düğümü', cap: 'm düğümüne yalnızca iki kondansatör levhası bağlıdır. Bu düğüm, devrenin geri kalanından yalıtılmış bir bölgedir ve bu derste “ada” olarak adlandırılacaktır: adaya yük giremez ve adadan yük çıkamaz.' },
      { derive: [
        [r`-Q_1+Q_2 = 0`, 'Ada, $C_1$\'in $-Q_1$ yüklü sağ levhası ile $C_2$\'nin $+Q_2$ yüklü sol levhasından oluşur. Başlangıçta nötr olduğundan nötr kalır.'],
        [r`Q_1 = Q_2 = Q`, 'Buna göre başlangıçta yüksüz olan seri bağlı kondansatörlerin **yükleri eşittir**.'],
        [r`V = V_1+V_2 = \frac{Q}{C_1}+\frac{Q}{C_2}`, 'KGY uygulanır, ardından her kondansatör için $V=Q/C$ yazılır.'],
        [r`\frac{1}{C_{\text{seri}}} = \frac{V}{Q} = \frac1{C_1}+\frac1{C_2}`, 'Eşitliğin iki tarafı $Q$\'ya bölünür.'],
        [r`C_{\text{seri}} = \frac{C_1C_2}{C_1+C_2}`, 'İki kondansatör için sonuç “çarpım bölü toplam” biçimindedir. Eşdeğer sığa, her iki sığadan da küçüktür: seri bağlı kondansatörler, levhaları arasındaki uzaklık daha büyük olan tek bir kondansatör gibi davranır.'],
      ], title: 'Seri bağlamada sığaların terslerinin toplanması' },
      { key: 'Kondansatörlerin bağlama kuralları, dirençlerinkinin tersidir. Paralel bağlamada sığalar, seri bağlamada sığaların tersleri toplanır. $n$ tane eşit kondansatörün eşdeğer sığası seri bağlamada $C/n$, paralel bağlamada $nC$ olur.' },
      { h: 'Kapasitif gerilim bölücü' },
      { derive: [
        [r`V_1 = \frac{Q}{C_1},\qquad Q = \frac{C_1C_2}{C_1+C_2}\,V`, 'Ortak yük, seri eşdeğer sığa ile toplam gerilimin çarpımıdır.'],
        [r`V_1 = \frac{C_2}{C_1+C_2}\,V,\qquad V_2 = \frac{C_1}{C_1+C_2}\,V`, 'Paya **öteki** kondansatörün sığası yazılır. Küçük sığalı kondansatörün gerilimi daha büyüktür.'],
      ] },
      { explore: { title: 'Kapasitif gerilim bölücü', params: [{ k: 'V', label: 'Pil', min: 3, max: 24, step: 1, val: 12, unit: 'V' }, { k: 'a', label: '$C_1$', min: 1, max: 12, step: 1, val: 2, unit: 'µF' }, { k: 'b', label: '$C_2$', min: 1, max: 12, step: 1, val: 6, unit: 'µF' }], live: false, alt: 'Pil ve seri bağlı iki kondansatör',
        circuit: p => `V1 V 0,0 0,6 ${p.V} flip name=""
W 0,0 5,0
C1 C 5,0 5,3 ${p.a}u v="V_1 "
C2 C 5,3 5,6 ${p.b}u v="V_2 "
W 0,6 5,6
GND 0,6`,
        read: p => { const c = p.a * p.b / (p.a + p.b), q = c * p.V; return [['Seri eşdeğer sığa', c * 1e-6, 'F'], ['Her birinin yükü', q * 1e-6, 'C'], ['$V_1$', q / p.a, 'V'], ['$V_2$', q / p.b, 'V'], ['Enerji', q * p.V / 2 * 1e-6, 'J']]; },
        note: p => p.a === p.b ? 'Sığaları eşit olan kondansatörler gerilimi eşit olarak paylaşır.' : `$C_${p.a < p.b ? 1 : 2}$ daha küçük olduğundan gerilimin büyük kısmı onun uçlarındadır. İki kondansatörün yükü eşittir.` } },
      { example: 'sadeleştirme ve geri dönüş', text: 'Her kondansatörün gerilimini ve depolanan toplam enerjiyi bulunuz. Pil bağlanmadan önce bütün kondansatörler yüksüzdür.', fig2: 'V1 V 0,0 0,6 30 flip name=""\nW 0,0 4,0\nC1 C 4,0 4,3 6u\nC2 C 4,3 4,6 4u\nW 4,3 8,3\nC3 C 8,3 8,6 8u\nW 0,6 8,6', alt: '30 voltluk pil. 6 mikrofaradlık C1, birbirine paralel 4 mikrofaradlık C2 ve 8 mikrofaradlık C3 ile seri bağlıdır.', steps: [
        ['$C_2$ ile $C_3$ aynı iki düğüme bağlı olduğundan paraleldir. Sığaları toplanır.', r`C_{23} = 4+8 = 12\ \mu\text{F}`, 'V1 V 0,0 0,6 30 flip name=""\nW 0,0 5,0\nC1 C 5,0 5,3 6u\nC23 C 5,3 5,6 12u name="C_{23}"\nW 0,6 5,6', 'Pile seri bağlı 6 ve 12 mikrofaradlık kondansatörler'],
        ['Bu durumda $C_1$ ile $C_{23}$ seridir.', r`C = \frac{6\times12}{6+12} = 4\ \mu\text{F}`, 'V1 V 0,0 0,4 30 flip name=""\nW 0,0 5,0\nC C 5,0 5,4 4u\nW 0,4 5,4', 'Pile bağlı 4 mikrofaradlık tek kondansatör'],
        ['Pilin verdiği yük bulunur. $C_1$\'in yükü ve paralel çiftin toplam yükü bu değere eşittir.', r`Q = 4\times30 = 120\ \mu\text{C}`],
        ['Sadeleştirme adımlarında sırayla geriye dönülür.', r`V_1 = \frac{120}{6} = 20\ \text{V},\qquad V_{23} = \frac{120}{12} = 10\ \text{V}`],
        ['Paralel çiftte gerilim ortaktır, yük ise iki kondansatör arasında bölünür.', r`Q_2 = 4\times10 = 40\ \mu\text{C},\qquad Q_3 = 8\times10 = 80\ \mu\text{C}`],
        ['Toplam enerji, tek eşdeğer kondansatörden hesaplanır.', r`w = \tfrac12\times4\times30^2 = 1800\ \mu\text{J} = 1.8\ \text{mJ}`],
      ] },
      { trap: 'Seri kondansatörlerde yüklerin eşitliği ve buna dayanan gerilim bölücü formülü, yalnızca kondansatörler bağlandıklarında **yüksüzse** (ya da aralarındaki adanın toplam yükü sıfırsa) geçerlidir. Adada başlangıçta net yük varsa yük paylaşımı bölümündeki yöntem kullanılmalıdır.' },
      { ask: { q: 'Her biri 6 µF olan üç kondansatör seri bağlıdır. Eşdeğer sığa nedir?', ans: 2, unit: 'µF', why: r`$1/C = 3/6$ olduğundan $C = 2$ µF bulunur.` } },
    ] },
    { title: 'Daha karmaşık devreler: dielektrik tabakalar, köprüler, merdiven devreler', body: [
      { h: 'Kısmen dielektrikle dolu kondansatörler' },
      'Aralığın yalnızca bir kısmının dielektrikle dolu olduğu kondansatörler, seri ve paralel bağlama kurallarıyla çözülebilir. Bunun için kondansatör, elektrik alanın değişmediği bir sınırdan iki ayrı kondansatöre bölünür.',
      pic(470, 210, 'Solda, sol yarısı aralık boyunca dielektrikle dolu levhalar. Sağda, aralığın alt kısmı bütün levha alanı boyunca dielektrikle dolu levhalar.', 'Solda sınır bir levhadan ötekine uzanır, dolayısıyla yan yana iki kondansatör vardır. Sağda sınır levhalara paraleldir, dolayısıyla üst üste iki kondansatör vardır.',
        rect(30, 60, 80, 90, '--film') + ln(30, 60, 190, 60, 'b') + ln(30, 150, 190, 150, 'b') + ln(110, 35, 110, 60) + ln(110, 150, 110, 175) + tx(70, 110, 'κ') + tx(150, 110, 'hava') + tx(110, 198, 'yan yana: paralel', 'note') +
        rect(280, 105, 160, 45, '--film') + ln(280, 60, 440, 60, 'b') + ln(280, 150, 440, 150, 'b') + ln(360, 35, 360, 60) + ln(360, 150, 360, 175) + tx(360, 133, 'κ') + tx(360, 88, 'hava') + tx(360, 198, 'üst üste: seri', 'note')),
      { derive: [
        [r`C = \frac{\varepsilon_0A_1}{d}+\frac{\kappa\varepsilon_0A_2}{d}`, '**Yan yana.** Her iki parça da iki levhaya değdiğinden gerilimleri aynıdır. Parçalar paraleldir ve sığaları toplanır. Alanlar $A_1$ (hava) ve $A_2$ (dielektrik) ile gösterilmiştir.'],
        [r`\frac1C = \frac{d_1}{\varepsilon_0A}+\frac{d_2}{\kappa\varepsilon_0A}`, '**Üst üste.** Sınıra çok ince bir metal folyo yerleştirildiği varsayılsın. Folyo, gerilimin her noktada aynı olduğu bir yüzeyde bulunduğundan hiçbir büyüklüğü değiştirmez. Böylece seri bağlı iki kondansatör elde edilir.'],
        [r`C = \frac{\varepsilon_0A}{d_1+d_2/\kappa}`, 'Her iki tarafın tersi alınır. $d_2$ kalınlığındaki dielektrik tabaka, $d_2/\\kappa$ kalınlığındaki hava tabakasına eşdeğerdir.'],
      ] },
      'Tabakanın bir levhaya değmesi ya da aralığın ortasında bulunması sonucu değiştirmez. Yalnızca havanın toplam kalınlığı önemlidir. $t$ kalınlığındaki bir **metal** levhanın içinde elektrik alan bulunmadığından metalin kalınlığı hesaba katılmaz: $C=\\varepsilon_0A/(d-t)$. Metal levha, $\\kappa$ değeri sonsuz olan bir dielektrik gibi davranır.',
      { explore: { title: 'Aralığa dielektrik tabaka yerleştirilmesi', text: 'Boş kondansatörün sığası 100 pF\'dır. Dielektrik tabaka, levha alanının $x$ kesrini ya da aralık kalınlığının $x$ kesrini kaplamaktadır.', params: [{ k: 'm', label: 'Tabakanın kapladığı bölüm', options: [['alan (paralel)', 'a'], ['kalınlık (seri)', 't']], val: 'a' }, { k: 'x', label: 'Kesir $x$', min: 0, max: 1, step: 0.05, val: 0.5 }, { k: 'k', label: 'Dielektrik sabiti κ', min: 1, max: 10, step: 0.5, val: 4 }],
        read: p => [['Sığa', (p.m === 'a' ? 1 - p.x + p.k * p.x : 1 / (1 - p.x + p.x / p.k)) * 1e-10, 'F']],
        plot: p => ({ x: [0, 1], y: [0, 100 * p.k * 1.1 + 40], xl: 'kaplanan kesir x', yl: 'C (pF)', alt: 'İki doldurma biçimi için sığanın kaplanan kesre göre değişimi', series: [{ name: 'alanın bir kısmı', f: x => 100 * (1 - x + p.k * x), c: 1 }, { name: 'kalınlığın bir kısmı', f: x => 100 / (1 - x + x / p.k), c: 2 }], marks: [{ x: p.x, y: 100 * (p.m === 'a' ? 1 - p.x + p.k * p.x : 1 / (1 - p.x + p.x / p.k)) }] }),
        note: p => p.m === 'a' ? 'Paralel durumda sığa, kaplanan kesirle doğrusal olarak artar.' : 'Seri durumda sığayı kalan hava aralığı belirler. Bu nedenle hava aralığı çok küçülünceye kadar sığa az değişir.' } },
      { h: 'Dirençli devrelerle benzerlik' },
      r`Dirençte $i = \frac1R\,v$, kondansatörde $Q = C\,v$ bağıntısı geçerlidir. Akımlar için yazılan KAY ile başlangıçta yüksüz olan bir adada yükün korunumu aynı biçimdedir. Bu nedenle **$R$ yerine $1/C$ alındığında dirençli devre yöntemlerinin tümü yüksüz kondansatörler için de geçerlidir**: simetri, dengeli köprü, merdiven devre ve 2. derste görülen Y–Δ dönüşümü.`,
      { h: 'Dengeli köprüler ve simetri' },
      { fig: 'P 0,0 a l\nP 0,6 b l\nW 0,0 8,0\nW 0,6 8,6\nC1 C 3,0 3,3 C_1 name="" flip\nC2 C 3,3 3,6 C_2 name="" flip\nC3 C 8,0 8,3 C_3 name=""\nC4 C 8,3 8,6 C_4 name=""\nC5 C 3,3 8,3 C_5 name=""\nN 3,3 m l\nN 8,3 n r', alt: 'Kondansatör köprüsü: solda üstte C1, altta C2; sağda üstte C3, altta C4; iki orta düğümün arasında C5' },
      { derive: [
        [r`v_m = \frac{C_1}{C_1+C_2}V,\qquad v_n = \frac{C_3}{C_3+C_4}V`, 'Önce $C_5$ devreden çıkarılır. Devrenin her iki kolu birer kapasitif gerilim bölücüdür.'],
        [r`v_m = v_n \iff \frac{C_1}{C_2} = \frac{C_3}{C_4}`, 'Bu gerilimler eşitse $C_5$\'in gerilimi ve dolayısıyla yükü sıfırdır. Bu durumda köprü kondansatörü devreden çıkarılabilir ya da yerine kısa devre konabilir.'],
      ], title: 'C₅\'in etkisiz olduğu durum' },
      'Simetri kullanılarak aynı sonuca hesap yapılmadan ulaşılabilir. Birbirinin ayna görüntüsü olan iki düğümün gerilimleri eşittir. Bu düğümler birleştirilebilir ya da aralarındaki eleman devreden çıkarılabilir.',
      { h: 'Sonsuz merdiven devreler' },
      { example: 'sonsuz merdiven devre', text: 'Şekildeki sonsuz merdiven devrede her kondansatörün sığası $C$\'dir. a ile b arasındaki eşdeğer sığayı bulunuz.', fig2: 'P 0,0 a l\nP 0,3 b l\nCa C 0,0 3,0 C name=""\nCb C 3,0 3,3 C name=""\nCc C 3,0 6,0 C name=""\nCd C 6,0 6,3 C name=""\nCe C 6,0 9,0 C name=""\nCf C 9,0 9,3 C name=""\nW 9,0 10,0\nW 0,3 10,3\nT 12.6,1.5 "böyle devam eder"', alt: 'Eşit kondansatörlerden oluşan ve sonsuza kadar süren merdiven devre: üst telde seri kondansatörler, üst telden alt tele inen paralel kollar', steps: [
        ['Bilinmeyen sığa $x$ ile gösterilir. İlk iki kondansatör ayrıldığında geriye aynı sonsuz merdiven devre kalır. Bu nedenle kalan kısmın sığası da $x$\'tir.', r`\text{merdivenin geri kalanı} = x`, 'P 0,0 a l\nP 0,3 b l\nCa C 0,0 4,0 C name=""\nCb C 4,0 4,3 C name=""\nW 4,0 7,0\nCx C 7,0 7,3 x name=""\nW 0,3 7,3', 'Seri bir C kondansatörü ve ardından birbirine paralel C ile x'],
        ['$C$ ile $x$ paraleldir. Bunların eşdeğeri ilk $C$ ile seridir.', r`x = \frac{C\,(C+x)}{C+(C+x)}`],
        ['Denklemdeki çarpımlar açılır.', r`2Cx+x^2 = C^2+Cx \;\Rightarrow\; x^2+Cx = C^2`],
        ['İkinci dereceden denklem çözülür ve pozitif kök alınır.', r`x = \frac{\sqrt5-1}{2}\,C \approx 0.618\,C`],
        ['Sonucun denetlenmesi: $x$, ilk $C$\'den küçük olmalıdır, çünkü bu kondansatör devrenin geri kalanıyla seridir. Bulunan değer bu koşulu sağlar.'],
      ] },
      { ask: { q: 'Yukarıdaki köprüde $C_1 = 2$, $C_2 = 6$, $C_3 = 3$ ve $C_4 = 9$ µF, $C_5 = 5$ µF\'dır. a ile b arasındaki eşdeğer sığa nedir?', ans: 3.75, unit: 'µF', why: r`$2/6 = 3/9$ olduğundan köprü dengelidir ve $C_5$ etkisizdir. Sol kolda $\frac{2\cdot6}{8}=1.5$, sağ kolda $\frac{3\cdot9}{12}=2.25$ bulunur. İki kol paralel olduğundan eşdeğer sığa 3.75 µF'dır.` } },
    ] },
    { title: 'DC kalıcı durum', body: [
      'DC kaynaklı bir devre, yeterince uzun bir süre sonunda kalıcı duruma ulaşır. Kalıcı durumda gerilimler ve akımlar değişmez. Bu nedenle her kondansatör için $dv/dt = 0$ ve dolayısıyla $i=0$ olur.',
      { key: '**DC kalıcı durum çözüm adımları**\n\n1. Bütün kondansatörlerin yerine açık devre konur.\n2. Geriye kalan dirençli devre çözülür.\n3. Her açık devrenin uçlarındaki gerilim bulunur: bu gerilim, kondansatörün gerilimidir.\n4. Ardından $Q = CV$ ve $w=\\frac12CV^2$ hesaplanır.' },
      { example: 'dirençli devrede iki kondansatör', text: 'Devre uzun süredir çalışmaktadır. Her kondansatörün yükünü ve enerjisini bulunuz.', fig2: 'V1 V 0,0 0,4 18 flip name=""\nW 0,0 0,-2.5\nC1 C 0,-2.5 5,-2.5 2u\nW 5,-2.5 5,0\nR1 R 0,0 5,0 3k\nR2 R 5,0 5,4 6k\nR3 R 5,0 10,0 1k\nC2 C 10,0 10,4 5u\nW 0,4 10,4\nGND 0,4', alt: '18 voltluk kaynak, 3 kilohmluk R1 ve ona paralel C1, toprağa bağlı 6 kilohmluk R2, 1 kilohmluk R3 ve bu dirence seri, öteki ucu toprağa bağlı C2', steps: [
        ['Her iki kondansatörün yerine açık devre konur.', '', 'V1 V 0,0 0,4 18 flip name=""\nW 0,0 0,-2.5\nCo OPEN 0,-2.5 5,-2.5 v="V_{C1}"\nW 5,-2.5 5,0\nR1 R 0,0 5,0 3k\nR2 R 5,0 5,4 6k\nR3 R 5,0 10,0 1k\nCp OPEN 10,0 10,4 v="V_{C2}"\nW 0,4 10,4\nGND 0,4\nN 5,0 A tr show=""', 'Kondansatörlerin yerine açık devre konmuş aynı devre'],
        ['Akım yalnızca kaynak, $R_1$ ve $R_2$\'den oluşan çevrede dolaşır.', r`i = \frac{18}{3+6} = 2\ \text{mA}`],
        ['$C_1$, $R_1$\'e paralel olduğundan gerilimi $R_1$\'in gerilimine eşittir.', r`V_{C1} = 2\times3 = 6\ \text{V}`],
        ['$R_3$\'ün bir ucu açık devredir. Dirençten akım geçmediği için **uçları arasındaki gerilim sıfırdır**. Bu nedenle açık devrenin uçlarındaki gerilim, $R_2$\'nin geriliminin tamamına eşittir.', r`V_{C2} = 2\times 6 = 12\ \text{V}`],
        ['Yükler.', r`Q_1 = 2\times 6 = 12\ \mu\text{C},\qquad Q_2 = 5\times12 = 60\ \mu\text{C}`],
        ['Enerjiler.', r`w_1 = \tfrac12\cdot2\cdot6^2 = 36\ \mu\text{J},\qquad w_2 = \tfrac12\cdot5\cdot12^2 = 360\ \mu\text{J}`],
      ] },
      { live: 'V1 V 0,0 0,4 18 flip name=""\nR1 R 0,0 5,0 3k\nR2 R 5,0 5,4 6k\nR3 R 5,0 10,0 1k\nC2 C 10,0 10,4 5u\nW 0,4 10,4\nGND 0,4', novolts: true, alt: 'Devrenin sağ kısmının kalıcı durumu. R3 ve C2\'den akım geçmemektedir.', cap: 'Hareketli noktalar kalıcı durumdaki akımı göstermektedir. Kondansatörün bulunduğu koldan akım geçmez. $R_3$\'ün iki ucu aynı renkte, yani aynı gerilimdedir.' },
      { trap: 'Kondansatöre seri bağlı bir dirençte kalıcı durumda gerilim düşümü olmaz, çünkü dirençten akım geçmez. Direncin değeri kalıcı durum gerilimlerini etkilemez, yalnızca devrenin kalıcı duruma ulaşma süresini belirler. Bu konu 6. derste ele alınacaktır.' },
      { trap: 'DC düğümler arasında seri bağlı iki kondansatör varsa ve aralarındaki adaya başka bir eleman bağlı değilse, adanın gerilimi dirençli devreden bulunamaz. Bu durumda yükün korunumu kullanılmalıdır. Kondansatörler başlangıçta yüksüzse kapasitif gerilim bölücü bağıntısı geçerlidir.' },
      { ask: { q: '10 V\'luk bir pil, 1 kΩ\'luk bir direnç ve 5 µF\'lık bir kondansatör tek bir çevre oluşturmaktadır. Uzun süre sonra direncin gerilimi nedir?', ans: 0, unit: 'V', why: 'Kalıcı durumda kondansatörden akım geçmez. Akım sıfır olduğundan direncin gerilimi 0 V, kondansatörün gerilimi 10 V\'tur.' } },
    ] },
    { title: 'Yük paylaşımı ve kaybolan enerji', body: [
      'Yüklü bir kondansatör yüksüz bir kondansatöre bağlandığında yükün nasıl dağılacağı, tek bir ilkeden bulunur.',
      { key: '**Ada kuralı.** Ada, devrenin geri kalanına yalnızca kondansatörler üzerinden bağlı olan (ya da hiç bağlı olmayan) bir parçadır. Anahtarların konum değiştirmesi, adanın toplam yükünü değiştirmez.' },
      { h: 'İki kondansatörün + uç + uca gelecek biçimde bağlanması' },
      { fig: 'C1 C 0,0 0,4 C_1 name="" flip v="\u00a0V_1"\nS1 SW 0,0 6,0 state=open name="S"\nC2 C 6,0 6,4 C_2 name="" v="V_2\u00a0"\nW 0,4 6,4', alt: 'Gerilimi V1 olan C1 ve gerilimi V2 olan C2 kondansatörleri. Her ikisinin de artı ucu üsttedir. Alt uçlar birbirine bağlıdır, üst uçlar arasında açık bir anahtar vardır.', cap: 'S anahtarı kapandığında iki üst levha tek bir ada oluşturur. Alt levhalar zaten birbirine bağlıdır.' },
      { derive: [
        [r`Q_{\text{önce}} = C_1V_1+C_2V_2`, 'Anahtar kapanmadan hemen önce iki üst levhanın toplam yükü yazılır.'],
        [r`Q_{\text{sonra}} = C_1V_f+C_2V_f`, 'Kalıcı duruma ulaşıldığında birbirine bağlı levhaların gerilimi ortaktır ve $V_f$ ile gösterilir.'],
        [r`V_f = \frac{C_1V_1+C_2V_2}{C_1+C_2}`, 'Önceki ve sonraki yükler eşitlenir. Sonuç bir ağırlıklı ortalamadır: $V_f$, $V_1$ ile $V_2$ arasındadır ve sığası büyük olan kondansatörün gerilimine daha yakındır.'],
      ], title: 'Ortak gerilim' },
      { h: 'İki kondansatörün + uç − uca gelecek biçimde bağlanması' },
      'Bu kez $C_2$ ters çevrilerek bağlanmaktadır. Üst levhasının yükü $-C_2V_2$ olur.',
      { eq: r`V_f = \frac{C_1V_1-C_2V_2}{C_1+C_2}` },
      'Yüklerin bir kısmı birbirini götürür. $C_1V_1 = C_2V_2$ ise geriye hiç yük kalmaz.',
      { video: 'charge-sharing' },
      { h: 'Enerjideki azalmanın nedeni' },
      { derive: [
        [r`w_{\text{kayıp}} = \tfrac12C_1V_1^2+\tfrac12C_2V_2^2-\tfrac12(C_1+C_2)V_f^2`, 'Kaybolan enerji, başlangıçta ve sonunda depolanan enerjilerin farkıdır.'],
        [r`= \tfrac12\left[C_1V_1^2+C_2V_2^2-\frac{(C_1V_1+C_2V_2)^2}{C_1+C_2}\right]`, '$V_f$ ifadesi yerine yazılır. $(C_1+C_2)$ çarpanlarından biri sadeleşir.'],
        [r`= \frac{C_1C_2V_1^2+C_1C_2V_2^2-2C_1C_2V_1V_2}{2(C_1+C_2)}`, 'Terimler $C_1+C_2$ ortak paydasında toplanır ve çarpımlar açılır. $C_1^2V_1^2$ ve $C_2^2V_2^2$ terimleri birbirini götürür.'],
        [r`w_{\text{kayıp}} = \tfrac12\,\frac{C_1C_2}{C_1+C_2}\,(V_1-V_2)^2`, 'Pay, $C_1C_2$ ile bir tam karenin çarpımıdır. + uç − uca bağlandığında $V_2$ yerine $-V_2$ yazılır ve parantez $(V_1+V_2)^2$ olur.'],
      ], title: 'Yük paylaşımında kaybolan enerji' },
      'Kaybolan enerji, iki kondansatörün seri eşdeğer sığasının, başlangıç gerilimlerinin **farkına** kadar yüklendiğinde depolayacağı enerjiye eşittir. Bu değer hiçbir zaman negatif olmaz ve yalnızca başlangıç gerilimleri eşitse sıfırdır.',
      'Formülde **direnç yer almaz**. Son durum ve dolayısıyla enerji farkı, telin özelliklerinden bağımsız olarak yükün korunumuyla belirlenir. Bu enerji telde ısıya dönüşür. Kalın bir telden kısa süre büyük bir akım, ince bir telden uzun süre küçük bir akım geçer. Oluşan toplam ısı her iki durumda da aynıdır.',
      { explore: { title: 'Oluşan ısının tel direncinden bağımsızlığı', text: 'Başlangıçta $C_1$\'in gerilimi $V_1$\'dir, $C_2$ ise yüksüzdür. Direnç, bağlantı telini temsil etmektedir. Isı, formül kullanılmadan, $i^2R$ gücünün bütün eğri boyunca toplanmasıyla hesaplanmaktadır.', params: [{ k: 'R', label: 'Telin direnci', min: 200, max: 1000, step: 50, val: 500, unit: 'Ω' }, { k: 'V1', label: 'Başlangıçta $V_1$', min: 5, max: 20, step: 1, val: 12, unit: 'V' }, { k: 'C2', label: '$C_2$', min: 1, max: 9, step: 1, val: 3, unit: 'µF' }], live: false, alt: '6 mikrofaradlık C1, bir direnç üzerinden C2\'ye bağlıdır',
        circuit: p => `C1 C 0,0 0,4 6u flip v=" v_1"
R1 R 0,0 6,0 ${p.R} i="i" flip
C2 C 6,0 6,4 ${p.C2}u v="v_2 "
W 0,4 6,4`,
        read: p => { const q = { C1: 6, C2: p.C2, V1: p.V1, V2: 0, R: p.R }, { s, T } = shareRun(q); const i = s.i('R1'); let h = 0; for (let k = 1; k < i.length; k++) h += (i[k] ** 2 + i[k - 1] ** 2) / 2 * p.R * T / (i.length - 1); return [['Son gerilim', s.end.v('A'), 'V'], ['En büyük akım', p.V1 / p.R, 'A'], ['Telde oluşan ısı', h, 'J'], ['Formülle bulunan kayıp', .5 * 6 * p.C2 / (6 + p.C2) * p.V1 ** 2 * 1e-6, 'J']]; },
        plot: p => { const q = { C1: 6, C2: p.C2, V1: p.V1, V2: 0, R: p.R }, { s } = shareRun(q), a = s.v('A'), b = s.v('B'); const c = a.map((x, k) => (x - b[k]) / p.R * 1e3); return { x: [0, 10], y: [0, Math.max(20, p.V1 / p.R * 1e3) * 1.05], xl: 't (ms)', yl: 'V ve mA', alt: 'İki kondansatörün gerilimleri ortak bir değere yaklaşır, akım sıfıra iner', series: [{ name: '$v_1$ (V)', pts: a.map((x, k) => [s.t[k] * 1e3, x]), c: 1 }, { name: '$v_2$ (V)', pts: b.map((x, k) => [s.t[k] * 1e3, x]), c: 4 }, { name: '$i$ (mA)', pts: c.map((x, k) => [s.t[k] * 1e3, x]), c: 2 }] }; },
        note: () => 'R\'nin değerini değiştiriniz. Eğriler hızlanır ya da yavaşlar, ancak son iki değer değişmez.' } },
      { trap: '$V_f$, enerjinin korunumuyla hesaplanmamalıdır. Yük korunur, depolanan enerji korunmaz.' },
      { h: 'Kondansatörün pille yüklenmesi: enerjinin yarısının kaybolması' },
      { derive: [
        [r`w_{\text{pil}} = Q\,V = C V^2`, 'Pil, $Q=CV$ yükünün tamamını kendi sabit gerilimi altında taşır.'],
        [r`w_{\text{depolanan}} = \tfrac12CV^2`, 'Kondansatörde depolanan enerji, gerilim-yük grafiğindeki üçgenin alanına eşittir.'],
        [r`w_{\text{ısı}} = \tfrac12CV^2`, 'Enerjinin öteki yarısı, akımın geçtiği dirençte ısıya dönüşür. Bu sonuç da direncin değerinden bağımsızdır.'],
      ] },
      { h: 'Genel yöntem: ada denkleminin yazılması' },
      { example: 'başlangıçta yüklü bir seri çift', text: '$C_1 = 2$ µF, + ucu üstte olacak biçimde 10 V\'a kadar yüklenmiştir. $C_2 = 3$ µF yüksüzdür. Kondansatörler seri bağlanmakta ve bu seri çift 20 V\'luk bir pile bağlanmaktadır. Son gerilimleri ve oluşan ısıyı bulunuz.', fig2: 'V1 V 0,0 0,6 20 flip name=""\nS1 SW 0,0 5,0 state=open name="S"\nC1 C 5,0 5,3 2u v="v_1\u00a0"\nN 5,3 m r\nC2 C 5,3 5,6 3u v="v_2\u00a0"\nW 0,6 5,6', alt: '20 voltluk pil ve açık anahtar, bunlara bağlı 2 mikrofaradlık C1 ve altında 3 mikrofaradlık C2, ikisinin arasında m adası', steps: [
        ['Önce ada belirlenir. m düğümüne yalnızca $C_1$\'in alt levhası ile $C_2$\'nin üst levhası bağlıdır.'],
        ['Anahtar kapanmadan önce adanın yükü: $C_1$\'in alt levhasının yükü $-2\\times10 = -20$ µC, $C_2$\'nin üst levhasının yükü 0\'dır.', r`Q_m = -20\ \mu\text{C}`],
        ['Adanın sonraki yükü bilinmeyen gerilimler cinsinden yazılır. Bu değer önceki yüke eşit olmalıdır.', r`-2v_1+3v_2 = -20`],
        ['Çevreye KGY uygulanır.', r`v_1+v_2 = 20`],
        ['Ada denkleminde $v_1 = 20-v_2$ yazılır.', r`-40+2v_2+3v_2 = -20 \;\Rightarrow\; v_2 = 4\ \text{V},\quad v_1 = 16\ \text{V}`],
        ['$C_1$\'in üst levhasının yükü 20 µC\'dan $2\\times16 = 32$ µC\'a çıkar. Aradaki farkı pil sağlar.', r`w_{\text{pil}} = 12\ \mu\text{C}\times20\ \text{V} = 240\ \mu\text{J}`],
        ['Başlangıçta depolanan enerji: $\\frac12\\cdot2\\cdot10^2 = 100$ µJ. Son durumda depolanan enerji:', r`\tfrac12\cdot2\cdot16^2+\tfrac12\cdot3\cdot4^2 = 256+24 = 280\ \mu\text{J}`],
        ['Enerji dengesi: pilin yaptığı iş, depolanan enerjideki artış ile oluşan ısının toplamına eşittir.', r`w_{\text{ısı}} = 240-(280-100) = 60\ \mu\text{J}`],
        ['Karşılaştırma: kapasitif gerilim bölücü formülü $v_1 = 12$ V ve $v_2 = 8$ V verirdi. Adanın başlangıç yükü sonucu değiştirmiştir.'],
      ] },
      { ask: { q: 'Gerilimi 9 V olan 4 µF\'lık bir kondansatör, + uç + uca gelecek biçimde 2 µF\'lık yüksüz bir kondansatöre bağlanıyor. Ortak gerilim nedir?', ans: 6, unit: 'V', why: r`Toplam yük $Q = 36$ µC olarak korunur. $V_f = 36/(4+2) = 6$ V bulunur.` } },
      { ask: { q: 'Bu bağlantı sırasında ne kadar enerji kaybolur?', ans: 54, unit: 'µJ', why: r`$\frac12\cdot\frac{4\cdot2}{6}\cdot9^2 = 54$ µJ. Sağlama: önceki enerji $\frac12\cdot4\cdot81 = 162$, sonraki enerji $\frac12\cdot6\cdot36 = 108$ µJ'dür.` } },
    ] },
    { title: 'Levhaların birbirinden uzaklaştırılması', body: [
      'Yüklü bir kondansatörün levhaları arasındaki uzaklık iki katına çıkarıldığında $Q$, $V$ ve enerjinin nasıl değişeceği, tek bir koşula bağlıdır: **pil devreye bağlı mıdır?**',
      '- Pil devreden ayrılmışsa yük levhalarda kalır. **$Q$ sabittir.**\n- Pil bağlıysa gerilimi pil sabit tutar. **$V$ sabittir.**',
      { iso: 'capacitor', ratio: '3/2', alt: 'Ray üzerinde iki metal levha. Levhalar sürüklenerek aralık değiştirilebilir, araya dielektrik tabaka yerleştirilebilir, pil bağlanabilir ya da ayrılabilir.', cap: 'Aralık küçükken pili bağlayınız, ardından pili ayırıp levhaları birbirinden uzaklaştırınız: gerilim yükselir. İşlemi pil bağlıyken yineleyiniz: bu kez yük azalır. Her iki durumda enerjinin değişimini gözleyiniz.' },
      { h: 'Pil devreden ayrılmışken' },
      'Aralık $d$\'den $2d$\'ye çıkarılmaktadır. Başlangıç değerleri $Q$, $V$ ve $w_0 = \\frac12QV$ ile gösterilir.',
      { derive: [
        [r`C' = \frac{\varepsilon_0A}{2d} = \frac C2`, 'Aralık iki katına çıktığında sığa yarıya iner.'],
        [r`Q' = Q,\qquad V' = \frac{Q}{C/2} = 2V`, 'Yük levhalardan ayrılamaz. $Q/(\\varepsilon_0A)$ alanı değişmez, alınan yol ise iki katına çıkar.'],
        [r`w' = \frac{Q^2}{2(C/2)} = 2w_0`, '$Q$ sabit olduğundan enerjinin $Q$ içeren biçimi kullanılır. Enerji **iki katına çıkar**.'],
        [r`W_{\text{dış}} = w'-w_0 = +w_0`, 'Levhalar birbirini çeker. Levhaları uzaklaştırmak için dışarıdan iş yapılması gerekir ve bu işin tamamı depolanan enerjiye eklenir.'],
      ] },
      'Bu sonuç kuvvet hesabıyla da doğrulanabilir. Bir levhaya yalnızca **öteki** levhanın alanı etki eder. Bu alan, toplam alanın yarısıdır. (Bir levha kendi üzerine net kuvvet uygulamaz.)',
      { derive: [
        [r`F = Q\cdot\frac{E}{2} = \frac{Q^2}{2\varepsilon_0A}`, 'Levhalar arasındaki kuvvet bulunur. $Q$ sabitken bu kuvvet aralığa bağlı değildir.'],
        [r`W_{\text{dış}} = F\,d = \frac{Q^2d}{2\varepsilon_0A} = \frac{Q^2}{2C} = w_0`, 'Kuvvet, ek $d$ uzaklığıyla çarpılır. Aynı sonuç elde edilir.'],
      ] },
      { h: 'Pil bağlıyken' },
      { derive: [
        [r`V' = V,\qquad Q' = \frac C2V = \frac Q2`, 'Gerilimi pil sabit tutar. Yükün yarısı levhalardan ayrılır.'],
        [r`w' = \tfrac12\cdot\frac C2\cdot V^2 = \tfrac12w_0`, '$V$ sabit olduğundan enerjinin $V$ içeren biçimi kullanılır. Çekim kuvvetine karşı iş yapıldığı hâlde depolanan enerji **yarıya iner**.'],
        [r`W_{\text{pile aktarılan}} = \frac Q2\,V = w_0`, '$Q/2$ yükü, pilin gerilimine karşı pile geri gönderilir. Bu enerjiyi pil alır.'],
        [r`W_{\text{dış}} = (w'-w_0)+W_{\text{pile aktarılan}}`, 'Enerji dengesi: dışarıdan yapılan iş, kondansatöre ve pile aktarılan enerjilerin toplamına eşittir. Levhalar yavaşça hareket ettirildiğinden akım çok küçüktür ve tellerde oluşan ısı ihmal edilir.'],
        [r`W_{\text{dış}} = -\tfrac12w_0+w_0 = +\tfrac12w_0`, 'Çekim kuvvetine karşı hareket edildiğinden yapılan iş pozitiftir. Pilin aldığı enerji, dışarıdan yapılan işin iki katıdır: öteki yarısı elektrik alandan gelir.'],
      ] },
      { table: [['Aralık iki katına çıkınca', 'Pil ayrılmış', 'Pil bağlı'], ['Sığa', 'yarıya iner', 'yarıya iner'], ['Yük', 'aynı', 'yarıya iner'], ['Gerilim', 'iki katına çıkar', 'aynı'], ['Alan', 'aynı', 'yarıya iner'], ['Depolanan enerji', '$2w_0$', '$\\frac12w_0$'], ['Pil', 'etkisi yok', '$w_0$ alır'], ['Dışarıdan yapılan iş', '$+w_0$', '$+\\frac12w_0$']] },
      { h: 'Aralığa dielektrik yerleştirilmesi' },
      'Aynı yöntem burada da geçerlidir. $C$, $\\kappa$ kat artar. Pil devreden ayrılmışsa $Q$ sabittir, $V$ azalarak $V/\\kappa$, $Q^2/2C$ enerjisi ise azalarak $w_0/\\kappa$ olur. Enerjideki azalma, tabaka üzerinde yapılan işe eşittir: elektrik alan tabakayı **içeri çeker**. Pil bağlıysa $V$ sabittir, $Q$ ve enerji $\\kappa$ kat artar. Gereken enerjiyi pil sağlar.',
      { trap: 'Enerji dengesinde pil unutulmamalıdır. Pilin + ucundan $\\Delta Q$ yükü çıkarsa pil $V\\,\\Delta Q$ kadar enerji verir. Yük pile geri gönderilirse pil aynı miktarda enerji alır.' },
      { ask: { q: 'Bir kondansatör yüklendikten sonra pilden ayrılıyor. κ = 5 olan bir dielektrik tabaka, aralığın tamamını dolduracak biçimde yerleştiriliyor. Depolanan enerji nasıl değişir?', options: ['5 katına çıkar', 'Aynı kalır', 'Beşte birine iner'], answer: 2, why: r`$Q$ sabittir ve $C$ beş katına çıkar, dolayısıyla $Q^2/2C$ beşte birine iner. Bu sırada elektrik alan tabakayı içeri çekmiştir.`, wrong: ['Bu sonuç, pilin bağlı kaldığı ve $V$\'nin sabit olduğu durum için geçerlidir.', 'Yük sabit kalır, ancak gerilim azalır.'] } },
    ] },
  ],
  recall: [
    ['“Kondansatörün yükü” ifadesi neyi belirtir?', 'Pozitif levhanın $+Q$ yükünü belirtir. Öteki levhanın yükü $-Q$, toplam yük sıfırdır.'],
    ['Paralel levhaların sığası', r`$C = \kappa\varepsilon_0A/d$`],
    ['Dielektriğin sığaya etkisi nedir ve bu etki nasıl açıklanır?', 'Alanda uzayan moleküller, dielektriğin yüzeylerinde elektrik alanı zayıflatan bir yük oluşturur. Aynı yük için gerilim azalır, dolayısıyla $C$, κ kat artar.'],
    ['Kondansatörün akımı', r`$i = C\,\frac{dv}{dt}$. Akım oku + işaretli uçtan girer.`],
    ['Kondansatörde hangi büyüklük ani olarak değişemez? Nedeni nedir?', 'Gerilim ani olarak değişemez. Ani bir değişim için sonsuz akım gerekir.'],
    ['Depolanan enerjinin üç biçimi', r`$\frac12QV = \frac12CV^2 = \frac{Q^2}{2C}$`],
    ['Paralel ve seri bağlı kondansatörler', 'Paralel bağlamada sığalar, seri bağlamada sığaların tersleri toplanır. Bu kurallar dirençlerinkinin tersidir.'],
    ['Yüksüz iki kondansatör seri bağlanarak $V$ gerilimine bağlanıyor. Hangisinin gerilimi daha büyüktür?', r`Sığası küçük olanın gerilimi daha büyüktür: $V_1 = \frac{C_2}{C_1+C_2}V$.`],
    ['DC kalıcı durumda kondansatör hangi elemana eşdeğerdir?', 'Açık devreye eşdeğerdir. Gerilimi, dirençli devrenin bu açık uçlar arasında oluşturduğu gerilimdir.'],
    ['DC kalıcı durumda kondansatöre seri bağlı bir direncin gerilimi nedir?', 'Sıfırdır, çünkü dirençten akım geçmez.'],
    ['Yüklü kondansatörler birbirine bağlandığında hangi büyüklük korunur?', 'Her adanın toplam yükü korunur. Depolanan enerji korunmaz.'],
    ['+ uç + uca bağlandığında ortak gerilim', r`$V_f = \frac{C_1V_1+C_2V_2}{C_1+C_2}$. + uç − uca bağlandığında $-C_2V_2$ kullanılır.`],
    ['Yük paylaşımında kaybolan enerji', r`$\frac12\frac{C_1C_2}{C_1+C_2}(V_1-V_2)^2$. Bu değer telin direncinden bağımsızdır.`],
    ['Bir pil, yüksüz bir kondansatörü yüklüyor. Pilin verdiği enerji nereye aktarılır?', 'Direncin değeri ne olursa olsun yarısı kondansatörde depolanır, yarısı ısıya dönüşür.'],
    ['Levhalar birbirinden uzaklaştırılırken hangi büyüklük sabittir?', 'Pil ayrılmışsa $Q$, pil bağlıysa $V$ sabittir.'],
    ['Aralığa yerleştirilen dielektrik tabaka hangi durumda paralel, hangi durumda seri bağlamaya karşılık gelir?', 'Sınır bir levhadan ötekine uzanıyorsa paralel, levhalara paralelse seri bağlamaya karşılık gelir.'],
  ],
  formulas: [
    ['Sığa', r`Q = C\,V`, 'Q, + işaretli levhanın yüküdür.'],
    ['Paralel levhalar', r`C = \frac{\kappa\varepsilon_0A}{d}`, 'Aralık, levha boyutlarına göre çok küçüktür. ε₀ = 8.85×10⁻¹² F/m.'],
    ['Akım', r`i = C\,\frac{dv}{dt},\quad v = v(0)+\frac1C\int i\,dt`, 'Akım oku + işaretli uçtan girer.'],
    ['Enerji', r`w=\tfrac12QV=\tfrac12CV^2=\frac{Q^2}{2C}`, 'Her zaman geçerlidir.'],
    ['Paralel bağlama', r`C = C_1+C_2+\dots`, 'Kondansatörler aynı iki düğüme bağlıdır.'],
    ['Seri bağlama', r`\frac1C=\frac1{C_1}+\frac1{C_2}+\dots`, 'Kondansatörler başlangıçta yüksüzdür.'],
    ['Kapasitif gerilim bölücü', r`V_1 = \frac{C_2}{C_1+C_2}\,V`, 'Seri iki kondansatör için geçerlidir, kondansatörler başlangıçta yüksüzdür.'],
    ['Üst üste tabakalar', r`C=\frac{\varepsilon_0A}{d_1+d_2/\kappa}`, 'Sınır levhalara paraleldir. Metal levha için d₂/κ → 0.'],
    ['Yük paylaşımı', r`V_f=\frac{C_1V_1\pm C_2V_2}{C_1+C_2}`, 'Artı işareti: + uç + uca bağlıdır. Eksi işareti: + uç − uca bağlıdır.'],
    ['Kaybolan enerji', r`w=\tfrac12\,\frac{C_1C_2}{C_1+C_2}\,(V_1\mp V_2)^2`, 'Telin direncinden bağımsızdır.'],
    ['Levhalar arasındaki kuvvet', r`F=\frac{Q^2}{2\varepsilon_0A}`, 'Hava aralığı için geçerlidir. Kuvvet çekme yönündedir.'],
  ],
  problems: [
    { level: 1, title: 'Mika dielektrikli kondansatör', text: '10 cm × 10 cm boyutlarındaki iki kare levhanın arasında, κ = 6 olan 0.5 mm kalınlığında bir mika tabaka bulunmaktadır. Kondansatör 50 V\'luk bir gerilime bağlıdır. ε₀ = 8.85 × 10⁻¹² F/m alınız.',
      ask: [{ q: 'Sığa nedir?', ans: 1.062, unit: 'nF' }, { q: 'Pozitif levhanın yükü nedir?', ans: 53.1, unit: 'nC' }, { q: 'Mikanın içindeki elektrik alan nedir?', ans: 100, unit: 'kV/m' }],
      hints: ['10 cm × 10 cm\'lik levhanın alanı 0.01 m²\'dir. Kalınlığı da metreye çeviriniz.', 'Levhalar arasındaki elektrik alan düzgündür, bu nedenle $V = Ed$ bağıntısı geçerlidir.'],
      steps: [['Uzunluklar metreye çevrilir.', r`A = 0.1\times0.1 = 10^{-2}\ \text{m}^2,\qquad d = 0.5\times10^{-3}\ \text{m}`], ['Dielektrikli paralel levha formülü kullanılır.', r`C = \frac{6\times8.85\times10^{-12}\times10^{-2}}{0.5\times10^{-3}} = 1.062\times10^{-9}\ \text{F}`], ['Yük hesaplanır.', r`Q = CV = 1.062\ \text{nF}\times50\ \text{V} = 53.1\ \text{nC}`], ['Elektrik alan düzgün olduğundan gerilim aralık boyunca eşit dağılır.', r`E = \frac Vd = \frac{50}{0.5\times10^{-3}} = 10^5\ \text{V/m} = 100\ \text{kV/m}`]],
      check_note: 'Mika olmasaydı sığa 177 pF olurdu. Bu değerin altı katı 1062 pF\'dır.',
      check: () => { const e = 8.85e-12, A = .01, d = 5e-4, V = 50; const E = V / d, sig = 6 * e * E, Q = sig * A; return [Q / V * 1e9, Q * 1e9, E / 1e3]; } },
    { level: 1, title: 'Gerilim grafiğinden akımın bulunması', text: 'Grafik, 20 µF\'lık bir kondansatörün geriliminin zamana göre değişimini göstermektedir.',
      plot: { x: [0, 12], y: [-6, 12], xl: 't (ms)', yl: 'v (V)', height: 270, alt: 'Gerilim 2 ms\'de 0\'dan 10 volta çıkar, 5 ms\'ye kadar 10 voltta kalır, 10 ms\'de eksi 5 volta iner', series: [{ pts: [[0, 0], [2, 10], [5, 10], [10, -5], [12, -5]] }] },
      ask: [{ q: '$t = 1$ ms anında akım nedir?', ans: 100, unit: 'mA' }, { q: '$t = 4$ ms anında akım nedir?', ans: 0, unit: 'mA' }, { q: '$t = 7$ ms anında akım nedir? İşaretini de belirtiniz.', ans: -60, unit: 'mA' }],
      hints: ['Akım, eğim ile $C$\'nin çarpımıdır. Grafikte gerilimin değerini değil, eğimini okuyunuz.', 'µF × V ÷ ms işleminin sonucu mA birimindedir.'],
      steps: [['0 ile 2 ms arasında gerilim 2 ms\'de 10 V artar.', r`i = 20\times\frac{10}{2} = 100\ \text{mA}`], ['4 ms anında grafik yataydır. Kondansatörün gerilimi 10 V\'tur, ancak değişmemektedir.', r`i = 0`], ['5 ile 10 ms arasında gerilim 10 V\'tan −5 V\'a iner. Değişim 5 ms\'de −15 V\'tur.', r`i = 20\times\frac{-15}{5} = -60\ \text{mA}`]],
      check_note: 'Yük dengesi: 2 ms süren +100 mA\'lik akım 200 µC getirir, 5 ms süren −60 mA\'lik akım 300 µC götürür. Son yük −100 µC\'dur ve −100 µC / 20 µF = −5 V bulunur.',
      check: ({ sim }) => { const v = t => { t *= 1e3; return t < 2 ? 5 * t : t < 5 ? 10 : t < 10 ? 10 - 3 * (t - 5) : -5; }; const s = sim('V1 V 0,0 0,4 1\nC1 C 4,0 4,4 20u\nW 0,0 4,0\nW 0,4 4,4\nGND 0,4', { V1: { val: v } }).tran({ T: 12e-3, n: 1200, events: [2e-3, 5e-3, 10e-3] }); const c = t => -s.iAt(t, 'V1') * 1e3; return [c(1e-3), Math.round(c(4e-3) * 1e6) / 1e6, c(7e-3)]; } },
    { level: 1, title: 'Pile bağlı üç kondansatör', text: '18 V\'luk pil bağlanmadan önce bütün kondansatörler yüksüzdür.',
      fig: 'V1 V 0,0 0,6 18 flip name=""\nW 0,0 4,0\nC1 C 4,0 4,3 3u v="V_1\u00a0"\nC2 C 4,3 4,6 4u\nW 4,3 8,3\nC3 C 8,3 8,6 2u\nW 0,6 8,6\nGND 0,6\nN 4,3 A tl show=""', alt: '18 voltluk pil. 3 mikrofaradlık C1, birbirine paralel 4 mikrofaradlık C2 ve 2 mikrofaradlık C3 ile seri bağlıdır',
      ask: [{ q: 'Pilin verdiği yük ne kadardır?', ans: 36, unit: 'µC' }, { q: '$V_1$ nedir?', ans: 12, unit: 'V' }, { q: '$C_2$\'de ne kadar enerji depolanır?', ans: 72, unit: 'µJ' }],
      hints: ['Hangi iki kondansatör aynı iki düğüme bağlıdır?', 'Devreyi tek kondansatöre indirdikten sonra yükü bulunuz, ardından adım adım geriye dönünüz.'],
      steps: [['$C_2$ ile $C_3$ paraleldir.', r`C_{23} = 4+2 = 6\ \mu\text{F}`, 'V1 V 0,0 0,6 18 flip name=""\nW 0,0 5,0\nC1 C 5,0 5,3 3u\nC23 C 5,3 5,6 6u name="C_{23}"\nW 0,6 5,6', 'Pile seri bağlı 3 ve 6 mikrofaradlık kondansatörler'], ['Bu eşdeğer sığa $C_1$ ile seridir.', r`C = \frac{3\times6}{3+6} = 2\ \mu\text{F}`], ['Pilin verdiği yük hesaplanır.', r`Q = 2\times18 = 36\ \mu\text{C}`], ['$C_1$ pile seri bağlı olduğundan yükü bu değere eşittir.', r`V_1 = \frac{36}{3} = 12\ \text{V}`], ['Gerilimin geri kalanı $C_2$ ve $C_3$\'ün uçlarındadır.', r`V_2 = 18-12 = 6\ \text{V},\qquad w_2 = \tfrac12\times4\times6^2 = 72\ \mu\text{J}`]],
      check_note: 'Alttaki çiftin yükleri 24 µC ve 12 µC\'dur, toplamları 36 µC eder.',
      check: ({ sim }) => { const s = sim(asR('V1 V 0,0 0,6 18\nW 0,0 4,0\nC1 C 4,0 4,3 3u\nC2 C 4,3 4,6 4u\nW 4,3 8,3\nC3 C 8,3 8,6 2u\nW 0,6 8,6\nGND 0,6')).dc(), v2 = s.vd('C2'); return [s.i('C1'), s.vd('C1'), .5 * 4 * v2 * v2]; } },
    { level: 2, title: 'Aynı ve ters kutupların bağlanması', text: '6 µF\'lık bir kondansatör 20 V\'a, 4 µF\'lık bir kondansatör 10 V\'a kadar yüklenmekte, ardından her ikisi de pilinden ayrılmaktadır. A deneyinde + uç + uca, − uç − uca bağlanmaktadır. B deneyinde (yine aynı başlangıç gerilimleriyle) + uç − uca, − uç + uca bağlanmaktadır.',
      fig: 'C1 C 0,0 0,4 6u flip v="\u00a020 V"\nSa SW 0,0 6,0 state=open name="S"\nC2 C 6,0 6,4 4u v="10 V\u00a0"\nW 0,4 6,4', alt: 'A deneyi: 20 volta yüklenmiş 6 mikrofaradlık ve 10 volta yüklenmiş 4 mikrofaradlık kondansatörler, her ikisinin de artı ucu üstte, aralarında açık bir anahtar',
      ask: [{ q: 'A deneyi: son gerilim nedir?', ans: 16, unit: 'V' }, { q: 'B deneyi: son gerilimin büyüklüğü nedir?', ans: 8, unit: 'V' }, { q: 'A deneyi: ne kadar enerji kaybolur?', ans: 120, unit: 'µJ' }, { q: 'B deneyi: ne kadar enerji kaybolur?', ans: 1080, unit: 'µJ' }],
      hints: ['Birbirine bağlanan iki levhanın yüklerini, işaretlerini dikkate alarak toplayınız.', 'Kaybolan enerji, açık anahtarın uçları arasındaki başlangıç gerilimine bağlıdır.'],
      steps: [['A deneyi. Birbirine bağlanan üst levhaların toplam yükü bulunur.', r`Q = 6\times20+4\times10 = 160\ \mu\text{C}`], ['Bu yük, gerilimleri eşit olacak biçimde iki kondansatör arasında dağılır.', r`V_f = \frac{160}{6+4} = 16\ \text{V}`], ['B deneyi. Bu kez 4 µF\'lık kondansatörün üst levhasının yükü negatiftir.', r`Q = 120-40 = 80\ \mu\text{C},\qquad V_f = \frac{80}{10} = 8\ \text{V}`], ['Kaybolan enerji, seri eşdeğer sığa ile gerilim farkının karesinin çarpımının yarısıdır. Seri eşdeğer sığa $\\frac{6\\cdot4}{10} = 2.4$ µF\'dır. A deneyinde fark 10 V\'tur.', r`w_A = \tfrac12\times2.4\times10^2 = 120\ \mu\text{J}`], ['B deneyinde açık anahtarın uçları arasındaki gerilim $20+10 = 30$ V\'tur.', r`w_B = \tfrac12\times2.4\times30^2 = 1080\ \mu\text{J}`]],
      check_note: 'Önceki enerji: 1200 + 200 = 1400 µJ. A deneyinden sonra: ½·10·16² = 1280 µJ. B deneyinden sonra: ½·10·8² = 320 µJ. Farklar 120 ve 1080 µJ\'dür.',
      check: ({ sim }) => { const go = b => { const s = sim(share({ C1: 6, V1: 20, C2: 4, V2: b, R: 100 })).tran({ T: 5e-3, n: 2000, ic: true }), v = s.end.v('A'); return [v, 1400 - (.5 * 6 * v * v + .5 * 4 * s.end.v('B') ** 2)]; }, A = go(10), B = go(-10); return [A[0], B[0], A[1], B[1]]; } },
    { level: 2, title: 'İki gerilim bölücü arasındaki kondansatör', text: 'Devre uzun süredir çalışmaktadır.',
      fig: 'V1 V 0,0 0,6 24 flip name=""\nW 0,0 10,0\nR1 R 4,0 4,3 2k flip\nR2 R 4,3 4,6 4k flip\nC1 C 4,3 10,3 5u v="v_C"\nR3 R 10,0 10,3 6k\nR4 R 10,3 10,6 2k\nW 0,6 10,6\nGND 0,6\nN 4,3 a l\nN 10,3 b r', alt: 'İki gerilim bölücüyü besleyen 24 voltluk kaynak: solda üstte 2 k, altta 4 k; sağda üstte 6 k, altta 2 k. 5 mikrofaradlık bir kondansatör, bölücülerin a ve b orta noktaları arasına bağlıdır.',
      ask: [{ q: 'Kaynağın verdiği akım nedir?', ans: 7, unit: 'mA' }, { q: '+ ucu a\'da olmak üzere $v_C$ nedir?', ans: 10, unit: 'V' }, { q: 'Kondansatörde ne kadar enerji depolanır?', ans: 250, unit: 'µJ' }],
      hints: ['DC kalıcı durumda kondansatör açık devredir. Geriye hangi devre kalır?', 'a ve b düğümlerinin gerilimlerini ayrı ayrı bulunuz.'],
      steps: [['Kondansatörün yerine açık devre konur. Geriye 24 V\'luk kaynağa paralel bağlı iki ayrı gerilim bölücü kalır.', '', 'V1 V 0,0 0,6 24 flip name=""\nW 0,0 10,0\nR1 R 4,0 4,3 2k flip\nR2 R 4,3 4,6 4k flip\nCo OPEN 4,3 10,3 v="v_C"\nR3 R 10,0 10,3 6k\nR4 R 10,3 10,6 2k\nW 0,6 10,6\nGND 0,6', 'Orta noktaları arasında açık devre bulunan aynı devre'], ['İki kolun akımları ve bu akımların toplamı hesaplanır.', r`i = \frac{24}{2+4}+\frac{24}{6+2} = 4+3 = 7\ \text{mA}`], ['Düğüm gerilimleri alttaki dirençlerden bulunur.', r`v_a = 4\times4 = 16\ \text{V},\qquad v_b = 3\times2 = 6\ \text{V}`], ['Açık devrenin gerilimi, bu iki düğüm geriliminin farkıdır.', r`v_C = 16-6 = 10\ \text{V}`], ['Enerji hesaplanır.', r`w = \tfrac12\times5\times10^2 = 250\ \mu\text{J}`]],
      check: ({ sim }) => { const s = sim().tran({ T: 1, n: 50 }).end, v = s.v('a', 'b'); return [-s.i('V1') * 1e3, v, .5 * 5 * v * v]; } },
    { level: 2, title: 'Aralığı kısmen dolduran tabaka', text: 'Levhaları arasında hava bulunan bir kondansatörün aralığı 4 mm, sığası 60 pF\'dır. Kondansatör 100 V\'a kadar yüklenmekte, ardından pil ayrılmaktadır. 2 mm kalınlığında, κ = 4 olan ve levhalarla aynı büyüklükte bir dielektrik tabaka levhaların arasına yerleştirilmektedir. Daha sonra bu tabaka çıkarılmakta ve yerine aynı boyutta ve kalınlıkta bir metal levha konmaktadır.',
      ask: [{ q: 'Dielektrik tabaka aralıktayken sığa nedir?', ans: 96, unit: 'pF' }, { q: 'Bu durumda gerilim nedir?', ans: 62.5, unit: 'V' }, { q: 'Metal levha aralıktayken gerilim nedir?', ans: 50, unit: 'V' }],
      hints: ['Tabakanın sınırı levhalara paraleldir. Bu durum hangi bağlama türüne karşılık gelir?', '$t$ kalınlığındaki bir dielektrik tabaka, $t/\\kappa$ kalınlığındaki havaya eşdeğerdir. Levhaların yükü sabittir.'],
      steps: [['Tabakanın konumu sonucu etkilemediğinden, levhalardan birine bitişik olduğu varsayılır. Buna göre 2 mm hava ile 2 mm dielektrik seridir.', r`d_{\text{eş}} = 2+\frac24 = 2.5\ \text{mm hava}`], ['Sığa, levhalar arasındaki uzaklıkla ters orantılıdır.', r`C = 60\times\frac{4}{2.5} = 96\ \text{pF}`], ['Pil ayrıldığı için yük değişmez.', r`Q = 60\times100 = 6000\ \text{pC},\qquad V = \frac{6000}{96} = 62.5\ \text{V}`], ['Metalin içinde elektrik alan bulunmadığından metalin kalınlığı hesaba katılmaz. Geriye yalnızca 2 mm hava kalır.', r`C = 60\times\frac42 = 120\ \text{pF},\qquad V = \frac{6000}{120} = 50\ \text{V}`]],
      check_note: 'Elektrik alanla sağlama: başlangıçtaki alan 100 V / 4 mm = 25 V/mm\'dir ve $Q$ sabit olduğundan havada aynı kalır. Hava kısmının gerilimi 2 mm × 25 = 50 V, tabakanın gerilimi 2 mm × 25/4 = 12.5 V\'tur. Toplam 62.5 V bulunur.',
      check: () => { const E = 100 / 4, v = 2 * E + 2 * E / 4; return [6000 / v, v, 2 * E]; } },
    { level: 3, title: 'Yinelenen yük aktarımı', text: '$C_1 = 4$ µF, anahtar üst konumdayken 30 V\'luk pille yüklenmektedir. Ardından anahtar alt konuma alınmakta ve $C_1$, başlangıçta yüksüz olan $C_2 = 3$ µF, $C_3 = 6$ µF seri çiftine bağlanmaktadır. Devre kalıcı duruma ulaştıktan sonra anahtar yeniden üst konuma, ardından yeniden alt konuma alınmakta ve bu işlem yinelenmektedir.',
      fig: 'C1 C 0,1 0,6 4u flip\nS1 SPDT 0,1 state=a dir=r show="S"\nW 2,0 9,0\nV1 V 9,0 9,6 30\nW 2,2 5,2\nC2 C 5,2 5,4 3u\nC3 C 5,4 5,6 6u\nW 0,6 9,6\nGND 0,6', alt: 'Solda, üst ucunda iki konumlu bir anahtar bulunan C1. Anahtarın üst kontağı sağdaki 30 voltluk pile, alt kontağı seri bağlı C2 ve C3\'e bağlıdır.',
      ask: [{ q: 'Anahtar ilk kez alt konuma alındıktan sonra $C_2$\'nin gerilimi nedir?', ans: 13.33, unit: 'V' }, { q: 'Bu ilk paylaşımda ne kadar enerji kaybolur?', ans: 600, unit: 'µJ' }, { q: 'Anahtar üçüncü kez alt konuma alındıktan sonra seri çiftin gerilimi nedir?', ans: 28.89, unit: 'V' }],
      hints: ['Önce $C_2$ ile $C_3$\'ün yerine tek bir eşdeğer kondansatör koyunuz.', 'Sonraki adımlarda seri çift zaten yüklüdür. Yük paylaşımı formülünü her iki başlangıç gerilimiyle birlikte kullanınız.', 'Her adımdan sonra gerilimin 30 V\'tan ne kadar küçük olduğunu inceleyiniz.'],
      steps: [
        ['İki kondansatör seridir ve başlangıçta yüksüzdür.', r`C_{23} = \frac{3\times6}{9} = 2\ \mu\text{F}`],
        ['$C_1$\'in yükü $4\\times30 = 120$ µC\'dur. Bu yük 4 µF ile 2 µF arasında paylaşılır.', r`V_f = \frac{120}{4+2} = 20\ \text{V}`],
        ['Seri çiftin yükü $2\\times20 = 40$ µC\'dur. Seri bağlı olduklarından her iki kondansatörün yükü de bu değere eşittir.', r`V_{C2} = \frac{40}{3} = 13.33\ \text{V}`],
        ['İlk paylaşımda kaybolan enerji hesaplanır.', r`w = \tfrac12\cdot\frac{4\cdot2}{4+2}\cdot30^2 = 600\ \mu\text{J}`],
        ['Sonraki adımda $C_1$ yeniden 30 V\'a yüklenmiştir, seri çiftin gerilimi ise $V_n$\'dir. Yük yeniden paylaşılır.', r`V_{n+1} = \frac{120+2V_n}{6} = 20+\frac{V_n}{3}`],
        ['Anahtar ikinci kez alt konumda.', r`V_2 = 20+\frac{20}{3} = 26.67\ \text{V}`],
        ['Anahtar üçüncü kez alt konumda.', r`V_3 = 20+\frac{26.67}{3} = 28.89\ \text{V}`],
        ['Gerilimin 30 V\'tan farkı her adımda üçte birine iner: 30, 10, 3.33, 1.11. Eşit adımlarda fark eşit oranlarda azalır. Aynı davranışın zamana bağlı biçimi 6. derste görülecektir.'],
      ],
      check_note: r`$V_n = 30\,(1-(1/3)^n)$ formülü 20, 26.67 ve 28.89 V değerlerini verir.`,
      check: ({ sim }) => { const f = 'C1 C 0,1 0,6 4u\nS1 SPDT 0,1 state=a at=0.1,0.2,0.3,0.4,0.5 dir=r\nRa R 2,0 6,0 10\nV1 V 6,0 6,6 30\nRb R 2,2 5,2 10\nC2 C 5,2 5,4 3u\nC3 C 5,4 5,6 6u\nW 0,6 6,6\nGND 0,6\nN 5,2 T\nN 5,4 M'; const s = sim(f).tran({ T: .6, n: 6000 }); const a = .19, vt = s.vAt(a, 'T'), v2 = s.vAt(a, 'T', 'M'), w = .5 * 4 * 900 - .5 * 4 * vt * vt - .5 * 3 * v2 * v2 - .5 * 6 * (vt - v2) ** 2; return [v2, w, s.vAt(.59, 'T')]; } },
    { level: 3, title: 'Sonsuz merdiven devrede gerilim dağılımı', text: 'Şekildeki merdiven devre sonsuza kadar sürmektedir. Üst teldeki her kondansatör 4 µF, alt tele inen her kondansatör 2 µF\'dır. a ile b arasına 12 V\'luk bir pil bağlanmadan önce bütün kondansatörler yüksüzdür.',
      fig: 'P 0,0 a l\nP 0,3 b l\nCa C 0,0 3,0 4u name=""\nCb C 3,0 3,3 2u name=""\nCc C 3,0 6,0 4u name=""\nCd C 6,0 6,3 2u name=""\nCe C 6,0 9,0 4u name=""\nCf C 9,0 9,3 2u name=""\nW 9,0 10,0\nW 0,3 10,3\nT 12.9,1.5 "böyle devam eder"', alt: 'Üst telde 4 mikrofaradlık, alt tele inen kollarda 2 mikrofaradlık kondansatörlerden oluşan sonsuz merdiven devre',
      ask: [{ q: 'a ile b arasındaki eşdeğer sığa nedir?', ans: 2, unit: 'µF' }, { q: 'İlk 2 µF\'lık kondansatörün gerilimi nedir?', ans: 6, unit: 'V' }, { q: 'Üçüncü 2 µF\'lık kondansatörün yükü nedir?', ans: 3, unit: 'µC' }],
      hints: ['İlk iki kondansatörü devreden ayırınız. Geriye kalan devrenin yapısı nasıldır?', 'Geri kalan kısım tek bir kondansatöre indirildiğinde ilk bölüm bir kapasitif gerilim bölücü olur.', 'Her bölüm, giriş gerilimini aynı oranda böler.'],
      steps: [
        ['Aranan sığa $x$ ile gösterilir. İlk bölüm çıkarıldığında merdivenin yapısı değişmez, dolayısıyla geri kalan kısmın sığası da $x$\'tir.', '', 'P 0,0 a l\nP 0,3 b l\nCa C 0,0 4,0 4u name=""\nCb C 4,0 4,3 2u name=""\nW 4,0 7,0\nCx C 7,0 7,3 x name=""\nW 0,3 7,3', 'Birbirine paralel 2 mikrofarad ve x ile seri bağlı 4 mikrofarad'],
        ['Paralel bağlı iki kondansatörün eşdeğeri $2+x$ olur. Bu eşdeğer 4 µF ile seridir.', r`x = \frac{4\,(2+x)}{4+2+x}`],
        ['Çarpımlar açılır ve benzer terimler toplanır.', r`6x+x^2 = 8+4x \;\Rightarrow\; x^2+2x = 8`],
        ['Denklem çözülür ve pozitif kök alınır.', r`x = -1+\sqrt{1+8} = 2\ \mu\text{F}`],
        ['Gerilim bölücüde 4 µF ile $2+2 = 4$ µF seridir. Gerilim yarıya iner.', r`v_1 = 12\times\frac{4}{4+4} = 6\ \text{V}`],
        ['Sonraki bölümün giriş gerilimi 6 V\'tur ve bu bölümün ardında yine aynı sonsuz merdiven devre bulunur. Gerilim her bölümde yeniden yarıya iner.', r`v_2 = 3\ \text{V},\qquad v_3 = 1.5\ \text{V}`],
        ['Üçüncü 2 µF\'lık kondansatörün yükü hesaplanır.', r`Q = 2\times1.5 = 3\ \mu\text{C}`],
      ],
      check_note: 'Pilin verdiği toplam yük 2 × 12 = 24 µC\'dur. Alt tele inen kondansatörlerin yükleri toplamı da 12 + 6 + 3 + 1.5 + … = 24 µC\'dur.',
      check: ({ sim }) => { let f = 'V1 V 0,0 0,3 12\nGND 0,3\n'; const N = 24; for (let k = 0; k < N; k++) f += `A${k} R ${3 * k},0 ${3 * k + 3},0 0.25
B${k} R ${3 * k + 3},0 ${3 * k + 3},3 0.5
`; f += `W 0,3 ${3 * N},3`; const s = sim(f).dc(); return [-s.i('V1') / 12, s.vd('B0'), s.i('B2')]; } },
    { level: 4, title: 'Üç levhalı düzenek', text: r`Üç eş metal levha U (üst), M (orta) ve L (alt), havada birbirine paralel olarak tutulmaktadır. U ile L arasındaki uzaklık 6 mm'dir. M, bu iki levhanın tam ortasındadır. Bu levhalardan ikisi, aralarındaki uzaklık 1 mm olsaydı 60 pF'lık bir kondansatör oluştururdu. Levhaların ince ve aralıklara göre çok büyük olduğunu varsayınız. U ile L, üzerinde kapalı bir S anahtarı bulunan bir telle birbirine bağlıdır. M, gerilimi U ve L'ye göre 120 V olacak biçimde yüklenmiş, sonra sürekli olarak yalıtılmıştır. U ile L'nin toplam yükü, M'nin yükünün zıt işaretlisidir.

Bir kişi sırasıyla ve yavaşça şu dört işlemi yapmaktadır:

1. M'yi, U'ya uzaklığı 1 mm oluncaya kadar yukarı taşır
2. S anahtarını açar
3. M'yi yeniden ortaya getirir
4. S anahtarını yeniden kapatır`,
      fig: 'P 0,3 M l\nW 0,3 4,3\nC1 C 4,3 4,0 C_{MU} name=""\nC2 C 4,3 4,6 C_{ML} name=""\nW 4,0 9,0\nW 4,6 9,6\nS1 SW 9,0 9,6 state=closed name="S"\nN 4,0 U t\nN 4,6 L b\nN 4,3 "" l', alt: 'Eşdeğer devre: M düğümü bir kondansatörle U\'ya, başka bir kondansatörle L\'ye bağlıdır. U ile L, kapalı S anahtarı üzerinden birbirine bağlıdır.',
      ask: [{ q: '1. adımda telden geçen yük ne kadardır?', ans: 1.6, unit: 'nC' }, { q: '1. adımdan sonra M ile U arasındaki gerilim nedir?', ans: 66.67, unit: 'V' }, { q: '3. adımdan sonra açık anahtarın uçları arasındaki gerilimin büyüklüğü nedir?', ans: 160, unit: 'V' }, { q: '3. adımda kişinin yaptığı iş ne kadardır?', ans: 256, unit: 'nJ' }, { q: '4. adımda oluşan ısı ne kadardır?', ans: 128, unit: 'nJ' }],
      hints: ['M, bütün işlemler boyunca bir adadır. S kapalıyken iki kondansatör paraleldir.', '$C$, 1/aralık ile orantılıdır. M\'nin her konumu için iki sığayı da yazınız.', 'S açıldığında U\'nun ve L\'nin yükleri ayrı ayrı sabitlenir. 3. adımda her kondansatör kendi yükünü korur.', '4. adımı hesaplamadan önce düzeneğin son durumunu belirleyiniz.'],
      steps: [
        ['M\'nin üst yüzü ile U levhası bir kondansatör, M\'nin alt yüzü ile L levhası başka bir kondansatör oluşturur. Aralık milimetre cinsinden alındığında sığa, pF cinsinden $C = 60/\\text{aralık}$ olur. M ortadayken her iki aralık da 3 mm\'dir.', r`C_{MU} = C_{ML} = \frac{60}{3} = 20\ \text{pF}`],
        ['S kapalıyken her iki kondansatör de M ile aynı düğüm arasındadır. Kondansatörler paraleldir ve M\'nin yükü buradan hesaplanır.', r`Q_M = (20+20)\ \text{pF}\times120\ \text{V} = 4800\ \text{pC} = 4.8\ \text{nC}`],
        ['**1. adım.** Aralıklar 1 mm ve 5 mm olur.', r`C_{MU} = 60\ \text{pF},\qquad C_{ML} = \frac{60}{5} = 12\ \text{pF}`],
        ['$Q_M$ sabittir ve S hâlâ kapalıdır. Bu nedenle iki kondansatör hâlâ paraleldir.', r`V = \frac{4800}{60+12} = 66.67\ \text{V}`],
        ['M\'nin iki yüzündeki yükler hesaplanır. U ve L\'nin yükleri bunların zıt işaretlileridir.', r`q_U = 60\times66.67 = 4.0\ \text{nC},\qquad q_L = 12\times66.67 = 0.8\ \text{nC}`],
        ['Başlangıçta her iki taraftaki yük 2.4 nC\'dur. U levhasındaki yük değişimi telden geçen yüke eşittir.', r`\Delta q = 4.0-2.4 = 1.6\ \text{nC}`],
        ['Bu durumda depolanan enerji hesaplanır.', r`w_1 = \tfrac12\times4.8\ \text{nC}\times66.67\ \text{V} = 160\ \text{nJ}`],
        ['**2. adım.** S\'nin açılması gerilimleri ve yükleri değiştirmez. Ancak bu andan sonra U\'daki 4.0 nC ile L\'deki 0.8 nC ayrı ayrı sabit kalır.'],
        ['**3. adım.** Yükler korunurken her iki sığa da yeniden 20 pF olur.', r`V_{MU} = \frac{4000}{20} = 200\ \text{V},\qquad V_{ML} = \frac{800}{20} = 40\ \text{V}`],
        ['M\'nin gerilimi U\'ya göre 200 V, L\'ye göre 40 V\'tur. Anahtar U ile L arasındadır.', r`|V_{UL}| = 200-40 = 160\ \text{V}`],
        ['Bu durumda depolanan enerji hesaplanır.', r`w_3 = \tfrac12\times4.0\times200+\tfrac12\times0.8\times40 = 400+16 = 416\ \text{nJ}`],
        ['Devrede pil bulunmadığından ve akım geçmediğinden enerjideki artışın tamamı kişinin yaptığı işe eşittir.', r`W = 416-160 = 256\ \text{nJ}`],
        ['**4. adım.** S kapandığında düzenek başlangıç durumuna döner: M ortadadır, $Q_M$ aynıdır ve S kapalıdır. Bu nedenle depolanan enerji de başlangıçtaki değerine eşittir.', r`w_4 = w_0 = \tfrac12\times4.8\times120 = 288\ \text{nJ}`],
        ['Aradaki fark telde ısıya dönüşür.', r`w_{\text{ısı}} = 416-288 = 128\ \text{nJ}`],
      ],
      check_note: 'Birbirinden bağımsız iki sağlama yapılabilir. S üzerinden yük paylaşımı: 10 pF\'lık seri eşdeğer sığa ve 160 V için ½·10·160² = 128 000 pJ = 128 nJ bulunur. Çevrimin tamamı: 1. adımda elektrik alan kişi üzerinde 288 − 160 = 128 nJ iş yapar, 3. adımda kişi 256 nJ iş yapar. Son durum başlangıç durumuyla aynı olduğundan, düzeneğe verilen net 128 nJ\'lük enerji oluşan ısıya eşittir.',
      check: () => { /* work from the force on M, integrated over the path: F = (qU^2 - qL^2)/(2 eps0 A), with eps0 A = 60 pF mm */
        const K = 60, Q = 4800, sh = g => { const a = K / g, b = K / (6 - g); return [Q * a / (a + b), Q * b / (a + b)]; };
        const [u0] = sh(3), [u1, l1] = sh(1), V1 = u1 * 1 / K, n = 4000; let W1 = 0; for (let k = 0; k < n; k++) { const g = 3 - 2 * (k + .5) / n, [u, l] = sh(g); W1 += (u * u - l * l) / (2 * K) * 2 / n; }
        const W3 = (u1 * u1 - l1 * l1) / (2 * K) * 2; const vs = u1 * 3 / K - l1 * 3 / K; return [(u1 - u0) / 1e3, V1, vs, W3 / 1e3, (W3 - W1) / 1e3]; } },
  ],
});
})();
