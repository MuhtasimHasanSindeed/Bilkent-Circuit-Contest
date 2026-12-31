/* Generated from ../t1.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
const E = Math.exp;
/* hand-drawn figure of a coil and its field, same classes as the schematics */
const pic = (w, h, alt, cap, body) => ({ html: `<figure class="fig"><div class="figbox"><svg class="schem" viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.15)}px" role="img" aria-label="${alt}">${body}</svg></div><figcaption>${BCC.inline(cap)}</figcaption></figure>` });
const tx = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const coilPic = () => {
  let s = '';
  /* field lines: three straight ones inside, closing outside */
  [[-14, 58], [14, 58]].forEach(([d, o]) => { const y = 100 + d, k = d < 0 ? -1 : 1; s += `<path d="M96 ${y}H264C330 ${y} 330 ${y + k * o} 180 ${y + k * o}C30 ${y + k * o} 30 ${y} 96 ${y}" style="stroke:var(--c1,#2a6fbb);stroke-width:1.6;fill:none;stroke-dasharray:6 4"/><path class="iarr" transform="translate(186 ${y})" d="M6 0L-5-5V5z" style="fill:var(--c1,#2a6fbb)"/>`; });
  for (let k = 0; k < 7; k++) { const x = 108 + k * 24; s += `<path class="s b" d="M${x} 72C${x + 12} 72 ${x + 12} 128 ${x + (k < 6 ? 24 : 12)} 128"/>`; if (k < 6) s += `<path class="s" d="M${x + 24} 128C${x + 14} 128 ${x + 14} 72 ${x + 24} 72" style="opacity:.35"/>`; }
  s += '<path class="s" d="M108 72H60V186H130M264 128V186H230"/><path class="iarr" transform="translate(60 130) rotate(-90)" d="M6 0L-5-5V5z"/>' + tx(46, 135, 'i', 'ilab') + tx(180, 191, 'devreye', 'note') + tx(180, 14, 'alan çizgileri, her sarımdan geçen akı Φ', 'note');
  return s;
};
const wave = (p) => { const a = p.up, b = a + 4, c = b + p.dn; return { a, b, c }; };
/* explore: opening a switch, a true transient run */
const openNet = p => `V1 V 0,0 0,6 ${p.V}
S1 SW 0,0 3,0 state=closed at=0
R1 R 5,0 5,3 ${p.R}
L1 L 5,3 5,6 0.1
W 3,0 9,0
R2 R 9,0 9,6 ${p.Rp}
W 0,6 9,6
GND 0,6
N 3,0 A`;
/* explore: driven network */
const net = (p, sw) => `V1 V 0,0 0,4 ${p.V} flip name=""
S1 SW 0,0 3,0 ${sw} name="S"
R1 R 3,0 7,0 ${p.R1}
R2 R 7,0 7,4 ${p.R2}
R3 R 7,0 12,0 ${p.R3}
L1 L 12,0 12,4 80m
W 0,4 12,4
GND 0,4
N 7,0 A`;
const netRun = p => { const Rt = p.R3 + p.R1 * p.R2 / (p.R1 + p.R2); return { Rt, s: BCC.sim(net(p, 'state=open at=0')).tran({ T: 0.06, n: 600 }) }; };
/* time at which a sampled waveform crosses a level */
const cross = (t, v, y) => { const k = v.findIndex((x, j) => j && (v[j - 1] - y) * (x - y) <= 0); return t[k - 1] + (t[k] - t[k - 1]) * (y - v[k - 1]) / (v[k] - v[k - 1]); };
const tauOf = (t, v) => cross(t, v, v[v.length - 1] + (v[0] - v[v.length - 1]) / Math.E);

