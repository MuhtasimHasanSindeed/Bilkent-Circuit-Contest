/* Generated from ../s7.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
/* the lesson lamp: i = 20 sqrt(v) mA */
const lamp = (V, R, k = 20) => { const a = R * k / 1000, x = (-a + Math.sqrt(a * a + 4 * V)) / 2; return { v: x * x, i: k * x }; };
const bis = (f, a, b) => { for (let k = 0; k < 90; k++) { const m = (a + b) / 2; f(m) > 0 ? b = m : a = m; } return a; };
const tri = (A, T) => [[0, 0], [T / 4, A], [3 * T / 4, -A], [T, 0]];
BCC.lesson({
  id: 's7',
  intro: 'Bazı elemanlar Ohm yasasına uymaz. Bu derste bunlardan ikisini, ideal diyodu ve lambayı, zaten bildiğin yasalarla çözmeyi öğreneceksin. Son bölüm, 1. Turun tamamı için bir plan.',
  goals: [
    'Eleman doğrusal değilse hangi yasaların geçerli kaldığını, hangi kestirmelerin çöktüğünü söylemek',
    'İdeal bir diyodun iletimde mi kesimde mi olduğuna karar vermek ve bunu kanıtlamak',
    'İki ya da üç diyotlu devreleri çözmek ve çıkışın girişe göre grafiğini çizmek',
    'Bir lambanın çalışma noktasını grafikten, tablodan veya formülden bulmak',
    'Kareköklü bir yasayı ikinci dereceden denkleme çevirmek ve doğru kökü seçmek',
    '1. Turdaki her soru için hızla yöntem seçmek ve 120 dakikayı iyi kullanmak',
  ],
  prereqs: [
    { title: 'İkinci dereceden denklemin kök formülü', body: [
      '$x^2 + bx = c$ biçimindeki bir denklem, kareye tamamlanarak çözülebilir.',
      { derive: [
        [r`x^2 + bx + \frac{b^2}{4} = c + \frac{b^2}{4}`, 'İki tarafa aynı sayıyı ekle. Bu sayı, sol taraf tam kare olsun diye seçilir.'],
        [r`\left(x+\frac b2\right)^2 = c + \frac{b^2}{4}`, 'Doğrulamak için parantezi aç.'],
        [r`x = -\frac b2 \pm\sqrt{c + \frac{b^2}{4}}`, 'Karekök al. Her iki işaret de denklemin bir çözümünü verir.'],
      ] },
      'Örnek: $x^2 + 5x = 14$. Buradan $x = -2.5 \\pm \\sqrt{14 + 6.25} = -2.5\\pm4.5$ çıkar, yani $x = 2$ veya $x = -7$. Bir devrede genellikle köklerden yalnızca birinin fiziksel anlamı vardır.',
      { ask: { q: '$x^2 + 4x = 12$ denklemini çöz. Pozitif kök kaçtır?', ans: 2, unit: '', why: '$x = -2+\\sqrt{12+4} = -2+4 = 2$. Kontrol: $4 + 8 = 12$.' } },
    ] },
    { title: 'Karekökü tersten okumak', body: [
      '$i = k\\sqrt v$ ise iki tarafın karesini alınca $i^2 = k^2v$, yani $v = (i/k)^2$ bulunur. İki ifade de aynı eğriyi anlatır. $v$ biliniyorsa birincisini, $i$ biliniyorsa ikincisini kullan.',
      'Gerilim dört katına çıkınca akım yalnızca iki katına çıkar, çünkü $\\sqrt4 = 2$.',
    ] },
    { title: 'İki grafiğin kesiştiği yer', body: [
      'Bir koşul $(v, i)$ noktasının A eğrisi üzerinde, başka bir koşul da B eğrisi üzerinde olduğunu söylesin. İkisi birden sağlanmalıdır, bu yüzden cevap eğrilerin **kesiştiği** noktadır. İki bilinmeyenli iki denklemi çözmek de aynı anlama gelir.',
      'Bir doğru çizmek için iki nokta yeter. En kolay iki nokta, doğrunun eksenleri kestiği yerlerdir: $i = 0$ koyup $v$\'yi bul, sonra $v = 0$ koyup $i$\'yi bul.',
    ] },
    { title: 'Çelişkiyle kanıt', body: [
      'Bir kapı ya açıktır ya kapalıdır. Açık olduğunu varsay. Bu seni imkânsız bir sonuca götürüyorsa varsayım yanlıştır, demek ki kapı kapalıdır. Diyotlarda da aynı mantığı kullanacağız: bir durum varsay, hesapla ve imkânsız bir şey çıkıyor mu diye bak.',
    ] },
  ],
  sections: [
    { title: 'Eleman doğrusal olmayınca ne değişir?', body: [
      'Gerilimi iki katına çıkınca akımı da iki katına çıkıyorsa ve gerilimler toplandığında bu gerilimlere ait akımlar da toplanıyorsa eleman **doğrusaldır**. $i = v/R$ olduğu için direnç ikisini de sağlar.',
      'Şimdi küçük bir telli (akkor) lamba al. Bu derste tek bir lamba modeli kullanıyoruz, $v$ volt cinsinden:',
      { eq: r`i = 20\sqrt{v}\ \ \text{mA}` },
      { table: [['Gerilim', '1 V', '4 V', '9 V', '16 V'], ['Akım', '20 mA', '40 mA', '60 mA', '80 mA'], ['$v/i$', '50 Ω', '100 Ω', '150 Ω', '200 Ω']] },
      'Eğri neden bükülüyor? Güç arttıkça lambanın teli daha çok ısınır. Sıcak metalde atomlar daha şiddetli titreşir ve elektronların yolunu daha çok keser, bu yüzden direnç artar. Akım yine büyür ama gittikçe daha yavaş.',
      { plot: { x: [0, 16], y: [0, 100], xl: 'v (V)', yl: 'i (mA)', alt: 'Lamba eğrisi önce dik yükselip sonra yatıklaşıyor. Başlangıç noktasından çizilen bir kiriş ve bir teğet, 4 volt, 40 miliamper noktasından geçiyor.', series: [{ name: 'lamba', f: v => 20 * Math.sqrt(Math.max(v, 0)) }, { name: 'kiriş, 100 Ω', pts: [[0, 0], [10, 100]], dash: 1 }, { name: 'teğet, 200 Ω', pts: [[0, 20], [16, 100]], dash: 1 }], marks: [{ x: 4, y: 40, label: '4 V, 40 mA', side: 'l' }] }, cap: 'Aynı noktada iki farklı “direnç”. Kiriş sana $v/i$ oranını verir. Teğet ise akımın küçük bir değişime nasıl karşılık verdiğini gösterir.' },
      { h: 'İki ayrı direnç' },
      { derive: [
        [r`R_{\text{statik}} = \frac{v}{i} = \frac{4\ \text{V}}{40\ \text{mA}} = 100\ \Omega`, '**Statik direnç**: kirişin, amper başına volt olarak okunan eğimi. Güç hesabında ve o anki durum için bunu kullan.'],
        [r`\begin{aligned}&v = \left(\frac{i}{k}\right)^2\\[4pt] &\Rightarrow\; v+\Delta v = \frac{i^2 + 2i\,\Delta i + (\Delta i)^2}{k^2}\end{aligned}`, 'Şimdi akımı çok küçük bir $\\Delta i$ kadar değiştir ve gerilimin nasıl değiştiğine bak. Buradaki $k$, lambamızın 20 mA değeridir.'],
        [r`\frac{\Delta v}{\Delta i} \approx \frac{2i}{k^2} = 2\,\frac{v}{i}`, '$v = i^2/k^2$ ifadesini çıkar ve çok küçük olan $(\\Delta i)^2$ terimini at. Son biçimde bir kez daha $v = i^2/k^2$ kullanılıyor.'],
        [r`R_{\text{eğim}} = 200\ \Omega`, 'Bu lambada **eğim direnci** her zaman statik direncin iki katıdır. Sıradan bir dirençte ikisi eşittir.'],
      ], title: 'Statik direnç ve eğim direnci' },
      { h: 'Ne hâlâ işe yarar, ne yaramaz?' },
      { table: [['Hâlâ doğru', 'Artık genel olarak doğru değil'], ['KAY ve KGY', 'tek ve sabit bir $R$ ile $i = v/R$'], ['$p = vi$ ve güç dengesi', 'süperpozisyon'], ['devrenin **doğrusal olan geri kalanı** için Thévenin', 'lambayı $R_{eq}$ formülüne koymak'], ['paralel elemanlarda ortak gerilim, seri elemanlarda ortak akım', '“kaynağı iki katına çıkar, her şey iki katına çıksın”']] },
      'KAY ve KGY geçerli kalır, çünkü yükün ve enerjinin korunumundan gelirler. Elemanların neden yapıldığı onları ilgilendirmez.',
      'Kısa bir deneme süperpozisyonun çöktüğünü gösterir. Lambamız 1 V\'ta 20 mA, 4 V\'ta 40 mA çeker. Süperpozisyon geçerli olsaydı $1+4 = 5$ V\'ta 60 mA çekerdi. Gerçek değer ise $20\\sqrt5 = 44.7$ mA.',
      { trap: 'Lambanın bir gerilimdeki direncini alıp başka bir gerilimde kullanma. 4 V\'ta 100 Ω olan bir lamba, 12 V\'ta 100 Ω **değildir**.' },
      { ask: { q: 'Lambamız 9 V\'ta çalışıyor. Gerilim 36 V\'a çıkarılıyor. **Gücü** kaç katına çıkar?', ans: 8, unit: '', why: 'Akım iki katına, gerilim dört katına çıkar. $p = vi$ ise $2\\times4 = 8$ katına çıkar. Dirençte bu 16 olurdu.' } },
    ] },
    { title: 'İdeal diyot', body: [
      '**Diyot**, akımı yalnızca tek yönde geçirir. Semboldeki üçgen, akımın akabileceği yönü gösterir. Çizgi, akımın çıktığı uçtadır. Akımın girdiği uca **anot**, çizginin bulunduğu uca **katot** denir.',
      '**İdeal** diyot, kusursuz bir otomatik anahtardır:',
      { table: [['Durum', 'Neye benzer?', 'Bildiğin', 'Kontrol edeceğin'], ['**İletimde**', 'tel', '$v = 0$', '$i \\ge 0$'], ['**Kesimde**', 'açık devre', '$i = 0$', '$v \\le 0$']] },
      'Burada $v$ geriliminin + ucu anottadır, $i$ akımı da anottan katoda akar.',
      { plot: { x: [-6, 4], y: [-2, 10], xl: 'v, anot eksi katot (V)', yl: 'i (mA)', alt: 'İdeal diyot eğrisi: negatif gerilim ekseni boyunca akım sıfır, sonra sıfır gerilimde akım ekseni boyunca dik yukarı', series: [{ pts: [[-6, 0], [0, 0], [0, 10]] }], marks: [{ x: -3, y: 0, label: 'kesimde', side: 't' }, { x: 0, y: 6, label: 'iletimde', side: 'r' }] }, cap: 'Eğri, başlangıç noktasında köşe yaparak birleşen iki doğru parçasından oluşur. Parçaların her biri tek başına basittir. Diyodu doğrusal olmaktan çıkaran şey bu köşedir.' },
      'Dikkat et: $vi$ çarpımı eğrinin her yerinde sıfırdır. İdeal diyot hiç güç harcamaz.',
      { live: 'V1 V 0,0 0,4 10 flip\nD1 D 0,0 4,0\nR1 R 4,0 4,4 2k\nW 0,4 4,4\nGND 0,4\nV2 V 9,0 9,4 10 flip\nD2 D 13,0 9,0\nR2 R 13,0 13,4 2k\nW 9,4 13,4\nGND 9,4', novolts: true, alt: 'Solda: 10 volt kaynak, ucu kaynaktan uzağa bakan diyot, 2 k direnç, akım akıyor. Sağda: diyot ters çevrilmiş, akım yok.', cap: 'Solda diyot iletimde, 10 V\'un tamamı direncin üzerinde ve 5 mA akıyor. Sağda diyot ters çevrilmiş. Kesimde olduğu için akım akmıyor ve 10 V\'un tamamı diyodun üzerinde.' },
      'Gerçek diyotlar iletime geçmek için küçük bir gerilim ister ve yumuşak bir eğri izler. 1. Turda yalnızca ideal model kullanılır, biz de öyle yapıyoruz.',
      { trap: 'Kesimdeki diyot için $v = 0$ yazma. Sıfır olan onun **akımıdır**. Gerilimi ise, pozitif olmadığı sürece, devrenin geri kalanı neyi gerektiriyorsa odur.' },
      { ask: { q: 'Yukarıda sağdaki devrede diyodun gerilimi (anot eksi katot) kaçtır?', ans: -10, unit: 'V', why: 'Akım akmadığı için direncin gerilimi 0 V\'tur. Anot 0 V\'ta, katot 10 V\'tadır.' } },
    ] },
    { title: 'Varsay, çöz, kontrol et', body: [
      'Diyodun yalnızca iki durumu vardır ve her ikisinde de devre doğrusaldır. Ama hangi durumda olduğunu baştan bilmezsin. Çözüm yolu şu: önce tahmin et, sonra tahminin doğru olup olmadığını devre sana söylesin.',
      '1. Her diyot için bir durum **varsay**. İletimdeki diyotların yerine tel, kesimdekilerin yerine açık devre koy.\n2. Kalan devreyi **çöz**. İçinde yalnızca dirençler ve kaynaklar vardır.\n3. Her diyodu **kontrol et**. İletimde: $i\\ge0$ mı? Kesimde: $v\\le0$ mı?\n4. Bütün kontroller tutuyorsa iş bitti. Biri tutmuyorsa varsayım yanlıştı. Onu değiştir ve baştan başla.',
      { h: 'Tutmayan kontrol neden bir kanıttır?' },
      '“İletimde” varsaydın ve $i = -2$ mA buldun diyelim. İletimdeki diyot negatif akım taşıyamaz, demek ki varsayım kendi kendisiyle çelişiyor. Tek diyot varsa geriye tek durum kalır: diyot kesimdedir. Bu tam bir kanıttır, ama gerilimleri bulmak için ikinci bir hesap gerekir.',
      'Peki bütün kontroller tutarsa? O zaman KAY\'ı, KGY\'yi ve her elemanı sağlayan gerilimleri ve akımları bulmuşsun demektir. Bu dersteki gibi direnç, kaynak ve ideal diyotlardan oluşan devrelerin böyle tek bir çözümü vardır. Yani aramayı bırakabilirsin.',
      { h: 'Tek diyot için kestirme' },
      'Diyodu çıkar ve boş kalan iki uca bak. Geri kalan devre doğrusaldır, yani bir Thévenin eşdeğeri vardır. $V_{th}$ anottan katoda doğru ölçülür.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nD1 D 5,0 5,4 name="" i="i"\nW 0,4 5,4', alt: 'Thévenin kaynağı ve uçlarına bağlı diyot, anot üstte' },
      { derive: [
        [r`V_{th} > 0 \;\Rightarrow\; \text{iletimde},\quad i = \frac{V_{th}}{R_{th}}`, 'İletimde varsay: diyot bir teldir, $i = V_{th}/R_{th}$. Bu pozitif, kontrol tutar.'],
        [r`V_{th} < 0 \;\Rightarrow\; \text{kesimde},\quad v = V_{th}`, 'Kesimde varsay: akım yok, bu yüzden $V_{th}$\'nin tamamı diyodun üzerindedir. Bu negatif, kontrol tutar.'],
      ] },
      { key: 'Tek diyot: diyodu çıkar, anottan katoda açık devre gerilimini bul. **Pozitifse iletimde, negatifse kesimdedir.**' },
      { example: 'hangi durumda?', text: 'a ve b noktalarının gerilimlerini ve diyot akımını bul.', fig2: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 4k\nR2 R 4,0 4,4 2k flip\nD1 D 4,0 9,0\nR3 R 9,0 14,0 3k\nV2 V 14,0 14,4 6\nW 0,4 14,4\nN 4,0 a t\nN 9,0 b t\nGND 0,4', alt: '12 volt, 4 k üzerinden a düğümüne; a\'dan toprağa 2 k; a\'dan b\'ye bir diyot; b\'den 3 k üzerinden 6 volt kaynağa', steps: [
        ['Diyodu çıkar. Solda basit bir gerilim bölücü kalır.', r`v_a = 12\times\frac{2}{4+2} = 4\ \text{V}`, 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 4k\nR2 R 4,0 4,4 2k flip\nW 4,0 5.5,0\nW 7.5,0 9,0\nR3 R 9,0 14,0 3k\nV2 V 14,0 14,4 6\nW 0,4 14,4\nP 5.5,0 a t\nP 7.5,0 b t\nGND 0,4', 'Diyodu çıkarılmış devre, a ile b arası açık'],
        ['Sağda akım akmaz, bu yüzden 3 kΩ\'luk dirençte gerilim düşmez.', r`v_b = 6\ \text{V}`],
        ['Anottan katoda açık devre gerilimi negatif, demek ki diyot kesimde.', r`v_a - v_b = 4 - 6 = -2\ \text{V}`],
        ['Kesimdeki diyot açık devredir, yani az önce bulduğumuz gerilimler cevabın kendisidir. Akım 0.', r`v_a = 4\ \text{V},\quad v_b = 6\ \text{V},\quad i = 0`],
        ['“İletimde” varsaysaydın ne olurdu? O zaman a ve b tek düğüm olur ve KAY, mA ve kΩ ile şunu verir:', r`\begin{aligned}&\frac{12-v}{4} = \frac v2 + \frac{v-6}{3}\\[4pt] &\Rightarrow\; v = \frac{60}{13} = 4.62\ \text{V}\end{aligned}`],
        ['Bu durumda a\'dan b\'ye diyot akımı negatif çıkardı. Bu “iletimde” varsayımıyla çelişir ve diyodun kesimde olduğunu bir kez daha kanıtlar.', r`i = \frac{4.62-6}{3} = -0.46\ \text{mA}`],
      ] },
      { explore: { title: 'Diyodu eşikten geçir', text: 'Aynı devre, ama $V_1$ ayarlanabiliyor. Diyodun iletime geçtiği değeri bul.',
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
GND 0,4`, novolts: true, alt: 'Gerilim bölücü, a\'dan b\'ye diyot ve 3 k\'nin arkasında 6 volt kaynak',
        read: (p, s) => { const d = s.dc(), i = d.i('D1'); return [['$v_a$', d.v('a'), 'V'], ['$v_b$', d.v('b'), 'V'], ['Diyot akımı', i < 1e-9 ? '0' : i, 'A'], ['Diyot', i > 1e-9 ? 'iletimde' : 'kesimde']]; },
        note: p => p.V < 18 ? `Diyot olmasaydı a ${+(p.V / 3).toFixed(2)} V'ta olurdu, bu da 6 V'tan küçük. Diyot kesimde kalır.` : p.V === 18 ? 'Tam eşikte: 18 V ÷ 3 = 6 V, iki tarafta da. Ne akım var ne gerilim. Burada iki durum da doğrudur.' : `Diyot olmasaydı a ${+(p.V / 3).toFixed(2)} V'ta olurdu, bu da 6 V'tan büyük. Demek ki diyot iletimde, a ve b aynı gerilimde.` } },
      { ask: { q: 'Bir diyodun kesimde olduğunu varsaydın ve anottan katoda 3 V buldun. Bundan ne çıkar?', options: ['Diyot kesimdedir ve üzerinde 3 V vardır', 'Varsayım yanlıştı. Diyot iletimdedir', 'Devrenin çözümü yoktur'], answer: 1, why: 'Kesimdeki diyodun gerilimi ancak sıfır ya da negatif olabilir. “İletimde” varsay ve yeniden çöz.', wrong: ['İdeal diyot ileri yöndeki bir gerilimi tutamaz.', , 'Çözümü var. Sen yalnızca yanlış durumdan başladın.'] } },
    ] },
    { title: 'İki, üç ve daha çok diyot', body: [
      'İki diyotta dört, üç diyotta sekiz farklı durum birleşimi vardır. Hepsini tek tek deneyebilirsin ama iyi bir ilk tahmin çoğu zaman bu zahmetten kurtarır. Öyle bir düzen var ki cevabı bir bakışta görürsün.',
      { h: 'En yüksek kazanır, en düşük kazanır' },
      { fig: 'P 0,0 A l\nD1 D 0,0 4,0\nP 0,3 B l\nD2 D 0,3 4,3\nW 4,0 4,3 6,3\nR1 R 4,3 4,7 R name=""\nGND 4,7\nP 6,3 "v_o" r\nT 3,9.2 "yüksek kazanır"\nP 12,0 A l\nD3 D 16,0 12,0\nP 12,3 B l\nD4 D 16,3 12,3\nW 16,0 16,3 18,3\nR2 R 16,3 16,7 R name=""\nP 16,7 "+10 V" b\nP 18,3 "v_o" r\nT 15.5,9.2 "düşük kazanır"', alt: 'Solda: A ve B girişleri, katotları birleşik iki diyodun anotlarına bağlı, toprağa bir direnç var. Sağda: diyotlar ters çevrilmiş, anotlar birleşik, direnç artı 10 volta gidiyor.' },
      '**Soldaki devre.** Katotlar birleşik. A 8 V\'ta, B 5 V\'ta olsun. İletimdeki diyot B\'ninki olabilir mi? O zaman çıkış 5 V olurdu ve 1. diyot, kesimdeyken üzerinde $8-5 = +3$ V taşırdı. Bu imkânsız. Demek ki 1. diyot iletimde, çıkış 8 V, 2. diyot ise $5 - 8 = -3$ V ile kesimde.',
      '**Sağdaki devre.** Anotlar birleşik ve direnç çıkışı yukarı çekiyor. Aynı düşünce tersinden kurulunca en düşük girişin kazandığı görülür.',
      { key: '**Katotlar** birleşik ve direnç daha düşük bir gerilime gidiyorsa çıkış **en yüksek** girişi izler. **Anotlar** birleşik ve direnç daha yüksek bir gerilime gidiyorsa çıkış **en düşük** girişi izler.' },
      'Girişler yalnızca “yüksek” (10 V) veya “düşük” (0 V) olabiliyorsa soldaki devre “A **veya** B yüksek”, sağdaki devre “A **ve** B yüksek” sonucunu verir. Basit mantık kapıları böyle kurulabilir.',
      { explore: { title: 'Seçici', text: 'İki girişi ayarla, sonra diyotları ters çevir.',
        params: [{ k: 'g', label: 'Tür', options: [['katotlar birleşik, direnç toprağa', 0], ['anotlar birleşik, direnç +10 V\'a', 1]], val: 0 }, { k: 'A', label: 'A girişi', min: 0, max: 10, step: 1, val: 8, unit: 'V' }, { k: 'B', label: 'B girişi', min: 0, max: 10, step: 1, val: 5, unit: 'V' }],
        circuit: p => `VA V -4,0 -4,7 ${p.A} name="V_A" flip
W -4,0 0,0
VB V 0,3 0,7 ${p.B} name="V_B" flip
` + (p.g ? 'D1 D 4,0 0,0\nD2 D 4,3 0,3\nR1 R 4,3 8,3 2k\nVS V 8,3 8,7 10\nW 4,0 4,3\nW -4,7 8,7' : 'D1 D 0,0 4,0\nD2 D 0,3 4,3\nR1 R 4,3 4,7 2k\nW 4,0 4,3\nW -4,7 4,7') + '\nGND 0,7\nN 4,3 o r', novolts: true, alt: 'A ve B kaynakları, diyotlar üzerinden bir direncin bağlı olduğu ortak o çıkış düğümüne bağlı',
        read: (p, s) => { const d = s.dc(), on = n => (d.i(n) > 1e-9 ? 'iletimde' : 'kesimde'); return [['Çıkış $v_o$', d.v('o'), 'V'], ['$D_1$ (A girişi)', on('D1')], ['$D_2$ (B girişi)', on('D2')]]; },
        note: p => p.A === p.B ? 'Girişler eşit: çıkış da aynı gerilimdedir. Akımın iki diyot arasında nasıl paylaşıldığını ideal model belirleyemez.' : p.g ? `Çıkışı düşük olan giriş, ${Math.min(p.A, p.B)} V, belirler.` : `Çıkışı yüksek olan giriş, ${Math.max(p.A, p.B)} V, belirler.` } },
      { h: 'İşin içine dirençler girince' },
      'Diyot kollarında direnç varsa bu düzen tek başına yetmez. Yine varsay, çöz, kontrol et.',
      { example: 'iki diyot, bir çelişki', text: 'n düğümünün gerilimini ve iki diyodun akımını bul.', fig2: 'P 0,0 "+12 V" l\nR1 R 0,0 5,0 6k\nD2 D 5,0 5,4\nGND 5,4\nD1 D 5,0 9,0\nR2 R 9,0 14,0 3k\nP 14,0 "−12 V" r\nN 5,0 n t\nN 9,0 x t', alt: 'Artı 12 volt, 6 k üzerinden n düğümüne. 2. diyot n\'den aşağı, toprağa. 1. diyot n\'den x\'e. x\'ten 3 k üzerinden eksi 12 volta.', steps: [
        ['**İlk deneme: ikisi de iletimde.** O zaman n toprağa, x de n\'ye bağlı olur, yani ikisi de 0 V\'tadır.', r`i_{R1} = \frac{12-0}{6} = 2\ \text{mA},\qquad i_{D1} = i_{R2} = \frac{0-(-12)}{3} = 4\ \text{mA}`],
        ['n\'de KAY, $D_2$\'nin akımını verir.', r`i_{D2} = 2 - 4 = -2\ \text{mA}`],
        ['İletimdeki bir diyotta negatif akım olamaz. Bu birleşim elendi.'],
        ['**İkinci deneme: $D_1$ iletimde, $D_2$ kesimde.** Geriye +12 V\'tan −12 V\'a giden tek bir çevre kalır.', r`i = \frac{12-(-12)}{6+3} = 2.67\ \text{mA}`, 'P 0,0 "+12 V" l\nR1 R 0,0 5,0 6k\nW 5,0 9,0\nR2 R 9,0 14,0 3k\nP 14,0 "−12 V" r\nN 7,0 "n = x" t', '1. diyot artık bir tel, 2. diyot çıkarılmış: artı ve eksi 12 volt arasında 6 k ve 3 k seri'],
        ['n\'nin gerilimi:', r`v_n = 12 - 6\times2.67 = -4\ \text{V}`],
        ['**Kontrol.** $D_1$ +2.67 mA taşıyor, uygun. $D_2$\'nin anottan katoda gerilimi $-4 - 0 = -4$ V, uygun. İki kontrol de tuttu, çözüm budur.'],
      ] },
      { trap: 'Birden çok diyot varken bir kontrol tutmazsa yalnızca **bu birleşimin** yanlış olduğunu kanıtlamış olursun. Öbür diyotların durumu da değişebilir. Baştan çöz ve hepsini yeniden kontrol et.' },
      { ask: { q: '2 V, 7 V ve 4 V\'luk üç giriş, üç diyodun anotlarına bağlı. Katotlar birleşik ve oradan toprağa bir direnç gidiyor. Çıkış kaçtır?', ans: 7, unit: 'V', why: 'Katotlar birleşik: en yüksek giriş kazanır. Öbür iki diyodun üzerinde −5 V ve −3 V vardır, ikisi de kesimdedir.' } },
    ] },
    { title: 'Girişe göre çıkış', body: [
      'Şimdi $v_i$ girişi yavaşça değişsin. Devre her an yine kaynaklardan, dirençlerden ve diyotlardan oluşan bir devredir, bu yüzden her $v_i$ aralığı için onu bir kez çöz. Sonuç, $v_o$\'nun $v_i$\'ye göre grafiğidir. Buna **transfer eğrisi** denir.',
      'Diyot durumlarının her birleşimi bir doğru parçası verir. Parçalar **kırılma noktalarında** birleşir. Orada bir diyot tam durum değiştirmektedir. Böyle bir noktada diyot için aynı anda hem $v = 0$ **hem de** $i = 0$ olur.',
      { h: 'Yarım dalga doğrultucu' },
      { fig: 'P 0,0 "v_i" l\nD1 D 0,0 5,0\nR1 R 5,0 5,4 R name=""\nW 5,0 7,0\nP 7,0 "v_o" r\nGND 5,4', alt: 'Giriş bir diyot üzerinden çıkışa bağlı, çıkıştan toprağa bir direnç var' },
      '$v_i > 0$ ise diyot iletimdedir ve $v_o = v_i$. $v_i < 0$ ise diyot kesimdedir, $R$\'den akım geçmez ve $v_o = 0$. Devre pozitif yarıyı geçirir, negatif yarıyı durdurur.',
      { plot: { x: [0, 8], y: [-12, 12], xl: 't (s)', yl: 'gerilim (V)', alt: 'Artı ve eksi 10 volt arasında üçgen biçimli giriş. Çıkış, giriş pozitifken girişe eşit, diğer zamanlarda sıfır.', series: [{ name: 'giriş $v_i$', pts: tri(10, 4).concat(tri(10, 4).slice(1).map(p => [p[0] + 4, p[1]])), dash: 1, c: 2 }, { name: 'çıkış $v_o$', pts: [[0, 0], [1, 10], [2, 0], [4, 0], [5, 10], [6, 0], [8, 0]], c: 1 }] }, cap: 'Yavaş değişen üçgen biçimli bir giriş. Burada enerji depolayan hiçbir şey yok, bu yüzden çıkış her an yalnızca o andaki girişe bağlıdır.' },
      { h: 'Köprü doğrultucu' },
      { fig: 'W -3,3 2,3\nP -3,3 "v_i +" t\nD1 D 2,3 5,0 name="D_1 " flip\nD2 D 8,3 5,0 name="D_2"\nD3 D 5,6 2,3 name="D_3" flip\nD4 D 5,6 8,3 name=" D_4"\nW 8,3 8,7.5 -3,7.5\nP -3,7.5 "v_i −" b\nW 5,0 12,0\nR1 R 12,0 12,6 R name="" v="v_o"\nW 5,6 12,6', alt: 'Baklava biçiminde dört diyot. Giriş sol ve sağ köşelere, R yük direnci üst ve alt köşelere bağlı.', cap: 'Dört diyodun hepsi üst köşeye doğru bakar. Yük direnci sağda.' },
      '$v_i > 0$ ise akım $D_1$, yük direnci, $D_4$ yolunu izler. $v_i < 0$ ise $D_2$, yük direnci, $D_3$ yolunu izler. Her iki durumda da yük direncinden yukarıdan aşağıya geçer. Çıkış, girişin işaretsiz büyüklüğüdür: $v_o = |v_i|$.',
      'Bu çizimde sağ köşeye giden tel ile yük direncine giden tel bir yerde nokta olmadan kesişiyor. Nokta yoksa bağlantı da yoktur.',
      { h: 'Kırpıcı' },
      { explore: { title: 'Gerilimi sınırla', text: 'Diyot, $r$ direnci üzerinden $V_B$ kaynağına gidiyor. Çıkış $V_B$\'nin altında kaldığı sürece diyot kesimdedir ve çıkış girişi aynen izler.',
        params: [{ k: 'v', label: 'Giriş $v_i$', min: -10, max: 10, step: 0.5, val: 8, unit: 'V' }, { k: 'B', label: '$V_B$', min: 0, max: 8, step: 1, val: 4, unit: 'V' }, { k: 'r', label: 'Direnç $r$', options: [['1 kΩ', 1000], ['0.25 kΩ', 250], ['0 (tel)', 0]], val: 1000 }],
        circuit: p => `Vi V 0,0 0,8 ${p.v} name="v_i" flip
R1 R 0,0 5,0 1k name="R"
D1 D 5,0 5,3
` + (p.r ? `r R 5,3 5,5 ${p.r === 250 ? '0.25k' : '1k'} name="r"` : 'W 5,3 5,5') + `
VB V 5,5 5,8 ${p.B} name="V_B"
W 0,8 5,8
N 5,0 o r
GND 0,8`, novolts: true, alt: 'Giriş kaynağı, o çıkış düğümüne 1 k direnç ve o\'dan toprağa seri bağlı diyot, direnç ve V B kaynağı',
        read: (p, s) => { const d = s.dc(); return [['Çıkış $v_o$', d.v('o'), 'V'], ['Diyot', d.i('D1') > 1e-9 ? 'iletimde' : 'kesimde'], ['$V_B$\'den sonraki eğim', String(p.r / (1000 + p.r))]]; },
        plot: (p, s) => { const f = v => (v < p.B ? v : p.B + (v - p.B) * p.r / (1000 + p.r)); return { x: [-10, 10], y: [-10, 10], xl: 'v_i (V)', yl: 'v_o (V)', alt: 'V B\'ye kadar eğimi 1, sonrasında eğimi daha küçük olan transfer eğrisi', series: [{ f }], v: [{ x: p.B, label: 'kırılma noktası' }], marks: [{ x: p.v, y: f(p.v), label: '' }] }; },
        note: p => p.v <= p.B ? 'Diyot kesimde: 1 kΩ\'luk dirençte akım yok, bu yüzden $v_o = v_i$.' : p.r ? 'Diyot iletimde: girişin $V_B$\'yi aşan kısmı 1 kΩ ile $r$ arasında bölünür.' : 'Diyot iletimde: çıkış $V_B$\'de tutulur. Üstünde kalan her şey kesilir, yani “kırpılır”.' } },
      { derive: [
        [r`v_i \le V_B:\quad v_o = v_i`, 'Diyot kesimde, bu yüzden akım yok ve 1 kΩ\'luk $R$ direncinde gerilim düşmüyor. Kontrol: diyodun gerilimi $v_i - V_B \\le 0$.'],
        [r`v_i > V_B:\quad i = \frac{v_i - V_B}{R + r}`, 'Diyot iletimde: tek bir çevre. Akım pozitif, kontrol tutar.'],
        [r`v_o = V_B + (v_i - V_B)\,\frac{r}{R+r}`, '$V_B$ kaynağını ve $r$\'deki gerilim düşümünü topla. Bu parçanın eğimi $r/(R+r)$ olur.'],
      ], title: 'İki parça' },
      { trap: 'Transfer eğrisinin parçaları sıçrama olmadan birleşmelidir. İki formülün kırılma noktasında farklı değerler veriyorsa birinde hata vardır.' },
      { ask: { q: 'Kırpıcıda $R = 1$ kΩ, $r = 1$ kΩ ve $V_B = 4$ V olsun. $v_i = 10$ V için $v_o$ kaçtır?', ans: 7, unit: 'V', why: '$4 + (10-4)\\times\\frac12 = 7$ V.' } },
    ] },
    { title: 'Lambalar ve yük doğrusu', body: [
      'Bir lamba, bir dirençle birlikte kaynağa bağlanıyor. Gerilimi ve akımı ne olur? İki bilinmeyen var, öyleyse iki koşul gerekir.',
      { fig: 'V1 V 0,0 0,4 V_{th} name="" flip\nR1 R 0,0 5,0 R_{th} name=""\nB1 LAMP 5,0 5,4 name="" i="i" v="v "\nW 0,4 5,4\nT 7.6,2 "lamba"', alt: 'Thévenin kaynağı ve uçlarına bağlı lamba, v gerilimi ve i akımı işaretli' },
      '**1. koşul** lambadan gelir: $(v, i)$ noktası lambanın eğrisi üzerindedir.',
      '**2. koşul** devrenin geri kalanından gelir. Geri kalan doğrusaldır, bu yüzden 4. derste gördüğün gibi bir Thévenin eşdeğeri vardır ve uçlarındaki doğru şudur:',
      { derive: [
        [r`v = V_{th} - R_{th}\,i`, 'Çevre için KGY. Elemanın ne olduğu önemli değil.'],
        [r`i = \frac{V_{th}-v}{R_{th}}`, '$i$\'yi yalnız bırak ki lamba eğrisiyle aynı grafiğe çizebilelim. Bu, **yük doğrusudur**.'],
        [r`i=0:\ v = V_{th}\qquad v=0:\ i = \frac{V_{th}}{R_{th}}`, 'Çizmek için iki nokta yeter: açık devre gerilimi ve kısa devre akımı.'],
      ], title: 'Yük doğrusu' },
      'İki koşul birden kesişme noktasında sağlanır. Bu noktaya **çalışma noktası** denir.',
      { video: 'load-line' },
      { explore: { title: 'Yük doğrusunu kaydır', text: 'Eğri lambaya aittir ve hiç kıpırdamaz. Doğru ise kaynağa ve dirence aittir.',
        params: [{ k: 'V', label: 'Kaynak $V_{th}$', min: 2, max: 24, step: 1, val: 14, unit: 'V' }, { k: 'R', label: 'Direnç $R_{th}$', min: 100, max: 600, step: 50, val: 250, unit: 'Ω' }],
        circuit: p => { const q = lamp(p.V, p.R); return `V1 V 0,0 0,4 ${p.V} name="V_{th}" flip
R1 R 0,0 5,0 ${p.R} name="R_{th}"
B1 LAMP 5,0 5,4 val=${(q.v / q.i * 1000).toFixed(4)} name="lamba"
W 0,4 5,4
GND 0,4`; }, novolts: true, alt: 'Tek çevrede kaynak, direnç ve lamba',
        read: p => { const q = lamp(p.V, p.R); return [['Lamba gerilimi', q.v, 'V'], ['Lamba akımı', q.i / 1000, 'A'], ['Statik direnç', q.v / q.i * 1000, 'Ω'], ['Lambanın gücü', q.v * q.i / 1000, 'W']]; },
        plot: p => { const q = lamp(p.V, p.R); return { x: [0, 24], y: [0, 100], xl: 'v (V)', yl: 'i (mA)', alt: 'Çalışma noktasında kesişen lamba eğrisi ve yük doğrusu', series: [{ name: 'lamba', f: v => 20 * Math.sqrt(v) }, { name: 'yük doğrusu', pts: [[0, p.V / p.R * 1000], [p.V, 0]] }], marks: [{ x: q.v, y: q.i, label: 'çalışma noktası', side: 'r' }] }; },
        note: p => { const q = lamp(p.V, p.R); return `KGY ile kontrol: lambadaki ${BCC.eng(q.v, 'V')} ile dirençteki ${BCC.eng(p.V - q.v, 'V')} toplanınca ${p.V} V eder.`; } } },
      { h: 'Tek kesişme' },
      'Lamba eğrisi hep yükselir, yük doğrusu hep alçalır. Yükselen bir eğri ile alçalan bir doğru en çok bir kez kesişebilir. Bu yüzden çalışma noktası tektir.',
      { h: 'Grafik ne kadar kesin?' },
      'Bir grafiği yaklaşık olarak en küçük bölmenin yarısı kadar hassas okuyabilirsin. Bölmeler 1 V ise okuduğun gerilim yaklaşık 0.5 V yanlış olabilir. Sonucu bir kontrolle iyileştir: bulduğun $v$\'yi hem yük doğrusunda hem lamba yasasında yerine koy. İki akım farklıysa $v$\'yi kesişme noktasına doğru biraz kaydır ve yeniden dene.',
      { trap: 'Lamba daha büyük bir devrenin içindeyse önce **lambanın gördüğü** Thévenin eşdeğerini bul. Yük doğrusu $V_{th}$\'den başlar ve bu genellikle kaynak geriliminden küçüktür.' },
      { ask: { q: '$V_{th} = 12$ V ve $R_{th} = 300$ Ω için bir yük doğrusu çiziliyor. $i$ eksenini hangi akımda keser?', ans: 40, unit: 'mA', why: '$v = 0$ için $i = 12/300 = 40$ mA.' } },
    ] },
    { title: 'Formülle çözmek ve lambaları birleştirmek', body: [
      'Lamba eğrisi formül olarak verilmişse kesişme noktasını tam olarak hesaplayabilirsin. $i = k\\sqrt v$ için işin püf noktası, bilinmeyen olarak $x = \\sqrt v$ almaktır.',
      { example: 'devre içinde bir lamba', text: 'Lamba $i = 20\\sqrt v$ mA yasasına uyuyor. Gerilimini, akımını ve gücünü bul.', fig2: 'V1 V 0,0 0,4 21 flip\nR1 R 0,0 5,0 375\nR2 R 5,0 5,4 750 flip\nW 5,0 8,0\nB1 LAMP 8,0 8,4 name="" i="i" v=" v" flip\nW 0,4 8,4', alt: '21 volt kaynak, seri 375 ohm, alttaki tele 750 ohm ve 750 ohm dirence paralel lamba', steps: [
        ['Lambayı çıkar ve geri kalanın Thévenin eşdeğerini bul.', r`V_{th} = 21\times\frac{750}{1125} = 14\ \text{V},\qquad R_{th} = 375\parallel750 = 250\ \Omega`, 'V1 V 0,0 0,4 14 name="" flip\nR1 R 0,0 5,0 250 name=""\nB1 LAMP 5,0 5,4 name="" i="i" v=" v" flip\nW 0,4 5,4', '250 ohmun arkasında 14 volt, lambayı besliyor'],
        ['KGY\'yi yaz ve lamba yasasını yerleştir. Dirençte düşen gerilim $0.25\\text{ k}\\Omega\\times20\\sqrt v$ mA $= 5\\sqrt v$ volttur.', r`14 = 5\sqrt v + v`],
        ['$x=\\sqrt v$ de. O zaman $v = x^2$ olur ve ikinci dereceden bir denklem elde ederiz.', r`\begin{aligned}&x^2 + 5x - 14 = 0\\[4pt] &\Rightarrow\; (x-2)(x+7) = 0\end{aligned}`],
        ['Kökler 2 ve −7. Karekök negatif olamaz, bu yüzden $x=2$.', r`v = x^2 = 4\ \text{V},\qquad i = 20\times2 = 40\ \text{mA}`],
        ['Lambanın gücü:', r`p = 4\times40\ \text{mA} = 160\ \text{mW}`],
        ['Yük doğrusuyla kontrol et.', r`\frac{14-4}{250} = 40\ \text{mA}`],
      ] },
      { h: 'Seri bağlı iki özdeş lamba' },
      'İkisinden de aynı akım geçer, bu yüzden simetriden dolayı gerilimleri eşittir: toplam $u$\'nun yarısı. Öyleyse ikili şu yasaya uyar:',
      { eq: r`i = 20\sqrt{\frac{u}{2}}\ \text{mA}` },
      'Grafikte: her akım değerinde iki eğrinin **gerilimlerini topla**.',
      { h: 'Paralel bağlı iki özdeş lamba' },
      'İkisinin gerilimi aynıdır ve her biri $20\\sqrt v$ çeker. İkili $40\\sqrt v$ mA çeker. Grafikte: her gerilim değerinde **akımları topla**.',
      { plot: { x: [0, 16], y: [0, 120], xl: 'toplam gerilim (V)', yl: 'toplam akım (mA)', alt: 'Üç eğri: en üstte paralel iki lamba, ortada tek lamba, en altta seri iki lamba ve alçalan bir yük doğrusu', series: [{ name: 'tek lamba', f: v => 20 * Math.sqrt(v) }, { name: 'seri iki lamba', f: v => 20 * Math.sqrt(v / 2) }, { name: 'paralel iki lamba', f: v => 40 * Math.sqrt(v) }, { name: 'yük doğrusu 18 V, 250 Ω', pts: [[0, 72], [16, 8]], dash: 1 }], marks: [{ x: 8, y: 40, label: '8 V, 40 mA', side: 'b' }] }, cap: '250 Ω\'un arkasındaki 18 V\'un yük doğrusu, seri eğrisini 8 V ve 40 mA\'de keser. Yani iki lambanın her birinde 4 V vardır.' },
      { trap: 'İki lambayı seri bağla ve **sabit** bir gerilime tak. Akım, dirençlerde olacağı gibi yarıya inmez. Her lamba gerilimin yarısını alır ve $\\sqrt{1/2} = 0.71$ olduğu için akım yalnızca %71 değerine iner.' },
      { h: 'Tablo verilmişse' },
      'Ölçülmüş noktalardan oluşan tablo, arası boş bir eğridir. Tablodaki her gerilim için yük doğrusunun akımını hesapla ve lamba akımıyla karşılaştır. Kesişme, lamba akımının hâlâ doğrunun altında kaldığı satır ile üstüne çıktığı satır arasındadır. İyi bir tahmin için bu iki noktayı düz bir çizgiyle birleştir.',
      { ask: { q: 'Lambalarımızdan ikisi (her biri $i = 20\\sqrt v$ mA) 4 V\'ta paralel bağlı. Toplam ne kadar akım çekerler?', ans: 80, unit: 'mA', why: 'Her biri 4 V\'ta 40 mA çeker ve paralelde akımlar toplanır.' } },
    ] },
    { title: 'Herhangi bir 1. Tur sorusuna nasıl başlanır?', body: [
      'Yedi dersin bütün araçları artık elinde. Yarışmada zor olan çoğu zaman aralarından seçim yapmaktır. Her sorunun ilk 20 saniyesini hesap yapmadan, yalnızca bakarak geçir.',
      { table: [['Ne görüyorsun?', 'Önce neyi dene?', 'Ders'],
        ['Tek çevre, güçler, enerji, tel boyutları', 'Tanımlar, $p = vi$, $R = \\rho L/A$', '1'],
        ['Yalnızca dirençler ve iki uç', 'Seri ve paralel. Takılırsan: simetri, eş gerilimli noktalar, dengeli köprü, sonra Y–Δ', '2'],
        ['Sonsuz bir merdiven veya ızgara', 'Kendine benzerlik: bir halkayı kes, aynı cevabı iste', '2'],
        ['Aynı iki düğüm arasında birkaç kol', 'Millman, tek satır', '3'],
        ['Çok eleman, az düğüm', 'Düğüm gerilimleri', '3'],
        ['Çok eleman, az çevre, gerilim kaynakları', 'Göz akımları', '3'],
        ['“Yalnızca bu kaynağın katkısı ne?”', 'Süperpozisyon', '3'],
        ['Bir eleman değişiyor, maksimum güç soruluyor veya bir ölçü aleti var', 'O elemandan bakınca Thévenin', '4'],
        ['Kondansatörler var ve her şey durulmuş', 'Kondansatörler açık devredir. Önce gerilimleri bul, sonra $q = Cv$', '5'],
        ['Birbirine aniden bağlanan kondansatörler, soruda direnç yok', 'Yalıtılmış levhalarda yük korunur. Enerji korunmaz.', '5'],
        ['Bir anahtar, bir kondansatör ve bir süre', 'Başlangıç değeri, son değer, $\\tau = R_{th}C$', '6'],
        ['Bir diyot', 'Varsay, çöz, kontrol et', '7'],
        ['Bir lamba, eğri veya tablo', 'Geri kalanın Thévenin eşdeğeri, sonra yük doğrusu veya ikinci dereceden denklem', '7']] },
      { h: 'Süreyi yöntem belirler' },
      { example: 'bir devre, üç yol', text: '2 Ω\'luk dirençten geçen akımı bul.', fig2: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 5,0 3\nR3 R 5,0 5,4 2 i="i"\nR2 R 5,0 10,0 6\nV2 V 10,0 10,4 18\nW 0,4 10,4', alt: 'Solda 3 ohm\'un arkasında 12 volt, sağda 6 ohm\'un arkasında 18 volt, ikisi de ortadaki 2 ohm direnci besliyor', steps: [
        ['**Göz akımları** iki bilinmeyenli iki denklem, ardından bir toplama ister. Yaklaşık üç dakika.'],
        ['**Süperpozisyon** iki devre ister, her birinde ayrı bir paralel bağlama vardır. Yaklaşık üç dakika, üstelik hata yapma olasılığı daha yüksek.'],
        ['**Millman**: bilinmeyen tek düğüm var, bu yüzden tek satır yeter.', r`v = \frac{12/3 + 18/6}{1/3 + 1/6 + 1/2} = \frac{4+3}{1} = 7\ \text{V}`],
        ['İşi Ohm yasası bitirir.', r`i = \frac72 = 3.5\ \text{A}`],
        ['KAY ile kontrol on saniye sürer.', r`\frac{12-7}{3} + \frac{18-7}{6} = 1.67 + 1.83 = 3.5\ \text{A}`],
      ] },
      { h: '120 dakika ve yaklaşık 20 soru için plan' },
      'Soru başına ortalama 6 dakika düşer ama sorular eşit değildir. Üç geçişte çalış.',
      { table: [['Süre', 'Ne yaparsın?'],
        ['0 – 50 dk', '**Birinci geçiş.** Bütün sorulara sırayla bak. Nasıl çözüleceğini gördüklerini çöz. Bir dakika sonra planın yoksa ya da dört dakika sonra sonuç çıkmadıysa soruyu işaretle ve geç.'],
        ['50 – 100 dk', '**İkinci geçiş.** İşaretlediğin sorulara dön, en umut verici olandan başla. Her birine en çok on dakika ayır.'],
        ['100 – 120 dk', '**Üçüncü geçiş.** Birimleri, işaretleri ve aktardığın sayıları kontrol et. O günkü kurallarda yanlış cevap puan götürmüyorsa boş kalanları doldur.']] },
      { h: 'Birkaç saniyelik kontroller' },
      '- **Birimler.** Bir toplamdaki bütün terimlerin birimi aynı olmalıdır. V ÷ kΩ mA verir, kΩ × µF ise ms verir.\n- **Uç değerler.** Bir direnci 0\'a veya sonsuza götür. Formülün, devrenin yapacağı şeyi yapıyor mu?\n- **Büyüklük.** Paralel bağlamanın direnci, en küçük elemanınkinden de küçüktür. Dirençlerden ve tek bir gerilim kaynağından oluşan devrede hiçbir düğüm kaynağın aralığı dışına çıkamaz.\n- **Simetri.** Eşit konumdaki eşit elemanlar eşit cevap vermelidir.\n- **Güç dengesi.** Harcanan bütün güçlerin (işaretleriyle) toplamı sıfırdır.\n- **Seçenekler.** Çoktan seçmeli bir soruda uç değer veya birim kontrolü, sen daha hesaba başlamadan iki seçeneği eleyebilir.',
      { trap: 'Erken yuvarlama. Son satıra kadar kesirleri ya da dört basamağı koru. Art arda iki yuvarlama seni yanlış seçeneğe götürebilir.' },
      { ask: { q: 'Yük direncinin akımı için bir formül $i = \\dfrac{V R_2}{R_1R_2 + R_3}$ diyor. Yanlış olduğunu görmenin en hızlı yolu nedir?', options: ['Sayı koyup tam çözümle karşılaştırmak', 'Paydadaki birimleri kontrol etmek', 'Süperpozisyon kullanmak'], answer: 1, why: '$R_1R_2$\'nin birimi Ω², $R_3$\'ün birimi Ω. Bunlar toplanamaz, o hâlde formül doğru olamaz.', wrong: ['Bu işe yarar ama dakikalar alır. Birimlere bir bakış yeter.', , 'Bütün soruyu baştan çözmüş olursun.'] } },
    ] },
  ],
  recall: [
    ['Bir elemanı doğrusal yapan nedir?', 'Gerilimi iki katına çıkınca akımı da iki katına çıkar ve tepkiler toplanır. İki uçlu bir eleman için: başlangıç noktasından geçen bir doğru.'],
    ['Doğrusal olmayan devrelerde de geçerli olan yasalar hangileri?', 'KAY, KGY, $p = vi$ ve güç dengesi.'],
    ['Hangi araçlar işe yaramaz?', 'Süperpozisyon, sabit bir $R$ ve cevabı kaynakla orantılı büyütmek.'],
    ['Statik direnç ve eğim direnci nedir?', 'Statik: o noktadaki $v/i$. Eğim: o nokta çevresindeki küçük bir değişim için $\\Delta v/\\Delta i$.'],
    ['İdeal diyot iletimde. Neyi bilirsin, neyi kontrol edersin?', '$v = 0$ olduğunu bilirsin. Anottan katoda $i \\ge 0$ mı, kontrol et.'],
    ['İdeal diyot kesimde. Neyi bilirsin, neyi kontrol edersin?', '$i = 0$ olduğunu bilirsin. Anot eksi katot için $v \\le 0$ mı, kontrol et.'],
    ['Tek diyot için kestirme yol nedir?', 'Diyodu çıkar ve anottan katoda açık devre gerilimini bul. Pozitif: iletimde. Negatif: kesimde.'],
    ['Katotlar birleşik, direnç toprağa gidiyor. Hangi giriş kazanır?', 'En yüksek olan.'],
    ['Anotlar birleşik, direnç yüksek bir besleme gerilimine gidiyor. Hangi giriş kazanır?', 'En düşük olan.'],
    ['Tam kırılma noktasındaki bir diyot için ne doğrudur?', 'Aynı anda $v = 0$ ve $i = 0$.'],
    ['Yük doğrusu eksenleri nerede keser?', '$v = V_{th}$ ve $i = V_{th}/R_{th}$ noktalarında.'],
    ['$V = Rk\\sqrt v + v$ nasıl çözülür?', '$x = \\sqrt v$ de, $x^2 + Rk\\,x - V = 0$ denklemini çöz ve pozitif kökü al.'],
    ['Seri ve paralelde eğriler nasıl birleştirilir?', 'Seri: aynı akımda gerilimleri topla. Paralel: aynı gerilimde akımları topla.'],
    ['$i = k\\sqrt v$ yasasına uyan iki özdeş lamba, sabit bir gerilime seri bağlı. Akım, tek lambanınkine göre nasıldır?', 'Onun $1/\\sqrt2 = \\%71$ kadarıdır.'],
    ['Devrenin bir elemanı değişiyor ve her seferinde onun akımı isteniyor. Hangi araç?', 'O elemandan bakınca görülen Thévenin eşdeğeri.'],
  ],
  formulas: [
    ['Diyot iletimde', r`v = 0,\quad i \ge 0`, 'İdeal diyot, anottan katoda.'],
    ['Diyot kesimde', r`i = 0,\quad v \le 0`, 'İdeal diyot, anottan katoda.'],
    ['Tek diyot testi', r`V_{th}^{\,A\to K} > 0 \iff \text{iletimde}`, 'Diyot çıkarılmış. İletimdeyken akım: $V_{th}/R_{th}$.'],
    ['Yarım dalga doğrultucu', r`v_o = \max(v_i,\,0)`, 'Diyot seri, direnç toprağa.'],
    ['Köprü doğrultucu', r`v_o = |v_i|`, 'Dört ideal diyot ve bir yük direnci.'],
    ['Kırılma noktasından sonra kırpıcı', r`v_o = V_B + (v_i-V_B)\frac{r}{R+r}`, 'Çıkıştan toprağa diyot, $r$ ve $V_B$ seri.'],
    ['Yük doğrusu', r`i = \frac{V_{th}-v}{R_{th}}`, 'Doğrusal olmayan elemanın gördüğü doğrusal devre.'],
    ['Lamba modeli', r`i = k\sqrt v \iff v = \left(\frac ik\right)^2`, 'Soruda bu yasa verildiğinde.'],
    ['Lambanın çalışma noktası', r`\sqrt v = -\frac{Rk}{2}+\sqrt{V+\frac{R^2k^2}{4}}`, '$R$ ile seri bağlı $V$ kaynağına takılı $i=k\\sqrt v$ lambası.'],
    ['Statik direnç', r`R_{\text{statik}} = \frac vi`, 'Yalnızca çalışma noktasında.'],
  ],
  problems: [
    { level: 1, title: 'Bir lamba, iki direnç', text: 'Bir lamba $i = 50\\sqrt v$ yasasına uyuyor. $v$ volt, $i$ miliamper cinsinden. Önce 4 V\'ta, sonra 16 V\'ta kullanılıyor.',
      ask: [{ q: '4 V\'ta statik direnci kaçtır?', ans: 40, unit: 'Ω' }, { q: '16 V\'ta kaçtır?', ans: 80, unit: 'Ω' }, { q: '4 V\'tan 16 V\'a geçince güç kaç katına çıkar?', ans: 8, unit: '' }],
      hints: ['Önce her gerilimdeki akımı bul.', '$p = vi$ kullan. Sabit $R$ içeren bir formül burada işe yaramaz.'],
      steps: [['Lamba yasasından akımlar:', r`i(4) = 50\times2 = 100\ \text{mA},\qquad i(16) = 50\times4 = 200\ \text{mA}`], ['Statik direnç, o noktadaki gerilim bölü akımdır.', r`\frac{4}{0.1} = 40\ \Omega,\qquad \frac{16}{0.2} = 80\ \Omega`], ['Güçler:', r`p(4) = 0.4\ \text{W},\qquad p(16) = 3.2\ \text{W}`], ['Oran:', r`\frac{3.2}{0.4} = 8`]],
      check_note: 'Sabit bir dirençte bu kat 16 olurdu. Lambanın direnci iki katına çıktığı için kat bunun yalnızca yarısıdır.',
      check: () => { const v = i => (i / 0.05) ** 2, I = V => bis(i => v(i) - V, 0, 1); const a = I(4), b = I(16); return [4 / a, 16 / b, 16 * b / (4 * a)]; } },
    { level: 1, title: 'İletimde mi, kesimde mi?', text: 'İdeal diyodun durumuna karar ver, sonra akımını bul.',
      fig: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 2k\nR2 R 4,0 4,4 1k flip\nD1 D 4,0 9,0\nR3 R 9,0 14,0 1k\nV2 V 14,0 14,4 3\nW 0,4 14,4\nN 4,0 a t\nN 9,0 b t\nGND 0,4', alt: '12 volt, 2 k üzerinden a düğümüne; a\'dan toprağa 1 k; a\'dan b\'ye diyot; b\'den 1 k üzerinden 3 volt kaynağa',
      ask: [{ q: 'Diyot hangi durumda?', options: ['iletimde', 'kesimde'], answer: 0 }, { q: 'Taşıdığı akım kaçtır?', ans: 0.6, unit: 'mA' }, { q: 'a\'nın gerilimi kaçtır?', ans: 3.6, unit: 'V' }],
      hints: ['Diyodu çıkar, a ve b\'nin gerilimlerini karşılaştır.', 'İletimdeyse a ve b tek düğümdür.'],
      steps: [['Diyot yokken: solda bir gerilim bölücü var, sağda akım yok.', r`v_a = 12\times\frac{1}{3} = 4\ \text{V},\qquad v_b = 3\ \text{V}`], ['Anottan katoda bu +1 V eder, demek ki diyot iletimde.'], ['a ile b\'yi birleştir ve KAY\'ı mA ve kΩ ile yaz.', r`\begin{aligned}&\frac{12-v}{2} = \frac v1 + \frac{v-3}{1}\\[4pt] &\Rightarrow\; 9 = 2.5v\\[4pt] &\Rightarrow\; v = 3.6\ \text{V}\end{aligned}`], ['Diyot akımı sağdaki 1 kΩ\'luk dirençten devam eder.', r`i = \frac{3.6-3}{1} = 0.6\ \text{mA}`], ['Akım pozitif, yani “iletimde” varsayımı doğruydu.']],
      check_note: 'Thévenin ile: $(2\\parallel1) + 1 = 1.667$ kΩ\'un arkasındaki 1 V, $1/1.667 = 0.6$ mA verir.',
      check: ({ sim }) => { const d = sim().dc(); return [d.i('D1') > 0 ? 0 : 1, d.i('D1') * 1e3, d.v('a')]; } },
    { level: 1, title: 'Üç besleyici', text: '5 V, 8 V ve 3 V\'luk üç pil, ideal diyotlar üzerinden 2 kΩ\'luk tek bir yük direncini besliyor.',
      fig: 'V1 V 0,0 0,6 5 flip\nD1 D 0,0 4,0\nV2 V 4,2 4,6 8 flip\nD2 D 4,2 8,2\nV3 V 8,4 8,6 3 flip\nD3 D 8,4 12,4\nW 4,0 12,0 12,4\nW 8,2 12,2\nR1 R 14,2 14,6 2k\nW 12,2 14,2\nW 0,6 14,6\nGND 0,6\nN 14,2 o t', alt: '5, 8 ve 3 voltluk üç kaynak, her biri kendi diyodu üzerinden ortak o çıkış düğümüne bağlı, o\'dan toprağa 2 k direnç',
      ask: [{ q: 'Yük direncinin gerilimi kaçtır?', ans: 8, unit: 'V' }, { q: '8 V\'luk pil ne kadar akım verir?', ans: 4, unit: 'mA' }, { q: '3 V\'luk pilin diyodunun gerilimi (anot eksi katot) kaçtır?', ans: -5, unit: 'V' }],
      hints: ['Katotlar birleşik. Hangi giriş kazanır?'],
      steps: [['Katotlar birleşik ve direnç toprağa gidiyor: çıkışı en yüksek giriş belirler.', r`v_o = 8\ \text{V}`], ['Öbür iki diyot kesimde, bu yüzden yük direncini tek başına 8 V\'luk pil besler.', r`i = \frac{8}{2\ \text{k}\Omega} = 4\ \text{mA}`], ['3 V\'luk pilin diyodunda anot 3 V\'ta, katot 8 V\'tadır.', r`v_{D3} = 3 - 8 = -5\ \text{V}`]],
      check_note: '5 V\'luk pilin diyodunda −3 V vardır. Kesimdeki iki diyodun da gerilimi negatif, yani varsayılan durum tutarlı. Yedek piller devreye böyle bağlanır.',
      check: ({ sim }) => { const d = sim().dc(); return [d.v('o'), d.i('D2') * 1e3, 3 - d.v('o')]; } },
    { level: 2, title: 'İki yandan çitli', text: '$v_i$ girişi yavaşça değişiyor. İki ideal diyot çıkışı sınırların içinde tutuyor.',
      fig: 'P 0,0 "v_i" l\nR1 R 0,0 5,0 2k\nR2 R 5,0 5,6 2k flip\nD1 D 9,0 9,3\nV1 V 9,3 9,6 3\nD2 D 13,3 13,0\nV2 V 13,6 13,3 2\nW 5,0 15,0\nW 5,6 13,6\nGND 5,6\nP 15,0 "v_o" r', alt: 'Giriş 2 k üzerinden çıkışa, çıkıştan toprağa 2 k. 1. diyot çıkıştan 3 voltluk kaynağa gidiyor. 2. diyot eksi 2 voltluk kaynaktan çıkışa geliyor.',
      ask: [{ q: '$D_1$ hangi pozitif $v_i$ değerinde iletime geçer?', ans: 6, unit: 'V' }, { q: '$D_2$ hangi negatif $v_i$ değerinde iletime geçer?', ans: -4, unit: 'V' }, { q: '$v_i = 5$ V için $v_o$ kaçtır?', ans: 2.5, unit: 'V' }, { q: '$v_i = 10$ V için $D_1$\'den ne kadar akım geçer?', ans: 2, unit: 'mA' }],
      hints: ['$V_2$ kaynağının + ucu toprak tarafında, bu yüzden $D_2$\'nin anodu −2 V\'tadır.', 'Kırılma noktasında diyodun ne gerilimi ne akımı vardır. Bu yüzden $v_o$\'yu diyotlar hiç yokmuş gibi hesapla.'],
      steps: [['İki diyot da kesimde: iki eşit dirençten oluşan bir gerilim bölücü.', r`v_o = \frac{v_i}{2}`], ['$D_1$\'in katodu +3 V\'tadır. $v_o$ 3 V\'a ulaşınca iletime geçer.', r`\frac{v_i}{2} = 3 \;\Rightarrow\; v_i = 6\ \text{V}`], ['$D_2$\'nin anodu −2 V\'tadır. $v_o$ −2 V\'a düşünce iletime geçer.', r`\frac{v_i}{2} = -2 \;\Rightarrow\; v_i = -4\ \text{V}`], ['5 V iki kırılma noktasının arasında, bu yüzden iki diyot da kesimde.', r`v_o = 2.5\ \text{V}`], ['10 V\'ta $D_1$ iletimdedir ve çıkışı 3 V\'ta tutar. Çıkışta KAY:', r`i_{D1} = \frac{10-3}{2} - \frac32 = 3.5 - 1.5 = 2\ \text{mA}`]],
      check_note: 'Transfer eğrisinin eğimi −4 V ile 6 V arasında ½\'dir. Bu aralığın dışında eğri −2 V ve 3 V\'ta yatay gider. Parçalar sıçrama olmadan birleşir.',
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
    { level: 2, title: 'İki kaynak ve bir lamba', text: 'Lamba $i = 20\\sqrt v$ mA yasasına uyuyor, $v$ volt cinsinden.',
      fig: 'V1 V 0,0 0,4 22 flip\nR1 R 0,0 5,0 500\nB1 LAMP 5,0 5,4 name="" v="v " i="i"\nR2 R 5,0 10,0 500\nV2 V 10,0 10,4 6\nW 0,4 10,4', alt: '22 volt 500 ohm üzerinden, 6 volt da 500 ohm üzerinden ortadaki lambayı besliyor',
      ask: [{ q: 'Lamba hangi Thévenin gerilimini görür?', ans: 14, unit: 'V' }, { q: 'Lambanın gerilimi kaçtır?', ans: 4, unit: 'V' }, { q: 'Lamba ne kadar güç harcar?', ans: 160, unit: 'mW' }, { q: '$R_2$\'den soldan sağa geçen akım kaçtır?', ans: -4, unit: 'mA' }],
      hints: ['Lambayı çıkar. Dirençler eşit olduğu için iki kaynak ortalama gerilimi verir.', '$x = \\sqrt v$ kullan.'],
      steps: [['Lamba çıkarılmış. Eşit dirençlerle Millman bir ortalamadır.', r`V_{th} = \frac{22+6}{2} = 14\ \text{V},\qquad R_{th} = 500\parallel500 = 250\ \Omega`], ['Lamba yasasıyla KGY. $250\\ \\Omega\\times20$ mA $= 5$ V.', r`14 = 5\sqrt v + v`], ['$x=\\sqrt v$ ile:', r`\begin{aligned}&x^2+5x-14 = 0\\[4pt] &\Rightarrow\; x = 2\\[4pt] &\Rightarrow\; v = 4\ \text{V}\end{aligned}`], ['Akım ve güç:', r`i = 40\ \text{mA},\qquad p = 4\times40 = 160\ \text{mW}`], ['$R_2$ için ilk devreye dön. Lamba düğümü 4 V\'ta.', r`i_{R2} = \frac{4-6}{500} = -4\ \text{mA}`]],
      check_note: '$R_1$\'den $(22-4)/500 = 36$ mA, $R_2$\'den 4 mA gelir. Toplamı 40 mA eder.',
      check: ({ sim }) => { const f = i => sim(`V1 V 0,0 0,4 22
R1 R 0,0 5,0 500
I1 I 5,0 5,4 ${i}
R2 R 5,0 10,0 500
V2 V 10,0 10,4 6
W 0,4 10,4
GND 0,4
N 5,0 a`).dc(); const i = bis(q => q - 0.02 * Math.sqrt(Math.max(f(q).v('a'), 0)), 0, 0.2), d = f(i); return [f(0).v('a'), d.v('a'), d.v('a') * i * 1e3, d.i('R2') * 1e3]; } },
    { level: 2, title: 'Eğri okumak', text: 'Grafik, bir X elemanının ölçülmüş eğrisini gösteriyor. Eleman, bir $R$ direnciyle seri olarak $V$ kaynağına bağlı.',
      plot: { x: [0, 10], y: [0, 20], xl: 'v (V)', yl: 'i (mA)', alt: '0 V 0 mA, 2 V 1 mA, 4 V 4 mA, 6 V 8 mA, 8 V 14 mA noktalarından geçen eğri', series: [{ pts: [[0, 0], [2, 1], [4, 4], [6, 8], [8, 14], [9, 18]] }], marks: [{ x: 2, y: 1, label: '' }, { x: 4, y: 4, label: '' }, { x: 6, y: 8, label: '' }, { x: 8, y: 14, label: '' }] },
      ask: [{ q: '$V = 10$ V ve $R = 500$ Ω iken X\'in gerilimi kaçtır?', ans: 6, unit: 'V', tol: 0.04 }, { q: 'Bu noktada X\'in statik direnci kaçtır?', ans: 750, unit: 'Ω', tol: 0.05 }, { q: '$R = 1$ kΩ iken X\'in üzerinde 4 V olması için kaynak gerilimi kaç olmalıdır?', ans: 8, unit: 'V' }],
      hints: ['Yük doğrusunu $v$ ekseninde 10 V\'tan, $i$ ekseninde 20 mA\'den geçecek biçimde çiz.', 'Son soruda 4 V\'taki akımı oku. O zaman kesişme noktası aramana gerek kalmaz.'],
      steps: [['Yük doğrusunun uçları:', r`i=0:\ v = 10\ \text{V}\qquad v=0:\ i = \frac{10}{500} = 20\ \text{mA}`], ['İşaretli noktaları dene. 6 V\'ta doğrunun verdiği akım:', r`\frac{10-6}{500} = 8\ \text{mA}`], ['Bu tam olarak eğrideki değer, yani çalışma noktası 6 V ve 8 mA.'], ['Statik direnç:', r`\frac{6}{0.008} = 750\ \Omega`], ['X\'in üzerinde 4 V olması için eğri 4 mA istiyor. Buna dirençteki gerilim düşümünü ekle.', r`V = 4 + 4\ \text{mA}\times1\ \text{k}\Omega = 8\ \text{V}`]],
      check_note: 'Bu eğri yukarı doğru bükülüyor, yani X yüksek gerilimde akımı daha kolay geçiriyor. Lamba bunun tersini yapar.',
      check: () => { const P = [[0, 0], [2, 1], [4, 4], [6, 8], [8, 14], [9, 18]], c = v => { for (let k = 1; k < P.length; k++) if (v <= P[k][0]) return P[k - 1][1] + (v - P[k - 1][0]) * (P[k][1] - P[k - 1][1]) / (P[k][0] - P[k - 1][0]); }; const v = bis(x => c(x) - (10 - x) / 0.5, 0, 9); return [v, v / c(v) * 1000, bis(V => bis(x => c(x) - (V - x), 0, 9) - 4, 4, 9)]; } },
    { level: 3, title: 'Hangi yol önce açılır?', text: 'Kaynaktan gelen akım, n düğümünden iki ideal diyot üzerinden çıkabilir.',
      fig: 'V1 V 0,0 0,4 20 flip\nR1 R 0,0 5,0 4k\nD1 D 5,0 5,3\nR2 R 5,3 5,7 2k flip\nD2 D 5,0 10,0\nR3 R 10,0 15,0 3k\nV2 V 15,0 15,4 9\nW 0,4 0,7 15,7 15,4\nGND 0,7\nN 5,0 n t', alt: '20 volt, 4 k üzerinden n düğümüne. n\'den toprağa seri 1. diyot ve 2 k. n\'den 9 voltluk kaynağa 2. diyot ve 3 k.',
      ask: [{ q: 'n\'nin gerilimi kaçtır?', ans: 6.667, unit: 'V' }, { q: '$D_2$\'nin gerilimi (anot eksi katot) kaçtır?', ans: -2.333, unit: 'V' }, { q: 'Şimdi $V_1$ kaynağı yavaşça artırılıyor. $D_2$ hangi değerde iletime geçer?', ans: 27, unit: 'V' }, { q: '$V_1 = 40$ V iken n\'nin gerilimi kaçtır?', ans: 12, unit: 'V' }],
      hints: ['Önce “ikisi de iletimde” varsayımını dene ve $D_2$\'nin akımına bak.', '$D_2$\'nin kırılma noktasında n düğümü 9 V\'tadır ve $D_2$ hâlâ akım taşımaz.'],
      steps: [['**İkisini de iletimde varsay.** n\'de KAY, mA ve kΩ ile yazılıp 12 ile çarpılmış hâli:', r`\begin{aligned}&\frac{20-v}{4} = \frac v2 + \frac{v-9}{3}\\[4pt] &\Rightarrow\; 60-3v = 6v+4v-36\\[4pt] &\Rightarrow\; v = \frac{96}{13} = 7.38\ \text{V}\end{aligned}`], ['$D_2$\'yi kontrol et: akımı negatif olurdu. Çelişki.', r`i_{D2} = \frac{7.38-9}{3} = -0.54\ \text{mA}`], ['**$D_1$ iletimde, $D_2$ kesimde varsay.** Şimdi n basit bir gerilim bölücünün ortasıdır.', r`v = 20\times\frac{2}{4+2} = 6.67\ \text{V}`, 'V1 V 0,0 0,4 20 flip\nR1 R 0,0 5,0 4k\nR2 R 5,0 5,4 2k\nW 0,4 5,4\nN 5,0 n t\nGND 0,4', '1. diyodun yerinde tel var, 2. diyot çıkarılmış: 4 k ve 2 k seri'], ['Kontrol: $D_1$\'in akımı $6.67/2 = 3.33$ mA, pozitif. $D_2$\'nin gerilimi:', r`v_{D2} = 6.67 - 9 = -2.33\ \text{V}`], ['İki kontrol de tuttu. Şimdi $V_1$\'i artır. Bölücünün gerilimi 9 V\'a ulaşınca $D_2$ iletime geçer.', r`\frac{V_1}{3} = 9 \;\Rightarrow\; V_1 = 27\ \text{V}`], ['40 V bu değerin üzerinde, bu yüzden iki diyot da iletimde.', r`\begin{aligned}&\frac{40-v}{4} = \frac v2+\frac{v-9}{3}\\[4pt] &\Rightarrow\; 120 + 36 = 13v\\[4pt] &\Rightarrow\; v = 12\ \text{V}\end{aligned}`]],
      check_note: '$V_1 = 27$ V için “ikisi de iletimde” formülü $(81+36)/13 = 9$ V verir. Bölücü de aynı değeri verir, yani iki parça birleşir.',
      check: ({ sim }) => { const f = V => sim({ V1: V }).dc(), d = f(20); return [d.v('n'), d.v('n') - 9, bis(V => (f(V).i('D2') > 1e-9 ? 1 : -1), 10, 60), f(40).v('n')]; } },
    { level: 3, title: 'Lambalardan biri sökülüyor', text: 'Her biri $i = 20\\sqrt v$ mA ($v$ volt cinsinden) yasasına uyan iki özdeş lamba paralel bağlı ve 250 Ω üzerinden 24 V ile besleniyor. Sonra lambalardan biri sökülüyor.',
      fig: 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 250\nB1 LAMP 5,0 5,4\nB2 LAMP 9,0 9,4\nW 5,0 9,0\nW 0,4 9,4', alt: '250 ohm dirençli 24 volt kaynak, paralel iki lambayı besliyor',
      ask: [{ q: 'İkisi de takılıyken lambaların gerilimi kaçtır?', ans: 4, unit: 'V' }, { q: 'Sonrasında kalan lambanın gerilimi kaçtır?', ans: 9, unit: 'V' }, { q: 'Gücü kaç katına çıkar?', ans: 3.375, unit: '' }, { q: 'Bu lambalardan **üç** tanesini 24 V\'luk kaynaktan, her biri 4 V\'ta olacak biçimde paralel çalıştırmak istiyorsun. Seri direnç kaç olmalıdır?', ans: 166.7, unit: 'Ω' }],
      hints: ['İkili, $i = 40\\sqrt v$ mA yasasına uyan tek bir eleman gibi davranır.', 'İki durum için de KGY\'yi $x = \\sqrt v$ ile yaz.'],
      steps: [['Aynı gerilimdeki iki lamba $40\\sqrt v$ mA çeker. 250 Ω\'da $10\\sqrt v$ volt düşer.', r`\begin{aligned}&24 = 10x + x^2\\[4pt] &\Rightarrow\; (x-2)(x+12) = 0\\[4pt] &\Rightarrow\; v = 4\ \text{V}\end{aligned}`], ['Tek lambada bu düşüm $5\\sqrt v$ olur.', r`\begin{aligned}&24 = 5x+x^2\\[4pt] &\Rightarrow\; (x-3)(x+8) = 0\\[4pt] &\Rightarrow\; v = 9\ \text{V}\end{aligned}`], ['Bir lambanın önceki ve sonraki gücü:', r`4\ \text{V}\times40\ \text{mA} = 160\ \text{mW},\qquad 9\ \text{V}\times60\ \text{mA} = 540\ \text{mW}`], ['Oran:', r`\frac{540}{160} = 3.375`], ['4 V\'ta üç lamba $3\\times40 = 120$ mA çeker. Dirençte 20 V düşmelidir.', r`R = \frac{20}{0.120} = 166.7\ \Omega`]],
      check_note: 'Lambaları birbirine bağımlı yapan seri dirençtir. İdeal kaynak olup direnç olmasaydı, lambalardan birini sökmek hiçbir şeyi değiştirmezdi.',
      check: ({ sim }) => { const f = (n, R) => bis(v => n * 0.02 * Math.sqrt(v) - sim(`V1 V 0,0 0,4 24
R1 R 0,0 5,0 ${R}
V2 V 5,0 5,4 ${v}
W 0,4 5,4
GND 0,4`).dc().i('R1'), 0, 24); const a = f(2, 250), b = f(1, 250); return [a, b, Math.pow(b / a, 1.5), bis(R => 4 - f(3, R), 10, 1000)]; } },
    { level: 4, title: 'Lambalardan sonsuz bir merdiven', text: 'İki tür lambadan sonsuz bir merdiven kuruluyor. Seri bağlı her S lambası $i = 15\\sqrt v$, paralel bağlı her P lambası $i = 8\\sqrt v$ yasasına uyuyor. $i$ miliamper, $v$ volt cinsinden. Merdiven, 500 Ω üzerinden 16 V ile besleniyor.',
      fig: 'V1 V 0,0 0,4 16 flip\nR1 R 0,0 4,0 500 i="i"\nS1 LAMP 4,0 8,0 name="S"\nP1 LAMP 8,0 8,4 name="P"\nS2 LAMP 8,0 12,0 name="S"\nP2 LAMP 12,0 12,4 name="P"\nS3 LAMP 12,0 16,0 name="S"\nP3 LAMP 16,0 16,4 name="P"\nW 16,0 17.5,0\nW 0,4 17.5,4\nT 18.6,0 "···"\nT 18.6,4 "···"\nN 4,0 u t', alt: '16 volt kaynak ve 500 ohm direnç bir lamba merdivenini besliyor: seri S lambası, paralel P lambası, sonsuza kadar tekrarlanıyor. Merdivenin giriş düğümü u.',
      ask: [{ q: 'u düğümünden bakınca bütün merdiven $i = K\\sqrt v$ yasasına uyan tek bir lamba gibi davranır. $K$, mA bölü kök volt cinsinden kaçtır?', ans: 12, unit: '' }, { q: 'u\'nun gerilimi kaçtır?', ans: 4, unit: 'V' }, { q: 'İlk seri lamba ne kadar güç harcar?', ans: 61.44, unit: 'mW' }, { q: 'Dördüncü seri lambadan geçen akım kaçtır?', ans: 5.184, unit: 'mA' }],
      hints: ['Merdiven neden kareköklü bir yasaya uymak zorundadır? Bütün akımları $c$ ile, bütün gerilimleri $c^2$ ile çarp ve KAY, KGY ile lamba yasalarının hâlâ sağlanıp sağlanmadığına bak.', 'İlk S\'yi ve ilk P\'yi kes. Geri kalan, $K$\'si aynı olan aynı merdivendir.', 'Gerilimleri giriş akımı $i$ cinsinden yaz. $\\dfrac1{K^2} = \\dfrac1{15^2} + \\dfrac1{(8+K)^2}$ bulacaksın. $K$ büyüdükçe sol taraf sağ taraftan daha hızlı küçülür, bu yüzden tek bir çözüm vardır. Tam sayıları dene.'],
      steps: [
        ['**Merdiven kareköklü bir elemandır.** Geçerli herhangi bir çözüm al. Her akımı $c$ ile, her gerilimi $c^2$ ile çarp. KAY sağlanır (bütün akımlar aynı oranda büyüdü), KGY sağlanır (bütün gerilimler aynı oranda büyüdü). $\\sqrt{c^2v} = c\\sqrt v$ olduğu için lamba yasalarının her biri de sağlanır. Demek ki giriş akımı, giriş geriliminin kareköküyle orantılı büyür.', r`i = K\sqrt{v}`],
        ['**Kendine benzerlik.** İlk S\'yi ve ilk P\'yi çıkar. Geriye yine aynı sonsuz merdiven kalır, bu yüzden $K$\'si de aynıdır. İlk P\'nin gerilimine $v_1$ de. İlk P ile geri kalan merdivenin gerilimi ortaktır: $v_1$.', r`i = 8\sqrt{v_1} + K\sqrt{v_1} = (8+K)\sqrt{v_1}`, 'S1 LAMP 0,0 5,0 name="S" i="i"\nP1 LAMP 5,0 5,4 name="P" v="v_1 "\nB1 X 10,0 10,4 name="K"\nW 5,0 10,0\nW 0,4 10,4\nP 0,0 u l\nP 0,4 "" l', 'İlk seri lamba, sonra ilk paralel lamba ve ona paralel, merdivenin geri kalanını temsil eden K kutusu'],
        ['İki lamba yasasından gerilimleri çek ve topla (KGY).', r`v = \left(\frac{i}{15}\right)^2 + \left(\frac{i}{8+K}\right)^2`],
        ['Öte yandan bütün merdiven için de $v = (i/K)^2$ geçerlidir. $i^2$\'ye böl.', r`\frac1{K^2} = \frac1{15^2} + \frac1{(8+K)^2}`],
        ['15\'ten küçük tam sayıları dene. $K=12$ için sağ tarafta 15 ve 20 görünür.', r`\frac1{225}+\frac1{400} = \frac{16+9}{3600} = \frac{1}{144} \;\;\checkmark\qquad K = 12`],
        ['Başka bir çözüm olabilir mi? Koşulu $\\frac1{K^2}-\\frac1{(8+K)^2} = \\frac1{225}$ biçiminde yaz. $K$ büyüdükçe sol taraf sürekli azalır, bu yüzden 1/225 değerini yalnızca bir kez alır.'],
        ['**Çalışma noktası.** 500 Ω\'da düşen gerilim $0.5\\times12\\sqrt v = 6\\sqrt v$ volttur. $x=\\sqrt v$ ile:', r`\begin{aligned}&x^2 + 6x - 16 = 0\\[4pt] &\Rightarrow\; (x-2)(x+8)=0\\[4pt] &\Rightarrow\; v = 4\ \text{V},\; i = 24\ \text{mA}\end{aligned}`],
        ['**İlk seri lamba.**', r`\begin{aligned}&v_S = \left(\frac{24}{15}\right)^2 = 2.56\ \text{V}\\[4pt] &p = 2.56\times24 = 61.4\ \text{mW}\end{aligned}`],
        ['**İleri aktarılan akım.** İlk P\'de akım $8 : K$ oranında bölünür, çünkü ikisi de aynı $\\sqrt{v_1}$ değerini görür.', r`\frac{i_{\text{sonraki}}}{i} = \frac{12}{8+12} = 0.6`],
        ['Her halka, akımın 0.6 katını ileri aktarır. Dördüncü seri lamba üç bölünmeden sonra gelir.', r`i_4 = 24\times0.6^3 = 5.18\ \text{mA}`],
      ],
      check_note: 'İlk S\'den sonra gerilim $4-2.56 = 1.44$ V olur. İlk P $8\\times1.2 = 9.6$ mA, geri kalan $12\\times1.2 = 14.4$ mA çeker. Toplamı 24 mA eder.',
      check: () => { /* work backwards through a finite ladder of 40 links, then fit the source */ const run = s => { let v = s * s, i = 0; const cur = []; for (let k = 0; k < 40; k++) { i += 8 * Math.sqrt(v); cur.unshift(i); v += (i / 15) ** 2; } return { v, i, cur }; }; const s = Math.exp(bis(q => { const o = run(Math.exp(q)); return o.v + 0.5 * o.i - 16; }, -60, 1)), o = run(s); return [o.i / Math.sqrt(o.v), o.v, (o.i / 15) ** 2 * o.i, o.cur[3]]; } },
  ],
});
})();
