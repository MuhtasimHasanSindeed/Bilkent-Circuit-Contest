/* Generated from ../s2.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;

/* ---- drawings used more than once ---- */
/* cube of 12 equal resistors. Corners: x to the right, y up, z to the back */
const XY = (x, y, z) => `${x * 7 + z * 2},${(1 - y) * 7 + (1 - z) * 2}`;
const cube = (opts = {}) => {
  const L = []; let k = 0;
  for (const z of [0, 1]) for (const y of [0, 1]) for (const x of [0, 1]) {
    const a = `${x}${y}${z}`;
    if (!x) L.push([a, `1${y}${z}`]); if (!y) L.push([a, `${x}1${z}`]); if (!z) L.push([a, `${x}${y}1`]);
  }
  const P = s => XY(+s[0], +s[1], +s[2]);
  return L.filter(e => !(opts.cut || []).includes(e.join('-'))).map(e => `R${++k} R ${P(e[0])} ${P(e[1])} ${opts.R || 1} nolabel`).concat(Object.entries(opts.names || {}).map(([p, [n, s]]) => `N ${P(p)} ${n} ${s}`)).join('\n');
};
const CUBE_BODY = cube({ names: { '000': ['A', 'l'], '111': ['B', 'r'] } });
const CUBE_FACE = cube({ names: { '000': ['A', 'l'], '110': ['B', 'r'], '100': ['m', 'b'], '010': ['m2', 'l'], '101': ['m3', 'r'], '011': ['m4', 't'] } }).replace('m2 l', 'm2 l show=m').replace('m3 r', 'm3 r show=m').replace('m4 t', 'm4 t show=m');
const CUBE_EDGE = cube({ names: { '000': ['A', 'l'], '100': ['B', 'b'] } });
const tag = (x, y, side, t) => { const w = t.replace(/[_{}]/g, '').length * 8.2 / 48 + 0.75; return `T ${+(x + (side === 'l' ? -w : w)).toFixed(2)},${y} "${t}" color=1`; };
const bridge = (a, b, c, d, g, v) => { const u = x => (typeof x === 'number' ? ' ' + x + ' Ω' : ''), z = x => (typeof x === 'number' ? x : ''); return `V1 V -1.2,0 -1.2,8 ${v} flip
W -1.2,0 7,0
W -1.2,8 7,8
R1 R 7,0 3,4 ${z(a)} nolabel
R2 R 3,4 7,8 ${z(b)} nolabel
R3 R 7,0 11,4 ${z(c)} nolabel
R4 R 11,4 7,8 ${z(d)} nolabel
${tag(5, 1.7, 'l', 'R_1' + u(a))}
${tag(5, 6.3, 'l', 'R_2' + u(b))}
${tag(9, 1.7, 'r', 'R_3' + u(c))}
${tag(9, 6.3, 'r', (d === 'x' ? 'R_x' : 'R_4') + u(d))}
${g}
N 3,4 C l
N 11,4 D r
GND 7,8`; };
const ladder = (n, a, b) => { let s = 'V1 V 0,0 0,4 10 flip\n', k = 0; for (let i = 0; i < n; i++) s += `R${++k} R ${i * 4},0 ${i * 4 + 4},0 ${a} name=""
R${++k} R ${i * 4 + 4},0 ${i * 4 + 4},4 ${b} name=""
W ${i * 4},4 ${i * 4 + 4},4
`; return s + 'GND 0,4'; };
const gridFig = (() => { let s = '', k = 0; for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) { if (x < 3) s += `R${++k} R ${x * 4},${y * 4} ${x * 4 + 4},${y * 4} 1 nolabel
`; if (y < 2) s += `R${++k} R ${x * 4},${y * 4} ${x * 4},${y * 4 + 4} 1 nolabel
`; } return s + 'N 4,4 A l show=""\nN 8,4 B r show=""\nT 3.5,3.45 A color=1\nT 8.5,3.45 B color=1\nT -1,4 …\nT 13,4 …\nT 6,-1 ⋮\nT 6,9 ⋮'; })();
/* triangle of triangles for the last problem */
const gasket = (n, R) => { const E = []; const f = (x, y, m) => { if (m === 0) { const a = [x, y], b = [x + 3, y], c = [x + 1.5, y - 2.6]; E.push([a, b], [b, c], [c, a]); return; } const d = 3 * 2 ** (m - 1); f(x, y, m - 1); f(x + d, y, m - 1); f(x + d / 2, y - d / 3 * 2.6, m - 1); }; f(0, 0, n); const s = p => `${+p[0].toFixed(3)},${+p[1].toFixed(3)}`, w = 3 * 2 ** n; return { E, s, src: E.map((e, i) => `R${i + 1} R ${s(e[0])} ${s(e[1])} ${R} nolabel`).join('\n') + `
N 0,0 A l
N ${w},0 B r
N ${s([w / 2, -w / 3 * 2.6])} C t` }; };

