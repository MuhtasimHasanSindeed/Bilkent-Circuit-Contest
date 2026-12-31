/* Generated from ../t6.book.js by tools/i18n.mjs. Do not edit. */
(function () {
const r = String.raw;
const S = s => 'Alexander & Sadiku\'dan uyarlandı, Problem ' + s, PI = Math.PI;
/* bisection: f positive on the lo side */
const root = (lo, hi, f) => { for (let k = 0; k < 70; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
BCC.book('t6', [
  { level: 1, src: S('14.31'), title: 'İki kondansatörlü bir paralel devre', text: 'Devre, a ve b uçlarından bir akım kaynağıyla besleniyor (çizilmedi).',
    fig: 'P 0,0 a l\nP 0,6 b l\nW 0,0 11,0\nL1 L 3,0 3,6 10m\nR1 R 7,0 7,6 20k\nC1 C 11,0 11,3 12n\nC2 C 11,3 11,6 60n\nW 0,6 11,6', alt: 'a ve b uçları arasında 10 milihenri, 20 kiloohm ve seri bağlı 12 ile 60 nanofarad, hepsi paralel',
    ask: [{ q: 'Rezonans frekansı $\\omega_0$ kaçtır?', ans: 100, unit: 'krad/s' }, { q: '$Q$ kaçtır?', ans: 20, unit: '' }, { q: 'Bant genişliği kaçtır?', ans: 5, unit: 'krad/s' }],
    hints: ['Önce kondansatörleri birleştir. Seri bağlılar.'],
    steps: [['Seri kondansatörler.', r`C = \frac{12\times60}{72} = 10\ \text{nF}`], ['Rezonans.', r`\omega_0 = \frac{1}{\sqrt{0.01\times10^{-8}}} \qquad = 10^5\ \text{rad/s}`], ['Paralel devre: direnç bölü reaktans.', r`Q = \frac{R}{\omega_0L} = \frac{20\,000}{1000} = 20`], ['Bant genişliği.', r`B = \frac{\omega_0}{Q} = 5000\ \text{rad/s}`]],
    check_note: '$\\frac{1}{RC} = \\frac{1}{20\\,000\\times10^{-8}} = 5000$ rad/s.',
    check: ({ sim, C }) => { const s = sim(), z = w => s.z(w, 'a', 'b'), w0 = root(3e4, 4e5, w => z(w)[1]), g = w => C.abs(z(w)) - C.abs(z(w0)) / Math.SQRT2, B = root(w0, 4e5, g) - root(w0, 3e4, g); return [w0 / 1e3, w0 / B, B / 1e3]; } },
  { level: 1, src: S('14.39'), title: 'Hangi tür filtre?', text: 'Çıkış, indüktörün gerilimi.',
    fig: 'V_i VAC 0,0 0,4 1 flip name="" show="V_i"\nR1 R 0,0 5,0 300\nL1 L 5,0 5,4 50m v="V_o\u00a0"\nW 0,4 5,4\nGND 0,4\nN 5,0 A t show=""', alt: 'Giriş V_i, seri 300 ohm, çıkış 50 milihenrinin uçlarında',
    ask: [{ q: 'Bu devre nedir?', options: ['alçak geçiren', 'yüksek geçiren', 'bant geçiren'], answer: 1, why: 'Düşük frekanslarda indüktör teldir, bu yüzden çıkış sıfırdır. Yüksek frekanslarda açık devredir, bu yüzden çıkış girişe eşittir.', wrong: ['Bir telin uçları arasındaki gerilim kaçtır?', '', 'Tek bir enerji depolayan eleman iki ucu birden durduramaz.'] }, { q: 'Kesim frekansı kaç Hz\'tir?', ans: 954.9, unit: 'Hz' }, { q: 'Kesim frekansının yarısında $|H|$ kaçtır?', ans: 0.4472, unit: '' }],
    hints: ['L yerine önce tel, sonra açık devre koy.'],
    steps: [['Düşük frekanslar: L teldir, $V_o=0$. Yüksek frekanslar: L açık devredir, $V_o=V_i$. Yüksek geçiren.'], ['Kesim.', r`\omega_c = \frac RL = \frac{300}{0.05} \qquad = 6000\ \text{rad/s},\qquad f_c = 955\ \text{Hz}`], ['$\\omega/\\omega_c = 0.5$ ile.', r`|H| = \frac{0.5}{\sqrt{1+0.25}} = 0.447`]],
    check: ({ sim, C }) => { const s = sim(), g = f => C.abs(s.ac(2 * PI * f).v('A')), fc = root(10, 1e5, f => Math.SQRT1_2 - g(f)); return [g(1) < .1 && g(1e6) > .9 ? 1 : 0, fc, g(fc / 2)]; } },
  { level: 2, src: S('14.30'), title: 'Bir tank devresi', text: 'Tel direnci olan bir bobin, bir kondansatörle paralel bağlı. Rezonansta gerilim ile kaynak akımı aynı fazda.',
    fig: 'I_s IAC 0,6 0,0 30m flip\nW 0,0 10,0\nL1 L 5,0 5,3 20m\nR1 R 5,3 5,6 60\nC1 C 10,0 10,6 2u v="V\u00a0"\nW 0,6 10,6\nGND 0,6\nN 5,0 A t show=""', alt: '30 miliamperlik kaynak, 60 ohmla seri 20 milihenrilik bobin, buna paralel 2 mikrofarad',
    ask: [{ q: 'Rezonans frekansı kaçtır?', ans: 4000, unit: 'rad/s' }, { q: 'Orada $V$\'nin genliği kaçtır?', ans: 5, unit: 'V' }, { q: 'Kondansatör akımının genliği kaçtır?', ans: 40, unit: 'mA' }],
    hints: ['$\\omega_r^2 = \\frac{1}{LC}-\\left(\\frac rL\\right)^2$. Unuttuysan $Y$\'nin sanal kısmını sıfıra eşitle.'],
    steps: [['İki terim.', r`\frac{1}{LC} = \frac{1}{0.02\times2\times10^{-6}} = 2.5\times10^7,\qquad \Bigl(\frac rL\Bigr)^2 = 3000^2 = 9\times10^6`], ['Rezonans.', r`\omega_r = \sqrt{1.6\times10^7} \qquad = 4000\ \text{rad/s}`], ['Rezonanstaki empedans.', r`Z = \frac{L}{rC} = \frac{0.02}{60\times2\times10^{-6}} \qquad = 166.7\ \Omega`], ['Gerilim.', r`|V| = 0.03\times166.7 = 5\ \text{V}`], ['Kondansatör akımı.', r`|I_C| = 5\times4000\times2\times10^{-6} \qquad = 40\ \text{mA}`]],
    check_note: 'Bobin: $|60+j80| = 100\\ \\Omega$, yani 50 mA. Bunun 30 mA\'lik (aynı fazda) ve 40 mA\'lik (geride) kısımları kaynakla ve kondansatörle uyuşuyor.',
    check: ({ sim, C }) => { const s = sim(), w = root(500, 2e4, x => s.ac(x).v('A')[1]), a = s.ac(w); return [w, C.abs(a.v('A')), C.abs(a.i('C1')) * 1e3]; } },
  { level: 2, src: S('14.28'), title: 'Verilerinden bir paralel devre kurmak', text: r`Paralel bir RLC devresinin rezonanstaki admitansı 0.5 mS, $Q = 50$ ve $\omega_0 = 200$ krad/s olacak.`,
    fig: 'P 0,0 "" l\nP 0,4 "" l\nW 0,0 11,0\nR1 R 3,0 3,4 R name=""\nL1 L 7,0 7,4 L name=""\nC1 C 11,0 11,4 C name=""\nW 0,4 11,4', alt: 'İki uç arasında paralel bağlı R, L ve C',
    ask: [{ q: '$R$ kaçtır?', ans: 2, unit: 'kΩ' }, { q: '$L$ kaçtır?', ans: 0.2, unit: 'mH' }, { q: '$C$ kaçtır?', ans: 125, unit: 'nF' }, { q: 'Alt yarı güç frekansı kaçtır?', ans: 198, unit: 'krad/s', tol: 0.005 }],
    hints: ['Rezonansta yalnızca $R$ kalır.', '$Q$ büyük: yarı güç frekansları $\\omega_0\\pm B/2$ olur.'],
    steps: [['Rezonansta $Y = 1/R$.', r`R = \frac{1}{0.5\times10^{-3}} = 2\ \text{k}\Omega`], ['$Q = R/(\\omega_0L)$\'den.', r`L = \frac{2000}{50\times200\,000} = 0.2\ \text{mH}`], ['$Q = \\omega_0RC$\'den.', r`C = \frac{50}{200\,000\times2000} \qquad = 125\ \text{nF}`], ['Bant genişliği.', r`B = \frac{200}{50} = 4\ \text{krad/s}`], ['Alt yarı güç frekansı.', r`\omega_1\approx200-2 = 198\ \text{krad/s}`]],
    check_note: '$L\\,C = 2\\times10^{-4}\\times1.25\\times10^{-7} = 2.5\\times10^{-11}$ ve $1/\\sqrt{LC} = 200$ krad/s.',
    check: ({ sim, C }) => { const w0 = 2e5, mk = L => sim(`R1 R 0,0 0,4 2k
W 0,0 8,0
L1 L 4,0 4,4 ${L}m
C1 C 8,0 8,4 ${1e12 / (w0 * w0 * L)}n
W 0,4 8,4
GND 0,4
N 0,0 A`), half = (L, b) => { const s = mk(L); return root(w0, b, w => C.abs(s.z(w, 'A', '0')) - 2000 / Math.SQRT2); }, L = root(.01, 5, x => half(x, 2e4) - half(x, 2e6) + w0 / 50 > 0 ? 1 : -1); return [C.abs(mk(L).z(w0, 'A', '0')) / 1e3, L, 1e12 / (w0 * w0 * L), half(L, 2e4) / 1e3]; } },
  { level: 2, src: S('14.42'), title: 'Verilen iki frekans arasında bant geçiren', text: 'Seri RLC\'li bir bant geçirenin (çıkış $R$\'nin uçlarında) yarı güç frekansları 20 kHz ve 22 kHz olacak. Elde 1 nF\'lik bir kondansatör var.',
    fig: 'V_i VAC 0,0 0,4 V_i flip name=""\nL1 L 0,0 4,0 L name=""\nC1 C 4,0 8,0 1n name=""\nR1 R 8,0 8,4 R name="" v="V_o\u00a0"\nW 0,4 8,4', alt: 'Seri L, 1 nanofarad ve R, çıkış R\'nin uçlarında',
    ask: [{ q: 'Merkez frekansı $f_0$ kaçtır?', ans: 20.98, unit: 'kHz', tol: 0.001 }, { q: '$Q$ kaçtır?', ans: 10.49, unit: '' }, { q: '$L$ kaçtır?', ans: 57.57, unit: 'mH' }, { q: '$R$ kaçtır?', ans: 723.4, unit: 'Ω' }],
    hints: ['Merkez, tam olarak ortalama değildir: $f_0 = \\sqrt{f_1f_2}$.', '$B = R/L$\'nin birimi rad/s\'dir.'],
    steps: [['Merkez frekansı.', r`f_0 = \sqrt{20\times22} = 20.98\ \text{kHz}`], ['Kalite katsayısı.', r`Q = \frac{20.98}{2} = 10.49`], ['İndüktör, rezonans koşulundan.', r`L = \frac{1}{(2\pi\times20\,976)^2\times10^{-9}} \qquad = 57.6\ \text{mH}`], ['Direnç, bant genişliğinden.', r`R = 2\pi\times2000\times0.05757 \qquad = 723\ \Omega`]],
    check_note: '$\\omega_0L = 131\\,800\\times0.0576 = 7588\\ \\Omega$ ve $7588/723 = 10.5 = Q$.',
    check: ({ sim, C }) => { const g = (R, L, f) => C.abs(sim(`V1 VAC 0,0 0,4 1
L1 L 0,0 4,0 ${L}m
C1 C 4,0 8,0 1n
R1 R 8,0 8,4 ${R}
W 0,4 8,4
GND 0,4
N 8,0 A`).ac(2 * PI * f).v('A')); /* equal gain at both ends fixes L, the value 0.707 fixes R */ const L = root(40, 80, x => g(700, x, 22000) - g(700, x, 20000)), R = root(50, 5000, x => Math.SQRT1_2 - g(x, L, 20000)), f0 = 1 / (2 * PI * Math.sqrt(L * 1e-12)); return [f0 / 1e3, f0 / 2000, L, R]; } },
  { level: 2, src: S('14.25'), title: 'İki indüktörle aynı fazda', text: r`Bir frekansta $i$ akımı kaynak gerilimiyle aynı fazdadır.`,
    fig: 'V_s VAC 0,0 0,4 10 flip\nL1 L 0,0 4,0 5m i="i"\nC1 C 4,0 8,0 1u\nR1 R 8,0 8,4 100\nW 8,0 12,0\nL2 L 12,0 12,4 10m\nW 0,4 12,4', alt: '10 voltluk kaynak, seri 5 milihenri ve 1 mikrofarad, sonra 10 milihenriyle paralel 100 ohm',
    ask: [{ q: 'Bu açısal frekans kaçtır?', ans: 10, unit: 'krad/s' }, { q: 'Orada giriş empedansı kaçtır?', ans: 50, unit: 'Ω' }, { q: '$i$\'nin genliği kaçtır?', ans: 200, unit: 'mA' }, { q: 'Direnç ne kadar ortalama güç alır?', ans: 1, unit: 'W' }],
    hints: ['Paralel çifti $a+jb$ biçiminde yaz.', 'Sayılar küçülsün diye $w = \\omega/10^4$ al. $w^2$ için ikinci dereceden bir denklem çıkar.'],
    steps: [['$w = \\omega/10^4$ olsun. Ohm cinsinden $L_1$ için $j50w$, $C_1$ için $-j\\frac{100}{w}$, $L_2$ için $j100w$. Paralel çift:', r`\frac{100\cdot j100w}{100+j100w} = \frac{j100w}{1+jw} \qquad = \frac{100w^2+j100w}{1+w^2}`], ['Sanal kısımların toplamı sıfır olmalı.', r`50w-\frac{100}{w}+\frac{100w}{1+w^2} = 0`], ['$\\frac{w(1+w^2)}{50}$ ile çarp.', r`w^2(1+w^2)-2(1+w^2)+2w^2 \qquad = 0`], ['Düzenle.', r`w^4+w^2-2 = 0 \qquad \Rightarrow\; (w^2-1)(w^2+2) = 0`], ['Yalnızca $w=1$ mümkündür.', r`\omega = 10^4\ \text{rad/s}`], ['Geriye kalan gerçel kısım.', r`Z = \frac{100}{2} = 50\ \Omega`, 'V_s VAC 0,0 0,4 10 flip\nZ_1 Z 0,0 5,0 -50j\nZ_2 Z 5,0 5,4 50+50j\nW 0,4 5,4', 'Bu frekansta seri çiftin empedansı eksi j50 ohm, paralel çiftinki 50 artı j50 ohm'], ['Akım.', r`|I| = \frac{10}{50} = 200\ \text{mA}`], ['Yalnızca direnç ortalama güç alır, bu yüzden gücün hepsi ona gider.', r`P = \tfrac12\times10\times0.2 = 1\ \text{W}`]],
    check_note: 'Çiftin geriliminin genliği $0.2\\times|50+j50| = 14.14$ V\'tur ve $14.14^2/(2\\times100) = 1$ W eder. Bu gerilim, kaynak geriliminden büyüktür.',
    check: ({ sim, C }) => { const s = sim(), w = root(2e3, 5e4, x => s.ac(x).i('L1')[1]), a = s.ac(w), i = C.abs(a.i('L1')); return [w / 1e3, 10 / i, i * 1e3, a.s('R1')[0]]; } },
  { level: 3, src: S('14.47'), title: 'Bölücünün arkasında bant durduran', text: 'Çıkış, seri L ve C çiftinin uçlarındaki gerilim.',
    fig: 'V_i VAC 0,0 0,6 9 flip name="" show="V_i"\nR1 R 0,0 4,0 60\nR2 R 4,0 4,6 30\nW 4,0 9,0\nC1 C 9,0 9,3 0.05u\nL1 L 9,3 9,6 2m\nW 9,0 12,0\nP 12,0 "" r\nW 0,6 12,6\nP 12,6 "" r\nT 12.8,3 "V_o"\nGND 0,6\nN 9,0 A t show=""', alt: 'Giriş 60 ohm üzerinden, 30 ohm toprağa, çıkışın uçlarında seri bağlı 0.05 mikrofarad ve 2 milihenri',
    ask: [{ q: 'Hangi $\\omega$ tamamen yok edilir?', ans: 100, unit: 'krad/s' }, { q: 'Bu frekanstan çok uzakta $|H|$ kaçtır?', ans: 0.3333, unit: '' }, { q: 'Çentiğin bant genişliği kaçtır?', ans: 10, unit: 'krad/s' }, { q: r`Girişin genliği 9 V. Alt yarı güç frekansında çıkış genliği kaçtır?`, ans: 2.121, unit: 'V' }],
    hints: ['Kaynak ile iki direncin yerine Thévenin eşdeğerini koy.', 'Bant genişliği $R/L$\'dir. L, C çifti hangi $R$\'yi görür?'],
    steps: [['Çiftin empedansı kendi rezonansında sıfırdır.', r`\omega_0 = \frac{1}{\sqrt{2\times10^{-3}\times5\times10^{-8}}} \qquad = 10^5\ \text{rad/s}`], ['Sol tarafın Thévenin eşdeğeri.', r`V_{th} = \frac{30}{90}\,V_i = \frac{V_i}{3},\qquad R_{th} = \frac{60\times30}{90} = 20\ \Omega`, 'V_t VAC 0,0 0,6 ⅓V_i flip name=""\nR1 R 0,0 5,0 20\nC1 C 5,0 5,3 0.05u\nL1 L 5,3 5,6 2m\nW 0,6 5,6', '20 ohmluk Thévenin kaynağı ve L, C çifti'], ['$\\omega_0$\'dan çok uzakta çiftin empedansı büyüktür. Çıkış, açık devre gerilimidir.', r`|H| = \tfrac13`], ['Çiftin gördüğü dirençle bant genişliği.', r`B = \frac{R_{th}}{L} = \frac{20}{0.002} \qquad = 10^4\ \text{rad/s}`], ['Yarı güç frekansında: çok uzaktaki değerin 0.707 katı.', r`|V_o| = \frac{3}{\sqrt2} = 2.12\ \text{V}`]],
    check_note: 'Yarı güç frekanslarında çiftin reaktansının büyüklüğü 20 Ω\'dur. $\\omega_1 = 95.1$ krad/s\'de: $190.2-210.2 = -20\\ \\Omega$.',
    check: ({ sim, C }) => { const s = sim(), g = w => C.abs(s.ac(w).v('A')); let b = [9, 0]; for (let w = 9e4; w < 1.1e5; w += 50) { const v = g(w); if (v < b[0]) b = [v, w]; } const far = g(1e8), h = far / Math.SQRT2, w1 = root(1e4, b[1], w => g(w) - h), w2 = root(1e6, b[1], w => g(w) - h); return [b[1] / 1e3, far / 9, (w2 - w1) / 1e3, g(w1)]; } },
]);
})();