BCC.lesson({
  id: 't1',
  intro: 'İndüktör, tel sarılarak yapılmış bir bobindir. Kondansatör gerilime nasıl davranıyorsa indüktör de akıma öyle davranır: akımın ancak yavaş yavaş değişmesine izin verir ve akım aktığı sürece enerji depolar. Bu derste indüktörün yasasını türetecek, bir anahtar konum değiştirdiğinde ne yaptığını öğrenecek ve dirençler, DC kaynaklar ve tek bir bobin içeren her devreyi çözeceksin.',
  goals: [
    'Değişen bir akımın bobinde neden gerilim oluşturduğunu kendi sözlerinle açıklamak',
    '$v = L\\,\\frac{di}{dt}$ yasasını iki yönde de kullanmak: eğim ve alan',
    '$\\tfrac12Li^2$ enerjisini türetmek ve kullanmak',
    'İndüktörleri seri ve paralel birleştirmek, gerilimi ve akımı aralarında paylaştırmak',
    'Neyin sıçrayabildiğini, neyin sıçrayamadığını söylemek ve kanıtlamak',
    'Bir bobin kapatıldığında, akıma çıkış yolu bir direnç ya da diyotken gerilimi öngörmek',
    'RL devrelerinde geçici rejimi başlangıç değeri, son değer ve $\\tau = L/R$ ile çözmek',
    'Her RC sonucunu RL sonucuna çevirmek ve geri dönmek',
  ],
  prereqs: [
    { title: 'Eğim ve alan birbirini geri alır', body: [
      r`$i$'nin $t$'ye göre grafiğinin **eğimi**, $i$'nin ne kadar hızlı değiştiğini söyler: yükselme bölü geçen süre. Grafik eğriyse eğimi tek bir anda alırız ve $\frac{di}{dt}$ diye yazarız. Birimi amper bölü saniyedir.`,
      { derive: [
        [r`\frac{di}{dt} = \frac{\Delta i}{\Delta t}`, 'Grafiğin düz bir parçası için. 2 ms içinde 1 A\'den 4 A\'e yükselmenin eğimi 3 A / 2 ms = 1500 A/s\'dir.'],
        [r`\Delta i = \text{eğim}\times\Delta t`, 'Tersinden: kısa bir süredeki eğimi biliyorsan değişimi de bilirsin.'],
        [r`\text{değişim} = \text{eğimin altındaki alan}`, 'Süreyi ince şeritlere böl. Her şeridin alanı eğim × genişliktir, bu da o şeritteki değişimdir. Hepsini topla.'],
      ], title: 'Grafikten eğime, eğimden grafiğe' },
      'Bu derste yalnızca üç alan gerekiyor:',
      { table: [['Şekil', 'Alan'], ['Dikdörtgen', 'yükseklik × genişlik'], ['Üçgen', '½ × yükseklik × genişlik'], ['Zaman ekseninin altı', 'negatif sayılır']] },
      { ask: { q: 'Bir büyüklüğün eğimi 2 s boyunca saniyede 6, sonra 3 s boyunca saniyede −4. Başlangıçta 1 idi. Sonunda kaç olur?', ans: 1, unit: '', why: '$1+6\\times2-4\\times3 = 1$. İki alan birbirini götürür.' } },
    ] },
    { title: 'Karenin eğimi', body: [
      r`Bobinin enerjisi için, $i$ değişirken $i^2$'nin eğimine ihtiyacımız var. Kenarı $i$ olan bir kare düşün. Alanı $i^2$'dir. Kenar çok küçük bir $\Delta i$ kadar büyüsün.`,
      { derive: [
        [r`(i+\Delta i)^2 = i^2+2i\,\Delta i+(\Delta i)^2`, 'Büyük kare: eski kare, uzunluğu $i$ ve genişliği $\\Delta i$ olan iki şerit ve minik bir köşe.'],
        [r`\Delta(i^2) \approx 2i\,\Delta i`, 'Köşenin alanı çok küçük bir sayı ile çok küçük bir sayının çarpımıdır. $\\Delta i$ kenarın 0.001 katıysa köşe 0.000 001 olur. Şeritlerin yanında yok sayılır.'],
        [r`\frac{d(i^2)}{dt} = 2i\,\frac{di}{dt}`, 'Bunun gerçekleştiği $\\Delta t$ süresine böl.'],
      ] },
      { ask: { q: r`$i = 3$ A ve saniyede 5 A/s hızla artıyor. $i^2$, saniyede kaç A² hızla artar?`, ans: 30, unit: '', why: r`$2\times3\times5 = 30$.` } },
    ] },
    { title: 'Üstel azalma, kısa bir hatırlatma', body: [
      r`1. Turun 6. dersi [bunların hepsini türetir](#/lesson/s6/0). Burada üç bilgi yeter.`,
      r`- $e^{-t/\tau}$ eğrisi 1'den başlar ve 0'a iner. Eşit sürelerde eşit oranda azalır.
- Eğimi $-\frac1\tau e^{-t/\tau}$'dur, yani kendi değerinin $-\frac1\tau$ katıdır.
- $e^{-t/\tau} = x$ ise $t = \tau\ln\frac1x$ olur.`,
      { table: [['$t/\\tau$', '0', '0.5', '1', '2', '3', '5'], ['$e^{-t/\\tau}$', '1', '0.607', '0.368', '0.135', '0.050', '0.0067']] },
      r`Bir $x$ büyüklüğü $\frac{dx}{dt} = -\frac{x}{\tau}$ denklemine uyuyorsa $x = x(0)\,e^{-t/\tau}$ olur. Boşalmanın bütün teorisi bu tek satırdır.`,
    ] },
    { title: 'Kondansatör, kısa bir hatırlatma', body: [
      r`[5. ders](#/lesson/s5), kondansatörün $i = C\,\frac{dv}{dt}$ yasasına uyduğunu ve $\frac12Cv^2$ depoladığını gösterdi. Gerilimi sıçrayamaz. DC kaynaklarla uzun süre sonra açık devredir. Bu listeyi aklında tut. Her satırının bu derste bir eşi var.`,
    ] },
  ],
  sections: [
    { title: 'Bobin ne yapar?', body: [
      'Akım taşıyan bir telin çevresinde manyetik alan oluşur. Tek bir düz telin alanı zayıftır. Teli bobin hâlinde sar, içeride bütün sarımların alanları toplanır. Bobin artık bir mıknatıstır, ama yalnızca akım aktığı sürece.',
      pic(360, 200, 'Yedi sarımlı bir bobin. i akımı soldan giriyor. Kesikli alan çizgileri bobinin içinden geçip dışarıda kapanıyor.', 'Alan çizgileri kapalı eğrilerdir. Bobinin her sarımından geçerler.', coilPic()),
      { h: 'Akı: bir sarımdan ne kadar alan geçiyor?' },
      r`Alanı çizgilerle göster, alan güçlüyse çizgiler sıklaşsın. Bir sarımdan geçen çizgi sayısı **manyetik akının** $\Phi$ (fi) bir ölçüsüdür. Birimi weber'dir (Wb). Bu derste onu hesaplaman gerekmiyor. İki bilgi yeter, ikisi de deneylerden gelir.`,
      r`**1. bilgi. Akı, akımla orantılıdır.** Akımı iki katına çıkarırsan bobindeki alan her yerde iki katına çıkar. (Bu, hava çekirdekli bobinlerde ve akım çok büyük olmadığı sürece demir çekirdekli bobinlerde geçerlidir.)`,
      r`**2. bilgi, Faraday yasası. Değişen akı gerilim oluşturur.** Bir sarımdan geçen akı değişirken o sarımın uçları arasında bir gerilim belirir. Bu gerilim akının değişim hızına eşittir: saniyede bir weber için bir volt. Sabit akı, ne kadar büyük olursa olsun gerilim oluşturmaz.`,
      { derive: [
        [r`v_{\text{tek sarım}} = \frac{d\Phi}{dt}`, 'Faraday yasası. Yani 1 Wb = 1 V·s.'],
        [r`v = N\,\frac{d\Phi}{dt}`, '$N$ sarım art arda bağlıdır, seri bağlı $N$ küçük kaynak gibi. Gerilimleri toplanır.'],
        [r`N\Phi = L\,i`, '1. bilgiye göre toplam $N\\Phi$, $i$ ile orantılıdır. Orantı sabitine bir ad verelim: $L$, yani **indüktans**.'],
        [r`v = \frac{d(Li)}{dt} = L\,\frac{di}{dt}`, '$L$\'yi bobinin yapısı belirler, sabit olduğu için eğimin dışına çıkar. İndüktörün yasası budur.'],
      ], title: 'Akıdan devre yasasına' },
      { key: r`$v = L\,\dfrac{di}{dt}$

$v$ ve $i$ pasif işaret kuralına uyar: $i$'nin oku, $v$'nin + işaretli ucundan girer. $L$'nin birimi **henry**'dir: 1 H = 1 V·s/A. Bir henry, akım saniyede bir amper değişince bir volt oluşması demektir.` },
      { fig: 'L1 L 0,0 0,4 L name="" i="i" v="v\u00a0"', alt: 'İndüktör sembolü, akım oku gerilimin artı işaretli ucundan giriyor' },
      { h: 'Gerilimin yönü nasıl?' },
      r`$i$ artsın. O zaman $\frac{di}{dt}$ pozitiftir, $v$ de pozitif olur: + uç, akımın girdiği uçtur. Bobin, bir direnç gibi, artan akıma karşı koyar. Şimdi $i$ azalsın. O zaman $v$ negatiftir: + uç, akımın **çıktığı** uçtur. Bobin, bir pil gibi, akımı ileri iter. Kısacası: **bobin her zaman değişime karşı koyar.** Bu kuralın adı Lenz yasasıdır.`,
      { iso: 'coil', alt: 'Tezgâhta hareketli demir çekirdekli bir bobin, bir anahtar ve bir ölçü aleti: anahtar kapanınca akım yavaş yükseliyor, çekirdek içerideyken daha da yavaş', cap: 'Demir çekirdeği içeri sür ve anahtarı kapat. İndüktans büyüyünce akımın yükselmesi daha uzun sürer.' },
      { h: 'L\'yi büyüten nedir?' },
      r`Sarım sayısı iki katına çıkınca alan iki katına çıkar ve bu alan iki kat fazla sarımdan geçer. Bu yüzden $L$, $N^2$ ile orantılı büyür. Daha geniş bir bobin ve demir çekirdek de onu artırır. Havadaki küçük bir bobin mikrohenryler, çekirdekli bir bobin milihenryler, büyük bir elektromıknatısın sargısı ise birkaç henry düzeyindedir.`,
      { trap: r`Gerilim, akımın ne kadar büyük olduğuna değil, ne kadar hızlı **değiştiğine** bağlıdır. Bir bobin, üzerinde 0 V varken 100 A taşıyabilir. Akımı sıfır olduğu bir anda da üzerinde 100 V bulunabilir.` },
      { ask: { q: '50 mH\'lik bir bobinin akımı 10 ms içinde sabit hızla 4 A artıyor. Bobinin gerilimi kaçtır?', ans: 20, unit: 'V', why: r`$0.05\times\frac{4}{0.01} = 0.05\times400 = 20$ V.` } },
    ] },
    { title: 'v = L di/dt yasasını iki yönde okumak', body: [
      { video: 'inductor' },
      { h: 'Akımdan gerilime: eğim' },
      'Akım grafiğine parça parça bak. Her düz parçada gerilim sabittir ve $L$ × eğim kadardır. Yatay parça sıfır verir. Dik parça büyük bir gerilim verir.',
      { explore: { title: 'Yükselen, bekleyen ve düşen bir akım', text: 'Akım 0\'dan tepe değerine çıkıyor, 4 ms orada kalıyor ve 0\'a dönüyor.', params: [{ k: 'I', label: 'Tepe akımı', min: 1, max: 6, step: 0.5, val: 3, unit: 'A' }, { k: 'up', label: 'Yükselme süresi', min: 1, max: 8, step: 0.5, val: 6, unit: 'ms' }, { k: 'dn', label: 'Düşme süresi', min: 1, max: 8, step: 0.5, val: 2, unit: 'ms' }, { k: 'L', label: 'İndüktans', min: 2, max: 20, step: 1, val: 12, unit: 'mH' }],
        read: p => [['Yükselirken gerilim', p.L * p.I / p.up, 'V'], ['Beklerken gerilim', 0, 'V'], ['Düşerken gerilim', -p.L * p.I / p.dn, 'V'], ['+ kısmın alanı', p.L * p.I * 1e-3, 'V·s']],
        plot: p => { const w = wave(p), u = p.L * p.I / p.up, d = -p.L * p.I / p.dn, m = Math.max(p.I, u) * 1.15; return { x: [0, 20], y: [Math.min(-1, d * 1.15), m], xl: 't (ms)', yl: 'i (A) ve v (V)', alt: 'Yamuk biçimli akım ve gerilimi: pozitif bir blok, sıfır, negatif bir blok', series: [{ name: 'akım $i$ (A)', pts: [[0, 0], [w.a, p.I], [w.b, p.I], [w.c, 0], [20, 0]], c: 1 }, { name: 'gerilim $v$ (V)', pts: [[0, 0], [0, u], [w.a, u], [w.a, 0], [w.b, 0], [w.b, d], [w.c, d], [w.c, 0], [20, 0]], c: 2 }] }; },
        note: p => `İki gerilim bloğunun alanı her zaman eşittir, ${BCC.eng(p.L * p.I * 1e-3, 'V·s')}. Biri eksenin üstünde, öbürü altındadır. Akım sıfıra geri döndüğü için toplam alan sıfır olmalıdır.` } },
      { h: 'Gerilimden akıma: alan' },
      { derive: [
        [r`\frac{di}{dt} = \frac vL`, 'Yasa, eğim yalnız bırakılmış hâliyle. Akımın ne kadar hızlı değiştiğini gerilim belirler.'],
        [r`\Delta i = \frac1L\times(\text{alan: } v)`, 'Eğimin grafiği $v/L$\'dir ve eğim grafiğinin altındaki alan değişimi verir.'],
        [r`i(t) = i(0)+\frac1L\times(\text{alan, 0 – } t)`, 'Bobinin belleği vardır. Şu anki akımı, başlangıç değerine ve o zamandan beri gerilimde olan her şeye bağlıdır.'],
      ], title: 'Bobin gerilimi biriktirir' },
      r`$v$'nin altındaki alan volt-saniye ile ölçülür. Kitaplarda bu alan integral işaretiyle yazılır: $\int v\,dt$. Anlamı aynıdır. Kullanışlı eşitlikler: mV·s = V × ms ve V × ms ÷ mH = A.`,
      { example: 'gerilim grafiğinden akıma', text: '10 mH\'lik bir bobin akımsız başlıyor. Gerilimi 3 ms boyunca 20 V, sonra 4 ms boyunca −10 V, sonra 0.', steps: [
        ['**İlk 3 ms.** Sabit gerilim, sabit eğim demektir. Alan bir dikdörtgendir.', r`\Delta i = \frac{20\times3}{10} = 6\ \text{A},\qquad i(3\,\text{ms}) = 6\ \text{A}`],
        ['**Sonraki 4 ms.** Gerilim negatif, bu yüzden akım azalır. Yükselirkenki dikliğin yarısıyla iner.', r`\Delta i = \frac{-10\times4}{10} = -4\ \text{A},\qquad i(7\,\text{ms}) = 6-4 = 2\ \text{A}`],
        ['**Bundan sonra** gerilim sıfırdır. Eğim sıfırdır ama akım sıfır değildir. 2 A\'de kalır.', r`i = 2\ \text{A, } t>7\ \text{ms}`],
      ] },
      { plot: { x: [0, 10], y: [-12, 22], xl: 't (ms)', yl: 'v (V) ve i (A)', alt: 'Gerilim önce 20 volt, sonra eksi 10 volt, sonra sıfır. Akım 6 ampere yükseliyor, 2 ampere düşüyor ve orada kalıyor.', series: [{ name: '$v$ (V)', pts: [[0, 20], [3, 20], [3, -10], [7, -10], [7, 0], [10, 0]], c: 2 }, { name: '$i$ (A)', pts: [[0, 0], [3, 6], [7, 2], [10, 2]], c: 1 }], marks: [{ x: 3, y: 6 }, { x: 7, y: 2, label: '2 A', side: 't' }] }, cap: 'Akım en çok 6 A olur. Gerilim iki kez sıçrar. Akımda o anlarda köşe vardır ama sıçrama yoktur.' },
      { trap: r`“Gerilim sıfır, demek ki akım da sıfır.” Bu, direnç için doğrudur. Bobinde $v = 0$ yalnızca akımın değişmediği anlamına gelir.` },
      { ask: { q: '5 mH\'lik bir bobin 2 A taşıyor. Sonra 5 ms boyunca −4 V uygulanıyor. Ardından akım kaç olur?', ans: -2, unit: 'A', why: r`$2+\frac{-4\times5}{5} = -2$ A. Akım sıfırdan geçer ve yön değiştirir.` } },
    ] },
    { title: 'Bobindeki enerji', body: [
      r`Akım artarken $v$ ve $i$ ikisi de pozitiftir. Bobin güç çeker, ama ideal bobin ısınmaz. Enerji nereye gider? Manyetik alana. Ne kadar olduğunu hesaplayalım.`,
      { derive: [
        [r`p = v\,i = L\,i\,\frac{di}{dt}`, 'Çekilen güç, bobinin yasası yerine konmuş hâliyle.'],
        [r`\frac{d(i^2)}{dt} = 2i\,\frac{di}{dt}`, 'Hazırlık bölümünden: karenin eğimi.'],
        [r`p = \frac{d}{dt}\left(\tfrac12L\,i^2\right)`, 'İki satırı karşılaştır. Güç, $\\frac12Li^2$ büyüklüğünün eğimidir.'],
        [r`w = \tfrac12L\,i^2`, 'Güç, enerjinin eğimidir. Öyleyse depolanan enerji budur, $i=0$ iken sıfır sayılır.'],
      ], title: 'Depolanan enerji' },
      { key: r`$w = \tfrac12\,L\,i^2$, $L$ henry ve $i$ amper cinsindense sonuç joule çıkar.

Yalnızca **şu anki** akıma bağlıdır, akımın oraya nasıl geldiğine değil. Hiçbir zaman negatif olmaz.` },
      { plot: { x: [0, 4], y: [0, 9], xl: 'i (A)', yl: 'w (J)', height: 260, alt: 'Akıma göre depolanan enerji, bir henry için bir parabol', series: [{ f: i => .5 * i * i }], marks: [{ x: 2, y: 2, label: '2 A: 2 J' }, { x: 4, y: 8, label: '4 A: 8 J', side: 'l' }] }, cap: '1 H\'lik bir bobin. İki kat akım, dört kat enerji demektir.' },
      r`Aynı sonuca başka bir yol: akımı $T$ süresinde 0'dan $I$'ya sabit hızla çıkar. Gerilim sabittir ve $LI/T$ kadardır. Ortalama akım $I/2$'dir. Öyleyse enerji $\frac{LI}{T}\cdot\frac I2\cdot T = \frac12LI^2$ olur. $T$ süresi sadeleşir.`,
      r`Akım yeniden azalırken $p = vi$ negatiftir. Bobin enerjiyi geri verir. İdeal bobin tamamını geri verir. Gerçek bobin ise bir miktar $R$ direnci olan telden yapılır. Onu, bu $R$ ile seri bağlı ideal bir $L$ olarak çizeriz. Isınan, işte bu $R$'dir.`,
      { trap: r`$\frac12LI$ yazma, miliamperi de çevirmeden kullanma. mH ve A ile sonuç mJ çıkar: $\frac12\times20\ \text{mH}\times(3\ \text{A})^2 = 90$ mJ.` },
      { ask: { q: '2 H\'lik bir mıknatıs sargısı 10 A taşıyor. Ne kadar enerji depolanmıştır?', ans: 100, unit: 'J', why: r`$\frac12\times2\times10^2 = 100$ J.` } },
    ] },
    { title: 'Seri ve paralel indüktörler', body: [
      'Bobinlerin, birinin hiçbir alan çizgisi öbüründen geçmeyecek kadar uzak durduğunu varsayıyoruz. O zaman her bobin kendi yasasına uyar, gerisini Kirchhoff halleder.',
      { h: 'Seri: ortak akım' },
      { fig: 'P 0,0 a l\nL1 L 0,0 5,0 L_1 name="" v="v_1"\nL2 L 5,0 10,0 L_2 name="" v="v_2"\nW 10,0 11,0 11,3 0,3\nP 0,3 b l\nT 0,1.5 "v"', alt: 'a ve b uçları arasında seri iki indüktör, gerilimleri v1 ve v2' },
      { derive: [
        [r`v = v_1+v_2`, 'KGY.'],
        [r`v = L_1\,\frac{di}{dt}+L_2\,\frac{di}{dt}`, 'İkisinden de aynı akım geçer, bu yüzden ikisinin eğimi de aynıdır.'],
        [r`v = (L_1+L_2)\,\frac{di}{dt}`, '$L = L_1+L_2$ olan tek bir bobin de aynı şekilde davranırdı.'],
        [r`\frac{v_1}{v} = \frac{L_1}{L_1+L_2}`, '$v_1 = L_1\\frac{di}{dt}$\'yi üstteki satıra böl. Dirençlerde olduğu gibi büyük bobin büyük payı alır.'],
      ] },
      { h: 'Paralel: ortak gerilim' },
      { fig: 'P 0,0 a l\nW 0,0 9,0\nL1 L 4,0 4,4 L_1 name="" i="i_1"\nL2 L 9,0 9,4 L_2 name="" i="i_2"\nW 0,4 9,4\nP 0,4 b l\nT 0,2 "v"', alt: 'a ve b uçları arasında paralel iki indüktör, akımları i1 ve i2' },
      { derive: [
        [r`\frac{di}{dt} = \frac{di_1}{dt}+\frac{di_2}{dt}`, 'KAY: $i = i_1+i_2$. İki grafik toplanınca eğimleri de toplanır.'],
        [r`\frac{di}{dt} = \frac{v}{L_1}+\frac{v}{L_2}`, 'Her bobinin gerilimi aynı $v$\'dir, eğimi ise $v/L$\'dir.'],
        [r`\frac{1}{L_{eq}} = \frac{1}{L_1}+\frac{1}{L_2}`, 'Demek ki paralel dirençlerde olduğu gibi tersler toplanır.'],
        [r`L_{eq} = \frac{L_1L_2}{L_1+L_2}`, 'İki bobin için çarpım bölü toplam.'],
      ] },
      { h: 'Akım nasıl bölünür?' },
      { derive: [
        [r`L_1\,\Delta i_1 = \text{alan: } v = L_2\,\Delta i_2`, 'İki bobin aynı süre boyunca aynı gerilimi görür, yani alanlar aynıdır.'],
        [r`L_1\,i_1 = L_2\,i_2`, 'Yalnızca **ikisi de sıfır akımla başlıyorsa**. Büyük akımı küçük bobin alır.'],
        [r`i_1 = i\,\frac{L_2}{L_1+L_2}`, '$i = i_1+i_2$ ile birleştir. Sonuç, dirençlerdeki akım bölücüye benzer.'],
      ] },
      { trap: r`Bobinler baştan akım taşıyorsa bölüşme kuralı yalnızca $\Delta i_1$ ve $\Delta i_2$ **değişimleri** için geçerlidir. Başlangıç akımları bunun üstüne eklenir. Paralel iki ideal bobin, devrenin geri kalanına hiçbir şey vermeden kendi çevrelerinde dolaşan bir akım bile taşıyabilir: $i_1 = -i_2$.` },
      { ask: { q: '6 mH, paralel bağlı 20 mH ve 30 mH ikilisiyle seri. Toplam indüktans kaçtır?', ans: 18, unit: 'mH', why: r`$\frac{20\times30}{50} = 12$ mH, buna 6 mH eklenir.` } },
    ] },
    { title: 'DC kalıcı durum: bobin bir teldir', body: [
      'Bir devreyi DC kaynaklara bağla ve bekle. Bir süre sonra artık hiçbir şey değişmez.',
      { derive: [
        [r`\frac{di}{dt} = 0`, 'Bütün akımlar sabittir. Kalıcı durum bu demektir.'],
        [r`v = L\cdot0 = 0`, 'Bobinden hangi akım geçerse geçsin gerilimi sıfırdır.'],
        [r`\text{indüktör} = \text{kısa devre}`, 'Gerilimi sıfır olan ve her akımı taşıyabilen eleman bir tel parçasıdır.'],
      ] },
      'Aynı durumda kondansatörün akımı sıfırdır, gerilimi ise herhangi bir değer olabilir: açık devre. Öyleyse DC kalıcı durum için **her bobini tel, her kondansatörü açık devre olarak çiz** ve kalan dirençli devreyi çöz.',
      { example: 'bobinli ve kondansatörlü bir devre', text: 'Devre uzun süredir bağlı. Bobindeki ve kondansatördeki enerjiyi bul.', fig2: 'V1 V 0,0 0,4 30 flip name=""\nR1 R 0,0 4,0 4\nL1 L 4,0 8,0 40m i="i_L" flip\nR2 R 8,0 8,4 6\nR3 R 8,0 12,0 10\nC1 C 12,0 12,4 100u v="v_C\u00a0"\nW 0,4 12,4', alt: '30 volt kaynak, seri 4 ohm ve 40 milihenry, sonra alttaki tele 6 ohm ve 10 ohm ile 100 mikrofaradlık bir kol', steps: [
        ['Bobinin yerine tel, kondansatörün yerine açık devre koy.', '', 'V1 V 0,0 0,4 30 flip name=""\nR1 R 0,0 4,0 4\nW 4,0 8,0\nR2 R 8,0 8,4 6 i="i_L"\nR3 R 8,0 12,0 10\nCo OPEN 12,0 12,4 v="v_C"\nW 0,4 12,4', 'Kalıcı durum: bobinin yerinde tel, kondansatörün yerinde açık uçlar var'],
        ['10 Ω\'luk direnç açık devreye gittiği için ondan akım geçemez. Geriye tek çevre kalır.', r`i_L = \frac{30}{4+6} = 3\ \text{A}`],
        ['10 Ω\'luk direncin ne akımı ne gerilimi vardır. Bu yüzden kondansatörün gerilimi, 6 Ω\'luk direncinkine eşittir.', r`v_C = 3\times6 = 18\ \text{V}`],
        ['Enerjiler.', r`w_L = \tfrac12\times0.04\times3^2 = 0.18\ \text{J},\qquad w_C = \tfrac12\times10^{-4}\times18^2 = 16.2\ \text{mJ}`],
      ] },
      { explore: { title: 'Aynı devre, canlı', text: 'Kalıcı durumu devre çözücü çiziyor. Renk gerilimi, noktalar akımı gösteriyor.', params: [{ k: 'V', label: 'Kaynak', min: 5, max: 50, step: 5, val: 30, unit: 'V' }, { k: 'R1', label: '$R_1$', min: 1, max: 12, step: 1, val: 4, unit: 'Ω' }, { k: 'R2', label: '$R_2$', min: 1, max: 12, step: 1, val: 6, unit: 'Ω' }, { k: 'R3', label: '$R_3$', min: 1, max: 20, step: 1, val: 10, unit: 'Ω' }], alt: 'DC kalıcı durumda bobinli ve kondansatörlü canlı devre',
        circuit: p => `V1 V 0,0 0,4 ${p.V} flip name=""
R1 R 0,0 4,0 ${p.R1}
L1 L 4,0 8,0 40m
R2 R 8,0 8,4 ${p.R2}
R3 R 8,0 12,0 ${p.R3}
C1 C 12,0 12,4 100u
W 0,4 12,4
GND 0,4`,
        read: (p, s) => { const d = s.dc(), i = d.i('L1'), v = d.vd('C1'); return [['Bobin akımı', i, 'A'], ['Bobin gerilimi', Math.abs(d.vd('L1')) < 1e-6 ? 0 : d.vd('L1'), 'V'], ['Kondansatör gerilimi', v, 'V'], ['Bobindeki enerji', .02 * i * i, 'J'], ['Kondansatördeki enerji', 5e-5 * v * v, 'J']]; },
        note: () => 'Bobinin iki ucu aynı renkte. $R_3$ burada hiçbir şeyi değiştirmez. Yalnızca değerler değişirken önem kazanır.' } },
      { trap: 'İdeal bir gerilim kaynağını ideal bir bobine doğrudan bağlayıp kalıcı durumu sorma. Öyle bir durum yoktur. Sabit gerilim sabit eğim demektir, yani akım sınırsız büyür.' },
      { ask: { q: '12 V\'luk kaynak, 3 Ω ve onunla seri bir bobine bağlı. Bobine paralel 6 Ω\'luk bir direnç var. Uzun süre sonra bobin akımı kaç olur?', ans: 4, unit: 'A', why: 'Bobin bir teldir. 6 Ω\'luk direnci kısa devre eder. 12 V / 3 Ω = 4 A\'in tamamı bobinden geçer.' } },
    ] },
    { title: 'Ne sıçrayamaz ve anahtar bobine ne yapar?', body: [
      'Sıçrama şu demektir: arada hiç zaman geçmeden, bir anda başka bir değer. Bobindeki akım bunu yapabilir mi? İşte birbirinden bağımsız iki gerekçe. İkisi de kondansatör için de geçerlidir.',
      { h: '1. gerekçe: eğim' },
      { derive: [
        [r`v = L\,\frac{\Delta i}{\Delta t}`, 'Akım, $\\Delta t$ süresinde $\\Delta i$ kadar değişsin.'],
        [r`\Delta t\to0 \qquad\Rightarrow\; v\to\infty`, 'Sıçramada $\\Delta i$ aynı kalırken $\\Delta t$ sıfıra iner. Gerilim her sınırı aşar.'],
        [r`v \text{ sonlu} \qquad\Rightarrow\; i_L(0^+) = i_L(0^-)`, 'Kaynaklar ve dirençler sonlu gerilimler verir. Bu yüzden anahtarın konum değiştirmesinden hemen sonraki akım, hemen önceki akıma eşittir.'],
      ] },
      r`Kondansatör için $i = C\frac{\Delta v}{\Delta t}$ bağıntısını aynı şekilde oku. Gerilimin sıçraması için sonsuz akım gerekirdi.`,
      { h: '2. gerekçe: enerji' },
      { derive: [
        [r`w_L = \tfrac12L\,i_L^2,\qquad w_C = \tfrac12C\,v_C^2`, 'Depolanan enerji $i_L$\'ye ve $v_C$\'ye bağlıdır.'],
        [r`p = \frac{\Delta w}{\Delta t}\to\infty`, '$i_L$ veya $v_C$ başka bir büyüklüğe sıçrasaydı sonlu miktarda enerjinin sıfır sürede yer değiştirmesi gerekirdi. Bu da sonsuz güç ister.'],
      ] },
      { key: r`**Devrenin durumu**

$i_L(0^+) = i_L(0^-)$ ve $v_C(0^+) = v_C(0^-)$.

Geri kalan her şey sıçrayabilir: bobinin gerilimi, kondansatörün akımı ve dirençlerin bütün gerilim ve akımları.` },
      r`Bu yüzden $0^+$ anında bobinin yerine, değeri $i_L(0^-)$ olan bir **akım kaynağı** koyabiliriz. Akımsız bobin, 0 A'lik bir akım kaynağıdır: açık devre.`,
      { h: 'Anahtarı açmak' },
      'Şimdi tehlikeli durum. Bobin akım taşıyor ve anahtarı açıyoruz.',
      { fig: 'V1 V 0,0 0,6 24 flip name=""\nS1 SW 0,0 4,0 state=closed name="S" show="t = 0\'da açılır"\nW 4,0 5,0 9,0\nRw R 5,0 5,3 6 name="R" i="i_L"\nL1 L 5,3 5,6 100m name="L"\nR2 R 9,0 9,6 30 name="R_p"\nW 0,6 9,6\nN 5,0 A t', alt: '24 volt kaynak ve anahtar A düğümünü besliyor. A\'dan alttaki tele 6 ohm ve 100 milihenrylik bobin kolu iniyor, buna 30 ohmluk R_p direnci paralel.' },
      { derive: [
        [r`i_L(0^-) = \frac{24}{6} = 4\ \text{A}`, 'Önce: bobin bir teldir. $R_p$ direncinin kendi akımı vardır, 24/30 = 0.8 A, aşağı doğru.'],
        [r`i_L(0^+) = 4\ \text{A}`, 'Sonra: kaynak devreden ayrıldı ama bobin akımı sürüyor. Geri dönebileceği tek yol, $R_p$ üzerinden yukarıdır.'],
        [r`v_A(0^+) = -4\times30 = -120\ \text{V}`, '4 A, $R_p$\'den **yukarı** doğru geçer, bu yüzden pozitif olan alt ucudur. A düğümü −120 V\'tadır.'],
        [r`v_S(0^+) = 24-(-120) = 144\ \text{V}`, 'Anahtarın sol kontağı +24 V\'ta, sağ kontağı −120 V\'tadır. Açık anahtarın üzerinde 144 V vardır, üstelik kaynak yalnızca 24 V.'],
      ], title: 'Küçük kaynaktan büyük gerilim' },
      r`Gerilimin büyüklüğü her zaman $I_0R_p$'dir. $R_p$ büyüdükçe gerilim de büyür. $R_p$ hiç olmasaydı akımın gidecek yolu kalmazdı. Gerçek bir devrede gerilim, kontaklar arasındaki hava delinene kadar yükselir ve akım aralığı kıvılcım olarak atlar. Benzinli motor yakıtını böyle ateşler, korumasız anahtarlar da böyle bozulur.`,
      { explore: { title: 'Bobini kapatmak', text: 'Bobin 100 mH. Anahtar $t=0$ anında açılıyor. Grafik, devre çözücünün hesabıdır.', params: [{ k: 'V', label: 'Kaynak', min: 6, max: 48, step: 6, val: 24, unit: 'V' }, { k: 'R', label: 'Bobin direnci', min: 2, max: 12, step: 1, val: 6, unit: 'Ω' }, { k: 'Rp', label: 'Paralel direnç $R_p$', min: 2, max: 100, step: 2, val: 30, unit: 'Ω' }],
        read: p => { const I = p.V / p.R; return [['Önceki akım', I, 'A'], ['$0^+$ anında $v_A$', -I * p.Rp, 'V'], ['Anahtarın gerilimi', p.V + I * p.Rp, 'V'], ['$\\tau$', .1 / (p.R + p.Rp), 's']]; },
        plot: p => { const s = BCC.sim(openNet(p)).tran({ T: .03, n: 300 }), v = s.v('A'), lo = Math.min(...v); return { x: [-3, 30], y: [lo * 1.1, p.V * 1.2 - lo * .05], xl: 't (ms)', yl: 'v_A (V)', alt: 'A düğümünün gerilimi: sıfırdan önce kaynağa eşit, sonra sönen negatif bir sivri tepe', series: [{ pts: [[-3, p.V]].concat([[0, p.V]], s.t.map((t, k) => [t * 1e3, v[k]])), c: 2 }] }; },
        note: p => `$R_p$ büyüyünce sivri tepe yükselir ve kısalır. Bobin geriliminin altındaki alan sabittir, çünkü sıfıra indirilmesi gereken akım aynıdır.` } },
      { h: 'Serbest geçiş diyodu' },
      'En yumuşak çıkış yolu, bobine paralel bir diyottur. Normal çalışmada ters yönde gerilim altındadır ve hiçbir şey yapmaz. Anahtar açılınca bobin akımı onu iletime geçirir.',
      { fig: 'V1 V 0,0 0,6 24 flip name=""\nS1 SW 0,0 4,0 state=open name="S"\nW 4,0 9,0\nRw R 5,0 5,3 6 name="R" i="i_L"\nL1 L 5,3 5,6 100m name="L"\nD1 D 9,6 9,0 name="D"\nW 0,6 9,6\nN 5,0 A t', alt: 'Kaynak ve açık anahtar. A düğümünden alttaki tele direnciyle birlikte bobin, alttaki telden yukarı A düğümüne bir diyot.' },
      { derive: [
        [r`v_A = +24\ \text{V}: \text{ diyot kesimde}`, 'Anahtar kapalı. Anot 0 V\'ta, katot 24 V\'tadır.'],
        [r`v_A = 0: \text{ diyot iletimde}`, 'Anahtar açık. Bobin akımının yukarı, A\'ya giden bir yola ihtiyacı var. İdeal diyot bu yolu 0 V ile sunar.'],
        [r`v_S = 24-0 = 24\ \text{V}`, 'Anahtar artık yalnızca kaynak gerilimini görür. Kıvılcım yok.'],
        [r`\text{uzun süre sonra } i_L = 0`, 'Akım, bobin ve diyot üzerinden dolaşır ve bobinin kendi $R$ direnci onu yavaş yavaş tüketir. Ne kadar hızlı? Bir sonraki bölümün konusu bu.'],
      ] },
      'Bedeli: akım yavaş söner, çünkü onu frenleyen yalnızca küçük bobin direncidir.',
      { video: 'rl-switch' },
      { trap: r`Anahtar açılınca bobin **akımı** yönünü korur. Bobin **gerilimi** işaret değiştirir. Birçok kişi bunu tersinden hatırlar.` },
      { ask: { q: 'Bir bobin 2 A taşıyor. Kapatılıyor ve akımı 150 Ω\'luk bir dirençten devam ediyor. İlk anda bu direncin gerilimi ne kadardır?', ans: 300, unit: 'V', why: '$0^+$ anında akım hâlâ 2 A\'dir. Kaynak ne olursa olsun 2 A × 150 Ω = 300 V.' } },
    ] },
    { title: 'Akım sönüyor: kaynaksız RL', body: [
      r`Anahtar açıldıktan sonra elimizde tek çevrede bir bobin, bir direnç ve bir $I_0$ başlangıç akımı var. Akım nasıl azalır?`,
      { fig: 'L1 L 0,0 0,4 L name="" flip v="v_L"\nW 0,0 5,0\nR1 R 5,0 5,4 R name="" v="v_R" i="i"\nW 0,4 5,4', alt: 'Tek çevrede L indüktörü ve R direnci. i akımı bobinin üstünden sağa, oradan dirençten aşağı akıyor. İki gerilimin de artı işareti üstte.' },
      { derive: [
        [r`v_R = R\,i`, 'Ohm yasası. Akım dirence üstten, + uçtan girer.'],
        [r`v_L = -L\,\frac{di}{dt}`, 'Akım bobinden + uçtan **çıkar**. Bu yüzden yasa eksi işareti alır.'],
        [r`v_L = v_R`, 'İki eleman da aynı iki tel arasındadır.'],
        [r`\frac{di}{dt} = -\frac{R}{L}\,i`, 'Birleştir ve eğimi yalnız bırak. Azalma hızı, kalan akımla orantılıdır.'],
        [r`i(t) = I_0\,e^{-t/\tau},\qquad \tau = \frac LR`, 'Boşalan kondansatörün kuralıyla aynı, yalnızca $1/RC$\'nin yerinde $R/L$ var. Öyleyse çözüm de aynı eğridir.'],
      ], title: 'KGY\'den gelen yasa' },
      { h: 'Yerine koyarak kontrol' },
      { derive: [
        [r`\frac{di}{dt} = -\frac1\tau\,I_0\,e^{-t/\tau} = -\frac RL\,i`, 'Üstel fonksiyonun eğimi. Kurala uyuyor.'],
        [r`i(0) = I_0\,e^0 = I_0`, 'Başlangıç da doğru. Başlangıç ve eğim eğriyi belirler.'],
        [r`\frac{\text{H}}{\Omega} = \frac{\text{V·s/A}}{\text{V/A}} = \text{s}`, 'Birim doğru. Kullanışlı eşitlikler: mH ÷ Ω = ms ve mH ÷ kΩ = µs.'],
      ] },
      { h: 'R neden paydada?' },
      r`RC devresinde büyük $R$ her şeyi yavaşlatır, çünkü yükün ancak damla damla çıkmasına izin verir. RL devresinde ise büyük $R$ her şeyi **hızlandırır**. Akım $R$'den geçmek zorundadır ve büyük bir $Ri$ gerilimi oluşturur. Büyük gerilim de bobin akımını çabucak düşürür. En uç durumda, $R=0$ iken akım sonsuza kadar dolaşırdı. Süperiletken mıknatıslarda olan budur.`,
      { h: 'Enerji nereye gider?' },
      { derive: [
        [r`p_R = R\,i^2 = R\,I_0^2\,e^{-2t/\tau}`, 'Kare almak üssü iki katına çıkarır. Güç, akımdan iki kat hızlı azalır.'],
        [r`w_R = R\,I_0^2\cdot\frac\tau2`, '$e^{-t/T}$\'nin altındaki toplam alan $T$\'dir (6. ders). Burada $T = \\tau/2$.'],
        [r`w_R = R\,I_0^2\cdot\frac{L}{2R} = \tfrac12L\,I_0^2`, 'Tam olarak bobinde bulunan enerji. Hepsi ısıya dönüşür.'],
      ] },
      'Çevrede seri iki direnç varsa ikisi de aynı akımı taşır, bu yüzden ısıyı dirençleri oranında paylaşırlar.',
      { ask: { q: 'Kendi direnci 2 Ω olan 40 mH\'lik bir bobin, 8 Ω\'luk bir direnç üzerinden kapatılıyor. Zaman sabiti kaçtır?', ans: 4, unit: 'ms', why: r`Tek çevre, bu yüzden dirençler toplanır: $\tau = 40/10 = 4$ ms.` } },
      { ask: { q: 'Bu çevrede başlangıç akımı 5 A. 1 A\'e düşmesi ne kadar sürer?', ans: 6.438, unit: 'ms', why: r`$t = 4\ln5 = 6.44$ ms.` } },
    ] },
    { title: 'Kaynaklı RL devreleri ve bobinin gördüğü R', body: [
      'Şimdi anahtar konum değiştirdikten sonra devrede bir kaynak var. En basit çevreyle başla.',
      { fig: 'V1 V 0,0 0,4 V_s flip name=""\nS1 SW 0,0 3,0 state=closed name="S"\nR1 R 3,0 7,0 R name="" i="i"\nL1 L 7,0 7,4 L name="" v="v_L"\nW 0,4 7,4', alt: 'Tek çevrede V_s kaynağı, kapalı anahtar, R direnci ve L indüktörü' },
      { derive: [
        [r`V_s = R\,i+L\,\frac{di}{dt}`, 'Çevre boyunca KGY. Akım bobine + ucundan girer.'],
        [r`\frac{di}{dt} = \frac{V_s-Ri}{L} = \frac{V_s/R-i}{L/R}`, 'Eğimi yalnız bırak, sonra payı ve paydayı $R$\'ye böl.'],
        [r`\frac{di}{dt} = \frac{I_\infty-i}{\tau}`, '$I_\\infty = V_s/R$ ve $\\tau = L/R$ ile. Akım, kalan farkla orantılı bir hızla $I_\\infty$\'a yaklaşır.'],
        [r`g = I_\infty-i,\qquad \frac{dg}{dt} = -\frac g\tau`, '$I_\\infty$ sabit olduğu için fark, azalma kuralına uyar.'],
        [r`i(t) = I_\infty+\left[i(0)-I_\infty\right]e^{-t/\tau}`, 'Başlangıçtaki fark × azalma. Son değer + (başlangıç − son) × azalma.'],
      ], title: 'Fark kapanıyor' },
      { plot: { x: [0, 5.5], y: [0, 1.1], xl: 't / τ', yl: 'oran', height: 280, alt: 'Akım son değerine doğru yükselirken bobin gerilimi kaynak geriliminden sıfıra iniyor', series: [{ name: 'akım $i/I_\\infty$', f: t => 1 - E(-t), c: 1 }, { name: 'bobin gerilimi $v_L/V_s$', f: t => E(-t), c: 2 }], marks: [{ x: 1, y: 1 - E(-1), label: '%63' }, { x: 1, y: E(-1), label: '%37' }] }, cap: 'Başlangıçta akım yok. Önce gerilimin tamamını bobin alır. Sonunda ise direnç.' },
      { h: 'Bobinin çevresinde herhangi bir devre' },
      r`Bobin dışındaki her şey iki uçlu doğrusal bir devredir. [Thévenin eşdeğeri](#/lesson/s4), $R_{th}$ ile seri bir $V_{th}$ kaynağıdır. Bu da az önce çözdüğümüz çevrenin ta kendisidir.`,
      { fig: 'X1 X 0,0 0,4 name="devre" flip\nW 0,0 4,0\nL1 L 4,0 4,4 L name=""\nW 0,4 4,4\nT 7.2,2 "="\nV1 V 10.5,0 10.5,4 V_{th} flip name=""\nR1 R 10.5,0 14.5,0 R_{th} name=""\nL2 L 14.5,0 14.5,4 L name=""\nW 10.5,4 14.5,4', alt: 'İndüktöre bağlı bir devre kutusu, indüktöre bağlı Thévenin kaynağı ve direncine eşit' },
      { key: r`$i_L(\infty) = \dfrac{V_{th}}{R_{th}} = I_N\qquad \tau = \dfrac{L}{R_{th}}$

$I_N$, Norton (kısa devre) akımıdır: bobin bir tel olur. $R_{th}$, bağımsız kaynaklar kapalıyken bobinin gördüğü dirençtir (uçlardan bakınca görülen direnç). Bağımlı kaynaklar açık kalır.` },
      { key: r`**Tek bobin için yöntem**

1. **Önce** ($t=0^-$): bobin = tel. $i_L(0^-)$'yi bul. Öbür tarafa taşıdığın tek sayı budur.
2. **Başlangıç** ($t=0^+$): anahtar yeni konumunda, bobin = **akım kaynağı** $i_L(0^-)$. $x(0^+)$'yı bul.
3. **Son** ($t=\infty$): bobin = tel. $x(\infty)$'u bul.
4. **τ**: kaynaklar kapalı, bobinin uçlarından içeri bak. $\tau = L/R_{th}$.
5. Her $x$ gerilimi ve akımı için $x(t) = x(\infty)+[x(0^+)-x(\infty)]\,e^{-t/\tau}$.` },
      r`5. adım, [RC devrelerindeki](#/lesson/s6/3) nedenle her büyüklük için geçerlidir: bobin $i_L(t)$ akım kaynağı olarak çizilince her $x$, sabit bir kısım ile $i_L$'yle orantılı bir kısmın toplamıdır.`,
      { example: 'devreye almak', text: 'Anahtar uzun süredir açık ve $t=0$ anında kapanıyor. $i_L$\'yi, kaynak akımı $i_1$\'i ve bobin gerilimi $v_L$\'yi bul.', fig2: 'V1 V 0,0 0,4 36 flip name=""\nS1 SW 0,0 3,0 state=open name="S" show="t = 0"\nR1 R 3,0 7,0 6 i="i_1" flip\nR2 R 7,0 7,4 12\nR3 R 7,0 12,0 4 i="i_L" flip\nL1 L 12,0 12,4 80m v="v_L"\nW 0,4 12,4\nN 7,0 A t', alt: '36 volt, anahtar ve 6 ohm ile A düğümüne. A\'dan alttaki tele 12 ohm. A\'dan 80 milihenrylik bobinle seri 4 ohm.', steps: [
        ['**Önce.** Bağlı kaynak yok, eskiden kalan bir akım varsa o da sönmüş.', r`i_L(0^-) = 0`],
        ['**Başlangıç.** Bobin 0 A\'lik bir akım kaynağı, yani açık devre. Kaynak yalnızca $R_1$ ve $R_2$\'yi görür.', r`i_1(0^+) = \frac{36}{6+12} = 2\ \text{A},\qquad v_A(0^+) = 24\ \text{V}`, 'V1 V 0,0 0,4 36 flip name=""\nR1 R 0,0 4,0 6 i="i_1" flip\nR2 R 4,0 4,4 12\nR3 R 4,0 9,0 4\nLo OPEN 9,0 9,4 v="v_L"\nW 0,4 9,4\nN 4,0 A t', 'Sıfır artı anında bobin açık devre'],
        ['$R_3$\'ten akım geçmez, bu yüzden gerilimi de yoktur. A düğümünün geriliminin tamamı bobindedir.', r`v_L(0^+) = 24\ \text{V}`],
        ['**Son.** Bobin bir tel. $R_2$ ve $R_3$ paralel: $\\frac{12\\times4}{16} = 3$ Ω.', r`v_A(\infty) = 36\times\frac{3}{6+3} = 12\ \text{V},\qquad i_1(\infty) = \frac{36}{9} = 4\ \text{A}`, 'V1 V 0,0 0,4 36 flip name=""\nR1 R 0,0 4,0 6 i="i_1" flip\nR2 R 4,0 4,4 12\nR3 R 4,0 9,0 4 i="i_L" flip\nW 9,0 9,4\nW 0,4 9,4\nN 4,0 A t', 'Uzun süre sonra bobin bir tel'],
        ['Bobin akımı, $R_3$\'ün akımıdır.', r`i_L(\infty) = \frac{12}{4} = 3\ \text{A},\qquad v_L(\infty) = 0`],
        ['**τ.** Kaynağın yerinde tel var. Bobinden bakınca önce $R_3$\'ten geçersin, sonra $R_1$ ve $R_2$ yan yana devam eder.', r`R_{th} = 4+\frac{6\times12}{18} = 8\ \Omega,\qquad \tau = \frac{80}{8} = 10\ \text{ms}`, 'R1 R 0,0 0,4 6 flip\nW 0,0 4,0\nR2 R 4,0 4,4 12\nR3 R 4,0 9,0 4\nP 9,0 a t\nP 9,4 b b\nW 0,4 9,4\nN 4,0 A t', 'Kaynağı kapatılmış devre, bobinin uçlarından bakış'],
        ['Birleştir, üçünde de azalma aynı.', r`i_L = 3-3\,e^{-t/10\,\text{ms}}\ \text{A}`],
        ['', r`i_1 = 4-2\,e^{-t/10\,\text{ms}}\ \text{A},\qquad v_L = 24\,e^{-t/10\,\text{ms}}\ \text{V}`],
        ['Bobinin yasasıyla kontrol: $i_L$\'nin başlangıçtaki eğimi $3/0.01 = 300$ A/s ve $0.08\\times300 = 24$ V. Tutuyor.'],
      ] },
      { explore: { title: 'Aynı devre, senin değerlerinle', text: 'Çizim, devrenin uzun süre sonraki hâlini gösteriyor. Grafik ise oraya giden yolu, devre çözücünün adım adım hesabıyla gösteriyor.', params: [{ k: 'V', label: 'Kaynak', min: 6, max: 60, step: 6, val: 36, unit: 'V' }, { k: 'R1', label: '$R_1$', min: 1, max: 12, step: 1, val: 6, unit: 'Ω' }, { k: 'R2', label: '$R_2$', min: 2, max: 30, step: 1, val: 12, unit: 'Ω' }, { k: 'R3', label: '$R_3$', min: 1, max: 12, step: 1, val: 4, unit: 'Ω' }], alt: 'Kalıcı durumda kaynak, R1, toprağa R2, R3 ve 80 milihenrylik bobin', circuit: p => net(p, 'state=closed'),
        read: p => { const { Rt, s } = netRun(p), f = s.frames[0]; return [['$R_{th}$', Rt, 'Ω'], ['$\\tau$', .08 / Rt, 's'], ['$v_L(0^+)$', f.vd('L1'), 'V'], ['$i_L(\\infty)$', p.V / (p.R1 + p.R2 * p.R3 / (p.R2 + p.R3)) * p.R2 / (p.R2 + p.R3), 'A']]; },
        plot: p => { const { s } = netRun(p), i1 = s.i('R1'), iL = s.i('L1'); return { x: [0, 60], y: [0, Math.max(1, ...i1, ...iL) * 1.12], xl: 't (ms)', yl: 'akım (A)', alt: 'Zamana göre bobin akımı ve kaynak akımı', series: [{ name: '$i_L$', pts: iL.map((y, k) => [s.t[k] * 1e3, y]), c: 1 }, { name: '$i_1$', pts: i1.map((y, k) => [s.t[k] * 1e3, y]), c: 2 }] }; },
        note: () => 'Kaynak akımı $t=0$ anında sıçrar, bobin akımı sıçramaz. $R_3$\'ü büyüt: son akım küçülür ve ona daha çabuk ulaşılır.' } },
      { h: 'Peki anahtar yeniden açılırsa?' },
      { example: 'aynı devreyi kapatmak', text: 'Uzun süre sonra anahtar açılıyor. Bu anı yeni $t=0$ al. $i_L$\'yi ve $v_A$\'yı bul.', steps: [
        ['Bobin 3 A\'lik akımını korur.', r`i_L(0^+) = 3\ \text{A}`],
        ['$R_1$ artık hiçbir yere gitmiyor. Akım bobine $R_2$ üzerinden, **yukarı** doğru döner.', r`v_A(0^+) = -3\times12 = -36\ \text{V}`, 'R2 R 0,0 0,4 12 flip\nR3 R 0,0 5,0 4 i="i_L" flip\nLs I 5,0 5,4 3 name=""\nW 0,4 5,4\nN 0,0 A t', 'Açıldıktan sonraki sıfır artı anı: bobin 3 amperlik bir kaynak gibi davranıyor ve akımını 12 ohm ile 4 ohmdan geçiriyor'],
        ['Bobin şimdi seri bağlı $R_3$ ve $R_2$\'yi görür.', r`\tau = \frac{80}{4+12} = 5\ \text{ms}`],
        ['Kaynak kalmadı, bu yüzden ikisi de sıfıra gider.', r`i_L = 3\,e^{-t/5\,\text{ms}}\ \text{A},\qquad v_A = -36\,e^{-t/5\,\text{ms}}\ \text{V}`],
      ] },
      { trap: r`Burada devreye alma (10 ms) ve kapatma (5 ms) zaman sabitleri farklıdır. Her anahtarlamadan sonra bobinden devreye **yeniden** bak.` },
      { ask: { q: '60 mH\'lik bir bobin bir düğüme bağlı. Bu düğümden 12 V\'luk bir kaynağa 6 Ω, toprağa 3 Ω gidiyor. τ kaçtır?', ans: 30, unit: 'ms', why: 'Kaynak kapalı: 6 Ω ve 3 Ω paralel, 2 Ω eder. 60 mH / 2 Ω = 30 ms.' } },
    ] },
    { title: 'RL ve RC yan yana', body: [
      'Artık iki depolama elemanını da tanıyorsun. Sonuçları yan yana koy. Bazı sözcükleri değiştirince soldaki her satır sağdakine dönüşür. Buna **ikilik** denir.',
      { table: [['', 'Kondansatör', 'İndüktör'], ['Yasa', r`$i = C\,\frac{dv}{dt}$`, r`$v = L\,\frac{di}{dt}$`], ['Enerji', r`$\frac12Cv^2$`, r`$\frac12Li^2$`], ['Sıçrayamaz', 'gerilim', 'akım'], ['Sıçrayabilir', 'akım', 'gerilim'], ['$0^+$ anında yerine çiz', 'gerilim kaynağı $v_C(0^-)$', 'akım kaynağı $i_L(0^-)$'], ['Boşsa $0^+$ anında', 'kısa devre', 'açık devre'], ['DC kalıcı durum', 'açık devre', 'kısa devre'], ['Seri', 'tersler toplanır', '$L_1+L_2$'], ['Paralel', '$C_1+C_2$', 'tersler toplanır'], [r`Zaman sabiti`, r`$R_{th}C$`, r`$L/R_{th} = G_{th}L$`], ['Son değer', '$V_{th}$', '$I_N$'], ['Enerjiyi saklamak için', 'devreyi açmak', 'bobini kısa devre etmek']] },
      r`Burada $G = 1/R$ iletkenliktir. İkil dünyada $R$'nin rolünü üstlenir. $R$'nin bir kez payda, bir kez paydada görünmesinin nedeni budur.`,
      { h: 'Değiştirme listesi' },
      { eq: r`v\Leftrightarrow i,\qquad C\Leftrightarrow L,\qquad R\Leftrightarrow G,\qquad \text{seri}\Leftrightarrow\text{paralel}` },
      { fig: 'V1 V 0,0 0,4 V_{th} flip name=""\nR1 R 0,0 7,0 R name="" v="v_R"\nC1 C 7,0 7,4 C name="" v="v_C"\nW 0,4 7,4', alt: 'Seri bağlı gerilim kaynağı, R direnci ve C kondansatörü', cap: 'Gerilim kaynağı, R ve C seri.' },
      { fig: 'I1 I 0,4 0,0 I_N flip name=""\nW 0,0 9,0\nR2 R 4.5,0 4.5,4 G name="" i="i_R"\nL1 L 9,0 9,4 L name="" i="i_L"\nW 0,4 9,4', alt: 'Paralel bağlı akım kaynağı, G iletkenliği ve L indüktörü', cap: 'İkili: akım kaynağı, G ve L paralel.' },
      { derive: [
        [r`V_{th} = v_R+v_C \qquad\Leftrightarrow\;\; I_N = i_R+i_L`, 'Birinci devrenin çevresinde KGY, ikincinin üst düğümünde KAY.'],
        [r`v_R = R\,C\,\frac{dv_C}{dt} \qquad\Leftrightarrow\;\; i_R = G\,L\,\frac{di_L}{dt}`, 'Eleman yasasıyla birlikte Ohm yasası. İkinci devrede $R$ ve $L$\'nin gerilimi ortaktır, $v = L\\frac{di_L}{dt}$ ve $i_R = Gv$.'],
        [r`RC\,\frac{dv_C}{dt}+v_C = V_{th} \qquad\Leftrightarrow\;\; GL\,\frac{di_L}{dt}+i_L = I_N`, 'Başka harflerle aynı denklem. Öyleyse çözüm de aynı.'],
      ], title: 'Neden işe yarıyor?' },
      r`İkiliği kendini kontrol etmek için kullan. Yüklü bir kondansatörü kısa devre etmenin çok büyük bir akım verdiğini biliyorsun. İkil cümle: akım taşıyan bir bobinin devresini açmak çok büyük bir gerilim verir. Bir dirençle birleştirilen iki kondansatörde yük hapsolabildiğini biliyorsun. İkili: paralel iki bobinde, dolaşan bir akım hapsolabilir.`,
      { trap: r`İkilik, seri ile paraleli de değiştirir. “Gerilim kaynağında R ile seri C”nin ikili, “akım kaynağında R ile paralel L”dir, “R ile seri L” değildir.` },
      { ask: { q: 'Bir kondansatör bir direnç üzerinden boşalıyor, sonra direnç iki katına çıkarılıyor. Boşalma iki kat uzun sürüyor. Bir bobinin çevresindeki direnç iki katına çıkarılırsa bobin akımına ne olur?', options: ['İki kat yavaş söner', 'İki kat hızlı söner', 'Süre değişmez'], answer: 1, why: r`$\tau = L/R$. Direnç büyüyünce karşı koyan gerilim büyür, akım daha hızlı düşer.`, wrong: ['Bu, RC için geçerlidir. Burada $R$ paydadadır.', '', r`$\tau = L/R$, $R$'ye bağlıdır.`] } },
      r`Peki bir devrede hem bobin **hem de** kondansatör varsa? O zaman enerji ikisi arasında gidip gelebilir ve tek bir üstel fonksiyon artık yetmez. Bu, [3. dersin](#/lesson/t3) konusu. Önce [2. ders](#/lesson/t2) birinci dereceden devreleri daha ileri götürür: bağımlı kaynaklar, darbeler ve art arda anahtarlamalar.`,
    ] },
  ],
  recall: [
    ['İndüktörün yasası', r`$v = L\,\frac{di}{dt}$, akım oku + işaretli uçtan girer.`],
    ['Faraday yasası ne der?', r`Değişen akı gerilim oluşturur: sarım başına $v = \frac{d\Phi}{dt}$. Sabit akı gerilim oluşturmaz.`],
    ['Bir henry, başka birimlerle', '1 H = 1 V·s/A. Akım saniyede bir amper değişince bir volt.'],
    ['Bobinin geriliminden akımını nasıl bulursun?', r`$i(t) = i(0)+\frac1L\times$ $v$'nin altındaki alan.`],
    ['Bobinde depolanan enerji', r`$\tfrac12Li^2$. Yalnızca şu anki akıma bağlıdır.`],
    ['Seri ve paralel indüktörler', 'Dirençler gibi: seride toplanır, paralelde tersleri toplanır.'],
    ['DC kalıcı durumda bobin', 'Kısa devre: 0 V, herhangi bir akım.'],
    ['Bobindeki akım neden sıçrayamaz?', r`Sıçrama için sonsuz gerilim ($v = L\,\Delta i/\Delta t$) veya sonsuz güç gerekirdi, çünkü $\frac12Li^2$ sıfır sürede değişmiş olurdu.`],
    ['$0^+$ anında bobinin yerine ne konur?', r`Değeri $i_L(0^-)$ olan bir akım kaynağı. Bobin boşsa: açık devre.`],
    ['$I_0$ akımı taşıyan bir bobin kapatılıyor ve akımı bir $R_p$ direncinden geçiyor. $0^+$ anında gerilim nedir?', r`$I_0R_p$, işareti önceki gerilimin tersi. Kaynak geriliminin önemi yoktur.`],
    ['Serbest geçiş diyodu ne yapar?', 'Anahtar açılınca bobin akımına 0 V ile bir yol sağlar. Anahtar da yalnızca kaynak gerilimini görür.'],
    ['RL devresinin zaman sabiti', r`$\tau = L/R_{th}$, kaynaklar kapalıyken bobinin gördüğü dirençle.`],
    ['Direncin büyümesi RL geçici rejimini hızlandırır mı, yavaşlatır mı?', 'Hızlandırır. Daha çok direnç, karşı koyan daha büyük bir gerilim demektir.'],
    ['DC kaynaklarla bobinin son akımı', r`Çevresindeki devrenin kısa devre akımı $I_N = V_{th}/R_{th}$.`],
    ['“Kondansatör gerilimi sıçrayamaz” cümlesinin ikili', 'İndüktör akımı sıçrayamaz.'],
  ],
  formulas: [
    ['İndüktör yasası', r`v = L\,\frac{di}{dt}`, 'Pasif işaret kuralı.'],
    ['Gerilimden akım', r`i(t) = i(0)+\frac1L\int_0^t v\,dt`, 'İntegral, v\'nin altındaki alandır.'],
    ['Depolanan enerji', r`w = \tfrac12L\,i^2`, 'Her an.'],
    ['Seri', r`L = L_1+L_2+\dots`, 'Bobinler arasında manyetik bağlaşım yok.'],
    ['Paralel', r`\frac1L = \frac1{L_1}+\frac1{L_2}+\dots`, 'Manyetik bağlaşım yok.'],
    ['Akımın bölünmesi', r`i_1 = i\,\frac{L_2}{L_1+L_2}`, 'İkisi de sıfırdan başlamış paralel iki bobin.'],
    ['Süreklilik', r`i_L(0^+) = i_L(0^-)`, 'Bütün gerilimler sonlu olduğunda.'],
    ['Zaman sabiti', r`\tau = \frac{L}{R_{th}}`, 'Bağımsız kaynaklar kapalıyken bobinin gördüğü R.'],
    ['Azalma', r`i = I_0\,e^{-Rt/L}`, 'Anahtarlamadan sonra kaynak yok.'],
    ['Kaynaklı', r`i_L = I_N+[i_L(0)-I_N]\,e^{-t/\tau}`, 'DC kaynaklar, tek bobin.'],
    ['Kapatma anındaki gerilim', r`|v| = I_0\,R_p`, 'R_p, bobin akımına kalan yoldur.'],
    ['Kapattıktan sonraki ısı', r`w_R = \tfrac12L\,I_0^2`, 'Seri dirençler R oranında paylaşır.'],
  ],
  problems: [
    { level: 1, title: 'Akım grafiği okumak', text: 'Grafik, 20 mH\'lik bir bobinin akımını gösteriyor. $v$ geriliminin + işareti, akımın girdiği uçtadır.',
      plot: { x: [0, 14], y: [-2, 4], xl: 't (ms)', yl: 'i (A)', alt: 'Akım 6 milisaniyede 0\'dan 3 ampere yükseliyor, 10 milisaniyeye kadar 3 amperde kalıyor, 12 milisaniyede eksi 1 ampere düşüyor ve orada kalıyor', series: [{ pts: [[0, 0], [6, 3], [10, 3], [12, -1], [14, -1]] }], marks: [{ x: 6, y: 3, label: '(6 ms, 3 A)', side: 't' }, { x: 12, y: -1, label: '(12 ms, −1 A)', side: 'b' }] },
      ask: [{ q: '$t = 3$ ms anında $v$ kaçtır?', ans: 10, unit: 'V' }, { q: '$t = 11$ ms anında $v$ kaçtır?', ans: -40, unit: 'V' }, { q: '$t = 8$ ms anında ne kadar enerji depolanmıştır?', ans: 90, unit: 'mJ' }],
      hints: ['Düz bir parçada gerilim = $L$ × yükselme ÷ süre.', 'mH × A ÷ ms = V.'],
      steps: [['0\'dan 6 ms\'ye kadar akım 3 A artar.', r`v = 20\ \text{mH}\times\frac{3\ \text{A}}{6\ \text{ms}} = 10\ \text{V}`], ['10 ms ile 12 ms arasında 3 A\'den −1 A\'e gider. Bu, −4 A\'lik bir değişimdir.', r`v = 20\times\frac{-4}{2} = -40\ \text{V}`], ['8 ms\'de akım yatay, bu yüzden gerilim sıfır. Enerji ise sıfır değil.', r`w = \tfrac12\times20\ \text{mH}\times3^2 = 90\ \text{mJ}`]],
      check_note: 'Alanlar: 6 ms boyunca +10 V, 60 mV·s eder. 2 ms boyunca −40 V, −80 mV·s eder. Toplam −20 mV·s. Bunu 20 mH\'ye bölünce −1 A, yani son akım çıkar.',
      check: ({ sim }) => { const f = t => t < 0 ? 0 : t < 6e-3 ? 500 * t : t < 10e-3 ? 3 : t < 12e-3 ? 3 - 2000 * (t - 10e-3) : -1; const s = sim('I1 I 0,4 0,0 1\nW 0,0 4,0\nL1 L 4,0 4,4 20m\nW 0,4 4,4\nGND 0,4\nN 0,0 A', { I1: { val: f } }).tran({ T: 14e-3, n: 7000, events: [6e-3, 10e-3, 12e-3] }); return [s.vAt(3e-3, 'A'), s.vAt(11e-3, 'A'), .01 * s.iAt(8e-3, 'L1') ** 2 * 1e3]; } },
    { level: 1, title: 'Uzun süre sonra', text: 'Devre uzun süredir bağlı.',
      fig: 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 4,0 4\nL1 L 4,0 8,0 30m i="i_L" flip\nR2 R 8,0 8,4 8\nR3 R 8,0 12,0 5\nC1 C 12,0 12,4 100u v="v_C\u00a0"\nW 0,4 12,4\nGND 0,4', alt: '24 volt kaynak, 4 ohm, 30 milihenrylik bobin, sonra toprağa 8 ohm ve toprağa 5 ohm ile 100 mikrofaradlık bir kol',
      ask: [{ q: 'Bobin akımı $i_L$ kaçtır?', ans: 2, unit: 'A' }, { q: '$v_C$ kaçtır?', ans: 16, unit: 'V' }, { q: 'Bobinde ve kondansatörde toplam ne kadar enerji depolanmıştır?', ans: 72.8, unit: 'mJ' }],
      hints: ['Bobin: tel. Kondansatör: açık devre.', 'Hangi direnç akım taşımaz?'],
      steps: [['Bobini tel, kondansatörü açık devre olarak çiz. 5 Ω\'luk direnç açık devreye gider ve akım taşımaz.', r`i_L = \frac{24}{4+8} = 2\ \text{A}`, 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 4,0 4\nW 4,0 8,0\nR2 R 8,0 8,4 8 i="i_L"\nR3 R 8,0 12,0 5\nCo OPEN 12,0 12,4 v="v_C"\nW 0,4 12,4', 'Kalıcı durum devresi: bobinin yerinde tel, kondansatörün yerinde açık devre'], ['Kondansatörün gerilimi, 8 Ω\'luk direncinkine eşittir.', r`v_C = 2\times8 = 16\ \text{V}`], ['Enerjiler.', r`w_L = \tfrac12\times30\times2^2 = 60\ \text{mJ},\qquad w_C = \tfrac12\times0.1\times16^2 = 12.8\ \text{mJ}`], ['Toplam:', r`60+12.8 = 72.8\ \text{mJ}`]],
      check: ({ sim }) => { const d = sim().dc(), i = d.i('L1'), v = d.vd('C1'); return [i, v, (.015 * i * i + 5e-5 * v * v) * 1e3]; } },
    { level: 1, title: 'Tek bir sönme', text: '0.3 H\'lik bir bobin 2 A taşırken $t=0$ anında 60 Ω\'luk bir dirence bağlanıyor. Devrede kaynak kalmıyor.',
      fig: 'L1 L 0,0 0,4 300m flip ic=-2\nW 0,0 5,0\nR1 R 5,0 5,4 60 i="i"\nW 0,4 5,4', alt: 'Tek çevrede 300 milihenrylik bobin ve 60 ohm direnç, i akımı dirençten aşağı',
      ask: [{ q: 'Zaman sabiti kaçtır?', ans: 5, unit: 'ms' }, { q: 'İlk anda direncin gerilimi kaçtır?', ans: 120, unit: 'V' }, { q: '$t = 10$ ms anında $i$ kaçtır?', ans: 0.2707, unit: 'A' }, { q: 'Enerjinin yarısı ne zaman gitmiş olur?', ans: 1.733, unit: 'ms' }],
      hints: ['Akım sıçrayamaz, bu yüzden $0^+$ anında hâlâ 2 A\'dir.', 'Enerjinin yarısı, akımın yarısı demek değildir. Enerji $i^2$ ile orantılıdır.'],
      steps: [['Zaman sabiti.', r`\tau = \frac{300\ \text{mH}}{60\ \Omega} = 5\ \text{ms}`], ['İlk anda akım hâlâ 2 A\'dir.', r`v = 2\times60 = 120\ \text{V}`], ['10 ms, iki zaman sabitidir.', r`i = 2\,e^{-2} = 0.271\ \text{A}`], ['Enerji, akımın karesiyle azalır.', r`\frac{w}{w_0} = e^{-2t/\tau} = \tfrac12`], ['Logaritma al.', r`t = \frac{\tau\ln2}{2} = \frac{5\times0.693}{2} = 1.73\ \text{ms}`]],
      check: ({ sim }) => { const s = sim(null || 'L1 L 0,0 0,4 300m ic=-2\nW 0,0 5,0\nR1 R 5,0 5,4 60\nW 0,4 5,4\nGND 0,4').tran({ T: 40e-3, n: 16000, ic: true }), i = s.i('R1'); return [cross(s.t, i, 2 / Math.E) * 1e3, i[0] * 60, i[4000], cross(s.t, i.map(x => x * x), 2) * 1e3]; } },
    { level: 2, title: 'Bırakması gereken röle', text: 'Röle, bir mıknatıs bobininin hareket ettirdiği anahtardır. Bu bobin 90 mH ve 30 Ω. Uzun süredir çalışıyor. $t=0$ anında S anahtarı açılıyor. Diyot ideal. Bobin akımı 0.1 A\'e düşünce röle bırakıyor.',
      fig: 'V1 V 0,0 0,6 12 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 name="S" show="t = 0"\nW 4,0 9,0\nR1 R 5,0 5,3 30 i="i_L"\nL1 L 5,3 5,6 90m\nR2 R 9,0 9,3 60\nD1 D 9,6 9,3 name="D"\nW 0,6 9,6\nGND 0,6\nN 5,0 A', alt: '12 volt kaynak ve anahtarla A düğümüne. A\'dan toprağa 30 ohm ve 90 milihenrylik bobin. Yine A\'dan, anodu toprakta olan bir diyotla seri 60 ohm direnç.',
      ask: [{ q: 'Anahtar açılmadan önce bobin akımı kaçtır?', ans: 0.4, unit: 'A' }, { q: '$t=0^+$ anında açık anahtar hangi gerilime dayanmak zorundadır?', ans: 36, unit: 'V' }, { q: 'Anahtar açıldıktan ne kadar sonra röle bırakır?', ans: 1.386, unit: 'ms' }, { q: '60 Ω\'luk direncin yerine tel konsaydı bu ne kadar sürerdi?', ans: 4.159, unit: 'ms' }, { q: 'Anahtar açıldıktan sonra 60 Ω\'luk direnç ne kadar ısı alır?', ans: 4.8, unit: 'mJ' }],
      hints: ['Anahtar açılmadan önce diyot kesimdedir. Üzerinde hangi gerilim var?', 'Anahtar açıldıktan sonra 0.4 A, diyottan ve 60 Ω\'luk dirençten yukarı akar. Bu durumda A\'nın gerilimi kaçtır?', 'İki direnç aynı akımı taşır, bu yüzden ısıyı 30 : 60 oranında paylaşır.'],
      steps: [
        ['**Önce.** A +12 V\'ta, bu yüzden diyot akımı durdurur. Bobin bir tel.', r`i_L = \frac{12}{30} = 0.4\ \text{A}`],
        ['**$0^+$ anında.** Bobin hâlâ 0.4 A taşır. Akım, diyottan (0 V) ve 60 Ω\'luk dirençten yukarı döner. Bu direncin üst ucu negatif uçtur.', r`v_A = -0.4\times60 = -24\ \text{V}`, 'W 0,0 9,0\nR1 R 0,0 0,3 30 flip\nL1 L 0,3 0,6 90m flip\nR2 R 9,0 9,3 60\nD1 D 9,6 9,3 name="D"\nW 0,6 9,6\nN 0,0 A t\nT 4.5,3 "çevrede 0.4 A"', 'Anahtar açıldıktan sonraki çevre: bobin, diyot ve 60 ohm'],
        ['Sol kontak 12 V\'ta, sağ kontak −24 V\'tadır.', r`v_S = 12-(-24) = 36\ \text{V}`],
        ['**Azalma.** Toplam 90 Ω\'luk tek bir çevre.', r`\tau = \frac{90}{30+60} = 1\ \text{ms}`],
        ['0.4 A\'den 0.1 A\'e.', r`t = 1\times\ln\frac{0.4}{0.1} = 1.386\ \text{ms}`],
        ['Yalnızca diyot olsaydı geriye bobinin 30 Ω\'u kalırdı.', r`\tau = \frac{90}{30} = 3\ \text{ms},\qquad t = 3\,\ln4 = 4.159\ \text{ms}`],
        ['**Isı.** Bobinin başlangıç enerjisi:', r`w = \tfrac12\times90\times0.4^2 = 7.2\ \text{mJ}`],
        ['60 Ω\'luk direnç kendi payını alır.', r`7.2\times\frac{60}{90} = 4.8\ \text{mJ}`],
      ],
      check_note: 'Direnç röleyi üç kat hızlandırır, çünkü çevrenin direnci üç katına çıkmıştır. Bedelini anahtar, 12 V yerine 36 V görerek öder.',
      check: ({ sim }) => { const s = sim().tran({ T: 12e-3, n: 24000 }), i = s.i('L1'), f = s.frames[0], q = sim({ R2: 1e-3 }).tran({ T: 12e-3, n: 6000 }); let w = 0; const g = s.i('R2'); for (let k = 1; k < g.length; k++) w += 30 * (g[k] ** 2 + g[k - 1] ** 2) * (s.t[k] - s.t[k - 1]); return [sim().dc().i('L1'), f.vd('S1'), cross(s.t, i, .1) * 1e3, cross(q.t, q.i('L1'), .1) * 1e3, w * 1e3]; } },
    { level: 2, title: 'Bobini besleyen düğümü yüklemek', text: 'Anahtar uzun süredir açık. $t=0$ anında kapanıyor ve $R_2$\'yi bağlıyor.',
      fig: 'V1 V 0,0 0,6 30 flip name=""\nR1 R 0,0 5,0 10\nR2 R 5,0 5,3 10 i="i_2"\nS1 SW 5,3 5,6 state=open at=0 name="S" show="t = 0"\nR3 R 5,0 10,0 5\nL1 L 10,0 10,6 50m i="i_L"\nW 0,6 10,6\nGND 0,6\nN 5,0 A', alt: '30 volt, 10 ohm ile A düğümüne. A\'dan toprağa anahtarla seri 10 ohm. Yine A\'dan toprağa 50 milihenrylik bobinle seri 5 ohm.',
      ask: [{ q: 'Anahtar kapanmadan hemen önce $i_L$ kaçtır?', ans: 2, unit: 'A' }, { q: 'Anahtar kapandıktan hemen sonra A düğümünün gerilimi kaçtır?', ans: 5, unit: 'V' }, { q: 'Anahtar kapandıktan sonra zaman sabiti kaçtır?', ans: 5, unit: 'ms' }, { q: '$t = 5$ ms anında $i_2$ kaçtır?', ans: 0.658, unit: 'A' }, { q: 'Bobin sonunda ne kadar enerji vermiş olur?', ans: 43.75, unit: 'mJ' }],
      hints: ['$0^+$ anında bobini 2 A\'lik bir akım kaynağı olarak çiz ve A\'da KAY yaz.', 'Son durum için bobini tel olarak çiz: o zaman 5 Ω ve 10 Ω paraleldir.'],
      steps: [
        ['**Önce.** Tek çevre, bobin = tel.', r`i_L = \frac{30}{10+5} = 2\ \text{A}`],
        ['**Başlangıç.** Bobin 2 A\'lik bir kaynak. A\'da KAY: $R_1$\'den gelen akım, çıkan akıma eşittir.', r`\frac{30-v_A}{10} = \frac{v_A}{10}+2`, 'V1 V 0,0 0,4 30 flip name=""\nR1 R 0,0 5,0 10\nR2 R 5,0 5,4 10 i="i_2"\nR3 R 5,0 10,0 5\nLs I 10,0 10,4 2 name=""\nW 0,4 10,4\nN 5,0 A t', 'Sıfır artı anı: bobin 2 amperlik kaynak olarak çizilmiş'],
        ['10 ile çarp ve çöz.', r`30-v_A = v_A+20 \qquad\Rightarrow\; v_A = 5\ \text{V},\qquad i_2(0^+) = 0.5\ \text{A}`],
        ['**τ.** Kaynak kapalı. Bobinden bakınca: 5 Ω, sonra paralel iki 10 Ω\'luk direnç.', r`R_{th} = 5+5 = 10\ \Omega,\qquad \tau = \frac{50}{10} = 5\ \text{ms}`],
        ['**Son.** Bobin = tel. A\'da Thévenin: 5 Ω\'un arkasında 15 V, 5 Ω\'u besliyor.', r`i_L(\infty) = \frac{15}{5+5} = 1.5\ \text{A},\qquad v_A = 1.5\times5 = 7.5\ \text{V}`],
        ['Demek ki $i_2$, 0.5 A\'den 0.75 A\'e gider.', r`i_2(5\,\text{ms}) = 0.75-0.25\,e^{-1} = 0.658\ \text{A}`],
        ['Önceki ve sonraki **enerji**.', r`\tfrac12\times50\times(2^2-1.5^2) = 43.75\ \text{mJ}`],
      ],
      check_note: r`$0^+$ anında bobin gerilimi: $v_A-5\times2 = -5$ V, yani akım $5/0.05 = 100$ A/s hızla azalır. Formül de aynısını verir: 0.5 A'lik fark, bölü 5 ms.`,
      check: ({ sim }) => { const s = sim().tran({ T: .08, n: 32000 }), i = s.i('L1'), a = i[0], b = i[i.length - 1]; return [sim().dc().i('L1'), s.frames[0].v('A'), tauOf(s.t, i) * 1e3, s.iAt(5e-3, 'R2'), 25 * (a * a - b * b)]; } },
    { level: 2, title: 'Üç bobin ve bir kare darbe', text: 'Bütün bobinler akımsız başlıyor. Kaynak $t=0$\'dan 5 ms\'ye kadar +12 V veriyor. Sonra −8 V\'a geçiyor ve orada kalıyor.',
      fig: 'V1 V 0,0 0,4 v_s flip name=""\nL1 L 0,0 5,0 10m i="i"\nL2 L 5,0 5,4 30m i="i_2"\nW 5,0 10,0\nL3 L 10,0 10,4 60m i="i_3"\nW 0,4 10,4\nGND 0,4\nN 5,0 A', alt: 'v_s gerilim kaynağı, 10 milihenrylik bobini ve ona seri bağlı, birbirine paralel 30 ve 60 milihenrylik bobinleri besliyor',
      ask: [{ q: 'Kaynak hangi tek indüktansı görür?', ans: 30, unit: 'mH' }, { q: '$i$\'nin en büyük değeri kaçtır?', ans: 2, unit: 'A' }, { q: 'O anda $i_2$ kaçtır?', ans: 1.333, unit: 'A' }, { q: 'İlk 5 ms boyunca A düğümünün gerilimi kaçtır?', ans: 8, unit: 'V' }, { q: '$i$ hangi $t$ anında yeniden sıfır olur?', ans: 12.5, unit: 'ms' }],
      hints: ['Bobinleri dirençler gibi indirge.', 'Bobinde sabit gerilim, doğru biçiminde değişen bir akım verir.', 'Geri dönüş için negatif alan, pozitif alana eşit olmalıdır.'],
      steps: [
        ['Önce paralel ikili, sonra seri.', r`\frac{30\times60}{90} = 20\ \text{mH},\qquad L = 10+20 = 30\ \text{mH}`, 'V1 V 0,0 0,4 v_s flip name=""\nL1 L 0,0 5,0 10m\nL2 L 5,0 5,4 20m name=""\nW 0,4 5,4\nN 5,0 A t', 'İndirgenmiş devre: 20 milihenryle seri 10 milihenry'],
        ['Akım 5 ms boyunca bir doğru üzerinde yükselir.', r`i(5\,\text{ms}) = \frac{12\times5}{30} = 2\ \text{A}`],
        ['Bundan sonra gerilim negatiftir, akım azalır. Tepe değeri 2 A\'dir. İki bobin arasında bölünür, küçük olan daha çok alır.', r`i_2 = 2\times\frac{60}{30+60} = 1.333\ \text{A}`],
        ['Gerilim, indüktanslarla orantılı bölünür.', r`v_A = 12\times\frac{20}{30} = 8\ \text{V}`],
        ['Sıfıra dönmek için −8 V ile −60 V·ms gerekir.', r`\frac{60}{8} = 7.5\ \text{ms} \qquad\Rightarrow\; t = 5+7.5 = 12.5\ \text{ms}`],
      ],
      check_note: r`$i_2$ tek başına: 30 mH üzerinde 5 ms boyunca 8 V, $\frac{8\times5}{30} = 1.333$ A verir. Öbür bobin $\frac{8\times5}{60} = 0.667$ A alır. İkisi birlikte 2 A taşır.`,
      check: ({ sim }) => { const s = sim('V1 V 0,0 0,4 1\nL1 L 0,0 5,0 10m\nL2 L 5,0 5,4 30m\nW 5,0 10,0\nL3 L 10,0 10,4 60m\nW 0,4 10,4\nGND 0,4\nN 5,0 A', { V1: { val: t => t < 0 ? 0 : t < 5e-3 ? 12 : -8 } }).tran({ T: 14e-3, n: 14000, events: [5e-3], ic: true }), i = s.i('L1'), m = Math.max(...i), k = i.indexOf(m); return [12 / ((i[2000] - i[1000]) / 1e-3) * 1e3, m, s.i('L2')[k], s.vAt(2e-3, 'A'), cross(s.t.slice(k), i.slice(k), 0) * 1e3]; } },
    { level: 3, title: 'Bir anahtar, iki depolama elemanı', text: 'Anahtar uzun süredir açık. $t=0$ anında kapanıyor ve A düğümünü doğrudan toprağa bağlıyor. $i_S$ akımı anahtardan aşağı doğru sayılıyor.',
      fig: 'V1 V 0,0 0,6 24 flip name=""\nR1 R 0,0 4,0 4\nW 4,0 12,0\nR2 R 4,0 4,3 20\nC1 C 4,3 4,6 500u v="v_C\u00a0"\nS1 SW 8,0 8,6 state=open at=0 name="S" show="t = 0"\nR3 R 12,0 12,3 8\nL1 L 12,3 12,6 400m i="i_L"\nW 0,6 12,6\nGND 0,6\nN 4,0 A', alt: '24 volt kaynak ve 4 ohm ile A düğümüne. A\'dan toprağa üç kol: 500 mikrofaradla 20 ohm, bir anahtar ve 400 milihenryle 8 ohm.',
      ask: [{ q: 'Kapanmadan hemen önce $i_L$ kaçtır?', ans: 2, unit: 'A' }, { q: 'Kapanmadan hemen önce $v_C$ kaçtır?', ans: 16, unit: 'V' }, { q: 'Kapandıktan hemen sonra $i_S$ kaçtır?', ans: 4.8, unit: 'A' }, { q: '$t = 20$ ms anında $i_S$ kaçtır?', ans: 4.768, unit: 'A' }, { q: '$i_S$ önce biraz düşer, sonra yükselir. En küçük değerini hangi anda alır?', ans: 8.664, unit: 'ms' }],
      hints: ['Kapalı anahtar A\'yı 0 V\'ta tutar. Bu yüzden üç kol artık birbirini etkilemez.', 'Bobin akımı A\'ya anahtardan **yukarı** geçerek döner. Kondansatör akımı ise anahtardan **aşağı** geçer.', 'En küçük değerde eğim sıfırdır. İki üstel terimin eğimleri birbirini götürmelidir.'],
      steps: [
        ['**Önce.** Bobin = tel, kondansatör = açık devre.', r`i_L = \frac{24}{4+8} = 2\ \text{A},\qquad v_C = v_A = 2\times8 = 16\ \text{V}`],
        ['**Sonra.** A 0 V\'ta tutulur. Devre, her biri anahtardan geçen üç bağımsız çevreye ayrılır.', r`i_1 = \frac{24-0}{4} = 6\ \text{A}\ \text{(sabit)}`, 'V1 V 0,0 0,6 24 flip name=""\nR1 R 0,0 4,0 4 i="i_1" flip\nW 4,0 12,0\nR2 R 4,0 4,3 20\nC1 C 4,3 4,6 500u\nW 8,0 8,6\nR3 R 12,0 12,3 8\nL1 L 12,3 12,6 400m i="i_L"\nW 0,6 12,6\nN 4,0 A t\nT 9.2,3 "i_S ↓"', 'Kapandıktan sonra anahtar, A\'dan toprağa bir tel'],
        ['Kondansatör 20 Ω üzerinden boşalır. Bu akım + levhadan çıkar, A\'ya gelir ve anahtardan aşağı iner.', r`\tau_C = 20\times0.5 = 10\ \text{ms},\qquad i_C = \frac{16}{20}\,e^{-t/10} = 0.8\,e^{-t/10}`],
        ['Bobin akımı kendi kolundan aşağı akar ve anahtardan **yukarı** döner.', r`\tau_L = \frac{400}{8} = 50\ \text{ms},\qquad i_L = 2\,e^{-t/50}`],
        ['A\'da KAY, $t$ ms cinsinden.', r`i_S = 6+0.8\,e^{-t/10}-2\,e^{-t/50}`],
        ['Başlangıçta:', r`i_S(0^+) = 6+0.8-2 = 4.8\ \text{A}`],
        ['20 ms anında:', r`i_S = 6+0.8\,e^{-2}-2\,e^{-0.4},\qquad i_S = 6+0.108-1.341 = 4.768\ \text{A}`],
        ['**En küçük değer.** Her terimin eğimi, değerinin $\\tau$\'suna bölümüdür, işareti de terstir.', r`-0.08\,e^{-t/10}+0.04\,e^{-t/50} = 0`],
        ['$0.08\\,e^{-t/50}$\'ye böl.', r`e^{-t/10+t/50} = \tfrac12 \qquad\Rightarrow\; e^{-0.08\,t} = \tfrac12`],
        ['Logaritma.', r`t = \frac{0.693}{0.08} = 8.66\ \text{ms}`],
      ],
      check_note: 'O anda $i_S = 6+0.336-1.682 = 4.65$ A, hem 4.8 A\'den hem 4.77 A\'den küçük. Sonunda depolanan bütün enerji gider ve $i_S = 6$ A olur.',
      check: ({ sim }) => { const d = sim().dc(), s = sim().tran({ T: .04, n: 40000 }), i = s.i('S1'); let k = 0; i.forEach((x, j) => { if (x < i[k]) k = j; }); return [d.i('L1'), d.vd('C1'), i[0], i[20000], s.t[k] * 1e3]; } },
    { level: 3, title: 'Boşalma yolu tasarlamak', text: r`Bir kaldırma mıknatısı 5 H ve 20 Ω, 100 V ile çalışıyor. Bir $R_d$ boşaltma direnci sürekli olarak ona paralel bağlı. S anahtarı uzun süre sonra açılıyor. İki kurala uyulmalı. Mıknatısın geriliminin büyüklüğü hiçbir zaman 400 V'u aşmamalı. Anahtar açıldıktan 0.2 s sonra akım, ilk değerinin en çok %5 kadarı olmalı.`,
      fig: 'V1 V 0,0 0,6 100 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 name="S" show="t = 0"\nW 4,0 9,0\nR1 R 5,0 5,3 20 i="i_L"\nL1 L 5,3 5,6 5\nRd R 9,0 9,6 R_d name=""\nW 0,6 9,6\nGND 0,6\nN 5,0 A', alt: '100 volt kaynak ve anahtarla A düğümüne, A\'dan toprağa 20 ohm ve 5 henrylik mıknatıs, ona paralel R_d boşaltma direnci',
      ask: [{ q: 'Birinci kurala uyan en büyük $R_d$ kaçtır?', ans: 80, unit: 'Ω' }, { q: 'İkinci kurala uyan en küçük $R_d$ kaçtır?', ans: 54.89, unit: 'Ω' }, { q: '$R_d = 80$ Ω seçiliyor. Anahtar açıldıktan sonra bu direnç ne kadar ısı alır?', ans: 50, unit: 'J' }, { q: 'Mıknatıs çalışırken bu $R_d$ ne kadar gücü boşa harcar?', ans: 125, unit: 'W' }, { q: '$R_d$ ile seri ideal bir diyot bu kaybı ortadan kaldırır. $R_d = 80$ Ω ve bu diyotla, $0^+$ anında açık anahtarın üzerinde hangi gerilim oluşur?', ans: 500, unit: 'V' }],
      hints: ['Anahtar açıldıktan hemen sonraki gerilim (akım) × $R_d$\'dir.', 'Zaman sabiti $5/(20+R_d)$\'dir. İkinci kuralı $\\tau$ için bir koşul olarak yaz.', 'Anahtar açıldıktan sonra diyot iletimdedir, bu yüzden $v_A$\'yı değiştirmez.'],
      steps: [
        ['Anahtar açılmadan önceki akım.', r`I_0 = \frac{100}{20} = 5\ \text{A}`],
        ['**Birinci kural.** $0^+$ anında akımın tamamı $R_d$\'den geçer. Bu, bütün sönme boyunca en büyük değerdir.', r`5\,R_d\le400 \qquad\Rightarrow\; R_d\le80\ \Omega`],
        ['**İkinci kural.** $20+R_d$ çevre direnciyle azalma.', r`e^{-0.2/\tau}\le0.05 \qquad\Rightarrow\; \tau\le\frac{0.2}{\ln20} = 0.06676\ \text{s}`],
        ['$\\tau = 5/(20+R_d)$\'yi yerine koy.', r`20+R_d\ge\frac{5}{0.06676} = 74.89 \qquad\Rightarrow\; R_d\ge54.9\ \Omega`],
        ['Demek ki 54.9 Ω ile 80 Ω arasındaki her değer olur.'],
        ['80 Ω için **ısı**. Depolanan enerji, sonra $R_d$\'nin 100 Ω\'luk çevredeki payı.', r`w = \tfrac12\times5\times5^2 = 62.5\ \text{J},\qquad 62.5\times\frac{80}{100} = 50\ \text{J}`],
        ['**Boşa giden güç.** Anahtar kapalıyken $R_d$\'nin üzerinde 100 V vardır.', r`p = \frac{100^2}{80} = 125\ \text{W}`],
        ['**Diyotla** (anot toprak tarafında), mıknatıs çalışırken $R_d$\'den akım geçmez. Anahtar açılınca diyot iletime geçer ve A −400 V\'a gider.', r`v_S = 100-(-400) = 500\ \text{V}`, 'V1 V 0,0 0,6 100 flip name=""\nS1 SW 0,0 4,0 state=open name="S"\nW 4,0 9,0\nR1 R 5,0 5,3 20 i="i_L"\nL1 L 5,3 5,6 5\nRd R 9,0 9,3 80 name="R_d"\nD1 D 9,6 9,3 name="D"\nW 0,6 9,6\nN 5,0 A t', 'Diyotla seri boşaltma direnci'],
      ],
      check_note: 'İki kural zıt yönlere çeker: hızlı olmak yüksek gerilim demektir. Mıknatısın indüktör geriliminin altındaki alan her zaman $L I_0 = 25$ V·s\'dir.',
      check: ({ sim }) => { const run = R => sim({ Rd: R }).tran({ T: .2, n: 2000 }); const bis = (f, a, b) => { for (let k = 0; k < 30; k++) { const m = (a + b) / 2; f(m) ? a = m : b = m; } return a; }; const a = bis(R => -run(R).frames[0].v('A') <= 400, 10, 300), b = bis(R => run(R).end.i('L1') > .25, 1, 300); const s = sim({ Rd: 80 }).tran({ T: .6, n: 12000 }), g = s.i('Rd'); let w = 0; for (let k = 1; k < g.length; k++) w += 40 * (g[k] ** 2 + g[k - 1] ** 2) * (s.t[k] - s.t[k - 1]); const q = sim('V1 V 0,0 0,6 100\nS1 SW 0,0 4,0 state=closed at=0\nW 4,0 9,0\nR1 R 5,0 5,3 20\nL1 L 5,3 5,6 5\nRd R 9,0 9,3 80\nD1 D 9,6 9,3\nW 0,6 9,6\nGND 0,6').tran({ T: .01, n: 100 }); return [a, b, w, sim({ Rd: 80 }).dc().p('Rd'), q.frames[0].vd('S1')]; } },
    { level: 4, title: 'Gitmek bilmeyen akım', text: r`İki bobin de ideal ve akımsız başlıyor. $S_1$ ve $S_2$ açık.

**1. adım.** $t=0$ anında $S_1$ kapanıyor. $i_1$ 4 A'e ulaşır ulaşmaz $S_1$ açılıyor ve aynı anda $S_2$ kapanıyor.

**2. adım.** Devre uzun süre kendi hâline bırakılıyor.

**3. adım.** Sonra $S_2$ kapalı kalırken $S_1$ yeniden kapanıyor.`,
      fig: 'V1 V 0,0 0,6 12 flip name=""\nR1 R 0,0 4,0 2\nS1 SW 4,0 7,0 state=open name="S_1"\nW 7,0 15,0\nR2 R 7,0 7,6 6\nL1 L 11,0 11,6 60m i="i_1"\nS2 SW 15,0 15,3 state=open name="S_2"\nL2 L 15,3 15,6 30m i="i_2"\nW 0,6 15,6\nGND 0,6\nN 7,0 A', alt: '12 volt kaynak, 2 ohm ve S1 anahtarıyla A düğümüne. A\'dan toprağa: 6 ohm, 60 milihenrylik bobin ve 30 milihenrylik bobinle seri S2 anahtarı.',
      ask: [{ q: '$i_1$ hangi anda 4 A\'e ulaşır?', ans: 43.94, unit: 'ms' }, { q: '2. adımın sonunda $i_1$ kaçtır?', ans: 2.667, unit: 'A' }, { q: '6 Ω\'luk direnç 2. adımda ne kadar ısı alır?', ans: 0.16, unit: 'J' }, { q: '3. adım başladıktan uzun süre sonra $i_2$ kaçtır?', ans: 1.333, unit: 'A' }, { q: '3. adım başladıktan ne kadar sonra $i_2$ sıfırdan geçer?', ans: 14.65, unit: 'ms' }],
      hints: ['1. adım sıradan bir kaynaklı RL devresidir. $L_1$\'in gördüğü $I_N$ ve $R_{th}$\'yi bul.', '2. adımda iki bobinin gerilimi her an aynıdır. Öyleyse $L_1\\,\\Delta i_1 = L_2\\,\\Delta i_2$. Sonunda da dirençten akım geçmez.', '$\\Delta i_1$ ile $\\Delta i_2$ arasındaki bağıntı 3. adımda da geçerlidir. Toplam akımla birlikte bölüşmeyi belirler.', '$i_1+i_2$ toplamı tek bir bobin görür: $L_1\\parallel L_2$. Onun $\\tau$\'su her şeyin $\\tau$\'sudur.'],
      steps: [
        ['**1. adım.** $L_1$\'den bakış: tel gibi davranan bobin kaynak akımının tamamını alır. Kaynak kapalıyken 2 Ω ve 6 Ω paraleldir.', r`I_N = \frac{12}{2} = 6\ \text{A},\qquad R_{th} = \frac{2\times6}{8} = 1.5\ \Omega,\qquad \tau = \frac{60}{1.5} = 40\ \text{ms}`],
        ['0 A\'den 6 A\'e doğru. Fark 6 A\'den 2 A\'e iner.', r`t = 40\,\ln\frac{6}{6-4} = 40\,\ln3 = 43.94\ \text{ms}`],
        ['**2. adım.** $L_1$ 4 A ile, $L_2$ 0 A ile başlar. Üç elemanın gerilimi ortaktır: $v$.', '', 'R2 R 0,0 0,4 6 flip\nW 0,0 9,0\nL1 L 5,0 5,4 60m i="i_1"\nL2 L 9,0 9,4 30m i="i_2"\nW 0,4 9,4\nN 0,0 A t', '2. adım: 6 ohm, 60 milihenry ve 30 milihenry paralel'],
        ['Aynı gerilim, aynı alan. Bu yüzden değişimler her an birbirine bağlıdır.', r`60\,(i_1-4) = 30\,(i_2-0) \qquad\Rightarrow\; i_2 = 2\,(i_1-4)`],
        ['Sonunda hiçbir şey değişmez, yani $v=0$ olur ve 6 Ω\'luk dirençten akım geçmez. A\'da KAY\'a göre geriye yalnızca iki bobinde dolaşan bir akım kalır.', r`i_1+i_2 = 0`],
        ['Birleştir.', r`i_1+2i_1-8 = 0 \qquad\Rightarrow\; i_1 = \tfrac83 = 2.667\ \text{A},\qquad i_2 = -2.667\ \text{A}`],
        ['**Isı** = önceki enerji − sonraki enerji. Son durumda bobinler boş değildir.', r`w_0 = \tfrac12\times0.06\times4^2 = 0.48\ \text{J}`],
        ['', r`w_1 = \tfrac12\times0.09\times2.667^2 = 0.32\ \text{J},\qquad w_R = 0.16\ \text{J}`],
        ['**3. adım.** Bobinlerin gerilimi yine ortaktır, bu yüzden aynı bağıntı hâlâ geçerlidir. Sonunda ikisi de teldir ve birlikte 6 A\'in tamamını alırlar.', r`i_1+i_2 = 6,\qquad i_2 = 2\,(i_1-4)`],
        ['Çöz. Alışılmış bölüşme kuralı (2 A ve 4 A) burada geçerli **değildir**, çünkü bobinler sıfırdan başlamadı.', r`3i_1 = 14 \qquad\Rightarrow\; i_1 = 4.667\ \text{A},\qquad i_2 = 1.333\ \text{A}`],
        ['**Zaman sabiti.** İkili, $\\frac{60\\times30}{90} = 20$ mH\'lik tek bir bobin gibi davranır ve 1.5 Ω görür.', r`\tau = \frac{20}{1.5} = 13.33\ \text{ms}`],
        ['$i_2$, −2.667 A\'den 1.333 A\'e gider.', r`i_2 = 1.333-4\,e^{-t/13.33\,\text{ms}}`],
        ['Sıfırdan geçiş.', r`t = 13.33\,\ln\frac{4}{1.333} = 14.65\ \text{ms}`],
      ],
      check_note: r`2. adımdaki ısı doğrudan da bulunabilir. Gerilim $-4\times6 = -24$ V'tan başlayıp $\tau = 20/6 = 3.33$ ms ile söner. $\frac{24^2}{6}\times\frac{3.33\ \text{ms}}{2} = 0.16$ J. Bu devre, [bir dirençle birleştirilen iki kondansatörün](#/lesson/s6/9) ikilidir: orada yük hapsolur, burada akım.`,
      check: ({ sim }) => { const base = 'V1 V 0,0 0,6 12\nR1 R 0,0 4,0 2\nS1 SW 4,0 7,0 state=open at=A1\nW 7,0 15,0\nR2 R 7,0 7,6 6\nL1 L 11,0 11,6 60m\nS2 SW 15,0 15,3 state=open at=A2\nL2 L 15,3 15,6 30m\nW 0,6 15,6\nGND 0,6'; const a = sim(base.replace('A1', '0').replace('A2', '9')).tran({ T: .06, n: 12000 }), t1 = cross(a.t, a.i('L1'), 4), t3 = .1; const s = sim(base.replace('A1', `0,${t1},${t3}`).replace('A2', `${t1}`)).tran({ T: .28, n: 56000 }), g = s.i('R2'), j = s.t.findIndex(t => t >= t3), k1 = s.t.findIndex(t => t > t1); let w = 0; const e = (x, y) => .03 * x * x + .015 * y * y; const i1 = s.i('L1'), i2 = s.i('L2'); w = .03 * 16 - e(i1[j - 1], i2[j - 1]); return [t1 * 1e3, i1[j - 1], w, i2[i2.length - 1], (cross(s.t.slice(j), i2.slice(j), 0) - t3) * 1e3]; } },
  ],
});
})();
