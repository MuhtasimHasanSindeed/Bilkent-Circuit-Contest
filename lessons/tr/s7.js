/* Generated from ../s7.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
/* the lesson lamp: i = 20 sqrt(v) mA */
const lamp = (V, R, k = 20) => { const a = R * k / 1000, x = (-a + Math.sqrt(a * a + 4 * V)) / 2; return { v: x * x, i: k * x }; };
const bis = (f, a, b) => { for (let k = 0; k < 90; k++) { const m = (a + b) / 2; f(m) > 0 ? b = m : a = m; } return a; };
const tri = (A, T) => [[0, 0], [T / 4, A], [3 * T / 4, -A], [T, 0]];
BCC.lesson({
  id: 's7',
  intro: 'Bazı elemanlar Ohm yasasına uymaz. Bu derste bunlardan ikisi, ideal diyot ve lamba, önceki derslerde görülen yasalarla incelenmektedir. Son bölümde 1. Turun tamamı için bir çalışma planı verilmektedir.',
  goals: [
    'Eleman doğrusal olmadığında hangi yasaların geçerli kaldığını, hangi kısa yolların geçersiz olduğunu belirlemek',
    'İdeal bir diyodun iletimde mi, kesimde mi olduğunu belirlemek ve bunu kanıtlamak',
    'İki veya üç diyotlu devreleri çözmek ve çıkışın girişe göre grafiğini çizmek',
    'Bir lambanın çalışma noktasını grafikten, tablodan veya formülden bulmak',
    'Karekök içeren bir yasayı ikinci dereceden denkleme dönüştürmek ve doğru kökü seçmek',
    '1. Turdaki her soru için uygun yöntemi hızla seçmek ve 120 dakikayı verimli kullanmak',
  ],
  prereqs: [
    { title: 'İkinci dereceden denklemin kök formülü', body: [
      '$x^2 + bx = c$ biçimindeki bir denklem, tam kareye tamamlanarak çözülebilir.',
      { derive: [
        [r`x^2 + bx + \frac{b^2}{4} = c + \frac{b^2}{4}`, 'Denklemin iki tarafına aynı sayı eklenir. Bu sayı, sol taraf tam kare olacak biçimde seçilir.'],
        [r`\left(x+\frac b2\right)^2 = c + \frac{b^2}{4}`, 'Doğrulamak için parantez açılır.'],
        [r`x = -\frac b2 \pm\sqrt{c + \frac{b^2}{4}}`, 'Karekök alınır. Her iki işaret de denklemin bir çözümünü verir.'],
      ] },
      'Örnek: $x^2 + 5x = 14$. Buradan $x = -2.5 \\pm \\sqrt{14 + 6.25} = -2.5\\pm4.5$ elde edilir; yani $x = 2$ veya $x = -7$ olur. Bir devrede genellikle köklerden yalnızca birinin fiziksel anlamı vardır.',
      { ask: { q: '$x^2 + 4x = 12$ denklemini çözünüz. Pozitif kök kaçtır?', ans: 2, unit: '', why: '$x = -2+\\sqrt{12+4} = -2+4 = 2$. Sağlama: $4 + 8 = 12$.' } },
    ] },
    { title: 'Karekök bağıntısının tersi', body: [
      '$i = k\\sqrt v$ bağıntısında iki tarafın karesi alınırsa $i^2 = k^2v$, buradan da $v = (i/k)^2$ bulunur. İki ifade aynı eğriyi gösterir. $v$ biliniyorsa birincisi, $i$ biliniyorsa ikincisi kullanılır.',
      '$\\sqrt4 = 2$ olduğundan, gerilim dört katına çıktığında akım yalnızca iki katına çıkar.',
    ] },
    { title: 'İki grafiğin kesişme noktası', body: [
      'Bir koşula göre $(v, i)$ noktası A eğrisi üzerinde, başka bir koşula göre B eğrisi üzerinde bulunsun. Her iki koşul da sağlanmalıdır; bu nedenle çözüm, eğrilerin **kesiştiği** noktadır. İki bilinmeyenli iki denklemin çözülmesi de aynı anlama gelir.',
      'Bir doğruyu çizmek için iki nokta yeterlidir. En kolay bulunan iki nokta, doğrunun eksenleri kestiği noktalardır: $i = 0$ alınarak $v$, ardından $v = 0$ alınarak $i$ bulunur.',
    ] },
    { title: 'Çelişki yoluyla kanıt', body: [
      'Bir kapı ya açıktır ya da kapalıdır. Kapının açık olduğu varsayılsın. Bu varsayım imkânsız bir sonuca götürüyorsa yanlıştır; dolayısıyla kapı kapalıdır. Diyotlarda da aynı mantık kullanılır: bir durum varsayılır, hesap yapılır ve sonucun imkânsız bir değer içerip içermediğine bakılır.',
    ] },
  ],
  sections: [
    { title: 'Doğrusal olmayan elemanların farkı', body: [
      'Gerilimi iki katına çıktığında akımı da iki katına çıkan ve gerilimler toplandığında bu gerilimlere karşılık gelen akımları da toplanan eleman **doğrusaldır**. $i = v/R$ olduğundan direnç her iki koşulu da sağlar.',
      'Şimdi küçük bir akkor telli lamba ele alınsın. Bu derste tek bir lamba modeli kullanılır; $v$ volt cinsindendir:',
      { eq: r`i = 20\sqrt{v}\ \ \text{mA}` },
      { table: [['Gerilim', '1 V', '4 V', '9 V', '16 V'], ['Akım', '20 mA', '40 mA', '60 mA', '80 mA'], ['$v/i$', '50 Ω', '100 Ω', '150 Ω', '200 Ω']] },
      'Eğrinin bükülmesinin nedeni şudur: Güç arttıkça lambanın teli daha çok ısınır. Sıcak metalde atomlar daha şiddetli titreşir ve elektronların hareketini zorlaştırır; bu nedenle direnç artar. Akım yine artar, ancak giderek daha yavaş artar.',
      { plot: { x: [0, 16], y: [0, 100], xl: 'v (V)', yl: 'i (mA)', alt: 'Lamba eğrisi önce dik biçimde yükselmekte, sonra yatıklaşmaktadır. Başlangıç noktasından çizilen bir kiriş ve bir teğet, 4 volt, 40 miliamper noktasından geçmektedir.', series: [{ name: 'lamba', f: v => 20 * Math.sqrt(Math.max(v, 0)) }, { name: 'kiriş, 100 Ω', pts: [[0, 0], [10, 100]], dash: 1 }, { name: 'teğet, 200 Ω', pts: [[0, 20], [16, 100]], dash: 1 }], marks: [{ x: 4, y: 40, label: '4 V, 40 mA', side: 'l' }] }, cap: 'Aynı noktada iki farklı “direnç”. Kiriş $v/i$ oranını verir. Teğet ise akımın küçük bir gerilim değişimine nasıl karşılık verdiğini gösterir.' },
      { h: 'İki farklı direnç tanımı' },
      { derive: [
        [r`R_{\text{statik}} = \frac{v}{i} = \frac{4\ \text{V}}{40\ \text{mA}} = 100\ \Omega`, '**Statik direnç**, kirişin amper başına volt olarak okunan eğimidir. Güç hesabında ve elemanın o andaki durumunu belirtmek için kullanılır.'],
        [r`\begin{aligned}&v = \left(\frac{i}{k}\right)^2\\[4pt] &\Rightarrow\; v+\Delta v = \frac{i^2 + 2i\,\Delta i + (\Delta i)^2}{k^2}\end{aligned}`, 'Şimdi akım çok küçük bir $\\Delta i$ kadar değiştirilir ve gerilimin nasıl değiştiği incelenir. Buradaki $k$, lambanın bağıntısındaki 20 mA değeridir.'],
        [r`\frac{\Delta v}{\Delta i} \approx \frac{2i}{k^2} = 2\,\frac{v}{i}`, '$v = i^2/k^2$ ifadesi çıkarılır ve çok küçük olan $(\\Delta i)^2$ terimi ihmal edilir. Son biçimde $v = i^2/k^2$ bağıntısı bir kez daha kullanılmıştır.'],
        [r`R_{\text{eğim}} = 200\ \Omega`, 'Bu lambada **eğim direnci** her zaman statik direncin iki katıdır. Sıradan bir dirençte ise ikisi birbirine eşittir.'],
      ], title: 'Statik direnç ve eğim direnci' },
      { h: 'Geçerli kalan ve geçerliliğini yitiren kurallar' },
      { table: [['Geçerli kalanlar', 'Genel olarak geçerli olmayanlar'], ['KAY ve KGY', 'sabit bir $R$ ile $i = v/R$'], ['$p = vi$ ve güç dengesi', 'süperpozisyon'], ['devrenin **doğrusal olan geri kalanı** için Thévenin', 'lambanın $R_{eq}$ formülünde bir direnç gibi kullanılması'], ['paralel elemanlarda ortak gerilim, seri elemanlarda ortak akım', '“kaynak iki katına çıkarsa bütün değerler iki katına çıkar”']] },
      'KAY ve KGY, yükün ve enerjinin korunumundan kaynaklandıkları için geçerli kalır. Bu yasalar elemanların yapısına bağlı değildir.',
      'Süperpozisyonun geçerli olmadığı kısa bir hesapla gösterilebilir. Ele alınan lamba 1 V\'ta 20 mA, 4 V\'ta 40 mA çeker. Süperpozisyon geçerli olsaydı lamba $1+4 = 5$ V\'ta 60 mA çekerdi. Gerçek değer ise $20\\sqrt5 = 44.7$ mA\'dir.',
      { trap: 'Bir lambanın belirli bir gerilimdeki direnci, başka bir gerilimde kullanılmamalıdır. 4 V\'ta direnci 100 Ω olan bir lambanın 12 V\'taki direnci 100 Ω **değildir**.' },
      { ask: { q: 'Yukarıdaki lamba 9 V\'ta çalışırken gerilim 36 V\'a çıkarılıyor. Lambanın **gücü** kaç katına çıkar?', ans: 8, unit: '', why: 'Akım iki katına, gerilim dört katına çıkar. Buna göre $p = vi$ gücü $2\\times4 = 8$ katına çıkar. Eleman bir direnç olsaydı bu oran 16 olurdu.' } },
    ] },
    { title: 'İdeal diyot', body: [
      '**Diyot**, akımı yalnızca bir yönde geçirir. Semboldeki üçgen, akımın akabileceği yönü gösterir. Çizgi, akımın çıktığı uçtadır. Akımın girdiği uca **anot**, çizginin bulunduğu uca **katot** denir.',
      '**İdeal** diyot, kayıpsız ve kendiliğinden çalışan bir anahtar gibi davranır:',
      { table: [['Durum', 'Eşdeğeri', 'Bilinen', 'Kontrol edilecek koşul'], ['**İletimde**', 'kısa devre', '$v = 0$', '$i \\ge 0$'], ['**Kesimde**', 'açık devre', '$i = 0$', '$v \\le 0$']] },
      'Burada $v$ geriliminin + ucu anottadır; $i$ akımı anottan katoda doğru akar.',
      { plot: { x: [-6, 4], y: [-2, 10], xl: 'v, anot ile katot arasındaki gerilim (V)', yl: 'i (mA)', alt: 'İdeal diyot eğrisi: negatif gerilim ekseni boyunca akım sıfırdır; sıfır gerilimde ise eğri akım ekseni boyunca dik olarak yükselir.', series: [{ pts: [[-6, 0], [0, 0], [0, 10]] }], marks: [{ x: -3, y: 0, label: 'kesimde', side: 't' }, { x: 0, y: 6, label: 'iletimde', side: 'r' }] }, cap: 'Eğri, başlangıç noktasında bir köşe oluşturarak birleşen iki doğru parçasından oluşur. Parçaların her biri tek başına doğrusaldır. Diyodu doğrusal olmayan bir eleman yapan bu köşedir.' },
      'Eğrinin her noktasında $vi$ çarpımı sıfırdır. Buna göre ideal diyot hiç güç çekmez.',
      { live: 'V1 V 0,0 0,4 10 flip\nD1 D 0,0 4,0\nR1 R 4,0 4,4 2k\nW 0,4 4,4\nGND 0,4\nV2 V 9,0 9,4 10 flip\nD2 D 13,0 9,0\nR2 R 13,0 13,4 2k\nW 9,4 13,4\nGND 9,4', novolts: true, alt: 'Solda: 10 voltluk kaynak, akımı kaynaktan dirence doğru geçirecek yönde bağlanmış diyot ve 2 k\'lik direnç; devreden akım geçmektedir. Sağda: aynı devrede diyot ters çevrilmiştir ve akım yoktur.', cap: 'Solda diyot iletimdedir; 10 V\'un tamamı direncin uçları arasındadır ve devreden 5 mA geçer. Sağda diyot ters çevrilmiştir. Diyot kesimde olduğundan akım geçmez ve 10 V\'un tamamı diyodun uçları arasındadır.' },
      'Gerçek diyotların iletime geçmesi için küçük bir gerilim gerekir ve karakteristikleri düzgün bir eğridir. 1. Turda yalnızca ideal model kullanılır; bu derste de aynı model esas alınmıştır.',
      { trap: 'Kesimdeki bir diyot için $v = 0$ yazılmamalıdır. Sıfır olan, diyodun **akımıdır**. Diyodun gerilimi ise pozitif olmamak koşuluyla devrenin geri kalanı tarafından belirlenir.' },
      { ask: { q: 'Yukarıda sağdaki devrede diyodun gerilimi (anot eksi katot) kaç volttur?', ans: -10, unit: 'V', why: 'Akım geçmediğinden direncin gerilimi 0 V\'tur. Anot 0 V\'ta, katot 10 V\'tadır.' } },
    ] },
    { title: 'Varsayım, çözüm ve kontrol yöntemi', body: [
      'Bir diyodun yalnızca iki durumu vardır ve her iki durumda da devre doğrusaldır. Ancak diyodun hangi durumda olduğu başlangıçta bilinmez. Bu nedenle önce bir durum varsayılır, ardından varsayımın doğruluğu devrenin çözümüyle denetlenir.',
      '1. **Varsayım:** Her diyot için bir durum varsayılır. İletimdeki diyotların yerine kısa devre, kesimdeki diyotların yerine açık devre konur.\n2. **Çözüm:** Kalan devre çözülür. Bu devrede yalnızca dirençler ve kaynaklar bulunur.\n3. **Kontrol:** Her diyot kontrol edilir. İletimdeki diyotta $i\\ge0$, kesimdeki diyotta $v\\le0$ olmalıdır.\n4. Bütün koşullar sağlanıyorsa çözüm tamamdır. Koşullardan biri sağlanmıyorsa varsayım yanlıştır; varsayım değiştirilir ve işlem baştan yapılır.',
      { h: 'Sağlanmayan koşulun varsayımı çürütmesi' },
      'Diyodun iletimde olduğu varsayılsın ve $i = -2$ mA bulunsun. İletimdeki bir diyot negatif akım taşıyamaz; dolayısıyla varsayım kendisiyle çelişir. Devrede tek diyot varsa geriye tek durum kalır: diyot kesimdedir. Bu eksiksiz bir kanıttır, ancak gerilimleri bulmak için ikinci bir hesap gerekir.',
      'Bütün koşullar sağlanıyorsa KAY\'ı, KGY\'yi ve bütün eleman bağıntılarını sağlayan gerilimler ve akımlar bulunmuş demektir. Bu dersteki gibi dirençlerden, kaynaklardan ve ideal diyotlardan oluşan devrelerin böyle tek bir çözümü vardır. Bu nedenle başka bir çözüm aramaya gerek yoktur.',
      { h: 'Tek diyotlu devreler için kısa yol' },
      'Diyot devreden çıkarılır ve açık kalan iki uç incelenir. Devrenin geri kalanı doğrusal olduğundan bir Thévenin eşdeğeri vardır. $V_{th}$, anot ile katot arasında, + ucu anotta olacak biçimde ölçülür.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nD1 D 5,0 5,4 name="" i="i"\nW 0,4 5,4', alt: 'Thévenin kaynağı ve uçlarına bağlı diyot; anot üsttedir.' },
      { derive: [
        [r`V_{th} > 0 \;\Rightarrow\; \text{iletimde},\quad i = \frac{V_{th}}{R_{th}}`, 'Diyodun iletimde olduğu varsayılır: diyot kısa devredir ve $i = V_{th}/R_{th}$ olur. Akım pozitif olduğundan koşul sağlanır.'],
        [r`V_{th} < 0 \;\Rightarrow\; \text{kesimde},\quad v = V_{th}`, 'Diyodun kesimde olduğu varsayılır: akım geçmediğinden $V_{th}$ geriliminin tamamı diyodun uçları arasındadır. Bu gerilim negatif olduğundan koşul sağlanır.'],
      ] },
      { key: 'Tek diyotlu devrede diyot çıkarılır ve anot ile katot arasındaki açık devre gerilimi bulunur. **Gerilim pozitifse diyot iletimde, negatifse kesimdedir.**' },
      { example: 'diyodun durumunun belirlenmesi', text: 'a ve b düğümlerinin gerilimlerini ve diyot akımını bulunuz.', fig2: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 4k\nR2 R 4,0 4,4 2k flip\nD1 D 4,0 9,0\nR3 R 9,0 14,0 3k\nV2 V 14,0 14,4 6\nW 0,4 14,4\nN 4,0 a t\nN 9,0 b t\nGND 0,4', alt: '12 voltluk kaynak 4 k üzerinden a düğümüne bağlıdır; a ile toprak arasında 2 k, a\'dan b\'ye doğru bir diyot, b ile 6 voltluk kaynak arasında 3 k vardır.', steps: [
        ['Diyot devreden çıkarılır. Sol tarafta basit bir gerilim bölücü kalır.', r`v_a = 12\times\frac{2}{4+2} = 4\ \text{V}`, 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 4k\nR2 R 4,0 4,4 2k flip\nW 4,0 5.5,0\nW 7.5,0 9,0\nR3 R 9,0 14,0 3k\nV2 V 14,0 14,4 6\nW 0,4 14,4\nP 5.5,0 a t\nP 7.5,0 b t\nGND 0,4', 'Diyodu çıkarılmış devre; a ile b arası açık devredir.'],
        ['Sağ tarafta akım geçmez; bu nedenle 3 kΩ\'luk dirençte gerilim düşümü olmaz.', r`v_b = 6\ \text{V}`],
        ['Anot ile katot arasındaki açık devre gerilimi negatiftir; dolayısıyla diyot kesimdedir.', r`v_a - v_b = 4 - 6 = -2\ \text{V}`],
        ['Kesimdeki diyot açık devre olduğundan, bulunan gerilimler aynı zamanda sonuçtur. Diyot akımı 0\'dır.', r`v_a = 4\ \text{V},\quad v_b = 6\ \text{V},\quad i = 0`],
        ['Diyodun iletimde olduğu varsayılsaydı a ve b tek bir düğüm oluştururdu. Bu durumda KAY, mA ve kΩ birimleriyle şu denklemi verir:', r`\begin{aligned}&\frac{12-v}{4} = \frac v2 + \frac{v-6}{3}\\[4pt] &\Rightarrow\; v = \frac{60}{13} = 4.62\ \text{V}\end{aligned}`],
        ['Bu durumda a\'dan b\'ye doğru akan diyot akımı negatif çıkar. Bu sonuç “iletimde” varsayımıyla çelişir ve diyodun kesimde olduğunu bir kez daha kanıtlar.', r`i = \frac{4.62-6}{3} = -0.46\ \text{mA}`],
      ] },
      { explore: { title: 'Diyodun iletime geçtiği eşik gerilimi', text: 'Aynı devrede $V_1$ ayarlanabilir bir kaynaktır. Diyodun iletime geçtiği kaynak gerilimini bulunuz.',
        params: [{ k: 'V', label: '$V_1$', min: 0, max: 36, step: 1, val: 12, unit: 'V' }],
        circuit: p => `V1 V 0,0 0,4 ${p.V} flip
R1 R 0,0 4,0 4k
R2 R 4,0 4,4 2k flip
D1 D 4,0 8,0
R3 R 8,0 12,0 3k
V2 V 12,0 12,4 6
W 0,4 12,4
N 4,0 a t
N 8,0 b t
GND 0,4`, novolts: true, alt: 'Gerilim bölücü, a\'dan b\'ye doğru bağlı diyot ve 3 k\'lik seri dirence sahip 6 voltluk kaynak',
        read: (p, s) => { const d = s.dc(), i = d.i('D1'); return [['$v_a$', d.v('a'), 'V'], ['$v_b$', d.v('b'), 'V'], ['Diyot akımı', i < 1e-9 ? '0' : i, 'A'], ['Diyot', i > 1e-9 ? 'iletimde' : 'kesimde']]; },
        note: p => p.V < 18 ? `Diyot olmasaydı a düğümünün gerilimi ${+(p.V / 3).toFixed(2)} V olurdu. Bu değer 6 V'tan küçük olduğundan diyot kesimdedir.` : p.V === 18 ? 'Tam eşik durumu: 18 V ÷ 3 = 6 V olduğundan iki tarafın gerilimi eşittir. Diyodun ne akımı ne de gerilimi vardır. Bu noktada her iki durum da geçerlidir.' : `Diyot olmasaydı a düğümünün gerilimi ${+(p.V / 3).toFixed(2)} V olurdu. Bu değer 6 V'tan büyük olduğundan diyot iletimdedir; a ve b aynı gerilimdedir.` } },
      { ask: { q: 'Bir diyodun kesimde olduğu varsayılmış ve anot ile katot arasında 3 V bulunmuştur. Bundan hangi sonuç çıkar?', options: ['Diyot kesimdedir ve gerilimi 3 V\'tur', 'Varsayım yanlıştır; diyot iletimdedir', 'Devrenin çözümü yoktur'], answer: 1, why: 'Kesimdeki bir diyodun gerilimi ancak sıfır veya negatif olabilir. Diyodun iletimde olduğu varsayılmalı ve devre yeniden çözülmelidir.', wrong: ['İdeal bir diyot, ileri yöndeki bir gerilim altında kesimde kalamaz.', , 'Devrenin bir çözümü vardır. Yalnızca başlangıçta yanlış durum varsayılmıştır.'] } },
    ] },
    { title: 'İki, üç ve daha çok diyotlu devreler', body: [
      'İki diyot için dört, üç diyot için sekiz farklı durum birleşimi vardır. Bunların tümü denenebilir, ancak iyi bir ilk tahmin çoğu zaman bu işlemi gereksiz kılar. Sık karşılaşılan bir bağlantı biçiminde ise sonuç doğrudan görülebilir.',
      { h: 'En yüksek veya en düşük girişin seçilmesi' },
      { fig: 'P 0,0 A l\nD1 D 0,0 4,0\nP 0,3 B l\nD2 D 0,3 4,3\nW 4,0 4,3 6,3\nR1 R 4,3 4,7 R name=""\nGND 4,7\nP 6,3 "v_o" r\nT 3,9.2 "en yüksek giriş"\nP 12,0 A l\nD3 D 16,0 12,0\nP 12,3 B l\nD4 D 16,3 12,3\nW 16,0 16,3 18,3\nR2 R 16,3 16,7 R name=""\nP 16,7 "+10 V" b\nP 18,3 "v_o" r\nT 15.5,9.2 "en düşük giriş"', alt: 'Solda: A ve B girişleri, katotları birleştirilmiş iki diyodun anotlarına bağlıdır; ortak uç ile toprak arasında bir direnç vardır. Sağda: diyotlar ters çevrilmiş, anotlar birleştirilmiştir; ortak uç bir dirençle artı 10 volta bağlıdır.' },
      '**Soldaki devre.** Katotlar birleştirilmiştir. A girişi 8 V\'ta, B girişi 5 V\'ta olsun. B\'ye bağlı diyodun iletimde olduğu varsayılırsa çıkış 5 V olur ve kesimdeki 1. diyodun gerilimi $8-5 = +3$ V çıkar. Bu ise imkânsızdır. Dolayısıyla 1. diyot iletimdedir, çıkış 8 V\'tur ve 2. diyot $5 - 8 = -3$ V ile kesimdedir.',
      '**Sağdaki devre.** Anotlar birleştirilmiştir ve direnç, çıkışı yüksek gerilime bağlar. Aynı akıl yürütme ters yönde uygulanırsa çıkışı en düşük girişin belirlediği görülür.',
      { key: '**Katotlar** birleştirilmiş ve direnç daha düşük bir gerilime bağlanmışsa çıkış **en yüksek** girişe eşittir. **Anotlar** birleştirilmiş ve direnç daha yüksek bir gerilime bağlanmışsa çıkış **en düşük** girişe eşittir.' },
      'Girişler yalnızca “yüksek” (10 V) veya “düşük” (0 V) değerlerini alıyorsa soldaki devrenin çıkışı “A **veya** B yüksek”, sağdaki devrenin çıkışı “A **ve** B yüksek” olduğunda yüksektir. Basit mantık kapıları bu yolla kurulabilir.',
      { explore: { title: 'Diyotlu seçici devre', text: 'İki giriş gerilimini ayarlayınız, ardından diyotların yönünü değiştiriniz.',
        params: [{ k: 'g', label: 'Bağlantı türü', options: [['katotlar birleşik, direnç toprağa bağlı', 0], ['anotlar birleşik, direnç +10 V\'a bağlı', 1]], val: 0 }, { k: 'A', label: 'A girişi', min: 0, max: 10, step: 1, val: 8, unit: 'V' }, { k: 'B', label: 'B girişi', min: 0, max: 10, step: 1, val: 5, unit: 'V' }],
        circuit: p => `VA V -4,0 -4,7 ${p.A} name="V_A" flip
W -4,0 0,0
VB V 0,3 0,7 ${p.B} name="V_B" flip
` + (p.g ? 'D1 D 4,0 0,0\nD2 D 4,3 0,3\nR1 R 4,3 8,3 2k\nVS V 8,3 8,7 10\nW 4,0 4,3\nW -4,7 8,7' : 'D1 D 0,0 4,0\nD2 D 0,3 4,3\nR1 R 4,3 4,7 2k\nW 4,0 4,3\nW -4,7 4,7') + '\nGND 0,7\nN 4,3 o r', novolts: true, alt: 'A ve B kaynakları, diyotlar üzerinden ortak o çıkış düğümüne bağlıdır; bu düğüme bir direnç de bağlıdır.',
        read: (p, s) => { const d = s.dc(), on = n => (d.i(n) > 1e-9 ? 'iletimde' : 'kesimde'); return [['Çıkış $v_o$', d.v('o'), 'V'], ['$D_1$ (A girişi)', on('D1')], ['$D_2$ (B girişi)', on('D2')]]; },
        note: p => p.A === p.B ? 'Girişler eşit olduğunda çıkış da aynı gerilimdedir. Akımın iki diyot arasında nasıl paylaşıldığı ideal modelle belirlenemez.' : p.g ? `Çıkış gerilimini düşük olan giriş (${Math.min(p.A, p.B)} V) belirler.` : `Çıkış gerilimini yüksek olan giriş (${Math.max(p.A, p.B)} V) belirler.` } },
      { h: 'Kollarında direnç bulunan diyotlu devreler' },
      'Diyot kollarında direnç varsa bu kural tek başına yeterli değildir. Bu durumda varsayım, çözüm ve kontrol yöntemi uygulanır.',
      { example: 'iki diyotlu bir devrede çelişki', text: 'n düğümünün gerilimini ve her iki diyodun akımını bulunuz.', fig2: 'P 0,0 "+12 V" l\nR1 R 0,0 5,0 6k\nD2 D 5,0 5,4\nGND 5,4\nD1 D 5,0 9,0\nR2 R 9,0 14,0 3k\nP 14,0 "−12 V" r\nN 5,0 n t\nN 9,0 x t', alt: 'Artı 12 voltluk kaynak 6 k üzerinden n düğümüne bağlıdır. 2. diyot n\'den toprağa, 1. diyot n\'den x\'e doğru bağlıdır. x ile eksi 12 volt arasında 3 k vardır.', steps: [
        ['**Birinci varsayım: her iki diyot da iletimdedir.** Bu durumda n toprağa, x de n\'ye bağlanmış olur; her iki düğüm de 0 V\'tadır.', r`i_{R1} = \frac{12-0}{6} = 2\ \text{mA},\qquad i_{D1} = i_{R2} = \frac{0-(-12)}{3} = 4\ \text{mA}`],
        ['n düğümüne KAY uygulanarak $D_2$\'nin akımı bulunur.', r`i_{D2} = 2 - 4 = -2\ \text{mA}`],
        ['İletimdeki bir diyodun akımı negatif olamaz. Bu nedenle bu birleşim geçersizdir.'],
        ['**İkinci varsayım: $D_1$ iletimde, $D_2$ kesimdedir.** Geriye +12 V ile −12 V arasında tek bir çevre kalır.', r`i = \frac{12-(-12)}{6+3} = 2.67\ \text{mA}`, 'P 0,0 "+12 V" l\nR1 R 0,0 5,0 6k\nW 5,0 9,0\nR2 R 9,0 14,0 3k\nP 14,0 "−12 V" r\nN 7,0 "n = x" t', '1. diyodun yerine kısa devre konmuş, 2. diyot çıkarılmıştır: artı ve eksi 12 volt arasında 6 k ve 3 k seri bağlıdır.'],
        ['n düğümünün gerilimi:', r`v_n = 12 - 6\times2.67 = -4\ \text{V}`],
        ['**Kontrol.** $D_1$\'in akımı +2.67 mA\'dir; koşul sağlanır. $D_2$\'nin anot ile katot arasındaki gerilimi $-4 - 0 = -4$ V\'tur; koşul sağlanır. Her iki koşul da sağlandığından çözüm budur.'],
      ] },
      { trap: 'Birden çok diyot bulunan bir devrede bir koşulun sağlanmaması, yalnızca **bu birleşimin** yanlış olduğunu kanıtlar. Diğer diyotların durumlarının da değişmesi gerekebilir. Devre baştan çözülmeli ve bütün diyotlar yeniden kontrol edilmelidir.' },
      { ask: { q: '2 V, 7 V ve 4 V\'luk üç giriş, üç diyodun anotlarına bağlıdır. Katotlar birleştirilmiştir ve ortak uç bir dirençle toprağa bağlıdır. Çıkış gerilimi kaç volttur?', ans: 7, unit: 'V', why: 'Katotlar birleştirildiği için çıkışı en yüksek giriş belirler. Diğer iki diyodun gerilimleri −5 V ve −3 V\'tur; bu diyotlar kesimdedir.' } },
    ] },
    { title: 'Çıkışın girişe göre değişimi', body: [
      'Şimdi $v_i$ girişi yavaşça değişsin. Devre her an kaynaklardan, dirençlerden ve diyotlardan oluşan bir devredir; bu nedenle her $v_i$ aralığı için bir kez çözülmesi yeterlidir. Sonuç, $v_o$\'nun $v_i$\'ye göre grafiğidir ve **transfer eğrisi** olarak adlandırılır.',
      'Diyot durumlarının her birleşimi bir doğru parçası verir. Bu parçalar, bir diyodun durum değiştirdiği **kırılma noktalarında** birleşir. Böyle bir noktada diyot için $v = 0$ **ve** $i = 0$ koşulları aynı anda sağlanır.',
      { h: 'Yarım dalga doğrultucu' },
      { fig: 'P 0,0 "v_i" l\nD1 D 0,0 5,0\nR1 R 5,0 5,4 R name=""\nW 5,0 7,0\nP 7,0 "v_o" r\nGND 5,4', alt: 'Giriş bir diyot üzerinden çıkışa bağlıdır; çıkış ile toprak arasında bir direnç vardır.' },
      '$v_i > 0$ ise diyot iletimdedir ve $v_o = v_i$ olur. $v_i < 0$ ise diyot kesimdedir, $R$\'den akım geçmez ve $v_o = 0$ olur. Devre girişin pozitif yarısını geçirir, negatif yarısını geçirmez.',
      { plot: { x: [0, 8], y: [-12, 12], xl: 't (s)', yl: 'gerilim (V)', alt: 'Artı ve eksi 10 volt arasında değişen üçgen biçimli giriş. Çıkış, giriş pozitifken girişe eşit, diğer zamanlarda sıfırdır.', series: [{ name: 'giriş $v_i$', pts: tri(10, 4).concat(tri(10, 4).slice(1).map(p => [p[0] + 4, p[1]])), dash: 1, c: 2 }, { name: 'çıkış $v_o$', pts: [[0, 0], [1, 10], [2, 0], [4, 0], [5, 10], [6, 0], [8, 0]], c: 1 }] }, cap: 'Yavaş değişen üçgen biçimli bir giriş. Devrede enerji depolayan eleman bulunmadığından, çıkış her an yalnızca o andaki girişe bağlıdır.' },
      { h: 'Köprü doğrultucu' },
      { fig: 'W -3,3 2,3\nP -3,3 "v_i +" t\nD1 D 2,3 5,0 name="D_1 " flip\nD2 D 8,3 5,0 name="D_2"\nD3 D 5,6 2,3 name="D_3" flip\nD4 D 5,6 8,3 name=" D_4"\nW 8,3 8,7.5 -3,7.5\nP -3,7.5 "v_i −" b\nW 5,0 12,0\nR1 R 12,0 12,6 R name="" v="v_o"\nW 5,6 12,6', alt: 'Eşkenar dörtgen biçiminde bağlanmış dört diyot. Giriş sol ve sağ köşelere, R yük direnci üst ve alt köşelere bağlıdır.', cap: 'Dört diyodun tümü üst köşeye doğru yönelmiştir. Yük direnci sağdadır.' },
      '$v_i > 0$ ise akım $D_1$, yük direnci, $D_4$ yolunu izler. $v_i < 0$ ise $D_2$, yük direnci, $D_3$ yolunu izler. Her iki durumda da akım yük direncinden yukarıdan aşağıya doğru geçer. Çıkış, girişin mutlak değeridir: $v_o = |v_i|$.',
      'Bu çizimde sağ köşeye giden tel ile yük direncine giden tel, bir yerde nokta konmadan kesişmektedir. Nokta bulunmaması, tellerin bağlı olmadığı anlamına gelir.',
      { h: 'Kırpıcı devre' },
      { explore: { title: 'Gerilimin sınırlanması', text: 'Diyot, $r$ direnci üzerinden $V_B$ kaynağına bağlıdır. Çıkış $V_B$\'nin altında kaldığı sürece diyot kesimdedir ve çıkış girişe eşittir.',
        params: [{ k: 'v', label: 'Giriş $v_i$', min: -10, max: 10, step: 0.5, val: 8, unit: 'V' }, { k: 'B', label: '$V_B$', min: 0, max: 8, step: 1, val: 4, unit: 'V' }, { k: 'r', label: '$r$ direnci', options: [['1 kΩ', 1000], ['0.25 kΩ', 250], ['0 (kısa devre)', 0]], val: 1000 }],
        circuit: p => `Vi V 0,0 0,8 ${p.v} name="v_i" flip
R1 R 0,0 5,0 1k name="R"
D1 D 5,0 5,3
` + (p.r ? `r R 5,3 5,5 ${p.r === 250 ? '0.25k' : '1k'} name="r"` : 'W 5,3 5,5') + `
VB V 5,5 5,8 ${p.B} name="V_B"
W 0,8 5,8
N 5,0 o r
GND 0,8`, novolts: true, alt: 'Giriş kaynağı ile o çıkış düğümü arasında 1 k\'lik direnç; o düğümü ile toprak arasında seri bağlı diyot, direnç ve V B kaynağı',
        read: (p, s) => { const d = s.dc(); return [['Çıkış $v_o$', d.v('o'), 'V'], ['Diyot', d.i('D1') > 1e-9 ? 'iletimde' : 'kesimde'], ['$V_B$\'nin üzerindeki eğim', String(p.r / (1000 + p.r))]]; },
        plot: (p, s) => { const f = v => (v < p.B ? v : p.B + (v - p.B) * p.r / (1000 + p.r)); return { x: [-10, 10], y: [-10, 10], xl: 'v_i (V)', yl: 'v_o (V)', alt: 'V B\'ye kadar eğimi 1, sonrasında daha küçük olan transfer eğrisi', series: [{ f }], v: [{ x: p.B, label: 'kırılma noktası' }], marks: [{ x: p.v, y: f(p.v), label: '' }] }; },
        note: p => p.v <= p.B ? 'Diyot kesimdedir: 1 kΩ\'luk dirençten akım geçmediğinden $v_o = v_i$ olur.' : p.r ? 'Diyot iletimdedir: girişin $V_B$\'yi aşan kısmı 1 kΩ ile $r$ arasında bölünür.' : 'Diyot iletimdedir: çıkış $V_B$ değerinde sabit kalır. Bu değerin üzerindeki kısım kesilir, yani “kırpılır”.' } },
      { derive: [
        [r`v_i \le V_B:\quad v_o = v_i`, 'Diyot kesimdedir; akım geçmediğinden 1 kΩ\'luk $R$ direncinde gerilim düşümü olmaz. Kontrol: diyodun gerilimi $v_i - V_B \\le 0$ koşulunu sağlar.'],
        [r`v_i > V_B:\quad i = \frac{v_i - V_B}{R + r}`, 'Diyot iletimdedir ve tek bir çevre oluşur. Akım pozitif olduğundan koşul sağlanır.'],
        [r`v_o = V_B + (v_i - V_B)\,\frac{r}{R+r}`, '$V_B$ kaynağının gerilimi ile $r$\'deki gerilim düşümü toplanır. Bu parçanın eğimi $r/(R+r)$ olur.'],
      ], title: 'Eğrinin iki parçası' },
      { trap: 'Transfer eğrisinin parçaları kırılma noktasında sürekli olarak birleşmelidir. İki formül kırılma noktasında farklı değerler veriyorsa formüllerden birinde hata vardır.' },
      { ask: { q: 'Kırpıcı devrede $R = 1$ kΩ, $r = 1$ kΩ ve $V_B = 4$ V alınıyor. $v_i = 10$ V için $v_o$ değerini bulunuz.', ans: 7, unit: 'V', why: '$4 + (10-4)\\times\\frac12 = 7$ V.' } },
    ] },
    { title: 'Lambalar ve yük doğrusu', body: [
      'Bir lamba, seri bir direnç üzerinden bir kaynağa bağlansın. Lambanın gerilimi ve akımı aranmaktadır. İki bilinmeyen olduğundan iki koşul gerekir.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nB1 LAMP 5,0 5,4 name="" i="i" v="v "\nW 0,4 5,4\nT 7.6,2 "lamba"', alt: 'Thévenin kaynağı ve uçlarına bağlı lamba; v gerilimi ve i akımı işaretlenmiştir.' },
      '**1. koşul** lambadan elde edilir: $(v, i)$ noktası lambanın eğrisi üzerindedir.',
      '**2. koşul** devrenin geri kalanından elde edilir. Bu kısım doğrusal olduğundan, 4. derste görüldüğü gibi bir Thévenin eşdeğeri vardır ve uçlarındaki gerilim-akım bağıntısı şu doğruyla verilir:',
      { derive: [
        [r`v = V_{th} - R_{th}\,i`, 'Çevreye KGY uygulanır. Bu adım, bağlanan elemanın türüne bağlı değildir.'],
        [r`i = \frac{V_{th}-v}{R_{th}}`, 'Lamba eğrisiyle aynı grafikte çizilebilmesi için denklem $i$\'ye göre çözülür. Elde edilen doğruya **yük doğrusu** denir.'],
        [r`i=0:\ v = V_{th}\qquad v=0:\ i = \frac{V_{th}}{R_{th}}`, 'Doğrunun çizilmesi için iki nokta yeterlidir. Bunlar açık devre gerilimi ve kısa devre akımıdır.'],
      ], title: 'Yük doğrusu' },
      'Her iki koşul da kesişme noktasında sağlanır. Bu noktaya **çalışma noktası** denir.',
      { video: 'load-line' },
      { explore: { title: 'Yük doğrusunun kayması', text: 'Eğri lambaya aittir ve değişmez. Doğru ise kaynağa ve dirence bağlıdır.',
        params: [{ k: 'V', label: '$V_{th}$ kaynağı', min: 2, max: 24, step: 1, val: 14, unit: 'V' }, { k: 'R', label: '$R_{th}$ direnci', min: 100, max: 600, step: 50, val: 250, unit: 'Ω' }],
        circuit: p => { const q = lamp(p.V, p.R); return `V1 V 0,0 0,4 ${p.V} name="V_{th}" flip
R1 R 0,0 5,0 ${p.R} name="R_{th}"
B1 LAMP 5,0 5,4 val=${(q.v / q.i * 1000).toFixed(4)} name="lamba"
W 0,4 5,4
GND 0,4`; }, novolts: true, alt: 'Tek bir çevre oluşturan kaynak, direnç ve lamba',
        read: p => { const q = lamp(p.V, p.R); return [['Lamba gerilimi', q.v, 'V'], ['Lamba akımı', q.i / 1000, 'A'], ['Statik direnç', q.v / q.i * 1000, 'Ω'], ['Lambanın gücü', q.v * q.i / 1000, 'W']]; },
        plot: p => { const q = lamp(p.V, p.R); return { x: [0, 24], y: [0, 100], xl: 'v (V)', yl: 'i (mA)', alt: 'Çalışma noktasında kesişen lamba eğrisi ve yük doğrusu', series: [{ name: 'lamba', f: v => 20 * Math.sqrt(v) }, { name: 'yük doğrusu', pts: [[0, p.V / p.R * 1000], [p.V, 0]] }], marks: [{ x: q.v, y: q.i, label: 'çalışma noktası', side: 'r' }] }; },
        note: p => { const q = lamp(p.V, p.R); return `KGY ile kontrol: lambanın gerilimi ${BCC.eng(q.v, 'V')} ile direncin gerilimi ${BCC.eng(p.V - q.v, 'V')} toplandığında ${p.V} V elde edilir.`; } } },
      { h: 'Kesişme noktasının tekliği' },
      'Lamba eğrisi her yerde artan, yük doğrusu ise her yerde azalandır. Artan bir eğri ile azalan bir doğru en çok bir noktada kesişebilir. Bu nedenle çalışma noktası tektir.',
      { h: 'Grafikten okumanın duyarlığı' },
      'Bir grafik, yaklaşık olarak en küçük bölmenin yarısı kadar bir duyarlıkla okunabilir. Bölmeler 1 V ise okunan gerilimdeki hata yaklaşık 0.5 V olabilir. Sonuç bir kontrolle iyileştirilebilir: bulunan $v$ değeri hem yük doğrusunda hem de lamba yasasında yerine yazılır. İki akım farklıysa $v$, kesişme noktasına doğru biraz değiştirilir ve işlem tekrarlanır.',
      { trap: 'Lamba daha büyük bir devrenin içindeyse önce **lambanın uçlarından görülen** Thévenin eşdeğeri bulunmalıdır. Yük doğrusu $V_{th}$\'den başlar; bu değer genellikle kaynak geriliminden küçüktür.' },
      { ask: { q: '$V_{th} = 12$ V ve $R_{th} = 300$ Ω için bir yük doğrusu çiziliyor. Bu doğru $i$ eksenini hangi akım değerinde keser?', ans: 40, unit: 'mA', why: '$v = 0$ için $i = 12/300 = 40$ mA olur.' } },
    ] },
    { title: 'Formülle çözüm ve lambaların birlikte bağlanması', body: [
      'Lamba eğrisi bir formülle verilmişse kesişme noktası tam olarak hesaplanabilir. $i = k\\sqrt v$ bağıntısında bilinmeyen olarak $x = \\sqrt v$ alınması çözümü kolaylaştırır.',
      { example: 'devre içindeki lamba', text: 'Lamba $i = 20\\sqrt v$ mA yasasına uymaktadır. Lambanın gerilimini, akımını ve gücünü bulunuz.', fig2: 'V1 V 0,0 0,4 21 flip\nR1 R 0,0 5,0 375\nR2 R 5,0 5,4 750 flip\nW 5,0 8,0\nB1 LAMP 8,0 8,4 name="" i="i" v=" v" flip\nW 0,4 8,4', alt: '21 voltluk kaynak, seri 375 ohm, alt tele bağlı 750 ohm ve 750 ohmluk dirence paralel lamba', steps: [
        ['Lamba devreden çıkarılır ve geri kalan kısmın Thévenin eşdeğeri bulunur.', r`V_{th} = 21\times\frac{750}{1125} = 14\ \text{V},\qquad R_{th} = 375\parallel750 = 250\ \Omega`, 'V1 V 0,0 0,4 14 name="" flip\nR1 R 0,0 5,0 250 name=""\nB1 LAMP 5,0 5,4 name="" i="i" v=" v" flip\nW 0,4 5,4', '250 ohmluk seri dirence sahip 14 voltluk kaynak lambayı beslemektedir.'],
        ['KGY yazılır ve lamba yasası yerine konur. Dirençteki gerilim düşümü $0.25\\text{ k}\\Omega\\times20\\sqrt v$ mA $= 5\\sqrt v$ volttur.', r`14 = 5\sqrt v + v`],
        ['$x=\\sqrt v$ yazılır. Bu durumda $v = x^2$ olur ve ikinci dereceden bir denklem elde edilir.', r`\begin{aligned}&x^2 + 5x - 14 = 0\\[4pt] &\Rightarrow\; (x-2)(x+7) = 0\end{aligned}`],
        ['Kökler 2 ve −7\'dir. Karekök negatif olamayacağından $x=2$ alınır.', r`v = x^2 = 4\ \text{V},\qquad i = 20\times2 = 40\ \text{mA}`],
        ['Lambanın gücü:', r`p = 4\times40\ \text{mA} = 160\ \text{mW}`],
        ['Sonuç yük doğrusuyla kontrol edilir.', r`\frac{14-4}{250} = 40\ \text{mA}`],
      ] },
      { h: 'Seri bağlı iki özdeş lamba' },
      'Her iki lambadan aynı akım geçer. Simetri nedeniyle gerilimleri de eşittir ve her biri toplam $u$ geriliminin yarısıdır. Buna göre seri bağlı iki lamba şu yasaya uyar:',
      { eq: r`i = 20\sqrt{\frac{u}{2}}\ \text{mA}` },
      'Grafik yönteminde, her akım değeri için iki eğrinin **gerilimleri toplanır**.',
      { h: 'Paralel bağlı iki özdeş lamba' },
      'Lambaların gerilimleri aynıdır ve her biri $20\\sqrt v$ akımı çeker. İkisi birlikte $40\\sqrt v$ mA çeker. Grafik yönteminde, her gerilim değeri için **akımlar toplanır**.',
      { plot: { x: [0, 16], y: [0, 120], xl: 'toplam gerilim (V)', yl: 'toplam akım (mA)', alt: 'Üç eğri: en üstte paralel iki lamba, ortada tek lamba, en altta seri iki lamba; ayrıca azalan bir yük doğrusu', series: [{ name: 'tek lamba', f: v => 20 * Math.sqrt(v) }, { name: 'seri iki lamba', f: v => 20 * Math.sqrt(v / 2) }, { name: 'paralel iki lamba', f: v => 40 * Math.sqrt(v) }, { name: 'yük doğrusu 18 V, 250 Ω', pts: [[0, 72], [16, 8]], dash: 1 }], marks: [{ x: 8, y: 40, label: '8 V, 40 mA', side: 'b' }] }, cap: '18 V\'luk kaynak ve 250 Ω\'luk seri direnç için çizilen yük doğrusu, seri bağlı lambaların eğrisini 8 V ve 40 mA\'de keser. Buna göre her lambanın gerilimi 4 V\'tur.' },
      { trap: 'İki lamba seri bağlanıp **sabit** bir gerilime bağlandığında akım, dirençlerde olduğu gibi yarıya inmez. Her lambanın gerilimi toplam gerilimin yarısıdır ve $\\sqrt{1/2} = 0.71$ olduğundan akım yalnızca ilk değerinin %71\'ine iner.' },
      { h: 'Karakteristiğin tabloyla verilmesi' },
      'Ölçülmüş noktalardan oluşan bir tablo, eğrinin yalnızca belirli noktalarını verir. Tablodaki her gerilim için yük doğrusunun akımı hesaplanır ve lambanın akımıyla karşılaştırılır. Kesişme noktası, lamba akımının yük doğrusunun altında kaldığı son satır ile üzerine çıktığı ilk satır arasındadır. İyi bir yaklaşık değer elde etmek için bu iki nokta bir doğru parçasıyla birleştirilir.',
      { ask: { q: 'Her biri $i = 20\\sqrt v$ mA yasasına uyan iki lamba 4 V\'ta paralel çalışıyor. Lambaların çektiği toplam akım kaç miliamperdir?', ans: 80, unit: 'mA', why: 'Lambaların her biri 4 V\'ta 40 mA çeker; paralel kolların akımları toplanır.' } },
    ] },
    { title: '1. Tur sorularının çözümünde izlenecek yol', body: [
      'Yedi derste işlenen yöntemlerin tümü artık kullanılabilir. Yarışmada zor olan, çoğu zaman bu yöntemlerden uygun olanı seçmektir. Her sorunun ilk 20 saniyesi hesap yapılmadan, yalnızca devre incelenerek geçirilmelidir.',
      { table: [['Sorudaki durum', 'Önce denenecek yöntem', 'Ders'],
        ['Tek çevre, güçler, enerji, tel boyutları', 'Tanımlar, $p = vi$, $R = \\rho L/A$', '1'],
        ['Yalnızca dirençler ve iki uç', 'Seri ve paralel bağlama. Sonuç alınamazsa sırasıyla: simetri, eş gerilimli noktalar, dengeli köprü, Y–Δ dönüşümü', '2'],
        ['Sonsuz merdiven devre veya ızgara', 'Kendine benzerlik: bir halka çıkarılır, kalan devrenin eşdeğeri aynı olmalıdır', '2'],
        ['Aynı iki düğüm arasında birkaç kol', 'Millman yöntemi, tek satırlık işlem', '3'],
        ['Çok eleman, az düğüm', 'Düğüm gerilimleri', '3'],
        ['Çok eleman, az çevre, gerilim kaynakları', 'Göz akımları', '3'],
        ['“Yalnızca bu kaynağın katkısı nedir?”', 'Süperpozisyon', '3'],
        ['Bir elemanın değişmesi, maksimum güç veya bir ölçü aleti', 'O elemanın uçlarından görülen Thévenin eşdeğeri', '4'],
        ['Kondansatörler ve kalıcı duruma ulaşmış bir devre', 'Kondansatörler açık devredir. Önce gerilimler bulunur, sonra $q = Cv$ uygulanır', '5'],
        ['Ani olarak birbirine bağlanan kondansatörler; soruda direnç yok', 'Yalıtılmış levhalarda yük korunur, enerji korunmaz.', '5'],
        ['Bir anahtar, bir kondansatör ve bir zaman değeri', 'Başlangıç değeri, son değer, $\\tau = R_{th}C$', '6'],
        ['Bir diyot', 'Varsayım, çözüm ve kontrol yöntemi', '7'],
        ['Bir lamba, bir eğri veya bir tablo', 'Devrenin geri kalanının Thévenin eşdeğeri, sonra yük doğrusu veya ikinci dereceden denklem', '7']] },
      { h: 'Yöntem seçiminin çözüm süresine etkisi' },
      { example: 'bir devre için üç yöntem', text: '2 Ω\'luk dirençten geçen akımı bulunuz.', fig2: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 5,0 3\nR3 R 5,0 5,4 2 i="i"\nR2 R 5,0 10,0 6\nV2 V 10,0 10,4 18\nW 0,4 10,4', alt: 'Solda 3 ohmluk seri dirence sahip 12 voltluk kaynak, sağda 6 ohmluk seri dirence sahip 18 voltluk kaynak; her ikisi de ortadaki 2 ohmluk direnci besler.', steps: [
        ['**Göz akımları** yöntemi iki bilinmeyenli iki denklem ve ardından bir toplama işlemi gerektirir. Çözüm yaklaşık üç dakika sürer.'],
        ['**Süperpozisyon** iki ayrı devrenin çözülmesini gerektirir; her devrede ayrı bir paralel bağlama vardır. Çözüm yaklaşık üç dakika sürer ve hata olasılığı daha yüksektir.'],
        ['**Millman** yönteminde bilinmeyen tek bir düğüm gerilimi vardır; bu nedenle tek satırlık bir işlem yeterlidir.', r`v = \frac{12/3 + 18/6}{1/3 + 1/6 + 1/2} = \frac{4+3}{1} = 7\ \text{V}`],
        ['Akım, Ohm yasasıyla bulunur.', r`i = \frac72 = 3.5\ \text{A}`],
        ['KAY ile kontrol yalnızca on saniye sürer.', r`\frac{12-7}{3} + \frac{18-7}{6} = 1.67 + 1.83 = 3.5\ \text{A}`],
      ] },
      { h: '120 dakika ve yaklaşık 20 soru için çalışma planı' },
      'Soru başına ortalama 6 dakika düşer, ancak soruların zorluğu eşit değildir. Sorular üç geçişte çözülmelidir.',
      { table: [['Süre', 'Yapılacak iş'],
        ['0 – 50 dk', '**Birinci geçiş.** Bütün sorular sırayla okunur. Çözüm yolu görülen sorular çözülür. Bir dakika sonunda bir çözüm yolu veya dört dakika sonunda bir sonuç bulunamamışsa soru işaretlenir ve sonraki soruya geçilir.'],
        ['50 – 100 dk', '**İkinci geçiş.** İşaretlenen sorulara, çözülmesi en olası olandan başlanarak dönülür. Her soruya en çok on dakika ayrılır.'],
        ['100 – 120 dk', '**Üçüncü geçiş.** Birimler, işaretler ve bir satırdan diğerine aktarılan sayılar kontrol edilir. O günkü kurallara göre yanlış cevaplar puan kaybettirmiyorsa boş kalan sorular da yanıtlanır.']] },
      { h: 'Kısa sürede yapılabilecek kontroller' },
      '- **Birimler.** Bir toplamdaki bütün terimlerin birimi aynı olmalıdır. V ÷ kΩ işlemi mA, kΩ × µF işlemi ms verir.\n- **Sınır durumları.** Bir direnç 0\'a veya sonsuza götürülür. Formülün sonucu, devrenin bu durumdaki davranışıyla uyuşmalıdır.\n- **Büyüklük.** Paralel bağlamanın eşdeğer direnci, en küçük dirençten de küçüktür. Dirençlerden ve tek bir gerilim kaynağından oluşan devrede hiçbir düğümün gerilimi, kaynağın uç gerilimlerinin belirlediği aralığın dışına çıkamaz.\n- **Simetri.** Aynı konumdaki özdeş elemanlar için aynı sonuç bulunmalıdır.\n- **Güç dengesi.** Çekilen bütün güçlerin cebirsel toplamı sıfırdır.\n- **Seçenekler.** Çoktan seçmeli bir soruda sınır durumu veya birim kontrolü, hesaba başlamadan önce iki seçeneğin elenmesini sağlayabilir.',
      { trap: 'Ara sonuçlar erken yuvarlanmamalıdır. Son satıra kadar kesirler veya dört basamaklı değerler kullanılmalıdır. Art arda yapılan iki yuvarlama, yanlış seçeneğe götürebilir.' },
      { ask: { q: 'Bir yük direncinin akımı için $i = \\dfrac{V R_2}{R_1R_2 + R_3}$ formülü öneriliyor. Bu formülün yanlış olduğunu görmenin en hızlı yolu hangisidir?', options: ['Sayısal değerler yazıp tam çözümle karşılaştırmak', 'Paydadaki birimleri kontrol etmek', 'Süperpozisyon uygulamak'], answer: 1, why: '$R_1R_2$ teriminin birimi Ω², $R_3$\'ün birimi Ω\'dur. Bu iki terim toplanamaz; dolayısıyla formül doğru olamaz.', wrong: ['Bu yöntem doğru sonuca götürür, ancak dakikalar alır. Birimlerin incelenmesi yeterlidir.', , 'Bu durumda sorunun tamamı yeniden çözülmüş olur.'] } },
    ] },
  ],
  recall: [
    ['Bir elemanın doğrusal olması ne demektir?', 'Gerilimi iki katına çıktığında akımı da iki katına çıkar ve tepkiler toplanabilir. İki uçlu bir elemanın karakteristiği, başlangıç noktasından geçen bir doğrudur.'],
    ['Doğrusal olmayan devrelerde de geçerli olan yasalar hangileridir?', 'KAY, KGY, $p = vi$ ve güç dengesi.'],
    ['Doğrusal olmayan devrelerde hangi yöntemler kullanılamaz?', 'Süperpozisyon, sabit bir $R$ değeri ve sonucun kaynakla orantılı olarak büyütülmesi.'],
    ['Statik direnç ile eğim direnci nasıl tanımlanır?', 'Statik direnç, çalışma noktasındaki $v/i$ oranıdır. Eğim direnci, bu nokta çevresindeki küçük bir değişim için $\\Delta v/\\Delta i$ oranıdır.'],
    ['İdeal bir diyot iletimdeyse hangi büyüklük bilinir, hangi koşul kontrol edilir?', '$v = 0$ olduğu bilinir. Anottan katoda doğru akan akım için $i \\ge 0$ koşulu kontrol edilir.'],
    ['İdeal bir diyot kesimdeyse hangi büyüklük bilinir, hangi koşul kontrol edilir?', '$i = 0$ olduğu bilinir. Anot ile katot arasındaki gerilim için $v \\le 0$ koşulu kontrol edilir.'],
    ['Tek diyotlu devrelerde kullanılan kısa yol nedir?', 'Diyot çıkarılır ve anot ile katot arasındaki açık devre gerilimi bulunur. Gerilim pozitifse diyot iletimde, negatifse kesimdedir.'],
    ['Katotlar birleştirilmiş, direnç toprağa bağlanmıştır. Çıkışı hangi giriş belirler?', 'En yüksek giriş.'],
    ['Anotlar birleştirilmiş, direnç yüksek bir besleme gerilimine bağlanmıştır. Çıkışı hangi giriş belirler?', 'En düşük giriş.'],
    ['Kırılma noktasındaki bir diyot için hangi koşullar sağlanır?', 'Aynı anda $v = 0$ ve $i = 0$ olur.'],
    ['Yük doğrusu eksenleri hangi noktalarda keser?', '$v = V_{th}$ ve $i = V_{th}/R_{th}$ noktalarında.'],
    ['$V = Rk\\sqrt v + v$ denklemi nasıl çözülür?', '$x = \\sqrt v$ yazılır, $x^2 + Rk\\,x - V = 0$ denklemi çözülür ve pozitif kök alınır.'],
    ['Seri ve paralel bağlı elemanların eğrileri nasıl birleştirilir?', 'Seri bağlamada aynı akımdaki gerilimler, paralel bağlamada aynı gerilimdeki akımlar toplanır.'],
    ['$i = k\\sqrt v$ yasasına uyan iki özdeş lamba sabit bir gerilime seri olarak bağlanmıştır. Devrenin akımı, tek lambanın çektiği akımın ne kadarıdır?', 'Tek lambanın akımının $1/\\sqrt2 = \\%71$ kadarıdır.'],
    ['Devrenin bir elemanı değiştiriliyor ve her durumda bu elemanın akımı isteniyor. Hangi yöntem uygundur?', 'O elemanın uçlarından görülen Thévenin eşdeğeri.'],
  ],
  formulas: [
    ['Diyot iletimde', r`v = 0,\quad i \ge 0`, 'İdeal diyot; gerilim ve akım anottan katoda doğru.'],
    ['Diyot kesimde', r`i = 0,\quad v \le 0`, 'İdeal diyot; gerilim ve akım anottan katoda doğru.'],
    ['Tek diyot testi', r`V_{th}^{\,A\to K} > 0 \iff \text{iletimde}`, 'Diyot çıkarılmış durumda. İletimdeki akım: $V_{th}/R_{th}$.'],
    ['Yarım dalga doğrultucu', r`v_o = \max(v_i,\,0)`, 'Seri diyot ve toprağa bağlı direnç.'],
    ['Köprü doğrultucu', r`v_o = |v_i|`, 'Dört ideal diyot ve bir yük direnci.'],
    ['Kırpıcı devre, kırılma noktasının üzerinde', r`v_o = V_B + (v_i-V_B)\frac{r}{R+r}`, 'Çıkış ile toprak arasında seri bağlı diyot, $r$ ve $V_B$.'],
    ['Yük doğrusu', r`i = \frac{V_{th}-v}{R_{th}}`, 'Doğrusal olmayan elemanın uçlarından görülen doğrusal devre.'],
    ['Lamba modeli', r`i = k\sqrt v \iff v = \left(\frac ik\right)^2`, 'Soruda bu yasanın verilmesi durumunda.'],
    ['Lambanın çalışma noktası', r`\sqrt v = -\frac{Rk}{2}+\sqrt{V+\frac{R^2k^2}{4}}`, '$R$ direnci üzerinden $V$ kaynağına bağlı $i=k\\sqrt v$ lambası.'],
    ['Statik direnç', r`R_{\text{statik}} = \frac vi`, 'Yalnızca çalışma noktasında.'],
  ],
  problems: [
    { level: 1, title: 'Bir lambanın iki gerilimdeki direnci', text: 'Bir lamba, $v$ volt ve $i$ miliamper cinsinden olmak üzere $i = 50\\sqrt v$ yasasına uymaktadır. Lamba önce 4 V\'ta, sonra 16 V\'ta çalıştırılıyor.',
      ask: [{ q: 'Lambanın 4 V\'taki statik direncini bulunuz.', ans: 40, unit: 'Ω' }, { q: 'Lambanın 16 V\'taki statik direncini bulunuz.', ans: 80, unit: 'Ω' }, { q: 'Gerilim 4 V\'tan 16 V\'a çıkarıldığında lambanın gücü kaç katına çıkar?', ans: 8, unit: '' }],
      hints: ['Önce her iki gerilimdeki akımı bulunuz.', '$p = vi$ bağıntısını kullanınız. Sabit $R$ içeren bir formül burada geçerli değildir.'],
      steps: [['Akımlar lamba yasasından bulunur:', r`i(4) = 50\times2 = 100\ \text{mA},\qquad i(16) = 50\times4 = 200\ \text{mA}`], ['Statik direnç, o noktadaki gerilimin akıma oranıdır.', r`\frac{4}{0.1} = 40\ \Omega,\qquad \frac{16}{0.2} = 80\ \Omega`], ['Güçler:', r`p(4) = 0.4\ \text{W},\qquad p(16) = 3.2\ \text{W}`], ['Oran:', r`\frac{3.2}{0.4} = 8`]],
      check_note: 'Sabit bir dirençte bu oran 16 olurdu. Lambanın direnci iki katına çıktığı için güç artışı bunun yalnızca yarısı kadardır.',
      check: () => { const v = i => (i / 0.05) ** 2, I = V => bis(i => v(i) - V, 0, 1); const a = I(4), b = I(16); return [4 / a, 16 / b, 16 * b / (4 * a)]; } },
    { level: 1, title: 'İdeal diyodun durumu ve akımı', text: 'İdeal diyodun durumunu belirleyiniz, ardından akımını bulunuz.',
      fig: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 2k\nR2 R 4,0 4,4 1k flip\nD1 D 4,0 9,0\nR3 R 9,0 14,0 1k\nV2 V 14,0 14,4 3\nW 0,4 14,4\nN 4,0 a t\nN 9,0 b t\nGND 0,4', alt: '12 voltluk kaynak 2 k üzerinden a düğümüne bağlıdır; a ile toprak arasında 1 k, a\'dan b\'ye doğru bir diyot, b ile 3 voltluk kaynak arasında 1 k vardır.',
      ask: [{ q: 'Diyodun durumu nedir?', options: ['iletimde', 'kesimde'], answer: 0 }, { q: 'Diyodun akımını bulunuz.', ans: 0.6, unit: 'mA' }, { q: 'a düğümünün gerilimini bulunuz.', ans: 3.6, unit: 'V' }],
      hints: ['Diyodu devreden çıkarınız ve a ile b\'nin gerilimlerini karşılaştırınız.', 'Diyot iletimdeyse a ve b tek bir düğüm oluşturur.'],
      steps: [['Diyot çıkarıldığında sol tarafta bir gerilim bölücü kalır, sağ taraftan akım geçmez.', r`v_a = 12\times\frac{1}{3} = 4\ \text{V},\qquad v_b = 3\ \text{V}`], ['Anot ile katot arasındaki gerilim +1 V olduğundan diyot iletimdedir.'], ['a ile b birleştirilir ve KAY, mA ve kΩ birimleriyle yazılır.', r`\begin{aligned}&\frac{12-v}{2} = \frac v1 + \frac{v-3}{1}\\[4pt] &\Rightarrow\; 9 = 2.5v\\[4pt] &\Rightarrow\; v = 3.6\ \text{V}\end{aligned}`], ['Diyot akımı, sağdaki 1 kΩ\'luk dirençten geçer.', r`i = \frac{3.6-3}{1} = 0.6\ \text{mA}`], ['Akım pozitif olduğundan “iletimde” varsayımı doğrudur.']],
      check_note: 'Thévenin eşdeğeriyle: açık devre gerilimi 1 V, toplam direnç $(2\\parallel1) + 1 = 1.667$ kΩ olduğundan akım $1/1.667 = 0.6$ mA bulunur.',
      check: ({ sim }) => { const d = sim().dc(); return [d.i('D1') > 0 ? 0 : 1, d.i('D1') * 1e3, d.v('a')]; } },
    { level: 1, title: 'İdeal diyotlarla beslenen yük direnci', text: '5 V, 8 V ve 3 V\'luk üç pil, ideal diyotlar üzerinden 2 kΩ\'luk bir yük direncini beslemektedir.',
      fig: 'V1 V 0,0 0,6 5 flip\nD1 D 0,0 4,0\nV2 V 4,2 4,6 8 flip\nD2 D 4,2 8,2\nV3 V 8,4 8,6 3 flip\nD3 D 8,4 12,4\nW 4,0 12,0 12,4\nW 8,2 12,2\nR1 R 14,2 14,6 2k\nW 12,2 14,2\nW 0,6 14,6\nGND 0,6\nN 14,2 o t', alt: '5, 8 ve 3 voltluk üç kaynağın her biri kendi diyodu üzerinden ortak o çıkış düğümüne bağlıdır; o ile toprak arasında 2 k\'lik direnç vardır.',
      ask: [{ q: 'Yük direncinin gerilimini bulunuz.', ans: 8, unit: 'V' }, { q: '8 V\'luk pilin verdiği akımı bulunuz.', ans: 4, unit: 'mA' }, { q: '3 V\'luk pile bağlı diyodun gerilimini (anot eksi katot) bulunuz.', ans: -5, unit: 'V' }],
      hints: ['Katotlar birleştirilmiştir. Bu bağlantıda çıkışı hangi girişin belirlediğini düşününüz.'],
      steps: [['Katotlar birleştirilmiş ve direnç toprağa bağlanmıştır; çıkışı en yüksek giriş belirler.', r`v_o = 8\ \text{V}`], ['Diğer iki diyot kesimdedir; bu nedenle yük direncini yalnızca 8 V\'luk pil besler.', r`i = \frac{8}{2\ \text{k}\Omega} = 4\ \text{mA}`], ['3 V\'luk pile bağlı diyodun anodu 3 V\'ta, katodu 8 V\'tadır.', r`v_{D3} = 3 - 8 = -5\ \text{V}`]],
      check_note: '5 V\'luk pile bağlı diyodun gerilimi −3 V\'tur. Kesimdeki her iki diyodun gerilimi de negatif olduğundan varsayılan durum tutarlıdır. Yedek piller devrelere bu biçimde bağlanır.',
      check: ({ sim }) => { const d = sim().dc(); return [d.v('o'), d.i('D2') * 1e3, 3 - d.v('o')]; } },
    { level: 2, title: 'Çıkışın iki yönde sınırlanması', text: '$v_i$ girişi yavaşça değişmektedir. İki ideal diyot, çıkışı belirli sınırlar içinde tutmaktadır.',
      fig: 'P 0,0 "v_i" l\nR1 R 0,0 5,0 2k\nR2 R 5,0 5,6 2k flip\nD1 D 9,0 9,3\nV1 V 9,3 9,6 3\nD2 D 13,3 13,0\nV2 V 13,6 13,3 2\nW 5,0 15,0\nW 5,6 13,6\nGND 5,6\nP 15,0 "v_o" r', alt: 'Giriş 2 k üzerinden çıkışa bağlıdır; çıkış ile toprak arasında 2 k vardır. 1. diyot çıkıştan 3 voltluk kaynağa doğru, 2. diyot eksi 2 voltluk kaynaktan çıkışa doğru bağlıdır.',
      ask: [{ q: '$D_1$ hangi pozitif $v_i$ değerinde iletime geçer?', ans: 6, unit: 'V' }, { q: '$D_2$ hangi negatif $v_i$ değerinde iletime geçer?', ans: -4, unit: 'V' }, { q: '$v_i = 5$ V için $v_o$ değerini bulunuz.', ans: 2.5, unit: 'V' }, { q: '$v_i = 10$ V için $D_1$\'in akımını bulunuz.', ans: 2, unit: 'mA' }],
      hints: ['$V_2$ kaynağının + ucu toprağa bağlıdır; bu nedenle $D_2$\'nin anodu −2 V\'tadır.', 'Kırılma noktasında diyodun gerilimi de akımı da sıfırdır. Bu nedenle $v_o$\'yu diyotlar devrede yokmuş gibi hesaplayınız.'],
      steps: [['Her iki diyot da kesimdeyken devre, iki eşit dirençten oluşan bir gerilim bölücüdür.', r`v_o = \frac{v_i}{2}`], ['$D_1$\'in katodu +3 V\'tadır. Bu diyot, $v_o$ 3 V\'a ulaştığında iletime geçer.', r`\frac{v_i}{2} = 3 \;\Rightarrow\; v_i = 6\ \text{V}`], ['$D_2$\'nin anodu −2 V\'tadır. Bu diyot, $v_o$ −2 V\'a düştüğünde iletime geçer.', r`\frac{v_i}{2} = -2 \;\Rightarrow\; v_i = -4\ \text{V}`], ['5 V, iki kırılma noktasının arasında olduğundan her iki diyot da kesimdedir.', r`v_o = 2.5\ \text{V}`], ['Giriş 10 V iken $D_1$ iletimdedir ve çıkışı 3 V\'ta sabit tutar. Çıkış düğümüne KAY uygulanır:', r`i_{D1} = \frac{10-3}{2} - \frac32 = 3.5 - 1.5 = 2\ \text{mA}`]],
      check_note: 'Transfer eğrisinin eğimi −4 V ile 6 V arasında ½\'dir. Bu aralığın dışında eğri −2 V ve 3 V değerlerinde yataydır. Parçalar kırılma noktalarında sürekli olarak birleşir.',
      check: ({ sim }) => { const f = v => sim(`Vi V 0,0 0,6 ${v}
R1 R 0,0 5,0 2k
R2 R 5,0 5,6 2k
D1 D 9,0 9,3
V1 V 9,3 9,6 3
D2 D 13,3 13,0
V2 V 13,6 13,3 2
W 5,0 13,0
W 0,6 13,6
GND 0,6
N 5,0 o`).dc(); return [bis(v => (f(v).i('D1') > 1e-9 ? 1 : -1), 0, 20), bis(v => (f(v).i('D2') > 1e-9 ? -1 : 1), -20, 0), f(5).v('o'), f(10).i('D1') * 1e3]; } },
    { level: 2, title: 'İki kaynaktan beslenen lamba', text: 'Lamba, $v$ volt cinsinden olmak üzere $i = 20\\sqrt v$ mA yasasına uymaktadır.',
      fig: 'V1 V 0,0 0,4 22 flip\nR1 R 0,0 5,0 500\nB1 LAMP 5,0 5,4 name="" v="v " i="i"\nR2 R 5,0 10,0 500\nV2 V 10,0 10,4 6\nW 0,4 10,4', alt: '22 voltluk kaynak 500 ohmluk, 6 voltluk kaynak da 500 ohmluk bir direnç üzerinden ortadaki lambayı beslemektedir.',
      ask: [{ q: 'Lambanın uçlarından görülen Thévenin gerilimini bulunuz.', ans: 14, unit: 'V' }, { q: 'Lambanın gerilimini bulunuz.', ans: 4, unit: 'V' }, { q: 'Lambanın çektiği gücü bulunuz.', ans: 160, unit: 'mW' }, { q: '$R_2$\'den soldan sağa doğru geçen akımı bulunuz.', ans: -4, unit: 'mA' }],
      hints: ['Lambayı devreden çıkarınız. Dirençler eşit olduğundan açık devre gerilimi, iki kaynak geriliminin ortalamasıdır.', '$x = \\sqrt v$ değişkenini kullanınız.'],
      steps: [['Lamba çıkarılır. Dirençler eşit olduğunda Millman formülü ortalama değeri verir.', r`V_{th} = \frac{22+6}{2} = 14\ \text{V},\qquad R_{th} = 500\parallel500 = 250\ \Omega`], ['KGY, lamba yasası kullanılarak yazılır. $250\\ \\Omega\\times20$ mA $= 5$ V.', r`14 = 5\sqrt v + v`], ['$x=\\sqrt v$ yazılırsa:', r`\begin{aligned}&x^2+5x-14 = 0\\[4pt] &\Rightarrow\; x = 2\\[4pt] &\Rightarrow\; v = 4\ \text{V}\end{aligned}`], ['Akım ve güç:', r`i = 40\ \text{mA},\qquad p = 4\times40 = 160\ \text{mW}`], ['$R_2$\'nin akımı için ilk devreye dönülür. Lambanın bağlı olduğu düğüm 4 V\'tadır.', r`i_{R2} = \frac{4-6}{500} = -4\ \text{mA}`]],
      check_note: '$R_1$\'den $(22-4)/500 = 36$ mA, $R_2$\'den 4 mA gelir. Toplam akım 40 mA\'dir.',
      check: ({ sim }) => { const f = i => sim(`V1 V 0,0 0,4 22
R1 R 0,0 5,0 500
I1 I 5,0 5,4 ${i}
R2 R 5,0 10,0 500
V2 V 10,0 10,4 6
W 0,4 10,4
GND 0,4
N 5,0 a`).dc(); const i = bis(q => q - 0.02 * Math.sqrt(Math.max(f(q).v('a'), 0)), 0, 0.2), d = f(i); return [f(0).v('a'), d.v('a'), d.v('a') * i * 1e3, d.i('R2') * 1e3]; } },
    { level: 2, title: 'Eğriden çalışma noktasının bulunması', text: 'Grafikte bir X elemanının ölçülmüş karakteristiği verilmiştir. Eleman, bir $R$ direnciyle seri olarak $V$ kaynağına bağlanmıştır.',
      plot: { x: [0, 10], y: [0, 20], xl: 'v (V)', yl: 'i (mA)', alt: '0 V 0 mA, 2 V 1 mA, 4 V 4 mA, 6 V 8 mA ve 8 V 14 mA noktalarından geçen eğri', series: [{ pts: [[0, 0], [2, 1], [4, 4], [6, 8], [8, 14], [9, 18]] }], marks: [{ x: 2, y: 1, label: '' }, { x: 4, y: 4, label: '' }, { x: 6, y: 8, label: '' }, { x: 8, y: 14, label: '' }] },
      ask: [{ q: '$V = 10$ V ve $R = 500$ Ω iken X\'in gerilimini bulunuz.', ans: 6, unit: 'V', tol: 0.04 }, { q: 'X\'in bu noktadaki statik direncini bulunuz.', ans: 750, unit: 'Ω', tol: 0.05 }, { q: '$R = 1$ kΩ iken X\'in geriliminin 4 V olması için kaynak gerilimi kaç volt olmalıdır?', ans: 8, unit: 'V' }],
      hints: ['Yük doğrusunu, $v$ eksenini 10 V\'ta ve $i$ eksenini 20 mA\'de kesecek biçimde çiziniz.', 'Son soruda 4 V\'taki akımı eğriden okuyunuz. Bu durumda kesişme noktasını bulmaya gerek yoktur.'],
      steps: [['Yük doğrusunun eksenleri kestiği noktalar:', r`i=0:\ v = 10\ \text{V}\qquad v=0:\ i = \frac{10}{500} = 20\ \text{mA}`], ['İşaretli noktalar denenir. 6 V\'ta yük doğrusunun verdiği akım:', r`\frac{10-6}{500} = 8\ \text{mA}`], ['Bu değer eğrideki değere eşittir; dolayısıyla çalışma noktası 6 V ve 8 mA\'dir.'], ['Statik direnç:', r`\frac{6}{0.008} = 750\ \Omega`], ['Eğriye göre X\'in gerilimi 4 V iken akımı 4 mA\'dir. Bu gerilime dirençteki gerilim düşümü eklenir.', r`V = 4 + 4\ \text{mA}\times1\ \text{k}\Omega = 8\ \text{V}`]],
      check_note: 'Bu eğri yukarı doğru bükülmektedir; yani X, yüksek gerilimde akımı daha kolay geçirir. Lambanın davranışı bunun tersidir.',
      check: () => { const P = [[0, 0], [2, 1], [4, 4], [6, 8], [8, 14], [9, 18]], c = v => { for (let k = 1; k < P.length; k++) if (v <= P[k][0]) return P[k - 1][1] + (v - P[k - 1][0]) * (P[k][1] - P[k - 1][1]) / (P[k][0] - P[k - 1][0]); }; const v = bis(x => c(x) - (10 - x) / 0.5, 0, 9); return [v, v / c(v) * 1000, bis(V => bis(x => c(x) - (V - x), 0, 9) - 4, 4, 9)]; } },
    { level: 3, title: 'İki diyotlu kollarda iletim sırası', text: 'Kaynaktan gelen akım, n düğümünden iki ideal diyot üzerinden çıkabilir.',
      fig: 'V1 V 0,0 0,4 20 flip\nR1 R 0,0 5,0 4k\nD1 D 5,0 5,3\nR2 R 5,3 5,7 2k flip\nD2 D 5,0 10,0\nR3 R 10,0 15,0 3k\nV2 V 15,0 15,4 9\nW 0,4 0,7 15,7 15,4\nGND 0,7\nN 5,0 n t', alt: '20 voltluk kaynak 4 k üzerinden n düğümüne bağlıdır. n ile toprak arasında 1. diyot ve 2 k seri bağlıdır. n ile 9 voltluk kaynak arasında 2. diyot ve 3 k vardır.',
      ask: [{ q: 'n düğümünün gerilimini bulunuz.', ans: 6.667, unit: 'V' }, { q: '$D_2$\'nin gerilimini (anot eksi katot) bulunuz.', ans: -2.333, unit: 'V' }, { q: '$V_1$ kaynağının gerilimi yavaşça artırılıyor. $D_2$ hangi değerde iletime geçer?', ans: 27, unit: 'V' }, { q: '$V_1 = 40$ V iken n düğümünün gerilimini bulunuz.', ans: 12, unit: 'V' }],
      hints: ['Önce iki diyodun da iletimde olduğunu varsayınız ve $D_2$\'nin akımını inceleyiniz.', '$D_2$\'nin kırılma noktasında n düğümü 9 V\'tadır ve $D_2$\'nin akımı henüz sıfırdır.'],
      steps: [['**Her iki diyodun da iletimde olduğu varsayılır.** n düğümünde KAY, mA ve kΩ birimleriyle yazılır ve denklem 12 ile çarpılır.', r`\begin{aligned}&\frac{20-v}{4} = \frac v2 + \frac{v-9}{3}\\[4pt] &\Rightarrow\; 60-3v = 6v+4v-36\\[4pt] &\Rightarrow\; v = \frac{96}{13} = 7.38\ \text{V}\end{aligned}`], ['$D_2$ kontrol edilir: akımı negatif çıkar. Bu bir çelişkidir.', r`i_{D2} = \frac{7.38-9}{3} = -0.54\ \text{mA}`], ['**$D_1$\'in iletimde, $D_2$\'nin kesimde olduğu varsayılır.** Bu durumda n, basit bir gerilim bölücünün orta noktasıdır.', r`v = 20\times\frac{2}{4+2} = 6.67\ \text{V}`, 'V1 V 0,0 0,4 20 flip\nR1 R 0,0 5,0 4k\nR2 R 5,0 5,4 2k\nW 0,4 5,4\nN 5,0 n t\nGND 0,4', '1. diyodun yerine kısa devre konmuş, 2. diyot çıkarılmıştır: 4 k ve 2 k seri bağlıdır.'], ['Kontrol: $D_1$\'in akımı $6.67/2 = 3.33$ mA\'dir ve pozitiftir. $D_2$\'nin gerilimi:', r`v_{D2} = 6.67 - 9 = -2.33\ \text{V}`], ['Her iki koşul da sağlanır. Şimdi $V_1$ artırılır. Bölücünün gerilimi 9 V\'a ulaştığında $D_2$ iletime geçer.', r`\frac{V_1}{3} = 9 \;\Rightarrow\; V_1 = 27\ \text{V}`], ['40 V bu değerin üzerinde olduğundan her iki diyot da iletimdedir.', r`\begin{aligned}&\frac{40-v}{4} = \frac v2+\frac{v-9}{3}\\[4pt] &\Rightarrow\; 120 + 36 = 13v\\[4pt] &\Rightarrow\; v = 12\ \text{V}\end{aligned}`]],
      check_note: '$V_1 = 27$ V için “her iki diyot da iletimde” formülü $(81+36)/13 = 9$ V verir. Gerilim bölücü de aynı değeri verdiğinden iki parça sürekli olarak birleşir.',
      check: ({ sim }) => { const f = V => sim({ V1: V }).dc(), d = f(20); return [d.v('n'), d.v('n') - 9, bis(V => (f(V).i('D2') > 1e-9 ? 1 : -1), 10, 60), f(40).v('n')]; } },
    { level: 3, title: 'Paralel lambalardan birinin sökülmesi', text: 'Her biri $i = 20\\sqrt v$ mA ($v$ volt cinsinden) yasasına uyan iki özdeş lamba paralel bağlıdır ve 24 V\'luk bir kaynaktan 250 Ω üzerinden beslenmektedir. Daha sonra lambalardan biri sökülüyor.',
      fig: 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 250\nB1 LAMP 5,0 5,4\nB2 LAMP 9,0 9,4\nW 5,0 9,0\nW 0,4 9,4', alt: '250 ohmluk seri dirence sahip 24 voltluk kaynak, paralel iki lambayı beslemektedir.',
      ask: [{ q: 'Her iki lamba da takılıyken lambaların gerilimini bulunuz.', ans: 4, unit: 'V' }, { q: 'Lambalardan biri söküldükten sonra kalan lambanın gerilimini bulunuz.', ans: 9, unit: 'V' }, { q: 'Kalan lambanın gücü kaç katına çıkar?', ans: 3.375, unit: '' }, { q: 'Bu lambalardan **üç** tanesi, her biri 4 V\'ta çalışacak biçimde, 24 V\'luk kaynaktan paralel olarak beslenecektir. Gerekli seri direnci bulunuz.', ans: 166.7, unit: 'Ω' }],
      hints: ['Paralel iki lamba, $i = 40\\sqrt v$ mA yasasına uyan tek bir eleman gibi davranır.', 'Her iki durum için KGY\'yi $x = \\sqrt v$ kullanarak yazınız.'],
      steps: [['Aynı gerilimdeki iki lamba toplam $40\\sqrt v$ mA çeker. 250 Ω\'luk dirençteki gerilim düşümü $10\\sqrt v$ volttur.', r`\begin{aligned}&24 = 10x + x^2\\[4pt] &\Rightarrow\; (x-2)(x+12) = 0\\[4pt] &\Rightarrow\; v = 4\ \text{V}\end{aligned}`], ['Tek lamba kaldığında gerilim düşümü $5\\sqrt v$ olur.', r`\begin{aligned}&24 = 5x+x^2\\[4pt] &\Rightarrow\; (x-3)(x+8) = 0\\[4pt] &\Rightarrow\; v = 9\ \text{V}\end{aligned}`], ['Bir lambanın önceki ve sonraki güçleri:', r`4\ \text{V}\times40\ \text{mA} = 160\ \text{mW},\qquad 9\ \text{V}\times60\ \text{mA} = 540\ \text{mW}`], ['Oran:', r`\frac{540}{160} = 3.375`], ['4 V\'taki üç lamba $3\\times40 = 120$ mA çeker. Dirençteki gerilim düşümü 20 V olmalıdır.', r`R = \frac{20}{0.120} = 166.7\ \Omega`]],
      check_note: 'Lambaların birbirini etkilemesinin nedeni seri dirençtir. Kaynak ideal olsaydı ve seri direnç bulunmasaydı, lambalardan birinin sökülmesi diğerini etkilemezdi.',
      check: ({ sim }) => { const f = (n, R) => bis(v => n * 0.02 * Math.sqrt(v) - sim(`V1 V 0,0 0,4 24
R1 R 0,0 5,0 ${R}
V2 V 5,0 5,4 ${v}
W 0,4 5,4
GND 0,4`).dc().i('R1'), 0, 24); const a = f(2, 250), b = f(1, 250); return [a, b, Math.pow(b / a, 1.5), bis(R => 4 - f(3, R), 10, 1000)]; } },
    { level: 4, title: 'Lambalardan oluşan sonsuz merdiven devre', text: 'İki tür lambadan oluşan sonsuz bir merdiven devre kurulmuştur. $i$ miliamper, $v$ volt cinsinden olmak üzere, seri bağlı her S lambası $i = 15\\sqrt v$, paralel bağlı her P lambası $i = 8\\sqrt v$ yasasına uymaktadır. Merdiven devre, 16 V\'luk bir kaynaktan 500 Ω üzerinden beslenmektedir.',
      fig: 'V1 V 0,0 0,4 16 flip\nR1 R 0,0 4,0 500 i="i"\nS1 LAMP 4,0 8,0 name="S"\nP1 LAMP 8,0 8,4 name="P"\nS2 LAMP 8,0 12,0 name="S"\nP2 LAMP 12,0 12,4 name="P"\nS3 LAMP 12,0 16,0 name="S"\nP3 LAMP 16,0 16,4 name="P"\nW 16,0 17.5,0\nW 0,4 17.5,4\nT 18.6,0 "···"\nT 18.6,4 "···"\nN 4,0 u t', alt: '16 voltluk kaynak ve 500 ohmluk direnç, lambalardan oluşan bir merdiven devreyi beslemektedir: seri S lambası ve paralel P lambası sonsuza kadar tekrarlanır. Merdiven devrenin giriş düğümü u\'dur.',
      ask: [{ q: 'u düğümünden görülen merdiven devrenin tamamı, $i = K\\sqrt v$ yasasına uyan tek bir lamba gibi davranır. $K$ değerini mA/√V biriminde bulunuz.', ans: 12, unit: '' }, { q: 'u düğümünün gerilimini bulunuz.', ans: 4, unit: 'V' }, { q: 'İlk seri lambanın çektiği gücü bulunuz.', ans: 61.44, unit: 'mW' }, { q: 'Dördüncü seri lambadan geçen akımı bulunuz.', ans: 5.184, unit: 'mA' }],
      hints: ['Merdiven devrenin neden karekök yasasına uyduğunu gösteriniz: Bütün akımları $c$ ile, bütün gerilimleri $c^2$ ile çarpınız ve KAY, KGY ile lamba yasalarının sağlanıp sağlanmadığını inceleyiniz.', 'İlk S ve ilk P lambalarını çıkarınız. Geri kalan kısım, aynı $K$ değerine sahip aynı merdiven devredir.', 'Gerilimleri giriş akımı $i$ cinsinden yazınız. $\\dfrac1{K^2} = \\dfrac1{15^2} + \\dfrac1{(8+K)^2}$ denklemi elde edilir. $K$ büyüdükçe sol taraf sağ taraftan daha hızlı azalır; bu nedenle tek bir çözüm vardır. Tam sayıları deneyiniz.'],
      steps: [
        ['**Merdiven devre, karekök yasasına uyan bir elemandır.** Devrenin geçerli bir çözümü alınsın ve her akım $c$ ile, her gerilim $c^2$ ile çarpılsın. Bütün akımlar aynı oranda değiştiği için KAY, bütün gerilimler aynı oranda değiştiği için KGY sağlanır. $\\sqrt{c^2v} = c\\sqrt v$ olduğundan lamba yasalarının her biri de sağlanır. Dolayısıyla giriş akımı, giriş geriliminin kareköküyle orantılıdır.', r`i = K\sqrt{v}`],
        ['**Kendine benzerlik.** İlk S ve ilk P çıkarılır. Geriye aynı sonsuz merdiven devre kalır; dolayısıyla $K$ değeri de aynıdır. İlk P\'nin gerilimi $v_1$ olsun. İlk P ile devrenin geri kalanının ortak gerilimi $v_1$\'dir.', r`i = 8\sqrt{v_1} + K\sqrt{v_1} = (8+K)\sqrt{v_1}`, 'S1 LAMP 0,0 5,0 name="S" i="i"\nP1 LAMP 5,0 5,4 name="P" v="v_1 "\nB1 X 10,0 10,4 name="K"\nW 5,0 10,0\nW 0,4 10,4\nP 0,0 u l\nP 0,4 "" l', 'İlk seri lamba, ardından ilk paralel lamba ve ona paralel bağlı, merdiven devrenin geri kalanını temsil eden K kutusu'],
        ['Her iki lamba yasasından gerilim çekilir ve gerilimler toplanır (KGY).', r`v = \left(\frac{i}{15}\right)^2 + \left(\frac{i}{8+K}\right)^2`],
        ['Öte yandan merdiven devrenin tamamı için de $v = (i/K)^2$ geçerlidir. Denklemin iki tarafı $i^2$\'ye bölünür.', r`\frac1{K^2} = \frac1{15^2} + \frac1{(8+K)^2}`],
        ['15\'ten küçük tam sayılar denenir. $K=12$ için sağ taraftaki paydalarda 15 ve 20 sayıları bulunur.', r`\frac1{225}+\frac1{400} = \frac{16+9}{3600} = \frac{1}{144} \;\;\checkmark\qquad K = 12`],
        ['Başka bir çözümün bulunup bulunmadığı da incelenmelidir. Koşul $\\frac1{K^2}-\\frac1{(8+K)^2} = \\frac1{225}$ biçiminde yazılır. $K$ büyüdükçe sol taraf sürekli azalır; bu nedenle 1/225 değerini yalnızca bir kez alır.'],
        ['**Çalışma noktası.** 500 Ω\'luk dirençteki gerilim düşümü $0.5\\times12\\sqrt v = 6\\sqrt v$ volttur. $x=\\sqrt v$ yazılırsa:', r`\begin{aligned}&x^2 + 6x - 16 = 0\\[4pt] &\Rightarrow\; (x-2)(x+8)=0\\[4pt] &\Rightarrow\; v = 4\ \text{V},\; i = 24\ \text{mA}\end{aligned}`],
        ['**İlk seri lamba.**', r`\begin{aligned}&v_S = \left(\frac{24}{15}\right)^2 = 2.56\ \text{V}\\[4pt] &p = 2.56\times24 = 61.4\ \text{mW}\end{aligned}`],
        ['**Sonraki halkaya geçen akım.** İlk P\'de akım $8 : K$ oranında bölünür, çünkü her iki kol için de $\\sqrt{v_1}$ aynıdır.', r`\frac{i_{\text{sonraki}}}{i} = \frac{12}{8+12} = 0.6`],
        ['Her halka, akımın 0.6 katını sonraki halkaya iletir. Dördüncü seri lambanın akımı üç bölünmeden sonra elde edilir.', r`i_4 = 24\times0.6^3 = 5.18\ \text{mA}`],
      ],
      check_note: 'İlk S\'den sonra gerilim $4-2.56 = 1.44$ V\'tur. İlk P $8\\times1.2 = 9.6$ mA, geri kalan kısım $12\\times1.2 = 14.4$ mA çeker. Toplam akım 24 mA\'dir.',
      check: () => { /* work backwards through a finite ladder of 40 links, then fit the source */ const run = s => { let v = s * s, i = 0; const cur = []; for (let k = 0; k < 40; k++) { i += 8 * Math.sqrt(v); cur.unshift(i); v += (i / 15) ** 2; } return { v, i, cur }; }; const s = Math.exp(bis(q => { const o = run(Math.exp(q)); return o.v + 0.5 * o.i - 16; }, -60, 1)), o = run(s); return [o.i / Math.sqrt(o.v), o.v, (o.i / 15) ** 2 * o.i, o.cur[3]]; } },
  ],
});
})();
