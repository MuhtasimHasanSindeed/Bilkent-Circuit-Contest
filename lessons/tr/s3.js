/* Generated from ../s3.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
const NODE2 = 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 4\nR2 R 5,0 5,5 8\nR3 R 5,0 10,0 2\nR4 R 10,0 10,5 4\nI1 I 14,0 14,5 1\nW 10,0 14,0\nW 0,5 14,5\nN 5,0 A\nN 10,0 B\nGND 5,5';
const MESH2 = 'V1 V 0,0 0,5 22 flip\nR1 R 0,0 5,0 4\nR3 R 5,0 5,5 2\nR2 R 5,0 10,0 3\nV2 V 10,0 10,5 3\nW 0,5 10,5';
BCC.lesson({
  id: 's3',
  intro: 'Devrede birden fazla kaynak varsa ya da seri ve paralel bağlı direnç bulunmuyorsa dirençleri birleştirme yöntemi yetersiz kalır. Bu derste her devrede geçerli olan yöntemler ele alınmaktadır: herhangi bir devreyi birkaç denkleme indirgeyen sistematik bir işlem sırası ve çoğu zaman denklem sistemi kurmayı gereksiz kılan kısa yollar.',
  goals: [
    'Denklemleri yazmadan önce bir devre için kaç denklem gerektiğini belirlemek',
    'Süper düğüm içeren ve içermeyen devrelerde düğüm gerilimi denklemlerini yazmak',
    'Süper göz içeren ve içermeyen devrelerde göz akımı denklemlerini yazmak',
    'Her iki tür denklemi devre şemasından doğrudan yazmak',
    'Kaynakların etkilerini ayrı ayrı bulup sonuçları toplamak',
    'Dirence seri bağlı bir gerilim kaynağını dirence paralel bağlı bir akım kaynağına dönüştürmek ve Millman formülünü kullanmak',
    'Bağımlı kaynakları her yöntemde doğru biçimde hesaba katmak',
  ],
  prereqs: [
    { title: 'Denklemdeki paydaların giderilmesi', body: [
      'Devre denklemlerinde $\\frac{v}{8}$ gibi kesirlere sık rastlanır. Önce bu kesirler giderilir. Bunun için iki taraftaki **her** terim, bütün paydalara bölünebilen bir sayıyla çarpılır.',
      { derive: [
        [r`\frac{v-20}{4}+\frac{v}{8} = 1`, 'Paydalar 4 ve 8\'dir. Her ikisi de 8\'i böler.'],
        [r`2(v-20)+v = 8`, 'Her terim 8 ile çarpılır. Sağ taraftaki 1 de çarpılır ve 8 olur.'],
        [r`3v = 48\;\Rightarrow\; v = 16`, 'Benzer terimler toplanır ve bölme yapılır.'],
      ] },
      { trap: 'En sık yapılan hata, kesirli olmayan terimin unutulmasıdır. Denklemdeki bütün terimler çarpılmalıdır.' },
    ] },
    { title: 'İki bilinmeyenli denklem sistemi: yok etme yöntemi ve Cramer kuralı', body: [
      'Genel hâldeki iki denklem ele alınsın. $a,b,c,d,p,q$ harfleri bilinen sayıları göstermektedir.',
      { derive: [
        [r`ax+by = p,\qquad cx+dy = q`, '$x$ arandığı için $y$ yok edilir.'],
        [r`\begin{aligned}&adx+bdy = pd,\\[5pt]&bcx+bdy = bq\end{aligned}`, 'Birinci denklem $d$ ile, ikinci denklem $b$ ile çarpılır. Böylece her iki denklemde de $bdy$ terimi bulunur.'],
        [r`(ad-bc)\,x = pd-bq`, 'Denklemler taraf tarafa çıkarılır. $y$\'li terimler birbirini götürür.'],
        [r`x = \frac{pd-bq}{ad-bc},\qquad y = \frac{aq-pc}{ad-bc}`, 'Bölme yapılır. $y$ yerine $x$ yok edilirse ikinci sonuç elde edilir.'],
      ], title: 'Genel çözüm' },
      'Her iki sonuçta da payda aynıdır. Bu paydaya dört katsayının **determinantı** denir ve şöyle yazılır:',
      { eq: r`\begin{vmatrix} a & b\\ c & d\end{vmatrix} = ad-bc` },
      '**Cramer kuralı**, payların da birer determinant olduğunu belirtir. $x$ için birinci sütunun ($x$\'in katsayılarının) yerine sağ taraftaki sayılar yazılır. $y$ için ise ikinci sütun değiştirilir.',
      { eq: r`\begin{aligned}&x = \frac{\begin{vmatrix} p & b\\ q & d\end{vmatrix}}{\begin{vmatrix} a & b\\ c & d\end{vmatrix}},\\[5pt]&y = \frac{\begin{vmatrix} a & p\\ c & q\end{vmatrix}}{\begin{vmatrix} a & b\\ c & d\end{vmatrix}}\end{aligned}` },
      { ask: { q: '$7x-4y=40$ ve $-2x+3y=-4$ denklem sistemini çözünüz. $x$ kaçtır?', ans: 8, unit: '', why: 'Payda: $7\\times3-(-4)(-2) = 13$. Pay: $40\\times3-(-4)(-4) = 104$. $104/13 = 8$.' } },
    ] },
    { title: 'Üç bilinmeyenli denklem sistemi', body: [
      '**Yok etme yöntemi** burada da aynı biçimde uygulanır. Denklemler ikişer ikişer ele alınarak aynı bilinmeyen iki kez yok edilir. Geriye iki bilinmeyenli iki denklem kalır.',
      { derive: [
        [r`\begin{aligned}x+y+z&=6\\2x-y+z&=3\\x+2y-z&=2\end{aligned}`, 'Bu sistemde $z$\'li terimlerin yok edilmesi kolaydır.'],
        [r`2x+3y = 8`, 'Birinci ve üçüncü denklemler toplanır.'],
        [r`3x+y = 5`, 'İkinci ve üçüncü denklemler toplanır.'],
        [r`x=1,\quad y=2`, 'Kalan iki denklem çözülür. İkinci denklemden $y = 5-3x$ bulunur ve bu ifade birinci denklemde yerine yazılır.'],
        [r`z = 6-1-2 = 3`, 'Bulunan değerler başlangıçtaki denklemlerden birinde yerine yazılır.'],
      ] },
      '**Cramer kuralı** üç bilinmeyenli sistemlerde de geçerlidir. $x,y,z$\'nin katsayıları $a,b,c$ ile, satırlar 1, 2, 3 ile gösterilsin. Birinci denklem $(b_2c_3-b_3c_2)$ ile, ikinci denklem $-(b_1c_3-b_3c_1)$ ile, üçüncü denklem $(b_1c_2-b_2c_1)$ ile çarpılıp toplanır. İfade açıldığında $y$ ve $z$ içeren bütün terimler birbirini götürür. $x$\'in katsayısı 3\'e 3\'lük determinanttır:',
      { eq: r`D = a_1(b_2c_3-b_3c_2)-a_2(b_1c_3-b_3c_1)+a_3(b_1c_2-b_2c_1)` },
      'Birinci sütunun her elemanı, bulunduğu satır ve sütun silindiğinde geriye kalan küçük determinantla çarpılır. İşaretler sırasıyla artı, eksi, artıdır. Sağ tarafta da $a$\'ların yerinde sağ taraf sayılarının bulunduğu aynı ifade elde edilir. Dolayısıyla yine $x = D_x/D$ olur.',
      'Örnekte $D = 1(1-2)-2(-1-2)+1(1+1) = 7$ ve $D_x = 6(1-2)-3(-1-2)+2(1+1) = 7$ bulunur. Buradan $x=1$ elde edilir. Katsayıları küçük olan üç bilinmeyenli sistemlerde yok etme yöntemi genellikle daha hızlıdır.',
    ] },
  ],
  sections: [
    /* 1 */
    { title: 'Kaç denklem gerekir?', body: [
      '$b$ kolu ve $n$ düğümü olan bir devre ele alınsın. Her kolun akımı bilinmeyen olarak seçilirse $b$ bilinmeyen elde edilir. Bu nedenle $b$ bağımsız denklem gerekir. KAY ve KGY tam olarak bu sayıda denklem verir.',
      { derive: [
        [r`n\ \text{düğümden}\ n-1\ \text{KAY denklemi}`, 'KAY, $n$ düğümün hepsinde yazılıp denklemler toplanır. Her kol akımı bir düğümden çıkıp başka bir düğüme girdiği için bütün terimler birbirini götürür ve $0=0$ kalır. Dolayısıyla son denklem diğerlerinden elde edilebilir ve yeni bilgi vermez.'],
        [r`b-n+1\ \text{KGY denklemi}`, 'Bu sayı, 2. derste bulunan bağımsız çevre sayısıdır.'],
        [r`(n-1)+(b-n+1) = b`, 'Denklemlerin toplam sayısı tam olarak $b$\'dir. Bu nedenle devre ilke olarak her zaman çözülebilir.'],
      ], title: 'Denklem sayısının belirlenmesi' },
      'Küçük bir devrede bile altı veya daha fazla kol bulunabilir. Altı denklemli bir sistemi çözmek ise zahmetlidir. Bilinmeyenlerin uygun seçilmesiyle denklem sayısı azaltılır. Bunun iki yolu vardır.',
      '- **Düğüm gerilimleri.** Bilinmeyen olarak düğümlerin gerilimleri seçilir. Bir kolun gerilimi iki düğüm geriliminin farkı olduğundan KGY kendiliğinden sağlanır. Geriye yalnızca $n-1$ KAY denklemi kalır.\n- **Göz akımları.** Bilinmeyen olarak şemanın gözlerinde dolaşan akımlar seçilir. Böyle bir akım, geçtiği her düğüme hem girip hem çıktığından KAY kendiliğinden sağlanır. Geriye yalnızca $b-n+1$ KGY denklemi kalır.',
      { fig: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 5,0 2\nR2 R 5,0 5,4 6\nR3 R 5,0 10,0 4\nR4 R 10,0 10,4 3\nR5 R 10,0 15,0 5\nR6 R 15,0 15,4 1\nW 0,4 15,4\nN 0,0 A\nN 5,0 B\nN 10,0 C\nN 15,0 D\nGND 5,4', alt: '12 voltluk bir kaynak ve altı dirençten oluşan merdiven devre. Düğümler A, B, C, D ve topraktır.', cap: 'Devrede $b=7$ kol ve $n=5$ düğüm vardır. Düğüm gerilimleri yönteminde $n-1 = 4$ bilinmeyen bulunur, ancak A düğümünün gerilimi 12 V olarak bilindiğinden geriye 3 bilinmeyen kalır. Göz akımları yönteminde bilinmeyen sayısı $7-5+1 = 3$ olur.' },
      { key: 'Düğüm gerilimleri yönteminde $n-1$ bilinmeyen gerilim vardır ve bu sayı her gerilim kaynağı için bir azalır. Göz akımları yönteminde $b-n+1$ bilinmeyen akım vardır ve bu sayı her akım kaynağı için bir azalır. İki sayı karşılaştırılır ve küçük olanı veren yöntem seçilir.' },
      { ask: { q: 'Bir devrede 8 kol ve 5 düğüm vardır. Kollardan biri, bir düğüm ile toprak arasına bağlı gerilim kaynağıdır. Devrede akım kaynağı yoktur. Hangi ifade doğrudur?', options: ['Düğüm: 3 bilinmeyen, göz: 4 bilinmeyen', 'Düğüm: 4 bilinmeyen, göz: 3 bilinmeyen', 'Düğüm: 5 bilinmeyen, göz: 4 bilinmeyen'], answer: 0, why: 'Düğüm yönteminde $5-1 = 4$ bilinmeyenden, kaynak nedeniyle bilinen 1 tanesi çıkarılır ve 3 bilinmeyen kalır. Göz yönteminde $8-5+1 = 4$ bilinmeyen vardır.', wrong: [, 'Gerilim kaynağı bir düğüm gerilimini belirler. Göz sayısını da $b-n+1$ bağıntısıyla yeniden hesaplayınız.', 'Düğümlerden biri topraktır, bu nedenle gerilimi bilinmeyen değildir.'] } },
    ] },
    /* 2 */
    { title: 'Düğüm gerilimleri yöntemi', body: [
      '**Düğüm gerilimi**, bir düğümün toprağa göre ölçülen gerilimidir. Devredeki bütün diğer büyüklükler düğüm gerilimlerinden elde edilir: bir elemanın gerilimi, iki düğüm geriliminin farkıdır, akımı ise Ohm yasasıyla bulunur.',
      { fig: 'R1 R 0,0 6,0 name="" show="R" i="i"\nN 0,0 "" l\nN 6,0 "" r\nT -1,0 "v_A"\nT 7,0 "v_B"', alt: 'Soldaki A düğümü ile sağdaki B düğümü arasında bir R direnci. Akım oku A\'dan B\'ye doğrudur.' },
      { eq: r`i_{A\to B} = \frac{v_A-v_B}{R}` },
      'Bu bağıntı şöyle ifade edilir: “A\'dan çıkan akım = (düğümün kendi gerilimi − diğer uçtaki gerilim) ÷ direnç”. B düğümünün gerilimi daha yüksekse sonuç negatif çıkar. Bu, akımın gerçekte B\'den A\'ya aktığını gösterir ve doğrudur.',
      { key: '**Yöntemin adımları**\n\n**1.** Bir toprak düğümü seçilir. En uygun seçim, en çok bağlantısı olan düğümdür.\n\n**2.** Diğer düğüm gerilimleri adlandırılır. Toprağa bir gerilim kaynağıyla bağlı olan düğümlerin gerilimleri bilinmektedir.\n\n**3.** Gerilimi bilinmeyen her düğümde, düğümden **çıkan** akımların toplamı sıfıra eşitlenir (toplam = 0). Direnç için (bu düğüm − diğer düğüm) ÷ R yazılır. Akım kaynağı için, ok düğümden dışarı yönelmişse $+I$, düğüme yönelmişse $-I$ yazılır.\n\n**4.** Paydalar giderilir, denklemler çözülür ve istenen büyüklük hesaplanır.' },
      { example: 'iki bilinmeyen düğüm gerilimi', text: '$v_A$ ve $v_B$ gerilimlerini ve A\'dan B\'ye akan akımı bulunuz.', fig2: NODE2, alt: '20 voltluk kaynak 4 ohm üzerinden A düğümüne bağlıdır. A ile toprak arasında 8 ohm, A ile B arasında 2 ohm, B ile toprak arasında 4 ohm bulunur. 1 amperlik akım kaynağı B\'den toprağa akım çeker.', steps: [
        ['Toprak alttaki düğümdür. $R_1$\'in sol ucunun gerilimi bilinmektedir: 20 V. Bilinmeyenler $v_A$ ve $v_B$\'dir.'],
        ['A düğümüne KAY uygulanır. Bu düğüme üç direnç bağlıdır.', r`\frac{v_A-20}{4}+\frac{v_A}{8}+\frac{v_A-v_B}{2} = 0`],
        ['Her terim 8 ile çarpılır.', r`\begin{aligned}&2v_A-40+v_A+4v_A-4v_B = 0\\[5pt]&\Rightarrow\ 7v_A-4v_B = 40\end{aligned}`],
        ['B düğümüne KAY uygulanır. Akım kaynağının oku B\'den dışarı yöneldiği için $+1$ yazılır.', r`\frac{v_B-v_A}{2}+\frac{v_B}{4}+1 = 0`],
        ['Her terim 4 ile çarpılır.', r`\begin{aligned}&2v_B-2v_A+v_B+4 = 0\\[5pt]&\Rightarrow\ -2v_A+3v_B = -4\end{aligned}`],
        ['Denklem sistemi Cramer kuralıyla çözülür.', r`\begin{aligned}&v_A = \frac{40\times3-(-4)(-4)}{7\times3-(-4)(-2)} = \frac{104}{13} = 8\ \text{V},\\[5pt]&v_B = \frac{7(-4)-40(-2)}{13} = 4\ \text{V}\end{aligned}`],
        ['A\'dan B\'ye akan akım hesaplanır.', r`i = \frac{8-4}{2} = 2\ \text{A}`],
        ['Sağlama için A düğümünde KAY sayısal olarak denetlenir: kaynaktan 3 A gelir, 1 A $R_2$\'den aşağı akar, 2 A B\'ye gider.'],
      ] },
      { live: NODE2, alt: 'Aynı devre. Gerilimler renklerle, akımlar hareketli noktalarla gösterilmiştir.', cap: 'Aynı devrenin çözülmüş hâli. Bir telin rengi, ait olduğu düğümün gerilimini gösterir.' },
      { trap: 'A düğümünün denkleminde her zaman önce $v_A$ yazılır: $(v_A-v_B)/R$. B düğümünün denkleminde ise önce $v_B$ yazılır. En sık yapılan işaret hatası, bu ikisinin karıştırılmasıdır. Denetim için şu kural kullanılabilir: terimler toplandıktan sonra, bir düğümün kendi geriliminin katsayısı pozitif olmalıdır.' },
      { ask: { q: 'Gerilimi $v$ olan bir düğüm, 2 Ω üzerinden 12 V\'a ve 4 Ω üzerinden toprağa bağlıdır. Bir akım kaynağı da düğümün **içine** 3 A vermektedir. $v$ kaç volttur?', ans: 12, unit: 'V', why: '$\\frac{v-12}{2}+\\frac v4-3 = 0$ yazılır. Denklem 4 ile çarpılırsa $3v = 36$ elde edilir.' } },
    ] },
    /* 3 */
    { title: 'Gerilim kaynakları ve süper düğüm', body: [
      'İdeal gerilim kaynağının bir direnci olmadığından akımı Ohm yasasıyla bulunamaz. Bu durumda iki hâl söz konusudur.',
      '**1. durum: kaynağın bir ucu toprağa bağlıdır.** Bu durum çözümü kolaylaştırır. Diğer ucun gerilimi bilindiğinden bilinmeyen sayısı bir azalır. O düğüm için KAY yazılmaz.',
      '**2. durum: kaynak, gerilimi bilinmeyen iki düğüm arasındadır.** Bu durumda kaynağın akımı bilinmez ve her iki düğümün KAY denkleminde bu akım yer alır. Çözüm için iki düğümü ve kaynağı içine alan kapalı bir çizgi çizilir ve KAY bu bölgenin tamamı için yazılır. Bilinmeyen akım bölgenin içinde kaldığından denklemde yer almaz.',
      { derive: [
        [r`(\text{A'dan çıkan akımlar})+i_s = 0`, 'Yalnız A düğümü için KAY yazılır. $i_s$, kaynaktan A\'dan B\'ye doğru geçen bilinmeyen akımdır.'],
        [r`(\text{B'den çıkan akımlar})-i_s = 0`, 'Yalnız B düğümü için KAY yazılır. Aynı akım bu düğüme girer.'],
        [r`(\text{A'dan çıkan})+(\text{B'den çıkan}) = 0`, 'İki denklem toplanır. Bilinmeyen $i_s$ akımı yok olur. Elde edilen denklem, **süper düğüm** için yazılan KAY\'dır.'],
        [r`v_A-v_B = V_s`, 'İkinci denklem kaynağın geriliminden elde edilir. Burada A, kaynağın + ucudur.'],
      ], title: 'Süper düğüm yönteminin dayanağı' },
      { example: 'iki düğüm arasındaki gerilim kaynağı', text: '$v_A$ ve $v_B$ gerilimlerini bulunuz.', fig2: 'I1 I 0,5 0,0 4 flip\nW 0,0 4,0\nR1 R 4,0 4,5 6\nV1 V 4,0 10,0 6\nR3 R 4,-3 10,-3 2\nW 4,0 4,-3\nW 10,0 10,-3\nR2 R 10,0 10,5 3\nW 0,5 10,5\nN 4,0 A l show=""\nN 10,0 B r\nT 3.4,-0.7 A\nGND 4,5', alt: '4 amperlik kaynak A düğümüne akım verir. Artı ucu A\'da olan 6 voltluk kaynak A ile B arasına bağlıdır, 2 ohmluk direnç bu kaynağa paraleldir. A ile toprak arasında 6 ohm, B ile toprak arasında 3 ohm bulunur.', steps: [
        ['6 V\'luk kaynak, gerilimi bilinmeyen iki düğüm arasındadır. A ve B bir süper düğüm oluşturur.'],
        ['Kapalı çizgiyi kesen elemanlar akım kaynağı, $R_1$ ve $R_2$\'dir. $R_3$ direnci A ile B arasına bağlı olduğundan tamamen bölgenin **içindedir** ve denklemde yer almaz.', r`-4+\frac{v_A}{6}+\frac{v_B}{3} = 0`],
        ['İkinci denklem kaynaktan elde edilir. Kaynağın + ucu A\'dadır.', r`v_A = v_B+6`],
        ['Bu ifade yerine yazılır ve denklem 6 ile çarpılır.', r`\begin{aligned}&-24+(v_B+6)+2v_B = 0\\[5pt]&\Rightarrow\ v_B = 6\ \text{V}\end{aligned}`],
        ['Buradan', r`v_A = 12\ \text{V}`],
        ['Sağlama: $12/6+6/3 = 2+2 = 4$ A. Bu değer kaynağın verdiği akıma eşittir.'],
        ['Gerilim kaynağının akımı isteniyorsa düğümlerden birinde KAY yazılır. B düğümünde $R_2$\'den aşağı 2 A akar, $R_3$ üzerinden ise $6/2 = 3$ A gelir. Buna göre B\'den çıkan 1 A, kaynağın içinden A\'ya akar. Bu akım kaynağın + ucundan çıktığı için kaynak 6 W güç verir.'],
      ] },
      { trap: 'Süper düğüm için **iki** denklem gerekir: bölge için yazılan bir KAY denklemi ve kaynak gerilimini veren denklem. İkinci denklem sıklıkla unutulur. Ayrıca A veya B için tek başına KAY yazılmamalıdır.' },
      { ask: { q: '10 V\'luk bir kaynağın + ucu 2. düğüme, − ucu 1. düğüme bağlıdır. Süper düğümün ek denklemi hangisidir?', options: ['$v_1-v_2 = 10$', '$v_2-v_1 = 10$', '$v_1+v_2 = 10$'], answer: 1, why: '+ ucunun gerilimi, − ucunun geriliminden 10 V yüksektir.', wrong: ['+ işaretinin hangi uçta olduğuna dikkat ediniz.', , 'Gerilim kaynağı, iki düğüm geriliminin toplamını değil farkını belirler.'] } },
    ] },
    /* 4 */
    { title: 'Göz akımları ve süper göz', body: [
      '**Göz**, şemada içinde başka bir eleman bulunmayan çevredir. Her gözde, gözün kenarı boyunca dolaşan bir akım tanımlanır. Bu akımın yönü her zaman saat yönünde seçilir.',
      { fig: MESH2 + '\nT 2.5,2.5 "i_1 ↻"\nT 7.9,2.5 "i_2 ↻"', alt: 'İki gözlü devre. Sol gözde 22 voltluk kaynak ve 4 ohm, sağ gözde 3 ohm ve 3 voltluk kaynak vardır. Ortadaki 2 ohmluk direnç ortaktır. i1 ve i2 göz akımları saat yönündedir.', cap: 'Dış kenardaki bir elemandan tek bir göz akımı geçer. Ortak $R_3$ direncinden ise iki göz akımı zıt yönlerde geçer. Aşağı yöndeki net akım $i_1-i_2$ olur.' },
      'KAY\'ın kendiliğinden sağlanmasının nedeni şudur: bir düğüme giren göz akımı aynı düğümden çıkar. Akımların değeri ne olursa olsun hiçbir düğümde yük birikmez. Bu nedenle yalnızca KGY denklemlerinin yazılması yeterlidir.',
      { key: '**Yöntemin adımları**\n\n**1.** Her göz için saat yönünde bir göz akımı tanımlanır.\n\n**2.** Her göz saat yönünde dolaşılarak KGY yazılır. Ortak direnç üzerindeki gerilim düşümü $R\\,(\\text{gözün kendi akımı}-\\text{komşu gözün akımı})$ olur. Gerilim kaynağı için, dolaşma sırasında ilk karşılaşılan işaret yazılır.\n\n**3.** Denklemler çözülür. Ortak bir elemandan geçen akım, iki göz akımının farkıdır.' },
      { example: 'iki gözlü devre', text: 'Yukarıdaki devrede $i_1$ ve $i_2$ akımlarını ve $R_3$\'ten geçen akımı bulunuz.', steps: [
        ['1. göze KGY uygulanır. Sırasıyla 22 V\'luk kaynağın − ucu, $R_1$ ve ortak $R_3$ direnci ile karşılaşılır.', r`\begin{aligned}&-22+4i_1+2(i_1-i_2) = 0\\[5pt]&\Rightarrow\ 6i_1-2i_2 = 22\end{aligned}`],
        ['2. göze KGY uygulanır. $R_3$\'ten yukarı, sonra $R_2$\'den, ardından $V_2$\'den aşağı geçilir. Bu kaynakta önce + ucuyla karşılaşılır. $R_3$\'teki gerilim düşümünde bu kez $i_2$ önce yazılır.', r`\begin{aligned}&2(i_2-i_1)+3i_2+3 = 0\\[5pt]&\Rightarrow\ -2i_1+5i_2 = -3\end{aligned}`],
        ['Denklem sistemi çözülür.', r`\begin{aligned}&i_1 = \frac{22\times5-(-2)(-3)}{6\times5-(-2)(-2)} = \frac{104}{26} = 4\ \text{A},\\[5pt]&i_2 = \frac{6(-3)-22(-2)}{26} = 1\ \text{A}\end{aligned}`],
        ['$R_3$\'ten aşağı akan akım hesaplanır.', r`i_1-i_2 = 3\ \text{A}`],
        ['Sağlama dış çevrede yapılır: $22 = 4\\times4+3\\times1+3$. Eşitlik sağlanmaktadır.'],
      ] },
      { h: 'Akım kaynağı içeren gözler' },
      '**Dış kenardaki** bir akım kaynağı çözümü kolaylaştırır. Göz akımını doğrudan belirlediği için o gözde KGY yazmaya gerek kalmaz.',
      '**İki göz arasındaki** bir akım kaynağının gerilimi bilinmediğinden bu gözler için KGY ayrı ayrı yazılamaz. Çözüm, süper düğüm yöntemine benzer. KGY, iki gözün birlikte oluşturduğu dış çevre boyunca yazılır. Böylece akım kaynağından geçilmez. Bu çevreye **süper göz** denir. İkinci denklem kaynağın akımından elde edilir.',
      { example: 'süper göz', text: 'İki göz akımını ve akım kaynağının uçları arasındaki gerilimi bulunuz.', fig2: 'V1 V 0,0 0,5 24 flip\nR1 R 0,0 5,0 2\nI1 I 5,5 5,0 3 v="v" vrev\nR2 R 5,0 10,0 3\nR3 R 10,0 10,5 1\nW 0,5 10,5\nT 2.2,2.5 "i_1 ↻"\nT 8.3,2.5 "i_2 ↻"', alt: 'Sol gözde 24 voltluk kaynak ve 2 ohm, sağ gözde 3 ohm ve 1 ohm, ortak kolda ise oku yukarı yönlü 3 amperlik akım kaynağı bulunan devre', steps: [
        ['3 A\'lik kaynağın oku ortak kolda yukarı yönlüdür. Bu kolda $i_2$ göz akımı yukarı, $i_1$ göz akımı aşağı akar.', r`i_2-i_1 = 3`],
        ['Dış çevreye KGY uygulanır: kaynak, $R_1$, $R_2$, $R_3$.', r`-24+2i_1+3i_2+i_2 = 0`],
        ['$i_2 = i_1+3$ ifadesi yerine yazılır.', r`\begin{aligned}&2i_1+4(i_1+3) = 24\\[5pt]&\Rightarrow\ i_1 = 2\ \text{A},\quad i_2 = 5\ \text{A}\end{aligned}`],
        ['Akım kaynağının gerilimi, gözlerden birine KGY uygulanarak bulunur. Sol gözden:', r`v = 24-2\times2 = 20\ \text{V}`],
        ['Sağ göz de aynı sonucu verir: $(3+1)\\times5 = 20$ V.'],
      ] },
      { trap: 'Göz akımları yöntemi yalnızca **düzlemsel** devrelerde, yani telleri kesişmeden çizilebilen devrelerde uygulanır. Devre böyle çizilemiyorsa her devrede geçerli olan düğüm gerilimleri yöntemi kullanılmalıdır.' },
      { ask: { q: 'Saat yönündeki iki göz akımı $i_1 = 5$ A (solda) ve $i_2 = 2$ A (sağda) olarak veriliyor. Ortak kolda **yukarı** yönde akan akım kaç amperdir?', ans: -3, unit: 'A', why: 'Ortak kolda yukarı yön, $i_2$\'nin yönüdür: $i_2-i_1 = -3$ A. Dolayısıyla 3 A\'lik akım aşağı yönde akar.' } },
    ] },
    /* 5 */
    { title: 'Denklemlerin şemadan yazılması ve yöntem seçimi', body: [
      'İki düğümlü örnekte terimleri toplanmış denklemler belirli bir düzene sahiptir. Bu düzen bilindiğinde denklemler devre şemasından doğrudan yazılabilir.',
      { derive: [
        [r`\left(\tfrac14+\tfrac18+\tfrac12\right)v_A-\tfrac12v_B = \tfrac{20}{4}`, 'A düğümü için KAY, terimler toplanmış olarak yazılır. $v_A$\'nın katsayısı, A\'ya bağlı bütün iletkenliklerin toplamıdır.'],
        [r`-\tfrac12v_A+\left(\tfrac12+\tfrac14\right)v_B = -1`, 'B düğümü için KAY yazılır. Diğer gerilimin katsayısı, iki düğüm **arasındaki** iletkenliğin negatifidir.'],
        [r`\begin{bmatrix}G_{AA}&-G_{AB}\\-G_{AB}&G_{BB}\end{bmatrix}\begin{bmatrix}v_A\\v_B\end{bmatrix} = \begin{bmatrix}I_A\\I_B\end{bmatrix}`, 'Aynı iki denklem tablo biçiminde yazılır. Birinci satır A\'nın, ikinci satır B\'nin denklemidir.'],
      ], title: 'Düğüm denklemlerinin düzeni' },
      '- **Köşegende:** o düğüme bağlı iletkenliklerin toplamı bulunur. Bu değer her zaman pozitiftir.\n- **Köşegen dışında:** iki düğüm arasına bağlı iletkenliğin negatifi bulunur. Düğümler arasında doğrudan bağlantı yoksa değer sıfırdır.\n- **Sağ tarafta:** kaynakların düğümün **içine** verdiği akım bulunur. $R$ direncine seri bağlı, bilinen bir $V$ gerilimi düğüme $V/R$ akımı verir.',
      'Göz denklemlerinde de aynı düzen geçerlidir. Burada iletkenliklerin yerini dirençler alır:',
      '- **Köşegende:** o göz üzerindeki dirençlerin toplamı bulunur.\n- **Köşegen dışında:** diğer gözle ortak olan direncin negatifi bulunur.\n- **Sağ tarafta:** o gözde **saat yönünde** akım veren kaynakların gerilimi bulunur. Ters yönde akım veren kaynaklar negatif alınır.',
      'Göz akımları örneğinde köşegende $4+2 = 6$ ve $2+3 = 5$, köşegen dışında $-2$, sağ tarafta 22 ve $-3$ bulunur. Bunlar, daha önce elde edilen denklemlerle aynıdır.',
      { trap: 'Bu kısa kurallar yalnızca dirençlerden ve **bağımsız** kaynaklardan oluşan devrelerde, bütün göz akımları saat yönünde seçildiğinde ve süper düğüm bulunmadığında geçerlidir. Bağımlı kaynak içeren devrelerde KAY veya KGY denklemleri açık biçimde yazılmalıdır.' },
      { h: 'Yöntem seçimi' },
      { table: [['Devrenin özelliği', 'Uygun yöntem', 'Gerekçe'], ['bütün kolların birleştiği tek bir düğüm', 'düğüm gerilimi veya Millman', 'tek bilinmeyen'], ['çok sayıda paralel eleman, akım kaynakları', 'düğüm gerilimleri', 'düğüm sayısı az, kaynaklar sağ tarafta yer alır'], ['çok sayıda seri eleman, gerilim kaynakları', 'göz akımları', 'göz sayısı az, kaynaklar sağ tarafta yer alır'], ['gerilim isteniyor', 'düğüm gerilimleri', 'bilinmeyen, istenen büyüklüğün kendisidir'], ['akım isteniyor', 'göz akımları', 'bilinmeyen, istenen büyüklüğün kendisidir'], ['iki veya üç kaynak, kolay hesaplanan dirençler', 'süperpozisyon', 'denklem sistemi çözülmez'], ['teller kesişmeden çizilemeyen devre', 'düğüm gerilimleri', 'bu devrelerde göz tanımlanamaz']] },
      { ask: { q: 'Bir devrede üç göz vardır. 2. gözde 4 Ω, 8 Ω ve 6 Ω bulunmaktadır. 6 Ω\'luk direnç 1. gözle ortaktır, 3. gözle ortak eleman yoktur. Bu gözün $(i_1,i_2,i_3)$ için katsayı satırı hangisidir?', options: ['$(6,\\ 18,\\ 0)$', '$(-6,\\ 18,\\ 0)$', '$(-6,\\ 12,\\ 0)$'], answer: 1, why: 'Köşegende dirençlerin tamamının toplamı bulunur: $4+8+6 = 18$. Ortak direnç eksi işaretiyle yazılır.', wrong: ['Komşu gözün akımı ortak dirençten ters yönde geçer, bu nedenle katsayısı negatiftir.', , 'Ortak 6 Ω\'luk direnç de bu gözün direnç toplamına katılır.'] } },
    ] },
    /* 6 */
    { title: 'Doğrusallık ve süperpozisyon', body: [
      'Dirençler $v=Ri$ bağıntısına uyar: akım iki katına çıkarsa gerilim de iki katına çıkar. KAY ve KGY ise yalnızca toplama işlemi içerir. Bu tür elemanlardan oluşan devrelere **doğrusal** devre denir. Doğrusallığın önemli bir sonucu vardır. Bunu görmek için iki kaynaklı ve gerilimi bilinmeyen tek düğümlü bir devre ele alınsın.',
      { fig: 'V1 V 0,0 0,5 V_s flip name=""\nR1 R 0,0 5,0\nR2 R 5,0 5,5 v="v" flip\nI1 I 9,5 9,0 I_s name=""\nW 5,0 9,0\nW 0,5 9,5\nGND 0,5', alt: 'Vs gerilim kaynağı R1 üzerinden bir düğüme bağlıdır. R2 bu düğüm ile toprak arasındadır. Is akım kaynağı düğüme akım verir.' },
      { derive: [
        [r`\frac{v-V_s}{R_1}+\frac{v}{R_2}-I_s = 0`, 'Düğüme KAY uygulanır.'],
        [r`v\left(\frac1{R_1}+\frac1{R_2}\right) = \frac{V_s}{R_1}+I_s`, 'Bilinmeyen sol tarafta, kaynaklar sağ tarafta toplanır. Parantez içindeki ifade yalnızca dirençlere bağlıdır.'],
        [r`v = \underbrace{\frac{R_2}{R_1+R_2}}_{a}V_s+\underbrace{\frac{R_1R_2}{R_1+R_2}}_{b}I_s`, 'İki taraf paranteze bölünür. Sonuç, (bir sayı) × $V_s$ + (bir sayı) × $I_s$ biçimindedir.'],
        [r`v = v\big|_{I_s=0}+v\big|_{V_s=0}`, '$I_s=0$ alınırsa yalnızca birinci terim, $V_s=0$ alınırsa yalnızca ikinci terim kalır. Toplam gerilim bu iki terimin toplamıdır.'],
      ], title: 'Süperpozisyon ilkesinin elde edilmesi' },
      'Bu sonuç her büyüklükteki devre için geçerlidir. Düğüm veya göz denklemlerinde kaynaklar yalnızca sağ tarafta yer alır. Bir gerilim takımı yalnız 1. kaynağın bulunduğu sağ tarafı, başka bir gerilim takımı da yalnız 2. kaynağın bulunduğu sağ tarafı sağlıyorsa, bu iki takımın toplamı her iki kaynağın birlikte bulunduğu denklemleri sağlar.',
      { key: '**Süperpozisyon.** Herhangi bir gerilim veya akım, bağımsız kaynakların her birinin tek başına oluşturduğu katkıların toplamıdır. Bir kaynağın katkısı bulunurken diğer bağımsız kaynaklar sıfırlanır: gerilim kaynağının yerine **kısa devre** (0 V), akım kaynağının yerine **açık devre** (0 A) konur.' },
      { video: 'superposition' },
      { example: 'kaynakların ayrı ayrı ele alınması', text: '$V_s=18$ V, $I_s=3$ A, $R_1=3$ Ω ve $R_2=6$ Ω olduğuna göre $v$ gerilimini bulunuz.', fig2: 'V1 V 0,0 0,5 18 flip\nR1 R 0,0 5,0 3\nR2 R 5,0 5,5 6 v="v" i="i" flip\nI1 I 9,5 9,0 3\nW 5,0 9,0\nW 0,5 9,5', alt: '18 voltluk kaynak 3 ohm üzerinden bir düğüme bağlıdır. Düğüm ile alt uç arasında 6 ohm bulunur. Sağdaki kaynak düğüme 3 amper verir.', steps: [
        ['Yalnız gerilim kaynağı etkindir. Akım kaynağının yerine açık devre konur. Geriye bir gerilim bölücü kalır.', r`v' = 18\times\frac{6}{3+6} = 12\ \text{V}`, 'V1 V 0,0 0,5 18 flip\nR1 R 0,0 5,0 3\nR2 R 5,0 5,5 6 v="v\'" flip\nI1 OPEN 9,0 9,5 name=""\nW 5,0 9,0\nW 0,5 9,5', 'Akım kaynağının yerine açık devre konmuş devre'],
        ['Yalnız akım kaynağı etkindir. Gerilim kaynağının yerine kısa devre konur. Bu durumda $R_1$ ve $R_2$ paraleldir.', r`v'' = 3\times\frac{3\times6}{3+6} = 6\ \text{V}`, 'W 0,0 0,5\nR1 R 0,0 5,0 3\nR2 R 5,0 5,5 6 v="v\'\'" flip\nI1 I 9,5 9,0 3\nW 5,0 9,0\nW 0,5 9,5', 'Gerilim kaynağının yerine kısa devre konmuş devre'],
        ['Her iki devrede + ve − işaretleri aynı uçlarda tutularak katkılar toplanır.', r`\begin{aligned}&v = 12+6 = 18\ \text{V},\\[5pt]&i = \frac{18}{6} = 3\ \text{A}\end{aligned}`],
      ] },
      { h: 'Güçlerin toplanamaması' },
      'Bu örnekte $R_2$\'den geçen akıma birinci kaynağın katkısı $i\' = 2$ A, ikinci kaynağın katkısı $i\'\' = 1$ A\'dir. Akımların tek başına oluşturduğu güçler $2^2\\times6 = 24$ W ve $1^2\\times6 = 6$ W, toplamları 30 W\'tır. Gerçek güç ise $3^2\\times6 = 54$ W\'tır.',
      { derive: [
        [r`p = (i'+i'')^2R`, 'Güç, **toplam** akımın karesiyle hesaplanır.'],
        [r`p = i'^2R+i''^2R+2i'i''R`, 'Kare açılır. Son terim, kaynakların hiçbirine tek başına ait değildir. Bu örnekte değeri $2\\times2\\times1\\times6 = 24$ W\'tır ve aradaki farka tam olarak eşittir.'],
      ] },
      { explore: { title: 'İki kaynakla beslenen direnç', text: 'Kaynakların değerlerini değiştiriniz ve her birinin katkısını inceleyiniz. Akım kaynağı düğümden akım da çekebilir.',
        params: [{ k: 'V', label: 'Gerilim kaynağı', min: 0, max: 30, step: 3, val: 18, unit: 'V' }, { k: 'I', label: 'Akım kaynağı', min: -4, max: 6, step: 1, val: 3, unit: 'A' }],
        circuit: p => `V1 V 0,0 0,5 ${p.V} flip
R1 R 0,0 5,0 3
R2 R 5,0 5,5 6
I1 I 9,5 9,0 ${p.I}
W 5,0 9,0
W 0,5 9,5
N 5,0 v t show=""
GND 0,5`, novolts: true, alt: '6 ohmluk bir direnci besleyen iki kaynak',
        read: (p, s) => { const a = s.only('V1').dc().i('R2'), b = s.only('I1').dc().i('R2'), t = s.dc().i('R2'); return [['Yalnız gerilim kaynağının oluşturduğu akım', a, 'A'], ['Yalnız akım kaynağının oluşturduğu akım', b, 'A'], ['$R_2$\'den geçen toplam akım', t, 'A'], ['Ayrı ayrı hesaplanan iki gücün toplamı', 6 * (a * a + b * b), 'W'], ['$R_2$\'deki gerçek güç', 6 * t * t, 'W']]; },
        note: p => p.I * p.V === 0 ? 'Yalnızca bir kaynak etkindir, bu nedenle toplanacak ikinci bir katkı yoktur.' : p.I < 0 ? 'Katkılar zıt işaretlidir. Gerçek güç, ayrı ayrı hesaplanan güçlerin toplamından küçüktür.' : 'Katkılar aynı işaretlidir. Gerçek güç, ayrı ayrı hesaplanan güçlerin toplamından büyüktür.' } },
      { h: 'Ölçekleme: doğrusallığın bir başka uygulaması' },
      'Devrede **tek** bir kaynak varsa bütün akım ve gerilimler bu kaynakla orantılıdır. Bu nedenle uzun bir merdiven devrede en uçtaki akım için bir değer, örneğin 1 A, varsayılır. Kaynağa doğru geri gidilerek bu akım için gereken kaynak gerilimi bulunur ve sonuç gerçek kaynak gerilimine göre ölçeklenir. Denklem sistemi çözmeye gerek kalmaz.',
      { trap: 'Bir gerilim kaynağını sıfırlamak, yerine açık devre değil **kısa devre** koymak demektir. Açık devrede $i=0$ olur. Bu ise sıfırlanmış bir akım kaynağına karşılık gelir.' },
      { ask: { q: 'Bütün kaynaklar etkinken bir koldan 5 A geçmektedir. Yalnız 1. kaynak etkinken aynı koldan 7 A geçmektedir. Devredeki diğer tek kaynak 2. kaynaktır. 2. kaynağın katkısı kaç amperdir?', ans: -2, unit: 'A', why: '$5 = 7+i' + r`''` + '$ yazılır. Buradan $-2$ A bulunur.' } },
    ] },
    /* 7 */
    { title: 'Kaynak dönüşümü', body: [
      'Dirence seri bağlı bir gerilim kaynağı ile dirence paralel bağlı bir akım kaynağı birbirinden farklı görünür. Buna karşın bu iki devre, uçlarından bakıldığında tamamen eşdeğer olabilir. Bunu incelemek için her birinin uçlarından bir $i$ akımı çekilir ve uçlar arasındaki $v$ gerilimi hesaplanır.',
      { fig: 'V1 V 0,0 0,4 V_s flip name=""\nR1 R 0,0 4,0 name="" show="R_s"\nP 4,0 a r\nW 0,4 4,4\nP 4,4 b r\nT 6.3,2 "eşdeğer"\nI1 I 9.5,4 9.5,0 I_s flip name=""\nR2 R 12,0 12,4 name="" show="R_p"\nW 9.5,0 14.5,0\nW 9.5,4 14.5,4\nP 14.5,0 a r\nP 14.5,4 b r', alt: 'Solda, a ve b uçları arasında Rs direncine seri bağlı Vs gerilim kaynağı; sağda, a ve b uçları arasında Rp direncine paralel bağlı, oku yukarı yönlü Is akım kaynağı.' },
      { derive: [
        [r`v = V_s-R_s\,i`, 'Soldaki devrede çekilen akım $R_s$\'den geçer. KGY\'ye göre uç gerilimi, bu direnç üzerindeki gerilim düşümü kadar azalır.'],
        [r`v = R_p(I_s-i) = R_pI_s-R_p\,i`, 'Sağdaki devrede KAY\'a göre kaynak akımının $i$ kadarı uçlardan dışarı çıkar, $I_s-i$ kadarı $R_p$\'den aşağı akar.'],
        [r`R_p = R_s`, 'Her iki bağıntı da $i$\'ye göre bir doğrudur. **Her** $i$ değeri için aynı sonucu vermeleri için eğimleri eşit olmalıdır.'],
        [r`V_s = R_s\,I_s`, 'Ayrıca $i=0$\'daki değerleri de eşit olmalıdır.'],
      ], title: 'Eşdeğerlik koşulu' },
      { key: '**Kaynak dönüşümü.** $R$\'ye seri $V_s$ ⇔ **aynı** $R$\'ye paralel $I_s = V_s/R$. Akım kaynağının oku, gerilim kaynağının + ucunun bulunduğu uca yönelir.' },
      'Bu dönüşümle bir devre denklem sistemi kurulmadan sadeleştirilebilir. Seri bağlı gerilim kaynakları toplanır, paralel bağlı akım kaynakları toplanır. Tek bir çevre kalana kadar iki biçim arasında dönüşüm yapılır.',
      { example: 'bir devrenin adım adım sadeleştirilmesi', text: '1 Ω\'luk dirençten geçen $i$ akımını bulunuz.', fig2: 'V1 V 0,0 0,4 12 flip\nR1 R 0,0 4,0 4\nR2 R 4,0 4,4 4\nR3 R 4,0 9,0 3\nR4 R 9,0 9,4 1 i="i"\nW 0,4 9,4', alt: '12 voltluk kaynak, seri 4 ohm, paralel 4 ohm, seri 3 ohm ve ardından 1 ohmluk yük', steps: [
        ['12 V\'luk kaynak ve 4 Ω\'luk seri direnç akım kaynağına dönüştürülür: oku yukarı yönlü $12/4 = 3$ A\'lik kaynak ve ona paralel 4 Ω.', '', 'I1 I 0,4 0,0 3 flip\nR1 R 3,0 3,4 4\nR2 R 6,0 6,4 4\nR3 R 6,0 11,0 3\nR4 R 11,0 11,4 1 i="i"\nW 0,0 6,0\nW 0,4 11,4', '3 amperlik kaynak, paralel iki 4 ohmluk direnç, ardından seri 3 ohm ve 1 ohm'],
        ['İki 4 Ω\'luk direnç artık paraleldir ve eşdeğerleri 2 Ω\'dur. 3 A\'lik kaynak ve 2 Ω yeniden gerilim kaynağına dönüştürülür: 2 Ω\'a seri $3\\times2 = 6$ V.', '', 'V1 V 0,0 0,4 6 flip\nRa R 0,0 4,0 2 name=""\nR3 R 4,0 9,0 3\nR4 R 9,0 9,4 1 i="i"\nW 0,4 9,4', '6 voltluk kaynak ile 2, 3 ve 1 ohmluk dirençlerden oluşan tek çevreli devre'],
        ['Geriye tek bir çevre kalır.', r`i = \frac{6}{2+3+1} = 1\ \text{A}`],
      ] },
      { explore: { title: 'Eşdeğer devrelerde kaynakların verdiği güç', text: 'İki devre de eşit yükleri beslemektedir. Yük akımlarını ve iki ideal kaynağın verdiği güçleri karşılaştırınız.',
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
GND 8,4`, novolts: true, alt: 'Yan yana iki devre: solda seri dirençli gerilim kaynağı ve yük, sağda paralel dirençli akım kaynağı ve yük',
        read: (p, s) => { const d = s.dc(); return [['Yük akımı, sol', d.i('L1'), 'A'], ['Yük akımı, sağ', d.i('L2'), 'A'], ['$V_s$\'nin verdiği güç', -d.p('V1'), 'W'], ['$I_s$\'nin verdiği güç', -d.p('I1'), 'W']]; },
        note: () => 'Yük akımları aynıdır. Ancak iki kaynağın devre içinde verdiği güçler farklıdır. Bu nedenle başlangıçtaki kaynağın veya direncinin gücü dönüştürülmüş devreden hesaplanmamalıdır.' } },
      { trap: 'Seri direnci olmayan ideal bir gerilim kaynağı ile paralel direnci olmayan ideal bir akım kaynağı dönüştürülemez. Ayrıca bir kol dönüştürüldüğünde o kolun başlangıçtaki akımı yeni devrede görülmez. Bu nedenle akımı veya gerilimi istenen kol dönüştürülmemelidir.' },
      { ask: { q: '5 mA\'lik bir akım kaynağı 2 kΩ\'luk dirence paralel bağlıdır. Eşdeğer seri kaynağın gerilimi kaç volttur?', ans: 10, unit: 'V', why: '$5\\text{ mA}\\times2\\text{ k}\\Omega = 10$ V bulunur. Bu kaynak aynı 2 kΩ\'luk dirence seri bağlıdır.' } },
    ] },
    /* 8 */
    { title: 'Millman teoremi', body: [
      'Birçok devrede bütün kollar yalnızca iki düğüm arasında bulunur ve her kol, dirence seri bağlı bir kaynaktan oluşur. Bu tür devreler tek bir KAY denklemiyle çözülür.',
      { fig: 'R1 R 0,0 0,4 flip\nV1 V 0,4 0,8 V_1 flip name=""\nR2 R 4,0 4,4 flip\nV2 V 4,4 4,8 V_2 flip name=""\nR3 R 8,0 8,4 flip\nV3 V 8,4 8,8 V_3 flip name=""\nW 0,0 10,0\nW 0,8 10,8\nP 10,0 A r\nGND 4,8', alt: 'A düğümü ile toprak arasında üç paralel kol. Her kolda bir direnç ile artı ucu A\'ya yönelik bir gerilim kaynağı seri bağlıdır.' },
      { derive: [
        [r`\frac{v_A-V_1}{R_1}+\frac{v_A-V_2}{R_2}+\frac{v_A-V_3}{R_3} = 0`, 'A düğümüne KAY uygulanır. Her direncin diğer ucu, kendi kaynağının bilinen gerilimindedir.'],
        [r`v_A\left(\frac1{R_1}+\frac1{R_2}+\frac1{R_3}\right) = \frac{V_1}{R_1}+\frac{V_2}{R_2}+\frac{V_3}{R_3}`, '$v_A$\'lı terimler sol tarafta toplanır.'],
        [r`v_A = \frac{\dfrac{V_1}{R_1}+\dfrac{V_2}{R_2}+\dfrac{V_3}{R_3}}{\dfrac1{R_1}+\dfrac1{R_2}+\dfrac1{R_3}}`, 'İki taraf bölünür. Elde edilen sonuç **Millman teoremidir** ve kol sayısı ne olursa olsun geçerlidir.'],
      ], title: 'Tek KAY denklemiyle çözüm' },
      'Buna göre düğüm gerilimi, kaynak gerilimlerinin bir **ortalamasıdır** ve her kaynağın ağırlığı, kolunun iletkenliği kadardır. Direnci küçük olan kol, düğüm gerilimini kendi kaynağının gerilimine daha çok yaklaştırır. Bu nedenle dirençler pozitif olduğunda $v_A$ her zaman en düşük ve en yüksek kol gerilimleri arasında kalır.',
      '- Yalnızca direnç bulunan kolda $V=0$\'dır. Bu kol paya katkı yapmaz, ancak $1/R$ değeri paydada **hesaba katılır**.\n- − ucu A\'ya bağlı olan kaynağın gerilimi negatif alınır.\n- A\'ya $I$ akımı veren bir akım kaynağı paya $+I$ ekler, paydaya katkı yapmaz.',
      { example: 'üç kollu devre', text: '$v_A$ gerilimini bulunuz.', fig2: 'R1 R 0,0 0,4 4 flip\nV1 V 0,4 0,8 12 flip\nR2 R 5,0 5,4 6 flip\nV2 V 5,8 5,4 6\nR3 R 10,0 10,8 12 flip\nW 0,0 10,0\nW 0,8 10,8\nN 5,0 A\nGND 5,8', alt: '1. kol: 4 ohm ve artı ucu A\'ya yönelik 12 volt. 2. kol: 6 ohm ve eksi ucu A\'ya yönelik 6 volt. 3. kol: 12 ohm.', steps: [
        ['1. kolda kaynağın + ucu A\'ya yöneliktir: +12 V. 2. kolda − ucu A\'ya yönelik olduğundan gerilim −6 V alınır. 3. kolda kaynak yoktur.', r`\text{pay} = \frac{12}{4}+\frac{-6}{6}+\frac{0}{12} = 3-1+0 = 2\ \text{A}`],
        ['Üç iletkenlik toplanır.', r`\text{payda} = \frac14+\frac16+\frac1{12} = \frac{3+2+1}{12} = \frac12\ \text{S}`],
        ['Pay, paydaya bölünür.', r`v_A = \frac{2}{1/2} = 4\ \text{V}`],
        ['Sağlama KAY ile yapılır. 1. koldan gelen akım $(12-4)/4 = 2$ A\'dir. 2. kola giden akım $(4+6)/6 = 1.67$ A, 3. kola giden akım $4/12 = 0.33$ A\'dir. Giren ve çıkan akımlar eşittir.'],
      ] },
      { explore: { title: 'Ağırlıklı ortalama', text: 'Üç gerilim kaynağı, dirençler üzerinden aynı düğüme bağlıdır. Dirençlerden birini küçültünüz ve düğüm geriliminin hangi kaynağın gerilimine yaklaştığını inceleyiniz.',
        params: [{ k: 'a', label: '$R_1$ (12 V kolu)', min: 1, max: 20, step: 1, val: 4, unit: 'Ω' }, { k: 'b', label: '$R_2$ (6 V kolu)', min: 1, max: 20, step: 1, val: 4, unit: 'Ω' }, { k: 'c', label: '$R_3$ (0 V kolu)', min: 1, max: 20, step: 1, val: 4, unit: 'Ω' }],
        circuit: p => `R1 R 0,0 0,4 ${p.a} flip
V1 V 0,4 0,8 12 flip
R2 R 4,0 4,4 ${p.b} flip
V2 V 4,4 4,8 6 flip
R3 R 8,0 8,8 ${p.c} flip
W 0,0 8,0
W 0,8 8,8
N 4,0 A
GND 4,8`, alt: 'A düğümünde birleşen üç kol',
        read: (p, s) => [['$v_A$', s.dc().v('A'), 'V'], ['Pay: $V/R$ toplamı', 12 / p.a + 6 / p.b, 'A'], ['Payda: $1/R$ toplamı', (1 / p.a + 1 / p.b + 1 / p.c).toFixed(3) + ' S']],
        note: p => { const g = [1 / p.a, 1 / p.b, 1 / p.c], m = Math.max(...g), n = g.filter(x => x === m).length; return n > 1 ? 'Kolların hiçbiri baskın değildir. Sonuç dengeli bir ortalamadır.' : `En küçük direnç ${[12, 6, 0][g.indexOf(m)]} V'luk koldadır, bu nedenle ağırlığı en büyük olan kol budur.`; } } },
      { trap: 'Akım kaynağına **seri** bağlı bir direnç formülde yer almaz. Direncin değeri ne olursa olsun o kolun akımı $I$\'dır. Bu direncin $1/R$ değeri paydaya eklenmemelidir.' },
      { ask: { q: 'A düğümü 2 Ω üzerinden 10 V\'a, 2 Ω üzerinden 4 V\'a ve 1 Ω üzerinden toprağa bağlıdır. $v_A$ kaç volttur?', ans: 3.5, unit: 'V', why: 'Pay: $5+2 = 7$ A. Payda: $\\frac12+\\frac12+1 = 2$ S.' } },
    ] },
    /* 9 */
    { title: 'Bağımlı kaynaklar', body: [
      'Buraya kadar ele alınan kaynakların değerleri sabittir. **Bağımlı kaynak** ise değerini devrenin başka bir yerindeki gerilimden veya akımdan alır. Bağımlı kaynaklar, küçük bir işaretin büyük bir işareti denetlediği yükselteç gibi elemanları modellemek için kullanılır. Sembolü eşkenar dörtgendir.',
      { fig: 'E1 E 0,0 0,4 1 show="μv_x"\nG1 G 5,4 5,0 1 show="gv_x"\nH1 H 10,0 10,4 1 show="ri_x"\nF1 F 15,4 15,0 1 show="βi_x"\nT 0.6,5.2 VCVS\nT 5.6,5.2 VCCS\nT 10.6,5.2 CCVS\nT 15.6,5.2 CCCS', alt: 'Eşkenar dörtgen biçiminde dört bağımlı kaynak sembolü: artı ve eksi işaretli iki gerilim kaynağından biri gerilimle, diğeri akımla kontrol edilir; oklu iki akım kaynağından biri gerilimle, diğeri akımla kontrol edilir' },
      { table: [['Ad', 'Çıkış', 'Kontrol eden büyüklük', 'Sabitin birimi'], ['VCVS', 'gerilim $\\mu v_x$', 'gerilim', 'yok'], ['VCCS', 'akım $g v_x$', 'gerilim', 'A/V = S'], ['CCVS', 'gerilim $r i_x$', 'akım', 'V/A = Ω'], ['CCCS', 'akım $\\beta i_x$', 'akım', 'yok']] },
      'Kısaltmalar İngilizce adlardan gelir. İlk iki harf kontrol eden büyüklüğü (VC gerilim, CC akım), son iki harf kaynağın türünü (VS gerilim kaynağı, CS akım kaynağı) belirtir. Eşkenar dörtgenin içindeki artı ve eksi işaretleri çıkışın gerilim, ok ise çıkışın akım olduğunu gösterir.',
      { key: '**Bağımlı kaynaklı devrelerin çözümü.** Denklemler yazılırken bağımlı kaynak, bağımsız bir kaynak gibi ele alınır. Ardından kontrol eden büyüklüğü bilinmeyenler cinsinden veren **bir denklem daha** eklenir ve denklem sistemi çözülür.' },
      { example: 'akım kontrollü akım kaynağı', text: 'Bağımlı kaynak A düğümüne $2i_x$ akımı vermektedir. $i_x$, $R_1$\'den geçen akımdır. $i_x$ akımını ve $v_A$ gerilimini bulunuz.', fig2: 'V1 V 0,0 0,5 12 flip\nR1 R 0,0 5,0 3 i="i_x"\nR2 R 5,0 5,5 1\nF1 F 10,5 10,0 2 sense=R1 show="2i_x"\nW 5,0 10,0\nW 0,5 10,5\nN 5,0 A\nGND 5,5', alt: '12 voltluk kaynak 3 ohm üzerinden A düğümüne bağlıdır. A ile toprak arasında 1 ohm bulunur. Akımı ix\'in iki katı olan bağımlı akım kaynağı A\'ya akım verir.', steps: [
        ['A düğümüne, bağımsız akım kaynaklarında olduğu gibi KAY uygulanır. Giren akımlar $i_x$ ve $2i_x$, çıkan akım $v_A/1$\'dir.', r`i_x+2i_x = \frac{v_A}{1}`],
        ['Ek denklem yazılır: $i_x$, düğüm gerilimi cinsinden ifade edilir.', r`i_x = \frac{12-v_A}{3}`],
        ['İkinci denklem birincide yerine yazılır.', r`\begin{aligned}&3\cdot\frac{12-v_A}{3} = v_A\\[5pt]&\Rightarrow\ 12-v_A = v_A\end{aligned}`],
        ['Denklem sistemi çözülür.', r`v_A = 6\ \text{V},\qquad i_x = \frac{12-6}{3} = 2\ \text{A}`],
        ['Sağlama KAY ile yapılır: A düğümüne $2+4 = 6$ A girer, düğümden $6/1 = 6$ A çıkar.'],
      ] },
      { explore: { title: 'Kazancın devreye etkisi', text: 'Aynı devrede $\\beta$ kazancı ayarlanabilmektedir. Bağımlı kaynağın, 12 V\'luk kaynağın verdiği akımı nasıl değiştirdiğini inceleyiniz.',
        params: [{ k: 'b', label: 'Kazanç $\\beta$', min: -1, max: 9, step: 0.5, val: 2, unit: '' }],
        circuit: p => `V1 V 0,0 0,5 12 flip
R1 R 0,0 5,0 3 i="i_x"
R2 R 5,0 5,5 1
F1 F 10,5 10,0 ${p.b} sense=R1 show="${p.b}i_x"
W 5,0 10,0
W 0,5 10,5
N 5,0 A
GND 5,5`, alt: 'Akım kontrollü akım kaynağı bulunan devre',
        read: (p, s) => { const d = s.dc(); return [['$i_x$', d.i('R1'), 'A'], ['$v_A$', d.v('A'), 'V'], ['12 V\'luk kaynağın uçlarından görülen direnç', 12 / d.i('R1'), 'Ω'], ['Bağımlı kaynağın verdiği güç', -d.p('F1'), 'W']]; },
        note: p => p.b === 0 ? 'Kazanç sıfır olduğunda devre, 3 Ω ve 1 Ω\'dan oluşan basit bir seri devredir.' : p.b === -1 ? 'β = −1 olduğunda bağımlı kaynak $i_x$ akımının tamamını çeker. 1 Ω\'luk dirençten akım geçmez ve $v_A = 0$ olur.' : p.b > 0 ? `1 Ω'luk dirençten $i_x$'in ${1 + p.b} katı akım geçer. Bu nedenle kaynağın uçlarından bakıldığında bu direnç ${1 + p.b} kat büyük görünür.` : 'Kazanç negatif olduğunda bağımlı kaynak A düğümünden akım çeker.' } },
      { h: 'Süperpozisyonda bağımlı kaynaklar sıfırlanmaz' },
      'Süperpozisyon uygulanırken bağımsız kaynaklar sırayla ele alınır. Bağımlı kaynaklar ise **her adımda** devrede kalır. Bunun nedeni aşağıda açıklanmaktadır.',
      { derive: [
        [r`v = Ri`, 'Direnç, devredeki bir gerilim ile bir akım arasındaki bağıntıyı belirler.'],
        [r`v_{\text{çıkış}} = r\,i_x`, 'Bağımlı kaynak da aynı türden bir bağıntı belirler. Bu bağıntı, bağımsız kaynakların değerleri ne olursa olsun geçerlidir.'],
        [r`G_{11}v_1+G_{12}v_2+g\,v_x = I`, 'Bağımlı kaynağın denklemlerdeki terimi bir bilinmeyen içerir. Bu nedenle dirençlerle birlikte **sol tarafta** yer alır. Süperpozisyonda yalnızca bağımsız kaynakların bulunduğu sağ taraf parçalara ayrılır.'],
      ] },
      'Kısmi devrelerden birinde kontrol eden büyüklük sıfır olursa bağımlı kaynağın değeri de kendiliğinden sıfır olur. Bu, çözümün bir sonucudur. Bağımlı kaynak önceden sıfır kabul edilemez.',
      { example: 'bağımlı kaynaklı devrede süperpozisyon', text: 'Devreye, A düğümüne akım veren 3 A\'lik bağımsız bir kaynak ekleniyor. $i_x$ akımını süperpozisyonla bulunuz.', fig2: 'V1 V 0,0 0,5 12 flip\nR1 R 0,0 5,0 3 i="i_x"\nR2 R 5,0 5,5 1\nF1 F 9,5 9,0 2 sense=R1 show="2i_x"\nI1 I 13,5 13,0 3\nW 5,0 13,0\nW 0,5 13,5\nN 5,0 A\nGND 5,5', alt: 'Önceki devreye A düğümüne akım veren 3 amperlik bir kaynak eklenmiştir', steps: [
        ['Yalnız 12 V\'luk kaynak etkindir. Bu devre önceki örnekte çözülmüştür.', r`i_x' = 2\ \text{A}`],
        ['Yalnız 3 A\'lik kaynak etkindir. 12 V\'luk kaynağın yerine kısa devre konur. Bağımlı kaynak devrede **kalır**. Bu durumda $R_1$\'in sol ucu 0 V\'tadır.', r`i_x'' = \frac{0-v_A}{3}`],
        ['A düğümüne KAY uygulanır.', r`\begin{aligned}&i_x''+2i_x''+3 = \frac{v_A}{1}\\[5pt]&\Rightarrow\ -v_A+3 = v_A\\[5pt]&\Rightarrow\ v_A = 1.5\ \text{V}\end{aligned}`],
        ['Buradan', r`i_x'' = -0.5\ \text{A}`],
        ['Katkılar toplanır.', r`i_x = 2-0.5 = 1.5\ \text{A}`],
        ['Sağlama devrenin tamamında yapılır: $v_A = 12-3\\times1.5 = 7.5$ V\'tur ve 1 Ω\'dan $3\\times1.5+3 = 7.5$ A geçer. Sonuçlar uyumludur. Bağımlı kaynak hatalı olarak sıfırlanırsa $3-0.75 = 2.25$ A bulunur.'],
      ] },
      { trap: 'Kaynak dönüşümü yapılırken veya dirençler birleştirilirken kontrol eden büyüklük kaybedilmemelidir. $i_x$, $R_1$\'den geçen akım ise $R_1$ çözümün sonuna kadar değiştirilmeden bırakılmalıdır.' },
      { ask: { q: 'Gerilimi $v$ olan bir düğüm 2 Ω üzerinden 10 V\'a bağlıdır. Bağımlı bir kaynak bu düğümden $0.5\\,v$ amper çekmektedir. Düğüme başka bir eleman bağlı değildir. $v$ kaç volttur?', ans: 5, unit: 'V', why: '$\\frac{v-10}{2}+0.5v = 0$ yazılır. Buradan $v = 5$ V elde edilir.' } },
    ] },
  ],
  recall: [
    ['Bir devrede kaç bağımsız KAY denklemi ve kaç bağımsız KGY denklemi vardır?', 'KAY\'dan $n-1$, KGY\'den $b-n+1$, toplam $b$ denklem vardır.'],
    ['Son düğüm için yazılan KAY denklemi neden yeni bilgi vermez?', 'Bu denklem, diğer denklemlerin toplamının negatifidir. Çünkü her kol akımı bir düğümden çıkıp başka bir düğüme girer.'],
    ['A düğümünden çıkıp $R$ üzerinden B düğümüne akan akım', '$(v_A-v_B)/R$'],
    ['Süper düğüm hangi durumda gerekir ve hangi iki denklemi verir?', 'Gerilimi bilinmeyen iki düğüm arasında bir gerilim kaynağı varsa gerekir. Denklemler, iki düğümü içine alan kapalı bölge için KAY ve kaynak gerilimini iki düğüm geriliminin farkı olarak veren bağıntıdır.'],
    ['Süper göz hangi durumda gerekir ve hangi iki denklemi verir?', 'İki göz arasında bir akım kaynağı varsa gerekir. Denklemler, iki gözün dış çevresi boyunca KGY ve kaynak akımını göz akımlarının farkı olarak veren bağıntıdır.'],
    ['1. gözün denkleminde, 1. ve 2. gözlerin ortak direncindeki gerilim düşümü', '$R(i_1-i_2)$'],
    ['Düğüm denklemlerinin şemadan yazılması: köşegen, köşegen dışı ve sağ taraf', 'Düğüme bağlı iletkenliklerin toplamı; düğümler arasındaki iletkenliğin negatifi; düğüme verilen kaynak akımı.'],
    ['Süperpozisyonda gerilim kaynağı nasıl sıfırlanır? Akım kaynağı nasıl sıfırlanır?', 'Gerilim kaynağının yerine kısa devre, akım kaynağının yerine açık devre konur.'],
    ['Süperpozisyonda güçler toplanabilir mi?', 'Hayır. Önce akımlar veya gerilimler toplanır, sonra güç hesaplanır. Toplamın karesi alındığında $2i^{\\prime}i^{\\prime\\prime}R$ çapraz terimi ortaya çıkar.'],
    ['Kaynak dönüşümü', '$R$\'ye seri bağlı $V_s$, $R$\'ye paralel bağlı $I_s=V_s/R$ kaynağına eşdeğerdir. Ok, + ucuna yönelir.'],
    ['Millman teoremi', '$v = \\dfrac{\\sum V_k/R_k}{\\sum 1/R_k}$. Akım kaynakları paya eklenir. Kaynak içermeyen kollar yalnızca paydada yer alır.'],
    ['Bağımlı kaynak bulunan devrelerde hangi ek adım gerekir?', 'Kontrol eden gerilimi veya akımı bilinmeyenler cinsinden veren bir denklem daha yazılır.'],
    ['Bağımlı kaynak süperpozisyonda neden sıfırlanmaz?', 'Bağımlı kaynak, direnç gibi bilinmeyenler arasında bir bağıntı belirler ve denklemlerin sol tarafında yer alır. Sağ tarafta yalnızca bağımsız kaynaklar bulunur.'],
    ['Telleri kesişmeden çizilemeyen bir devrede hangi yöntem uygulanır?', 'Düğüm gerilimleri yöntemi uygulanır. Göz kavramı yalnızca düzlemsel devrelerde tanımlıdır.'],
  ],
  formulas: [
    ['Düğüm yönteminde bilinmeyen sayısı', r`n-1-(\text{gerilim kaynakları})`, 'Her kaynak ya gerilimi bilinen bir düğüm ya da bir süper düğüm oluşturur.'],
    ['Göz yönteminde bilinmeyen sayısı', r`b-n+1-(\text{akım kaynakları})`, 'Yalnız düzlemsel devrelerde geçerlidir.'],
    ['A düğümünden çıkan akım', r`i_{A\to B}=\frac{v_A-v_B}{R}`, 'Önce düğümün kendi gerilimi yazılır.'],
    ['Süper düğüm', r`v_A-v_B=V_s`, 'Ayrıca A ve B için birlikte KAY yazılır.'],
    ['Süper göz', r`i_2-i_1=I_s`, 'Kaynağın oku $i_2$ yönündedir. Ayrıca iki gözün dış çevresi boyunca KGY yazılır.'],
    ['Süperpozisyon', r`v=v'+v''+\cdots`, 'Yalnız gerilimler ve akımlar için geçerlidir. Her adımda bir bağımsız kaynak ele alınır.'],
    ['Kaynak dönüşümü', r`V_s=R\,I_s`, '$R$ aynıdır, bir devrede seri, diğerinde paraleldir.'],
    ['Millman', r`v=\frac{\sum V_k/R_k+\sum I_j}{\sum 1/R_k}`, 'Bütün kollar aynı iki düğüm arasındadır.'],
    ['Cramer kuralı', r`x=\frac{pd-bq}{ad-bc}`, '$ax+by=p$ ve $cx+dy=q$ denklem sistemi için.'],
  ],
  problems: [
    { level: 1, title: 'Tek bilinmeyen düğümlü devre', text: 'A düğümünün gerilimini ve gerilim kaynağından A düğümüne akan $i_1$ akımını bulunuz.',
      fig: 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 2 i="i_1"\nR2 R 5,0 5,5 3\nI1 I 9,0 9,5 5\nW 5,0 9,0\nW 0,5 9,5\nN 5,0 A\nGND 5,5', alt: '20 voltluk kaynak 2 ohm üzerinden A düğümüne bağlıdır. A ile toprak arasında 3 ohm bulunur. 5 amperlik kaynak A\'dan akım çeker.',
      ask: [{ q: '$v_A$ kaç volttur?', ans: 6, unit: 'V' }, { q: '$i_1$ kaç amperdir?', ans: 7, unit: 'A' }],
      hints: ['A\'dan çıkan akımların toplamı sıfırdır. 5 A\'lik kaynağın oku A\'dan dışarı yöneliktir.'],
      steps: [['A düğümüne KAY uygulanır ve çıkan akımlar toplanır.', r`\frac{v_A-20}{2}+\frac{v_A}{3}+5 = 0`], ['Her terim 6 ile çarpılır.', r`3v_A-60+2v_A+30 = 0`], ['Denklem sistemi çözülür.', r`5v_A = 30\;\Rightarrow\; v_A = 6\ \text{V}`], ['$R_1$\'e, kaynaktan A\'ya doğru Ohm yasası uygulanır.', r`i_1 = \frac{20-6}{2} = 7\ \text{A}`]],
      check_note: 'Düğüme 7 A gelir. Bunun 2 A\'i 3 Ω\'luk dirençten, 5 A\'i akım kaynağından geçer.',
      check: ({ sim }) => { const s = sim().dc(); return [s.v('A'), s.i('R1')]; } },
    { level: 1, title: 'Ortak dirençli iki göz', text: 'Saat yönündeki iki göz akımını ve $R_3$\'ten aşağı akan akımı bulunuz.',
      fig: 'V1 V 0,0 0,5 12 flip\nR1 R 0,0 5,0 2\nR3 R 5,0 5,5 3\nR2 R 5,0 10,0 2\nR4 R 10,0 10,5 4\nW 0,5 10,5\nT 2.5,2.5 "i_1 ↻"\nT 7.8,2.5 "i_2 ↻"', alt: 'Sol gözde 12 volt ve 2 ohm, sağ gözde 2 ohm ve 4 ohm, iki gözün ortak kolunda 3 ohm bulunan devre',
      ask: [{ q: '$i_1$ kaç amperdir?', ans: 3, unit: 'A' }, { q: '$i_2$ kaç amperdir?', ans: 1, unit: 'A' }, { q: '$R_3$\'ten aşağı akan akım kaç amperdir?', ans: 2, unit: 'A' }],
      hints: ['Köşegen elemanları 2 + 3 ve 2 + 4 + 3\'tür. Ortak direnç 3\'tür.'],
      steps: [['1. göze KGY uygulanır.', r`\begin{aligned}&2i_1+3(i_1-i_2) = 12\\[5pt]&\Rightarrow\ 5i_1-3i_2 = 12\end{aligned}`], ['2. göze KGY uygulanır. Bu gözde kaynak yoktur.', r`\begin{aligned}&3(i_2-i_1)+2i_2+4i_2 = 0\\[5pt]&\Rightarrow\ 9i_2 = 3i_1\end{aligned}`], ['Buradan $i_1 = 3i_2$ elde edilir. Bu ifade birinci denklemde yerine yazılır.', r`\begin{aligned}&15i_2-3i_2 = 12\;\Rightarrow\;i_2 = 1\ \text{A},\\[5pt]&i_1 = 3\ \text{A}\end{aligned}`], ['Ortak dirençten geçen akım, iki göz akımının farkıdır.', r`i_1-i_2 = 2\ \text{A}`]],
      check_note: 'Aynı sonuç dirençler birleştirilerek de bulunur: $6\\parallel3 = 2$ Ω\'a seri 2 Ω eklenince 4 Ω elde edilir ve $12/4 = 3$ A bulunur.',
      check: ({ sim }) => { const s = sim('V1 V 0,0 0,5 12\nR1 R 0,0 5,0 2\nR3 R 5,0 5,5 3\nR2 R 5,0 10,0 2\nR4 R 10,0 10,5 4\nW 0,5 10,5\nGND 0,5').dc(); return [s.i('R1'), s.i('R2'), s.i('R3')]; } },
    { level: 1, title: 'Akım kaynağının gerilim kaynağına dönüştürülmesi', text: '5 Ω\'a paralel bağlı 4 A\'lik bir akım kaynağı 15 Ω\'luk bir direnci beslemektedir.',
      fig: 'I1 I 0,4 0,0 4 flip\nR1 R 4,0 4,4 5\nR2 R 8,0 8,4 15 i="i"\nW 0,0 8,0\nW 0,4 8,4', alt: 'Oku yukarı yönlü 4 amperlik kaynak ile ona paralel 5 ohm ve 15 ohm',
      ask: [{ q: 'Eşdeğer seri kaynağın gerilimi kaç volttur?', ans: 20, unit: 'V' }, { q: '$i$ kaç amperdir?', ans: 1, unit: 'A' }, { q: 'Yeni gerilim kaynağının + ucu hangi taraftadır?', options: ['Üstte', 'Altta'], answer: 0 }],
      hints: ['$V_s = I_sR$ bağıntısını kullanınız. 5 Ω\'luk direnç yeni devrede seri bağlıdır.'],
      steps: [['Kaynak, kendisine paralel 5 Ω ile birlikte dönüştürülür.', r`V_s = 4\times5 = 20\ \text{V}`, 'V1 V 0,0 0,4 20 flip\nR1 R 0,0 5,0 5\nR2 R 5,0 5,4 15 i="i"\nW 0,4 5,4', '5 ohm ve 15 ohm ile seri bağlı 20 voltluk kaynak'], ['Akım kaynağının oku yukarı yönlü olduğundan + ucu üsttedir.'], ['Tek çevreye KGY uygulanır.', r`i = \frac{20}{5+15} = 1\ \text{A}`]],
      check_note: 'Akım bölücü bağıntısı da aynı sonucu verir: $4\\times\\frac{5}{5+15} = 1$ A.',
      check: ({ sim }) => { const s = sim('I1 I 0,4 0,0 4\nR1 R 4,0 4,4 5\nR2 R 8,0 8,4 15\nW 0,0 8,0\nW 0,4 8,4\nGND 0,4\nN 0,0 A'), o = s.with({ R2: 1e9 }).dc().v('A'); return [o, s.dc().i('R2'), o > 0 ? 0 : 1]; } },
    { level: 2, title: 'İki düğüm arasında gerilim kaynağı', text: 'İki düğüm gerilimini ve 8 V\'luk kaynağın verdiği gücü bulunuz.',
      fig: 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 2\nR2 R 5,0 5,5 4\nV2 V 10,0 5,0 8\nR3 R 10,0 10,5 4\nW 0,5 10,5\nN 5,0 A\nN 10,0 B\nGND 5,5', alt: '20 voltluk kaynak 2 ohm üzerinden A düğümüne bağlıdır. A ile toprak arasında 4 ohm bulunur. Artı ucu B\'de olan 8 voltluk kaynak A ile B arasındadır. B ile toprak arasında 4 ohm bulunur.',
      ask: [{ q: '$v_A$ kaç volttur?', ans: 8, unit: 'V' }, { q: '$v_B$ kaç volttur?', ans: 16, unit: 'V' }, { q: '8 V\'luk kaynak kaç watt güç verir?', ans: 32, unit: 'W' }],
      hints: ['A ve B düğümlerinin gerilimleri bilinmemektedir ve aralarında bir gerilim kaynağı vardır.', 'Güç hesabı için 8 V\'luk kaynağın akımı gerekir. Yalnız B düğümüne KAY uygulayınız.'],
      steps: [['A ve B düğümlerini içine alan süper düğüme KAY uygulanır. Kapalı çizgiyi üç direnç keser.', r`\frac{v_A-20}{2}+\frac{v_A}{4}+\frac{v_B}{4} = 0`], ['Kaynağın + ucu B\'dedir.', r`v_B = v_A+8`], ['Bu ifade yerine yazılır ve denklem 4 ile çarpılır.', r`\begin{aligned}&2v_A-40+v_A+v_A+8 = 0\\[5pt]&\Rightarrow\ v_A = 8\ \text{V}\end{aligned}`], ['Buradan', r`v_B = 16\ \text{V}`], ['B\'den çıkan tek akım $R_3$\'ten geçer. Dolayısıyla bu akım B\'ye kaynaktan gelir.', r`i = \frac{16}{4} = 4\ \text{A}`], ['Akım kaynağın + ucundan çıktığı için kaynak güç verir.', r`p = 8\times4 = 32\ \text{W}`]],
      check_note: 'A düğümünde: $(20-8)/2 = 6$ A gelir, 2 A aşağı akar, 4 A B\'ye gider.',
      check: ({ sim }) => { const s = sim().dc(); return [s.v('A'), s.v('B'), -s.p('V2')]; } },
    { level: 2, title: 'Üç kaynaklı devrede süperpozisyon', text: 'Her kaynağın $i$ akımına katkısını, ardından toplam akımı ve $R_2$\'nin çektiği gücü bulunuz.',
      fig: 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 4\nR2 R 5,0 5,5 2 i="i"\nI1 I 9,5 9,0 3\nR3 R 9,0 14,0 4\nV2 V 14,0 14,5 8\nW 5,0 9,0\nW 0,5 14,5', alt: 'Solda 4 ohm üzerinden 20 voltluk kaynak, sağda 4 ohm üzerinden 8 voltluk kaynak ve düğüme 3 amper veren akım kaynağı, 2 ohmluk direnci birlikte besler',
      ask: [{ q: '20 V\'luk kaynağın $i$ akımına katkısı kaç amperdir?', ans: 2.5, unit: 'A' }, { q: '3 A\'lik kaynağın katkısı kaç amperdir?', ans: 1.5, unit: 'A' }, { q: 'Toplam $i$ akımı kaç amperdir?', ans: 5, unit: 'A' }, { q: '$R_2$ kaç watt güç çeker?', ans: 50, unit: 'W' }],
      hints: ['Yalnız 20 V\'luk kaynak etkinken 3 A\'lik kaynağın yerine açık devre, 8 V\'luk kaynağın yerine kısa devre konur.', 'Güçleri değil, akımları toplayınız.'],
      steps: [['Yalnız 20 V\'luk kaynak etkindir. $R_3$\'ün sağ ucu toprağa bağlanmış olur. Böylece bu direnç $R_2$\'ye paralel duruma gelir.', r`\begin{aligned}&4\parallel2 = \tfrac43\ \Omega,\\[5pt]&v' = 20\times\frac{4/3}{4+4/3} = 5\ \text{V},\\[5pt]&i' = 2.5\ \text{A}\end{aligned}`, 'V1 V 0,0 0,5 20 flip\nR1 R 0,0 5,0 4\nR2 R 5,0 5,5 2 i="i\'"\nR3 R 5,0 10,0 4\nW 10,0 10,5\nW 0,5 10,5', '3 amperlik kaynağın yerine açık devre, 8 voltluk kaynağın yerine kısa devre konmuş devre'], ['Yalnız 8 V\'luk kaynak etkindir. Devre, bir önceki devrenin sağdan sola simetriğidir.', r`i'' = 2.5\times\frac{8}{20} = 1\ \text{A}`], ['Yalnız 3 A\'lik kaynak etkindir. Bu durumda üç direnç de paraleldir.', r`\begin{aligned}&\frac14+\frac12+\frac14 = 1\ \text{S},\quad v''' = 3\ \text{V},\\[5pt]&i''' = 1.5\ \text{A}\end{aligned}`], ['Akımlar toplanır.', r`i = 2.5+1+1.5 = 5\ \text{A}`], ['Güç, toplam akımla hesaplanır.', r`p = 5^2\times2 = 50\ \text{W}`]],
      check_note: 'Millman teoremi sonucu tek satırda verir: $v = \\dfrac{5+3+2}{1} = 10$ V. Ayrı ayrı hesaplanan güçlerin toplamı yalnızca 19 W\'tır ve bu sonuç yanlıştır.',
      check: ({ sim }) => { const s = sim('V1 V 0,0 0,5 20\nR1 R 0,0 5,0 4\nR2 R 5,0 5,5 2\nI1 I 9,5 9,0 3\nR3 R 9,0 14,0 4\nV2 V 14,0 14,5 8\nW 5,0 9,0\nW 0,5 14,5\nGND 0,5'); return [s.only('V1').dc().i('R2'), s.only('I1').dc().i('R2'), s.dc().i('R2'), s.dc().p('R2')]; } },
    { level: 2, title: 'Gerilim kontrollü akım kaynağı', text: 'Bağımlı kaynak B düğümünden $g\\,v_x$ akımı çekmektedir ve $g = 1$ mA/V\'tur. Kontrol gerilimi $v_x$, A düğümünün gerilimidir.',
      fig: 'V1 V 0,0 0,5 12 flip\nR1 R 0,0 5,0 1k\nR2 R 5,0 5,5 3k v="v_x" flip\nR3 R 5,0 10,0 2k\nG1 G 10,0 10,5 1m ctrl=A,0 show="gv_x"\nR4 R 14,0 14,5 1k\nW 10,0 14,0\nW 0,5 14,5\nN 5,0 A\nN 10,0 B\nGND 5,5', alt: '12 voltluk kaynak 1 kiloohm üzerinden A düğümüne bağlıdır. A ile toprak arasında, gerilimi vx olan 3 kiloohm bulunur. A ile B arasında 2 kiloohm vardır. Bağımlı kaynak B\'den g çarpı vx akımını çeker. B ile toprak arasında 1 kiloohm bulunur.',
      ask: [{ q: '$v_A$ kaç volttur?', ans: 6, unit: 'V' }, { q: '$v_B$ kaç volttur?', ans: -2, unit: 'V' }],
      hints: ['Volt, kiloohm ve miliamper birimlerini kullanınız.', 'Bu devrede kontrol gerilimi doğrudan bir düğüm gerilimidir: $v_x = v_A$.'],
      steps: [['A düğümüne KAY uygulanır (akımlar mA cinsindendir).', r`\frac{v_A-12}{1}+\frac{v_A}{3}+\frac{v_A-v_B}{2} = 0`], ['Denklem 6 ile çarpılır.', r`11v_A-3v_B = 72`], ['B düğümüne KAY uygulanır. Bağımlı kaynak $1\\times v_A$ mA çeker.', r`\frac{v_B-v_A}{2}+v_A+\frac{v_B}{1} = 0`], ['Denklem 2 ile çarpılır.', r`v_A+3v_B = 0\;\Rightarrow\; v_A = -3v_B`], ['Bulunan ifade yerine yazılır.', r`\begin{aligned}&-33v_B-3v_B = 72\\[5pt]&\Rightarrow\ v_B = -2\ \text{V},\quad v_A = 6\ \text{V}\end{aligned}`]],
      check_note: 'B düğümünde: A\'dan $(6+2)/2 = 4$ mA, topraktan 1 kΩ üzerinden 2 mA gelir, bağımlı kaynak 6 mA çeker.',
      check: ({ sim }) => { const s = sim().dc(); return [s.v('A'), s.v('B')]; } },
    { level: 3, title: 'Süper düğüm içinde bağımlı kaynak', text: 'A ile B arasındaki bağımlı kaynağın gerilimi $2i_x$\'tir ($i_x$ amper, gerilim volt cinsindendir) ve + ucu A\'dadır. $i_x$ akımı $R_3$\'ten aşağı akmaktadır.',
      fig: 'V1 V 0,0 0,5 21 flip\nR1 R 0,0 5,0 3\nR2 R 5,0 5,5 6\nH1 H 5,0 10,0 2 sense=R3 show="2i_x"\nR3 R 10,0 10,5 4 i="i_x"\nI1 I 14,5 14,0 1\nW 10,0 14,0\nW 0,5 14,5\nN 5,0 A\nN 10,0 B\nGND 5,5', alt: '21 voltluk kaynak 3 ohm üzerinden A düğümüne bağlıdır. A ile toprak arasında 6 ohm bulunur. A ile B arasında, artı ucu A\'da olan 2 ix\'lik bağımlı gerilim kaynağı vardır. B ile toprak arasındaki 4 ohmdan ix akımı geçer. 1 amperlik kaynak B\'ye akım verir.',
      ask: [{ q: '$i_x$ kaç amperdir?', ans: 2, unit: 'A' }, { q: '$v_A$ kaç volttur?', ans: 12, unit: 'V' }, { q: 'Bağımlı kaynağın **çektiği** gücü işaretiyle birlikte bulunuz.', ans: 4, unit: 'W' }],
      hints: ['Önce iki düğüm gerilimini $i_x$ cinsinden yazınız.', 'Ardından süper düğüm için tek bir KAY denklemi yeterlidir.', 'Güç hesabı için bağımlı kaynaktan geçen akımı, yalnız B düğümüne KAY uygulayarak bulunuz.'],
      steps: [['$R_3$\'e Ohm yasası uygulanır.', r`v_B = 4i_x`], ['Bağımlı kaynak nedeniyle A\'nın gerilimi B\'ninkinden yüksektir.', r`v_A = v_B+2i_x = 6i_x`], ['Süper düğüme KAY uygulanır: $R_1$, $R_2$ ve $R_3$ üzerinden akım çıkar, 1 A girer.', r`\frac{6i_x-21}{3}+\frac{6i_x}{6}+i_x-1 = 0`], ['Benzer terimler toplanır.', r`\begin{aligned}&2i_x-7+i_x+i_x-1 = 0\\[5pt]&\Rightarrow\ i_x = 2\ \text{A}\end{aligned}`], ['Düğüm gerilimleri hesaplanır.', r`v_A = 12\ \text{V},\qquad v_B = 8\ \text{V}`], ['B düğümüne KAY uygulanır: $R_3$ üzerinden 2 A çıkar, akım kaynağından 1 A gelir. Geri kalan akım bağımlı kaynaktan, A\'dan B\'ye doğru gelir.', r`i = 2-1 = 1\ \text{A}`], ['Bu akım bağımlı kaynağa + ucundan girer. Dolayısıyla kaynak güç çeker.', r`p = 4\times1 = 4\ \text{W}`]],
      check_note: 'A düğümünde: $(21-12)/3 = 3$ A gelir, 2 A $R_2$\'den aşağı akar, 1 A bağımlı kaynaktan geçer. Diğer kaynaklar gibi bağımlı kaynak da güç çekebilir.',
      check: ({ sim }) => { const s = sim().dc(); return [s.i('R3'), s.v('A'), s.p('H1')]; } },
    { level: 3, title: 'İçi bilinmeyen doğrusal devre', text: 'Kapalı bir kutuda dirençler ve değerleri bilinmeyen, **sabit bağımsız** kaynaklar bulunmaktadır. Dışarıdan bir $V_s$ gerilim kaynağı ile bir $I_s$ akım kaynağı ayarlanabilmekte ve $v$ çıkış gerilimi ölçülebilmektedir. Üç ölçüm yapılmıştır: $V_s = 4$ V ve $I_s = 1$ A iken 5 V, 8 V ve 1 A iken 6 V, 4 V ve 3 A iken 7 V okunmuştur.',
      ask: [{ q: '$V_s = 12$ V ve $I_s = 2$ A iken kaç volt okunur?', ans: 8, unit: 'V' }, { q: '$V_s$ ve $I_s$\'nin her ikisi de sıfırken kaç volt okunur?', ans: 3, unit: 'V' }, { q: '$I_s = 1$ A iken çıkış gerilimini sıfır yapan $V_s$ değerini bulunuz.', ans: -16, unit: 'V' }],
      hints: ['Süperpozisyon ilkesi sonucun biçimini belirler: $V_s$ ile çarpılan bir katsayı, $I_s$ ile çarpılan bir katsayı ve hiç değişmeyen bir terimin toplamı.', 'Yalnızca bir büyüklüğün değiştiği ölçümleri karşılaştırınız.'],
      steps: [['Süperpozisyona göre her kaynağın katkısı kendi değeriyle orantılıdır. Kutudaki kaynaklar değişmediğinden katkıları sabit bir $c$ değeridir.', r`v = a\,V_s+b\,I_s+c`], ['Birinci ve ikinci ölçümler arasında yalnızca $V_s$ değişmiş ve 4 V artmıştır. Çıkış gerilimi 1 V artmıştır.', r`a = \frac{6-5}{8-4} = 0.25`], ['Birinci ve üçüncü ölçümler arasında yalnızca $I_s$ değişmiş ve 2 A artmıştır. Çıkış gerilimi 2 V artmıştır.', r`b = \frac{7-5}{3-1} = 1\ \Omega`], ['$c$ sabiti birinci ölçümden bulunur.', r`\begin{aligned}&5 = 0.25\times4+1\times1+c\\[5pt]&\Rightarrow\ c = 3\ \text{V}\end{aligned}`], ['İstenen durumdaki çıkış gerilimi hesaplanır.', r`v = 0.25\times12+1\times2+3 = 8\ \text{V}`], ['Her iki dış kaynak sıfırken yalnızca kutudaki kaynakların katkısı kalır.', r`v = c = 3\ \text{V}`], ['$I_s=1$ A iken çıkışın sıfır olması için:', r`\begin{aligned}&0.25V_s+1+3 = 0\\[5pt]&\Rightarrow\ V_s = -16\ \text{V}\end{aligned}`]],
      check_note: 'Kutudaki kaynaklar göz ardı edilip $v = aV_s+bI_s$ kabul edilirse ilk iki ölçümden $a=0.25$, $b=4$ bulunur ve üçüncü ölçümün 13 V olması gerekir. Ölçülen değer farklı olduğundan kutuda en az bir kaynak vardır.',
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
    { level: 4, title: 'Yük direncinden bağımsız yük akımı', text: 'Bağımlı kaynağın gerilimi $\\mu v_L$\'dir. Burada $v_L$, $R_L$ yükünün uçları arasındaki gerilimdir. Yük herhangi bir direnç olabilir. $\\mu$ kazancının özel bir değerinde $i_L$ yük akımı $R_L$\'ye bağlı olmaz ve devre ideal bir akım kaynağı gibi davranır.',
      fig: 'V1 V 0,0 0,6 16 flip\nR1 R 0,0 5,0 2\nR3 R 5,0 5,3 4\nE1 E 5,3 5,6 1 ctrl=B,0 show="μv_L"\nR2 R 5,0 11,0 4\nRL R 11,0 11,6 R_L name="" i="i_L" v="v_L" flip\nW 0,6 11,6\nN 5,0 A\nN 11,0 B r\nGND 5,6', alt: '16 voltluk kaynak 2 ohm üzerinden A düğümüne bağlıdır. A\'dan aşağı inen kolda 4 ohm ve artı ucu üstte olan, gerilimi mu çarpı vL değerindeki bağımlı gerilim kaynağı bulunur. A ile B düğümü arasında bir başka 4 ohm vardır. RL yükü B ile toprak arasındadır.',
      ask: [{ q: '$i_L$\'yi $R_L$\'den bağımsız yapan $\\mu$ değerini bulunuz.', ans: 3, unit: '' }, { q: 'Bu durumda $i_L$ kaç amperdir?', ans: 2, unit: 'A' }, { q: 'Bu $\\mu$ değeri ve $R_L = 10$ Ω için bağımlı kaynak kaç watt güç verir?', ans: 480, unit: 'W' }, { q: 'Aynı durumda 16 V\'luk kaynağın **çektiği** gücü işaretiyle birlikte bulunuz.', ans: 96, unit: 'W' }],
      hints: ['$R_L$ için sayısal bir değer kullanmayınız. Bilinmeyen olarak $v_L$ ve $i_L$\'yi seçiniz. Diğer bütün büyüklükler bunlardan elde edilir.', 'Yük yalnızca hangi $(v_L, i_L)$ çiftinin oluşacağını belirler. $v_L$ ile $i_L$ arasındaki denklemde $v_L$ yer almıyorsa $i_L$ sabittir.', '$v_A = v_L+4i_L$ yazınız ve bu ifadeyi A düğümünün KAY denkleminde yerine koyunuz. $v_L$\'yi içeren bütün terimleri bir araya getiriniz.'],
      steps: [
        ['Bilinmeyen olarak $v_L$ ve $i_L$ seçilir. Yük akımı $R_2$\'den geçtiğinden A düğümünün gerilimi B\'ninkinden $4i_L$ kadar yüksektir.', r`v_A = v_L+4i_L`],
        ['A düğümüne KAY uygulanır. $R_3$\'ün alt ucunun gerilimi $\\mu v_L$\'dir.', r`\frac{v_A-16}{2}+\frac{v_A-\mu v_L}{4}+i_L = 0`],
        ['Denklem 4 ile çarpılır ve terimler toplanır.', r`3v_A-32-\mu v_L+4i_L = 0`],
        ['$v_A$ ifadesi yerine yazılır.', r`3v_L+12i_L-32-\mu v_L+4i_L = 0`],
        ['Terimler bilinmeyenlere göre düzenlenir. Bu tek denklem, yük dışında devrenin tamamını temsil eder.', r`(3-\mu)\,v_L+16\,i_L = 32`],
        ['$v_L$ yük tarafından belirlenir. $i_L$\'nin yükten etkilenmemesi için $v_L$\'nin katsayısı sıfır olmalıdır.', r`\mu = 3`],
        ['Geriye kalan bağıntı akımı belirler.', r`i_L = \frac{32}{16} = 2\ \text{A}`],
        ['$R_L=10$ Ω alınır. Gerilimler:', r`\begin{aligned}&v_L = 20\ \text{V},\\[5pt]&v_A = 20+4\times2 = 28\ \text{V},\\[5pt]&\mu v_L = 60\ \text{V}\end{aligned}`],
        ['Bağımlı kaynağın gerilimi 60 V, A\'nın gerilimi 28 V\'tur. Bu nedenle akım kaynağın + ucundan çıkar ve $R_3$\'ten yukarı akar.', r`i_E = \frac{60-28}{4} = 8\ \text{A}`],
        ['Bağımlı kaynağın verdiği güç:', r`p_E = 60\times8 = 480\ \text{W}`],
        ['A\'nın 28 V\'luk gerilimi 16 V\'luk kaynağın geriliminden yüksektir. Bu nedenle $R_1$\'deki akım, kaynağın + ucuna girecek yönde akar.', r`\begin{aligned}&i = \frac{28-16}{2} = 6\ \text{A},\\[5pt]&p_{V} = 16\times6 = 96\ \text{W çekilir}\end{aligned}`],
      ],
      check_note: 'Güç dengesi: $R_1$ $6^2\\times2 = 72$ W, $R_3$ $8^2\\times4 = 256$ W, $R_2$ $2^2\\times4 = 16$ W, yük $2^2\\times10 = 40$ W ve 16 V\'luk kaynak 96 W güç çeker. Toplam 480 W, bağımlı kaynağın verdiği güce eşittir.',
      check: ({ sim }) => { const f = (m, L) => sim(undefined === m ? {} : { E1: m, RL: L }).dc(); const g = m => f(m, 1).i('RL') - f(m, 7).i('RL'); let lo = 1, hi = 4; const s0 = Math.sign(g(lo)); for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (Math.sign(g(m)) === s0) lo = m; else hi = m; } const d = f(lo, 10); return [lo, d.i('RL'), -d.p('E1'), d.p('V1')]; } },
  ],
});
})();
