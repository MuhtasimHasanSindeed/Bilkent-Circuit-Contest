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
  intro: 'Bu derste RLC devresine bir kaynak eklenmektedir. Bunun için yeni bir yöntem gerekmez: çözüm, son değer ile önceki derste incelenen doğal tepkinin toplamıdır. Asıl çalışma, ilk andaki değerlerin bulunmasına ve devrenin türünün belirlenmesine yöneliktir.',
  goals: [
    r`$0^+$ anındaki değerleri **ve eğimleri**, ayrıca son değerleri yeniden çizilen devrelerden bulmak`,
    'Basamak tepkisinin, son değer ile doğal tepkinin toplamı olduğunu kanıtlamak',
    'Seri ve paralel RLC devrelerinin basamak tepkisini üç sönüm durumu için yazmak',
    'Aşımı, tepe zamanını ve yerleşme süresini hesaplamak',
    'Sönümü devreden belirlemek: L ve C\'nin uçlarından görülen direnci bulmak',
    'Enerji depolayan iki eleman içeren her devreyi, iki durum denklemi yazıp bunları birleştirerek çözmek',
    'Bir darbeyi iki basamağın toplamı olarak ele almak',
  ],
  prereqs: [
    { title: 'Doğal tepkinin üç biçimi', body: [
      r`Bu bilgiler [RLC devrelerinde doğal tepki](#/lesson/t3) dersinde verilmiştir. $x''+2\alpha x'+\omega_0^2x = 0$ denklemini sağlayan kaynaksız bir devrenin tepkisi üç biçimden birini alır. Üs işareti eğimi gösterir: $x' = \frac{dx}{dt}$.`,
      { table: [['Durum', 'Doğal tepki'], [r`aşırı sönümlü, $\alpha>\omega_0$`, r`$A_1e^{s_1t}+A_2e^{s_2t}$, $\;s = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}$`], [r`kritik sönümlü, $\alpha=\omega_0$`, r`$(B_1+B_2t)\,e^{-\alpha t}$`], [r`az sönümlü, $\alpha<\omega_0$`, r`$e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)$, $\;\omega_d = \sqrt{\omega_0^2-\alpha^2}$`]] },
      r`Böyle bir eğrinin başlangıç değeri $x_0$, başlangıç eğimi $x_0'$ ise alttaki iki satırın ikisinde de $B_1 = x_0$ olur. Kritik sönümlü durumda $B_2 = x_0'+\alpha x_0$, az sönümlü durumda ise $B_2 = (x_0'+\alpha x_0)/\omega_d$ olur.`,
      r`Seri devrede $\alpha = \frac{R}{2L}$, paralel devrede $\alpha = \frac{1}{2RC}$ olur. Her iki devrede de $\omega_0 = \frac{1}{\sqrt{LC}}$ bağıntısı geçerlidir.`,
      { ask: { q: r`$x_0 = -8$, $x_0' = 0$, $\alpha = 3$ s⁻¹ ve $\omega_d = 4$ rad/s için $B_2$ kaçtır?`, ans: -6, unit: '', why: r`$(0+3\times(-8))/4 = -6$.` } },
    ] },
    { title: 'Basamak kavramı', body: [
      r`**Basamak**, $t=0$ anında ani olarak değişen ve sonra sabit kalan bir kaynak değeridir. Bir pilin devreye anahtarla bağlanması buna örnektir. Kitaplarda, $t=0$'dan önce 0, sonra 1 değerini alan fonksiyon $u(t)$ ile gösterilir. Buna göre “$12\,u(t)$ V”, kaynak geriliminin önce 0 V, sonra 12 V olduğunu belirtir.`,
      { plot: { x: [-2, 4], y: [0, 14], xl: 't (ms)', yl: 'kaynak (V)', height: 220, alt: 'Sıfır anında sıfırdan 12 volta yükselen bir basamak', series: [{ pts: [[-2, 0], [0, 0], [0, 12], [4, 12]], c: 1 }] } },
      r`$12\,u(-t)$ bunun tersidir: kaynak gerilimi önce 12 V, sonra 0 V'tur. 0 V'luk bir gerilim kaynağı **kısa devreye**, 0 A'lik bir akım kaynağı ise **açık devreye** eşdeğerdir.`,
    ] },
    { title: 'Bir eğrinin tepe noktası', body: [
      'Düzgün bir eğrinin tepe noktasında eğim sıfırdır. Eğim, tepe noktasından önce pozitif, sonra negatiftir. Bir maksimumu veya minimumu bulmak için eğim hesaplanır ve sıfıra eşitlenir. Bu denklemden $t$ bulunur ve bu $t$ değeri eğrinin ifadesinde yerine yazılır.',
      { derive: [
        [r`x = 10\,(e^{-t}-e^{-4t})`, 'Sıfırdan başlayan, yükselen ve sonra yeniden azalan bir eğri örnek alınır.'],
        [r`x' = 10\,(-e^{-t}+4e^{-4t})`, r`$e^{st}$ fonksiyonunun eğimi $s\,e^{st}$'dir.`],
        [r`e^{-t} = 4e^{-4t}`, 'Eğim sıfıra eşitlenir.'],
        [r`e^{3t} = 4\;\Rightarrow\;t = \tfrac13\ln4 = 0.462`, r`İki taraf $e^{4t}$ ile çarpılır ve logaritma alınır.`],
        [r`x = 10\,(0.630-0.157) = 4.72`, 'Bulunan değer yerine yazılır.'],
      ] },
      { ask: { q: r`$t\,e^{-5t}$ fonksiyonu hangi $t$ değerinde tepe noktasına ulaşır?`, ans: 0.2, unit: '', why: r`Eğim $(1-5t)e^{-5t}$'dir. Eğim $t = 1/5$ için sıfır olur.` } },
    ] },
    { title: 'Kaynakların etkisiz hâle getirilmesi, Thévenin ve Norton eşdeğerleri', body: [
      '- Bir gerilim kaynağını **etkisiz hâle getirmek** için kaynağın yerine kısa devre konur. Bir akım kaynağı ise devreden çıkarılır. Bağımlı kaynaklar devrede kalır.\n- Dirençlerden ve kaynaklardan oluşan her devre, iki ucu bakımından $R_{th}$ direncine seri bir $V_{th}$ kaynağına veya $R_{th}$ direncine paralel bir $I_N = V_{th}/R_{th}$ kaynağına eşdeğerdir. Bkz. [Eşdeğer devreler ve ölçme](#/lesson/s4).\n- Devrede tek bir kondansatör veya tek bir indüktör varsa $R_{th}$ zaman sabitini belirler. Bkz. [Birinci dereceden devreler](#/lesson/t2). Bu derste aynı düşünceyle sönüm bulunur.',
    ] },
  ],
  sections: [
    { title: 'İlk an ve bu andaki eğimler', body: [
      'İkinci dereceden bir devrenin çözümü için iki başlangıç bilgisi gerekir: bir değer ve bir eğim. Sınavlarda puanların çoğu bunların bulunması sırasında kaybedilir. Aşağıdaki dört bilgi bunun için yeterlidir.',
      { key: r`**Anahtarlama anında**

1. $v_C(0^+) = v_C(0^-)$. Kondansatör gerilimi ani olarak değişmez.
2. $i_L(0^+) = i_L(0^-)$. İndüktör akımı ani olarak değişmez.
3. $\dfrac{dv_C}{dt}(0^+) = \dfrac{i_C(0^+)}{C}$
4. $\dfrac{di_L}{dt}(0^+) = \dfrac{v_L(0^+)}{L}$` },
      '3. ve 4. bilgiler, eleman denklemlerinin eğime göre düzenlenmiş biçimleridir. Bu bilgiler yardımıyla bir eğimin bulunması, bir akımın veya gerilimin bulunmasına indirgenir. Bu akım veya gerilim ise bir **dirençli devrede** KAY ve KGY ile hesaplanır:',
      { table: [['Devre çizimi', 'Kondansatör', 'İndüktör'], [r`**önce**, $0^-$`, 'açık devre', 'kısa devre'], [r`**başlangıç**, $0^+$`, r`gerilim kaynağı $v_C(0^-)$`, r`akım kaynağı $i_L(0^-)$`], [r`**son**, $\infty$`, 'açık devre', 'kısa devre']] },
      { example: 'değerler, eğimler ve son değerler', text: 'Anahtar uzun süredir açıktır ve $t=0$ anında kapanmaktadır. $0^+$ anında $i_L$ ve $v_C$ değerlerini, bunların eğimlerini ve $v_A$\'nın eğimini bulunuz. Ardından son değerleri hesaplayınız.', fig2: FIRST, alt: '20 voltluk kaynak, 1 kiloohmluk dirençle A düğümüne bağlıdır. A ile toprak arasında, anahtara seri 1 kiloohmluk bir direnç vardır. A düğümünden 0.2 henrilik indüktörle ikinci bir düğüme geçilir; bu düğüm ile toprak arasında 0.5 mikrofaradlık kondansatör ve 4 kiloohmluk direnç paraleldir', steps: [
        ['**Öncesi.** İndüktör kısa devre, kondansatör açık devredir. Toplam direnci $1+4 = 5$ kΩ olan tek bir çevre kalır.', r`i_L(0^-) = \frac{20}{5} = 4\ \text{mA},\qquad v_C(0^-) = 4\times4 = 16\ \text{V}`, 'V1 V 0,0 0,4 20 flip name=""\nR1 R 0,0 4,0 1k\nW 4,0 8,0\nCo OPEN 8,0 8,4 v="v_C"\nW 8,0 12,0\nR3 R 12,0 12,4 4k i="i_L"\nW 0,4 12,4', 'Anahtarlamadan önce: 20 voltluk kaynak, 1 kiloohm ve 4 kiloohm tek çevrededir, kondansatör açık devredir'],
        ['**Başlangıç.** Anahtar kapalıdır. İndüktör 4 mA\'lik bir akım kaynağı, kondansatör 16 V\'luk bir gerilim kaynağı olarak çizilir.', '', 'V1 V 0,0 0,4 20 flip name=""\nR1 R 0,0 4,0 1k\nR2 R 4,0 4,4 1k\nIL I 4,0 9,0 4m name="i_L"\nVc V 9,0 9,4 16 name="v_C"\nW 9,0 14,0\nR3 R 14,0 14,4 4k\nW 0,4 14,4\nN 4,0 A t', 'Sıfır artı anında indüktör 4 miliamperlik, kondansatör 16 voltluk bir kaynakla gösterilir'],
        ['A düğümüne KAY uygulanır (mA ve kΩ birimleriyle).', r`\frac{20-v_A}{1} = \frac{v_A}{1}+4\;\Rightarrow\;v_A(0^+) = 8\ \text{V}`],
        ['Buna göre $v_A$, 16 V\'tan 8 V\'a ani olarak değişmiştir. Şimdi indüktör gerilimi bulunur; + ucu akımın girdiği taraftadır.', r`v_L = v_A-v_C = 8-16 = -8\ \text{V}`],
        ['Akımın eğimi hesaplanır.', r`\frac{di_L}{dt}(0^+) = \frac{-8}{0.2} \qquad = -40\ \text{A/s} = -40\ \text{mA/ms}`],
        ['Kondansatörün bağlı olduğu düğüme KAY uygulanır. Düğüme 4 mA gelir, 4 kΩ\'luk dirençten de $16/4 = 4$ mA geçer.', r`i_C(0^+) = 4-4 = 0\;\Rightarrow\;\frac{dv_C}{dt}(0^+) = 0`],
        ['**Başka bir büyüklüğün eğimi.** A düğümündeki KAY denklemi her an geçerlidir. Bu nedenle denklemin iki tarafının da eğimi alınabilir.', r`-v_A' = v_A'+i_L'\;\Rightarrow\;v_A' = -\tfrac12i_L'`],
        ['1 kΩ × 1 mA = 1 V olduğundan:', r`\frac{dv_A}{dt}(0^+) = 20\ \text{V/ms}`],
        ['**Son durum.** İndüktör kısa devre, kondansatör açık devredir. A düğümünün solundaki kısmın Thévenin eşdeğeri 10 V ve 0.5 kΩ\'dur.', r`i_L(\infty) = \frac{10}{4.5} = 2.22\ \text{mA},\qquad v_C(\infty) = 8.89\ \text{V}`],
      ] },
      { trap: r`3. bilgide kondansatör **akımı**, 4. bilgide indüktör **gerilimi** kullanılır. $i_L$ ani olarak değişmez, ancak anahtarlamanın hemen ardından değişmeye başlayabilir. Bir büyüklüğün ani olarak değişmemesi, eğiminin sıfır olduğu anlamına gelmez.` },
      { trap: r`Eğim hesabında $v_L$'nin son değeri veya anahtarlamadan önceki değeri kullanılmamalıdır. Anahtarlamadan önce $v_L = 0$ idi. $0^+$ anında ise bu gerilim $-8$ V olmuştur.` },
      { ask: { q: r`10 V'luk bir pil, $t=0$ anında birbirine seri bağlı R = 100 Ω, L = 50 mH ve yüksüz bir C'den oluşan devreye bağlanmaktadır. $0^+$ anında $\frac{di}{dt}$ kaçtır?`, ans: 200, unit: 'A/s', why: r`Bu anda akım sıfır olduğundan $R$'nin gerilimi sıfırdır. $C$'nin gerilimi de sıfırdır. 10 V'un tamamı $L$'nin uçları arasındadır: $10/0.05 = 200$ A/s.` } },
      { ask: { q: 'Aynı devrede kondansatör geriliminin $0^+$ anındaki eğimi kaçtır?', ans: 0, unit: 'V/s', why: 'Kondansatör akımı indüktör akımına eşittir ve bu akım o anda hâlâ sıfırdır.' } },
    ] },
    { title: 'Basamak tepkisi = son değer + doğal tepki', body: [
      'Seri devre, gerilimi $V$ olan bir kaynağa bağlanır.',
      { fig: 'V1 V 0,0 0,4 V flip name=""\nS1 SW 0,0 3,0 state=closed name="S"\nR1 R 3,0 7,0 R name="" i="i"\nL1 L 7,0 11,0 L name=""\nC1 C 11,0 11,4 C name="" v="v\u00a0"\nW 0,4 11,4', alt: 'V kaynağı, kapalı anahtar, R direnci, L indüktörü ve C kondansatörü tek çevrededir; i akımı üst levhaya girer, v kondansatörün gerilimidir' },
      { derive: [
        [r`Ri+L\,\frac{di}{dt}+v = V`, 'KGY uygulanır. Kaynaksız devreden tek fark, sağ taraftaki $V$ terimidir.'],
        [r`\frac{d^2v}{dt^2}+2\alpha\,\frac{dv}{dt}+\omega_0^2\,v = \omega_0^2\,V`, r`$i = C\frac{dv}{dt}$ yerine yazılır ve önceki derste olduğu gibi denklem $LC$'ye bölünür. Burada $\alpha = \frac{R}{2L}$ ve $\omega_0^2 = \frac{1}{LC}$ olur.`],
      ], title: 'Kaynaklı denklem' },
      { h: 'Son değere olan uzaklık' },
      r`Uzun süre sonra devredeki büyüklükler artık değişmez. Bu durumda iki eğim de sıfırdır ve denklemden $v(\infty) = V$ elde edilir. Bu sonuç, RC devresinde kullanılan yöntemin burada da uygulanabileceğini gösterir: $v$'nin kendisi yerine **son değere olan uzaklığı** incelenir.`,
      { derive: [
        [r`y = v-v(\infty)`, '$y$ uzaklığı tanımlanır. Bu uzaklık negatif olabilir.'],
        [r`y' = v',\qquad y'' = v''`, r`$v(\infty)$ sabit olduğundan eğimi sıfırdır.`],
        [r`y''+2\alpha y'+\omega_0^2\,(y+V) = \omega_0^2V`, r`$v = y+V$ yerine yazılır.`],
        [r`y''+2\alpha y'+\omega_0^2\,y = 0`, r`$\omega_0^2V$ terimleri sadeleşir. **Uzaklık, kaynaksız devrenin denklemini sağlar.**`],
        [r`v(t) = v(\infty)+\text{doğal tepki}`, r`Buna göre $y$, bilinen üç biçimden birine sahiptir.`],
      ], title: 'Kanıt' },
      { key: r`**İkinci dereceden her devrenin DC basamağa tepkisi**

$x(t) = x(\infty)+x_n(t)$

$x_n$ aşırı, kritik veya az sönümlü biçimdedir. $\alpha$ ve $\omega_0$, bağımsız kaynakları etkisiz hâle getirilmiş devreden bulunur.

Sabitler, **uzaklığın** başlangıç değerlerinden hesaplanır: $x_n(0^+) = x(0^+)-x(\infty)$ ve $x_n'(0^+) = x'(0^+)$.` },
      r`Bu sonuç yalnızca $v_C$ için değil, devredeki **her** gerilim ve akım için geçerlidir. Nedeni [RC devrelerinde geçici durum](#/lesson/s6/3) dersinde açıklananla aynıdır: Diğer her büyüklük, kaynaklardan gelen sabit bir terim ile $v_C$ ve $i_L$'nin sabit katlarının toplamıdır. Bu iki büyüklük de aynı üstel terimleri içerir.`,
      { h: 'Çözüm sırası' },
      '1. Öncesi: $v_C(0^-)$ ve $i_L(0^-)$ bulunur.\n2. Başlangıç: istenen büyüklüğün değeri ve eğimi bulunur.\n3. Son durum: büyüklüğün son değeri bulunur.\n4. Kaynaklar etkisiz: $\\alpha$, $\\omega_0$ ve sönüm durumu belirlenir.\n5. Sabitler, son değere olan uzaklıktan hesaplanır.',
      { trap: r`Sabitler doğrudan $v(0^+)$ değerinden hesaplanmamalıdır. Sabitler $x_n$'ye aittir ve $x_n(0^+) = v(0^+)-v(\infty)$ olur. 0 V'tan başlayıp 12 V'ta biten bir devrede $x_n(0^+) = -12$ V'tur.` },
      { ask: { q: r`$v(0^+) = 5$ V, $v(\infty) = 20$ V ve $\frac{dv}{dt}(0^+) = 0$'dır. Devre kritik sönümlüdür ve $\alpha = 100$ s⁻¹'dir. $B_1$ kaçtır?`, ans: -15, unit: 'V', why: r`$B_1 = 5-20 = -15$ V.` } },
    ] },
    { title: 'Seri devrenin üç sönüm durumundaki basamak tepkisi', body: [
      r`Önceki derste incelenen devre, bu kez 12 V'luk bir kaynakla ele alınmaktadır. $L = 0.5$ H ve $C = 0.5$ µF olduğundan $\omega_0 = 2000$ rad/s'dir. Devre başlangıçta enerjisizdir: $v(0) = 0$ ve $i(0) = 0$.`,
      { derive: [
        [r`v(\infty) = 12\ \text{V}`, 'Son durumda akım geçmez, bu nedenle $R$ ve $L$\'nin gerilimleri sıfırdır.'],
        [r`x_n(0^+) = 0-12 = -12\ \text{V}`, 'Başlangıçtaki uzaklık bulunur.'],
        [r`x_n'(0^+) = \frac{i(0^+)}{C} = 0`, 'İndüktör akımı ani olarak değişmediğinden akım sıfırdır.'],
      ], title: 'Üç durumda da ortak olan değerler' },
      { example: '2.5 kΩ, aşırı sönümlü', steps: [
        [r`$\alpha = 2500$ s⁻¹.`, r`s = -2500\pm1500 \qquad = -1000,\ -4000\ \text{s}^{-1}`],
        ['Uzaklığın sabitleri yazılır.', r`A_1+A_2 = -12,\qquad A_1+4A_2 = 0`],
        ['Denklemler çözülür.', r`A_2 = 4,\qquad A_1 = -16`],
        ['Son değer eklenir.', r`v = 12-16\,e^{-1000t}+4\,e^{-4000t}\ \text{V}`],
      ] },
      { example: '2 kΩ, kritik sönümlü', steps: [
        [r`$\alpha = 2000$ s⁻¹ $= \omega_0$.`, r`B_1 = -12,\qquad B_2 = 0+2000\times(-12) = -24\,000`],
        ['Sonuç elde edilir.', r`v = 12-(12+24\,000\,t)\,e^{-2000t}\ \text{V}`],
      ] },
      { example: '1.2 kΩ, az sönümlü', steps: [
        [r`$\alpha = 1200$ s⁻¹.`, r`\omega_d = \sqrt{2000^2-1200^2} = 1600\ \text{rad/s}`],
        ['Sabitler hesaplanır.', r`B_1 = -12,\qquad B_2 = \frac{0+1200\times(-12)}{1600} = -9`],
        ['Sonuç elde edilir.', r`v = 12-e^{-1200t}(12\cos1600t+9\sin1600t)\ \text{V}`],
      ] },
      { plot: { x: [0, 6], y: [0, 15], xl: 't (ms)', yl: 'v (V)', alt: '12 volta yaklaşan üç basamak tepkisi. Az sönümlü tepki 12 voltun üstüne çıkar ve geri döner.', series: [{ name: '1.2 kΩ, az sönümlü', f: t => 12 - E(-1.2 * t) * (12 * C(1.6 * t) + 9 * N(1.6 * t)), c: 1 }, { name: '2 kΩ, kritik sönümlü', f: t => 12 - (12 + 24 * t) * E(-2 * t), c: 2 }, { name: '2.5 kΩ, aşırı sönümlü', f: t => 12 - 16 * E(-t) + 4 * E(-4 * t), c: 3 }], h: [{ y: 12, label: '' }] }, cap: 'Eğrilerin üçü de sıfır eğimle başlar, çünkü indüktör akımının sıfırdan başlayarak artması gerekir. İndüktör içermeyen bir RC devresinin tepkisi ise en büyük eğimiyle başlar.' },
      r`Bu eğriler önceki derste verilen boşalma eğrileriyle karşılaştırılabilir. Her biri, $12$ ile eski eğrinin farkına eşittir. Bunun nedeni, son değere olan uzaklığın, işareti dışında, aynı denklemi ve aynı başlangıç koşullarını sağlamasıdır.`,
      { video: 'rlc-step' },
      { h: 'Akım' },
      r`Akım, bulunan sonuçtan $i = C\frac{dv}{dt}$ ile hesaplanabilir veya $i$ için doğrudan çözüm yapılabilir. Doğrudan çözümde $i(\infty) = 0$ ve $i(0^+) = 0$ değerleri ile $\frac{di}{dt}(0^+) = \frac{v_L(0^+)}{L} = \frac{12}{0.5} = 24$ A/s eğimi gerekir. Az sönümlü durumda $i = \frac{24}{1600}\,e^{-1200t}\sin1600t = 15\,e^{-1200t}\sin1600t$ mA elde edilir.`,
      { trap: r`Devre başlangıçta enerjisiz değilse yukarıdaki eğriler ve sabitler geçerli değildir. $i(0)\ne0$ ise $v$'nin başlangıç eğimi $\frac{i(0)}{C}$'dir. Bu durumda beş adım yeniden uygulanmalıdır.` },
      { ask: { q: '2.5 kΩ\'luk devrede 1 ms anında $v$ kaçtır?', ans: 6.187, unit: 'V', why: r`$12-16e^{-1}+4e^{-4} = 12-5.886+0.073 = 6.19$ V.` } },
    ] },
    { title: 'Aşım, tepe zamanı ve yerleşme süresi', body: [
      r`Az sönümlü bir devrede kondansatör gerilimi son değerini aşar. Bu bölümde aşımın büyüklüğü ve zamanı hesaplanmaktadır. Başlangıçta enerjisiz olan ve son değeri $V_f$ olan bir devre ele alınır.`,
      { derive: [
        [r`v = V_f\big[1-e^{-\alpha t}\big(\cos\omega_dt+\tfrac{\alpha}{\omega_d}\sin\omega_dt\big)\big]`, r`Önceki bölümün sonucu harflerle yazılır: $B_1 = -V_f$ ve $B_2 = -\frac{\alpha}{\omega_d}V_f$.`],
        [r`v' = V_f\,e^{-\alpha t}\left(\tfrac{\alpha^2}{\omega_d}+\omega_d\right)\sin\omega_dt`, 'Çarpımın türevi kuralı uygulanır. $+\\alpha\\cos$ ve $-\\alpha\\cos$ terimleri birbirini götürür.'],
        [r`v' = V_f\,\frac{\omega_0^2}{\omega_d}\,e^{-\alpha t}\sin\omega_dt`, r`$\alpha^2+\omega_d^2 = \omega_0^2$ olduğundan bu sonuç elde edilir.`],
        [r`\sin\omega_dt = 0\;\Rightarrow\;t_p = \frac{\pi}{\omega_d}`, 'Eğim, başlangıçtan sonra ilk kez açı $\\pi$ olduğunda sıfırlanır. Bu süre yarım periyottur.'],
        [r`v(t_p) = V_f\left[1+e^{-\alpha\pi/\omega_d}\right]`, r`Bu anda kosinüs $-1$, sinüs 0 değerini alır.`],
      ], title: 'İlk tepe noktası' },
      { key: r`**Başlangıçta enerjisiz, az sönümlü devrenin basamak tepkisi**

Tepe zamanı $\;t_p = \dfrac{\pi}{\omega_d}$

Basamağın kesri olarak aşım: $\;p = e^{-\alpha\pi/\omega_d}$

En büyük değer $\;v_{max} = V_f\,(1+p)$` },
      r`Basamak $V_a$'dan $V_b$'ye ise ve devre basamaktan önce kalıcı durumdaysa tepe değeri $V_b+p\,(V_b-V_a)$ olur. Tepe noktasını, $2t_p$ anında uzaklığı basamağın $p^2$ katı olan bir çukur, $3t_p$ anında uzaklığı basamağın $p^3$ katı olan bir tepe izler ve bu böyle sürer. Her uç noktanın son değere uzaklığı, bir önceki uç noktanınkinin $p$ katıdır.`,
      { h: 'Sönümsüz durum' },
      r`$R = 0$ için $p = 1$ elde edilir. Kondansatör gerilimi $2V_f$'ye, yani kaynak geriliminin iki katına çıkar. Başlangıçta enerjisiz bir devrede ulaşılabilecek en büyük değer budur.`,
      { h: 'Yerleşme' },
      r`Son değere olan uzaklık $\pm M e^{-\alpha t}$ sınırları içinde kalır. Birinci dereceden devrelerde olduğu gibi $e^{-5}<\%1$'dir. Buna göre yaklaşık yerleşme süreleri şöyledir:`,
      { table: [['Durum', 'Yaklaşık yerleşme süresi'], ['az sönümlü', r`$5/\alpha$`], ['kritik sönümlü', r`$7/\alpha$ ($t$ çarpanı süreyi biraz uzatır)`], ['aşırı sönümlü', r`$5/|s_1|$ ($s_1$: yavaş sönen terimin kökü)`]] },
      { h: 'Sönüm oranı' },
      r`Aşım yalnızca $\zeta = \alpha/\omega_0$ (zeta) oranına, yani **sönüm oranına** bağlıdır. $\omega_d = \omega_0\sqrt{1-\zeta^2}$ olduğundan $p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ elde edilir.`,
      { table: [[r`$\zeta$`, '0', '0.1', '0.2', '0.4', '0.6', '0.8', '1'], ['aşım', '%100', '%73', '%53', '%25', '%9.5', '%1.5', '0']] },
      { explore: { title: 'Basamak tepkisinin biçimi', live: false, text: r`$L = 0.5$ H ve $C = 0.5$ µF değerlerine sahip bir seri devre verilmiştir. Kaynak gerilimi ani olarak 12 V'a çıkar. Kondansatör gerilimi $v(0)$'dan başlar ve başlangıç akımı sıfırdır. Eğri, bir devre çözücü tarafından hesaplanmaktadır.`, params: [{ k: 'R', label: 'Direnç', min: 0, max: 5000, step: 100, val: 500, unit: 'Ω' }, { k: 'v', label: 'Başlangıç gerilimi $v(0)$', min: 0, max: 12, step: 1, val: 0, unit: 'V' }],
        read: p => { const a = p.R, w2 = 4e6 - a * a, w = Math.sqrt(Math.max(w2, 0)); return w2 > 0 ? [[r`$\zeta$`, (a / 2000).toFixed(2)], ['Tepe zamanı', PI / w, 's'], ['Aşım', '%' + (100 * E(-a * PI / w)).toFixed(1)], ['En büyük değer', 12 + (12 - p.v) * E(-a * PI / w), 'V']] : [[r`$\zeta$`, (a / 2000).toFixed(2)], ['Aşım', 'yok'], ['Yaklaşık yerleşme süresi', a === 2000 ? 3.5e-3 : 5 / (a - Math.sqrt(-w2)), 's']]; },
        plot: p => { const s = BCC.sim(ser(p.R || 1e-3, .5, 5e-7, 12, p.v)).tran({ T: .012, n: 900, ic: true }); return { x: [0, 12], y: [0, 26], xl: 't (ms)', yl: 'v (V)', alt: 'Kondansatör geriliminin basamak tepkisi', series: [{ pts: pts(s.t, vc(s)), c: 1 }], h: [{ y: 12, label: '12 V' }] }; },
        note: p => p.v === 12 ? 'Başlangıç değeri son değere eşittir. Bu nedenle devrede değişim olmaz.' : p.R === 0 ? 'Sönüm yoktur. Gerilim sürekli salınır ve başlangıçta 12 V\'un ne kadar altındaysa o kadar üstüne çıkar.' : 'Aşım, son değerin değil, **basamağın**, yani $12-v(0)$ farkının bir kesridir.' } },
      { trap: r`$p$ formülü, eğimin sıfır olduğu **enerjisiz** bir başlangıç için geçerlidir. Akım için veya $i(0)\ne0$ ile başlayan bir $v_C$ için kullanılamaz. Bu durumlarda eğim ayrıca hesaplanıp sıfıra eşitlenmelidir.` },
      { trap: r`“Aşırı sönümlü devrede aşım olmaz” ifadesi, yalnızca başlangıçta enerjisiz bir devre için kesin olarak doğrudur. İndüktörden başlangıçta büyük bir akım geçiyorsa aşırı sönümlü bir devrede bile $v_C$ son değerini bir kez aşabilir.` },
      { ask: { q: r`Başlangıçta enerjisiz bir seri devrede $\alpha = 1000$ s⁻¹, $\omega_d = 3000$ rad/s ve kaynak gerilimi 5 V'tur. Kondansatör geriliminin en büyük değeri kaçtır?`, ans: 6.755, unit: 'V', why: r`$p = e^{-\pi/3} = 0.351$ olduğundan $5\times1.351 = 6.75$ V elde edilir.` } },
    ] },
    { title: 'Paralel devrenin basamak tepkisi', body: [
      r`Bu kez bir akım kaynağı, birbirine paralel bağlı R, L ve C'yi beslemektedir. Burada en uygun değişken **indüktör akımıdır**, çünkü son durumda indüktör kısa devredir ve kaynak akımının tamamı ondan geçer.`,
      { fig: 'I1 I 0,4 0,0 I flip name=""\nW 0,0 14,0\nR1 R 5,0 5,4 R name="" i="i_R"\nL1 L 9.5,0 9.5,4 L name="" i="i_L"\nC1 C 14,0 14,4 C name="" v="v\u00a0"\nW 0,4 14,4', alt: 'R, L ve C\'ye paralel I akım kaynağı; indüktör akımı i_L, ortak gerilim v ile gösterilir' },
      { derive: [
        [r`\frac vR+i_L+C\,\frac{dv}{dt} = I`, 'Üst düğüme KAY uygulanır.'],
        [r`v = L\,\frac{di_L}{dt}`, 'İndüktörün gerilimi ortak gerilime eşittir.'],
        [r`LC\,\frac{d^2i_L}{dt^2}+\frac LR\,\frac{di_L}{dt}+i_L = I`, 'Yerine yazılır.'],
        [r`i_L''+\frac{1}{RC}\,i_L'+\frac{1}{LC}\,i_L = \frac{1}{LC}\,I`, r`Denklem $LC$'ye bölünür. Seri devredekiyle aynı biçim elde edilir; burada $2\alpha = \frac{1}{RC}$'dir.`],
        [r`i_L(\infty) = I,\qquad v(\infty) = 0`, 'Son durumda bütün eğimler sıfırdır. İndüktör, diğer elemanları kısa devre eder.'],
      ], title: '$i_L$ için diferansiyel denklem' },
      r`Burada da dualite görülür: Paralel devrede $i_L$, seri devrede $v_C$ ile aynı biçimde değişir. Başlangıç eğimi $i_L'(0^+) = \frac{v(0^+)}{L}$'dir. Devre başlangıçta enerjisizse aşım ve tepe zamanı formüllerinin tümü $i_L$ için geçerlidir.`,
      { example: 'gerilim kaynağıyla beslenen paralel devre', text: 'Devre başlangıçta enerjisizdir. Anahtar $t=0$ anında kapanmaktadır. $i_L(t)$ ve $v(t)$ ifadelerini bulunuz.', fig2: 'V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 3,0 state=open name="S" show="t = 0"\nR1 R 3,0 7,0 600\nR2 R 7,0 7,4 1.2k\nW 7,0 16,0\nL1 L 11.5,0 11.5,4 0.5 i="i_L"\nC1 C 16,0 16,4 0.5u v="v\u00a0"\nW 0,4 16,4', alt: '12 voltluk kaynak, anahtar ve 600 ohmluk dirençle bir düğüme bağlıdır; bu düğüm ile alt tel arasında 1.2 kiloohm, 0.5 henri ve 0.5 mikrofarad paraleldir', steps: [
        ['L ve C birbirine paraleldir. Bunların solunda kalan kısım bir Norton eşdeğerine dönüştürülür.', r`I = \frac{12}{600} = 20\ \text{mA},\qquad R = \frac{600\times1200}{1800} = 400\ \Omega`, 'I1 I 0,4 0,0 20m flip name=""\nW 0,0 13,0\nR1 R 4.5,0 4.5,4 400 name=""\nL1 L 9,0 9,4 0.5 i="i_L" name=""\nC1 C 13,0 13,4 0.5u name="" v="v\u00a0"\nW 0,4 13,4', 'Norton eşdeğeri: 400 ohm, 0.5 henri ve 0.5 mikrofarada paralel 20 miliamperlik akım kaynağı'],
        ['Sönüm katsayısı hesaplanır.', r`\alpha = \frac{1}{2\times400\times0.5\times10^{-6}} = 2500\ \text{s}^{-1}`],
        [r`$\omega_0 = 2000$ rad/s olduğundan devre aşırı sönümlüdür.`, r`s = -1000,\ -4000\ \text{s}^{-1}`],
        ['$i_L$\'nin başlangıç ve son değerleri yazılır. Eğim $v(0^+)/L = 0$\'dır.', r`i_L(0^+) = 0,\qquad i_L(\infty) = 20\ \text{mA}`],
        ['Uzaklığın sabitleri yazılır.', r`A_1+A_2 = -20,\qquad A_1+4A_2 = 0`],
        ['Sonuç elde edilir.', r`i_L = 20-26.7\,e^{-1000t}+6.67\,e^{-4000t}\ \text{mA}`],
        [r`Gerilim, $v = L\,i_L'$ bağıntısından bulunur.`, r`v = 13.3\,(e^{-1000t}-e^{-4000t})\ \text{V}`],
        [r`$v$'nin başlangıç eğimi iki yoldan hesaplanarak sağlama yapılır. Formülden $13.3\times3000 = 40\,000$ V/s bulunur. KAY'a göre 20 mA'in tamamı kondansatöre girer: $\frac{0.02}{0.5\times10^{-6}} = 40\,000$ V/s.`],
      ] },
      { trap: r`Paralel devrede $v$, kaynak gerilimine **yaklaşmaz**. Son değeri sıfırdır, çünkü indüktör kalıcı durumda kısa devredir.` },
      { ask: { q: 'Başlangıçta enerjisiz bir paralel RLC devresine 50 mA\'lik bir akım basamağı uygulanmaktadır. Aşım %20\'dir. İndüktör akımının en büyük değeri kaçtır?', ans: 60, unit: 'mA', why: r`$50\times1.2 = 60$ mA bulunur. Bu devrede aşım yapan büyüklük $i_L$'dir.` } },
    ] },
    { title: 'Sönümün devreden belirlenmesi', body: [
      'Sınavda devrenin “seri” veya “paralel” olduğu belirtilmez. Devrede birkaç direnç ve kaynak bulunabilir. Bu nedenle L ve C\'nin uçlarından görülen direncin belirlenmesi gerekir.',
      { key: r`**Devre türünün belirlenmesi**

1. Devre, anahtarlamadan **sonraki** hâliyle çizilir.
2. Bağımsız kaynaklar etkisiz hâle getirilir: gerilim kaynağı → kısa devre, akım kaynağı → açık devre.
3. Yalnızca L ve C'nin bağlantısı incelenir.
   
- L ve C'den her an aynı akım geçiyorsa devre **seridir**. $R$, seri L–C kolunun uçlarından görülen dirençtir. $\alpha = R/2L$.
- L ve C aynı iki düğüme bağlıysa devre **paraleldir**. $R$, bu iki düğümden görülen dirençtir. $\alpha = 1/2RC$.
- İkisi de değilse durum denklemleri yazılır (sonraki bölüm).` },
      { h: 'Aynı direnç devresi, iki farklı sonuç' },
      r`18 V'luk kaynak, 3 kΩ ve 6 kΩ'luk dirençler, $L = 0.5$ H ve $C = 0.5$ µF iki devrede de aynıdır. Kaynak etkisiz hâle getirildiğinde 3 kΩ ve 6 kΩ paraleldir: $R_{th} = 2$ kΩ. Ancak sönüm, L ve C'nin nasıl bağlandığına bağlıdır.`,
      { fig: 'V1 V 0,0 0,4 18 flip name=""\nR1 R 0,0 4,0 3k\nR2 R 4,0 4,4 6k\nL1 L 4,0 9,0 0.5\nC1 C 9,0 9,4 0.5u\nW 0,4 9,4', alt: '18 voltluk kaynak, 3 kiloohm, toprağa bağlı 6 kiloohm ve ardından 0.5 mikrofarada seri 0.5 henri', cap: r`**Seri.** $\alpha = \frac{2000}{1} = 2000$ s⁻¹ $= \omega_0$. Devre kritik sönümlüdür.` },
      { fig: 'V1 V 0,0 0,4 18 flip name=""\nR1 R 0,0 4,0 3k\nR2 R 4,0 4,4 6k\nW 4,0 13,0\nL1 L 8.5,0 8.5,4 0.5\nC1 C 13,0 13,4 0.5u\nW 0,4 13,4', alt: '18 voltluk kaynak, 3 kiloohm ve ardından birbirine paralel 6 kiloohm, 0.5 henri ve 0.5 mikrofarad', cap: r`**Paralel.** $\alpha = \frac{1}{2\times2000\times0.5\times10^{-6}} = 500$ s⁻¹ $<\omega_0$. Devre sönümlü salınım yapar.` },
      r`İki noktaya daha dikkat edilmelidir. İdeal bir gerilim kaynağına doğrudan paralel veya ideal bir akım kaynağına seri olan bir direnç, sönümü etkilemez: Kaynaklar etkisiz hâle getirildiğinde birincisi kısa devre olur, ikincisinin bir ucu açıkta kalır. Bağımlı kaynaklar ise devrede kalır. Bu nedenle $R$ bir test kaynağı yardımıyla bulunur.`,
      { example: 'son değerin ve sönümün anahtarlamayla değişmesi', text: 'Anahtar uzun süredir açıktır ve $t=0$ anında kapanmaktadır. $v(t)$ ifadesini bulunuz.', fig2: 'V1 V 0,0 0,6 18 flip name=""\nR1 R 0,0 4,0 3k\nR2 R 4,0 4,3 6k\nS1 SW 4,3 4,6 state=open name="S" show="t = 0"\nL1 L 4,0 9,0 0.5 i="i" iat=b\nC1 C 9,0 9,6 0.5u v="v\u00a0"\nW 0,6 9,6', alt: '18 voltluk kaynak, 3 kiloohmluk dirençle bir düğüme bağlıdır; düğümden toprağa anahtara seri 6 kiloohm ve ayrıca 0.5 mikrofarada seri 0.5 henri bağlıdır', steps: [
        ['**Öncesi.** Devreden akım geçmez, bu nedenle $R_1$ üzerinde gerilim düşümü olmaz.', r`v(0) = 18\ \text{V},\qquad i(0) = 0`],
        ['**Son durum.** Anahtar kapalı, kondansatör açık devredir. Devre bir gerilim bölücüdür.', r`v(\infty) = 18\times\frac{6}{9} = 12\ \text{V}`],
        ['**Kaynaklar etkisiz.** L ve C\'den aynı akım geçer. Uçlarından görülen direnç, birbirine paralel 3 kΩ ve 6 kΩ\'dur.', r`R = 2\ \text{k}\Omega,\qquad \alpha = \frac{2000}{2\times0.5} = 2000\ \text{s}^{-1}`, 'R1 R 0,0 0,4 3k flip\nW 0,0 4,0\nR2 R 4,0 4,4 6k\nL1 L 4,0 9,0 0.5\nC1 C 9,0 9,4 0.5u\nW 0,4 9,4', 'Kaynağın yerine kısa devre konmuştur: paralel 3 ve 6 kiloohmluk dirençler, seri L–C koluna bağlıdır'],
        [r`$\omega_0 = 2000$ rad/s olduğundan devre kritik sönümlüdür.`],
        ['Başlangıçtaki uzaklık ve eğimi yazılır.', r`B_1 = 18-12 = 6,\qquad B_2 = 0+2000\times6 = 12\,000`],
        ['Sonuç elde edilir.', r`v = 12+(6+12\,000\,t)\,e^{-2000t}\ \text{V}`],
      ] },
      'Anahtar kapanmadan önce L ve C\'nin uçlarından görülen direnç 3 kΩ idi. Bu değerin $t>0$ için bir anlamı yoktur. Her zaman anahtarlamadan **sonraki** devre kullanılmalıdır.',
      { trap: 'L ve C\'nin yan yana çizilmiş olması, seri bağlı oldukları anlamına gelmez. Aralarındaki düğüme üçüncü bir eleman bağlıysa akımları farklıdır.' },
      { ask: { q: '10 mA\'lik bir akım kaynağına 4 kΩ\'luk bir direnç paralel bağlıdır. Bunların ardından L ve C\'ye seri 1 kΩ\'luk bir direnç gelmektedir. Seri L–C kolunun uçlarından görülen direnç kaç kiloohmdur?', ans: 5, unit: 'kΩ', why: 'Akım kaynağı etkisiz hâle getirildiğinde yerinde açık devre kalır. Bu durumda çevredeki 4 kΩ ve 1 kΩ\'luk dirençler seridir.' } },
    ] },
    { title: 'İkinci dereceden genel devreler: durum denklemleri', body: [
      'Aşağıdaki devre ne seri ne de paraleldir. $R_1$ direnci $L$\'ye seri, $R_2$ direnci ise $C$\'ye paraleldir.',
      { fig: oddFig('V', 'R_1', 'L', 'R_2', 'C').replace('R1 R 0,0 4,0 R_1', 'R1 R 0,0 4,0 R_1 name=""').replace(' L i=', ' L name="" i=').replace('R_2\n', 'R_2 name=""\n').replace('13,4 C v', '13,4 C name="" v'), alt: 'V kaynağı, seri R_1 ve L ile bir düğüme bağlıdır; bu düğüm ile alt tel arasında R_2 ve C paraleldir. i akımı L\'den geçer, v gerilimi C\'nin uçları arasındadır.' },
      r`Çözümde, ani olarak değişemeyen iki büyüklük kullanılır: L'nin akımı $i$ ve C'nin gerilimi $v$. Bunlara devrenin **durum değişkenleri** denir. Durum değişkenlerinin bir andaki değerleri biliniyorsa devredeki diğer bütün gerilim ve akımlar o an için hesaplanabilir. Her durum değişkeninin eğimi için bir denklem yazılır.`,
      { derive: [
        [r`L\,i' = V-R_1i-v`, 'İndüktör gerilimi KGY\'den bulunur. Sağ tarafta yalnızca durum değişkenleri ve kaynaklar yer almalıdır.'],
        [r`C\,v' = i-\frac{v}{R_2}`, 'Kondansatör akımı KAY\'dan bulunur.'],
      ], title: 'İki durum denklemi' },
      { h: 'İki denklemin birleştirilmesi' },
      { derive: [
        [r`i = C\,v'+\frac{v}{R_2}`, 'İkinci denklemden $i$ çekilir.'],
        [r`i' = C\,v''+\frac{v'}{R_2}`, 'Bu ifadenin eğimi alınır.'],
        [r`LC\,v''+\frac{L}{R_2}v'+R_1C\,v'+\frac{R_1}{R_2}v+v = V`, 'Her iki ifade birinci denklemde yerine yazılır. Böylece yalnızca $v$\'yi içeren bir denklem elde edilir.'],
        [r`v''+\big(\frac{R_1}{L}+\frac{1}{R_2C}\big)v'+\frac{1+\frac{R_1}{R_2}}{LC}\,v = \frac{V}{LC}`, 'Denklem $LC$\'ye bölünür. Bu, standart biçimdir.'],
      ] },
      { key: r`**$R_1$, L'ye seri; $R_2$, C'ye paralel**

$2\alpha = \dfrac{R_1}{L}+\dfrac{1}{R_2C}$, $\quad\omega_0^2 = \dfrac{1}{LC}\left(1+\dfrac{R_1}{R_2}\right)$` },
      r`Sonuç, sınır durumlarında kontrol edilebilir. $R_2\to\infty$ için seri devre elde edilir: $2\alpha = R_1/L$. $R_1 = 0$ için paralel devre elde edilir: $2\alpha = 1/R_2C$. Her iki direnç de varsa iki sönüm **toplanır**. Bu durumda $\omega_0$ artık $1/\sqrt{LC}$ değildir.`,
      { h: 'Genel bir kısa yol' },
      r`Bu türden her devre, $a,b,c,d$ katsayılarıyla aşağıdaki biçimde iki denklem verir. Kaynaklar yalnızca son değeri etkilediğinden bu denklemlerde yazılmamıştır.`,
      { eq: r`x' = a\,x+b\,y,\qquad y' = c\,x+d\,y` },
      { derive: [
        [r`x'' = a\,x'+b\,y' = a\,x'+b\,c\,x+d\,(b\,y)`, 'Birinci denklemin eğimi alınır, ardından ikinci denklem yerine yazılır.'],
        [r`b\,y = x'-a\,x`, 'Bu ifade birinci denklemden elde edilir.'],
        [r`x'' = (a+d)\,x'-(ad-bc)\,x`, 'Yerine yazılır ve terimler düzenlenir.'],
        [r`2\alpha = -(a+d),\qquad \omega_0^2 = ad-bc`, r`Sonuç, $x''+2\alpha x'+\omega_0^2x = 0$ denklemiyle karşılaştırılır.`],
      ], title: 'Dört katsayıdan $\\alpha$ ve $\\omega_0$\'ın bulunması' },
      { example: 'sayısal uygulama', text: 'Devre başlangıçta enerjisizdir. $t=0$ anında kaynak gerilimi 0\'dan 10 V\'a ani olarak çıkmaktadır. $v(t)$ ifadesini ve en büyük değerini bulunuz.', fig2: oddFig(10, 500, 0.5, '2k', '0.5u'), alt: '10 voltluk kaynak, seri 500 ohm ve 0.5 henri, ardından paralel 2 kiloohm ve 0.5 mikrofarad', steps: [
        ['Durum denklemleri yazılır; $t$ saniye cinsindendir.', r`i' = 20-1000\,i-2\,v`],
        ['Kondansatör için de benzer denklem yazılır.', r`v' = 2\times10^6\,i-1000\,v`],
        ['Dört katsayı şunlardır: $a = -1000$, $b = -2$, $c = 2\\times10^6$, $d = -1000$.', r`2\alpha = 2000\;\Rightarrow\;\alpha = 1000\ \text{s}^{-1}`],
        ['Dıştaki katsayıların çarpımından içtekilerin çarpımı çıkarılır.', r`\omega_0^2 = 10^6+4\times10^6 = 5\times10^6`],
        ['Devre az sönümlüdür.', r`\omega_d = \sqrt{5-1}\times10^3 \qquad = 2000\ \text{rad/s}`],
        ['Son değer bulunur: L kısa devre, C açık devredir.', r`v(\infty) = 10\times\frac{2000}{2500} = 8\ \text{V}`],
        ['Başlangıçta $v = 0$\'dır. $i = 0$ ve $v = 0$ olduğundan $v\' = 0$ olur.', r`B_1 = -8,\qquad B_2 = \frac{1000\times(-8)}{2000} = -4`],
        ['Sonuç elde edilir.', r`v = 8-e^{-1000t}(8\cos2000t+4\sin2000t)\ \text{V}`],
        ['Devre başlangıçta enerjisiz olduğundan aşım formülü geçerlidir.', r`p = e^{-\pi/2} = 0.208,\qquad v_{max} = 8\times1.208 = 9.66\ \text{V}`],
      ] },
      { explore: { title: 'İki direncin sönüme etkisi', text: r`$L = 0.5$ H ve $C = 0.5$ µF'dır. Kaynak gerilimi ani olarak 10 V'a çıkar. Çizim son durumu göstermektedir.`, alt: 'Kaynak, birbirine seri R1 ve L, birbirine paralel R2 ve C', params: [{ k: 'a', label: '$R_1$', min: 0, max: 4000, step: 100, val: 500, unit: 'Ω' }, { k: 'b', label: '$R_2$', min: 200, max: 10000, step: 100, val: 2000, unit: 'Ω' }],
        circuit: p => oddFig(10, `${p.a || .001} show="${BCC.eng(p.a, 'Ω')}"`, 0.5, `${p.b} show="${BCC.eng(p.b, 'Ω')}"`, '0.5u'),
        read: p => { const al = p.a + 1e6 / p.b, w2 = 4e6 * (1 + p.a / p.b), d = al * al - w2; return [[r`$\alpha$`, Math.round(al) + ' s⁻¹'], [r`$\omega_0$`, Math.round(Math.sqrt(w2)) + ' rad/s'], ['Durum', Math.abs(d) < 1 ? 'kritik sönümlü' : d > 0 ? 'aşırı sönümlü' : 'az sönümlü'], [r`$v(\infty)$`, 10 * p.b / (p.a + p.b), 'V']]; },
        plot: p => { const s = BCC.sim(odd(p.a || 1e-3, .5, p.b, 5e-7), { V1: step(10) }).tran({ T: .01, n: 800 }); return { x: [0, 10], y: [0, 20], xl: 't (ms)', yl: 'v (V)', alt: 'Kondansatör geriliminin basamak tepkisi', series: [{ pts: pts(s.t, vc(s)), c: 1 }], h: [{ y: 10 * p.b / (p.a + p.b), label: '' }] }; },
        note: () => '$R_1$ büyüdükçe sönüm artar. $R_2$ küçüldükçe de sönüm artar. İki direnç birlikte büyütülürse bu iki etki birbirine zıt yönde olur.' } },
      { trap: r`Bu devrede $R_1$ ve $R_2$ tek bir $R$ direncinde birleştirilmemelidir. C'nin uçlarından görülen $R_{th}$, ancak arada indüktör olmasaydı kullanılabilirdi.` },
      { ask: { q: r`$i' = -300\,i-2\,v$ ve $v' = 5000\,i-100\,v$ denklemleri verilmiştir (kaynaklar yazılmamıştır). $\omega_0^2$ kaçtır?`, ans: 40000, unit: 's⁻²', why: r`$(-300)(-100)-(-2)(5000) = 30\,000+10\,000$.` } },
    ] },
    { title: 'İki kondansatör veya iki indüktör', body: [
      'Aynı türden iki enerji depolayan eleman, tek bir elemana indirgenemiyorsa ikinci dereceden bir devre oluşturur. Bu durumda durum değişkenleri iki kondansatör gerilimi veya iki indüktör akımıdır.',
      { fig: 'V1 V 0,0 0,4 10 flip name=""\nR1 R 0,0 4,0 1k\nC1 C 4,0 4,4 2u v="v_1\u00a0"\nR2 R 4,0 9,0 1k\nC2 C 9,0 9,4 0.75u v="v_2\u00a0"\nW 0,4 9,4', alt: '10 voltluk kaynak, 1 kiloohmluk dirençle birinci düğüme bağlıdır; bu düğümden toprağa 2 mikrofarad vardır. İkinci düğüme 1 kiloohmluk dirençle geçilir; ikinci düğümden toprağa 0.75 mikrofarad vardır' },
      { example: 'RC merdiven devresi', text: 'Her iki kondansatör de başlangıçta yüksüzdür. 10 V\'luk kaynak $t=0$ anında devreye bağlanmaktadır. $v_2(t)$ ifadesini bulunuz. Hesaplarda mA, kΩ, µF ve ms birimleri kullanılmaktadır.', steps: [
        ['Birinci kondansatörün düğümüne KAY uygulanır. Akım $R_1$ üzerinden girer, $R_2$ üzerinden çıkar.', r`2\,v_1' = \frac{10-v_1}{1}-\frac{v_1-v_2}{1}`],
        ['İkinci kondansatörün düğümüne KAY uygulanır.', r`0.75\,v_2' = \frac{v_1-v_2}{1}`],
        ['Denklemler sığalara bölünür.', r`v_1' = 5-v_1+0.5\,v_2,\qquad v_2' = \tfrac43v_1-\tfrac43v_2`],
        ['Dört katsayıdan toplam ve çarpım hesaplanır.', r`2\alpha = 1+\tfrac43 = \tfrac73,\qquad \omega_0^2 = \tfrac43-\tfrac23 = \tfrac23`],
        ['Karakteristik denklem.', r`s^2+\tfrac73s+\tfrac23 = 0\qquad \Rightarrow\;s = -\tfrac13,\ -2\ \text{ms}^{-1}`],
        ['$v_2$\'nin başlangıç değeri 0\'dır. Başlangıç eğimi de 0\'dır, çünkü $v_1 = v_2 = 0$ iken $R_2$\'den akım geçmez.', r`A_1+A_2 = -10,\qquad \tfrac13A_1+2A_2 = 0`],
        ['Sabitler bulunur ve 10 V\'luk son değer eklenir.', r`v_2 = 10-12\,e^{-t/3}+2\,e^{-2t}\ \text{V}`],
        [r`İkinci denklemden $v_1 = v_2+0.75\,v_2'$ bulunur.`, r`v_1 = 10-9\,e^{-t/3}-e^{-2t}\ \text{V}`],
      ] },
      r`Tepkide 3 ms ve 0.5 ms olmak üzere iki zaman sabiti vardır. Bunların hiçbiri çizimdeki $RC$ çarpımlarından birine eşit değildir ($R_1C_1 = 2$ ms, $R_2C_2 = 0.75$ ms).`,
      { h: 'Salınımın olanaksızlığı' },
      r`Böyle bir devrenin az sönümlü olup olamayacağı, yine dört katsayı kullanılarak incelenir.`,
      { derive: [
        [r`\alpha^2-\omega_0^2 = \frac{(a+d)^2}{4}-ad+bc`, r`$2\alpha = -(a+d)$ ve $\omega_0^2 = ad-bc$ bağıntıları kullanılır.`],
        [r`= \frac{(a-d)^2}{4}+bc`, r`$(a+d)^2-4ad = (a-d)^2$ olduğundan bu biçim elde edilir.`],
        [r`b>0,\ c>0`, 'İki kondansatör arasında yalnızca dirençler varsa bir kondansatörün geriliminin artması, diğerine **giren** akımı artırır. Bu nedenle çapraz terimlerin ikisi de pozitiftir.'],
        [r`\alpha^2-\omega_0^2>0`, 'İfade, bir kare ile pozitif bir terimin toplamıdır. Devre her zaman aşırı sönümlüdür.'],
      ], title: 'Kanıt' },
      r`Devrede bir L ve bir C varsa çapraz terimlerin işaretleri birbirine zıttır: önceki bölümde $bc = -\frac{1}{LC}$ bulunmuştu. Toplam ancak bu durumda negatif olabilir. Bunun enerji açısından anlamı şudur: Salınım için enerjinin elektrik enerjisinden manyetik enerjiye ve yeniden elektrik enerjisine dönüşmesi gerekir. İki kondansatörde ise enerji yalnızca tek bir biçimde bulunur. Aynı kanıt, dirençlere bağlı iki indüktör için de geçerlidir. (Bağımlı kaynaklar içeren devrelerde bu kural geçerli olmayabilir.)`,
      { h: 'Tek eleman sayılan bağlantılar' },
      'Birbirine paralel iki kondansatör veya aralarındaki düğüme başka bir eleman bağlanmamış seri iki kondansatör, **tek** bir kondansatör sayılır. Aynı durum indüktörler için de geçerlidir. Bu tür elemanlar önce birleştirilmelidir. Bir devrenin derecesi, başlangıçta birbirinden bağımsız olarak seçilebilen değerlerin sayısıdır.',
      { trap: r`Zaman sabitleri toplanmamalı, her kondansatör için ayrı ayrı $\tau = R_{th}C$ de kullanılmamalıdır. İki durum değişkeni birbirini etkiler.` },
      { ask: { q: 'Bir devrede iki indüktör, üç direnç ve bir DC kaynak vardır. Bir anahtar kapandıktan sonra indüktörlerden birinin akımı kaydedilmektedir. Aşağıdakilerden hangisi olanaksızdır?', options: ['Akımın önce artması, sonra azalması', 'Akımın, son değerinin çevresinde birçok kez salınması', 'Akımın iki farklı zaman sabiti içermesi'], answer: 1, why: 'Kökler gerçeldir ve iki üstel terimin toplamı tekrar tekrar salınım yapamaz.', wrong: ['Bu mümkündür. İki üstel terimin toplamının bir tepe noktası olabilir.', '', 'Bu, olağan durumdur.'] } },
    ] },
    { title: 'Bir darbenin iki basamak olarak yazılması', body: [
      r`Bir kaynak $t=0$'dan $t=T_1$'e kadar $V$, sonra 0 V vermektedir. Çözüm aralık aralık yapılabilir: $T_1$ anındaki $v_C$ ve $i_L$ yeni başlangıç değerleri olarak alınır. Bu yöntem her zaman geçerlidir. Başlangıçta enerjisiz bir devre için ise daha kısa bir yöntem vardır.`,
      { plot: { x: [-1, 7], y: [-14, 14], xl: 't (ms)', yl: 'kaynak (V)', height: 260, alt: '0\'dan 2 milisaniyeye kadar süren 12 voltluk bir darbe, sıfır anındaki yukarı yönlü bir basamak ile 2 milisaniyedeki aşağı yönlü bir basamağın toplamı olarak gösterilmiştir', series: [{ name: 'darbe', pts: [[-1, 0], [0, 0], [0, 12], [2, 12], [2, 0], [7, 0]], c: 1 }, { name: '0\'da basamak', pts: [[0, 0], [0, 12.6], [7, 12.6]], c: 2, dash: 1 }, { name: 'eksi 2 ms\'de basamak', pts: [[2, 0], [2, -12], [7, -12]], c: 3, dash: 1 }] }, cap: 'Darbe, kesikli çizgiyle gösterilen iki basamağın toplamıdır.' },
      { derive: [
        [r`v_s(t) = V\,u(t)-V\,u(t-T_1)`, r`$u(t-T_1)$, $T_1$ anında başlayan basamaktır. $T_1$'den sonra iki terim birbirini götürür.`],
        [r`g(t)`, r`$g(t)$, başlangıçta enerjisiz devrenin $V u(t)$ basamağına tepkisi olsun. $t=0$'dan önce $g = 0$'dır.`],
        [r`g(t-T_1)`, 'Devrenin elemanları zamanla değişmez. Bu nedenle $T_1$ kadar geç uygulanan bir basamak, aynı eğriyi $T_1$ kadar gecikmeyle verir.'],
        [r`v(t) = g(t)-g(t-T_1)`, 'Denklemler doğrusaldır. Bu nedenle kaynakların toplamına verilen tepki, tepkilerin toplamıdır. Bu, süperpozisyonun farklı zamanlarda uygulanan basamaklar için kullanılmasıdır.'],
      ], title: 'Basamakların süperpozisyonu' },
      { trap: r`Bu yöntem için devre, ilk basamaktan önce **enerjisiz** olmalıdır. $v_C(0)$ veya $i_L(0)$ sıfır değilse bu başlangıç değerlerinden kaynaklanan doğal tepki her basamak için ayrı ayrı değil, yalnızca **bir kez** eklenmelidir.` },
      { example: '1.2 kΩ\'luk devrenin bir darbeye tepkisi', text: r`$L = 0.5$ H, $C = 0.5$ µF ve $R = 1.2$ kΩ seri bağlıdır. Kaynak 2 ms boyunca 12 V vermektedir. 3 ms anındaki $v$ değerini bulunuz.`, steps: [
        ['3. bölümde bulunan basamak tepkisi yazılır; $t$ ms cinsindendir.', r`g(t) = 12-e^{-1.2t}(12\cos1.6t+9\sin1.6t)`],
        ['Birinci basamağın üzerinden 3 ms geçmiştir.', r`g(3) = 12.22\ \text{V}`],
        ['İkinci basamağın üzerinden 1 ms geçmiştir.', r`g(1) = 9.40\ \text{V}`],
        ['İki değerin farkı alınır.', r`v(3) = 12.22-9.40 = 2.82\ \text{V}`],
      ] },
      { h: 'Darbeden sonra salınım kalmaması' },
      r`$R = 0$ alınırsa $g(t) = V(1-\cos\omega_0t)$ olur. Darbeden sonra:`,
      { derive: [
        [r`v = V\left[\cos\omega_0(t-T_1)-\cos\omega_0t\right]`, r`$g(t)-g(t-T_1)$ farkı alınır. İki $V$ terimi birbirini götürür.`],
        [r`T_1 = T_0:\quad v = 0`, 'Darbe tam bir periyot sürerse iki kosinüs birbirine eşit olur. Bu durumda devre darbeden sonra yeniden enerjisizdir.'],
        [r`T_1 = \tfrac12T_0:\quad v = -2V\cos\omega_0t`, 'Darbe yarım periyot sürerse ikinci basamak, salınımı en çok artıracak anda uygulanmış olur. Salınımın genliği iki katına çıkar.'],
      ] },
      'Aynı durum bir salıncakta da görülür. İtmenin zamanı, itme kuvvetinin büyüklüğü kadar önemlidir.',
      { explore: { title: 'Darbe süresinin etkisi', live: false, text: r`$L = 0.5$ H ve $C = 0.5$ µF değerlerine sahip bir seri devre verilmiştir. Sönümsüz periyot $T_0 = 3.14$ ms'dir. Kaynak, darbe boyunca 12 V vermektedir.`, params: [{ k: 'w', label: 'Darbe süresi $T_1$', min: 0.1, max: 8, step: 0.1, val: 1.6, unit: 'ms' }, { k: 'R', label: 'Direnç', min: 0, max: 2000, step: 50, val: 0, unit: 'Ω' }],
        read: p => { const s = BCC.sim(ser(p.R || 1e-3, .5, 5e-7, 12), { V1: { val: t => (t >= 0 && t < p.w * 1e-3 ? 12 : 0) } }).tran({ T: .016, n: 1200, events: [p.w * 1e-3], ic: true }), v = vc(s), k = s.t.findIndex(x => x >= p.w * 1e-3); return [['En büyük $v$', Math.max(...v), 'V'], ['Darbeden sonraki en büyük sapma', Math.max(...v.slice(k + 1).map(Math.abs)), 'V']]; },
        plot: p => { const s = BCC.sim(ser(p.R || 1e-3, .5, 5e-7, 12), { V1: { val: t => (t >= 0 && t < p.w * 1e-3 ? 12 : 0) } }).tran({ T: .016, n: 1200, events: [p.w * 1e-3], ic: true }); return { x: [0, 16], y: [-26, 26], xl: 't (ms)', yl: 'V', alt: 'Darbe ve kondansatör gerilimi', series: [{ name: 'kaynak', pts: [[0, 12], [p.w, 12], [p.w, 0], [16, 0]], c: 4, dash: 1 }, { name: '$v$', pts: pts(s.t, vc(s)), c: 1 }] }; },
        note: () => r`$R = 0$ iken $T_1 = 1.6$, 3.1, 4.7 ve 6.3 ms değerlerini deneyiniz. Ardından devreye bir miktar direnç ekleyiniz.` } },
      { h: 'Çok kısa bir darbe' },
      r`$T_1$, $1/\omega_0$'dan çok küçükse darbe sırasında kondansatör gerilimi hemen hemen değişmez. İndüktörün gerilimi yaklaşık olarak $V$'ye eşittir ve akımı yaklaşık $\frac{V}{L}T_1$ değerine yükselir. Darbeden sonra devre, bu başlangıç akımıyla kaynaksız bir devredir. Sonuç yalnızca $V T_1$ çarpımına bağlıdır.`,
      { ask: { q: 'Başlangıçta enerjisiz ve kayıpsız bir seri LC devresine, yarım periyot süren 5 V\'luk bir darbe uygulanmaktadır. Darbeden sonra $v_C$\'nin salınım genliği kaçtır?', ans: 10, unit: 'V', why: r`$2V = 10$ V.` } },
    ] },
  ],
  recall: [
    [r`$t=0$'da hangi iki büyüklük ani olarak değişmez?`, r`$v_C$ ve $i_L$.`],
    [r`$0^+$ anında $v_C$'nin eğimi`, r`$i_C(0^+)/C$. Buradaki $i_C$, $0^+$ anında KAY ile bulunur.`],
    [r`$0^+$ anında $i_L$'nin eğimi`, r`$v_L(0^+)/L$. Buradaki $v_L$, $0^+$ anında KGY ile bulunur.`],
    [r`C ve L, $0^+$ anında nasıl gösterilir? $\infty$'da nasıl gösterilir?`, r`$0^+$: gerilim kaynağı $v_C(0^-)$ ve akım kaynağı $i_L(0^-)$. $\infty$: açık devre ve kısa devre.`],
    ['İkinci dereceden herhangi bir devrenin basamak tepkisi', r`$x(t) = x(\infty)+$ doğal tepki.`],
    ['Bunun nedeni nedir?', r`$x-x(\infty)$ uzaklığı, kaynaksız devrenin denklemini sağlar.`],
    ['Sabitler hangi değerlerden hesaplanır?', r`$x(0^+)-x(\infty)$ ve $x'(0^+)$ değerlerinden hesaplanır.`],
    ['Başlangıçta enerjisiz bir devrenin basamak tepkisinde tepe zamanı', r`$t_p = \pi/\omega_d$`],
    ['Başlangıçta enerjisiz bir devrenin basamak tepkisinde aşım', r`Basamağın kesri olarak $p = e^{-\alpha\pi/\omega_d}$.`],
    ['V kaynağına bağlı, kayıpsız bir seri LC devresinde kondansatör geriliminin en büyük değeri', r`Başlangıçta enerjisiz devre için $2V$.`],
    ['Paralel devrede hangi büyüklük, seri devredeki $v_C$ ile aynı biçimde değişir?', r`$i_L$. Son değeri Norton akımıdır, $v$'nin son değeri ise sıfırdır.`],
    ['Sönüm bir devreden nasıl belirlenir?', 'Anahtarlamadan sonraki devrede bağımsız kaynaklar etkisiz hâle getirilir. Ardından L ve C\'den aynı akımın mı geçtiği (seri), yoksa aynı iki düğüme mi bağlı oldukları (paralel) incelenir. R, L ve C\'nin uçlarından görülen dirençtir.'],
    [r`Durum denklemleri $x' = ax+by$, $y' = cx+dy$`, r`$2\alpha = -(a+d)$, $\;\omega_0^2 = ad-bc$.`],
    ['$R_1$, L\'ye seri ve $R_2$, C\'ye paralel', r`$2\alpha = \frac{R_1}{L}+\frac{1}{R_2C}$, $\;\omega_0^2 = \frac{1}{LC}(1+\frac{R_1}{R_2})$`],
    ['İki kondansatör ve dirençlerden oluşan bir devre salınım yapabilir mi?', 'Hayır. Kökler her zaman gerçeldir.'],
    ['Başlangıçta enerjisiz bir devrenin $T_1$ süreli bir darbeye tepkisi', r`$g(t)-g(t-T_1)$. Burada $g$ basamak tepkisidir.`],
  ],
  formulas: [
    ['Kondansatör geriliminin eğimi', r`v_C'(0^+) = \frac{i_C(0^+)}{C}`, 'Akım + işaretli levhaya girer.'],
    ['İndüktör akımının eğimi', r`i_L'(0^+) = \frac{v_L(0^+)}{L}`, 'Gerilimin + ucu, akımın girdiği taraftadır.'],
    ['Basamak tepkisi', r`x(t) = x(\infty)+x_n(t)`, 'DC kaynaklar; her gerilim veya akım için geçerlidir.'],
    ['Aşırı sönümlü', r`x = x_\infty+A_1e^{s_1t}+A_2e^{s_2t}`, r`$A_1+A_2 = x_0-x_\infty$, $\;s_1A_1+s_2A_2 = x_0'$`],
    ['Kritik sönümlü', r`x = x_\infty+(B_1+B_2t)e^{-\alpha t}`, r`$B_1 = x_0-x_\infty$, $\;B_2 = x_0'+\alpha B_1$`],
    ['Az sönümlü', r`x = x_\infty+e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)`, r`$B_1 = x_0-x_\infty$, $\;B_2 = (x_0'+\alpha B_1)/\omega_d$`],
    ['Tepe zamanı', r`t_p = \frac{\pi}{\omega_d}`, 'Başlangıçta enerjisiz devrede basamak için.'],
    ['Aşım', r`p = e^{-\alpha\pi/\omega_d}`, 'Başlangıçta enerjisiz devrede, basamağın kesri olarak.'],
    ['R₁, L\'ye seri; R₂, C\'ye paralel', r`2\alpha = \frac{R_1}{L}+\frac{1}{R_2C}`, r`Burada $\omega_0^2 = \frac{1}{LC}\left(1+\frac{R_1}{R_2}\right)$.`],
    ['Durum denklemleri', r`2\alpha = -(a+d),\quad \omega_0^2 = ad-bc`, r`$x' = ax+by$, $y' = cx+dy$ için.`],
    ['Başlangıçta enerjisiz devrede darbe', r`v = g(t)-g(t-T_1)`, 'g, basamak tepkisidir.'],
  ],
  problems: [
    { level: 1, title: 'Anahtar kapandığı andaki eğim ve son değerler', text: 'Devre başlangıçta enerjisizdir. Anahtar $t=0$ anında kapanmaktadır.',
      fig: 'V1 V 0,0 0,4 24 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 1k\nL1 L 7,0 11,0 0.2 i="i"\nR2 R 11,0 11,4 3k\nW 11,0 16,0\nC1 C 16,0 16,4 0.5u v="v\u00a0"\nW 0,4 16,4\nGND 0,4', alt: '24 voltluk kaynak, anahtar, 1 kiloohm ve 0.2 henri seri olarak bir düğüme bağlıdır; düğüm ile toprak arasında 3 kiloohm ve 0.5 mikrofarad paraleldir',
      ask: [{ q: r`$0^+$ anında $\frac{di}{dt}$ kaçtır?`, ans: 120, unit: 'mA/ms' }, { q: 'Uzun süre sonra $i$ kaçtır?', ans: 6, unit: 'mA' }, { q: 'Uzun süre sonra $v$ kaçtır?', ans: 18, unit: 'V' }],
      hints: [r`$0^+$ anında $i = 0$ ve $v = 0$'dır. 24 V'un hangi elemanın uçları arasında olduğunu belirleyiniz.`, 'Uzun süre sonra L kısa devre, C açık devredir.'],
      steps: [[r`$0^+$ anında akım geçmez, bu nedenle $R_1$'in gerilimi sıfırdır. Kondansatör yüksüzdür. 24 V'un tamamı indüktörün uçları arasındadır.`, r`\frac{di}{dt}(0^+) = \frac{24}{0.2} \qquad = 120\ \text{A/s} = 120\ \text{mA/ms}`], ['Uzun süre sonra her iki dirençten de aynı akım geçer.', r`i(\infty) = \frac{24}{1+3} = 6\ \text{mA}`], ['Kondansatörün gerilimi, $R_2$\'nin gerilimine eşittir.', r`v(\infty) = 6\times3 = 18\ \text{V}`]],
      check: ({ sim }) => { const s = sim().tran({ T: 2e-2, n: 40000 }); return [slope0(s.t, s.i('L1')), s.end.i('L1') * 1e3, s.end.vd('C1')]; } },
    { level: 1, title: 'Kondansatör geriliminin aşımı', text: 'Devre başlangıçta enerjisizdir. Anahtar $t=0$ anında kapanmaktadır.',
      fig: 'V1 V 0,0 0,4 10 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 40\nL1 L 7,0 11,0 20m\nC1 C 11,0 11,4 5u v="v\u00a0"\nW 0,4 11,4\nGND 0,4', alt: 'Seri bağlı 10 voltluk kaynak, anahtar, 40 ohm, 20 milihenri ve 5 mikrofarad',
      ask: [{ q: r`$\omega_d$ kaçtır?`, ans: 3000, unit: 'rad/s' }, { q: '$v$ en büyük değerine ne zaman ulaşır?', ans: 1.047, unit: 'ms' }, { q: 'Bu en büyük değer kaçtır?', ans: 13.51, unit: 'V' }],
      hints: [r`$\alpha = R/2L$, $\omega_0^2 = 1/LC$.`, 'Devre başlangıçta enerjisizdir, bu nedenle aşım formülü geçerlidir.'],
      steps: [['Sönüm katsayısı hesaplanır.', r`\alpha = \frac{40}{2\times0.02} = 1000\ \text{s}^{-1}`], ['Sönümsüz doğal frekans hesaplanır.', r`\omega_0^2 = \frac{1}{0.02\times5\times10^{-6}} = 10^7`], ['Sönümlü frekans hesaplanır.', r`\omega_d = \sqrt{10^7-10^6} = 3000\ \text{rad/s}`], ['Tepe noktasına yarım periyot sonra ulaşılır.', r`t_p = \frac{\pi}{3000} = 1.05\ \text{ms}`], ['Aşım hesaplanır.', r`p = e^{-1000\times1.047\times10^{-3}} = 0.351`], ['En büyük değer bulunur.', r`v_{max} = 10\times1.351 = 13.5\ \text{V}`]],
      check: ({ sim }) => { const s = sim().tran({ T: 4e-3, n: 8000 }), v = vc(s), e = ext(s.t, v), e2 = ext(s.t, v, 2); return [PI / (e2[0] - e[0]), e[0] * 1e3, e[1]]; } },
    { level: 1, title: 'L ve C\'nin uçlarından görülen direnç', text: 'Devre başlangıçta enerjisizdir. Anahtar $t=0$ anında kapanmaktadır.',
      fig: 'V1 V 0,0 0,4 15 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 6k\nR2 R 7,0 7,4 3k\nL1 L 7,0 12,0 1\nC1 C 12,0 12,4 1u v="v\u00a0"\nW 0,4 12,4\nGND 0,4', alt: '15 voltluk kaynak, anahtar ve 6 kiloohmluk dirençle bir düğüme bağlıdır; düğümden toprağa 3 kiloohm ve ayrıca birbirine seri 1 henri ve 1 mikrofarad bağlıdır',
      ask: [{ q: '$t>0$ için seri L–C kolunun uçlarından görülen direnç kaçtır?', ans: 2, unit: 'kΩ' }, { q: r`$\alpha$ kaçtır?`, ans: 1000, unit: 's⁻¹' }, { q: 'Devre hangi sönüm durumundadır?', options: ['Aşırı sönümlü', 'Kritik sönümlü', 'Az sönümlü'], answer: 1, why: r`$\alpha = \omega_0 = 1000$.` }, { q: 'Uzun süre sonra $v$ kaçtır?', ans: 5, unit: 'V' }],
      hints: ['Kaynağın yerine kısa devre koyunuz. Anahtar kapalıdır.'],
      steps: [['Kaynak etkisiz hâle getirildiğinde her iki direnç de düğüm ile alt tel arasında kalır.', r`R = \frac{6\times3}{9} = 2\ \text{k}\Omega`, 'R1 R 0,0 0,4 6k flip\nW 0,0 4,0\nR2 R 4,0 4,4 3k\nL1 L 4,0 9,0 1\nC1 C 9,0 9,4 1u\nW 0,4 9,4', 'Kaynağın yerine kısa devre konmuştur'], ['L ve C\'den aynı akım geçer; devre seridir.', r`\alpha = \frac{2000}{2\times1} = 1000\ \text{s}^{-1}`], ['Sönümsüz doğal frekans hesaplanır.', r`\omega_0 = \frac{1}{\sqrt{10^{-6}}} = 1000\ \text{rad/s}`], ['İki değer eşittir, bu nedenle devre kritik sönümlüdür.'], ['Son durumda L\'den akım geçmez. $v$, gerilim bölücüden bulunur.', r`v(\infty) = 15\times\frac39 = 5\ \text{V}`]],
      check: ({ sim }) => { const s = sim().tran({ T: 1.2e-2, n: 12000 }), v = vc(s), [a, w2] = fit(s.t, v, 5, 500, 2500), R = sim('R1 R 0,0 0,4 6k\nW 0,0 4,0\nR2 R 4,0 4,4 3k\nW 0,4 4,4\nGND 0,4\nN 0,0 A').req('A'); return [R / 1e3, a, Math.abs(a / Math.sqrt(w2) - 1) < 1e-3 ? 1 : a * a > w2 ? 0 : 2, s.end.vd('C1')]; } },
    { level: 2, title: 'Kaynağın 5 volttan 20 volta değişmesi', text: 'Anahtar uzun süredir üst kontaktadır. $t=0$ anında alt kontağa geçmektedir.',
      fig: 'V1 V 0,0 0,6 5 flip name=""\nW 0,0 5,0\nW 5,2 3,2\nV2 V 3,2 3,6 20 name=""\nS1 SPDT 7,1 state=a dir=l at=0 show="t = 0"\nR1 R 7,1 11,1 2.5k i="i"\nL1 L 11,1 15,1 1\nC1 C 15,1 15,6 1u v="v\u00a0"\nW 0,6 15,6\nGND 0,6', alt: 'İki konumlu bir anahtar, birbirine seri 2.5 kiloohm, 1 henri ve 1 mikrofaradı 5 voltluk veya 20 voltluk kaynağa bağlar',
      ask: [{ q: 'Mutlak değerce küçük olan (yavaş sönen terime ait) kök kaçtır?', ans: -500, unit: 's⁻¹' }, { q: '$t = 2$ ms anında $v$ kaçtır?', ans: 12.73, unit: 'V' }, { q: r`$0^+$ anında $\frac{di}{dt}$ kaçtır?`, ans: 15, unit: 'mA/ms' }, { q: 'En büyük akım kaçtır?', ans: 4.725, unit: 'mA' }],
      hints: ['Devre başlangıçta 5 V\'ta ve kalıcı durumdadır, son değer 20 V\'tur. Son değere olan uzaklığı kullanınız.', r`$i = C\frac{dv}{dt}$ bağıntısını kullanınız. Ardından akımın eğimini sıfıra eşitleyiniz.`],
      steps: [
        ['Devre seridir.', r`\alpha = \frac{2500}{2} = 1250\ \text{s}^{-1},\qquad \omega_0 = 1000\ \text{rad/s}`],
        ['Devre aşırı sönümlüdür.', r`s = -1250\pm750 \qquad = -500,\ -2000\ \text{s}^{-1}`],
        ['Başlangıç değeri 5 V, son değer 20 V\'tur. Başlangıçta akım geçmediğinden başlangıç eğimi sıfırdır.', r`A_1+A_2 = -15,\qquad A_1+4A_2 = 0`],
        ['Denklemler çözülür.', r`A_2 = 5,\qquad A_1 = -20`],
        ['Gerilim ifadesi yazılır.', r`v = 20-20\,e^{-500t}+5\,e^{-2000t}\ \text{V}`],
        ['2 ms anındaki değer hesaplanır.', r`v = 20-20e^{-1}+5e^{-4} \qquad = 12.73\ \text{V}`],
        [r`$0^+$ anında akım sıfırdır, bu nedenle indüktörün gerilimi $20-5 = 15$ V'tur.`, r`\frac{di}{dt}(0^+) = \frac{15}{1} \qquad = 15\ \text{A/s} = 15\ \text{mA/ms}`],
        [r`Akım, $i = C\frac{dv}{dt}$ bağıntısından bulunur.`, r`i = 10\,(e^{-500t}-e^{-2000t})\ \text{mA}`],
        [r`Eğim sıfıra eşitlenirse $e^{1500t} = 4$ elde edilir.`, r`t = \frac{\ln4}{1500} = 0.924\ \text{ms}`],
        ['Yerine yazılır.', r`i = 10\,(0.630-0.157) \qquad = 4.72\ \text{mA}`],
      ],
      check_note: r`$i$ ifadesinden başlangıç eğimi $10\times(2000-500) = 15\,000$ mA/s $= 15$ mA/ms bulunur.`,
      check: ({ sim }) => { const s = sim().tran({ T: 1.2e-2, n: 24000 }), v = vc(s), i = s.i('L1'); return [Math.log((20 - v[24000]) / (20 - v[20000])) / 2e-3, v[4000], slope0(s.t, i), ext(s.t, i)[1] * 1e3]; } },
    { level: 2, title: 'Kısa devre anahtarının açılması', text: 'S anahtarı uzun süredir kapalıdır ve kaynak akımının tamamı anahtardan geçmektedir. Anahtar $t=0$ anında açılmaktadır.',
      fig: 'I1 I 0,4 0,0 30m flip name=""\nW 0,0 17,0\nS1 SW 4,0 4,4 state=closed at=0 name="S" show="t = 0"\nR1 R 9,0 9,4 1k\nL1 L 13,0 13,4 0.4 i="i_L"\nC1 C 17,0 17,4 0.5u v="v\u00a0"\nW 0,4 17,4\nGND 0,4', alt: 'Uçlarına kapalı bir anahtar bağlı 30 miliamperlik akım kaynağı; kaynağa 1 kiloohm, 0.4 henri ve 0.5 mikrofarad paraleldir',
      ask: [{ q: r`$0^+$ anında $\frac{dv}{dt}$ kaçtır?`, ans: 60, unit: 'V/ms' }, { q: r`$\omega_d$ kaçtır?`, ans: 2000, unit: 'rad/s' }, { q: '$i_L$\'nin en büyük değeri kaçtır?', ans: 36.24, unit: 'mA' }, { q: '$v$\'nin en büyük değeri kaçtır?', ans: 15.42, unit: 'V' }],
      hints: ['$0^+$ anında gerilim ve indüktör akımı sıfırdır. 30 mA\'in hangi elemandan geçtiğini belirleyiniz.', r`$i_L$ sıfır değerinden sıfır eğimle başlar ve 30 mA'e yaklaşır. $v = L\,i_L'$ bağıntısını kullanınız.`],
      steps: [
        [r`$0^+$ anında $v = 0$ ve $i_L = 0$'dır. 30 mA'in tamamı kondansatöre girer.`, r`\frac{dv}{dt}(0^+) = \frac{0.03}{0.5\times10^{-6}} \qquad = 60\,000\ \text{V/s} = 60\ \text{V/ms}`],
        ['Devre paraleldir.', r`\alpha = \frac{1}{2\times1000\times0.5\times10^{-6}} \qquad = 1000\ \text{s}^{-1},\qquad \omega_0^2 = \frac{1}{0.2\times10^{-6}} = 5\times10^6`],
        ['Sönümlü frekans hesaplanır.', r`\omega_d = \sqrt{5-1}\times10^3 \qquad = 2000\ \text{rad/s}`],
        [r`$i_L$'nin başlangıç değeri 0, son değeri 30 mA, başlangıç eğimi $v(0^+)/L = 0$'dır. Aşım formülü geçerlidir.`, r`p = e^{-1000\pi/2000} = 0.208`],
        ['İndüktör akımının en büyük değeri bulunur.', r`i_{max} = 30\times1.208 = 36.2\ \text{mA}`],
        [r`$v$'nin son değeri 0, başlangıç değeri 0, başlangıç eğimi $60\,000$ V/s'dir. İfadede yalnızca sinüs terimi kalır.`, r`v = \frac{60\,000}{2000}\,e^{-1000t}\sin2000t \qquad = 30\,e^{-1000t}\sin2000t\ \text{V}`],
        ['Eğim sıfıra eşitlenir.', r`2000\cos2000t = 1000\sin2000t\qquad \Rightarrow\;\tan2000t = 2`],
        ['Buradan $2000t = 1.107$ bulunur.', r`t = 0.5536\ \text{ms}`],
        ['Bulunan değer yerine yazılır. Sinüs $2/\\sqrt5 = 0.894$ olur.', r`v = 30\times0.5749\times0.8944 \qquad = 15.4\ \text{V}`],
      ],
      check: ({ sim }) => { const s = sim().tran({ T: 6e-3, n: 12000 }), v = vc(s), i = s.i('L1'), e = ext(s.t, i), e2 = ext(s.t, i, 2); return [slope0(s.t, v) / 1e3, PI / (e2[0] - e[0]), e[1] * 1e3, ext(s.t, v)[1]]; } },
    { level: 2, title: 'Durum denklemleriyle çözülen bir devre', text: 'Devre başlangıçta enerjisizdir. Kaynak $t=0$ anında devreye bağlanmaktadır.',
      fig: 'V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 200\nL1 L 7,0 11,0 0.1 i="i"\nR2 R 11,0 11,4 1k\nW 11,0 16,0\nC1 C 16,0 16,4 0.25u v="v\u00a0"\nW 0,4 16,4\nGND 0,4', alt: '12 voltluk kaynak, anahtar, 200 ohm ve 0.1 henri seri olarak bir düğüme bağlıdır; düğüm ile toprak arasında 1 kiloohm ve 0.25 mikrofarad paraleldir',
      ask: [{ q: 'Uzun süre sonra $v$ kaçtır?', ans: 10, unit: 'V' }, { q: r`$\alpha$ kaçtır?`, ans: 3000, unit: 's⁻¹' }, { q: r`$\omega_0$ kaçtır?`, ans: 6928, unit: 'rad/s' }, { q: '$v$\'nin en büyük değeri kaçtır?', ans: 12.21, unit: 'V' }],
      hints: ['$L\\,i\'$ için bir, $C\\,v\'$ için bir denklem yazınız.', 'Aşım formülü $v$ için kullanılabilir, çünkü başlangıçta $v$ ve eğimi sıfırdır.'],
      steps: [
        ['L kısa devre, C açık devredir.', r`v(\infty) = 12\times\frac{1000}{1200} = 10\ \text{V}`],
        ['İndüktör için durum denklemi yazılır.', r`0.1\,i' = 12-200\,i-v`],
        ['Kondansatör için durum denklemi yazılır.', r`0.25\times10^{-6}\,v' = i-\frac{v}{1000}`],
        ['Kaynak terimi yazılmadan, eğimler cinsinden:', r`i' = -2000\,i-10\,v,\qquad v' = 4\times10^6\,i-4000\,v`],
        ['Dıştaki katsayıların toplamı alınır.', r`2\alpha = 6000\;\Rightarrow\;\alpha = 3000\ \text{s}^{-1}`],
        ['Dıştaki katsayıların çarpımından içtekilerin çarpımı çıkarılır.', r`\omega_0^2 = 8\times10^6+4\times10^7 \qquad = 4.8\times10^7`],
        ['Buradan şu sonuç elde edilir:', r`\omega_0 = 6928\ \text{rad/s},\qquad \omega_d = \sqrt{48-9}\times10^3 \qquad = 6245\ \text{rad/s}`],
        [r`Başlangıçta $v = 0$ ve $v' = 0$'dır. Aşım formülü geçerlidir.`, r`p = e^{-3000\pi/6245} \qquad = e^{-1.509} = 0.221`],
        ['En büyük değer bulunur.', r`v_{max} = 10\times1.221 = 12.2\ \text{V}`],
      ],
      check_note: r`Yalnızca $1/\sqrt{LC}$ kullanılsaydı 6325 rad/s bulunurdu. Aradaki fark $1+R_1/R_2 = 1.2$ çarpanından kaynaklanır.`,
      check: ({ sim }) => { const s = sim().tran({ T: 5e-3, n: 20000 }), v = vc(s), fin = s.end.vd('C1'), e = ext(s.t, v), [a, w2] = fit(s.t, v, sim(oddFig(12, 200, .1, '1k', '0.25u')).dc().vd('C1'), 1000, 2500); return [fin, a, Math.sqrt(w2), e[1]]; } },
    { level: 3, title: 'İki kondansatörlü merdiven devre', text: 'Her iki kondansatör de başlangıçta yüksüzdür. Anahtar $t=0$ anında kapanmaktadır.',
      fig: 'V1 V 0,0 0,4 15 flip name=""\nS1 SW 0,0 3,0 state=open at=0 name="S" show="t = 0"\nR1 R 3,0 7,0 2k\nC1 C 7,0 7,4 1.5u v="v_1\u00a0"\nR2 R 7,0 12,0 2k\nC2 C 12,0 12,4 1u v="v_2\u00a0"\nW 0,4 12,4\nGND 0,4', alt: '15 voltluk kaynak, anahtar ve 2 kiloohmluk dirençle birinci düğüme bağlıdır; bu düğümden toprağa 1.5 mikrofarad vardır. İkinci düğüme 2 kiloohmluk dirençle geçilir; ikinci düğümden toprağa 1 mikrofarad vardır',
      ask: [{ q: r`$0^+$ anında $\frac{dv_1}{dt}$ kaçtır?`, ans: 5, unit: 'V/ms' }, { q: 'Tepkide iki zaman sabiti vardır. Büyük olanı kaçtır?', ans: 6, unit: 'ms' }, { q: 'Küçük olan zaman sabiti kaçtır?', ans: 1, unit: 'ms' }, { q: '$t = 6$ ms anında $v_2$ kaçtır?', ans: 8.385, unit: 'V' }, { q: '$v_2$, son değerinin %90\'ına ne zaman ulaşır?', ans: 14.91, unit: 'ms' }],
      hints: ['Her kondansatör için bir KAY denklemi yazınız. mA, kΩ, µF ve ms birimlerini kullanınız.', r`$2\alpha = -(a+d)$ ve $\omega_0^2 = ad-bc$ bağıntılarını kullanınız.`, 'Son şıkta hızlı sönen üstel terim ihmal edilebilir.'],
      steps: [
        [r`$0^+$ anında iki kondansatör de kısa devredir. $R_1$'den geçen akım $15/2 = 7.5$ mA'dir, $R_2$'den akım geçmez.`, r`\frac{dv_1}{dt}(0^+) = \frac{7.5}{1.5} = 5\ \text{V/ms}`],
        ['Birinci kondansatörün düğümüne KAY uygulanır.', r`1.5\,v_1' = \frac{15-v_1}{2}-\frac{v_1-v_2}{2}`],
        ['İkinci kondansatörün düğümüne KAY uygulanır.', r`1\cdot v_2' = \frac{v_1-v_2}{2}`],
        ['Denklemler, kaynak terimi yazılmadan eğimler cinsinden düzenlenir.', r`v_1' = -\tfrac23v_1+\tfrac13v_2,\qquad v_2' = \tfrac12v_1-\tfrac12v_2`],
        ['Karakteristik denklemin iki katsayısı hesaplanır.', r`2\alpha = \tfrac23+\tfrac12 = \tfrac76,\qquad \omega_0^2 = \tfrac13-\tfrac16 = \tfrac16`],
        ['Karakteristik denklem.', r`s^2+\tfrac76s+\tfrac16 = (s+1)\big(s+\tfrac16\big) \qquad = 0`],
        ['Buna göre zaman sabitleri 6 ms ve 1 ms\'dir.', r`v_2 = 15+A_1e^{-t/6}+A_2e^{-t}`],
        [r`$v_2$'nin başlangıç değeri de başlangıç eğimi de sıfırdır.`, r`A_1+A_2 = -15,\qquad \tfrac16A_1+A_2 = 0`],
        ['Denklemler çözülür.', r`A_1 = -18,\qquad A_2 = 3`],
        ['6 ms anındaki değer hesaplanır.', r`v_2 = 15-18e^{-1}+3e^{-6} \qquad = 8.39\ \text{V}`],
        ['Son değerin %90\'ı 13.5 V\'tur. Kalan 1.5 V\'luk farkın tamamı yavaş sönen terimden gelir.', r`18\,e^{-t/6} = 1.5\qquad \Rightarrow\;t = 6\ln12 = 14.9\ \text{ms}`],
      ],
      check_note: r`14.9 ms anında hızlı sönen terim $3e^{-14.9} = 10^{-6}$ V'tur. Bu nedenle ihmal edilmesi doğrudur.`,
      check: ({ sim }) => { const s = sim().tran({ T: .04, n: 40000 }), v1 = vc(s), v2 = vc(s, 'C2'), [a, w2] = fit(s.t, v2, 15, 1000, 6000), q = Math.sqrt(a * a - w2); return [slope0(s.t, v1) / 1e3, 1e3 / (a - q), 1e3 / (a + q), v2[6000], cross(s.t, v2, 13.5) * 1e3]; } },
    { level: 3, title: 'Bobin direncinin belirlenmesi', text: 'Gerçek bir bobin, $L$ indüktansı ile buna seri $R_2$ sargı direncinden oluşur. S anahtarı uzun süredir kapalıdır ve $t=0$ anında açılmaktadır. Bobinin, devre **kritik sönümlü** olacak biçimde sarılması istenmektedir.',
      fig: 'I1 I 0,6 0,0 10m flip name=""\nW 0,0 13,0\nS1 SW 4,0 4,6 state=closed at=0 name="S" show="t = 0"\nR1 R 8.5,0 8.5,6 2k\nC1 C 13,0 13,6 0.5u v="v\u00a0"\nW 13,0 18,0\nL1 L 18,0 18,3 0.5 i="i"\nR2 R 18,3 18,6 R_2 name=""\nW 0,6 18,6\nGND 0,6', alt: 'Uçlarına kapalı bir anahtar bağlı 10 miliamperlik akım kaynağı, 2 kiloohm, 0.5 mikrofarad ve R_2\'ye seri 0.5 henri; hepsi birbirine paraleldir',
      ask: [{ q: r`$0^+$ anında $\frac{dv}{dt}$ kaçtır?`, ans: 20, unit: 'V/ms' }, { q: '$R_2$ kaç olmalıdır?', ans: 2.5, unit: 'kΩ' }, { q: 'Uzun süre sonra $i$ kaçtır?', ans: 4.444, unit: 'mA' }, { q: '$t = 1$ ms anında $i$ kaçtır?', ans: 3.559, unit: 'mA' }],
      hints: ['Durum denklemlerini yazınız: üst düğümde KAY\'dan $C\\,v\'$, bobini içeren çevrede KGY\'den $L\\,i\'$ bulunur.', r`Kritik sönüm koşulu $(2\alpha)^2 = 4\omega_0^2$'dir. Bilinmeyen olarak $x = R_2/L$ alınız.`],
      steps: [
        [r`$0^+$ anında $v = 0$ ve $i = 0$'dır. Bu nedenle 10 mA'in tamamı kondansatöre girer.`, r`\frac{dv}{dt}(0^+) = \frac{0.01}{0.5\times10^{-6}} \qquad = 20\ \text{V/ms}`],
        ['Durum denklemleri yazılır.', r`C\,v' = I-\frac{v}{R_1}-i,\qquad L\,i' = v-R_2\,i`],
        ['Dört katsayı yazılır; $x = R_2/L$ büyüklüğünün birimi s⁻¹\'dir.', r`v' = -1000\,v-\tfrac1C\,i,\qquad i' = \tfrac1L\,v-x\,i`],
        ['Karakteristik denklemin katsayıları hesaplanır.', r`2\alpha = 1000+x,\qquad \omega_0^2 = 1000\,x+\frac{1}{LC} \qquad = 1000\,x+4\times10^6`],
        ['Kritik sönüm koşulu yazılır.', r`(1000+x)^2 = 4000\,x+16\times10^6`],
        ['Parantezler açılır ve terimler düzenlenir. Sol taraf yeniden tam kare olur.', r`x^2-2000x+10^6 = (x-1000)^2 \qquad = 16\times10^6`],
        ['Pozitif çözüm alınır.', r`x = 1000+4000 = 5000\ \text{s}^{-1}`],
        ['Bobin direnci bulunur.', r`R_2 = 5000\times0.5 = 2500\ \Omega`],
        ['Son değer bulunur: akım, 2 kΩ ile 2.5 kΩ arasında bölünür.', r`i(\infty) = 10\times\frac{2}{4.5} = 4.44\ \text{mA}`],
        [r`Sönüm katsayısı $\alpha = 3000$ s⁻¹'dir. Akımın başlangıç değeri 0, başlangıç eğimi $\frac{v-R_2i}{L} = 0$'dır.`, r`i = 4.44-4.44\,(1+3000t)\,e^{-3000t}\ \text{mA}`],
        ['1 ms anındaki değer hesaplanır.', r`i = 4.44\,(1-4e^{-3}) = 3.56\ \text{mA}`],
      ],
      check_note: r`$\omega_0^2 = 1000\times5000+4\times10^6 = 9\times10^6$ olduğundan $\omega_0 = 3000 = \alpha$'dır. Devre, istendiği gibi kritik sönümlüdür.`,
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
    { level: 4, title: 'İki basamakla salınımsız geçiş', text: r`Bu devrenin $v$ çıkış geriliminin 0 V'tan tam olarak 10 V'a çıkması istenmektedir. Kaynak doğrudan son değerine çıkarılırsa $v$ aşım yapar ve salınır. Bunu önlemek için **iki** basamak kullanılmaktadır: kaynak gerilimi önce ani olarak $V_1$ değerine çıkar. $T$ anında ani olarak son değerini alır ve bu andan sonra $v$ hiç değişmez. Devre $t=0$'dan önce enerjisizdir.`,
      fig: 'V1 V 0,0 0,4 V_s flip name=""\nR1 R 0,0 5,0 50\nL1 L 5,0 9,0 50m i="i"\nR2 R 9,0 9,4 500\nW 9,0 14,0\nC1 C 14,0 14,4 2u v="v\u00a0"\nW 0,4 14,4', alt: 'V_s kaynağı, birbirine seri 50 ohm ve 50 milihenri, ardından birbirine paralel 500 ohm ve 2 mikrofarad; çıkış gerilimi v',
      ask: [{ q: 'Önce tek basamak ele alınsın: kaynak, son durumda 10 V veren değere bir kerede çıkmaktadır. $v$\'nin en büyük değeri kaçtır?', ans: 13.70, unit: 'V' }, { q: 'İki basamak kullanıldığında $T$ kaçtır?', ans: 0.9935, unit: 'ms' }, { q: '$V_1$ kaçtır?', ans: 8.027, unit: 'V' }, { q: r`0 ile $T$ arasında indüktör akımı $i$'nin en büyük değeri kaçtır?`, ans: 42.69, unit: 'mA' }, { q: r`Daha sonra $v$'nin yine $T$ süresinde ve salınım yapmadan 10 V'tan 0 V'a inmesi istenmektedir. Kaynak gerilimi 0 V'a inmeden önce hangi değeri almalıdır?`, ans: 2.973, unit: 'V' }],
      hints: ['Devre ne seri ne de paraleldir. Önce durum denklemlerini yazınız.', r`$v$'nin $T$'den sonra sabit kalması için $T$ anında kondansatör gerilimi **ve** indüktör akımı son değerlerinde olmalıdır. Kondansatör akımı hangi anda sıfırdır?`, r`$V_1$ basamağına verilen tepkinin ilk tepe noktasında $v' = 0$'dır. Bu andaki durum değişkenlerini, son kalıcı durumdaki değerleriyle karşılaştırınız.`, 'Gerilimin azaldığı aşamada, yeni son değere olan uzaklığı kullanınız. Tepe formülü azalan basamaklar için de geçerlidir.'],
      steps: [
        ['**Devre.** Durum denklemleri, kaynak terimi olmadan yazılır.', r`i' = -1000\,i-20\,v,\qquad v' = 5\times10^5\,i-1000\,v`],
        ['Karakteristik denklemin katsayıları hesaplanır.', r`2\alpha = 2000,\qquad \omega_0^2 = 10^6+10^7 = 1.1\times10^7`],
        ['Buradan şu sonuç elde edilir:', r`\alpha = 1000\ \text{s}^{-1},\qquad \omega_d = \sqrt{10^7} = 3162\ \text{rad/s}`],
        ['**(a)** Son durumda 10 V elde edilmesi için kaynak gerilimi şu değerde olmalıdır:', r`V_f = 10\times\frac{550}{500} = 11\ \text{V}`],
        ['Başlangıçta enerjisiz devre için aşım hesaplanır.', r`p = e^{-1000\pi/3162} = 0.3703,\qquad v_{max} = 13.70\ \text{V}`],
        [r`**(b) Çıkışın sabit kalma koşulu.** $T$ anından sonra devre, 11 V'luk kaynağa ait kalıcı durumda olmalıdır. Bu koşul, iki durum değişkenini de belirler.`, r`v(T) = 10\ \text{V},\qquad i(T) = \frac{10}{500} = 20\ \text{mA}`],
        [r`KAY'a göre $i = \frac{v}{500}+Cv'$ olur. Buna göre ikinci koşul, $v'(T) = 0$ koşuluyla aynıdır. Birinci basamağa verilen tepkinin **tepe noktası** $T$ anında olmalı ve tepe değeri 10 V olmalıdır.`],
        ['Başlangıçta enerjisiz devrede ilk tepe noktasına yarım periyot sonra ulaşılır.', r`T = \frac{\pi}{\omega_d} = 0.993\ \text{ms}`],
        [r`**(c)** Kaynak gerilimi $V_1$ iken $v$'nin son değeri $\frac{V_1}{1.1}$, tepe değeri $\frac{V_1}{1.1}(1+p)$ olur.`, r`\frac{V_1}{1.1}\times1.3703 = 10\qquad \Rightarrow\;V_1 = 8.03\ \text{V}`],
        [r`**(d)** $0<t<T$ aralığında akımın yaklaştığı son değer $\frac{8.027}{550} = 14.6$ mA'dir. Akımın başlangıç değeri 0, başlangıç eğimi $\frac{V_1}{L} = 160.5$ A/s'dir.`, r`B_1 = -14.6\ \text{mA}`],
        [r`$B_2$, başlangıç eğiminden ve $\alpha B_1$'den bulunur; bütün değerler mA cinsindendir.`, r`B_2 = \frac{160\,540-14\,594}{3162} = 46.15`],
        ['Akım ifadesi yazılır; parantez kısa bir simgeyle gösterilmiştir.', r`i = 14.6+e^{-1000t}\,b(t)\ \text{mA},\qquad b = 46.15\sin\omega_dt-14.6\cos\omega_dt`],
        [r`Akımın eğiminde sinüs terimleri $1000\times(-46.15)+3162\times14.6 = 0$ verir. Yalnızca kosinüs terimi kalır ve bu terim $\omega_dt = \frac\pi2$ için sıfırdır.`, r`t = \frac T2 = 0.497\ \text{ms}`],
        ['Bulunan değer yerine yazılır. Kosinüs 0, sinüs 1 olur.', r`i_{max} = 14.6+46.15\,e^{-0.4967} \qquad = 42.7\ \text{mA}`],
        [r`**(e) Gerilimin sıfıra indirilmesi.** Devre başlangıçta 10 V'ta ve kalıcı durumdadır. Kaynak gerilimi ani olarak $V_2$ değerini alsın. Bu durumda yaklaşılan son değer $u = \frac{V_2}{1.1}$ olur. Başlangıçtaki uzaklık $10-u$, en alt noktadaki uzaklık $-p\,(10-u)$ olur.`, r`v(T) = u-p\,(10-u)`],
        [r`En alt noktadaki gerilim 0 V olmalıdır. Bu durumda $v' = 0$ ve $v = 0$ olduğundan $i = 0$ bulunur ve kaynak gerilimi 0'a indirilebilir.`, r`u = \frac{10\,p}{1+p} = 2.703\ \text{V}`],
        ['Kaynak gerilimi bulunur.', r`V_2 = 1.1\times2.703 = 2.97\ \text{V}`],
      ],
      check_note: r`Çıkışta kullanılan basamaklar 8.03 V ve ardından $11-8.03 = 2.97$ V'tur. İnişte aynı iki büyüklük kullanılır: kaynak gerilimi önce $11-2.97 = 8.03$ V, ardından 2.97 V azalır. Denklemler doğrusal olduğundan bu sonuç beklenir.`,
      check: () => { const src = odd(50, .05, 500, 2e-6), s1 = BCC.sim(src, { V1: step(1) }).tran({ T: 6e-3, n: 24000 }), v = vc(s1), k = 1 / BCC.sim(src).dc().vd('C1'), e = ext(s1.t, v), Vf = 10 * k, V1 = 10 / e[1], iMax = Math.max(...s1.i('L1').slice(0, Math.round(e[0] / s1.t[1]))) * V1; /* the way back, found by trial: the lowest value must be zero */ const low = V2 => ext(...(s => [s.t, vc(s)])(BCC.sim(src, { V1: { val: t => (t >= 0 ? V2 : Vf) } }).tran({ T: 2e-3, n: 4000 })))[1], V2 = bis(0, 8, x => low(x) < 0); /* and the two-step drive really stands still */ const q = BCC.sim(src, { V1: { val: t => (t < 0 ? 0 : t < e[0] ? V1 : Vf) } }).tran({ T: 6e-3, n: 12000, events: [e[0]] }), rest = Math.max(...vc(q).slice(2200).map(x => Math.abs(x - 10))); return rest > .01 ? [NaN, NaN, NaN, NaN, NaN] : [e[1] * Vf, e[0] * 1e3, V1, iMax * 1e3, V2]; } },
  ],
});
})();
