/* Generated from ../s4.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
const DIV = 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 6k\nR2 R 4,0 4,4 3k\nR3 R 4,0 8,0 2k\nW 0,4 8,4\n';
const arm = (n, x) => { const m = String(x).match(/^([\d.]+)(k?)$/); return m ? `${x} name="" show="${n}  ${m[1]} ${m[2]}Ω"` : x; };
const bridge = (v, r1, r2, r3, rx, g) => `V1 V 0,0 0,8 ${v} flip
W 0,0 7.5,0
W 0,8 7.5,8
R1 R 7.5,0 5,4 ${arm('R_1', r1)} flip
R2 R 5,4 7.5,8 ${arm('R_2', r2)} flip
R3 R 7.5,0 10,4 ${arm('R_3', r3)}
Rx R 10,4 7.5,8 ${/^[\d.]+k?$/.test(rx) ? arm('R_x', rx) : rx + ' name="R_x"'}
${g}
GND 0,8`;
const kk = x => (x >= 1e6 ? +(x / 1e6).toPrecision(3) + 'M' : x >= 1000 ? +(x / 1000).toPrecision(3) + 'k' : String(x));
const f3 = x => String(+x.toPrecision(3)).replace('-', '−');
BCC.lesson({
  id: 's4',
  intro: 'Doğrusal bir devre ne kadar karmaşık olursa olsun, iki ucu arasındaki davranışı yalnızca iki sayıyla belirlenir. Bu derste bunun nedeni, bu iki sayının nasıl bulunduğu ve maksimum güç aktarımı, gerçek piller ve gerçek ölçü aletleri için nasıl kullanıldığı ele alınmaktadır.',
  goals: [
    'İki uçlu her doğrusal devrenin gerilim–akım grafiğinin neden bir doğru olduğunu açıklamak',
    '$V_{th}$, $I_{sc}$ ve $R_{th}$ değerlerini üç yöntemle bulmak ve en kısa yöntemi seçmek',
    'Thévenin ve Norton biçimlerini birbirine dönüştürmek',
    'Maksimum güç için yük direncini seçmek ve seçimin doğruluğunu türev kullanmadan kanıtlamak',
    'Seri, paralel ve ters bağlanmış gerçek pilleri içeren devreleri çözmek',
    'Hassas bir döner bobinli ölçü aletini ampermetreye, voltmetreye veya ohmmetreye dönüştürmek',
    'Bir ölçü aletinin, bağlandığı devreyi ne ölçüde değiştirdiğini hesaplamak',
  ],
  prereqs: [
    { title: 'Doğru denkleminin bulunması', body: [
      '$v$\'nin $i$\'ye göre grafiği bir doğru ise denklemi şu biçimdedir:',
      { eq: r`v = c + m\,i` },
      '- $c$, doğrunun $v$ eksenini kestiği noktadaki değerdir, çünkü bu noktada $i = 0$\'dır.\n- $m$ eğimdir ve $i$ bir birim arttığında $v$\'nin ne kadar değiştiğini gösterir.',
      'Bir doğru iki noktasıyla belirlenir. Örnek olarak $(i, v) = (1, 10)$ ve $(3, 4)$ noktalarından geçen doğru ele alınsın.',
      { derive: [
        [r`m = \frac{4-10}{3-1} = -3`, 'Eğim, dikey değişimin yatay değişime oranıdır.'],
        [r`10 = c + (-3)(1) \;\Rightarrow\; c = 13`, '$c$\'yi bulmak için noktalardan birinin koordinatları denklemde yerine yazılır.'],
        [r`0 = 13 - 3i \;\Rightarrow\; i = \tfrac{13}{3}`, 'Doğru, $i$ eksenini $v = 0$ olan noktada keser.'],
      ] },
      { ask: { q: 'Bir doğru $(i,v) = (0, 12)$ ve $(2, 8)$ noktalarından geçmektedir. Doğrunun eğimi kaçtır?', ans: -2, unit: 'V/A', why: '$(8-12)/(2-0) = -2$. Akımdaki her bir amperlik artış için gerilim 2 V azalır.' } },
    ] },
    { title: 'Türev kullanmadan en küçük değerin bulunması', body: [
      'Bu derste, pozitif $x$ değerleri için $x + \\dfrac{9}{x}$ gibi bir ifadenin en küçük değeri gerekecektir. Bu değer, bir gerçel sayının karesinin negatif olamayacağı bilgisiyle bulunur.',
      { derive: [
        [r`\left(\sqrt{x} - \frac{a}{\sqrt{x}}\right)^2 \ge 0`, 'Sol taraf bir kare olduğundan eşitsizlik her pozitif $x$ ve $a$ için doğrudur.'],
        [r`x - 2a + \frac{a^2}{x} \ge 0`, 'Kare açılır. Ortadaki terim $2\\sqrt x\\cdot\\frac{a}{\\sqrt x} = 2a$ olur.'],
        [r`x + \frac{a^2}{x} \ge 2a`, '$2a$ terimi eşitsizliğin diğer tarafına geçirilir.'],
        [r`\text{eşitlik koşulu: } \sqrt{x} = \frac{a}{\sqrt{x}} \;\Rightarrow\; x = a`, 'Karenin sıfır olması için parantezin içi sıfır olmalıdır.'],
      ], title: 'x + a²/x ifadesinin en küçük değeri' },
      'Buna göre $x + 9/x$ ifadesi 6\'dan küçük olamaz ve en küçük değeri olan 6\'yı $x = 3$ için alır. $x = 2$ için $2 + 4.5 = 6.5$, $x=4$ için $4 + 2.25 = 6.25$ bulunur. Her iki değer de daha büyüktür.',
      'Bu sonuç şöyle de ifade edilebilir: pozitif iki sayının **çarpımı sabitse**, toplamları sayılar **eşit** olduğunda en küçüktür.',
    ] },
    { title: 'Yüzde hata', body: [
      'Gerçek değer $T$, ölçülen değer $M$ ise bağıl hata şöyle tanımlanır:',
      { eq: r`\text{hata} = \frac{M-T}{T}` },
      'Yüzde hata için sonuç 100 ile çarpılır. Negatif hata, okunan değerin gerçek değerden küçük olduğunu gösterir. Örneğin 5.0 V\'luk bir düğümde 4.8 V okunuyorsa hata $-0.2/5.0 = -\\%4$ olur.',
    ] },
    { title: '2. ve 3. derslerden gerekli bilgiler', body: [
      '- **Gerilim bölücü.** $V$ gerilimine bağlı seri $R_1$, $R_2$ dirençlerinden $R_2$\'nin gerilimi $V\\dfrac{R_2}{R_1+R_2}$ olur.\n- **Paralel iki direnç.** $R_1\\parallel R_2 = \\dfrac{R_1R_2}{R_1+R_2}$. $\\parallel$ sembolü “paralel” anlamına gelir.\n- **Süperpozisyon.** Doğrusal bir devrede her gerilim ve her akım, bağımsız kaynakların tek başına oluşturduğu katkıların toplamıdır. Bir kaynağı sıfırlamak için gerilim kaynağının yerine kısa devre, akım kaynağının yerine açık devre konur.',
      'Bu ders söz konusu üç konuya dayanmaktadır. Eksik görülen konunun önce tekrar edilmesi önerilir.',
    ] },
  ],
  sections: [
    { title: 'Doğrusal devrenin iki sayıyla ifade edilmesi', body: [
      'Direnç ve kaynaklardan oluşan herhangi bir devre ele alınsın. Devrenin iki noktası seçilip a ve b olarak adlandırılsın, devrenin geri kalanı da bir kutu ile gösterilsin. a ve b uçlarına herhangi bir eleman bağlanabilir. Bu durumda kutunun uçlarındaki davranışı nasıl belirlenir?',
      { fig: 'X1 X 0,0 0,4 name=""\nT -2.8,2 "doğrusal devre"\nW 0,0 4,0\nW 0,4 4,4\nP 4,0 a t\nP 4,4 b b\nI1 I 4,0 4,4 i name="" v="v"', alt: 'Üzerinde doğrusal devre yazan, a ve b uçları olan bir kutu. a ile b arasına bir i akım kaynağı bağlıdır, uçlar arasında v gerilimi işaretlenmiştir.', cap: 'Kutuyu incelemek için a ucundan bir $i$ akımı çekilir ve a ile b arasındaki $v$ gerilimi ölçülür.' },
      'Bu devrenin bütün elemanları doğrusal olduğundan süperpozisyon uygulanabilir. $v$ geriliminin iki nedeni vardır: kutunun içindeki kaynaklar ve dışarıdan çekilen $i$ akımı. Bu iki katkı toplanır.',
      { derive: [
        [r`v = v_{\text{iç}} + v_{\text{dış}}`, 'Süperpozisyon uygulanır: önce $i=0$ iken yalnız iç kaynakların katkısı, sonra iç kaynaklar sıfırlanmışken yalnız dış akımın katkısı alınır.'],
        [r`v_{\text{iç}} = V_{th}`, 'Bu katkı $i$\'ye bağlı değildir. Uçlara hiçbir şey bağlı değilken ölçülen gerilime eşit, sabit bir sayıdır.'],
        [r`v_{\text{dış}} = -R_{th}\,i`, 'İç kaynaklar sıfırlandığında kutudaki hiçbir eleman tek başına akım oluşturmaz. Bu nedenle $v$, $i$ ile orantılıdır ve kutu tek bir $R_{th}$ direnci gibi davranır. Akım a ucundan **dışarı** çıkar. Dolayısıyla kutunun içinde b\'den a\'ya doğru akar ve a\'nın gerilimini **düşürür**. Eksi işaretinin nedeni budur.'],
        [r`v = V_{th} - R_{th}\,i`, 'İki katkı toplanır. Kutunun içinde hangi devre bulunursa bulunsun sonuç bir doğrudur.'],
      ], title: 'Gerilim–akım bağıntısının doğrusallığı' },
      'Bir doğru iki sayıyla belirlenir. Bu sayılardan $V_{th}$ **Thévenin gerilimidir** ve açık devre gerilimi olarak da adlandırılır. $R_{th}$ ise **Thévenin direncidir** ve uçlardan görülen eşdeğer direnç olarak da adlandırılır.',
      'Şimdi çok daha basit bir devre ele alınsın: bir $V_{th}$ gerilim kaynağı ve ona seri bağlı bir $R_{th}$ direnci. Bu devrenin uç gerilimi de $V_{th} - R_{th}i$\'dir. İki devrenin doğrusu aynı olduğundan uçlarda yapılan ölçümlerle birbirinden ayırt edilemezler.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nW 0,4 5,4\nP 5,0 a r\nP 5,4 b r', alt: 'Thévenin eşdeğeri: a ve b uçları arasında V th gerilim kaynağı ve ona seri bağlı R th direnci', cap: '**Thévenin teoremi:** İki uçlu her doğrusal devre, uçlarından bakıldığında bu devreye eşdeğerdir.' },
      { video: 'thevenin' },
      { explore: { title: 'Yükün çalışma noktasına etkisi', text: 'Devrede 12 V\'luk bir kaynak, üç direnç ve değeri ayarlanabilen bir $R_L$ yükü vardır. Yük değiştikçe ($i$, $v$) noktasının nasıl hareket ettiğini inceleyiniz.',
        params: [{ k: 'R', label: 'Yük $R_L$', min: 100, max: 100000, val: 4000, unit: 'Ω', log: true }],
        circuit: p => DIV + `RL R 8,0 8,4 ${kk(p.R)} name="R_L" i="i"
GND 0,4`, novolts: true, alt: '12 volta bağlı 6 k ve 3 k\'lık gerilim bölücü ve yüke giden seri 2 k',
        read: (p, s) => [['Yük gerilimi $v$', s.dc().i('RL') * p.R, 'V'], ['Yük akımı $i$', s.dc().i('RL'), 'A']],
        plot: (p, s) => { const i = s.dc().i('RL') * 1e3, v = i * p.R / 1e3; return { x: [0, 1.2], y: [0, 5], xl: 'i (mA)', yl: 'v (V)', alt: 'Sıfır akımda 4 volttan sıfır gerilimde 1 miliampere inen doğru ve üzerindeki çalışma noktası', series: [{ pts: [[0, 4], [1, 0]] }], marks: [{ x: i, y: v, label: 'çalışma noktası', side: 't' }] }; },
        note: p => p.R > 40000 ? 'Yük direnci çok büyüktür. Bu nedenle gerilim, açık devre gerilimi olan 4 V\'a yakındır.' : p.R < 400 ? 'Yük kısa devreye yakındır. Bu nedenle akım, devrenin verebileceği en büyük değer olan 1 mA\'e yakındır.' : 'Her yük için ayrı bir nokta elde edilir ve bütün noktalar aynı doğru üzerindedir: $v = 4\\text{ V} - (4\\text{ k}\\Omega)\\,i$.' } },
      { trap: 'Eşdeğerlik yalnızca **a ve b uçlarında** geçerlidir. İki devrenin iç yapısı farklıdır. Kutunun içinde kalan bir direncin akımı veya gücü Thévenin devresinden hesaplanmamalıdır.' },
      { ask: { q: 'Bir kutunun uçları arasında, hiçbir şey bağlı değilken 10 V ölçülüyor. Kutudan 2 A çekildiğinde gerilim 6 V\'a düşüyor. 3 A çekildiğinde gerilim kaç volt olur?', ans: 4, unit: 'V', why: '2 A için gerilim 4 V azaldığından $R_{th} = 2$ Ω\'dur. 3 A için azalma 6 V olur: $10 - 6 = 4$ V.' } },
    ] },
    { title: 'Eşdeğer devrenin bulunması için üç yöntem', body: [
      'Önce **yük devreden çıkarılır**. Eşdeğer devre, geriye kalan kısmı temsil eder.',
      '**Gerilim her zaman aynı yolla bulunur:** a ve b uçları açık bırakılır ve $v_{ab}$ düğüm gerilimleri yöntemi, gerilim bölücü veya süperpozisyon ile hesaplanır. Direnç için ise üç yöntem vardır.',
      { h: '1. yöntem: kaynakların sıfırlanması' },
      'Yukarıdaki çıkarımda $R_{th}$, iç kaynakları sıfırlanmış kutunun direncidir. Kutuda yalnızca bağımsız kaynaklar varsa bu kaynaklar sıfırlanır ve a ile b uçlarından bakılarak eşdeğer direnç bulunur. Gerilim kaynaklarının yerine kısa devre, akım kaynaklarının yerine açık devre konur.',
      { h: '2. yöntem: açık devre ve kısa devre' },
      { derive: [
        [r`0 = V_{th} - R_{th}\,I_{sc}`, 'a ve b uçları kısa devre edilir. Bu durumda $v = 0$\'dır ve a\'dan b\'ye geçen akıma **kısa devre akımı** $I_{sc}$ denir.'],
        [r`R_{th} = \frac{V_{th}}{I_{sc}}`, 'Bağıntıdan direnç çekilir. Bunun için $V_{th}\\neq 0$ olmalıdır.'],
      ] },
      { h: '3. yöntem: test kaynağı' },
      'Yalnızca bağımsız kaynaklar sıfırlanır. a ve b uçlarına örneğin 1 V\'luk bir test kaynağı bağlanır ve bu kaynağın a ucundan devrenin **içine** verdiği $i_t$ akımı hesaplanır. Ohm yasasına göre direnç, gerilimin akıma oranıdır:',
      { eq: r`R_{th} = \frac{v_t}{i_t}` },
      { table: [['Kutunun içeriği', '$R_{th}$ için uygun yöntem'], ['Yalnız dirençler ve bağımsız kaynaklar', '1. yöntem. 2. yöntem sağlama için uygundur.'], ['Bağımlı kaynaklar da var', '2. veya 3. yöntem'], ['Bağımlı kaynak var, bağımsız kaynak yok', 'Yalnız 3. yöntem. Bu durumda $V_{th} = 0$ ve $I_{sc}=0$ olduğundan 2. yöntem 0/0 belirsizliğini verir.']] },
      { trap: '**Bağımlı** kaynaklar sıfırlanmamalıdır. Bağımlı kaynağın değeri, devredeki başka bir gerilim veya akım tarafından belirlenir ve test sırasında da bu büyüklüğe bağlı olarak değişir.' },
      { example: 'iki kaynaklı devre, iki yöntem', text: 'a ve b uçlarındaki Thévenin eşdeğerini bulunuz.', fig2: 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 4,0 6\nR2 R 4,0 4,4 3 flip\nI1 I 7,4 7,0 2\nW 4,0 7,0\nR3 R 7,0 11,0 2\nW 0,4 11,4\nP 11,0 a r\nP 11,4 b r', alt: '6 ohma seri 24 voltluk kaynak, ardından alttaki tele bağlı 3 ohm, oku yukarı yönlü 2 amperlik kaynak ve a ucuna seri 2 ohm', steps: [
        ['**Açık devre gerilimi.** a ucuna hiçbir şey bağlı olmadığından $R_3$\'ten akım geçmez ve bu direncin gerilimi sıfırdır. Dolayısıyla $V_{th}$, ortadaki düğümün $v_1$ gerilimine eşittir. Bu düğüme KAY uygulanır (akımlar amper cinsindendir).', r`\frac{24 - v_1}{6} + 2 = \frac{v_1}{3}`],
        ['Her terim 6 ile çarpılır ve denklem çözülür.', r`\begin{aligned}&24 - v_1 + 12 = 2v_1\\[4pt] &\Rightarrow\; v_1 = 12\ \text{V} = V_{th}\end{aligned}`],
        ['**Direnç, 1. yöntem.** Kaynaklar sıfırlanır. 24 V\'luk kaynağın yerine kısa devre, 2 A\'lik kaynağın yerine açık devre konur.', r`R_{th} = 2 + (6\parallel 3) = 2 + 2 = 4\ \Omega`, 'W 0,0 0,4\nR1 R 0,0 4,0 6\nR2 R 4,0 4,4 3 flip\nR3 R 4,0 8,0 2\nW 0,4 8,4\nP 8,0 a r\nP 8,4 b r', 'Kaynakları sıfırlanmış devre: paralel 6 ohm ve 3 ohm, ardından seri 2 ohm'],
        ['**2. yöntemle sağlama.** a ucu b ucuna kısa devre edilir. Bu durumda $R_3$, ortadaki düğüm ile alttaki tel arasında kalır ve KAY denkleminde yer alır.', r`\frac{24 - v_1}{6} + 2 = \frac{v_1}{3} + \frac{v_1}{2} \;\Rightarrow\; v_1 = 6\ \text{V}`],
        ['Kısa devre akımı, $R_3$\'ten geçen akımdır.', r`I_{sc} = \frac{6}{2} = 3\ \text{A},\qquad R_{th} = \frac{12}{3} = 4\ \Omega`],
        ['Her iki yöntem de aynı sonucu verir. Devre, 4 Ω\'luk seri dirence sahip 12 V\'luk bir kaynağa eşdeğerdir.', null, 'V1 V 0,0 0,4 12 name="" flip\nR1 R 0,0 5,0 4 name=""\nW 0,4 5,4\nP 5,0 a r\nP 5,4 b r', 'Thévenin eşdeğeri: 4 ohma seri 12 voltluk kaynak'],
      ] },
      { example: 'bağımlı kaynaklı devre', text: 'Eşkenar dörtgen sembol, üst düğüme $2i_x$ akımı veren bağımlı akım kaynağını göstermektedir. $i_x$, $R_1$\'den geçen akımdır. Thévenin eşdeğerini bulunuz.', fig2: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 5,0 4 i="i_x"\nR2 R 5,0 5,4 4\nF1 F 9,4 9,0 2 sense=R1 show="2i_x"\nW 5,0 12,0\nW 0,4 12,4\nP 12,0 a r\nP 12,4 b r', alt: 'i x akımını taşıyan 4 ohma seri 12 voltluk kaynak, alttaki tele bağlı 4 ohmluk direnç ve oku yukarı yönlü 2 i x\'lik bağımlı akım kaynağı', steps: [
        ['Kontrol eden akım, a ucunun $v$ düğüm gerilimi cinsinden yazılır.', r`i_x = \frac{12-v}{4}`],
        ['**Açık devre.** a düğümüne KAY uygulanır: $R_1$ üzerinden $i_x$, bağımlı kaynaktan $2i_x$ gelir. Bu akımların toplamı $R_2$\'den geçer.', r`\begin{aligned}&i_x + 2i_x = \frac{v}{4}\\[4pt] &\Rightarrow\; 3(12 - v) = v\\[4pt] &\Rightarrow\; V_{th} = 9\ \text{V}\end{aligned}`],
        ['**Kısa devre.** Bu durumda $v = 0$ olduğundan $R_2$\'den akım geçmez ve akımın tamamı kısa devreden akar.', r`i_x = \frac{12}{4} = 3\ \text{A},\qquad I_{sc} = 3 i_x = 9\ \text{A}`],
        ['Açık devre gerilimi, kısa devre akımına bölünür.', r`R_{th} = \frac{9}{9} = 1\ \Omega`],
        ['**Test kaynağıyla sağlama.** 12 V\'luk kaynak sıfırlanır ve a ucuna 1 V uygulanır. Bu durumda $i_x$ akımı gerçekte a\'dan sola doğru akar, dolayısıyla değeri negatiftir.', r`i_x = \frac{0-1}{4} = -0.25\ \text{A}`, 'W 0,0 0,4\nR1 R 0,0 5,0 4 i="i_x"\nR2 R 5,0 5,4 4\nF1 F 9,4 9,0 2 sense=R1 show="2i_x"\nVt V 12,0 12,4 1 name="v_t"\nW 5,0 12,0\nW 0,4 12,4', 'Test devresi: 12 voltluk kaynağın yerine kısa devre konmuş, a ve b uçlarına 1 voltluk kaynak bağlanmıştır'],
        ['Test kaynağı $R_2$\'yi besler. Ayrıca bu durumda a\'dan akım çeken diğer iki kolun akımını da sağlar.', r`\begin{aligned}&i_t = \frac{1}{4} - i_x - 2i_x = 0.25 + 0.75 = 1\ \text{A}\\[4pt] &\Rightarrow\; R_{th} = \frac{1}{1} = 1\ \Omega\end{aligned}`],
        ['Bağımlı kaynak hatalı olarak sıfırlansaydı $4\\parallel4 = 2$ Ω bulunurdu. Bağımlı kaynak eşdeğer direnci değiştirmektedir.'],
      ] },
      { ask: { q: '$R_{th}$ 1. yöntemle bulunurken 5 A\'lik bağımsız akım kaynağının yerine ne konur?', options: ['Kısa devre (tel)', 'Açık devre', '5 Ω\'luk direnç'], answer: 1, why: 'Sıfırlanmış bir akım kaynağının akımı 0 A\'dir. Akım geçirmeyen bir kol açık devredir.', wrong: ['Kısa devre, 0 V\'luk bir gerilim kaynağına eşdeğerdir. Burada sıfır olması gereken büyüklük **akımdır**.', , 'İdeal akım kaynağının yerine konacak bir direnç değeri yoktur.'] } },
    ] },
    { title: 'Norton eşdeğeri', body: [
      '$v = V_{th} - R_{th}i$ bağıntısı $i$ için de çözülebilir.',
      { derive: [
        [r`i = \frac{V_{th}}{R_{th}} - \frac{v}{R_{th}}`, '$R_{th}i$ sol tarafa, $v$ sağ tarafa geçirilir ve denklem $R_{th}$\'ye bölünür.'],
        [r`i = I_N - \frac{v}{R_{th}}`, 'İlk terim sabit bir akımdır ve **Norton akımı** olarak adlandırılır. $v=0$ iken yalnızca bu terim kaldığından Norton akımı $I_{sc}$\'ye eşittir.'],
      ] },
      'Son satır, a ucu için yazılmış bir KAY denklemi olarak yorumlanabilir: düğüme sabit bir $I_N$ akımı gelir, bunun $v/R_{th}$ kadarı bir $R_{th}$ direncinden aşağı akar, geri kalanı $i$ olarak dışarı çıkar. Dolayısıyla aynı kutu, **aynı** dirence **paralel** bağlı bir akım kaynağıyla da gösterilebilir.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nW 0,4 5,4\nP 5,0 a r\nP 5,4 b r\nI1 I 11,4 11,0 I_N name="" flip\nR2 R 14,0 14,4 R_{th} name=""\nW 11,0 18,0\nW 11,4 18,4\nP 18,0 a r\nP 18,4 b r', alt: 'Solda Thévenin biçimi: R th\'ye seri bağlı gerilim kaynağı. Sağda Norton biçimi: R th\'ye paralel bağlı, oku yukarı yönlü akım kaynağı.', cap: 'Aynı doğruyu temsil eden iki devre. Aralarındaki bağıntı $V_{th} = I_N R_{th}$\'dir.' },
      { key: '**Thévenin ve Norton:** $V_{th} = v_{oc}$, $I_N = i_{sc}$\'dir. $R_{th} = v_{oc}/i_{sc}$ direnci her iki biçimde de aynıdır. Norton kaynağının oku, Thévenin biçimindeki + uca yönelir.' },
      { h: 'Kaynak dönüşümüyle devrenin sadeleştirilmesi' },
      'Çözümün herhangi bir aşamasında “dirence seri bağlı gerilim kaynağı”, “dirence paralel bağlı akım kaynağı” ile değiştirilebilir. Bu işleme **kaynak dönüşümü** denir. Bu yolla bir devre denklem yazılmadan sadeleştirilebilir. Örnek olarak dersin başındaki gerilim bölücü ele alınsın:',
      { fig: DIV + 'P 8,0 a r\nP 8,4 b r', alt: '12 voltluk kaynak, seri 6 k, alttaki tele bağlı 3 k ve a ucuna seri 2 k', cap: 'Başlangıç devresi: 6 kΩ\'a seri 12 V.' },
      { fig: 'I1 I 0,4 0,0 2m flip\nR1 R 3,0 3,4 6k flip\nR2 R 6,0 6,4 3k flip\nR3 R 6,0 10,0 2k\nW 0,0 6,0\nW 0,4 10,4\nP 10,0 a r\nP 10,4 b r', alt: '6 k ve 3 k\'ya paralel 2 miliamperlik kaynak, ardından a ucuna seri 2 k', cap: 'Sol kısmın Norton biçimi: 6 kΩ\'a paralel $12/6\\text{k} = 2$ mA. Bu durumda 6 kΩ ile 3 kΩ paraleldir ve eşdeğerleri 2 kΩ\'dur.' },
      { fig: 'V1 V 0,0 0,4 4 flip name=""\nR12 R 0,0 4,0 2k name=""\nR3 R 4,0 8,0 2k name="R_3"\nW 0,4 8,4\nP 8,0 a r\nP 8,4 b r', alt: '2 k\'ya ve 2 k\'lık R3\'e seri bağlı 4 voltluk kaynak', cap: 'Yeniden Thévenin biçimi: 2 kΩ\'a seri $2\\text{ mA}\\times 2\\text{ k}\\Omega = 4$ V. $R_3$ de eklenince 4 kΩ\'a seri 4 V elde edilir.' },
      { trap: 'İncelenen uçlar dönüşümün dışında bırakılmalıdır. Akımı veya gerilimi istenen direnç dönüştürülmemelidir, çünkü dönüşümden sonra bu dirençten geçen akım farklıdır.' },
      { trap: 'Seri direnci **olmayan** ideal bir gerilim kaynağının Norton biçimi yoktur, çünkü $V/0$ tanımsızdır. Benzer biçimde, paralel direnci olmayan ideal bir akım kaynağının da Thévenin biçimi yoktur.' },
      { ask: { q: 'Bir Thévenin eşdeğerinin gerilimi 20 V, direnci 5 kΩ\'dur. Norton akımı kaç miliamperdir?', ans: 4, unit: 'mA', why: '20 V ÷ 5 kΩ = 4 mA.' } },
    ] },
    { title: 'Maksimum güç aktarımı', body: [
      '$V_{th}$ ve $R_{th}$ değerleri belli olan bir kaynaktan en büyük gücü hangi $R_L$ yükü çeker?',
      'Önce iki uç durum incelenir. $R_L = 0$ ise akım büyüktür, ancak yükün gerilimi sıfırdır. $R_L$ çok büyükse gerilim büyüktür, ancak akım sıfıra yakındır. Her iki uç durumda da güç sıfıra gider. Dolayısıyla en büyük güç, bu iki durum arasındaki bir yük değerinde elde edilir.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name="" i="i"\nRL R 5,0 5,4 R_L name=""\nW 0,4 5,4', alt: 'R L yükünü besleyen, V th gerilimli ve R th dirençli Thévenin kaynağı' },
      { derive: [
        [r`i = \frac{V_{th}}{R_{th}+R_L}`, 'Tek çevreli devrede dirençler toplanır.'],
        [r`p = i^2R_L = \frac{V_{th}^2\,R_L}{(R_{th}+R_L)^2}`, 'Yükün çektiği güç yazılır.'],
        [r`p = \frac{V_{th}^2}{\dfrac{(R_{th}+R_L)^2}{R_L}}`, '$R_L$ paydaya taşınır ve yalnızca paydada yer alır. Bu durumda payda en küçük olduğunda $p$ en büyüktür.'],
        [r`\frac{(R_{th}+R_L)^2}{R_L} = R_L + \frac{R_{th}^2}{R_L} + 2R_{th}`, 'Kare açılır ve her terim $R_L$\'ye bölünür.'],
        [r`R_L + \frac{R_{th}^2}{R_L} \ge 2R_{th}`, '“Giriş” sayfasındaki sonuç $x = R_L$ ve $a = R_{th}$ alınarak uygulanır. Eşitlik yalnızca $R_L = R_{th}$ olduğunda sağlanır.'],
        [r`p_{\max} = \frac{V_{th}^2}{4R_{th}},\quad R_L = R_{th}`, 'Paydanın en küçük değeri $2R_{th} + 2R_{th} = 4R_{th}$ olur.'],
      ], title: 'Maksimum güç koşulunun türev kullanılmadan elde edilmesi' },
      { video: 'max-power' },
      { explore: { title: 'Yük gücünün maksimum değeri', text: 'Kaynak direncini ayarlayınız, ardından yük direncini, yük gücü en büyük değerini alana kadar değiştiriniz.',
        params: [{ k: 'r', label: 'Kaynak direnci $R_{th}$', min: 20, max: 200, step: 10, val: 100, unit: 'Ω' }, { k: 'R', label: 'Yük $R_L$', min: 5, max: 500, step: 5, val: 40, unit: 'Ω' }],
        circuit: p => `V1 V 0,0 0,4 12 name="V_{th}" flip
R1 R 0,0 5,0 ${p.r} name="R_{th}"
RL R 5,0 5,4 ${p.R} name="R_L"
W 0,4 5,4
GND 0,4`, novolts: true, alt: '12 voltluk kaynak, kaynak direnci ve yükten oluşan devre',
        read: (p, s) => { const d = s.dc(); return [['Yük gücü', d.p('RL'), 'W'], ['$R_{th}$\'de harcanan güç', d.p('R1'), 'W'], ['Verim', '%' + (100 * p.R / (p.R + p.r)).toFixed(0)]]; },
        plot: p => { const f = R => 144 * R / (R + p.r) ** 2 * 1e3; return { x: [0, 500], y: [0, Math.ceil(144e3 / (4 * p.r) * 1.15 / 50) * 50], xl: 'yük R_L (Ω)', yl: 'yük gücü (mW)', alt: 'Yük gücünün yük direncine göre grafiği. Güç bir maksimuma kadar artar, sonra yavaşça azalır.', series: [{ f }], v: [{ x: p.r, label: 'R_L = R_{th}' }], marks: [{ x: p.R, y: f(p.R), label: '' }] }; },
        note: p => { const q = 4 * p.R * p.r / (p.R + p.r) ** 2; return p.R === p.r ? 'Yük gücü maksimumdur. Yük ve kaynak direnci eşit güç çeker.' : `Yük gücü maksimum gücün %${(100 * q).toFixed(0)} kadarıdır. ${f3(p.r * p.r / p.R)} Ω'luk bir yük de aynı gücü çeker, çünkü iki yük direncinin çarpımı $R_{th}^2$'dir.`; } } },
      { h: 'Maksimum güç ve verim' },
      '$R_{th}$ ve $R_L$\'den aynı akım geçtiğinden kaynağın verdiği güç, dirençlerle orantılı olarak paylaşılır.',
      { eq: r`\eta = \frac{i^2R_L}{i^2(R_{th}+R_L)} = \frac{R_L}{R_{th}+R_L}` },
      '$R_L = R_{th}$ olduğunda bu oran yarıya eşittir: **%50**. Yüke aktarılan güç kadar güç de kaynağın iç direncinde ısıya dönüşür. Zayıf bir anten işareti için bu durum kabul edilebilir, ancak bir elektrik santrali için çok elverişsizdir. Enerji iletim hatlarında $R_L$, $R_{th}$\'den çok büyük tutulur.',
      { trap: 'Kural, **sabit bir kaynak** için $R_L = R_{th}$ seçilmesi gerektiğini belirtir. Yük sabitse ve kaynak direnci seçilebiliyorsa en uygun değer $R_{th} = 0$\'dır. Bu nedenle önce hangi direncin değiştirilebildiği belirlenmelidir.' },
      { trap: 'Değişken direnç devrenin ortasında bulunuyorsa **o direncin uçlarından görülen** Thévenin eşdeğeri bulunmalıdır. Şemada bu dirence en yakın olan direnç genellikle $R_{th}$\'ye eşit değildir.' },
      { ask: { q: 'Bir kaynağın Thévenin değerleri $V_{th} = 10$ V ve $R_{th} = 50$ Ω\'dur. Bir yükün bu kaynaktan çekebileceği en büyük güç kaçtır?', ans: 0.5, unit: 'W', why: '$10^2/(4\\times50) = 100/200 = 0.5$ W.' } },
    ] },
    { title: 'Gerçek piller', body: [
      'Gerçek bir pil, Thévenin devresiyle modellenir. Pildeki kimyasal tepkimeler her coulomb\'luk yüke sabit bir enerji kazandırır. Birim yük başına verilen bu enerjiye **elektromotor kuvvet** (EMK) denir. EMK, $E$ ile gösterilir ve volt ile ölçülür. Pilin içindeki maddelerin de bir direnci vardır. Bu dirence **iç direnç** denir ve $r$ ile gösterilir.',
      { fig: 'E BAT 0,0 0,3 E name="" flip\nR1 R 0,3 0,6 r name="" flip\nW 0,0 5,0\nW 0,6 5,6\nRL R 5,0 5,6 R name="" i="i" v="V"\nP 2.5,0 "" t\nP 2.5,6 "" b\nT 2.5,-0.9 "+"\nT 2.5,7 "−"', alt: 'EMK\'sı E olan pil ve ona seri r iç direnci, iki uçtan R yüküne bağlıdır', cap: 'Pilin yalnızca iki ucuna (içi boş daireler) erişilebilir. $r$ direnci pilin içine dağılmıştır ve devre dışı bırakılamaz.' },
      { derive: [
        [r`i = \frac{E}{R+r}`, 'Tek çevreye KGY uygulanır.'],
        [r`V = E - i\,r`, 'Pil akım verirken **uç gerilimi**, EMK\'dan iç dirençteki gerilim düşümü çıkarılarak bulunur.'],
        [r`V = E + i\,r`, 'Gerilimi daha yüksek bir kaynak, + uçtan pilin **içine** akım verirse pil şarj olur. Bu durumda $r$ üzerindeki gerilim düşümü EMK\'ya eklenir ve uç gerilimi EMK\'dan büyük olur.'],
      ] },
      'Yüksüz bir pile bağlanan voltmetre, akım sıfıra çok yakın olduğundan $E$ değerini gösterir. Yıpranmış bir pilde de EMK\'ya yakın bir değer okunabilir. İç direnç $r$\'nin büyük olduğu ancak pilden akım çekildiğinde anlaşılır. Bu nedenle piller **yük altında** test edilmelidir.',
      { plot: { x: [0, 6], y: [0, 10], xl: 'çekilen akım i (A)', yl: 'uç gerilimi V (V)', alt: '9 volttan başlayarak azalan iki doğru. Yeni pilin doğrusu yavaş, yıpranmış pilin doğrusu hızlı azalır.', series: [{ name: 'yeni, $r = 0.5$ Ω', f: i => 9 - 0.5 * i }, { name: 'yıpranmış, $r = 3$ Ω', pts: [[0, 9], [3, 0]] }] }, cap: 'Her iki pilin yüksüz gerilimi 9 V\'tur. Piller, doğrularının eğimleriyle ayırt edilir.' },
      { h: 'Pillerin birlikte bağlanması' },
      { table: [['Bağlantı', 'EMK', 'İç direnç', 'Açıklama'], ['$n$ özdeş pil seri', '$nE$', '$nr$', 'akım tek yoldan geçer, gerilimler ve dirençler toplanır'], ['pillerden biri ters bağlı', '${(n-2)E}$', '$nr$', 'ters bağlı pilin $E$\'si toplama katılmaz ve bir pilin EMK\'sını da götürür. $r$\'si devrede kalır.'], ['$m$ özdeş pil paralel', '$E$', '$r/m$', 'bütün pillerin gerilimi aynıdır, iç dirençler paraleldir']] },
      'Paralel bağlı iki **farklı** pil için + düğümüne KAY uygulanır (3. dersteki Millman teoremi):',
      { eq: r`V_{oc} = \frac{E_1/r_1 + E_2/r_2}{1/r_1 + 1/r_2},\qquad r_{eq} = r_1\parallel r_2` },
      { live: 'E1 BAT 0,0 0,3 12.6 flip\nr1 R 0,3 0,6 0.1 flip\nE2 BAT 6,0 6,3 12\nr2 R 6,3 6,6 0.2\nW 0,0 6,0\nW 0,6 6,6\nGND 0,6', novolts: true, alt: 'Paralel bağlı iki pil: 0.1 ohm iç dirençli 12.6 volt ve 0.2 ohm iç dirençli 12 volt. Piller arasında bir akım dolaşır.', cap: 'Yük bağlı değilken bile çevrede $(12.6-12)/(0.1+0.2) = 2$ A\'lik bir akım dolaşır. EMK\'sı büyük olan pil diğerini şarj eder.' },
      { trap: 'EMK\'ları farklı piller paralel bağlandığında sürekli enerji kaybı olur ve akım tehlikeli değerlere ulaşabilir. Bu akımı yalnızca çok küçük olan iç dirençler sınırlar.' },
      { ask: { q: '9 V\'luk bir pil 2 A akım verirken uç gerilimi 8 V\'tur. Pilin iç direnci kaç ohmdur?', ans: 0.5, unit: 'Ω', why: '2 A için iç dirençteki gerilim düşümü 1 V\'tur. Buradan $r = 1/2 = 0.5$ Ω bulunur.' } },
    ] },
    { title: 'Döner bobinli aletin ampermetre ve voltmetre olarak kullanılması', body: [
      'Klasik bir ölçü aletinin temel parçası, bir mıknatısın alanında asılı duran küçük bir bobindir. Bobinden geçen akım, bobini bir yayın kuvvetine karşı döndürür ve ibre, akımla orantılı bir açı kadar sapar. Bu alete **döner bobinli ölçü aleti** veya **galvanometre** denir.',
      'Alet iki sayıyla tanımlanır. Bu bölüm boyunca aynı alet kullanılacaktır:',
      '- tam ölçek akımı $I_g = 100$ µA: ibreyi ölçeğin sonuna getiren akım\n- bobin direnci $R_g = 1$ kΩ',
      'Tam ölçekte bobinin uçları arasındaki gerilim $I_gR_g = 100\\text{ µA}\\times 1\\text{ k}\\Omega = 0.1$ V\'tur. Alet tek başına en çok 100 µA\'lik akımı veya en çok 0.1 V\'luk gerilimi ölçebilir. Ölçme aralığı, eklenen tek bir dirençle genişletilir.',
      { h: 'Ampermetre: paralel şönt direnci' },
      'Daha büyük bir $I$ akımını ölçmek için bobinden yalnızca $I_g$ geçirilir, akımın geri kalanı bobine paralel bir yoldan akıtılır. Bu yoldaki dirence **şönt** direnci denir ve $R_s$ ile gösterilir.',
      { fig: 'G1 GAL 3,0 8,0 1k name="G" i="I_g"\nRs R 3,3 8,3 R_s name="" i="I − I_g"\nW 3,0 3,3\nW 8,0 8,3\nW 0,1.5 3,1.5\nW 8,1.5 11,1.5\nP 0,1.5 "I giriş" t\nP 11,1.5 "çıkış" t', alt: 'Şönt direncine paralel bağlı bir galvanometre. I akımı ikiye ayrılır: bobinden I g, şöntten I eksi I g geçer.' },
      { derive: [
        [r`I_g R_g = (I - I_g)\,R_s`, 'Bobin ve şönt paralel olduğundan gerilimleri eşittir.'],
        [r`R_s = \frac{I_g R_g}{I - I_g}`, 'Bağıntıdan şönt direnci çekilir. Bu alet için pay her zaman 0.1 V\'tur.'],
        [r`R_s = \frac{0.1\ \text{V}}{1\ \text{mA} - 0.1\ \text{mA}} = 111\ \Omega`, 'Örnek: tam ölçek değeri 1 mA.'],
      ], title: 'Şönt direncinin seçilmesi' },
      { iso: 'meter', ratio: '3/2', alt: 'Değiştirilebilir şönt dirençleri olan döner bobinli bir ölçü aleti. Bir şönt seçilerek ibrenin konumu ve ölçme aralığı incelenir.', cap: '100 µA ve 1 kΩ\'luk bobin. Şönt direncini seçiniz: yok, 1 mA, 10 mA veya 100 mA. Ölçme aralığı içinde bobinden en çok 100 µA geçer, akımın geri kalanı şöntten akar. Aralık aşıldığında ibre ölçeğin sonuna dayanır.' },
      { table: [['Ölçme aralığı', 'Şönt $R_s$', 'Ampermetrenin toplam direnci'], ['100 µA', 'yok', '1 kΩ'], ['1 mA', '0.1 V ÷ 0.9 mA = 111 Ω', '100 Ω'], ['10 mA', '0.1 V ÷ 9.9 mA = 10.1 Ω', '10 Ω'], ['100 mA', '0.1 V ÷ 99.9 mA = 1.001 Ω', '1 Ω']] },
      'Son sütun, 0.1 V\'un tam ölçek akımına bölümüdür. Ampermetre devreye seri bağlandığından ve akımı azaltmaması gerektiğinden iyi bir ampermetrenin direnci **küçüktür**. İdeal ampermetrenin direnci 0 Ω\'dur.',
      { h: 'Voltmetre: seri ön direnç' },
      'Daha büyük bir $V$ gerilimini ölçmek için bobine seri bir direnç eklenir. Böylece tam ölçekte bobin akımı $I_g$ değerinde tutulur. Bu dirence **ön direnç** denir ve $R_m$ ile gösterilir.',
      { fig: 'Rm R 0,0 5,0 R_m name="" i="I_g"\nG1 GAL 5,0 9,0 1k name="G"\nP 0,0 + t\nP 9,0 − t', alt: 'Galvanometreye seri bağlı bir ön direnç' },
      { derive: [
        [r`V = I_g\,(R_m + R_g)`, 'Tam ölçekte her iki elemandan da $I_g$ akımı geçer.'],
        [r`R_m = \frac{V}{I_g} - R_g`, 'Bağıntıdan ön direnç çekilir.'],
        [r`R_m = \frac{10\ \text{V}}{100\ \text{µA}} - 1\ \text{k}\Omega = 99\ \text{k}\Omega`, 'Örnek: tam ölçek değeri 10 V.'],
      ], title: 'Ön direncin seçilmesi' },
      'Voltmetrenin toplam direnci $V/I_g$\'dir. Buna göre ölçme aralığının her voltu için $1/I_g$ ohm direnç vardır. Bu değere **duyarlık** denir ve aletin kadranında belirtilir:',
      { eq: r`\text{duyarlık} = \frac{1}{I_g} = \frac{1}{100\ \text{µA}} = 10\ \text{k}\Omega/\text{V}` },
      '10 kΩ/V\'luk bir aletin direnci, ibrenin konumundan bağımsız olarak 1 V aralığında 10 kΩ, 10 V aralığında 100 kΩ, 100 V aralığında 1 MΩ\'dur. Çok aralıklı bir voltmetrede ön dirençler art arda seri bağlanır ve ara uçlardan biri bir anahtarla seçilir:',
      { fig: 'G1 GAL 0,0 4,0 1k name="G"\nR1 R 4,0 8,0 9k\nR2 R 8,0 12,0 90k\nR3 R 12,0 16,0 900k\nW 0,0 0,3\nW 8,0 8,3\nW 12,0 12,3\nW 16,0 16,3\nP 0,3 "−" b\nP 8,3 "1 V" b\nP 12,3 "10 V" b\nP 16,3 "100 V" b', alt: '9 k, 90 k ve 900 k\'lık seri ön dirençlere bağlı galvanometre. Ara uçlar 1 volt, 10 volt ve 100 volt aralıklarını verir.', cap: '− ucundan her ara uca kadar olan dirençler toplanır: 10 kΩ, 100 kΩ, 1 MΩ.' },
      { trap: 'Akım geçerken ampermetrenin şönt bağlantısı koparsa akımın tamamı bobinden geçer ve bobin yanar. Bu nedenle çok aralıklı bir ampermetrede anahtar, eski şöntü devreden ayırmadan **önce** yeni şöntü bağlamalıdır.' },
      { ask: { q: 'Aynı aletin (100 µA, 1 kΩ) tam ölçekte 5 V göstermesi isteniyor. Gereken ön direnç kaç kiloohmdur?', ans: 49, unit: 'kΩ', why: 'Toplam direnç 5 V ÷ 100 µA = 50 kΩ\'dur. Bundan bobinin 1 kΩ\'luk direnci çıkarılır.' } },
    ] },
    { title: 'Ölçü aletinin devreye etkisi', body: [
      'Ölçü aletinin de bir direnci vardır. Alet bağlandığında devre değişir ve ölçülen değer, **değişmiş** devreye aittir. Bu değişimin büyüklüğü Thévenin eşdeğeriyle kolayca bulunur.',
      { h: 'Voltmetre' },
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nM1 VM 8,0 8,4 R_V name=""\nW 5,0 8,0\nW 0,4 8,4\nP 5,0 a t\nP 5,4 b b', alt: 'a ve b uçları arasına direnci R V olan bir voltmetre bağlanmış Thévenin kaynağı' },
      { derive: [
        [r`V_{\text{okunan}} = V_{th}\,\frac{R_V}{R_{th}+R_V}`, 'Devre bir Thévenin kaynağıyla temsil edilir. Aletin $R_V$ direnci, $R_{th}$ ile bir gerilim bölücü oluşturur. Gerçek gerilim $V_{th}$\'dir.'],
        [r`\text{hata} = \frac{V_{\text{okunan}}-V_{th}}{V_{th}} = -\frac{R_{th}}{R_{th}+R_V}`, 'Aradaki fark gerçek değere bölünür ve ifade sadeleştirilir.'],
      ], title: 'Voltmetrenin yükleme hatası' },
      'Okunan değer **her zaman gerçek değerden küçüktür**. $R_V$, $R_{th}$\'den çok büyük olduğunda hata küçüktür. Dolayısıyla hatayı belirleyen, gerilimin büyüklüğü değil, $R_{th}$\'nin büyüklüğüdür.',
      { explore: { title: 'Gerilim bölücüde ölçüm', text: 'İki eşit direnç 10 V\'a seri bağlıdır, bu nedenle orta noktada 5 V okunması beklenir. Önce küçük ve büyük direnç değerlerini deneyiniz, sonra ölçü aletini değiştiriniz.',
        params: [{ k: 'R', label: 'Dirençlerin her biri', min: 1000, max: 1000000, val: 100000, unit: 'Ω', log: true }, { k: 'M', label: 'Voltmetre', options: [['10 kΩ/V, 10 V aralığı (100 kΩ)', 1e5], ['10 kΩ/V, 50 V aralığı (500 kΩ)', 5e5], ['dijital (10 MΩ)', 1e7]], val: 1e5 }],
        circuit: p => `V1 V 0,0 0,8 10 flip
R1 R 4,0 4,4 ${kk(p.R)}
R2 R 4,4 4,8 ${kk(p.R)} flip
M1 VM 8,4 8,8 ${p.M} show=""
W 0,0 4,0
W 4,4 8,4
W 0,8 8,8
GND 0,8
N 4,4 A`, novolts: true, alt: '10 volta bağlı iki eşit direnç ve alttaki direncin uçlarına bağlı voltmetre',
        read: (p, s) => { const v = s.dc().v('A'); return [['Okunan değer', v, 'V'], ['Bölücünün $R_{th}$ değeri', p.R / 2, 'Ω'], ['Hata', ((v - 5) / 5 * 100).toFixed(1).replace('-', '−') + ' %']]; },
        note: p => { const e = (p.R / 2) / (p.R / 2 + p.M); return e < 0.01 ? 'Hata %1\'in altındadır. Aletin devreye etkisi çok küçüktür.' : e < 0.1 ? 'Hata, iyi bir ölçekte fark edilebilir. Alet, akımın küçük bir kısmını çeker.' : 'Alet, akımın büyük bir kısmını çeker. Okunan değer büyük ölçüde aletin direncine bağlıdır.'; } } },
      { trap: 'Voltmetrenin ölçme aralığı değiştirildiğinde okunan değer de değişiyorsa yükleme hatası vardır. Yüksek aralıkta $R_V$ daha büyük olduğundan okunan değer gerçeğe daha yakındır. Hatasız yapılmış iki okumadan gerçek değer hesaplanabilir. “Kitaptan sorular” bölümünde bu türden bir soru bulunmaktadır.' },
      { h: 'Ampermetre' },
      'Ampermetre, devrenin bir teli kesilerek araya bağlanır. Kesilen iki uçtan bakıldığında devrenin geri kalanı yine bir Thévenin kaynağıdır. Alet yokken akım $V_{th}/R_{th}$, alet bağlıyken $V_{th}/(R_{th}+R_A)$ olur. Buradan bağıl hata elde edilir:',
      { eq: r`\text{hata} = -\frac{R_A}{R_{th}+R_A}` },
      'Okunan değer yine gerçek değerden küçüktür. $R_A$, $R_{th}$\'den çok **küçük** olduğunda hata küçüktür.',
      { h: 'Ampermetre ve voltmetreyle direnç ölçülmesi' },
      '$R = V/I$ değeri aranmaktadır. Aletler iki farklı biçimde bağlanabilir ve her bağlantıda okumalardan biri hatalı olur.',
      { fig: 'V1 V 0,0 0,4 name="" flip\nM1 AM 0,0 4,0\nM2 VM 4,0 4,4 flip\nR R 7,0 7,4 R name=""\nW 4,0 7,0\nW 0,4 7,4\nT 3.5,5.4 "1. bağlantı"\nV2 V 12,0 12,4 name="" flip\nM3 VM 15,0 15,4 flip\nW 12,0 15,0\nM4 AM 15,0 19,0\nR4 R 19,0 19,4 R name=""\nW 12,4 19,4\nT 15.5,5.4 "2. bağlantı"', alt: '1. bağlantı: ampermetre öndedir, voltmetre doğrudan R\'nin uçlarına bağlıdır. 2. bağlantı: voltmetre, ampermetre ile R\'nin oluşturduğu seri grubun uçlarına bağlıdır.' },
      { derive: [
        [r`\text{1:}\quad \frac{V}{I} = R\parallel R_V \;<\; R`, 'Voltmetre doğrudan $R$\'nin uçlarına bağlı olduğundan $V$ doğrudur. Ampermetreden voltmetrenin akımı da geçtiği için $I$ gereğinden büyük okunur.'],
        [r`\text{2:}\quad \frac{V}{I} = R + R_A \;>\; R`, 'Ampermetreden yalnızca $R$\'nin akımı geçer. Voltmetre ampermetredeki gerilim düşümünü de ölçtüğü için $V$ gereğinden büyük okunur.'],
        [r`\text{hatalar:}\quad -\frac{R}{R+R_V}\quad\text{ve}\quad +\frac{R_A}{R}`, 'Her sonuç $R$ ile karşılaştırılır. Birinci hata $R$ büyüdükçe artar, ikinci hata ise $R$ büyüdükçe azalır.'],
        [r`\text{yaklaşık eşitlik:}\quad R \approx \sqrt{R_A R_V}`, '$R/R_V \\approx R_A/R$ yazılır. $R_V$ büyük olduğundan $R+R_V\\approx R_V$ yaklaşımı kullanılabilir.'],
      ] },
      { key: 'Küçük $R$ için 1. bağlantı kullanılır: voltmetre doğrudan $R$\'nin uçlarındadır. Büyük $R$ için 2. bağlantı kullanılır: ampermetre doğrudan $R$\'ye seridir. Sınır değer yaklaşık $\\sqrt{R_AR_V}$\'dir.' },
      { ask: { q: 'Bir düğümden görülen Thévenin direnci $R_{th} = 20$ kΩ\'dur. Bu düğümün gerilimi 180 kΩ\'luk bir voltmetreyle ölçülüyor. Bağıl hatayı işaretiyle birlikte bulunuz.', ans: -10, unit: '%', why: '$-20/(20+180) = -0.1$. Okunan değer gerçek değerden %10 küçüktür.' } },
    ] },
    { title: 'Ohmmetre ve Wheatstone köprüsü', body: [
      'Bir direnç kendiliğinden gerilim veya akım oluşturmaz. Bu nedenle direnç ölçen bir aletin kendi pili bulunmalıdır.',
      { fig: 'E BAT 0,0 0,4 1.5 name="E" flip\nR0 R 0,0 4,0 14k name="R_0"\nG1 GAL 4,0 8,0 1k name="G" i="i"\nW 0,4 8,4\nP 8,0 "" t\nP 8,4 "" b\nX1 R 10.5,0 10.5,4 R_x name=""\nW 8,0 10.5,0\nW 8,4 10.5,4', alt: 'Seri ohmmetre: 1.5 voltluk pil, 14 k\'lık direnç ve döner bobinli alet, bilinmeyen R x direncine seri bağlıdır' },
      { derive: [
        [r`\begin{aligned}R_{\text{in}} &= R_0 + R_g = \frac{E}{I_g}\\ &= \frac{1.5\ \text{V}}{100\ \text{µA}} = 15\ \text{k}\Omega\end{aligned}`, 'Ölçüm uçları birleştirilir ($R_x = 0$) ve ibre tam ölçeğe gelene kadar $R_0$ ayarlanır. Sıfır ohm değeri ölçeğin **sağ** ucundadır.'],
        [r`\frac{i}{I_g} = \frac{E/(R_{\text{in}}+R_x)}{E/R_{\text{in}}} = \frac{R_{\text{in}}}{R_{\text{in}}+R_x}`, 'Çevreye bilinmeyen direnç eklendiğinde akım azalır. Bu oran, ibrenin tam ölçeğe göre konumunu verir.'],
        [r`R_x = R_{\text{in}} \;\Rightarrow\; \frac{i}{I_g} = \frac12`, 'Bilinmeyen direnç aletin toplam direncine eşit olduğunda ibre ölçeğin ortasındadır.'],
      ], title: 'Ohmmetrenin ölçeği' },
      { plot: { x: [0, 100], y: [0, 100], xl: 'bilinmeyen R_x (kΩ)', yl: 'ibre (tam ölçeğin %\'si)', alt: 'İbrenin konumu, sıfır ohmda yüzde 100\'den başlar ve büyük dirençlerde sıfıra doğru azalır', series: [{ f: x => 1500 / (15 + x) }], marks: [{ x: 15, y: 50, label: '15 kΩ: yarım ölçek' }, { x: 45, y: 25, label: '45 kΩ', side: 't' }] }, cap: 'Ölçek eşit aralıklı değildir. Büyük değerler sol uçta sıkışır. Bu nedenle ohmmetre, ölçeğin ortasına yakın değerlerde en doğru sonucu verir.' },
      { trap: 'Ohmmetre, enerji verilmiş bir devrede kullanılmamalıdır. Ölçüm, devredeki tek kaynağın ohmmetrenin kendi pili olduğu varsayımına dayanır. $R_x$\'e paralel diğer dirençler de sonucu bozar. Bu nedenle ölçülecek elemanın bir ucu devreden ayrılmalıdır.' },
      { h: 'Köprü: sıfır akım yöntemiyle ölçüm' },
      'Buraya kadar ele alınan yöntemlerin doğruluğu, aletin kalibrasyonuna bağlıdır. **Wheatstone köprüsü** bu bağımlılığı ortadan kaldırır. Ölçü aleti yalnızca akımın sıfır olup olmadığını belirlemek için kullanılır.',
      { fig: bridge('V', 'R_1', 'R_2', 'R_3', '" "', 'G1 GAL 5,4 10,4 name=""').replace('GND 0,8', 'P 5,4 a l\nP 10,4 b r').replace('V1 V 0,0 0,8 V flip', 'V1 V 0,0 0,8 V name="" flip').replace('R1 R 7.5,0 5,4 R_1', 'R1 R 7.5,0 5,4 " "').replace('R2 R 5,4 7.5,8 R_2', 'R2 R 5,4 7.5,8 " "').replace('R3 R 7.5,0 10,4 R_3', 'R3 R 7.5,0 10,4 " "'), alt: 'Wheatstone köprüsü: R1 ve R2 sol bölücüyü, R3 ve Rx sağ bölücüyü oluşturur. Bir galvanometre, bölücülerin orta noktaları a ve b arasına bağlıdır.' },
      { derive: [
        [r`v_a = v_b`, 'İbre sıfırı gösterene kadar $R_2$ ayarlanır. Aletten akım geçmiyorsa uçları arasındaki gerilim de sıfırdır.'],
        [r`\frac{R_2}{R_1+R_2} = \frac{R_x}{R_3+R_x}`, 'Alet akım çekmediğinden iki taraf da basit bir gerilim bölücüdür. $V$ kaynak gerilimi sadeleşir.'],
        [r`R_2R_3 + R_2R_x = R_1R_x + R_2R_x`, 'İçler dışlar çarpımı yapılır. $R_2R_x$ terimi iki tarafta da bulunduğundan sadeleşir.'],
        [r`R_x = R_3\,\frac{R_2}{R_1}`, 'Bilinmeyen direnç, bilinen üç dirençten hesaplanır. Pil gerilimi, aletin ölçeği ve aletin direnci sonuçta yer almaz.'],
      ], title: 'Denge koşulu' },
      { explore: { title: 'Köprünün dengelenmesi', text: 'Sağ alttaki bilinmeyen direnç 2.4 kΩ, diğer sabit kollar $R_1 = 1$ kΩ ve $R_3 = 2$ kΩ\'dur. İbre sıfırı gösterene kadar $R_2$\'yi ayarlayınız.',
        params: [{ k: 'R', label: 'Ayarlanabilir $R_2$', min: 400, max: 2400, step: 50, val: 700, unit: 'Ω' }],
        circuit: p => bridge(10, '1k', p.R, '2k', '2.4k', 'G1 GAL 5,4 10,4 1000 name="" show="" i="i"\nN 5,4 a l\nN 10,4 b r'), novolts: true, alt: 'Sol alt kolu ayarlanabilen ve ortasında bir galvanometre bulunan köprü',
        read: (p, s) => [['Aletin akımı $i$', Math.abs(s.dc().i('G1')) < 1e-9 ? '0' : s.dc().i('G1'), 'A'], ['$R_3R_2/R_1$', 2000 * p.R / 1000, 'Ω']],
        note: (p, s) => p.R === 1200 ? 'Köprü dengededir. $R_x = 2\\text{k}\\times1.2/1 = 2.4$ kΩ.' : p.R < 1200 ? 'a noktasının gerilimi b\'ninkinden düşüktür, bu nedenle akım b\'den a\'ya akar. $R_2$ artırılmalıdır.' : 'a noktasının gerilimi b\'ninkinden yüksektir, bu nedenle akım a\'dan b\'ye akar. $R_2$ azaltılmalıdır.' } },
      { example: 'dengeden az sapmış köprü', text: 'Isınma sonucu direnci %1 artarak 1010 Ω olan $R_x$ dışında bütün kollar 1 kΩ\'dur. Besleme gerilimi 10 V\'tur. Ölçü aleti, bu derste kullanılan 100 µA, 1 kΩ\'luk galvanometredir. İbrenin sapmasını bulunuz.', fig2: bridge(10, '1k', '1k', '1k', '1.01k', 'G1 GAL 5,4 10,4 1k name="G"\nN 5,4 a l\nN 10,4 b r').replace('GND 0,8', ''), alt: 'Üç kolu 1 k, bir kolu 1.01 k olan köprü ve ortasında 1 k\'lık galvanometre', steps: [
        ['Alet devreden çıkarılır ve b ile a arasındaki gerilim bulunur. İki taraf da birer gerilim bölücüdür.', r`V_{th} = 10\left(\frac{1010}{2010} - \frac{1000}{2000}\right) = 24.9\ \text{mV}`],
        ['Besleme kaynağı sıfırlanır. Köprünün üst ve alt köşeleri aynı düğüm olur. Bu nedenle her taraftaki iki direnç paraleldir ve bu iki paralel grup a ile b arasında seridir.', r`\begin{aligned}R_{th} &= (1000\parallel1000) + (1000\parallel1010)\\ &= 500 + 502.5 = 1002.5\ \Omega\end{aligned}`],
        ['Alet, Thévenin eşdeğer devresine yeniden bağlanır.', r`i = \frac{24.9\ \text{mV}}{1002.5 + 1000\ \Omega} = 12.4\ \text{µA}`, 'V1 V 0,0 0,4 24.9m name="" flip\nR1 R 0,0 5,0 1002.5 name=""\nG1 GAL 5,0 5,4 1k name="G"\nW 0,4 5,4', 'Köprünün Thévenin eşdeğeri: 1002.5 ohma seri 24.9 milivolt, 1 k\'lık aleti besler'],
        ['$R_x$\'teki yalnızca %1\'lik değişim, ibrenin tam ölçeğin %12\'si kadar sapmasına yol açar. Gerinim ölçerler ve elektronik teraziler bu etkiden yararlanır.'],
      ] },
      { ask: { q: 'Bir köprü $R_1 = 100$ Ω, $R_3 = 1$ kΩ ve $R_2 = 47$ Ω değerleriyle dengededir. $R_x$ kaç ohmdur?', ans: 470, unit: 'Ω', why: '$R_x = 1000\\times 47/100 = 470$ Ω.' } },
    ] },
  ],
  recall: [
    ['İki uçlu doğrusal bir devrenin $v$–$i$ grafiği neden bir doğrudur?', 'Süperpozisyona göre $v$, iç kaynaklardan gelen sabit bir terim ile çekilen akımla orantılı bir terimin toplamıdır.'],
    ['Bu doğrunun denklemi nedir?', '$v = V_{th} - R_{th}i$. Burada $i$, + uçtan dışarı akar.'],
    ['$V_{th}$ her zaman nasıl bulunur?', 'Yük devreden çıkarılır ve açık devre gerilimi hesaplanır.'],
    ['$R_{th}$ hangi üç yöntemle bulunur?', 'Bağımsız kaynaklar sıfırlanıp dirençler birleştirilir; $v_{oc}/i_{sc}$ oranı hesaplanır; veya test kaynağı bağlanıp $v_t/i_t$ oranı bulunur.'],
    ['Kutuda yalnızca bağımlı kaynak varsa hangi yöntem uygulanır?', 'Test kaynağı yöntemi uygulanır. $V_{th}$ ve $I_{sc}$\'nin her ikisi de sıfırdır.'],
    ['Thévenin ve Norton eşdeğerleri arasındaki bağıntı nedir?', '$V_{th} = I_N R_{th}$. Direnç her iki eşdeğerde de aynıdır.'],
    ['Maksimum gücü hangi yük çeker ve bu güç ne kadardır?', '$R_L = R_{th}$, $p = V_{th}^2/(4R_{th})$.'],
    ['Maksimum güçte verim kaçtır?', '%50. Kaynak direnci, yük kadar güç çeker.'],
    ['$i$ akımı veren bir pilin uç gerilimi nedir? Pil $i$ akımıyla şarj edilirken uç gerilimi nedir?', 'Akım verirken $E - ir$, şarj edilirken $E + ir$.'],
    ['Paralel bağlı $m$ özdeş pilin EMK\'sı ve iç direnci nedir?', '$E$ ve $r/m$.'],
    ['Tam ölçek akımı $I$ olan bir ampermetre için şönt direnci nedir?', '$R_s = I_gR_g/(I - I_g)$. Bobine paralel bağlanır.'],
    ['Tam ölçek gerilimi $V$ olan bir voltmetre için ön direnç nedir?', '$R_m = V/I_g - R_g$. Bobine seri bağlanır.'],
    ['20 kΩ/V duyarlık ne anlama gelir?', 'Voltmetrenin direnci, ölçme aralığının her voltu için 20 kΩ\'dur. Tam ölçek akımı 1/(20 kΩ/V) = 50 µA\'dir.'],
    ['Voltmetrenin yükleme hatası nedir?', '$-R_{th}/(R_{th}+R_V)$. Okunan değer her zaman gerçek değerden küçüktür.'],
    ['Voltmetre doğrudan $R$\'nin uçlarına bağlı, ampermetre bu grubun dışındayken $V/I$ gerçek değerden küçük mü, büyük mü çıkar?', 'Küçük çıkar, çünkü $R\\parallel R_V$\'ye eşittir. Bu bağlantı küçük $R$ değerleri için uygundur.'],
    ['Köprüde neden yüksek doğruluklu bir ölçü aletine gerek yoktur?', 'Ölçüm sıfır akımda yapılır. $R_x = R_3R_2/R_1$ bağıntısında besleme gerilimi ve aletin özellikleri yer almaz.'],
  ],
  formulas: [
    ['Uçlardaki gerilim–akım doğrusu', r`v = V_{th} - R_{th}\,i`, 'İki uçlu her doğrusal devre için geçerlidir, $i$ + uçtan dışarı akar.'],
    ['Thévenin direnci', r`R_{th} = \frac{v_{oc}}{i_{sc}} = \frac{v_t}{i_t}`, 'Birinci biçim için $v_{oc}\\ne0$ olmalıdır. İkinci biçimde bağımsız kaynaklar sıfırlanır.'],
    ['Norton', r`I_N = i_{sc} = \frac{V_{th}}{R_{th}}`, '$R_{th}$\'ye paralel bağlı akım kaynağı.'],
    ['Maksimum güç', r`R_L = R_{th},\quad p_{\max} = \frac{V_{th}^2}{4R_{th}}`, 'Kaynak sabit, yük değişkendir.'],
    ['Verim', r`\eta = \frac{R_L}{R_L+R_{th}}`, 'Kaynak, ideal gerilim kaynağı ve $R_{th}$ ile modellenir.'],
    ['Pil', r`V = E \mp i\,r`, 'Pil akım verirken eksi, şarj edilirken artı işareti kullanılır.'],
    ['Şönt direnci', r`R_s = \frac{I_gR_g}{I-I_g}`, 'Tam ölçek akımı $I$ olan ampermetre.'],
    ['Ön direnç', r`R_m = \frac{V}{I_g} - R_g`, 'Tam ölçek gerilimi $V$ olan voltmetre.'],
    ['Voltmetrenin yükleme etkisi', r`\frac{V_{\text{okunan}}}{V_{\text{gerçek}}} = \frac{R_V}{R_V+R_{th}}`, '$R_{th}$, ölçüm yapılan iki noktadan görülen dirençtir.'],
    ['Ampermetrenin yükleme etkisi', r`\frac{I_{\text{okunan}}}{I_{\text{gerçek}}} = \frac{R_{th}}{R_{th}+R_A}`, '$R_{th}$, telin kesildiği yerden görülen dirençtir.'],
    ['Seri ohmmetre', r`\frac{i}{I_g} = \frac{R_{\text{in}}}{R_{\text{in}}+R_x}`, '$R_x=0$ için tam ölçek ayarı yapıldıktan sonra geçerlidir.'],
    ['Köprü dengesi', r`R_x = R_3\,\frac{R_2}{R_1}`, 'Ölçü aletinin akımı sıfırdır.'],
  ],
  problems: [
    { level: 1, title: 'İki ölçümden Thévenin eşdeğerinin bulunması', text: 'Kapalı bir kutuda yalnızca piller ve dirençler bulunmaktadır. Kutunun uç gerilimi 4 Ω\'luk yükle 8 V, 10 Ω\'luk yükle 10 V\'tur.',
      fig: 'X1 X 0,0 0,4 name=""\nT -1.6,2 "kutu"\nW 0,0 5,0\nW 0,4 5,4\nRL R 5,0 5,4 R_L name="" i="i" v="v"', alt: 'İki ucuna R L yük direnci bağlı bir kutu',
      ask: [{ q: '$V_{th}$ kaç volttur?', ans: 12, unit: 'V' }, { q: '$R_{th}$ kaç ohmdur?', ans: 2, unit: 'Ω' }, { q: 'Uçlar kısa devre edilirse kaç amperlik akım geçer?', ans: 6, unit: 'A' }],
      hints: ['Yüke Ohm yasasını uygulayarak her ölçümü bir $(i, v)$ noktasına dönüştürünüz.', 'İki nokta da $v = V_{th} - R_{th}i$ doğrusu üzerindedir.'],
      steps: [['Her durumdaki akım, yüke Ohm yasası uygulanarak bulunur.', r`i_1 = \frac{8}{4} = 2\ \text{A},\qquad i_2 = \frac{10}{10} = 1\ \text{A}`], ['Akım 1 A\'den 2 A\'e çıktığında gerilim 2 V azalır. Amper başına gerilim azalması, direnci verir.', r`R_{th} = \frac{10-8}{2-1} = 2\ \Omega`], ['1 A noktasından sıfır akıma karşılık gelen gerilim hesaplanır.', r`V_{th} = 10 + 2\times 1 = 12\ \text{V}`], ['Kısa devrede $v=0$\'dır.', r`I_{sc} = \frac{12}{2} = 6\ \text{A}`]],
      check_note: 'İlk ölçümle sağlama: $12\\times\\frac{4}{4+2} = 8$ V.',
      check: () => { /* least-squares free: solve conductance form 1/v against 1/R */ const G1 = 1 / 4, G2 = 1 / 10; /* 1/v = 1/V + (r/V) G */ const m = (1 / 8 - 1 / 10) / (G1 - G2), c = 1 / 8 - m * G1; return [1 / c, m / c, 1 / m]; } },
    { level: 1, title: 'Aynı bobinle ampermetre ve voltmetre', text: 'Döner bobinli bir ölçü aletinin tam ölçek akımı 50 µA, bobin direnci 2 kΩ\'dur.',
      ask: [{ q: 'Bu aletin 5 mA aralıklı bir ampermetre olması için gereken şönt direnci kaç ohmdur?', ans: 20.2, unit: 'Ω' }, { q: 'Bu aletin 20 V aralıklı bir voltmetre olması için gereken ön direnç kaç kiloohmdur?', ans: 398, unit: 'kΩ' }, { q: 'Voltmetre olarak kullanıldığında aletin duyarlığı kaçtır?', ans: 20, unit: 'kΩ/V' }],
      hints: ['Önce tam ölçekte bobinin gerilimini bulunuz.', 'Şöntün gerilimi bobininkine eşittir, şöntten akımın geri kalanı geçer. Ön direncin akımı bobininkine eşittir, ön dirençte gerilimin geri kalanı düşer.'],
      steps: [['Tam ölçekteki bobin gerilimi hesaplanır.', r`I_gR_g = 50\ \text{µA}\times 2\ \text{k}\Omega = 0.1\ \text{V}`], ['Şöntün gerilimi de 0.1 V\'tur ve şöntten, bobinden geçmeyen akım geçer.', r`R_s = \frac{0.1\ \text{V}}{5\ \text{mA} - 0.05\ \text{mA}} = 20.2\ \Omega`], ['Voltmetrenin toplam direnci, 20 V\'ta akımı 50 µA ile sınırlamalıdır. Bu değerden bobin direnci çıkarılır.', r`R_m = \frac{20\ \text{V}}{50\ \text{µA}} - 2\ \text{k}\Omega = 400 - 2 = 398\ \text{k}\Omega`], ['Duyarlık, tam ölçek akımının çarpmaya göre tersidir.', r`\frac{1}{50\ \text{µA}} = 20\ \text{k}\Omega/\text{V}`]],
      check_note: '20 V aralığında aletin direnci $20\\times20 = 400$ kΩ\'dur. Bu değer, yukarıda bulunan toplam dirençle uyumludur.',
      check: ({ sim }) => { const f = (g, a, b) => { for (let k = 0; k < 200; k++) { const m = (a + b) / 2; g(m) > 5e-5 ? b = m : a = m; } return a; };
        const Rs = f(x => sim(`I1 I 0,4 0,0 5m
G1 R 3,0 3,4 2k
R1 R 6,0 6,4 ${x}
W 0,0 6,0
W 0,4 6,4
GND 0,4`).dc().i('G1'), 1, 1e4);
        const g = f(x => -sim(`V1 V 0,0 0,4 20
R1 R 0,0 4,0 ${1 / x}
G1 R 4,0 4,4 2k
W 0,4 4,4
GND 0,4`).dc().i('V1'), 1e-9, 1e-3); return [Rs, 1 / g / 1e3, 1 / 50e-6 / 1e3]; } },
    { level: 1, title: 'Yük altındaki pil', text: 'Çektiği akım ihmal edilebilen bir voltmetre, bir pilin uçlarında 9.0 V gösteriyor. Pile 4 Ω\'luk bir direnç bağlandığında okunan değer 8.0 V\'a düşüyor.',
      fig: 'E BAT 0,0 0,3 9 name="E" flip\nr R 0,3 0,6 r name="" flip\nW 0,0 5,0\nW 0,6 5,6\nR1 R 5,0 5,6 4 name="" i="i"', alt: 'İç direnci r olan 9 voltluk pil, 4 ohmluk bir direnci besler',
      ask: [{ q: 'İç direnç kaç ohmdur?', ans: 0.5, unit: 'Ω' }, { q: 'Pilin iç direncinde ısıya dönüşen güç kaç watttır?', ans: 2, unit: 'W' }, { q: 'Bir direncin bu pilden çekebileceği en büyük güç kaç watttır?', ans: 40.5, unit: 'W' }],
      hints: ['Akım sıfırken uç gerilimi EMK\'ya eşittir.', 'Pil, Thévenin kaynağı olarak modellenir.'],
      steps: [['Yüksüz durumda okunan değer EMK\'dır: $E = 9$ V.'], ['Akım, yükten hesaplanır.', r`i = \frac{8}{4} = 2\ \text{A}`], ['Aradaki 1 V\'luk fark iç dirençte düşer.', r`r = \frac{9-8}{2} = 0.5\ \Omega`], ['Pilin içinde ısıya dönüşen güç:', r`p = i^2r = 2^2\times0.5 = 2\ \text{W}`], ['Maksimum güç için $R = r$ olmalıdır.', r`p_{\max} = \frac{E^2}{4r} = \frac{81}{2} = 40.5\ \text{W}`]],
      check_note: 'Güç dengesi: kimyasal enerjiden $9\\times2 = 18$ W sağlanır, direnç 16 W çeker, 2 W pilin iç direncinde harcanır.',
      check: ({ sim }) => { let a = 0.01, b = 5; const F = (x, R) => sim(`V1 V 0,0 0,4 9
R1 R 0,0 4,0 ${x}
R2 R 4,0 4,4 ${R}
W 0,4 4,4
GND 0,4`).dc(); for (let k = 0; k < 60; k++) { const m = (a + b) / 2; F(m, 4).p('R2') / F(m, 4).i('R2') > 8 ? a = m : b = m; } let best = 0; for (let R = 0.05; R < 5; R += 0.05) best = Math.max(best, F(a, R).p('R2')); return [a, F(a, 4).p('R1'), best]; } },
    { level: 2, title: 'Maksimum güç için yük direncinin seçilmesi', text: 'a ile b arasındaki $R_L$ direncini, çektiği güç en büyük olacak biçimde seçiniz.',
      fig: 'V1 V 0,0 0,4 20 flip\nR1 R 0,0 4,0 4\nR2 R 4,0 4,4 12 flip\nI1 I 7,4 7,0 1\nW 4,0 7,0\nR3 R 7,0 11,0 2\nRL R 11,0 11,4 R_L name=""\nW 0,4 11,4\nN 11,0 a\nN 11,4 b b', alt: '4 ohma seri 20 voltluk kaynak, alttaki tele bağlı 12 ohm, oku yukarı yönlü 1 amperlik kaynak, seri 2 ohm ve a ile b arasında R L yükü',
      ask: [{ q: '$R_L$\'nin uçlarından görülen $V_{th}$ kaç volttur?', ans: 18, unit: 'V' }, { q: '$R_L$ kaç ohm olmalıdır?', ans: 5, unit: 'Ω' }, { q: 'Bu durumda yükün çektiği güç kaç watttır?', ans: 16.2, unit: 'W' }],
      hints: ['$R_L$\'yi devreden çıkarınız. Bu durumda 2 Ω\'luk dirençten kaç amper geçer?', '$R_{th}$ için 20 V\'luk kaynağın yerine kısa devre, 1 A\'lik kaynağın yerine açık devre koyunuz.'],
      steps: [['$R_L$ devreden çıkarılır. 2 Ω\'luk dirençten akım geçmediğinden $V_{th}$, ortadaki düğümün $v$ gerilimine eşittir. Bu düğüme KAY uygulanır:', r`\frac{20-v}{4} + 1 = \frac{v}{12}`], ['Denklem 12 ile çarpılır ve çözülür.', r`60 - 3v + 12 = v \;\Rightarrow\; v = 18\ \text{V}`], ['Her iki kaynak da sıfırlanır ve a ile b uçlarından görülen direnç bulunur.', r`R_{th} = 2 + (4\parallel12) = 2 + 3 = 5\ \Omega`, 'W 0,0 0,4\nR1 R 0,0 4,0 4\nR2 R 4,0 4,4 12\nR3 R 4,0 8,0 2\nW 0,4 8,4\nP 8,0 a r\nP 8,4 b r', 'Kaynakları sıfırlanmış devre: paralel 4 ohm ve 12 ohm, ardından seri 2 ohm'], ['Yük direnci Thévenin direncine eşit seçilir ve maksimum güç formülü uygulanır.', r`R_L = 5\ \Omega,\qquad p = \frac{18^2}{4\times5} = 16.2\ \text{W}`]],
      check_note: '$R_L = 5$ Ω iken yük gerilimi 18 V\'un yarısıdır: $9^2/5 = 16.2$ W.',
      check: ({ sim }) => { const P = R => sim({ RL: R }).dc().p('RL'); const t = sim({ RL: 1e12 }).dc().v('a', 'b'); let R0 = 0, b = 0; for (let R = 1; R < 20; R += 0.01) { const q = P(R); if (q > b) { b = q; R0 = R; } } return [t, R0, b]; } },
    { level: 2, title: 'EMK\'ları farklı iki pilin paralel bağlanması', text: '1. pilin EMK\'sı 12.6 V, iç direnci 0.1 Ω\'dur. 2. pilin EMK\'sı 12.0 V, iç direnci 0.2 Ω\'dur. Pillerin + uçları birbirine, − uçları birbirine bağlanmıştır ve bu uçlara bir yük bağlanabilmektedir.',
      fig: 'E1 BAT 0,0 0,3 12.6 flip\nr1 R 0,3 0,6 0.1 flip\nE2 BAT 5,0 5,3 12\nr2 R 5,3 5,6 0.2\nW 0,0 10,0\nW 0,6 10,6\nRL R 10,0 10,6 R_L name=""', alt: 'Paralel bağlı 1. pil, 2. pil ve R L yük direnci',
      ask: [{ q: 'Yük bağlı değilken piller arasında dolaşan akım kaç amperdir?', ans: 2, unit: 'A' }, { q: 'Bu durumda uç gerilimi kaç volttur?', ans: 12.4, unit: 'V' }, { q: '2. pilin ne şarj ne de deşarj olduğu yük direncini bulunuz.', ans: 2, unit: 'Ω' }],
      hints: ['Yük bağlı değilken, zıt yönlü iki EMK\'nın bulunduğu tek bir çevre vardır.', '2. pilden akım geçmemesi için uç gerilimi bu pilin EMK\'sına eşit olmalıdır.'],
      steps: [['Devre tek çevrelidir. EMK\'lar zıt yönlüdür, dirençler toplanır.', r`i = \frac{12.6 - 12.0}{0.1+0.2} = 2\ \text{A}`], ['Bu 2 A\'lik akımı 1. pil verir.', r`V = 12.6 - 2\times0.1 = 12.4\ \text{V}`], ['Sağlama, şarj olan 2. pil üzerinden yapılır.', r`V = 12.0 + 2\times0.2 = 12.4\ \text{V}`], ['Uç gerilimi tam 12.0 V olduğunda 2. pilden akım geçmez. Bu durumda akımın tamamını 1. pil verir.', r`i_1 = \frac{12.6-12.0}{0.1} = 6\ \text{A}`], ['Bu akımın tamamı yükten geçer.', r`R_L = \frac{12.0}{6} = 2\ \Omega`]],
      check_note: 'Yük direnci bu değerden büyükse uç gerilimi 12 V\'un üstündedir ve 2. pil şarj olur. Yük direnci daha küçükse 2. pil de yüke akım verir.',
      check: ({ sim }) => { const o = sim({ RL: 1e12 }).dc(); let a = 0.1, b = 100; for (let k = 0; k < 80; k++) { const m = Math.sqrt(a * b); sim({ RL: m }).dc().i('E2') > 0 ? b = m : a = m; } return [Math.abs(o.i('E2')), 12 + 0.2 * o.i('E2'), a]; } },
    { level: 2, title: 'Ampermetre–voltmetre yönteminde ölçme hatası', text: 'Bilinmeyen bir $R$ direncini ölçmek için direnci 2 Ω olan bir ampermetre ve direnci 10 kΩ olan bir voltmetre kullanılıyor. Voltmetre doğrudan $R$\'nin uçlarına bağlıdır. Aletler 4.80 V ve 50.0 mA göstermektedir.',
      fig: 'V1 V 0,0 0,4 name="" flip\nM1 AM 0,0 4,0\nM2 VM 4,0 4,4 flip\nR R 8,0 8,4 R name=""\nW 4,0 8,0\nW 0,4 8,4', alt: 'Kaynak, seri bağlı ampermetre ve ardından paralel bağlı voltmetre ile bilinmeyen direnç',
      ask: [{ q: '$V/I$ oranı kaç ohm verir?', ans: 96, unit: 'Ω' }, { q: '$R$\'nin gerçek değeri kaç ohmdur?', ans: 96.93, unit: 'Ω', tol: 0.003 }, { q: 'Voltmetre, ampermetre ile $R$\'nin oluşturduğu seri grubun uçlarına bağlanıyor. Bu durumda $V/I$ oranı kaç ohm verir?', ans: 98.93, unit: 'Ω', tol: 0.003 }, { q: 'Bu direnç için hangi bağlantı daha uygundur?', options: ['birinci bağlantı', 'ikinci bağlantı'], answer: 0 }],
      hints: ['Ampermetrede okunan değer iki akımın toplamıdır.', 'İkinci bağlantıda voltmetre, ampermetredeki gerilim düşümünü de ölçer.'],
      steps: [['Düzeltme yapılmadan bulunan sonuç:', r`\frac{4.80}{0.0500} = 96.0\ \Omega`], ['50 mA\'in bir kısmı voltmetreden geçmektedir.', r`I_V = \frac{4.80\ \text{V}}{10\ \text{k}\Omega} = 0.48\ \text{mA}`], ['$R$\'den yalnızca akımın geri kalanı geçer.', r`R = \frac{4.80}{50.0 - 0.48\ \text{mA}} = 96.93\ \Omega`], ['İkinci bağlantıda ampermetreden yalnızca $R$\'nin akımı geçer. Ancak ampermetrenin 2 Ω\'luk direncindeki gerilim düşümü de ölçülen gerilime katılır.', r`\frac{V}{I} = R + R_A = 98.93\ \Omega`], ['Hatalar karşılaştırılır. Birinci bağlantının sonucu gerçek değere daha yakındır.', r`\frac{96.0-96.93}{96.93} = -\%1.0,\qquad \frac{2}{96.93} = +2.1\,\%`]],
      check_note: 'Sınır değer $\\sqrt{2\\times10\\,000} = 141$ Ω\'dur. Ölçülen direnç bu değerden küçük olduğundan voltmetre doğrudan direncin uçlarına bağlanmalıdır.',
      check: ({ sim }) => { let a = 50, b = 200; for (let k = 0; k < 60; k++) { const m = (a + b) / 2; 1 / sim(`R1 R 0,0 0,4 ${m}
R2 R 4,0 4,4 10k
W 0,0 4,0
W 0,4 4,4
GND 0,4
N 0,0 A`).req('A') > 0.05 / 4.8 ? a = m : b = m; } const s2 = sim(`R1 R 0,0 4,0 2
R2 R 4,0 4,4 ${a}
W 0,4 4,4
GND 0,4
N 0,0 A`).req('A'); return [4.8 / 0.05, a, s2, Math.abs(96 - a) < Math.abs(s2 - a) ? 0 : 1]; } },
    { level: 3, title: '24 pilin seri–paralel bağlanması', text: 'EMK\'sı 1.5 V, iç direnci 0.5 Ω olan 24 özdeş pil verilmiştir. $n$ pil seri bağlanarak bir dizi oluşturulmakta, ardından 24 pilin tamamı kullanılarak böyle $m$ dizi paralel bağlanmaktadır. Oluşan batarya 3 Ω\'luk bir yükü beslemektedir. Şekilde $n=3$, $m=2$ durumu gösterilmiştir.',
      fig: 'a1 BAT 0,0 0,2 name=""\na2 BAT 0,2 0,4 name=""\na3 BAT 0,4 0,6 name=""\nb1 BAT 4,0 4,2 name=""\nb2 BAT 4,2 4,4 name=""\nb3 BAT 4,4 4,6 name=""\nW 0,0 8,0\nW 0,6 8,6\nRL R 8,0 8,6 3 name=""', alt: 'Her birinde üç pil bulunan iki paralel dizi, 3 ohmluk bir yükü besler',
      ask: [{ q: 'Yük akımının en büyük olması için her dizide kaç pil bulunmalıdır?', ans: 12, unit: '' }, { q: 'Bu akım kaç amperdir?', ans: 3, unit: 'A' }, { q: '24 pilin tamamı tek dizide seri bağlansaydı akım kaç amper olurdu?', ans: 2.4, unit: 'A' }],
      hints: ['Bataryanın toplam EMK\'sını ve iç direncini $n$ ve $m$ cinsinden yazınız.', 'Akım formülünün payını ve paydasını $m$ ile çarpınız ve $nm = 24$ eşitliğini kullanınız.', '$mR$ ile $nr$\'nin çarpımı bağlantı düzenine bağlı değildir. Çarpımı sabit olan iki sayının toplamı ne zaman en küçüktür?'],
      steps: [['Bir dizinin EMK\'sı $nE$, direnci $nr$\'dir. Paralel $m$ dizi için EMK $nE$ olarak kalır, direnç $nr/m$ değerine düşer.', r`I = \frac{nE}{R + \dfrac{nr}{m}}`], ['Pay ve payda $m$ ile çarpılır. Pay $nmE = 24E$ olur ve her bağlantı düzeninde aynıdır.', r`I = \frac{24\,E}{mR + nr}`], ['Bu nedenle paydanın en küçük değeri aranır. Paydadaki iki terimin çarpımı sabittir.', r`(mR)(nr) = 24\,Rr = 24\times3\times0.5 = 36`], ['Çarpımı sabit olan iki pozitif sayının toplamı, sayılar eşit olduğunda en küçüktür. Dolayısıyla her iki terim de 6 olmalıdır.', r`\begin{aligned}&mR = nr = 6\\[4pt] &\Rightarrow\; m = 2,\; n = 12\end{aligned}`], ['Değerler yerine yazılır.', r`I = \frac{24\times1.5}{6+6} = 3\ \text{A}`], ['Tek bir uzun dizide $m=1$, $n=24$\'tür.', r`I = \frac{36}{3 + 12} = 2.4\ \text{A}`]],
      check_note: '$mR = nr$ koşulu $R = nr/m$ ile aynıdır. Buna göre yük direnci, bataryanın toplam iç direncine eşittir. Bu, maksimum güç koşuludur.',
      check: ({ sim }) => { let best = [0, 0], one = 0; for (const n of [1, 2, 3, 4, 6, 8, 12, 24]) { const m = 24 / n; let s = `RL R 0,0 0,4 3
GND 0,4
W 0,0 ${2 * m + 2},0
W 0,4 ${2 * m + 2},4
`; for (let k = 1; k <= m; k++) s += `V${k} V ${2 * k},0 ${2 * k},2 ${1.5 * n}
R${k} R ${2 * k},2 ${2 * k},4 ${0.5 * n}
`; const i = sim(s).dc().i('RL'); if (i > best[1]) best = [n, i]; if (n === 24) one = i; } return [best[0], best[1], one]; } },
    { level: 3, title: 'Çok aralıklı ampermetrede halka şönt', text: 'Çok aralıklı bir ampermetre, bu derste kullanılan bobinle (100 µA, 1 kΩ) yapılmıştır. Üç direnç bobine sürekli bağlı kaldığından bobin her zaman korunur. Akım üç ara uçtan birinden girer ve ortak uçtan çıkar. Her ara uç için tam ölçek akımı yanında yazılıdır.',
      fig: 'G1 GAL 0,0 12,0 1k name="G"\nRa R 0,3 4,3 R_a name=""\nRb R 4,3 8,3 R_b name=""\nRc R 8,3 12,3 R_c name=""\nW 0,0 0,5.5\nW 12,0 12,5.5\nW 4,3 4,5.5\nW 8,3 8,5.5\nP 0,5.5 "ortak" b\nP 4,5.5 "100 mA" b\nP 8,5.5 "10 mA" b\nP 12,5.5 "1 mA" b', alt: 'R a, R b, R c dirençlerinden oluşan seri gruba paralel bağlı bir galvanometre. Ortak uç soldadır. R a\'dan, R b\'den ve R c\'den sonraki ara uçlar 100, 10 ve 1 miliamperlik aralıkları verir.',
      ask: [{ q: '$R_a+R_b+R_c$ toplamı kaç ohmdur?', ans: 111.1, unit: 'Ω' }, { q: '$R_a$ direncini bulunuz.', ans: 1.111, unit: 'Ω' }, { q: '$R_b$ direncini bulunuz.', ans: 10, unit: 'Ω' }, { q: '$R_c$ direncini bulunuz.', ans: 100, unit: 'Ω' }],
      hints: ['1 mA aralığında üç direncin tamamı basit bir şönt oluşturur.', '10 mA aralığında dirençlerin bir kısmı şönt görevi görür, geri kalanı bobine seridir.', 'Ortak uç ile ara uç arasındaki dirence $s$, üç direncin toplamına $S$ deyiniz. “Her iki yolda da gerilim aynıdır” koşulunu yazınız ve ölçme aralığına bağlı olmayan bir büyüklük arayınız.'],
      steps: [['**1 mA aralığı.** Toplam $S$ direnci bobine paraleldir ve üzerinden 0.9 mA geçer.', r`S = \frac{0.1\ \text{V}}{0.9\ \text{mA}} = 111.1\ \Omega`], ['**Herhangi bir $I$ aralığı.** Ortak uçtan ara uca kadar olan direnç $s$ ile gösterilsin. Yollardan biri $s$ direncidir. Diğer yol, geri kalan $S-s$ direnci ile ona seri bağlı bobinden oluşur.', r`I_g\,(R_g + S - s) = (I - I_g)\,s`, 'G1 GAL 0,0 5,0 1k name="G"\nR1 R 5,0 10,0 "S − s" name=""\nR2 R 0,3 10,3 s name="" flip\nW 0,0 0,3\nW 10,0 10,3\nW -2,1.5 0,1.5\nW 10,1.5 12,1.5\nP -2,1.5 "ortak" b\nP 12,1.5 "ara uç" b', 'S eksi s direncine seri bağlı bobin ve bu gruba paralel s direnci'], ['$I_gs$ içeren terimler birbirini götürür. Geriye basit bir bağıntı kalır.', r`I_g\,(R_g+S) = I\,s`], ['Sol taraf bütün aralıklar için aynıdır. Dolayısıyla $s$, ölçme aralığıyla ters orantılıdır.', r`s = \frac{I_g(R_g+S)}{I} = \frac{0.1\ \text{mA}\times1111.1\ \Omega}{I} = \frac{0.1111\ \text{V}}{I}`], ['**100 mA aralığı:** bu aralıkta $s = R_a$\'dır.', r`R_a = \frac{0.1111}{0.1} = 1.111\ \Omega`], ['**10 mA aralığı:** bu aralıkta $s = R_a+R_b$\'dir.', r`\begin{aligned}&R_a + R_b = \frac{0.1111}{0.01} = 11.11\ \Omega\\[4pt] &\Rightarrow\; R_b = 10.0\ \Omega\end{aligned}`], ['Toplam direncin geri kalanı $R_c$\'dir.', r`R_c = 111.1 - 11.11 = 100\ \Omega`]],
      check_note: 'Formülün 1 mA aralığında sağlaması yapılır: $s = 0.1111/0.001 = 111.1$ Ω. Bu değer, beklendiği gibi üç direncin toplamıdır.',
      check: ({ sim }) => { const src = 'G1 R 0,0 12,0 1000\nRa R 0,3 4,3 1\nRb R 4,3 8,3 1\nRc R 8,3 12,3 1\nW 0,0 0,3\nW 12,0 12,3\nGND 0,3\nI1 I 0,6 4,6 1\nI2 I 0,8 8,8 1\nI3 I 0,10 12,10 1\nGND 0,6 0,8 0,10\nW 4,6 4,3\nW 8,8 8,3\nW 12,10 12,3';
        let x = [1, 1, 1]; const cur = q => [[0.1, 0, 0], [0, 0.01, 0], [0, 0, 0.001]].map(z => Math.abs(sim(src, { Ra: q[0], Rb: q[1], Rc: q[2], I1: z[0], I2: z[1], I3: z[2] }).dc().i('G1')));
        /* fixed-point: scale resistance from common to each tap until the coil current is 100 uA on every range */
        let s = [1, 10, 100]; for (let k = 0; k < 400; k++) { const c = cur([s[0], s[1] - s[0], s[2] - s[1]]); s = s.map((v, j) => v * Math.pow(1e-4 / c[j], 0.8)); } x = [s[0], s[1] - s[0], s[2] - s[1]]; return [s[2], ...x]; } },
    { level: 4, title: 'Sonsuz merdiven devrede piller', text: 'Bir zincir özdeş halkalardan oluşmaktadır. Her halkada 1 Ω\'a seri 3 V\'luk bir pil ve ardından ortak tele bağlı 6 Ω\'luk bir direnç vardır. Şekilde son üç halka gösterilmiştir. Zincir sola doğru, uzak ucunun etkisi ihmal edilebilecek kadar uzundur. a ve b çıkış uçları sağ taraftadır.',
      fig: 'T -1.2,0 "···"\nT -1.2,4 "···"\nE3 BAT 3,0 0,0 3 name=""\nr3 R 3,0 6,0 1 name=""\ns3 R 6,0 6,4 6 name=""\nE2 BAT 9,0 6,0 3 name=""\nr2 R 9,0 12,0 1 name=""\ns2 R 12,0 12,4 6 name=""\nE1 BAT 15,0 12,0 3 name=""\nr1 R 15,0 18,0 1 name=""\ns1 R 18,0 18,4 6 name=""\nW 0,4 20,4\nW 18,0 20,0\nP 20,0 a r\nP 20,4 b r', alt: 'Uzun bir zincirin üç halkası. Her halkada artı ucu sağa yönelik 3 voltluk bir pil, seri 1 ohmluk bir direnç ve ortak tele bağlı 6 ohmluk bir direnç bulunur. a ve b uçları sağ taraftadır.',
      ask: [{ q: 'a ve b uçlarındaki $R_{th}$ direncini bulunuz.', ans: 2, unit: 'Ω' }, { q: 'a ve b uçlarındaki $V_{th}$ gerilimini bulunuz.', ans: 6, unit: 'V' }, { q: 'a ve b uçlarına bağlanan bir yükün çekebileceği en büyük güç kaç watttır?', ans: 4.5, unit: 'W' }, { q: 'Bu yük bağlıyken uçlara en yakın pilden geçen akım kaç amperdir?', ans: 2, unit: 'A' }, { q: 'Uçlardan çok uzaktaki bir pilden geçen akım kaç amperdir?', ans: 3, unit: 'A' }],
      hints: ['Sonsuz zincirin son halkası çıkarıldığında geriye yine aynı zincir kalır. Bu nedenle son halkanın solundaki kısmın $V_{th}$ ve $R_{th}$ değerleri, zincirin tamamının değerleriyle aynıdır.', 'Bu kısmın yerine Thévenin eşdeğerini koyunuz, bir halka ekleyiniz ve Thévenin eşdeğerini yeniden bulunuz. Sonucun başlangıçtaki eşdeğere eşit olması koşulunu yazınız.', 'Son soru için 6 Ω\'luk dirençlerden birinin gerilimine $v$ deyiniz. Zincirin gerilim–akım doğrusunu kullanarak soldaki bir sonraki 6 Ω\'luk direncin gerilimini bulunuz. Bu işlemi bir kez yapınız ve iki gerilimin oranını inceleyiniz.'],
      steps: [
        ['Son halka çıkarılır. Geriye yine sonsuz bir zincir kalır. Bu nedenle kalan kısmın eşdeğeri de, zincirin tamamında olduğu gibi, $V$ ve $x$ ile gösterilir. Burada $x$, $R_{th}$\'yi temsil eder.', null, 'V1 V 0,0 0,4 V name="" flip\nR1 R 0,0 4,0 x name=""\nE1 BAT 7,0 4,0 3 name=""\nr1 R 7,0 10,0 1 name=""\ns1 R 10,0 10,4 6 name=""\nW 0,4 13,4\nW 10,0 13,0\nP 13,0 a r\nP 13,4 b r', 'Zincirin geri kalanının yerine V kaynağı ve x direnci konmuş, ardına bir halka eklenmiş devre'],
        ['**Direnç.** Bütün kaynaklar sıfırlanır. a ve b uçlarından bakıldığında 6 Ω, $x + 1$ direncine paraleldir. Bu eşdeğer yine $x$\'e eşit olmalıdır.', r`x = \frac{6\,(x+1)}{x+7}`],
        ['Çarpımlar açılır. İkinci dereceden bir denklem elde edilir. Direnç negatif olamayacağından yalnızca pozitif kök geçerlidir.', r`\begin{aligned}&x^2 + x - 6 = 0\\[4pt] &\Rightarrow\; (x-2)(x+3) = 0\\[4pt] &\Rightarrow\; R_{th} = 2\ \Omega\end{aligned}`],
        ['**Gerilim.** a ve b uçları açıkken $V$ kaynağı ile 3 V\'luk pil, toplam direnci $x + 1 + 6 = 9$ Ω olan tek bir çevrede seri ve aynı yönlüdür. Çıkış gerilimi 6 Ω\'luk direncin gerilimidir ve yine $V$\'ye eşit olmalıdır.', r`V = (V+3)\,\frac{6}{9}`],
        ['Denklem çözülür.', r`3V = 2V + 6 \;\Rightarrow\; V_{th} = 6\ \text{V}`],
        ['**Maksimum güç** için yük direnci 2 Ω olmalıdır.', r`p_{\max} = \frac{6^2}{4\times2} = 4.5\ \text{W}`],
        ['**En yakın pil.** Bu yükle uç gerilimi 6 V\'un yarısı, yani 3 V\'tur. Pil hem yükü hem de 6 Ω\'luk direnci besler.', r`i_1 = \frac{3}{2} + \frac{3}{6} = 2\ \text{A}`],
        ['**Sola doğru ilerleme.** 6 Ω\'luk direncinin gerilimi $v$ olan herhangi bir halka ele alınır. Zincirin bu noktaya kadarki kısmı $v = 6 - 2i$ doğrusuna uyar ve sağa $i = (6-v)/2$ akımını verir. Bu kısmın son pili, 6 Ω\'luk direnci de besler.', r`i_{\text{pil}} = \frac{6-v}{2} + \frac{v}{6} = 3 - \frac{v}{3}`],
        ['Pil ve ona seri 1 Ω boyunca KGY uygulanır. Böylece soldaki bir sonraki 6 Ω\'luk direncin $v\'$ gerilimi bulunur.', r`v' = v + 1\cdot i_{\text{pil}} - 3 = v - \frac{v}{3} = \frac{2}{3}\,v`],
        ['Sola doğru her halkada gerilim 2/3 ile çarpılır: 3 V, 2 V, 1.33 V, … Gerilim sıfıra yaklaşır. Uzak halkalarda $v \\to 0$ olduğundan akım sabit bir değere ulaşır.', r`i_{\text{pil}} \to 3 - 0 = 3\ \text{A}`],
      ],
      check_note: 'Uçlardan uzakta her pil yalnızca kendisine seri 1 Ω\'luk direnci besler: $3\\text{ V}/1\\ \\Omega = 3$ A. Bu bölgede 6 Ω\'luk dirençlerden akım geçmez.',
      check: ({ sim }) => { const N = 45; const mk = RL => { let s = `W 0,0 0,4
W 0,4 ${4 * N + 2},4
GND 0,4
N ${4 * N},0 A
`; for (let k = 0; k < N; k++) s += `E${k} V ${4 * k + 2},0 ${4 * k},0 3
r${k} R ${4 * k + 2},0 ${4 * k + 4},0 1
s${k} R ${4 * k + 4},0 ${4 * k + 4},4 6
`; if (RL) s += `RL R ${4 * N + 2},0 ${4 * N + 2},4 ${RL}
W ${4 * N},0 ${4 * N + 2},0`; return sim(s); };
        const t = mk().thev('A'); let b = 0; for (let R = 1; R < 4; R += 0.1) b = Math.max(b, mk(R).dc().p('RL')); const d = mk(2).dc(); return [t.r, t.voc, b, d.i('r' + (N - 1)), d.i('r5')]; } },
  ],
});
})();
