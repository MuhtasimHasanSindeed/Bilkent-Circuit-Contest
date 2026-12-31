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
  intro: 'Doğrusal bir devre ne kadar karmaşık olursa olsun, bir uç çiftinde yapabileceği her şeyi iki sayı anlatır. Bunun nedenini, bu sayıları nasıl bulacağını ve maksimum güç, gerçek piller ve gerçek ölçü aletleri için nasıl kullanacağını öğreneceksin.',
  goals: [
    'İki uçlu her doğrusal devrenin gerilim–akım çizgisinin neden bir doğru olduğunu açıklamak',
    '$V_{th}$, $I_{sc}$ ve $R_{th}$ değerlerini üç yolla bulmak ve en hızlısını seçmek',
    'Thévenin ve Norton biçimleri arasında geçiş yapmak',
    'Maksimum güç için yük seçmek ve seçimin doğru olduğunu türev almadan kanıtlamak',
    'Seri, paralel ve ters bağlanmış gerçek pillerle hesap yapmak',
    'Hassas bir döner bobinli ölçü aletini ampermetreye, voltmetreye ya da ohmmetreye çevirmek',
    'Bir ölçü aletinin ölçtüğü devreyi ne kadar bozduğunu öngörmek',
  ],
  prereqs: [
    { title: 'İki bilgiden bir doğru', body: [
      '$v$\'nin $i$\'ye göre grafiğindeki bir doğrunun denklemi şöyledir:',
      { eq: r`v = c + m\,i` },
      '- $c$, doğrunun $v$ eksenini kestiği yüksekliktir, çünkü orada $i = 0$\'dır.\n- $m$ eğimdir: $i$ bir birim artınca $v$\'nin ne kadar değiştiğini söyler.',
      'İki nokta bir doğruyu belirler. Diyelim ki doğru $(i, v) = (1, 10)$ ve $(3, 4)$ noktalarından geçiyor.',
      { derive: [
        [r`m = \frac{4-10}{3-1} = -3`, 'Eğim, dikey değişimin yatay değişime bölümüdür.'],
        [r`10 = c + (-3)(1) \;\Rightarrow\; c = 13`, '$c$\'yi bulmak için noktalardan birini formülde yerine koy.'],
        [r`0 = 13 - 3i \;\Rightarrow\; i = \tfrac{13}{3}`, 'Doğru, $i$ eksenini $v = 0$ olduğu yerde keser.'],
      ] },
      { ask: { q: 'Bir doğru $(i,v) = (0, 12)$ ve $(2, 8)$ noktalarından geçiyor. Eğimi kaçtır?', ans: -2, unit: 'V/A', why: '$(8-12)/(2-0) = -2$. Doğru her amper için 2 V düşer.' } },
    ] },
    { title: 'Türev almadan en küçük değeri bulmak', body: [
      'Artı $x$\'ler için $x + \\dfrac{9}{x}$ gibi bir ifadenin en küçük değerine ihtiyacımız olacak. Aracımız tek bir gerçek: bir kare hiçbir zaman eksi olamaz.',
      { derive: [
        [r`\left(\sqrt{x} - \frac{a}{\sqrt{x}}\right)^2 \ge 0`, 'Artı değerli her $x$ ve $a$ için doğrudur, çünkü bu bir karedir.'],
        [r`x - 2a + \frac{a^2}{x} \ge 0`, 'Kareyi aç. Ortadaki terim $2\\sqrt x\\cdot\\frac{a}{\\sqrt x} = 2a$ olur.'],
        [r`x + \frac{a^2}{x} \ge 2a`, '$2a$\'yı öteki tarafa geçir.'],
        [r`\text{eşitlik yalnızca şu durumda: } \sqrt{x} = \frac{a}{\sqrt{x}} \;\Rightarrow\; x = a`, 'Kare, yalnızca parantezin içi sıfırken sıfır olur.'],
      ], title: 'x + a²/x ifadesinin en küçük değeri' },
      'Demek ki $x + 9/x$ asla 6\'nın altına inmez ve $x = 3$\'te 6 olur. $x = 2$ dene: $2 + 4.5 = 6.5$. $x=4$ dene: $4 + 2.25 = 6.25$. İkisi de daha büyük.',
      'Başka bir deyişle: artı iki sayının **çarpımı sabitse**, toplamları **eşit** olduklarında en küçüktür.',
    ] },
    { title: 'Yüzde hata', body: [
      'Gerçek değer $T$, ölçtüğün değer $M$ ise bağıl hata',
      { eq: r`\text{hata} = \frac{M-T}{T}` },
      'Yüzde için 100 ile çarp. Eksi hata, okunan değerin düşük olduğunu gösterir. 5.0 V\'luk bir düğüm 4.8 V okunuyorsa hata $-0.2/5.0 = -\\%4$ olur.',
    ] },
    { title: '2. ve 3. dersten üç araç', body: [
      '- **Bölücü.** $V$ geriliminin uçlarında seri $R_1$, $R_2$ dirençleri: $R_2$\'nin gerilimi $V\\dfrac{R_2}{R_1+R_2}$.\n- **Paralel çift.** $R_1\\parallel R_2 = \\dfrac{R_1R_2}{R_1+R_2}$. $\\parallel$ sembolü “paralel” demektir.\n- **Süperpozisyon.** Doğrusal bir devrede her gerilim ve her akım, bağımsız kaynakların tek başlarına oluşturduğu parçaların toplamıdır. Bir kaynağı kapatmak için gerilim kaynağının yerine tel, akım kaynağının yerine boşluk koy.',
      'Bunlardan biri sana sağlam gelmiyorsa önce ona dön. Bu ders üçüne de dayanıyor.',
    ] },
  ],
  sections: [
    { title: 'Her doğrusal devreyi iki sayı anlatır', body: [
      'Direnç ve kaynaklardan oluşan herhangi bir devre al. İki noktasını seç, adlarına a ve b de, geri kalanını bir kutuya sakla. a ve b\'ye istediğini bağlayabilirsin. Kutu sana ne yapabilir?',
      { fig: 'X1 X 0,0 0,4 name=""\nT -2.8,2 "doğrusal devre"\nW 0,0 4,0\nW 0,4 4,4\nP 4,0 a t\nP 4,4 b b\nI1 I 4,0 4,4 i name="" v="v"', alt: 'Üzerinde doğrusal devre yazan, a ve b uçları olan bir kutu. a\'dan b\'ye bir i akım kaynağı bağlı, uçlar arasında v gerilimi işaretli.', cap: 'Kutuyu incelemek için a ucundan bir $i$ akımı çekiyor ve a ile b arasındaki $v$ gerilimini ölçüyoruz.' },
      'Bu resimdeki her şey doğrusal, yani süperpozisyon geçerli. $v$ geriliminin iki nedeni var: kutunun içindeki kaynaklar ve bizim $i$ akımımız. İki parçayı topla.',
      { derive: [
        [r`v = v_{\text{iç}} + v_{\text{bizim}}`, 'Süperpozisyon: önce $i=0$ iken yalnız içerideki kaynaklar, sonra içerideki kaynaklar kapalıyken yalnız bizim akımımız.'],
        [r`v_{\text{iç}} = V_{th}`, 'Bu parça $i$\'ye bağlı değildir. Sabit bir sayıdır: hiçbir şey bağlı değilken gördüğün gerilim.'],
        [r`v_{\text{bizim}} = -R_{th}\,i`, 'Kendi kaynakları kapalıyken kutudaki hiçbir şey kendi başına akım süremez, bu yüzden $v$, $i$ ile orantılıdır. Kutu tek bir $R_{th}$ direnci gibi davranır. Akımımız a\'dan **dışarı** çıkar. Yani kutunun içinden b\'den a\'ya geçer ve a\'nın gerilimini **düşürür**. Eksi işareti bundandır.'],
        [r`v = V_{th} - R_{th}\,i`, 'Topla. Kutunun içinde ne olursa olsun bu bir doğrudur.'],
      ], title: 'Neden bir doğru?' },
      'Bir doğru için iki sayı gerekir, işte onlar. $V_{th}$ **Thévenin gerilimidir** (açık devre gerilimi de denir). $R_{th}$ **Thévenin direncidir** (uçlardan bakınca görülen direnç de denir).',
      'Şimdi çok daha basit bir devre düşün: tek bir $V_{th}$ gerilim kaynağı ve ona seri tek bir $R_{th}$ direnci. Bunun da uç gerilimi $V_{th} - R_{th}i$\'dir. Doğrusu aynıdır, öyleyse dışarıdan bakan kimse iki devreyi birbirinden ayıramaz.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nW 0,4 5,4\nP 5,0 a r\nP 5,4 b r', alt: 'Thévenin eşdeğeri: V th gerilim kaynağı ve ona seri R th direnci, a ve b uçlarında bitiyor', cap: '**Thévenin teoremi:** her doğrusal devre, iki ucunda bu devre gibi davranır.' },
      { video: 'thevenin' },
      { explore: { title: 'Doğru boyunca yürü', text: 'Bu devrede 12 V\'luk bir kaynak, üç direnç ve senin seçtiğin bir $R_L$ yükü var. Yük değiştikçe ($i$, $v$) noktasını izle.',
        params: [{ k: 'R', label: 'Yük $R_L$', min: 100, max: 100000, val: 4000, unit: 'Ω', log: true }],
        circuit: p => DIV + `RL R 8,0 8,4 ${kk(p.R)} name="R_L" i="i"
GND 0,4`, novolts: true, alt: '12 volta bağlı 6 k ve 3 k\'lık bölücü, sonra yüke giden seri 2 k',
        read: (p, s) => [['Yük gerilimi $v$', s.dc().i('RL') * p.R, 'V'], ['Yük akımı $i$', s.dc().i('RL'), 'A']],
        plot: (p, s) => { const i = s.dc().i('RL') * 1e3, v = i * p.R / 1e3; return { x: [0, 1.2], y: [0, 5], xl: 'i (mA)', yl: 'v (V)', alt: 'Sıfır akımda 4 volttan sıfır voltta 1 miliampere inen doğru ve üzerinde o anki çalışma noktası', series: [{ pts: [[0, 4], [1, 0]] }], marks: [{ x: i, y: v, label: 'buradasın', side: 't' }] }; },
        note: p => p.R > 40000 ? 'Neredeyse hiçbir şey bağlı değil, bu yüzden açık devre gerilimine, 4 V\'a yakınsın.' : p.R < 400 ? 'Neredeyse kısa devre, bu yüzden devrenin verebileceği en büyük akıma, 1 mA\'e yakınsın.' : 'Her yük ayrı bir nokta verir ve bütün noktalar tek bir doğru üzerindedir: $v = 4\\text{ V} - (4\\text{ k}\\Omega)\\,i$.' } },
      { trap: 'Eşdeğer demek, **a ve b uçlarında** aynı demektir. İçeride iki devre farklıdır. Kutunun içinde saklı bir direncin akımını ya da gücünü Thévenin devresinden bulmaya kalkma.' },
      { ask: { q: 'Bir kutu, hiçbir şey bağlı değilken 10 V gösteriyor. Ondan 2 A çekince gerilim 6 V\'a düşüyor. 3 A çekince kaç volt gösterir?', ans: 4, unit: 'V', why: '2 A\'de 4 V kaybediyor, demek ki $R_{th} = 2$ Ω. 3 A\'de 6 V kaybeder: $10 - 6 = 4$ V.' } },
    ] },
    { title: 'İki sayıyı bulmanın üç yolu', body: [
      'Her şeyden önce **yükü çıkar**. Eşdeğer, geride kalanı anlatır.',
      '**Gerilim hep aynı yolla bulunur:** a ve b\'yi açık bırak ve $v_{ab}$\'yi düğüm gerilimleriyle, bölücülerle ya da süperpozisyonla hesapla. Direnç için üç seçeneğin var.',
      { h: '1. yol: kaynakları kapat' },
      'Çıkarımda $R_{th}$, kendi kaynakları kapalıyken kutunun direnciydi. Kutuda yalnızca bağımsız kaynaklar varsa onları kapat ve a ile b\'den içeri bakarak dirençleri birleştir. Gerilim kaynakları tel, akım kaynakları boşluk olur.',
      { h: '2. yol: açık devre ve kısa devre' },
      { derive: [
        [r`0 = V_{th} - R_{th}\,I_{sc}`, 'a ve b\'yi bir telle birleştir. Artık $v = 0$\'dır ve a\'dan b\'ye geçen akıma **kısa devre akımı** $I_{sc}$ denir.'],
        [r`R_{th} = \frac{V_{th}}{I_{sc}}`, 'Direnci çek. Bunun için $V_{th}\\neq 0$ olmalıdır.'],
      ] },
      { h: '3. yol: test kaynağı' },
      'Yalnızca bağımsız kaynakları kapat. a ve b\'ye kendi kaynağını bağla, örneğin 1 V, ve onun a\'nın **içine** bastığı $i_t$ akımını hesapla. Ohm yasasına göre direnç bunların oranıdır:',
      { eq: r`R_{th} = \frac{v_t}{i_t}` },
      { table: [['Kutuda ne var', '$R_{th}$ için en iyi yol'], ['Yalnız dirençler ve bağımsız kaynaklar', '1. yol. 2. yol iyi bir kontroldür.'], ['Bağımlı kaynaklar da var', '2. yol ya da 3. yol'], ['Bağımlı kaynak var, bağımsız kaynak yok', 'Yalnız 3. yol. Burada $V_{th} = 0$ ve $I_{sc}=0$ olduğundan 2. yol 0/0 verir.']] },
      { trap: '**Bağımlı** kaynağı asla kapatma. O kendi başına bir kaynak değildir. Değeri devredeki başka bir gerilimden ya da akımdan gelir ve sen test ederken de tepki vermeyi sürdürür.' },
      { example: 'iki kaynak, iki yol', text: 'a ve b uçlarındaki Thévenin eşdeğerini bul.', fig2: 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 4,0 6\nR2 R 4,0 4,4 3 flip\nI1 I 7,4 7,0 2\nW 4,0 7,0\nR3 R 7,0 11,0 2\nW 0,4 11,4\nP 11,0 a r\nP 11,4 b r', alt: '6 ohma seri 24 voltluk kaynak, sonra alttaki tele 3 ohm, yukarı bakan 2 amperlik kaynak, sonra a ucuna seri 2 ohm', steps: [
        ['**Açık devre gerilimi.** a\'ya hiçbir şey bağlı değil, bu yüzden $R_3$\'ten akım geçmez ve gerilimi sıfırdır. Demek ki $V_{th}$, ortadaki düğümün $v_1$ gerilimine eşittir. Orada KAY yaz, akımlar amper cinsinden.', r`\frac{24 - v_1}{6} + 2 = \frac{v_1}{3}`],
        ['Her terimi 6 ile çarp ve çöz.', r`\begin{aligned}&24 - v_1 + 12 = 2v_1\\[4pt] &\Rightarrow\; v_1 = 12\ \text{V} = V_{th}\end{aligned}`],
        ['**Direnç, 1. yol.** Kaynakları kapat. 24 V\'luk kaynağın yerinde artık tel, 2 A\'lik kaynağın yerinde boşluk var.', r`R_{th} = 2 + (6\parallel 3) = 2 + 2 = 4\ \Omega`, 'W 0,0 0,4\nR1 R 0,0 4,0 6\nR2 R 4,0 4,4 3 flip\nR3 R 4,0 8,0 2\nW 0,4 8,4\nP 8,0 a r\nP 8,4 b r', 'Kaynakları kapalı devre: 6 ohm ve 3 ohm paralel, ardından seri 2 ohm'],
        ['**2. yolla kontrol.** a\'yı b\'ye kısa devre et. Artık $R_3$ ortadaki düğümü alttaki tele bağlar, bu yüzden KAY\'da görünür.', r`\frac{24 - v_1}{6} + 2 = \frac{v_1}{3} + \frac{v_1}{2} \;\Rightarrow\; v_1 = 6\ \text{V}`],
        ['Kısa devre akımı, $R_3$\'teki akımdır.', r`I_{sc} = \frac{6}{2} = 3\ \text{A},\qquad R_{th} = \frac{12}{3} = 4\ \Omega`],
        ['İki yol da aynı sonucu verir. Bütün devre, arkasında 4 Ω olan 12 V\'luk bir kaynaktır.', null, 'V1 V 0,0 0,4 12 name="" flip\nR1 R 0,0 5,0 4 name=""\nW 0,4 5,4\nP 5,0 a r\nP 5,4 b r', 'Thévenin eşdeğeri: 4 ohma seri 12 volt'],
      ] },
      { example: 'bir bağımlı kaynak', text: 'Baklava, üst düğüme $2i_x$ basan bir akım kaynağı. $i_x$, $R_1$\'deki akım. Thévenin eşdeğerini bul.', fig2: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 5,0 4 i="i_x"\nR2 R 5,0 5,4 4\nF1 F 9,4 9,0 2 sense=R1 show="2i_x"\nW 5,0 12,0\nW 0,4 12,4\nP 12,0 a r\nP 12,4 b r', alt: 'i x taşıyan 4 ohma seri 12 voltluk kaynak, alttaki tele 4 ohmluk direnç ve yukarı bakan 2 i x\'lik bağımlı akım kaynağı', steps: [
        ['Kontrol eden akımı, a ucunun $v$ düğüm gerilimiyle yaz.', r`i_x = \frac{12-v}{4}`],
        ['**Açık devre.** a\'da KAY: $R_1$ $i_x$ getirir, baklava $2i_x$ getirir, $R_2$ toplamı alıp götürür.', r`\begin{aligned}&i_x + 2i_x = \frac{v}{4}\\[4pt] &\Rightarrow\; 3(12 - v) = v\\[4pt] &\Rightarrow\; V_{th} = 9\ \text{V}\end{aligned}`],
        ['**Kısa devre.** Şimdi $v = 0$, bu yüzden $R_2$\'den akım geçmez ve akımın tamamı kısa devreden geçer.', r`i_x = \frac{12}{4} = 3\ \text{A},\qquad I_{sc} = 3 i_x = 9\ \text{A}`],
        ['Böl.', r`R_{th} = \frac{9}{9} = 1\ \Omega`],
        ['**Test kaynağıyla kontrol.** 12 V\'luk kaynağı kapat ve a\'ya 1 V uygula. $i_x$ akımı artık a\'dan sola doğru akar, yani eksidir.', r`i_x = \frac{0-1}{4} = -0.25\ \text{A}`, 'W 0,0 0,4\nR1 R 0,0 5,0 4 i="i_x"\nR2 R 5,0 5,4 4\nF1 F 9,4 9,0 2 sense=R1 show="2i_x"\nVt V 12,0 12,4 1 name="v_t"\nW 5,0 12,0\nW 0,4 12,4', 'Test devresi: 12 voltluk kaynağın yerine tel konmuş, a ve b\'ye 1 voltluk kaynak bağlanmış'],
        ['Test kaynağı $R_2$\'yi besler. Ayrıca artık a\'dan akım çeken öteki iki kolun akımını da karşılamalıdır.', r`\begin{aligned}&i_t = \frac{1}{4} - i_x - 2i_x = 0.25 + 0.75 = 1\ \text{A}\\[4pt] &\Rightarrow\; R_{th} = \frac{1}{1} = 1\ \Omega\end{aligned}`],
        ['Baklavayı yanlışlıkla kapatsaydın $4\\parallel4 = 2$ Ω bulurdun. Bağımlı kaynak direnci değiştirdi.'],
      ] },
      { ask: { q: '$R_{th}$\'yi 1. yolla bulurken 5 A\'lik bağımsız bir akım kaynağının yerine ne koyarsın?', options: ['Tel', 'Boşluk (açık devre)', '5 Ω\'luk direnç'], answer: 1, why: 'Kapalı demek 0 A demektir. Hiç akım taşımayan kol bir boşluktur.', wrong: ['Tel, 0 V\'luk bir kaynaktır. Burada sıfır olması gereken **akımdır**.', , 'Kaynağın geride bırakacağı bir direnç değeri yoktur.'] } },
    ] },
    { title: 'Aynı doğrunun Norton biçimi', body: [
      '$v = V_{th} - R_{th}i$ doğrusu $i$ için de çözülebilir.',
      { derive: [
        [r`i = \frac{V_{th}}{R_{th}} - \frac{v}{R_{th}}`, '$R_{th}i$\'yi sola, $v$\'yi sağa geçir ve $R_{th}$\'ye böl.'],
        [r`i = I_N - \frac{v}{R_{th}}`, 'İlk terim sabit bir akımdır. Buna **Norton akımı** deriz. $I_{sc}$\'ye eşittir, çünkü $v=0$ iken yalnızca bu terim kalır.'],
      ] },
      'Son satırı a ucundaki KAY gibi oku: sabit bir $I_N$ akımı gelir, bir kısmı ($v/R_{th}$) bir $R_{th}$ direncinden aşağı kaçar, kalanı $i$ olarak dışarı çıkar. Demek ki aynı kutu, **aynı** dirence **paralel** bir akım kaynağı olarak da çizilebilir.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nW 0,4 5,4\nP 5,0 a r\nP 5,4 b r\nI1 I 11,4 11,0 I_N name="" flip\nR2 R 14,0 14,4 R_{th} name=""\nW 11,0 18,0\nW 11,4 18,4\nP 18,0 a r\nP 18,4 b r', alt: 'Solda: Thévenin biçimi, R th\'ye seri gerilim kaynağı. Sağda: Norton biçimi, R th\'ye paralel, yukarı bakan akım kaynağı.', cap: 'Tek bir doğrunun iki çizimi. Aralarındaki bağ: $V_{th} = I_N R_{th}$.' },
      { key: '**Thévenin ve Norton:** $V_{th} = v_{oc}$, $I_N = i_{sc}$ ve $R_{th} = v_{oc}/i_{sc}$ iki biçimde de aynı dirençtir. Norton oku, Thévenin biçiminde + olan uca bakar.' },
      { h: 'Dönüşümle bir devreyi küçültmek' },
      'Bir sorunun ortasında “seri dirençli kaynağı” “paralel dirençli kaynağa” çevirebilirsin, tersini de yapabilirsin. Buna **kaynak dönüşümü** denir. Tek bir denklem yazmadan devreyi sadeleştirebilir. Dersin başındaki bölücüyü al:',
      { fig: DIV + 'P 8,0 a r\nP 8,4 b r', alt: '12 voltluk kaynak, seri 6 k, alttaki tele 3 k, a\'ya seri 2 k', cap: 'Başlangıç: 6 kΩ\'un arkasında 12 V.' },
      { fig: 'I1 I 0,4 0,0 2m flip\nR1 R 3,0 3,4 6k flip\nR2 R 6,0 6,4 3k flip\nR3 R 6,0 10,0 2k\nW 0,0 6,0\nW 0,4 10,4\nP 10,0 a r\nP 10,4 b r', alt: '6 k ve 3 k\'ya paralel 2 miliamperlik kaynak, sonra a\'ya seri 2 k', cap: 'Sol parçanın Norton biçimi: 6 kΩ\'a paralel $12/6\\text{k} = 2$ mA. Artık 6 kΩ ile 3 kΩ paraleldir ve 2 kΩ eder.' },
      { fig: 'V1 V 0,0 0,4 4 flip name=""\nR12 R 0,0 4,0 2k name=""\nR3 R 4,0 8,0 2k name="R_3"\nW 0,4 8,4\nP 8,0 a r\nP 8,4 b r', alt: '2 k ve 2 k\'lık R3 ile seri 4 voltluk kaynak', cap: 'Yeniden Thévenin biçimi: 2 kΩ\'un arkasında $2\\text{ mA}\\times 2\\text{ k}\\Omega = 4$ V. $R_3$ ile birlikte 4 kΩ\'un arkasında 4 V olur.' },
      { trap: 'İlgilendiğin ucu dönüşümün dışında tut. Sorulan direnci asla dönüştürme, çünkü dönüşümden sonra ondan başka bir akım geçer.' },
      { trap: 'Seri direnci **olmayan** ideal gerilim kaynağının Norton biçimi yoktur, çünkü $V/0$ bir sayı değildir. Aynı şekilde, paralel direnci olmayan ideal akım kaynağının Thévenin biçimi yoktur.' },
      { ask: { q: 'Bir Thévenin eşdeğeri 20 V ve 5 kΩ. Norton akımı kaçtır?', ans: 4, unit: 'mA', why: '20 V ÷ 5 kΩ = 4 mA.' } },
    ] },
    { title: 'Maksimum güç aktarımı', body: [
      '$V_{th}$ ve $R_{th}$ değerleri verilen bir kaynak var. Ondan en çok gücü hangi $R_L$ yükü çeker?',
      'Önce iki uca bak. $R_L = 0$ ise akım büyüktür ama yükün gerilimi yoktur. $R_L$ çok büyükse gerilim büyüktür ama neredeyse hiç akım yoktur. İki uçta da güç sıfırdır, öyleyse en iyi yük arada bir yerdedir.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name="" i="i"\nRL R 5,0 5,4 R_L name=""\nW 0,4 5,4', alt: 'R L yükünü besleyen V th ve R th\'li Thévenin kaynağı' },
      { derive: [
        [r`i = \frac{V_{th}}{R_{th}+R_L}`, 'Tek çevre, dirençler toplanır.'],
        [r`p = i^2R_L = \frac{V_{th}^2\,R_L}{(R_{th}+R_L)^2}`, 'Yükteki güç.'],
        [r`p = \frac{V_{th}^2}{\dfrac{(R_{th}+R_L)^2}{R_L}}`, '$R_L$\'yi paydaya taşı, böylece yalnızca orada görünür. Artık payda en küçükken $p$ en büyüktür.'],
        [r`\frac{(R_{th}+R_L)^2}{R_L} = R_L + \frac{R_{th}^2}{R_L} + 2R_{th}`, 'Kareyi aç ve her terimi $R_L$\'ye böl.'],
        [r`R_L + \frac{R_{th}^2}{R_L} \ge 2R_{th}`, '“Başlamadan önce” sayfasındaki sonuç, $x = R_L$ ve $a = R_{th}$ ile. Eşitlik yalnızca $R_L = R_{th}$ iken sağlanır.'],
        [r`p_{\max} = \frac{V_{th}^2}{4R_{th}},\quad R_L = R_{th}`, 'En küçük payda $2R_{th} + 2R_{th} = 4R_{th}$ olur.'],
      ], title: 'En iyi yük, yalnız cebirle' },
      { video: 'max-power' },
      { explore: { title: 'Maksimumu ara', text: 'Kaynak direncini ayarla, sonra güç olabildiğince büyük olana kadar yükü değiştir.',
        params: [{ k: 'r', label: 'Kaynak direnci $R_{th}$', min: 20, max: 200, step: 10, val: 100, unit: 'Ω' }, { k: 'R', label: 'Yük $R_L$', min: 5, max: 500, step: 5, val: 40, unit: 'Ω' }],
        circuit: p => `V1 V 0,0 0,4 12 name="V_{th}" flip
R1 R 0,0 5,0 ${p.r} name="R_{th}"
RL R 5,0 5,4 ${p.R} name="R_L"
W 0,4 5,4
GND 0,4`, novolts: true, alt: '12 voltluk kaynak, kaynak direnci ve yük',
        read: (p, s) => { const d = s.dc(); return [['Yük gücü', d.p('RL'), 'W'], ['$R_{th}$\'de kaybolan', d.p('R1'), 'W'], ['Verim', '%' + (100 * p.R / (p.R + p.r)).toFixed(0)]]; },
        plot: p => { const f = R => 144 * R / (R + p.r) ** 2 * 1e3; return { x: [0, 500], y: [0, Math.ceil(144e3 / (4 * p.r) * 1.15 / 50) * 50], xl: 'yük R_L (Ω)', yl: 'yük gücü (mW)', alt: 'Yük gücünün yük direncine göre grafiği, bir maksimuma çıkıyor, sonra yavaşça iniyor', series: [{ f }], v: [{ x: p.r, label: 'R_L = R_{th}' }], marks: [{ x: p.R, y: f(p.R), label: '' }] }; },
        note: p => { const q = 4 * p.R * p.r / (p.R + p.r) ** 2; return p.R === p.r ? 'Maksimum burada. Yük ve kaynak direnci eşit güç çekiyor.' : `Maksimum gücün %${(100 * q).toFixed(0)} kadarını alıyorsun. ${f3(p.r * p.r / p.R)} Ω'luk bir yük de tam aynı gücü verirdi, çünkü iki yükün çarpımı $R_{th}^2$'dir.`; } } },
      { h: 'Maksimum güç, maksimum verim değildir' },
      '$R_{th}$ ve $R_L$\'den aynı akım geçer, bu yüzden giren güç dirençlerle orantılı olarak bölünür.',
      { eq: r`\eta = \frac{i^2R_L}{i^2(R_{th}+R_L)} = \frac{R_L}{R_{th}+R_L}` },
      '$R_L = R_{th}$ iken bu oran yarıdır: **%50**. Yüke ulaşan güç kadarı kaynağı ısıtır. Zayıf bir anten işareti için bu iyidir, elektrik santrali için felakettir. Enerji hatlarında $R_L$, $R_{th}$\'den çok büyüktür.',
      { trap: 'Kural şunu söyler: **sabit bir kaynak** için $R_L = R_{th}$ seç. Yük sabitse ve kaynak direncini sen seçebiliyorsan en iyi seçim $R_{th} = 0$\'dır. Her zaman ikisinden hangisinin değişebildiğini sor.' },
      { trap: 'Değişken direnç devrenin ortasındaysa **o direncin gördüğü** Thévenin eşdeğerini bul. Çizimde ona en yakın direnç genellikle $R_{th}$ değildir.' },
      { ask: { q: 'Bir kaynakta $V_{th} = 10$ V ve $R_{th} = 50$ Ω. Bir yükün ondan çekebileceği en büyük güç kaçtır?', ans: 0.5, unit: 'W', why: '$10^2/(4\\times50) = 100/200 = 0.5$ W.' } },
    ] },
    { title: 'Gerçek piller', body: [
      'Gerçek bir pil, elinde tutabildiğin bir Thévenin devresidir. İçindeki kimya her coulomb\'a sabit bir enerji verir. Buna **elektromotor kuvvet**, kısaca EMK denir, $E$ ile gösterilir ve volt ile ölçülür. İçindeki maddelerin bir direnci de vardır, bu da **iç direnç** $r$\'dir.',
      { fig: 'E BAT 0,0 0,3 E name="" flip\nR1 R 0,3 0,6 r name="" flip\nW 0,0 5,0\nW 0,6 5,6\nRL R 5,0 5,6 R name="" i="i" v="V"\nP 2.5,0 "" t\nP 2.5,6 "" b\nT 2.5,-0.9 "+"\nT 2.5,7 "−"', alt: 'E EMK\'lı pil ve ona seri r iç direnci, iki ucundan R yüküne bağlı', cap: 'Yalnızca iki uca (içi boş daireler) dokunabilirsin. $r$ direnci pilin içine yayılmıştır, onu atlayıp geçemezsin.' },
      { derive: [
        [r`i = \frac{E}{R+r}`, 'Tek çevre.'],
        [r`V = E - i\,r`, 'Pil akım verirken **uç gerilimi**. EMK\'dan içeride kaybolan gerilim çıkarılır.'],
        [r`V = E + i\,r`, 'Daha güçlü bir kaynak + ucun **içine** akım basarsa pil şarj olur. $r$ üzerindeki gerilim düşümü bu kez eklenir, bu yüzden uç gerilimi EMK\'dan büyüktür.'],
      ] },
      'Yüksüz bir pilde voltmetre $E$ okur, çünkü neredeyse hiç akım geçmez. Yıpranmış bir pil bile EMK\'sına yakın bir değer gösterebilir. Büyük $r$ ancak akım çekince ortaya çıkar. Bu yüzden pili **yük altında** sına.',
      { plot: { x: [0, 6], y: [0, 10], xl: 'çekilen akım i (A)', yl: 'uç gerilimi V (V)', alt: '9 volttan inen iki doğru. Yeni pilinki yavaş, yıpranmış pilinki hızlı iniyor.', series: [{ name: 'yeni, $r = 0.5$ Ω', f: i => 9 - 0.5 * i }, { name: 'yıpranmış, $r = 3$ Ω', pts: [[0, 9], [3, 0]] }] }, cap: 'İki pil de yüksüzken 9 V gösterir. Onları eğimleri ayırt eder.' },
      { h: 'Pilleri birlikte bağlamak' },
      { table: [['Bağlantı', 'EMK', 'İç direnç', 'Neden'], ['$n$ özdeş pil seri', '$nE$', '$nr$', 'tek yol var, gerilimler toplanır, dirençler toplanır'], ['biri ters bağlı', '${(n-2)E}$', '$nr$', 'ters pil kendi $E$\'sini eksiltir ve bir pilinkini daha götürür. $r$\'si kalır.'], ['$m$ özdeş pil paralel', '$E$', '$r/m$', 'bütün pillerin gerilimi aynıdır, dirençler paraleldir']] },
      'Paralel bağlı iki **farklı** pil için + düğümünde KAY kullan (3. dersteki Millman yöntemi):',
      { eq: r`V_{oc} = \frac{E_1/r_1 + E_2/r_2}{1/r_1 + 1/r_2},\qquad r_{eq} = r_1\parallel r_2` },
      { live: 'E1 BAT 0,0 0,3 12.6 flip\nr1 R 0,3 0,6 0.1 flip\nE2 BAT 6,0 6,3 12\nr2 R 6,3 6,6 0.2\nW 0,0 6,0\nW 0,6 6,6\nGND 0,6', novolts: true, alt: 'Paralel iki pil, 0.1 ohm ile 12.6 volt ve 0.2 ohm ile 12 volt, aralarında bir akım dolaşıyor', cap: 'Hiç yük yokken bile çevrede $(12.6-12)/(0.1+0.2) = 2$ A dolaşır. Güçlü pil zayıf olanı şarj eder.' },
      { trap: 'EMK\'ları farklı piller paralel bağlanınca sürekli enerji harcar ve akım tehlikeli olabilir. Akımı yalnızca çok küçük olan iç dirençler sınırlar.' },
      { ask: { q: '9 V\'luk bir pil 2 A verirken 8 V gösteriyor. İç direnci kaçtır?', ans: 0.5, unit: 'Ω', why: '2 A\'de içeride 1 V kaybediyor, öyleyse $r = 1/2 = 0.5$ Ω.' } },
    ] },
    { title: 'Döner bobinli aletten ampermetreye ve voltmetreye', body: [
      'Klasik bir ölçü aletinin kalbi, bir mıknatısın alanında asılı duran küçük bir bobindir. Akım bobini bir yaya karşı döndürür ve ibre bu akımla orantılı bir açı kadar sapar. Buna **döner bobinli ölçü aleti** ya da **galvanometre** denir.',
      'Onu iki sayı tanımlar. Bu bölüm boyunca aynı aleti kullanacağız:',
      '- tam ölçek akımı $I_g = 100$ µA, ibreyi ölçeğin sonuna götüren akım\n- bobin direnci $R_g = 1$ kΩ',
      'Tam ölçekte bobinin uçlarında $I_gR_g = 100\\text{ µA}\\times 1\\text{ k}\\Omega = 0.1$ V vardır. Tek başına en çok 100 µA\'i ya da en çok 0.1 V\'u ölçebilir. Eklenen tek bir direnç bunu değiştirir.',
      { h: 'Ampermetre: paralel şönt' },
      'Daha büyük bir $I$ akımını ölçmek için bobinden yalnızca $I_g$ geçir, kalanına kolay bir yan yol ver. Yan yoldaki dirence **şönt** denir, $R_s$.',
      { fig: 'G1 GAL 3,0 8,0 1k name="G" i="I_g"\nRs R 3,3 8,3 R_s name="" i="I − I_g"\nW 3,0 3,3\nW 8,0 8,3\nW 0,1.5 3,1.5\nW 8,1.5 11,1.5\nP 0,1.5 "I giriş" t\nP 11,1.5 "çıkış" t', alt: 'Şönt direnciyle paralel bir galvanometre. I akımı ikiye ayrılıyor: bobinden I g, şöntten I eksi I g geçiyor.' },
      { derive: [
        [r`I_g R_g = (I - I_g)\,R_s`, 'Bobin ve şönt paraleldir, bu yüzden gerilimleri aynıdır.'],
        [r`R_s = \frac{I_g R_g}{I - I_g}`, 'Şöntü çek. Bizim aletimizde pay her zaman 0.1 V\'tur.'],
        [r`R_s = \frac{0.1\ \text{V}}{1\ \text{mA} - 0.1\ \text{mA}} = 111\ \Omega`, 'Örnek: tam ölçek 1 mA.'],
      ], title: 'Şönt seçmek' },
      { iso: 'meter', ratio: '3/2', alt: 'Şönt takımı olan döner bobinli bir ölçü aleti. Bir şönt seç, ibreyi ve ölçme aralığını izle.', cap: '100 µA ve 1 kΩ\'luk bir bobin. Takımdan bir şönt seç: yok, 1 mA, 10 mA ya da 100 mA. Ölçme aralığının içinde bobinden en çok 100 µA geçer, kalanını şönt taşır. Aralığı aşarsan ibre sona dayanır.' },
      { table: [['Ölçme aralığı', 'Şönt $R_s$', 'Tamamlanmış ampermetrenin direnci'], ['100 µA', 'yok', '1 kΩ'], ['1 mA', '0.1 V ÷ 0.9 mA = 111 Ω', '100 Ω'], ['10 mA', '0.1 V ÷ 9.9 mA = 10.1 Ω', '10 Ω'], ['100 mA', '0.1 V ÷ 99.9 mA = 1.001 Ω', '1 Ω']] },
      'Son sütun, 0.1 V\'un tam ölçek akımına bölümüdür. İyi bir ampermetrenin direnci **küçüktür**, çünkü seri bağlanır ve akımı engellememelidir. İdeal ampermetrenin direnci 0 Ω\'dur.',
      { h: 'Voltmetre: seri ön direnç' },
      'Daha büyük bir $V$ gerilimini ölçmek için seri bir direnç ekleyip bobin akımını $I_g$\'de tut. Bu dirence **ön direnç** $R_m$ denir.',
      { fig: 'Rm R 0,0 5,0 R_m name="" i="I_g"\nG1 GAL 5,0 9,0 1k name="G"\nP 0,0 + t\nP 9,0 − t', alt: 'Galvanometreye seri bağlı bir ön direnç' },
      { derive: [
        [r`V = I_g\,(R_m + R_g)`, 'Tam ölçekte ikisinden de $I_g$ akımı geçer.'],
        [r`R_m = \frac{V}{I_g} - R_g`, 'Ön direnci çek.'],
        [r`R_m = \frac{10\ \text{V}}{100\ \text{µA}} - 1\ \text{k}\Omega = 99\ \text{k}\Omega`, 'Örnek: tam ölçek 10 V.'],
      ], title: 'Ön direnç seçmek' },
      'Tamamlanmış voltmetrenin direnci $V/I_g$\'dir. Bu, ölçme aralığının her voltu için $1/I_g$ ohm demektir. Bu sayıya **duyarlık** denir ve aletin kadranında yazar:',
      { eq: r`\text{duyarlık} = \frac{1}{I_g} = \frac{1}{100\ \text{µA}} = 10\ \text{k}\Omega/\text{V}` },
      '10 kΩ/V\'luk bir aletin direnci, ibre nerede durursa dursun, 1 V aralığında 10 kΩ, 10 V aralığında 100 kΩ, 100 V aralığında 1 MΩ\'dur. Çok aralıklı bir voltmetrede ön dirençler zincir gibi eklenir ve bir anahtar ara ucu seçer:',
      { fig: 'G1 GAL 0,0 4,0 1k name="G"\nR1 R 4,0 8,0 9k\nR2 R 8,0 12,0 90k\nR3 R 12,0 16,0 900k\nW 0,0 0,3\nW 8,0 8,3\nW 12,0 12,3\nW 16,0 16,3\nP 0,3 "−" b\nP 8,3 "1 V" b\nP 12,3 "10 V" b\nP 16,3 "100 V" b', alt: '9 k, 90 k ve 900 k\'lık ön dirençleri zincir halinde bağlı galvanometre. Ara uçlar 1 volt, 10 volt ve 100 volt aralıklarını veriyor.', cap: '− ucundan her ara uca kadar olan direnci topla: 10 kΩ, 100 kΩ, 1 MΩ.' },
      { trap: 'Akım geçerken ampermetrenin şöntü yerinden çıkarsa akımın tamamı bobinden geçer ve onu yakar. Çok aralıklı ampermetrede anahtar, eski şöntü bırakmadan **önce** yenisini bağlamalıdır.' },
      { ask: { q: 'Aynı aletin (100 µA, 1 kΩ) tam ölçekte 5 V göstermesini istiyorsun. Kaç ohmluk ön direnç gerekir?', ans: 49, unit: 'kΩ', why: 'Toplam 5 V ÷ 100 µA = 50 kΩ, bundan bobinin 1 kΩ\'u çıkar.' } },
    ] },
    { title: 'Ölçü aleti devreye ne yapar?', body: [
      'Ölçü aleti de bir dirençtir. Onu bağladığın anda devre değişir ve sen **değişmiş** devreyi ölçersin. Değişimin ne kadar büyük olduğunu Thévenin hemen söyler.',
      { h: 'Voltmetre' },
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nM1 VM 8,0 8,4 R_V name=""\nW 5,0 8,0\nW 0,4 8,4\nP 5,0 a t\nP 5,4 b b', alt: 'a ve b arasına direnci R V olan bir voltmetre bağlanmış Thévenin kaynağı' },
      { derive: [
        [r`V_{\text{okunan}} = V_{th}\,\frac{R_V}{R_{th}+R_V}`, 'Devre bir Thévenin kaynağıdır ve aletin $R_V$ direnci $R_{th}$ ile bir bölücü oluşturur. Gerçek gerilim $V_{th}$\'dir.'],
        [r`\text{hata} = \frac{V_{\text{okunan}}-V_{th}}{V_{th}} = -\frac{R_{th}}{R_{th}+R_V}`, 'Farkı gerçek değere böl ve sadeleştir.'],
      ], title: 'Voltmetrenin yükleme hatası' },
      'Okunan değer **her zaman düşüktür**. $R_V$, $R_{th}$\'den çok büyükse hata küçüktür. Yani hatayı $R_{th}$\'nin büyüklüğü belirler, gerilimin büyüklüğü önemli değildir.',
      { explore: { title: 'Basit bir bölücüyü ölçmek', text: '10 V\'a bağlı iki eşit direnç var, demek ki ortada 5 V okunmalı. Küçük ve büyük dirençler dene, sonra ölçü aletini değiştir.',
        params: [{ k: 'R', label: 'Her bir direnç', min: 1000, max: 1000000, val: 100000, unit: 'Ω', log: true }, { k: 'M', label: 'Voltmetre', options: [['10 kΩ/V, 10 V aralığı (100 kΩ)', 1e5], ['10 kΩ/V, 50 V aralığı (500 kΩ)', 5e5], ['dijital (10 MΩ)', 1e7]], val: 1e5 }],
        circuit: p => `V1 V 0,0 0,8 10 flip
R1 R 4,0 4,4 ${kk(p.R)}
R2 R 4,4 4,8 ${kk(p.R)} flip
M1 VM 8,4 8,8 ${p.M} show=""
W 0,0 4,0
W 4,4 8,4
W 0,8 8,8
GND 0,8
N 4,4 A`, novolts: true, alt: '10 volta bağlı iki eşit direnç, alttakinin uçlarında bir voltmetre',
        read: (p, s) => { const v = s.dc().v('A'); return [['Aletin okuduğu', v, 'V'], ['Bölücünün $R_{th}$ değeri', p.R / 2, 'Ω'], ['Hata', ((v - 5) / 5 * 100).toFixed(1).replace('-', '−') + ' %']]; },
        note: p => { const e = (p.R / 2) / (p.R / 2 + p.M); return e < 0.01 ? 'Hata %1\'in altında. Alet devreyi neredeyse hiç bozmuyor.' : e < 0.1 ? 'Hata iyi bir ölçekte görülebilir. Alet akımın küçük bir payını alıyor.' : 'Alet akımın büyük bir payını alıyor. Okunan değer devreden çok aleti anlatıyor.'; } } },
      { trap: 'Voltmetreyi başka bir aralığa geçirince okunan değer değişiyorsa yükleme hatası var demektir. Yüksek aralığın $R_V$\'si daha büyüktür, bu yüzden okuduğu değer gerçeğe daha yakındır. Doğru iki okumadan gerçek değeri bile hesaplayabilirsin. Kitaptan alıştırmalarda böyle bir soru var.' },
      { h: 'Ampermetre' },
      'Ampermetreyi araya sokmak için bir teli kesmen gerekir. Kesilen iki uçtan içeri bak: devrenin geri kalanı yine bir Thévenin kaynağıdır. Alet yokken akım $V_{th}/R_{th}$\'dir. Alet varken akım $V_{th}/(R_{th}+R_A)$ olur. Hata şöyle çıkar:',
      { eq: r`\text{hata} = -\frac{R_A}{R_{th}+R_A}` },
      'Okunan değer yine düşüktür. $R_A$, $R_{th}$\'den çok **küçükse** hata küçüktür.',
      { h: 'İki aletle direnç ölçmek' },
      '$R = V/I$ değerini istiyorsun. Aletleri bağlamanın iki yolu var ve her biri okumalardan birini bozar.',
      { fig: 'V1 V 0,0 0,4 name="" flip\nM1 AM 0,0 4,0\nM2 VM 4,0 4,4 flip\nR R 7,0 7,4 R name=""\nW 4,0 7,0\nW 0,4 7,4\nT 3.5,5.4 "1. bağlantı"\nV2 V 12,0 12,4 name="" flip\nM3 VM 15,0 15,4 flip\nW 12,0 15,0\nM4 AM 15,0 19,0\nR4 R 19,0 19,4 R name=""\nW 12,4 19,4\nT 15.5,5.4 "2. bağlantı"', alt: '1. bağlantı: önce ampermetre gelir, voltmetre doğrudan R\'nin uçlarındadır. 2. bağlantı: voltmetre ampermetre ile R\'nin birlikte uçlarındadır.' },
      { derive: [
        [r`\text{1:}\quad \frac{V}{I} = R\parallel R_V \;<\; R`, 'Voltmetre doğrudan $R$\'nin uçlarında, bu yüzden $V$ doğrudur. Ampermetre voltmetrenin akımını da sayar, bu yüzden $I$ fazla çıkar.'],
        [r`\text{2:}\quad \frac{V}{I} = R + R_A \;>\; R`, 'Ampermetreden tam olarak $R$\'nin akımı geçer. Voltmetre ampermetredeki gerilim düşümünü de sayar, bu yüzden $V$ fazla çıkar.'],
        [r`\text{hatalar:}\quad -\frac{R}{R+R_V}\quad\text{ve}\quad +\frac{R_A}{R}`, 'Her sonucu $R$ ile karşılaştır. Birinci hata $R$ büyüdükçe artar, ikincisi $R$ büyüdükçe azalır.'],
        [r`\text{yaklaşık eşit oldukları yer}\quad R \approx \sqrt{R_A R_V}`, '$R/R_V \\approx R_A/R$ yaz. $R_V$ büyük olduğu için $R+R_V\\approx R_V$ yaklaşımı uygundur.'],
      ] },
      { key: 'Küçük $R$: 1. bağlantıyı kullan, voltmetre doğrudan $R$\'nin uçlarında. Büyük $R$: 2. bağlantıyı kullan, ampermetre doğrudan $R$\'ye seri. Sınır $\\sqrt{R_AR_V}$ dolayındadır.' },
      { ask: { q: 'Bir düğümde $R_{th} = 20$ kΩ. Onu 180 kΩ\'luk bir voltmetreyle ölçüyorsun. Hata işaretiyle birlikte ne kadardır?', ans: -10, unit: '%', why: '$-20/(20+180) = -0.1$. Okunan değer %10 düşüktür.' } },
    ] },
    { title: 'Ohmmetre ve Wheatstone köprüsü', body: [
      'Direnç kendi başına bir işaret vermez, bu yüzden direnç ölçen aletin kendi pili olmalıdır.',
      { fig: 'E BAT 0,0 0,4 1.5 name="E" flip\nR0 R 0,0 4,0 14k name="R_0"\nG1 GAL 4,0 8,0 1k name="G" i="i"\nW 0,4 8,4\nP 8,0 "" t\nP 8,4 "" b\nX1 R 10.5,0 10.5,4 R_x name=""\nW 8,0 10.5,0\nW 8,4 10.5,4', alt: 'Seri ohmmetre: 1.5 voltluk pil, 14 k\'lık direnç ve döner bobinli alet, bilinmeyen R x direncine seri' },
      { derive: [
        [r`\begin{aligned}R_{\text{in}} &= R_0 + R_g = \frac{E}{I_g}\\ &= \frac{1.5\ \text{V}}{100\ \text{µA}} = 15\ \text{k}\Omega\end{aligned}`, 'Ölçüm uçlarını birleştir ($R_x = 0$) ve ibre tam ölçeğe gelene kadar $R_0$\'ı ayarla. Sıfır ohm ölçeğin **sağ** ucundadır.'],
        [r`\frac{i}{I_g} = \frac{E/(R_{\text{in}}+R_x)}{E/R_{\text{in}}} = \frac{R_{\text{in}}}{R_{\text{in}}+R_x}`, 'Çevrede bilinmeyen bir direnç varken akım düşer. Bu, tam ölçeğin ne kadarı olduğunu verir.'],
        [r`R_x = R_{\text{in}} \;\Rightarrow\; \frac{i}{I_g} = \frac12`, 'Bilinmeyen direnç aletin kendi direncine eşitken ibre ölçeğin ortasındadır.'],
      ], title: 'Ohmmetre nasıl gösterir?' },
      { plot: { x: [0, 100], y: [0, 100], xl: 'bilinmeyen R_x (kΩ)', yl: 'ibre (tam ölçeğin %\'si)', alt: 'İbrenin konumu, sıfır ohmda yüzde 100\'den başlayıp büyük dirençlerde sıfıra doğru iniyor', series: [{ f: x => 1500 / (15 + x) }], marks: [{ x: 15, y: 50, label: '15 kΩ yarım ölçektir' }, { x: 45, y: 25, label: '45 kΩ', side: 't' }] }, cap: 'Ölçek eşit aralıklı değildir. Büyük değerler sol uçta sıkışır, bu yüzden ohmmetre en doğru sonucu ortaya yakın yerde verir.' },
      { trap: 'Ohmmetreyi çalışan bir devrede asla kullanma. Sonucu, tek kaynağın kendi pili olduğunu varsayar. $R_x$\'e paralel öteki dirençler de okumayı bozar, bu yüzden elemanın bir ucunu devreden ayır.' },
      { h: 'Köprü: sıfırı okuyarak ölçmek' },
      'Buraya kadarki her yöntem, ibrenin ne kadar iyi kalibre edildiğine bağlıydı. **Wheatstone köprüsü** bundan kurtulur. Ölçü aletini yalnızca tek bir soruya cevap vermek için kullanır: akım var mı, yok mu?',
      { fig: bridge('V', 'R_1', 'R_2', 'R_3', '" "', 'G1 GAL 5,4 10,4 name=""').replace('GND 0,8', 'P 5,4 a l\nP 10,4 b r').replace('V1 V 0,0 0,8 V flip', 'V1 V 0,0 0,8 V name="" flip').replace('R1 R 7.5,0 5,4 R_1', 'R1 R 7.5,0 5,4 " "').replace('R2 R 5,4 7.5,8 R_2', 'R2 R 5,4 7.5,8 " "').replace('R3 R 7.5,0 10,4 R_3', 'R3 R 7.5,0 10,4 " "'), alt: 'Wheatstone köprüsü: R1 ve R2 sol bölücüyü, R3 ve Rx sağ bölücüyü oluşturuyor, bir galvanometre orta noktaları a ve b\'yi birleştiriyor' },
      { derive: [
        [r`v_a = v_b`, 'İbre sıfırı gösterene kadar $R_2$\'yi ayarla. Alette akım yoksa uçlarında gerilim de yoktur.'],
        [r`\frac{R_2}{R_1+R_2} = \frac{R_x}{R_3+R_x}`, 'Alet akım çekmez, bu yüzden her taraf basit bir bölücüdür. $V$ kaynak gerilimi sadeleşir.'],
        [r`R_2R_3 + R_2R_x = R_1R_x + R_2R_x`, 'İçler dışlar çarpımı yap. $R_2R_x$ terimi iki tarafta da vardır.'],
        [r`R_x = R_3\,\frac{R_2}{R_1}`, 'Bilinmeyen, bilinen üç dirençten çıkar. Pil gerilimi, aletin ölçeği ve aletin direnci görünmez.'],
      ], title: 'Denge koşulu' },
      { explore: { title: 'Köprüyü dengele', text: 'Sağ alttaki bilinmeyen 2.4 kΩ, öteki sabit kollar $R_1 = 1$ kΩ ve $R_3 = 2$ kΩ. İbre sıfırda durana kadar $R_2$\'yi ayarla.',
        params: [{ k: 'R', label: 'Ayarlanabilir $R_2$', min: 400, max: 2400, step: 50, val: 700, unit: 'Ω' }],
        circuit: p => bridge(10, '1k', p.R, '2k', '2.4k', 'G1 GAL 5,4 10,4 1000 name="" show="" i="i"\nN 5,4 a l\nN 10,4 b r'), novolts: true, alt: 'Sol alt kolu ayarlanabilen ve ortasında galvanometre bulunan köprü',
        read: (p, s) => [['Aletin akımı $i$', Math.abs(s.dc().i('G1')) < 1e-9 ? '0' : s.dc().i('G1'), 'A'], ['$R_3R_2/R_1$', 2000 * p.R / 1000, 'Ω']],
        note: (p, s) => p.R === 1200 ? 'Dengede. $R_x = 2\\text{k}\\times1.2/1 = 2.4$ kΩ.' : p.R < 1200 ? 'a noktası b\'den düşük, bu yüzden akım b\'den a\'ya akar. $R_2$\'yi artır.' : 'a noktası b\'den yüksek, bu yüzden akım a\'dan b\'ye akar. $R_2$\'yi azalt.' } },
      { example: 'dengesi biraz bozuk bir köprü', text: 'Isınıp 1010 Ω\'a çıkan, yani %1 değişen $R_x$ dışında bütün kollar 1 kΩ. Besleme 10 V, ölçü aleti bizim 100 µA, 1 kΩ\'luk bobinimiz. İbre ne kadar sapar?', fig2: bridge(10, '1k', '1k', '1k', '1.01k', 'G1 GAL 5,4 10,4 1k name="G"\nN 5,4 a l\nN 10,4 b r').replace('GND 0,8', ''), alt: 'Üç kolu 1 k, bir kolu 1.01 k olan köprü ve 1 k\'lık galvanometre', steps: [
        ['Aleti çıkar ve b ile a arasındaki gerilimi bul. Her taraf bir bölücüdür.', r`V_{th} = 10\left(\frac{1010}{2010} - \frac{1000}{2000}\right) = 24.9\ \text{mV}`],
        ['Beslemeyi kapat. Üst ve alt köşe tek nokta olur, bu yüzden her taraf paralel bir çifttir ve bu iki çift a ile b arasında seridir.', r`\begin{aligned}R_{th} &= (1000\parallel1000) + (1000\parallel1010)\\ &= 500 + 502.5 = 1002.5\ \Omega\end{aligned}`],
        ['Aleti yeniden bağla, bu kez Thévenin devresine.', r`i = \frac{24.9\ \text{mV}}{1002.5 + 1000\ \Omega} = 12.4\ \text{µA}`, 'V1 V 0,0 0,4 24.9m name="" flip\nR1 R 0,0 5,0 1002.5 name=""\nG1 GAL 5,0 5,4 1k name="G"\nW 0,4 5,4', 'Köprünün Thévenin eşdeğeri, 1002.5 ohmun arkasında 24.9 milivolt, 1 k\'lık aleti besliyor'],
        ['$R_x$\'teki yalnızca %1\'lik değişim için ibre ölçeğinin %12\'si kadar sapar. Gerinim ölçerler ve elektronik teraziler tam olarak bu etkiyi kullanır.'],
      ] },
      { ask: { q: 'Bir köprü $R_1 = 100$ Ω, $R_3 = 1$ kΩ ve $R_2 = 47$ Ω ile dengede. $R_x$ kaçtır?', ans: 470, unit: 'Ω', why: '$R_x = 1000\\times 47/100 = 470$ Ω.' } },
    ] },
  ],
  recall: [
    ['İki uçlu doğrusal bir devrenin $v$–$i$ grafiği neden bir doğrudur?', 'Süperpozisyona göre $v$, içerideki kaynaklardan gelen sabit bir parça ile çektiğin akımla orantılı bir parçanın toplamıdır.'],
    ['Bu doğrunun denklemi nedir?', '$v = V_{th} - R_{th}i$, burada $i$ + ucundan dışarı akar.'],
    ['$V_{th}$ her zaman nasıl bulunur?', 'Yükü çıkar ve açık devre gerilimini hesapla.'],
    ['$R_{th}$ hangi üç yolla bulunur?', 'Bağımsız kaynakları kapatıp dirençleri birleştir; $v_{oc}/i_{sc}$; ya da test kaynağı, $v_t/i_t$.'],
    ['Kutuda yalnızca bağımlı kaynak varsa hangi yöntem işe yarar?', 'Test kaynağı. $V_{th}$ ve $I_{sc}$\'nin ikisi de sıfırdır.'],
    ['Thévenin ve Norton nasıl bağlıdır?', '$V_{th} = I_N R_{th}$, direnç ikisinde de aynıdır.'],
    ['Hangi yük maksimum güç çeker ve bu güç ne kadardır?', '$R_L = R_{th}$, $p = V_{th}^2/(4R_{th})$.'],
    ['Maksimum güçte verim kaçtır?', '%50. Kaynak direnci yük kadar güç çeker.'],
    ['$i$ akımı veren bir pilin uç gerilimi nedir? $i$ ile şarj edilirken nedir?', 'Akım verirken $E - ir$, şarj edilirken $E + ir$.'],
    ['$m$ özdeş pil paralel: EMK ve direnç nedir?', '$E$ ve $r/m$.'],
    ['Tam ölçek $I$ için şönt nedir?', '$R_s = I_gR_g/(I - I_g)$, bobine paralel.'],
    ['Tam ölçek $V$ için ön direnç nedir?', '$R_m = V/I_g - R_g$, bobine seri.'],
    ['20 kΩ/V ne demektir?', 'Voltmetrenin, ölçme aralığının her voltu için 20 kΩ direnci vardır. Tam ölçek akımı 1/(20 kΩ/V) = 50 µA\'dir.'],
    ['Voltmetrenin yükleme hatası nedir?', '$-R_{th}/(R_{th}+R_V)$. Okunan değer her zaman düşüktür.'],
    ['Voltmetre doğrudan $R$\'nin uçlarında, ampermetre dışarıda: $V/I$ fazla mı çıkar, eksik mi?', 'Eksik çıkar: $R\\parallel R_V$\'ye eşittir. Bu bağlantı küçük $R$\'ye uygundur.'],
    ['Köprü neden hassas bir ölçü aleti istemez?', 'Sıfır akımda okunur. $R_x = R_3R_2/R_1$ içinde ne besleme vardır ne de alet.'],
  ],
  formulas: [
    ['Uç doğrusu', r`v = V_{th} - R_{th}\,i`, 'İki uçlu her doğrusal devre, $i$ + ucundan dışarı.'],
    ['Thévenin direnci', r`R_{th} = \frac{v_{oc}}{i_{sc}} = \frac{v_t}{i_t}`, 'Birinci biçim $v_{oc}\\ne0$ ister. İkinci biçim: bağımsız kaynaklar kapalı.'],
    ['Norton', r`I_N = i_{sc} = \frac{V_{th}}{R_{th}}`, '$R_{th}$\'ye paralel akım kaynağı.'],
    ['Maksimum güç', r`R_L = R_{th},\quad p_{\max} = \frac{V_{th}^2}{4R_{th}}`, 'Kaynak sabit, yük serbest.'],
    ['Verim', r`\eta = \frac{R_L}{R_L+R_{th}}`, 'Kaynak, ideal gerilim kaynağı ve $R_{th}$ ile modellenir.'],
    ['Pil', r`V = E \mp i\,r`, 'Akım verirken eksi, şarj edilirken artı.'],
    ['Şönt', r`R_s = \frac{I_gR_g}{I-I_g}`, 'Tam ölçeği $I$ olan ampermetre.'],
    ['Ön direnç', r`R_m = \frac{V}{I_g} - R_g`, 'Tam ölçeği $V$ olan voltmetre.'],
    ['Voltmetrenin yükleme etkisi', r`\frac{V_{\text{okunan}}}{V_{\text{gerçek}}} = \frac{R_V}{R_V+R_{th}}`, '$R_{th}$, ölçülen iki noktadan görülen dirençtir.'],
    ['Ampermetrenin yükleme etkisi', r`\frac{I_{\text{okunan}}}{I_{\text{gerçek}}} = \frac{R_{th}}{R_{th}+R_A}`, '$R_{th}$, kesilen yerden görülen dirençtir.'],
    ['Seri ohmmetre', r`\frac{i}{I_g} = \frac{R_{\text{in}}}{R_{\text{in}}+R_x}`, '$R_x=0$\'da tam ölçek ayarı yapıldıktan sonra.'],
    ['Köprü dengesi', r`R_x = R_3\,\frac{R_2}{R_1}`, 'Ölçü aletinde akım sıfır.'],
  ],
  problems: [
    { level: 1, title: 'İki okuma kutuyu ele verir', text: 'Kapalı bir kutuda yalnızca piller ve dirençler var. Kutu 4 Ω\'luk yükte 8 V, 10 Ω\'luk yükte 10 V veriyor.',
      fig: 'X1 X 0,0 0,4 name=""\nT -1.6,2 "kutu"\nW 0,0 5,0\nW 0,4 5,4\nRL R 5,0 5,4 R_L name="" i="i" v="v"', alt: 'İki ucu R L yük direncine bağlı bir kutu',
      ask: [{ q: '$V_{th}$ kaçtır?', ans: 12, unit: 'V' }, { q: '$R_{th}$ kaçtır?', ans: 2, unit: 'Ω' }, { q: 'Uçlar kısa devre edilirse hangi akım geçer?', ans: 6, unit: 'A' }],
      hints: ['Yükte Ohm yasasıyla her okumayı bir $(i, v)$ noktasına çevir.', 'İki nokta da $v = V_{th} - R_{th}i$ doğrusu üzerindedir.'],
      steps: [['Her durumdaki akımı, yükte Ohm yasasıyla bul.', r`i_1 = \frac{8}{4} = 2\ \text{A},\qquad i_2 = \frac{10}{10} = 1\ \text{A}`], ['1 A\'den 2 A\'e çıkmak 2 V\'a mal olur. Amper başına kayıp dirençtir.', r`R_{th} = \frac{10-8}{2-1} = 2\ \Omega`], ['1 A noktasından sıfır akıma geri git.', r`V_{th} = 10 + 2\times 1 = 12\ \text{V}`], ['Kısa devrede $v=0$.', r`I_{sc} = \frac{12}{2} = 6\ \text{A}`]],
      check_note: 'İlk okumayı sına: $12\\times\\frac{4}{4+2} = 8$ V.',
      check: () => { /* least-squares free: solve conductance form 1/v against 1/R */ const G1 = 1 / 4, G2 = 1 / 10; /* 1/v = 1/V + (r/V) G */ const m = (1 / 8 - 1 / 10) / (G1 - G2), c = 1 / 8 - m * G1; return [1 / c, m / c, 1 / m]; } },
    { level: 1, title: 'Bir bobin, iki alet', text: 'Döner bobinli bir ölçü aleti 50 µA\'de tam ölçeğe ulaşıyor. Bobin direnci 2 kΩ.',
      ask: [{ q: 'Onu 5 mA aralıklı bir ampermetre yapan şönt kaç ohmdur?', ans: 20.2, unit: 'Ω' }, { q: 'Onu 20 V aralıklı bir voltmetre yapan ön direnç kaç ohmdur?', ans: 398, unit: 'kΩ' }, { q: 'Voltmetre olarak duyarlığı nedir?', ans: 20, unit: 'kΩ/V' }],
      hints: ['Önce tam ölçekte bobinin gerilimini bul.', 'Şönt: gerilim aynı, akımın kalanı. Ön direnç: akım aynı, gerilimin kalanı.'],
      steps: [['Tam ölçekte bobin gerilimi.', r`I_gR_g = 50\ \text{µA}\times 2\ \text{k}\Omega = 0.1\ \text{V}`], ['Şöntün gerilimi de 0.1 V\'tur ve bobinin taşımadığı akımı taşır.', r`R_s = \frac{0.1\ \text{V}}{5\ \text{mA} - 0.05\ \text{mA}} = 20.2\ \Omega`], ['Voltmetre olarak toplam direnç, 20 V\'ta akımı 50 µA\'de tutmalıdır. Bobini çıkar.', r`R_m = \frac{20\ \text{V}}{50\ \text{µA}} - 2\ \text{k}\Omega = 400 - 2 = 398\ \text{k}\Omega`], ['Duyarlık, tam ölçek akımının tersidir.', r`\frac{1}{50\ \text{µA}} = 20\ \text{k}\Omega/\text{V}`]],
      check_note: '20 V aralığında aletin direnci $20\\times20 = 400$ kΩ\'dur, bu da yukarıdaki toplamla uyuşur.',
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
    { level: 1, title: 'Yük altında bir pil', text: 'Neredeyse hiç akım çekmeyen bir voltmetre bir pilde 9.0 V okuyor. 4 Ω\'luk bir direnç bağlanınca okunan değer 8.0 V\'a düşüyor.',
      fig: 'E BAT 0,0 0,3 9 name="E" flip\nr R 0,3 0,6 r name="" flip\nW 0,0 5,0\nW 0,6 5,6\nR1 R 5,0 5,6 4 name="" i="i"', alt: '4 ohmluk direnci besleyen, iç direnci r olan 9 voltluk pil',
      ask: [{ q: 'İç direnç kaçtır?', ans: 0.5, unit: 'Ω' }, { q: 'Pilin kendisini ne kadar güç ısıtır?', ans: 2, unit: 'W' }, { q: 'Bir direncin bu pilden çekebileceği en büyük güç kaçtır?', ans: 40.5, unit: 'W' }],
      hints: ['Akım yokken uç gerilimi EMK\'ya eşittir.', 'Pil bir Thévenin kaynağıdır.'],
      steps: [['Yüksüzken okunan değer EMK\'dır, yani $E = 9$ V.'], ['Akımı yük verir.', r`i = \frac{8}{4} = 2\ \text{A}`], ['Eksik 1 V içeride kaybolur.', r`r = \frac{9-8}{2} = 0.5\ \Omega`], ['Pilin içindeki ısı:', r`p = i^2r = 2^2\times0.5 = 2\ \text{W}`], ['Maksimum güç için $R = r$ olmalıdır.', r`p_{\max} = \frac{E^2}{4r} = \frac{81}{2} = 40.5\ \text{W}`]],
      check_note: 'Güç dengesi: kimya $9\\times2 = 18$ W verir, direnç 16 W çeker, 2 W pilde kalır.',
      check: ({ sim }) => { let a = 0.01, b = 5; const F = (x, R) => sim(`V1 V 0,0 0,4 9
R1 R 0,0 4,0 ${x}
R2 R 4,0 4,4 ${R}
W 0,4 4,4
GND 0,4`).dc(); for (let k = 0; k < 60; k++) { const m = (a + b) / 2; F(m, 4).p('R2') / F(m, 4).i('R2') > 8 ? a = m : b = m; } let best = 0; for (let R = 0.05; R < 5; R += 0.05) best = Math.max(best, F(a, R).p('R2')); return [a, F(a, 4).p('R1'), best]; } },
    { level: 2, title: 'İşe en uygun direnç', text: 'a ile b arasındaki $R_L$\'yi olabildiğince çok güç çekecek şekilde seç.',
      fig: 'V1 V 0,0 0,4 20 flip\nR1 R 0,0 4,0 4\nR2 R 4,0 4,4 12 flip\nI1 I 7,4 7,0 1\nW 4,0 7,0\nR3 R 7,0 11,0 2\nRL R 11,0 11,4 R_L name=""\nW 0,4 11,4\nN 11,0 a\nN 11,4 b b', alt: '4 ohma seri 20 voltluk kaynak, alttaki tele 12 ohm, yukarı bakan 1 amperlik kaynak, seri 2 ohm ve a ile b arasında R L yükü',
      ask: [{ q: '$R_L$\'nin gördüğü $V_{th}$ kaçtır?', ans: 18, unit: 'V' }, { q: '$R_L$ kaç olmalı?', ans: 5, unit: 'Ω' }, { q: 'O zaman ne kadar güç çeker?', ans: 16.2, unit: 'W' }],
      hints: ['$R_L$\'yi çıkar. 2 Ω\'luk dirençte ne kadar akım kalır?', '$R_{th}$ için: 20 V\'luk kaynağın yerine tel, 1 A\'lik kaynağın yerine boşluk gelir.'],
      steps: [['$R_L$\'yi çıkar. 2 Ω\'luk dirençten akım geçmez, bu yüzden $V_{th}$, ortadaki düğümün $v$ gerilimidir. Orada KAY:', r`\frac{20-v}{4} + 1 = \frac{v}{12}`], ['12 ile çarp ve çöz.', r`60 - 3v + 12 = v \;\Rightarrow\; v = 18\ \text{V}`], ['İki kaynağı da kapat ve a ile b\'den içeri bak.', r`R_{th} = 2 + (4\parallel12) = 2 + 3 = 5\ \Omega`, 'W 0,0 0,4\nR1 R 0,0 4,0 4\nR2 R 4,0 4,4 12\nR3 R 4,0 8,0 2\nW 0,4 8,4\nP 8,0 a r\nP 8,4 b r', 'Kaynaklar kapalı: 4 ohm paralel 12 ohm, sonra seri 2 ohm'], ['Yükü eşle ve formülü kullan.', r`R_L = 5\ \Omega,\qquad p = \frac{18^2}{4\times5} = 16.2\ \text{W}`]],
      check_note: '$R_L = 5$ Ω iken yük gerilimi 18 V\'un yarısıdır. $9^2/5 = 16.2$ W.',
      check: ({ sim }) => { const P = R => sim({ RL: R }).dc().p('RL'); const t = sim({ RL: 1e12 }).dc().v('a', 'b'); let R0 = 0, b = 0; for (let R = 1; R < 20; R += 0.01) { const q = P(R); if (q > b) { b = q; R0 = R; } } return [t, R0, b]; } },
    { level: 2, title: 'Anlaşamayan iki pil', text: '1. pilin EMK\'sı 12.6 V, iç direnci 0.1 Ω. 2. pilin EMK\'sı 12.0 V, iç direnci 0.2 Ω. Piller + ucu + uca, − ucu − uca gelecek şekilde bağlanmış ve uçlarına bir yük bağlanabiliyor.',
      fig: 'E1 BAT 0,0 0,3 12.6 flip\nr1 R 0,3 0,6 0.1 flip\nE2 BAT 5,0 5,3 12\nr2 R 5,3 5,6 0.2\nW 0,0 10,0\nW 0,6 10,6\nRL R 10,0 10,6 R_L name=""', alt: '1. pil, 2. pil ve R L yük direnci, hepsi paralel',
      ask: [{ q: 'Yük bağlı değil. Piller arasında dolaşan akım kaçtır?', ans: 2, unit: 'A' }, { q: 'O zaman uç gerilimi kaçtır?', ans: 12.4, unit: 'V' }, { q: 'Hangi yükte 2. pil ne şarj olur ne de boşalır?', ans: 2, unit: 'Ω' }],
      hints: ['Yük yokken, birbirine zıt iki EMK\'nın olduğu tek bir çevre vardır.', 'Uç gerilimi kendi EMK\'sına eşit olduğunda, ve yalnızca o zaman, 2. pilden akım geçmez.'],
      steps: [['Tek çevre. EMK\'lar birbirine zıttır, dirençler toplanır.', r`i = \frac{12.6 - 12.0}{0.1+0.2} = 2\ \text{A}`], ['Bu 2 A\'i 1. pil verir.', r`V = 12.6 - 2\times0.1 = 12.4\ \text{V}`], ['Şarj olmakta olan 2. pille kontrol et.', r`V = 12.0 + 2\times0.2 = 12.4\ \text{V}`], ['Uçlar tam 12.0 V\'tayken 2. pilden akım geçmez. O zaman her şeyi 1. pil verir.', r`i_1 = \frac{12.6-12.0}{0.1} = 6\ \text{A}`], ['Hepsi yüke gider.', r`R_L = \frac{12.0}{6} = 2\ \Omega`]],
      check_note: 'Daha büyük bir yük direncinde uç gerilimi 12 V\'un üstündedir ve 2. pil şarj olur. Daha küçüğünde 2. pil yardım etmeye başlar.',
      check: ({ sim }) => { const o = sim({ RL: 1e12 }).dc(); let a = 0.1, b = 100; for (let k = 0; k < 80; k++) { const m = Math.sqrt(a * b); sim({ RL: m }).dc().i('E2') > 0 ? b = m : a = m; } return [Math.abs(o.i('E2')), 12 + 0.2 * o.i('E2'), a]; } },
    { level: 2, title: 'Volt bölü amper tam olarak R etmez', text: 'Bilinmeyen bir $R$ direncini ölçmek için 2 Ω\'luk bir ampermetre ve 10 kΩ\'luk bir voltmetre kullanılıyor. Voltmetre doğrudan $R$\'nin uçlarında. Aletler 4.80 V ve 50.0 mA gösteriyor.',
      fig: 'V1 V 0,0 0,4 name="" flip\nM1 AM 0,0 4,0\nM2 VM 4,0 4,4 flip\nR R 8,0 8,4 R name=""\nW 4,0 8,0\nW 0,4 8,4', alt: 'Kaynak, sonra seri ampermetre, sonra paralel bağlı voltmetre ve bilinmeyen direnç',
      ask: [{ q: 'Basit $V/I$ formülü ne verir?', ans: 96, unit: 'Ω' }, { q: 'Gerçek $R$ kaçtır?', ans: 96.93, unit: 'Ω', tol: 0.003 }, { q: 'Voltmetre, ampermetre ile $R$\'nin birlikte uçlarına alınıyor. O zaman $V/I$ ne verir?', ans: 98.93, unit: 'Ω', tol: 0.003 }, { q: 'Bu direnç için hangi bağlantı daha iyidir?', options: ['birincisi', 'ikincisi'], answer: 0 }],
      hints: ['Ampermetrenin okuduğu, iki akımın toplamıdır.', 'İkinci bağlantıda voltmetre, ampermetredeki gerilim düşümünü de görür.'],
      steps: [['Düz hesabın sonucu:', r`\frac{4.80}{0.0500} = 96.0\ \Omega`], ['50 mA\'in bir kısmı voltmetreden geçti.', r`I_V = \frac{4.80\ \text{V}}{10\ \text{k}\Omega} = 0.48\ \text{mA}`], ['$R$\'den yalnızca kalanı geçti.', r`R = \frac{4.80}{50.0 - 0.48\ \text{mA}} = 96.93\ \Omega`], ['İkinci bağlantıda ampermetreden tam olarak $R$\'nin akımı geçer, ama kendi 2 Ω\'u da gerilime katılır.', r`\frac{V}{I} = R + R_A = 98.93\ \Omega`], ['Hataları karşılaştır. Birinci bağlantı daha yakın.', r`\frac{96.0-96.93}{96.93} = -\%1.0,\qquad \frac{2}{96.93} = +2.1\,\%`]],
      check_note: 'Sınır $\\sqrt{2\\times10\\,000} = 141$ Ω\'dadır. Bizim direncimiz daha küçük, bu yüzden voltmetre doğrudan onun uçlarına bağlanmalı.',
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
    { level: 3, title: '24 pili düzenlemek', text: 'Her birinin EMK\'sı 1.5 V, iç direnci 0.5 Ω olan 24 özdeş pilin var. $n$ pili seri bağlayıp bir dizi yapıyorsun, sonra 24 pilin hepsini kullanarak böyle $m$ diziyi paralel bağlıyorsun. Bu batarya 3 Ω\'luk bir yükü besliyor. Çizim, $n=3$, $m=2$ için düzeni gösteriyor.',
      fig: 'a1 BAT 0,0 0,2 name=""\na2 BAT 0,2 0,4 name=""\na3 BAT 0,4 0,6 name=""\nb1 BAT 4,0 4,2 name=""\nb2 BAT 4,2 4,4 name=""\nb3 BAT 4,4 4,6 name=""\nW 0,0 8,0\nW 0,6 8,6\nRL R 8,0 8,6 3 name=""', alt: 'Her birinde üç pil olan iki paralel dizi, 3 ohmluk bir yükü besliyor',
      ask: [{ q: 'Yük akımının olabildiğince büyük olması için her dizide kaç pil bulunmalı?', ans: 12, unit: '' }, { q: 'Bu akım kaçtır?', ans: 3, unit: 'A' }, { q: '24 pilin hepsi tek dizide olsaydı akım kaç olurdu?', ans: 2.4, unit: 'A' }],
      hints: ['Bütün bataryanın EMK\'sını ve iç direncini $n$ ve $m$ ile yaz.', 'Akım formülünün payını ve paydasını $m$ ile çarp ve $nm = 24$ kullan.', '$mR$ ile $nr$\'nin çarpımı düzene bağlı değildir. Çarpımı sabit olan iki sayının toplamı ne zaman en küçüktür?'],
      steps: [['Bir dizinin EMK\'sı $nE$, direnci $nr$\'dir. Paralel $m$ dizide EMK $nE$ olarak kalır, direnç $nr/m$\'ye düşer.', r`I = \frac{nE}{R + \dfrac{nr}{m}}`], ['Payı ve paydayı $m$ ile çarp. Pay $nmE = 24E$ olur, her düzende aynıdır.', r`I = \frac{24\,E}{mR + nr}`], ['Öyleyse paydayı küçült. İki teriminin çarpımı sabittir.', r`(mR)(nr) = 24\,Rr = 24\times3\times0.5 = 36`], ['Çarpımı sabit olan artı iki sayının toplamı, eşit olduklarında en küçüktür. Öyleyse ikisi de 6 olmalı.', r`\begin{aligned}&mR = nr = 6\\[4pt] &\Rightarrow\; m = 2,\; n = 12\end{aligned}`], ['Yerine koy.', r`I = \frac{24\times1.5}{6+6} = 3\ \text{A}`], ['Tek uzun dizide $m=1$, $n=24$.', r`I = \frac{36}{3 + 12} = 2.4\ \text{A}`]],
      check_note: '$mR = nr$ koşulu $R = nr/m$ ile aynıdır: yük, bütün bataryanın iç direncine eşittir. Bu yine maksimum güç koşuludur.',
      check: ({ sim }) => { let best = [0, 0], one = 0; for (const n of [1, 2, 3, 4, 6, 8, 12, 24]) { const m = 24 / n; let s = `RL R 0,0 0,4 3
GND 0,4
W 0,0 ${2 * m + 2},0
W 0,4 ${2 * m + 2},4
`; for (let k = 1; k <= m; k++) s += `V${k} V ${2 * k},0 ${2 * k},2 ${1.5 * n}
R${k} R ${2 * k},2 ${2 * k},4 ${0.5 * n}
`; const i = sim(s).dc().i('RL'); if (i > best[1]) best = [n, i]; if (n === 24) one = i; } return [best[0], best[1], one]; } },
    { level: 3, title: 'Halka şönt', text: 'Çok aralıklı bir ampermetre, dersteki bobin (100 µA, 1 kΩ) etrafında kurulmuş. Üç direnç her zaman bobine bağlı kalıyor, böylece bobin hep korunuyor. Akım üç ara uçtan birinden giriyor ve ortak uçtan çıkıyor. Her ara uç, yanında yazan akımda tam ölçek veriyor.',
      fig: 'G1 GAL 0,0 12,0 1k name="G"\nRa R 0,3 4,3 R_a name=""\nRb R 4,3 8,3 R_b name=""\nRc R 8,3 12,3 R_c name=""\nW 0,0 0,5.5\nW 12,0 12,5.5\nW 4,3 4,5.5\nW 8,3 8,5.5\nP 0,5.5 "ortak" b\nP 4,5.5 "100 mA" b\nP 8,5.5 "10 mA" b\nP 12,5.5 "1 mA" b', alt: 'R a, R b, R c zincirine paralel bir galvanometre. Ortak uç solda. R a\'dan, R b\'den ve R c\'den sonraki ara uçlar 100, 10 ve 1 miliamperlik aralıkları veriyor.',
      ask: [{ q: '$R_a+R_b+R_c$ kaçtır?', ans: 111.1, unit: 'Ω' }, { q: '$R_a$\'yı bul.', ans: 1.111, unit: 'Ω' }, { q: '$R_b$\'yi bul.', ans: 10, unit: 'Ω' }, { q: '$R_c$\'yi bul.', ans: 100, unit: 'Ω' }],
      hints: ['1 mA aralığında zincirin tamamı sıradan bir şönttür.', '10 mA aralığında zincirin bir kısmı şönttür, kalanı bobine seridir.', 'Ortak uçla ara uç arasındaki dirence $s$, zincirin tamamına $S$ de. “İki yolda da gerilim aynı” yaz ve aralığa bağlı olmayan bir şey ara.'],
      steps: [['**1 mA aralığı.** $S$ zinciri bobine paraleldir ve 0.9 mA taşır.', r`S = \frac{0.1\ \text{V}}{0.9\ \text{mA}} = 111.1\ \Omega`], ['**Herhangi bir $I$ aralığı.** Ortak uçtan ara uca kadar olan dirence $s$ de. Yollardan biri $s$\'dir. Öteki yol, zincirin kalanı $S-s$ ile ona seri bobindir.', r`I_g\,(R_g + S - s) = (I - I_g)\,s`, 'G1 GAL 0,0 5,0 1k name="G"\nR1 R 5,0 10,0 "S − s" name=""\nR2 R 0,3 10,3 s name="" flip\nW 0,0 0,3\nW 10,0 10,3\nW -2,1.5 0,1.5\nW 10,1.5 12,1.5\nP -2,1.5 "ortak" b\nP 12,1.5 "ara uç" b', 'S eksi s\'ye seri bobin, hepsi s\'ye paralel'], ['$I_gs$\'li terimler birbirini götürür. Kalan çok basittir.', r`I_g\,(R_g+S) = I\,s`], ['Sol taraf her aralık için aynıdır, bu yüzden $s$ aralıkla ters orantılıdır.', r`s = \frac{I_g(R_g+S)}{I} = \frac{0.1\ \text{mA}\times1111.1\ \Omega}{I} = \frac{0.1111\ \text{V}}{I}`], ['**100 mA aralığı:** burada $s = R_a$.', r`R_a = \frac{0.1111}{0.1} = 1.111\ \Omega`], ['**10 mA aralığı:** burada $s = R_a+R_b$.', r`\begin{aligned}&R_a + R_b = \frac{0.1111}{0.01} = 11.11\ \Omega\\[4pt] &\Rightarrow\; R_b = 10.0\ \Omega\end{aligned}`], ['Zincirin kalanı $R_c$\'dir.', r`R_c = 111.1 - 11.11 = 100\ \Omega`]],
      check_note: 'Formülü 1 mA aralığında sına: $s = 0.1111/0.001 = 111.1$ Ω, olması gerektiği gibi zincirin tamamı.',
      check: ({ sim }) => { const src = 'G1 R 0,0 12,0 1000\nRa R 0,3 4,3 1\nRb R 4,3 8,3 1\nRc R 8,3 12,3 1\nW 0,0 0,3\nW 12,0 12,3\nGND 0,3\nI1 I 0,6 4,6 1\nI2 I 0,8 8,8 1\nI3 I 0,10 12,10 1\nGND 0,6 0,8 0,10\nW 4,6 4,3\nW 8,8 8,3\nW 12,10 12,3';
        let x = [1, 1, 1]; const cur = q => [[0.1, 0, 0], [0, 0.01, 0], [0, 0, 0.001]].map(z => Math.abs(sim(src, { Ra: q[0], Rb: q[1], Rc: q[2], I1: z[0], I2: z[1], I3: z[2] }).dc().i('G1')));
        /* fixed-point: scale resistance from common to each tap until the coil current is 100 uA on every range */
        let s = [1, 10, 100]; for (let k = 0; k < 400; k++) { const c = cur([s[0], s[1] - s[0], s[2] - s[1]]); s = s.map((v, j) => v * Math.pow(1e-4 / c[j], 0.8)); } x = [s[0], s[1] - s[0], s[2] - s[1]]; return [s[2], ...x]; } },
    { level: 4, title: 'Sonsuz pil zinciri', text: 'Bir zincir eşit halkalardan kurulmuş. Her halkada 1 Ω\'a seri 3 V\'luk bir pil, ardından ortak tele inen 6 Ω\'luk bir direnç var. Çizim son üç halkayı gösteriyor. Zincir sola doğru o kadar uzun sürüyor ki öteki ucunun bir önemi kalmıyor. a ve b çıkış uçları sağda.',
      fig: 'T -1.2,0 "···"\nT -1.2,4 "···"\nE3 BAT 3,0 0,0 3 name=""\nr3 R 3,0 6,0 1 name=""\ns3 R 6,0 6,4 6 name=""\nE2 BAT 9,0 6,0 3 name=""\nr2 R 9,0 12,0 1 name=""\ns2 R 12,0 12,4 6 name=""\nE1 BAT 15,0 12,0 3 name=""\nr1 R 15,0 18,0 1 name=""\ns1 R 18,0 18,4 6 name=""\nW 0,4 20,4\nW 18,0 20,0\nP 20,0 a r\nP 20,4 b r', alt: 'Uzun bir zincirin üç halkası. Her halkada artı ucu sağa bakan 3 voltluk bir pil, seri 1 ohmluk bir direnç, sonra ortak tele inen 6 ohmluk bir direnç var. a ve b uçları sağda.',
      ask: [{ q: 'a ve b uçlarındaki $R_{th}$\'yi bul.', ans: 2, unit: 'Ω' }, { q: 'a ve b uçlarındaki $V_{th}$\'yi bul.', ans: 6, unit: 'V' }, { q: 'a ve b\'ye bağlanan bir yükün çekebileceği en büyük güç kaçtır?', ans: 4.5, unit: 'W' }, { q: 'Bu yük bağlı. Uçlara en yakın pilden ne kadar akım geçer?', ans: 2, unit: 'A' }, { q: 'Uçlardan çok uzaktaki bir pilden ne kadar akım geçer?', ans: 3, unit: 'A' }],
      hints: ['Sonsuz zincir, son halkasını çıkarsan da aynı görünür. Bu yüzden son halkanın solundaki kutunun $V_{th}$ ve $R_{th}$ değerleri, bütün zincirinkilerle aynıdır.', 'O kutunun yerine Thévenin devresini koy, bir halka ekle ve Thévenin eşdeğerini yeniden bul. Başladığın şeyi geri almayı şart koş.', 'Son soru için bir 6 Ω\'luk direncin gerilimine $v$ de. Zincirin uç doğrusunu kullanarak bir soldaki 6 Ω\'luk direncin gerilimini bul. Bunu bir kez yap ve orana bak.'],
      steps: [
        ['Son halkayı kes. Geriye yine sonsuz bir zincir kalır, bu yüzden onun eşdeğeri de bütün zincirinki gibi $V$, $x$\'tir. Burada $x$, $R_{th}$ yerine duruyor.', null, 'V1 V 0,0 0,4 V name="" flip\nR1 R 0,0 4,0 x name=""\nE1 BAT 7,0 4,0 3 name=""\nr1 R 7,0 10,0 1 name=""\ns1 R 10,0 10,4 6 name=""\nW 0,4 13,4\nW 10,0 13,0\nP 13,0 a r\nP 13,4 b r', 'Zincirin kalanı yerine V kaynağı ve x direnci konmuş, ardından bir halka geliyor'],
        ['**Direnç.** Bütün kaynakları kapat. a ve b\'den bakınca 6 Ω, $x + 1$\'e paraleldir. Bu yine $x$ olmalıdır.', r`x = \frac{6\,(x+1)}{x+7}`],
        ['Çarpıp aç. Bu ikinci dereceden bir denklemdir ve burada yalnızca artı kök direnç olabilir.', r`\begin{aligned}&x^2 + x - 6 = 0\\[4pt] &\Rightarrow\; (x-2)(x+3) = 0\\[4pt] &\Rightarrow\; R_{th} = 2\ \Omega\end{aligned}`],
        ['**Gerilim.** a ve b açıkken $V$ kaynağı ile 3 V\'luk pil, $x + 1 + 6 = 9$ Ω\'luk tek bir çevrede birlikte çalışır. Çıkış, 6 Ω\'luk dirence düşen paydır ve yine $V$ olmalıdır.', r`V = (V+3)\,\frac{6}{9}`],
        ['Çöz.', r`3V = 2V + 6 \;\Rightarrow\; V_{th} = 6\ \text{V}`],
        ['**Maksimum güç** için 2 Ω\'luk yük gerekir.', r`p_{\max} = \frac{6^2}{4\times2} = 4.5\ \text{W}`],
        ['**En yakın pil.** Bu yükle uçlar 6 V\'un yarısında, yani 3 V\'tadır. Pil hem yükü hem de 6 Ω\'luk direnci besler.', r`i_1 = \frac{3}{2} + \frac{3}{6} = 2\ \text{A}`],
        ['**Sola doğru.** 6 Ω\'luk direncinin gerilimi $v$ olan herhangi bir halka al. Zincirin buraya kadarki kısmı $v = 6 - 2i$ doğrusuna uyar, yani sağa $i = (6-v)/2$ gönderir. Son pili 6 Ω\'luk direnci de besler.', r`i_{\text{pil}} = \frac{6-v}{2} + \frac{v}{6} = 3 - \frac{v}{3}`],
        ['Pil ve onun 1 Ω\'u boyunca KGY, bir soldaki 6 Ω\'luk direncin $v\'$ gerilimini verir.', r`v' = v + 1\cdot i_{\text{pil}} - 3 = v - \frac{v}{3} = \frac{2}{3}\,v`],
        ['Sola atılan her adım gerilimi 2/3 ile çarpar: 3 V, 2 V, 1.33 V, … Gerilim sıfıra doğru söner. Uzakta $v \\to 0$ olur, bu yüzden akım bir değere oturur.', r`i_{\text{pil}} \to 3 - 0 = 3\ \text{A}`],
      ],
      check_note: 'Uçtan uzakta her pil yalnızca kendi 1 Ω\'luk direncini besler: $3\\text{ V}/1\\ \\Omega = 3$ A. Orada 6 Ω\'luk dirençlerden akım geçmez.',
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
