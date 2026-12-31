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
  intro: 'Kondansatör elektrik yükü depolar, yükle birlikte enerji de depolar. Bu derste C = εA/d bağıntısının nereden geldiğini, kondansatörlerin nasıl birleştirildiğini, kalıcı durumdaki bir devrede ne yaptıklarını ve yüklü kondansatörler birden birbirine bağlandığında nasıl hesap yapılacağını öğreneceksin.',
  goals: [
    'Q = CV ve i = C dv/dt bağıntılarını kullanmak, kondansatör geriliminin neden sıçrayamadığını açıklamak',
    'C = κε₀A/d bağıntısını açıklamak, kısmen dolu kondansatörleri çözmek',
    'Depolanan enerjiyi, üç formülden uygun olanıyla hesaplamak',
    'Kondansatör devrelerini sadeleştirmek: köprüler, simetrik devreler ve sonsuz merdivenler dahil',
    'Kondansatörlü her DC devreyi uzun süre sonrası için çözmek',
    'Yük paylaşımından sonraki gerilimleri ve kaybolan enerjiyi bulmak',
    'Levhalar birbirinden uzaklaştırılırken enerji hesabını doğru tutmak',
  ],
  prereqs: [
    { title: 'Yük ve enerjide mikro, nano ve piko', body: [
      'Sığalar farad cinsinden küçük sayılardır. Bu yüzden üç ön ek sürekli karşına çıkar.',
      { table: [['Ön ek', 'Çarpan', 'Örnek'], ['mikro, µ', '$10^{-6}$', '4.7 µF = 0.000 004 7 F'], ['nano, n', '$10^{-9}$', '100 nF = 0.1 µF'], ['piko, p', '$10^{-12}$', '330 pF = 0.33 nF']] },
      'Üslü sayıları yazmana çoğu zaman gerek kalmaz, çünkü ön ek hesapla birlikte taşınır:',
      r`- µF × V = µC
- µF × V² = µJ
- µC ÷ µF = V
- µF × V ÷ ms = mA, çünkü $10^{-6}/10^{-3} = 10^{-3}$`,
      r`Alan birimlerinde sık hata yapılır. 1 cm = $10^{-2}$ m olduğundan 1 cm² = $(10^{-2})^2 = 10^{-4}$ m² olur. Aynı şekilde 1 mm² = $10^{-6}$ m² olur.`,
      { ask: { q: r`$5\ \mu\text{F}\times 12\text{ V}$ kaç eder?`, ans: 60, unit: 'µC', why: '5 × 12 = 60, mikro da olduğu gibi gelir.' } },
    ] },
    { title: 'Çarpmaya göre ters: 1/x = 1/a + 1/b denklemini çözmek', body: [
      'Bu kalıp paralel dirençlerde karşına çıkmıştı. Burada seri bağlı kondansatörlerde geri geliyor. Sağ tarafı ortak paydada topla.',
      { derive: [
        [r`\frac1x = \frac1a+\frac1b = \frac{b}{ab}+\frac{a}{ab}`, 'Her kesrin payını ve paydasını, paydasında eksik olan harfle çarp. Kesrin değeri değişmez.'],
        [r`\frac1x = \frac{a+b}{ab}`, 'Paydalar eşit, payları topla.'],
        [r`x = \frac{ab}{a+b}`, 'İki tarafı da ters çevir: “çarpım bölü toplam”.'],
      ] },
      'Üç terim varsa önce $1/x$ değerini bul, en sonda ters çevir. Çarpım bölü toplam kuralı aynı anda yalnızca iki terim için geçerlidir.',
    ] },
    { title: 'Eğim, alan ve dv/dt gösterimi', body: [
      r`$v$'nin $t$'ye göre grafiğinin eğimi $\frac{\Delta v}{\Delta t}$ kadardır: gerilimin kaç volt arttığını, bunun kaç saniye sürdüğüne bölersin. Grafik eğriyse, düz görünene kadar tek bir ana yakınlaş. Oradaki eğim $\frac{dv}{dt}$ diye yazılır, birimi volt/saniyedir.`,
      '$i$\'nin $t$\'ye göre grafiğinin altındaki alan, çok sayıda ince şeridin $i\\,\\Delta t$ değerlerini toplar. Her şerit akım çarpı zamandır, yani yüktür. Demek ki alan, aktarılan toplam yüktür. Bunu 1. derste ayrıntılı olarak görmüştük.',
      'Üçgenin alanı, onu çevreleyen dikdörtgenin alanının yarısıdır: dikdörtgeni köşegeninden kesersen iki eş üçgen elde edersin.',
      { eq: r`\text{üçgen} = \tfrac12\times\text{taban}\times\text{yükseklik}` },
    ] },
    { title: 'Kuvvet, iş ve elektrik alan', body: [
      r`Bir cismi sabit bir $F$ kuvvetiyle, kuvvetin yönünde $d$ kadar it. Harcadığın enerji **iş** adını alır: $W = Fd$. Bir newton çarpı bir metre, bir joule'dür.`,
      'Yükler birbirine dokunmadan itme ve çekme kuvveti uygular: aynı işaretli yükler birbirini iter, zıt işaretli yükler birbirini çeker. Bunu anlatmak için şunu sorarız: belli bir noktadaki bir coulombluk yüke ne kadar kuvvet etki ederdi? Bu, o noktadaki **elektrik alan** $E$\'dir.',
      { eq: r`E = \frac{F}{q}\qquad\text{birimi newton/coulomb}` },
      r`Deneyden aldığımız iki bilgi var. Birincisi, iki küçük yük arasındaki kuvvet yüklerin her biriyle doğru orantılıdır ve uzaklığın karesiyle azalır ($F\propto q_1q_2/r^2$, Coulomb yasası). İkincisi, birden çok yük aynı anda etki ediyorsa kuvvetleri vektörel olarak toplanır (süperpozisyon).`,
      'Alan, **pozitif** bir yükün itileceği yönü gösterir: + yükten uzağa, − yüke doğru.',
    ] },
    { title: 'İki cebir aracı', body: [
      { h: 'Toplamın ve farkın karesi' },
      { eq: r`(a+b)^2 = a^2+2ab+b^2,\qquad (a-b)^2 = a^2-2ab+b^2` },
      'Doğruluğunu görmek için parantezleri terim terim çarp. Bu özdeşlikler yük paylaşımında kaybolan enerji için gerekecek.',
      { h: 'İkinci dereceden denklem çözmek' },
      { derive: [
        [r`x^2+px = q`, 'İkinci dereceden her denklem bu biçime getirilebilir: $x^2$\'nin katsayısına böl, sabit terimi sağa geçir.'],
        [r`x^2+px+\frac{p^2}{4} = q+\frac{p^2}{4}`, 'İki tarafa $p^2/4$ ekle. Bu sayı, sol taraf tam kare olsun diye seçilir.'],
        [r`\left(x+\frac p2\right)^2 = q+\frac{p^2}{4}`, '$(a+b)^2$ formülünde $a = x$ ve $b = p/2$ alarak kontrol et.'],
        [r`x = -\frac p2 \pm\sqrt{\frac{p^2}{4}+q}`, 'Karekök al. İki çözüm vardır. Sığa arıyorsan pozitif olanı al.'],
      ] },
      { ask: { q: '$x^2+x = 6$ denkleminin pozitif çözümünü bul.', ans: 2, unit: '', why: r`$x=-\frac12+\sqrt{\frac14+6} = -0.5+2.5 = 2$. Yerine koy: $4+2=6$.` } },
    ] },
  ],
  sections: [
    { title: 'Kondansatör ne yapar: Q = CV', body: [
      'Karşılıklı duran ve birbirine değmeyen iki metal levha al. Aralarında hava ya da başka bir yalıtkan vardır, bu yüzden karşıya yük geçemez. Bu düzenek bir **kondansatördür**.',
      'Şimdi bir pil bağla. Pil, + ucuna bağlı levhadan elektron çeker ve aynı sayıda elektronu öteki levhaya iter. Levhalardan birinde $+Q$, ötekinde $-Q$ yükü kalır.',
      pic(430, 210, 'Solda bir pil, iki yatay levhaya bağlı. Üst levhada artı işaretleri, alt levhada eksi işaretleri var.', 'Pil, yükü dış devreden taşır. Levhalar arasındaki boşluktan yük geçmez. İki levhanın toplam yükü sıfır kalır.',
        ln(60, 40, 250, 40) + ln(60, 170, 250, 170) + ln(60, 40, 60, 89) + ln(60, 121, 60, 170) + '<circle class="s f" cx="60" cy="105" r="16"/>' + ln(56, 98, 64, 98, 'thin') + ln(60, 94, 60, 102, 'thin') + ln(56, 112, 64, 112, 'thin') + tx(34, 110, 'V', '') +
        ln(250, 40, 250, 75) + ln(250, 170, 250, 135) + ln(170, 75, 330, 75, 'b') + ln(170, 135, 330, 135, 'b') + row(185, 6, 26, 69, '+') + row(185, 6, 26, 152, '−') + tx(342, 80, '+Q', '', 'start') + tx(342, 140, '−Q', '', 'start')),
      'Levhalar arasındaki gerilim pilin gerilimine eşit olunca akış durur. Şimdi pili çıkarırsan yük yerinde kalır: iki levha birbirinin yükünü çeker ve yükün geri dönebileceği bir yol yoktur. Kondansatör **yüklüdür** ve gerilimini korur.',
      { derive: [
        [r`Q \to 2Q \;\Rightarrow\; F \to 2F`, 'İki levhadaki yükü de iki katına çıkar. Her küçük yük yerinde kalır, yalnızca iki kat büyür. Böylece levhalar arasındaki bir deneme yüküne etki eden kuvvet her yerde iki katına çıkar.'],
        [r`F\to 2F \;\Rightarrow\; V\to 2V`, 'Gerilim, coulomb başına iştir. Aynı yolda iki kat kuvvet iki kat iş demektir, öyleyse gerilim de iki katına çıkar.'],
        [r`\frac{Q}{V} = \text{sabit} = C`, 'Demek ki yük ile gerilim doğru orantılıdır. $C$ sabiti yalnızca şekle ve malzemeye bağlıdır. Buna **sığa** denir.'],
        [r`Q = C\,V`, 'Düzenlenmiş hali. Birimi faraddır: 1 F = volt başına 1 coulomb.'],
      ], title: 'Yük neden gerilimle doğru orantılıdır?' },
      { fig: 'C1 C 0,0 0,4 C name="" v="V_{\u00a0}" i="i"\nP 0,0 "" t\nP 0,4 "" b', alt: 'Kondansatör sembolü: iki kısa paralel çizgi, iki yanda birer bağlantı teli, üstte artı işareti ve üstten giren akım oku', cap: 'Sembol. $Q$ her zaman + işaretinin yanındaki levhanın yükünü gösterir. Öteki levhada $-Q$ vardır.' },
      { plot: { x: [0, 12], y: [0, 60], xl: 'gerilim V (volt)', yl: 'yük Q (µC)', alt: 'Orijinden geçen iki doğru. 5 mikrofaradın doğrusu 2 mikrofaradınkinden daha dik.', series: [{ name: '5 µF', f: v => 5 * v }, { name: '2 µF', f: v => 2 * v }] }, cap: 'Doğrunun eğimi sığadır: her volt için kaç coulomb depolandığını söyler.' },
      { video: 'capacitor' },
      'Bir farad çok büyük bir değerdir. Sık kullanılan kondansatörler birkaç pikofarad ile birkaç bin mikrofarad arasındadır.',
      { trap: '“Kondansatörün yükü” denince **tek** levhanın yükü anlaşılır. Kondansatörün tamamı nötrdür. 10 V altındaki 2 µF\'lık bir kondansatör için cevap 20 µC\'dur, asla 40 µC ya da 0 değildir.' },
      { ask: { q: 'Bir kondansatörün üzerinde 9 V varken yükü 36 µC\'dur. Gerilim 15 V\'a çıkarılıyor. Yük ne olur?', ans: 60, unit: 'µC', why: r`$C = 36/9 = 4$ µF değişmez. $Q = 4\times15 = 60$ µC.` } },
    ] },
    { title: 'Paralel levhalar ve dielektrikler', body: [
      '$C$ neye bağlıdır? Birbirine yakın düz levhalar için bunu hesaplayabiliriz. Plan şöyle: yükten alanı, alandan gerilimi bul, sonra böl.',
      { h: '1. adım: tek bir büyük yüklü levha' },
      'Yükü büyük, düz bir levhaya eşit biçimde yay. $r$ uzaklığında alan ne kadar güçlüdür? Bu noktadan levhaya dar bir koninin içinden bak.',
      pic(470, 215, 'Düz bir yüklü levhaya iki noktadan bakış. İki kat uzaktaki noktadan çıkan koni, iki kat geniş bir parçayı kaplıyor.', 'İki kat uzaktan bakınca aynı koni hem eni hem boyu iki kat olan bir parçayı kaplar: dört kat yük.',
        ln(30, 180, 440, 180, 'b') + row(44, 16, 26, 199, '+') + `<path d="M130 110L95 180H165Z" style="fill:var(--film);fill-opacity:.6;stroke:var(--el);stroke-width:1.5"/><path d="M320 40L250 180H390Z" style="fill:var(--film);fill-opacity:.6;stroke:var(--el);stroke-width:1.5"/>` + '<circle class="dot" cx="130" cy="110" r="4"/><circle class="dot" cx="320" cy="40" r="4"/>' + tx(130, 97, 'uzaklık r', 'note') + tx(320, 27, 'uzaklık 2r', 'note') + tx(130, 172, 'parça A', '') + tx(320, 172, 'parça 4A', '')),
      { derive: [
        [r`\text{parçanın yükü}: \times 4`, '$r$\'den $2r$\'ye geçince koninin içindeki parçanın alanı dört katına çıkar, yükü de öyle.'],
        [r`\text{birim yükün uyguladığı kuvvet}: \times \tfrac14`, 'Coulomb yasası: uzaklık iki katına çıkınca kuvvet dörtte bire iner. İki etki birbirini götürür ve bu her koni için doğrudur.'],
        [r`E_{\text{levha}} = \text{her uzaklıkta aynı}`, 'Demek ki çok büyük düz bir levhanın alanı uzaklaştıkça zayıflamaz. Simetriden dolayı alan, iki tarafta da levhaya dik ve levhadan dışarı doğrudur.'],
        [r`E_{\text{levha}} = \frac{\sigma}{2\varepsilon_0},\qquad \sigma=\frac QA`, r`Birim alandaki yük arttıkça alan da aynı oranda güçlenir (süperpozisyon). Sabit **ölçülür**, burada türetmiyoruz. Yazarken $\varepsilon_0 = 8.85\times10^{-12}$ F/m kullanılır. Bu, boşluğun elektriksel geçirgenliğidir.`],
      ], title: 'Uzaklık neden formülden düşer?' },
      { h: '2. adım: zıt yüklü iki levha' },
      pic(440, 220, 'Üstte artı, altta eksi yüklü iki levha. Aralarında iki levhanın okları da aşağıyı gösteriyor. Dışarıda oklar zıt yönlerde.', 'Kırmızı oklar: + levhanın alanı. Mavi oklar: − levhanın alanı. Levhaların arasında aynı yöndedirler ve toplanırlar. Dışarıda birbirlerini götürürler.',
        ln(60, 75, 380, 75, 'b') + ln(60, 145, 380, 145, 'b') + row(80, 12, 26, 68, '+') + row(80, 12, 26, 162, '−') +
        [130, 290].map(x => arr(x, 85, 132) + arr(x, 48, 18) + arr(x, 172, 202)).join('') +
        [150, 310].map(x => [[85, 132], [18, 48], [202, 172]].map(([a, b]) => `<g style="--i:var(--c1)">${arr(x, a, b)}</g>`).join('')).join('') + tx(220, 38, 'sıfır', 'note') + tx(220, 115, 'toplam', 'note') + tx(220, 192, 'sıfır', 'note')),
      { derive: [
        [r`E = \frac{\sigma}{2\varepsilon_0}+\frac{\sigma}{2\varepsilon_0} = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}`, 'Levhaların arasında + levha aşağı iter, − levha aşağı çeker. Süperpozisyon: topla.'],
        [r`V = E\,d`, 'Gerilim, coulomb başına iştir. Bir coulomba etki eden kuvvet $E$\'dir ve yol boyunca hep aynıdır. Yol da levhalar arasındaki $d$ uzaklığıdır.'],
        [r`V = \frac{Q\,d}{\varepsilon_0 A}`, 'Alanı yerine yaz.'],
        [r`C = \frac QV = \frac{\varepsilon_0 A}{d}`, 'Böl. Yük sadeleşir, zaten sadeleşmesi gerekir.'],
      ], title: 'Alandan sığaya' },
      'Sonuç mantıklı. Alan büyüdükçe yükün yayılacağı yer artar. Aralık küçüldükçe coulomb başına iş azalır, yani aynı yük için gerilim düşer.',
      'Levhaların, aralarındaki uzaklığa göre çok büyük olduğunu varsaydık. Kenarlarda alan biraz dışarı taşar. Hemen hemen bütün sorularda olduğu gibi bu derslerde de bunu ihmal ediyoruz.',
      { h: '3. adım: aralığı bir yalıtkanla doldur' },
      'Levhaların arasındaki yalıtkana **dielektrik** denir. Elektronları moleküllerinden ayrılamaz, ama alan her molekülü biraz uzatır. İç kısımda yan yana gelen + ve − uçlar birbirini götürür. İki yüzeyde ise ince bir yük tabakası kalır.',
      pic(440, 200, 'Aralarında dielektrik bulunan levhalar. Moleküller uzamış. Dielektriğin üst yüzeyi negatif, alt yüzeyi pozitif.', 'Dielektriğin yüzey yükü, karşısındaki levhanın zıt işaretli yüküne bakar ve içerideki alanı zayıflatır.',
        ln(70, 40, 370, 40, 'b') + ln(70, 160, 370, 160, 'b') + rect(80, 52, 280, 96, '--film', .5) + row(90, 11, 26, 34, '+') + row(90, 11, 26, 180, '−') +
        [0, 1].map(j => [0, 1, 2, 3, 4, 5].map(k => { const x = 103 + k * 47, y = 80 + j * 40; return `<ellipse class="s thin" cx="${x}" cy="${y}" rx="11" ry="16"/>` + tx(x, y - 2, '−', 'pol') + tx(x, y + 14, '+', 'pol'); }).join('')).join('')),
      { derive: [
        [r`E = \frac{1}{\kappa}\cdot\frac{Q}{\varepsilon_0A}`, r`Deney: levha yükü aynı kalırken alan $\kappa$ (kappa) kat azalır. Bu sayıya **dielektrik sabiti** denir ve malzemeye özgüdür. Bazı kitaplarda $\varepsilon_r$ diye yazılır.`],
        [r`V = E\,d = \frac{Q\,d}{\kappa\varepsilon_0A}`, 'Daha zayıf alan, aynı yük için daha düşük gerilim demektir.'],
        [r`C = \frac{\kappa\,\varepsilon_0A}{d} = \frac{\varepsilon A}{d}`, r`Böylece sığa $\kappa$ kat artar. $\varepsilon = \kappa\varepsilon_0$ çarpımına malzemenin elektriksel geçirgenliği denir.`],
      ] },
      { table: [['Malzeme', 'κ (yaklaşık)'], ['Boşluk', 'tam 1'], ['Hava', '1.0006, yani 1 al'], ['Kâğıt', '3 ile 4 arası'], ['Cam', '5 ile 10 arası'], ['Mika', '5 ile 7 arası'], ['Su', '80']] },
      { iso: 'capacitor', ratio: '3/2', alt: 'Ray üzerinde iki metal levha. Aralığı değiştirmek için sürükle, araya dielektrik tabaka sok, pili bağla ya da ayır.', cap: r`Levha alanı 0.04 m². Araya tabaka koymadan 1 mm aralıkla başla: $C = 8.85\times10^{-12}\times0.04/0.001 = 354$ pF. Aralığı iki katına çıkar, sığa yarıya iner. Tabakayı araya sok ($\kappa = 4$), sığa dört katına çıkar.` },
      { trap: r`$C=Q/V$ formülü insana “gerilim artarsa sığa azalır” dedirtebilir. Yanlış: $Q$ da $V$ ile birlikte artar, oran aynı kalır. $C$'yi yalnızca geometri ve malzeme değiştirir.` },
      { ask: { q: 'Levha alanı iki katına çıkarılıyor, aralık yarıya indiriliyor ve aralık κ = 3 olan bir malzemeyle dolduruluyor. Sığa kaç katına çıkar?', ans: 12, unit: '', why: r`$2\times2\times3 = 12$.` } },
    ] },
    { title: 'Akım ve gerilim: i = C dv/dt', body: [
      'Levhaların arasından yük geçmez, yine de kondansatörün “içinden geçen” akımdan söz ederiz. Nedeni şu: bir levhaya gelen her coulomba karşılık öteki levhadan bir coulomb ayrılır. Dışarıdan bakınca akım bir uçtan girer, öteki uçtan çıkar.',
      { derive: [
        [r`i = \frac{dq}{dt}`, 'Akımın tanımı. Saniyede gelen yük, levha yükü $q$\'nun artış hızıdır.'],
        [r`q = C\,v`, 'Küçük harf kullanıyoruz, çünkü artık yük ve gerilim zamanla değişiyor. $C$ sabittir.'],
        [r`i = C\,\frac{dv}{dt}`, '$q$ her an $v$\'nin $C$ katıysa, $q$\'nun eğimi de $v$\'nin eğiminin $C$ katıdır.'],
      ], title: 'Kondansatörün yasası' },
      '$i$\'nin oku $v$\'nin + işaretli ucundan girer (pasif işaret kuralı). Sözle söylersek: **akım, gerilimin ne kadar hızlı değiştiğini gösterir**. Akımın büyüklüğünün, gerilimin ne kadar büyük olduğuyla ilgisi yoktur.',
      { explore: { title: 'Gerilimin biçiminden akımın biçimine', text: 'Gerilim düzgün biçimde yükseliyor, 2 ms boyunca sabit kalıyor, sonra 1 ms içinde sıfıra iniyor. Birinci grafiğin eğimini ikincinin yüksekliğiyle karşılaştır.',
        params: [{ k: 'V', label: 'En yüksek gerilim', min: 2, max: 10, step: 1, val: 6, unit: 'V' }, { k: 't', label: 'Yükselme süresi', min: 0.5, max: 4, step: 0.5, val: 2, unit: 'ms' }, { k: 'C', label: 'Sığa', min: 1, max: 10, step: 1, val: 5, unit: 'µF' }],
        read: p => [['Yükselirken akım', p.C * p.V / p.t * 1e-3, 'A'], ['Sabitken akım', 0, 'A'], ['Düşerken akım', -p.C * p.V * 1e-3, 'A']],
        plot: p => { const a = p.t, b = a + 2, c = b + 1, i1 = p.C * p.V / p.t, i2 = -p.C * p.V, m = Math.max(i1, -i2, 10) * 1.15; return { x: [0, 8], y: [-m, m], xl: 't (ms)', yl: 'v (V) ve i (mA)', alt: 'Yamuk biçimli gerilim ve bunun oluşturduğu basamaklı akım', series: [{ name: 'gerilim $v$, V', pts: [[0, 0], [a, p.V], [b, p.V], [c, 0], [8, 0]], c: 1 }, { name: 'akım $i$, mA', pts: [[0, i1], [a, i1], [a, 0], [b, 0], [b, i2], [c, i2], [c, 0], [8, 0]], c: 2 }] }; },
        note: p => `Yükselirken: ${p.C} µF × ${p.V} V ÷ ${p.t} ms = ${BCC.eng(p.C * p.V / p.t)} mA. Yükselirken giren yük (${p.C * p.V} µC) düşerken geri çıkar.` } },
      { h: 'Ters yönde: akımdan gerilime' },
      { derive: [
        [r`q(t) = q(0) + \text{grafiğin altındaki alan: } i`, 'Şimdiki yük = başlangıçtaki yük artı o andan beri gelen bütün yük.'],
        [r`v(t) = v(0) + \frac1C\,\int_0^t i\,dt`, r`$C$'ye böl. $\int$ işareti, “$i$ grafiğinin 0'dan $t$'ye kadar altında kalan alan” demenin kısa yoludur, o kadar.`],
      ] },
      'Sabit bir $I$ akımında gerilim bir doğru boyunca yükselir: $v = v(0) + It/C$.',
      { h: 'Her soruda kullanacağın iki sonuç' },
      { derive: [
        [r`\frac{dv}{dt}=0 \;\Rightarrow\; i = 0`, '**DC kalıcı durum.** Bütün gerilimler yerine oturduğunda kondansatörden akım geçmez. Kondansatör **açık devre** gibi davranır.'],
        [r`\Delta v = \frac{i\,\Delta t}{C} \to 0 \text{ eğer } \Delta t\to0`, '**Gerilim sıçrayamaz.** $v$\'yi değiştirmek için yük getirmen gerekir, sonlu bir akımla bu zaman alır. Anahtar konum değiştirdikten hemen sonra her kondansatörün gerilimi, hemen önceki gerilimidir.'],
      ] },
      'Kondansatörün **akımı** ise sıçrayabilir. Dirençlerin gerilimleri de öyle.',
      { trap: 'Gerilimin sıfır olması akımın sıfır olduğu anlamına gelmez. Dolmaya başlayan boş bir kondansatörde $v=0$ olduğu anda akım en büyük değerindedir. Akımın sıfır olduğu yer, gerilim grafiğinin yatay olduğu yerdir.' },
      { trap: 'Kondansatörü ideal bir telle doğrudan ideal bir pile ya da gerilimi farklı başka bir kondansatöre bağlarsan model sonsuz akım ister. O zaman gerilim gerçekten sıçrar. Bu durumu yük paylaşımı bölümünde yük korunumuyla çözeceğiz.' },
      { ask: { q: 'Başlangıçta 2 V\'ta olan 6 µF\'lık bir kondansatöre sabit 3 mA akıyor. 10 ms sonra gerilimi ne olur?', ans: 7, unit: 'V', why: r`Gelen yük $3\text{ mA}\times10\text{ ms} = 30$ µC'dur. Bu, gerilimi $30/6 = 5$ V artırır.` } },
    ] },
    { title: 'Depolanan enerji', body: [
      'Kondansatör doldukça yük taşımak zorlaşır. İlk yük parçası sıfır voltluk bir farkı geçer, hiç enerji istemez. Son parça ise gerilimin tamamını aşmak zorundadır. Bu yüzden enerji basitçe $QV$ **değildir**.',
      { plot: { x: [0, 70], y: [0, 14], xl: 'şu ana kadar taşınan yük q (µC)', yl: 'gerilim v (V)', height: 290, alt: 'Orijinden 60 mikrocoulomb ve 12 volt noktasına giden doğru. Altındaki alan bir üçgen.', series: [{ pts: [[0, 0], [60, 12]], c: 1 }, { pts: [[60, 0], [60, 12]], c: 1, dash: 1 }, { pts: [[30, 0], [30, 6], [33, 6.6], [33, 0]], c: 2 }], marks: [{ x: 60, y: 12, label: '(Q, V)', side: 'r' }] }, cap: '12 V\'a doğru dolan 5 µF\'lık kondansatör. Kırmızı şerit küçük bir adımdır: o andaki v geriliminde Δq kadar yük taşımak v Δq enerji ister. Bütün şeritler birlikte doğrunun altındaki üçgeni doldurur.' },
      { derive: [
        [r`\Delta w = v\,\Delta q`, 'Gerilim, coulomb başına enerjidir. Öyleyse gerilim $v$ iken $\\Delta q$ taşımanın bedeli budur. Grafikte ince bir şerittir.'],
        [r`w = \text{doğrunun altındaki alan}`, '$q=0$\'dan $q=Q$\'ya kadar bütün şeritleri topla.'],
        [r`w = \tfrac12\,Q\,V`, 'Grafik bir doğru ($v=q/C$), öyleyse alan, tabanı $Q$, yüksekliği $V$ olan bir üçgendir.'],
        [r`w = \tfrac12\,C\,V^2`, '$Q$ yerine $CV$ yaz. Gerilimi biliyorsan en uygunu budur.'],
        [r`w = \frac{Q^2}{2C}`, '$V$ yerine $Q/C$ yaz. Yük sabitse en uygunu budur.'],
      ], title: 'Alan olarak enerji' },
      { h: 'Aynı sonuç, bu kez güçten' },
      { derive: [
        [r`p = v\,i = v\,C\,\frac{dv}{dt}`, 'Soğurulan güç, pasif işaret kuralına göre.'],
        [r`p\,\Delta t = C\,v\,\Delta v`, 'Kısa bir süredeki enerji. Zaman sadeleşir: önemli olan gerilimin ne kadar değiştiğidir, ne kadar hızlı değiştiği değil.'],
        [r`w = \tfrac12CV^2`, '$Cv\\,\\Delta v$ değerlerini 0\'dan $V$\'ye kadar toplamak yine bir üçgen verir. Tabanı $V$, yüksekliği $CV$\'dir.'],
      ] },
      'Kondansatör boşalırken bu enerjinin tamamını geri verir. Kondansatör enerjiyi depolar, direnç ise ısıya çevirir. Fiziksel olarak enerji, levhaların arasındaki elektrik alandadır.',
      { key: r`$w = \tfrac12QV = \tfrac12CV^2 = \dfrac{Q^2}{2C}$. Üçü de her zaman doğrudur. Harflerini bildiğin ve harfleri sabit kalan biçimi seç.` },
      { trap: r`5 V'tan 10 V'a çıkmak için gereken enerji $\tfrac12C(10^2-5^2)$ kadardır, $\tfrac12C(10-5)^2$ **değildir**. Enerjileri birbirinden çıkar, gerilimleri asla.` },
      { ask: { q: 'Bir kondansatörün gerilimi 4 V\'tan 12 V\'a çıkarılıyor. Enerjisi kaç katına çıkar?', ans: 9, unit: '', why: r`Enerji $V^2$ ile orantılıdır ve $(12/4)^2 = 9$.` } },
    ] },
    { title: 'Paralel, seri ve kapasitif gerilim bölücü', body: [
      'İki ucu da ortak olan ya da art arda bağlanmış iki kondansatörün yerine tek bir kondansatör konabilir. Kurallar yükten, KGY\'den ve KAY\'dan gelir.',
      { h: 'Paralel' },
      { fig: 'P 0,0 a l\nP 0,4 b l\nW 0,0 7,0\nW 0,4 7,4\nC1 C 3,0 3,4 C_1 name="" v="V_{\u00a0}"\nC2 C 7,0 7,4 C_2 name="" v="V_{\u00a0}"', alt: 'a ve b uçları arasında yan yana iki kondansatör', cap: 'İkisi de aynı iki düğüme bağlı, öyleyse ikisinin gerilimi aynıdır.' },
      { derive: [
        [r`Q_1 = C_1V,\quad Q_2 = C_2V`, 'İkisinde de gerilim aynı.'],
        [r`Q = Q_1+Q_2 = (C_1+C_2)\,V`, 'Üst levhalar tek bir metal parça gibidir. Toplam yük, yüklerin toplamıdır.'],
        [r`C_{\text{par}} = C_1+C_2`, 'Toplam yük bölü gerilim. İki levhanın birleşip daha büyük tek bir levha olduğunu düşün.'],
      ], title: 'Paralel: sığalar toplanır' },
      r`KAY da aynı sonucu verir: $i = C_1\frac{dv}{dt}+C_2\frac{dv}{dt} = (C_1+C_2)\frac{dv}{dt}$.`,
      { h: 'Seri' },
      { fig: 'P 0,0 a l\nC1 C 0,0 4,0 C_1 name="" v="V_1"\nN 4,0 m t\nC2 C 4,0 8,0 C_2 name="" v="V_2"\nP 8,0 b r', alt: 'a ile b arasında art arda iki kondansatör, aralarında m düğümü', cap: 'm düğümüne iki levhadan başka hiçbir şey bağlı değil. Burası bir adadır: ne yük girebilir ne de çıkabilir.' },
      { derive: [
        [r`-Q_1+Q_2 = 0`, 'Ada, $C_1$\'in $-Q_1$ yüklü sağ levhası ile $C_2$\'nin $+Q_2$ yüklü sol levhasından oluşur. Başta nötrdü, nötr kalır.'],
        [r`Q_1 = Q_2 = Q`, 'Demek ki başlangıçta boş olan seri kondansatörler **eşit yük** taşır.'],
        [r`V = V_1+V_2 = \frac{Q}{C_1}+\frac{Q}{C_2}`, 'KGY, sonra her biri için $V=Q/C$.'],
        [r`\frac{1}{C_{\text{seri}}} = \frac{V}{Q} = \frac1{C_1}+\frac1{C_2}`, '$Q$\'ya böl.'],
        [r`C_{\text{seri}} = \frac{C_1C_2}{C_1+C_2}`, 'İki kondansatör için çarpım bölü toplam. Sonuç ikisinden de küçüktür: bu zincir, aralığı daha geniş tek bir kondansatör gibi davranır.'],
      ], title: 'Seri: sığaların tersleri toplanır' },
      { key: 'Kondansatörler dirençlerin tersine birleşir. Paralel: topla. Seri: terslerini topla. $n$ tane eşit kondansatör seri bağlanınca $C/n$, paralel bağlanınca $nC$ verir.' },
      { h: 'Kapasitif gerilim bölücü' },
      { derive: [
        [r`V_1 = \frac{Q}{C_1},\qquad Q = \frac{C_1C_2}{C_1+C_2}\,V`, 'Ortak yük, seri sığa çarpı toplam gerilimdir.'],
        [r`V_1 = \frac{C_2}{C_1+C_2}\,V,\qquad V_2 = \frac{C_1}{C_1+C_2}\,V`, 'Payda çizgisinin üstüne **öteki** kondansatör yazılır. Küçük kondansatör büyük gerilimi alır.'],
      ] },
      { explore: { title: 'Bir kapasitif gerilim bölücü', params: [{ k: 'V', label: 'Pil', min: 3, max: 24, step: 1, val: 12, unit: 'V' }, { k: 'a', label: '$C_1$', min: 1, max: 12, step: 1, val: 2, unit: 'µF' }, { k: 'b', label: '$C_2$', min: 1, max: 12, step: 1, val: 6, unit: 'µF' }], live: false, alt: 'Pil ve seri bağlı iki kondansatör',
        circuit: p => `V1 V 0,0 0,6 ${p.V} flip name=""
W 0,0 5,0
C1 C 5,0 5,3 ${p.a}u v="V_1 "
C2 C 5,3 5,6 ${p.b}u v="V_2 "
W 0,6 5,6
GND 0,6`,
        read: p => { const c = p.a * p.b / (p.a + p.b), q = c * p.V; return [['Seri sığa', c * 1e-6, 'F'], ['Her birinin yükü', q * 1e-6, 'C'], ['$V_1$', q / p.a, 'V'], ['$V_2$', q / p.b, 'V'], ['Enerji', q * p.V / 2 * 1e-6, 'J']]; },
        note: p => p.a === p.b ? 'Eşit kondansatörler gerilimi eşit paylaşır.' : `Küçük olan $C_${p.a < p.b ? 1 : 2}$'dir, bu yüzden gerilimin büyük payını o alır. İkisinin yükü aynıdır.` } },
      { example: 'sadeleştir, sonra geri dön', text: 'Her kondansatörün gerilimini ve depolanan toplam enerjiyi bul. Pil bağlanmadan önce bütün kondansatörler boştu.', fig2: 'V1 V 0,0 0,6 30 flip name=""\nW 0,0 4,0\nC1 C 4,0 4,3 6u\nC2 C 4,3 4,6 4u\nW 4,3 8,3\nC3 C 8,3 8,6 8u\nW 0,6 8,6', alt: '30 voltluk pil. 6 mikrofaradlık C1, 4 mikrofaradlık C2 ile 8 mikrofaradlık C3\'ün paralel çiftine seri bağlı.', steps: [
        ['$C_2$ ile $C_3$\'ün iki düğümü de ortak, öyleyse paraleldirler. Topla.', r`C_{23} = 4+8 = 12\ \mu\text{F}`, 'V1 V 0,0 0,6 30 flip name=""\nW 0,0 5,0\nC1 C 5,0 5,3 6u\nC23 C 5,3 5,6 12u name="C_{23}"\nW 0,6 5,6', 'Pil, seri bağlı 6 ve 12 mikrofarad'],
        ['Şimdi $C_1$ ile $C_{23}$ seridir.', r`C = \frac{6\times12}{6+12} = 4\ \mu\text{F}`, 'V1 V 0,0 0,4 30 flip name=""\nW 0,0 5,0\nC C 5,0 5,4 4u\nW 0,4 5,4', 'Pil ve tek bir 4 mikrofaradlık kondansatör'],
        ['Pil bu yükü verdi. Bu yük $C_1$\'dedir, paralel çiftte de aynı miktarda yük vardır.', r`Q = 4\times30 = 120\ \mu\text{C}`],
        ['Her seferinde bir çizim geri git.', r`V_1 = \frac{120}{6} = 20\ \text{V},\qquad V_{23} = \frac{120}{12} = 10\ \text{V}`],
        ['Paralel çiftte gerilim ortaktır, yük bölünür.', r`Q_2 = 4\times10 = 40\ \mu\text{C},\qquad Q_3 = 8\times10 = 80\ \mu\text{C}`],
        ['Toplam enerji, tek eşdeğer kondansatörden.', r`w = \tfrac12\times4\times30^2 = 1800\ \mu\text{J} = 1.8\ \text{mJ}`],
      ] },
      { trap: 'Seri kondansatörlerde yüklerin eşit olması ve buna dayanan bölücü formülü, yalnızca kondansatörler bağlandıklarında **boşsa** geçerlidir (ya da aralarındaki adanın toplam yükü sıfırsa). Adada hapsolmuş yük varsa yük paylaşımı bölümündeki yöntemi kullan.' },
      { ask: { q: 'Her biri 6 µF olan üç kondansatör seri bağlı. Bunların yerini hangi tek kondansatör tutar?', ans: 2, unit: 'µF', why: r`$1/C = 3/6$, yani $C = 2$ µF.` } },
    ] },
    { title: 'Daha zor devreler: dielektrik tabakalar, köprüler, merdivenler', body: [
      { h: 'Kısmen dolu kondansatörler' },
      'Boşluğun yalnızca bir kısmını dolduran dielektriği seri ve paralel kurallarıyla çözebilirsin. Püf noktası, kondansatörü kesmenin hiçbir şeyi değiştirmediği yerden kesmektir.',
      pic(470, 210, 'Solda: sol yarısı aralık boyunca tabakayla dolu levhalar. Sağda: aralığın alt kısmı bütün alan boyunca dolu levhalar.', 'Solda: sınır bir levhadan ötekine uzanıyor, yani yan yana iki kondansatör var. Sağda: sınır levhalara paralel, yani üst üste iki kondansatör var.',
        rect(30, 60, 80, 90, '--film') + ln(30, 60, 190, 60, 'b') + ln(30, 150, 190, 150, 'b') + ln(110, 35, 110, 60) + ln(110, 150, 110, 175) + tx(70, 110, 'κ') + tx(150, 110, 'hava') + tx(110, 198, 'yan yana: paralel', 'note') +
        rect(280, 105, 160, 45, '--film') + ln(280, 60, 440, 60, 'b') + ln(280, 150, 440, 150, 'b') + ln(360, 35, 360, 60) + ln(360, 150, 360, 175) + tx(360, 133, 'κ') + tx(360, 88, 'hava') + tx(360, 198, 'üst üste: seri', 'note')),
      { derive: [
        [r`C = \frac{\varepsilon_0A_1}{d}+\frac{\kappa\varepsilon_0A_2}{d}`, '**Yan yana.** İki parça da iki levhaya değer, öyleyse gerilimleri aynıdır. Paralel: topla. Alanlar $A_1$ (hava) ve $A_2$ (dolu).'],
        [r`\frac1C = \frac{d_1}{\varepsilon_0A}+\frac{d_2}{\kappa\varepsilon_0A}`, '**Üst üste.** Sınıra çok ince bir metal folyo koyduğunu düşün. Folyo, gerilimin her noktada aynı olduğu bir yüzeyde durduğu için hiçbir şeyi değiştirmez. Artık seri bağlı iki kondansatör var.'],
        [r`C = \frac{\varepsilon_0A}{d_1+d_2/\kappa}`, 'Tersini al. $d_2$ kalınlığındaki bir tabaka, ancak $d_2/\\kappa$ kadar hava yerine geçer.'],
      ] },
      'Tabakanın bir levhaya değmesi ya da ortada durması fark etmez. Yalnızca havanın toplam kalınlığı önemlidir. $t$ kalınlığındaki bir **metal** levhanın içinde alan yoktur, bu yüzden kalınlığı tamamen düşer: $C=\\varepsilon_0A/(d-t)$. Metal, $\\kappa$ sonsuzmuş gibi davranır.',
      { explore: { title: 'Araya dielektrik tabaka sokmak', text: 'Boş kondansatör 100 pF\'dır. Tabaka, alanın $x$ kadarını ya da kalınlığın $x$ kadarını kaplıyor.', params: [{ k: 'm', label: 'Tabakanın kapladığı kısım', options: [['alan (paralel)', 'a'], ['kalınlık (seri)', 't']], val: 'a' }, { k: 'x', label: 'Kesir $x$', min: 0, max: 1, step: 0.05, val: 0.5 }, { k: 'k', label: 'Dielektrik sabiti κ', min: 1, max: 10, step: 0.5, val: 4 }],
        read: p => [['Sığa', (p.m === 'a' ? 1 - p.x + p.k * p.x : 1 / (1 - p.x + p.x / p.k)) * 1e-10, 'F']],
        plot: p => ({ x: [0, 1], y: [0, 100 * p.k * 1.1 + 40], xl: 'kaplanan kesir x', yl: 'C (pF)', alt: 'İki doldurma biçimi için kaplanan kesre göre sığa', series: [{ name: 'alanın bir kısmı', f: x => 100 * (1 - x + p.k * x), c: 1 }, { name: 'kalınlığın bir kısmı', f: x => 100 / (1 - x + x / p.k), c: 2 }], marks: [{ x: p.x, y: 100 * (p.m === 'a' ? 1 - p.x + p.k * p.x : 1 / (1 - p.x + p.x / p.k)) }] }),
        note: p => p.m === 'a' ? 'Paralel: sığa bir doğru boyunca artar.' : 'Seri: kalan hava aralığı baskındır, bu yüzden hava neredeyse bitene kadar pek bir şey değişmez.' } },
      { h: 'İşe yarayan bir benzetme' },
      r`Direnç için $i = \frac1R\,v$, kondansatör için $Q = C\,v$ yazarsın. Akımlar için KAY ile başta boş olan bir adada yükün korunumu aynı biçimdedir. Bu yüzden **$R$ yerine $1/C$ okursan bütün direnç yöntemleri boş kondansatörler için de geçerlidir**: simetri, dengeli köprü, merdiven devre, hatta 2. dersteki Y–Δ.`,
      { h: 'Dengeli köprüler ve simetri' },
      { fig: 'P 0,0 a l\nP 0,6 b l\nW 0,0 8,0\nW 0,6 8,6\nC1 C 3,0 3,3 C_1 name="" flip\nC2 C 3,3 3,6 C_2 name="" flip\nC3 C 8,0 8,3 C_3 name=""\nC4 C 8,3 8,6 C_4 name=""\nC5 C 3,3 8,3 C_5 name=""\nN 3,3 m l\nN 8,3 n r', alt: 'Kondansatör köprüsü: solda C1 üstte, C2 altta; sağda C3 üstte, C4 altta; C5 iki orta düğümün arasında' },
      { derive: [
        [r`v_m = \frac{C_1}{C_1+C_2}V,\qquad v_n = \frac{C_3}{C_3+C_4}V`, 'Önce $C_5$\'i çıkar. Her yan bir kapasitif gerilim bölücüdür.'],
        [r`v_m = v_n \iff \frac{C_1}{C_2} = \frac{C_3}{C_4}`, 'Bunlar eşitse $C_5$\'in gerilimi, dolayısıyla yükü sıfırdır. Onu çıkarabilir ya da yerine tel koyabilirsin.'],
      ], title: 'C₅ ne zaman hiçbir şey yapmaz?' },
      'Simetri aynı işi hesapsız yapar. İki düğüm birbirinin ayna görüntüsüyse gerilimleri aynıdır. Onları birleştir ya da aralarındaki elemanı kes.',
      { h: 'Sonsuz merdivenler' },
      { example: 'sonu olmayan bir merdiven', text: 'Bu sonsuz merdivendeki her kondansatör $C$\'dir. a ile b arasındaki sığayı bul.', fig2: 'P 0,0 a l\nP 0,3 b l\nCa C 0,0 3,0 C name=""\nCb C 3,0 3,3 C name=""\nCc C 3,0 6,0 C name=""\nCd C 6,0 6,3 C name=""\nCe C 6,0 9,0 C name=""\nCf C 9,0 9,3 C name=""\nW 9,0 10,0\nW 0,3 10,3\nT 12.6,1.5 "ve böyle gider"', alt: 'Eşit kondansatörlerden sonsuz merdiven, üstte seri kondansatörler, alt tele inen kollar, sonsuza kadar sürüyor', steps: [
        ['Bilinmeyen sığaya $x$ de. İlk iki kondansatörü kesip ayır. Geriye yine aynı sonsuz merdiven kalır, öyleyse onun sığası da $x$\'tir.', r`\text{merdivenin geri kalanı} = x`, 'P 0,0 a l\nP 0,3 b l\nCa C 0,0 4,0 C name=""\nCb C 4,0 4,3 C name=""\nW 4,0 7,0\nCx C 7,0 7,3 x name=""\nW 0,3 7,3', 'Seri bir C kondansatörü, ardından paralel C ve x'],
        ['$C$ ile $x$ paraleldir. Sonuç, ilk $C$ ile seridir.', r`x = \frac{C\,(C+x)}{C+(C+x)}`],
        ['Çarpıp aç.', r`2Cx+x^2 = C^2+Cx \;\Rightarrow\; x^2+Cx = C^2`],
        ['İkinci dereceden denklemi çöz, pozitif kökü al.', r`x = \frac{\sqrt5-1}{2}\,C \approx 0.618\,C`],
        ['Mantık kontrolü: $x$, ilk $C$\'den küçük olmalıdır, çünkü o kondansatör geri kalan her şeyle seridir. Gerçekten de küçüktür.'],
      ] },
      { ask: { q: 'Yukarıdaki köprüde $C_1 = 2$, $C_2 = 6$, $C_3 = 3$ ve $C_4 = 9$ µF, $C_5 = 5$ µF\'dır. a ile b arasındaki sığa nedir?', ans: 3.75, unit: 'µF', why: r`$2/6 = 3/9$, yani köprü dengelidir ve $C_5$ boştadır. Solda $\frac{2\cdot6}{8}=1.5$, sağda $\frac{3\cdot9}{12}=2.25$. Paralel: 3.75 µF.` } },
    ] },
    { title: 'DC kalıcı durum', body: [
      'DC kaynaklı bir devre uzun süre kendi haline bırakılırsa kalıcı duruma ulaşır. Artık hiçbir şey değişmez. Her kondansatör için $dv/dt = 0$, dolayısıyla $i=0$ olur.',
      { key: '**DC kalıcı durum tarifi**\n\n1. Bütün kondansatörleri çıkar, yerlerini boş bırak.\n2. Kalan dirençli devreyi çöz.\n3. Her boşluğun uçlarındaki gerilimi oku: kondansatörün gerilimi budur.\n4. Sonra $Q = CV$ ve $w=\\frac12CV^2$.' },
      { example: 'dirençli devrede iki kondansatör', text: 'Devre uzun süredir çalışıyor. Her kondansatörün yükünü ve enerjisini bul.', fig2: 'V1 V 0,0 0,4 18 flip name=""\nW 0,0 0,-2.5\nC1 C 0,-2.5 5,-2.5 2u\nW 5,-2.5 5,0\nR1 R 0,0 5,0 3k\nR2 R 5,0 5,4 6k\nR3 R 5,0 10,0 1k\nC2 C 10,0 10,4 5u\nW 0,4 10,4\nGND 0,4', alt: '18 voltluk kaynak, 3 kilohmluk R1 ve ona paralel C1, toprağa 6 kilohmluk R2, 1 kilohmluk R3 ve ona seri, toprağa bağlı C2', steps: [
        ['İki kondansatörün de yerini boş bırak.', '', 'V1 V 0,0 0,4 18 flip name=""\nW 0,0 0,-2.5\nCo OPEN 0,-2.5 5,-2.5 v="V_{C1}"\nW 5,-2.5 5,0\nR1 R 0,0 5,0 3k\nR2 R 5,0 5,4 6k\nR3 R 5,0 10,0 1k\nCp OPEN 10,0 10,4 v="V_{C2}"\nW 0,4 10,4\nGND 0,4\nN 5,0 A tr show=""', 'Aynı devre, kondansatörlerin yerinde boşluklar var'],
        ['Akım yalnızca kaynak, $R_1$ ve $R_2$\'den oluşan çevrede akar.', r`i = \frac{18}{3+6} = 2\ \text{mA}`],
        ['$C_1$, $R_1$\'in uçlarına bağlıdır, öyleyse gerilimi $R_1$\'inkine eşittir.', r`V_{C1} = 2\times3 = 6\ \text{V}`],
        ['$R_3$ bir boşlukta bitiyor. Akım taşımaz, bu yüzden **üzerinde gerilim yoktur**. Demek ki boşluğun uçlarında $R_2$\'nin geriliminin tamamı vardır.', r`V_{C2} = 2\times 6 = 12\ \text{V}`],
        ['Yükler.', r`Q_1 = 2\times 6 = 12\ \mu\text{C},\qquad Q_2 = 5\times12 = 60\ \mu\text{C}`],
        ['Enerjiler.', r`w_1 = \tfrac12\cdot2\cdot6^2 = 36\ \mu\text{J},\qquad w_2 = \tfrac12\cdot5\cdot12^2 = 360\ \mu\text{J}`],
      ] },
      { live: 'V1 V 0,0 0,4 18 flip name=""\nR1 R 0,0 5,0 3k\nR2 R 5,0 5,4 6k\nR3 R 5,0 10,0 1k\nC2 C 10,0 10,4 5u\nW 0,4 10,4\nGND 0,4', novolts: true, alt: 'Devrenin sağ kısmı kalıcı durumda. R3 ve C2\'den akım geçmiyor.', cap: 'Noktalar kalıcı durumdaki akımı gösteriyor. Kondansatörlü kolda akım yok ve $R_3$\'ün iki ucu aynı renkte, yani aynı gerilimde.' },
      { trap: 'Kondansatöre seri bir direnç, kalıcı durumda gerilimin bir kısmını “harcamaz”. Akım yoksa gerilim düşümü de yoktur. Direncin değeri son cevabı etkilemez, yalnızca devrenin yerine oturma süresini etkiler. Bu, 6. dersin konusu.' },
      { trap: 'DC düğümler arasında seri bağlı iki kondansatör varsa ve adaya başka bir şey bağlı değilse, adanın gerilimini dirençli devre belirlemez. Orada yük korunumunu kullan. Kondansatörler başta boşsa kapasitif bölücü geçerlidir.' },
      { ask: { q: '10 V\'luk bir pil, 1 kΩ\'luk bir direnç ve 5 µF\'lık bir kondansatör tek bir çevre oluşturuyor. Uzun süre sonra direncin gerilimi nedir?', ans: 0, unit: 'V', why: 'Kondansatör akımı keser. Akım olmayınca direncin gerilimi 0 V\'tur, 10 V\'un tamamı kondansatördedir.' } },
    ] },
    { title: 'Yük paylaşımı ve kaybolan enerji', body: [
      'Yüklü bir kondansatör boş bir kondansatöre bağlanıyor. Yük nereye gider? Her şey tek bir fikirden çıkar.',
      { key: '**Ada kuralı.** Devrenin geri kalanına yalnızca kondansatör aralıklarıyla bağlı olan (ya da hiç bağlı olmayan) bir parça bul. Anahtarlar nasıl değişirse değişsin, bu parçanın toplam yükü önce ve sonra aynıdır.' },
      { h: 'İki kondansatör, + uç + uca bağlı' },
      { fig: 'C1 C 0,0 0,4 C_1 name="" flip v="\u00a0V_1"\nS1 SW 0,0 6,0 state=open name="S"\nC2 C 6,0 6,4 C_2 name="" v="V_2\u00a0"\nW 0,4 6,4', alt: 'V1 gerilimli C1 ve V2 gerilimli C2 kondansatörleri, ikisinin de artısı üstte, altta birbirine bağlı, üstte açık bir anahtar var', cap: 'S kapanınca iki üst levha tek bir ada olur. Alt levhalar zaten birleşiktir.' },
      { derive: [
        [r`Q_{\text{önce}} = C_1V_1+C_2V_2`, 'Anahtar kapanmadan hemen önce iki üst levhadaki toplam yük.'],
        [r`Q_{\text{sonra}} = C_1V_f+C_2V_f`, 'Her şey yerine oturduktan sonra birleşen levhaların ortak bir gerilimi olur: $V_f$.'],
        [r`V_f = \frac{C_1V_1+C_2V_2}{C_1+C_2}`, 'Öncesi, sonrasına eşittir. Bu bir ağırlıklı ortalamadır: $V_f$, $V_1$ ile $V_2$ arasındadır ve büyük kondansatörün gerilimine daha yakındır.'],
      ], title: 'Ortak gerilim' },
      { h: 'İki kondansatör, + uç − uca bağlı' },
      'Şimdi bağlamadan önce $C_2$\'yi ters çevir. Üst levhasında $-C_2V_2$ yükü vardır.',
      { eq: r`V_f = \frac{C_1V_1-C_2V_2}{C_1+C_2}` },
      'Yükün bir kısmı birbirini götürür. $C_1V_1 = C_2V_2$ ise geriye hiç yük kalmaz.',
      { video: 'charge-sharing' },
      { h: 'Enerji nereye gitti?' },
      { derive: [
        [r`w_{\text{kayıp}} = \tfrac12C_1V_1^2+\tfrac12C_2V_2^2-\tfrac12(C_1+C_2)V_f^2`, 'Önce depolanan enerji eksi sonra depolanan enerji.'],
        [r`= \tfrac12\left[C_1V_1^2+C_2V_2^2-\frac{(C_1V_1+C_2V_2)^2}{C_1+C_2}\right]`, '$V_f$\'yi yerine yaz. Bir $(C_1+C_2)$ çarpanı sadeleşir.'],
        [r`= \frac{C_1C_2V_1^2+C_1C_2V_2^2-2C_1C_2V_1V_2}{2(C_1+C_2)}`, 'Her şeyi $C_1+C_2$ paydasında topla ve çarpıp aç. $C_1^2V_1^2$ ve $C_2^2V_2^2$ terimleri birbirini götürür.'],
        [r`w_{\text{kayıp}} = \tfrac12\,\frac{C_1C_2}{C_1+C_2}\,(V_1-V_2)^2`, 'Pay, $C_1C_2$ çarpı bir tam karedir. + uç − uca bağlıysa $V_2$ yerine $-V_2$ yaz, parantez $(V_1+V_2)^2$ olur.'],
      ], title: 'Paylaşımda kaybolan enerji' },
      'Şöyle oku: kaybolan enerji, ikisinin seri sığasının gerilimlerin **farkına** kadar dolduğunda depolayacağı enerjidir. Hiçbir zaman negatif olmaz. Yalnızca gerilimler baştan eşitse sıfırdır.',
      'Formülde **direnç yok**. Tel neden yapılmış olursa olsun, son durumu yük korunumu belirler, enerji farkını da böylece belirlemiş olur. Bu enerji telde ısıya dönüşür. Kalın telde kısa süre büyük akım, ince telde uzun süre küçük akım geçer. Toplam ısı aynıdır.',
      { explore: { title: 'Teli değiştir, ısı aynı kalsın', text: '$C_1$ başta $V_1$ gerilimindedir. $C_2$ boştur. Direnç, telin yerine geçer. Isı, formül kullanılmadan, bütün eğri boyunca $i^2R$ toplanarak bulunur.', params: [{ k: 'R', label: 'Telin direnci', min: 200, max: 1000, step: 50, val: 500, unit: 'Ω' }, { k: 'V1', label: 'Başlangıçta $V_1$', min: 5, max: 20, step: 1, val: 12, unit: 'V' }, { k: 'C2', label: '$C_2$', min: 1, max: 9, step: 1, val: 3, unit: 'µF' }], live: false, alt: '6 mikrofaradlık C1, bir direnç üzerinden C2\'ye bağlı',
        circuit: p => `C1 C 0,0 0,4 6u flip v=" v_1"
R1 R 0,0 6,0 ${p.R} i="i" flip
C2 C 6,0 6,4 ${p.C2}u v="v_2 "
W 0,4 6,4`,
        read: p => { const q = { C1: 6, C2: p.C2, V1: p.V1, V2: 0, R: p.R }, { s, T } = shareRun(q); const i = s.i('R1'); let h = 0; for (let k = 1; k < i.length; k++) h += (i[k] ** 2 + i[k - 1] ** 2) / 2 * p.R * T / (i.length - 1); return [['Son gerilim', s.end.v('A'), 'V'], ['En büyük akım', p.V1 / p.R, 'A'], ['Telde oluşan ısı', h, 'J'], ['Formülden kayıp', .5 * 6 * p.C2 / (6 + p.C2) * p.V1 ** 2 * 1e-6, 'J']]; },
        plot: p => { const q = { C1: 6, C2: p.C2, V1: p.V1, V2: 0, R: p.R }, { s } = shareRun(q), a = s.v('A'), b = s.v('B'); const c = a.map((x, k) => (x - b[k]) / p.R * 1e3); return { x: [0, 10], y: [0, Math.max(20, p.V1 / p.R * 1e3) * 1.05], xl: 't (ms)', yl: 'V ve mA', alt: 'İki kondansatörün gerilimleri birleşiyor, akım sönüyor', series: [{ name: '$v_1$ (V)', pts: a.map((x, k) => [s.t[k] * 1e3, x]), c: 1 }, { name: '$v_2$ (V)', pts: b.map((x, k) => [s.t[k] * 1e3, x]), c: 4 }, { name: '$i$ (mA)', pts: c.map((x, k) => [s.t[k] * 1e3, x]), c: 2 }] }; },
        note: () => 'R\'yi kaydır: eğriler hızlanır ya da yavaşlar, ama son iki sayı yerinden oynamaz.' } },
      { trap: '$V_f$\'yi bulmak için enerji korunumunu kullanma. Yük korunur, depolanan enerji korunmaz.' },
      { h: 'Pilden doldurmak: yarısı kaybolur' },
      { derive: [
        [r`w_{\text{pil}} = Q\,V = C V^2`, 'Pil, $Q=CV$ yükünün tamamını kendi sabit geriliminin tamamı boyunca taşır.'],
        [r`w_{\text{depo}} = \tfrac12CV^2`, 'Kondansatörde üçgenin alanı kadarı kalır.'],
        [r`w_{\text{ısı}} = \tfrac12CV^2`, 'Öteki yarısı yol üzerindeki dirençte ısıya dönüşür. Bu da direncin değerinden bağımsızdır.'],
      ] },
      { h: 'Genel yöntem: ada denklemini yaz' },
      { example: 'başta boş olmayan bir seri çift', text: '$C_1 = 2$ µF, + ucu üstte olacak biçimde 10 V\'a kadar doldurulmuş. $C_2 = 3$ µF boş. İkisi seri bağlanıyor ve 20 V\'luk bir pile bağlanıyor. Son gerilimleri ve oluşan ısıyı bul.', fig2: 'V1 V 0,0 0,6 20 flip name=""\nS1 SW 0,0 5,0 state=open name="S"\nC1 C 5,0 5,3 2u v="v_1\u00a0"\nN 5,3 m r\nC2 C 5,3 5,6 3u v="v_2\u00a0"\nW 0,6 5,6', alt: '20 voltluk pil ve açık anahtar, sonra 2 mikrofaradlık C1, altında 3 mikrofaradlık C2, aralarında m adası', steps: [
        ['Adayı bul. m düğümüne $C_1$\'in alt levhası ile $C_2$\'nin üst levhası bağlıdır, başka hiçbir şey bağlı değildir.'],
        ['Anahtar kapanmadan önceki yükü: $C_1$\'in alt levhasında $-2\\times10 = -20$ µC, $C_2$\'nin üst levhasında 0 vardır.', r`Q_m = -20\ \mu\text{C}`],
        ['Sonraki yükü, bilinmeyen gerilimlerle yazılmış hali. Aynı olmak zorundadır.', r`-2v_1+3v_2 = -20`],
        ['Çevre boyunca KGY.', r`v_1+v_2 = 20`],
        ['Ada denkleminde $v_1 = 20-v_2$ yaz.', r`-40+2v_2+3v_2 = -20 \;\Rightarrow\; v_2 = 4\ \text{V},\quad v_1 = 16\ \text{V}`],
        ['$C_1$\'in üst levhasının yükü 20 µC\'dan $2\\times16 = 32$ µC\'a çıkar. Farkı pil sağladı.', r`w_{\text{pil}} = 12\ \mu\text{C}\times20\ \text{V} = 240\ \mu\text{J}`],
        ['Önce depolanan enerji: $\\frac12\\cdot2\\cdot10^2 = 100$ µJ. Sonra:', r`\tfrac12\cdot2\cdot16^2+\tfrac12\cdot3\cdot4^2 = 256+24 = 280\ \mu\text{J}`],
        ['Enerji hesabı: pilin yaptığı iş = depolanan enerjideki artış + ısı.', r`w_{\text{ısı}} = 240-(280-100) = 60\ \mu\text{J}`],
        ['Karşılaştır: düz bölücü formülü $v_1 = 12$ V ve $v_2 = 8$ V verirdi. Adada hapsolan yük sonucu değiştirdi.'],
      ] },
      { ask: { q: '9 V\'taki 4 µF\'lık bir kondansatör, + uç + uca gelecek biçimde 2 µF\'lık boş bir kondansatöre bağlanıyor. Ortak gerilim nedir?', ans: 6, unit: 'V', why: r`$Q = 36$ µC değişmez. $V_f = 36/(4+2) = 6$ V.` } },
      { ask: { q: 'Bu bağlantıda ne kadar enerji kayboldu?', ans: 54, unit: 'µJ', why: r`$\frac12\cdot\frac{4\cdot2}{6}\cdot9^2 = 54$ µJ. Kontrol: önce $\frac12\cdot4\cdot81 = 162$, sonra $\frac12\cdot6\cdot36 = 108$.` } },
    ] },
    { title: 'Levhaları birbirinden uzaklaştırmak', body: [
      'Bir kondansatörü doldur, sonra aralığı iki katına çıkar. $Q$, $V$ ve enerji nasıl değişir? Önce tek bir soru sor: **pil hâlâ bağlı mı?**',
      '- Pil ayrılmış: yük hapsolmuştur. **$Q$ sabittir.**\n- Pil bağlı: gerilimi pil sabit tutar. **$V$ sabittir.**',
      { iso: 'capacitor', ratio: '3/2', alt: 'Ray üzerinde iki metal levha. Aralığı değiştirmek için sürükle, araya dielektrik tabaka sok, pili bağla ya da ayır.', cap: 'Dene. Aralık küçükken pili bağla, pili ayır, levhayı çek. Gerilim yükselir. Aynısını pil bağlıyken yap: bu kez yük azalır. İkisinde de enerjiyi izle.' },
      { h: 'Pil ayrılmış' },
      'Aralık $d$\'den $2d$\'ye çıkıyor. Başlangıç değerlerine $Q$, $V$ ve $w_0 = \\frac12QV$ diyelim.',
      { derive: [
        [r`C' = \frac{\varepsilon_0A}{2d} = \frac C2`, 'İki kat aralık, yarı sığa.'],
        [r`Q' = Q,\qquad V' = \frac{Q}{C/2} = 2V`, 'Yükün gidecek yeri yok. $Q/(\\varepsilon_0A)$ alanı değişmez, yol ise iki kat uzar.'],
        [r`w' = \frac{Q^2}{2(C/2)} = 2w_0`, '$Q$ sabit olduğu için $Q$\'lu biçimi kullan. Enerji **iki katına çıktı**.'],
        [r`W_{\text{el}} = w'-w_0 = +w_0`, 'Levhalar birbirini çeker. Onları ayırmak için iş yapman gerekir ve bu işin gidebileceği başka yer yoktur.'],
      ] },
      'Bunu kuvvetle doğrulayabiliriz. Bir levha yalnızca **öteki** levhanın alanı içindedir, bu da toplam alanın yarısıdır. (Levha kendi kendini itmez.)',
      { derive: [
        [r`F = Q\cdot\frac{E}{2} = \frac{Q^2}{2\varepsilon_0A}`, 'Levhalar arasındaki kuvvet. $Q$ sabitken aralığa bağlı değildir.'],
        [r`W_{\text{el}} = F\,d = \frac{Q^2d}{2\varepsilon_0A} = \frac{Q^2}{2C} = w_0`, 'Kuvvet çarpı eklenen $d$ uzaklığı. Cevap aynı.'],
      ] },
      { h: 'Pil bağlı' },
      { derive: [
        [r`V' = V,\qquad Q' = \frac C2V = \frac Q2`, 'Gerilimi pil sabit tutar. Yükün yarısı levhalardan ayrılmak zorundadır.'],
        [r`w' = \tfrac12\cdot\frac C2\cdot V^2 = \tfrac12w_0`, '$V$ sabit olduğu için $V$\'li biçimi kullan. Çekime karşı iş yaptığın halde enerji **yarıya indi**.'],
        [r`W_{\text{pile giden}} = \frac Q2\,V = w_0`, '$Q/2$ yükü, pilin gerilimine karşı pile geri itildi. Bu enerjiyi pil aldı.'],
        [r`W_{\text{el}} = (w'-w_0)+W_{\text{pile giden}}`, 'Enerji hesabı: yaptığın iş kondansatöre ve pile gider. Yavaş çekiyoruz, bu yüzden akım çok küçüktür ve tellerdeki ısı ihmal edilir.'],
        [r`W_{\text{el}} = -\tfrac12w_0+w_0 = +\tfrac12w_0`, 'Yaptığın iş pozitiftir, çekime karşı çalıştığın için böyle olmalıdır. Pil, senin verdiğinin iki katını aldı: öteki yarısı alandan geldi.'],
      ] },
      { table: [['Aralık iki katına çıkınca', 'Pil ayrılmış', 'Pil bağlı'], ['Sığa', 'yarıya iner', 'yarıya iner'], ['Yük', 'aynı', 'yarıya iner'], ['Gerilim', 'iki katına çıkar', 'aynı'], ['Alan', 'aynı', 'yarıya iner'], ['Depolanan enerji', '$2w_0$', '$\\frac12w_0$'], ['Pil', 'işin içinde değil', '$w_0$ alır'], ['Elin yaptığı iş', '$+w_0$', '$+\\frac12w_0$']] },
      { h: 'Araya dielektrik sokmak' },
      'Aynı düşünce burada da geçerlidir. $C$, $\\kappa$ kat artar. Pil ayrılmışsa $Q$ sabittir, $V$ düşüp $V/\\kappa$ olur, $Q^2/2C$ enerjisi de $w_0/\\kappa$\'ya iner. Eksilen enerji tabaka üzerinde iş yapmıştır: alan tabakayı **içeri çeker**. Pil bağlıysa $V$ sabittir, $Q$ ve enerji $\\kappa$ kat artar, bedelini pil öder.',
      { trap: 'Enerji hesabında pili unutma. + ucundan $\\Delta Q$ yükü çıkarsa pil $V\\,\\Delta Q$ kadar enerji verir. Yük pile geri itilirse pil o kadar enerji alır.' },
      { ask: { q: 'Bir kondansatör dolduruluyor ve pilden ayrılıyor. κ = 5 olan bir tabaka, aralığı dolduracak biçimde araya itiliyor. Depolanan enerjiye ne olur?', options: ['5 katına çıkar', 'Aynı kalır', 'Beşte birine iner'], answer: 2, why: r`$Q$ sabittir ve $C$ beş katına çıkar, öyleyse $Q^2/2C$ beşte birine iner. Tabakayı alan içeri çekti.`, wrong: ['Pil hâlâ bağlı olsaydı ve $V$ sabit kalsaydı böyle olurdu.', 'Yük aynı kalır, ama gerilim düşer.'] } },
    ] },
  ],
  recall: [
    ['“Kondansatörün yükü” ne demektir?', 'Pozitif levhasındaki $+Q$ yükü. Öteki levhada $-Q$ vardır, toplam sıfırdır.'],
    ['Paralel levhaların sığası', r`$C = \kappa\varepsilon_0A/d$`],
    ['Dielektrik ne yapar, neden?', 'Uzayan molekülleri yüzeyde, alanı zayıflatan bir yük bırakır. Aynı yük için gerilim düşer, böylece $C$, κ kat artar.'],
    ['Kondansatörün akımı', r`$i = C\,\frac{dv}{dt}$, ok + işaretli uçtan girer.`],
    ['Kondansatörde hangi büyüklük sıçrayamaz, neden?', 'Gerilim. Sıçraması için sonsuz akım gerekirdi.'],
    ['Depolanan enerjinin üç biçimi', r`$\frac12QV = \frac12CV^2 = \frac{Q^2}{2C}$`],
    ['Paralel ve seri bağlı kondansatörler', 'Paralel: topla. Seri: terslerini topla. Dirençlerin tam tersi.'],
    ['Boş iki kondansatör seri bağlanıp $V$ gerilimine bağlanıyor. Hangisinin gerilimi daha büyük olur?', r`Küçük olanın: $V_1 = \frac{C_2}{C_1+C_2}V$.`],
    ['DC kalıcı durumda kondansatör neye denktir?', 'Açık devreye. Gerilimi, dirençli devrenin o boşluğun uçlarında oluşturduğu gerilimdir.'],
    ['DC kalıcı durumda kondansatöre seri bir direncin gerilimi nedir?', 'Sıfır, çünkü akım geçmez.'],
    ['Yüklü kondansatörler birleştirildiğinde ne korunur?', 'Her adanın yükü. Depolanan enerji korunmaz.'],
    ['+ uç + uca bağlandıktan sonraki ortak gerilim', r`$V_f = \frac{C_1V_1+C_2V_2}{C_1+C_2}$. + uç − uca bağlıysa $-C_2V_2$ kullan.`],
    ['Yük paylaşımında kaybolan enerji', r`$\frac12\frac{C_1C_2}{C_1+C_2}(V_1-V_2)^2$, telin direncinden bağımsız.`],
    ['Bir pil boş bir kondansatörü dolduruyor. Pilin enerjisi nereye gider?', 'Yarısı depolanır, yarısı ısıya dönüşür. Direncin değeri fark etmez.'],
    ['Levhalar uzaklaştırılıyor: ne sabittir?', 'Pil ayrılmışsa $Q$. Pil bağlıysa $V$.'],
    ['Aralıkta dielektrik tabaka: paralel mi, seri mi?', 'Sınır bir levhadan ötekine uzanıyorsa paralel. Sınır levhalara paralelse seri.'],
  ],
  formulas: [
    ['Sığa', r`Q = C\,V`, 'Q, + levhanın yüküdür.'],
    ['Paralel levhalar', r`C = \frac{\kappa\varepsilon_0A}{d}`, 'Aralık, levhaların boyutlarına göre çok küçük. ε₀ = 8.85×10⁻¹² F/m.'],
    ['Akım', r`i = C\,\frac{dv}{dt},\quad v = v(0)+\frac1C\int i\,dt`, 'Ok, + işaretli uçtan girer.'],
    ['Enerji', r`w=\tfrac12QV=\tfrac12CV^2=\frac{Q^2}{2C}`, 'Her zaman geçerli.'],
    ['Paralel', r`C = C_1+C_2+\dots`, 'İki düğümü de ortak.'],
    ['Seri', r`\frac1C=\frac1{C_1}+\frac1{C_2}+\dots`, 'Başta boş.'],
    ['Kapasitif gerilim bölücü', r`V_1 = \frac{C_2}{C_1+C_2}\,V`, 'Seri iki kondansatör, başta boş.'],
    ['Üst üste tabakalar', r`C=\frac{\varepsilon_0A}{d_1+d_2/\kappa}`, 'Sınır levhalara paralel. Metal levha: d₂/κ → 0.'],
    ['Yük paylaşımı', r`V_f=\frac{C_1V_1\pm C_2V_2}{C_1+C_2}`, 'Artı işareti: + uç + uca bağlı. Eksi işareti: + uç − uca bağlı.'],
    ['Kaybolan enerji', r`w=\tfrac12\,\frac{C_1C_2}{C_1+C_2}\,(V_1\mp V_2)^2`, 'Telin direnci ne olursa olsun.'],
    ['Levhalar arasındaki kuvvet', r`F=\frac{Q^2}{2\varepsilon_0A}`, 'Hava aralığı. Çekme kuvveti.'],
  ],
  problems: [
    { level: 1, title: 'Mikalı kondansatör', text: '10 cm\'ye 10 cm boyutlarında iki kare levhanın arasında, κ = 6 olan 0.5 mm kalınlığında bir mika tabaka var. Kondansatör 50 V\'a bağlı. ε₀ = 8.85 × 10⁻¹² F/m al.',
      ask: [{ q: 'Sığa nedir?', ans: 1.062, unit: 'nF' }, { q: 'Pozitif levhanın yükü nedir?', ans: 53.1, unit: 'nC' }, { q: 'Mikanın içindeki elektrik alan nedir?', ans: 100, unit: 'kV/m' }],
      hints: ['10 cm × 10 cm, 0.01 m² eder. Kalınlığı da metreye çevir.', 'Levhalar arasındaki alan düzgündür, öyleyse $V = Ed$.'],
      steps: [['Metreye çevir.', r`A = 0.1\times0.1 = 10^{-2}\ \text{m}^2,\qquad d = 0.5\times10^{-3}\ \text{m}`], ['Dielektrikli levha formülünü kullan.', r`C = \frac{6\times8.85\times10^{-12}\times10^{-2}}{0.5\times10^{-3}} = 1.062\times10^{-9}\ \text{F}`], ['Yük.', r`Q = CV = 1.062\ \text{nF}\times50\ \text{V} = 53.1\ \text{nC}`], ['Gerilim, aralık boyunca eşit dağılır.', r`E = \frac Vd = \frac{50}{0.5\times10^{-3}} = 10^5\ \text{V/m} = 100\ \text{kV/m}`]],
      check_note: 'Mika olmasaydı sığa 177 pF olurdu. Bunun altı katı 1062 pF eder.',
      check: () => { const e = 8.85e-12, A = .01, d = 5e-4, V = 50; const E = V / d, sig = 6 * e * E, Q = sig * A; return [Q / V * 1e9, Q * 1e9, E / 1e3]; } },
    { level: 1, title: 'Gerilim grafiğini okumak', text: 'Grafik, 20 µF\'lık bir kondansatörün gerilimini gösteriyor.',
      plot: { x: [0, 12], y: [-6, 12], xl: 't (ms)', yl: 'v (V)', height: 270, alt: 'Gerilim 2 ms\'de 0\'dan 10 volta çıkıyor, 5 ms\'ye kadar 10 voltta kalıyor, 10 ms\'de eksi 5 volta iniyor', series: [{ pts: [[0, 0], [2, 10], [5, 10], [10, -5], [12, -5]] }] },
      ask: [{ q: '$t = 1$ ms anında akım nedir?', ans: 100, unit: 'mA' }, { q: '$t = 4$ ms anında akım nedir?', ans: 0, unit: 'mA' }, { q: '$t = 7$ ms anında akım nedir? İşaretini de yaz.', ans: -60, unit: 'mA' }],
      hints: ['Akım, eğimin $C$ katıdır. Yüksekliği değil, eğimi oku.', 'µF × V ÷ ms, mA verir.'],
      steps: [['0 ile 2 ms arasında gerilim 2 ms\'de 10 V artıyor.', r`i = 20\times\frac{10}{2} = 100\ \text{mA}`], ['4 ms\'de grafik yatay. Kondansatör 10 V\'a dolmuş, ama hiçbir şey değişmiyor.', r`i = 0`], ['5 ile 10 ms arasında gerilim 10 V\'tan −5 V\'a gidiyor, yani 5 ms\'de −15 V değişiyor.', r`i = 20\times\frac{-15}{5} = -60\ \text{mA}`]],
      check_note: 'Yük dengesi: 2 ms boyunca +100 mA, 200 µC getirir. 5 ms boyunca −60 mA, 300 µC götürür. Son yük −100 µC\'dur ve −100 µC / 20 µF = −5 V.',
      check: ({ sim }) => { const v = t => { t *= 1e3; return t < 2 ? 5 * t : t < 5 ? 10 : t < 10 ? 10 - 3 * (t - 5) : -5; }; const s = sim('V1 V 0,0 0,4 1\nC1 C 4,0 4,4 20u\nW 0,0 4,0\nW 0,4 4,4\nGND 0,4', { V1: { val: v } }).tran({ T: 12e-3, n: 1200, events: [2e-3, 5e-3, 10e-3] }); const c = t => -s.iAt(t, 'V1') * 1e3; return [c(1e-3), Math.round(c(4e-3) * 1e6) / 1e6, c(7e-3)]; } },
    { level: 1, title: 'Bir pilde üç kondansatör', text: '18 V\'luk pil bağlanmadan önce bütün kondansatörler boştu.',
      fig: 'V1 V 0,0 0,6 18 flip name=""\nW 0,0 4,0\nC1 C 4,0 4,3 3u v="V_1\u00a0"\nC2 C 4,3 4,6 4u\nW 4,3 8,3\nC3 C 8,3 8,6 2u\nW 0,6 8,6\nGND 0,6\nN 4,3 A tl show=""', alt: '18 voltluk pil, 3 mikrofaradlık C1, 4 mikrofaradlık C2 ile 2 mikrofaradlık C3\'ün paralel bağlantısına seri',
      ask: [{ q: 'Pil ne kadar yük verir?', ans: 36, unit: 'µC' }, { q: '$V_1$ nedir?', ans: 12, unit: 'V' }, { q: '$C_2$\'de ne kadar enerji depolanır?', ans: 72, unit: 'µJ' }],
      hints: ['Hangi iki kondansatörün iki düğümü de ortak?', 'Tek kondansatöre indirdikten sonra yükü bul, sonra adım adım geri git.'],
      steps: [['$C_2$ ile $C_3$ paraleldir.', r`C_{23} = 4+2 = 6\ \mu\text{F}`, 'V1 V 0,0 0,6 18 flip name=""\nW 0,0 5,0\nC1 C 5,0 5,3 3u\nC23 C 5,3 5,6 6u name="C_{23}"\nW 0,6 5,6', 'Pil, seri bağlı 3 ve 6 mikrofarad'], ['Sonra $C_1$ ile seri.', r`C = \frac{3\times6}{3+6} = 2\ \mu\text{F}`], ['Pilden gelen yük.', r`Q = 2\times18 = 36\ \mu\text{C}`], ['Bu yükün tamamı $C_1$\'dedir.', r`V_1 = \frac{36}{3} = 12\ \text{V}`], ['Gerilimin geri kalanı $C_2$ ve $C_3$\'ün üzerindedir.', r`V_2 = 18-12 = 6\ \text{V},\qquad w_2 = \tfrac12\times4\times6^2 = 72\ \mu\text{J}`]],
      check_note: 'Alttaki çiftin yükleri 24 µC ve 12 µC, toplamları 36 µC\'dur.',
      check: ({ sim }) => { const s = sim(asR('V1 V 0,0 0,6 18\nW 0,0 4,0\nC1 C 4,0 4,3 3u\nC2 C 4,3 4,6 4u\nW 4,3 8,3\nC3 C 8,3 8,6 2u\nW 0,6 8,6\nGND 0,6')).dc(), v2 = s.vd('C2'); return [s.i('C1'), s.vd('C1'), .5 * 4 * v2 * v2]; } },
    { level: 2, title: 'Düz bağla, ters bağla', text: '6 µF\'lık bir kondansatör 20 V\'a, 4 µF\'lık bir kondansatör 10 V\'a dolduruluyor. İkisi de pillerinden ayrılıyor. A deneyinde + uç + uca, − uç − uca bağlanıyor. B deneyinde (yine aynı gerilimlerle başlayarak) + uç − uca, − uç + uca bağlanıyor.',
      fig: 'C1 C 0,0 0,4 6u flip v="\u00a020 V"\nSa SW 0,0 6,0 state=open name="S"\nC2 C 6,0 6,4 4u v="10 V\u00a0"\nW 0,4 6,4', alt: 'A deneyi: 20 voltta 6 mikrofarad ve 10 voltta 4 mikrofarad, ikisinin de artısı üstte, arada açık bir anahtar',
      ask: [{ q: 'A deneyi: son gerilim nedir?', ans: 16, unit: 'V' }, { q: 'B deneyi: son gerilimin büyüklüğü nedir?', ans: 8, unit: 'V' }, { q: 'A deneyi: ne kadar enerji kaybolur?', ans: 120, unit: 'µJ' }, { q: 'B deneyi: ne kadar enerji kaybolur?', ans: 1080, unit: 'µJ' }],
      hints: ['Birbirine bağlanan iki levhanın yüklerini işaretleriyle topla.', 'Kaybolan enerji, açık anahtarın uçları arasındaki gerilim farkına bağlıdır.'],
      steps: [['A deneyi. Birleşen üst levhaların yükü.', r`Q = 6\times20+4\times10 = 160\ \mu\text{C}`], ['Bu yük, ortak bir gerilimle iki kondansatöre dağılır.', r`V_f = \frac{160}{6+4} = 16\ \text{V}`], ['B deneyi. 4 µF\'lık kondansatörün üst levhası bu kez negatiftir.', r`Q = 120-40 = 80\ \mu\text{C},\qquad V_f = \frac{80}{10} = 8\ \text{V}`], ['Kaybolan enerji: seri sığa çarpı gerilim farkının karesinin yarısı. Seri sığa $\\frac{6\\cdot4}{10} = 2.4$ µF\'dır. A\'da fark 10 V\'tur.', r`w_A = \tfrac12\times2.4\times10^2 = 120\ \mu\text{J}`], ['B\'de açık anahtarın uçları arasında $20+10 = 30$ V vardır.', r`w_B = \tfrac12\times2.4\times30^2 = 1080\ \mu\text{J}`]],
      check_note: 'Önce: 1200 + 200 = 1400 µJ. A\'dan sonra: ½·10·16² = 1280 µJ. B\'den sonra: ½·10·8² = 320 µJ. Farklar 120 ve 1080 µJ\'dür.',
      check: ({ sim }) => { const go = b => { const s = sim(share({ C1: 6, V1: 20, C2: 4, V2: b, R: 100 })).tran({ T: 5e-3, n: 2000, ic: true }), v = s.end.v('A'); return [v, 1400 - (.5 * 6 * v * v + .5 * 4 * s.end.v('B') ** 2)]; }, A = go(10), B = go(-10); return [A[0], B[0], A[1], B[1]]; } },
    { level: 2, title: 'İki bölücü arasında bir kondansatör', text: 'Devre uzun süredir bağlı.',
      fig: 'V1 V 0,0 0,6 24 flip name=""\nW 0,0 10,0\nR1 R 4,0 4,3 2k flip\nR2 R 4,3 4,6 4k flip\nC1 C 4,3 10,3 5u v="v_C"\nR3 R 10,0 10,3 6k\nR4 R 10,3 10,6 2k\nW 0,6 10,6\nGND 0,6\nN 4,3 a l\nN 10,3 b r', alt: '24 voltluk kaynak iki gerilim bölücüyü besliyor: solda 2 k üstte 4 k altta, sağda 6 k üstte 2 k altta. 5 mikrofaradlık bir kondansatör orta noktaları a ve b\'yi birleştiriyor.',
      ask: [{ q: 'Kaynak ne kadar akım verir?', ans: 7, unit: 'mA' }, { q: '+ ucu a\'da olmak üzere $v_C$ nedir?', ans: 10, unit: 'V' }, { q: 'Kondansatörde ne kadar enerji depolanır?', ans: 250, unit: 'µJ' }],
      hints: ['DC kalıcı durumda kondansatör bir boşluktur. Geriye ne kalır?', 'a\'nın ve b\'nin gerilimini ayrı ayrı bul.'],
      steps: [['Kondansatörü çıkar. Geriye 24 V\'a yan yana bağlı iki ayrı bölücü kalır.', '', 'V1 V 0,0 0,6 24 flip name=""\nW 0,0 10,0\nR1 R 4,0 4,3 2k flip\nR2 R 4,3 4,6 4k flip\nCo OPEN 4,3 10,3 v="v_C"\nR3 R 10,0 10,3 6k\nR4 R 10,3 10,6 2k\nW 0,6 10,6\nGND 0,6', 'Aynı devre, orta noktalar arasında boşluk var'], ['İki kolun akımları ve toplamları.', r`i = \frac{24}{2+4}+\frac{24}{6+2} = 4+3 = 7\ \text{mA}`], ['Düğüm gerilimleri alt dirençlerden bulunur.', r`v_a = 4\times4 = 16\ \text{V},\qquad v_b = 3\times2 = 6\ \text{V}`], ['Boşluğun uçlarında bunların farkı vardır.', r`v_C = 16-6 = 10\ \text{V}`], ['Enerji.', r`w = \tfrac12\times5\times10^2 = 250\ \mu\text{J}`]],
      check: ({ sim }) => { const s = sim().tran({ T: 1, n: 50 }).end, v = s.v('a', 'b'); return [-s.i('V1') * 1e3, v, .5 * 5 * v * v]; } },
    { level: 2, title: 'Aralığı doldurmayan bir tabaka', text: 'Aralığı 4 mm olan havalı bir kondansatörün sığası 60 pF\'dır. 100 V\'a dolduruluyor, sonra pil ayrılıyor. 2 mm kalınlığında, κ = 4 olan ve levhalarla aynı büyüklükte bir tabaka levhaların arasına sokuluyor. Daha sonra tabaka çıkarılıyor, yerine aynı boyutta ve kalınlıkta bir metal levha konuyor.',
      ask: [{ q: 'Dielektrik tabaka içerideyken sığa nedir?', ans: 96, unit: 'pF' }, { q: 'O zaman gerilim nedir?', ans: 62.5, unit: 'V' }, { q: 'Metal levha içerideyken gerilim nedir?', ans: 50, unit: 'V' }],
      hints: ['Tabakanın sınırı levhalara paralel. Bu hangi bağlantıdır?', '$t$ kalınlığındaki bir tabaka $t/\\kappa$ kadar hava yerine geçer. Yük hapsolmuştur.'],
      steps: [['Tabakayı levhalardan birine yasla. Konumu fark etmez. 2 mm hava ile 2 mm dielektrik seridir.', r`d_{\text{eş}} = 2+\frac24 = 2.5\ \text{mm hava}`], ['Sığa, aralıkla ters orantılıdır.', r`C = 60\times\frac{4}{2.5} = 96\ \text{pF}`], ['Pil yok, öyleyse yük değişmez.', r`Q = 60\times100 = 6000\ \text{pC},\qquad V = \frac{6000}{96} = 62.5\ \text{V}`], ['Metal: içinde alan yok, bu yüzden kalınlığı düşer. Geriye yalnızca 2 mm hava kalır.', r`C = 60\times\frac42 = 120\ \text{pF},\qquad V = \frac{6000}{120} = 50\ \text{V}`]],
      check_note: 'Alanlarla: baştaki alan 100 V / 4 mm = 25 V/mm\'dir ve $Q$ sabit olduğundan havada aynı kalır. Hava kısmı: 2 mm × 25 = 50 V. Tabaka: 2 mm × 25/4 = 12.5 V. Toplam 62.5 V.',
      check: () => { const E = 100 / 4, v = 2 * E + 2 * E / 4; return [6000 / v, v, 2 * E]; } },
    { level: 3, title: 'Kova kova taşımak', text: '$C_1 = 4$ µF, 30 V\'luk pille dolduruluyor (anahtar yukarıda). Sonra anahtar aşağı alınıyor ve $C_1$, başta boş olan seri çifte bağlanıyor: $C_2 = 3$ µF, $C_3 = 6$ µF. Her şey yerine oturunca anahtar yeniden yukarı, sonra yeniden aşağı alınıyor ve bu böyle sürüyor.',
      fig: 'C1 C 0,1 0,6 4u flip\nS1 SPDT 0,1 state=a dir=r show="S"\nW 2,0 9,0\nV1 V 9,0 9,6 30\nW 2,2 5,2\nC2 C 5,2 5,4 3u\nC3 C 5,4 5,6 6u\nW 0,6 9,6\nGND 0,6', alt: 'Solda C1, üst ucunda iki konumlu bir anahtar. Üst kontak sağdaki 30 voltluk pile, alt kontak seri bağlı C2 ve C3\'e gidiyor.',
      ask: [{ q: 'Anahtar bir kez aşağı alındıktan sonra $C_2$\'nin gerilimi nedir?', ans: 13.33, unit: 'V' }, { q: 'Bu ilk paylaşımda ne kadar enerji kaybolur?', ans: 600, unit: 'µJ' }, { q: 'Anahtar üçüncü kez aşağı alındıktan sonra seri çiftin gerilimi nedir?', ans: 28.89, unit: 'V' }],
      hints: ['Önce $C_2$ ile $C_3$\'ün yerine tek bir kondansatör koy.', 'Sonraki turlarda çiftte zaten yük vardır. Yük paylaşımı formülünü iki gerilimle birlikte kullan.', 'Her turdan sonra 30 V\'a ne kadar kaldığına bak.'],
      steps: [
        ['Çift seridir ve başta boştur.', r`C_{23} = \frac{3\times6}{9} = 2\ \mu\text{F}`],
        ['$C_1$, $4\\times30 = 120$ µC getirir. Bu yükü 4 µF ile 2 µF paylaşır.', r`V_f = \frac{120}{4+2} = 20\ \text{V}`],
        ['Çiftin yükü $2\\times20 = 40$ µC\'dur. Seri bağlı oldukları için her kondansatörde bu yükün aynısı vardır.', r`V_{C2} = \frac{40}{3} = 13.33\ \text{V}`],
        ['İlk paylaşımda kaybolan enerji.', r`w = \tfrac12\cdot\frac{4\cdot2}{4+2}\cdot30^2 = 600\ \mu\text{J}`],
        ['Sonraki tur: $C_1$ yine 30 V\'ta, çift ise $V_n$\'de. Yeniden paylaştır.', r`V_{n+1} = \frac{120+2V_n}{6} = 20+\frac{V_n}{3}`],
        ['İkinci kez aşağıda.', r`V_2 = 20+\frac{20}{3} = 26.67\ \text{V}`],
        ['Üçüncü kez aşağıda.', r`V_3 = 20+\frac{26.67}{3} = 28.89\ \text{V}`],
        ['Kalıp şu: 30 V\'a kalan fark her seferinde üçte birine iner: 30, 10, 3.33, 1.11. Eşit adımlarda eşit oranlar. 6. derste aynı kalıbı zaman içinde göreceksin.'],
      ],
      check_note: r`$V_n = 30\,(1-(1/3)^n)$ formülü 20, 26.67 ve 28.89 V verir.`,
      check: ({ sim }) => { const f = 'C1 C 0,1 0,6 4u\nS1 SPDT 0,1 state=a at=0.1,0.2,0.3,0.4,0.5 dir=r\nRa R 2,0 6,0 10\nV1 V 6,0 6,6 30\nRb R 2,2 5,2 10\nC2 C 5,2 5,4 3u\nC3 C 5,4 5,6 6u\nW 0,6 6,6\nGND 0,6\nN 5,2 T\nN 5,4 M'; const s = sim(f).tran({ T: .6, n: 6000 }); const a = .19, vt = s.vAt(a, 'T'), v2 = s.vAt(a, 'T', 'M'), w = .5 * 4 * 900 - .5 * 4 * vt * vt - .5 * 3 * v2 * v2 - .5 * 6 * (vt - v2) ** 2; return [v2, w, s.vAt(.59, 'T')]; } },
    { level: 3, title: 'Merdivenden inen gerilim', text: 'Merdiven sonsuza kadar sürüyor. Üstteki her kondansatör 4 µF, aşağı inen her kondansatör 2 µF. a ile b arasına 12 V\'luk bir pil bağlanmadan önce hepsi boştu.',
      fig: 'P 0,0 a l\nP 0,3 b l\nCa C 0,0 3,0 4u name=""\nCb C 3,0 3,3 2u name=""\nCc C 3,0 6,0 4u name=""\nCd C 6,0 6,3 2u name=""\nCe C 6,0 9,0 4u name=""\nCf C 9,0 9,3 2u name=""\nW 9,0 10,0\nW 0,3 10,3\nT 12.9,1.5 "ve böyle gider"', alt: 'Üstte 4 mikrofaradlık, alt tele inen kollarda 2 mikrofaradlık kondansatörlerden sonsuz merdiven',
      ask: [{ q: 'a ile b arasındaki sığa nedir?', ans: 2, unit: 'µF' }, { q: 'İlk 2 µF\'lık kondansatörün gerilimi nedir?', ans: 6, unit: 'V' }, { q: 'Üçüncü 2 µF\'lık kondansatörün yükü nedir?', ans: 3, unit: 'µC' }],
      hints: ['İlk iki kondansatörü çıkar. Geri kalan neye benziyor?', 'Geri kalanı tek kondansatöre indirince ilk bölüm bir kapasitif gerilim bölücü olur.', 'Her bölüm, girişindeki gerilimi aynı oranda böler.'],
      steps: [
        ['Cevaba $x$ de. İlk bölümü çıkarınca merdiven aynı görünür, öyleyse geri kalanı da $x$\'tir.', '', 'P 0,0 a l\nP 0,3 b l\nCa C 0,0 4,0 4u name=""\nCb C 4,0 4,3 2u name=""\nW 4,0 7,0\nCx C 7,0 7,3 x name=""\nW 0,3 7,3', '4 mikrofarad, x\'e paralel 2 mikrofarada seri'],
        ['$2+x$ paralelden gelir, sonra 4 ile seridir.', r`x = \frac{4\,(2+x)}{4+2+x}`],
        ['Çarpıp aç, terimleri topla.', r`6x+x^2 = 8+4x \;\Rightarrow\; x^2+2x = 8`],
        ['Çöz, pozitif kökü al.', r`x = -1+\sqrt{1+8} = 2\ \mu\text{F}`],
        ['Bölücü: 4 µF, $2+2 = 4$ µF ile seri. Gerilim yarıya iner.', r`v_1 = 12\times\frac{4}{4+4} = 6\ \text{V}`],
        ['Sonraki bölüm 6 V ve aynı sonsuz merdiveni görür. Gerilim yine yarıya iner ve bu böyle sürer.', r`v_2 = 3\ \text{V},\qquad v_3 = 1.5\ \text{V}`],
        ['Üçüncü 2 µF\'lık kondansatörün yükü.', r`Q = 2\times1.5 = 3\ \mu\text{C}`],
      ],
      check_note: 'Pilden gelen toplam yük 2 × 12 = 24 µC\'dur. Aşağı inen kondansatörlerde 12 + 6 + 3 + 1.5 + … = 24 µC vardır.',
      check: ({ sim }) => { let f = 'V1 V 0,0 0,3 12\nGND 0,3\n'; const N = 24; for (let k = 0; k < N; k++) f += `A${k} R ${3 * k},0 ${3 * k + 3},0 0.25
B${k} R ${3 * k + 3},0 ${3 * k + 3},3 0.5
`; f += `W 0,3 ${3 * N},3`; const s = sim(f).dc(); return [-s.i('V1') / 12, s.vd('B0'), s.i('B2')]; } },
    { level: 4, title: 'Üç levha ve bir tel', text: r`Havada duran üç eş ve paralel metal levha var: U (üst), M (orta) ve L (alt). U ile L arası 6 mm'dir. M tam ortalarındadır. Bu levhalardan ikisi, aralarında 1 mm varken 60 pF'lık bir sığa oluştururdu. Levhaları ince ve aralıklara göre çok büyük kabul et. U ile L, üzerinde kapalı bir S anahtarı bulunan bir telle birbirine bağlı. M, U ve L'den 120 V yüksekte olacak kadar yükleniyor, sonra tamamen yalıtılıyor ve hep öyle kalıyor. U ile L birlikte bunun zıt işaretli yükünü taşıyor.

Şimdi bir kişi yavaşça dört şey yapıyor:

1. M'yi, U'ya 1 mm kalana kadar yukarı taşıyor
2. S'yi açıyor
3. M'yi ortaya geri taşıyor
4. S'yi yeniden kapatıyor`,
      fig: 'P 0,3 M l\nW 0,3 4,3\nC1 C 4,3 4,0 C_{MU} name=""\nC2 C 4,3 4,6 C_{ML} name=""\nW 4,0 9,0\nW 4,6 9,6\nS1 SW 9,0 9,6 state=closed name="S"\nN 4,0 U t\nN 4,6 L b\nN 4,3 "" l', alt: 'Eşdeğer devre: M düğümü bir kondansatörle U\'ya, başka bir kondansatörle L\'ye bağlı. U ile L, kapalı S anahtarıyla birbirine bağlı.',
      ask: [{ q: '1. adımda telden ne kadar yük geçer?', ans: 1.6, unit: 'nC' }, { q: '1. adımdan sonra M ile U arasındaki gerilim nedir?', ans: 66.67, unit: 'V' }, { q: '3. adımdan sonra açık anahtarın uçları arasındaki gerilimin büyüklüğü nedir?', ans: 160, unit: 'V' }, { q: 'Kişi 3. adımda ne kadar iş yapar?', ans: 256, unit: 'nJ' }, { q: '4. adımda ne kadar ısı oluşur?', ans: 128, unit: 'nJ' }],
      hints: ['M, baştan sona bir adadır. S kapalıyken iki kondansatör paraleldir.', '$C$, 1/aralık ile orantılıdır. M\'nin her konumu için iki sığayı da yaz.', 'S açılınca U\'nun ve L\'nin yükleri ayrı ayrı hapsolur. 3. adımda her kondansatör kendi yükünü korur.', '4. adımı hesaplamadan önce sistemin hangi duruma varacağını düşün.'],
      steps: [
        ['M\'nin üst yüzü ile U levhası bir kondansatör, M\'nin alt yüzü ile L levhası başka bir kondansatör oluşturur. Aralık milimetre cinsinden yazılırsa pF olarak $C = 60/\\text{aralık}$ olur. M ortadayken iki aralık da 3 mm\'dir.', r`C_{MU} = C_{ML} = \frac{60}{3} = 20\ \text{pF}`],
        ['S kapalıyken iki kondansatör de M ile aynı düğüm arasındadır. Paraleldirler, M\'nin yükü buradan bulunur.', r`Q_M = (20+20)\ \text{pF}\times120\ \text{V} = 4800\ \text{pC} = 4.8\ \text{nC}`],
        ['**1. adım.** Aralıklar 1 mm ve 5 mm olur.', r`C_{MU} = 60\ \text{pF},\qquad C_{ML} = \frac{60}{5} = 12\ \text{pF}`],
        ['$Q_M$ hapsolmuştur ve S hâlâ kapalıdır. Yani iki kondansatör hâlâ paraleldir.', r`V = \frac{4800}{60+12} = 66.67\ \text{V}`],
        ['M\'nin iki yüzündeki yükler. U ve L bunların zıt işaretlilerini taşır.', r`q_U = 60\times66.67 = 4.0\ \text{nC},\qquad q_L = 12\times66.67 = 0.8\ \text{nC}`],
        ['Başta her yanda 2.4 nC vardı. U levhasındaki değişim telden gelmek zorundaydı.', r`\Delta q = 4.0-2.4 = 1.6\ \text{nC}`],
        ['Bu andaki depolanan enerji.', r`w_1 = \tfrac12\times4.8\ \text{nC}\times66.67\ \text{V} = 160\ \text{nJ}`],
        ['**2. adım.** S\'yi açmak hiçbir gerilimi ve hiçbir yükü değiştirmez. Ama bundan sonra U\'daki 4.0 nC ile L\'deki 0.8 nC ayrı ayrı hapsolmuştur.'],
        ['**3. adım.** İki sığa da 20 pF\'a döner, yükler korunur.', r`V_{MU} = \frac{4000}{20} = 200\ \text{V},\qquad V_{ML} = \frac{800}{20} = 40\ \text{V}`],
        ['M, U\'dan 200 V, L\'den 40 V yüksektir. Anahtar U ile L arasındadır.', r`|V_{UL}| = 200-40 = 160\ \text{V}`],
        ['Şimdi depolanan enerji.', r`w_3 = \tfrac12\times4.0\times200+\tfrac12\times0.8\times40 = 400+16 = 416\ \text{nJ}`],
        ['Pil yok, akım da yok. Öyleyse artışın tamamını kişi sağladı.', r`W = 416-160 = 256\ \text{nJ}`],
        ['**4. adım.** S kapanınca her şey baştaki gibi olur: M ortada, $Q_M$ aynı, S kapalı. Öyleyse enerji de baştaki enerjidir.', r`w_4 = w_0 = \tfrac12\times4.8\times120 = 288\ \text{nJ}`],
        ['Fark, telde ısıya dönüştü.', r`w_{\text{ısı}} = 416-288 = 128\ \text{nJ}`],
      ],
      check_note: 'Birbirinden bağımsız iki kontrol. S üzerinden yük paylaşımı: 10 pF\'lık seri sığa, 160 V\'ta ½·10·160² = 128 000 pJ = 128 nJ verir. Tüm çevrim: 1. adımda alan, kişi üzerinde 288 − 160 = 128 nJ iş yaptı, 3. adımda kişi 256 nJ iş yaptı. Net giren enerji 128 nJ\'dür. Bu da ısıya eşittir, çünkü son durum başlangıç durumudur.',
      check: () => { /* work from the force on M, integrated over the path: F = (qU^2 - qL^2)/(2 eps0 A), with eps0 A = 60 pF mm */
        const K = 60, Q = 4800, sh = g => { const a = K / g, b = K / (6 - g); return [Q * a / (a + b), Q * b / (a + b)]; };
        const [u0] = sh(3), [u1, l1] = sh(1), V1 = u1 * 1 / K, n = 4000; let W1 = 0; for (let k = 0; k < n; k++) { const g = 3 - 2 * (k + .5) / n, [u, l] = sh(g); W1 += (u * u - l * l) / (2 * K) * 2 / n; }
        const W3 = (u1 * u1 - l1 * l1) / (2 * K) * 2; const vs = u1 * 3 / K - l1 * 3 / K; return [(u1 - u0) / 1e3, V1, vs, W3 / 1e3, (W3 - W1) / 1e3]; } },
  ],
});
})();
