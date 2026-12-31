/* Generated from ../s2.book.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
BCC.book('s2', [
  { level: 1, src: 'Alexander & Sadiku, Problem 2.27\'den uyarlandı', title: 'Yan kolu olan bölücü', text: '12 Ω\'luk direncin üzerindeki $v$ gerilimini, sağ koldaki $i$ akımını ve 4 Ω\'luk direncin çektiği gücü bul.',
    fig: 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 6\nR2 R 5,0 5,4 12 v="v" flip\nR3 R 5,0 10,0 4\nR4 R 10,0 10,4 8 i="i"\nW 0,4 10,4', alt: '24 voltluk kaynak, seri 6 ohm, paralel 12 ohm, sağ kolda 4 ve 8 ohm',
    ask: [{ q: '$v$ kaçtır?', ans: 12, unit: 'V' }, { q: '$i$ kaçtır?', ans: 1, unit: 'A' }, { q: '4 Ω\'luk direnç ne kadar güç çeker?', ans: 4, unit: 'W' }],
    hints: ['4 Ω ve 8 Ω\'luk dirençlerden aynı akım geçer.'],
    steps: [['Sağ koldaki iki direnç seridir.', r`4+8 = 12\ \Omega`], ['Bu kol 12 Ω\'luk dirence paraleldir.', r`12\parallel12 = 6\ \Omega`, 'V1 V 0,0 0,4 24 flip\nR1 R 0,0 5,0 6\nRp R 5,0 5,4 6 v="v" flip name=""\nW 0,4 5,4', 'Kaynağa seri bağlı iki 6 ohmluk direnç'], ['İki eşit parçalı gerilim bölücü.', r`v = 24\times\frac{6}{6+6} = 12\ \text{V}`], ['Sağ kolu da aynı 12 V besler.', r`i = \frac{12}{12} = 1\ \text{A}`], ['4 Ω\'luk dirençteki güç.', r`p = i^2R = 1^2\times4 = 4\ \text{W}`]],
    check: ({ sim }) => { const s = sim().dc(); return [s.vd('R2'), s.i('R4'), s.p('R3')]; } },
  { level: 1, src: 'Alexander & Sadiku, Problem 2.66\'dan uyarlandı', title: 'İki ısı kademesi', text: '230 V\'luk bir elektrikli ısıtıcının içinde 46 Ω\'luk iki özdeş ısıtma elemanı var. Bir anahtar bunları ya seri ya da paralel bağlıyor.',
    ask: [{ q: 'Alt kademede (düşük ısı) güç ne kadardır?', ans: 575, unit: 'W' }, { q: 'Üst kademede (yüksek ısı) güç ne kadardır?', ans: 2300, unit: 'W' }],
    hints: ['Gerilim sabit. Hangi bağlantının direnci daha büyük ve bu, $v^2/R$\'yi nasıl etkiler?'],
    steps: [['Seri bağlantıda dirençler toplanır.', r`R = 46+46 = 92\ \Omega`], ['Gerilim sabit, o hâlde $v^2/R$ kullan. Büyük direnç küçük gücü verir.', r`p_{\text{alt}} = \frac{230^2}{92} = 575\ \text{W}`], ['Paralel bağlı iki eşit direncin eşdeğeri yarısıdır.', r`R = \frac{46}{2} = 23\ \Omega`], ['Buna göre', r`p_{\text{üst}} = \frac{230^2}{23} = 2300\ \text{W}`]],
    check_note: 'İki direncin oranı 4, o hâlde güçlerin oranı da 4 olmalıdır.',
    check: ({ sim }) => { const a = sim('V1 V 0,0 0,4 230\nR1 R 0,0 4,0 46\nR2 R 4,0 4,4 46\nW 0,4 4,4\nGND 0,4').dc(), b = sim('V1 V 0,0 0,4 230\nR1 R 4,0 4,4 46\nR2 R 8,0 8,4 46\nW 0,0 8,0\nW 0,4 8,4\nGND 0,4').dc(); return [-a.p('V1'), -b.p('V1')]; } },
  { level: 2, src: 'Alexander & Sadiku, Problem 2.31\'den uyarlandı', title: 'Bağlantı telindeki akım', text: 'İki orta nokta düz bir telle birleştirilmiş. Teldeki $I_o$ akımını şekildeki yöne göre bul.',
    fig: 'V1 V 0,0 0,8 36 flip\nW 0,0 10,0\nW 0,8 10,8\nR1 R 5,0 5,4 12\nR2 R 5,4 5,8 3\nR3 R 10,0 10,4 6\nR4 R 10,4 10,8 6\nA1 AM 5,4 10,4 i="I_o"\nGND 0,8', alt: '36 voltluk kaynak. Sol sütunda üstte 12, altta 3 ohm; sağ sütunda üstte 6, altta 6 ohm. Orta noktalar, üzerinde ideal ampermetre olan bir telle birleştirilmiş, Io akımı soldan sağa sayılıyor.',
    ask: [{ q: 'Kaynak ne kadar akım verir?', ans: 6, unit: 'A' }, { q: '$I_o$ kaçtır?', ans: -2, unit: 'A' }],
    hints: ['Tel, iki orta noktayı tek bir düğüm yapar. O zaman hangi dirençler paraleldir?', 'Dört direncin her birindeki akımı bul, sonra KAY\'ı yalnızca soldaki orta noktaya uygula.'],
    steps: [['Tel (üzerindeki ideal ampermetreyle birlikte) ortada tek bir düğüm oluşturur. Üstteki iki direnç paraleldir, alttaki ikisi de öyle.', r`12\parallel6 = 4\ \Omega,\qquad 3\parallel6 = 2\ \Omega`, 'V1 V 0,0 0,6 36 flip\nRa R 0,0 5,0 4 name=""\nRb R 5,0 5,6 2 name=""\nW 0,6 5,6', '36 volta bağlı, seri 4 ohm ve 2 ohm'], ['Toplam akım.', r`I = \frac{36}{4+2} = 6\ \text{A}`], ['Gerilimler: üstte $6\\times4 = 24$ V, altta $6\\times2 = 12$ V. Şimdi her direnci ayrı ayrı, aşağı yönde hesapla:', r`\begin{aligned}&i_{12} = 2,\quad i_6 = 4,\quad i_3 = 4,\\[5pt]&i_6^{\text{alt}} = 2\ \text{A}\end{aligned}`], ['Soldaki orta noktada KAY: yukarıdan 2 A girer, aşağıdan 4 A çıkar, sağa doğru $I_o$ çıkar.', r`2 = 4+I_o\;\Rightarrow\; I_o = -2\ \text{A}`], ['Eksi işareti, 2 A\'in sağdan sola aktığını söyler.']],
    check_note: 'Sağdaki orta noktaya yukarıdan 4 A girer, aşağıdan 2 A çıkar. Fazla olan 2 A sola gider. İki nokta birbiriyle uyumlu.',
    check: ({ sim }) => { const s = sim().dc(); return [-s.i('V1'), s.i('A1')]; } },
  { level: 2, src: 'Alexander & Sadiku, Problem 2.34\'ten uyarlandı', title: 'Sondan başa doğru', text: '4 Ω\'luk dirençteki akım 3 A ölçülüyor. $V_s$ kaynak gerilimini ve 20 Ω\'luk dirençteki $I$ akımını bul.',
    fig: 'R1 R 0,0 0,6 20 i="I" flip\nV1 V 4,0 4,6 V_s name=""\nR2 R 4,0 9,0 2\nR3 R 9,0 13,0 5\nR4 R 13,0 13,6 12 flip\nR5 R 16,0 16,6 4 i="3 A"\nW 0,0 4,0\nW 13,0 16,0\nW 0,6 16,6', alt: 'Solda uçları arasına doğrudan 20 ohm bağlı bir Vs kaynağı. Sağa doğru seri 2 ohm ve 5 ohm, paralel bağlı 12 ohm ve 4 ohma gider. 4 ohmluk dirençten aşağı doğru 3 amper geçer.',
    ask: [{ q: '$V_s$ kaçtır?', ans: 40, unit: 'V' }, { q: '$I$ kaçtır?', ans: 2, unit: 'A' }],
    hints: ['Bir şey bildiğin yerden başla: 4 Ω\'luk direnç. Üzerindeki gerilim ne kadar?', 'Sonra KAY\'ı kullan ve kaynağa doğru geri yürü.'],
    steps: [['4 Ω\'luk direncin gerilimi.', r`3\times4 = 12\ \text{V}`], ['12 Ω\'luk direncin gerilimi de aynıdır.', r`\frac{12}{12} = 1\ \text{A}`], ['KAY: seri ikiliden bu iki akımın toplamı geçer.', r`3+1 = 4\ \text{A}`], ['Kaynağın üstünden altına, seri ikili ve paralel ikili üzerinden KGY.', r`V_s = 4\times(2+5)+12 = 40\ \text{V}`], ['20 Ω\'luk direnç doğrudan kaynağın uçlarına bağlıdır.', r`I = \frac{40}{20} = 2\ \text{A}`]],
    check_note: 'Baştan kontrol: $12\\parallel4 = 3$ Ω, 7 Ω daha ekleyince 10 Ω ve $40/10 = 4$ A.',
    check: ({ sim }) => { const f = v => sim({ V1: v }).dc(), k = 3 / f(1).i('R5'); return [k, f(k).i('R1')]; } },
  { level: 2, src: 'Alexander & Sadiku, Problem 2.37\'den uyarlandı', title: 'Eksik direnci bul', text: 'A ile B arasındaki direnç 42 Ω ölçülüyor. $R$\'yi bul.',
    fig: 'P 0,0 A l\nR1 R 0,0 4,0 18\nR2 R 4,0 4,6 40\nR3 R 4,0 8,0 15\nR4 R 8,0 12,0 R name=""\nR5 R 12,0 12,6 30\nR6 R 15,0 15,6 30\nR7 R 18,0 18,6 30\nW 12,0 18,0\nW 0,6 18,6\nP 0,6 B l', alt: 'A\'dan seri 18 ohm, sonra B\'ye inen 40 ohm, ardından paralel üç 30 ohmluk dirence giden seri 15 ohm ve R',
    ask: [{ q: '$R$ kaçtır?', ans: 35, unit: 'Ω' }],
    hints: ['Uçlardan başlayarak bildiğin parçaları birer birer çıkar.', '$40\\parallel x$ belliyse $x$\'i bulmak için iletkenliklerle çalış.'],
    steps: [['Seri 18 Ω\'u çıkar.', r`42-18 = 24\ \Omega`], ['Bu, 40 Ω ile geri kalanın paralel eşdeğeridir. Geri kalana $x$ diyelim.', r`\begin{aligned}&\frac1x = \frac1{24}-\frac1{40} = \frac{5-3}{120} = \frac1{60}\\[5pt]&\Rightarrow\ x = 60\ \Omega\end{aligned}`], ['Sondaki üç eşit direnç.', r`\frac{30}{3} = 10\ \Omega`], ['Geri kalan kısım seri bir zincirdir.', r`15+R+10 = 60\;\Rightarrow\; R = 35\ \Omega`]],
    check: ({ sim }) => { let lo = 0.01, hi = 1000; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (sim({ R4: m }).req('A', 'B') < 42) lo = m; else hi = m; } return [lo]; } },
  { level: 2, src: 'Alexander & Sadiku, Problem 2.42\'den uyarlandı', title: 'Uçlar baklavanın içinde', text: 'a ve b uçları şeklin ortasında. Bir tel, dışarıdan dolaşarak üst köşeyi alt köşeye bağlıyor. $R_{ab}$\'yi bul.',
    fig: 'R1 R 7,0 2,5 12 nolabel\nR2 R 2,5 7,10 6 nolabel\nR3 R 7,0 12,5 10 nolabel\nR4 R 12,5 7,10 15 nolabel\nT 2.4,2.2 "R_1 12 Ω" color=1\nT 2.5,7.8 "R_2 6 Ω" color=1\nT 11.6,2.2 "R_3 10 Ω" color=1\nT 11.6,7.8 "R_4 15 Ω" color=1\nR5 R 2,5 6,5 7\nR6 R 8,5 12,5 8\nP 6,5 a b\nP 8,5 b b\nW 7,0 7,-1 -2,-1 -2,11 7,11 7,10\nN 7,0 c r\nN 2,5 d l\nN 12,5 e r\nN 7,10 f r', alt: 'Köşeleri üstte c, solda d, sağda e ve altta f olan bir baklava. dc 12, df 6, ce 10 ve ef 15 ohm. a ucu 7 ohm üzerinden d\'ye, b ucu 8 ohm üzerinden e\'ye bağlı. Bir tel c ile f\'yi birleştiriyor.',
    ask: [{ q: '$R_{ab}$ kaçtır?', ans: 25, unit: 'Ω' }],
    hints: ['Dıştaki tel c ile f\'yi aynı düğüm yapar. Her direncin hangi düğümleri birleştirdiğini listele.'],
    steps: [['Tel yüzünden c ile f tek bir düğümdür. Buna c de.'], ['Listeyi yap: 7 Ω a–d arasında, 12 Ω ve 6 Ω\'un ikisi de d–c arasında, 10 Ω ve 15 Ω\'un ikisi de c–e arasında, 8 Ω ise e–b arasında.', '', 'R5 R 0,0 4,0 7\nR1 R 4,-1.5 8,-1.5 12\nR2 R 4,1.5 8,1.5 6 flip\nR3 R 8,-1.5 12,-1.5 10\nR4 R 8,1.5 12,1.5 15 flip\nR6 R 12,0 16,0 8\nW 4,-1.5 4,1.5\nW 8,-1.5 8,1.5\nW 12,-1.5 12,1.5\nP 0,0 a l\nP 16,0 b r', 'a\'dan başlayarak: 7 ohm, sonra paralel 12 ve 6, sonra paralel 10 ve 15, sonra b\'ye giden 8 ohm'], ['İki paralel çift.', r`\begin{aligned}&12\parallel6 = 4\ \Omega,\\[5pt]&10\parallel15 = 6\ \Omega\end{aligned}`], ['Artık hepsi seri.', r`R_{ab} = 7+4+6+8 = 25\ \Omega`]],
    check: ({ sim }) => [sim().req('a', 'b')] },
  { level: 3, src: 'Alexander & Sadiku, Problem 2.47\'den uyarlandı', title: 'Pencere: aynı kenardaki iki köşe', text: '80 Ω\'luk on iki direnç dört camlı bir pencere oluşturuyor. A ve B, sol kenardaki iki köşe.',
    fig: 'R1 R 0,0 4,0 80 nolabel\nR2 R 4,0 8,0 80 nolabel\nR3 R 0,4 4,4 80 nolabel\nR4 R 4,4 8,4 80 nolabel\nR5 R 0,8 4,8 80 nolabel\nR6 R 4,8 8,8 80 nolabel\nR7 R 0,0 0,4 80 nolabel\nR8 R 0,4 0,8 80 nolabel\nR9 R 4,0 4,4 80 nolabel\nR10 R 4,4 4,8 80 nolabel\nR11 R 8,0 8,4 80 nolabel\nR12 R 8,4 8,8 80 nolabel\nN 0,0 A l\nN 0,8 B l', alt: '12 kenarının her birinde bir direnç olan pencere. A sol üst köşe, B sol alt köşe.',
    ask: [{ q: '$R_{AB}$ kaçtır?', ans: 100, unit: 'Ω' }, { q: 'A ile B arasına 10 V uygulanınca orta sıradaki iki dirençten ne kadar akım geçer?', ans: 0, unit: 'A' }],
    hints: ['Hangi ayna A ile B\'nin yerini değiştirir ve hangi düğümler bu aynanın üzerindedir?'],
    steps: [['Ortadan geçen yatay çizgi, A ile B\'nin yerini değiştiren bir aynadır. Orta sıranın üç düğümü bu çizgi üzerindedir, yani hepsi gerilimin yarısındadır.'], ['Aralarında gerilim yoktur, bu yüzden orta sıradaki iki dirençten akım geçmez.', r`i = 0`], ['Orta sırayı tek bir m düğümünde birleştir ve üst yarıya bak. A\'dan bir direnç doğrudan aşağı, m\'ye iner.', r`80\ \Omega`], ['Öteki yol 80 Ω ile üst orta düğüme gider. Oradan ya 80 Ω ile aşağı iner ya da $80+80$ ile köşeyi dolaşır.', r`80\parallel160 = \frac{160}{3} = 53.3\ \Omega`, 'R1 R 0,0 4,0 80 name=""\nR2 R 4,0 8,0 80 name=""\nR3 R 0,0 0,4 80 name="" flip\nR4 R 4,0 4,4 80 name=""\nR5 R 8,0 8,4 80 name=""\nW 0,4 8,4\nN 0,0 A l\nN 4,4 m b', 'Pencerenin üst yarısı. Orta sıra artık tek bir m düğümü.'], ['Bu yolun toplamı:', r`80+53.3 = 133.3\ \Omega`], ['İki yol paralel.', r`R_{Am} = \frac{80\times133.3}{213.3} = 50\ \Omega`], ['Alt yarı da aynıdır.', r`R_{AB} = 2\times50 = 100\ \Omega`]],
    check: ({ sim }) => { const s = sim(), d = sim(`V1 V 0,0 0,8 10
R1 R 0,0 4,0 80
R2 R 4,0 8,0 80
R3 R 0,4 4,4 80
R4 R 4,4 8,4 80
R5 R 0,8 4,8 80
R6 R 4,8 8,8 80
R7 R 0,0 0,4 80
R8 R 0,4 0,8 80
R9 R 4,0 4,4 80
R10 R 4,4 4,8 80
R11 R 8,0 8,4 80
R12 R 8,4 8,8 80
GND 0,8`).dc(); return [s.req('A', 'B'), Math.abs(d.i('R3')) + Math.abs(d.i('R4'))]; } },
  { level: 3, src: 'Alexander & Sadiku, Problem 2.50\'den uyarlandı', title: 'Yolu kesen üçgen', text: 'Sağ taraftaki dirençlerin hiçbir ikisi seri ya da paralel değil. Paralel bağlı $R_2$ direncinin üzerindeki $V$ gerilimini bul.',
    fig: 'V1 V 0,0 0,5 60 flip\nR1 R 0,0 4,0 6\nR2 R 4,0 4,5 12 v="V" flip\nR3 R 4,0 9,0 12\nR4 R 9,0 14,0 12\nR5 R 4,-3 14,-3 24\nW 4,0 4,-3\nW 14,0 14,-3\nR6 R 9,0 9,5 9\nR7 R 14,0 14,5 6\nW 0,5 14,5\nN 4,0 A l show=""\nN 9,0 B l show=""\nN 14,0 C r show=""\nT 3.4,-0.7 A\nT 9,-1.1 B\nT 14.7,-0.6 C', alt: '60 voltluk kaynak, A düğümüne 6 ohm. A\'dan toprağa 12 ohm, B\'ye 12 ohm ve C\'ye 24 ohm gider. B ile C arasında 12 ohm var. B\'den toprağa 9 ohm, C\'den toprağa 6 ohm gider.',
    ask: [{ q: '$R_2$\'nin sağındaki devrenin A ile alt tel arasındaki direnci kaçtır?', ans: 12, unit: 'Ω' }, { q: '$V$ kaçtır?', ans: 30, unit: 'V' }],
    hints: ['A, B ve C, kenarları 12, 12 ve 24 Ω olan bir Δ oluşturur.', 'Y\'ye çevirince B\'den ve C\'den geçen kolların her biri seri bir ikili olur.'],
    steps: [['A, B ve C arasındaki Δ\'yı dönüştür. Kenarlarının toplamı', r`S = 12+12+24 = 48\ \Omega`], ['Y\'nin kolları, her biri o uca değen iki kenardan bulunur.', r`\begin{aligned}&R_A = \frac{12\times24}{48} = 6,\\[5pt]&R_B = \frac{12\times12}{48} = 3,\\[5pt]&R_C = \frac{24\times12}{48} = 6\ \Omega\end{aligned}`, 'V1 V 0,0 0,5 60 flip\nR1 R 0,0 4,0 6\nR2 R 4,0 4,5 12 v="V" flip\nRA R 4,0 8,0 6 name="R_A"\nRB R 8,0 11,0 3 name="R_B"\nR6 R 11,0 11,5 9\nRC R 8,-3 15,-3 6 name="R_C"\nW 8,0 8,-3\nW 15,-3 15,0\nR7 R 15,0 15,5 6\nW 0,5 15,5', 'Üçgenin yerini, kolları 6, 3 ve 6 ohm olan bir yıldız aldı'], ['B\'den geçen kol $3+9 = 12$ Ω, C\'den geçen kol $6+6 = 12$ Ω. Paralel eşdeğerleri 6 Ω eder ve $R_A$ kolu buna seridir.', r`6+6 = 12\ \Omega`], ['Bu, $R_2$\'ye paraleldir.', r`12\parallel12 = 6\ \Omega`], ['$R_1$ ile gerilim bölücü.', r`V = 60\times\frac{6}{6+6} = 30\ \text{V}`]],
    check_note: 'Kaynak $60/12 = 5$ A verir. Yarısı $R_2$\'den aşağı iner (30 V\'ta 2.5 A), yarısı sağa devam eder.',
    check: ({ sim }) => { const s = sim(), d = s.dc(); const iR = d.i('R3') + d.i('R5'); return [d.vd('R2') / iR, d.vd('R2')]; } },
]);
})();
