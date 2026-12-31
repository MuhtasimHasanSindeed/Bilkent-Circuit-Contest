/* Generated from ../s3.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
const NODE2 = 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 4\nR2 R 5,0 5,5 8\nR3 R 5,0 10,0 2\nR4 R 10,0 10,5 4\nI1 I 14,0 14,5 1\nW 10,0 14,0\nW 0,5 14,5\nN 5,0 A\nN 10,0 B\nGND 5,5';
const MESH2 = 'V1 V 0,0 0,5 22 flip\nR1 R 0,0 5,0 4\nR3 R 5,0 5,5 2\nR2 R 5,0 10,0 3\nV2 V 10,0 10,5 3\nW 0,5 10,5';
BCC.lesson({
  id: 's3',
  intro: 'Devrede birkaç kaynak varsa ya da seri ve paralel bağlı direnç çifti yoksa dirençleri adım adım birleştirmek işe yaramaz. Bu derste her zaman işe yarayan yöntemleri öğreneceksin: her devreyi birkaç denkleme indiren sabit bir tarif ve çoğu zaman denklem kurmaya hiç gerek bırakmayan kısa yollar.',
  goals: [
    'Tek bir denklem yazmadan önce devrenin kaç denklem gerektirdiğini saymak',
    'Süper düğüm olsa da olmasa da düğüm gerilimi denklemlerini yazmak',
    'Süper göz olsa da olmasa da göz akımı denklemlerini yazmak',
    'İki tür denklemi de çizime bakarak doğrudan yazmak',
    'Kaynakların etkisini tek tek bulup sonuçları toplamak',
    'Dirençli bir gerilim kaynağını dirençli bir akım kaynağına çevirmek ve Millman formülünü kullanmak',
    'Bağımlı kaynakları her yöntemde doğru ele almak',
  ],
  prereqs: [
    { title: 'Denklemdeki kesirlerden kurtulmak', body: [
      'Devre denklemleri $\\frac{v}{8}$ gibi kesirlerle doludur. Önce onlardan kurtul. İki taraftaki **her** terimi, bütün paydalara bölünebilen bir sayıyla çarp.',
      { derive: [
        [r`\frac{v-20}{4}+\frac{v}{8} = 1`, 'Paydalar 4 ve 8. İkisi de 8\'i böler.'],
        [r`2(v-20)+v = 8`, 'Her terimi 8 ile çarp. Sağdaki 1\'e dikkat et: o da 8 olur.'],
        [r`3v = 48\;\Rightarrow\; v = 16`, 'Benzer terimleri topla ve böl.'],
      ] },
      { trap: 'En sık yapılan hata, kesirli olmayan terimi unutmaktır. Her terim çarpılır.' },
    ] },
    { title: 'İki denklem: yok etme yöntemi ve Cramer kuralı', body: [
      'Genel haldeki iki denklemi alalım. $a,b,c,d,p,q$ harfleri bilinen sayıları gösterir.',
      { derive: [
        [r`ax+by = p,\qquad cx+dy = q`, '$x$\'i arıyoruz, bu yüzden $y$\'yi yok ediyoruz.'],
        [r`\begin{aligned}&adx+bdy = pd,\\[5pt]&bcx+bdy = bq\end{aligned}`, 'Birinciyi $d$ ile, ikinciyi $b$ ile çarp. Artık ikisinde de $bdy$ var.'],
        [r`(ad-bc)\,x = pd-bq`, 'Taraf tarafa çıkar. $y$\'li terimler birbirini götürür.'],
        [r`x = \frac{pd-bq}{ad-bc},\qquad y = \frac{aq-pc}{ad-bc}`, 'Böl. $y$ yerine $x$\'i yok edersen ikinci sonucu bulursun.'],
      ], title: 'Bir kez çöz, hep kullan' },
      'Payda ikisinde de aynıdır. Buna dört katsayının **determinantı** denir ve şöyle yazılır:',
      { eq: r`\begin{vmatrix} a & b\\ c & d\end{vmatrix} = ad-bc` },
      '**Cramer kuralı** payların da birer determinant olduğunu söyler. $x$ için birinci sütunun ($x$\'in önündeki sayıların) yerine sağ taraftaki sayıları yaz. $y$ için ikinci sütunu değiştir.',
      { eq: r`\begin{aligned}&x = \frac{\begin{vmatrix} p & b\\ q & d\end{vmatrix}}{\begin{vmatrix} a & b\\ c & d\end{vmatrix}},\\[5pt]&y = \frac{\begin{vmatrix} a & p\\ c & q\end{vmatrix}}{\begin{vmatrix} a & b\\ c & d\end{vmatrix}}\end{aligned}` },
      { ask: { q: '$7x-4y=40$ ve $-2x+3y=-4$ denklemlerini çöz. $x$ kaçtır?', ans: 8, unit: '', why: 'Payda: $7\\times3-(-4)(-2) = 13$. Pay: $40\\times3-(-4)(-4) = 104$. $104/13 = 8$.' } },
    ] },
    { title: 'Üç denklem', body: [
      '**Yok etme yöntemi** aynı şekilde çalışır. Denklemleri ikişer ikişer kullanarak aynı bilinmeyeni iki kez yok et. Geriye iki bilinmeyenli iki denklem kalır.',
      { derive: [
        [r`\begin{aligned}x+y+z&=6\\2x-y+z&=3\\x+2y-z&=2\end{aligned}`, 'Burada $z$\'li terimleri yok etmek kolaydır.'],
        [r`2x+3y = 8`, 'Birinci artı üçüncü.'],
        [r`3x+y = 5`, 'İkinci artı üçüncü.'],
        [r`x=1,\quad y=2`, 'Kalan iki denklemi çöz. İkinciden $y = 5-3x$ gelir. Bunu birincide yerine yaz.'],
        [r`z = 6-1-2 = 3`, 'Baştaki denklemlerden birine dön.'],
      ] },
      '**Cramer kuralı** üç denklemde de geçerlidir. $x,y,z$\'nin önündeki sayılara $a,b,c$ de ve satırları 1, 2, 3 diye numaralandır. Birinci denklemi $(b_2c_3-b_3c_2)$ ile, ikinciyi $-(b_1c_3-b_3c_1)$ ile, üçüncüyü $(b_1c_2-b_2c_1)$ ile çarp ve topla. Açarsan $y$ ve $z$ içeren bütün terimlerin birbirini götürdüğünü görürsün. $x$\'in önünde kalan ifade 3\'e 3\'lük determinanttır:',
      { eq: r`D = a_1(b_2c_3-b_3c_2)-a_2(b_1c_3-b_3c_1)+a_3(b_1c_2-b_2c_1)` },
      'Birinci sütunun her elemanı, kendi satırı ve sütunu silinince geriye kalan küçük determinantla çarpılır. İşaretler artı, eksi, artı diye gider. Sağ tarafta da aynı ifade çıkar, yalnız $a$\'nın yerinde sağ taraftaki sayılar durur. Yani yine $x = D_x/D$.',
      'Örnekte $D = 1(1-2)-2(-1-2)+1(1+1) = 7$ ve $D_x = 6(1-2)-3(-1-2)+2(1+1) = 7$. Demek ki $x=1$. Küçük sayılı üç bilinmeyende yok etme yöntemi genellikle daha hızlıdır.',
    ] },
  ],
  sections: [
    /* 1 */
    { title: 'Kaç denklem gerekir?', body: [
      '$b$ kolu ve $n$ düğümü olan bir devre düşün. Bilmediğimiz her şeyi yazsaydık her kol için bir akım olurdu. Bu $b$ bilinmeyen demektir, öyleyse $b$ bağımsız denklem gerekir. KAY ve KGY tam olarak bu kadar denklem verir.',
      { derive: [
        [r`n\ \text{düğümden}\ n-1\ \text{KAY denklemi}`, 'KAY\'ı $n$ düğümün hepsinde yaz ve hepsini topla. Her kol akımı bir düğümden çıkıp ötekine girer, bu yüzden her şey birbirini götürür ve $0=0$ kalır. Yani son denklem zaten ötekilerden çıkar. Biri fazladır.'],
        [r`b-n+1\ \text{KGY denklemi}`, 'Bu, 2. derste bulduğun bağımsız çevre sayısıdır.'],
        [r`(n-1)+(b-n+1) = b`, 'İkisi birlikte tam $b$ eder. Devre ilke olarak her zaman çözülebilir.'],
      ], title: 'Denklem sayısı' },
      'Küçük bir devrede bile altı ya da daha fazla kol olabilir. Kimse altı denklem çözmek istemez. Bilinmeyenleri akıllıca seçmenin iki yolu bu sayıyı düşürür.',
      '- **Düğüm gerilimleri.** Bilinmeyen olarak düğümlerin gerilimlerini al. KGY kendiliğinden sağlanır, çünkü bir kolun gerilimi iki düğüm geriliminin farkıdır. Geriye yalnızca $n-1$ KAY denklemi kalır.\n- **Göz akımları.** Bilinmeyen olarak çizimin gözlerinde dolaşan akımları al. KAY kendiliğinden sağlanır, çünkü böyle bir akım geçtiği her düğüme hem girer hem çıkar. Geriye yalnızca $b-n+1$ KGY denklemi kalır.',
      { fig: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 5,0 2\nR2 R 5,0 5,4 6\nR3 R 5,0 10,0 4\nR4 R 10,0 10,4 3\nR5 R 10,0 15,0 5\nR6 R 15,0 15,4 1\nW 0,4 15,4\nN 0,0 A\nN 5,0 B\nN 10,0 C\nN 15,0 D\nGND 5,4', alt: '12 voltluk bir kaynak ve altı dirençten oluşan merdiven devre. Düğümler A, B, C, D ve toprak.', cap: '$b=7$ kol ve $n=5$ düğüm var. Düğüm gerilimleri: $n-1 = 4$ bilinmeyen, ama A zaten 12 V, geriye 3 kalır. Göz akımları: $7-5+1 = 3$.' },
      { key: 'Düğüm yöntemi: $n-1$ bilinmeyen gerilim, her gerilim kaynağı için bir eksik. Göz yöntemi: $b-n+1$ bilinmeyen akım, her akım kaynağı için bir eksik. İkisini de say, küçük olanı seç.' },
      { ask: { q: 'Bir devrenin 8 kolu ve 5 düğümü var. Kollardan biri, bir düğüm ile toprak arasındaki gerilim kaynağı. Akım kaynağı yok. Hangi ifade doğrudur?', options: ['Düğüm: 3 bilinmeyen, göz: 4 bilinmeyen', 'Düğüm: 4 bilinmeyen, göz: 3 bilinmeyen', 'Düğüm: 5 bilinmeyen, göz: 4 bilinmeyen'], answer: 0, why: 'Düğüm: $5-1 = 4$, kaynaktan bilinen 1 tanesi çıkınca 3 kalır. Göz: $8-5+1 = 4$.', wrong: [, 'Gerilim kaynağı bir düğüm gerilimini belirler. Gözleri de $b-n+1$ ile yeniden say.', 'Düğümlerden biri topraktır, o yüzden bilinmeyen değildir.'] } },
    ] },
    /* 2 */
    { title: 'Düğüm gerilimleri yöntemi', body: [
      '**Düğüm gerilimi**, bir düğümün toprağa göre ölçülen gerilimidir. Geri kalan her şey düğüm gerilimlerinden çıkar: bir elemanın gerilimi için iki düğüm gerilimini birbirinden çıkar, sonra akımı için Ohm yasasını kullan.',
      { fig: 'R1 R 0,0 6,0 name="" show="R" i="i"\nN 0,0 "" l\nN 6,0 "" r\nT -1,0 "v_A"\nT 7,0 "v_B"', alt: 'Soldaki A düğümü ile sağdaki B düğümü arasında R direnci, akım oku A\'dan B\'ye doğru' },
      { eq: r`i_{A\to B} = \frac{v_A-v_B}{R}` },
      'Bunu şöyle oku: “A\'dan çıkan akım = (benim gerilimim − öteki uçtaki gerilim) ÷ direnç”. B daha yüksekse sonuç eksi çıkar ve bu doğrudur.',
      { key: '**Tarif.**\n\n**1.** Bir toprak düğümü seç. En iyisi, en çok bağlantısı olan düğümdür.\n\n**2.** Öteki düğüm gerilimlerine ad ver. Toprağa bir gerilim kaynağıyla bağlı düğümlerin gerilimi bellidir.\n\n**3.** Bilinmeyen her düğümde şunu yaz: **çıkan** akımların toplamı = 0. Direnç için: (bu düğüm − öteki düğüm) ÷ R. Akım kaynağı için: oku düğümden dışarı bakıyorsa $+I$, düğüme bakıyorsa $-I$.\n\n**4.** Kesirleri yok et, çöz ve soruda ne isteniyorsa hesapla.' },
      { example: 'iki bilinmeyen düğüm', text: '$v_A$\'yı, $v_B$\'yi ve A\'dan B\'ye giden akımı bul.', fig2: NODE2, alt: '20 voltluk kaynaktan 4 ohm üzerinden A düğümüne, A\'dan toprağa 8 ohm, A\'dan B\'ye 2 ohm, B\'den toprağa 4 ohm ve B\'den toprağa akım çeken 1 amperlik akım kaynağı', steps: [
        ['Toprak altta. $R_1$\'in sol ucu belli: 20 V. Bilinmeyenler $v_A$ ve $v_B$.'],
        ['A\'da KAY. Bu düğümden üç direnç çıkıyor.', r`\frac{v_A-20}{4}+\frac{v_A}{8}+\frac{v_A-v_B}{2} = 0`],
        ['Her terimi 8 ile çarp.', r`\begin{aligned}&2v_A-40+v_A+4v_A-4v_B = 0\\[5pt]&\Rightarrow\ 7v_A-4v_B = 40\end{aligned}`],
        ['B\'de KAY. Akım kaynağı B\'den dışarı bakıyor, yani $+1$.', r`\frac{v_B-v_A}{2}+\frac{v_B}{4}+1 = 0`],
        ['Her terimi 4 ile çarp.', r`\begin{aligned}&2v_B-2v_A+v_B+4 = 0\\[5pt]&\Rightarrow\ -2v_A+3v_B = -4\end{aligned}`],
        ['İki denklemi Cramer kuralıyla çöz.', r`\begin{aligned}&v_A = \frac{40\times3-(-4)(-4)}{7\times3-(-4)(-2)} = \frac{104}{13} = 8\ \text{V},\\[5pt]&v_B = \frac{7(-4)-40(-2)}{13} = 4\ \text{V}\end{aligned}`],
        ['A\'dan B\'ye giden akım.', r`i = \frac{8-4}{2} = 2\ \text{A}`],
        ['A\'daki KAY\'ı sayılarla kontrol et: kaynaktan 3 A gelir, 1 A $R_2$\'den aşağı iner, 2 A B\'ye geçer.'],
      ] },
      { live: NODE2, alt: 'Aynı devre, gerilim renklerle, akım hareketli noktalarla gösterilmiş', cap: 'Aynı devrenin çözülmüş hali. Telin rengi düğüm gerilimini gösterir.' },
      { trap: 'A düğümünün denkleminde hep $v_A$ önce gelir: $(v_A-v_B)/R$. B düğümünün denkleminde ise $v_B$ önce gelir. Bunları karıştırmak en sık yapılan işaret hatasıdır. Şöyle sına: terimler toplandığında bir düğümün kendi geriliminin önündeki sayı artı olur.' },
      { ask: { q: 'Bir $v$ düğümü 2 Ω üzerinden 12 V\'a, 4 Ω üzerinden toprağa bağlı. Bir kaynak da düğümün **içine** 3 A basıyor. $v$ kaçtır?', ans: 12, unit: 'V', why: '$\\frac{v-12}{2}+\\frac v4-3 = 0$. 4 ile çarp: $3v = 36$.' } },
    ] },
    /* 3 */
    { title: 'Gerilim kaynakları ve süper düğüm', body: [
      'Gerilim kaynağının bölebileceğin bir direnci yoktur, bu yüzden Ohm yasası akımını veremez. İki durum vardır.',
      '**1. durum: kaynağın bir ucu toprakta.** Bu iyi haber. Öteki ucun gerilimi bellidir, bir bilinmeyen eksilir. O düğümde KAY yazma.',
      '**2. durum: kaynak iki bilinmeyen düğümün arasında.** O zaman akımını bilmeyiz ve iki KAY denkleminde de bu akım bulunur. Çıkış yolu, iki düğümü ve kaynağı içine alan kapalı bir çizgi çizip KAY\'ı bütün bu bölge için yazmaktır. Bilinmeyen akım içeride kalır.',
      { derive: [
        [r`(\text{A'dan çıkan akımlar})+i_s = 0`, 'Yalnız A\'da KAY. $i_s$, kaynaktan A\'dan B\'ye geçen bilinmeyen akımdır.'],
        [r`(\text{B'den çıkan akımlar})-i_s = 0`, 'Yalnız B\'de KAY. Aynı akım buraya girer.'],
        [r`(\text{A'dan çıkanlar})+(\text{B'den çıkanlar}) = 0`, 'Topla. Bilinmeyen $i_s$ gitti. Bu, **süper düğüm** için KAY\'dır.'],
        [r`v_A-v_B = V_s`, 'İkinci denklemi kaynağın kendisi verir. Burada A, kaynağın + ucundadır.'],
      ], title: 'Süper düğüm neden işe yarar?' },
      { example: 'iki düğüm arasındaki kaynak', text: '$v_A$ ve $v_B$\'yi bul.', fig2: 'I1 I 0,5 0,0 4 flip\nW 0,0 4,0\nR1 R 4,0 4,5 6\nV1 V 4,0 10,0 6\nR3 R 4,-3 10,-3 2\nW 4,0 4,-3\nW 10,0 10,-3\nR2 R 10,0 10,5 3\nW 0,5 10,5\nN 4,0 A l show=""\nN 10,0 B r\nT 3.4,-0.7 A\nGND 4,5', alt: '4 amperlik kaynak A düğümünü besliyor. Artı ucu A\'da olan 6 voltluk kaynak A ile B\'yi birleştiriyor, 2 ohmluk direnç bu kaynağa paralel. A\'dan toprağa 6 ohm, B\'den toprağa 3 ohm var.', steps: [
        ['6 V\'luk kaynak iki bilinmeyen düğümün arasında. A ve B bir süper düğüm oluşturur.'],
        ['Kapalı çizgiyi hangi elemanlar keser? Akım kaynağı, $R_1$ ve $R_2$. $R_3$ direnci A ile B\'yi birleştirir, yani tümüyle **içeridedir** ve denklemde görünmez.', r`-4+\frac{v_A}{6}+\frac{v_B}{3} = 0`],
        ['İkinci denklemi kaynak verir. + ucu A\'da.', r`v_A = v_B+6`],
        ['Yerine koy ve 6 ile çarp.', r`\begin{aligned}&-24+(v_B+6)+2v_B = 0\\[5pt]&\Rightarrow\ v_B = 6\ \text{V}\end{aligned}`],
        ['Buradan', r`v_A = 12\ \text{V}`],
        ['Kontrol: $12/6+6/3 = 2+2 = 4$ A, kaynağın verdiği kadar.'],
        ['Kaynağın akımı gerekiyorsa tek bir düğümdeki KAY\'a dön. B\'de: 2 A $R_2$\'den aşağı iner, $R_3$ ise $6/2 = 3$ A getirir. Öyleyse B\'den kaynağa 1 A çıkmalı ve kaynağın içinden A\'ya gitmelidir. Bu akım kaynağı + ucundan terk eder, yani kaynak 6 W verir.'],
      ] },
      { trap: 'Süper düğüm **iki** denklem ister: bölge için bir KAY, bir de kaynak gerilimi. Öğrenciler ikincisini sık sık unutur. A ya da B için ayrıca KAY yazma.' },
      { ask: { q: '10 V\'luk kaynağın + ucu 2. düğümde, − ucu 1. düğümde. Süper düğümün ek denklemi hangisidir?', options: ['$v_1-v_2 = 10$', '$v_2-v_1 = 10$', '$v_1+v_2 = 10$'], answer: 1, why: '+ uç, − uçtan 10 V daha yüksektir.', wrong: ['+ işaretinin hangi uçta olduğuna bak.', , 'Kaynak, gerilimlerin farkını belirler.'] } },
    ] },
    /* 4 */
    { title: 'Göz akımları ve süper göz', body: [
      '**Göz**, çizimdeki bir penceredir: içinde başka eleman bulunmayan bir çevre. Her gözde, kenarı boyunca dolaşan bir akım düşünürüz. Bu akımı hep saat yönünde çizeriz.',
      { fig: MESH2 + '\nT 2.5,2.5 "i_1 ↻"\nT 7.9,2.5 "i_2 ↻"', alt: 'İki göz. Soldakinde 22 voltluk kaynak ve 4 ohm, sağdakinde 3 ohm ve 3 voltluk kaynak var. Ortadaki 2 ohmluk direnç ortak. i1 ve i2 göz akımları saat yönünde.', cap: 'Dış kenardaki bir elemandan tek bir göz akımı geçer. Ortak $R_3$ direncinden ikisi de, zıt yönlerde geçer: aşağı doğru $i_1-i_2$.' },
      'KAY neden kendiliğinden sağlanır? Çünkü her düğümde, giren göz akımı aynı düğümden çıkar da. Değerler ne olursa olsun hiçbir yerde yük birikmez. Yazılacak yalnızca KGY kalır.',
      { key: '**Tarif.**\n\n**1.** Her göze saat yönünde bir akım ver.\n\n**2.** Her gözü saat yönünde dolaş ve KGY yaz. Ortak direnç üzerindeki gerilim düşümü $R\\,(\\text{benim akımım}-\\text{komşunun akımı})$ olur. Gerilim kaynağında ilk karşılaştığın işareti yaz.\n\n**3.** Çöz. Ortak bir elemandaki akım, iki göz akımının farkıdır.' },
      { example: 'iki göz', text: 'Yukarıdaki devrede $i_1$\'i, $i_2$\'yi ve $R_3$\'teki akımı bul.', steps: [
        ['1. gözde KGY. Önce 22 V\'luk kaynağın − ucuyla, sonra $R_1$ ile, sonra ortak $R_3$ ile karşılaşırız.', r`\begin{aligned}&-22+4i_1+2(i_1-i_2) = 0\\[5pt]&\Rightarrow\ 6i_1-2i_2 = 22\end{aligned}`],
        ['2. gözde KGY. $R_3$\'ten yukarı çıkar, $R_2$\'den geçer, $V_2$\'den aşağı ineriz. Orada önce + ucuyla karşılaşırız. $R_3$\'te bu kez $i_2$ önce gelir.', r`\begin{aligned}&2(i_2-i_1)+3i_2+3 = 0\\[5pt]&\Rightarrow\ -2i_1+5i_2 = -3\end{aligned}`],
        ['Çöz.', r`\begin{aligned}&i_1 = \frac{22\times5-(-2)(-3)}{6\times5-(-2)(-2)} = \frac{104}{26} = 4\ \text{A},\\[5pt]&i_2 = \frac{6(-3)-22(-2)}{26} = 1\ \text{A}\end{aligned}`],
        ['$R_3$\'ten aşağı akan akım.', r`i_1-i_2 = 3\ \text{A}`],
        ['Dış çevreyle kontrol et: $22 = 4\\times4+3\\times1+3$. Doğru.'],
      ] },
      { h: 'Gözdeki akım kaynakları' },
      '**Dış kenardaki** akım kaynağı iyi haber: göz akımını doğrudan belirler, o gözde KGY\'ye gerek kalmaz.',
      '**İki göz arasındaki** akım kaynağı ise sorun çıkarır, çünkü gerilimi bilinmez. Çare, süper düğümün aynadaki görüntüsüdür. KGY\'yi iki gözün birlikte dış kenarı boyunca yaz, böylece yolun kaynaktan geçmez. Buna **süper göz** denir. İkinci denklemi kaynak verir.',
      { example: 'bir süper göz', text: 'İki göz akımını ve akım kaynağının uçlarındaki gerilimi bul.', fig2: 'V1 V 0,0 0,5 24 flip\nR1 R 0,0 5,0 2\nI1 I 5,5 5,0 3 v="v" vrev\nR2 R 5,0 10,0 3\nR3 R 10,0 10,5 1\nW 0,5 10,5\nT 2.2,2.5 "i_1 ↻"\nT 8.3,2.5 "i_2 ↻"', alt: 'Sol gözde 24 voltluk kaynak ve 2 ohm, sağ gözde 3 ohm ve 1 ohm, ortak kolda yukarı bakan 3 amperlik akım kaynağı', steps: [
        ['3 A\'lik kaynak ortak kolda yukarı bakıyor. Orada $i_2$ göz akımı yukarı, $i_1$ aşağı akar.', r`i_2-i_1 = 3`],
        ['Dış kenar boyunca KGY: kaynak, $R_1$, $R_2$, $R_3$.', r`-24+2i_1+3i_2+i_2 = 0`],
        ['$i_2 = i_1+3$ ifadesini yerine koy.', r`\begin{aligned}&2i_1+4(i_1+3) = 24\\[5pt]&\Rightarrow\ i_1 = 2\ \text{A},\quad i_2 = 5\ \text{A}\end{aligned}`],
        ['Akım kaynağının gerilimi, gözlerden birindeki KGY\'den çıkar. Sol gözde:', r`v = 24-2\times2 = 20\ \text{V}`],
        ['Sağ göz de aynı sonucu verir: $(3+1)\\times5 = 20$ V.'],
      ] },
      { trap: 'Göz akımları **düzlemsel** devre ister, yani telleri kesişmeden çizilebilen bir devre. Çizilemiyorsa her zaman çalışan düğüm yöntemini kullan.' },
      { ask: { q: 'Saat yönündeki iki göz akımı $i_1 = 5$ A (solda) ve $i_2 = 2$ A (sağda). Ortak kolda **yukarı** doğru akan akım kaçtır?', ans: -3, unit: 'A', why: 'Yukarı, o kolda $i_2$\'nin yönüdür: $i_2-i_1 = -3$ A. Demek ki 3 A aşağı akar.' } },
    ] },
    /* 5 */
    { title: 'Çizimden doğrudan yazmak ve yöntem seçmek', body: [
      'İki düğümlü örneğin toplanmış denklemlerine bak. Belli bir düzenleri var. Bu düzeni bilirsen denklemleri çizime bakarak doğrudan yazabilirsin.',
      { derive: [
        [r`\left(\tfrac14+\tfrac18+\tfrac12\right)v_A-\tfrac12v_B = \tfrac{20}{4}`, 'A\'da KAY, terimler toplanmış. $v_A$\'nın önünde, A\'ya dokunan bütün iletkenliklerin toplamı durur.'],
        [r`-\tfrac12v_A+\left(\tfrac12+\tfrac14\right)v_B = -1`, 'B\'de KAY. Öteki gerilimin önünde, iki düğüm **arasındaki** iletkenliğin eksi işaretlisi durur.'],
        [r`\begin{bmatrix}G_{AA}&-G_{AB}\\-G_{AB}&G_{BB}\end{bmatrix}\begin{bmatrix}v_A\\v_B\end{bmatrix} = \begin{bmatrix}I_A\\I_B\end{bmatrix}`, 'Aynı iki denklemin tablo hali. Birinci satır A\'nın, ikinci satır B\'nin denklemi.'],
      ], title: 'Düğümler için düzen' },
      '- **Köşegende:** o düğümdeki iletkenliklerin toplamı. Her zaman artı.\n- **Köşegen dışında:** iki düğümü birleştiren iletkenliğin eksi işaretlisi. Aralarında hiçbir şey yoksa sıfır.\n- **Sağ tarafta:** düğümün **içine** basılan kaynak akımı. Bir $R$ direncinin arkasındaki bilinen $V$ gerilimi $V/R$ basar.',
      'Göz denklemlerinde de aynı düzen vardır, bu kez dirençlerle:',
      '- **Köşegende:** o göz boyunca dirençlerin toplamı.\n- **Köşegen dışında:** öteki gözle ortak olan direncin eksi işaretlisi.\n- **Sağ tarafta:** o gözde akımı **saat yönünde** süren kaynakların gerilimi. Ters yönde sürenler eksi sayılır.',
      'Göz örneğiyle sına: köşegende $4+2 = 6$ ve $2+3 = 5$, köşegen dışında $-2$, sağda 22 ve $-3$. Bunlar tam olarak bulduğumuz denklemler.',
      { trap: 'Bu kısa kurallar, dirençler ve **bağımsız** kaynaklar için, bütün göz akımları saat yönündeyken ve süper düğüm yokken geçerlidir. Bağımlı kaynak varsa KAY\'ı ya da KGY\'yi açık açık yaz.' },
      { h: 'Yöntemi seçmek' },
      { table: [['Gördüğün', 'Kullan', 'Çünkü'], ['her şeyin buluştuğu tek bir düğüm', 'düğüm gerilimi ya da Millman', 'tek bilinmeyen'], ['çok sayıda paralel eleman, akım kaynakları', 'düğüm gerilimleri', 'düğüm az, kaynaklar sağ tarafa geçer'], ['çok sayıda seri eleman, gerilim kaynakları', 'göz akımları', 'göz az, kaynaklar sağ tarafa geçer'], ['gerilim soruluyor', 'düğüm gerilimleri', 'bilinmeyenin kendisi o'], ['akım soruluyor', 'göz akımları', 'bilinmeyenin kendisi o'], ['iki üç kaynak, kolay dirençler', 'süperpozisyon', 'denklem sistemi çözülmez'], ['teller kesişmeden çizilemiyor', 'düğüm gerilimleri', 'orada göz diye bir şey yok']] },
      { ask: { q: 'Üç göz var. 2. gözde 4 Ω, 8 Ω ve 6 Ω bulunuyor. 6 Ω 1. gözle ortak, 3. gözle ortak eleman yok. Bu gözün satırı $(i_1,i_2,i_3)$ için nedir?', options: ['$(6,\\ 18,\\ 0)$', '$(-6,\\ 18,\\ 0)$', '$(-6,\\ 12,\\ 0)$'], answer: 1, why: 'Köşegende toplamın tamamı durur: $4+8+6 = 18$. Ortak direnç eksi işaretle yazılır.', wrong: ['Komşunun akımı ters yönde akar, bu yüzden işareti eksidir.', , 'Ortak 6 Ω da bu gözün toplamına girer.'] } },
    ] },
    /* 6 */
    { title: 'Doğrusallık ve süperpozisyon', body: [
      'Dirençler $v=Ri$ kuralına uyar: akımı iki katına çıkarırsan gerilim de iki katına çıkar. KAY ve KGY yalnızca toplama yapar. Böyle parçalardan oluşan devreye **doğrusal** denir ve bunun güçlü bir sonucu vardır. İki kaynağı ve tek bilinmeyen düğümü olan bir devreye bak.',
      { fig: 'V1 V 0,0 0,5 V_s flip name=""\nR1 R 0,0 5,0\nR2 R 5,0 5,5 v="v" flip\nI1 I 9,5 9,0 I_s name=""\nW 5,0 9,0\nW 0,5 9,5\nGND 0,5', alt: 'Vs gerilim kaynağı R1 üzerinden bir düğüme bağlı, R2 bu düğümden toprağa gidiyor, Is akım kaynağı düğüme akım basıyor' },
      { derive: [
        [r`\frac{v-V_s}{R_1}+\frac{v}{R_2}-I_s = 0`, 'Düğümde KAY.'],
        [r`v\left(\frac1{R_1}+\frac1{R_2}\right) = \frac{V_s}{R_1}+I_s`, 'Bilinmeyen solda, kaynaklar sağda. Parantez yalnızca dirençlere bağlıdır.'],
        [r`v = \underbrace{\frac{R_2}{R_1+R_2}}_{a}V_s+\underbrace{\frac{R_1R_2}{R_1+R_2}}_{b}I_s`, 'Paranteze böl. Cevap: (bir sayı) × $V_s$ + (bir sayı) × $I_s$.'],
        [r`v = v\big|_{I_s=0}+v\big|_{V_s=0}`, '$I_s=0$ yaparsan yalnızca ilk parça kalır. $V_s=0$ yaparsan yalnızca ikinci kalır. Toplam, bu ikisinin toplamıdır.'],
      ], title: 'Süperpozisyon nereden gelir?' },
      'Aynısı her büyüklükteki devre için geçerlidir. Düğüm ya da göz denklemlerinde kaynaklar yalnızca sağ tarafta durur. Bir gerilim takımı 1. kaynağın sağ tarafını, başka bir takım 2. kaynağınkini sağlıyorsa, toplamları ikisini birlikte sağlar.',
      { key: '**Süperpozisyon.** Her gerilim ve her akım, bağımsız kaynakların tek başınayken yaptığı katkıların toplamıdır. Ötekileri kapat: gerilim kaynağının yerine **tel** (0 V), akım kaynağının yerine **boşluk** (0 A) gelir.' },
      { video: 'superposition' },
      { example: 'her seferinde bir kaynak', text: '$V_s=18$ V, $I_s=3$ A, $R_1=3$ Ω ve $R_2=6$ Ω ise $v$\'yi bul.', fig2: 'V1 V 0,0 0,5 18 flip\nR1 R 0,0 5,0 3\nR2 R 5,0 5,5 6 v="v" i="i" flip\nI1 I 9,5 9,0 3\nW 5,0 9,0\nW 0,5 9,5', alt: '18 volt 3 ohm üzerinden bir düğüme bağlı, düğümden alta 6 ohm iniyor, sağdan 3 amper basılıyor', steps: [
        ['Yalnız gerilim kaynağı. Akım kaynağının yeri boş kalır. Geriye bir gerilim bölücü kalır.', r`v' = 18\times\frac{6}{3+6} = 12\ \text{V}`, 'V1 V 0,0 0,5 18 flip\nR1 R 0,0 5,0 3\nR2 R 5,0 5,5 6 v="v\'" flip\nI1 OPEN 9,0 9,5 name=""\nW 5,0 9,0\nW 0,5 9,5', 'Akım kaynağının yerinde boşluk var'],
        ['Yalnız akım kaynağı. Gerilim kaynağının yerine tel gelir. Artık $R_1$ ve $R_2$ paralel.', r`v'' = 3\times\frac{3\times6}{3+6} = 6\ \text{V}`, 'W 0,0 0,5\nR1 R 0,0 5,0 3\nR2 R 5,0 5,5 6 v="v\'\'" flip\nI1 I 9,5 9,0 3\nW 5,0 9,0\nW 0,5 9,5', 'Gerilim kaynağının yerinde tel var'],
        ['İkisinde de + ve − işaretlerini aynı tutarak topla.', r`\begin{aligned}&v = 12+6 = 18\ \text{V},\\[5pt]&i = \frac{18}{6} = 3\ \text{A}\end{aligned}`],
      ] },
      { h: 'Güçler toplanmaz' },
      'Bu örnekte $R_2$ akımı birinci kaynaktan $i\' = 2$ A, ikinciden $i\'\' = 1$ A\'dir. Tek başlarına verdikleri güçler $2^2\\times6 = 24$ W ve $1^2\\times6 = 6$ W, toplam 30 W\'tır. Gerçek güç ise $3^2\\times6 = 54$ W\'tır.',
      { derive: [
        [r`p = (i'+i'')^2R`, 'Güç, **toplam** akımın karesiyle hesaplanır.'],
        [r`p = i'^2R+i''^2R+2i'i''R`, 'Aç. Son terim tek başına hiçbir kaynağa ait değildir. Burada $2\\times2\\times1\\times6 = 24$ W eder, tam da eksik kalan kadar.'],
      ] },
      { explore: { title: 'İki kaynak, bir direnç', text: 'Kaynakları değiştir ve her birinin katkısını izle. Akım kaynağı akım çekebilir de.',
        params: [{ k: 'V', label: 'Gerilim kaynağı', min: 0, max: 30, step: 3, val: 18, unit: 'V' }, { k: 'I', label: 'Akım kaynağı', min: -4, max: 6, step: 1, val: 3, unit: 'A' }],
        circuit: p => `V1 V 0,0 0,5 ${p.V} flip
R1 R 0,0 5,0 3
R2 R 5,0 5,5 6
I1 I 9,5 9,0 ${p.I}
W 5,0 9,0
W 0,5 9,5
N 5,0 v t show=""
GND 0,5`, novolts: true, alt: '6 ohmluk bir direnci besleyen iki kaynak',
        read: (p, s) => { const a = s.only('V1').dc().i('R2'), b = s.only('I1').dc().i('R2'), t = s.dc().i('R2'); return [['Yalnız gerilim kaynağından gelen akım', a, 'A'], ['Yalnız akım kaynağından gelen akım', b, 'A'], ['$R_2$\'deki toplam akım', t, 'A'], ['Ayrı ayrı iki gücün toplamı', 6 * (a * a + b * b), 'W'], ['$R_2$\'deki gerçek güç', 6 * t * t, 'W']]; },
        note: p => p.I * p.V === 0 ? 'Yalnızca bir kaynak çalışıyor, toplanacak bir şey yok.' : p.I < 0 ? 'Katkılar zıt işaretli. Gerçek güç, ayrı güçlerin toplamından küçük.' : 'Katkılar aynı işaretli. Gerçek güç, ayrı güçlerin toplamından büyük.' } },
      { h: 'Ölçekleme: doğrusallığın öteki kullanımı' },
      '**Tek** kaynak varsa her şey onunla orantılıdır. Bu yüzden uzun bir merdiven devrede en uçtaki cevabı tahmin et, örneğin 1 A de. Kaynağa doğru geri git, bunun için kaynak geriliminin kaç olması gerektiğini bul ve ölçekle. Denklem sistemi gerekmez.',
      { trap: 'Gerilim kaynağını kapatmak, yerine **tel** koymak demektir, boşluk bırakmak değil. Boşlukta $i=0$ olur, bu ise kapatılmış bir akım kaynağıdır.' },
      { ask: { q: 'Bütün kaynaklar açıkken bir koldan 5 A geçiyor. Yalnız 1. kaynak açıkken 7 A geçiyor. Devredeki tek diğer kaynak 2. kaynak. 2. kaynağın katkısı kaçtır?', ans: -2, unit: 'A', why: '$5 = 7+i' + r`''` + '$, so $-2$ A.' } },
    ] },
    /* 7 */
    { title: 'Kaynak dönüşümü', body: [
      'Dirence seri bağlı bir gerilim kaynağı ile dirence paralel bağlı bir akım kaynağı çok farklı görünür. Yine de dışarıdan bakınca tamamen aynı olabilirler. İkisini de ölçelim: uçlardan bir $i$ akımı çekelim ve geriye hangi $v$ geriliminin kaldığına bakalım.',
      { fig: 'V1 V 0,0 0,4 V_s flip name=""\nR1 R 0,0 4,0 name="" show="R_s"\nP 4,0 a r\nW 0,4 4,4\nP 4,4 b r\nT 6.3,2 "eşdeğer"\nI1 I 9.5,4 9.5,0 I_s flip name=""\nR2 R 12,0 12,4 name="" show="R_p"\nW 9.5,0 14.5,0\nW 9.5,4 14.5,4\nP 14.5,0 a r\nP 14.5,4 b r', alt: 'Solda: a ve b arasında Rs\'ye seri Vs gerilim kaynağı. Sağda: a ve b arasında Rp\'ye paralel, yukarı bakan Is akım kaynağı.' },
      { derive: [
        [r`v = V_s-R_s\,i`, 'Sol devre. Çekilen akım $R_s$\'den geçer ve KGY gerilim düşümünü çıkarır.'],
        [r`v = R_p(I_s-i) = R_pI_s-R_p\,i`, 'Sağ devre. KAY: kaynak akımının $i$ kadarı dışarı çıkar, $I_s-i$ kadarı $R_p$\'den aşağı iner.'],
        [r`R_p = R_s`, 'İkisi de $i$\'ye göre birer doğrudur. **Her** $i$ için aynı olmaları için önce eğimleri eşit olmalıdır.'],
        [r`V_s = R_s\,I_s`, 'Bir de $i=0$\'daki başlangıç değerleri eşit olmalıdır.'],
      ], title: 'Ne zaman aynıdırlar?' },
      { key: '**Kaynak dönüşümü.** $R$\'ye seri $V_s$ ⇔ **aynı** $R$\'ye paralel $I_s = V_s/R$. Akım kaynağının oku, + işaretinin bulunduğu uca bakar.' },
      'Artık bir devreyi denklemsiz sadeleştirebilirsin. Seri gerilim kaynakları toplanır. Paralel akım kaynakları toplanır. Tek çevre kalana kadar ileri geri dönüştür.',
      { example: 'bir devreyi adım adım küçültmek', text: '1 Ω\'luk dirençteki $i$ akımını bul.', fig2: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 4\nR2 R 4,0 4,4 4\nR3 R 4,0 9,0 3\nR4 R 9,0 9,4 1 i="i"\nW 0,4 9,4', alt: '12 volt, seri 4 ohm, paralel 4 ohm, seri 3 ohm, sonra 1 ohmluk yük', steps: [
        ['12 V ile 4 Ω\'u akım kaynağına çevir: $12/4 = 3$ A, yukarı bakar, 4 Ω paralel.', '', 'I1 I 0,4 0,0 3 flip\nR1 R 3,0 3,4 4\nR2 R 6,0 6,4 4\nR3 R 6,0 11,0 3\nR4 R 11,0 11,4 1 i="i"\nW 0,0 6,0\nW 0,4 11,4', '3 amper, paralel iki 4 ohmluk direnç, sonra 3 ohm ve 1 ohm'],
        ['İki 4 Ω\'luk direnç artık paralel: 2 Ω. 3 A ile 2 Ω\'u yeniden gerilim kaynağına çevir: 2 Ω\'a seri $3\\times2 = 6$ V.', '', 'V1 V 0,0 0,4 6 flip\nRa R 0,0 4,0 2 name=""\nR3 R 4,0 9,0 3\nR4 R 9,0 9,4 1 i="i"\nW 0,4 9,4', '2, 3 ve 1 ohmluk tek çevrede 6 volt'],
        ['Tek çevre kaldı.', r`i = \frac{6}{2+3+1} = 1\ \text{A}`],
      ] },
      { explore: { title: 'Dışı aynı, içi farklı', text: 'İki devre de eşit yükleri besliyor. Önce yük akımlarını, sonra iki ideal kaynağın verdiği güçleri karşılaştır.',
        params: [{ k: 'V', label: '$V_s$', min: 2, max: 24, step: 2, val: 12, unit: 'V' }, { k: 'R', label: '$R$', min: 1, max: 10, step: 1, val: 4, unit: 'Ω' }, { k: 'L', label: 'Yük', min: 1, max: 50, step: 1, val: 8, unit: 'Ω' }],
        circuit: p => `V1 V 0,0 0,4 ${p.V} flip
R1 R 0,0 4,0 ${p.R} name="" show="${p.R} Ω"
L1 R 4,0 4,4 ${p.L} name="" show="${p.L} Ω"
W 0,4 4,4
GND 0,4
I1 I 8,4 8,0 ${p.V / p.R} name="" show="${BCC.eng(p.V / p.R, 'A')}" flip
R2 R 10,0 10,4 ${p.R} name="" show="${p.R} Ω"
L2 R 12.6,0 12.6,4 ${p.L} name="" show="${p.L} Ω"
W 8,0 12.6,0
W 8,4 12.6,4
GND 8,4`, novolts: true, alt: 'Yan yana iki devre: seri dirençli gerilim kaynağı ve yük, paralel dirençli akım kaynağı ve yük',
        read: (p, s) => { const d = s.dc(); return [['Yük akımı, sol', d.i('L1'), 'A'], ['Yük akımı, sağ', d.i('L2'), 'A'], ['$V_s$\'nin verdiği güç', -d.p('V1'), 'W'], ['$I_s$\'nin verdiği güç', -d.p('I1'), 'W']]; },
        note: () => 'Yükler farkı anlayamaz. Ama içeride iki kaynak farklı güç verir. Bu yüzden baştaki kaynağın ya da direncinin gücünü asla dönüştürülmüş devreden bulma.' } },
      { trap: 'Seri direnci olmayan ideal gerilim kaynağı dönüştürülemez, paralel direnci olmayan ideal akım kaynağı da öyle. Ayrıca bir kolu dönüştürünce o kolun baştaki akımı artık görünmez. Sorulan kolu dönüştürme.' },
      { ask: { q: '5 mA\'lik bir kaynak 2 kΩ\'a paralel. Eşdeğer seri kaynağın gerilimi kaçtır?', ans: 10, unit: 'V', why: '$5\\text{ mA}\\times2\\text{ k}\\Omega = 10$ V, aynı 2 kΩ\'a seri.' } },
    ] },
    /* 8 */
    { title: 'Millman teoremi', body: [
      'Çoğu zaman birçok kol yalnızca iki düğümde buluşur ve her kol dirençli bir kaynaktır. Böyle devrelerin hepsini tek bir KAY denklemi çözer.',
      { fig: 'R1 R 0,0 0,4 flip\nV1 V 0,4 0,8 V_1 flip name=""\nR2 R 4,0 4,4 flip\nV2 V 4,4 4,8 V_2 flip name=""\nR3 R 8,0 8,4 flip\nV3 V 8,4 8,8 V_3 flip name=""\nW 0,0 10,0\nW 0,8 10,8\nP 10,0 A r\nGND 4,8', alt: 'A düğümü ile toprak arasında üç paralel kol. Her birinde seri bir direnç ve artı ucu A\'ya bakan bir gerilim kaynağı var.' },
      { derive: [
        [r`\frac{v_A-V_1}{R_1}+\frac{v_A-V_2}{R_2}+\frac{v_A-V_3}{R_3} = 0`, 'A\'da KAY. Her direncin öteki ucu, kendi kaynağının bilinen gerilimindedir.'],
        [r`v_A\left(\frac1{R_1}+\frac1{R_2}+\frac1{R_3}\right) = \frac{V_1}{R_1}+\frac{V_2}{R_2}+\frac{V_3}{R_3}`, '$v_A$\'yı sol tarafta topla.'],
        [r`v_A = \frac{\dfrac{V_1}{R_1}+\dfrac{V_2}{R_2}+\dfrac{V_3}{R_3}}{\dfrac1{R_1}+\dfrac1{R_2}+\dfrac1{R_3}}`, 'Böl. Bu **Millman teoremidir**. Kol sayısı kaç olursa olsun geçerlidir.'],
      ], title: 'Tek KAY denklemi' },
      'Sözle söylersek: düğüm gerilimi kaynak gerilimlerinin bir **ortalamasıdır** ve her kaynak iletkenliği kadar söz sahibidir. Küçük direnç, düğümü kendi kaynağına doğru kuvvetle çeker. Bu yüzden dirençler artı değerliyse $v_A$ hep en düşük ve en yüksek kol geriliminin arasında kalır.',
      '- Yalnızca direnç bulunan kolda $V=0$ olur. Paya bir şey eklemez ama $1/R$ değeri paydada **sayılır**.\n- − ucu A\'ya bakan kaynak eksi sayılır.\n- A\'ya $I$ basan akım kaynağı paya $+I$ ekler, paydaya bir şey eklemez.',
      { example: 'üç kol', text: '$v_A$\'yı bul.', fig2: 'R1 R 0,0 0,4 4 flip\nV1 V 0,4 0,8 12 flip\nR2 R 5,0 5,4 6 flip\nV2 V 5,8 5,4 6\nR3 R 10,0 10,8 12 flip\nW 0,0 10,0\nW 0,8 10,8\nN 5,0 A\nGND 5,8', alt: '1. kol: 4 ohm ve artı ucu A\'ya bakan 12 volt. 2. kol: 6 ohm ve eksi ucu A\'ya bakan 6 volt. 3. kol: 12 ohm.', steps: [
        ['1. kol yukarı basar: +12 V. 2. kolun − ucu A\'ya bakar, yani −6 V sayılır. 3. kolda kaynak yok.', r`\text{pay} = \frac{12}{4}+\frac{-6}{6}+\frac{0}{12} = 3-1+0 = 2\ \text{A}`],
        ['Üç iletkenliği de topla.', r`\text{payda} = \frac14+\frac16+\frac1{12} = \frac{3+2+1}{12} = \frac12\ \text{S}`],
        ['Böl.', r`v_A = \frac{2}{1/2} = 4\ \text{V}`],
        ['KAY ile kontrol et. 1. koldan gelen: $(12-4)/4 = 2$ A. 2. kola giden: $(4+6)/6 = 1.67$ A. 3. koldan giden: $4/12 = 0.33$ A. Toplam tutuyor.'],
      ] },
      { explore: { title: 'Ağırlıklı ortalama', text: 'Üç kaynak bir düğümü kendine çekiyor. Dirençlerden birini küçült ve kimin kazandığına bak.',
        params: [{ k: 'a', label: '$R_1$, 12 V\'ta', min: 1, max: 20, step: 1, val: 4, unit: 'Ω' }, { k: 'b', label: '$R_2$, 6 V\'ta', min: 1, max: 20, step: 1, val: 4, unit: 'Ω' }, { k: 'c', label: '$R_3$, 0 V\'ta', min: 1, max: 20, step: 1, val: 4, unit: 'Ω' }],
        circuit: p => `R1 R 0,0 0,4 ${p.a} flip
V1 V 0,4 0,8 12 flip
R2 R 4,0 4,4 ${p.b} flip
V2 V 4,4 4,8 6 flip
R3 R 8,0 8,8 ${p.c} flip
W 0,0 8,0
W 0,8 8,8
N 4,0 A
GND 4,8`, alt: 'A düğümünde üç kol',
        read: (p, s) => [['$v_A$', s.dc().v('A'), 'V'], ['Pay: $V/R$ toplamı', 12 / p.a + 6 / p.b, 'A'], ['Payda: $1/R$ toplamı', (1 / p.a + 1 / p.b + 1 / p.c).toFixed(3) + ' S']],
        note: p => { const g = [1 / p.a, 1 / p.b, 1 / p.c], m = Math.max(...g), n = g.filter(x => x === m).length; return n > 1 ? 'Hiçbir kol tek başına baskın değil. Sonuç dengeli bir ortalama.' : `En küçük direnç ${[12, 6, 0][g.indexOf(m)]} V kolunda, bu yüzden en çok ağırlık o kolda.`; } } },
      { trap: 'Akım kaynağına **seri** bağlı direnç formülde hiç görünmez. Direnç ne olursa olsun o kolun akımı $I$\'dır. Onun $1/R$ değerini paydaya ekleme.' },
      { ask: { q: 'A düğümü 2 Ω üzerinden 10 V\'a, 2 Ω üzerinden 4 V\'a ve 1 Ω üzerinden toprağa bağlı. $v_A$ kaçtır?', ans: 3.5, unit: 'V', why: 'Pay: $5+2 = 7$ A. Payda: $\\frac12+\\frac12+1 = 2$ S.' } },
    ] },
    /* 9 */
    { title: 'Bağımlı kaynaklar', body: [
      'Şimdiye kadar her kaynağın değeri sabitti. **Bağımlı kaynak** ise değerini devrenin başka bir yerindeki gerilimden ya da akımdan alır. Küçük bir işaretin büyük bir işareti yönettiği yükselteç gibi elemanların modelidir. Sembolü baklava dilimidir.',
      { fig: 'E1 E 0,0 0,4 1 show="μv_x"\nG1 G 5,4 5,0 1 show="gv_x"\nH1 H 10,0 10,4 1 show="ri_x"\nF1 F 15,4 15,0 1 show="βi_x"\nT 0.6,5.2 VCVS\nT 5.6,5.2 VCCS\nT 10.6,5.2 CCVS\nT 15.6,5.2 CCCS', alt: 'Dört baklava sembolü: artı ve eksi işaretli iki gerilim kaynağı, biri gerilimle biri akımla kontrol ediliyor; oklu iki akım kaynağı, biri gerilimle biri akımla kontrol ediliyor' },
      { table: [['Ad', 'Çıkış', 'Kontrol eden', 'Sabitin birimi'], ['VCVS', 'gerilim $\\mu v_x$', 'gerilim', 'yok'], ['VCCS', 'akım $g v_x$', 'gerilim', 'A/V = S'], ['CCVS', 'gerilim $r i_x$', 'akım', 'V/A = Ω'], ['CCCS', 'akım $\\beta i_x$', 'akım', 'yok']] },
      'Kısaltmalar İngilizcedir. İlk iki harf kaynağı neyin kontrol ettiğini (VC gerilim, CC akım), son iki harf kaynağın ne olduğunu (VS gerilim kaynağı, CS akım kaynağı) söyler. Baklavanın içindeki artı ve eksi ya da ok, çıkışın gerilim mi akım mı olduğunu gösterir.',
      { key: '**Nasıl çalışılır?** Denklemleri yazarken bağımlı kaynağa sıradan bir kaynak gibi davran. Sonra kontrol eden büyüklüğü bilinmeyenlerin cinsinden yazan **bir denklem daha** ekle. Sonra çöz.' },
      { example: 'kendini büyüten bir akım', text: 'Bağımlı kaynak A düğümüne $2i_x$ basıyor. $i_x$, $R_1$\'deki akım. $i_x$\'i ve $v_A$\'yı bul.', fig2: 'V1 V 0,0 0,5 12 flip\nR1 R 0,0 5,0 3 i="i_x"\nR2 R 5,0 5,5 1\nF1 F 10,5 10,0 2 sense=R1 show="2i_x"\nW 5,0 10,0\nW 0,5 10,5\nN 5,0 A\nGND 5,5', alt: '12 volt 3 ohm üzerinden A düğümüne bağlı, A\'dan toprağa 1 ohm iniyor, değeri ix\'in iki katı olan bağımlı akım kaynağı A\'ya akım basıyor', steps: [
        ['A\'da KAY, herhangi bir akım kaynağındaki gibi. Giren: $i_x$ ve $2i_x$. Çıkan: $v_A/1$.', r`i_x+2i_x = \frac{v_A}{1}`],
        ['Ek denklem: $i_x$\'i düğüm gerilimiyle yaz.', r`i_x = \frac{12-v_A}{3}`],
        ['İkinciyi birincide yerine koy.', r`\begin{aligned}&3\cdot\frac{12-v_A}{3} = v_A\\[5pt]&\Rightarrow\ 12-v_A = v_A\end{aligned}`],
        ['Çöz.', r`v_A = 6\ \text{V},\qquad i_x = \frac{12-6}{3} = 2\ \text{A}`],
        ['KAY\'ı kontrol et: $2+4 = 6$ A girer, $6/1 = 6$ A çıkar.'],
      ] },
      { explore: { title: 'Kazancı değiştir', text: 'Aynı devre, bu kez $\\beta$ kazancı ayarlanabiliyor. Bağımlı kaynağın, 12 V\'luk kaynağın vermesi gereken akımı nasıl değiştirdiğini izle.',
        params: [{ k: 'b', label: 'Kazanç $\\beta$', min: -1, max: 9, step: 0.5, val: 2, unit: '' }],
        circuit: p => `V1 V 0,0 0,5 12 flip
R1 R 0,0 5,0 3 i="i_x"
R2 R 5,0 5,5 1
F1 F 10,5 10,0 ${p.b} sense=R1 show="${p.b}i_x"
W 5,0 10,0
W 0,5 10,5
N 5,0 A
GND 5,5`, alt: 'Akım kontrollü akım kaynağı bulunan devre',
        read: (p, s) => { const d = s.dc(); return [['$i_x$', d.i('R1'), 'A'], ['$v_A$', d.v('A'), 'V'], ['12 V\'luk kaynağın gördüğü direnç', 12 / d.i('R1'), 'Ω'], ['Bağımlı kaynağın verdiği güç', -d.p('F1'), 'W']]; },
        note: p => p.b === 0 ? 'Kazanç sıfırken bu, 3 Ω ve 1 Ω\'dan oluşan sıradan bir seri devredir.' : p.b === -1 ? 'β = −1 iken bağımlı kaynak $i_x$\'in tamamını alıp götürür. 1 Ω\'luk dirence hiçbir şey kalmaz ve $v_A = 0$ olur.' : p.b > 0 ? `1 Ω'luk dirençten $i_x$'in ${1 + p.b} katı geçer. Bu yüzden kaynaktan bakınca ${1 + p.b} kat büyük görünür.` : 'Kazanç eksi olunca bağımlı kaynak A\'dan akım çeker.' } },
      { h: 'Süperpozisyonda onları asla kapatma' },
      'Süperpozisyonda bağımsız kaynaklar sırayla çalışır. Bağımlı kaynaklar ise **her seferinde** devrede kalır. Nedeni şu.',
      { derive: [
        [r`v = Ri`, 'Direnç, devrenin bir gerilimi ile bir akımı arasındaki bağıntıdır.'],
        [r`v_{\text{çıkış}} = r\,i_x`, 'Bağımlı kaynak da aynı türden bir bağıntıdır. Bağımsız kaynaklar ne yaparsa yapsın geçerlidir.'],
        [r`G_{11}v_1+G_{12}v_2+g\,v_x = I`, 'Denklemlerde onun terimi bir bilinmeyen içerir, yani dirençlerle birlikte **solda** durur. Süperpozisyon yalnızca bağımsız kaynakların durduğu sağ tarafı parçalara ayırır.'],
      ] },
      'Parça devrelerden birinde kontrol eden büyüklük sıfır olursa bağımlı kaynak da orada sıfır olur, ama bunu kendiliğinden yapar. Buna sen karar vermezsin.',
      { example: 'doğru yapılmış süperpozisyon', text: 'A\'ya akım basan 3 A\'lik bağımsız bir kaynak ekle. $i_x$\'i süperpozisyonla bul.', fig2: 'V1 V 0,0 0,5 12 flip\nR1 R 0,0 5,0 3 i="i_x"\nR2 R 5,0 5,5 1\nF1 F 9,5 9,0 2 sense=R1 show="2i_x"\nI1 I 13,5 13,0 3\nW 5,0 13,0\nW 0,5 13,5\nN 5,0 A\nGND 5,5', alt: 'Önceki devre, ek olarak A düğümüne akım basan 3 amperlik bir kaynakla', steps: [
        ['Yalnız 12 V\'luk kaynak açık. Bu, az önce çözdüğümüz devre.', r`i_x' = 2\ \text{A}`],
        ['Yalnız 3 A\'lik kaynak açık. 12 V\'luk kaynağın yerine tel gelir. Bağımlı kaynak **kalır**. Şimdi $R_1$\'in sol ucu 0 V\'tadır.', r`i_x'' = \frac{0-v_A}{3}`],
        ['A\'da KAY.', r`\begin{aligned}&i_x''+2i_x''+3 = \frac{v_A}{1}\\[5pt]&\Rightarrow\ -v_A+3 = v_A\\[5pt]&\Rightarrow\ v_A = 1.5\ \text{V}\end{aligned}`],
        ['Buradan', r`i_x'' = -0.5\ \text{A}`],
        ['Topla.', r`i_x = 2-0.5 = 1.5\ \text{A}`],
        ['Tam devrede kontrol et: $v_A = 12-3\\times1.5 = 7.5$ V ve 1 Ω\'dan $3\\times1.5+3 = 7.5$ A geçer. Doğru. Bağımlı kaynağı yanlışlıkla kapatırsan $3-0.75 = 2.25$ A bulursun.'],
      ] },
      { trap: 'Kaynak dönüştürürken ya da direnç birleştirirken kontrol eden büyüklüğü yok etme. $i_x$, $R_1$\'in akımıysa $R_1$\'i sonuna kadar olduğu gibi bırak.' },
      { ask: { q: 'Bir $v$ düğümü 2 Ω üzerinden 10 V\'tan besleniyor. Bağımlı bir kaynak düğümden $0.5\\,v$ amper çekiyor. Başka bağlantı yok. $v$ kaçtır?', ans: 5, unit: 'V', why: '$\\frac{v-10}{2}+0.5v = 0$, buradan $v = 5$ V.' } },
    ] },
  ],
  recall: [
    ['Kaç tane bağımsız KAY ve KGY denklemi vardır?', 'KAY\'dan $n-1$, KGY\'den $b-n+1$, toplam $b$.'],
    ['Son düğümün KAY denklemi neden işe yaramaz?', 'Öteki denklemlerin toplamının eksi işaretlisidir, çünkü her kol akımı bir düğümden çıkıp başka birine girer.'],
    ['A düğümünden çıkıp $R$ üzerinden B düğümüne giden akım', '$(v_A-v_B)/R$'],
    ['Süper düğüm ne zaman gerekir ve hangi iki denklemi verir?', 'İki bilinmeyen düğüm arasında gerilim kaynağı varsa. İkisini içine alan kapalı bölge için KAY ve iki düğüm geriliminin farkı olarak kaynak gerilimi.'],
    ['Süper göz ne zaman gerekir ve hangi iki denklemi verir?', 'İki göz arasında akım kaynağı varsa. İkisinin dış kenarı boyunca KGY ve göz akımlarının farkı olarak kaynak akımı.'],
    ['1. ve 2. gözün ortak direncindeki gerilim düşümü, 1. gözün denkleminde', '$R(i_1-i_2)$'],
    ['Düğüm denklemlerini çizimden yazmak: köşegen, köşegen dışı, sağ taraf', 'Düğümdeki iletkenliklerin toplamı; düğümler arasındaki iletkenliğin eksi işaretlisi; düğüme basılan akım.'],
    ['Gerilim kaynağı nasıl kapatılır? Akım kaynağı nasıl kapatılır?', 'Gerilim kaynağı: tel. Akım kaynağı: boşluk.'],
    ['Süperpozisyonda güçleri toplayabilir misin?', 'Hayır. Önce akımları ya da gerilimleri topla, sonra gücü hesapla. Kare almak $2i^{\\prime}i^{\\prime\\prime}R$ karışık terimini doğurur.'],
    ['Kaynak dönüşümü', '$R$\'ye seri $V_s$, $R$\'ye paralel $I_s=V_s/R$ ile aynıdır. Ok + tarafına bakar.'],
    ['Millman teoremi', '$v = \\dfrac{\\sum V_k/R_k}{\\sum 1/R_k}$. Akım kaynakları paya eklenir. Kaynaksız kollar yalnızca paydada sayılır.'],
    ['Bağımlı kaynak hangi ek adımı gerektirir?', 'Kontrol eden gerilimi ya da akımı bilinmeyenlerin cinsinden yazan bir denklem daha.'],
    ['Bağımlı kaynak süperpozisyonda neden hiç kapatılmaz?', 'Direnç gibi, bilinmeyenler arasında bir bağıntıdır. Denklemlerin sol tarafında durur. Sağ tarafta yalnızca bağımsız kaynaklar vardır.'],
    ['Devre teller kesişmeden çizilemiyorsa hangi yöntem işe yarar?', 'Düğüm gerilimleri. Gözler yalnızca düzlemsel devrelerde vardır.'],
  ],
  formulas: [
    ['Düğüm yönteminde bilinmeyen sayısı', r`n-1-(\text{gerilim kaynakları})`, 'Her kaynak ya bilinen bir düğüm ya da bir süper düğüm verir.'],
    ['Göz yönteminde bilinmeyen sayısı', r`b-n+1-(\text{akım kaynakları})`, 'Yalnız düzlemsel devreler.'],
    ['A düğümünden çıkan akım', r`i_{A\to B}=\frac{v_A-v_B}{R}`, 'Önce benim gerilimim.'],
    ['Süper düğüm', r`v_A-v_B=V_s`, 'Bir de A ve B için birlikte KAY.'],
    ['Süper göz', r`i_2-i_1=I_s`, 'Kaynağın oku $i_2$ yönünde. Bir de iki gözün çevresinde KGY.'],
    ['Süperpozisyon', r`v=v'+v''+\cdots`, 'Yalnız gerilimler ve akımlar. Her seferinde bir bağımsız kaynak.'],
    ['Kaynak dönüşümü', r`V_s=R\,I_s`, '$R$ aynı, bir tarafta seri, öteki tarafta paralel.'],
    ['Millman', r`v=\frac{\sum V_k/R_k+\sum I_j}{\sum 1/R_k}`, 'Bütün kollar aynı iki düğüm arasında.'],
    ['Cramer kuralı', r`x=\frac{pd-bq}{ad-bc}`, '$ax+by=p$ ve $cx+dy=q$ için.'],
  ],
  problems: [
    { level: 1, title: 'Bir düğüm yeter', text: 'A düğümünün gerilimini ve gerilim kaynağının ona gönderdiği $i_1$ akımını bul.',
      fig: 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 2 i="i_1"\nR2 R 5,0 5,5 3\nI1 I 9,0 9,5 5\nW 5,0 9,0\nW 0,5 9,5\nN 5,0 A\nGND 5,5', alt: '20 volt 2 ohm üzerinden A düğümüne bağlı, A\'dan toprağa 3 ohm iniyor, 5 amperlik kaynak A\'dan akım çekiyor',
      ask: [{ q: '$v_A$ kaçtır?', ans: 6, unit: 'V' }, { q: '$i_1$ kaçtır?', ans: 7, unit: 'A' }],
      hints: ['A\'dan çıkan akımların toplamı sıfırdır. 5 A\'lik kaynağın oku A\'dan dışarı bakar.'],
      steps: [['A\'da KAY, çıkan akımları sayarak.', r`\frac{v_A-20}{2}+\frac{v_A}{3}+5 = 0`], ['Her terimi 6 ile çarp.', r`3v_A-60+2v_A+30 = 0`], ['Çöz.', r`5v_A = 30\;\Rightarrow\; v_A = 6\ \text{V}`], ['$R_1$\'de Ohm yasası, kaynaktan A\'ya doğru.', r`i_1 = \frac{20-6}{2} = 7\ \text{A}`]],
      check_note: '7 A gelir. 2 A 3 Ω\'luk dirençten, 5 A kaynaktan geçer.',
      check: ({ sim }) => { const s = sim().dc(); return [s.v('A'), s.i('R1')]; } },
    { level: 1, title: 'İki pencere', text: 'Saat yönündeki iki göz akımını ve $R_3$\'ten aşağı akan akımı bul.',
      fig: 'V1 V 0,0 0,5 12 flip\nR1 R 0,0 5,0 2\nR3 R 5,0 5,5 3\nR2 R 5,0 10,0 2\nR4 R 10,0 10,5 4\nW 0,5 10,5\nT 2.5,2.5 "i_1 ↻"\nT 7.8,2.5 "i_2 ↻"', alt: 'Sol gözde 12 volt ve 2 ohm, sağ gözde 2 ohm ve 4 ohm, ortak 3 ohm',
      ask: [{ q: '$i_1$ kaçtır?', ans: 3, unit: 'A' }, { q: '$i_2$ kaçtır?', ans: 1, unit: 'A' }, { q: '$R_3$\'ten aşağı akan akım kaçtır?', ans: 2, unit: 'A' }],
      hints: ['Köşegende: 2 + 3 ve 2 + 4 + 3. Ortak: 3.'],
      steps: [['1. göz.', r`\begin{aligned}&2i_1+3(i_1-i_2) = 12\\[5pt]&\Rightarrow\ 5i_1-3i_2 = 12\end{aligned}`], ['2. göz. İçinde kaynak yok.', r`\begin{aligned}&3(i_2-i_1)+2i_2+4i_2 = 0\\[5pt]&\Rightarrow\ 9i_2 = 3i_1\end{aligned}`], ['Buradan $i_1 = 3i_2$. Bunu birincide yerine koy.', r`\begin{aligned}&15i_2-3i_2 = 12\;\Rightarrow\;i_2 = 1\ \text{A},\\[5pt]&i_1 = 3\ \text{A}\end{aligned}`], ['Ortak dirençten ikisinin farkı geçer.', r`i_1-i_2 = 2\ \text{A}`]],
      check_note: 'Dirençleri birleştirmek burada da işe yarar: $6\\parallel3 = 2$ Ω, üstüne 2 Ω gelince 4 Ω eder ve $12/4 = 3$ A.',
      check: ({ sim }) => { const s = sim('V1 V 0,0 0,5 12\nR1 R 0,0 5,0 2\nR3 R 5,0 5,5 3\nR2 R 5,0 10,0 2\nR4 R 10,0 10,5 4\nW 0,5 10,5\nGND 0,5').dc(); return [s.i('R1'), s.i('R2'), s.i('R3')]; } },
    { level: 1, title: 'Kaynağı değiştir', text: '5 Ω\'a paralel bağlı 4 A\'lik akım kaynağı 15 Ω\'luk bir direnci besliyor.',
      fig: 'I1 I 0,4 0,0 4 flip\nR1 R 4,0 4,4 5\nR2 R 8,0 8,4 15 i="i"\nW 0,0 8,0\nW 0,4 8,4', alt: 'Yukarı bakan 4 amperlik kaynak, paralel 5 ohm ve 15 ohm',
      ask: [{ q: 'Eşdeğer seri kaynağın gerilimi kaçtır?', ans: 20, unit: 'V' }, { q: '$i$ kaçtır?', ans: 1, unit: 'A' }, { q: 'Yeni gerilim kaynağının + ucu nerede?', options: ['Üstte', 'Altta'], answer: 0 }],
      hints: ['$V_s = I_sR$ ve 5 Ω seri hale geçer.'],
      steps: [['Kaynağı, paralel 5 Ω\'uyla birlikte dönüştür.', r`V_s = 4\times5 = 20\ \text{V}`, 'V1 V 0,0 0,4 20 flip\nR1 R 0,0 5,0 5\nR2 R 5,0 5,4 15 i="i"\nW 0,4 5,4', '5 ohm ve 15 ohma seri 20 volt'], ['Ok yukarı bakıyordu, demek ki + üstte.'], ['Tek çevre.', r`i = \frac{20}{5+15} = 1\ \text{A}`]],
      check_note: 'Akım bölücü de aynısını verir: $4\\times\\frac{5}{5+15} = 1$ A.',
      check: ({ sim }) => { const s = sim('I1 I 0,4 0,0 4\nR1 R 4,0 4,4 5\nR2 R 8,0 8,4 15\nW 0,0 8,0\nW 0,4 8,4\nGND 0,4\nN 0,0 A'), o = s.with({ R2: 1e9 }).dc().v('A'); return [o, s.dc().i('R2'), o > 0 ? 0 : 1]; } },
    { level: 2, title: 'İki düğüm arasında bir pil', text: 'İki düğüm gerilimini ve 8 V\'luk kaynağın verdiği gücü bul.',
      fig: 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 2\nR2 R 5,0 5,5 4\nV2 V 10,0 5,0 8\nR3 R 10,0 10,5 4\nW 0,5 10,5\nN 5,0 A\nN 10,0 B\nGND 5,5', alt: '20 volt 2 ohm üzerinden A düğümüne bağlı, A\'dan toprağa 4 ohm iniyor. Artı ucu B\'de olan 8 voltluk kaynak A ile B\'yi birleştiriyor. B\'den toprağa 4 ohm iniyor.',
      ask: [{ q: '$v_A$ kaçtır?', ans: 8, unit: 'V' }, { q: '$v_B$ kaçtır?', ans: 16, unit: 'V' }, { q: '8 V\'luk kaynak ne kadar güç verir?', ans: 32, unit: 'W' }],
      hints: ['A ve B\'nin ikisi de bilinmiyor ve aralarında bir gerilim kaynağı var.', 'Güç için 8 V\'luk kaynağın akımı gerekir. Yalnız B\'de KAY kullan.'],
      steps: [['A ve B\'yi saran süper düğüm. Çizgiyi üç direnç kesiyor.', r`\frac{v_A-20}{2}+\frac{v_A}{4}+\frac{v_B}{4} = 0`], ['+ ucu B\'de.', r`v_B = v_A+8`], ['Yerine koy ve 4 ile çarp.', r`\begin{aligned}&2v_A-40+v_A+v_A+8 = 0\\[5pt]&\Rightarrow\ v_A = 8\ \text{V}\end{aligned}`], ['Buradan', r`v_B = 16\ \text{V}`], ['B\'den tek çıkış yolu $R_3$. Öyleyse o akımı kaynak getirmeli.', r`i = \frac{16}{4} = 4\ \text{A}`], ['Akım kaynağın + ucundan çıkıyor, yani kaynak güç verir.', r`p = 8\times4 = 32\ \text{W}`]],
      check_note: 'A\'da: $(20-8)/2 = 6$ A gelir, 2 A aşağı iner, 4 A B\'ye geçer.',
      check: ({ sim }) => { const s = sim().dc(); return [s.v('A'), s.v('B'), -s.p('V2')]; } },
    { level: 2, title: 'Üç kaynak, teker teker', text: 'Her kaynağın $i$ akımına katkısını, sonra toplamı ve $R_2$\'deki gücü bul.',
      fig: 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 4\nR2 R 5,0 5,5 2 i="i"\nI1 I 9,5 9,0 3\nR3 R 9,0 14,0 4\nV2 V 14,0 14,5 8\nW 5,0 9,0\nW 0,5 14,5', alt: 'Solda 4 ohm üzerinden 20 volt, sağda 4 ohm üzerinden 8 volt ve 3 amper basan bir kaynak, hepsi 2 ohmluk direnci besliyor',
      ask: [{ q: '20 V\'luk kaynağın $i$\'ye katkısı kaçtır?', ans: 2.5, unit: 'A' }, { q: '3 A\'lik kaynağın katkısı kaçtır?', ans: 1.5, unit: 'A' }, { q: 'Toplam $i$ kaçtır?', ans: 5, unit: 'A' }, { q: '$R_2$ ne kadar güç çeker?', ans: 50, unit: 'W' }],
      hints: ['Yalnız 20 V\'luk kaynak açıkken 3 A\'lik kaynağın yeri boşluk, 8 V\'luk kaynağın yeri teldir.', 'Akımları topla, güçleri asla.'],
      steps: [['Yalnız 20 V. $R_3$ artık alta gider ve $R_2$\'ye paraleldir.', r`\begin{aligned}&4\parallel2 = \tfrac43\ \Omega,\\[5pt]&v' = 20\times\frac{4/3}{4+4/3} = 5\ \text{V},\\[5pt]&i' = 2.5\ \text{A}\end{aligned}`, 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 4\nR2 R 5,0 5,5 2 i="i\'"\nR3 R 5,0 10,0 4\nW 10,0 10,5\nW 0,5 10,5', '3 amperlik kaynağın yerinde boşluk, 8 voltluk kaynağın yerinde tel var'], ['Yalnız 8 V. Resim aynı, bu kez sağdan bakıyoruz.', r`i'' = 2.5\times\frac{8}{20} = 1\ \text{A}`], ['Yalnız 3 A. Şimdi üç direnç de paralel.', r`\begin{aligned}&\frac14+\frac12+\frac14 = 1\ \text{S},\quad v''' = 3\ \text{V},\\[5pt]&i''' = 1.5\ \text{A}\end{aligned}`], ['Akımları topla.', r`i = 2.5+1+1.5 = 5\ \text{A}`], ['Şimdi güç, toplam akımla.', r`p = 5^2\times2 = 50\ \text{W}`]],
      check_note: 'Millman tek satırda verir: $v = \\dfrac{5+3+2}{1} = 10$ V. Ayrı güçlerin toplamı yalnızca 19 W eder, bu yanlıştır.',
      check: ({ sim }) => { const s = sim('V1 V 0,0 0,5 20\nR1 R 0,0 5,0 4\nR2 R 5,0 5,5 2\nI1 I 9,5 9,0 3\nR3 R 9,0 14,0 4\nV2 V 14,0 14,5 8\nW 5,0 9,0\nW 0,5 14,5\nGND 0,5'); return [s.only('V1').dc().i('R2'), s.only('I1').dc().i('R2'), s.dc().i('R2'), s.dc().p('R2')]; } },
    { level: 2, title: 'Akımı yöneten gerilim', text: 'Bağımlı kaynak B düğümünden $g\\,v_x$ akımı çekiyor, $g = 1$ mA/V. Kontrol gerilimi $v_x$, A düğümünün gerilimi.',
      fig: 'V1 V 0,0 0,5 12 flip\nR1 R 0,0 5,0 1k\nR2 R 5,0 5,5 3k v="v_x" flip\nR3 R 5,0 10,0 2k\nG1 G 10,0 10,5 1m ctrl=A,0 show="gv_x"\nR4 R 14,0 14,5 1k\nW 10,0 14,0\nW 0,5 14,5\nN 5,0 A\nN 10,0 B\nGND 5,5', alt: '12 volt 1 kiloohm üzerinden A düğümüne bağlı. A\'dan toprağa, gerilimi vx olan 3 kiloohm. A\'dan B\'ye 2 kiloohm. Bağımlı kaynak B\'den g çarpı vx çekiyor, B\'den toprağa 1 kiloohm iniyor.',
      ask: [{ q: '$v_A$ kaçtır?', ans: 6, unit: 'V' }, { q: '$v_B$ kaçtır?', ans: -2, unit: 'V' }],
      hints: ['Volt, kiloohm ve miliamperle çalış.', 'Kontrol burada kolay: $v_x = v_A$.'],
      steps: [['A\'da KAY, mA cinsinden.', r`\frac{v_A-12}{1}+\frac{v_A}{3}+\frac{v_A-v_B}{2} = 0`], ['6 ile çarp.', r`11v_A-3v_B = 72`], ['B\'de KAY. Bağımlı kaynak $1\\times v_A$ mA çeker.', r`\frac{v_B-v_A}{2}+v_A+\frac{v_B}{1} = 0`], ['2 ile çarp.', r`v_A+3v_B = 0\;\Rightarrow\; v_A = -3v_B`], ['Yerine koy.', r`\begin{aligned}&-33v_B-3v_B = 72\\[5pt]&\Rightarrow\ v_B = -2\ \text{V},\quad v_A = 6\ \text{V}\end{aligned}`]],
      check_note: 'B\'de: A\'dan $(6+2)/2 = 4$ mA, topraktan 1 kΩ üzerinden 2 mA gelir, kaynak 6 mA çeker.',
      check: ({ sim }) => { const s = sim().dc(); return [s.v('A'), s.v('B')]; } },
    { level: 3, title: 'Süper düğümün içinde bağımlı kaynak', text: 'A ile B arasındaki bağımlı kaynağın gerilimi $2i_x$ (volt cinsinden, $i_x$ amper olarak) ve + ucu A\'da. $i_x$ akımı $R_3$\'ten aşağı akıyor.',
      fig: 'V1 V 0,0 0,5 21 flip\nR1 R 0,0 5,0 3\nR2 R 5,0 5,5 6\nH1 H 5,0 10,0 2 sense=R3 show="2i_x"\nR3 R 10,0 10,5 4 i="i_x"\nI1 I 14,5 14,0 1\nW 10,0 14,0\nW 0,5 14,5\nN 5,0 A\nN 10,0 B\nGND 5,5', alt: '21 volt 3 ohm üzerinden A düğümüne bağlı, A\'dan toprağa 6 ohm, A\'dan B\'ye artı ucu A\'da olan 2 ix\'lik bağımlı gerilim kaynağı, B\'den toprağa ix taşıyan 4 ohm ve B\'ye akım basan 1 amperlik kaynak',
      ask: [{ q: '$i_x$ kaçtır?', ans: 2, unit: 'A' }, { q: '$v_A$ kaçtır?', ans: 12, unit: 'V' }, { q: 'Bağımlı kaynak ne kadar güç **çeker**? İşaretini de yaz.', ans: 4, unit: 'W' }],
      hints: ['Önce iki düğüm gerilimini de $i_x$ cinsinden yaz.', 'Sonra süper düğüm için tek bir KAY denklemi yeter.', 'Güç için, baklavadan geçen akımı yalnız B\'deki KAY\'dan bul.'],
      steps: [['$R_3$\'te Ohm yasası.', r`v_B = 4i_x`], ['Bağımlı kaynak A\'yı B\'nin üstüne çıkarır.', r`v_A = v_B+2i_x = 6i_x`], ['Süper düğüm için KAY: $R_1$, $R_2$, $R_3$ üzerinden çıkar, 1 A girer.', r`\frac{6i_x-21}{3}+\frac{6i_x}{6}+i_x-1 = 0`], ['Terimleri topla.', r`\begin{aligned}&2i_x-7+i_x+i_x-1 = 0\\[5pt]&\Rightarrow\ i_x = 2\ \text{A}\end{aligned}`], ['Düğüm gerilimleri.', r`v_A = 12\ \text{V},\qquad v_B = 8\ \text{V}`], ['B\'de KAY: $R_3$\'ten 2 A çıkar, kaynaktan 1 A gelir. Kalanı baklavadan, A\'dan B\'ye doğru gelmelidir.', r`i = 2-1 = 1\ \text{A}`], ['Bu akım baklavaya + ucundan girer. Yani kaynak güç çeker.', r`p = 4\times1 = 4\ \text{W}`]],
      check_note: 'A\'da: $(21-12)/3 = 3$ A gelir, 2 A $R_2$\'den aşağı iner, 1 A baklavadan geçer. Her kaynak gibi bağımlı kaynak da güç çekebilir.',
      check: ({ sim }) => { const s = sim().dc(); return [s.i('R3'), s.v('A'), s.p('H1')]; } },
    { level: 3, title: 'Kara kutu', text: 'Bir kutuda dirençler ve göremediğin birkaç **sabit bağımsız** kaynak var. Dışarıdan bir $V_s$ gerilim kaynağını ve bir $I_s$ akım kaynağını ayarlayıp $v$ çıkış gerilimini okuyabiliyorsun. Üç ölçüm yapıldı: $V_s = 4$ V ve $I_s = 1$ A iken 5 V okunuyor. 8 V ve 1 A ile 6 V okunuyor. 4 V ve 3 A ile 7 V okunuyor.',
      ask: [{ q: '$V_s = 12$ V ve $I_s = 2$ A iken kaç volt okursun?', ans: 8, unit: 'V' }, { q: '$V_s$ ve $I_s$\'nin ikisi de sıfırken kaç volt okursun?', ans: 3, unit: 'V' }, { q: '$I_s = 1$ A iken hangi $V_s$ çıkışı sıfır yapar?', ans: -16, unit: 'V' }],
      hints: ['Süperpozisyon cevabın biçimini söyler: bir sayı çarpı $V_s$, artı bir sayı çarpı $I_s$, artı hiç değişmeyen bir şey.', 'Yalnızca tek bir şeyin değiştiği ölçümleri karşılaştır.'],
      steps: [['Süperpozisyona göre her kaynak değeriyle orantılı katkı yapar. Gizli kaynaklar değişmez, bu yüzden katkıları sabit bir $c$\'dir.', r`v = a\,V_s+b\,I_s+c`], ['Birinci ölçümden ikinciye yalnızca $V_s$ değişti, 4 V arttı. Çıkış 1 V yükseldi.', r`a = \frac{6-5}{8-4} = 0.25`], ['Birinciden üçüncüye yalnızca $I_s$ değişti, 2 A arttı. Çıkış 2 V yükseldi.', r`b = \frac{7-5}{3-1} = 1\ \Omega`], ['$c$\'yi bulmak için birinci ölçümü kullan.', r`\begin{aligned}&5 = 0.25\times4+1\times1+c\\[5pt]&\Rightarrow\ c = 3\ \text{V}\end{aligned}`], ['Şimdi sonucu öngör.', r`v = 0.25\times12+1\times2+3 = 8\ \text{V}`], ['İki kaynak da sıfırken yalnızca gizli olanlar kalır.', r`v = c = 3\ \text{V}`], ['$I_s=1$ A iken çıkışın sıfır olması için:', r`\begin{aligned}&0.25V_s+1+3 = 0\\[5pt]&\Rightarrow\ V_s = -16\ \text{V}\end{aligned}`]],
      check_note: 'Gizli kaynakları yok sayıp $v = aV_s+bI_s$ dersen ilk iki ölçüm $a=0.25$, $b=4$ verir ve üçüncünün 13 V olması gerekirdi. Öyle değil, demek ki kutuda bir kaynak var.',
      check: ({ sim }) => { const f = (V, I) => sim(`V1 V 0,0 0,4 ${V}
R1 R 0,0 4,0 4
R2 R 4,0 4,4 2
I1 I 7,4 7,0 ${I}
R3 R 7,0 11,0 4
V3 V 11,0 11,4 12
W 4,0 7,0
W 0,4 11,4
GND 0,4
N 4,0 A`).dc().v('A'); if (Math.abs(f(4, 1) - 5) + Math.abs(f(8, 1) - 6) + Math.abs(f(4, 3) - 7) > 1e-6) return [0, 0, 0]; const a = f(0, 1), b = f(10, 1); return [f(12, 2), f(0, 0), -a * 10 / (b - a)]; } },
    { level: 4, title: 'Yüküne aldırmayan akım', text: 'Bağımlı kaynağın gerilimi $\\mu v_L$. Burada $v_L$, $R_L$ yükünün gerilimi. Yük herhangi bir direnç olabilir. Özel bir $\\mu$ kazancında $i_L$ yük akımı artık $R_L$\'ye bağlı olmaz: devre ideal bir akım kaynağı gibi davranır.',
      fig: 'V1 V 0,0 0,6 16 flip\nR1 R 0,0 5,0 2\nR3 R 5,0 5,3 4\nE1 E 5,3 5,6 1 ctrl=B,0 show="μv_L"\nR2 R 5,0 11,0 4\nRL R 11,0 11,6 R_L name="" i="i_L" v="v_L" flip\nW 0,6 11,6\nN 5,0 A\nN 11,0 B r\nGND 5,6', alt: '16 volt 2 ohm üzerinden A düğümüne bağlı. A\'dan aşağıya 4 ohm, onun altında artı ucu yukarıda olan mu çarpı vL\'lik bağımlı gerilim kaynağı var. Bir başka 4 ohm A\'dan B düğümüne gidiyor, orada RL yükü toprağa iniyor.',
      ask: [{ q: 'Hangi $\\mu$, $i_L$\'yi $R_L$\'den bağımsız yapar?', ans: 3, unit: '' }, { q: 'O zaman $i_L$ kaçtır?', ans: 2, unit: 'A' }, { q: 'Bu $\\mu$ ve $R_L = 10$ Ω ile bağımlı kaynak ne kadar güç verir?', ans: 480, unit: 'W' }, { q: 'Aynı durumda 16 V\'luk kaynak ne kadar güç **çeker**? İşaretini de yaz.', ans: 96, unit: 'W' }],
      hints: ['$R_L$ için bir değer koyma. İki bilinmeyen olarak $v_L$ ve $i_L$\'yi al. Öteki bütün büyüklükler bunlardan çıkar.', 'Yük yalnızca hangi $(v_L, i_L)$ çiftinin oluşacağını belirler. $v_L$ ile $i_L$ arasındaki denklemde $v_L$ hiç yoksa $i_L$ sabittir.', '$v_A = v_L+4i_L$ yaz ve A\'daki KAY\'da yerine koy. $v_L$\'yi çarpan her şeyi topla.'],
      steps: [
        ['Bilinmeyen olarak $v_L$ ve $i_L$\'yi al. Yük akımı $R_2$\'den geçer, bu yüzden A düğümü B\'den $4i_L$ kadar yüksektir.', r`v_A = v_L+4i_L`],
        ['A\'da KAY. $R_3$\'ün alt ucu $\\mu v_L$ gerilimindedir.', r`\frac{v_A-16}{2}+\frac{v_A-\mu v_L}{4}+i_L = 0`],
        ['4 ile çarp ve terimleri topla.', r`3v_A-32-\mu v_L+4i_L = 0`],
        ['$v_A$\'yı yerine koy.', r`3v_L+12i_L-32-\mu v_L+4i_L = 0`],
        ['Bilinmeyenlere göre sırala. Bu tek satır, yük dışında bütün devreyi içerir.', r`(3-\mu)\,v_L+16\,i_L = 32`],
        ['$v_L$\'yi yük belirler. $i_L$\'nin bundan etkilenmemesi için $v_L$\'nin önündeki sayı sıfır olmalıdır.', r`\mu = 3`],
        ['Geriye kalan, akımı belirler.', r`i_L = \frac{32}{16} = 2\ \text{A}`],
        ['Şimdi $R_L=10$ Ω al. Gerilimler:', r`\begin{aligned}&v_L = 20\ \text{V},\\[5pt]&v_A = 20+4\times2 = 28\ \text{V},\\[5pt]&\mu v_L = 60\ \text{V}\end{aligned}`],
        ['Bağımlı kaynak 60 V\'ta, A 28 V\'ta. Demek ki akım kaynağın + ucundan çıkıp $R_3$\'ten yukarı akar.', r`i_E = \frac{60-28}{4} = 8\ \text{A}`],
        ['Verdiği güç:', r`p_E = 60\times8 = 480\ \text{W}`],
        ['28 V\'taki A, 16 V\'luk kaynaktan yüksektir. $R_1$\'deki akım geriye, kaynağın + ucuna doğru akar.', r`\begin{aligned}&i = \frac{28-16}{2} = 6\ \text{A},\\[5pt]&p_{V} = 16\times6 = 96\ \text{W çeker}\end{aligned}`],
      ],
      check_note: 'Güç dengesi: $R_1$ $6^2\\times2 = 72$ W, $R_3$ $8^2\\times4 = 256$ W, $R_2$ $2^2\\times4 = 16$ W, yük $2^2\\times10 = 40$ W ve 16 V\'luk kaynak 96 W çeker. Toplam 480 W, tam da bağımlı kaynağın verdiği kadar.',
      check: ({ sim }) => { const f = (m, L) => sim(undefined === m ? {} : { E1: m, RL: L }).dc(); const g = m => f(m, 1).i('RL') - f(m, 7).i('RL'); let lo = 1, hi = 4; const s0 = Math.sign(g(lo)); for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (Math.sign(g(m)) === s0) lo = m; else hi = m; } const d = f(lo, 10); return [lo, d.i('RL'), -d.p('E1'), d.p('V1')]; } },
  ],
});
})();
