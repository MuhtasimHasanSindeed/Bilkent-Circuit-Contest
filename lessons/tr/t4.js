/* Generated from ../t4.js by tools/i18n.mjs. Do not edit. */
(function () {
  const r = String.raw;
  const E = Math.exp, PI = Math.PI, C = Math.cos, N = Math.sin;
  /* measurements on simulated curves */
  const vc = (s, n = 'C1') => s.frames.map(f => f.vd(n));
  const slope0 = (t, y) => (-3 * y[0] + 4 * y[1] - y[2]) / (2 * (t[1] - t[0]));
  const ext = (t, y, k = 1) => { for (let j = 2; j < y.length - 1; j++) if ((y[j] - y[j - 1]) * (y[j + 1] - y[j]) <= 0 && y[j] !== y[j - 1] && !--k) { const a = y[j - 1], b = y[j], c = y[j + 1], d = a - 2 * b + c, u = d ? .5 * (a - c) / d : 0; return [t[j] + u * (t[1] - t[0]), b - .25 * (a - c) * u]; } return [NaN, NaN]; };
  const cross = (t, y, lv) => { for (let j = 1; j < y.length; j++) if ((y[j - 1] - lv) * (y[j] - lv) <= 0 && y[j - 1] !== lv) return t[j - 1] + (t[j] - t[j - 1]) * (y[j - 1] - lv) / (y[j - 1] - y[j]); return NaN; };
  /* fit y'' = -2a y' - b y, y measured from its final value: [alpha, w0^2] */
  const fit = (t, y0, fin, k1, k2) => { const y = y0.map(x => x - fin), h = t[1], f = k => [(y[k + 1] - 2 * y[k] + y[k - 1]) / h / h, (y[k + 1] - y[k - 1]) / 2 / h, y[k]], p = f(k1), q = f(k2), D = p[1] * q[2] - q[1] * p[2]; return [-(p[0] * q[2] - q[0] * p[2]) / D / 2, -(p[1] * q[0] - q[1] * p[0]) / D]; };
  const bis = (lo, hi, f) => { for (let k = 0; k < 14; k++) { const m = (lo + hi) / 2; if (f(m)) lo = m; else hi = m; } return (lo + hi) / 2; };
  const pts = (t, y, ky = 1) => t.map((x, k) => [x * 1e3, y[k] * ky]);
  const step = V => ({ val: t => (t >= 0 ? V : 0) });

  const ser = (R, L, Cc, V, v0 = 0) => `V1 V 0,0 0,4 ${V}
R1 R 0,0 4,0 ${R}
L1 L 4,0 8,0 ${L} ic=0
C1 C 8,0 8,4 ${Cc} ic=${v0}
W 0,4 8,4
GND 0,4`;
  const odd = (R1, L, R2, Cc) => `V1 V 0,0 0,4 1
R1 R 0,0 4,0 ${R1}
L1 L 4,0 8,0 ${L}
R2 R 8,0 8,4 ${R2}
W 8,0 12,0
C1 C 12,0 12,4 ${Cc}
W 0,4 12,4
GND 0,4`;
  const oddFig = (V, R1, L, R2, Cc) => `V1 V 0,0 0,4 ${V} flip name=""
R1 R 0,0 4,0 ${R1}
L1 L 4,0 8,0 ${L} i="i"
R2 R 8,0 8,4 ${R2}
W 8,0 13,0
C1 C 13,0 13,4 ${Cc} v="v "
W 0,4 13,4`;
  const FIRST = 'V1 V 0,0 0,6 20 flip name=""\nR1 R 0,0 4,0 1k\nR2 R 4,0 4,3 1k\nS1 SW 4,3 4,6 state=open at=0 name="S" show="t = 0"\nL1 L 4,0 9,0 0.2 i="i_L" iat=b\nC1 C 9,0 9,6 0.5u v="v_C\u00a0"\nW 9,0 14,0\nR3 R 14,0 14,6 4k\nW 0,6 14,6\nGND 0,6\nN 4,0 A t';

BCC.lesson({
  id: 't4',
  intro: 'Artık RLC devresinde bir kaynak var. Yeni bir şey gerekmediğini göreceksin: cevap, son değer artı geçen derste gördüğün doğal tepkidir. Asıl iş ilk anda ve önündeki devrenin türünü tanımaktadır.',
  goals: [
    r`Yeniden çizilmiş devrelerden $0^+$ anındaki değerleri **ve eğimleri**, ayrıca son değerleri bulmak`,
    'Basamak tepkisinin son değer artı doğal tepki olduğunu kanıtlamak',
    'Seri ve paralel RLC devrelerinin basamak tepkisini üç durumda da yazmak',
    'Aşımı, tepe zamanını ve yerleşme süresini hesaplamak',
    'Sönümü devreden okumak: L ve C hangi R\'yi görüyor?',
    'Enerji depolayan iki elemanı olan her devreyi, iki durum denklemi yazıp birleştirerek çözmek',
    'Bir darbeyi iki basamak olarak ele almak',
  ],
  prereqs: [
    { title: 'Doğal tepkinin üç biçimi', body: [
      r`[RLC devrelerinde doğal tepki](#/lesson/t3) dersinden. $x''+2\alpha x'+\omega_0^2x = 0$ denklemine uyan kaynaksız bir devrenin üç biçimi vardır. Üs işareti eğim demektir: $x' = \frac{dx}{dt}$.`,
      { table: [['Durum', 'Doğal tepki'], [r`aşırı, $\alpha>\omega_0$`, r`$A_1e^{s_1t}+A_2e^{s_2t}$, $\;s = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}$`], [r`kritik, $\alpha=\omega_0$`, r`$(B_1+B_2t)\,e^{-\alpha t}$`], [r`az, $\alpha<\omega_0$`, r`$e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)$, $\;\omega_d = \sqrt{\omega_0^2-\alpha^2}$`]] },
      r`$x_0$ böyle bir eğrinin başlangıç değeri, $x_0'$ de başlangıç eğimi olsun. O zaman alttaki iki satırda da $B_1 = x_0$ olur. Kritik durumda $B_2 = x_0'+\alpha x_0$, az sönümlü durumda $B_2 = (x_0'+\alpha x_0)/\omega_d$ olur.`,
      r`Seri: $\alpha = \frac{R}{2L}$. Paralel: $\alpha = \frac{1}{2RC}$. İkisinde de: $\omega_0 = \frac{1}{\sqrt{LC}}$.`,
      { ask: { q: r`$x_0 = -8$, $x_0' = 0$, $\alpha = 3$ s⁻¹, $\omega_d = 4$ rad/s. $B_2$ kaçtır?`, ans: -6, unit: '', why: r`$(0+3\times(-8))/4 = -6$.` } },
    ] },
    { title: 'Basamak nedir?', body: [
      r`**Basamak**, $t=0$'da aniden değişen ve sonra öyle kalan bir kaynak değeridir. Anahtarla bağlanan bir pil bir basamaktır. Kitaplar $t=0$'dan önce 0, sonra 1 olan fonksiyonu $u(t)$ ile gösterir. Yani “$12\,u(t)$ V”, önce 0 V, sonra 12 V demektir.`,
      { plot: { x: [-2, 4], y: [0, 14], xl: 't (ms)', yl: 'kaynak (V)', height: 220, alt: 'Sıfır anında sıfırdan 12 volta çıkan bir basamak', series: [{ pts: [[-2, 0], [0, 0], [0, 12], [4, 12]], c: 1 }] } },
      r`$12\,u(-t)$ bunun tersidir: önce 12 V, sonra 0 V. Unutma: 0 V'luk gerilim kaynağı bir **tel**, 0 A'lik akım kaynağı bir **boşluktur**.`,
    ] },
    { title: 'Bir eğrinin tepesi nerede?', body: [
      'Düzgün bir eğrinin tepesinde eğim sıfırdır. Tepeden önce pozitif, sonra negatiftir. Maksimum veya minimum bulmak için eğimi al, sıfıra eşitle, $t$\'yi çöz ve bu $t$\'yi eğride yerine koy.',
      { derive: [
        [r`x = 10\,(e^{-t}-e^{-4t})`, 'Sıfırdan başlayan, yükselen ve yeniden düşen bir örnek.'],
        [r`x' = 10\,(-e^{-t}+4e^{-4t})`, r`$e^{st}$'nin eğimi $s\,e^{st}$'dir.`],
        [r`e^{-t} = 4e^{-4t}`, 'Eğimi sıfıra eşitle.'],
        [r`e^{3t} = 4\;\Rightarrow\;t = \tfrac13\ln4 = 0.462`, r`$e^{4t}$ ile çarp ve logaritma al.`],
        [r`x = 10\,(0.630-0.157) = 4.72`, 'Yerine koy.'],
      ] },
      { ask: { q: r`$t\,e^{-5t}$ hangi $t$ değerinde tepeye ulaşır?`, ans: 0.2, unit: '', why: r`Eğim $(1-5t)e^{-5t}$'dir. $t = 1/5$ için sıfır olur.` } },
    ] },
    { title: 'Kaynakları kapatma, Thévenin ve Norton', body: [
      '- Bir gerilim kaynağını **kapatmak** için yerine bir tel koy. Bir akım kaynağını kapatmak için onu devreden çıkar. Bağımlı kaynaklar kalır.\n- Dirençlerden ve kaynaklardan oluşan her devre, iki ucundan bakınca $R_{th}$ ile seri bir $V_{th}$ gibi ya da $R_{th}$ ile paralel bir $I_N = V_{th}/R_{th}$ gibi davranır. Bkz. [Eşdeğer devreler ve ölçme](#/lesson/s4).\n- Tek bir kondansatör veya tek bir indüktör için $R_{th}$ zaman sabitini verir. Bkz. [Birinci dereceden devreler](#/lesson/t2). Bu derste aynı fikir sönümü verecek.',
    ] },
  ],
  sections: [
    { title: 'İlk an ve o andaki eğimler', body: [
      'İkinci dereceden bir devre için iki başlangıç sayısı gerekir: bir değer ve bir eğim. Puanların çoğu bunları bulurken kaybedilir. Dört bilgi bütün işi görür.',
      { key: r`**Anahtarlama anında**

1. $v_C(0^+) = v_C(0^-)$. Kondansatör gerilimi sıçramaz.
2. $i_L(0^+) = i_L(0^-)$. İndüktör akımı sıçramaz.
3. $\dfrac{dv_C}{dt}(0^+) = \dfrac{i_C(0^+)}{C}$
4. $\dfrac{di_L}{dt}(0^+) = \dfrac{v_L(0^+)}{L}$` },
      '3. ve 4. bilgi, eleman yasalarının tersten okunmuş hâlidir. Eğim sorusunu bir akım veya gerilim sorusuna çevirirler. Onu da bir **dirençli devrede** KAY ve KGY ile bulabilirsin:',
      { table: [['Çizim', 'Kondansatör', 'İndüktör'], [r`**önce**, $0^-$`, 'boşluk', 'tel'], [r`**başlangıç**, $0^+$`, r`gerilim kaynağı $v_C(0^-)$`, r`akım kaynağı $i_L(0^-)$`], [r`**son**, $\infty$`, 'boşluk', 'tel']] },
      { example: 'değerler, eğimler ve son', text: 'Anahtar uzun süredir açık ve $t=0$\'da kapanıyor. $0^+$ anında $i_L$\'yi, $v_C$\'yi, bunların eğimlerini ve $v_A$\'nın eğimini bul. Sonra son değerleri bul.', fig2: FIRST, alt: '20 volt, 1 kiloohm ile A düğümüne. A\'dan toprağa anahtarla seri 1 kiloohmluk direnç. A\'dan 0.2 henrylik indüktörle, toprağa paralel 0.5 mikrofarad ve 4 kiloohm bulunan bir düğüme', steps: [
        ['**Önce.** İndüktör bir tel, kondansatör bir boşluk. $1+4 = 5$ kΩ\'luk tek çevre.', r`i_L(0^-) = \frac{20}{5} = 4\ \text{mA},\qquad v_C(0^-) = 4\times4 = 16\ \text{V}`, 'V1 V 0,0 0,4 20 flip name=""\nR1 R 0,0 4,0 1k\nW 4,0 8,0\nCo OPEN 8,0 8,4 v="v_C"\nW 8,0 12,0\nR3 R 12,0 12,4 4k i="i_L"\nW 0,4 12,4', 'Önce: 20 volt, 1 kiloohm ve 4 kiloohm tek çevrede, kondansatör açık devre'],
        ['**Başlangıç.** Anahtar kapandı. İndüktörü 4 mA\'lik bir akım kaynağı, kondansatörü 16 V\'luk bir gerilim kaynağı olarak çiz.', '', 'V1 V 0,0 0,4 20 flip name=""\nR1 R 0,0 4,0 1k\nR2 R 4,0 4,4 1k\nIL I 4,0 9,0 4m name="i_L"\nVc V 9,0 9,4 16 name="v_C"\nW 9,0 14,0\nR3 R 14,0 14,4 4k\nW 0,4 14,4\nN 4,0 A t', 'Sıfır artı anında: indüktör 4 miliamperlik, kondansatör 16 voltluk bir kaynak'],
        ['A\'da KAY, mA ve kΩ ile.', r`\frac{20-v_A}{1} = \frac{v_A}{1}+4\;\Rightarrow\;v_A(0^+) = 8\ \text{V}`],
        ['Demek ki $v_A$ 16 V\'tan 8 V\'a sıçradı. Şimdi indüktör gerilimi; +, akımın girdiği tarafta.', r`v_L = v_A-v_C = 8-16 = -8\ \text{V}`],
        ['Akımın eğimi.', r`\frac{di_L}{dt}(0^+) = \frac{-8}{0.2} \qquad = -40\ \text{A/s} = -40\ \text{mA/ms}`],
        ['Kondansatörün düğümünde KAY. 4 mA gelir, 4 kΩ da $16/4 = 4$ mA alır.', r`i_C(0^+) = 4-4 = 0\;\Rightarrow\;\frac{dv_C}{dt}(0^+) = 0`],
        ['**Başka bir büyüklüğün eğimi.** A\'daki KAY denklemi her an geçerlidir, bu yüzden iki tarafın da eğimini al.', r`-v_A' = v_A'+i_L'\;\Rightarrow\;v_A' = -\tfrac12i_L'`],
        ['1 kΩ × 1 mA = 1 V ile:', r`\frac{dv_A}{dt}(0^+) = 20\ \text{V/ms}`],
        ['**Son.** İndüktör bir tel, kondansatör bir boşluk. A\'nın solunun Thévenin eşdeğeri: 10 V ve 0.5 kΩ.', r`i_L(\infty) = \frac{10}{4.5} = 2.22\ \text{mA},\qquad v_C(\infty) = 8.89\ \text{V}`],
      ] },
      { trap: r`3. bilgi için kondansatör **akımı**, 4. bilgi için indüktör **gerilimi** gerekir. $i_L$ sıçramaz ama hemen değişmeye başlayabilir. “Sıçramaz” demek “eğimi sıfır” demek değildir.` },
      { trap: r`Eğim için $v_L$'nin son değerini veya eski değerini kullanma. Anahtarlamadan önce $v_L = 0$ idi. $0^+$ anında ise $-8$ V oldu.` },
      { ask: { q: r`10 V'luk bir pil, $t=0$'da hepsi seri olan R = 100 Ω, L = 50 mH ve boş bir C'ye bağlanıyor. $0^+$ anında $\frac{di}{dt}$ kaçtır?`, ans: 200, unit: 'A/s', why: r`Henüz akım yok, yani $R$'nin gerilimi yok. $C$'nin gerilimi de yok. 10 V'un tamamı $L$'nin üzerinde: $10/0.05 = 200$ A/s.` } },
      { ask: { q: 'Aynı devrede kondansatör geriliminin $0^+$ anındaki eğimi kaçtır?', ans: 0, unit: 'V/s', why: 'Kondansatör akımı indüktör akımıdır ve o hâlâ sıfırdır.' } },
    ] },
    { title: 'Basamak tepkisi = son değer + doğal tepki', body: [
      'Seri devreyi al ve bir $V$ kaynağına bağla.',
      { fig: 'V1 V 0,0 0,4 V flip name=""\nS1 SW 0,0 3,0 state=closed name="S"\nR1 R 3,0 7,0 R name="" i="i"\nL1 L 7,0 11,0 L name=""\nC1 C 11,0 11,4 C name="" v="v\u00a0"\nW 0,4 11,4', alt: 'V kaynağı, kapalı anahtar, R direnci, L indüktörü ve C kondansatörü tek çevrede; i akımı üst levhaya girer, v kondansatörün gerilimidir' },
      { derive: [
        [r`Ri+L\,\frac{di}{dt}+v = V`, 'KGY. Kaynaksız devreden tek fark sağdaki $V$\'dir.'],
        [r`\frac{d^2v}{dt^2}+2\alpha\,\frac{dv}{dt}+\omega_0^2\,v = \omega_0^2\,V`, r`$i = C\frac{dv}{dt}$ yaz ve daha önce olduğu gibi $LC$'ye böl. $\alpha = \frac{R}{2L}$ ve $\omega_0^2 = \frac{1}{LC}$.`],
      ], title: 'Kaynaklı denklem' },
      { h: 'Son değerden itibaren ölç' },
      r`Uzun süre sonra artık hiçbir şey değişmez. O zaman iki eğim de sıfırdır ve denklem $v(\infty) = V$ der. Bu, RC devresindeki yöntemi akla getirir: $v$'ye değil, **sona olan uzaklığa** bak.`,
      { derive: [
        [r`y = v-v(\infty)`, '$y$ uzaklığını tanımla. Negatif olabilir.'],
        [r`y' = v',\qquad y'' = v''`, r`$v(\infty)$ sabittir, bu yüzden eğimi yoktur.`],
        [r`y''+2\alpha y'+\omega_0^2\,(y+V) = \omega_0^2V`, r`$v = y+V$ yaz.`],
        [r`y''+2\alpha y'+\omega_0^2\,y = 0`, r`$\omega_0^2V$ sadeleşir. **Uzaklık, kaynaksız denkleme uyar.**`],
        [r`v(t) = v(\infty)+\text{doğal tepki}`, r`Yani $y$, bildiğimiz üç biçimden biridir.`],
      ], title: 'Kanıt' },
      { key: r`**Her DC basamak, her ikinci dereceden devre**

$x(t) = x(\infty)+x_n(t)$

$x_n$ aşırı, kritik veya az sönümlü biçimdedir. $\alpha$ ve $\omega_0$, bağımsız kaynakları kapatılmış devreden gelir.

Sabitleri **uzaklığın** başlangıcından bul: $x_n(0^+) = x(0^+)-x(\infty)$ ve $x_n'(0^+) = x'(0^+)$.` },
      r`Bu, yalnızca $v_C$ için değil, devredeki **her** gerilim ve akım için geçerlidir. Nedeni [RC devrelerinde geçici rejim](#/lesson/s6/3) dersindekiyle aynıdır: öbür her büyüklük, kaynaklardan gelen sabit bir kısım artı $v_C$ ve $i_L$'nin katlarıdır; ikisinin de üsleri aynıdır.`,
      { h: 'Çalışma sırası' },
      '1. Önce: $v_C(0^-)$, $i_L(0^-)$.\n2. Başlangıç: aradığın büyüklüğün değeri ve eğimi.\n3. Son: onun son değeri.\n4. Kaynaklar kapalı: $\\alpha$, $\\omega_0$, hangi durum.\n5. Sabitler, sona olan uzaklıktan.',
      { trap: r`Sabitleri doğrudan $v(0^+)$'ya göre bulma. Sabitler $x_n$'e aittir ve $x_n(0^+) = v(0^+)-v(\infty)$'dur. 0 V'tan başlayıp 12 V'ta biten bir devrede $x_n(0^+) = -12$ V olur.` },
      { ask: { q: r`$v(0^+) = 5$ V, $v(\infty) = 20$ V, $\frac{dv}{dt}(0^+) = 0$. Devre kritik sönümlü ve $\alpha = 100$ s⁻¹. $B_1$ kaçtır?`, ans: -15, unit: 'V', why: r`$B_1 = 5-20 = -15$ V.` } },
    ] },
    { title: 'Seri devrenin basamak tepkisi, üç kez', body: [
      r`Geçen dersin devresini bu kez 12 V'luk bir kaynakla kullanalım. $L = 0.5$ H, $C = 0.5$ µF, yani $\omega_0 = 2000$ rad/s. Devre başlangıçta durgun: $v(0) = 0$ ve $i(0) = 0$.`,
      { derive: [
        [r`v(\infty) = 12\ \text{V}`, 'Sonda akım akmaz, bu yüzden $R$ ve $L$\'nin gerilimi yoktur.'],
        [r`x_n(0^+) = 0-12 = -12\ \text{V}`, 'Başlangıçtaki uzaklık.'],
        [r`x_n'(0^+) = \frac{i(0^+)}{C} = 0`, 'İndüktör akımı sıfırda tutar.'],
      ], title: 'Üçü için de aynı olanlar' },
      { example: '2.5 kΩ, aşırı sönümlü', steps: [
        [r`$\alpha = 2500$ s⁻¹.`, r`s = -2500\pm1500 \qquad = -1000,\ -4000\ \text{s}^{-1}`],
        ['Uzaklığın sabitleri.', r`A_1+A_2 = -12,\qquad A_1+4A_2 = 0`],
        ['Çöz.', r`A_2 = 4,\qquad A_1 = -16`],
        ['Son değeri ekle.', r`v = 12-16\,e^{-1000t}+4\,e^{-4000t}\ \text{V}`],
      ] },
      { example: '2 kΩ, kritik sönümlü', steps: [
        [r`$\alpha = 2000$ s⁻¹ $= \omega_0$.`, r`B_1 = -12,\qquad B_2 = 0+2000\times(-12) = -24\,000`],
        ['Sonuç.', r`v = 12-(12+24\,000\,t)\,e^{-2000t}\ \text{V}`],
      ] },
      { example: '1.2 kΩ, az sönümlü', steps: [
        [r`$\alpha = 1200$ s⁻¹.`, r`\omega_d = \sqrt{2000^2-1200^2} = 1600\ \text{rad/s}`],
        ['Sabitler.', r`B_1 = -12,\qquad B_2 = \frac{0+1200\times(-12)}{1600} = -9`],
        ['Sonuç.', r`v = 12-e^{-1200t}(12\cos1600t+9\sin1600t)\ \text{V}`],
      ] },
      { plot: { x: [0, 6], y: [0, 15], xl: 't (ms)', yl: 'v (V)', alt: '12 volta giden üç basamak tepkisi. Az sönümlü olan 12 voltun üstüne çıkar ve geri döner.', series: [{ name: '1.2 kΩ, az', f: t => 12 - E(-1.2 * t) * (12 * C(1.6 * t) + 9 * N(1.6 * t)), c: 1 }, { name: '2 kΩ, kritik', f: t => 12 - (12 + 24 * t) * E(-2 * t), c: 2 }, { name: '2.5 kΩ, aşırı', f: t => 12 - 16 * E(-t) + 4 * E(-4 * t), c: 3 }], h: [{ y: 12, label: '' }] }, cap: 'Üçü de yatay başlar, çünkü akımın önce indüktörde büyümesi gerekir. İndüktörsüz bir RC devresi ise en dik eğimiyle başlardı.' },
      r`Bunları geçen dersin boşalma eğrileriyle karşılaştır. Her biri, $12$ eksi eski eğridir. Bu bir rastlantı değil: sona olan uzaklık aynı denkleme, aynı başlangıçla uyar.`,
      { video: 'rlc-step' },
      { h: 'Akım' },
      r`Ya sonuçtan $i = C\frac{dv}{dt}$ al ya da doğrudan $i$'yi çöz. Doğrudan yol için $i(\infty) = 0$, $i(0^+) = 0$ ve $\frac{di}{dt}(0^+) = \frac{v_L(0^+)}{L} = \frac{12}{0.5} = 24$ A/s eğimi gerekir. Az sönümlü durumda sonuç $i = \frac{24}{1600}\,e^{-1200t}\sin1600t = 15\,e^{-1200t}\sin1600t$ mA olur.`,
      { trap: r`Devre durgun başlamıyorsa ne eğri ne de yukarıdaki sabitler geçerlidir. $i(0)\ne0$ ise $v$'nin başlangıç eğimi $\frac{i(0)}{C}$'dir. Beş adımı yeniden uygula.` },
      { ask: { q: '2.5 kΩ\'luk devrede 1 ms anında $v$ kaçtır?', ans: 6.187, unit: 'V', why: r`$12-16e^{-1}+4e^{-4} = 12-5.886+0.073 = 6.19$ V.` } },
    ] },
    { title: 'Aşım, tepe zamanı, yerleşme', body: [
      r`Az sönümlü bir kondansatör gerilimi son değerini geçer. Ne kadar ve ne zaman? Durgun başlayan ve $V_f$'ye giden bir devre alalım.`,
      { derive: [
        [r`v = V_f\big[1-e^{-\alpha t}\big(\cos\omega_dt+\tfrac{\alpha}{\omega_d}\sin\omega_dt\big)\big]`, r`Geçen bölümün sonucu, harflerle: $B_1 = -V_f$ ve $B_2 = -\frac{\alpha}{\omega_d}V_f$.`],
        [r`v' = V_f\,e^{-\alpha t}\left(\tfrac{\alpha^2}{\omega_d}+\omega_d\right)\sin\omega_dt`, 'Çarpım kuralı. İki kosinüs terimi $+\\alpha\\cos$ ve $-\\alpha\\cos$ sadeleşir.'],
        [r`v' = V_f\,\frac{\omega_0^2}{\omega_d}\,e^{-\alpha t}\sin\omega_dt`, r`Çünkü $\alpha^2+\omega_d^2 = \omega_0^2$.`],
        [r`\sin\omega_dt = 0\;\Rightarrow\;t_p = \frac{\pi}{\omega_d}`, 'Başlangıçtan sonra eğim ilk kez açı $\\pi$ olunca sıfırlanır. Bu, yarım periyottur.'],
        [r`v(t_p) = V_f\left[1+e^{-\alpha\pi/\omega_d}\right]`, r`Bu anda kosinüs $-1$, sinüs 0'dır.`],
      ], title: 'İlk tepe' },
      { key: r`**Durgun başlangıçtan basamak, az sönümlü**

Tepe zamanı $\;t_p = \dfrac{\pi}{\omega_d}$

Aşım, basamağın kesri olarak: $\;p = e^{-\alpha\pi/\omega_d}$

En büyük değer $\;v_{max} = V_f\,(1+p)$` },
      r`Basamak $V_a$'dan $V_b$'ye gidiyorsa (öncesinde kalıcı durum varsa) tepe $V_b+p\,(V_b-V_a)$'dadır. Tepeden sonra $2t_p$'de uzaklığı $p^2$ olan bir çukur, $3t_p$'de $p^3$ olan bir tepe gelir ve böyle sürer. Her uç noktanın sona uzaklığı, bir öncekinin $p$ katıdır.`,
      { h: 'Sönüm yoksa' },
      r`$R = 0$ için $p = 1$ buluruz. Kondansatör $2V_f$'ye, yani kaynak geriliminin iki katına çıkar. Durgun bir başlangıç için mümkün olan en büyük değer budur.`,
      { h: 'Yerleşme' },
      r`Sona olan uzaklık $\pm M e^{-\alpha t}$ sınırları içinde kalır. Birinci dereceden devrelerdeki gibi $e^{-5}<\%1$'dir. Buna göre:`,
      { table: [['Durum', 'Yaklaşık yerleşme süresi'], ['az sönümlü', r`$5/\alpha$`], ['kritik', r`$7/\alpha$ ($t$ çarpanı süreyi biraz uzatır)`], ['aşırı sönümlü', r`$5/|s_1|$, $s_1$ yavaş kök`]] },
      { h: 'Sönüm oranı' },
      r`Aşım yalnızca $\zeta = \alpha/\omega_0$ (zeta) oranına, yani **sönüm oranına** bağlıdır. $\omega_d = \omega_0\sqrt{1-\zeta^2}$ olduğundan $p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ elde ederiz.`,
      { table: [[r`$\zeta$`, '0', '0.1', '0.2', '0.4', '0.6', '0.8', '1'], ['aşım', '%100', '%73', '%53', '%25', '%9.5', '%1.5', '0']] },
      { explore: { title: 'Basamağa biçim ver', live: false, text: r`$L = 0.5$ H ve $C = 0.5$ µF ile seri devre. Kaynak 12 V'a sıçrıyor. Kondansatör $v(0)$'dan, akımsız başlıyor. Eğriyi bir devre çözücü hesaplıyor.`, params: [{ k: 'R', label: 'Direnç', min: 0, max: 5000, step: 100, val: 500, unit: 'Ω' }, { k: 'v', label: 'Başlangıç gerilimi $v(0)$', min: 0, max: 12, step: 1, val: 0, unit: 'V' }],
        read: p => { const a = p.R, w2 = 4e6 - a * a, w = Math.sqrt(Math.max(w2, 0)); return w2 > 0 ? [[r`$\zeta$`, (a / 2000).toFixed(2)], ['Tepe zamanı', PI / w, 's'], ['Aşım', '%' + (100 * E(-a * PI / w)).toFixed(1)], ['En büyük değer', 12 + (12 - p.v) * E(-a * PI / w), 'V']] : [[r`$\zeta$`, (a / 2000).toFixed(2)], ['Aşım', 'yok'], ['Yaklaşık yerleşme süresi', a === 2000 ? 3.5e-3 : 5 / (a - Math.sqrt(-w2)), 's']]; },
        plot: p => { const s = BCC.sim(ser(p.R || 1e-3, .5, 5e-7, 12, p.v)).tran({ T: .012, n: 900, ic: true }); return { x: [0, 12], y: [0, 26], xl: 't (ms)', yl: 'v (V)', alt: 'Kondansatör geriliminin basamak tepkisi', series: [{ pts: pts(s.t, vc(s)), c: 1 }], h: [{ y: 12, label: '12 V' }] }; },
        note: p => p.v === 12 ? 'Zaten sonda başlıyor. Hiçbir şey olmaz.' : p.R === 0 ? 'Sönüm yok: sonsuza kadar salınır; 12 V\'un ne kadar altından başladıysa o kadar üstüne çıkar.' : 'Aşım, son değerin değil, **basamağın**, yani $12-v(0)$\'ın bir kesridir.' } },
      { trap: r`$p$ formülü **durgun** bir başlangıç içindir: eğim sıfır. Akım için veya $i(0)\ne0$ ile başlayan bir $v_C$ için geçerli değildir. Bu durumlarda eğimi kendin sıfıra eşitle.` },
      { trap: r`“Aşırı sönümlüyse aşım olmaz” sözü ancak durgun bir başlangıç için güvenlidir. İndüktör başta büyük bir akım taşıyorsa aşırı sönümlü bir $v_C$ bile son değerini bir kez geçebilir.` },
      { ask: { q: r`Durgun başlayan bir seri devre: $\alpha = 1000$ s⁻¹, $\omega_d = 3000$ rad/s, kaynak 5 V. En büyük kondansatör gerilimi kaçtır?`, ans: 6.755, unit: 'V', why: r`$p = e^{-\pi/3} = 0.351$, yani $5\times1.351 = 6.75$ V.` } },
    ] },
    { title: 'Paralel devrenin basamak tepkisi', body: [
      r`Şimdi bir akım kaynağı, yan yana duran R, L ve C'yi besliyor. Burada doğal değişken **indüktör akımıdır**, çünkü sonda indüktör bir tel olur ve bütün akımı alır.`,
      { fig: 'I1 I 0,4 0,0 I flip name=""\nW 0,0 14,0\nR1 R 5,0 5,4 R name="" i="i_R"\nL1 L 9.5,0 9.5,4 L name="" i="i_L"\nC1 C 14,0 14,4 C name="" v="v\u00a0"\nW 0,4 14,4', alt: 'R, L ve C\'ye paralel I akım kaynağı, indüktör akımı i_L, ortak gerilim v' },
      { derive: [
        [r`\frac vR+i_L+C\,\frac{dv}{dt} = I`, 'Üst telde KAY.'],
        [r`v = L\,\frac{di_L}{dt}`, 'İndüktör ortak gerilimdedir.'],
        [r`LC\,\frac{d^2i_L}{dt^2}+\frac LR\,\frac{di_L}{dt}+i_L = I`, 'Yerine koy.'],
        [r`i_L''+\frac{1}{RC}\,i_L'+\frac{1}{LC}\,i_L = \frac{1}{LC}\,I`, r`$LC$'ye böl. Seri durumdakiyle aynı biçim, yalnız $2\alpha = \frac{1}{RC}$.`],
        [r`i_L(\infty) = I,\qquad v(\infty) = 0`, 'Bütün eğimler sıfır. İndüktör öbürlerini kısa devre eder.'],
      ], title: '$i_L$ denklemi' },
      r`Yine ayna görüntüsü: paralel devredeki $i_L$, seri devredeki $v_C$ gibi davranır. Başlangıç eğimi $i_L'(0^+) = \frac{v(0^+)}{L}$'dir. Durgun başlangıçta aşım ve tepe zamanı formüllerinin hepsi $i_L$ için geçerlidir.`,
      { example: 'önde bir gerilim kaynağı', text: 'Devre durgun. Anahtar $t=0$\'da kapanıyor. $i_L(t)$ ve $v(t)$\'yi bul.', fig2: 'V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 3,0 state=open name="S" show="t = 0"\nR1 R 3,0 7,0 600\nR2 R 7,0 7,4 1.2k\nW 7,0 16,0\nL1 L 11.5,0 11.5,4 0.5 i="i_L"\nC1 C 16,0 16,4 0.5u v="v\u00a0"\nW 0,4 16,4', alt: '12 volt, anahtar, 600 ohm ile bir düğüme; düğümden alt tele paralel 1.2 kiloohm, 0.5 henry ve 0.5 mikrofarad', steps: [
        ['L ve C yan yana. Bunların solundaki her şeyi bir Norton kaynağına çevir.', r`I = \frac{12}{600} = 20\ \text{mA},\qquad R = \frac{600\times1200}{1800} = 400\ \Omega`, 'I1 I 0,4 0,0 20m flip name=""\nW 0,0 13,0\nR1 R 4.5,0 4.5,4 400 name=""\nL1 L 9,0 9,4 0.5 i="i_L" name=""\nC1 C 13,0 13,4 0.5u name="" v="v\u00a0"\nW 0,4 13,4', 'Norton eşdeğeri: 400 ohm, 0.5 henry ve 0.5 mikrofarada paralel 20 miliamper'],
        ['Sönüm.', r`\alpha = \frac{1}{2\times400\times0.5\times10^{-6}} = 2500\ \text{s}^{-1}`],
        [r`$\omega_0 = 2000$ rad/s. Aşırı sönümlü.`, r`s = -1000,\ -4000\ \text{s}^{-1}`],
        ['$i_L$\'nin başlangıcı ve sonu. Eğim $v(0^+)/L = 0$.', r`i_L(0^+) = 0,\qquad i_L(\infty) = 20\ \text{mA}`],
        ['Uzaklığın sabitleri.', r`A_1+A_2 = -20,\qquad A_1+4A_2 = 0`],
        ['Sonuç.', r`i_L = 20-26.7\,e^{-1000t}+6.67\,e^{-4000t}\ \text{mA}`],
        [r`$v = L\,i_L'$ ile gerilim.`, r`v = 13.3\,(e^{-1000t}-e^{-4000t})\ \text{V}`],
        [r`$v$'nin başlangıç eğimini kontrol et. Formülden: $13.3\times3000 = 40\,000$ V/s. KAY'dan: 20 mA'in tamamı kondansatöre girer, $\frac{0.02}{0.5\times10^{-6}} = 40\,000$ V/s.`],
      ] },
      { trap: r`Paralel devrede $v$, kaynak gerilimine **gitmez**. Sıfırda biter, çünkü indüktör bir tele dönüşür.` },
      { ask: { q: 'Durgun bir paralel RLC devresine 50 mA\'lik bir akım basamağı uygulanıyor. Aşım %20. En büyük indüktör akımı kaçtır?', ans: 60, unit: 'mA', why: r`$50\times1.2 = 60$ mA. Burada aşım yapan büyüklük $i_L$'dir.` } },
    ] },
    { title: 'Sönümü devreden okumak', body: [
      'Sınavda devrenin üzerinde “seri” veya “paralel” yazmaz. Birkaç direnç ve kaynak olabilir. L ve C\'nin ne gördüğünü senin bulman gerekir.',
      { key: r`**Test**

1. Devreyi anahtarlamadan **sonraki** hâliyle çiz.
2. Bağımsız kaynakları kapat: gerilim kaynağı → tel, akım kaynağı → boşluk.
3. Yalnızca L ve C'ye bak.
   
- L ve C'den her an aynı akım mı geçiyor? **Seri.** $R$, L–C zincirinin gördüğü dirençtir. $\alpha = R/2L$.
- L ve C aynı iki düğüme mi bağlı? **Paralel.** $R$, ikilinin gördüğü dirençtir. $\alpha = 1/2RC$.
- Hiçbiri değil mi? Durum denklemlerini yaz (sonraki bölüm).` },
      { h: 'Tek direnç devresi, iki cevap' },
      r`3 kΩ ve 6 kΩ ile aynı 18 V'luk kaynağı, bir de aynı $L = 0.5$ H ve $C = 0.5$ µF'ı al. Kaynak kapalıyken 3 kΩ ve 6 kΩ paraleldir: $R_{th} = 2$ kΩ. Ama L ve C'nin nasıl bağlandığı önemlidir.`,
      { fig: 'V1 V 0,0 0,4 18 flip name=""\nR1 R 0,0 4,0 3k\nR2 R 4,0 4,4 6k\nL1 L 4,0 9,0 0.5\nC1 C 9,0 9,4 0.5u\nW 0,4 9,4', alt: '18 volt, 3 kiloohm, toprağa 6 kiloohm, sonra 0.5 mikrofaradla seri 0.5 henry', cap: r`**Seri.** $\alpha = \frac{2000}{1} = 2000$ s⁻¹ $= \omega_0$. Kritik sönümlü.` },
      { fig: 'V1 V 0,0 0,4 18 flip name=""\nR1 R 0,0 4,0 3k\nR2 R 4,0 4,4 6k\nW 4,0 13,0\nL1 L 8.5,0 8.5,4 0.5\nC1 C 13,0 13,4 0.5u\nW 0,4 13,4', alt: '18 volt, 3 kiloohm, sonra paralel 6 kiloohm, 0.5 henry ve 0.5 mikrofarad', cap: r`**Paralel.** $\alpha = \frac{1}{2\times2000\times0.5\times10^{-6}} = 500$ s⁻¹ $<\omega_0$. Çınlar.` },
      r`Dikkat edilecek iki şey daha var. İdeal bir gerilim kaynağına doğrudan paralel veya ideal bir akım kaynağına seri olan direncin hiçbir rolü yoktur: kaynaklar kapatılınca ya kısa devre olur ya da ucu boşta kalır. Bağımlı kaynak ise açık kalır, bu yüzden $R$'yi bir test kaynağıyla bul.`,
      { example: 'anahtar hem hedefi hem sönümü değiştiriyor', text: 'Anahtar uzun süredir açık ve $t=0$\'da kapanıyor. $v(t)$\'yi bul.', fig2: 'V1 V 0,0 0,6 18 flip name=""\nR1 R 0,0 4,0 3k\nR2 R 4,0 4,3 6k\nS1 SW 4,3 4,6 state=open name="S" show="t = 0"\nL1 L 4,0 9,0 0.5 i="i" iat=b\nC1 C 9,0 9,6 0.5u v="v\u00a0"\nW 0,6 9,6', alt: '18 volt, 3 kiloohm ile bir düğüme, düğümden toprağa anahtarlı 6 kiloohm, 0.5 mikrofaradla seri 0.5 henry', steps: [
        ['**Önce.** Akım akamaz, bu yüzden $R_1$\'de gerilim düşmez.', r`v(0) = 18\ \text{V},\qquad i(0) = 0`],
        ['**Son.** Anahtar kapalı, kondansatör bir boşluk. Bir gerilim bölücü.', r`v(\infty) = 18\times\frac{6}{9} = 12\ \text{V}`],
        ['**Kaynaklar kapalı.** L ve C\'den aynı akım geçer. Paralel 3 kΩ ve 6 kΩ görürler.', r`R = 2\ \text{k}\Omega,\qquad \alpha = \frac{2000}{2\times0.5} = 2000\ \text{s}^{-1}`, 'R1 R 0,0 0,4 3k flip\nW 0,0 4,0\nR2 R 4,0 4,4 6k\nL1 L 4,0 9,0 0.5\nC1 C 9,0 9,4 0.5u\nW 0,4 9,4', 'Kaynağın yerinde bir tel: paralel 3 ve 6 kiloohm, L ve C zincirine bağlı'],
        [r`$\omega_0 = 2000$ rad/s: kritik sönümlü.`],
        ['Başlangıçtaki uzaklık ve eğimi.', r`B_1 = 18-12 = 6,\qquad B_2 = 0+2000\times6 = 12\,000`],
        ['Sonuç.', r`v = 12+(6+12\,000\,t)\,e^{-2000t}\ \text{V}`],
      ] },
      'Anahtar kapanmadan önce L ve C 3 kΩ görüyordu. Bu sayının $t>0$ için bir anlamı yoktur. Her zaman anahtarlamadan **sonraki** devreyi kullan.',
      { trap: 'L ve C, yan yana çizildikleri için seri olmazlar. Aralarındaki düğüme üçüncü bir eleman bağlıysa akımları farklıdır.' },
      { ask: { q: '10 mA\'lik bir akım kaynağı, ona paralel 4 kΩ\'luk bir direnç, sonra L ve C ile seri 1 kΩ\'luk bir direnç. L–C zinciri kaç ohmluk bir direnç görür?', ans: 5, unit: 'kΩ', why: 'Akım kaynağını kapatınca yerinde boşluk kalır. O zaman çevrede 4 kΩ ve 1 kΩ seridir.' } },
    ] },
    { title: 'Her ikinci dereceden devre: durum denklemleri', body: [
      'İşte ne seri ne de paralel olan bir devre. $R_1$, $L$ ile seri; $R_2$ ise $C$\'ye paralel.',
      { fig: oddFig('V', 'R_1', 'L', 'R_2', 'C').replace('R1 R 0,0 4,0 R_1', 'R1 R 0,0 4,0 R_1 name=""').replace(' L i=', ' L name="" i=').replace('R_2\n', 'R_2 name=""\n').replace('13,4 C v', '13,4 C name="" v'), alt: 'V kaynağı, bir düğüme kadar seri R_1 ve L, sonra alt tele paralel R_2 ve C. i akımı L\'den geçer, v gerilimi C\'nin üzerindedir.' },
      r`Sıçrayamayan iki büyüklüğü kullan: $i$ (L'de) ve $v$ (C'de). Bunlara devrenin **durumu** denir: bir andaki değerlerini bilirsen o andaki bütün gerilim ve akımları hesaplayabilirsin. Her birinin eğimi için bir denklem yaz.`,
      { derive: [
        [r`L\,i' = V-R_1i-v`, 'KGY\'den indüktör gerilimi. Sağ tarafta yalnızca durumlar ve kaynaklar bulunabilir.'],
        [r`C\,v' = i-\frac{v}{R_2}`, 'KAY\'dan kondansatör akımı.'],
      ], title: 'İki durum denklemi' },
      { h: 'İkisini tek denklemde birleştir' },
      { derive: [
        [r`i = C\,v'+\frac{v}{R_2}`, 'İkincisinden $i$\'yi çöz.'],
        [r`i' = C\,v''+\frac{v'}{R_2}`, 'Eğimini al.'],
        [r`LC\,v''+\frac{L}{R_2}v'+R_1C\,v'+\frac{R_1}{R_2}v+v = V`, 'İkisini de birincide yerine koy. Artık yalnızca $v$ kaldı.'],
        [r`v''+\big(\frac{R_1}{L}+\frac{1}{R_2C}\big)v'+\frac{1+\frac{R_1}{R_2}}{LC}\,v = \frac{V}{LC}`, '$LC$\'ye böl. Bu, standart biçimdir.'],
      ] },
      { key: r`**$R_1$, L ile seri; $R_2$, C'ye paralel**

$2\alpha = \dfrac{R_1}{L}+\dfrac{1}{R_2C}$, $\quad\omega_0^2 = \dfrac{1}{LC}\left(1+\dfrac{R_1}{R_2}\right)$` },
      r`Uç durumları kontrol et. $R_2\to\infty$ için seri devreyi buluruz, $2\alpha = R_1/L$. $R_1 = 0$ için paralel devreyi buluruz, $2\alpha = 1/R_2C$. İkisi birden varsa iki sönüm **toplanır**. $\omega_0$ da artık $1/\sqrt{LC}$ değildir.`,
      { h: 'Her zaman işe yarayan bir kısa yol' },
      r`Böyle her devre, $a,b,c,d$ sayılarıyla bu biçimde iki denklem verir. Kaynakları yazmıyoruz, çünkü yalnızca son değeri etkilerler.`,
      { eq: r`x' = a\,x+b\,y,\qquad y' = c\,x+d\,y` },
      { derive: [
        [r`x'' = a\,x'+b\,y' = a\,x'+b\,c\,x+d\,(b\,y)`, 'Birinci denklemin eğimini al, sonra ikinciyi yerine koy.'],
        [r`b\,y = x'-a\,x`, 'Birinci denklemden.'],
        [r`x'' = (a+d)\,x'-(ad-bc)\,x`, 'Yerine koy ve düzenle.'],
        [r`2\alpha = -(a+d),\qquad \omega_0^2 = ad-bc`, r`$x''+2\alpha x'+\omega_0^2x = 0$ ile karşılaştır.`],
      ], title: 'Dört sayıdan $\\alpha$ ve $\\omega_0$\'a' },
      { example: 'sayılarla', text: 'Devre durgun. $t=0$\'da kaynak 0\'dan 10 V\'a sıçrıyor. $v(t)$\'yi ve en büyük değerini bul.', fig2: oddFig(10, 500, 0.5, '2k', '0.5u'), alt: '10 volt, seri 500 ohm ve 0.5 henry, sonra paralel 2 kiloohm ve 0.5 mikrofarad', steps: [
        ['Durum denklemleri, $t$ saniye cinsinden.', r`i' = 20-1000\,i-2\,v`],
        ['Kondansatör için de.', r`v' = 2\times10^6\,i-1000\,v`],
        ['Dört sayı: $a = -1000$, $b = -2$, $c = 2\\times10^6$, $d = -1000$.', r`2\alpha = 2000\;\Rightarrow\;\alpha = 1000\ \text{s}^{-1}`],
        ['Dıştakilerin çarpımı eksi içtekilerin çarpımı.', r`\omega_0^2 = 10^6+4\times10^6 = 5\times10^6`],
        ['Az sönümlü.', r`\omega_d = \sqrt{5-1}\times10^3 \qquad = 2000\ \text{rad/s}`],
        ['Son değer: L bir tel, C bir boşluk.', r`v(\infty) = 10\times\frac{2000}{2500} = 8\ \text{V}`],
        ['Başlangıç: $v = 0$; $i = 0$ ve $v = 0$ olduğundan $v\' = 0$.', r`B_1 = -8,\qquad B_2 = \frac{1000\times(-8)}{2000} = -4`],
        ['Sonuç.', r`v = 8-e^{-1000t}(8\cos2000t+4\sin2000t)\ \text{V}`],
        ['Durgun başlıyor, bu yüzden aşım formülü geçerli.', r`p = e^{-\pi/2} = 0.208,\qquad v_{max} = 8\times1.208 = 9.66\ \text{V}`],
      ] },
      { explore: { title: 'İki direnç, iki sönümleme yolu', text: r`$L = 0.5$ H ve $C = 0.5$ µF. Kaynak 10 V'a sıçrıyor. Çizim son durumu gösteriyor.`, alt: 'Kaynak, seri R1 ve L, paralel R2 ve C', params: [{ k: 'a', label: '$R_1$', min: 0, max: 4000, step: 100, val: 500, unit: 'Ω' }, { k: 'b', label: '$R_2$', min: 200, max: 10000, step: 100, val: 2000, unit: 'Ω' }],
        circuit: p => oddFig(10, `${p.a || .001} show="${BCC.eng(p.a, 'Ω')}"`, 0.5, `${p.b} show="${BCC.eng(p.b, 'Ω')}"`, '0.5u'),
        read: p => { const al = p.a + 1e6 / p.b, w2 = 4e6 * (1 + p.a / p.b), d = al * al - w2; return [[r`$\alpha$`, Math.round(al) + ' s⁻¹'], [r`$\omega_0$`, Math.round(Math.sqrt(w2)) + ' rad/s'], ['Durum', Math.abs(d) < 1 ? 'kritik sönümlü' : d > 0 ? 'aşırı sönümlü' : 'az sönümlü'], [r`$v(\infty)$`, 10 * p.b / (p.a + p.b), 'V']]; },
        plot: p => { const s = BCC.sim(odd(p.a || 1e-3, .5, p.b, 5e-7), { V1: step(10) }).tran({ T: .01, n: 800 }); return { x: [0, 10], y: [0, 20], xl: 't (ms)', yl: 'v (V)', alt: 'Kondansatör geriliminin basamak tepkisi', series: [{ pts: pts(s.t, vc(s)), c: 1 }], h: [{ y: 10 * p.b / (p.a + p.b), label: '' }] }; },
        note: () => 'Büyük $R_1$ daha çok sönümler. Küçük $R_2$ daha çok sönümler. İkisini birden büyütürsen iki etki birbirine karşı çalışır.' } },
      { trap: r`Burada $R_1$ ve $R_2$'yi tek bir $R$'de birleştirme. C'nin gördüğü $R_{th}$ ancak arada indüktör olmasaydı doğru olurdu.` },
      { ask: { q: r`$i' = -300\,i-2\,v$ ve $v' = 5000\,i-100\,v$ (kaynaklar yazılmadı). $\omega_0^2$ kaçtır?`, ans: 40000, unit: 's⁻²', why: r`$(-300)(-100)-(-2)(5000) = 30\,000+10\,000$.` } },
    ] },
    { title: 'İki kondansatör veya iki indüktör', body: [
      'Enerji depolayan aynı türden iki eleman da, tek elemanda birleştirilemiyorsa, ikinci dereceden bir devre oluşturur. Bu durumda devrenin durumu iki kondansatör gerilimi veya iki indüktör akımıdır.',
      { fig: 'V1 V 0,0 0,4 10 flip name=""\nR1 R 0,0 4,0 1k\nC1 C 4,0 4,4 2u v="v_1\u00a0"\nR2 R 4,0 9,0 1k\nC2 C 9,0 9,4 0.75u v="v_2\u00a0"\nW 0,4 9,4', alt: '10 volt, 1 kiloohm ile bir düğüme, düğümden toprağa 2 mikrofarad, 1 kiloohm ile ikinci düğüme, ondan toprağa 0.75 mikrofarad' },
      { example: 'bir RC merdiven devresi', text: 'İki kondansatör de boş. 10 V\'luk kaynak $t=0$\'da açılıyor. $v_2(t)$\'yi bul. mA, kΩ, µF ve ms kullanıyoruz.', steps: [
        ['Birinci kondansatörde KAY. $R_1$\'den girer, $R_2$\'den çıkar.', r`2\,v_1' = \frac{10-v_1}{1}-\frac{v_1-v_2}{1}`],
        ['İkincisinde KAY.', r`0.75\,v_2' = \frac{v_1-v_2}{1}`],
        ['Sığalara böl.', r`v_1' = 5-v_1+0.5\,v_2,\qquad v_2' = \tfrac43v_1-\tfrac43v_2`],
        ['Dört sayıdan toplam ve çarpım.', r`2\alpha = 1+\tfrac43 = \tfrac73,\qquad \omega_0^2 = \tfrac43-\tfrac23 = \tfrac23`],
        ['Karakteristik denklem.', r`s^2+\tfrac73s+\tfrac23 = 0\qquad \Rightarrow\;s = -\tfrac13,\ -2\ \text{ms}^{-1}`],
        ['$v_2$\'nin başlangıcı: değer 0. Eğim de 0, çünkü $v_1 = v_2 = 0$ iken $R_2$\'den akım geçmez.', r`A_1+A_2 = -10,\qquad \tfrac13A_1+2A_2 = 0`],
        ['Çöz ve 10 V\'luk son değeri ekle.', r`v_2 = 10-12\,e^{-t/3}+2\,e^{-2t}\ \text{V}`],
        [r`İkinci denklemden de $v_1 = v_2+0.75\,v_2'$.`, r`v_1 = 10-9\,e^{-t/3}-e^{-2t}\ \text{V}`],
      ] },
      r`İki zaman sabiti var: 3 ms ve 0.5 ms. Hiçbiri çizimde görebileceğin bir $RC$ çarpımı değil ($R_1C_1 = 2$ ms, $R_2C_2 = 0.75$ ms).`,
      { h: 'Hiç çınlamaz' },
      r`Böyle bir devre az sönümlü olabilir mi? Yine dört sayıyı kullan.`,
      { derive: [
        [r`\alpha^2-\omega_0^2 = \frac{(a+d)^2}{4}-ad+bc`, r`$2\alpha = -(a+d)$ ve $\omega_0^2 = ad-bc$'den.`],
        [r`= \frac{(a-d)^2}{4}+bc`, r`Çünkü $(a+d)^2-4ad = (a-d)^2$.`],
        [r`b>0,\ c>0`, 'İki kondansatör ve aralarında yalnızca dirençler varsa, birinin gerilimi yükselince öbürüne **giren** akım artar. Bu yüzden iki çapraz terim de pozitiftir.'],
        [r`\alpha^2-\omega_0^2>0`, 'Bir kare artı pozitif bir sayı. Her zaman aşırı sönümlü.'],
      ], title: 'Kanıt' },
      r`Bir L ve bir C varsa çapraz terimlerin işaretleri terstir: geçen bölümde $bc = -\frac{1}{LC}$ idi. Toplam ancak o zaman negatif olabilir. Enerji diliyle söylersek: çınlama için enerjinin biçim değiştirmesi, elektrik enerjisinden manyetik enerjiye ve geri dönmesi gerekir. İki kondansatörde enerjinin tek bir biçimi vardır. Aynı kanıt, dirençlere bağlı iki indüktör için de geçerlidir. (Bağımlı kaynaklar bu kuralı bozabilir.)`,
      { h: 'Hangileri iki sayılmaz?' },
      'Paralel iki kondansatör veya aralarına başka bir şey bağlanmamış seri iki kondansatör **tek** kondansatördür. İndüktörler için de aynısı geçerlidir. Önce onları birleştir. Devrenin derecesi, başlangıçta serbestçe seçebileceğin değerlerin sayısıdır.',
      { trap: r`Zaman sabitlerini toplama; her kondansatör için ayrı ayrı $\tau = R_{th}C$ de kullanma. İki durum birbirini etkiler.` },
      { ask: { q: 'İki indüktör, üç direnç ve bir DC kaynak. Bir anahtar kapandıktan sonra indüktörlerden birinin akımı kaydediliyor. Hangisi imkânsızdır?', options: ['Önce artar, sonra azalır', 'Son değerin çevresinde birçok kez salınır', 'İki farklı zaman sabiti gerektirir'], answer: 1, why: 'İki gerçel kök: iki üstelin toplamı tekrar tekrar salınamaz.', wrong: ['Bu mümkün. İki üstelin toplamının bir tepesi olabilir.', '', 'Bu, olağan durumdur.'] } },
    ] },
    { title: 'Bir darbe iki basamaktır', body: [
      r`Bir kaynak $t=0$'dan $t=T_1$'e kadar $V$, sonra 0 V veriyor. Aralık aralık ilerleyebiliriz: $T_1$ anındaki $v_C$ ve $i_L$'yi yeni başlangıç alırız. Bu her zaman işe yarar. Ama durgun başlayan bir devre için daha şık bir yol var.`,
      { plot: { x: [-1, 7], y: [-14, 14], xl: 't (ms)', yl: 'kaynak (V)', height: 260, alt: '0\'dan 2 milisaniyeye kadar 12 voltluk bir darbe, sıfırda yukarı bir basamak artı 2 milisaniyede aşağı bir basamak olarak gösterilmiş', series: [{ name: 'darbe', pts: [[-1, 0], [0, 0], [0, 12], [2, 12], [2, 0], [7, 0]], c: 1 }, { name: '0\'da basamak', pts: [[0, 0], [0, 12.6], [7, 12.6]], c: 2, dash: 1 }, { name: 'eksi 2 ms\'de basamak', pts: [[2, 0], [2, -12], [7, -12]], c: 3, dash: 1 }] }, cap: 'Darbe, kesikli çizilmiş iki basamağın toplamıdır.' },
      { derive: [
        [r`v_s(t) = V\,u(t)-V\,u(t-T_1)`, r`$u(t-T_1)$, $T_1$'e kadar bekleyen basamaktır. $T_1$'den sonra iki kısım birbirini götürür.`],
        [r`g(t)`, r`$g(t)$, durgun devrenin $V u(t)$ basamağına tepkisi olsun; $t=0$'dan önce $g = 0$'dır.`],
        [r`g(t-T_1)`, 'Devre saatin kaç olduğunu bilmez. $T_1$ kadar geç gelen basamak aynı eğriyi $T_1$ kadar geç verir.'],
        [r`v(t) = g(t)-g(t-T_1)`, 'Denklemler doğrusaldır, bu yüzden toplanan kaynakların tepkileri de toplanır. Bu, süperpozisyondur; bu kez zamanda.'],
      ], title: 'Basamakların süperpozisyonu' },
      { trap: r`Bunun için devre ilk basamaktan önce **durgun** olmalıdır. $v_C(0)$ veya $i_L(0)$ sıfır değilse o başlangıcın doğal tepkisini **bir kez** ekle, her basamak için ayrı ayrı değil.` },
      { example: '1.2 kΩ\'luk devreye bir darbe', text: r`Seri $L = 0.5$ H, $C = 0.5$ µF, $R = 1.2$ kΩ. Kaynak 2 ms boyunca 12 V veriyor. 3 ms anında $v$'yi bul.`, steps: [
        ['3. bölümdeki basamak tepkisi, $t$ ms cinsinden.', r`g(t) = 12-e^{-1.2t}(12\cos1.6t+9\sin1.6t)`],
        ['Birinci basamak, 3 ms önce.', r`g(3) = 12.22\ \text{V}`],
        ['İkinci basamak, 1 ms önce.', r`g(1) = 9.40\ \text{V}`],
        ['Fark.', r`v(3) = 12.22-9.40 = 2.82\ \text{V}`],
      ] },
      { h: 'Geride hiçbir şey bırakmayan darbeler' },
      r`$R = 0$ al. O zaman $g(t) = V(1-\cos\omega_0t)$ olur. Darbeden sonra:`,
      { derive: [
        [r`v = V\left[\cos\omega_0(t-T_1)-\cos\omega_0t\right]`, r`$g(t)-g(t-T_1)$. İki $V$ sadeleşir.`],
        [r`T_1 = T_0:\quad v = 0`, 'Darbe tam bir periyot sürerse iki kosinüs eşit olur. Devre, hiçbir şey olmamış gibi yeniden durgundur.'],
        [r`T_1 = \tfrac12T_0:\quad v = -2V\cos\omega_0t`, 'Yarım periyot sürerse ikinci basamak en uygun anda iter. Salınım iki kat büyür.'],
      ] },
      'Bunu parktaki salıncaktan bilirsin. Ne zaman ittiğin, ne kadar güçlü ittiğin kadar önemlidir.',
      { explore: { title: 'Darbeyi zamanla', live: false, text: r`$L = 0.5$ H ve $C = 0.5$ µF ile seri devre. Sönümsüz periyot $T_0 = 3.14$ ms. Kaynak darbe boyunca 12 V veriyor.`, params: [{ k: 'w', label: 'Darbe süresi $T_1$', min: 0.1, max: 8, step: 0.1, val: 1.6, unit: 'ms' }, { k: 'R', label: 'Direnç', min: 0, max: 2000, step: 50, val: 0, unit: 'Ω' }],
        read: p => { const s = BCC.sim(ser(p.R || 1e-3, .5, 5e-7, 12), { V1: { val: t => (t >= 0 && t < p.w * 1e-3 ? 12 : 0) } }).tran({ T: .016, n: 1200, events: [p.w * 1e-3], ic: true }), v = vc(s), k = s.t.findIndex(x => x >= p.w * 1e-3); return [['En büyük $v$', Math.max(...v), 'V'], ['Darbeden sonraki en büyük salınım', Math.max(...v.slice(k + 1).map(Math.abs)), 'V']]; },
        plot: p => { const s = BCC.sim(ser(p.R || 1e-3, .5, 5e-7, 12), { V1: { val: t => (t >= 0 && t < p.w * 1e-3 ? 12 : 0) } }).tran({ T: .016, n: 1200, events: [p.w * 1e-3], ic: true }); return { x: [0, 16], y: [-26, 26], xl: 't (ms)', yl: 'V', alt: 'Darbe ve kondansatör gerilimi', series: [{ name: 'kaynak', pts: [[0, 12], [p.w, 12], [p.w, 0], [16, 0]], c: 4, dash: 1 }, { name: '$v$', pts: pts(s.t, vc(s)), c: 1 }] }; },
        note: () => r`$R = 0$ iken $T_1 = 1.6$, 3.1, 4.7 ve 6.3 ms değerlerini dene. Sonra biraz direnç ekle.` } },
      { h: 'Çok kısa bir darbe' },
      r`$T_1$, $1/\omega_0$'dan çok kısaysa darbe sırasında kondansatör gerilimi neredeyse hiç değişmez. İndüktör neredeyse $V$'nin tamamını görür, bu yüzden akımı yaklaşık $\frac{V}{L}T_1$'e çıkar. Sonrasında devre, bu başlangıç akımıyla kaynaksızdır. Yalnızca $V T_1$ çarpımı önemlidir.`,
      { ask: { q: 'Durgun ve kayıpsız bir seri LC devresine yarım periyot süren 5 V\'luk bir darbe uygulanıyor. Sonrasında $v_C$\'nin salınımı ne kadar büyüktür (genlik)?', ans: 10, unit: 'V', why: r`$2V = 10$ V.` } },
    ] },
  ],
  recall: [
    [r`$t=0$'da hangi iki büyüklük sıçramaz?`, r`$v_C$ ve $i_L$.`],
    [r`$0^+$ anında $v_C$'nin eğimi`, r`$i_C(0^+)/C$; $i_C$, $0^+$ anındaki KAY'dan.`],
    [r`$0^+$ anında $i_L$'nin eğimi`, r`$v_L(0^+)/L$; $v_L$, $0^+$ anındaki KGY'den.`],
    [r`$0^+$ anında C ve L'yi nasıl çizersin? $\infty$'da nasıl?`, r`$0^+$: gerilim kaynağı $v_C(0^-)$ ve akım kaynağı $i_L(0^-)$. $\infty$: boşluk ve tel.`],
    ['İkinci dereceden herhangi bir devrenin basamak tepkisi', r`$x(t) = x(\infty)+$ doğal tepki.`],
    ['Neden?', r`$x-x(\infty)$ uzaklığı kaynaksız denkleme uyar.`],
    ['Sabitleri hangi sayılara göre bulursun?', r`$x(0^+)-x(\infty)$ ve $x'(0^+)$'ya göre.`],
    ['Durgun başlangıçtan basamağın tepe zamanı', r`$t_p = \pi/\omega_d$`],
    ['Durgun başlangıçtan basamağın aşımı', r`$p = e^{-\alpha\pi/\omega_d}$, basamağın kesri olarak.`],
    ['V kaynaklı, kayıpsız bir seri LC devresinde en büyük kondansatör gerilimi', r`$2V$, durgun başlangıçtan.`],
    ['Paralel devrede hangi büyüklük, seri devredeki $v_C$ gibi davranır?', r`$i_L$. Norton akımına gider, $v$ ise sıfıra gider.`],
    ['Sönümü bir devreden nasıl okursun?', 'Anahtarlamadan sonraki devreyi al, bağımsız kaynakları kapat, sonra L ve C\'nin akımı mı (seri) yoksa düğümleri mi (paralel) paylaştığına bak. R, onların gördüğü dirençtir.'],
    [r`Durum denklemleri $x' = ax+by$, $y' = cx+dy$`, r`$2\alpha = -(a+d)$, $\;\omega_0^2 = ad-bc$.`],
    ['$R_1$, L ile seri ve $R_2$, C\'ye paralel', r`$2\alpha = \frac{R_1}{L}+\frac{1}{R_2C}$, $\;\omega_0^2 = \frac{1}{LC}(1+\frac{R_1}{R_2})$`],
    ['İki kondansatör ve dirençler çınlayabilir mi?', 'Hayır. Kökler her zaman gerçeldir.'],
    ['$T_1$ süreli bir darbeye tepki, durgun başlangıçtan', r`$g(t)-g(t-T_1)$; burada $g$ basamak tepkisidir.`],
  ],
  formulas: [
    ['Kondansatör geriliminin eğimi', r`v_C'(0^+) = \frac{i_C(0^+)}{C}`, '+ levhasına giren akım.'],
    ['İndüktör akımının eğimi', r`i_L'(0^+) = \frac{v_L(0^+)}{L}`, '+ ucu akımın girdiği tarafta olan gerilim.'],
    ['Basamak tepkisi', r`x(t) = x(\infty)+x_n(t)`, 'DC kaynaklar, her gerilim veya akım.'],
    ['Aşırı sönümlü', r`x = x_\infty+A_1e^{s_1t}+A_2e^{s_2t}`, r`$A_1+A_2 = x_0-x_\infty$, $\;s_1A_1+s_2A_2 = x_0'$`],
    ['Kritik sönümlü', r`x = x_\infty+(B_1+B_2t)e^{-\alpha t}`, r`$B_1 = x_0-x_\infty$, $\;B_2 = x_0'+\alpha B_1$`],
    ['Az sönümlü', r`x = x_\infty+e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)`, r`$B_1 = x_0-x_\infty$, $\;B_2 = (x_0'+\alpha B_1)/\omega_d$`],
    ['Tepe zamanı', r`t_p = \frac{\pi}{\omega_d}`, 'Durgun başlangıçtan basamak.'],
    ['Aşım', r`p = e^{-\alpha\pi/\omega_d}`, 'Durgun başlangıçtan basamak, basamağın kesri.'],
    ['R₁, L ile seri; R₂, C\'ye paralel', r`2\alpha = \frac{R_1}{L}+\frac{1}{R_2C}`, r`$\omega_0^2 = \frac{1}{LC}\left(1+\frac{R_1}{R_2}\right)$ ile.`],
    ['Durum denklemleri', r`2\alpha = -(a+d),\quad \omega_0^2 = ad-bc`, r`$x' = ax+by$, $y' = cx+dy$ için.`],
    ['Durgun başlangıçtan darbe', r`v = g(t)-g(t-T_1)`, 'g, basamak tepkisidir.'],
  ],
  problems: [
    { level: 1, title: 'İlk an', text: 'Başlangıçta hiçbir elemanda enerji yok. Anahtar $t=0$\'da kapanıyor.',
      fig: 'V1 V 0,0 0,4 24 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 1k\nL1 L 7,0 11,0 0.2 i="i"\nR2 R 11,0 11,4 3k\nW 11,0 16,0\nC1 C 16,0 16,4 0.5u v="v\u00a0"\nW 0,4 16,4\nGND 0,4', alt: '24 volt, anahtar, 1 kiloohm, 0.2 henry ile bir düğüme; düğümden toprağa paralel 3 kiloohm ve 0.5 mikrofarad',
      ask: [{ q: r`$0^+$ anında $\frac{di}{dt}$ kaçtır?`, ans: 120, unit: 'mA/ms' }, { q: 'Uzun süre sonra $i$ kaç olur?', ans: 6, unit: 'mA' }, { q: 'Uzun süre sonra $v$ kaç olur?', ans: 18, unit: 'V' }],
      hints: [r`$0^+$ anında: $i = 0$ ve $v = 0$. 24 V nerede?`, 'Uzun süre sonra: L bir tel, C bir boşluk.'],
      steps: [[r`$0^+$ anında akım akmaz, yani $R_1$'in gerilimi yoktur. Kondansatör boştur. 24 V'un tamamı indüktörün üzerindedir.`, r`\frac{di}{dt}(0^+) = \frac{24}{0.2} \qquad = 120\ \text{A/s} = 120\ \text{mA/ms}`], ['Uzun süre sonra iki dirençten de aynı akım geçer.', r`i(\infty) = \frac{24}{1+3} = 6\ \text{mA}`], ['Kondansatörün gerilimi $R_2$\'nin gerilimidir.', r`v(\infty) = 6\times3 = 18\ \text{V}`]],
      check: ({ sim }) => { const s = sim().tran({ T: 2e-2, n: 40000 }); return [slope0(s.t, s.i('L1')), s.end.i('L1') * 1e3, s.end.vd('C1')]; } },
    { level: 1, title: 'Ne kadar fazla?', text: 'Başlangıçta hiçbir elemanda enerji yok. Anahtar $t=0$\'da kapanıyor.',
      fig: 'V1 V 0,0 0,4 10 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 40\nL1 L 7,0 11,0 20m\nC1 C 11,0 11,4 5u v="v\u00a0"\nW 0,4 11,4\nGND 0,4', alt: 'Seri 10 volt, anahtar, 40 ohm, 20 milihenry ve 5 mikrofarad',
      ask: [{ q: r`$\omega_d$ kaçtır?`, ans: 3000, unit: 'rad/s' }, { q: '$v$ en büyük değerine ne zaman ulaşır?', ans: 1.047, unit: 'ms' }, { q: 'Bu değer kaçtır?', ans: 13.51, unit: 'V' }],
      hints: [r`$\alpha = R/2L$, $\omega_0^2 = 1/LC$.`, 'Durgun başlıyor, bu yüzden aşım formülü geçerli.'],
      steps: [['Sönüm.', r`\alpha = \frac{40}{2\times0.02} = 1000\ \text{s}^{-1}`], ['Doğal frekans.', r`\omega_0^2 = \frac{1}{0.02\times5\times10^{-6}} = 10^7`], ['Sönümlü frekans.', r`\omega_d = \sqrt{10^7-10^6} = 3000\ \text{rad/s}`], ['Tepe yarım periyot sonra gelir.', r`t_p = \frac{\pi}{3000} = 1.05\ \text{ms}`], ['Aşım.', r`p = e^{-1000\times1.047\times10^{-3}} = 0.351`], ['En büyük değer.', r`v_{max} = 10\times1.351 = 13.5\ \text{V}`]],
      check: ({ sim }) => { const s = sim().tran({ T: 4e-3, n: 8000 }), v = vc(s), e = ext(s.t, v), e2 = ext(s.t, v, 2); return [PI / (e2[0] - e[0]), e[0] * 1e3, e[1]]; } },
    { level: 1, title: 'L ve C ne görüyor?', text: 'Başlangıçta hiçbir elemanda enerji yok. Anahtar $t=0$\'da kapanıyor.',
      fig: 'V1 V 0,0 0,4 15 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 6k\nR2 R 7,0 7,4 3k\nL1 L 7,0 12,0 1\nC1 C 12,0 12,4 1u v="v\u00a0"\nW 0,4 12,4\nGND 0,4', alt: '15 volt, anahtar, 6 kiloohm ile bir düğüme, düğümden toprağa 3 kiloohm, sonra toprağa seri 1 henry ve 1 mikrofarad',
      ask: [{ q: '$t>0$ için L–C zinciri kaç ohmluk bir direnç görür?', ans: 2, unit: 'kΩ' }, { q: r`$\alpha$ kaçtır?`, ans: 1000, unit: 's⁻¹' }, { q: 'Hangi durum söz konusu?', options: ['Aşırı sönümlü', 'Kritik sönümlü', 'Az sönümlü'], answer: 1, why: r`$\alpha = \omega_0 = 1000$.` }, { q: 'Uzun süre sonra $v$ kaç olur?', ans: 5, unit: 'V' }],
      hints: ['Kaynağın yerine bir tel koy. Anahtar kapalı.'],
      steps: [['Kaynak kapalı: iki direnç de düğümden alt tele gider.', r`R = \frac{6\times3}{9} = 2\ \text{k}\Omega`, 'R1 R 0,0 0,4 6k flip\nW 0,0 4,0\nR2 R 4,0 4,4 3k\nL1 L 4,0 9,0 1\nC1 C 9,0 9,4 1u\nW 0,4 9,4', 'Kaynağın yerinde bir tel'], ['L ve C\'den aynı akım geçer: seri.', r`\alpha = \frac{2000}{2\times1} = 1000\ \text{s}^{-1}`], ['Doğal frekans.', r`\omega_0 = \frac{1}{\sqrt{10^{-6}}} = 1000\ \text{rad/s}`], ['Eşit, yani kritik sönümlü.'], ['Sonda L\'den akım geçmez. $v$\'yi bölücü belirler.', r`v(\infty) = 15\times\frac39 = 5\ \text{V}`]],
      check: ({ sim }) => { const s = sim().tran({ T: 1.2e-2, n: 12000 }), v = vc(s), [a, w2] = fit(s.t, v, 5, 500, 2500), R = sim('R1 R 0,0 0,4 6k\nW 0,0 4,0\nR2 R 4,0 4,4 3k\nW 0,4 4,4\nGND 0,4\nN 0,0 A').req('A'); return [R / 1e3, a, Math.abs(a / Math.sqrt(w2) - 1) < 1e-3 ? 1 : a * a > w2 ? 0 : 2, s.end.vd('C1')]; } },
    { level: 2, title: '5 volttan 20 volta', text: 'Anahtar uzun süredir üst kontakta. $t=0$\'da alt kontağa geçiyor.',
      fig: 'V1 V 0,0 0,6 5 flip name=""\nW 0,0 5,0\nW 5,2 3,2\nV2 V 3,2 3,6 20 name=""\nS1 SPDT 7,1 state=a dir=l at=0 show="t = 0"\nR1 R 7,1 11,1 2.5k i="i"\nL1 L 11,1 15,1 1\nC1 C 15,1 15,6 1u v="v\u00a0"\nW 0,6 15,6\nGND 0,6', alt: 'İki konumlu bir anahtar, 2.5 kiloohm, 1 henry ve 1 mikrofaradlık seri zinciri ya 5 volta ya da 20 volta bağlar',
      ask: [{ q: 'Yavaş olan kök kaçtır?', ans: -500, unit: 's⁻¹' }, { q: '$t = 2$ ms anında $v$ kaçtır?', ans: 12.73, unit: 'V' }, { q: r`$0^+$ anında $\frac{di}{dt}$ kaçtır?`, ans: 15, unit: 'mA/ms' }, { q: 'En büyük akım kaçtır?', ans: 4.725, unit: 'mA' }],
      hints: ['Başlangıç 5 V ve durgun, son 20 V. Sona olan uzaklıkla çalış.', r`$i = C\frac{dv}{dt}$. Sonra bunun eğimini sıfıra eşitle.`],
      steps: [
        ['Seri devre.', r`\alpha = \frac{2500}{2} = 1250\ \text{s}^{-1},\qquad \omega_0 = 1000\ \text{rad/s}`],
        ['Aşırı sönümlü.', r`s = -1250\pm750 \qquad = -500,\ -2000\ \text{s}^{-1}`],
        ['Başlangıç 5 V, son 20 V; akım akmadığı için başlangıç eğimi sıfır.', r`A_1+A_2 = -15,\qquad A_1+4A_2 = 0`],
        ['Çöz.', r`A_2 = 5,\qquad A_1 = -20`],
        ['Gerilim.', r`v = 20-20\,e^{-500t}+5\,e^{-2000t}\ \text{V}`],
        ['2 ms anında.', r`v = 20-20e^{-1}+5e^{-4} \qquad = 12.73\ \text{V}`],
        [r`$0^+$ anında akım yoktur, bu yüzden indüktörün gerilimi $20-5 = 15$ V'tur.`, r`\frac{di}{dt}(0^+) = \frac{15}{1} \qquad = 15\ \text{A/s} = 15\ \text{mA/ms}`],
        [r`Akım $i = C\frac{dv}{dt}$.`, r`i = 10\,(e^{-500t}-e^{-2000t})\ \text{mA}`],
        [r`Eğim sıfır: $e^{1500t} = 4$.`, r`t = \frac{\ln4}{1500} = 0.924\ \text{ms}`],
        ['Yerine koy.', r`i = 10\,(0.630-0.157) \qquad = 4.72\ \text{mA}`],
      ],
      check_note: r`$i$ formülünden başlangıç eğimi: $10\times(2000-500) = 15\,000$ mA/s $= 15$ mA/ms.`,
      check: ({ sim }) => { const s = sim().tran({ T: 1.2e-2, n: 24000 }), v = vc(s), i = s.i('L1'); return [Math.log((20 - v[24000]) / (20 - v[20000])) / 2e-3, v[4000], slope0(s.t, i), ext(s.t, i)[1] * 1e3]; } },
    { level: 2, title: 'Kısa devre kalkıyor', text: 'S anahtarı uzun süredir kapalı, yani kaynak akımının tamamı ondan geçiyor. $t=0$\'da açılıyor.',
      fig: 'I1 I 0,4 0,0 30m flip name=""\nW 0,0 17,0\nS1 SW 4,0 4,4 state=closed at=0 name="S" show="t = 0"\nR1 R 9,0 9,4 1k\nL1 L 13,0 13,4 0.4 i="i_L"\nC1 C 17,0 17,4 0.5u v="v\u00a0"\nW 0,4 17,4\nGND 0,4', alt: 'Uçlarında kapalı bir anahtar olan 30 miliamperlik akım kaynağı, buna paralel 1 kiloohm, 0.4 henry ve 0.5 mikrofarad',
      ask: [{ q: r`$0^+$ anında $\frac{dv}{dt}$ kaçtır?`, ans: 60, unit: 'V/ms' }, { q: r`$\omega_d$ kaçtır?`, ans: 2000, unit: 'rad/s' }, { q: '$i_L$\'nin en büyük değeri kaçtır?', ans: 36.24, unit: 'mA' }, { q: '$v$\'nin en büyük değeri kaçtır?', ans: 15.42, unit: 'V' }],
      hints: ['$0^+$ anında gerilim de indüktör akımı da yoktur. 30 mA nereye gidebilir?', r`$i_L$ durgun başlar ve 30 mA'e gider. $v = L\,i_L'$.`],
      steps: [
        [r`$0^+$ anında $v = 0$ ve $i_L = 0$. 30 mA'in tamamı kondansatöre girer.`, r`\frac{dv}{dt}(0^+) = \frac{0.03}{0.5\times10^{-6}} \qquad = 60\,000\ \text{V/s} = 60\ \text{V/ms}`],
        ['Paralel devre.', r`\alpha = \frac{1}{2\times1000\times0.5\times10^{-6}} \qquad = 1000\ \text{s}^{-1},\qquad \omega_0^2 = \frac{1}{0.2\times10^{-6}} = 5\times10^6`],
        ['Sönümlü frekans.', r`\omega_d = \sqrt{5-1}\times10^3 \qquad = 2000\ \text{rad/s}`],
        [r`$i_L$, $v(0^+)/L = 0$ başlangıç eğimiyle 0'dan 30 mA'e gider. Aşım formülü geçerlidir.`, r`p = e^{-1000\pi/2000} = 0.208`],
        ['En büyük indüktör akımı.', r`i_{max} = 30\times1.208 = 36.2\ \text{mA}`],
        [r`$v$ için: son değer 0, başlangıç değeri 0, başlangıç eğimi $60\,000$ V/s. Yalnızca sinüs kalır.`, r`v = \frac{60\,000}{2000}\,e^{-1000t}\sin2000t \qquad = 30\,e^{-1000t}\sin2000t\ \text{V}`],
        ['Eğimi sıfıra eşitle.', r`2000\cos2000t = 1000\sin2000t\qquad \Rightarrow\;\tan2000t = 2`],
        ['Buradan $2000t = 1.107$.', r`t = 0.5536\ \text{ms}`],
        ['Yerine koy. Sinüs $2/\\sqrt5 = 0.894$\'tür.', r`v = 30\times0.5749\times0.8944 \qquad = 15.4\ \text{V}`],
      ],
      check: ({ sim }) => { const s = sim().tran({ T: 6e-3, n: 12000 }), v = vc(s), i = s.i('L1'), e = ext(s.t, i), e2 = ext(s.t, i, 2); return [slope0(s.t, v) / 1e3, PI / (e2[0] - e[0]), e[1] * 1e3, ext(s.t, v)[1]]; } },
    { level: 2, title: 'Ne seri ne paralel', text: 'Başlangıçta hiçbir elemanda enerji yok. Kaynak $t=0$\'da açılıyor.',
      fig: 'V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 200\nL1 L 7,0 11,0 0.1 i="i"\nR2 R 11,0 11,4 1k\nW 11,0 16,0\nC1 C 16,0 16,4 0.25u v="v\u00a0"\nW 0,4 16,4\nGND 0,4', alt: '12 volt, anahtar, 200 ohm, 0.1 henry ile bir düğüme; düğümden toprağa paralel 1 kiloohm ve 0.25 mikrofarad',
      ask: [{ q: 'Uzun süre sonra $v$ kaç olur?', ans: 10, unit: 'V' }, { q: r`$\alpha$ kaçtır?`, ans: 3000, unit: 's⁻¹' }, { q: r`$\omega_0$ kaçtır?`, ans: 6928, unit: 'rad/s' }, { q: '$v$\'nin en büyük değeri kaçtır?', ans: 12.21, unit: 'V' }],
      hints: ['$L\\,i\'$ için bir, $C\\,v\'$ için bir denklem yaz.', '$v$ için başlangıç durgundur: $v$ de eğimi de sıfırdır.'],
      steps: [
        ['L bir tel, C bir boşluk.', r`v(\infty) = 12\times\frac{1000}{1200} = 10\ \text{V}`],
        ['İndüktörün durum denklemi.', r`0.1\,i' = 12-200\,i-v`],
        ['Kondansatörün durum denklemi.', r`0.25\times10^{-6}\,v' = i-\frac{v}{1000}`],
        ['Eğim biçiminde, kaynaksız:', r`i' = -2000\,i-10\,v,\qquad v' = 4\times10^6\,i-4000\,v`],
        ['Dıştaki sayıların toplamı.', r`2\alpha = 6000\;\Rightarrow\;\alpha = 3000\ \text{s}^{-1}`],
        ['Dıştakilerin çarpımı eksi içtekilerin çarpımı.', r`\omega_0^2 = 8\times10^6+4\times10^7 \qquad = 4.8\times10^7`],
        ['Buradan', r`\omega_0 = 6928\ \text{rad/s},\qquad \omega_d = \sqrt{48-9}\times10^3 \qquad = 6245\ \text{rad/s}`],
        [r`Başlangıç: $v = 0$ ve $v' = 0$. Aşım formülü geçerlidir.`, r`p = e^{-3000\pi/6245} \qquad = e^{-1.509} = 0.221`],
        ['En büyük değer.', r`v_{max} = 10\times1.221 = 12.2\ \text{V}`],
      ],
      check_note: r`Yalnızca $1/\sqrt{LC}$ 6325 rad/s verirdi. Farkı $1+R_1/R_2 = 1.2$ çarpanı yaratır.`,
      check: ({ sim }) => { const s = sim().tran({ T: 5e-3, n: 20000 }), v = vc(s), fin = s.end.vd('C1'), e = ext(s.t, v), [a, w2] = fit(s.t, v, sim(oddFig(12, 200, .1, '1k', '0.25u')).dc().vd('C1'), 1000, 2500); return [fin, a, Math.sqrt(w2), e[1]]; } },
    { level: 3, title: 'Art arda iki kondansatör', text: 'İki kondansatör de boş. Anahtar $t=0$\'da kapanıyor.',
      fig: 'V1 V 0,0 0,4 15 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 2k\nC1 C 7,0 7,4 1.5u v="v_1\u00a0"\nR2 R 7,0 12,0 2k\nC2 C 12,0 12,4 1u v="v_2\u00a0"\nW 0,4 12,4\nGND 0,4', alt: '15 volt, anahtar, 2 kiloohm ile bir düğüme, düğümden toprağa 1.5 mikrofarad, 2 kiloohm ile ikinci düğüme, ondan toprağa 1 mikrofarad',
      ask: [{ q: r`$0^+$ anında $\frac{dv_1}{dt}$ kaçtır?`, ans: 5, unit: 'V/ms' }, { q: 'Tepkide iki zaman sabiti var. Uzun olanı kaçtır?', ans: 6, unit: 'ms' }, { q: 'Peki kısa olanı?', ans: 1, unit: 'ms' }, { q: '$t = 6$ ms anında $v_2$ kaçtır?', ans: 8.385, unit: 'V' }, { q: '$v_2$ son değerinin %90 kadarına ne zaman ulaşır?', ans: 14.91, unit: 'ms' }],
      hints: ['Her kondansatör için bir KAY denklemi yaz. mA, kΩ, µF, ms kullan.', r`$2\alpha = -(a+d)$ ve $\omega_0^2 = ad-bc$.`, 'Son şıkta hızlı üstel çoktan sönmüştür.'],
      steps: [
        [r`$0^+$ anında iki kondansatör de birer teldir. $R_1$'den geçen akım $15/2 = 7.5$ mA'dir, $R_2$'den akım geçmez.`, r`\frac{dv_1}{dt}(0^+) = \frac{7.5}{1.5} = 5\ \text{V/ms}`],
        ['Birinci kondansatörde KAY.', r`1.5\,v_1' = \frac{15-v_1}{2}-\frac{v_1-v_2}{2}`],
        ['İkincisinde KAY.', r`1\cdot v_2' = \frac{v_1-v_2}{2}`],
        ['Eğim biçiminde, kaynaksız.', r`v_1' = -\tfrac23v_1+\tfrac13v_2,\qquad v_2' = \tfrac12v_1-\tfrac12v_2`],
        ['İki karakteristik sayı.', r`2\alpha = \tfrac23+\tfrac12 = \tfrac76,\qquad \omega_0^2 = \tfrac13-\tfrac16 = \tfrac16`],
        ['Karakteristik denklem.', r`s^2+\tfrac76s+\tfrac16 = (s+1)\big(s+\tfrac16\big) \qquad = 0`],
        ['Demek ki zaman sabitleri 6 ms ve 1 ms.', r`v_2 = 15+A_1e^{-t/6}+A_2e^{-t}`],
        [r`$v_2$ sıfırdan başlar, eğimi de sıfırdır.`, r`A_1+A_2 = -15,\qquad \tfrac16A_1+A_2 = 0`],
        ['Çöz.', r`A_1 = -18,\qquad A_2 = 3`],
        ['6 ms anında.', r`v_2 = 15-18e^{-1}+3e^{-6} \qquad = 8.39\ \text{V}`],
        ['Son değerin %90 kadarı 13.5 V\'tur. Kalan 1.5 V\'luk fark tümüyle yavaş kısımdadır.', r`18\,e^{-t/6} = 1.5\qquad \Rightarrow\;t = 6\ln12 = 14.9\ \text{ms}`],
      ],
      check_note: r`14.9 ms anında hızlı kısım $3e^{-14.9} = 10^{-6}$ V'tur. Onu yazmamak doğruydu.`,
      check: ({ sim }) => { const s = sim().tran({ T: .04, n: 40000 }), v1 = vc(s), v2 = vc(s, 'C2'), [a, w2] = fit(s.t, v2, 15, 1000, 6000), q = Math.sqrt(a * a - w2); return [slope0(s.t, v1) / 1e3, 1e3 / (a - q), 1e3 / (a + q), v2[6000], cross(s.t, v2, 13.5) * 1e3]; } },
    { level: 3, title: 'Bobin direncini seç', text: 'Gerçek bir bobin, $R_2$ tel direncine seri bir $L$ indüktörüdür. S anahtarı uzun süredir kapalı ve $t=0$\'da açılıyor. Bobin, devre **kritik sönümlü** olacak şekilde sarılacak.',
      fig: 'I1 I 0,6 0,0 10m flip name=""\nW 0,0 13,0\nS1 SW 4,0 4,6 state=closed at=0 name="S" show="t = 0"\nR1 R 8.5,0 8.5,6 2k\nC1 C 13,0 13,6 0.5u v="v\u00a0"\nW 13,0 18,0\nL1 L 18,0 18,3 0.5 i="i"\nR2 R 18,3 18,6 R_2 name=""\nW 0,6 18,6\nGND 0,6', alt: 'Uçlarında kapalı bir anahtar olan 10 miliamperlik kaynak, 2 kiloohm, 0.5 mikrofarad ve R_2 ile seri 0.5 henry, hepsi paralel',
      ask: [{ q: r`$0^+$ anında $\frac{dv}{dt}$ kaçtır?`, ans: 20, unit: 'V/ms' }, { q: '$R_2$ kaç olmalıdır?', ans: 2.5, unit: 'kΩ' }, { q: 'Uzun süre sonra $i$ kaç olur?', ans: 4.444, unit: 'mA' }, { q: '$t = 1$ ms anında $i$ kaçtır?', ans: 3.559, unit: 'mA' }],
      hints: ['Durum denklemleri: üst düğümde KAY $C\\,v\'$ değerini, bobin üzerinden KGY $L\\,i\'$ değerini verir.', r`Kritik demek $(2\alpha)^2 = 4\omega_0^2$ demektir. Bilinmeyen olarak $x = R_2/L$ al.`],
      steps: [
        [r`$0^+$ anında $v = 0$ ve $i = 0$, bu yüzden 10 mA'in tamamı kondansatöre girer.`, r`\frac{dv}{dt}(0^+) = \frac{0.01}{0.5\times10^{-6}} \qquad = 20\ \text{V/ms}`],
        ['Durum denklemleri.', r`C\,v' = I-\frac{v}{R_1}-i,\qquad L\,i' = v-R_2\,i`],
        ['Dört sayı; $x = R_2/L$, birimi s⁻¹.', r`v' = -1000\,v-\tfrac1C\,i,\qquad i' = \tfrac1L\,v-x\,i`],
        ['Karakteristik sayılar.', r`2\alpha = 1000+x,\qquad \omega_0^2 = 1000\,x+\frac{1}{LC} \qquad = 1000\,x+4\times10^6`],
        ['Kritik sönüm.', r`(1000+x)^2 = 4000\,x+16\times10^6`],
        ['Parantezleri aç ve topla. Sol taraf yeniden bir kare olur.', r`x^2-2000x+10^6 = (x-1000)^2 \qquad = 16\times10^6`],
        ['Pozitif çözümü al.', r`x = 1000+4000 = 5000\ \text{s}^{-1}`],
        ['Bobin direnci.', r`R_2 = 5000\times0.5 = 2500\ \Omega`],
        ['Son değer: akım 2 kΩ ile 2.5 kΩ arasında bölünür.', r`i(\infty) = 10\times\frac{2}{4.5} = 4.44\ \text{mA}`],
        [r`Sönüm $\alpha = 3000$ s⁻¹. Akım 0'dan, $\frac{v-R_2i}{L} = 0$ eğimiyle başlar.`, r`i = 4.44-4.44\,(1+3000t)\,e^{-3000t}\ \text{mA}`],
        ['1 ms anında.', r`i = 4.44\,(1-4e^{-3}) = 3.56\ \text{mA}`],
      ],
      check_note: r`$\omega_0^2 = 1000\times5000+4\times10^6 = 9\times10^6$, yani $\omega_0 = 3000 = \alpha$. İstendiği gibi kritik.`,
      check: () => { const f = (R2, T = 3e-3, n = 3000) => BCC.sim(`I1 I 0,6 0,0 10m
W 0,0 13,0
S1 SW 4,0 4,6 state=closed at=0
R1 R 8,0 8,6 2k
C1 C 13,0 13,6 0.5u
W 13,0 18,0
L1 L 18,0 18,3 0.5
R2 R 18,3 18,6 ${R2}
W 0,6 18,6
GND 0,6`).tran({ T, n }), R = bis(500, 5000, x => { const s = f(x), [a, w2] = fit(s.t, s.i('L1'), .01 * 2000 / (2000 + x), 300, 900); return a * a < w2; }), s = f(R, .02, 20000); return [slope0(s.t, vc(s)) / 1e3, R / 1e3, s.end.i('L1') * 1e3, s.i('L1')[1000] * 1e3]; } },
    { level: 4, title: 'Var ve orada kal', text: r`Bu devrenin $v$ çıkışının 0 V'tan tam 10 V'a gitmesi isteniyor. Kaynak doğrudan son değerine sıçrarsa $v$ aşım yapar ve çınlar. Akıllı bir mühendis **iki** basamak kullanıyor: kaynak önce $V_1$'e sıçrıyor. $T$ anında son değerine sıçrıyor ve o andan sonra $v$ hiç değişmiyor. $t=0$'dan önce devre durgun.`,
      fig: 'V1 V 0,0 0,4 V_s flip name=""\nR1 R 0,0 5,0 50\nL1 L 5,0 9,0 50m i="i"\nR2 R 9,0 9,4 500\nW 9,0 14,0\nC1 C 14,0 14,4 2u v="v\u00a0"\nW 0,4 14,4', alt: 'V_s kaynağı, seri 50 ohm ve 50 milihenry, sonra paralel 500 ohm ve 2 mikrofarad, çıkış gerilimi v',
      ask: [{ q: 'Önce basit yol: kaynak, sonda 10 V verecek değere bir kerede sıçrıyor. $v$ en çok kaça çıkar?', ans: 13.70, unit: 'V' }, { q: 'Şimdi iki basamak. $T$ kaçtır?', ans: 0.9935, unit: 'ms' }, { q: '$V_1$ kaçtır?', ans: 8.027, unit: 'V' }, { q: r`0 ile $T$ arasında indüktördeki en büyük $i$ akımı kaçtır?`, ans: 42.69, unit: 'mA' }, { q: r`Daha sonra $v$'nin yine $T$ süresinde ve çınlamadan 10 V'tan 0 V'a dönmesi isteniyor. Kaynak 0 V'a gitmeden önce hangi değere sıçramalıdır?`, ans: 2.973, unit: 'V' }],
      hints: ['Ne seri ne paralel: durum denklemleriyle başla.', r`$v$'nin $T$'den sonra sabit kalması için $T$ anında iki şey doğru olmalı: kondansatör gerilimi **ve** indüktör akımı. Kondansatör akımı ne zaman sıfırdır?`, r`$V_1$'e tepkinin ilk tepesinde $v' = 0$'dır. O andaki durumu, sondaki kalıcı durumla karşılaştır.`, 'Dönüş için yeni hedefe olan uzaklığı kullan. Tepe formülü aşağı doğru da işler.'],
      steps: [
        ['**Devre.** Durum denklemleri, kaynaksız.', r`i' = -1000\,i-20\,v,\qquad v' = 5\times10^5\,i-1000\,v`],
        ['Karakteristik sayılar.', r`2\alpha = 2000,\qquad \omega_0^2 = 10^6+10^7 = 1.1\times10^7`],
        ['Buradan', r`\alpha = 1000\ \text{s}^{-1},\qquad \omega_d = \sqrt{10^7} = 3162\ \text{rad/s}`],
        ['**(a)** Sonda 10 V için kaynak şu değerde olmalı:', r`V_f = 10\times\frac{550}{500} = 11\ \text{V}`],
        ['Durgun başlangıçtan aşım.', r`p = e^{-1000\pi/3162} = 0.3703,\qquad v_{max} = 13.70\ \text{V}`],
        [r`**(b) “Değişmiyor” ne gerektirir?** $T$'den sonra devre 11 V'luk kaynağın kalıcı durumunda olmalıdır. Bu, iki durumu da belirler.`, r`v(T) = 10\ \text{V},\qquad i(T) = \frac{10}{500} = 20\ \text{mA}`],
        [r`KAY'a göre $i = \frac{v}{500}+Cv'$. Demek ki ikinci koşul $v'(T) = 0$ ile aynıdır. Birinci basamağın **tepesi** $T$ anında olmalı ve tepe 10 V olmalıdır.`],
        ['Durgun başlangıçtan ilk tepe yarım periyot sonra gelir.', r`T = \frac{\pi}{\omega_d} = 0.993\ \text{ms}`],
        [r`**(c)** Kaynak $V_1$'deyken $v$'nin hedefi $\frac{V_1}{1.1}$, tepesi $\frac{V_1}{1.1}(1+p)$'dir.`, r`\frac{V_1}{1.1}\times1.3703 = 10\qquad \Rightarrow\;V_1 = 8.03\ \text{V}`],
        [r`**(d)** $0<t<T$ için akımın hedefi $\frac{8.027}{550} = 14.6$ mA'dir. Akım 0'dan, $\frac{V_1}{L} = 160.5$ A/s eğimiyle başlar.`, r`B_1 = -14.6\ \text{mA}`],
        [r`Eğimden ve $\alpha B_1$'den $B_2$, hepsi mA cinsinden.`, r`B_2 = \frac{160\,540-14\,594}{3162} = 46.15`],
        ['Akım; parantez için kısa bir ad kullanıldı.', r`i = 14.6+e^{-1000t}\,b(t)\ \text{mA},\qquad b = 46.15\sin\omega_dt-14.6\cos\omega_dt`],
        [r`Eğimi: sinüs terimleri $1000\times(-46.15)+3162\times14.6 = 0$ verir. Yalnızca bir kosinüs kalır, o da $\omega_dt = \frac\pi2$ için sıfırdır.`, r`t = \frac T2 = 0.497\ \text{ms}`],
        ['Yerine koy. Kosinüs 0, sinüs 1.', r`i_{max} = 14.6+46.15\,e^{-0.4967} \qquad = 42.7\ \text{mA}`],
        [r`**(e) Dönüş yolu.** Başlangıç 10 V, durgun. Kaynak $V_2$'ye sıçrasın; hedef $u = \frac{V_2}{1.1}$ olur. Başlangıçtaki uzaklık $10-u$'dur. En alt noktada uzaklık $-p\,(10-u)$ olur.`, r`v(T) = u-p\,(10-u)`],
        [r`Bu nokta 0 V olmalıdır. O zaman $v' = 0$ ve $v = 0$'dan $i = 0$ çıkar ve kaynak 0'a gidebilir.`, r`u = \frac{10\,p}{1+p} = 2.703\ \text{V}`],
        ['Kaynak gerilimi.', r`V_2 = 1.1\times2.703 = 2.97\ \text{V}`],
      ],
      check_note: r`Yukarı basamaklar 8.03 V ve sonra $11-8.03 = 2.97$ V'tur. Dönüşte aynı iki büyüklük kullanılır: önce $11-2.97 = 8.03$ V, sonra 2.97 V aşağı. Böyle olması gerekir, çünkü denklemler doğrusaldır.`,
      check: () => { const src = odd(50, .05, 500, 2e-6), s1 = BCC.sim(src, { V1: step(1) }).tran({ T: 6e-3, n: 24000 }), v = vc(s1), k = 1 / BCC.sim(src).dc().vd('C1'), e = ext(s1.t, v), Vf = 10 * k, V1 = 10 / e[1], iMax = Math.max(...s1.i('L1').slice(0, Math.round(e[0] / s1.t[1]))) * V1; /* the way back, found by trial: the lowest value must be zero */ const low = V2 => ext(...(s => [s.t, vc(s)])(BCC.sim(src, { V1: { val: t => (t >= 0 ? V2 : Vf) } }).tran({ T: 2e-3, n: 4000 })))[1], V2 = bis(0, 8, x => low(x) < 0); /* and the two-step drive really stands still */ const q = BCC.sim(src, { V1: { val: t => (t < 0 ? 0 : t < e[0] ? V1 : Vf) } }).tran({ T: 6e-3, n: 12000, events: [e[0]] }), rest = Math.max(...vc(q).slice(2200).map(x => Math.abs(x - 10))); return rest > .01 ? [NaN, NaN, NaN, NaN, NaN] : [e[1] * Vf, e[0] * 1e3, V1, iMax * 1e3, V2]; } },
  ],
});
})();
