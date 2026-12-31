/* Generated from ../t5.book.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
const S = s => 'Uyarlama: Alexander & Sadiku, Problem ' + s;
BCC.book('t5', [
  { level: 1, src: S('9.29'), title: 'İndüktörün gerilimi', text: 'İndüktörün kalıcı durumdaki $v_o$ gerilimini bul.',
    fig: 'V_s VAC 0,0 0,4 10 flip show="10 cos(5000t) V"\nR1 R 0,0 4,0 30\nC1 C 4,0 8,0 20u\nL1 L 8,0 8,4 10m v="v_o\u00a0"\nW 0,4 8,4\nGND 0,4\nN 8,0 A t show=""', alt: 'Seri 10 cos 5000 t voltluk kaynak, 30 ohm, 20 mikrofarad ve 10 milihenry; v_o indüktörün üzerinde',
    ask: [{ q: '$v_o$\'nun genliği kaçtır?', ans: 10, unit: 'V' }, { q: 'Fazı kaçtır?', ans: 36.87, unit: '°' }],
    hints: ['Üç empedanslı bir gerilim bölücü.'],
    steps: [['Empedanslar.', r`j\omega L = j50\ \Omega,\qquad \frac{1}{j\omega C} = -j10\ \Omega`], ['Toplam.', r`Z = 30+j40 \qquad = 50\angle53.13^\circ\ \Omega`], ['Bölücü.', r`V_o = 10\cdot\frac{50\angle90^\circ}{50\angle53.13^\circ} \qquad = 10\angle36.87^\circ\ \text{V}`], ['Zamanda.', r`v_o = 10\cos(5000t+36.87^\circ)\ \text{V}`]],
    check_note: 'Çevrede iki eleman daha olduğu hâlde indüktörün geriliminin genliği tek başına kaynağınki kadardır. Üç dalga farklı anlarda tepe yapar.',
    check: ({ sim, C }) => { const v = sim().ac(5000).v('A'); return [C.abs(v), C.deg(v)]; } },
  { level: 1, src: S('9.28'), title: 'Çıkışı sıfırlayan frekans', text: 'Kaynağın açısal frekansı değiştirilebiliyor. Bir değerde kalıcı durumdaki $v_o$ çıkışı yok oluyor.',
    fig: 'V_s VAC 0,0 0,6 40 flip show="40 cos ωt V"\nR1 R 0,0 5,0 5 i="i"\nC1 C 5,0 5,3 2m\nL1 L 5,3 5,6 5m\nW 5,0 8,0\nP 8,0 "" r\nW 0,6 8,6\nP 8,6 "" r\nT 8.6,3 "v_o"\nT 8.6,1 "+"\nT 8.6,5 "−"', alt: '40 cos omega t voltluk kaynak, 5 ohm, sonra çıkış uçları arasında seri 2 milifarad ve 5 milihenry',
    ask: [{ q: 'Hangi $\\omega$ için $v_o = 0$ olur?', ans: 316.2, unit: 'rad/s' }, { q: 'Bu frekansta $i$\'nin genliği kaçtır?', ans: 8, unit: 'A' }, { q: 'O zaman yalnızca kondansatörün geriliminin genliği kaçtır?', ans: 12.65, unit: 'V' }],
    hints: ['Çıkış, L ve C ikilisinin gerilimidir. Toplam empedansları ne zaman sıfırdır?'],
    steps: [['İkilinin empedansı.', r`Z = j\omega L-\frac{j}{\omega C}`], ['İki kısım eşit olunca sıfırdır.', r`\omega^2 = \frac{1}{LC} \qquad = \frac{1}{5\times10^{-3}\times2\times10^{-3}} \qquad = 10^5`], ['Karekök.', r`\omega = 316\ \text{rad/s}`], ['İkili bir tel gibi davranır. Gerilimin tamamı 5 Ω\'un üzerindedir.', r`I = \frac{40}{5} = 8\ \text{A}`], ['Kondansatörün tek başına yine de bir gerilimi vardır.', r`|V_C| = \frac{8}{316.2\times0.002} \qquad = 12.65\ \text{V}`]],
    check_note: 'İndüktörün gerilimi de $8\\times316.2\\times0.005 = 12.65$ V\'tur, ama ters işaretlidir. Toplam sıfırdır.',
    check: ({ sim, C }) => { const g = 'V_s VAC 0,0 0,6 40\nR1 R 0,0 5,0 5\nC1 C 5,0 5,3 2m\nL1 L 5,3 5,6 5m\nW 0,6 5,6\nGND 0,6\nN 5,0 A\nN 5,3 B'; let lo = 100, hi = 1000; const x = w => sim(g).ac(w).i('R1')[1]; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (x(m) > 0) lo = m; else hi = m; } const a = sim(g).ac(lo); return [lo, C.abs(a.i('R1')), C.abs(a.v('A', 'B'))]; } },
  { level: 2, src: S('9.26'), title: 'Bilinmeyen iki eleman', text: r`Seri iki eleman $v = 120\cos(500t+20^\circ)$ V gerilimine bağlı. Oku kaynağın + ucundan çıkan akım $i = 4\cos(500t-16.87^\circ)$ A.`,
    fig: 'V_s VAC 0,0 0,4 V_s flip name="" show="v"\nX1 X 0,0 5,0 name="1" i="i"\nX2 X 5,0 5,4 name="2"\nW 0,4 5,4', alt: 'Bilinmeyen iki elemana seri v kaynağı, i akımı',
    ask: [{ q: 'İkilinin $|Z|$ değeri kaçtır?', ans: 30, unit: 'Ω' }, { q: 'Elemanlardan biri bir direnç. Değeri kaçtır?', ans: 24, unit: 'Ω' }, { q: 'Öbür eleman nedir?', options: ['bir kondansatör', 'bir indüktör'], answer: 1, why: 'Akım gerilimden geridedir.', wrong: ['Akım ileride mi, geride mi? Fazları karşılaştır.', ''] }, { q: 'Değeri kaçtır (indüktörse mH, kondansatörse µF cinsinden)?', ans: 36, unit: '' }, { q: 'İkili ne kadar ortalama güç harcar?', ans: 192, unit: 'W' }],
    hints: ['İki fazörü böl.'],
    steps: [['Empedans.', r`Z = \frac{120\angle20^\circ}{4\angle{-16.87^\circ}} \qquad = 30\angle36.87^\circ\ \Omega`], ['Dik biçimde.', r`Z = 24+j18\ \Omega`], ['Pozitif reaktans bir indüktör demektir.', r`L = \frac{18}{500} = 36\ \text{mH}`], ['Ortalama güç.', r`P = \tfrac12\times120\times4\times\cos36.87^\circ \qquad = 192\ \text{W}`]],
    check_note: 'Yalnızca 24 Ω güç harcar: $\\frac12\\times4^2\\times24 = 192$ W.',
    check: ({ sim, C }) => { let b = [1e9]; const g = (R, L) => sim(`V1 VAC 0,0 0,4 120 ph=20
R1 R 0,0 4,0 ${R}
L1 L 4,0 4,4 ${L}m
W 0,4 4,4
GND 0,4`).ac(500); const want = C.polar(4, -16.87); for (let R = 20; R <= 28; R += .5) for (let L = 30; L <= 42; L += .5) { const e = C.abs(C.sub(g(R, L).i('R1'), want)); if (e < b[0]) b = [e, R, L]; } const a = g(b[1], b[2]); return [120 / C.abs(a.i('R1')), b[1], 1, b[2], -a.s('V1')[0]]; } },
  { level: 2, src: S('10.30'), title: 'DC ve AC ile süperpozisyon', text: 'Kalıcı durumda indüktörün $i_o$ akımını bul.',
    fig: 'V_1 VAC 0,0 0,4 18 flip show="18 cos(100t) V"\nR1 R 0,0 5,0 6\nL1 L 5,0 5,4 20m i="i_o"\nR2 R 5,0 10,0 3\nV2 V 10,0 10,4 6\nW 0,4 10,4\nGND 5,4', alt: '6 ohm üzerinden 18 cos 100 t voltluk kaynak ve 3 ohm üzerinden 6 voltluk pil, ikisi de 20 milihenrylik bir indüktöre bağlı',
    ask: [{ q: '$i_o$\'nun sabit kısmı kaçtır?', ans: 2, unit: 'A' }, { q: 'Değişen kısmın genliği kaçtır?', ans: 2.121, unit: 'A' }, { q: 'Değişen kısmın fazı kaçtır?', ans: -45, unit: '°' }, { q: '$i_o$\'nun etkin değeri (RMS) kaçtır?', ans: 2.5, unit: 'A' }],
    hints: ['DC için indüktör bir teldir.', 'Sinüs kısmı için indüktörün gördüğü Thévenin kaynağını kullan.'],
    steps: [['**DC.** İndüktör orta düğümü toprağa kısa devre eder. Pil yalnızca 3 Ω üzerinden akım akıtır. 6 Ω\'un gerilimi yoktur.', r`i' = \frac63 = 2\ \text{A}`, 'R1 R 0,0 0,4 6 flip\nW 0,0 10,0\nW 5,0 5,4\nR2 R 10,0 14,0 3\nV2 V 14,0 14,4 6\nW 0,4 14,4', 'DC devresi, indüktörün yerinde bir tel'], ['**Sinüs.** Pil kapalı. İndüktörün gördüğü:', r`V_{th} = 18\times\frac{3}{9} = 6\ \text{V},\qquad R_{th} = \frac{6\times3}{9} = 2\ \Omega`], ['İndüktör $j\\omega L = j2\\ \\Omega$\'dur.', r`I'' = \frac{6}{2+j2} \qquad = 2.12\angle{-45^\circ}\ \text{A}`, 'V1 VAC 0,0 0,4 6 flip name=""\nR1 R 0,0 5,0 2\nL1 L 5,0 5,4 20m show="j2 Ω" i="I\'\'"\nW 0,4 5,4', 'Thévenin\'den sonra sinüs devresi'], ['Zamanda topla.', r`i_o = 2+2.12\cos(100t-45^\circ)\ \text{A}`], ['Etkin değer (RMS).', r`I_{rms} = \sqrt{2^2+\tfrac12\times2.121^2} \qquad = \sqrt{6.25} \qquad = 2.5\ \text{A}`]],
    check: ({ sim, C }) => { const d = sim().dc().i('L1'), a = sim().ac(100).i('L1'); return [d, C.abs(a), C.deg(a), Math.hypot(d, C.abs(a) / Math.SQRT2)]; } },
  { level: 2, src: S('10.41'), title: 'Fazörlerle Thévenin ve Norton', text: 'a ve b uçlarından görülen eşdeğer devreleri bul.',
    fig: 'V_s VAC 0,0 0,4 40 ph=30 flip\nZ_1 L 0,0 5,0 30 show="j30 Ω" name=""\nZ_2 C 5,0 5,4 0.1 show="−j10 Ω" name=""\nR1 R 5,0 10,0 8\nP 10,0 a r\nW 0,4 10,4\nP 10,4 b r', alt: '30 derecede 40 volt, seri j30 ohm, uçlar arasında eksi j10 ohm, sonra a ucuna 8 ohm',
    ask: [{ q: '$V_{th}$\'nin genliği kaçtır?', ans: 20, unit: 'V' }, { q: '$Z_{th}$\'nin sanal kısmı kaçtır?', ans: -15, unit: 'Ω' }, { q: 'Norton akımının genliği kaçtır?', ans: 1.176, unit: 'A' }],
    hints: ['Uçlar açıkken 8 Ω\'luk dirençten akım geçmez.', '$j30$ ile $-j10$\'u toplayınca $j20$ elde edersin. İşaretlere dikkat et.'],
    steps: [['Açık devre: bölücü.', r`V_{th} = 40\angle30^\circ\cdot\frac{-j10}{j30-j10} \qquad = -0.5\cdot40\angle30^\circ`], ['Eksi işareti yarım turdur.', r`V_{th} = 20\angle{-150^\circ}\ \text{V}`], ['Kaynak kapalı: $j30$, $-j10$\'a paralel, sonra seri 8 Ω.', r`Z_{th} = 8+\frac{(j30)(-j10)}{j20} \qquad = 8+\frac{300}{j20} \qquad = 8-j15\ \Omega`, 'Z_1 L 0,0 0,4 30 show="j30 Ω" name="" flip\nW 0,0 5,0\nZ_2 C 5,0 5,4 0.1 show="−j10 Ω" name=""\nR1 R 5,0 10,0 8\nP 10,0 a r\nW 0,4 10,4\nP 10,4 b r', 'Kaynakları kapatılmış devre'], ['Norton akımı.', r`|I_N| = \frac{20}{|8-j15|} = \frac{20}{17} \qquad = 1.18\ \text{A}`]],
    check_note: 'Ters işaretli iki reaktans paralel olunca küçük olan (burada kondansatör) baskın çıkar ve sonuç büyüklükçe ondan daha büyük olur: 15 > 10. Dirençlerle bu olamazdı.',
    check: ({ sim, C }) => { const v = sim().ac(1).v('a', 'b'), z = sim().z(1, 'a', 'b'); const s = sim('V_s VAC 0,0 0,4 40 ph=30\nZ_1 L 0,0 5,0 30\nZ_2 C 5,0 5,4 0.1\nR1 R 5,0 10,0 8\nW 10,0 10,4\nW 0,4 10,4\nGND 0,4').ac(1).i('R1'); return [C.abs(v), z[1], C.abs(s)]; } },
  { level: 2, src: S('11.53'), title: 'Bütün yük için tek kondansatör', text: 'Bir yük 220 V (RMS), 50 Hz\'e bağlı. Bir kondansatör, güç katsayısını tam 1 yapacak.',
    fig: 'V_s VAC 0,0 0,4 V_s flip show="220 V RMS" name=""\nW 0,0 10,0\nC1 C 5,0 5,4 C name=""\nZ_1 Z 10,0 10,4 12+16j name=""\nW 0,4 10,4', alt: '220 volt etkin değerli (RMS) kaynak, C kondansatörü ve 12 artı j16 ohmluk yük paralel',
    ask: [{ q: 'Kondansatör yokken güç katsayısı kaçtır?', ans: 0.6, unit: '' }, { q: 'Yük ne kadar ortalama güç harcar?', ans: 1452, unit: 'W' }, { q: 'Kaç mikrofaradlık bir sığa gerekir?', ans: 127.3, unit: 'µF' }, { q: 'Kondansatör varken kaynak akımının etkin değeri (RMS) kaçtır?', ans: 6.6, unit: 'A' }],
    hints: ['Yükü admitans olarak yaz. Kondansatör, sanal kısmı sıfırlamalıdır.'],
    steps: [['Büyüklük ve güç katsayısı.', r`|Z| = 20\ \Omega,\qquad \cos\theta = \frac{12}{20} = 0.6`], ['Akım ve güç, etkin değerlerle (RMS).', r`I = \frac{220}{20} = 11\ \text{A},\qquad P = 11^2\times12 = 1452\ \text{W}`], ['Yükün admitansı.', r`Y = \frac{1}{12+j16} = \frac{12-j16}{400} \qquad = 0.03-j0.04\ \text{S}`], ['Kondansatör $+j\\omega C$ ekler. Bu, $+j0.04$ S olmalıdır.', r`C = \frac{0.04}{314.2} = 127\ \mu\text{F}`], ['Geriye 0.03 S\'lik bir iletkenlik kalır.', r`I = 220\times0.03 = 6.6\ \text{A}`]],
    check_note: 'Güç katsayısı 1 iken: $P/V = 1452/220 = 6.6$ A.',
    check: ({ sim, C }) => { const w = 100 * Math.PI, g = c => sim(`V1 VAC 0,0 0,4 ${220 * Math.SQRT2}
W 0,0 8,0
C1 C 4,0 4,4 ${c}u
Z1 Z 8,0 8,4 12+16j
W 0,4 8,4
GND 0,4`).ac(w); let lo = 1, hi = 300; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (g(m).s('V1')[1] < 0) lo = m; else hi = m; } const a = g(1e-9), s = a.s('Z1'); return [s[0] / C.abs(s), s[0], lo, C.abs(g(lo).i('V1')) / Math.SQRT2]; } },
  { level: 3, src: S('11.7'), title: 'Bağımlı kaynakla güç', text: r`Bağımlı kaynak, sağdaki düğüme $0.5I_o$ akımını basıyor. Ortalama güçleri bul.`,
    fig: 'I_s IAC 0,4 0,0 3 flip\nW 0,0 4,0\nL1 L 4,0 4,4 40 show="j40 Ω" name=""\nC1 C 4,0 9,0 0.1 show="−j10 Ω" name="" i="I_o"\nF1 F 9,4 9,0 0.5 sense=C1 show="0.5I_o"\nW 9,0 13,0\nR1 R 13,0 13,4 20\nW 0,4 13,4\nGND 0,4\nN 4,0 A t\nN 9,0 B t', alt: 'A düğümünde, toprağa j40 ohm ile 3 amperlik akım kaynağı, A\'dan B\'ye I_o taşıyan eksi j10 ohm, B\'ye 0.5 I_o veren bağımlı kaynak, B\'den toprağa 20 ohm',
    ask: [{ q: '$I_o$\'nun genliği kaçtır?', ans: 2.828, unit: 'A' }, { q: '20 Ω\'luk direnç ne kadar ortalama güç harcar?', ans: 180, unit: 'W' }, { q: 'Bağımsız kaynak ne kadar ortalama güç verir?', ans: 120, unit: 'W' }],
    hints: ['Dirençten $1.5I_o$ geçer, yani $V_B = 30I_o$.', '$V_A$\'yı iki yoldan yaz: kondansatör üzerinden ve $3-I_o$ taşıyan indüktör üzerinden.'],
    steps: [['B\'de KAY.', r`V_B = 20\times1.5\,I_o = 30\,I_o`], ['A\'dan B\'ye kondansatör var.', r`V_A = V_B-j10\,I_o \qquad = (30-j10)\,I_o`], ['3 A\'in kalanı indüktörden geçer.', r`V_A = j40\,(3-I_o)`], ['Eşitle ve düzenle.', r`(30-j10+j40)\,I_o = j120`], ['Çöz.', r`I_o = \frac{j120}{30+j30} = \frac{j4}{1+j} \qquad = 2+j2\ \text{A},\qquad |I_o| = 2.83\ \text{A}`], ['Direncin akımı $1.5\\times2.828 = 4.243$ A.', r`P_R = \tfrac12\times4.243^2\times20 \qquad = 180\ \text{W}`], ['Akım kaynağının gerilimi.', r`V_A = (30-j10)(2+j2) \qquad = 80+j40\ \text{V}`], ['Akımı gerçeldir, bu yüzden $V_A$\'nın yalnızca gerçel kısmı önemlidir.', r`P = \tfrac12\times80\times3 = 120\ \text{W}`]],
    check_note: 'Eksik 60 W bağımlı kaynaktan gelir: $\\frac12\\operatorname{Re}\\{V_B(0.5I_o)^*\\} = \\frac12\\times30\\times0.5\\times8 = 60$ W.',
    check: ({ sim, C }) => { const a = sim('I_s IAC 0,8 0,0 3\nW 0,0 4,0\nL1 L 4,0 4,8 40\nC1 C 4,0 9,0 0.1\nM1 AM 9,0 12,0\nF1 F 12,8 12,0 0.5 sense=M1\nW 12,0 16,0\nR1 R 16,0 16,8 20\nW 0,8 16,8\nGND 0,8').ac(1); return [C.abs(a.i('C1')), a.s('R1')[0], -a.s('I_s')[0]]; } },
  { level: 3, src: S('11.12'), title: 'Yükü devreye uydurmak', text: r`$Z_L$ yükü, mümkün olan en büyük ortalama gücü almalı.`,
    fig: 'I_s IAC 0,4 0,0 4 flip\nW 0,0 4,0\nR1 R 4,0 4,4 60\nL1 L 4,0 9,0 80 show="j80 Ω" name=""\nC1 C 9,0 9,4 0.02 show="−j50 Ω" name=""\nW 9,0 13,0\nP 13,0 a r\nW 0,4 13,4\nP 13,4 b r', alt: '60 ohma paralel 4 amperlik akım kaynağı, sonra seri j80 ohm, a ve b uçları arasında eksi j50 ohm',
    ask: [{ q: 'Açık devre geriliminin genliği kaçtır?', ans: 178.9, unit: 'V' }, { q: 'En iyi $Z_L$\'nin gerçel kısmı kaçtır?', ans: 33.33, unit: 'Ω' }, { q: 'En iyi $Z_L$\'nin sanal kısmı kaçtır?', ans: 66.67, unit: 'Ω' }, { q: 'En büyük ortalama güç kaçtır?', ans: 120, unit: 'W' }],
    hints: ['Akım kaynağını ve 60 Ω\'u bir gerilim kaynağına çevir.', 'En iyi yük, $Z_{th}$\'nin eşleniğidir.'],
    steps: [['Kaynak dönüşümü: $4\\times60 = 240$ V, 60 Ω ile seri.', r`Z_1 = 60+j80\ \Omega`, 'V1 VAC 0,0 0,4 240 flip name=""\nZ_1 Z 0,0 5,0 60+80j name=""\nC1 C 5,0 5,4 0.02 show="−j50 Ω" name=""\nW 5,0 9,0\nP 9,0 a r\nW 0,4 9,4\nP 9,4 b r', 'Kaynak dönüşümünden sonra'], ['Bölücü.', r`|V_{th}| = 240\times\frac{50}{|60+j30|} \qquad = \frac{12000}{67.08} \qquad = 178.9\ \text{V}`], ['Kaynak kapalıyken empedans.', r`Z_{th} = \frac{(60+j80)(-j50)}{60+j30} \qquad = \frac{4000-j3000}{60+j30}`], ['Payı ve paydayı $60-j30$ ile çarp.', r`Z_{th} = \frac{150000-j300000}{4500} \qquad = 33.3-j66.7\ \Omega`], ['En iyi yük eşleniktir.', r`Z_L = 33.3+j66.7\ \Omega`], ['Gücü. $178.9^2 = 32000$.', r`P_{max} = \frac{32000}{8\times33.33} = 120\ \text{W}`]],
    check_note: 'Kaynak, doğrudan uydurulmuş herhangi bir yüke en çok $\\frac{4^2\\times60}{8} = 120$ W verebilirdi. Kayıpsız $j80$ ve $-j50$ elemanları bu sınırı değiştirmez, bu yüzden iki sayı aynıdır.',
    check: ({ sim, C }) => { const v = sim().ac(1).v('a', 'b'), z = sim().z(1, 'a', 'b'); const p = sim(`I_s IAC 0,4 0,0 4
W 0,0 4,0
R1 R 4,0 4,4 60
L1 L 4,0 9,0 80
C1 C 9,0 9,4 0.02
W 9,0 13,0
Z1 Z 13,0 13,4 ${z[0]}+${-z[1]}j
W 0,4 13,4
GND 0,4`).ac(1).s('Z1')[0]; return [C.abs(v), z[0], -z[1], p]; } },
]);
})();
