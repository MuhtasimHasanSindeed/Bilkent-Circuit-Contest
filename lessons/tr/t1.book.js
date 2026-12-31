/* Generated from ../t1.book.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
const S = s => 'Uyarlama kaynağı: Alexander & Sadiku, Problem ' + s;
const cross = (t, v, y) => { const k = v.findIndex((x, j) => j && (v[j - 1] - y) * (x - y) <= 0); return t[k - 1] + (t[k] - t[k - 1]) * (y - v[k - 1]) / (v[k] - v[k - 1]); };
/* time constant measured on a sampled curve: the time to cover 1 - 1/e of the way */
const tauOf = (t, v) => cross(t, v, v[v.length - 1] + (v[0] - v[v.length - 1]) / Math.E);
BCC.book('t1', [
  { level: 1, src: S('6.44'), title: 'Bobinlerden bir ağ', text: 'a ve b uçlarından bakınca bütün devrenin yerini tutan tek indüktansı bul. Bobinler birbirini etkilemiyor.',
    fig: 'P 0,0 a l\nL1 L 0,0 4,0 6m name=""\nL2 L 4,0 4,4 10m name="" flip\nW 4,0 5,0\nL3 L 5,0 9,0 6m name=""\nW 5,0 5,1.5\nL4 L 5,1.5 9,1.5 12m name="" flip\nW 9,1.5 9,0 10,0 14,0\nL5 L 10,0 10,4 9m name=""\nL6 L 14,0 14,4 18m name=""\nW 0,4 14,4\nP 0,4 b l\nGND 4,4', alt: 'a\'dan bir düğüme 6 milihenry. Oradan alttaki tele 10 milihenry. Yine oradan ikinci bir düğüme paralel 6 ve 12 milihenry, bu düğümden alttaki tele paralel 9 ve 18 milihenry.',
    ask: [{ q: 'Toplam indüktans kaçtır?', ans: 11, unit: 'mH' }],
    hints: ['İndüktörler dirençler gibi indirgenir. En uzak uçtan başla.'],
    steps: [['İki ikili.', r`\frac{6\times12}{18} = 4\ \text{mH},\qquad \frac{9\times18}{27} = 6\ \text{mH}`, 'P 0,0 a l\nL1 L 0,0 4,0 6m name=""\nL2 L 4,0 4,4 10m name=""\nL3 L 4,0 9,0 4m name=""\nL5 L 9,0 9,4 6m name=""\nW 0,4 9,4\nP 0,4 b l', 'Her ikilinin yerinde tek bobin var: 4 milihenry ve 6 milihenry'], ['Bunlar seri ve bu dizi 10 mH\'ye paralel.', r`4+6 = 10,\qquad \frac{10\times10}{20} = 5\ \text{mH}`], ['İlk bobin de bununla seri.', r`L = 6+5 = 11\ \text{mH}`]],
    check: ({ sim }) => { const z = sim().z(1000, 'a', '0'); return [z[1]]; } },
  { level: 1, src: S('7.12'), title: 'Ortadaki bobin', text: 'Devre $t=0$ anında bağlanıyor. Bobin akımsız başlıyor.',
    fig: 'V1 V 0,0 0,4 12 flip name=""\nR1 R 0,0 4,0 30\nR2 R 4,0 4,4 60\nL1 L 4,0 9,0 7m i="i" flip\nR3 R 9,0 9,4 40\nW 9,0 13,0\nR4 R 13,0 13,4 10\nW 0,4 13,4\nGND 0,4', alt: '12 volt kaynak, 30 ohm, toprağa 60 ohm, sağa 7 milihenrylik bobin, sonra toprağa paralel 40 ohm ve 10 ohm',
    ask: [{ q: 'Bobin hangi direnci görür?', ans: 28, unit: 'Ω' }, { q: 'Zaman sabiti kaçtır?', ans: 0.25, unit: 'ms' }, { q: 'Uzun süre sonra bobin akımı kaçtır?', ans: 0.2857, unit: 'A' }],
    hints: ['Bobini kesip çıkar ve iki ucuna bak. İki yanda da bir direnç grubu var.'],
    steps: [['Kaynak kapalı. Bobinin sol ucundan 30 Ω ve 60 Ω, sağ ucundan 40 Ω ve 10 Ω alttaki tele gider.', r`\frac{30\times60}{90} = 20\ \Omega,\qquad \frac{40\times10}{50} = 8\ \Omega`, 'W 0,0 0,4\nR1 R 0,0 4,0 30\nR2 R 4,0 4,4 60\nP 5,0 a t\nW 4,0 5,0\nP 8,0 b t\nW 8,0 13,0\nR3 R 9,0 9,4 40\nR4 R 13,0 13,4 10\nW 0,4 13,4', 'Kaynağı kapatılmış devre, bobinin yerinde açık a ve b uçları'], ['Bir uçtan öbürüne giden yol iki gruptan seri olarak geçer.', r`R_{th} = 20+8 = 28\ \Omega,\qquad \tau = \frac{7}{28} = 0.25\ \text{ms}`], ['Soldaki açık devre gerilimi: bir gerilim bölücü.', r`V_{th} = 12\times\frac{60}{90} = 8\ \text{V}`], ['Bobin tel gibi.', r`i = \frac{8}{28} = 0.286\ \text{A}`]],
    check: ({ sim }) => { const f = c => `V1 V 0,0 0,4 12
R1 R 0,0 4,0 30
R2 R 4,0 4,4 60
${c}
R3 R 9,0 9,4 40
W 9,0 13,0
R4 R 13,0 13,4 10
W 0,4 13,4
GND 0,4
N 4,0 A
N 9,0 B`; const s = sim(f('L1 L 4,0 9,0 7m')).tran({ T: 5e-3, n: 20000, ic: true }), i = s.i('L1'); return [sim(f('')).req('A', 'B'), tauOf(s.t, i) * 1e3, i[i.length - 1]]; } },
  { level: 2, src: S('6.39'), title: 'Bobinde testere dişi', text: 'Grafik, akımsız başlayan 20 mH\'lik bir bobinin gerilimini gösteriyor.',
    plot: { x: [0, 5], y: [-10, 10], xl: 't (ms)', yl: 'v (V)', alt: 'Gerilim 0\'dan 2 milisaniyede 8 volta doğrusal yükseliyor, eksi 8 volta sıçrıyor ve 4 milisaniyede 0\'a doğrusal yükseliyor', series: [{ pts: [[0, 0], [2, 8], [2, -8], [4, 0], [5, 0]] }], marks: [{ x: 2, y: 8, label: '8 V' }, { x: 2, y: -8, label: '−8 V' }] },
    ask: [{ q: '$t = 1$ ms anında akım kaçtır?', ans: 0.1, unit: 'A' }, { q: 'En büyük akım kaçtır?', ans: 0.4, unit: 'A' }, { q: '$t = 3$ ms anında akım kaçtır?', ans: 0.1, unit: 'A' }, { q: 'Depolanan en büyük enerji kaçtır?', ans: 1.6, unit: 'mJ' }],
    hints: ['Akımdaki değişim = alan ÷ $L$. Alanlar üçgendir.', '2 ms ile 3 ms arasında gerilim −8 V\'tan −4 V\'a gider. Ortalamayı kullan.'],
    steps: [['1 ms\'ye kadar: yüksekliği 4 V olan bir üçgen.', r`i(1) = \frac{\frac12\times4\times1}{20} = 0.1\ \text{A}`], ['2 ms\'ye kadar: yükseklik 8 V, genişlik 2 ms. Bundan sonra gerilim negatif, demek ki tepe değeri budur.', r`i(2) = \frac{\frac12\times8\times2}{20} = 0.4\ \text{A}`], ['2 ms ile 3 ms arasında ortalama gerilim −6 V\'tur.', r`i(3) = 0.4-\frac{6\times1}{20} = 0.1\ \text{A}`], ['Enerji, akım en büyükken en büyüktür.', r`w = \tfrac12\times20\times0.4^2 = 1.6\ \text{mJ}`]],
    check_note: 'İki üçgenin alanı eşit, işaretleri zıttır, bu yüzden 4 ms\'de akım yeniden sıfırdır. Gerilim 2 ms\'de sıçrar, akımda ise yalnızca bir köşe vardır.',
    check: ({ sim }) => { const s = sim('V1 V 0,0 0,4 1\nW 0,0 4,0\nL1 L 4,0 4,4 20m\nW 0,4 4,4\nGND 0,4', { V1: { val: t => t < 0 ? 0 : t < 2e-3 ? 4000 * t : t < 4e-3 ? -8 + 4000 * (t - 2e-3) : 0 } }).tran({ T: 5e-3, n: 5000, events: [2e-3, 4e-3], ic: true }), i = s.i('L1'), m = Math.max(...i); return [i[1000], m, i[3000], 10 * m * m]; } },
  { level: 2, src: S('6.41'), title: 'Enerjiden eşit pay', text: 'Devre DC kalıcı durumda. $R$, bobin ve kondansatör aynı enerjiyi depolayacak biçimde seçilmiş.',
    fig: 'I1 I 0,5 0,1 6 flip name=""\nW 0,1 7,1 7,0\nR1 R 4,1 4,5 3\nW 7,1 7,2\nR2 R 7,0 12,0 R name=""\nC1 C 7,2 12,2 200u name="" flip v="v_C"\nW 12,0 12,2\nW 12,1 14,1\nL1 L 14,1 14,5 5m i="i_L"\nW 0,5 14,5\nGND 0,5', alt: '3 ohm\'a paralel 6 amperlik kaynak. Üst düğümden, 200 mikrofarada paralel bir R direnci, toprağa giden 5 milihenrylik bobine bağlanıyor.',
    ask: [{ q: '$R$ kaçtır?', ans: 5, unit: 'Ω' }, { q: '$i_L$ kaçtır?', ans: 2.25, unit: 'A' }, { q: 'İkisinin her biri ne kadar enerji depolar?', ans: 12.66, unit: 'mJ' }],
    hints: ['Kalıcı durumda kondansatör akım taşımaz. Bu yüzden $R$\'nin akımı bobin akımıdır.', 'İki enerjiyi de $i_L$ ile yaz. Akım sadeleşir.'],
    steps: [['Bobin = tel, kondansatör = açık devre. $R$\'den ve bobinden aynı $i_L$ akımı geçer, kondansatörün gerilimi de $R$\'ninkine eşittir.', r`v_C = R\,i_L`], ['Enerjileri eşitle.', r`\tfrac12C\,(R\,i_L)^2 = \tfrac12L\,i_L^2 \qquad\Rightarrow\; R = \sqrt{\frac LC}`], ['Yerine koy.', r`R = \sqrt{\frac{5\times10^{-3}}{200\times10^{-6}}} = \sqrt{25} = 5\ \Omega`], ['3 Ω ile 5 Ω arasında akım bölücü.', r`i_L = 6\times\frac{3}{3+5} = 2.25\ \text{A}`], ['Enerji.', r`w = \tfrac12\times5\times2.25^2 = 12.66\ \text{mJ}`]],
    check_note: r`$v_C = 5\times2.25 = 11.25$ V ve $\frac12\times0.2\times11.25^2 = 12.66$ mJ. Kaynağın değeri ve 3 Ω'luk direnç $R$'yi etkilemez.`,
    check: ({ sim }) => { const e = R => { const d = sim({ R2: R }).dc(), i = d.i('L1'), v = d.vd('C1'); return [2.5e-3 * i * i, 1e-4 * v * v, i]; }; let a = .1, b = 100; for (let k = 0; k < 50; k++) { const m = (a + b) / 2, q = e(m); q[1] < q[0] ? a = m : b = m; } const q = e(a); return [a, q[2], q[0] * 1e3]; } },
  { level: 2, src: S('7.16'), title: 'Direnci kısa devre eden bobin', text: 'Bobin $t=0$ anında $i = 3$ A taşıyor. Soldaki kaynak 0 V\'a ayarlanmış.',
    fig: 'W 0,0 0,5\nW 0,0 3,0\nR1 R 3,0 8,0 6\nW 3,0 3,2\nL1 L 3,2 8,2 100m flip i="i"\nW 8,2 8,0 12,0\nR2 R 12,0 12,5 3 v="v_o"\nW 0,5 12,5\nGND 0,5\nN 0,0 A l', alt: 'A düğümü bir telle toprağa bağlı. A\'dan çıkış düğümüne yan yana 6 ohm direnç ve 100 milihenrylik bobin gidiyor, oradan toprağa 3 ohm iniyor.',
    ask: [{ q: 'Bobin hangi direnci görür?', ans: 2, unit: 'Ω' }, { q: '$t=0$\'dan hemen sonra $v_o$ kaçtır?', ans: 6, unit: 'V' }, { q: '$t = 100$ ms anında $v_o$ kaçtır?', ans: 0.812, unit: 'V' }],
    hints: ['0 V\'luk bir gerilim kaynağı teldir.', 'Bobin akımı çıkış düğümüne gelir ve geri dönmek için iki yolu vardır.'],
    steps: [['Kaynak bir tel. O zaman 6 Ω da 3 Ω da çıkış düğümünü A düğümüne bağlar.', r`R_{th} = \frac{6\times3}{9} = 2\ \Omega,\qquad \tau = \frac{100}{2} = 50\ \text{ms}`, 'L1 L 0,4 0,0 100m i="i"\nW 0,0 9,0\nR1 R 5,0 5,4 6\nR2 R 9,0 9,4 3 v="v_o"\nW 0,4 9,4', 'Yeniden çizilmiş: bobin, 6 ohm ve 3 ohm paralel, bobin akımı yukarı akıyor'], ['Bobin çıkış düğümüne 3 A iter. Akım iki dirençten geri döner.', r`v_o(0^+) = 3\times2 = 6\ \text{V}`], ['Kaynak yok, bu yüzden $v_o$ sıfıra gider. 100 ms, iki zaman sabitidir.', r`v_o = 6\,e^{-2} = 0.812\ \text{V}`]],
    check: ({ sim }) => { const f = c => `W 0,0 0,5
W 0,0 3,0
R1 R 3,0 8,0 6
W 3,0 3,2
${c}
W 8,2 8,0 12,0
R2 R 12,0 12,5 3
W 0,5 12,5
GND 0,5
N 8,0 B`, s = sim(f('L1 L 3,2 8,2 100m ic=3')).tran({ T: .2, n: 4000, ic: true }); return [sim(f('')).req('B', '0'), s.frames[0].v('B'), s.vAt(.1, 'B')]; } },
  { level: 2, src: S('7.78'), title: 'Bilinmeyen direnç ne kadar?', text: r`Bir öğrenci, bir bobine paralel bilinmeyen bir $R_x$ direnci bağlıyor. Anahtar kapalıyken $R_x$'e seri bağlı bir algılayıcı kalıcı durumda hiçbir şey göstermiyor. Anahtar açılınca algılayıcı tam 0.4 s boyunca 10 mA'den büyük bir akım gösteriyor.`,
    fig: 'V1 V 0,0 0,4 12 flip name=""\nR1 R 0,0 4,0 40\nS1 SW 4,0 8,0 state=closed at=0 name="S" show="t = 0"\nL1 L 8,0 8,4 2\nW 8,0 12,0\nRx R 12,0 12,4 R_x name=""\nW 0,4 12,4\nGND 0,4\nN 8,0 A t show=""', alt: '12 volt kaynak, 40 ohm ve bir anahtar, sonra bilinmeyen R_x direncine paralel 2 henrylik bobin',
    ask: [{ q: 'Anahtar açılmadan önce bobin akımı kaçtır?', ans: 0.3, unit: 'A' }, { q: '$R_x$ kaçtır?', ans: 17.01, unit: 'Ω' }, { q: 'İlk anda $R_x$\'in geriliminin büyüklüğü kaçtır?', ans: 5.102, unit: 'V' }],
    hints: ['Kalıcı durumda bobin $R_x$\'i kısa devre eder.', 'Anahtar açıldıktan sonra bobin akımı $R_x$\'ten geçer: 0.4 s içinde 0.3 A\'den 0.01 A\'e iner.'],
    steps: [['Önce. Bobin $R_x$\'e paralel bir teldir, bu yüzden $R_x$ akım taşımaz.', r`i_L = \frac{12}{40} = 0.3\ \text{A}`], ['Sonra. 40 Ω\'luk direnç devreden ayrılır. Bobin ve $R_x$ bir çevre oluşturur.', r`0.3\,e^{-t/\tau} = 0.01,\quad t = 0.4\ \text{s}`], ['Logaritma al.', r`\tau = \frac{0.4}{\ln30} = 0.1176\ \text{s}`], ['Sonra direnç.', r`R_x = \frac{L}{\tau} = \frac{2}{0.1176} = 17.0\ \Omega`], ['İlk anda 0.3 A\'in tamamı bu dirençten geçer.', r`0.3\times17.0 = 5.1\ \text{V}`]],
    check: ({ sim }) => { const run = R => sim({ Rx: R }).tran({ T: .4, n: 4000 }); let a = 1, b = 200; for (let k = 0; k < 26; k++) { const m = (a + b) / 2; run(m).end.i('L1') > .01 ? a = m : b = m; } return [sim({ Rx: 10 }).dc().i('L1'), a, Math.abs(run(a).frames[0].v('A'))]; } },
  { level: 3, src: S('7.47'), title: 'İki kaynak, bir anahtar', text: 'Anahtar uzun süredir kapalı ve $t=0$ anında açılıyor.',
    fig: 'I1 I 0,5 0,0 3 flip name=""\nW 0,0 3,0\nR1 R 3,0 3,5 6\nS1 SW 3,0 7,0 state=closed at=0 name="S" show="t = 0"\nR2 R 7,0 7,5 12\nR3 R 7,0 12,0 4 i="i_L" flip\nL1 L 12,0 12,5 500m v="v"\nW 7,0 7,-2\nR4 R 7,-2 16,-2 12\nW 16,-2 16,0\nV2 V 16,0 16,5 48 name=""\nW 0,5 16,5\nGND 0,5', alt: '6 ohm dirençli 3 amperlik kaynak, bir düğüme giden anahtar; düğümden toprağa 12 ohm, yarım henrylik bobinle seri 4 ohm ve 48 volt kaynağa 12 ohm',
    ask: [{ q: 'Anahtar açılmadan önce $i_L$ kaçtır?', ans: 3, unit: 'A' }, { q: 'Uzun süre sonra $i_L$ kaçtır?', ans: 2.4, unit: 'A' }, { q: 'Anahtar açıldıktan hemen sonra $v$ kaçtır?', ans: -6, unit: 'V' }, { q: '$t = 50$ ms anında $v$ kaçtır?', ans: -2.207, unit: 'V' }],
    hints: ['Bobini tel olarak çiz ve anahtarın sağ ucundaki düğüm gerilimini kullan.', '$v(0^+)$ için bobini 3 A\'lik bir kaynak olarak çiz ve düğüm gerilimini yeniden bul.'],
    steps: [['**Önce.** Anahtarın sağ ucundaki düğüm gerilimi $u$, bobin = tel.', r`\frac u6+\frac u{12}+\frac u4+\frac{u-48}{12} = 3`], ['12 ile çarp.', r`2u+u+3u+u-48 = 36 \qquad\Rightarrow\; u = 12\ \text{V},\qquad i_L = \frac{12}{4} = 3\ \text{A}`], ['**Son.** Sol taraf devreden çıktı.', r`\frac u{12}+\frac u4+\frac{u-48}{12} = 0 \qquad\Rightarrow\; u = 9.6\ \text{V},\qquad i_L = 2.4\ \text{A}`, 'R2 R 0,0 0,4 12 flip\nW 0,0 4,0\nR3 R 4,0 9,0 4 i="i_L" flip\nW 9,0 9,4\nW 4,0 4,-2\nR4 R 4,-2 13,-2 12\nW 13,-2 13,0\nV2 V 13,0 13,4 48 name=""\nW 0,4 13,4\nN 4,0 u b', 'Anahtar açık, uzun süre sonra, bobin tel gibi'], ['**τ.** Bobinden bakınca: 4 Ω, sonra paralel 12 Ω ve 12 Ω.', r`R_{th} = 4+6 = 10\ \Omega,\qquad \tau = \frac{0.5}{10} = 50\ \text{ms}`], ['**Başlangıç.** Bobin düğümden hâlâ 3 A çeker.', r`\frac u{12}+\frac{u-48}{12}+3 = 0 \qquad\Rightarrow\; u = 6\ \text{V}`], ['4 Ω\'luk dirençte 12 V düşer.', r`v(0^+) = 6-3\times4 = -6\ \text{V}`], ['Bobin gerilimi sonunda sıfır olur.', r`v = -6\,e^{-t/50\,\text{ms}},\qquad v(50\,\text{ms}) = -2.21\ \text{V}`]],
    check_note: r`Akımdan: $i_L = 2.4+0.6\,e^{-t/0.05}$. Başlangıçtaki eğimi $-12$ A/s ve $0.5\times(-12) = -6$ V.`,
    check: ({ sim }) => { const s = sim().tran({ T: 1, n: 20000 }); return [sim().dc().i('L1'), s.end.i('L1'), s.frames[0].vd('L1'), s.frames[1000].vd('L1')]; } },
  { level: 3, src: S('6.54'), title: 'Akım taşıyan iki bobin ve bir kara kutu', text: r`$t=0$ anında, kendi akımları olan iki bobin bir kara kutuya bağlanıyor. Akımlar yukarı doğru sayılıyor: $i_1(0) = 5$ A ve $i_2(0) = -1$ A. $t>0$ için kutunun gerilimi $v = 30\,e^{-50t}$ V ölçülüyor, $t$ saniye cinsinden.`,
    fig: 'X1 X 0,0 0,4 name="kara kutu" flip v="v"\nW 0,0 10,0\nL1 L 6,4 6,0 200m i="i_1"\nL2 L 10,4 10,0 600m i="i_2"\nW 0,4 10,4', alt: 'Artısı üstte olan v gerilimli bir kara kutu, akımları yukarı yönlü 200 ve 600 milihenrylik bobinlere paralel',
    ask: [{ q: '$t=0$ anında iki bobinde toplam ne kadar enerji depolanmıştır?', ans: 2.8, unit: 'J' }, { q: 'Kutu toplam ne kadar enerji alır?', ans: 1.2, unit: 'J' }, { q: 'Uzun süre sonra $i_1$ kaçtır?', ans: 2, unit: 'A' }, { q: 'Ne kadar enerji sonsuza kadar bobinlerde kalır?', ans: 1.6, unit: 'J' }],
    hints: ['Oklar bobinlerden + uçtan çıkıyor, bu yüzden $v = -L\\,\\frac{di}{dt}$.', '$e^{-50t}$\'nin altındaki toplam alan $\\frac1{50}$ s\'dir.', 'Kutu $v\\,(i_1+i_2)$ gücünü alır.'],
    steps: [['Başlangıçta depolanan enerji.', r`\tfrac12\times0.2\times5^2 = 2.5\ \text{J},\qquad \tfrac12\times0.6\times1^2 = 0.3\ \text{J},\qquad 2.5+0.3 = 2.8\ \text{J}`], ['Gerilimin altındaki toplam alan.', r`30\times\frac{1}{50} = 0.6\ \text{V·s}`], ['Akımlar bobinlerden + uçtan çıkar, bu yüzden pozitif gerilim onları azaltır.', r`\Delta i_1 = -\frac{0.6}{0.2} = -3\ \text{A},\qquad \Delta i_2 = -\frac{0.6}{0.6} = -1\ \text{A}`], ['Son akımlar. Büyüklükleri eşit, yönleri zıt: akım dolaşıyor.', r`i_1 = 5-3 = 2\ \text{A},\qquad i_2 = -1-1 = -2\ \text{A}`], ['Kalan enerji.', r`\tfrac12\times(0.2+0.6)\times2^2 = 1.6\ \text{J}`], ['Aradaki farkı kutu aldı.', r`2.8-1.6 = 1.2\ \text{J}`]],
    check_note: r`Kutuya giren akım $5-1 = 4$ A'den başlar ve 0'da biter. Yani $4\,e^{-50t}$'dir ve kutu $30/4 = 7.5$ Ω gibi davranır. Güç $120\,e^{-100t}$, alan $120/100 = 1.2$ J.`,
    check: ({ sim }) => { const s = sim('R1 R 0,0 0,4 7.5\nW 0,0 10,0\nL1 L 6,4 6,0 200m ic=5\nL2 L 10,4 10,0 600m ic=-1\nW 0,4 10,4\nGND 0,4').tran({ T: .4, n: 20000, ic: true }), g = s.i('R1'); let w = 0; for (let k = 1; k < g.length; k++) w += 3.75 * (g[k] ** 2 + g[k - 1] ** 2) * (s.t[k] - s.t[k - 1]); const e = f => .1 * f.i('L1') ** 2 + .3 * f.i('L2') ** 2; return [e(s.frames[0]), w, s.end.i('L1'), e(s.end)]; } },
]);
})();
