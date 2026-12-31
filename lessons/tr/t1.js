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
  s += '<path class="s" d="M108 72H60V186H130M264 128V186H230"/><path class="iarr" transform="translate(60 130) rotate(-90)" d="M6 0L-5-5V5z"/>' + tx(46, 135, 'i', 'ilab') + tx(180, 191, 'devreye', 'note') + tx(180, 14, 'alan çizgileri; her sarımdan geçen akı Φ', 'note');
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
  intro: 'İndüktör, telin sarılmasıyla elde edilen bir bobindir. Kondansatörün gerilime karşı gösterdiği davranışı indüktör akıma karşı gösterir: akım ani olarak değişemez, ancak zamanla değişir ve akım aktığı sürece indüktörde enerji depolanır. Bu derste indüktörün yasası türetilmekte, anahtarlama sırasındaki davranışı incelenmekte ve dirençler, DC kaynaklar ve tek bir bobin içeren bütün devrelerin çözümü ele alınmaktadır.',
  goals: [
    'Değişen bir akımın bobinde neden gerilim oluşturduğunu açıklamak',
    '$v = L\\,\\frac{di}{dt}$ yasasını iki yönde, eğim ve alan hesabıyla kullanmak',
    '$\\tfrac12Li^2$ enerjisini türetmek ve kullanmak',
    'Seri ve paralel indüktörlerin eşdeğerini bulmak, gerilimin ve akımın indüktörler arasındaki paylaşımını hesaplamak',
    'Hangi büyüklüklerin ani olarak değişebildiğini, hangilerinin değişemediğini belirlemek ve kanıtlamak',
    'Bir bobinin akımı kesildiğinde, akım yolu bir direnç veya diyot üzerinden tamamlanıyorsa oluşan gerilimi hesaplamak',
    'RL devrelerinde geçici durumu başlangıç değeri, son değer ve $\\tau = L/R$ ile çözmek',
    'RC devrelerine ait sonuçları RL devrelerine, RL devrelerine ait sonuçları RC devrelerine dönüştürmek',
  ],
  prereqs: [
    { title: 'Eğim ile alan arasındaki ters ilişki', body: [
      r`$i$'nin $t$'ye göre grafiğinin **eğimi**, $i$'nin ne kadar hızlı değiştiğini gösterir; artışın, bu artış için geçen süreye oranıdır. Grafik bir eğriyse eğim belirli bir an için tanımlanır ve $\frac{di}{dt}$ ile gösterilir. Birimi amper bölü saniyedir.`,
      { derive: [
        [r`\frac{di}{dt} = \frac{\Delta i}{\Delta t}`, 'Bağıntı, grafiğin doğrusal bir parçası için geçerlidir. Akım 2 ms içinde 1 A\'den 4 A\'e yükseliyorsa eğim 3 A / 2 ms = 1500 A/s\'dir.'],
        [r`\Delta i = \text{eğim}\times\Delta t`, 'Tersine, kısa bir süre içindeki eğim biliniyorsa değişim de hesaplanabilir.'],
        [r`\text{değişim} = \text{eğimin altındaki alan}`, 'Süre dar şeritlere bölünür. Her şeridin alanı eğim × genişlik çarpımıdır ve o şeritteki değişime eşittir. Bütün şeritlerin alanları toplanır.'],
      ], title: 'Grafikten eğimin, eğimden grafiğin bulunması' },
      'Bu derste yalnızca üç alan hesabı gereklidir:',
      { table: [['Şekil', 'Alan'], ['Dikdörtgen', 'yükseklik × genişlik'], ['Üçgen', '½ × yükseklik × genişlik'], ['Zaman ekseninin altındaki alan', 'negatif alınır']] },
      { ask: { q: 'Bir büyüklüğün eğimi 2 s boyunca saniyede 6, ardından 3 s boyunca saniyede −4\'tür. Büyüklüğün başlangıç değeri 1 olduğuna göre son değeri kaçtır?', ans: 1, unit: '', why: '$1+6\\times2-4\\times3 = 1$. Zıt işaretli iki alanın toplamı sıfırdır.' } },
    ] },
    { title: 'Karesel bir büyüklüğün eğimi', body: [
      r`Bobinin enerjisini bulmak için, $i$ değişirken $i^2$'nin eğiminin bilinmesi gerekir. Kenarı $i$, alanı $i^2$ olan bir kare ele alınsın. Karenin kenarı çok küçük bir $\Delta i$ kadar artsın.`,
      { derive: [
        [r`(i+\Delta i)^2 = i^2+2i\,\Delta i+(\Delta i)^2`, 'Büyük karenin alanı; ilk karenin alanı, uzunluğu $i$ ve genişliği $\\Delta i$ olan iki şeridin alanı ve çok küçük bir köşe karesinin alanının toplamıdır.'],
        [r`\Delta(i^2) \approx 2i\,\Delta i`, 'Köşe karesinin alanı, çok küçük iki sayının çarpımıdır. $\\Delta i$ kenarın 0.001 katıysa köşenin alanı karenin alanının 0.000 001 katıdır. Bu alan, şeritlerin alanı yanında ihmal edilir.'],
        [r`\frac{d(i^2)}{dt} = 2i\,\frac{di}{dt}`, 'Değişimin gerçekleştiği $\\Delta t$ süresine bölünür.'],
      ] },
      { ask: { q: r`$i = 3$ A iken akım 5 A/s hızla artmaktadır. $i^2$'nin artış hızı saniyede kaç A²'dir?`, ans: 30, unit: '', why: r`$2\times3\times5 = 30$.` } },
    ] },
    { title: 'Üstel azalma: kısa tekrar', body: [
      r`Bu konu 1. Turun 6. dersinde [ayrıntılı olarak türetilmiştir](#/lesson/s6/0). Burada üç bilgi yeterlidir.`,
      r`- $e^{-t/\tau}$ eğrisi 1'den başlar ve 0'a yaklaşır. Eşit sürelerde aynı oranda azalır.
- Eğimi $-\frac1\tau e^{-t/\tau}$'dur; yani kendi değerinin $-\frac1\tau$ katıdır.
- $e^{-t/\tau} = x$ ise $t = \tau\ln\frac1x$ olur.`,
      { table: [['$t/\\tau$', '0', '0.5', '1', '2', '3', '5'], ['$e^{-t/\\tau}$', '1', '0.607', '0.368', '0.135', '0.050', '0.0067']] },
      r`Bir $x$ büyüklüğü $\frac{dx}{dt} = -\frac{x}{\tau}$ denklemini sağlıyorsa $x = x(0)\,e^{-t/\tau}$ olur. Boşalma olaylarının tümü bu bağıntıyla açıklanır.`,
    ] },
    { title: 'Kondansatör: kısa tekrar', body: [
      r`[5. derste](#/lesson/s5) kondansatörün $i = C\,\frac{dv}{dt}$ yasasına uyduğu ve $\frac12Cv^2$ enerjisini depoladığı gösterilmişti. Kondansatörün gerilimi ani olarak değişemez. DC kaynaklarla beslenen bir devrede uzun süre sonra kondansatör açık devredir. Bu özelliklerin her birinin, bu derste indüktör için bir karşılığı görülecektir.`,
    ] },
  ],
  sections: [
    { title: 'Bobinin davranışı', body: [
      'Akım taşıyan bir telin çevresinde manyetik alan oluşur. Düz bir telin alanı zayıftır. Tel bobin hâlinde sarıldığında bütün sarımların alanları bobinin içinde toplanır. Bobin böylece bir mıknatıs gibi davranır, ancak bu özellik yalnızca akım aktığı sürece vardır.',
      pic(360, 200, 'Yedi sarımlı bir bobin. i akımı soldan girmektedir. Kesikli alan çizgileri bobinin içinden geçmekte ve bobinin dışında kapanmaktadır.', 'Alan çizgileri kapalı eğrilerdir ve bobinin her sarımından geçer.', coilPic()),
      { h: 'Bir sarımdan geçen manyetik akı' },
      r`Manyetik alan çizgilerle gösterilir; alanın güçlü olduğu yerlerde çizgiler daha sıktır. Bir sarımdan geçen çizgilerin sayısı, **manyetik akının** $\Phi$ (fi) bir ölçüsüdür. Akının birimi weberdir (Wb). Bu derste akının hesaplanması gerekmez. Deneylerle elde edilmiş iki bilgi yeterlidir.`,
      r`**1. bilgi. Akı, akımla orantılıdır.** Akım iki katına çıktığında bobinin her noktasındaki alan da iki katına çıkar. (Bu bağıntı hava çekirdekli bobinler için, akım çok büyük olmadığı sürece demir çekirdekli bobinler için de geçerlidir.)`,
      r`**2. bilgi, Faraday yasası. Değişen akı gerilim oluşturur.** Bir sarımdan geçen akı değişirken sarımın uçları arasında, akının değişim hızına eşit bir gerilim oluşur: akı saniyede bir weber değişiyorsa gerilim bir volttur. Sabit bir akı, ne kadar büyük olursa olsun gerilim oluşturmaz.`,
      { derive: [
        [r`v_{\text{tek sarım}} = \frac{d\Phi}{dt}`, 'Faraday yasası. Buna göre 1 Wb = 1 V·s\'dir.'],
        [r`v = N\,\frac{d\Phi}{dt}`, '$N$ sarım, seri bağlı $N$ küçük kaynak gibi art arda bağlıdır. Bu nedenle sarımların gerilimleri toplanır.'],
        [r`N\Phi = L\,i`, '1. bilgiye göre toplam $N\\Phi$ akısı $i$ ile orantılıdır. Orantı sabiti $L$ ile gösterilir ve **indüktans** olarak adlandırılır.'],
        [r`v = \frac{d(Li)}{dt} = L\,\frac{di}{dt}`, '$L$ bobinin yapısıyla belirlenen bir sabittir; bu nedenle eğim ifadesinin dışına alınabilir. Elde edilen bağıntı indüktörün yasasıdır.'],
      ], title: 'Akıdan devre yasasına geçiş' },
      { key: r`$v = L\,\dfrac{di}{dt}$

$v$ ve $i$ pasif işaret kuralına uygun seçilir: $i$'nin oku, $v$'nin + işaretli ucundan girer. $L$'nin birimi **henry** olarak adlandırılır: 1 H = 1 V·s/A. İndüktansı bir henri olan bir bobinde akım saniyede bir amper değiştiğinde bir voltluk gerilim oluşur.` },
      { fig: 'L1 L 0,0 0,4 L name="" i="i" v="v\u00a0"', alt: 'İndüktör sembolü; akım oku, gerilimin artı işaretli ucundan girmektedir.' },
      { h: 'Gerilimin yönü' },
      r`$i$ artıyorsa $\frac{di}{dt}$ ve dolayısıyla $v$ pozitiftir; + uç, akımın girdiği uçtur. Bu durumda bobin, bir direnç gibi, artan akıma karşı koyar. $i$ azalıyorsa $v$ negatiftir; + uç, akımın **çıktığı** uçtur. Bu durumda bobin, bir pil gibi, akımı sürdürecek yönde etki eder. Kısaca, **bobin her zaman akımdaki değişime karşı koyar.** Bu kural Lenz yasası olarak bilinir.`,
      { iso: 'coil', alt: 'Hareketli demir çekirdekli bir bobin, bir anahtar ve bir ölçü aletinden oluşan deney düzeneği. Anahtar kapatıldığında akım yavaş yükselmekte, çekirdek bobinin içindeyken daha da yavaş yükselmektedir.', cap: 'Demir çekirdeği bobinin içine sürünüz ve anahtarı kapatınız. İndüktans büyüdükçe akımın yükselmesi daha uzun sürer.' },
      { h: 'İndüktansı belirleyen etkenler' },
      r`Sarım sayısı iki katına çıktığında alan iki katına çıkar ve bu alan iki kat fazla sarımdan geçer. Bu nedenle $L$, $N^2$ ile orantılıdır. Bobin kesitinin büyümesi ve demir çekirdek kullanılması da indüktansı artırır. Hava çekirdekli küçük bir bobinin indüktansı mikrohenri, demir çekirdekli bir bobininki milihenri, büyük bir elektromıknatısın sargısınınki ise birkaç henri düzeyindedir.`,
      { trap: r`Gerilim, akımın büyüklüğüne değil, akımın **değişim** hızına bağlıdır. Bir bobin 100 A taşırken gerilimi 0 V olabilir. Akımın sıfır olduğu bir anda ise gerilimi 100 V olabilir.` },
      { ask: { q: '50 mH\'lik bir bobinin akımı 10 ms içinde sabit hızla 4 A artmaktadır. Bobinin gerilimini bulunuz.', ans: 20, unit: 'V', why: r`$0.05\times\frac{4}{0.01} = 0.05\times400 = 20$ V.` } },
    ] },
    { title: 'v = L di/dt yasasının iki yönde kullanılması', body: [
      { video: 'inductor' },
      { h: 'Akımdan gerilimin bulunması: eğim' },
      'Akım grafiği parça parça incelenir. Her doğrusal parçada gerilim sabittir ve $L$ × eğim çarpımına eşittir. Yatay bir parçada gerilim sıfır, dik bir parçada ise büyüktür.',
      { explore: { title: 'Yükselen, sabit kalan ve azalan akım', text: 'Akım 0\'dan tepe değerine yükselmekte, 4 ms bu değerde kalmakta ve ardından 0\'a dönmektedir.', params: [{ k: 'I', label: 'Tepe akımı', min: 1, max: 6, step: 0.5, val: 3, unit: 'A' }, { k: 'up', label: 'Yükselme süresi', min: 1, max: 8, step: 0.5, val: 6, unit: 'ms' }, { k: 'dn', label: 'Azalma süresi', min: 1, max: 8, step: 0.5, val: 2, unit: 'ms' }, { k: 'L', label: 'İndüktans', min: 2, max: 20, step: 1, val: 12, unit: 'mH' }],
        read: p => [['Akım yükselirken gerilim', p.L * p.I / p.up, 'V'], ['Akım sabitken gerilim', 0, 'V'], ['Akım azalırken gerilim', -p.L * p.I / p.dn, 'V'], ['Pozitif (+) kısmın alanı', p.L * p.I * 1e-3, 'V·s']],
        plot: p => { const w = wave(p), u = p.L * p.I / p.up, d = -p.L * p.I / p.dn, m = Math.max(p.I, u) * 1.15; return { x: [0, 20], y: [Math.min(-1, d * 1.15), m], xl: 't (ms)', yl: 'i (A) ve v (V)', alt: 'Yamuk biçimli akım ve buna ait gerilim: pozitif bir blok, sıfır ve negatif bir blok', series: [{ name: 'akım $i$ (A)', pts: [[0, 0], [w.a, p.I], [w.b, p.I], [w.c, 0], [20, 0]], c: 1 }, { name: 'gerilim $v$ (V)', pts: [[0, 0], [0, u], [w.a, u], [w.a, 0], [w.b, 0], [w.b, d], [w.c, d], [w.c, 0], [20, 0]], c: 2 }] }; },
        note: p => `Biri eksenin üstünde, diğeri altında olan iki gerilim bloğunun alanları her zaman eşittir: ${BCC.eng(p.L * p.I * 1e-3, 'V·s')}. Akım yeniden sıfıra döndüğünden toplam alan sıfır olmalıdır.` } },
      { h: 'Gerilimden akımın bulunması: alan' },
      { derive: [
        [r`\frac{di}{dt} = \frac vL`, 'İndüktör yasası eğime göre çözülür. Akımın değişim hızını gerilim belirler.'],
        [r`\Delta i = \frac1L\times(\text{alan: } v)`, 'Eğimin grafiği $v/L$\'dir. Eğim grafiğinin altındaki alan, akımdaki değişimi verir.'],
        [r`i(t) = i(0)+\frac1L\times(\text{alan, 0 – } t)`, 'Bobinin belleği vardır: herhangi bir andaki akımı, başlangıç akımına ve o ana kadar uygulanan gerilimin tümüne bağlıdır.'],
      ], title: 'Bobin akımının gerilim alanıyla ilişkisi' },
      r`$v$'nin altındaki alan volt-saniye birimiyle ölçülür. Kitaplarda bu alan integral işaretiyle $\int v\,dt$ biçiminde yazılır ve aynı anlama gelir. Hesaplarda şu eşitlikler kolaylık sağlar: mV·s = V × ms ve V × ms ÷ mH = A.`,
      { example: 'gerilim grafiğinden akımın bulunması', text: '10 mH\'lik bir bobinin başlangıç akımı sıfırdır. Bobinin gerilimi 3 ms boyunca 20 V, ardından 4 ms boyunca −10 V, daha sonra 0\'dır.', steps: [
        ['**İlk 3 ms.** Gerilim sabit olduğundan eğim de sabittir. Alan bir dikdörtgendir.', r`\Delta i = \frac{20\times3}{10} = 6\ \text{A},\qquad i(3\,\text{ms}) = 6\ \text{A}`],
        ['**Sonraki 4 ms.** Gerilim negatif olduğundan akım azalır. Azalma eğimi, yükselme eğiminin yarısı kadardır.', r`\Delta i = \frac{-10\times4}{10} = -4\ \text{A},\qquad i(7\,\text{ms}) = 6-4 = 2\ \text{A}`],
        ['**Daha sonra** gerilim sıfırdır. Eğim sıfırdır, ancak akım sıfır değildir; 2 A\'de sabit kalır.', r`i = 2\ \text{A, } t>7\ \text{ms}`],
      ] },
      { plot: { x: [0, 10], y: [-12, 22], xl: 't (ms)', yl: 'v (V) ve i (A)', alt: 'Gerilim önce 20 volt, sonra eksi 10 volt, sonra sıfırdır. Akım 6 ampere yükselmekte, 2 ampere düşmekte ve bu değerde kalmaktadır.', series: [{ name: '$v$ (V)', pts: [[0, 20], [3, 20], [3, -10], [7, -10], [7, 0], [10, 0]], c: 2 }, { name: '$i$ (A)', pts: [[0, 0], [3, 6], [7, 2], [10, 2]], c: 1 }], marks: [{ x: 3, y: 6 }, { x: 7, y: 2, label: '2 A', side: 't' }] }, cap: 'Akımın tepe değeri 6 A\'dir. Gerilim iki kez ani olarak değişir. Bu anlarda akım eğrisinde köşe oluşur, ancak akım ani olarak değişmez.' },
      { trap: r`“Gerilim sıfırsa akım da sıfırdır.” ifadesi yalnızca direnç için doğrudur. Bobinde $v = 0$ olması, yalnızca akımın değişmediği anlamına gelir.` },
      { ask: { q: '5 mH\'lik bir bobin 2 A taşırken bobine 5 ms boyunca −4 V uygulanıyor. Bu sürenin sonunda akım kaç amperdir?', ans: -2, unit: 'A', why: r`$2+\frac{-4\times5}{5} = -2$ A. Akım sıfırdan geçer ve yön değiştirir.` } },
    ] },
    { title: 'Bobinin enerjisi', body: [
      r`Akım artarken $v$ ve $i$ pozitiftir. Bobin güç çeker, ancak ideal bir bobin ısınmaz. Çekilen enerji manyetik alanda depolanır. Bu enerji aşağıdaki gibi hesaplanır.`,
      { derive: [
        [r`p = v\,i = L\,i\,\frac{di}{dt}`, 'Çekilen güç yazılır ve bobinin yasası yerine konur.'],
        [r`\frac{d(i^2)}{dt} = 2i\,\frac{di}{dt}`, 'Giriş bölümünde bulunan, karesel büyüklüğün eğimine ait bağıntı kullanılır.'],
        [r`p = \frac{d}{dt}\left(\tfrac12L\,i^2\right)`, 'İki satır karşılaştırıldığında gücün, $\\frac12Li^2$ büyüklüğünün eğimi olduğu görülür.'],
        [r`w = \tfrac12L\,i^2`, 'Güç, enerjinin eğimidir. Buna göre bu büyüklük, $i=0$ için sıfır alınan depolanmış enerjidir.'],
      ], title: 'Depolanan enerji' },
      { key: r`$w = \tfrac12\,L\,i^2$; $L$ henri ve $i$ amper cinsinden yazılırsa enerji joule cinsinden bulunur.

Enerji yalnızca akımın **o andaki** değerine bağlıdır, akımın bu değere nasıl ulaştığına bağlı değildir. Enerji hiçbir zaman negatif olmaz.` },
      { plot: { x: [0, 4], y: [0, 9], xl: 'i (A)', yl: 'w (J)', height: 260, alt: 'Depolanan enerjinin akıma göre değişimi; bir henri için bir parabol', series: [{ f: i => .5 * i * i }], marks: [{ x: 2, y: 2, label: '2 A: 2 J' }, { x: 4, y: 8, label: '4 A: 8 J', side: 'l' }] }, cap: '1 H\'lik bir bobin. Akım iki katına çıktığında enerji dört katına çıkar.' },
      r`Aynı sonuç başka bir yoldan da elde edilebilir: Akım, $T$ süresinde 0'dan $I$'ya sabit hızla yükseltilsin. Gerilim sabittir ve $LI/T$'ye eşittir. Ortalama akım $I/2$'dir. Buna göre enerji $\frac{LI}{T}\cdot\frac I2\cdot T = \frac12LI^2$ olur. $T$ süresi sadeleşir.`,
      r`Akım azalırken $p = vi$ negatiftir ve bobin enerjiyi devreye geri verir. İdeal bir bobin, depoladığı enerjinin tamamını geri verir. Gerçek bobin ise direnci $R$ olan bir telden sarılmıştır ve bu $R$ ile seri bağlı ideal bir $L$ olarak gösterilir. Isınan kısım bu $R$ direncidir.`,
      { trap: r`$\frac12LI$ yazılmamalı, miliamper değerleri dönüştürülmeden kullanılmamalıdır. mH ve A kullanıldığında sonuç mJ cinsinden çıkar: $\frac12\times20\ \text{mH}\times(3\ \text{A})^2 = 90$ mJ.` },
      { ask: { q: '2 H\'lik bir elektromıknatıs sargısından 10 A geçmektedir. Depolanan enerjiyi bulunuz.', ans: 100, unit: 'J', why: r`$\frac12\times2\times10^2 = 100$ J.` } },
    ] },
    { title: 'Seri ve paralel indüktörler', body: [
      'Bobinlerin, birinin alan çizgileri diğerinden geçmeyecek kadar uzakta olduğu varsayılmaktadır. Bu durumda her bobin kendi yasasına uyar ve devre Kirchhoff yasalarıyla çözülür.',
      { h: 'Seri bağlama: ortak akım' },
      { fig: 'P 0,0 a l\nL1 L 0,0 5,0 L_1 name="" v="v_1"\nL2 L 5,0 10,0 L_2 name="" v="v_2"\nW 10,0 11,0 11,3 0,3\nP 0,3 b l\nT 0,1.5 "v"', alt: 'a ve b uçları arasında seri bağlı iki indüktör; gerilimleri v1 ve v2' },
      { derive: [
        [r`v = v_1+v_2`, 'KGY uygulanır.'],
        [r`v = L_1\,\frac{di}{dt}+L_2\,\frac{di}{dt}`, 'Her iki bobinden aynı akım geçtiğinden, akımların eğimleri de eşittir.'],
        [r`v = (L_1+L_2)\,\frac{di}{dt}`, '$L = L_1+L_2$ olan tek bir bobin de aynı bağıntıyı sağlar.'],
        [r`\frac{v_1}{v} = \frac{L_1}{L_1+L_2}`, '$v_1 = L_1\\frac{di}{dt}$ bağıntısı üstteki satıra bölünür. Dirençlerde olduğu gibi, gerilimin büyük payı indüktansı büyük olan bobine düşer.'],
      ] },
      { h: 'Paralel bağlama: ortak gerilim' },
      { fig: 'P 0,0 a l\nW 0,0 9,0\nL1 L 4,0 4,4 L_1 name="" i="i_1"\nL2 L 9,0 9,4 L_2 name="" i="i_2"\nW 0,4 9,4\nP 0,4 b l\nT 0,2 "v"', alt: 'a ve b uçları arasında paralel bağlı iki indüktör; akımları i1 ve i2' },
      { derive: [
        [r`\frac{di}{dt} = \frac{di_1}{dt}+\frac{di_2}{dt}`, 'KAY: $i = i_1+i_2$. İki grafik toplandığında eğimleri de toplanır.'],
        [r`\frac{di}{dt} = \frac{v}{L_1}+\frac{v}{L_2}`, 'Bobinlerin gerilimi ortaktır ($v$). Her bobinin akım eğimi $v/L$\'dir.'],
        [r`\frac{1}{L_{eq}} = \frac{1}{L_1}+\frac{1}{L_2}`, 'Buna göre paralel dirençlerde olduğu gibi indüktansların tersleri toplanır.'],
        [r`L_{eq} = \frac{L_1L_2}{L_1+L_2}`, 'İki bobin için eşdeğer indüktans, çarpımın toplama oranıdır.'],
      ] },
      { h: 'Akımın bobinler arasında paylaşımı' },
      { derive: [
        [r`L_1\,\Delta i_1 = \text{alan: } v = L_2\,\Delta i_2`, 'İki bobinin gerilimi aynı süre boyunca eşit olduğundan gerilim alanları da eşittir.'],
        [r`L_1\,i_1 = L_2\,i_2`, 'Bu bağıntı yalnızca **her iki bobinin başlangıç akımı sıfırsa** geçerlidir. Büyük akım, indüktansı küçük olan bobinden geçer.'],
        [r`i_1 = i\,\frac{L_2}{L_1+L_2}`, '$i = i_1+i_2$ ile birleştirilir. Sonuç, dirençlerdeki akım bölücü bağıntısına benzer.'],
      ] },
      { trap: r`Bobinler başlangıçta akım taşıyorsa paylaşım kuralı yalnızca $\Delta i_1$ ve $\Delta i_2$ **değişimleri** için geçerlidir. Başlangıç akımları bu değişimlere eklenir. Paralel bağlı iki ideal bobinde, devrenin geri kalanına akım vermeden yalnızca bobinlerin oluşturduğu çevrede dolaşan bir akım da bulunabilir: $i_1 = -i_2$.` },
      { ask: { q: '6 mH\'lik bir bobin, birbirine paralel bağlı 20 mH ve 30 mH\'lik iki bobinle seri bağlıdır. Toplam indüktansı bulunuz.', ans: 18, unit: 'mH', why: r`$\frac{20\times30}{50} = 12$ mH bulunur; buna 6 mH eklenir.` } },
    ] },
    { title: 'DC kalıcı durumda bobin: kısa devre', body: [
      'DC kaynaklara bağlanan bir devrede yeterince uzun bir süre sonra hiçbir büyüklük değişmez.',
      { derive: [
        [r`\frac{di}{dt} = 0`, 'Bütün akımlar sabittir. Kalıcı durum bu anlama gelir.'],
        [r`v = L\cdot0 = 0`, 'Bobinden geçen akım ne olursa olsun bobinin gerilimi sıfırdır.'],
        [r`\text{indüktör} = \text{kısa devre}`, 'Gerilimi sıfır olan ve herhangi bir akımı taşıyabilen eleman bir kısa devredir.'],
      ] },
      'Aynı durumda kondansatörün akımı sıfırdır, gerilimi ise herhangi bir değer alabilir; yani kondansatör açık devredir. Buna göre DC kalıcı durumda **her bobin yerine kısa devre, her kondansatör yerine açık devre konur** ve kalan dirençli devre çözülür.',
      { example: 'bobin ve kondansatör içeren bir devre', text: 'Devre uzun süredir bağlıdır. Bobinde ve kondansatörde depolanan enerjiyi bulunuz.', fig2: 'V1 V 0,0 0,4 30 flip name=""\nR1 R 0,0 4,0 4\nL1 L 4,0 8,0 40m i="i_L" flip\nR2 R 8,0 8,4 6\nR3 R 8,0 12,0 10\nC1 C 12,0 12,4 100u v="v_C\u00a0"\nW 0,4 12,4', alt: '30 voltluk kaynak, seri bağlı 4 ohm ve 40 milihenri; ardından alt tele bağlı 6 ohm ile 10 ohm ve 100 mikrofaradlık bir kol', steps: [
        ['Bobinin yerine kısa devre, kondansatörün yerine açık devre konur.', '', 'V1 V 0,0 0,4 30 flip name=""\nR1 R 0,0 4,0 4\nW 4,0 8,0\nR2 R 8,0 8,4 6 i="i_L"\nR3 R 8,0 12,0 10\nCo OPEN 12,0 12,4 v="v_C"\nW 0,4 12,4', 'Kalıcı durum: bobinin yerinde kısa devre, kondansatörün yerinde açık uçlar vardır.'],
        ['10 Ω\'luk direnç açık devreye bağlı olduğundan bu dirençten akım geçmez. Geriye tek bir çevre kalır.', r`i_L = \frac{30}{4+6} = 3\ \text{A}`],
        ['10 Ω\'luk direncin akımı ve gerilimi sıfırdır. Bu nedenle kondansatörün gerilimi, 6 Ω\'luk direncin gerilimine eşittir.', r`v_C = 3\times6 = 18\ \text{V}`],
        ['Enerjiler hesaplanır.', r`w_L = \tfrac12\times0.04\times3^2 = 0.18\ \text{J},\qquad w_C = \tfrac12\times10^{-4}\times18^2 = 16.2\ \text{mJ}`],
      ] },
      { explore: { title: 'Aynı devrenin simülasyonu', text: 'Kalıcı durum, devre çözücü tarafından hesaplanmaktadır. Renkler gerilimi, noktalar akımı göstermektedir.', params: [{ k: 'V', label: 'Kaynak', min: 5, max: 50, step: 5, val: 30, unit: 'V' }, { k: 'R1', label: '$R_1$', min: 1, max: 12, step: 1, val: 4, unit: 'Ω' }, { k: 'R2', label: '$R_2$', min: 1, max: 12, step: 1, val: 6, unit: 'Ω' }, { k: 'R3', label: '$R_3$', min: 1, max: 20, step: 1, val: 10, unit: 'Ω' }], alt: 'Bobin ve kondansatör içeren, DC kalıcı durumdaki etkileşimli devre',
        circuit: p => `V1 V 0,0 0,4 ${p.V} flip name=""
R1 R 0,0 4,0 ${p.R1}
L1 L 4,0 8,0 40m
R2 R 8,0 8,4 ${p.R2}
R3 R 8,0 12,0 ${p.R3}
C1 C 12,0 12,4 100u
W 0,4 12,4
GND 0,4`,
        read: (p, s) => { const d = s.dc(), i = d.i('L1'), v = d.vd('C1'); return [['Bobin akımı', i, 'A'], ['Bobin gerilimi', Math.abs(d.vd('L1')) < 1e-6 ? 0 : d.vd('L1'), 'V'], ['Kondansatör gerilimi', v, 'V'], ['Bobindeki enerji', .02 * i * i, 'J'], ['Kondansatördeki enerji', 5e-5 * v * v, 'J']]; },
        note: () => 'Bobinin iki ucu aynı renktedir. $R_3$ kalıcı durumda hiçbir değeri etkilemez; yalnızca değerler değişirken önem kazanır.' } },
      { trap: 'İdeal bir gerilim kaynağı ideal bir bobine doğrudan bağlandığında kalıcı durum oluşmaz. Sabit gerilim sabit eğim anlamına gelir; bu nedenle akım sınırsız olarak artar.' },
      { ask: { q: '12 V\'luk bir kaynak, 3 Ω\'luk bir direnç ve onunla seri bir bobine bağlıdır. Bobine paralel 6 Ω\'luk bir direnç vardır. Uzun süre sonra bobin akımı kaç amperdir?', ans: 4, unit: 'A', why: 'Bobin kısa devre gibi davranır ve 6 Ω\'luk direnci kısa devre eder. 12 V / 3 Ω = 4 A\'lik akımın tamamı bobinden geçer.' } },
    ] },
    { title: 'Ani olarak değişemeyen büyüklükler ve anahtarlamanın bobine etkisi', body: [
      'Ani değişim, bir büyüklüğün hiç zaman geçmeden başka bir değer almasıdır. Bobin akımının ani olarak değişip değişemeyeceği, birbirinden bağımsız iki gerekçeyle incelenebilir. Her iki gerekçe de kondansatör için geçerlidir.',
      { h: '1. gerekçe: eğim' },
      { derive: [
        [r`v = L\,\frac{\Delta i}{\Delta t}`, 'Akım, $\\Delta t$ süresinde $\\Delta i$ kadar değişsin.'],
        [r`\Delta t\to0 \qquad\Rightarrow\; v\to\infty`, 'Ani değişimde $\\Delta i$ aynı kalırken $\\Delta t$ sıfıra yaklaşır. Bu durumda gerilim sınırsız olarak büyür.'],
        [r`v \text{ sonlu} \qquad\Rightarrow\; i_L(0^+) = i_L(0^-)`, 'Kaynakların ve dirençlerin gerilimleri sonludur. Bu nedenle anahtarlamadan hemen sonraki akım, hemen önceki akıma eşittir.'],
      ] },
      r`Kondansatör için $i = C\frac{\Delta v}{\Delta t}$ bağıntısı aynı biçimde yorumlanır. Gerilimin ani olarak değişmesi için sonsuz akım gerekirdi.`,
      { h: '2. gerekçe: enerji' },
      { derive: [
        [r`w_L = \tfrac12L\,i_L^2,\qquad w_C = \tfrac12C\,v_C^2`, 'Depolanan enerji $i_L$\'ye ve $v_C$\'ye bağlıdır.'],
        [r`p = \frac{\Delta w}{\Delta t}\to\infty`, '$i_L$ veya $v_C$\'nin büyüklüğü ani olarak değişseydi, sonlu miktarda enerjinin sıfır sürede aktarılması gerekirdi. Bunun için de sonsuz güç gerekir.'],
      ] },
      { key: r`**Devrenin durumu**

$i_L(0^+) = i_L(0^-)$ ve $v_C(0^+) = v_C(0^-)$.

Diğer bütün büyüklükler ani olarak değişebilir: bobinin gerilimi, kondansatörün akımı, dirençlerin gerilimleri ve akımları.` },
      r`Bu nedenle $0^+$ anında bobinin yerine, değeri $i_L(0^-)$ olan bir **akım kaynağı** konabilir. Akım taşımayan bir bobin 0 A'lik bir akım kaynağıdır, yani açık devredir.`,
      { h: 'Anahtarın açılması' },
      'Akım taşıyan bir bobinin devresindeki anahtarın açılması, yüksek gerilime yol açabileceği için tehlikelidir. Bu durum aşağıdaki devrede incelenmektedir.',
      { fig: 'V1 V 0,0 0,6 24 flip name=""\nS1 SW 0,0 4,0 state=closed name="S" show="t = 0\'da açılır"\nW 4,0 5,0 9,0\nRw R 5,0 5,3 6 name="R" i="i_L"\nL1 L 5,3 5,6 100m name="L"\nR2 R 9,0 9,6 30 name="R_p"\nW 0,6 9,6\nN 5,0 A t', alt: '24 voltluk kaynak ve anahtar A düğümünü beslemektedir. A ile alt tel arasında 6 ohm ve 100 milihenriden oluşan bobin kolu ile buna paralel 30 ohmluk R_p direnci vardır.' },
      { derive: [
        [r`i_L(0^-) = \frac{24}{6} = 4\ \text{A}`, 'Anahtar açılmadan önce bobin kısa devredir. $R_p$ direncinden ayrıca aşağı doğru 24/30 = 0.8 A geçer.'],
        [r`i_L(0^+) = 4\ \text{A}`, 'Anahtar açıldıktan sonra kaynak devreden ayrılır, ancak bobin akımı akmaya devam eder. Akım bobine yalnızca $R_p$ üzerinden, yukarı doğru dönebilir.'],
        [r`v_A(0^+) = -4\times30 = -120\ \text{V}`, '4 A\'lik akım $R_p$\'den **yukarı** doğru geçer; bu nedenle direncin alt ucu pozitiftir. A düğümü −120 V\'tadır.'],
        [r`v_S(0^+) = 24-(-120) = 144\ \text{V}`, 'Anahtarın sol kontağı +24 V\'ta, sağ kontağı −120 V\'tadır. Kaynak yalnızca 24 V olduğu hâlde açık anahtarın uçları arasındaki gerilim 144 V\'tur.'],
      ], title: 'Küçük bir kaynakla yüksek gerilim oluşması' },
      r`Gerilimin büyüklüğü her zaman $I_0R_p$'dir. $R_p$ büyüdükçe gerilim de büyür. $R_p$ bulunmasaydı akım için hiçbir yol kalmazdı. Gerçek bir devrede bu durumda gerilim, kontaklar arasındaki hava delinene kadar yükselir ve akım, kontaklar arasında kıvılcım oluşturarak akar. Benzinli motorlarda yakıt bu yolla ateşlenir; korumasız anahtarlar da bu nedenle bozulur.`,
      { explore: { title: 'Bobin akımının kesilmesi', text: 'Bobinin indüktansı 100 mH\'dir. Anahtar $t=0$ anında açılmaktadır. Grafik, devre çözücüyle hesaplanmıştır.', params: [{ k: 'V', label: 'Kaynak', min: 6, max: 48, step: 6, val: 24, unit: 'V' }, { k: 'R', label: 'Bobinin direnci', min: 2, max: 12, step: 1, val: 6, unit: 'Ω' }, { k: 'Rp', label: 'Paralel direnç $R_p$', min: 2, max: 100, step: 2, val: 30, unit: 'Ω' }],
        read: p => { const I = p.V / p.R; return [['Açılmadan önceki akım', I, 'A'], ['$0^+$ anında $v_A$', -I * p.Rp, 'V'], ['Anahtarın gerilimi', p.V + I * p.Rp, 'V'], ['$\\tau$', .1 / (p.R + p.Rp), 's']]; },
        plot: p => { const s = BCC.sim(openNet(p)).tran({ T: .03, n: 300 }), v = s.v('A'), lo = Math.min(...v); return { x: [-3, 30], y: [lo * 1.1, p.V * 1.2 - lo * .05], xl: 't (ms)', yl: 'v_A (V)', alt: 'A düğümünün gerilimi: sıfırdan önce kaynak gerilimine eşittir, sonra ani olarak negatif bir tepe değeri alır ve sıfıra yaklaşır.', series: [{ pts: [[-3, p.V]].concat([[0, p.V]], s.t.map((t, k) => [t * 1e3, v[k]])), c: 2 }] }; },
        note: p => `$R_p$ büyüdükçe gerilim tepesi yükselir ve kısalır. Her durumda aynı akım sıfıra indirildiği için bobin geriliminin altındaki alan değişmez.` } },
      { h: 'Serbest döngü diyodu' },
      'Bobin akımı için en uygun yol, bobine paralel bağlanan bir diyottur. Normal çalışmada diyot ters yönde kutuplanmıştır ve akım taşımaz. Anahtar açıldığında bobin akımı diyodu iletime geçirir.',
      { fig: 'V1 V 0,0 0,6 24 flip name=""\nS1 SW 0,0 4,0 state=open name="S"\nW 4,0 9,0\nRw R 5,0 5,3 6 name="R" i="i_L"\nL1 L 5,3 5,6 100m name="L"\nD1 D 9,6 9,0 name="D"\nW 0,6 9,6\nN 5,0 A t', alt: 'Kaynak ve açık anahtar. A düğümü ile alt tel arasında direnciyle birlikte bobin, alt telden A düğümüne doğru bağlı bir diyot vardır.' },
      { derive: [
        [r`v_A = +24\ \text{V}: \text{ diyot kesimde}`, 'Anahtar kapalıdır. Anot 0 V\'ta, katot 24 V\'tadır.'],
        [r`v_A = 0: \text{ diyot iletimde}`, 'Anahtar açıktır. Bobin akımının A düğümüne dönebileceği bir yol gerekir. İdeal diyot bu yolu 0 V gerilimle sağlar.'],
        [r`v_S = 24-0 = 24\ \text{V}`, 'Anahtarın uçları arasında artık yalnızca kaynak gerilimi vardır. Kıvılcım oluşmaz.'],
        [r`\text{uzun süre sonra } i_L = 0`, 'Akım, bobin ve diyottan oluşan çevrede dolaşır ve bobinin kendi direnci $R$ nedeniyle azalır. Azalma hızı sonraki bölümde hesaplanmaktadır.'],
      ] },
      'Bu yöntemin sakıncası, akımın yavaş sönmesidir; çünkü akımı azaltan yalnızca bobinin küçük direncidir.',
      { video: 'rl-switch' },
      { trap: r`Anahtar açıldığında bobin **akımının** yönü değişmez, bobin **geriliminin** işareti değişir. Bu iki durum birbiriyle karıştırılmamalıdır.` },
      { ask: { q: '2 A taşıyan bir bobinin kaynağı devreden ayrılıyor ve bobin akımı 150 Ω\'luk bir direnç üzerinden akmaya devam ediyor. İlk anda bu direncin gerilimi kaç volttur?', ans: 300, unit: 'V', why: '$0^+$ anında akım hâlâ 2 A\'dir. Kaynak geriliminden bağımsız olarak 2 A × 150 Ω = 300 V bulunur.' } },
    ] },
    { title: 'Kaynaksız RL devresinde akımın sönmesi', body: [
      r`Anahtar açıldıktan sonra devre, bir bobin ile bir dirençten oluşan tek bir çevredir ve başlangıç akımı $I_0$'dır. Akımın zamanla nasıl azaldığı aşağıda bulunmaktadır.`,
      { fig: 'L1 L 0,0 0,4 L name="" flip v="v_L"\nW 0,0 5,0\nR1 R 5,0 5,4 R name="" v="v_R" i="i"\nW 0,4 5,4', alt: 'Tek bir çevre oluşturan L indüktörü ve R direnci. i akımı bobinin üst ucundan sağa, ardından dirençten aşağıya akmaktadır. Her iki gerilimin artı işareti üsttedir.' },
      { derive: [
        [r`v_R = R\,i`, 'Ohm yasası. Akım dirence üstten, + uçtan girer.'],
        [r`v_L = -L\,\frac{di}{dt}`, 'Akım bobinden + uçtan **çıkar**. Bu nedenle bobinin yasası eksi işaretiyle yazılır.'],
        [r`v_L = v_R`, 'Her iki eleman da aynı iki düğüm arasında bağlıdır.'],
        [r`\frac{di}{dt} = -\frac{R}{L}\,i`, 'Bağıntılar birleştirilir ve eğime göre çözülür. Azalma hızı, akımın o andaki değeriyle orantılıdır.'],
        [r`i(t) = I_0\,e^{-t/\tau},\qquad \tau = \frac LR`, 'Bu denklem, boşalan kondansatörün denklemiyle aynı biçimdedir; yalnızca $1/RC$\'nin yerinde $R/L$ vardır. Bu nedenle çözüm de aynı eğridir.'],
      ], title: 'Akım denkleminin KGY\'den elde edilmesi' },
      { h: 'Yerine koyarak sağlama' },
      { derive: [
        [r`\frac{di}{dt} = -\frac1\tau\,I_0\,e^{-t/\tau} = -\frac RL\,i`, 'Üstel fonksiyonun eğimi alınır. Sonuç, denklemi sağlar.'],
        [r`i(0) = I_0\,e^0 = I_0`, 'Başlangıç değeri de sağlanır. Başlangıç değeri ve eğim, eğriyi tek olarak belirler.'],
        [r`\frac{\text{H}}{\Omega} = \frac{\text{V·s/A}}{\text{V/A}} = \text{s}`, 'Birim doğrudur. Hesaplarda şu eşitlikler kolaylık sağlar: mH ÷ Ω = ms ve mH ÷ kΩ = µs.'],
      ] },
      { h: 'R\'nin paydada bulunmasının nedeni' },
      r`RC devresinde büyük bir $R$ değişimi yavaşlatır, çünkü yükün akış hızını sınırlar. RL devresinde ise büyük bir $R$ değişimi **hızlandırır**. Akım $R$'den geçmek zorundadır ve büyük bir $Ri$ gerilimi oluşturur; bu gerilim bobin akımını kısa sürede azaltır. $R=0$ olan uç durumda akım sonsuza kadar dolaşır. Süperiletken mıknatıslarda bu durum gerçekleşir.`,
      { h: 'Enerjinin dönüşümü' },
      { derive: [
        [r`p_R = R\,i^2 = R\,I_0^2\,e^{-2t/\tau}`, 'Kare alındığında üs iki katına çıkar. Güç, akıma göre iki kat hızlı azalır.'],
        [r`w_R = R\,I_0^2\cdot\frac\tau2`, '$e^{-t/T}$ eğrisinin altındaki toplam alan $T$\'dir (6. ders). Burada $T = \\tau/2$ alınır.'],
        [r`w_R = R\,I_0^2\cdot\frac{L}{2R} = \tfrac12L\,I_0^2`, 'Bu değer, bobinde depolanmış olan enerjiye eşittir. Enerjinin tamamı ısıya dönüşür.'],
      ] },
      'Çevrede seri bağlı iki direnç varsa her ikisinden de aynı akım geçer; bu nedenle ısı, dirençlerle orantılı olarak paylaşılır.',
      { ask: { q: 'Kendi direnci 2 Ω olan 40 mH\'lik bir bobinin uçları 8 Ω\'luk bir dirençle birleştiriliyor. Zaman sabitini bulunuz.', ans: 4, unit: 'ms', why: r`Tek bir çevre olduğundan dirençler toplanır: $\tau = 40/10 = 4$ ms.` } },
      { ask: { q: 'Bu çevrede başlangıç akımı 5 A\'dir. Akımın 1 A\'e düşmesi için geçen süreyi bulunuz.', ans: 6.438, unit: 'ms', why: r`$t = 4\ln5 = 6.44$ ms.` } },
    ] },
    { title: 'Kaynaklı RL devreleri ve bobinin uçlarından görülen direnç', body: [
      'Bu bölümde, anahtarlamadan sonra devrede bir kaynak bulunan durum incelenmektedir. İlk olarak en basit çevre ele alınır.',
      { fig: 'V1 V 0,0 0,4 V_s flip name=""\nS1 SW 0,0 3,0 state=closed name="S"\nR1 R 3,0 7,0 R name="" i="i"\nL1 L 7,0 7,4 L name="" v="v_L"\nW 0,4 7,4', alt: 'Tek bir çevre oluşturan V_s kaynağı, kapalı anahtar, R direnci ve L indüktörü' },
      { derive: [
        [r`V_s = R\,i+L\,\frac{di}{dt}`, 'Çevreye KGY uygulanır. Akım bobine + ucundan girer.'],
        [r`\frac{di}{dt} = \frac{V_s-Ri}{L} = \frac{V_s/R-i}{L/R}`, 'Denklem eğime göre çözülür, ardından pay ve payda $R$\'ye bölünür.'],
        [r`\frac{di}{dt} = \frac{I_\infty-i}{\tau}`, 'Burada $I_\\infty = V_s/R$ ve $\\tau = L/R$\'dir. Akım, son değere olan farkla orantılı bir hızla $I_\\infty$\'a yaklaşır.'],
        [r`g = I_\infty-i,\qquad \frac{dg}{dt} = -\frac g\tau`, '$I_\\infty$ sabit olduğundan bu fark, üstel azalma denklemini sağlar.'],
        [r`i(t) = I_\infty+\left[i(0)-I_\infty\right]e^{-t/\tau}`, 'Fark = başlangıçtaki fark × azalma çarpanı. Akım = son değer + (başlangıç − son) × azalma çarpanı.'],
      ], title: 'Son değere yaklaşma' },
      { plot: { x: [0, 5.5], y: [0, 1.1], xl: 't / τ', yl: 'oran', height: 280, alt: 'Akım son değerine doğru yükselirken bobin gerilimi kaynak geriliminden sıfıra doğru azalmaktadır.', series: [{ name: 'akım $i/I_\\infty$', f: t => 1 - E(-t), c: 1 }, { name: 'bobin gerilimi $v_L/V_s$', f: t => E(-t), c: 2 }], marks: [{ x: 1, y: 1 - E(-1), label: '%63' }, { x: 1, y: E(-1), label: '%37' }] }, cap: 'Başlangıç akımı sıfırdır. İlk anda gerilimin tamamı bobinin, sonunda ise direncin uçları arasındadır.' },
      { h: 'Bobine bağlı herhangi bir devre' },
      r`Bobin dışındaki bütün elemanlar, iki uçlu doğrusal bir devre oluşturur. Bu devrenin [Thévenin eşdeğeri](#/lesson/s4), $R_{th}$ ile seri bağlı bir $V_{th}$ kaynağıdır. Böylece yukarıda çözülen çevre elde edilir.`,
      { fig: 'X1 X 0,0 0,4 name="devre" flip\nW 0,0 4,0\nL1 L 4,0 4,4 L name=""\nW 0,4 4,4\nT 7.2,2 "="\nV1 V 10.5,0 10.5,4 V_{th} flip name=""\nR1 R 10.5,0 14.5,0 R_{th} name=""\nL2 L 14.5,0 14.5,4 L name=""\nW 10.5,4 14.5,4', alt: 'İndüktöre bağlı bir devre kutusu, indüktöre bağlı Thévenin kaynağı ve direncine eşdeğerdir.' },
      { key: r`$i_L(\infty) = \dfrac{V_{th}}{R_{th}} = I_N\qquad \tau = \dfrac{L}{R_{th}}$

$I_N$ Norton (kısa devre) akımıdır; bobin kısa devre olur. $R_{th}$, bağımsız kaynaklar sıfırlandığında bobinin uçlarından görülen eşdeğer dirençtir. Bağımlı kaynaklar devrede kalır.` },
      { key: r`**Tek bobinli devrelerde çözüm yöntemi**

1. **Önceki durum** ($t=0^-$): bobin = kısa devre. $i_L(0^-)$ bulunur. Sonraki adıma aktarılan tek değer budur.
2. **Başlangıç** ($t=0^+$): anahtar yeni konumundadır, bobin = **akım kaynağı** $i_L(0^-)$. $x(0^+)$ bulunur.
3. **Son durum** ($t=\infty$): bobin = kısa devre. $x(\infty)$ bulunur.
4. **τ**: kaynaklar sıfırlanır, bobinin uçlarından görülen direnç bulunur. $\tau = L/R_{th}$.
5. Her $x$ gerilimi ve akımı için $x(t) = x(\infty)+[x(0^+)-x(\infty)]\,e^{-t/\tau}$ yazılır.` },
      r`5. adım, [RC devrelerinde](#/lesson/s6/3) belirtilen nedenle her büyüklük için geçerlidir: bobin, değeri $i_L(t)$ olan bir akım kaynağı olarak gösterildiğinde her $x$, sabit bir terim ile $i_L$ ile orantılı bir terimin toplamıdır.`,
      { example: 'kaynağın devreye bağlanması', text: 'Anahtar uzun süredir açıktır ve $t=0$ anında kapanmaktadır. $i_L$\'yi, kaynak akımı $i_1$\'i ve bobin gerilimi $v_L$\'yi bulunuz.', fig2: 'V1 V 0,0 0,4 36 flip name=""\nS1 SW 0,0 3,0 state=open name="S" show="t = 0"\nR1 R 3,0 7,0 6 i="i_1" flip\nR2 R 7,0 7,4 12\nR3 R 7,0 12,0 4 i="i_L" flip\nL1 L 12,0 12,4 80m v="v_L"\nW 0,4 12,4\nN 7,0 A t', alt: '36 voltluk kaynak, anahtar ve 6 ohm üzerinden A düğümüne bağlıdır. A ile alt tel arasında 12 ohm, buna paralel olarak 80 milihenrilik bobinle seri 4 ohm vardır.', steps: [
        ['**Önceki durum.** Bobine bağlı bir kaynak yoktur; daha önceden kalan bir akım varsa o da sönmüştür.', r`i_L(0^-) = 0`],
        ['**Başlangıç.** Bobin 0 A\'lik bir akım kaynağı, yani açık devredir. Kaynağa yalnızca $R_1$ ve $R_2$ bağlıdır.', r`i_1(0^+) = \frac{36}{6+12} = 2\ \text{A},\qquad v_A(0^+) = 24\ \text{V}`, 'V1 V 0,0 0,4 36 flip name=""\nR1 R 0,0 4,0 6 i="i_1" flip\nR2 R 4,0 4,4 12\nR3 R 4,0 9,0 4\nLo OPEN 9,0 9,4 v="v_L"\nW 0,4 9,4\nN 4,0 A t', 'Sıfır artı anında bobin açık devredir.'],
        ['$R_3$\'ten akım geçmediği için gerilimi sıfırdır. A düğümünün geriliminin tamamı bobinin uçları arasındadır.', r`v_L(0^+) = 24\ \text{V}`],
        ['**Son durum.** Bobin kısa devredir. $R_2$ ve $R_3$ paraleldir: $\\frac{12\\times4}{16} = 3$ Ω.', r`v_A(\infty) = 36\times\frac{3}{6+3} = 12\ \text{V},\qquad i_1(\infty) = \frac{36}{9} = 4\ \text{A}`, 'V1 V 0,0 0,4 36 flip name=""\nR1 R 0,0 4,0 6 i="i_1" flip\nR2 R 4,0 4,4 12\nR3 R 4,0 9,0 4 i="i_L" flip\nW 9,0 9,4\nW 0,4 9,4\nN 4,0 A t', 'Uzun süre sonra bobin kısa devredir.'],
        ['Bobin akımı, $R_3$\'ün akımına eşittir.', r`i_L(\infty) = \frac{12}{4} = 3\ \text{A},\qquad v_L(\infty) = 0`],
        ['**τ.** Kaynağın yerine kısa devre konur. Bobinin uçlarından bakıldığında $R_3$, paralel bağlı $R_1$ ve $R_2$ ile seridir.', r`R_{th} = 4+\frac{6\times12}{18} = 8\ \Omega,\qquad \tau = \frac{80}{8} = 10\ \text{ms}`, 'R1 R 0,0 0,4 6 flip\nW 0,0 4,0\nR2 R 4,0 4,4 12\nR3 R 4,0 9,0 4\nP 9,0 a t\nP 9,4 b b\nW 0,4 9,4\nN 4,0 A t', 'Kaynağı sıfırlanmış devrenin bobin uçlarından görünüşü'],
        ['Değerler birleştirilir. Üç büyüklükte de azalma çarpanı aynıdır.', r`i_L = 3-3\,e^{-t/10\,\text{ms}}\ \text{A}`],
        ['', r`i_1 = 4-2\,e^{-t/10\,\text{ms}}\ \text{A},\qquad v_L = 24\,e^{-t/10\,\text{ms}}\ \text{V}`],
        ['Bobinin yasasıyla sağlama yapılır: $i_L$\'nin başlangıçtaki eğimi $3/0.01 = 300$ A/s\'dir ve $0.08\\times300 = 24$ V bulunur. Sonuçlar uyumludur.'],
      ] },
      { explore: { title: 'Aynı devrenin farklı değerlerle incelenmesi', text: 'Çizim, devrenin uzun süre sonraki durumunu göstermektedir. Grafik ise bu duruma ulaşana kadarki değişimi, devre çözücünün adım adım hesabıyla vermektedir.', params: [{ k: 'V', label: 'Kaynak', min: 6, max: 60, step: 6, val: 36, unit: 'V' }, { k: 'R1', label: '$R_1$', min: 1, max: 12, step: 1, val: 6, unit: 'Ω' }, { k: 'R2', label: '$R_2$', min: 2, max: 30, step: 1, val: 12, unit: 'Ω' }, { k: 'R3', label: '$R_3$', min: 1, max: 12, step: 1, val: 4, unit: 'Ω' }], alt: 'Kalıcı durumdaki devre: kaynak, R1, toprağa bağlı R2, R3 ve 80 milihenrilik bobin', circuit: p => net(p, 'state=closed'),
        read: p => { const { Rt, s } = netRun(p), f = s.frames[0]; return [['$R_{th}$', Rt, 'Ω'], ['$\\tau$', .08 / Rt, 's'], ['$v_L(0^+)$', f.vd('L1'), 'V'], ['$i_L(\\infty)$', p.V / (p.R1 + p.R2 * p.R3 / (p.R2 + p.R3)) * p.R2 / (p.R2 + p.R3), 'A']]; },
        plot: p => { const { s } = netRun(p), i1 = s.i('R1'), iL = s.i('L1'); return { x: [0, 60], y: [0, Math.max(1, ...i1, ...iL) * 1.12], xl: 't (ms)', yl: 'akım (A)', alt: 'Bobin akımının ve kaynak akımının zamana göre değişimi', series: [{ name: '$i_L$', pts: iL.map((y, k) => [s.t[k] * 1e3, y]), c: 1 }, { name: '$i_1$', pts: i1.map((y, k) => [s.t[k] * 1e3, y]), c: 2 }] }; },
        note: () => 'Kaynak akımı $t=0$ anında ani olarak değişir, bobin akımı değişmez. $R_3$ büyütüldüğünde akımın son değeri küçülür ve bu değere daha kısa sürede ulaşılır.' } },
      { h: 'Anahtarın yeniden açılması' },
      { example: 'aynı devrede kaynağın ayrılması', text: 'Uzun süre sonra anahtar açılıyor. Bu an yeni $t=0$ olarak alınıyor. $i_L$\'yi ve $v_A$\'yı bulunuz.', steps: [
        ['Bobin 3 A\'lik akımını korur.', r`i_L(0^+) = 3\ \text{A}`],
        ['$R_1$\'den artık akım geçmez. Akım bobine $R_2$ üzerinden, **yukarı** doğru döner.', r`v_A(0^+) = -3\times12 = -36\ \text{V}`, 'R2 R 0,0 0,4 12 flip\nR3 R 0,0 5,0 4 i="i_L" flip\nLs I 5,0 5,4 3 name=""\nW 0,4 5,4\nN 0,0 A t', 'Anahtar açıldıktan sonraki sıfır artı anı: bobin 3 amperlik bir kaynak gibi davranır ve akımı 12 ohm ile 4 ohmdan geçer.'],
        ['Bobinin uçlarından görülen direnç, seri bağlı $R_3$ ve $R_2$\'dir.', r`\tau = \frac{80}{4+12} = 5\ \text{ms}`],
        ['Devrede kaynak kalmadığından her iki büyüklük de sıfıra yaklaşır.', r`i_L = 3\,e^{-t/5\,\text{ms}}\ \text{A},\qquad v_A = -36\,e^{-t/5\,\text{ms}}\ \text{V}`],
      ] },
      { trap: r`Bu devrede kaynağın bağlanmasına (10 ms) ve ayrılmasına (5 ms) ait zaman sabitleri farklıdır. Bobinin uçlarından görülen direnç, her anahtarlamadan sonra **yeniden** bulunmalıdır.` },
      { ask: { q: '60 mH\'lik bir bobin bir düğüme bağlıdır. Bu düğüm, 6 Ω üzerinden 12 V\'luk bir kaynağa, 3 Ω üzerinden toprağa bağlıdır. τ değerini bulunuz.', ans: 30, unit: 'ms', why: 'Kaynak sıfırlandığında 6 Ω ve 3 Ω paraleldir ve eşdeğerleri 2 Ω\'dur. 60 mH / 2 Ω = 30 ms.' } },
    ] },
    { title: 'RL ve RC devrelerinin karşılaştırılması', body: [
      'Böylece enerji depolayan iki eleman da incelenmiştir. Sonuçlar yan yana yazıldığında, belirli terimler değiştirilerek soldaki her satırdan sağdaki satır elde edilir. Bu ilişkiye **dualite** denir.',
      { table: [['', 'Kondansatör', 'İndüktör'], ['Yasa', r`$i = C\,\frac{dv}{dt}$`, r`$v = L\,\frac{di}{dt}$`], ['Enerji', r`$\frac12Cv^2$`, r`$\frac12Li^2$`], ['Ani olarak değişemez', 'gerilim', 'akım'], ['Ani olarak değişebilir', 'akım', 'gerilim'], ['$0^+$ anındaki eşdeğeri', 'gerilim kaynağı $v_C(0^-)$', 'akım kaynağı $i_L(0^-)$'], ['Başlangıçta enerjisizse $0^+$ anında', 'kısa devre', 'açık devre'], ['DC kalıcı durum', 'açık devre', 'kısa devre'], ['Seri', 'tersler toplanır', '$L_1+L_2$'], ['Paralel', '$C_1+C_2$', 'tersler toplanır'], [r`Zaman sabiti`, r`$R_{th}C$`, r`$L/R_{th} = G_{th}L$`], ['Son değer', '$V_{th}$', '$I_N$'], ['Enerjinin saklanması için', 'devrenin açılması', 'bobinin kısa devre edilmesi']] },
      r`Burada $G = 1/R$ iletkenliktir ve eş devrede $R$'nin yerini alır. $R$'nin bir bağıntıda payda, diğerinde paydada bulunmasının nedeni budur.`,
      { h: 'Karşılıklı terimler' },
      { eq: r`v\Leftrightarrow i,\qquad C\Leftrightarrow L,\qquad R\Leftrightarrow G,\qquad \text{seri}\Leftrightarrow\text{paralel}` },
      { fig: 'V1 V 0,0 0,4 V_{th} flip name=""\nR1 R 0,0 7,0 R name="" v="v_R"\nC1 C 7,0 7,4 C name="" v="v_C"\nW 0,4 7,4', alt: 'Seri bağlı gerilim kaynağı, R direnci ve C kondansatörü', cap: 'Seri bağlı gerilim kaynağı, R ve C.' },
      { fig: 'I1 I 0,4 0,0 I_N flip name=""\nW 0,0 9,0\nR2 R 4.5,0 4.5,4 G name="" i="i_R"\nL1 L 9,0 9,4 L name="" i="i_L"\nW 0,4 9,4', alt: 'Paralel bağlı akım kaynağı, G iletkenliği ve L indüktörü', cap: 'Eşi: paralel bağlı akım kaynağı, G ve L.' },
      { derive: [
        [r`V_{th} = v_R+v_C \qquad\Leftrightarrow\;\; I_N = i_R+i_L`, 'Birinci devrenin çevresine KGY, ikinci devrenin üst düğümüne KAY uygulanır.'],
        [r`v_R = R\,C\,\frac{dv_C}{dt} \qquad\Leftrightarrow\;\; i_R = G\,L\,\frac{di_L}{dt}`, 'Ohm yasası ile eleman yasası birlikte kullanılır. İkinci devrede $R$ ve $L$\'nin gerilimi ortaktır: $v = L\\frac{di_L}{dt}$ ve $i_R = Gv$.'],
        [r`RC\,\frac{dv_C}{dt}+v_C = V_{th} \qquad\Leftrightarrow\;\; GL\,\frac{di_L}{dt}+i_L = I_N`, 'Farklı simgelerle aynı denklem elde edilir; bu nedenle çözüm de aynıdır.'],
      ], title: 'Dualitenin gerekçesi' },
      r`Dualite, sonuçların kontrol edilmesinde kullanılabilir. Yüklü bir kondansatörün kısa devre edilmesi çok büyük bir akıma yol açar. Bunun eşi şudur: akım taşıyan bir bobinin devresinin açılması çok büyük bir gerilime yol açar. Bir dirençle birleştirilen iki kondansatörde bir miktar yük kalabilir. Bunun eşi olarak, paralel bağlı iki bobinde dolaşan bir akım kalabilir.`,
      { trap: r`Dualitede seri ve paralel bağlama da yer değiştirir. “Gerilim kaynağına bağlı, R ile seri C” devresinin eşi “akım kaynağına bağlı, R ile paralel L” devresidir; “R ile seri L” değildir.` },
      { ask: { q: 'Bir kondansatörün boşaldığı direnç iki katına çıkarıldığında boşalma iki kat uzun sürer. Bir bobinin bulunduğu çevredeki direnç iki katına çıkarılırsa bobin akımı nasıl değişir?', options: ['Akım iki kat yavaş söner', 'Akım iki kat hızlı söner', 'Süre değişmez'], answer: 1, why: r`$\tau = L/R$'dir. Direnç büyüdükçe akıma karşı koyan gerilim büyür ve akım daha hızlı azalır.`, wrong: ['Bu sonuç RC devresi için geçerlidir. RL devresinde $R$ paydadadır.', '', r`$\tau = L/R$ olduğundan zaman sabiti $R$'ye bağlıdır.`] } },
      r`Bir devrede hem bobin **hem de** kondansatör varsa enerji bu iki eleman arasında gidip gelebilir ve tek bir üstel fonksiyon çözüm için yeterli olmaz. Bu konu [3. derste](#/lesson/t3) işlenmektedir. Daha önce, [2. derste](#/lesson/t2) birinci dereceden devreler daha ayrıntılı olarak ele alınmaktadır: bağımlı kaynaklar, darbeler ve art arda anahtarlamalar.`,
    ] },
  ],
  recall: [
    ['İndüktörün yasası', r`$v = L\,\frac{di}{dt}$; akım oku, gerilimin + işaretli ucundan girer.`],
    ['Faraday yasası neyi ifade eder?', r`Değişen akı gerilim oluşturur: sarım başına $v = \frac{d\Phi}{dt}$. Sabit akı gerilim oluşturmaz.`],
    ['Bir henrinin diğer birimlerle ifadesi', '1 H = 1 V·s/A. Akım saniyede bir amper değiştiğinde bir voltluk gerilim oluşur.'],
    ['Bobinin gerilimi bilindiğinde akımı nasıl bulunur?', r`$i(t) = i(0)+\frac1L\times$ $v$'nin altındaki alan.`],
    ['Bobinde depolanan enerji', r`$\tfrac12Li^2$. Enerji yalnızca akımın o andaki değerine bağlıdır.`],
    ['Seri ve paralel indüktörler', 'Dirençlerde olduğu gibi, seri bağlamada indüktanslar, paralel bağlamada indüktansların tersleri toplanır.'],
    ['DC kalıcı durumda bobin', 'Kısa devre: gerilimi 0 V\'tur, akımı herhangi bir değer alabilir.'],
    ['Bobin akımı neden ani olarak değişemez?', r`Ani değişim için sonsuz gerilim ($v = L\,\Delta i/\Delta t$) gerekirdi. Ayrıca $\frac12Li^2$ sıfır sürede değişeceğinden sonsuz güç de gerekirdi.`],
    ['$0^+$ anında bobinin yerine ne konur?', r`Değeri $i_L(0^-)$ olan bir akım kaynağı. Bobin başlangıçta enerjisizse açık devre konur.`],
    ['$I_0$ akımı taşıyan bir bobinin kaynağı ayrılıyor ve bobin akımı $R_p$ direncinden geçiyor. $0^+$ anında gerilim nedir?', r`$I_0R_p$. İşareti, önceki gerilimin işaretinin tersidir. Sonuç, kaynak gerilimine bağlı değildir.`],
    ['Serbest döngü diyodunun görevi nedir?', 'Anahtar açıldıktan sonra bobin akımına 0 V gerilimle bir yol sağlar. Böylece anahtarın uçları arasında yalnızca kaynak gerilimi bulunur.'],
    ['RL devresinin zaman sabiti', r`$\tau = L/R_{th}$; buradaki direnç, kaynaklar sıfırlandığında bobinin uçlarından görülen dirençtir.`],
    ['Direncin büyümesi RL devresindeki geçici durumu kısaltır mı, uzatır mı?', 'Kısaltır. Direnç büyüdükçe akıma karşı koyan gerilim de büyür.'],
    ['DC kaynaklarla beslenen devrede bobin akımının son değeri', r`Bobine bağlı devrenin kısa devre akımı: $I_N = V_{th}/R_{th}$.`],
    ['“Kondansatörün gerilimi ani olarak değişemez” ifadesinin dualite ile elde edilen eşi', 'İndüktörün akımı ani olarak değişemez.'],
  ],
  formulas: [
    ['İndüktör yasası', r`v = L\,\frac{di}{dt}`, 'Pasif işaret kuralı.'],
    ['Gerilimden akım', r`i(t) = i(0)+\frac1L\int_0^t v\,dt`, 'İntegral, v eğrisinin altındaki alandır.'],
    ['Depolanan enerji', r`w = \tfrac12L\,i^2`, 'Her an geçerlidir.'],
    ['Seri', r`L = L_1+L_2+\dots`, 'Bobinler arasında manyetik kuplaj yoktur.'],
    ['Paralel', r`\frac1L = \frac1{L_1}+\frac1{L_2}+\dots`, 'Manyetik kuplaj yoktur.'],
    ['Akımın paylaşımı', r`i_1 = i\,\frac{L_2}{L_1+L_2}`, 'Başlangıç akımları sıfır olan paralel iki bobin.'],
    ['Süreklilik', r`i_L(0^+) = i_L(0^-)`, 'Bütün gerilimlerin sonlu olması koşuluyla.'],
    ['Zaman sabiti', r`\tau = \frac{L}{R_{th}}`, 'Bağımsız kaynaklar sıfırlandığında bobinin uçlarından görülen R.'],
    ['Üstel azalma', r`i = I_0\,e^{-Rt/L}`, 'Anahtarlamadan sonra devrede kaynak yoktur.'],
    ['Kaynaklı devre', r`i_L = I_N+[i_L(0)-I_N]\,e^{-t/\tau}`, 'DC kaynaklar, tek bobin.'],
    ['Akımın kesildiği andaki gerilim', r`|v| = I_0\,R_p`, 'R_p, bobin akımı için kalan yolun direncidir.'],
    ['Akım kesildikten sonra oluşan ısı', r`w_R = \tfrac12L\,I_0^2`, 'Seri dirençler arasında R ile orantılı olarak paylaşılır.'],
  ],
  problems: [
    { level: 1, title: 'Akım grafiğinden gerilim ve enerjinin bulunması', text: 'Grafikte 20 mH\'lik bir bobinin akımı verilmiştir. $v$ geriliminin + işareti, akımın girdiği uçtadır.',
      plot: { x: [0, 14], y: [-2, 4], xl: 't (ms)', yl: 'i (A)', alt: 'Akım 6 milisaniyede 0\'dan 3 ampere yükselmekte, 10 milisaniyeye kadar 3 amperde kalmakta, 12 milisaniyede eksi 1 ampere düşmekte ve bu değerde kalmaktadır.', series: [{ pts: [[0, 0], [6, 3], [10, 3], [12, -1], [14, -1]] }], marks: [{ x: 6, y: 3, label: '(6 ms, 3 A)', side: 't' }, { x: 12, y: -1, label: '(12 ms, −1 A)', side: 'b' }] },
      ask: [{ q: '$t = 3$ ms anında $v$ değerini bulunuz.', ans: 10, unit: 'V' }, { q: '$t = 11$ ms anında $v$ değerini bulunuz.', ans: -40, unit: 'V' }, { q: '$t = 8$ ms anında depolanan enerjiyi bulunuz.', ans: 90, unit: 'mJ' }],
      hints: ['Doğrusal bir parçada gerilim = $L$ × akımdaki artış ÷ süre.', 'mH × A ÷ ms = V.'],
      steps: [['0 ile 6 ms arasında akım 3 A artar.', r`v = 20\ \text{mH}\times\frac{3\ \text{A}}{6\ \text{ms}} = 10\ \text{V}`], ['10 ms ile 12 ms arasında akım 3 A\'den −1 A\'e düşer. Akımdaki değişim −4 A\'dir.', r`v = 20\times\frac{-4}{2} = -40\ \text{V}`], ['8 ms\'de akım sabit olduğundan gerilim sıfırdır. Enerji ise sıfır değildir.', r`w = \tfrac12\times20\ \text{mH}\times3^2 = 90\ \text{mJ}`]],
      check_note: 'Alanlar: 6 ms süren +10 V için 60 mV·s, 2 ms süren −40 V için −80 mV·s bulunur. Toplam alan −20 mV·s\'dir. Bu değer 20 mH\'ye bölünürse −1 A, yani akımın son değeri elde edilir.',
      check: ({ sim }) => { const f = t => t < 0 ? 0 : t < 6e-3 ? 500 * t : t < 10e-3 ? 3 : t < 12e-3 ? 3 - 2000 * (t - 10e-3) : -1; const s = sim('I1 I 0,4 0,0 1\nW 0,0 4,0\nL1 L 4,0 4,4 20m\nW 0,4 4,4\nGND 0,4\nN 0,0 A', { I1: { val: f } }).tran({ T: 14e-3, n: 7000, events: [6e-3, 10e-3, 12e-3] }); return [s.vAt(3e-3, 'A'), s.vAt(11e-3, 'A'), .01 * s.iAt(8e-3, 'L1') ** 2 * 1e3]; } },
    { level: 1, title: 'DC kalıcı durumda depolanan enerji', text: 'Devre uzun süredir bağlıdır.',
      fig: 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 4,0 4\nL1 L 4,0 8,0 30m i="i_L" flip\nR2 R 8,0 8,4 8\nR3 R 8,0 12,0 5\nC1 C 12,0 12,4 100u v="v_C\u00a0"\nW 0,4 12,4\nGND 0,4', alt: '24 voltluk kaynak, 4 ohm ve 30 milihenrilik bobin seri bağlıdır; ardından toprağa 8 ohm ile 5 ohm ve 100 mikrofaradlık bir kol bağlanmıştır.',
      ask: [{ q: 'Bobin akımı $i_L$\'yi bulunuz.', ans: 2, unit: 'A' }, { q: '$v_C$ değerini bulunuz.', ans: 16, unit: 'V' }, { q: 'Bobinde ve kondansatörde depolanan toplam enerjiyi bulunuz.', ans: 72.8, unit: 'mJ' }],
      hints: ['Bobin kısa devre, kondansatör açık devredir.', 'Hangi dirençten akım geçmediğini belirleyiniz.'],
      steps: [['Bobinin yerine kısa devre, kondansatörün yerine açık devre konur. 5 Ω\'luk direnç açık devreye bağlı olduğundan akım taşımaz.', r`i_L = \frac{24}{4+8} = 2\ \text{A}`, 'V1 V 0,0 0,4 24 flip name=""\nR1 R 0,0 4,0 4\nW 4,0 8,0\nR2 R 8,0 8,4 8 i="i_L"\nR3 R 8,0 12,0 5\nCo OPEN 12,0 12,4 v="v_C"\nW 0,4 12,4', 'Kalıcı durum devresi: bobinin yerinde kısa devre, kondansatörün yerinde açık devre vardır.'], ['Kondansatörün gerilimi, 8 Ω\'luk direncin gerilimine eşittir.', r`v_C = 2\times8 = 16\ \text{V}`], ['Enerjiler hesaplanır.', r`w_L = \tfrac12\times30\times2^2 = 60\ \text{mJ},\qquad w_C = \tfrac12\times0.1\times16^2 = 12.8\ \text{mJ}`], ['Toplam enerji:', r`60+12.8 = 72.8\ \text{mJ}`]],
      check: ({ sim }) => { const d = sim().dc(), i = d.i('L1'), v = d.vd('C1'); return [i, v, (.015 * i * i + 5e-5 * v * v) * 1e3]; } },
    { level: 1, title: 'Kaynaksız RL devresi', text: '2 A taşıyan 0.3 H\'lik bir bobin, $t=0$ anında 60 Ω\'luk bir direncin uçlarına bağlanıyor. Devrede kaynak kalmıyor.',
      fig: 'L1 L 0,0 0,4 300m flip ic=-2\nW 0,0 5,0\nR1 R 5,0 5,4 60 i="i"\nW 0,4 5,4', alt: 'Tek bir çevre oluşturan 300 milihenrilik bobin ve 60 ohmluk direnç; i akımı dirençten aşağı doğru geçmektedir.',
      ask: [{ q: 'Zaman sabitini bulunuz.', ans: 5, unit: 'ms' }, { q: 'İlk anda direncin gerilimini bulunuz.', ans: 120, unit: 'V' }, { q: '$t = 10$ ms anında $i$ değerini bulunuz.', ans: 0.2707, unit: 'A' }, { q: 'Enerjinin yarısı ne kadar süre sonra harcanmış olur?', ans: 1.733, unit: 'ms' }],
      hints: ['Akım ani olarak değişemez; bu nedenle $0^+$ anında hâlâ 2 A\'dir.', 'Enerjinin yarıya inmesi, akımın yarıya inmesi demek değildir. Enerji $i^2$ ile orantılıdır.'],
      steps: [['Zaman sabiti.', r`\tau = \frac{300\ \text{mH}}{60\ \Omega} = 5\ \text{ms}`], ['İlk anda akım hâlâ 2 A\'dir.', r`v = 2\times60 = 120\ \text{V}`], ['10 ms, zaman sabitinin iki katıdır.', r`i = 2\,e^{-2} = 0.271\ \text{A}`], ['Enerji, akımın karesiyle orantılı olarak azalır.', r`\frac{w}{w_0} = e^{-2t/\tau} = \tfrac12`], ['Her iki tarafın logaritması alınır.', r`t = \frac{\tau\ln2}{2} = \frac{5\times0.693}{2} = 1.73\ \text{ms}`]],
      check: ({ sim }) => { const s = sim(null || 'L1 L 0,0 0,4 300m ic=-2\nW 0,0 5,0\nR1 R 5,0 5,4 60\nW 0,4 5,4\nGND 0,4').tran({ T: 40e-3, n: 16000, ic: true }), i = s.i('R1'); return [cross(s.t, i, 2 / Math.E) * 1e3, i[0] * 60, i[4000], cross(s.t, i.map(x => x * x), 2) * 1e3]; } },
    { level: 2, title: 'Röle bobininin akımının sönmesi', text: 'Röle, bir elektromıknatıs bobininin hareket ettirdiği bir anahtardır. Verilen röle bobininin indüktansı 90 mH, direnci 30 Ω\'dur. Bobin uzun süredir kaynağa bağlıdır. $t=0$ anında S anahtarı açılıyor. Diyot idealdir. Bobin akımı 0.1 A\'e düştüğünde röle bırakmaktadır.',
      fig: 'V1 V 0,0 0,6 12 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 name="S" show="t = 0"\nW 4,0 9,0\nR1 R 5,0 5,3 30 i="i_L"\nL1 L 5,3 5,6 90m\nR2 R 9,0 9,3 60\nD1 D 9,6 9,3 name="D"\nW 0,6 9,6\nGND 0,6\nN 5,0 A', alt: '12 voltluk kaynak, bir anahtar üzerinden A düğümüne bağlıdır. A ile toprak arasında 30 ohm ve 90 milihenrilik bobin vardır. Ayrıca A ile toprak arasında, 60 ohmluk bir direnç ve anodu toprağa bağlı bir diyot seri bağlıdır.',
      ask: [{ q: 'Anahtar açılmadan önceki bobin akımını bulunuz.', ans: 0.4, unit: 'A' }, { q: '$t=0^+$ anında açık anahtarın uçları arasındaki gerilim kaç volttur?', ans: 36, unit: 'V' }, { q: 'Röle, anahtar açıldıktan ne kadar süre sonra bırakır?', ans: 1.386, unit: 'ms' }, { q: '60 Ω\'luk direncin yerine kısa devre konsaydı bu süre ne kadar olurdu?', ans: 4.159, unit: 'ms' }, { q: 'Anahtar açıldıktan sonra 60 Ω\'luk dirençte oluşan toplam ısıyı bulunuz.', ans: 4.8, unit: 'mJ' }],
      hints: ['Anahtar açılmadan önce diyot kesimdedir. Bu durumda diyodun gerilimini belirleyiniz.', 'Anahtar açıldıktan sonra 0.4 A\'lik akım, diyottan ve 60 Ω\'luk dirençten yukarı doğru geçer. Bu durumda A düğümünün gerilimini bulunuz.', 'Her iki dirençten aynı akım geçer; bu nedenle ısı 30 : 60 oranında paylaşılır.'],
      steps: [
        ['**Önceki durum.** A düğümü +12 V\'ta olduğundan diyot kesimdedir. Bobin kısa devredir.', r`i_L = \frac{12}{30} = 0.4\ \text{A}`],
        ['**$0^+$ anı.** Bobin akımı hâlâ 0.4 A\'dir. Akım, diyottan (0 V) ve 60 Ω\'luk dirençten yukarı doğru geçerek bobine döner. Bu direncin üst ucu negatiftir.', r`v_A = -0.4\times60 = -24\ \text{V}`, 'W 0,0 9,0\nR1 R 0,0 0,3 30 flip\nL1 L 0,3 0,6 90m flip\nR2 R 9,0 9,3 60\nD1 D 9,6 9,3 name="D"\nW 0,6 9,6\nN 0,0 A t\nT 4.5,3 "çevre akımı 0.4 A"', 'Anahtar açıldıktan sonraki çevre: bobin, diyot ve 60 ohm'],
        ['Sol kontak 12 V\'ta, sağ kontak −24 V\'tadır.', r`v_S = 12-(-24) = 36\ \text{V}`],
        ['**Azalma.** Toplam direnci 90 Ω olan tek bir çevre vardır.', r`\tau = \frac{90}{30+60} = 1\ \text{ms}`],
        ['Akımın 0.4 A\'den 0.1 A\'e düşme süresi:', r`t = 1\times\ln\frac{0.4}{0.1} = 1.386\ \text{ms}`],
        ['Yalnızca diyot kullanılırsa çevrede yalnızca bobinin 30 Ω\'luk direnci kalır.', r`\tau = \frac{90}{30} = 3\ \text{ms},\qquad t = 3\,\ln4 = 4.159\ \text{ms}`],
        ['**Isı.** Bobinin başlangıç enerjisi:', r`w = \tfrac12\times90\times0.4^2 = 7.2\ \text{mJ}`],
        ['60 Ω\'luk direncin payı:', r`7.2\times\frac{60}{90} = 4.8\ \text{mJ}`],
      ],
      check_note: 'Seri direnç, çevrenin toplam direncini üç katına çıkardığı için röle üç kat daha hızlı bırakır. Buna karşılık anahtarın uçları arasındaki gerilim 12 V yerine 36 V olur.',
      check: ({ sim }) => { const s = sim().tran({ T: 12e-3, n: 24000 }), i = s.i('L1'), f = s.frames[0], q = sim({ R2: 1e-3 }).tran({ T: 12e-3, n: 6000 }); let w = 0; const g = s.i('R2'); for (let k = 1; k < g.length; k++) w += 30 * (g[k] ** 2 + g[k - 1] ** 2) * (s.t[k] - s.t[k - 1]); return [sim().dc().i('L1'), f.vd('S1'), cross(s.t, i, .1) * 1e3, cross(q.t, q.i('L1'), .1) * 1e3, w * 1e3]; } },
    { level: 2, title: 'Bobini besleyen düğüme direnç bağlanması', text: 'Anahtar uzun süredir açıktır. $t=0$ anında kapanmakta ve $R_2$\'yi devreye bağlamaktadır.',
      fig: 'V1 V 0,0 0,6 30 flip name=""\nR1 R 0,0 5,0 10\nR2 R 5,0 5,3 10 i="i_2"\nS1 SW 5,3 5,6 state=open at=0 name="S" show="t = 0"\nR3 R 5,0 10,0 5\nL1 L 10,0 10,6 50m i="i_L"\nW 0,6 10,6\nGND 0,6\nN 5,0 A', alt: '30 voltluk kaynak 10 ohm üzerinden A düğümüne bağlıdır. A ile toprak arasında, anahtarla seri 10 ohmluk bir direnç ve buna paralel olarak 50 milihenrilik bobinle seri 5 ohmluk bir direnç vardır.',
      ask: [{ q: 'Anahtar kapanmadan hemen önce $i_L$ değerini bulunuz.', ans: 2, unit: 'A' }, { q: 'Anahtar kapandıktan hemen sonra A düğümünün gerilimini bulunuz.', ans: 5, unit: 'V' }, { q: 'Anahtar kapandıktan sonraki zaman sabitini bulunuz.', ans: 5, unit: 'ms' }, { q: '$t = 5$ ms anında $i_2$ değerini bulunuz.', ans: 0.658, unit: 'A' }, { q: 'Son duruma ulaşıldığında bobinin verdiği toplam enerjiyi bulunuz.', ans: 43.75, unit: 'mJ' }],
      hints: ['$0^+$ anında bobini 2 A\'lik bir akım kaynağı olarak çiziniz ve A düğümünde KAY\'ı yazınız.', 'Son durum için bobinin yerine kısa devre koyunuz: 5 Ω ve 10 Ω bu durumda paraleldir.'],
      steps: [
        ['**Önceki durum.** Tek çevre vardır; bobin = kısa devre.', r`i_L = \frac{30}{10+5} = 2\ \text{A}`],
        ['**Başlangıç.** Bobin 2 A\'lik bir akım kaynağıdır. A düğümünde KAY: $R_1$\'den gelen akım, düğümden çıkan akımların toplamına eşittir.', r`\frac{30-v_A}{10} = \frac{v_A}{10}+2`, 'V1 V 0,0 0,4 30 flip name=""\nR1 R 0,0 5,0 10\nR2 R 5,0 5,4 10 i="i_2"\nR3 R 5,0 10,0 5\nLs I 10,0 10,4 2 name=""\nW 0,4 10,4\nN 5,0 A t', 'Sıfır artı anı: bobin 2 amperlik akım kaynağı olarak çizilmiştir.'],
        ['Denklem 10 ile çarpılır ve çözülür.', r`30-v_A = v_A+20 \qquad\Rightarrow\; v_A = 5\ \text{V},\qquad i_2(0^+) = 0.5\ \text{A}`],
        ['**τ.** Kaynak sıfırlanır. Bobinin uçlarından görülen direnç, 5 Ω ile paralel bağlı iki 10 Ω\'luk direncin seri eşdeğeridir.', r`R_{th} = 5+5 = 10\ \Omega,\qquad \tau = \frac{50}{10} = 5\ \text{ms}`],
        ['**Son durum.** Bobin = kısa devre. A düğümündeki Thévenin eşdeğeri, 5 Ω\'luk seri dirence sahip 15 V\'luk bir kaynaktır ve 5 Ω\'luk direnci besler.', r`i_L(\infty) = \frac{15}{5+5} = 1.5\ \text{A},\qquad v_A = 1.5\times5 = 7.5\ \text{V}`],
        ['Buna göre $i_2$, 0.5 A\'den 0.75 A\'e yükselir.', r`i_2(5\,\text{ms}) = 0.75-0.25\,e^{-1} = 0.658\ \text{A}`],
        ['Başlangıçtaki ve son durumdaki **enerji**:', r`\tfrac12\times50\times(2^2-1.5^2) = 43.75\ \text{mJ}`],
      ],
      check_note: r`$0^+$ anında bobin gerilimi $v_A-5\times2 = -5$ V'tur; dolayısıyla akım $5/0.05 = 100$ A/s hızla azalır. Formül de aynı sonucu verir: 0.5 A'lik fark, 5 ms'lik zaman sabitine bölünür.`,
      check: ({ sim }) => { const s = sim().tran({ T: .08, n: 32000 }), i = s.i('L1'), a = i[0], b = i[i.length - 1]; return [sim().dc().i('L1'), s.frames[0].v('A'), tauOf(s.t, i) * 1e3, s.iAt(5e-3, 'R2'), 25 * (a * a - b * b)]; } },
    { level: 2, title: 'Üç bobinli devrede kare darbe', text: 'Bütün bobinlerin başlangıç akımı sıfırdır. Kaynak, $t=0$\'dan 5 ms\'ye kadar +12 V vermektedir. Daha sonra kaynak gerilimi −8 V olmakta ve bu değerde kalmaktadır.',
      fig: 'V1 V 0,0 0,4 v_s flip name=""\nL1 L 0,0 5,0 10m i="i"\nL2 L 5,0 5,4 30m i="i_2"\nW 5,0 10,0\nL3 L 10,0 10,4 60m i="i_3"\nW 0,4 10,4\nGND 0,4\nN 5,0 A', alt: 'v_s gerilim kaynağı, 10 milihenrilik bir bobini ve ona seri bağlı, birbirine paralel 30 ve 60 milihenrilik iki bobini beslemektedir.',
      ask: [{ q: 'Kaynağın uçlarından görülen eşdeğer indüktansı bulunuz.', ans: 30, unit: 'mH' }, { q: '$i$\'nin en büyük değerini bulunuz.', ans: 2, unit: 'A' }, { q: 'Bu anda $i_2$ değerini bulunuz.', ans: 1.333, unit: 'A' }, { q: 'İlk 5 ms boyunca A düğümünün gerilimini bulunuz.', ans: 8, unit: 'V' }, { q: '$i$ hangi $t$ anında yeniden sıfır olur?', ans: 12.5, unit: 'ms' }],
      hints: ['Bobinleri, dirençlerde olduğu gibi eşdeğerlerine indirgeyiniz.', 'Bobine sabit gerilim uygulandığında akım doğrusal olarak değişir.', 'Akımın yeniden sıfır olması için negatif alan pozitif alana eşit olmalıdır.'],
      steps: [
        ['Önce paralel bobinlerin, sonra seri bağlamanın eşdeğeri bulunur.', r`\frac{30\times60}{90} = 20\ \text{mH},\qquad L = 10+20 = 30\ \text{mH}`, 'V1 V 0,0 0,4 v_s flip name=""\nL1 L 0,0 5,0 10m\nL2 L 5,0 5,4 20m name=""\nW 0,4 5,4\nN 5,0 A t', 'İndirgenmiş devre: seri bağlı 10 milihenri ve 20 milihenri'],
        ['Akım 5 ms boyunca doğrusal olarak artar.', r`i(5\,\text{ms}) = \frac{12\times5}{30} = 2\ \text{A}`],
        ['Bu andan sonra gerilim negatif olduğundan akım azalır. Akımın tepe değeri 2 A\'dir. Bu akım iki bobin arasında paylaşılır; indüktansı küçük olan bobinden daha büyük akım geçer.', r`i_2 = 2\times\frac{60}{30+60} = 1.333\ \text{A}`],
        ['Gerilim, indüktanslarla orantılı olarak bölünür.', r`v_A = 12\times\frac{20}{30} = 8\ \text{V}`],
        ['Akımın sıfıra dönmesi için gerilim −8 V iken −60 V·ms\'lik bir alan gerekir.', r`\frac{60}{8} = 7.5\ \text{ms} \qquad\Rightarrow\; t = 5+7.5 = 12.5\ \text{ms}`],
      ],
      check_note: r`$i_2$ ayrı olarak da hesaplanabilir: 30 mH'lik bobine 5 ms boyunca 8 V uygulandığında $\frac{8\times5}{30} = 1.333$ A bulunur. Diğer bobinin akımı $\frac{8\times5}{60} = 0.667$ A, toplam akım 2 A'dir.`,
      check: ({ sim }) => { const s = sim('V1 V 0,0 0,4 1\nL1 L 0,0 5,0 10m\nL2 L 5,0 5,4 30m\nW 5,0 10,0\nL3 L 10,0 10,4 60m\nW 0,4 10,4\nGND 0,4\nN 5,0 A', { V1: { val: t => t < 0 ? 0 : t < 5e-3 ? 12 : -8 } }).tran({ T: 14e-3, n: 14000, events: [5e-3], ic: true }), i = s.i('L1'), m = Math.max(...i), k = i.indexOf(m); return [12 / ((i[2000] - i[1000]) / 1e-3) * 1e3, m, s.i('L2')[k], s.vAt(2e-3, 'A'), cross(s.t.slice(k), i.slice(k), 0) * 1e3]; } },
    { level: 3, title: 'Tek anahtarlı, bobin ve kondansatörlü devre', text: 'Anahtar uzun süredir açıktır. $t=0$ anında kapanmakta ve A düğümünü doğrudan toprağa bağlamaktadır. $i_S$ akımının pozitif yönü, anahtardan aşağı doğrudur.',
      fig: 'V1 V 0,0 0,6 24 flip name=""\nR1 R 0,0 4,0 4\nW 4,0 12,0\nR2 R 4,0 4,3 20\nC1 C 4,3 4,6 500u v="v_C\u00a0"\nS1 SW 8,0 8,6 state=open at=0 name="S" show="t = 0"\nR3 R 12,0 12,3 8\nL1 L 12,3 12,6 400m i="i_L"\nW 0,6 12,6\nGND 0,6\nN 4,0 A', alt: '24 voltluk kaynak 4 ohm üzerinden A düğümüne bağlıdır. A ile toprak arasında üç kol vardır: 20 ohm ve 500 mikrofarad, bir anahtar, 8 ohm ve 400 milihenri.',
      ask: [{ q: 'Anahtar kapanmadan hemen önce $i_L$ değerini bulunuz.', ans: 2, unit: 'A' }, { q: 'Anahtar kapanmadan hemen önce $v_C$ değerini bulunuz.', ans: 16, unit: 'V' }, { q: 'Anahtar kapandıktan hemen sonra $i_S$ değerini bulunuz.', ans: 4.8, unit: 'A' }, { q: '$t = 20$ ms anında $i_S$ değerini bulunuz.', ans: 4.768, unit: 'A' }, { q: '$i_S$ önce biraz azalmakta, sonra artmaktadır. Akım en küçük değerini hangi anda alır?', ans: 8.664, unit: 'ms' }],
      hints: ['Kapalı anahtar A düğümünü 0 V\'ta tutar. Bu nedenle üç kol birbirini etkilemez.', 'Bobin akımı A düğümüne anahtardan **yukarı** doğru geçerek döner. Kondansatör akımı ise anahtardan **aşağı** doğru geçer.', 'En küçük değerde eğim sıfırdır. Bu anda iki üstel terimin eğimlerinin toplamı sıfır olmalıdır.'],
      steps: [
        ['**Önceki durum.** Bobin = kısa devre, kondansatör = açık devre.', r`i_L = \frac{24}{4+8} = 2\ \text{A},\qquad v_C = v_A = 2\times8 = 16\ \text{V}`],
        ['**Sonraki durum.** A düğümü 0 V\'ta tutulur. Devre, her biri anahtardan geçen üç bağımsız çevreye ayrılır.', r`i_1 = \frac{24-0}{4} = 6\ \text{A}\ \text{(sabit)}`, 'V1 V 0,0 0,6 24 flip name=""\nR1 R 0,0 4,0 4 i="i_1" flip\nW 4,0 12,0\nR2 R 4,0 4,3 20\nC1 C 4,3 4,6 500u\nW 8,0 8,6\nR3 R 12,0 12,3 8\nL1 L 12,3 12,6 400m i="i_L"\nW 0,6 12,6\nN 4,0 A t\nT 9.2,3 "i_S ↓"', 'Kapandıktan sonra anahtar, A ile toprak arasında kısa devredir.'],
        ['Kondansatör 20 Ω üzerinden boşalır. Boşalma akımı + levhadan çıkar, A düğümüne gelir ve anahtardan aşağı doğru geçer.', r`\tau_C = 20\times0.5 = 10\ \text{ms},\qquad i_C = \frac{16}{20}\,e^{-t/10} = 0.8\,e^{-t/10}`],
        ['Bobin akımı kendi kolundan aşağı doğru akar ve anahtardan **yukarı** doğru geçerek döner.', r`\tau_L = \frac{400}{8} = 50\ \text{ms},\qquad i_L = 2\,e^{-t/50}`],
        ['A düğümüne KAY uygulanır; $t$ ms cinsindendir.', r`i_S = 6+0.8\,e^{-t/10}-2\,e^{-t/50}`],
        ['Başlangıçta:', r`i_S(0^+) = 6+0.8-2 = 4.8\ \text{A}`],
        ['20 ms anında:', r`i_S = 6+0.8\,e^{-2}-2\,e^{-0.4},\qquad i_S = 6+0.108-1.341 = 4.768\ \text{A}`],
        ['**En küçük değer.** Her üstel terimin eğimi, terimin değerinin kendi $\\tau$\'suna bölümünün ters işaretlisidir.', r`-0.08\,e^{-t/10}+0.04\,e^{-t/50} = 0`],
        ['Denklemin iki tarafı $0.08\\,e^{-t/50}$\'ye bölünür.', r`e^{-t/10+t/50} = \tfrac12 \qquad\Rightarrow\; e^{-0.08\,t} = \tfrac12`],
        ['Her iki tarafın logaritması alınır.', r`t = \frac{0.693}{0.08} = 8.66\ \text{ms}`],
      ],
      check_note: 'Bu anda $i_S = 6+0.336-1.682 = 4.65$ A\'dir; bu değer hem 4.8 A\'den hem de 4.77 A\'den küçüktür. Sonunda depolanan enerjinin tamamı harcanır ve $i_S = 6$ A olur.',
      check: ({ sim }) => { const d = sim().dc(), s = sim().tran({ T: .04, n: 40000 }), i = s.i('S1'); let k = 0; i.forEach((x, j) => { if (x < i[k]) k = j; }); return [d.i('L1'), d.vd('C1'), i[0], i[20000], s.t[k] * 1e3]; } },
    { level: 3, title: 'Boşalma direncinin seçilmesi', text: r`Bir kaldırma mıknatısının indüktansı 5 H, direnci 20 Ω'dur ve mıknatıs 100 V ile çalışmaktadır. $R_d$ boşalma direnci mıknatısa sürekli olarak paralel bağlıdır. S anahtarı uzun süre kapalı kaldıktan sonra açılıyor. Şu iki koşul sağlanmalıdır: Mıknatısın geriliminin büyüklüğü hiçbir zaman 400 V'u aşmamalıdır. Anahtar açıldıktan 0.2 s sonra akım, ilk değerinin en çok %5'i olmalıdır.`,
      fig: 'V1 V 0,0 0,6 100 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 name="S" show="t = 0"\nW 4,0 9,0\nR1 R 5,0 5,3 20 i="i_L"\nL1 L 5,3 5,6 5\nRd R 9,0 9,6 R_d name=""\nW 0,6 9,6\nGND 0,6\nN 5,0 A', alt: '100 voltluk kaynak bir anahtar üzerinden A düğümüne bağlıdır. A ile toprak arasında 20 ohm ve 5 henrilik mıknatıs ile ona paralel R_d boşalma direnci vardır.',
      ask: [{ q: 'Birinci koşulu sağlayan en büyük $R_d$ değerini bulunuz.', ans: 80, unit: 'Ω' }, { q: 'İkinci koşulu sağlayan en küçük $R_d$ değerini bulunuz.', ans: 54.89, unit: 'Ω' }, { q: '$R_d = 80$ Ω seçiliyor. Anahtar açıldıktan sonra bu dirençte oluşan toplam ısıyı bulunuz.', ans: 50, unit: 'J' }, { q: 'Mıknatıs çalışırken bu $R_d$ direncinde harcanan gücü bulunuz.', ans: 125, unit: 'W' }, { q: '$R_d$\'ye seri bağlanan ideal bir diyot bu güç kaybını ortadan kaldırır. $R_d = 80$ Ω ve bu diyot kullanıldığında, $0^+$ anında açık anahtarın uçları arasındaki gerilimi bulunuz.', ans: 500, unit: 'V' }],
      hints: ['Anahtar açıldıktan hemen sonraki gerilim, akım × $R_d$ çarpımına eşittir.', 'Zaman sabiti $5/(20+R_d)$\'dir. İkinci koşulu $\\tau$ cinsinden yazınız.', 'Anahtar açıldıktan sonra diyot iletimdedir; bu nedenle $v_A$ değişmez.'],
      steps: [
        ['Anahtar açılmadan önceki akım:', r`I_0 = \frac{100}{20} = 5\ \text{A}`],
        ['**Birinci koşul.** $0^+$ anında akımın tamamı $R_d$\'den geçer. Gerilimin sönme süresince alacağı en büyük değer bu andadır.', r`5\,R_d\le400 \qquad\Rightarrow\; R_d\le80\ \Omega`],
        ['**İkinci koşul.** Akım, $20+R_d$ çevre direnciyle azalır.', r`e^{-0.2/\tau}\le0.05 \qquad\Rightarrow\; \tau\le\frac{0.2}{\ln20} = 0.06676\ \text{s}`],
        ['$\\tau = 5/(20+R_d)$ yerine yazılır.', r`20+R_d\ge\frac{5}{0.06676} = 74.89 \qquad\Rightarrow\; R_d\ge54.9\ \Omega`],
        ['Buna göre 54.9 Ω ile 80 Ω arasındaki her değer uygundur.'],
        ['80 Ω için **ısı**: önce depolanan enerji, sonra $R_d$\'nin 100 Ω\'luk çevredeki payı bulunur.', r`w = \tfrac12\times5\times5^2 = 62.5\ \text{J},\qquad 62.5\times\frac{80}{100} = 50\ \text{J}`],
        ['**Güç kaybı.** Anahtar kapalıyken $R_d$\'nin gerilimi 100 V\'tur.', r`p = \frac{100^2}{80} = 125\ \text{W}`],
        ['**Diyotlu durum** (anot toprak tarafındadır). Mıknatıs çalışırken $R_d$\'den akım geçmez. Anahtar açıldığında diyot iletime geçer ve A düğümünün gerilimi −400 V olur.', r`v_S = 100-(-400) = 500\ \text{V}`, 'V1 V 0,0 0,6 100 flip name=""\nS1 SW 0,0 4,0 state=open name="S"\nW 4,0 9,0\nR1 R 5,0 5,3 20 i="i_L"\nL1 L 5,3 5,6 5\nRd R 9,0 9,3 80 name="R_d"\nD1 D 9,6 9,3 name="D"\nW 0,6 9,6\nN 5,0 A t', 'Diyotla seri bağlı boşalma direnci'],
      ],
      check_note: 'İki koşul birbiriyle çelişen gereksinimler doğurur: hızlı sönme, yüksek gerilim gerektirir. Mıknatısın indüktör geriliminin altındaki alanın büyüklüğü her zaman $L I_0 = 25$ V·s\'dir.',
      check: ({ sim }) => { const run = R => sim({ Rd: R }).tran({ T: .2, n: 2000 }); const bis = (f, a, b) => { for (let k = 0; k < 30; k++) { const m = (a + b) / 2; f(m) ? a = m : b = m; } return a; }; const a = bis(R => -run(R).frames[0].v('A') <= 400, 10, 300), b = bis(R => run(R).end.i('L1') > .25, 1, 300); const s = sim({ Rd: 80 }).tran({ T: .6, n: 12000 }), g = s.i('Rd'); let w = 0; for (let k = 1; k < g.length; k++) w += 40 * (g[k] ** 2 + g[k - 1] ** 2) * (s.t[k] - s.t[k - 1]); const q = sim('V1 V 0,0 0,6 100\nS1 SW 0,0 4,0 state=closed at=0\nW 4,0 9,0\nR1 R 5,0 5,3 20\nL1 L 5,3 5,6 5\nRd R 9,0 9,3 80\nD1 D 9,6 9,3\nW 0,6 9,6\nGND 0,6').tran({ T: .01, n: 100 }); return [a, b, w, sim({ Rd: 80 }).dc().p('Rd'), q.frames[0].vd('S1')]; } },
    { level: 4, title: 'Paralel iki bobinde kalan akım', text: r`Her iki bobin de idealdir ve başlangıçta akım taşımaz. $S_1$ ve $S_2$ açıktır.

**1. adım.** $t=0$ anında $S_1$ kapanıyor. $i_1$ 4 A'e ulaştığı anda $S_1$ açılıyor ve aynı anda $S_2$ kapanıyor.

**2. adım.** Devre uzun süre bu durumda bırakılıyor.

**3. adım.** Daha sonra $S_2$ kapalı kalırken $S_1$ yeniden kapanıyor.`,
      fig: 'V1 V 0,0 0,6 12 flip name=""\nR1 R 0,0 4,0 2\nS1 SW 4,0 7,0 state=open name="S_1"\nW 7,0 15,0\nR2 R 7,0 7,6 6\nL1 L 11,0 11,6 60m i="i_1"\nS2 SW 15,0 15,3 state=open name="S_2"\nL2 L 15,3 15,6 30m i="i_2"\nW 0,6 15,6\nGND 0,6\nN 7,0 A', alt: '12 voltluk kaynak, 2 ohm ve S1 anahtarı üzerinden A düğümüne bağlıdır. A ile toprak arasında 6 ohm, 60 milihenrilik bobin ve 30 milihenrilik bobinle seri S2 anahtarı vardır.',
      ask: [{ q: '$i_1$ hangi anda 4 A\'e ulaşır?', ans: 43.94, unit: 'ms' }, { q: '2. adımın sonunda $i_1$ değerini bulunuz.', ans: 2.667, unit: 'A' }, { q: '2. adımda 6 Ω\'luk dirençte oluşan toplam ısıyı bulunuz.', ans: 0.16, unit: 'J' }, { q: '3. adımın başlamasından uzun süre sonra $i_2$ değerini bulunuz.', ans: 1.333, unit: 'A' }, { q: '$i_2$, 3. adımın başlamasından ne kadar süre sonra sıfırdan geçer?', ans: 14.65, unit: 'ms' }],
      hints: ['1. adımdaki devre, kaynaklı bir RL devresidir. $L_1$\'in uçlarından görülen $I_N$ ve $R_{th}$ değerlerini bulunuz.', '2. adımda iki bobinin gerilimi her an eşittir. Buna göre $L_1\\,\\Delta i_1 = L_2\\,\\Delta i_2$ olur. Son durumda dirençten akım geçmez.', '$\\Delta i_1$ ile $\\Delta i_2$ arasındaki bağıntı 3. adımda da geçerlidir. Bu bağıntı ve toplam akım, akımların bobinler arasındaki paylaşımını belirler.', '$i_1+i_2$ toplamı bakımından iki bobin tek bir $L_1\\parallel L_2$ bobinine eşdeğerdir. Bu eşdeğer bobin için bulunan $\\tau$, devredeki bütün büyüklüklerin $\\tau$ değeridir.'],
      steps: [
        ['**1. adım.** $L_1$\'in uçlarından bakılır: bobin kısa devre olduğunda kaynak akımının tamamı bobinden geçer. Kaynak sıfırlandığında 2 Ω ve 6 Ω paraleldir.', r`I_N = \frac{12}{2} = 6\ \text{A},\qquad R_{th} = \frac{2\times6}{8} = 1.5\ \Omega,\qquad \tau = \frac{60}{1.5} = 40\ \text{ms}`],
        ['Akım 0 A\'den 6 A\'e doğru artar. Son değere olan fark 6 A\'den 2 A\'e iner.', r`t = 40\,\ln\frac{6}{6-4} = 40\,\ln3 = 43.94\ \text{ms}`],
        ['**2. adım.** Başlangıçta $L_1$\'in akımı 4 A, $L_2$\'nin akımı 0 A\'dir. Üç elemanın gerilimi ortaktır: $v$.', '', 'R2 R 0,0 0,4 6 flip\nW 0,0 9,0\nL1 L 5,0 5,4 60m i="i_1"\nL2 L 9,0 9,4 30m i="i_2"\nW 0,4 9,4\nN 0,0 A t', '2. adım: paralel bağlı 6 ohm, 60 milihenri ve 30 milihenri'],
        ['Gerilimler eşit olduğundan alanlar da eşittir. Bu nedenle akımlardaki değişimler arasında her an aynı bağıntı vardır.', r`60\,(i_1-4) = 30\,(i_2-0) \qquad\Rightarrow\; i_2 = 2\,(i_1-4)`],
        ['Son durumda hiçbir büyüklük değişmez; $v=0$ olur ve 6 Ω\'luk dirençten akım geçmez. A düğümüne KAY uygulandığında, yalnızca iki bobinin oluşturduğu çevrede dolaşan bir akım kaldığı görülür.', r`i_1+i_2 = 0`],
        ['Bağıntılar birleştirilir.', r`i_1+2i_1-8 = 0 \qquad\Rightarrow\; i_1 = \tfrac83 = 2.667\ \text{A},\qquad i_2 = -2.667\ \text{A}`],
        ['**Isı** = başlangıçtaki enerji − son durumdaki enerji. Son durumda bobinlerde enerji kalır.', r`w_0 = \tfrac12\times0.06\times4^2 = 0.48\ \text{J}`],
        ['', r`w_1 = \tfrac12\times0.09\times2.667^2 = 0.32\ \text{J},\qquad w_R = 0.16\ \text{J}`],
        ['**3. adım.** Bobinlerin gerilimi yine ortaktır; bu nedenle aynı bağıntı geçerliliğini korur. Son durumda her iki bobin de kısa devredir ve toplam akımları 6 A\'dir.', r`i_1+i_2 = 6,\qquad i_2 = 2\,(i_1-4)`],
        ['Denklemler çözülür. Alışılmış paylaşım kuralı (2 A ve 4 A) burada geçerli **değildir**, çünkü bobinlerin başlangıç akımları sıfır değildir.', r`3i_1 = 14 \qquad\Rightarrow\; i_1 = 4.667\ \text{A},\qquad i_2 = 1.333\ \text{A}`],
        ['**Zaman sabiti.** İki bobin, $\\frac{60\\times30}{90} = 20$ mH\'lik tek bir bobine eşdeğerdir. Bu bobinin uçlarından görülen direnç 1.5 Ω\'dur.', r`\tau = \frac{20}{1.5} = 13.33\ \text{ms}`],
        ['$i_2$, −2.667 A\'den 1.333 A\'e değişir.', r`i_2 = 1.333-4\,e^{-t/13.33\,\text{ms}}`],
        ['Akımın sıfırdan geçtiği an:', r`t = 13.33\,\ln\frac{4}{1.333} = 14.65\ \text{ms}`],
      ],
      check_note: r`2. adımdaki ısı doğrudan da bulunabilir. Gerilim, $-4\times6 = -24$ V değerinden başlayarak $\tau = 20/6 = 3.33$ ms zaman sabitiyle söner. $\frac{24^2}{6}\times\frac{3.33\ \text{ms}}{2} = 0.16$ J bulunur. Bu devre, [bir dirençle birleştirilen iki kondansatörden oluşan devrenin](#/lesson/s6/9) eşidir: orada bir miktar yük, burada bir miktar akım kalır.`,
      check: ({ sim }) => { const base = 'V1 V 0,0 0,6 12\nR1 R 0,0 4,0 2\nS1 SW 4,0 7,0 state=open at=A1\nW 7,0 15,0\nR2 R 7,0 7,6 6\nL1 L 11,0 11,6 60m\nS2 SW 15,0 15,3 state=open at=A2\nL2 L 15,3 15,6 30m\nW 0,6 15,6\nGND 0,6'; const a = sim(base.replace('A1', '0').replace('A2', '9')).tran({ T: .06, n: 12000 }), t1 = cross(a.t, a.i('L1'), 4), t3 = .1; const s = sim(base.replace('A1', `0,${t1},${t3}`).replace('A2', `${t1}`)).tran({ T: .28, n: 56000 }), g = s.i('R2'), j = s.t.findIndex(t => t >= t3), k1 = s.t.findIndex(t => t > t1); let w = 0; const e = (x, y) => .03 * x * x + .015 * y * y; const i1 = s.i('L1'), i2 = s.i('L2'); w = .03 * 16 - e(i1[j - 1], i2[j - 1]); return [t1 * 1e3, i1[j - 1], w, i2[i2.length - 1], (cross(s.t.slice(j), i2.slice(j), 0) - t3) * 1e3]; } },
  ],
});
})();