BCC.lesson({
  id: 's2',
  intro: 'Biri yükle, biri enerjiyle ilgili iki yasa, her devrenin ne yapacağını belirler. Bu derste bu yasaların nereden geldiğini öğrenecek ve onlarla büyük direnç devrelerini tek bir sayıya indireceksin. Küpler, merdivenler ve hiç bitmeyen ızgaralar da buna dahil.',
  goals: [
    'Düğümleri, kolları ve çevreleri saymak, KAY\'ı ve KGY\'yi doğru işaretlerle yazmak',
    'Seri, paralel ve bölücü formüllerini çıkarmak, böylece onları hiç yanlış hatırlamamak',
    'Karışık bir çizimi düğümlerine ad vererek çözmek',
    'Bir köprünün dengeli olup olmadığını sınamak ve dengeyi kullanarak bir direnci devreden çıkarmak',
    'Eşit gerilimli düğümleri birleştirmek ya da ayırmak için simetriyi kullanmak, örneğin direnç küpünde',
    'Y ile Δ arasında iki yönde de dönüşüm yapmak',
    'Sonsuz merdivenlerin ve ızgaraların direncini bulmak',
  ],
  prereqs: [
    { title: 'Kesirleri toplamak ve bir toplamı ters çevirmek', body: [
      'Kesirler ancak paydaları aynıysa toplanır. Her birinin payını ve paydasını eksik olan çarpanla çarp. Bu, 1 ile çarpmak demektir, yani değer değişmez.',
      { derive: [
        [r`\frac1a+\frac1b = \frac{b}{ab}+\frac{a}{ab}`, 'İkisini de ortak $ab$ paydasına getir.'],
        [r`= \frac{a+b}{ab}`, 'Şimdi payları topla.'],
        [r`\frac{1}{\frac1a+\frac1b} = \frac{ab}{a+b}`, 'Sonucun tamamını ters çevir. “Çarpım bölü toplam” budur.'],
      ] },
      'Sayılarla: $\\frac16+\\frac13 = \\frac{1}{6}+\\frac{2}{6} = \\frac36 = \\frac12$. Ters çevirince 2 olur.',
      { trap: 'Parçaları ayrı ayrı ters çeviremezsin. $\\frac16+\\frac13=\\frac12$ ve bunun tersi 2\'dir. Kesinlikle $6+3=9$ değildir.' },
      { ask: { q: '$\\dfrac{1}{\\frac14+\\frac1{12}}$ işlemini yap.', ans: 3, unit: '', why: '$\\frac{3}{12}+\\frac1{12} = \\frac4{12} = \\frac13$, ters çevirince 3 olur. Çarpım bölü toplam da aynısını verir: $48/16 = 3$.' } },
    ] },
    { title: 'İki bilinmeyenli iki denklem', body: [
      'İki bilinmeyenli tek bir denklemin sonsuz çözümü vardır. Farklı iki denklem ise genellikle tek bir sayı çiftini belirler. Yapacağımız şey, denklemleri bilinmeyenlerden biri yok olacak şekilde birleştirmektir.',
      { derive: [
        [r`\begin{aligned}&4x + 2y = 14,\\[5pt]&2x + 6y = 12\end{aligned}`, 'İki denklem. Bilinmeyenlerden birinin katsayısını eşitleyecek bir sayı ara.'],
        [r`4x + 12y = 24`, 'İkinci denklemin iki tarafını da 2 ile çarp. Eşitlik bozulmaz ve artık onda da $4x$ vardır.'],
        [r`(4x+12y)-(4x+2y) = 24-14`, 'Birinci denklemi çıkar. Eşit şeylerden eşit şeyler çıkarılırsa kalanlar da eşittir.'],
        [r`10y = 10 \;\Rightarrow\; y = 1`, '$x$ gitti, $y$ doğrudan okunur.'],
        [r`4x + 2 = 14 \;\Rightarrow\; x = 3`, '$y=1$ değerini baştaki denklemlerden birine koy.'],
      ], title: 'Yok etme yöntemi' },
      'Bulduğun çifti her zaman, son adımda kullanmadığın denklemde dene: $2(3)+6(1) = 12$. Doğru.',
    ] },
    { title: 'İkinci dereceden denklem formülü', body: [
      '$x^2 - 4x - 12 = 0$ gibi bir denklemde $x$ iki kez geçer, bu yüzden onu doğrudan yalnız bırakamayız. Püf noktası tam kare oluşturmaktır. $(x-h)^2 = x^2 - 2hx + h^2$ olduğunu hatırla.',
      { derive: [
        [r`x^2 - px - q = 0`, 'Karşımıza çıkacak biçim. $p$ ve $q$ pozitiftir.'],
        [r`x^2 - px + \frac{p^2}{4} = q + \frac{p^2}{4}`, '$q$\'yu sağa geçir. İki tarafa da $p^2/4$ ekle. Bu sayı, sol taraf tam kare olsun diye seçildi.'],
        [r`\left(x-\frac p2\right)^2 = \frac{p^2+4q}{4}`, 'Sol tarafı kare olarak yaz, sağdaki kesirleri topla.'],
        [r`x = \frac{p \pm \sqrt{p^2+4q}}{2}`, 'İki tarafın da karekökünü al, sonra $p/2$ ekle. Kök iki işareti de alabilir.'],
      ], title: 'Tam kareye tamamlama' },
      '$p=4$ ve $q=12$ için: $x = \\frac{4\\pm\\sqrt{64}}{2}$, yani 6 ya da −2. $x$ bir dirençse yalnızca pozitif olan anlamlıdır.',
    ] },
    { title: 'Oranlar ve içler dışlar çarpımı', body: [
      'İki kesir, ancak ve ancak çapraz çarpımları eşitse eşittir. Bunu görmek için iki tarafı da iki paydayla çarp:',
      { eq: r`\frac{a}{b}=\frac{c}{d}\quad\Longleftrightarrow\quad ad = bc` },
      'Kullanacağımız bir bilgi daha: bir $T$ toplamı $a:b$ oranında paylaştırılırsa paylar $T\\frac{a}{a+b}$ ve $T\\frac{b}{a+b}$ olur. Oranları doğrudur ve toplamları $T$ eder.',
    ] },
  ],
  sections: [
    /* 1 */
    { title: 'Düğümler, kollar ve akım yasası', body: [
      'İdeal telin her yerinde gerilim aynıdır. Bu yüzden, ne kadar uzun ve kıvrımlı çizilmiş olursa olsun, birbirine bağlı telin tamamı devre açısından **tek bir noktadır**.',
      '- **Düğüm**, düz telle birleştirilmiş noktaların kümesidir.\n- **Kol**, iki uçlu bir eleman ile bağlantı telleridir. Bir düğümden başka bir düğüme gider.\n- **Çevre**, hiçbir düğümden iki kez geçmeyen kapalı yoldur.',
      { fig: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 5,0 2\nR2 R 5,0 5,4 6\nR3 R 5,0 10,0 1\nR4 R 10,0 10,4 5\nW 0,4 10,4\nN 0,0 A\nN 5,0 B\nN 10,0 C\nN 5,4 D b', alt: 'Bir kaynak ve dört direnç. Düğümler: sol üstte A, üst ortada B, sağ üstte C ve alttaki telin tamamı D.', cap: 'Dört düğüm var: A, B, C ve D. Alttaki telin tamamı tek bir D düğümüdür. Beş kol var: kaynak ve dört direnç. Üç çevre var: sol, sağ ve dıştan dolaşan büyük çevre.' },
      'Bu üç çevreden yalnızca ikisi bağımsızdır, çünkü dıştaki çevre öteki ikisinin birleşimidir. Kaç bağımsız çevre olduğunu hiç çizim yapmadan, sayarak bulabilirsin.',
      { derive: [
        [r`n-1\ \text{kol, bütün } n \text{ düğümü bağlar}`, 'Birbirine bağlı olmayan düğümlerle, hiç kol yokken başla. Yeni bir şey bağlayan her kol, devreye bir düğüm katar. $n-1$ kol sonra her şey birbirine bağlıdır ve henüz hiç çevre yoktur.'],
        [r`\ell = b-(n-1)`, 'Bundan sonraki her kol zaten bağlı olan düğümler arasındadır, yani her biri yeni bir çevre kapatır. $b$ kolun $b-(n-1)$ tanesi böyledir.'],
        [r`\ell = 5-(4-1) = 2`, 'Yukarıdaki devre için.'],
      ], title: 'Bağımsız çevreleri saymak' },
      { h: 'Akım yasası nereden gelir' },
      'Bir düğümü $\\Delta t$ süresi boyunca izle. Tellerin birleştiği nokta yük depolayamaz, yük de yoktan var olmaz, yok da edilemez. Demek ki aynı sürede ne kadar yük giriyorsa o kadarı çıkmalıdır.',
      { fig: 'R1 R 0,6 6,6 1 name="" show="" i="i_1" iat=b\nR2 R 6,6 6,0 1 name="" show="" i="i_2"\nR3 R 6,6 12,6 1 name="" show="" i="i_3"\nN 6,6 "" b', alt: 'Bir düğümde buluşan üç direnç. i1 akımı soldan girer, i2 yukarıdan çıkar, i3 sağdan çıkar.', cap: 'Bu düğüme bir akım girer, iki akım çıkar.' },
      { derive: [
        [r`i_1\,\Delta t = i_2\,\Delta t + i_3\,\Delta t`, '$\\Delta t$ süresinde giren yük, çıkan yüke eşittir.'],
        [r`i_1 = i_2 + i_3`, '$\\Delta t$\'ye böl.'],
        [r`\sum i_{\text{in}} = \sum i_{\text{out}}`, 'Aynı mantık kaç tel olursa olsun geçerlidir: giren (in) akımların toplamı, çıkan (out) akımların toplamına eşittir. Bu, **Kirchhoff\'un akım yasasıdır**, kısaca KAY.'],
        [r`-i_1+i_2+i_3 = 0`, 'Aynı yasanın başka bir yazılışı: çıkan akımları pozitif, girenleri negatif say. Toplamları sıfırdır. 3. derste bu biçimi kullanacağız.'],
      ], title: 'Yükün korunumundan KAY' },
      { video: 'kirchhoff' },
      'KAY bütün bir bölge için de geçerlidir. Devrenin herhangi bir parçasının çevresine kapalı bir çizgi çiz ve içerideki her düğümün KAY denklemini topla. İçerideki iki düğüm arasında akan akım birinden çıkıp ötekine girer, yani birbirini götürür. Geriye yalnızca çizgiyi kesen akımlar kalır.',
      { key: '**KAY.** Her düğümde ve her kapalı bölgede giren akım = çıkan akım.' },
      { ask: { q: 'Ayrı iki pilli devre yalnızca tek bir telle birleştirilmiş. Bu telden ne kadar akım geçer?', options: ['Pillere bağlıdır', 'Hiç geçmez', 'Pil akımlarının küçük olanı kadar'], answer: 1, why: 'Devrelerden birinin çevresine kapalı bir çizgi çiz. Bu çizgiyi yalnızca o tek tel keser, bu yüzden akımı sıfır olmalıdır.', wrong: ['KAY\'ı, devrelerden birini tümüyle içine alan bölgeye uygula.', , 'Karşıya geçen yükün geri dönecek yolu olmazdı.'] } },
      { trap: 'Çizimde düz telle birleştirilmiş iki nokta **tek** düğümdür. Yanlış çözümler en çok bunları iki düğüm saymakla başlar.' },
    ] },
    /* 2 */
    { title: 'Gerilim yasası', body: [
      'Gerilim, coulomb başına enerjidir. Her düğümün toprağa göre belirli tek bir gerilimi vardır. Bir çevreyi dolaşınca başladığın düğüme, yani aynı gerilime geri dönersin. Bütün iniş ve çıkışlar birbirini götürmelidir.',
      { derive: [
        [r`v_{ab}+v_{bc}+v_{ca}`, 'Çevreyi a → b → c → a sırasıyla dolaş ve gerilim düşümlerini topla.'],
        [r`(v_a-v_b)+(v_b-v_c)+(v_c-v_a)`, 'Her düşüm, iki düğüm geriliminin farkıdır.'],
        [r`= 0`, 'Her düğüm gerilimi bir kez artı, bir kez eksi işaretle geçer.'],
      ], title: 'Enerjinin korunumundan KGY' },
      'Enerji diliyle: bir çevreyi dolaşan coulomb, verdiği her joule\'ü geri alır. Almasaydı sonsuza kadar dönüp her turda enerji kazanabilirdi.',
      { key: '**KGY.** Her çevrede gerilimlerin toplamı sıfırdır. Çevreyi dolaş ve her eleman için **ilk** karşılaştığın işareti yaz: + uçtan giriyorsan $+v$, − uçtan giriyorsan $-v$.' },
      'Dirençlerin üzerinde hazır işaret yoktur, onları sen koyarsın. +, akım okunun girdiği uca konur.',
      { example: 'bir çevre, iki kaynak', text: 'Önce $i$ akımını, sonra işaretli düğümler arasındaki $v_{ab}$ gerilimini bul.', fig2: 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 6,0 3 i="i" v="v_1"\nV2 V 6,0 6,4 9\nR2 R 6,4 0,4 2 v="v_2" flip\nN 6,0 a\nN 0,4 b b', alt: 'Solda 24 voltluk kaynak, üstte 3 ohm, sağda artısı üstte 9 voltluk kaynak, altta 2 ohm olan bir çevre. a düğümü sağ üst köşe, b düğümü sol alt köşe.', steps: [
        ['Akım için bir yön seç. Biz saat yönünü alıyoruz. Her dirençte akımın girdiği uca + koy: $R_1$\'de sola, $R_2$\'de sağa.'],
        ['b\'den başla ve saat yönünde yürü. $V_1$\'e − ucundan gireriz, o hâlde $-24$ yaz. Sonra $R_1$ ve $V_2$ gelir, ikisine de + ucundan gireriz. $R_2$\'ye de + ucundan gireriz.', r`-24 + v_1 + 9 + v_2 = 0`],
        ['Her direncin gerilimini Ohm yasasıyla yaz.', r`-24 + 3i + 9 + 2i = 0`],
        ['Terimleri topla ve çöz.', r`5i = 15\;\Rightarrow\; i = 3\ \text{A}`],
        ['Şimdi $v_{ab}$. a\'dan b\'ye **herhangi** bir yoldan yürü ve düşümleri topla. Sağdaki yolda önce $V_2$\'nin + ucuyla, sonra $R_2$\'nin + ucuyla karşılaşırız.', r`v_{ab} = 9 + 2\times 3 = 15\ \text{V}`],
        ['Soldaki yol da aynı sonucu vermelidir. $R_1$\'de akıma karşı yürürüz, bu yüzden işareti eksidir. $V_1$\'e ise + ucundan gireriz.', r`v_{ab} = -3\times 3 + 24 = 15\ \text{V}`],
      ] },
      'Devrede iki bağımsız çevre varsa yine aynı iki yasa yeter. Bir denklem sistemi verirler.',
      { example: 'iki çevre', text: '$R_3$ direncini iki pil birlikte besliyor. Üç akımı da bul.', fig2: 'V1 V 0,0 0,4 14 flip\nR1 R 0,0 5,0 2 i="i_1"\nR3 R 5,0 5,4 2 i="i_3"\nR2 R 10,0 5,0 4 i="i_2"\nV2 V 10,0 10,4 12\nW 0,4 10,4', alt: 'Solda 14 voltluk kaynak ve 2 ohm, sağda 12 voltluk kaynak ve 4 ohm, ikisi de ortadaki 2 ohmluk direnci besliyor', steps: [
        ['Üst orta düğümde KAY.', r`i_3 = i_1 + i_2`],
        ['Sol çevrede KGY.', r`\begin{aligned}&-14 + 2i_1 + 2(i_1+i_2) = 0\\[5pt]&\Rightarrow\ 4i_1 + 2i_2 = 14\end{aligned}`],
        ['Sağ çevrede KGY: sağdaki kaynaktan başla, $R_2$\'den geç ve $R_3$\'ten aşağı in.', r`\begin{aligned}&-12 + 4i_2 + 2(i_1+i_2) = 0\\[5pt]&\Rightarrow\ 2i_1 + 6i_2 = 12\end{aligned}`],
        ['Bunlar “Başlamadan önce” bölümünde çözdüğümüz iki denklemdir.', r`i_1 = 3\ \text{A},\quad i_2 = 1\ \text{A},\quad i_3 = 4\ \text{A}`],
        ['$R_3$\'ün gerilimiyle kontrol et. İki taraftan bakınca da aynı çıkmalıdır.', r`\begin{aligned}&2\times4 = 8,\quad 14-2\times3 = 8,\\[5pt]&12-4\times1 = 8\ \text{V}\end{aligned}`],
      ] },
      { trap: 'KGY bir akım kaynağından geçebilir ama onun için asla 0 V yazma. Gerilimi bilinmez. Ona bir ad ver ya da onu içermeyen bir çevre seç.' },
      { ask: { q: 'Bir çevrede 9 V\'luk pil, art arda bağlı üç direnci besliyor. İkisinin gerilimi 2 V ve 4 V. Üçüncünün gerilimi kaçtır?', ans: 3, unit: 'V', why: '$9 = 2 + 4 + v$, yani $v = 3$ V.' } },
    ] },
    /* 3 */
    { title: 'Seri ve paralel', body: [
      'İki devre, bir uç çiftinde yapılan hiçbir ölçümle birbirinden ayırt edilemiyorsa o uçlarda **eşdeğerdir**: aynı gerilim her zaman aynı akımı verir. O zaman birinin yerine ötekini koyabiliriz ve devrenin geri kalanı bunu fark etmez.',
      { h: 'Seri' },
      'İkisinden de zorunlu olarak aynı akım geçiyorsa dirençler **seridir**. Bu, ortak bir düğümleri varsa ve o düğüme **başka hiçbir şey** bağlı değilse olur.',
      { fig: 'R1 R 0,0 5,0 i="i" v="v_1"\nR2 R 5,0 9,0 v="v_2"\nP 0,0 a l\nP 9,0 b r\nT 11.8,0 "eşdeğeri"\nReq R 14.5,0 19.5,0 name="" show="R_1 + R_2" i="i" v="v"\nP 14.5,0 a l\nP 19.5,0 b r', alt: 'a ile b arasında art arda R1 ve R2, yanında tek bir eşdeğer direnç: R1 artı R2' },
      { derive: [
        [r`v = v_1+v_2`, 'KGY: a\'dan b\'ye giderken düşümler toplanır.'],
        [r`v = iR_1 + iR_2`, 'Her birine Ohm yasası. Orta düğümdeki KAY, akımın aynı olduğunu söyler.'],
        [r`\frac{v}{i} = R_1+R_2`, '$i$ parantezine al ve böl. Uçlardaki $v/i$ oranı eşdeğer dirençtir.'],
      ], title: 'Seri dirençler toplanır' },
      { h: 'Paralel' },
      'Birinin iki ucu ötekinin iki ucuna bağlıysa dirençler **paraleldir**. O zaman gerilimleri aynıdır.',
      { fig: 'R1 R 2,0 2,4 i="i_1"\nR2 R 5,0 5,4 i="i_2"\nW 0,0 5,0\nW 0,4 5,4\nP 0,0 a l\nP 0,4 b l\nT 8.1,2 "eşdeğeri"\nReq R 12,0 12,4 name="" show="R_1 ∥ R_2" i="i"\nW 10.7,0 12,0\nW 10.7,4 12,4\nP 10.7,0 a l\nP 10.7,4 b l', alt: 'a ile b arasında yan yana R1 ve R2, yanında tek bir eşdeğer direnç: çarpım bölü toplam' },
      { derive: [
        [r`i = i_1+i_2`, 'Üst düğümde KAY.'],
        [r`i = \frac{v}{R_1}+\frac{v}{R_2}`, 'Ohm yasası. Küçük çevredeki KGY, ikisinin de geriliminin aynı $v$ olduğunu söyler.'],
        [r`\frac{i}{v} = \frac1{R_1}+\frac1{R_2} = \frac{1}{R_{eq}}`, '$v$\'ye böl. İletkenlik $G=1/R$ ile yazarsan $G_{eq}=G_1+G_2$ olur.'],
        [r`R_{eq} = \frac{R_1R_2}{R_1+R_2}`, 'Ters çevir. Bunu $R_1\\parallel R_2$ diye yazarız.'],
      ], title: 'Paralel iletkenlikler toplanır' },
      'Hep elinin altında olması gereken üç bilgi, hepsi formülden çıkar:',
      '- Paralel bağlı $n$ tane eşit $R$ direncinin eşdeğeri $R/n$\'dir.\n- Paralel eşdeğer, her zaman **içindeki en küçük dirençten de küçüktür**, çünkü yeni bir yol eklemek akımın geçişini ancak kolaylaştırır.\n- “Çarpım bölü toplam” iki direnç içindir. Üç direnç varsa iletkenlikleri topla ya da önce ikisini, sonra üçüncüyü hesapla.',
      { trap: 'Uç uca değen iki direncin ortak düğümüne üçüncü bir şey bağlıysa bunlar seri değildir. Akım oradan ayrılabilir.' },
      { example: 'önce katla, sonra aç', text: 'Önce kaynaktan çıkan akımı, sonra son dirençteki $i_4$ akımını bul.', fig2: 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 4 i="i"\nR2 R 5,0 5,4 12\nR3 R 5,0 10,0 2\nR4 R 10,0 10,4 4 i="i_4"\nW 0,4 10,4', alt: '24 voltluk kaynak, seri 4 ohm, paralel 12 ohm, son kolda 2 ohm ve 4 ohm', steps: [
        ['Kaynağa **en uzak** uçtan başla. $R_3$ ve $R_4$\'ten aynı akım geçer, yani seridirler.', r`2+4 = 6\ \Omega`, 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 4 i="i"\nR2 R 5,0 5,4 12\nR34 R 9,0 9,4 6 i="i_4"\nW 5,0 9,0\nW 0,4 9,4', 'Son kol artık 12 ohma paralel tek bir 6 ohmluk direnç'],
        ['Bu 6 Ω\'un iki ucu da $R_2$ ile ortaktır, yani paraleldirler.', r`\frac{12\times 6}{12+6} = 4\ \Omega`, 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 4 i="i"\nR234 R 5,0 5,4 4 v="v" flip\nW 0,4 5,4', 'Kaynağa seri bağlı iki 4 ohmluk direnç'],
        ['Geriye tek bir çevre kaldı.', r`i = \frac{24}{4+4} = 3\ \text{A}`],
        ['Şimdi geri aç. 4 Ω\'luk bloğun gerilimi şudur:', r`v = 3\times 4 = 12\ \text{V}`],
        ['Bir önceki adımda aynı 12 V, 6 Ω\'luk kolun üzerindeydi.', r`i_4 = \frac{12}{6} = 2\ \text{A}`],
        ['KAY ile kontrol: $R_2$, $12/12 = 1$ A çeker ve $1+2 = 3$ A eder.'],
      ] },
      { ask: { q: '$6\\ \\Omega \\parallel 3\\ \\Omega \\parallel 2\\ \\Omega$ kaç eder?', ans: 1, unit: 'Ω', why: '$\\frac16+\\frac13+\\frac12 = \\frac{1+2+3}{6} = 1$ S, yani 1 Ω.' } },
    ] },
    /* 4 */
    { title: 'Gerilim ve akım bölücüler', body: [
      'İki kalıp o kadar sık karşına çıkar ki sonucu ezbere bilmeye değer.',
      { h: 'Gerilim bölücü: seri dirençler gerilimi paylaşır' },
      { fig: 'V1 V 0,0 0,6 V_s flip name=""\nR1 R 0,0 5,0 i="i" v="v_1"\nR2 R 5,0 5,6 v="v_2" flip\nW 0,6 5,6', alt: 'Kaynağa seri bağlı R1 ve R2. v2, R2\'nin gerilimidir.' },
      { derive: [
        [r`i = \frac{V_s}{R_1+R_2}`, 'Toplam direnci $R_1+R_2$ olan tek bir çevre.'],
        [r`v_2 = iR_2 = V_s\,\frac{R_2}{R_1+R_2}`, '$R_2$\'ye Ohm yasası. Gerilimdeki pay, dirençteki pay kadardır.'],
        [r`\frac{v_1}{v_2}=\frac{R_1}{R_2}`, 'İkisinden de aynı akım geçer, bu yüzden gerilimlerin oranı dirençlerin oranıdır.'],
      ] },
      { h: 'Akım bölücü: paralel dirençler akımı paylaşır' },
      { fig: 'I1 I 0,4 0,0 I_s flip name=""\nR1 R 4,0 4,4 i="i_1"\nR2 R 8,0 8,4 i="i_2"\nW 0,0 8,0\nW 0,4 8,4', alt: 'Paralel bağlı R1 ve R2\'yi besleyen akım kaynağı' },
      { derive: [
        [r`v = I_s\,\frac{R_1R_2}{R_1+R_2}`, 'Toplam akım çarpı paralel eşdeğer direnç.'],
        [r`i_1 = \frac{v}{R_1} = I_s\,\frac{R_2}{R_1+R_2}`, '$R_1$\'e böl. Kesrin üstünde **öteki** direnç kalır.'],
        [r`i_k = I_s\,\frac{G_k}{G_1+G_2+\cdots}`, 'İkiden fazla kol varsa iletkenlikleri kullan. O zaman formül gerilim bölücüye tıpatıp benzer.'],
      ] },
      { trap: 'Akım bölücüde kesrin üstüne **öteki** direnç gelir. Kendini şöyle sına: küçük dirençten büyük akım geçmelidir.' },
      { h: 'Yük bağlanınca bölücünün çıkışı düşer' },
      'Formül, orta düğümden akım çekilmediğini varsayar. $R_2$\'nin uçlarına bir şey bağlandığı anda bu $R_2$\'ye paralel olur ve alt kısmın direnci azalır.',
      { explore: { title: 'Gerilim bölücüye yük bağlamak', text: 'Bölücünün iki direnci de 10 kΩ. Yükü kaydırarak değiştir ve çıkışı izle. Hangi yükte çıkış 6 V\'un belirgin biçimde altına iner?',
        params: [{ k: 'L', label: 'Yük direnci', min: 1000, max: 1000000, val: 10000, unit: 'Ω', log: true }, { k: 'V', label: 'Kaynak', min: 2, max: 24, step: 1, val: 12, unit: 'V' }],
        circuit: p => `V1 V 0,0 0,6 ${p.V} flip
R1 R 0,0 5,0 10k
R2 R 5,0 5,6 10k
RL R 9,0 9,6 ${p.L} name="R_L" show="${BCC.eng(p.L, 'Ω')}"
W 5,0 9,0
W 0,6 9,6
N 5,0 out
GND 0,6`, novolts: true, alt: 'İki 10 kiloohmluk dirençten oluşan bölücü, alttakinin uçlarına bir yük bağlı',
        read: (p, s) => [['Çıkış gerilimi', s.dc().v('out'), 'V'], ['Yüksüz çıkış', p.V / 2, 'V'], ['Alt kısmın direnci, 10 kΩ ∥ yük', 1e4 * p.L / (1e4 + p.L), 'Ω']],
        note: (p, s) => { const x = 100 * (1 - s.dc().v('out') / (p.V / 2)); return x < 2 ? `Yük, 10 kΩ'a göre büyük. Çıkış yalnızca %${x.toFixed(1)} düşüyor.` : `Çıkış %${x.toFixed(0)} düştü. Basit bölücü formülü artık geçerli değil.`; } } },
      { ask: { q: '12 mA\'lik bir akım, paralel bağlı 2 kΩ ve 4 kΩ arasında bölünüyor. 2 kΩ\'luk dirençten ne kadar akım geçer?', ans: 8, unit: 'mA', why: '$12\\times\\frac{4}{2+4} = 8$ mA. Küçük direnç büyük payı alır.' } },
    ] },
    /* 5 */
    { title: 'Karışık bir devreyi yeniden çizmek', body: [
      'Sınavlardaki çizimler çoğu zaman bilerek kafa karıştırıcı yapılır. Çaresi hep aynıdır ve düşünmeden uygulanabilir. Bir direncin sayfanın neresinde durduğu önemli değildir. Önemli olan yalnızca hangi iki düğümü birleştirdiğidir.',
      '- **Düğümlere ad ver.** Uçlardan birinden başla ve kalemini ulaşabildiğin bütün düz teller boyunca gezdir. Dokunduğun her yer aynı harfi alır. Bir elemanın öbür tarafına ancak yeni bir harfe başlamak için geç.\n- **Liste yap.** Her direnç için iki ucundaki harfleri yaz.\n- **İşe yaramayanları at.** İki uçta aynı harf varsa direnç kısa devre edilmiştir: gerilimi de akımı da yoktur.\n- **Yeniden çiz.** Listeden yola çık, iki ucu en sola ve en sağa koy.',
      { example: 'zikzak', text: 'Üç direnç yan yana duruyor ve seriymiş gibi görünüyor. İki tel üzerlerinden atlıyor. A ile B arasındaki direnç kaçtır?', fig2: 'R1 R 0,0 4,0 6\nR2 R 4,0 8,0 12\nR3 R 8,0 12,0 4\nW 0,0 0,-2 8,-2 8,0\nW 4,0 4,2 12,2 12,0\nP -2,0 A l\nW -2,0 0,0\nP 14,0 B r\nW 12,0 14,0', alt: 'Bir sırada üç direnç: 6, 12 ve 4 ohm. Bir tel sol ucu ikinci ile üçüncü direncin arasındaki noktaya bağlıyor. Başka bir tel birinci ile ikinci direncin arasındaki noktayı sağ uca bağlıyor.', steps: [
        ['A\'dan başlayan tel boyunca ilerle. Tel $R_1$\'in sol ucuna değer, üstten de $R_2$ ile $R_3$ arasındaki noktaya ulaşır. Hepsine A de.'],
        ['B\'den başlayan tel boyunca ilerle. Tel $R_3$\'ün sağ ucuna değer, alttan da $R_1$ ile $R_2$ arasındaki noktaya ulaşır. Hepsine B de.', '', 'R1 R 0,0 4,0 6\nR2 R 4,0 8,0 12\nR3 R 8,0 12,0 4\nN 0,0 A t\nN 4,0 B t\nN 8,0 A2 t show="A"\nN 12,0 B2 t show="B"', 'Direnç sırası, aralarında A, B, A, B düğüm harfleriyle'],
        ['Listeyi yap. $R_1$, A ile B\'yi birleştirir. $R_2$, B ile A\'yı birleştirir. $R_3$, A ile B\'yi birleştirir. Başka düğüm yok.'],
        ['Üçü de aynı iki düğüm arasındadır, yani paraleldirler.', r`\frac1R = \frac16+\frac1{12}+\frac14 = \frac{2+1+3}{12} = \frac12`, 'R1 R 2,0 2,4 6\nR2 R 5,0 5,4 12\nR3 R 8,0 8,4 4\nW 0,0 8,0\nW 0,4 8,4\nP 0,0 A l\nP 0,4 B l', 'A ile B arasında yan yana üç direnç'],
        ['Ters çevir.', r`R_{AB} = 2\ \Omega`],
      ] },
      { h: 'Kısa devre edilmiş direnci bulmak' },
      { fig: 'R1 R 0,0 4,0 5\nR2 R 4,0 8,0 8\nW 4,0 4,-2 8,-2 8,0\nR3 R 8,0 12,0 7\nP 0,0 A l\nP 12,0 B r\nN 4,0 c b\nN 8,0 d b show="c"', alt: 'Yan yana 5, 8 ve 7 ohmluk dirençler, 8 ohmluk direncin iki ucu bir telle birleştirilmiş', cap: '$R_2$\'nin iki ucu da aynı c düğümüdür. Üzerinde 0 V vardır ve akım taşımaz. A\'dan B\'ye direnç $5+7 = 12$ Ω\'dur.' },
      { trap: 'Bir ucu boşta kalan direnç de işe yaramaz. Uçlarından biri hiçbir yere gitmiyorsa KAY, ona akım giremeyeceğini söyler. Üzerini çiz.' },
      { ask: { q: 'Bir direncin iki ucu da A düğümü çıkıyor. A ile B arasındaki dirence katkısı nedir?', options: ['Seri olarak eklenir', 'Paralel olarak eklenir', 'Hiçbir katkısı yok'], answer: 2, why: 'Üzerinde gerilim yoksa içinden akım da geçmez. Onu çıkar.' } },
    ] },
    /* 6 */
    { title: 'Wheatstone köprüsü', body: [
      'Bazı devrelerde seri iki direnç de yoktur, paralel iki direnç de. Bunların en küçüğü **köprüdür**: yan yana iki gerilim bölücü ve orta noktaları arasına bağlanmış bir eleman.',
      { fig: bridge('', '', '', '', 'G1 GAL 3,4 11,4', 'V_s').replace('flip\nW', 'flip name=""\nW'), alt: 'Dört dirençten oluşan bir baklava. R1 ve R2 sol tarafı, R3 ve R4 sağ tarafı oluşturur. C ve D orta noktalarını bir ölçü aleti birleştirir.', cap: 'Köprü. G ile işaretli daire, duyarlı bir akımölçerdir (galvanometre).' },
      'Ölçü aletinden akım geçmemesi, C ile D\'nin gerilimlerinin aynı olması demektir. Bunun ne zaman olduğunu bulalım. Aletten akım geçmiyorsa her iki taraf da yüksüz, basit bir bölücüdür.',
      { derive: [
        [r`\begin{aligned}&v_C = V_s\,\frac{R_2}{R_1+R_2},\\[5pt]&v_D = V_s\,\frac{R_4}{R_3+R_4}\end{aligned}`, 'Aynı kaynağa bağlı iki gerilim bölücü.'],
        [r`\frac{R_2}{R_1+R_2} = \frac{R_4}{R_3+R_4}`, '$v_C=v_D$ yaz. Kaynak gerilimi sadeleşir.'],
        [r`R_2R_3 + R_2R_4 = R_1R_4 + R_2R_4`, 'İçler dışlar çarpımı yap ve parantezleri aç.'],
        [r`R_1R_4 = R_2R_3`, '$R_2R_4$\'ü sadeleştir. **Karşılıklı kolların çarpımları eşittir.**'],
        [r`\frac{R_1}{R_2}=\frac{R_3}{R_4}`, 'Aynı koşulun oranlarla yazılışı: iki taraf da gerilimi aynı şekilde böler.'],
      ], title: 'Denge koşulu' },
      { key: '$R_1R_4=R_2R_3$ ise, köprü direncinin değeri ve kaynak ne olursa olsun, bu dirençten akım geçmez. O zaman onu **çıkarabilir** ya da yerine bir **tel** koyabilirsin. İkisi de devrenin geri kalanını değiştirmez.' },
      { h: 'Direnç ölçmek' },
      'Bilinmeyen direnci $R_4$\'ün yerine koy. Ölçü aleti sıfır gösterene kadar $R_2$\'yi ayarla. O zaman $R_4 = R_2R_3/R_1$ olur. Pilin gerilimi önemli değildir, aletin çok doğru ölçmesi de gerekmez. Sıfırı iyi göstermesi yeter.',
      { explore: { title: 'Köprüyü dengele', text: 'Burada $R_1 = 100$ Ω ve $R_3 = 200$ Ω. Ölçü aletinin direnci 50 Ω. Bilinmeyen bir $R_4$ seç, sonra akım sıfır olana kadar $R_2$\'yi çevir.',
        params: [{ k: 'a', label: '$R_2$ (bunu sen çeviriyorsun)', min: 50, max: 300, step: 5, val: 200, unit: 'Ω' }, { k: 'x', label: '$R_4$ (bilinmeyen)', min: 100, max: 500, step: 10, val: 300, unit: 'Ω' }],
        circuit: p => bridge(100, p.a, 200, p.x, 'G1 GAL 3,4 11,4 50 nolabel', 10), alt: 'R2 ve R4\'ü ayarlanabilen Wheatstone köprüsü',
        read: (p, s) => [['Aletin akımı, C\'den D\'ye', s.dc().i('G1'), 'A'], ['$R_1R_4$', (100 * p.x / 1000).toFixed(1) + ' × 10³'], ['$R_2R_3$', (200 * p.a / 1000).toFixed(1) + ' × 10³']],
        note: p => p.a * 200 === p.x * 100 ? 'Dengede. C ile D\'nin gerilimleri aynı ve alet sıfır gösteriyor.' : p.a * 200 > p.x * 100 ? '$R_2$ fazla büyük. C, D\'den daha yüksekte, bu yüzden akım C\'den D\'ye akıyor.' : '$R_2$ fazla küçük. C, D\'den daha alçakta, bu yüzden akım D\'den C\'ye akıyor.' } },
      { ask: { q: 'Bir köprüde $R_1=2$, $R_2=6$, $R_3=3$, $R_4=9$ ve ortadaki direnç 100 (hepsi Ω cinsinden). Üst uç ile alt uç arasındaki direnç kaçtır?', ans: 4.8, unit: 'Ω', why: '$2\\times9 = 6\\times3$, yani köprü dengeli. 100 Ω\'u çıkar. O zaman $8\\parallel12 = 96/20 = 4.8$ Ω.' } },
      { trap: '**Karşılıklı** kolların çarpımlarını kontrol et. Yeniden çizilmiş bir devrede köprü baklavaya benzemeyebilir. Bu yüzden önce düğümleri listele: iki uç, iki orta nokta, beş direnç.' },
    ] },
    /* 7 */
    { title: 'Simetri ve direnç küpü', body: [
      'Köprü bize genel bir şey öğretti. Gerilimi aynı olan iki düğüme iki farklı işlem yapılabilir.',
      { key: 'İki düğümün **gerilimi aynıysa** onları bir telle birleştirebilirsin, çünkü o telden akım geçmez. Aralarındaki herhangi bir direnci de kesebilirsin, çünkü ondan zaten akım geçmiyordur.' },
      'O hâlde iş, devreyi çözmeden eşit gerilimleri bulmaktır. Simetri bunu sağlar. Bir devrenin tek bir çözümü vardır ve buradan iki kural çıkar.',
      { derive: [
        [r`\text{Ayna A ile B'yi yerinde bırakır}`, 'Devreyi, A yine A\'da, B yine B\'de kalacak şekilde yansıt; görünüşü öncekiyle aynı olsun. O zaman çözüm de aynı görünmelidir. Yani **her düğümün gerilimi, aynadaki görüntüsününkiyle aynıdır**. Onları birleştir.'],
        [r`\text{Ayna A ile B'nin yerini değiştirir}`, 'Şimdi A ile B yer değiştirecek şekilde yansıt. (B\'ye göre ölçülen) $v$ gerilimi, ayna görüntüsünde $V-v$ olur.'],
        [r`v = V-v \;\Rightarrow\; v = \tfrac12V`, 'Bu aynanın **üzerindeki** bir düğüm kendi görüntüsüdür. Yani aynanın üzerindeki bütün düğümler tam olarak gerilimin yarısındadır. Hepsini birleştir.'],
      ], title: 'İki ayna kuralı' },
      { h: 'İlk örnek: pencere' },
      'On iki eşit $R$ direnci dört camlı bir pencere oluşturuyor. Karşılıklı köşeler arasındaki direnci arıyoruz.',
      { fig: (() => { let s = '', k = 0; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { if (x < 2) s += `R${++k} R ${x * 4},${y * 4} ${x * 4 + 4},${y * 4} 1 nolabel
`; if (y < 2) s += `R${++k} R ${x * 4},${y * 4} ${x * 4},${y * 4 + 4} 1 nolabel
`; } return s + 'N 0,0 A l\nN 8,8 B r\nN 4,0 p\nN 0,4 q l show="p"\nN 8,0 m\nN 4,4 m2 t show=""\nT 4.6,3.4 m\nN 0,8 m3 b show="m"\nN 8,4 s r\nN 4,8 t b show="s"'; })(), alt: 'Dört kare camlı bir pencere, 12 kenarının her birinde bir direnç var. A sol üst köşe, B sağ alt köşe.', cap: 'Aynı harfli düğümlerin gerilimleri aynıdır. Üç m düğümü, A ile B\'nin yerini değiştiren aynanın üzerindedir, yani gerilimin yarısındadırlar.' },
      { derive: [
        [r`A \to p:\quad R/2`, 'A\'dan iki p düğümüne iki direnç gider. Düğümler birleşince bunlar paralel olur.'],
        [r`p \to m:\quad R/4`, 'Her p\'den iki direnç daha çıkar ve ikisi de bir m düğümünde biter. Böylece dört direnç paralel olur.'],
        [r`R_{AB} = 2\left(\frac R2+\frac R4\right) = \frac32R`, 'm\'den B\'ye giden ikinci yarı, birincinin ayna görüntüsüdür.'],
      ] },
      { h: 'Küp: köşeden karşı köşeye' },
      'Küpün 8 köşesi ve 12 ayrıtı vardır, her köşede 3 ayrıt buluşur. Her ayrıta bir $R$ direnci koy. Önce A ile B\'yi birbirinden olabildiğince uzak seçelim.',
      { fig: CUBE_BODY, alt: 'Her ayrıtında bir direnç olan tel küp. A ön sol alt köşe, B arka sağ üst köşe.', cap: '12 eşit dirençten oluşan küp. Nokta olmadan kesişen çizgiler birbirine bağlı değildir.' },
      { video: 'cube' },
      { derive: [
        [r`I \to \frac I3`, 'Küpü AB doğrusu etrafında üçte bir tur çevir. Aynı görünür. Demek ki A\'daki üç ayrıttan eşit akımlar geçer ve bunların öteki uçlarının gerilimleri aynıdır.'],
        [r`\frac I3 \to \frac I6`, 'Bu uçların her birinde akım iki ayrıta bölünür. Ayna simetrisi nedeniyle bu ikisi de eşittir.'],
        [r`\frac I6 + \frac I6 = \frac I3`, 'B\'ye komşu her köşede böyle iki akım birleşir ve B\'ye akar.'],
        [r`V = \frac I3R+\frac I6R+\frac I3R = \frac56IR`, 'A\'dan B\'ye herhangi bir en kısa yoldan yürü: üç ayrıt. Gerilim düşümlerini KGY ile topla.'],
        [r`R_{\text{cisim}} = \frac56R`, '$I$\'ya böl.'],
      ], title: 'Cisim köşegeni' },
      'Aynı şeyi eşit düğümleri birleştirerek de görebilirsin. Küp, sırasıyla 3, 6 ve 3 paralel dirençten oluşan katmanlara iner.',
      { fig: 'R1 R 0,0 4,0 name="" show="R/3"\nR2 R 4,0 8,0 name="" show="R/6"\nR3 R 8,0 12,0 name="" show="R/3"\nP 0,0 A l\nP 12,0 B r', alt: 'Seri üç direnç: R bölü 3, R bölü 6, R bölü 3' },
      { h: 'Bir yüzün köşegeni boyunca' },
      { fig: CUBE_FACE, alt: 'A\'nın ön sol altta, B\'nin ön sağ üstte olduğu küp. m ile işaretli dört köşe, aralarındaki ayna düzleminin üzerinde.', cap: 'A ile B, ön yüzün karşılıklı köşeleridir. İkisinin yerini değiştiren ayna, m ile işaretli dört köşeden geçer.' },
      { derive: [
        [r`v_m = \tfrac12V`, 'Dört m düğümünün hepsi yer değiştiren aynanın üzerindedir, yani gerilimin yarısındadır. Bir m\'den ötekine giden iki ayrıttan akım geçmez. Onları kes.'],
        [r`A\to m:\quad R,\ \ R,\ \ R+\tfrac R2`, 'A\'dan çıkan iki ayrıt doğrudan bir m düğümüne gider. Üçüncüsü A\'nın arkasındaki köşeye gider, oradan da iki ayrıt paralel olarak m düğümlerine ulaşır.'],
        [r`\frac{1}{R_{Am}} = \frac1R+\frac1R+\frac{2}{3R} = \frac{8}{3R}`, 'Bu üç yol paraleldir.'],
        [r`R_{\text{yüz}} = 2\times\frac{3R}{8} = \frac34R`, 'm\'den B\'ye giden öteki yarı aynısıdır ve buna seridir.'],
      ], title: 'Yüz köşegeni' },
      { h: 'Bir ayrıt boyunca' },
      { fig: CUBE_EDGE, alt: 'A\'nın ön sol altta, B\'nin ön sağ altta olduğu küp, aynı ayrıtın iki ucunda komşular' },
      'A ile B\'yi yerinde bırakan ayna “yukarı” ile “arka” yönlerinin yerini değiştirir. Böylece A\'nın üstündeki köşe, A\'nın arkasındaki köşeyle eşleşir. Bu çifte c de. Aynı şekilde B\'nin üstündeki köşe, arkasındakiyle eşleşir. Bu çifte d de. Uzaktaki ayrıt son iki köşeyi, e ile f\'yi birleştirir.',
      { fig: 'R1 R 0,4 4,4 name="" show="R"\nR2 R 0,4 0,0 name="" show="R/2" flip\nR3 R 4,4 4,0 name="" show="R/2"\nR4 R 0,0 4,0 name="" show="R/2" flip\nR5 R 0,0 0,-4 name="" show="R/2" flip\nR6 R 0,-4 4,-4 name="" show="R"\nR7 R 4,-4 4,0 name="" show="R/2"\nN 0,4 A l\nN 4,4 B r\nN 0,0 c l\nN 4,0 d r\nN 0,-4 e l\nN 4,-4 f r', alt: 'Katlanmış küp. A\'dan B\'ye R. A\'dan c\'ye, c\'den d\'ye, d\'den B\'ye R bölü 2. c\'den e\'ye, f\'den d\'ye R bölü 2 ve e\'den f\'ye R.', cap: 'Eşit düğümler birleştirildikten sonra küp. Üst üste katlanan iki ayrıt $R/2$ olur.' },
      { derive: [
        [r`c\to e\to f\to d:\quad \tfrac R2+R+\tfrac R2 = 2R`, 'Her zamanki gibi en uzak uçtan başla. Bu üçü seridir.'],
        [r`2R\parallel\tfrac R2 = \tfrac25R`, 'Bu, c\'den d\'ye giden doğrudan bağlantıya paraleldir.'],
        [r`\tfrac R2+\tfrac25R+\tfrac R2 = \tfrac75R`, 'A\'dan c\'ye ve d\'den B\'ye giden bağlantıları ekle.'],
        [r`R_{\text{ayrıt}} = R\parallel\tfrac75R = \tfrac7{12}R`, 'Son olarak, A\'dan B\'ye giden doğrudan ayrıt buna paraleldir.'],
      ], title: 'Ayrıt' },
      { table: [['Küpteki uçlar', 'Direnç'], ['bir ayrıtın iki ucu (komşu)', '$\\frac{7}{12}R$'], ['yüz köşegeninin iki ucu', '$\\frac{9}{12}R = \\frac34R$'], ['cisim köşegeninin iki ucu', '$\\frac{10}{12}R = \\frac56R$']] },
      { trap: 'Simetri hem devre **hem de** uçlar için geçerli olmalıdır. Cisim köşegeninde A\'nın üç komşusu eşittir. B\'yi başka bir köşeye alırsan artık eşit değildirler.' },
      { ask: { q: 'Bir küpün her ayrıtı 12 Ω\'luk bir direnç. Aynı ayrıtın iki ucundaki köşeler arasındaki direnç kaçtır?', ans: 7, unit: 'Ω', why: '$\\frac7{12}\\times12 = 7$ Ω.' } },
    ] },
    /* 8 */
    { title: 'Y–Δ dönüşümü', body: [
      'Dengeli olmayan ve simetrisi de bulunmayan bir köprüde ne yaparız? Bir araca daha ihtiyacımız var. Bu araç, dirençlerden oluşan bir üçgenin (Δ, “delta”) yerine üç kollu bir yıldız (Y) koyar ya da tersini yapar. Devrenin geri kalanı bunu fark etmez.',
      { fig: 'Rab R 0,0 6,0 name="" show="R_{ab}"\nRbc R 6,0 3,5 name="" show="R_{bc}"\nRca R 3,5 0,0 name="" show="R_{ca}" flip\nN 0,0 a l\nN 6,0 b r\nN 3,5 c b\nT 8.3,2.5 "eşdeğeri"\nRa R 10.5,0 13.5,2 nolabel\nRb R 16.5,0 13.5,2 nolabel\nT 11.4,1.8 "R_a" color=1\nT 15.7,1.8 "R_b" color=1\nRc R 13.5,2 13.5,5 name="" show="R_c"\nN 10.5,0 a2 l show="a"\nN 16.5,0 b2 r show="b"\nN 13.5,5 c2 b show="c"', alt: 'Solda a, b ve c düğümleri arasında Rab, Rbc ve Rca dirençlerinden oluşan bir üçgen. Sağda kolları Ra, Rb ve Rc olan ve bir merkez düğümde birleşen bir yıldız.', cap: 'Y\'de $R_a$ kolu a ucuna aittir. Δ\'da $R_{ab}$ kenarı a ile b\'yi birleştirir.' },
      { h: 'Δ\'dan Y\'ye' },
      'Üç uçlu bir direnç devresini üç sayı tam olarak belirler: üçüncü uç açık bırakıldığında her uç çifti arasındaki direnç. Biz de bu üç sayıyı eşitleriz. $S = R_{ab}+R_{bc}+R_{ca}$ yaz.',
      { derive: [
        [r`R_a+R_b = \frac{R_{ab}(R_{bc}+R_{ca})}{S}`, 'c açıkken a ile b arasını ölç. Y\'de iki kol seridir. Δ\'da ab kenarı, seri olan öteki iki kenara paraleldir.'],
        [r`R_a+R_c = \frac{R_{ca}(R_{ab}+R_{bc})}{S}`, 'Aynısı a ile c arasında.'],
        [r`R_b+R_c = \frac{R_{bc}(R_{ca}+R_{ab})}{S}`, 'Aynısı b ile c arasında.'],
        [r`2R_a = \frac{2R_{ab}R_{ca}}{S}`, 'İlk ikisini topla, üçüncüyü çıkar. Solda $R_b$ ve $R_c$ birbirini götürür. Sağda $R_{bc}$ içeren bütün çarpımlar birbirini götürür.'],
        [r`R_a = \frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}}`, '2\'ye böl. Aynı adımlarla öteki iki kolu da bulursun.'],
      ], title: 'Üç ölçümü eşitlemek' },
      { key: '**Δ → Y.** Bir uçtaki kol = Δ\'nın o uca **değen** iki kenarının çarpımı bölü üç kenarın toplamı.' },
      { h: 'Y\'den Δ\'ya' },
      'Şimdi kolları biliyoruz, kenarları arıyoruz. Kolların belirli bir birleşimi bunu kolaylaştırır.',
      { derive: [
        [r`N = R_aR_b+R_bR_c+R_cR_a`, '$N$\'yi, kolların ikişerli çarpımlarının toplamı olarak tanımla.'],
        [r`R_aR_b = \frac{R_{ab}R_{ca}}{S}\cdot\frac{R_{ab}R_{bc}}{S} = \frac{R_{ab}\,(R_{ab}R_{bc}R_{ca})}{S^2}`, 'Yukarıdaki sonuçları yerine koy. Öteki iki çarpım da aynı biçimdedir, yalnızca önlerinde $R_{bc}$ ya da $R_{ca}$ vardır.'],
        [r`N = \frac{(R_{ab}+R_{bc}+R_{ca})\,R_{ab}R_{bc}R_{ca}}{S^2} = \frac{R_{ab}R_{bc}R_{ca}}{S}`, 'Üçünü topla. Parantezin içi $S$\'dir ve bir kez sadeleşir.'],
        [r`\frac{N}{R_c} = \frac{R_{ab}R_{bc}R_{ca}/S}{R_{bc}R_{ca}/S} = R_{ab}`, '$R_c = R_{bc}R_{ca}/S$ koluna böl. Yalnızca $R_{ab}$ kalır.'],
      ], title: 'Kenarları çözmek' },
      { key: '**Y → Δ.** İki uç arasındaki kenar = $N$ bölü **karşı** uçtaki kol. Burada $N = R_aR_b+R_bR_c+R_cR_a$. Üç eşit direnç için: $R_\\Delta = 3R_Y$.' },
      { example: 'dengesiz bir köprü', text: 'A ile B arasındaki direnci bul.', fig2: 'R1 R 4,0 0,4 10 nolabel\nR2 R 0,4 4,8 10 nolabel\nR3 R 4,0 8,4 30 nolabel\nR4 R 8,4 4,8 6 nolabel\nT 0.2,1.7 "R_1 10 Ω" color=1\nT 0.2,6.3 "R_2 10 Ω" color=1\nT 7.8,1.7 "R_3 30 Ω" color=1\nT 7.7,6.3 "R_4 6 Ω" color=1\nR5 R 0,4 8,4 10\nN 4,0 A t\nN 4,8 B b\nN 0,4 C l\nN 8,4 D r', alt: 'Üstteki A ile alttaki B arasında bir köprü: AC 10, CB 10, AD 30, DB 6 ve CD 10 ohm', steps: [
        ['Önce dengeyi sına. $R_1R_4 = 60$ ve $R_2R_3 = 300$. Farklılar, yani $R_5$\'ten akım geçer ve onu çıkaramayız.'],
        ['Üstteki A, C, D üçgeni, kenarları 10, 30 ve 10 olan bir Δ\'dır. Kenarlarının toplamı', r`S = 10+30+10 = 50\ \Omega`],
        ['A\'daki kol: A\'ya değen kenarlar 10 ve 30.', r`R_A = \frac{10\times30}{50} = 6\ \Omega`],
        ['C\'deki kol: C\'ye değen kenarlar 10 ve 10.', r`R_C = \frac{10\times10}{50} = 2\ \Omega`],
        ['D\'deki kol: D\'ye değen kenarlar 30 ve 10.', r`R_D = \frac{30\times10}{50} = 6\ \Omega`],
        ['Üçgenin yerine yıldızı koyup yeniden çiz. Yıldızın merkezi O yeni bir düğümdür.', '', 'RA R 4,-2 4,1 6 name="R_A"\nRC R 4,1 0,4 2 nolabel\nRD R 4,1 8,4 6 nolabel\nR2 R 0,4 4,8 10 nolabel\nR4 R 8,4 4,8 6 nolabel\nT 0.3,2 "R_C 2 Ω" color=1\nT 7.7,2 "R_D 6 Ω" color=1\nT 0.2,6.3 "R_2 10 Ω" color=1\nT 7.7,6.3 "R_4 6 Ω" color=1\nN 4,-2 A t\nN 4,1 O l\nN 4,8 B b\nN 0,4 C l\nN 8,4 D r', 'A\'dan 6 ohm ile O\'ya inilir. O\'dan C\'ye 2 ohm, D\'ye 6 ohm gider. Sonra 10 ve 6 ohm B\'ye ulaşır.'],
        ['Artık yalnızca seri ve paralel var. Sol yol $2+10 = 12$, sağ yol $6+6 = 12$.', r`12\parallel12 = 6\ \Omega`],
        ['A\'daki kolu ekle.', r`R_{AB} = 6+6 = 12\ \Omega`],
      ] },
      { trap: 'Δ → Y dönüşümünden sonra baştaki üç düğüm kalır, ama üç Δ direnci **gider** ve merkezde yeni bir düğüm oluşur. Eski kenarlardan birini yanlışlıkla devrede bırakma.' },
      { ask: { q: 'Bir Δ\'nın üç kenarı da 9 Ω. Eşdeğer Y\'nin her kolu kaçtır?', ans: 3, unit: 'Ω', why: '$9\\times9/27 = 3$ Ω, yani kenarın üçte biri.' } },
    ] },
    /* 9 */
    { title: 'Sonsuz merdivenler ve ızgaralar', body: [
      'Sonu gelmeyen bir devrenin direncini bulmak imkânsız gibi gelir. Oysa bu, uzun ama sonlu bir devreden daha kolaydır, çünkü sonsuz bir şeyden bir parça çıkarırsan geriye yine aynı sonsuz şey kalır.',
      { h: 'Sonsuz merdiven' },
      { fig: 'R1 R 0,0 4,0 R_1 name=""\nR2 R 4,0 4,4 R_2 name=""\nR3 R 4,0 8,0 R_1 name=""\nR4 R 8,0 8,4 R_2 name=""\nR5 R 8,0 12,0 R_1 name=""\nR6 R 12,0 12,4 R_2 name=""\nW 12,0 13,0\nW 0,4 13,4\nT 14,2 …\nP 0,0 A l\nP 0,4 B l', alt: 'Her bölümünde üstte seri R1, arada paralel R2 olan ve sağa doğru sonsuza kadar giden bir merdiven' },
      { video: 'ladder' },
      { derive: [
        [r`R_{AB} = x`, 'Bütün merdivenin bilinmeyen direncine bir ad ver.'],
        [r`\text{1. bölümden sonraki her şey} = x`, 'İlk $R_1$ ile $R_2$\'yi kesip at. Geriye yine aynı bölümlerden oluşan sonsuz bir merdiven kalır, yani direnci yine $x$\'tir.'],
        [r`x = R_1 + \frac{R_2\,x}{R_2+x}`, 'Demek ki merdiven, $R_1$ ile ona seri bağlı $R_2\\parallel x$\'tir.'],
        [r`x(R_2+x) = R_1(R_2+x)+R_2x`, '$R_2+x$ ile çarp.'],
        [r`x^2 - R_1x - R_1R_2 = 0`, 'Parantezleri aç. İki $R_2x$ terimi birbirini götürür.'],
        [r`x = \frac{R_1+\sqrt{R_1^2+4R_1R_2}}{2}`, 'İkinci dereceden denklem formülü. Artı işaretini al, çünkü dirençlerin eşdeğeri pozitiftir.'],
      ], title: 'Kendine benzerlik ikinci dereceden bir denklem verir' },
      { fig: 'R1 R 0,0 4,0 R_1 name=""\nR2 R 4,0 4,4 R_2 name=""\nRx X 8,0 8,4 name="x"\nW 4,0 8,0\nW 0,4 8,4\nP 0,0 A l\nP 0,4 B l', alt: 'Seri R1, ardından bir x kutusuna paralel R2', cap: 'Bir adım sonra merdiven. x kutusu geri kalanın tamamıdır ve bu, merdivenin kendisine eşittir.' },
      '$R_1=R_2=R$ ise $x = \\frac{1+\\sqrt5}{2}R \\approx 1.618R$ olur, yani altın oran.',
      { explore: { title: '“Sonsuz” ne kadar uzundur?', text: 'Sonlu bir merdiven kur, 10 V ile besle ve $V/I$ direncini sonsuz merdiveninkiyle karşılaştır.',
        params: [{ k: 'n', label: 'Bölüm sayısı', min: 1, max: 5, step: 1, val: 2, unit: '' }, { k: 'a', label: '$R_1$', min: 1, max: 10, step: 1, val: 4, unit: 'Ω' }, { k: 'b', label: '$R_2$', min: 1, max: 20, step: 1, val: 3, unit: 'Ω' }],
        circuit: p => ladder(p.n, p.a, p.b), alt: 'Sonlu merdiven',
        read: (p, s) => [['Bu merdiven', -10 / s.dc().i('V1'), 'Ω'], ['Sonsuz merdiven', (p.a + Math.sqrt(p.a * p.a + 4 * p.a * p.b)) / 2, 'Ω']],
        note: (p, s) => { const x = (p.a + Math.sqrt(p.a * p.a + 4 * p.a * p.b)) / 2, e = 100 * (-10 / s.dc().i('V1') / x - 1); return `Fark %${e.toFixed(e < 0.1 ? 3 : 1)}. Eklenen her bölüm onu yaklaştırır, hep yukarıdan.`; } } },
      { h: 'Sonsuz kare ızgara' },
      'Şimdi eşit $R$ dirençlerinden oluşan ve her yönde sonsuza kadar uzanan düz bir ızgara düşün. **Komşu** iki düğüm arasındaki direnç nedir?',
      { fig: gridFig, alt: 'Dirençlerden oluşan sonsuz bir kare ızgaranın bir parçası. A ile B komşu düğümler.', cap: 'Izgaranın küçük bir parçası. Her yönde devam eder.' },
      'Burada katlanacak bir şey yok. Yeni bir fikre ihtiyacımız var: iki kolay problem çöz ve sonuçları topla. Buna izin var, çünkü kullandığımız her kural (KAY, KGY, Ohm yasası) gerilim ve akımları yalnızca toplar ve sabit sayılarla çarpar. İki ayrı akım ve gerilim takımının her biri bu kurallara uyuyorsa toplamları da uyar. 3. derste buna **süperpozisyon** diyeceğiz.',
      { derive: [
        [r`\text{1. problem: A'ya } I \text{ ver}`, 'Akım yayılır ve sonsuz uzaklıktan çıkar. A\'daki dört direncin birbirinden farkı yoktur, bu yüzden her biri A\'dan dışarı $I/4$ taşır. A ile B arasındaki dirençte $I/4$ **A\'dan B\'ye** akar.'],
        [r`\text{2. problem: B'den } I \text{ çek}`, 'Akım sonsuz uzaklıktan gelir. B\'deki dört direncin her biri B\'ye doğru $I/4$ taşır. Aradaki dirençte $I/4$ yine **A\'dan B\'ye** akar.'],
        [r`I_{AB} = \frac I4+\frac I4 = \frac I2`, 'İki problemi topla. Çok uzakta akımlar birbirini götürür. Geriye A\'dan giren ve B\'den çıkan $I$ kalır. Bu da tam olarak yapmak istediğimiz ölçümdür.'],
        [r`V_{AB} = \frac I2R`, 'O tek dirence Ohm yasası.'],
        [r`R_{AB} = \frac{V_{AB}}{I} = \frac R2`, 'Bitti, hiç denklem çözmedik.'],
      ], title: 'Akım verme yöntemi' },
      'Her düğümde $d$ tane eşit direnç buluşuyor ve hepsi aynı görünüyorsa aynı adımlar $R_{AB} = 2R/d$ verir. Sonsuz bal peteğinde $d=3$, üçgen ızgarada $d=6$\'dır.',
      { h: 'Aynı yöntem sonlu bir devrede' },
      'Küpte “çok uzak” diye bir yer yoktur. Bunun yerine akımı 8 köşenin hepsinden eşit olarak çek. A\'ya $I$ ver ve A dahil her köşeden $I/8$ çek. A\'daki net giriş $\\frac78I$\'dır ve 3 ayrıta eşit bölünür: her birine $\\frac{7}{24}I$. B\'de tersini yap ve topla. $I/8$\'lik kısımlar birbirini götürür ve AB ayrıtından $\\frac{7}{12}I$ geçer. Yani $R_{AB}=\\frac7{12}R$. Katlayarak da bunu bulmuştuk.',
      { trap: 'Akım verme yöntemi yalnızca **komşular** arasındaki direnci verir. Daha uzak düğümleri birleştiren tek bir direnç yoktur, o yüzden tek bir dirençteki akımı bilmek yetmez.' },
      { ask: { q: '10 Ω\'luk dirençlerden oluşan sonsuz bir kare ızgaradan bir direnç çıkarılıyor. Onun birleştirdiği iki düğüm arasındaki direnç şimdi kaçtır?', ans: 10, unit: 'Ω', why: 'Direnç yerindeyken $5$ Ω ölçeriz. Bu, $10\\parallel X$\'tir; $X$ ızgaranın geri kalanıdır. $\\frac1X = \\frac15-\\frac1{10} = \\frac1{10}$, yani $X=10$ Ω.' } },
    ] },
  ],
  recall: [
    ['Düğüm nedir?', 'Düz telle birleştirilmiş bütün noktalar. Gerilimleri aynıdır.'],
    ['KAY\'ı söyle. Hangi korunum yasasından gelir?', 'Her düğümde ve her kapalı bölgede giren akım = çıkan akım. Yükün korunumudur.'],
    ['KGY\'yi söyle. Hangi korunum yasasından gelir?', 'Her çevrede gerilimlerin toplamı sıfırdır. Enerjinin korunumudur.'],
    ['$b$ kolu ve $n$ düğümü olan bağlantılı bir devrede kaç bağımsız çevre vardır?', '$b-n+1$'],
    ['İki direnç ne zaman seridir?', 'İkisinden de zorunlu olarak aynı akım geçtiğinde: ortak bir düğümleri vardır ve oraya başka hiçbir şey bağlı değildir.'],
    ['İki direnç ne zaman paraleldir?', 'Aynı iki düğümü birleştirdiklerinde.'],
    ['Gerilim bölücü: $R_2$\'nin gerilimi', '$V_s\\,\\dfrac{R_2}{R_1+R_2}$'],
    ['Akım bölücü: $R_1$\'deki akım', '$I_s\\,\\dfrac{R_2}{R_1+R_2}$. Kesrin üstünde öteki direnç vardır.'],
    ['Bir direncin iki ucunda da aynı düğüm harfi var. Ne yaparsın?', 'Onu çıkarırsın. Kısa devre edilmiştir ve akım taşımaz.'],
    ['Wheatstone köprüsü ne zaman dengededir?', 'Karşılıklı kolların çarpımları eşit olduğunda: $R_1R_4=R_2R_3$. O zaman ortadaki dirençten akım geçmez.'],
    ['Gerilimi aynı olan iki düğüme ne yapabilirsin?', 'Onları bir telle birleştirebilir ya da aralarındaki herhangi bir direnci kesebilirsin.'],
    ['Bir ayna A ile B\'nin yerini değiştiriyor. Aynanın üzerindeki bir düğümün gerilimi nedir?', 'A ile B arasındaki gerilimin yarısı.'],
    ['12 eşit dirençten oluşan küpün direnci: ayrıt, yüz köşegeni, cisim köşegeni', '$\\frac7{12}R$, $\\frac34R$, $\\frac56R$'],
    ['Δ → Y: a ucundaki kol', 'a\'ya değen iki kenarın çarpımı bölü üç kenarın toplamı.'],
    ['Y → Δ: a ile b arasındaki kenar', '$(R_aR_b+R_bR_c+R_cR_a)$ bölü karşıdaki $R_c$ kolu.'],
    ['Sonsuz merdivene nasıl başlarsın?', 'Direncine $x$ dersin. Bir bölümden sonra geri kalan yine $x$\'tir. İkinci dereceden denklemi çözersin.'],
    ['Sonsuz kare ızgarada komşular arasındaki direnç', '$R/2$. A\'ya $I$ verip B\'den $I$ çekerek ve toplayarak bulunur.'],
  ],
  formulas: [
    ['KAY', r`\sum i_{in}=\sum i_{out}`, 'Her düğüm ya da kapalı bölge.'],
    ['KGY', r`\sum v = 0`, 'Her çevrede, işaretleriyle.'],
    ['Bağımsız çevreler', r`\ell=b-n+1`, 'Bağlantılı devre, $b$ kol, $n$ düğüm.'],
    ['Seri', r`R_{eq}=R_1+R_2+\cdots`, 'Aynı akım.'],
    ['Paralel', r`\frac1{R_{eq}}=\frac1{R_1}+\frac1{R_2}+\cdots`, 'Aynı iki düğüm. İki direnç için: çarpım bölü toplam.'],
    ['Gerilim bölücü', r`v_2=V_s\,\frac{R_2}{R_1+R_2}`, 'Orta düğümden akım çekilmiyor.'],
    ['Akım bölücü', r`i_1=I_s\,\frac{R_2}{R_1+R_2}`, 'Paralel iki direnç.'],
    ['Köprü dengesi', r`R_1R_4=R_2R_3`, 'Karşılıklı kollar. Ortadan akım geçmez.'],
    ['Δ → Y', r`R_a=\frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}}`, 'Değen kenarlar bölü toplam.'],
    ['Y → Δ', r`R_{ab}=\frac{R_aR_b+R_bR_c+R_cR_a}{R_c}`, 'Karşıdaki kola böl.'],
    ['Küp', r`\tfrac7{12}R,\ \tfrac34R,\ \tfrac56R`, 'Ayrıt, yüz köşegeni, cisim köşegeni.'],
    ['Sonsuz merdiven', r`x=\frac{R_1+\sqrt{R_1^2+4R_1R_2}}2`, 'Önce seri $R_1$, sonra paralel $R_2$.'],
    ['Sonsuz düzgün ızgara', r`R_{AB}=\frac{2R}{d}`, 'Komşular, her düğümde $d$ eşit direnç.'],
  ],
  problems: [
    { level: 1, title: 'Çevreyi dolaş', text: 'Bu tek çevredeki akımı, sonra a ile b düğümleri arasındaki gerilimi bul.',
      fig: 'V1 V 0,0 0,4 30 flip\nR1 R 0,0 5,0 4 i="i"\nR2 R 5,0 5,4 5\nV2 V 5,4 5,8 6\nR3 R 5,8 0,8 3 flip\nW 0,4 0,8\nN 5,0 a r\nN 0,8 b l', alt: 'Çevre: solda 30 voltluk kaynak, üstte 4 ohm, sağ kenarda aşağı doğru 5 ohm ve artısı üstte 6 voltluk kaynak, altta 3 ohm. a sağ üst köşe, b sol alt köşe.',
      ask: [{ q: '$i$ kaçtır?', ans: 2, unit: 'A' }, { q: '$v_{ab}$ kaçtır?', ans: 22, unit: 'V' }],
      hints: ['Sol alt köşeden saat yönünde yürü ve her elemanda ilk karşılaştığın işareti yaz.', '$v_{ab}$ için a\'dan b\'ye giden kısa yolu seç.'],
      steps: [['Sol alt köşeden başlayarak saat yönünde KGY.', r`-30+4i+5i+6+3i=0`], ['Terimleri topla.', r`12i = 24\;\Rightarrow\; i = 2\ \text{A}`], ['$R_1$ ve 30 V\'luk kaynak üzerinden a\'dan b\'ye. $R_1$\'de akıma karşı yürüyoruz, bu yüzden terimi negatiftir.', r`v_{ab} = -4\times2+30 = 22\ \text{V}`]],
      check_note: 'Öteki yol: $5\\times2 + 6 + 3\\times2 = 22$ V.',
      check: ({ sim }) => { const s = sim().dc(); return [s.i('R1'), s.v('a', 'b')]; } },
    { level: 1, title: 'Katla ve aç', text: 'Kaynağın gördüğü direnci ve 6 Ω\'luk dirençteki $i_x$ akımını bul.',
      fig: 'V1 V 0,0 0,4 36 flip\nR1 R 0,0 5,0 5\nR2 R 5,0 5,4 6 i="i_x"\nR3 R 5,0 10,0 1\nR4 R 10,0 10,4 4\nR5 R 13,0 13,4 4\nW 10,0 13,0\nW 0,4 13,4', alt: '36 voltluk kaynak, seri 5 ohm, paralel 6 ohm, sonra paralel iki 4 ohmluk dirence seri 1 ohm',
      ask: [{ q: 'Kaynağın gördüğü direnç kaçtır?', ans: 7, unit: 'Ω' }, { q: '$i_x$ kaçtır?', ans: 1.7143, unit: 'A' }],
      hints: ['Sağdan, kaynağa en uzak yerden başla.', '4 Ω\'luk iki direnç aynı iki düğümü birleştirir.'],
      steps: [['$R_4$ ve $R_5$ paralel ve eşittir.', r`4\parallel4 = 2\ \Omega`], ['$R_3$ buna seridir.', r`1+2 = 3\ \Omega`, 'V1 V 0,0 0,4 36 flip\nR1 R 0,0 5,0 5\nR2 R 5,0 5,4 6 i="i_x"\nRa R 9,0 9,4 3 name=""\nW 5,0 9,0\nW 0,4 9,4', 'Sağ taraf artık tek bir 3 ohmluk direnç'], ['$R_2$\'ye paralel.', r`6\parallel3 = \frac{18}{9} = 2\ \Omega`], ['$R_1$\'e seri.', r`R = 5+2 = 7\ \Omega`], ['Kaynak akımı.', r`i = \frac{36}{7} = 5.143\ \text{A}`], ['Akım 6 Ω ile 3 Ω arasında bölünür. Akım bölücüyü kullan, kesrin üstüne öteki direnci yaz.', r`i_x = 5.143\times\frac{3}{6+3} = 1.714\ \text{A}`]],
      check_note: '6 Ω\'un gerilimi $36\\times\\frac27 = 10.29$ V ve $10.29/6 = 1.714$ A.',
      check: ({ sim }) => { const s = sim().dc(); return [36 / s.i('R1'), s.i('R2')]; } },
    { level: 1, title: 'Bölücü tasarla', text: 'Elinde 15 V\'luk bir kaynak var ve bir sensör için 5 V gerekiyor. Bölücünün üst direnci 20 kΩ.',
      fig: 'V1 V 0,0 0,5 15 flip\nR1 R 0,0 5,0 20k\nR2 R 5,0 5,5 R_2 name="" v="5 V" flip\nW 0,5 5,5', alt: '15 voltluk kaynak, seri 20 kiloohm ve gerilimi 5 volt olan bilinmeyen R2',
      ask: [{ q: 'Uçlarına hiçbir şey bağlı değilken hangi $R_2$ 5 V verir?', ans: 10, unit: 'kΩ' }, { q: 'Sensörün direnci 10 kΩ ve $R_2$\'nin uçlarına bağlanıyor. Gerilim şimdi kaçtır?', ans: 3, unit: 'V' }],
      hints: ['Gerilimlerin oranı dirençlerin oranıdır.', 'Sensör bağlıyken alt kısım $R_2\\parallel10$ kΩ olur.'],
      steps: [['Üst dirence kalan 10 V, yani $R_2$\'nin geriliminin iki katı düşmelidir. O hâlde üst direnç de iki kat büyük olmalıdır.', r`\frac{R_2}{20\text{k}} = \frac{5}{10}\;\Rightarrow\; R_2 = 10\ \text{k}\Omega`], ['Sensör $R_2$\'ye paraleldir.', r`10\text{k}\parallel10\text{k} = 5\ \text{k}\Omega`], ['Alt kısmın yeni direnciyle bölücüyü yeniden hesapla.', r`v = 15\times\frac{5}{20+5} = 3\ \text{V}`]],
      check_note: 'Sensör çıkışı 5 V\'tan 3 V\'a düşürüyor. Bunu önlemek için bölücü dirençlerini yük direncinden çok daha küçük seç.',
      check: ({ sim }) => { let lo = 1, hi = 1e6; const f = x => sim(`V1 V 0,0 0,5 15
R1 R 0,0 5,0 20k
R2 R 5,0 5,5 ${x}
W 0,5 5,5
GND 0,5`).dc().vd('R2'); for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (f(m) < 5) lo = m; else hi = m; } return [lo / 1e3, f(5e3)]; } },
    { level: 2, title: 'Telden ne kadar akım geçer?', text: 'Üç direnç yan yana çizilmiş, iki tel de üzerlerinden atlıyor. Uçlara 30 V\'luk bir kaynak bağlı.',
      fig: 'R1 R 0,0 4,0 10\nR2 R 4,0 8,0 15\nR3 R 8,0 12,0 6\nW 0,0 0,-3 8,-3 8,0\nT 4,-3.7 "w teli"\nW 4,0 4,2 12,2 12,0\nW 0,0 -2,0 -2,5\nV1 V -2,5 14,5 30 flip\nW 14,5 14,0 12,0\nN 0,0 A l show=""\nN 12,0 B r show=""', alt: 'Yan yana 10, 15 ve 6 ohmluk dirençler. Üstteki w teli, sol ucu 15 ve 6 ohmluk dirençlerin arasındaki noktaya bağlıyor. Alttaki tel, 10 ve 15 ohmluk dirençlerin arasındaki noktayı sağ uca bağlıyor. 30 voltluk kaynağın artı ucu sol uçta.',
      ask: [{ q: 'İki uç arasındaki direnç kaçtır?', ans: 3, unit: 'Ω' }, { q: 'Üstteki w telinden ne kadar akım geçer?', ans: 7, unit: 'A' }],
      hints: ['Yalnızca iki farklı düğüm var.', 'Üç direncin akımını bulduktan sonra w telinin sağ ucunda KAY\'ı kullan.'],
      steps: [['Düğümlere ad ver. Sol uç, w teli ve $R_2$ ile $R_3$ arasındaki nokta: hepsi A. Sağ uç, alttaki tel ve $R_1$ ile $R_2$ arasındaki nokta: hepsi B.'], ['Her direnç A ile B\'yi birleştirir. Yani paraleldirler.', r`\frac1R = \frac1{10}+\frac1{15}+\frac16 = \frac{3+2+5}{30} = \frac13`, 'V1 V 0,0 0,4 30 flip\nR1 R 4,0 4,4 10\nR2 R 7,0 7,4 15\nR3 R 10,0 10,4 6\nW 0,0 10,0\nW 0,4 10,4\nN 4,0 A\nN 4,4 B b', 'Kaynak ve üç direnç, hepsi paralel'], ['Buna göre', r`R = 3\ \Omega`], ['Her direncin üzerinde 30 V\'un tamamı vardır.', r`\begin{aligned}&i_{10}=3\ \text{A},\quad i_{15}=2\ \text{A},\\[5pt]&i_{6}=5\ \text{A}\end{aligned}`], ['Şimdi baştaki çizime dön. w teli, $R_2$ ile $R_3$ arasındaki noktada biter. Bu nokta ikisinin de yüksek gerilimli ucudur, yani ikisini de besler. KAY\'a göre telden bu iki akımın toplamı geçer.', r`i_w = 2+5 = 7\ \text{A}`]],
      check_note: 'Kaynak $30/3 = 10$ A verir. Sol uçta 3 A $R_1$\'e girer, 7 A tele gider.',
      check: ({ sim }) => { const s = sim('V1 V -2,0 -2,5 30\nR1 R 0,0 4,0 10\nR2 R 4,0 8,0 15\nR3 R 8,0 12,0 6\nW -2,0 0,0\nA1 AM 0,-3 8,-3\nW 0,0 0,-3\nW 8,-3 8,0\nW 4,0 4,2 12,2 12,0\nW 12,2 12,5 -2,5\nGND -2,5').dc(); return [30 / -s.i('V1'), s.i('A1')]; } },
    { level: 2, title: 'Köprüde bir sensör', text: 'Bu köprüde $R_x$ bir sıcaklık sensörü. Voltmetre idealdir ve akım çekmez. 20 °C\'de tam sıfır gösteriyor.',
      fig: bridge(100, 300, 120, 'x', 'M1 VM 3,4 11,4', 12), alt: '12 volta bağlı köprü: solda R1 100 ve R2 300 ohm, sağda R3 120 ohm ve Rx, orta düğümler C ile D arasında bir voltmetre',
      ask: [{ q: '20 °C\'de $R_x$ kaçtır?', ans: 360, unit: 'Ω' }, { q: 'Kaynak o sırada ne kadar akım verir?', ans: 0.055, unit: 'A' }, { q: 'Sensör ısınıyor ve direnci 380 Ω\'a çıkıyor. $v_C - v_D$ şimdi kaçtır?', ans: -120, unit: 'mV' }],
      hints: ['Karşılıklı kollar: $R_1$ ile $R_x$, $R_2$ ile $R_3$.', 'Voltmetreden akım geçmediği için iki taraf da 12 V\'a bağlı basit seri kollardır.', 'Her orta düğüm, bir gerilim bölücünün çıkışıdır.'],
      steps: [['Sıfır göstermesi denge demektir.', r`\begin{aligned}&R_1R_x = R_2R_3\\[5pt]&\Rightarrow\ R_x = \frac{300\times120}{100} = 360\ \Omega\end{aligned}`], ['Voltmetreden akım geçmez. İki taraf 400 Ω ve 480 Ω\'dur, ikisi de 12 V\'a bağlıdır.', r`i = \frac{12}{400}+\frac{12}{480} = 0.030+0.025 = 0.055\ \text{A}`], ['Sensör değişince C\'nin gerilimi değişmez, çünkü sol tarafa dokunulmadı.', r`v_C = 12\times\frac{300}{400} = 9\ \text{V}`], ['D, 120 Ω ve 380 Ω\'luk bir bölücünün çıkışıdır.', r`v_D = 12\times\frac{380}{500} = 9.12\ \text{V}`], ['Çıkar.', r`v_C-v_D = -0.12\ \text{V} = -120\ \text{mV}`]],
      check_note: 'Dengedeyken $v_D = 12\\times\\frac{360}{480} = 9$ V, yani $v_C$ ile aynı.',
      check: ({ sim }) => { const f = x => sim(bridge(100, 300, 120, x, 'RM R 3,4 11,4 1e12'.replace('1e12', '1000000M'), 12)).dc(); let lo = 1, hi = 5000; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2, s = f(m); if (s.v('C') > s.v('D')) lo = m; else hi = m; } const a = f(lo), b = f(380); return [lo, -a.i('V1'), (b.v('C') - b.v('D')) * 1e3]; } },
    { level: 2, title: 'Tekerlek', text: 'Bir tekerlekte altı çember direnci ve altı ispit direnci var, hepsi 10 Ω. Çemberin karşılıklı iki noktası A ile B arasındaki direnci bul.',
      fig: 'R1 R 0,5 3,0 10 nolabel\nR2 R 3,0 9,0 10 nolabel\nR3 R 9,0 12,5 10 nolabel\nR4 R 12,5 9,10 10 nolabel\nR5 R 9,10 3,10 10 nolabel\nR6 R 3,10 0,5 10 nolabel\nS1 R 0,5 6,5 10 nolabel\nS2 R 3,0 6,5 10 nolabel\nS3 R 9,0 6,5 10 nolabel\nS4 R 12,5 6,5 10 nolabel\nS5 R 9,10 6,5 10 nolabel\nS6 R 3,10 6,5 10 nolabel\nN 0,5 A l\nN 12,5 B r\nN 6,5 O t show=""\nN 3,0 p\nN 3,10 p2 b show="p"\nN 9,0 q\nN 9,10 q2 b show="q"', alt: 'Altı kenarında ve merkeze giden altı ispitinde birer direnç olan bir altıgen. A sol köşe, B sağ köşe. A\'nın yanındaki iki köşe p, B\'nin yanındaki iki köşe q ile işaretli.',
      ask: [{ q: '$R_{AB}$ kaçtır?', ans: 8, unit: 'Ω' }],
      hints: ['A ile B\'den geçen ayna çizgisi iki p düğümünün yerini değiştirir. İki q düğümünün de yerini değiştirir.', 'A ile B\'nin yerini değiştiren ayna, merkezden ve p ile q arasındaki her çember direncinin tam **ortasından** geçer.', 'Bir direnci ortasından iki yarıya bölebilirsin. Kesim noktası da merkez gibi gerilimin yarısındadır.'],
      steps: [
        ['AB doğrusu boyunca duran ayna A ile B\'yi yerinde bırakır. Bu yüzden iki p\'nin gerilimi aynıdır. Onları birleştir, iki q\'yu da birleştir.'],
        ['Öteki ayna A ile B\'nin yerini değiştirir. Merkez bu aynanın üzerindedir, yani gerilimin yarısındadır. p–q arasındaki iki direncin orta noktaları da öyledir. Hepsini tek bir m düğümünde birleştir.'],
        ['Şimdi A\'dan m\'ye, sol yarının direncini bul. A\'dan çıkan ispit doğrudan oraya gider.', r`10\ \Omega`],
        ['Öteki yol, paralel iki çember direnci üzerinden önce p\'ye gider.', r`10\parallel10 = 5\ \Omega`],
        ['p\'den m\'ye iki ispit ve 5 Ω\'luk iki yarım çember direnci gider.', r`5\parallel2.5 = \frac{12.5}{7.5} = \frac53\ \Omega`, 'R1 R 0,0 8,0 10 name=""\nR2 R 0,3 4,3 5 name=""\nR3 R 4,3 8,3 5 name=""\nR4 R 4,6 8,6 2.5 name=""\nW 0,0 0,3\nW 8,0 8,6\nW 4,3 4,6\nN 0,0 A l\nN 4,3 p t\nN 8,0 m r', 'A\'dan 10 ohm doğrudan m\'ye gider. Başka bir yol 5 ohm ile p\'ye, oradan paralel 5 ve 2.5 ohm ile m\'ye gider.'],
        ['p\'den geçen yolun toplamı', r`5+\tfrac53 = \tfrac{20}{3}\ \Omega`],
        ['Doğrudan giden ispite paralel:', r`R_{Am} = \frac{10\times\frac{20}{3}}{10+\frac{20}{3}} = 4\ \Omega`],
        ['Sağ yarı ayna görüntüsüdür ve sola seridir.', r`R_{AB} = 2\times4 = 8\ \Omega`],
      ],
      check_note: 'İspitler olmasaydı yalnızca çember $30\\parallel30 = 15$ Ω verirdi, AB boyunca duran iki ispit de tek başına 20 Ω verir. Daha çok yol olduğundan sonuç ikisinden de küçük olmalıdır.',
      check: ({ sim }) => [sim().req('A', 'B')] },
    { level: 3, title: 'İki hattında da direnç olan merdiven', text: 'Sonsuz bir merdivenin her bölümünde üst hatta 2 Ω, alt hatta 2 Ω ve 3 Ω\'luk bir basamak direnci var. Merdiven 12 V\'a bağlı.',
      fig: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 2 name=""\nR2 R 4,0 4,4 3 name="" v="v_1" flip\nR3 R 4,4 0,4 2 name="" flip\nR4 R 4,0 8,0 2 name=""\nR5 R 8,0 8,4 3 name="" v="v_2" flip\nR6 R 8,4 4,4 2 name="" flip\nR7 R 8,0 12,0 2 name=""\nR8 R 12,0 12,4 3 name="" v="v_3" flip\nR9 R 12,4 8,4 2 name="" flip\nW 12,0 13,0\nW 12,4 13,4\nT 14,2 …', alt: '12 voltluk kaynak, üst ve alt hattının her parçasında 2 ohm, basamaklarında 3 ohm olan sonsuz bir merdiveni besliyor. Basamak gerilimleri v1, v2, v3.',
      ask: [{ q: 'Kaynağın gördüğü direnç kaçtır?', ans: 6, unit: 'Ω' }, { q: 'Üçüncü basamağın gerilimi $v_3$ kaçtır?', ans: 0.4444, unit: 'V' }, { q: 'Kaynak gücünün ne kadarlık bir oranı birinci bölümde (iki hat direncinde ve basamağında) ısıya dönüşür?', ans: 88.89, unit: '%' }],
      hints: ['Bir bölümden sonra geri kalan yine aynı merdivendir. İki hat direnci hesaba nasıl girer?', 'Önce $v_1$\'i bul. Sonra sor: bir sonraki bölümde oran kaçtır?', 'Birinci bölümün kullanmadığı güç geri kalana geçer. Geri kalan da gerilimi $v_1$ olan 6 Ω\'luk bir merdivendir.'],
      steps: [
        ['Dirence $x$ de. Birinci bölümde iki hat direnci, basamak ∥ geri kalan ile seridir.', r`x = 2+2+\frac{3x}{3+x}`, 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 2 name=""\nR2 R 4,0 4,4 3 name="" v="v_1" flip\nR3 R 4,4 0,4 2 name="" flip\nRx X 8,0 8,4 name="x"\nW 4,0 8,0\nW 4,4 8,4', 'Birinci bölüm ve ilk basamağa paralel bağlı bir x kutusu'],
        ['$3+x$ ile çarp ve terimleri topla.', r`\begin{aligned}&3x+x^2 = 12+4x+3x\\[5pt]&\Rightarrow\ x^2-4x-12 = 0\end{aligned}`],
        ['Çöz ve pozitif kökü al.', r`x = \frac{4+\sqrt{16+48}}{2} = 6\ \Omega`],
        ['Birinci basamak geri kalana paraleldir.', r`3\parallel6 = 2\ \Omega`],
        ['Gerilim bölücü: toplam 6 Ω\'un 2 Ω\'u.', r`v_1 = 12\times\frac{2}{4+2} = 4\ \text{V}`],
        ['Sonraki bölüm için görünüş aynıdır, yalnızca kaynağı $v_1$\'dir. Her bölüm gerilimi 3\'e böler.', r`v_3 = 12\times\left(\frac13\right)^3 = 0.444\ \text{V}`],
        ['Güç: merdiven $12^2/6 = 24$ W çeker. Birinci bölümden sonra kalan kısım, 4 V\'a bağlı 6 Ω\'luk bir merdivendir.', r`\frac{4^2}{6} = 2.667\ \text{W}`],
        ['Aradaki fark birinci bölümde kalır.', r`\frac{24-2.667}{24} = \frac89 = 88.9\ \%`],
      ],
      check_note: 'Birinci bölümü doğrudan hesapla: kaynak akımı 2 A, yani hat dirençleri $2^2\\times4 = 16$ W, basamak $4^2/3 = 5.33$ W çeker. Toplam 21.33 W ve $21.33/24 = \\%88.9$.',
      check: ({ sim }) => { let s = 'V1 V 0,0 0,4 12\nGND 0,4\n'; for (let k = 0; k < 14; k++) s += `A${k} R ${4 * k},0 ${4 * k + 4},0 2
B${k} R ${4 * k + 4},0 ${4 * k + 4},4 3
C${k} R ${4 * k + 4},4 ${4 * k},4 2
`; const d = sim(s).dc(), i = -d.i('V1'); return [12 / i, d.vd('B2'), 100 * (d.p('A0') + d.p('B0') + d.p('C0')) / (12 * i)]; } },
    { level: 3, title: 'Sekizyüzlü', text: 'Bir sekizyüzlünün 6 köşesi ve 12 ayrıtı vardır, her köşede 4 ayrıt buluşur. Her ayrıt 12 Ω\'luk bir direnç. Çizimde sekizyüzlü sayfaya bastırılıp düzleştirilmiş. T ile U karşılıklı köşelerdir, P ile S ve Q ile W de öyle. Karşılıklı köşeler arasında ayrıt yoktur.',
      fig: 'R1 R 7,0 0,12 12 nolabel\nR2 R 0,12 14,12 12 nolabel\nR3 R 14,12 7,0 12 nolabel\nR4 R 5,6 9,6 12 nolabel\nR5 R 9,6 7,9.5 12 nolabel\nR6 R 7,9.5 5,6 12 nolabel\nR7 R 7,0 5,6 12 nolabel\nR8 R 7,0 9,6 12 nolabel\nR9 R 0,12 5,6 12 nolabel\nR10 R 0,12 7,9.5 12 nolabel\nR11 R 14,12 7,9.5 12 nolabel\nR12 R 14,12 9,6 12 nolabel\nN 7,0 T t\nN 0,12 P l\nN 14,12 Q r\nN 5,6 W l\nN 9,6 S r\nN 7,9.5 U b', alt: 'Düz çizilmiş bir sekizyüzlü: köşeleri T, P ve Q olan büyük bir üçgen, içinde köşeleri W, S ve U olan küçük bir üçgen. T, W ve S\'ye; P, W ve U\'ya; Q, S ve U\'ya bağlı.',
      ask: [{ q: 'T ile karşı köşe U arasındaki direnç kaçtır?', ans: 6, unit: 'Ω' }, { q: 'Komşu iki köşe, örneğin T ile P arasındaki direnç kaçtır?', ans: 5, unit: 'Ω' }],
      hints: ['T ile U için: P, Q, S ve W\'nin ortak yanı nedir?', 'T ile P için: 6 köşeyle akım verme yöntemini kullan. T\'ye $I$ ver ve her köşeden $I/6$ çek.', 'Ya da katla: uçlar T ile P iken Q ile W birbirinin ayna görüntüsüdür ve T ile P\'nin yerini değiştiren ayna ikisinden de geçer.'],
      steps: [
        ['Uçlar T ve U. Ortadaki dört köşe simetri gereği eşittir ve T ile U\'nun yerini değiştiren aynanın üzerindedir. Yani hepsinin gerilimi aynıdır ve aralarındaki dört ayrıttan akım geçmez. Onları kes.'],
        ['Geriye T\'den ortaya paralel dört ayrıt ve ortadan U\'ya dört ayrıt kalır.', r`R_{TU} = \frac{12}{4}+\frac{12}{4} = 6\ \Omega`],
        ['Uçlar T ve P, akım verme yöntemiyle. **1. problem:** T\'ye $I$ ver ve T dahil 6 köşenin her birinden $I/6$ çek. T\'deki net giriş $\\frac56I$\'dır.'],
        ['T\'deki dört ayrıtın birbirinden farkı yoktur, her birinden geçen akım', r`\frac14\times\frac56I = \frac{5}{24}I\quad\text{T'den dışarı}`],
        ['**2. problem:** P\'den $I$ çek ve her köşeye $I/6$ ver. Aynı şekilde P\'deki her ayrıt P\'ye doğru $\\frac5{24}I$ taşır.'],
        ['İkisini topla. $I/6$\'lık kısımlar her köşede birbirini götürür. Geriye T\'den giren, P\'den çıkan $I$ kalır. TP ayrıtından geçen akım', r`\frac{5}{24}I+\frac5{24}I = \frac{5}{12}I`],
        ['O ayrıta Ohm yasası.', r`R_{TP} = \frac{\frac5{12}I\times12}{I} = 5\ \Omega`],
      ],
      check_note: 'Katlayarak: Q, W ile TP ve SU ayrıtlarının orta noktaları, T ile P\'nin yerini değiştiren aynanın üzerindedir. Onları tek bir m düğümünde birleştir. T\'den m\'ye $12\\parallel12 = 6$ Ω, TP\'nin 6 Ω\'luk yarısı ve S üzerinden giden $12+(6\\parallel6) = 15$ Ω\'luk yol vardır. Hepsi birlikte $\\frac16+\\frac16+\\frac1{15} = \\frac25$, yani 2.5 Ω. Bunun iki katı 5 Ω.',
      check: ({ sim }) => [sim().req('T', 'U'), sim().req('T', 'P')] },
    { level: 4, title: 'Üçgen içinde üçgen', text: '0. aşama, her kenarında 27 Ω\'luk bir direnç olan tek bir üçgendir. Bir sonraki aşama için elindeki şeklin üç kopyasını al ve köşelerinden birleştirerek daha büyük bir üçgen yap. Çizimde, 27 dirençten oluşan 2. aşama görülüyor. Bu işlem sonsuza kadar sürebilir. A, B ve C her zaman en dıştaki üç köşedir.',
      fig: gasket(2, 27).src, alt: 'Köşeleri A, B ve C olan büyük bir üçgen. Köşelerinden birleşen üç orta boy üçgenden, bunların her biri de üç küçük üçgenden oluşur. Her küçük kenarda 27 ohmluk bir direnç var.',
      ask: [{ q: '0. aşamada iki köşe arasındaki direnç kaçtır?', ans: 18, unit: 'Ω' }, { q: '1. aşamada (üç küçük üçgen) dıştaki iki köşe arasındaki direnç kaçtır?', ans: 30, unit: 'Ω' }, { q: '3. aşamada kaçtır?', ans: 83.333, unit: 'Ω' }, { q: 'Direnç ilk kez hangi aşamada 1000 Ω\'u geçer?', ans: 8, unit: '' }],
      hints: ['Üçgenlerle çalışma. Her küçük üçgen, üç uçlu hangi daha basit devreye eşdeğerdir?', 'Üç kopyanın her birinin yerine, kolları $y$ olan bir Y koy. Şeklin ortasında yeni bir Δ ortaya çıkar. Kenarları kaçtır?', 'Bir aşama, kolları $y$\'den $y^{\\prime} = k\\,y$\'ye çeviriyorsa bir sonraki aşama da aynı $k$ ile aynısını yapmalıdır.'],
      steps: [
        ['0. aşama: iki köşe arasında bir kenar, öteki iki kenara paraleldir.', r`27\parallel54 = 18\ \Omega`],
        ['Her aşamanın üç ucu ve tam simetrisi vardır, bu yüzden üç eşit $y$ kolu olan bir Y\'ye eşdeğerdir. 0. aşamada kol, kenarın üçte biridir.', r`y_0 = \frac{27}{3} = 9\ \Omega`],
        ['İki köşe arasında iki kol vardır. Yani her aşama için', r`R_{AB} = 2y`],
        ['Şimdi her biri $y$ kollu bir Y olarak çizilmiş üç kopya al ve köşelerinden birleştir. Her kopyanın bir kolu dış köşeye gider, iki kolu komşularına bakar.', '', 'R1 R 0,9 3,7.5 name="" show="y"\nR2 R 3,7.5 6,9 name="" show="y"\nR3 R 6,9 9,7.5 name="" show="y"\nR4 R 9,7.5 12,9 name="" show="y"\nR5 R 3,7.5 3,4.5 name="" show="y" flip\nR6 R 3,4.5 6,3 name="" show="y"\nR7 R 6,3 9,4.5 name="" show="y"\nR8 R 9,4.5 9,7.5 name="" show="y"\nR9 R 6,3 6,0 name="" show="y"\nN 0,9 A l\nN 12,9 B r\nN 6,0 C t', 'Kolları y olan üç yıldız. İçteki altı kol kapalı bir halka oluşturur, halkadan her dış köşeye bir kol gider.'],
        ['İçteki kollar bir halka oluşturur. İki yıldız merkezi arasında her zaman seri iki kol vardır. Yani halka, kenarları $2y$ olan bir Δ\'dır.'],
        ['Bu Δ\'yı Y\'ye çevir. Kolları kenarların üçte biridir.', r`\frac{2y}{3}`],
        ['Her dış köşe şimdi önce kendi $y$ kolunu, sonra yeni Y\'nin bir kolunu görür. Yani şeklin tamamı yine bir Y\'dir ve kolları', r`y' = y+\frac{2y}{3} = \frac53\,y`],
        ['Bu her adımda geçerlidir. Her aşama direnci $\\frac53$ ile çarpar.', r`R_n = 18\left(\frac53\right)^n`],
        ['1. aşama ve 3. aşama:', r`\begin{aligned}&R_1 = 18\times\frac53 = 30\ \Omega,\\[5pt]&R_3 = 18\times\frac{125}{27} = 83.3\ \Omega\end{aligned}`],
        ['1000 Ω için $(5/3)^n > 55.6$ olmalıdır. 3. aşamadan başlayarak çarpmaya devam et: 138.9, 231.5, 385.8, 7. aşamada 643.0 ve 8. aşamada 1071.7.', r`n = 8`],
      ],
      check_note: 'Yalnızca 1. aşama: kolları 9 Ω olan üç yıldız. Halka, kenarları 18 Ω olan bir Δ\'dır ve kolları 6 Ω olan bir Y\'ye dönüşür. Yani $R = 2\\times(9+6) = 30$ Ω.',
      check: ({ B }) => { const Rn = n => { const g = gasket(n, 27), w = 3 * 2 ** n; return B.Sim(g.E.map((e, i) => ({ name: 'r' + i, t: 'R', n: [g.s(e[0]), g.s(e[1])].map(q => q === `${w},0` ? '0' : q), val: 27 }))).req('0,0', '0'); }; const a = [0, 1, 2, 3, 4].map(Rn), k = a[4] / a[3]; let n = 4, x = a[4]; while (x <= 1000) { x *= k; n++; } return [a[0], a[1], a[3], n]; } },
  ],
});
})();
