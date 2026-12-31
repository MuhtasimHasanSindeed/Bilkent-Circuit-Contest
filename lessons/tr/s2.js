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
  intro: 'Bütün devrelerin çözümü iki temel yasaya dayanır: biri elektrik yüküyle, diğeri enerjiyle ilgilidir. Bu derste bu yasaların kaynağı açıklanmakta ve çok sayıda dirençten oluşan devrelerin tek bir eşdeğer dirence indirgenmesi ele alınmaktadır. Direnç küpleri, merdiven devreler ve sonsuz ızgaralar da bu kapsamdadır.',
  goals: [
    'Düğümleri, kolları ve çevreleri saymak; KAY ve KGY denklemlerini doğru işaretlerle yazmak',
    'Seri, paralel ve bölücü formüllerini türetmek ve böylece doğru hatırlamak',
    'Karmaşık bir devre çizimini, düğümlerini adlandırarak sadeleştirmek',
    'Bir köprünün dengede olup olmadığını belirlemek ve denge durumunda bir direnci devreden çıkarmak',
    'Direnç küpü gibi devrelerde simetriden yararlanarak eşit gerilimli düğümleri birleştirmek veya ayırmak',
    'Y ile Δ bağlantıları arasında her iki yönde dönüşüm yapmak',
    'Sonsuz merdiven devrelerin ve ızgaraların direncini bulmak',
  ],
  prereqs: [
    { title: 'Kesirlerin toplanması ve bir toplamın tersinin alınması', body: [
      'Kesirler yalnızca paydaları eşit olduğunda toplanabilir. Her kesrin payı ve paydası, eksik olan çarpanla çarpılır. Bu işlem 1 ile çarpmaya eşdeğer olduğundan kesrin değeri değişmez.',
      { derive: [
        [r`\frac1a+\frac1b = \frac{b}{ab}+\frac{a}{ab}`, 'İki kesir ortak $ab$ paydasında yazılır.'],
        [r`= \frac{a+b}{ab}`, 'Paylar toplanır.'],
        [r`\frac{1}{\frac1a+\frac1b} = \frac{ab}{a+b}`, 'Sonucun tamamının tersi alınır. Elde edilen ifade “çarpım bölü toplam” kuralıdır.'],
      ] },
      'Sayısal örnek: $\\frac16+\\frac13 = \\frac{1}{6}+\\frac{2}{6} = \\frac36 = \\frac12$. Bu sonucun tersi 2\'dir.',
      { trap: 'Terimlerin tersi ayrı ayrı alınmamalıdır. $\\frac16+\\frac13=\\frac12$ olur ve bunun tersi 2\'dir; $6+3=9$ değildir.' },
      { ask: { q: '$\\dfrac{1}{\\frac14+\\frac1{12}}$ ifadesinin değerini hesaplayınız.', ans: 3, unit: '', why: '$\\frac{3}{12}+\\frac1{12} = \\frac4{12} = \\frac13$ olur ve bunun tersi 3\'tür. Çarpım bölü toplam kuralı da aynı sonucu verir: $48/16 = 3$.' } },
    ] },
    { title: 'İki bilinmeyenli denklem sistemi', body: [
      'İki bilinmeyenli tek bir denklemin sonsuz sayıda çözümü vardır. Birbirinden bağımsız iki denklem ise genellikle tek bir çözüm verir. Çözüm için denklemler, bilinmeyenlerden biri yok olacak biçimde birleştirilir.',
      { derive: [
        [r`\begin{aligned}&4x + 2y = 14,\\[5pt]&2x + 6y = 12\end{aligned}`, 'Verilen iki denklem. Bilinmeyenlerden birinin katsayılarını eşitleyecek bir çarpan aranır.'],
        [r`4x + 12y = 24`, 'İkinci denklemin iki tarafı 2 ile çarpılır. Eşitlik bozulmaz ve bu denklemde de $4x$ terimi elde edilir.'],
        [r`(4x+12y)-(4x+2y) = 24-14`, 'Birinci denklem çıkarılır. Eşit büyüklüklerden eşit büyüklükler çıkarıldığında kalanlar da eşittir.'],
        [r`10y = 10 \;\Rightarrow\; y = 1`, '$x$ yok olur ve $y$ doğrudan bulunur.'],
        [r`4x + 2 = 14 \;\Rightarrow\; x = 3`, '$y=1$ değeri, başlangıçtaki denklemlerden birinde yerine yazılır.'],
      ], title: 'Yok etme yöntemi' },
      'Bulunan çözüm her zaman son adımda kullanılmayan denklemde denenmelidir: $2(3)+6(1) = 12$. Eşitlik sağlanır.',
    ] },
    { title: 'İkinci dereceden denklemin çözüm formülü', body: [
      '$x^2 - 4x - 12 = 0$ gibi bir denklemde $x$ iki terimde birden bulunur, bu nedenle doğrudan yalnız bırakılamaz. Çözüm için tam kare oluşturulur. Bunun için $(x-h)^2 = x^2 - 2hx + h^2$ özdeşliğinden yararlanılır.',
      { derive: [
        [r`x^2 - px - q = 0`, 'Karşılaşılacak genel biçim. Burada $p$ ve $q$ pozitiftir.'],
        [r`x^2 - px + \frac{p^2}{4} = q + \frac{p^2}{4}`, '$q$ sağ tarafa geçirilir. İki tarafa, sol taraf tam kare olacak biçimde seçilen $p^2/4$ eklenir.'],
        [r`\left(x-\frac p2\right)^2 = \frac{p^2+4q}{4}`, 'Sol taraf tam kare olarak yazılır, sağ taraftaki kesirler toplanır.'],
        [r`x = \frac{p \pm \sqrt{p^2+4q}}{2}`, 'İki tarafın karekökü alınır, ardından $p/2$ eklenir. Karekök pozitif veya negatif işaretli olabilir.'],
      ], title: 'Tam kareye tamamlama' },
      '$p=4$ ve $q=12$ için $x = \\frac{4\\pm\\sqrt{64}}{2}$ olur; buradan 6 ve −2 elde edilir. $x$ bir direnci gösteriyorsa yalnızca pozitif çözüm anlamlıdır.',
    ] },
    { title: 'Oranlar ve içler dışlar çarpımı', body: [
      'İki kesir, ancak ve ancak çapraz çarpımları eşitse birbirine eşittir. Bu sonuç, iki tarafın her iki paydayla çarpılmasıyla görülür:',
      { eq: r`\frac{a}{b}=\frac{c}{d}\quad\Longleftrightarrow\quad ad = bc` },
      'Kullanılacak bir başka sonuç şudur: Bir $T$ toplamı $a:b$ oranında paylaştırılırsa paylar $T\\frac{a}{a+b}$ ve $T\\frac{b}{a+b}$ olur. Bu paylar istenen orandadır ve toplamları $T$\'dir.',
    ] },
  ],
  sections: [
    /* 1 */
    { title: 'Düğümler, kollar ve akım yasası', body: [
      'İdeal telin her noktasında gerilim aynıdır. Bu nedenle, birbirine bağlı tellerin tamamı, ne kadar uzun ve kıvrımlı çizilmiş olursa olsun devre açısından **tek bir noktadır**.',
      '- **Düğüm**, birbirine yalnızca tellerle bağlı noktaların oluşturduğu kümedir.\n- **Kol**, iki düğüm arasında yer alan iki uçlu bir eleman ile bağlantı tellerinden oluşur.\n- **Çevre**, hiçbir düğümden iki kez geçmeyen kapalı yoldur.',
      { fig: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 5,0 2\nR2 R 5,0 5,4 6\nR3 R 5,0 10,0 1\nR4 R 10,0 10,4 5\nW 0,4 10,4\nN 0,0 A\nN 5,0 B\nN 10,0 C\nN 5,4 D b', alt: 'Bir kaynak ve dört dirençten oluşan devre. Düğümler sol üstte A, üst ortada B, sağ üstte C ve alttaki telin tamamı olan D\'dir.', cap: 'Devrede dört düğüm vardır: A, B, C ve D. Alttaki telin tamamı tek bir D düğümüdür. Bir kaynak ve dört direnç olmak üzere beş kol bulunur. Çevre sayısı üçtür: sol çevre, sağ çevre ve en dıştaki büyük çevre.' },
      'Bu üç çevreden yalnızca ikisi bağımsızdır, çünkü dıştaki çevre diğer ikisinin birleşimidir. Bağımsız çevrelerin sayısı, şekil çizilmeden sayma yoluyla da bulunabilir.',
      { derive: [
        [r`n-1\ \text{kol, bütün } n \text{ düğümü bağlar}`, 'Başlangıçta birbirine bağlı olmayan düğümler alınır ve hiç kol bulunmaz. Yeni bir düğümü bağlayan her kol, bağlı kısma bir düğüm ekler. $n-1$ kol eklendiğinde bütün düğümler birbirine bağlanmış olur ve henüz çevre oluşmamıştır.'],
        [r`\ell = b-(n-1)`, 'Bundan sonra eklenen her kol, zaten birbirine bağlı düğümler arasında yer alır ve yeni bir çevre oluşturur. $b$ koldan $b-(n-1)$ tanesi bu türdendir.'],
        [r`\ell = 5-(4-1) = 2`, 'Yukarıdaki devre için.'],
      ], title: 'Bağımsız çevrelerin sayısı' },
      { h: 'Akım yasasının elde edilmesi' },
      'Bir düğüm $\\Delta t$ süresi boyunca ele alınsın. Tellerin birleşme noktasında yük birikmez; yük yoktan var edilemez ve yok edilemez. Bu nedenle bir düğüme giren yük, aynı sürede düğümden çıkan yüke eşittir.',
      { fig: 'R1 R 0,6 6,6 1 name="" show="" i="i_1" iat=b\nR2 R 6,6 6,0 1 name="" show="" i="i_2"\nR3 R 6,6 12,6 1 name="" show="" i="i_3"\nN 6,6 "" b', alt: 'Bir düğümde birleşen üç direnç. i1 akımı soldan girer, i2 akımı üstten, i3 akımı sağdan çıkar.', cap: 'Bu düğüme bir akım girer, düğümden iki akım çıkar.' },
      { derive: [
        [r`i_1\,\Delta t = i_2\,\Delta t + i_3\,\Delta t`, '$\\Delta t$ süresinde giren yük, çıkan yüke eşittir.'],
        [r`i_1 = i_2 + i_3`, 'İki taraf $\\Delta t$\'ye bölünür.'],
        [r`\sum i_{\text{in}} = \sum i_{\text{out}}`, 'Aynı sonuç, düğüme bağlı tel sayısından bağımsız olarak geçerlidir: giren (in) akımların toplamı, çıkan (out) akımların toplamına eşittir. Bu bağıntıya **Kirchhoff akım yasası**, kısaca KAY denir.'],
        [r`-i_1+i_2+i_3 = 0`, 'Aynı yasa başka bir biçimde de yazılabilir: çıkan akımlar pozitif, giren akımlar negatif alındığında toplam sıfır olur. Bu biçim 3. derste kullanılacaktır.'],
      ], title: 'KAY\'ın yükün korunumundan elde edilmesi' },
      { video: 'kirchhoff' },
      'KAY, devrenin bir bölgesi için de geçerlidir. Devrenin herhangi bir bölümünün çevresine kapalı bir eğri çizilir ve içerideki bütün düğümlerin KAY denklemleri toplanır. İçerideki iki düğüm arasında akan bir akım birinden çıkıp diğerine girdiği için toplamda sadeleşir. Geriye yalnızca eğriyi kesen akımlar kalır.',
      { key: '**KAY.** Her düğümde ve her kapalı bölgede giren akımların toplamı = çıkan akımların toplamı.' },
      { ask: { q: 'Pilli iki ayrı devre yalnızca bir telle birbirine bağlanmıştır. Bu telden geçen akım için hangisi doğrudur?', options: ['Pillerin gerilimlerine bağlıdır', 'Akım geçmez', 'İki pilin akımlarından küçük olanına eşittir'], answer: 1, why: 'Devrelerden birinin çevresine kapalı bir eğri çizilir. Bu eğriyi yalnızca söz konusu tel kestiğinden telin akımı sıfır olmalıdır.', wrong: ['KAY, devrelerden birinin tamamını içine alan bölgeye uygulanmalıdır.', , 'Diğer devreye geçen yükün geri dönebileceği bir yol yoktur.'] } },
      { trap: 'Çizimde yalnızca telle birleştirilmiş iki nokta **tek** bir düğümdür. Bu noktaların iki ayrı düğüm sayılması, en sık yapılan hatalardan biridir.' },
    ] },
    /* 2 */
    { title: 'Gerilim yasası', body: [
      'Gerilim, coulomb başına enerjidir. Her düğümün toprağa göre belirli bir gerilimi vardır. Bir çevre dolaşıldığında başlangıç düğümüne, dolayısıyla aynı gerilime dönülür. Bu nedenle çevredeki gerilim artışları ile gerilim düşümlerinin toplamı sıfırdır.',
      { derive: [
        [r`v_{ab}+v_{bc}+v_{ca}`, 'Çevre a → b → c → a sırasıyla dolaşılır ve gerilim düşümleri toplanır.'],
        [r`(v_a-v_b)+(v_b-v_c)+(v_c-v_a)`, 'Her gerilim düşümü, iki düğüm geriliminin farkıdır.'],
        [r`= 0`, 'Her düğüm gerilimi bir kez artı, bir kez eksi işaretle yer alır.'],
      ], title: 'KGY\'nin enerjinin korunumundan elde edilmesi' },
      'Enerji açısından bakıldığında, bir çevreyi dolaşan coulomb, verdiği enerjinin tamamını geri alır. Aksi hâlde yük, çevreyi sürekli dolaşarak her turda enerji kazanabilirdi.',
      { key: '**KGY.** Bir çevredeki gerilimlerin cebirsel toplamı sıfırdır. Çevre dolaşılırken her eleman için **ilk** karşılaşılan işaret yazılır: elemana + uçtan giriliyorsa $+v$, − uçtan giriliyorsa $-v$ yazılır.' },
      'Dirençlerin üzerinde hazır işaret bulunmaz, işaretler çözüm sırasında konur. + işareti, seçilen akım okunun girdiği uca yerleştirilir.',
      { example: 'iki kaynaklı tek çevre', text: 'Önce $i$ akımını, ardından işaretli düğümler arasındaki $v_{ab}$ gerilimini bulunuz.', fig2: 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 6,0 3 i="i" v="v_1"\nV2 V 6,0 6,4 9\nR2 R 6,4 0,4 2 v="v_2" flip\nN 6,0 a\nN 0,4 b b', alt: 'Solda 24 voltluk kaynak, üstte 3 ohm, sağda artı ucu üstte olan 9 voltluk kaynak ve altta 2 ohm bulunan bir çevre. a düğümü sağ üst köşe, b düğümü sol alt köşedir.', steps: [
        ['Akım için bir yön seçilir; burada saat yönü alınmıştır. Her dirençte akımın girdiği uç + ile işaretlenir: $R_1$\'de sol uç, $R_2$\'de sağ uç.'],
        ['b\'den başlanarak saat yönünde ilerlenir. $V_1$\'e − ucundan girildiği için $-24$ yazılır. Ardından $R_1$ ve $V_2$ gelir; ikisine de + ucundan girilir. $R_2$\'ye de + ucundan girilir.', r`-24 + v_1 + 9 + v_2 = 0`],
        ['Dirençlerin gerilimleri Ohm yasasıyla yazılır.', r`-24 + 3i + 9 + 2i = 0`],
        ['Terimler toplanır ve denklem çözülür.', r`5i = 15\;\Rightarrow\; i = 3\ \text{A}`],
        ['$v_{ab}$\'yi bulmak için a\'dan b\'ye **herhangi** bir yol izlenir ve gerilim düşümleri toplanır. Sağdaki yolda önce $V_2$\'nin + ucu, sonra $R_2$\'nin + ucu gelir.', r`v_{ab} = 9 + 2\times 3 = 15\ \text{V}`],
        ['Soldaki yol da aynı sonucu vermelidir. $R_1$ akıma ters yönde geçildiği için gerilimi eksi işaretle yazılır. $V_1$\'e ise + ucundan girilir.', r`v_{ab} = -3\times 3 + 24 = 15\ \text{V}`],
      ] },
      'İki bağımsız çevresi olan devrelerde de aynı iki yasa yeterlidir. Bu yasalar bir denklem sistemi verir.',
      { example: 'iki çevreli devre', text: '$R_3$ direnci iki pil tarafından birlikte beslenmektedir. Üç kolun akımlarını bulunuz.', fig2: 'V1 V 0,0 0,4 14 flip\nR1 R 0,0 5,0 2 i="i_1"\nR3 R 5,0 5,4 2 i="i_3"\nR2 R 10,0 5,0 4 i="i_2"\nV2 V 10,0 10,4 12\nW 0,4 10,4', alt: 'Solda 14 voltluk kaynak ve 2 ohm, sağda 12 voltluk kaynak ve 4 ohm; ikisi de ortadaki 2 ohmluk direnci besler', steps: [
        ['Üst orta düğüme KAY uygulanır.', r`i_3 = i_1 + i_2`],
        ['Sol çevreye KGY uygulanır.', r`\begin{aligned}&-14 + 2i_1 + 2(i_1+i_2) = 0\\[5pt]&\Rightarrow\ 4i_1 + 2i_2 = 14\end{aligned}`],
        ['Sağ çevreye KGY uygulanır. Sağdaki kaynaktan başlanır, $R_2$ üzerinden geçilir ve $R_3$ üzerinden aşağı inilir.', r`\begin{aligned}&-12 + 4i_2 + 2(i_1+i_2) = 0\\[5pt]&\Rightarrow\ 2i_1 + 6i_2 = 12\end{aligned}`],
        ['Bu iki denklem, “Giriş” bölümünde çözülen denklemlerdir.', r`i_1 = 3\ \text{A},\quad i_2 = 1\ \text{A},\quad i_3 = 4\ \text{A}`],
        ['Sonuç, $R_3$\'ün gerilimiyle kontrol edilir. Bu gerilim her iki çevreden hesaplandığında aynı çıkmalıdır.', r`\begin{aligned}&2\times4 = 8,\quad 14-2\times3 = 8,\\[5pt]&12-4\times1 = 8\ \text{V}\end{aligned}`],
      ] },
      { trap: 'KGY, akım kaynağı içeren bir çevreye de uygulanabilir. Ancak akım kaynağının gerilimi 0 V alınmamalıdır; bu gerilim bilinmemektedir. Bilinmeyen gerilim bir simgeyle gösterilir veya akım kaynağını içermeyen bir çevre seçilir.' },
      { ask: { q: 'Bir çevrede 9 V\'luk bir pil, art arda bağlı üç direnci beslemektedir. İki direncin gerilimleri 2 V ve 4 V\'tur. Üçüncü direncin gerilimi kaç volttur?', ans: 3, unit: 'V', why: '$9 = 2 + 4 + v$ olduğundan $v = 3$ V bulunur.' } },
    ] },
    /* 3 */
    { title: 'Seri ve paralel bağlama', body: [
      'İki devre, bir uç çiftinde yapılan hiçbir ölçümle birbirinden ayırt edilemiyorsa, yani aynı gerilim her zaman aynı akımı veriyorsa, bu uçlara göre **eşdeğerdir**. Bu durumda devrelerden biri diğerinin yerine konabilir; devrenin geri kalanında akım ve gerilimler değişmez.',
      { h: 'Seri bağlama' },
      'İki dirençten zorunlu olarak aynı akım geçiyorsa bu dirençler **seri** bağlıdır. Bunun için dirençlerin ortak bir düğümü olmalı ve bu düğüme **başka hiçbir eleman** bağlı olmamalıdır.',
      { fig: 'R1 R 0,0 5,0 i="i" v="v_1"\nR2 R 5,0 9,0 v="v_2"\nP 0,0 a l\nP 9,0 b r\nT 11.8,0 "eşdeğeri"\nReq R 14.5,0 19.5,0 name="" show="R_1 + R_2" i="i" v="v"\nP 14.5,0 a l\nP 19.5,0 b r', alt: 'a ile b arasında art arda bağlı R1 ve R2 ile bunların eşdeğeri olan R1 artı R2 değerindeki tek direnç' },
      { derive: [
        [r`v = v_1+v_2`, 'KGY\'ye göre a\'dan b\'ye gerilim düşümleri toplanır.'],
        [r`v = iR_1 + iR_2`, 'Her direnç için Ohm yasası yazılır. Orta düğümdeki KAY\'a göre akımlar eşittir.'],
        [r`\frac{v}{i} = R_1+R_2`, '$i$ ortak çarpan parantezine alınır ve iki taraf bölünür. Uçlardaki $v/i$ oranı eşdeğer dirençtir.'],
      ], title: 'Seri bağlı dirençlerin toplanması' },
      { h: 'Paralel bağlama' },
      'Bir direncin iki ucu diğer direncin iki ucuna bağlıysa bu dirençler **paralel** bağlıdır. Paralel dirençlerin gerilimleri eşittir.',
      { fig: 'R1 R 2,0 2,4 i="i_1"\nR2 R 5,0 5,4 i="i_2"\nW 0,0 5,0\nW 0,4 5,4\nP 0,0 a l\nP 0,4 b l\nT 8.1,2 "eşdeğeri"\nReq R 12,0 12,4 name="" show="R_1 ∥ R_2" i="i"\nW 10.7,0 12,0\nW 10.7,4 12,4\nP 10.7,0 a l\nP 10.7,4 b l', alt: 'a ile b arasında yan yana bağlı R1 ve R2 ile değeri çarpım bölü toplam olan tek eşdeğer direnç' },
      { derive: [
        [r`i = i_1+i_2`, 'Üst düğüme KAY uygulanır.'],
        [r`i = \frac{v}{R_1}+\frac{v}{R_2}`, 'Ohm yasası yazılır. İki direncin oluşturduğu çevreye uygulanan KGY\'ye göre her ikisinin gerilimi de $v$\'dir.'],
        [r`\frac{i}{v} = \frac1{R_1}+\frac1{R_2} = \frac{1}{R_{eq}}`, 'İki taraf $v$\'ye bölünür. $G=1/R$ iletkenlikleri cinsinden sonuç $G_{eq}=G_1+G_2$ olur.'],
        [r`R_{eq} = \frac{R_1R_2}{R_1+R_2}`, 'Sonucun tersi alınır. Bu ifade $R_1\\parallel R_2$ biçiminde gösterilir.'],
      ], title: 'Paralel bağlı iletkenliklerin toplanması' },
      'Bu formülden sık kullanılan üç sonuç çıkar:',
      '- Paralel bağlı $n$ adet eşit $R$ direncinin eşdeğeri $R/n$ olur.\n- Paralel eşdeğer direnç her zaman **en küçük dirençten de küçüktür**, çünkü eklenen her yol akımın geçişini kolaylaştırır.\n- “Çarpım bölü toplam” kuralı yalnızca iki direnç için geçerlidir. Üç dirençte iletkenlikler toplanır veya önce iki direncin eşdeğeri bulunur, ardından üçüncü direnç hesaba katılır.',
      { trap: 'Uç uca bağlı iki direncin ortak düğümüne üçüncü bir eleman bağlıysa bu dirençler seri değildir, çünkü akım bu düğümde kollara ayrılabilir.' },
      { example: 'devrenin indirgenmesi ve geri açılması', text: 'Önce kaynağın verdiği akımı, ardından son dirençten geçen $i_4$ akımını bulunuz.', fig2: 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 4 i="i"\nR2 R 5,0 5,4 12\nR3 R 5,0 10,0 2\nR4 R 10,0 10,4 4 i="i_4"\nW 0,4 10,4', alt: '24 voltluk kaynağa seri bağlı 4 ohm, buna bağlı paralel 12 ohm ve son kolda seri 2 ohm ve 4 ohm', steps: [
        ['İndirgemeye kaynağa **en uzak** uçtan başlanır. $R_3$ ve $R_4$\'ten aynı akım geçtiği için bu dirençler seridir.', r`2+4 = 6\ \Omega`, 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 4 i="i"\nR2 R 5,0 5,4 12\nR34 R 9,0 9,4 6 i="i_4"\nW 5,0 9,0\nW 0,4 9,4', 'Son kol, 12 ohma paralel bağlı tek bir 6 ohmluk dirence indirgenmiştir'],
        ['Bu 6 Ω\'luk direncin iki ucu da $R_2$\'nin uçlarına bağlıdır, yani iki direnç paraleldir.', r`\frac{12\times 6}{12+6} = 4\ \Omega`, 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 4 i="i"\nR234 R 5,0 5,4 4 v="v" flip\nW 0,4 5,4', 'Kaynağa seri bağlı 4 ohmluk iki direnç'],
        ['Devre tek bir çevreye indirgenmiştir.', r`i = \frac{24}{4+4} = 3\ \text{A}`],
        ['Devre adım adım geri açılır. 4 Ω\'luk eşdeğer direncin gerilimi:', r`v = 3\times 4 = 12\ \text{V}`],
        ['Bir önceki şekilde bu 12 V, 6 Ω\'luk kolun uçları arasındaki gerilimdir.', r`i_4 = \frac{12}{6} = 2\ \text{A}`],
        ['Sonuç KAY ile kontrol edilir: $R_2$\'den $12/12 = 1$ A geçer ve $1+2 = 3$ A bulunur.'],
      ] },
      { ask: { q: '$6\\ \\Omega \\parallel 3\\ \\Omega \\parallel 2\\ \\Omega$ eşdeğer direnci kaç ohmdur?', ans: 1, unit: 'Ω', why: '$\\frac16+\\frac13+\\frac12 = \\frac{1+2+3}{6} = 1$ S olduğundan eşdeğer direnç 1 Ω\'dur.' } },
    ] },
    /* 4 */
    { title: 'Gerilim ve akım bölücüler', body: [
      'Aşağıdaki iki bağlantıya devrelerde çok sık rastlanır. Bu nedenle sonuçlarının bilinmesi yararlıdır.',
      { h: 'Gerilim bölücü: gerilimin seri dirençler arasında bölünmesi' },
      { fig: 'V1 V 0,0 0,6 V_s flip name=""\nR1 R 0,0 5,0 i="i" v="v_1"\nR2 R 5,0 5,6 v="v_2" flip\nW 0,6 5,6', alt: 'Kaynağa seri bağlı R1 ve R2. v2, R2\'nin gerilimidir.' },
      { derive: [
        [r`i = \frac{V_s}{R_1+R_2}`, 'Toplam direnci $R_1+R_2$ olan tek çevreli devre.'],
        [r`v_2 = iR_2 = V_s\,\frac{R_2}{R_1+R_2}`, '$R_2$ için Ohm yasası yazılır. Her direncin gerilimdeki payı, toplam dirençteki payına eşittir.'],
        [r`\frac{v_1}{v_2}=\frac{R_1}{R_2}`, 'İki dirençten aynı akım geçtiği için gerilimlerin oranı dirençlerin oranına eşittir.'],
      ] },
      { h: 'Akım bölücü: akımın paralel dirençler arasında bölünmesi' },
      { fig: 'I1 I 0,4 0,0 I_s flip name=""\nR1 R 4,0 4,4 i="i_1"\nR2 R 8,0 8,4 i="i_2"\nW 0,0 8,0\nW 0,4 8,4', alt: 'Paralel bağlı R1 ve R2\'yi besleyen akım kaynağı' },
      { derive: [
        [r`v = I_s\,\frac{R_1R_2}{R_1+R_2}`, 'Toplam akım, paralel eşdeğer dirençle çarpılır.'],
        [r`i_1 = \frac{v}{R_1} = I_s\,\frac{R_2}{R_1+R_2}`, '$R_1$\'e bölünür. Kesrin payında **diğer** direnç kalır.'],
        [r`i_k = I_s\,\frac{G_k}{G_1+G_2+\cdots}`, 'İkiden fazla kol varsa iletkenlikler kullanılır. Bu durumda formül, gerilim bölücü formülüyle aynı biçimdedir.'],
      ] },
      { trap: 'Akım bölücü formülünde kesrin payına **diğer** direnç yazılır. Sonuç, küçük dirençten büyük akımın geçmesi gerektiği göz önüne alınarak kontrol edilebilir.' },
      { h: 'Yük bağlı gerilim bölücü' },
      'Formül, orta düğümden akım çekilmediği varsayımına dayanır. $R_2$\'nin uçlarına bir eleman bağlandığında bu eleman $R_2$\'ye paralel olur ve alt kolun direnci azalır.',
      { explore: { title: 'Gerilim bölücüye yük bağlanması', text: 'Bölücünün iki direnci de 10 kΩ\'dur. Yük direncini değiştirerek çıkış gerilimini inceleyiniz. Çıkış gerilimi hangi yük değerlerinde 6 V\'un belirgin biçimde altına iner?',
        params: [{ k: 'L', label: 'Yük direnci', min: 1000, max: 1000000, val: 10000, unit: 'Ω', log: true }, { k: 'V', label: 'Kaynak', min: 2, max: 24, step: 1, val: 12, unit: 'V' }],
        circuit: p => `V1 V 0,0 0,6 ${p.V} flip
R1 R 0,0 5,0 10k
R2 R 5,0 5,6 10k
RL R 9,0 9,6 ${p.L} name="R_L" show="${BCC.eng(p.L, 'Ω')}"
W 5,0 9,0
W 0,6 9,6
N 5,0 out
GND 0,6`, novolts: true, alt: '10 kiloohmluk iki dirençten oluşan gerilim bölücü; alttaki direncin uçlarına bir yük bağlıdır',
        read: (p, s) => [['Çıkış gerilimi', s.dc().v('out'), 'V'], ['Yüksüz çıkış gerilimi', p.V / 2, 'V'], ['Alt kolun direnci, 10 kΩ ∥ yük', 1e4 * p.L / (1e4 + p.L), 'Ω']],
        note: (p, s) => { const x = 100 * (1 - s.dc().v('out') / (p.V / 2)); return x < 2 ? `Yük direnci 10 kΩ'a göre büyüktür. Çıkış gerilimi yalnızca %${x.toFixed(1)} azalmıştır.` : `Çıkış gerilimi %${x.toFixed(0)} azalmıştır. Yüksüz bölücü formülü artık geçerli değildir.`; } } },
      { ask: { q: '12 mA\'lik bir akım, paralel bağlı 2 kΩ\'luk ve 4 kΩ\'luk dirençler arasında bölünmektedir. 2 kΩ\'luk dirençten kaç miliamper geçer?', ans: 8, unit: 'mA', why: '$12\\times\\frac{4}{2+4} = 8$ mA. Küçük dirençten daha büyük akım geçer.' } },
    ] },
    /* 5 */
    { title: 'Karmaşık bir devrenin yeniden çizilmesi', body: [
      'Sınavlardaki devre çizimleri çoğu zaman bilerek karmaşık hazırlanır. Bu çizimler her zaman aynı adımlarla sadeleştirilebilir. Bir direncin çizimdeki konumu önemli değildir; yalnızca hangi iki düğüm arasında bulunduğu önemlidir.',
      '- **Düğümler adlandırılır.** Uçlardan birinden başlanır ve buradan yalnızca tellerle ulaşılabilen bütün noktalara aynı harf verilir. Bir elemanın diğer ucuna geçildiğinde yeni bir harf kullanılır.\n- **Liste hazırlanır.** Her direnç için iki ucundaki harfler yazılır.\n- **Etkisiz dirençler çıkarılır.** İki ucunda aynı harf bulunan direnç kısa devre edilmiştir; gerilimi ve akımı sıfırdır.\n- **Devre yeniden çizilir.** Listeden yararlanılır; iki uç en sola ve en sağa yerleştirilir.',
      { example: 'sıralı görünen üç direnç', text: 'Üç direnç yan yana çizilmiştir ve seri bağlı gibi görünmektedir. İki tel, dirençlerin üzerinden geçerek farklı noktaları birleştirmektedir. A ile B arasındaki direnci bulunuz.', fig2: 'R1 R 0,0 4,0 6\nR2 R 4,0 8,0 12\nR3 R 8,0 12,0 4\nW 0,0 0,-2 8,-2 8,0\nW 4,0 4,2 12,2 12,0\nP -2,0 A l\nW -2,0 0,0\nP 14,0 B r\nW 12,0 14,0', alt: 'Bir sırada 6, 12 ve 4 ohmluk üç direnç. Bir tel, sol ucu ikinci ile üçüncü direnç arasındaki noktaya bağlar. Başka bir tel, birinci ile ikinci direnç arasındaki noktayı sağ uca bağlar.', steps: [
        ['A\'ya bağlı tel izlenir. Bu tel $R_1$\'in sol ucuna ve üstten $R_2$ ile $R_3$ arasındaki noktaya bağlıdır. Bu noktaların tümü A düğümüdür.'],
        ['B\'ye bağlı tel izlenir. Bu tel $R_3$\'ün sağ ucuna ve alttan $R_1$ ile $R_2$ arasındaki noktaya bağlıdır. Bu noktaların tümü B düğümüdür.', '', 'R1 R 0,0 4,0 6\nR2 R 4,0 8,0 12\nR3 R 8,0 12,0 4\nN 0,0 A t\nN 4,0 B t\nN 8,0 A2 t show="A"\nN 12,0 B2 t show="B"', 'Yan yana dirençler ve aralarındaki A, B, A, B düğüm harfleri'],
        ['Liste hazırlanır. $R_1$ A ile B arasında, $R_2$ B ile A arasında, $R_3$ A ile B arasındadır. Başka düğüm yoktur.'],
        ['Üç direnç de aynı iki düğüm arasında bulunduğundan paraleldir.', r`\frac1R = \frac16+\frac1{12}+\frac14 = \frac{2+1+3}{12} = \frac12`, 'R1 R 2,0 2,4 6\nR2 R 5,0 5,4 12\nR3 R 8,0 8,4 4\nW 0,0 8,0\nW 0,4 8,4\nP 0,0 A l\nP 0,4 B l', 'A ile B arasında paralel bağlı üç direnç'],
        ['Sonucun tersi alınır.', r`R_{AB} = 2\ \Omega`],
      ] },
      { h: 'Kısa devre edilmiş direncin belirlenmesi' },
      { fig: 'R1 R 0,0 4,0 5\nR2 R 4,0 8,0 8\nW 4,0 4,-2 8,-2 8,0\nR3 R 8,0 12,0 7\nP 0,0 A l\nP 12,0 B r\nN 4,0 c b\nN 8,0 d b show="c"', alt: 'Yan yana 5, 8 ve 7 ohmluk dirençler; 8 ohmluk direncin iki ucu bir telle birleştirilmiştir', cap: '$R_2$\'nin iki ucu da aynı c düğümüdür. Gerilimi 0 V\'tur ve üzerinden akım geçmez. A ile B arasındaki direnç $5+7 = 12$ Ω\'dur.' },
      { trap: 'Bir ucu boşta olan direncin de devreye etkisi yoktur. Uçlarından biri hiçbir yere bağlı değilse KAY\'a göre bu dirençten akım geçemez. Böyle bir direnç devreden çıkarılır.' },
      { ask: { q: 'Bir direncin iki ucunun da A düğümü olduğu görülmüştür. Bu direncin A ile B arasındaki dirence katkısı nedir?', options: ['Seri olarak eklenir', 'Paralel olarak eklenir', 'Katkısı yoktur'], answer: 2, why: 'Uçları arasında gerilim bulunmayan dirençten akım geçmez. Bu direnç devreden çıkarılır.' } },
    ] },
    /* 6 */
    { title: 'Wheatstone köprüsü', body: [
      'Bazı devrelerde ne seri ne de paralel bağlı iki direnç bulunur. Bu devrelerin en basiti **köprüdür**: yan yana iki gerilim bölücü ile bunların orta noktaları arasına bağlanmış bir elemandan oluşur.',
      { fig: bridge('', '', '', '', 'G1 GAL 3,4 11,4', 'V_s').replace('flip\nW', 'flip name=""\nW'), alt: 'Eşkenar dörtgen biçiminde bağlanmış dört direnç. R1 ve R2 sol tarafı, R3 ve R4 sağ tarafı oluşturur. C ve D orta noktaları arasına bir ölçü aleti bağlıdır.', cap: 'Köprü devresi. G ile gösterilen daire, duyarlı bir akımölçerdir (galvanometre).' },
      'Ölçü aletinden akım geçmemesi için C ile D\'nin gerilimleri eşit olmalıdır. Bunun hangi koşulda sağlandığı aşağıda türetilmiştir. Aletten akım geçmediğinde her iki taraf da yüksüz birer gerilim bölücüdür.',
      { derive: [
        [r`\begin{aligned}&v_C = V_s\,\frac{R_2}{R_1+R_2},\\[5pt]&v_D = V_s\,\frac{R_4}{R_3+R_4}\end{aligned}`, 'Aynı kaynağa bağlı iki gerilim bölücü.'],
        [r`\frac{R_2}{R_1+R_2} = \frac{R_4}{R_3+R_4}`, '$v_C=v_D$ yazılır. Kaynak gerilimi sadeleşir.'],
        [r`R_2R_3 + R_2R_4 = R_1R_4 + R_2R_4`, 'İçler dışlar çarpımı yapılır ve parantezler açılır.'],
        [r`R_1R_4 = R_2R_3`, '$R_2R_4$ sadeleşir. **Karşılıklı kolların çarpımları eşittir.**'],
        [r`\frac{R_1}{R_2}=\frac{R_3}{R_4}`, 'Aynı koşulun oranlarla yazılışıdır: iki taraf da gerilimi aynı oranda böler.'],
      ], title: 'Denge koşulu' },
      { key: '$R_1R_4=R_2R_3$ ise köprü direncinden, direncin değeri ve kaynak ne olursa olsun akım geçmez. Bu durumda köprü direnci devreden **çıkarılabilir** veya yerine bir **tel** konabilir. Her iki işlem de devrenin geri kalanını değiştirmez.' },
      { h: 'Köprü ile direnç ölçümü' },
      'Bilinmeyen direnç $R_4$\'ün yerine bağlanır. Ölçü aleti sıfırı gösterene kadar $R_2$ ayarlanır. Bu durumda $R_4 = R_2R_3/R_1$ olur. Sonuç pilin geriliminden bağımsızdır. Ölçü aletinin yüksek doğrulukta olması da gerekmez; sıfırı güvenilir biçimde göstermesi yeterlidir.',
      { explore: { title: 'Köprünün dengelenmesi', text: 'Bu devrede $R_1 = 100$ Ω ve $R_3 = 200$ Ω\'dur. Ölçü aletinin direnci 50 Ω\'dur. Bilinmeyen $R_4$ için bir değer seçiniz, ardından akım sıfır olana kadar $R_2$\'yi ayarlayınız.',
        params: [{ k: 'a', label: '$R_2$ (ayarlanan direnç)', min: 50, max: 300, step: 5, val: 200, unit: 'Ω' }, { k: 'x', label: '$R_4$ (bilinmeyen direnç)', min: 100, max: 500, step: 10, val: 300, unit: 'Ω' }],
        circuit: p => bridge(100, p.a, 200, p.x, 'G1 GAL 3,4 11,4 50 nolabel', 10), alt: 'R2 ve R4\'ü ayarlanabilen Wheatstone köprüsü',
        read: (p, s) => [['Ölçü aletinin akımı, C\'den D\'ye', s.dc().i('G1'), 'A'], ['$R_1R_4$', (100 * p.x / 1000).toFixed(1) + ' × 10³'], ['$R_2R_3$', (200 * p.a / 1000).toFixed(1) + ' × 10³']],
        note: p => p.a * 200 === p.x * 100 ? 'Köprü dengededir. C ile D\'nin gerilimleri eşittir ve ölçü aleti sıfırı gösterir.' : p.a * 200 > p.x * 100 ? '$R_2$ gereğinden büyüktür. C\'nin gerilimi D\'ninkinden yüksek olduğundan akım C\'den D\'ye akar.' : '$R_2$ gereğinden küçüktür. C\'nin gerilimi D\'ninkinden düşük olduğundan akım D\'den C\'ye akar.' } },
      { ask: { q: 'Bir köprüde $R_1=2$, $R_2=6$, $R_3=3$, $R_4=9$ ve ortadaki direnç 100\'dür (tüm değerler Ω cinsindendir). Üst uç ile alt uç arasındaki direnç kaç ohmdur?', ans: 4.8, unit: 'Ω', why: '$2\\times9 = 6\\times3$ olduğundan köprü dengededir. 100 Ω\'luk direnç devreden çıkarılır. Buradan $8\\parallel12 = 96/20 = 4.8$ Ω elde edilir.' } },
      { trap: 'Denge koşulunda **karşılıklı** kolların çarpımları karşılaştırılmalıdır. Farklı biçimde çizilmiş bir devrede köprü, bilinen eşkenar dörtgen biçiminde görünmeyebilir. Bu nedenle önce düğümler listelenmelidir: iki uç, iki orta nokta ve beş direnç.' },
    ] },
    /* 7 */
    { title: 'Simetri ve direnç küpü', body: [
      'Köprü devresinden genel bir sonuç çıkar. Gerilimleri eşit olan iki düğüme iki farklı işlem uygulanabilir.',
      { key: '**Gerilimleri eşit** olan iki düğüm bir telle birleştirilebilir, çünkü bu telden akım geçmez. Bu düğümler arasındaki bir direnç devreden çıkarılabilir, çünkü bu dirençten de akım geçmemektedir.' },
      'Buna göre amaç, devre çözülmeden eşit gerilimli düğümlerin bulunmasıdır. Bu işlem simetri ile yapılır. Bir devrenin tek bir çözümü olduğundan aşağıdaki iki kural elde edilir.',
      { derive: [
        [r`\text{A ve B'yi yerinde bırakan simetri}`, 'Devrenin, A ve B yerinde kalacak biçimde yansıtıldığında değişmediği kabul edilsin. Bu durumda çözüm de değişmez. Dolayısıyla **her düğümün gerilimi, ayna görüntüsünün gerilimine eşittir**. Bu düğümler birleştirilir.'],
        [r`\text{A ile B'nin yerini değiştiren simetri}`, 'Bu kez devre, A ile B yer değiştirecek biçimde yansıtılır. B\'ye göre ölçülen $v$ gerilimi, ayna görüntüsünde $V-v$ olur.'],
        [r`v = V-v \;\Rightarrow\; v = \tfrac12V`, 'Bu simetri ekseninin **üzerindeki** bir düğüm kendi görüntüsüdür. Bu nedenle eksen üzerindeki bütün düğümlerin gerilimi, toplam gerilimin tam yarısıdır. Bu düğümlerin tümü birleştirilir.'],
      ], title: 'İki simetri kuralı' },
      { h: 'Birinci örnek: pencere biçimli devre' },
      'On iki eşit $R$ direnci, dört gözlü bir pencere biçiminde bağlanmıştır. Karşılıklı köşeler arasındaki direnç aranmaktadır.',
      { fig: (() => { let s = '', k = 0; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { if (x < 2) s += `R${++k} R ${x * 4},${y * 4} ${x * 4 + 4},${y * 4} 1 nolabel
`; if (y < 2) s += `R${++k} R ${x * 4},${y * 4} ${x * 4},${y * 4 + 4} 1 nolabel
`; } return s + 'N 0,0 A l\nN 8,8 B r\nN 4,0 p\nN 0,4 q l show="p"\nN 8,0 m\nN 4,4 m2 t show=""\nT 4.6,3.4 m\nN 0,8 m3 b show="m"\nN 8,4 s r\nN 4,8 t b show="s"'; })(), alt: 'Dört kare gözden oluşan ve 12 kenarının her birinde bir direnç bulunan pencere. A sol üst köşe, B sağ alt köşedir.', cap: 'Aynı harfle gösterilen düğümlerin gerilimleri eşittir. Üç m düğümü, A ile B\'nin yerini değiştiren simetri ekseni üzerindedir. Bu nedenle gerilimleri toplam gerilimin yarısıdır.' },
      { derive: [
        [r`A \to p:\quad R/2`, 'A\'dan iki p düğümüne birer direnç gider. p düğümleri birleştirildiğinde bu iki direnç paralel olur.'],
        [r`p \to m:\quad R/4`, 'Her p düğümünden m düğümlerine iki direnç daha gider. Böylece dört direnç paralel olur.'],
        [r`R_{AB} = 2\left(\frac R2+\frac R4\right) = \frac32R`, 'm\'den B\'ye olan ikinci yarı, birinci yarının ayna görüntüsüdür.'],
      ] },
      { h: 'Küp: cisim köşegeninin uçları arasındaki direnç' },
      'Bir küpün 8 köşesi ve 12 ayrıtı vardır; her köşede 3 ayrıt birleşir. Her ayrıtta bir $R$ direnci bulunsun. Önce A ile B, birbirine en uzak iki köşe olarak seçilir.',
      { fig: CUBE_BODY, alt: 'Her ayrıtında bir direnç bulunan küp. A ön sol alt köşe, B arka sağ üst köşedir.', cap: '12 eşit dirençten oluşan küp. Kesişme yerinde nokta bulunmayan çizgiler birbirine bağlı değildir.' },
      { video: 'cube' },
      { derive: [
        [r`I \to \frac I3`, 'Küp, AB doğrusu etrafında üçte bir tur döndürüldüğünde görünümü değişmez. Bu nedenle A\'daki üç ayrıttan eşit akımlar geçer ve bu ayrıtların diğer uçlarının gerilimleri eşittir.'],
        [r`\frac I3 \to \frac I6`, 'Bu uçların her birinde akım iki ayrıta bölünür. Ayna simetrisi nedeniyle bu iki akım da eşittir.'],
        [r`\frac I6 + \frac I6 = \frac I3`, 'B\'ye komşu her köşede bu akımlardan ikisi birleşir ve B\'ye akar.'],
        [r`V = \frac I3R+\frac I6R+\frac I3R = \frac56IR`, 'A\'dan B\'ye, üç ayrıttan oluşan en kısa yollardan herhangi biri izlenir. Gerilim düşümleri KGY ile toplanır.'],
        [r`R_{\text{cisim}} = \frac56R`, '$I$\'ya bölünür.'],
      ], title: 'Cisim köşegeni' },
      'Aynı sonuç, eşit gerilimli düğümler birleştirilerek de bulunabilir. Küp bu durumda sırasıyla 3, 6 ve 3 paralel dirençten oluşan, birbirine seri üç gruba indirgenir.',
      { fig: 'R1 R 0,0 4,0 name="" show="R/3"\nR2 R 4,0 8,0 name="" show="R/6"\nR3 R 8,0 12,0 name="" show="R/3"\nP 0,0 A l\nP 12,0 B r', alt: 'Seri bağlı üç direnç: R bölü 3, R bölü 6, R bölü 3' },
      { h: 'Yüz köşegeninin uçları arasındaki direnç' },
      { fig: CUBE_FACE, alt: 'A\'nın ön sol altta, B\'nin ön sağ üstte olduğu küp. m ile gösterilen dört köşe, A ile B arasındaki simetri düzlemi üzerindedir.', cap: 'A ile B, ön yüzün karşılıklı köşeleridir. Bu iki köşenin yerini değiştiren simetri düzlemi, m ile gösterilen dört köşeden geçer.' },
      { derive: [
        [r`v_m = \tfrac12V`, 'Dört m düğümü, A ile B\'nin yerini değiştiren simetri düzlemi üzerindedir; dolayısıyla gerilimleri toplam gerilimin yarısıdır. İki m düğümünü birleştiren iki ayrıttan akım geçmez. Bu ayrıtlar devreden çıkarılır.'],
        [r`A\to m:\quad R,\ \ R,\ \ R+\tfrac R2`, 'A\'dan çıkan iki ayrıt doğrudan birer m düğümüne gider. Üçüncü ayrıt A\'nın arkasındaki köşeye ulaşır; bu köşeden m düğümlerine paralel iki ayrıt gider.'],
        [r`\frac{1}{R_{Am}} = \frac1R+\frac1R+\frac{2}{3R} = \frac{8}{3R}`, 'Bu üç yol paraleldir.'],
        [r`R_{\text{yüz}} = 2\times\frac{3R}{8} = \frac34R`, 'm\'den B\'ye olan diğer yarı birinci yarıyla aynıdır ve ona seridir.'],
      ], title: 'Yüz köşegeni' },
      { h: 'Bir ayrıtın uçları arasındaki direnç' },
      { fig: CUBE_EDGE, alt: 'A\'nın ön sol altta, B\'nin ön sağ altta olduğu küp. A ile B aynı ayrıtın iki ucundaki komşu köşelerdir.' },
      'A ile B\'yi yerinde bırakan simetri, “yukarı” ve “arka” yönlerinin yerini değiştirir. Bu nedenle A\'nın üstündeki köşe ile A\'nın arkasındaki köşenin gerilimleri eşittir. Bu iki köşe c ile gösterilir. Aynı şekilde B\'nin üstündeki köşe ile arkasındaki köşenin gerilimleri de eşittir. Bu iki köşe d ile gösterilir. En uzaktaki ayrıt, kalan iki köşeyi, yani e ile f\'yi birleştirir.',
      { fig: 'R1 R 0,4 4,4 name="" show="R"\nR2 R 0,4 0,0 name="" show="R/2" flip\nR3 R 4,4 4,0 name="" show="R/2"\nR4 R 0,0 4,0 name="" show="R/2" flip\nR5 R 0,0 0,-4 name="" show="R/2" flip\nR6 R 0,-4 4,-4 name="" show="R"\nR7 R 4,-4 4,0 name="" show="R/2"\nN 0,4 A l\nN 4,4 B r\nN 0,0 c l\nN 4,0 d r\nN 0,-4 e l\nN 4,-4 f r', alt: 'Düğümleri birleştirilmiş küp. A ile B arasında R vardır. A ile c, c ile d ve d ile B arasında R bölü 2 vardır. c ile e, f ile d arasında R bölü 2, e ile f arasında R vardır.', cap: 'Eşit gerilimli düğümler birleştirildikten sonra elde edilen devre. Üst üste gelen iki ayrıtın eşdeğeri $R/2$ olur.' },
      { derive: [
        [r`c\to e\to f\to d:\quad \tfrac R2+R+\tfrac R2 = 2R`, 'İndirgemeye en uzak uçtan başlanır. Bu üç direnç seridir.'],
        [r`2R\parallel\tfrac R2 = \tfrac25R`, 'Elde edilen direnç, c ile d arasındaki doğrudan bağlantıya paraleldir.'],
        [r`\tfrac R2+\tfrac25R+\tfrac R2 = \tfrac75R`, 'A ile c ve d ile B arasındaki dirençler eklenir.'],
        [r`R_{\text{ayrıt}} = R\parallel\tfrac75R = \tfrac7{12}R`, 'Son olarak, A ile B arasındaki doğrudan ayrıt bu dirence paraleldir.'],
      ], title: 'Ayrıt' },
      { table: [['Küp üzerindeki uçlar', 'Direnç'], ['bir ayrıtın iki ucu (komşu köşeler)', '$\\frac{7}{12}R$'], ['yüz köşegeninin iki ucu', '$\\frac{9}{12}R = \\frac34R$'], ['cisim köşegeninin iki ucu', '$\\frac{10}{12}R = \\frac56R$']] },
      { trap: 'Simetri hem devre **hem de** uçlar için sağlanmalıdır. Cisim köşegeninde A\'nın üç komşusunun gerilimleri eşittir. B başka bir köşeye alındığında bu eşitlik geçerli olmaz.' },
      { ask: { q: 'Bir küpün her ayrıtında 12 Ω\'luk bir direnç bulunmaktadır. Aynı ayrıtın uçlarındaki iki köşe arasındaki direnç kaç ohmdur?', ans: 7, unit: 'Ω', why: '$\\frac7{12}\\times12 = 7$ Ω.' } },
    ] },
    /* 8 */
    { title: 'Y–Δ dönüşümü', body: [
      'Dengede olmayan ve simetrisi bulunmayan köprüler için bir yöntem daha gerekir. Bu yöntemde üçgen bağlı dirençlerin (Δ, “delta”) yerine üç kollu bir yıldız (Y) konur veya bunun tersi yapılır. Devrenin geri kalanı bu dönüşümden etkilenmez.',
      { fig: 'Rab R 0,0 6,0 name="" show="R_{ab}"\nRbc R 6,0 3,5 name="" show="R_{bc}"\nRca R 3,5 0,0 name="" show="R_{ca}" flip\nN 0,0 a l\nN 6,0 b r\nN 3,5 c b\nT 8.3,2.5 "eşdeğeri"\nRa R 10.5,0 13.5,2 nolabel\nRb R 16.5,0 13.5,2 nolabel\nT 11.4,1.8 "R_a" color=1\nT 15.7,1.8 "R_b" color=1\nRc R 13.5,2 13.5,5 name="" show="R_c"\nN 10.5,0 a2 l show="a"\nN 16.5,0 b2 r show="b"\nN 13.5,5 c2 b show="c"', alt: 'Solda a, b ve c düğümleri arasında Rab, Rbc ve Rca dirençlerinden oluşan bir üçgen. Sağda kolları Ra, Rb ve Rc olan ve merkez düğümde birleşen bir yıldız.', cap: 'Y bağlantısında $R_a$ kolu a ucuna bağlıdır. Δ bağlantısında $R_{ab}$ kenarı a ile b arasındadır.' },
      { h: 'Δ\'dan Y\'ye dönüşüm' },
      'Üç uçlu bir direnç devresi üç sayıyla tam olarak belirlenir. Bu sayılar, üçüncü uç açıkken her uç çifti arasında ölçülen dirençlerdir. Bu nedenle iki devrede bu üç değer birbirine eşitlenir. $S = R_{ab}+R_{bc}+R_{ca}$ olsun.',
      { derive: [
        [r`R_a+R_b = \frac{R_{ab}(R_{bc}+R_{ca})}{S}`, 'c açıkken a ile b arasındaki direnç yazılır. Y\'de iki kol seridir. Δ\'da ab kenarı, seri bağlı diğer iki kenara paraleldir.'],
        [r`R_a+R_c = \frac{R_{ca}(R_{ab}+R_{bc})}{S}`, 'Aynı bağıntı a ile c arasında yazılır.'],
        [r`R_b+R_c = \frac{R_{bc}(R_{ca}+R_{ab})}{S}`, 'Aynı bağıntı b ile c arasında yazılır.'],
        [r`2R_a = \frac{2R_{ab}R_{ca}}{S}`, 'İlk iki denklem toplanır ve üçüncüsü çıkarılır. Sol tarafta $R_b$ ve $R_c$, sağ tarafta $R_{bc}$ içeren bütün çarpımlar sadeleşir.'],
        [r`R_a = \frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}}`, 'İki taraf 2\'ye bölünür. Diğer iki kol da aynı adımlarla bulunur.'],
      ], title: 'Üç ölçümün eşitlenmesi' },
      { key: '**Δ → Y.** Bir uca bağlı Y kolu = Δ\'nın bu uca **bağlı** iki kenarının çarpımı bölü üç kenarın toplamı.' },
      { h: 'Y\'den Δ\'ya dönüşüm' },
      'Bu kez kollar bilinmekte, kenarlar aranmaktadır. Kolların belirli bir birleşimi bu hesabı kolaylaştırır.',
      { derive: [
        [r`N = R_aR_b+R_bR_c+R_cR_a`, '$N$, kolların ikişerli çarpımlarının toplamı olarak tanımlanır.'],
        [r`R_aR_b = \frac{R_{ab}R_{ca}}{S}\cdot\frac{R_{ab}R_{bc}}{S} = \frac{R_{ab}\,(R_{ab}R_{bc}R_{ca})}{S^2}`, 'Yukarıda bulunan sonuçlar yerine yazılır. Diğer iki çarpım da aynı biçimdedir; yalnızca başlarında $R_{bc}$ veya $R_{ca}$ bulunur.'],
        [r`N = \frac{(R_{ab}+R_{bc}+R_{ca})\,R_{ab}R_{bc}R_{ca}}{S^2} = \frac{R_{ab}R_{bc}R_{ca}}{S}`, 'Üç çarpım toplanır. Parantezin içi $S$\'ye eşittir ve bir kez sadeleşir.'],
        [r`\frac{N}{R_c} = \frac{R_{ab}R_{bc}R_{ca}/S}{R_{bc}R_{ca}/S} = R_{ab}`, 'Sonuç, $R_c = R_{bc}R_{ca}/S$ koluna bölünür. Yalnızca $R_{ab}$ kalır.'],
      ], title: 'Kenarların bulunması' },
      { key: '**Y → Δ.** İki uç arasındaki kenar = $N$ bölü **karşı** uca bağlı kol. Burada $N = R_aR_b+R_bR_c+R_cR_a$ olur. Üç eşit direnç için $R_\\Delta = 3R_Y$ olur.' },
      { example: 'dengede olmayan bir köprü', text: 'A ile B arasındaki direnci bulunuz.', fig2: 'R1 R 4,0 0,4 10 nolabel\nR2 R 0,4 4,8 10 nolabel\nR3 R 4,0 8,4 30 nolabel\nR4 R 8,4 4,8 6 nolabel\nT 0.2,1.7 "R_1 10 Ω" color=1\nT 0.2,6.3 "R_2 10 Ω" color=1\nT 7.8,1.7 "R_3 30 Ω" color=1\nT 7.7,6.3 "R_4 6 Ω" color=1\nR5 R 0,4 8,4 10\nN 4,0 A t\nN 4,8 B b\nN 0,4 C l\nN 8,4 D r', alt: 'Üstteki A ile alttaki B arasında bir köprü: AC 10, CB 10, AD 30, DB 6 ve CD 10 ohmdur', steps: [
        ['Önce denge koşulu denetlenir. $R_1R_4 = 60$ ve $R_2R_3 = 300$ olur. Bu değerler farklı olduğundan $R_5$\'ten akım geçer ve bu direnç devreden çıkarılamaz.'],
        ['Üstteki A, C, D üçgeni, kenarları 10, 30 ve 10 olan bir Δ\'dır. Kenarlarının toplamı', r`S = 10+30+10 = 50\ \Omega`],
        ['A\'ya bağlı kol: A\'ya bağlı kenarlar 10 ve 30\'dur.', r`R_A = \frac{10\times30}{50} = 6\ \Omega`],
        ['C\'ye bağlı kol: C\'ye bağlı kenarlar 10 ve 10\'dur.', r`R_C = \frac{10\times10}{50} = 2\ \Omega`],
        ['D\'ye bağlı kol: D\'ye bağlı kenarlar 30 ve 10\'dur.', r`R_D = \frac{30\times10}{50} = 6\ \Omega`],
        ['Üçgenin yerine yıldız konarak devre yeniden çizilir. Yıldızın merkezi olan O yeni bir düğümdür.', '', 'RA R 4,-2 4,1 6 name="R_A"\nRC R 4,1 0,4 2 nolabel\nRD R 4,1 8,4 6 nolabel\nR2 R 0,4 4,8 10 nolabel\nR4 R 8,4 4,8 6 nolabel\nT 0.3,2 "R_C 2 Ω" color=1\nT 7.7,2 "R_D 6 Ω" color=1\nT 0.2,6.3 "R_2 10 Ω" color=1\nT 7.7,6.3 "R_4 6 Ω" color=1\nN 4,-2 A t\nN 4,1 O l\nN 4,8 B b\nN 0,4 C l\nN 8,4 D r', 'A, 6 ohm üzerinden O\'ya bağlıdır. O\'dan C\'ye 2 ohm, D\'ye 6 ohm bağlıdır. C\'den ve D\'den B\'ye sırasıyla 10 ve 6 ohm bağlıdır.'],
        ['Devrede yalnızca seri ve paralel bağlantılar kalmıştır. Sol yol $2+10 = 12$, sağ yol $6+6 = 12$ olur.', r`12\parallel12 = 6\ \Omega`],
        ['A\'ya bağlı kol eklenir.', r`R_{AB} = 6+6 = 12\ \Omega`],
      ] },
      { trap: 'Δ → Y dönüşümünden sonra başlangıçtaki üç düğüm kalır, ancak üç Δ direnci **devreden çıkar** ve merkezde yeni bir düğüm oluşur. Eski kenarlardan hiçbiri devrede bırakılmamalıdır.' },
      { ask: { q: 'Bir Δ\'nın üç kenarı da 9 Ω\'dur. Eşdeğer Y\'nin her kolu kaç ohmdur?', ans: 3, unit: 'Ω', why: '$9\\times9/27 = 3$ Ω, yani bir kenarın üçte biridir.' } },
    ] },
    /* 9 */
    { title: 'Sonsuz merdiven devreler ve ızgaralar', body: [
      'Sonsuz sayıda elemandan oluşan bir devrenin direncini bulmak ilk bakışta olanaksız görünür. Oysa bu hesap, uzun ve sonlu bir devrenin hesabından daha kolaydır, çünkü sonsuz bir devreden bir bölüm çıkarıldığında geriye yine aynı sonsuz devre kalır.',
      { h: 'Sonsuz merdiven devre' },
      { fig: 'R1 R 0,0 4,0 R_1 name=""\nR2 R 4,0 4,4 R_2 name=""\nR3 R 4,0 8,0 R_1 name=""\nR4 R 8,0 8,4 R_2 name=""\nR5 R 8,0 12,0 R_1 name=""\nR6 R 12,0 12,4 R_2 name=""\nW 12,0 13,0\nW 0,4 13,4\nT 14,2 …\nP 0,0 A l\nP 0,4 B l', alt: 'Her bölümünde üst hatta seri R1 ve buna bağlı paralel R2 bulunan, sağa doğru sonsuza kadar devam eden merdiven devre' },
      { video: 'ladder' },
      { derive: [
        [r`R_{AB} = x`, 'Merdivenin tamamının bilinmeyen direnci bir simgeyle gösterilir.'],
        [r`\text{1. bölümden sonraki kısım} = x`, 'İlk $R_1$ ve $R_2$ ayrıldığında geriye aynı bölümlerden oluşan sonsuz bir merdiven kalır. Bu nedenle kalan kısmın direnci de $x$\'tir.'],
        [r`x = R_1 + \frac{R_2\,x}{R_2+x}`, 'Buna göre merdiven, $R_1$ ile buna seri bağlı $R_2\\parallel x$ direncinden oluşur.'],
        [r`x(R_2+x) = R_1(R_2+x)+R_2x`, 'İki taraf $R_2+x$ ile çarpılır.'],
        [r`x^2 - R_1x - R_1R_2 = 0`, 'Parantezler açılır. İki $R_2x$ terimi sadeleşir.'],
        [r`x = \frac{R_1+\sqrt{R_1^2+4R_1R_2}}{2}`, 'İkinci dereceden denklemin çözüm formülü uygulanır. Eşdeğer direnç pozitif olduğundan artı işareti alınır.'],
      ], title: 'Kendine benzerlikten elde edilen ikinci dereceden denklem' },
      { fig: 'R1 R 0,0 4,0 R_1 name=""\nR2 R 4,0 4,4 R_2 name=""\nRx X 8,0 8,4 name="x"\nW 4,0 8,0\nW 0,4 8,4\nP 0,0 A l\nP 0,4 B l', alt: 'Seri R1 ve ardından x kutusuna paralel bağlı R2', cap: 'Birinci bölümü ayrı gösterilen merdiven. x kutusu geri kalan kısmın tamamını gösterir; bu kısım merdivenin kendisine eşdeğerdir.' },
      '$R_1=R_2=R$ ise $x = \\frac{1+\\sqrt5}{2}R \\approx 1.618R$ olur. Bu katsayı altın orandır.',
      { explore: { title: 'Sonlu ve sonsuz merdivenin karşılaştırılması', text: 'Sonlu bir merdiven oluşturarak 10 V ile besleyiniz ve $V/I$ direncini sonsuz merdivenin direnciyle karşılaştırınız.',
        params: [{ k: 'n', label: 'Bölüm sayısı', min: 1, max: 5, step: 1, val: 2, unit: '' }, { k: 'a', label: '$R_1$', min: 1, max: 10, step: 1, val: 4, unit: 'Ω' }, { k: 'b', label: '$R_2$', min: 1, max: 20, step: 1, val: 3, unit: 'Ω' }],
        circuit: p => ladder(p.n, p.a, p.b), alt: 'Sonlu merdiven',
        read: (p, s) => [['Bu merdiven', -10 / s.dc().i('V1'), 'Ω'], ['Sonsuz merdiven', (p.a + Math.sqrt(p.a * p.a + 4 * p.a * p.b)) / 2, 'Ω']],
        note: (p, s) => { const x = (p.a + Math.sqrt(p.a * p.a + 4 * p.a * p.b)) / 2, e = 100 * (-10 / s.dc().i('V1') / x - 1); return `Fark %${e.toFixed(e < 0.1 ? 3 : 1)} kadardır. Eklenen her bölümde direnç, sonsuz merdivenin direncine her zaman üstten yaklaşır.`; } } },
      { h: 'Sonsuz kare ızgara' },
      'Bu bölümde, eşit $R$ dirençlerinden oluşan ve her yönde sonsuza kadar uzanan düzlemsel bir ızgara ele alınmaktadır. **Komşu** iki düğüm arasındaki direnç nedir?',
      { fig: gridFig, alt: 'Dirençlerden oluşan sonsuz kare ızgaranın bir bölümü. A ile B komşu düğümlerdir.', cap: 'Izgaranın küçük bir bölümü. Izgara her yönde devam eder.' },
      'Bu devre, düğümler birleştirilerek indirgenemez. Bunun yerine iki kolay problem çözülür ve sonuçları toplanır. Bu işlem geçerlidir, çünkü kullanılan bütün yasalarda (KAY, KGY, Ohm yasası) gerilimler ve akımlar yalnızca toplanır ve sabit sayılarla çarpılır. İki ayrı akım ve gerilim takımının her biri bu yasaları sağlıyorsa toplamları da sağlar. Bu yönteme 3. derste **süperpozisyon** adı verilecektir.',
      { derive: [
        [r`\text{1. problem: A'ya } I \text{ verilir}`, 'Akım ızgaraya yayılır ve sonsuz uzaklıkta devreden çıkar. A\'ya bağlı dört direnç özdeş konumda olduğundan her birinden A\'dan dışarı doğru $I/4$ geçer. A ile B arasındaki dirençten **A\'dan B\'ye** $I/4$ akar.'],
        [r`\text{2. problem: B'den } I \text{ çekilir}`, 'Akım sonsuz uzaklıktan gelir. B\'ye bağlı dört direncin her birinden B\'ye doğru $I/4$ geçer. A ile B arasındaki dirençten yine **A\'dan B\'ye** $I/4$ akar.'],
        [r`I_{AB} = \frac I4+\frac I4 = \frac I2`, 'İki problem toplanır. Sonsuz uzaklıktaki akımlar birbirini yok eder. Geriye A\'dan giren ve B\'den çıkan $I$ akımı kalır. Bu durum, A ile B arasındaki direnç ölçümünün kendisidir.'],
        [r`V_{AB} = \frac I2R`, 'Bu dirence Ohm yasası uygulanır.'],
        [r`R_{AB} = \frac{V_{AB}}{I} = \frac R2`, 'Sonuç, denklem sistemi çözülmeden elde edilmiştir.'],
      ], title: 'Akım verme yöntemi' },
      'Her düğümde $d$ adet eşit direnç birleşiyor ve bu dirençler özdeş konumda bulunuyorsa aynı adımlar $R_{AB} = 2R/d$ sonucunu verir. Sonsuz bal peteği ızgarasında $d=3$, üçgen ızgarada $d=6$\'dır.',
      { h: 'Yöntemin sonlu bir devreye uygulanması' },
      'Küpte akımın çıkabileceği sonsuz uzaklık yoktur. Bunun yerine akım, 8 köşenin her birinden eşit olarak çekilir. A\'ya $I$ verilir ve A dahil her köşeden $I/8$ çekilir. A\'ya giren net akım $\\frac78I$\'dır ve 3 ayrıta eşit olarak bölünür; her ayrıttan $\\frac{7}{24}I$ geçer. B\'de işlemin tersi yapılır ve sonuçlar toplanır. $I/8$\'lik akımlar birbirini yok eder ve AB ayrıtından $\\frac{7}{12}I$ geçer. Buna göre $R_{AB}=\\frac7{12}R$ olur. Bu sonuç, düğümlerin birleştirilmesiyle bulunan değerle aynıdır.',
      { trap: 'Akım verme yöntemi yalnızca **komşu** düğümler arasındaki direnci verir. Daha uzak düğümler tek bir dirençle birbirine bağlı değildir; bu nedenle tek bir direncin akımını bilmek yeterli olmaz.' },
      { ask: { q: '10 Ω\'luk dirençlerden oluşan sonsuz bir kare ızgaradan bir direnç çıkarılmıştır. Bu direncin bağlı olduğu iki düğüm arasındaki yeni direnç kaç ohmdur?', ans: 10, unit: 'Ω', why: 'Direnç yerindeyken iki düğüm arasında $5$ Ω ölçülür. Bu değer $10\\parallel X$\'e eşittir; burada $X$, ızgaranın geri kalanının direncidir. $\\frac1X = \\frac15-\\frac1{10} = \\frac1{10}$ olduğundan $X=10$ Ω bulunur.' } },
    ] },
  ],
  recall: [
    ['Düğüm nedir?', 'Birbirine yalnızca tellerle bağlı noktaların tümüdür. Bu noktaların gerilimleri aynıdır.'],
    ['KAY nedir ve hangi korunum yasasına dayanır?', 'Her düğümde ve her kapalı bölgede giren akım = çıkan akım. Yükün korunumuna dayanır.'],
    ['KGY nedir ve hangi korunum yasasına dayanır?', 'Bir çevredeki gerilimlerin cebirsel toplamı sıfırdır. Enerjinin korunumuna dayanır.'],
    ['$b$ kolu ve $n$ düğümü olan, bütün düğümleri birbirine bağlı bir devrede kaç bağımsız çevre vardır?', '$b-n+1$'],
    ['İki direnç hangi koşulda seridir?', 'İkisinden zorunlu olarak aynı akım geçiyorsa seridir: ortak bir düğümleri vardır ve bu düğüme başka hiçbir eleman bağlı değildir.'],
    ['İki direnç hangi koşulda paraleldir?', 'Aynı iki düğüm arasında bulunuyorlarsa paraleldir.'],
    ['Gerilim bölücü: $R_2$\'nin gerilimi', '$V_s\\,\\dfrac{R_2}{R_1+R_2}$'],
    ['Akım bölücü: $R_1$\'in akımı', '$I_s\\,\\dfrac{R_2}{R_1+R_2}$. Kesrin payında diğer direnç bulunur.'],
    ['İki ucunda aynı düğüm harfi bulunan bir direnç için ne yapılır?', 'Devreden çıkarılır. Direnç kısa devre edilmiştir ve üzerinden akım geçmez.'],
    ['Wheatstone köprüsünün denge koşulu nedir?', 'Karşılıklı kolların çarpımları eşit olmalıdır: $R_1R_4=R_2R_3$. Bu durumda ortadaki dirençten akım geçmez.'],
    ['Gerilimleri eşit olan iki düğüme hangi işlemler uygulanabilir?', 'Düğümler bir telle birleştirilebilir veya aralarındaki dirençler devreden çıkarılabilir.'],
    ['Bir simetri ekseni A ile B\'nin yerini değiştirmektedir. Bu eksen üzerindeki bir düğümün gerilimi nedir?', 'A ile B arasındaki gerilimin yarısıdır.'],
    ['12 eşit dirençten oluşan küpün direnci: ayrıt, yüz köşegeni, cisim köşegeni', '$\\frac7{12}R$, $\\frac34R$, $\\frac56R$'],
    ['Δ → Y: a ucuna bağlı kol', 'a\'ya bağlı iki kenarın çarpımı bölü üç kenarın toplamı.'],
    ['Y → Δ: a ile b arasındaki kenar', '$(R_aR_b+R_bR_c+R_cR_a)$ bölü karşıdaki $R_c$ kolu.'],
    ['Sonsuz merdivenin direnci nasıl bulunur?', 'Direnç $x$ ile gösterilir. Birinci bölümden sonra kalan kısmın direnci yine $x$\'tir. Elde edilen ikinci dereceden denklem çözülür.'],
    ['Sonsuz kare ızgarada komşu düğümler arasındaki direnç', '$R/2$. A\'ya $I$ verildiği ve B\'den $I$ çekildiği iki problemin toplanmasıyla bulunur.'],
  ],
  formulas: [
    ['KAY', r`\sum i_{in}=\sum i_{out}`, 'Her düğüm ve her kapalı bölge için geçerlidir.'],
    ['KGY', r`\sum v = 0`, 'Her çevrede, işaretler dikkate alınarak yazılır.'],
    ['Bağımsız çevreler', r`\ell=b-n+1`, 'Bütün düğümleri birbirine bağlı devre; $b$ kol sayısı, $n$ düğüm sayısı.'],
    ['Seri bağlama', r`R_{eq}=R_1+R_2+\cdots`, 'Aynı akım geçer.'],
    ['Paralel bağlama', r`\frac1{R_{eq}}=\frac1{R_1}+\frac1{R_2}+\cdots`, 'Aynı iki düğüm arasındadır. İki direnç için: çarpım bölü toplam.'],
    ['Gerilim bölücü', r`v_2=V_s\,\frac{R_2}{R_1+R_2}`, 'Orta düğümden akım çekilmez.'],
    ['Akım bölücü', r`i_1=I_s\,\frac{R_2}{R_1+R_2}`, 'Paralel bağlı iki direnç için.'],
    ['Köprü dengesi', r`R_1R_4=R_2R_3`, 'Karşılıklı kolların çarpımları eşittir. Ortadaki dirençten akım geçmez.'],
    ['Δ → Y', r`R_a=\frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}}`, 'Uca bağlı iki kenarın çarpımı bölü kenarların toplamı.'],
    ['Y → Δ', r`R_{ab}=\frac{R_aR_b+R_bR_c+R_cR_a}{R_c}`, 'Karşı uca bağlı kola bölünür.'],
    ['Küp', r`\tfrac7{12}R,\ \tfrac34R,\ \tfrac56R`, 'Ayrıt, yüz köşegeni, cisim köşegeni.'],
    ['Sonsuz merdiven', r`x=\frac{R_1+\sqrt{R_1^2+4R_1R_2}}2`, 'Önce seri $R_1$, ardından paralel $R_2$.'],
    ['Sonsuz düzgün ızgara', r`R_{AB}=\frac{2R}{d}`, 'Komşu düğümler; her düğümde $d$ adet eşit direnç.'],
  ],
  problems: [
    { level: 1, title: 'İki kaynaklı tek çevreli devre', text: 'Tek çevreli bu devrede akımı ve ardından a ile b düğümleri arasındaki gerilimi bulunuz.',
      fig: 'V1 V 0,0 0,4 30 flip\nR1 R 0,0 5,0 4 i="i"\nR2 R 5,0 5,4 5\nV2 V 5,4 5,8 6\nR3 R 5,8 0,8 3 flip\nW 0,4 0,8\nN 5,0 a r\nN 0,8 b l', alt: 'Solda 30 voltluk kaynak, üstte 4 ohm, sağ kenarda yukarıdan aşağıya 5 ohm ve artı ucu üstte olan 6 voltluk kaynak, altta 3 ohm bulunan bir çevre. a sağ üst köşe, b sol alt köşedir.',
      ask: [{ q: '$i$ akımını bulunuz.', ans: 2, unit: 'A' }, { q: '$v_{ab}$ gerilimini bulunuz.', ans: 22, unit: 'V' }],
      hints: ['Sol alt köşeden başlayarak saat yönünde ilerleyiniz ve her elemanda ilk karşılaşılan işareti yazınız.', '$v_{ab}$ için a\'dan b\'ye giden kısa yolu seçiniz.'],
      steps: [['Sol alt köşeden başlanarak saat yönünde KGY uygulanır.', r`-30+4i+5i+6+3i=0`], ['Terimler toplanır.', r`12i = 24\;\Rightarrow\; i = 2\ \text{A}`], ['a\'dan b\'ye $R_1$ ve 30 V\'luk kaynak üzerinden gidilir. $R_1$ akıma ters yönde geçildiği için terimi negatiftir.', r`v_{ab} = -4\times2+30 = 22\ \text{V}`]],
      check_note: 'Diğer yol da aynı sonucu verir: $5\\times2 + 6 + 3\\times2 = 22$ V.',
      check: ({ sim }) => { const s = sim().dc(); return [s.i('R1'), s.v('a', 'b')]; } },
    { level: 1, title: 'Eşdeğer direnç ve bir kol akımı', text: 'Kaynağın uçlarından görülen eşdeğer direnci ve 6 Ω\'luk dirençten geçen $i_x$ akımını bulunuz.',
      fig: 'V1 V 0,0 0,4 36 flip\nR1 R 0,0 5,0 5\nR2 R 5,0 5,4 6 i="i_x"\nR3 R 5,0 10,0 1\nR4 R 10,0 10,4 4\nR5 R 13,0 13,4 4\nW 10,0 13,0\nW 0,4 13,4', alt: '36 voltluk kaynağa seri bağlı 5 ohm, buna bağlı paralel 6 ohm ve ardından paralel bağlı iki adet 4 ohmluk dirence seri 1 ohm',
      ask: [{ q: 'Kaynağın uçlarından görülen eşdeğer direnci bulunuz.', ans: 7, unit: 'Ω' }, { q: '$i_x$ akımını bulunuz.', ans: 1.7143, unit: 'A' }],
      hints: ['İndirgemeye sağ taraftan, kaynağa en uzak uçtan başlayınız.', '4 Ω\'luk iki direnç aynı iki düğüm arasındadır.'],
      steps: [['$R_4$ ve $R_5$ paralel ve birbirine eşittir.', r`4\parallel4 = 2\ \Omega`], ['$R_3$ bu eşdeğer dirence seridir.', r`1+2 = 3\ \Omega`, 'V1 V 0,0 0,4 36 flip\nR1 R 0,0 5,0 5\nR2 R 5,0 5,4 6 i="i_x"\nRa R 9,0 9,4 3 name=""\nW 5,0 9,0\nW 0,4 9,4', 'Sağ taraf tek bir 3 ohmluk dirence indirgenmiştir'], ['Bu direnç $R_2$\'ye paraleldir.', r`6\parallel3 = \frac{18}{9} = 2\ \Omega`], ['Bu direnç $R_1$\'e seridir.', r`R = 5+2 = 7\ \Omega`], ['Kaynağın akımı.', r`i = \frac{36}{7} = 5.143\ \text{A}`], ['Akım 6 Ω ile 3 Ω arasında bölünür. Akım bölücü formülü uygulanır; kesrin payına diğer direnç yazılır.', r`i_x = 5.143\times\frac{3}{6+3} = 1.714\ \text{A}`]],
      check_note: '6 Ω\'luk direncin gerilimi $36\\times\\frac27 = 10.29$ V\'tur ve $10.29/6 = 1.714$ A elde edilir.',
      check: ({ sim }) => { const s = sim().dc(); return [36 / s.i('R1'), s.i('R2')]; } },
    { level: 1, title: 'Gerilim bölücü tasarımı', text: '15 V\'luk bir kaynaktan, bir sensör için 5 V elde edilecektir. Bölücünün üst direnci 20 kΩ\'dur.',
      fig: 'V1 V 0,0 0,5 15 flip\nR1 R 0,0 5,0 20k\nR2 R 5,0 5,5 R_2 name="" v="5 V" flip\nW 0,5 5,5', alt: '15 voltluk kaynağa seri bağlı 20 kiloohm ve gerilimi 5 volt olan bilinmeyen R2',
      ask: [{ q: 'Çıkışa yük bağlı değilken 5 V elde etmek için gereken $R_2$ değerini bulunuz.', ans: 10, unit: 'kΩ' }, { q: 'Direnci 10 kΩ olan sensör $R_2$\'nin uçlarına bağlanmaktadır. Yeni çıkış gerilimini bulunuz.', ans: 3, unit: 'V' }],
      hints: ['Gerilimlerin oranı, dirençlerin oranına eşittir.', 'Sensör bağlandığında alt kolun direnci $R_2\\parallel10$ kΩ olur.'],
      steps: [['Üst direncin gerilimi kalan 10 V\'tur; bu değer $R_2$\'nin geriliminin iki katıdır. Bu nedenle üst direnç de iki kat büyük olmalıdır.', r`\frac{R_2}{20\text{k}} = \frac{5}{10}\;\Rightarrow\; R_2 = 10\ \text{k}\Omega`], ['Sensör $R_2$\'ye paraleldir.', r`10\text{k}\parallel10\text{k} = 5\ \text{k}\Omega`], ['Gerilim bölücü formülü, alt kolun yeni direnciyle tekrar uygulanır.', r`v = 15\times\frac{5}{20+5} = 3\ \text{V}`]],
      check_note: 'Sensör bağlandığında çıkış gerilimi 5 V\'tan 3 V\'a düşer. Bunu önlemek için bölücü dirençleri yük direncinden çok daha küçük seçilmelidir.',
      check: ({ sim }) => { let lo = 1, hi = 1e6; const f = x => sim(`V1 V 0,0 0,5 15
R1 R 0,0 5,0 20k
R2 R 5,0 5,5 ${x}
W 0,5 5,5
GND 0,5`).dc().vd('R2'); for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (f(m) < 5) lo = m; else hi = m; } return [lo / 1e3, f(5e3)]; } },
    { level: 2, title: 'Bağlantı telindeki akım', text: 'Üç direnç yan yana çizilmiştir; iki tel dirençlerin üzerinden geçerek farklı noktaları birleştirmektedir. Uçlara 30 V\'luk bir kaynak bağlıdır.',
      fig: 'R1 R 0,0 4,0 10\nR2 R 4,0 8,0 15\nR3 R 8,0 12,0 6\nW 0,0 0,-3 8,-3 8,0\nT 4,-3.7 "w teli"\nW 4,0 4,2 12,2 12,0\nW 0,0 -2,0 -2,5\nV1 V -2,5 14,5 30 flip\nW 14,5 14,0 12,0\nN 0,0 A l show=""\nN 12,0 B r show=""', alt: 'Yan yana 10, 15 ve 6 ohmluk dirençler. Üstteki w teli, sol ucu 15 ve 6 ohmluk dirençler arasındaki noktaya bağlar. Alttaki tel, 10 ve 15 ohmluk dirençler arasındaki noktayı sağ uca bağlar. 30 voltluk kaynağın artı ucu sol uca bağlıdır.',
      ask: [{ q: 'İki uç arasındaki direnci bulunuz.', ans: 3, unit: 'Ω' }, { q: 'Üstteki w telinden geçen akımı bulunuz.', ans: 7, unit: 'A' }],
      hints: ['Devrede yalnızca iki farklı düğüm vardır.', 'Üç direncin akımlarını bulduktan sonra w telinin sağ ucuna KAY\'ı uygulayınız.'],
      steps: [['Düğümler adlandırılır. Sol uç, w teli ve $R_2$ ile $R_3$ arasındaki nokta A düğümüdür. Sağ uç, alttaki tel ve $R_1$ ile $R_2$ arasındaki nokta B düğümüdür.'], ['Her direnç A ile B arasındadır. Bu nedenle üç direnç paraleldir.', r`\frac1R = \frac1{10}+\frac1{15}+\frac16 = \frac{3+2+5}{30} = \frac13`, 'V1 V 0,0 0,4 30 flip\nR1 R 4,0 4,4 10\nR2 R 7,0 7,4 15\nR3 R 10,0 10,4 6\nW 0,0 10,0\nW 0,4 10,4\nN 4,0 A\nN 4,4 B b', 'Birbirine paralel bağlı kaynak ve üç direnç'], ['Buna göre', r`R = 3\ \Omega`], ['Her direncin gerilimi 30 V\'tur.', r`\begin{aligned}&i_{10}=3\ \text{A},\quad i_{15}=2\ \text{A},\\[5pt]&i_{6}=5\ \text{A}\end{aligned}`], ['Başlangıçtaki çizime dönülür. w teli, $R_2$ ile $R_3$ arasındaki noktaya bağlıdır. Bu nokta her iki direncin de yüksek gerilimli ucudur ve ikisini de besler. KAY\'a göre telden bu iki akımın toplamı geçer.', r`i_w = 2+5 = 7\ \text{A}`]],
      check_note: 'Kaynak $30/3 = 10$ A akım verir. Sol uçta bu akımın 3 A\'i $R_1$\'e, 7 A\'i w teline gider.',
      check: ({ sim }) => { const s = sim('V1 V -2,0 -2,5 30\nR1 R 0,0 4,0 10\nR2 R 4,0 8,0 15\nR3 R 8,0 12,0 6\nW -2,0 0,0\nA1 AM 0,-3 8,-3\nW 0,0 0,-3\nW 8,-3 8,0\nW 4,0 4,2 12,2 12,0\nW 12,2 12,5 -2,5\nGND -2,5').dc(); return [30 / -s.i('V1'), s.i('A1')]; } },
    { level: 2, title: 'Köprü devresinde sıcaklık sensörü', text: 'Bu köprüde $R_x$ bir sıcaklık sensörüdür. Voltmetre idealdir ve akım çekmez. 20 °C\'de voltmetre tam olarak sıfırı göstermektedir.',
      fig: bridge(100, 300, 120, 'x', 'M1 VM 3,4 11,4', 12), alt: '12 volta bağlı köprü: solda R1 100 ve R2 300 ohm, sağda R3 120 ohm ve Rx, orta düğümler C ile D arasında bir voltmetre',
      ask: [{ q: '20 °C\'deki $R_x$ direncini bulunuz.', ans: 360, unit: 'Ω' }, { q: 'Bu durumda kaynağın verdiği akımı bulunuz.', ans: 0.055, unit: 'A' }, { q: 'Sensör ısındığında direnci 380 Ω\'a çıkmaktadır. Bu durumda $v_C - v_D$ gerilimini bulunuz.', ans: -120, unit: 'mV' }],
      hints: ['Karşılıklı kollar $R_1$ ile $R_x$ ve $R_2$ ile $R_3$\'tür.', 'Voltmetreden akım geçmediği için iki taraf da 12 V\'a bağlı birer seri koldur.', 'Her orta düğümün gerilimi, bir gerilim bölücünün çıkış gerilimidir.'],
      steps: [['Voltmetrenin sıfırı göstermesi, köprünün dengede olduğu anlamına gelir.', r`\begin{aligned}&R_1R_x = R_2R_3\\[5pt]&\Rightarrow\ R_x = \frac{300\times120}{100} = 360\ \Omega\end{aligned}`], ['Voltmetreden akım geçmez. Kolların dirençleri 400 Ω ve 480 Ω\'dur; her ikisi de 12 V\'a bağlıdır.', r`i = \frac{12}{400}+\frac{12}{480} = 0.030+0.025 = 0.055\ \text{A}`], ['Sensörün direnci değiştiğinde sol taraf etkilenmez, dolayısıyla C\'nin gerilimi değişmez.', r`v_C = 12\times\frac{300}{400} = 9\ \text{V}`], ['D\'nin gerilimi, 120 Ω ve 380 Ω\'luk dirençlerden oluşan bölücünün çıkış gerilimidir.', r`v_D = 12\times\frac{380}{500} = 9.12\ \text{V}`], ['İki gerilimin farkı alınır.', r`v_C-v_D = -0.12\ \text{V} = -120\ \text{mV}`]],
      check_note: 'Denge durumunda $v_D = 12\\times\\frac{360}{480} = 9$ V olur; bu değer $v_C$\'ye eşittir.',
      check: ({ sim }) => { const f = x => sim(bridge(100, 300, 120, x, 'RM R 3,4 11,4 1e12'.replace('1e12', '1000000M'), 12)).dc(); let lo = 1, hi = 5000; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2, s = f(m); if (s.v('C') > s.v('D')) lo = m; else hi = m; } const a = f(lo), b = f(380); return [lo, -a.i('V1'), (b.v('C') - b.v('D')) * 1e3]; } },
    { level: 2, title: 'Tekerlek biçimli direnç devresi', text: 'Tekerlek biçimindeki bir devrede çember üzerinde altı, ispitlerde altı direnç bulunmaktadır; dirençlerin hepsi 10 Ω\'dur. Çember üzerindeki karşılıklı A ve B noktaları arasındaki direnci bulunuz.',
      fig: 'R1 R 0,5 3,0 10 nolabel\nR2 R 3,0 9,0 10 nolabel\nR3 R 9,0 12,5 10 nolabel\nR4 R 12,5 9,10 10 nolabel\nR5 R 9,10 3,10 10 nolabel\nR6 R 3,10 0,5 10 nolabel\nS1 R 0,5 6,5 10 nolabel\nS2 R 3,0 6,5 10 nolabel\nS3 R 9,0 6,5 10 nolabel\nS4 R 12,5 6,5 10 nolabel\nS5 R 9,10 6,5 10 nolabel\nS6 R 3,10 6,5 10 nolabel\nN 0,5 A l\nN 12,5 B r\nN 6,5 O t show=""\nN 3,0 p\nN 3,10 p2 b show="p"\nN 9,0 q\nN 9,10 q2 b show="q"', alt: 'Altı kenarında ve merkeze giden altı ispitinde birer direnç bulunan bir altıgen. A sol köşe, B sağ köşedir. A\'ya komşu iki köşe p, B\'ye komşu iki köşe q ile gösterilmiştir.',
      ask: [{ q: '$R_{AB}$ direncini bulunuz.', ans: 8, unit: 'Ω' }],
      hints: ['A ile B\'den geçen simetri ekseni, iki p düğümünün birbiriyle ve iki q düğümünün birbiriyle yerini değiştirir.', 'A ile B\'nin yerini değiştiren simetri ekseni, merkezden ve p ile q arasındaki her çember direncinin tam **ortasından** geçer.', 'Bir direnç ortasından iki eşit parçaya ayrılabilir. Ayrılma noktasının gerilimi de merkezinki gibi toplam gerilimin yarısıdır.'],
      steps: [
        ['AB doğrusu üzerindeki simetri ekseni A ile B\'yi yerinde bırakır. Bu nedenle iki p düğümünün gerilimleri eşittir ve bu düğümler birleştirilir. İki q düğümü de aynı şekilde birleştirilir.'],
        ['Diğer simetri ekseni A ile B\'nin yerini değiştirir. Merkez bu eksen üzerinde olduğundan gerilimi toplam gerilimin yarısıdır. p–q arasındaki iki direncin orta noktaları da bu eksen üzerindedir. Bu noktaların tümü tek bir m düğümünde birleştirilir.'],
        ['Sol yarının A ile m arasındaki direnci hesaplanır. A\'daki ispit m\'ye doğrudan bağlıdır.', r`10\ \Omega`],
        ['İkinci yol, paralel bağlı iki çember direnci üzerinden önce p\'ye ulaşır.', r`10\parallel10 = 5\ \Omega`],
        ['p ile m arasında iki ispit ve 5 Ω\'luk iki yarım çember direnci bulunur.', r`5\parallel2.5 = \frac{12.5}{7.5} = \frac53\ \Omega`, 'R1 R 0,0 8,0 10 name=""\nR2 R 0,3 4,3 5 name=""\nR3 R 4,3 8,3 5 name=""\nR4 R 4,6 8,6 2.5 name=""\nW 0,0 0,3\nW 8,0 8,6\nW 4,3 4,6\nN 0,0 A l\nN 4,3 p t\nN 8,0 m r', 'A ile m arasında doğrudan 10 ohm vardır. İkinci yol 5 ohm üzerinden p\'ye, buradan paralel bağlı 5 ve 2.5 ohm üzerinden m\'ye ulaşır.'],
        ['p\'den geçen yolun toplam direnci', r`5+\tfrac53 = \tfrac{20}{3}\ \Omega`],
        ['Bu yol, A\'yı m\'ye doğrudan bağlayan ispite paraleldir:', r`R_{Am} = \frac{10\times\frac{20}{3}}{10+\frac{20}{3}} = 4\ \Omega`],
        ['Sağ yarı, sol yarının ayna görüntüsüdür ve ona seridir.', r`R_{AB} = 2\times4 = 8\ \Omega`],
      ],
      check_note: 'İspitler olmadan yalnızca çemberin direnci $30\\parallel30 = 15$ Ω, AB doğrusu üzerindeki iki ispitin direnci ise tek başına 20 Ω\'dur. Paralel yolların sayısı arttığından sonuç bu iki değerden de küçük olmalıdır.',
      check: ({ sim }) => [sim().req('A', 'B')] },
    { level: 3, title: 'Her iki hattında direnç bulunan sonsuz merdiven', text: 'Sonsuz bir merdiven devrenin her bölümünde üst hatta 2 Ω, alt hatta 2 Ω ve basamakta 3 Ω bulunmaktadır. Merdiven 12 V\'luk bir kaynağa bağlıdır.',
      fig: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 2 name=""\nR2 R 4,0 4,4 3 name="" v="v_1" flip\nR3 R 4,4 0,4 2 name="" flip\nR4 R 4,0 8,0 2 name=""\nR5 R 8,0 8,4 3 name="" v="v_2" flip\nR6 R 8,4 4,4 2 name="" flip\nR7 R 8,0 12,0 2 name=""\nR8 R 12,0 12,4 3 name="" v="v_3" flip\nR9 R 12,4 8,4 2 name="" flip\nW 12,0 13,0\nW 12,4 13,4\nT 14,2 …', alt: '12 voltluk kaynağın beslediği sonsuz merdiven devre. Üst ve alt hattın her parçasında 2 ohm, basamaklarda 3 ohm vardır. Basamak gerilimleri v1, v2 ve v3 ile gösterilmiştir.',
      ask: [{ q: 'Kaynağın uçlarından görülen eşdeğer direnci bulunuz.', ans: 6, unit: 'Ω' }, { q: 'Üçüncü basamağın $v_3$ gerilimini bulunuz.', ans: 0.4444, unit: 'V' }, { q: 'Birinci bölümde (iki hat direncinde ve basamak direncinde) ısıya dönüşen gücün, kaynağın verdiği güce oranını bulunuz.', ans: 88.89, unit: '%' }],
      hints: ['Birinci bölümden sonra kalan kısım yine aynı merdivendir. İki hat direncinin eşdeğer dirence nasıl katıldığını belirleyiniz.', 'Önce $v_1$ gerilimini, ardından bir sonraki bölümün gerilim oranını bulunuz.', 'Birinci bölümde harcanmayan güç devrenin geri kalanına aktarılır. Geri kalan kısım, gerilimi $v_1$ olan 6 Ω\'luk bir merdivendir.'],
      steps: [
        ['Eşdeğer direnç $x$ ile gösterilir. Birinci bölümde iki hat direnci, basamak ∥ geri kalan kısım ile seridir.', r`x = 2+2+\frac{3x}{3+x}`, 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 2 name=""\nR2 R 4,0 4,4 3 name="" v="v_1" flip\nR3 R 4,4 0,4 2 name="" flip\nRx X 8,0 8,4 name="x"\nW 4,0 8,0\nW 4,4 8,4', 'Birinci bölüm ve birinci basamağa paralel bağlı x kutusu'],
        ['İki taraf $3+x$ ile çarpılır ve terimler toplanır.', r`\begin{aligned}&3x+x^2 = 12+4x+3x\\[5pt]&\Rightarrow\ x^2-4x-12 = 0\end{aligned}`],
        ['Denklem çözülür ve pozitif kök alınır.', r`x = \frac{4+\sqrt{16+48}}{2} = 6\ \Omega`],
        ['Birinci basamak, geri kalan kısma paraleldir.', r`3\parallel6 = 2\ \Omega`],
        ['Gerilim bölücü: toplam 6 Ω\'un 2 Ω\'luk kısmı.', r`v_1 = 12\times\frac{2}{4+2} = 4\ \text{V}`],
        ['Sonraki bölüm, kaynağı $v_1$ olan aynı devredir. Her bölümde gerilim 3\'e bölünür.', r`v_3 = 12\times\left(\frac13\right)^3 = 0.444\ \text{V}`],
        ['Merdivenin çektiği güç $12^2/6 = 24$ W\'tır. Birinci bölümden sonra kalan kısım, 4 V\'a bağlı 6 Ω\'luk bir merdivendir.', r`\frac{4^2}{6} = 2.667\ \text{W}`],
        ['Aradaki fark birinci bölümde harcanır.', r`\frac{24-2.667}{24} = \frac89 = 88.9\ \%`],
      ],
      check_note: 'Birinci bölümün gücü doğrudan da hesaplanabilir: kaynak akımı 2 A olduğundan hat dirençleri $2^2\\times4 = 16$ W, basamak $4^2/3 = 5.33$ W çeker. Toplam 21.33 W\'tır ve $21.33/24 = \\%88.9$ bulunur.',
      check: ({ sim }) => { let s = 'V1 V 0,0 0,4 12\nGND 0,4\n'; for (let k = 0; k < 14; k++) s += `A${k} R ${4 * k},0 ${4 * k + 4},0 2
B${k} R ${4 * k + 4},0 ${4 * k + 4},4 3
C${k} R ${4 * k + 4},4 ${4 * k},4 2
`; const d = sim(s).dc(), i = -d.i('V1'); return [12 / i, d.vd('B2'), 100 * (d.p('A0') + d.p('B0') + d.p('C0')) / (12 * i)]; } },
    { level: 3, title: 'Sekizyüzlü biçimli direnç devresi', text: 'Bir sekizyüzlünün 6 köşesi ve 12 ayrıtı vardır; her köşede 4 ayrıt birleşir. Her ayrıtta 12 Ω\'luk bir direnç bulunmaktadır. Şekilde sekizyüzlü düzleme açılmış olarak gösterilmiştir. T ile U, P ile S ve Q ile W karşılıklı köşelerdir. Karşılıklı köşeler arasında ayrıt yoktur.',
      fig: 'R1 R 7,0 0,12 12 nolabel\nR2 R 0,12 14,12 12 nolabel\nR3 R 14,12 7,0 12 nolabel\nR4 R 5,6 9,6 12 nolabel\nR5 R 9,6 7,9.5 12 nolabel\nR6 R 7,9.5 5,6 12 nolabel\nR7 R 7,0 5,6 12 nolabel\nR8 R 7,0 9,6 12 nolabel\nR9 R 0,12 5,6 12 nolabel\nR10 R 0,12 7,9.5 12 nolabel\nR11 R 14,12 7,9.5 12 nolabel\nR12 R 14,12 9,6 12 nolabel\nN 7,0 T t\nN 0,12 P l\nN 14,12 Q r\nN 5,6 W l\nN 9,6 S r\nN 7,9.5 U b', alt: 'Düzleme açılmış bir sekizyüzlü: köşeleri T, P ve Q olan büyük bir üçgen ile bunun içinde köşeleri W, S ve U olan küçük bir üçgen. T, W ve S\'ye; P, W ve U\'ya; Q, S ve U\'ya bağlıdır.',
      ask: [{ q: 'T ile karşısındaki U köşesi arasındaki direnci bulunuz.', ans: 6, unit: 'Ω' }, { q: 'Komşu iki köşe, örneğin T ile P arasındaki direnci bulunuz.', ans: 5, unit: 'Ω' }],
      hints: ['T ile U için: P, Q, S ve W köşelerinin ortak özelliğini belirleyiniz.', 'T ile P için: 6 köşeli devrede akım verme yöntemini uygulayınız. T\'ye $I$ veriniz ve her köşeden $I/6$ çekiniz.', 'Simetriden de yararlanılabilir: uçlar T ile P iken Q ile W birbirinin ayna görüntüsüdür ve T ile P\'nin yerini değiştiren simetri düzlemi ikisinden de geçer.'],
      steps: [
        ['Uçlar T ve U\'dur. Ortadaki dört köşe simetri gereği özdeştir ve T ile U\'nun yerini değiştiren simetri düzlemi üzerindedir. Bu nedenle gerilimleri eşittir ve aralarındaki dört ayrıttan akım geçmez. Bu ayrıtlar devreden çıkarılır.'],
        ['Geriye T ile orta düğüm arasında paralel dört ayrıt, orta düğüm ile U arasında da paralel dört ayrıt kalır.', r`R_{TU} = \frac{12}{4}+\frac{12}{4} = 6\ \Omega`],
        ['Uçlar T ve P\'dir; akım verme yöntemi uygulanır. **1. problem:** T\'ye $I$ verilir ve T dahil 6 köşenin her birinden $I/6$ çekilir. T\'ye giren net akım $\\frac56I$\'dır.'],
        ['T\'ye bağlı dört ayrıt özdeş konumdadır; her birinden geçen akım', r`\frac14\times\frac56I = \frac{5}{24}I\quad\text{T'den dışarı}`],
        ['**2. problem:** P\'den $I$ çekilir ve her köşeye $I/6$ verilir. Aynı şekilde P\'ye bağlı her ayrıttan P\'ye doğru $\\frac5{24}I$ geçer.'],
        ['İki problem toplanır. $I/6$\'lık akımlar her köşede birbirini yok eder. Geriye T\'den giren ve P\'den çıkan $I$ akımı kalır. TP ayrıtından geçen akım', r`\frac{5}{24}I+\frac5{24}I = \frac{5}{12}I`],
        ['Bu ayrıta Ohm yasası uygulanır.', r`R_{TP} = \frac{\frac5{12}I\times12}{I} = 5\ \Omega`],
      ],
      check_note: 'Simetri ile çözüm: Q, W ile TP ve SU ayrıtlarının orta noktaları, T ile P\'nin yerini değiştiren simetri düzlemi üzerindedir. Bu noktalar tek bir m düğümünde birleştirilir. T ile m arasında $12\\parallel12 = 6$ Ω, TP\'nin 6 Ω\'luk yarısı ve S üzerinden giden $12+(6\\parallel6) = 15$ Ω\'luk yol paraleldir. $\\frac16+\\frac16+\\frac1{15} = \\frac25$ olduğundan bu kısmın direnci 2.5 Ω\'dur. Toplam direnç bunun iki katı, yani 5 Ω\'dur.',
      check: ({ sim }) => [sim().req('T', 'U'), sim().req('T', 'P')] },
    { level: 4, title: 'İç içe üçgenlerden oluşan devre', text: '0. aşama, her kenarında 27 Ω\'luk bir direnç bulunan tek bir üçgendir. Bir sonraki aşamayı elde etmek için eldeki şeklin üç kopyası köşelerinden birleştirilerek daha büyük bir üçgen oluşturulur. Şekilde 27 dirençten oluşan 2. aşama gösterilmiştir. Bu işlem sonsuza kadar sürdürülebilir. A, B ve C her aşamada en dıştaki üç köşedir.',
      fig: gasket(2, 27).src, alt: 'Köşeleri A, B ve C olan büyük bir üçgen. Bu üçgen, köşelerinden birleşen üç orta boy üçgenden, bunların her biri de üç küçük üçgenden oluşur. Her küçük kenarda 27 ohmluk bir direnç vardır.',
      ask: [{ q: '0. aşamada iki köşe arasındaki direnci bulunuz.', ans: 18, unit: 'Ω' }, { q: '1. aşamada (üç küçük üçgen) dıştaki iki köşe arasındaki direnci bulunuz.', ans: 30, unit: 'Ω' }, { q: '3. aşamada dıştaki iki köşe arasındaki direnci bulunuz.', ans: 83.333, unit: 'Ω' }, { q: 'Direncin 1000 Ω\'u aştığı ilk aşama hangisidir?', ans: 8, unit: '' }],
      hints: ['Doğrudan üçgenlerle çalışmak yerine, her küçük üçgenin eşdeğeri olan daha basit üç uçlu devreyi belirleyiniz.', 'Üç kopyanın her birinin yerine, kolları $y$ olan bir Y koyunuz. Şeklin ortasında yeni bir Δ oluşur. Bu Δ\'nın kenarlarını bulunuz.', 'Bir aşama $y$ kollarını $y^{\\prime} = k\\,y$ kollarına dönüştürüyorsa sonraki aşama da aynı dönüşümü aynı $k$ ile yapar.'],
      steps: [
        ['0. aşama: iki köşe arasındaki kenar, seri bağlı diğer iki kenara paraleldir.', r`27\parallel54 = 18\ \Omega`],
        ['Her aşamada devrenin üç ucu ve tam simetrisi vardır. Bu nedenle devre, üç eşit $y$ kolu olan bir Y\'ye eşdeğerdir. 0. aşamada bir kol, kenarın üçte birine eşittir.', r`y_0 = \frac{27}{3} = 9\ \Omega`],
        ['İki köşe arasında iki kol bulunur. Buna göre her aşama için', r`R_{AB} = 2y`],
        ['Her biri $y$ kollu bir Y ile gösterilen üç kopya köşelerinden birleştirilir. Her kopyanın bir kolu dış köşeye, iki kolu komşu kopyalara gider.', '', 'R1 R 0,9 3,7.5 name="" show="y"\nR2 R 3,7.5 6,9 name="" show="y"\nR3 R 6,9 9,7.5 name="" show="y"\nR4 R 9,7.5 12,9 name="" show="y"\nR5 R 3,7.5 3,4.5 name="" show="y" flip\nR6 R 3,4.5 6,3 name="" show="y"\nR7 R 6,3 9,4.5 name="" show="y"\nR8 R 9,4.5 9,7.5 name="" show="y"\nR9 R 6,3 6,0 name="" show="y"\nN 0,9 A l\nN 12,9 B r\nN 6,0 C t', 'Kolları y olan üç yıldız. İçteki altı kol kapalı bir halka oluşturur; halkadan her dış köşeye bir kol gider.'],
        ['İçteki kollar bir halka oluşturur. İki yıldız merkezi arasında her zaman seri bağlı iki kol bulunur. Bu nedenle halka, kenarları $2y$ olan bir Δ\'dır.'],
        ['Bu Δ, Y\'ye dönüştürülür. Y\'nin kolları, kenarların üçte birine eşittir.', r`\frac{2y}{3}`],
        ['Her dış köşe ile merkez arasında, köşenin kendi $y$ kolu ile yeni Y\'nin bir kolu seri bağlıdır. Bu nedenle devrenin tamamı yine bir Y\'dir ve kolları', r`y' = y+\frac{2y}{3} = \frac53\,y`],
        ['Bu sonuç her aşama için geçerlidir. Her aşamada direnç $\\frac53$ katına çıkar.', r`R_n = 18\left(\frac53\right)^n`],
        ['1. aşama ve 3. aşama:', r`\begin{aligned}&R_1 = 18\times\frac53 = 30\ \Omega,\\[5pt]&R_3 = 18\times\frac{125}{27} = 83.3\ \Omega\end{aligned}`],
        ['1000 Ω\'un aşılması için $(5/3)^n > 55.6$ olmalıdır. Çarpma işlemi 3. aşamadan başlanarak sürdürülür: 138.9, 231.5, 385.8, 7. aşamada 643.0 ve 8. aşamada 1071.7 elde edilir.', r`n = 8`],
      ],
      check_note: '1. aşama ayrı olarak hesaplanabilir: kolları 9 Ω olan üç yıldız alınır. Halka, kenarları 18 Ω olan bir Δ\'dır ve kolları 6 Ω olan bir Y\'ye dönüşür. Buradan $R = 2\\times(9+6) = 30$ Ω bulunur.',
      check: ({ B }) => { const Rn = n => { const g = gasket(n, 27), w = 3 * 2 ** n; return B.Sim(g.E.map((e, i) => ({ name: 'r' + i, t: 'R', n: [g.s(e[0]), g.s(e[1])].map(q => q === `${w},0` ? '0' : q), val: 27 }))).req('0,0', '0'); }; const a = [0, 1, 2, 3, 4].map(Rn), k = a[4] / a[3]; let n = 4, x = a[4]; while (x <= 1000) { x *= k; n++; } return [a[0], a[1], a[3], n]; } },
  ],
});
})();
