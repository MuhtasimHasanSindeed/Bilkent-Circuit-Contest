/* Generated from ../t3.js by tools/i18n.mjs. Do not edit. */
(function () {
  const r = String.raw;
  const E = Math.exp, PI = Math.PI;
  /* one loop: current i goes clockwise through R and L into the + plate of C */
  const loop = (R, L, C, v0, i0 = 0) => `W 0,4 0,0
R1 R 0,0 4,0 ${R}
L1 L 4,0 8,0 ${L} ic=${i0}
C1 C 8,0 8,4 ${C} ic=${v0}
W 0,4 8,4
GND 0,4`;
  const par = (R, L, C, v0, i0 = 0) => `R1 R 0,0 0,4 ${R}
L1 L 4,0 4,4 ${L} ic=${i0}
C1 C 8,0 8,4 ${C} ic=${v0}
W 0,0 8,0
W 0,4 8,4
GND 0,4`;
  /* measurements on simulated curves */
  const run = (src, T, n) => { const s = BCC.sim(src).tran({ T, n: n || 4000, ic: true }); return { t: s.t, v: s.frames.map(f => f.vd('C1')), i: s.i('L1'), s }; };
  const cross = (t, y, lv, k = 1) => { for (let j = 1; j < y.length; j++) if ((y[j - 1] - lv) * (y[j] - lv) <= 0 && y[j - 1] !== lv && !--k) return t[j - 1] + (t[j] - t[j - 1]) * (y[j - 1] - lv) / (y[j - 1] - y[j]); return NaN; };
  const ext = (t, y, k = 1) => { for (let j = 2; j < y.length - 1; j++) if ((y[j] - y[j - 1]) * (y[j + 1] - y[j]) <= 0 && y[j] !== y[j - 1] && !--k) { const a = y[j - 1], b = y[j], c = y[j + 1], d = a - 2 * b + c, u = d ? .5 * (a - c) / d : 0; return [t[j] + u * (t[1] - t[0]), b - .25 * (a - c) * u]; } return [NaN, NaN]; };
  const slope0 = (t, y) => (-3 * y[0] + 4 * y[1] - y[2]) / (2 * (t[1] - t[0]));
  /* fit y'' = -a y' - b y to a simulated curve: returns [alpha, w0^2] */
  const fit = (t, y, k1, k2) => { const h = t[1], f = k => [(y[k + 1] - 2 * y[k] + y[k - 1]) / h / h, (y[k + 1] - y[k - 1]) / 2 / h, y[k]], p = f(k1), q = f(k2), D = p[1] * q[2] - q[1] * p[2]; return [-(p[0] * q[2] - q[0] * p[2]) / D / 2, -(p[1] * q[0] - q[1] * p[0]) / D]; };
  const bis = (lo, hi, f) => { for (let k = 0; k < 14; k++) { const m = (lo + hi) / 2; if (f(m)) lo = m; else hi = m; } return (lo + hi) / 2; };
  const pts = (t, y, kx = 1e3, ky = 1) => t.map((x, k) => [x * kx, y[k] * ky]);

  const RLC = 'W 0,4 0,0\nR1 R 0,0 5,0 R name="" i="i"\nL1 L 5,0 10,0 L name=""\nC1 C 10,0 10,4 C name="" v="v\u00a0"\nW 0,4 10,4';
  const arrow = (x1, y1, x2, y2, c, dash) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, w = (y2 - y1) / L, h = 12, q = 5; return `<path class="ser c${c}${dash ? ' dash' : ''}" d="M${x1} ${y1}L${(x2 - u * 9).toFixed(1)} ${(y2 - w * 9).toFixed(1)}"/><path class="ahead c${c}" d="M${x2} ${y2}L${(x2 - u * h - w * q).toFixed(1)} ${(y2 - w * h + u * q).toFixed(1)}L${(x2 - u * h + w * q).toFixed(1)} ${(y2 - w * h - u * q).toFixed(1)}z"/>`; };
  const drawing = (alt, body, cap, vb = '0 0 340 300') => ({ html: `<figure class="fig"><div class="plot phasor"><svg viewBox="${vb}" role="img" aria-label="${alt}">${body}</svg></div><figcaption>${BCC.inline(cap)}</figcaption></figure>` });
  /* point on the unit circle at 40 degrees with its velocity */
  const circ = (() => { const cx = 150, cy = 160, R = 110, a = 40 * PI / 180, x = cx + R * Math.cos(a), y = cy - R * Math.sin(a), vx = x - 75 * Math.sin(a), vy = y - 75 * Math.cos(a); return drawing('Yarıçapı 1 olan bir çember üzerinde, omega t açısında bir nokta. Hız oku omega uzunluğundadır ve yarıçapa diktir.', `<path class="axis" d="M20 ${cy}H300M${cx} 20V290"/><circle class="grid" cx="${cx}" cy="${cy}" r="${R}" fill="none"/><path class="guide" d="M${x} ${y}V${cy}M${x} ${y}H${cx}"/>` + arrow(cx, cy, x, y, 1) + arrow(x, y, vx, vy, 2) + `<text class="ml" x="${cx + 30}" y="${cy - 8}">ωt</text><text class="ml" x="${cx + 48}" y="${cy + 18}">cos ωt</text><text class="ml" x="${cx - 8}" y="${y + 32}" text-anchor="end">sin ωt</text><text class="ml" x="${vx + 26}" y="${vy + 8}">hız, uzunluğu ω</text><text class="ml" x="${x + 8}" y="${y + 14}">yarıçap 1</text>`, 'Nokta, yarıçapı 1 olan çember üzerinde hareket eder. Hız her zaman yarıçapa diktir.'); })();
  const tri = (() => { const x0 = 40, y0 = 210, A = 180, B = 135; return drawing('Dik üçgen: A uzunluğunda bir ok, sonra ona dik B uzunluğunda bir ok. Baştan sona doğrudan giden okun uzunluğu M\'dir ve birinci oktan phi açısı kadar geridedir.', arrow(x0, y0 - B, x0 + A, y0 - B, 1) + arrow(x0 + A, y0 - B, x0 + A, y0, 2) + arrow(x0, y0 - B, x0 + A, y0, 3) + `<text class="ml" x="${x0 + A / 2}" y="${y0 - B - 12}" text-anchor="middle">A</text><text class="ml" x="${x0 + A + 12}" y="${y0 - B / 2 + 5}">B</text><text class="ml" x="${x0 + A / 2 - 14}" y="${y0 - B / 2 + 26}" text-anchor="end">M</text><text class="ml" x="${x0 + 48}" y="${y0 - B + 20}">φ</text>`, r`Şekil bir bütün olarak döner. Yatay eksendeki gölgesi $A\cos\omega t+B\sin\omega t$'dir, aynı zamanda $M\cos(\omega t-\varphi)$'dir.`, '0 40 270 195'); })();

BCC.lesson({
  id: 't3',
  intro: 'Aynı devreye bir kondansatör ve bir indüktör koyarsan enerji ikisi arasında gidip gelebilir. Gerilim bir çan gibi çınlayabilir, yavaş yavaş sıfıra inebilir ya da tam ikisinin arasında davranabilir. Bu derste üç davranışı da Kirchhoff yasalarından çıkarıyor ve hangisinin olacağını R, L ve C\'den söylemeyi öğreniyorsun.',
  goals: [
    'LC devresinin denklemini çıkarmak ve çözümün neden sinüs ya da kosinüs olduğunu göstermek',
    'Kondansatör ile indüktör arasındaki enerjiyi izlemek',
    r`Seri ve paralel RLC devresinin denklemini çıkarmak, $\alpha$ ve $\omega_0$ değerlerini okumak`,
    'Denklemi üç durumda da çözmek: aşırı sönümlü, kritik sönümlü, az sönümlü',
    r`İki sabiti $v(0^+)$ ve $\frac{dv}{dt}(0^+)$ değerlerinden bulmak`,
    'Kritik direnci bulmak',
    r`Çınlayan bir eğriden $\alpha$ ve $\omega_d$'yi, sonra R, L ya da C'yi okumak`,
  ],
  prereqs: [
    { title: 'Eğimin eğimi', body: [
      r`Bir kondansatör geriliminin, $v$'nin, eğimi $\frac{dv}{dt}$'dir. Bu eğim de zamanla değişen bir büyüklüktür. Öyleyse onun da bir eğimi vardır. Buna **ikinci türev** denir ve şöyle yazılır:`,
      { eq: r`\frac{d^2v}{dt^2} = \frac{d}{dt}\left(\frac{dv}{dt}\right)` },
      r`Birimi saniye başına, saniye başına volttur: V/s². Bu fikri hareketten biliyorsun. Konumun eğimi hızdır. Hızın eğimi ivmedir.`,
      'Nasıl hesaplandığını küçük bir tablo gösterir. Bir eğriyi saniyede bir kez örnekle:',
      { table: [['$t$ (s)', '0', '1', '2', '3', '4'], ['$v$ (V)', '0', '1', '4', '9', '16'], ['saniyedeki değişim', '1', '3', '5', '7', ''], ['değişimin değişimi', '2', '2', '2', '', '']] },
      '- İkinci türev **pozitif**: eğim artar. Eğri bir kâse gibi yukarı bükülür.\n- İkinci türev **negatif**: eğim azalır. Eğri bir tepe gibi aşağı bükülür.\n- İkinci türev her an **sıfır**: eğim hiç değişmez. Eğri bir doğrudur, $v = a+bt$.',
      { plot: { x: [0, 6], y: [-1.3, 1.7], xl: 't', yl: 'değer', height: 250, alt: 'Bir dalga. Sıfırın üstünde aşağı, altında yukarı bükülür.', series: [{ f: t => Math.cos(t), c: 1 }], marks: [{ x: .5, y: Math.cos(.5), label: 'aşağı bükülür', side: 't' }, { x: PI, y: -1, label: 'yukarı bükülür', side: 't' }] } },
      { ask: { q: r`Bir gerilimin eğimi $\frac{dv}{dt} = 6t$ (V/s cinsinden, $t$ saniye). $\frac{d^2v}{dt^2}$ kaçtır?`, ans: 6, unit: 'V/s²', why: 'Eğim her saniye 6 V/s artar.' } },
    ] },
    { title: r`İki eğim kuralı: $e^{st}$ ve çarpımlar`, body: [
      r`$e^x$'in eğiminin kendi değerine eşit olduğunu [RC geçici rejiminden](#/lesson/s6/0) biliyorsun. Şimdi üsse $st$ yaz. Burada $s$ herhangi bir sabit sayıdır.`,
      { derive: [
        [r`e^{s(t+h)}-e^{st} = e^{st}\,(e^{sh}-1)`, 'Sağa küçücük bir $h$ adımı at ve üs kuralını kullan.'],
        [r`\approx e^{st}\cdot sh`, r`Küçücük bir $x$ üssü için $e^x\approx1+x$.`],
        [r`\frac{d}{dt}e^{st} = s\,e^{st}`, '$h$ adımına böl. **Eğim almak $s$ ile çarpmak demektir.**'],
        [r`\frac{d^2}{dt^2}e^{st} = s^2\,e^{st}`, 'Bir kez daha eğim al: yeniden $s$ ile çarp.'],
      ], title: '$e^{st}$\'nin eğimi' },
      { h: 'Çarpımın eğimi' },
      r`$u$ ve $w$'nin ikisi de zamanla değişsin. Kenarları $u$ ve $w$ olan bir dikdörtgen çiz. Alanı $uw$ çarpımıdır. Küçücük bir sürede kenarlar $\Delta u$ ve $\Delta w$ kadar büyür.`,
      { derive: [
        [r`\Delta(uw) = w\,\Delta u+u\,\Delta w+\Delta u\,\Delta w`, 'Dikdörtgene iki şerit ve küçücük bir köşe eklenir.'],
        [r`\frac{d}{dt}(uw) = \frac{du}{dt}\,w+u\,\frac{dw}{dt}`, 'Zaman adımına böl. Köşe, küçük bir sayı ile küçük bir sayının çarpımıdır, bu yüzden hesaba katılmaz.'],
        [r`\frac{d}{dt}(u^2) = 2u\,\frac{du}{dt}`, '$w=u$ özel durumu. Enerjiler için gerekecek.'],
      ], title: 'Çarpım kuralı' },
      { ask: { q: r`$t\,e^{-3t}$'nin $t=0$ anındaki eğimi kaçtır?`, ans: 1, unit: '', why: r`Çarpım kuralı: $1\cdot e^{-3t}+t\cdot(-3)e^{-3t}$. $t=0$ anında bu 1'dir.` } },
    ] },
    { title: 'Zamanın fonksiyonu olarak sinüs ve kosinüs', body: [
      'Bir nokta, yarıçapı 1 olan bir çember üzerinde dolansın. Açısını **radyan** ile ölçüyoruz: yay uzunluğu bölü yarıçap. Tam tur $2\\pi$ radyandır, $\\pi$ radyan ise 180°\'dir.',
      r`Açı düzenli büyür: açı $= \omega t$. $\omega$ (omega) sayısı rad/s cinsinden **açısal frekanstır**. Yatay konum $\cos\omega t$, yükseklik $\sin\omega t$'dir.`,
      circ,
      { derive: [
        [r`T = \frac{2\pi}{\omega}`, r`**Periyot** $T$, tam bir tur için geçen süredir. Bu sürede açı $2\pi$ büyür.`],
        [r`\text{hız} = \omega`, 'Yarıçapı 1 olan bir çemberde saniyede alınan yay, saniyede alınan açıya eşittir.'],
        [r`\text{yön} = \omega t+90^\circ`, 'Nokta çember boyunca, yarıçapa dik hareket eder.'],
        [r`\frac{d}{dt}\cos\omega t = -\omega\sin\omega t`, 'Hızın yatay kısmı. Şekilde sola bakar, eksi işareti bundandır.'],
        [r`\frac{d}{dt}\sin\omega t = \omega\cos\omega t`, 'Hızın düşey kısmı.'],
        [r`\frac{d^2}{dt^2}\cos\omega t = -\omega^2\cos\omega t`, 'İki kuralı art arda kullan. Sinüs için de aynısı olur.'],
      ], title: 'Hareketli noktadan eğimler' },
      r`Şunu da unutma: $\cos^2\omega t+\sin^2\omega t = 1$. Bu, noktanın altındaki üçgende Pisagor'dur.`,
      { ask: { q: r`$t$ saniye cinsinden ise $\cos(2000t)$'nin periyodu kaçtır?`, ans: 3.1416, unit: 'ms', why: r`$2\pi/2000 = 3.14$ ms.` } },
      { trap: '$\\cos(\\omega t)$ için hesap makineni **radyana** al. $\\omega$ rad/s cinsindense $\\omega t$ çarpımı radyan cinsindendir.' },
    ] },
    { title: 'Bir kosinüs ve bir sinüs yerine tek kosinüs', body: [
      r`Çözümler sık sık $A\cos\omega t+B\sin\omega t$ biçiminde çıkacak. Bu tek bir dalgadır. Bunu görmek için birlikte dönen iki ok kullan.`,
      tri,
      { derive: [
        [r`A\cos\omega t`, r`$\omega t$ açısındaki $A$ uzunluğunda bir okun yatay gölgesi.`],
        [r`B\sin\omega t = B\cos(\omega t-90^\circ)`, 'Çeyrek tur geride olan $B$ uzunluğunda bir okun yatay gölgesi.'],
        [r`M = \sqrt{A^2+B^2}`, 'İkinci oku birincinin ucuna koy. Dik açıyla birleşirler, öyleyse doğrudan giden okun uzunluğunu Pisagor verir.'],
        [r`\tan\varphi = \frac BA`, 'Doğrudan giden ok, birinci oktan $\\varphi$ açısı kadar geridedir.'],
        [r`A\cos\omega t+B\sin\omega t = M\cos(\omega t-\varphi)`, 'Doğrudan giden okun gölgesi, iki gölgenin toplamıdır.'],
      ] },
      { trap: r`Hesap makinesinin verdiği $\varphi = \tan^{-1}(B/A)$ yalnızca $A>0$ için doğrudur. $A$ negatifse 180° ekle.` },
      { ask: { q: r`$3\cos\omega t+4\sin\omega t$ tek bir kosinüstür. Genliği kaçtır?`, ans: 5, unit: '', why: r`$\sqrt{3^2+4^2} = 5$. 7 değil: iki dalga tepesine aynı anda ulaşmaz.` } },
    ] },
    { title: 'İkinci dereceden denklem çözmek', body: [
      r`$s^2+2\alpha s+\omega_0^2 = 0$ denklemini sağlayan $s$ sayıları gerekecek. İşin püf noktası tam kare yapmaktır.`,
      { derive: [
        [r`s^2+2\alpha s = -\omega_0^2`, 'Sabiti sağa geçir.'],
        [r`s^2+2\alpha s+\alpha^2 = \alpha^2-\omega_0^2`, r`İki tarafa $\alpha^2$ ekle.`],
        [r`(s+\alpha)^2 = \alpha^2-\omega_0^2`, r`Sol taraf bir karedir: $(s+\alpha)^2 = s^2+2\alpha s+\alpha^2$.`],
        [r`s = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}`, 'Kök al. Pozitif de olabilir, negatif de.'],
      ] },
      r`$(s-s_1)(s-s_2) = s^2-(s_1+s_2)s+s_1s_2$ çarpımını aç ve karşılaştır. İki çözümün **toplamı** $-2\alpha$, **çarpımı** $\omega_0^2$'dir. Hızlı bir kontroldür.`,
      { ask: { q: r`$s^2+7s+10=0$ denkleminin bir çözümü $-2$. Öbürü kaçtır?`, ans: -5, unit: '', why: 'Çarpım 10, toplam −7 olmalı.' } },
    ] },
    { title: 'Önceki derslerden: L ve C', body: [
      '- **Kondansatör.** $i = C\\,\\frac{dv}{dt}$, $i$ oku $v$\'nin + ucundan girer. Gerilim sıçrayamaz. Depolanan enerji $\\frac12Cv^2$. Bkz. [RC devrelerinde geçici rejim](#/lesson/s6).\n- **İndüktör.** $v = L\\,\\frac{di}{dt}$, $i$ oku $v$\'nin + ucundan girer. Akım sıçrayamaz. Depolanan enerji $\\frac12Li^2$. Bkz. [İndüktörler ve RL devreleri](#/lesson/t1).\n- **DC kaynaklarla uzun süre sonra** kondansatör açık devre, indüktör teldir.\n- Bunlardan biriyle bir direnç tek bir üstel terim verir. Bkz. [Birinci dereceden devreler](#/lesson/t2).',
    ] },
  ],
  sections: [
    { title: 'Yalnızca L ve C: salınan devre', body: [
      r`Bir kondansatör $V_0$ gerilimine dolduruluyor. $t=0$ anında bir indüktöre bağlanıyor. Hiç direnç yok.`,
      { fig: 'W 0,4 0,0\nS1 SW 0,0 4,0 state=closed name="S"\nL1 L 4,0 9,0 L name="" i="i"\nC1 C 9,0 9,4 C name="" v="v\u00a0"\nW 0,4 9,4', alt: 'Üst ucu artı olan v gerilimli C kondansatörü, L indüktörü ve kapalı bir anahtarla tek çevrede. i akımı indüktörden geçip üst levhaya girer.', cap: '$i$ okunu kondansatörün + ucundan giren yönde seçiyoruz. Gerçek akım ters yönde başlar, bu yüzden $i$ önce negatif çıkar. Bunda sorun yok.' },
      'Önce formülsüz düşün.',
      '1. Kondansatör iter. Ama indüktördeki akım sıçrayamaz, bu yüzden sıfırdan başlayıp büyür.\n2. Akım kondansatörü boşaltır. $v=0$ olunca artık iten bir şey yoktur. Ama akım şimdi en büyük değerindedir ve indüktör onun durmasına izin vermez.\n3. Akım sürer ve kondansatörü **ters yönde** doldurur.\n4. Akım bittiğinde kondansatör yeniden doludur, işareti terstir. Sonra her şey geriye doğru işler.',
      { h: 'Denklem' },
      { derive: [
        [r`L\,\frac{di}{dt}+v = 0`, 'Çevre boyunca, $i$ oku yönünde KGY: önce indüktör gerilimi, sonra kondansatör gerilimi.'],
        [r`i = C\,\frac{dv}{dt}`, '$i$ oku kondansatörün + ucundan girer.'],
        [r`\frac{di}{dt} = C\,\frac{d^2v}{dt^2}`, 'İki tarafın da eğimini al. İkinci türev burada ortaya çıkar.'],
        [r`LC\,\frac{d^2v}{dt^2}+v = 0`, 'KGY denkleminde yerine koy.'],
        [r`\frac{d^2v}{dt^2} = -\frac{1}{LC}\,v`, 'Düzenlenmiş hali. Sözle: **eğri her zaman sıfıra doğru geri bükülür ve sıfırdan ne kadar uzaksa o kadar sert bükülür.**'],
      ], title: 'KGY\'den $v$ için tek denkleme' },
      { h: 'Hangi eğri bunu yapar?' },
      r`İkinci türevi, kendisinin eksi bir sabitle çarpımı olan bir eğri gerekiyor. Kosinüs ve sinüste bu özellik vardır: $\frac{d^2}{dt^2}\cos\omega t = -\omega^2\cos\omega t$.`,
      { derive: [
        [r`v = A\cos\omega_0t+B\sin\omega_0t`, '$A$ ve $B$ gibi iki serbest sayıyla ikisinin bir karışımını dene.'],
        [r`\frac{d^2v}{dt^2} = -\omega_0^2\,v`, 'Her parça aynı çarpanı alır, öyleyse toplam da alır.'],
        [r`\omega_0^2 = \frac{1}{LC}`, 'Devre denklemiyle karşılaştır. Bu, frekansı belirler.'],
        [r`v(0) = A = V_0`, r`$t=0$ anında kosinüs 1, sinüs 0'dır.`],
        [r`\frac{dv}{dt}(0) = \omega_0B = \frac{i(0)}{C} = 0`, '$v$\'nin başlangıçtaki eğimini başlangıçtaki akım belirler. Burada sıfırdır, öyleyse $B=0$.'],
      ], title: 'Dene ve gör' },
      { key: r`**Kayıpsız LC devresi**

$v(t) = V_0\cos\omega_0t$, burada $\omega_0 = \dfrac{1}{\sqrt{LC}}$

$\omega_0$, rad/s cinsinden **sönümsüz doğal frekanstır**. Periyot $T_0 = 2\pi\sqrt{LC}$'dir.` },
      r`Birim tutuyor: $1\,\text{H}\cdot1\,\text{F} = \frac{\text{V\,s}}{\text{A}}\cdot\frac{\text{A\,s}}{\text{V}} = 1\,\text{s}^2$, yani $\sqrt{LC}$ bir süredir. İşe yarar: H × µF = ms².`,
      { video: 'lc-energy' },
      { explore: { title: 'Bir LC devresi', live: false, params: [{ k: 'V', label: 'Başlangıç gerilimi $V_0$', min: 2, max: 20, step: 1, val: 12, unit: 'V' }, { k: 'L', label: 'İndüktans', min: 0.1, max: 2, step: 0.1, val: 0.5, unit: 'H' }, { k: 'C', label: 'Sığa (µF cinsinden)', min: 0.1, max: 2, step: 0.1, val: 0.5 }],
        read: p => { const w = 1e3 / Math.sqrt(p.L * p.C); return [[r`$\omega_0$`, Math.round(w) + ' rad/s'], ['Periyot', 2 * PI / w, 's'], ['En büyük akım', p.V * Math.sqrt(p.C * 1e-6 / p.L), 'A'], ['Enerji', .5 * p.C * 1e-6 * p.V * p.V, 'J']]; },
        plot: p => { const w = 1 / Math.sqrt(p.L * p.C), I = p.V * Math.sqrt(p.C / p.L); return { x: [0, 10], y: [-Math.max(p.V, I) * 1.1, Math.max(p.V, I) * 1.1], xl: 't (ms)', yl: 'V ve mA', alt: 'Kondansatör gerilimi kosinüs, akım eksi sinüs olarak', series: [{ name: '$v$ (V)', f: t => p.V * Math.cos(w * t), c: 1 }, { name: '$i$ (mA)', f: t => -I * Math.sin(w * t), c: 2 }] }; },
        note: () => 'Başlangıç gerilimi dalgaların yüksekliğini değiştirir, periyodu değiştirmez. Dört kat $L$ ya da dört kat $C$ periyodu iki katına çıkarır.' } },
      { trap: r`$\omega_0$ **saniye başına radyan** cinsindendir. Saniyedeki salınım sayısı hertz cinsinden $f_0 = \omega_0/2\pi$'dir. İkisini karıştırma.` },
      { ask: { q: 'L = 0.2 H ve C = 5 µF. ω₀ kaçtır?', ans: 1000, unit: 'rad/s', why: r`$LC = 0.2\times5 = 1$ ms², öyleyse $\sqrt{LC} = 1$ ms ve $\omega_0 = 1000$ rad/s.` } },
    ] },
    { title: 'Enerji gidip gelir', body: [
      r`LC devresinde akım ve gerilim birbirine bağlıdır. $v = V_0\cos\omega_0t$'den:`,
      { derive: [
        [r`i = C\,\frac{dv}{dt} = -\omega_0CV_0\sin\omega_0t`, 'Kosinüsün eğimi.'],
        [r`I_m = \omega_0CV_0 = V_0\sqrt{\frac CL}`, r`En büyük akım. $\omega_0 = 1/\sqrt{LC}$ koy.`],
      ] },
      r`$\sqrt{L/C}$ büyüklüğünün birimi ohmdur. Gerilim salınımının akım salınımına göre ne kadar büyük olduğunu söyler: $V_0 = I_m\sqrt{L/C}$. Onunla yine karşılaşacağız.`,
      { h: 'Enerjiyi izle' },
      { derive: [
        [r`w_C = \tfrac12Cv^2 = \tfrac12CV_0^2\cos^2\omega_0t`, 'Kondansatördeki enerji.'],
        [r`w_L = \tfrac12Li^2 = \tfrac12L\cdot\frac CLV_0^2\sin^2\omega_0t`, 'İndüktördeki enerji. $L$ sadeleşir.'],
        [r`w_C+w_L = \tfrac12CV_0^2`, r`Çünkü $\cos^2+\sin^2 = 1$. Toplam hiç değişmez. Çevrede enerjiyi ısıya çeviren bir şey yoktur.`],
      ], title: 'Toplam sabittir' },
      { plot: { x: [0, PI], y: [0, 42], xl: 't (ms)', yl: 'enerji (µJ)', alt: 'Kondansatördeki ve indüktördeki enerji. Biri tepedeyken öbürü sıfırdır. Toplam, 36 mikrojulde yatay bir çizgidir.', series: [{ name: 'kondansatörde', f: t => 36 * Math.cos(2 * t) ** 2, c: 1 }, { name: 'indüktörde', f: t => 36 * Math.sin(2 * t) ** 2, c: 2 }, { name: 'toplam', f: () => 36, c: 4, dash: 1 }] }, cap: r`$L = 0.5$ H, $C = 0.5$ µF, $V_0 = 12$ V, gerilimin bir periyodu. Enerji bu sürede **iki kez** indüktöre gidip geri gelir.` },
      r`Çoğu zaman yalnızca bu enerji dengesi yeter, diferansiyel denklem gerekmez. $v$ tepedeyken $i=0$'dır ve bütün enerji $C$'dedir. $i$ tepedeyken $v=0$'dır ve bütün enerji $L$'dedir.`,
      { key: r`**Enerji kestirmesi, direnç yokken**

$\tfrac12Cv^2+\tfrac12Li^2 = \text{sabit}$. Öyleyse aynı anda alınmış her $v$ ve $i$ çifti için $V_m = \sqrt{v^2+\tfrac LC\,i^2}$.` },
      { example: 'küçük bir pil ve büyük bir gerilim', text: 'Anahtar uzun süredir kapalı. $t=0$ anında açılıyor. Kondansatör gerilimi ne kadar büyür?', fig2: 'V1 V 0,0 0,4 6 flip name=""\nR1 R 0,0 4,0 12\nS1 SW 4,0 7,0 state=closed name="S" show="t = 0"\nL1 L 7,0 7,4 0.1 i="i_L"\nW 7,0 11,0\nC1 C 11,0 11,4 10u v="v\u00a0"\nW 0,4 11,4', alt: '6 voltluk kaynak, 12 ohm, bir anahtar, sonra alt tele paralel 0.1 henry ve 10 mikrofarad', steps: [
        ['**Önce.** İndüktör bir teldir, öyleyse $v=0$. Kondansatör boştur.', r`i_L(0) = \frac{6}{12} = 0.5\ \text{A},\qquad v(0) = 0`],
        ['**Sonra.** Kaynağın ve direncin bağlantısı kesilir. L ve C kendi başlarına bir çevre oluşturur. Bütün enerji indüktördedir.', r`w = \tfrac12\times0.1\times0.5^2 = 12.5\ \text{mJ}`, 'L1 L 0,0 0,4 0.1 flip i="i_L"\nW 0,0 5,0\nC1 C 5,0 5,4 10u v="v\u00a0"\nW 0,4 5,4', 'Tek çevrede yalnızca indüktör ve kondansatör kalır'],
        ['Gerilimin tepesinde enerjinin tamamı kondansatördedir.', r`V_m = I\sqrt{\frac LC} = 0.5\sqrt{\frac{0.1}{10^{-5}}} = 50\ \text{V}`],
        ['$i_L$ akımı indüktörde aşağı doğru sürer. Çevrede kondansatör üzerinden **yukarı** döner, yani üst levhadan çıkar. $v$ önce negatif olur.', r`v = -50\sin(1000t)\ \text{V}`],
      ] },
      '6 V\'luk bir pil 50 V üretiyor. Hiçbir yasa çiğnenmedi: enerji yavaş yavaş toplandı ve küçük bir kondansatöre geri verildi.',
      { ask: { q: 'Dirençsiz bir LC devresi 10 V\'luk tepe gerilimiyle salınıyor. Enerjinin yarısı indüktördeyken $v$ kaçtır (büyüklüğü)?', ans: 7.071, unit: 'V', why: r`O anda $\frac12Cv^2$ toplamın yarısıdır, öyleyse $v = 10/\sqrt2$.` } },
    ] },
    { title: 'Bir direnç ekle: RLC denklemi', body: [
      'Her gerçek çevrenin direnci vardır. Şimdi akım yolunda bir dirençten geçer ve her salınım ısı olarak enerji kaybeder.',
      { fig: RLC, alt: 'Seri RLC çevresi: R direnci, L indüktörü, C kondansatörü. i akımı R ve L\'den geçip C\'nin üst levhasına girer, v gerilimi C\'nin uçları arasında.', cap: 'Kaynaksız seri RLC devresi. Üç elemandan da tek bir akım geçer.' },
      { derive: [
        [r`R\,i+L\,\frac{di}{dt}+v = 0`, '$i$ oku boyunca KGY.'],
        [r`i = C\,\frac{dv}{dt},\qquad \frac{di}{dt} = C\,\frac{d^2v}{dt^2}`, 'Kondansatörden de aynı akım geçer.'],
        [r`LC\,\frac{d^2v}{dt^2}+RC\,\frac{dv}{dt}+v = 0`, 'İkisini de yerine koy.'],
        [r`\frac{d^2v}{dt^2}+\frac RL\,\frac{dv}{dt}+\frac{1}{LC}\,v = 0`, 'İlk terim yalnız kalsın diye $LC$\'ye böl.'],
        [r`\frac{d^2v}{dt^2}+2\alpha\,\frac{dv}{dt}+\omega_0^2\,v = 0`, r`İki çarpana ad ver. Bu, **standart biçimdir**.`],
      ], title: 'KGY\'den standart biçime' },
      { key: r`**Seri RLC**

$\alpha = \dfrac{R}{2L}$ (sönüm katsayısı, s⁻¹ cinsinden), $\quad\omega_0 = \dfrac{1}{\sqrt{LC}}$ (rad/s cinsinden)` },
      r`$2\alpha$'daki 2 yalnızca sonraki formülleri kısaltmak içindir. $\alpha$'nın birimi $\Omega/\text{H} = 1/\text{s}$'dir. Bazı kitaplar bunun için Np/s yazar.`,
      { h: 'Neden iki serbest sayı?' },
      { derive: [
        [r`v_1,\;v_2\ \text{çözüm}\qquad \Rightarrow\; A_1v_1+A_2v_2\ \text{de çözüm}`, 'Toplamı denkleme koy. Toplamın eğimi, eğimlerin toplamıdır. Öyleyse sol taraf $A_1\\cdot0+A_2\\cdot0 = 0$ olur.'],
        [r`\text{başlangıç: } v(0^+)\ \text{ve}\ i(0^+)`, 'Enerjiyi iki eleman depolar, bu yüzden devrenin geçmişi **iki** sayıyla özetlenir. Onlara uymak için iki serbest sabit gerekir.'],
      ] },
      { h: 'Gözden kaçırdığımız başka bir çözüm olabilir mi?' },
      'Hayır. İşte yalnızca enerjiyi kullanan kısa bir kanıt.',
      { derive: [
        [r`w = \tfrac12Cv^2+\tfrac12Li^2`, 'Depolanan enerji. Hiçbir zaman negatif olmaz.'],
        [r`\frac{dw}{dt} = v\cdot C\frac{dv}{dt}+i\cdot L\frac{di}{dt}`, 'Karenin eğimi için kural.'],
        [r`= v\,i+i\,(-Ri-v) = -R\,i^2`, 'Eleman yasalarını ve KGY\'yi yerine koy. Depolanan enerji, tam olarak $R$\'nin ısı üretme hızıyla azalır. Asla artamaz.'],
        [r`d = v_{\text{biri}}-v_{\text{öbürü}}`, 'Aynı başlangıcı olan iki çözüm olduğunu varsay. Farkları da bir çözümdür ve sıfır gerilimle, sıfır akımla, yani sıfır enerjiyle başlar.'],
        [r`w_d = 0\ \text{her zaman}`, 'Artamaz ve negatif olamaz. Öyleyse fark hep sıfır kalır ve iki çözüm aynıdır.'],
      ], title: 'Başlangıç her şeyi belirler' },
      'Demek ki bir eğriyi ister tahminle ister bir numarayla bulalım, denklemi ve iki başlangıç değerini sağlıyorsa **tek** yanıt odur.',
      { h: r`$e^{st}$'yi dene` },
      'Eğimi ve ikinci eğimi kendisine benzeyen bir eğri arıyoruz. O zaman üç terim her an birbirini götürebilir. Üstel fonksiyon bunu yapar.',
      { derive: [
        [r`v = A\,e^{st}`, 'Bilinmeyen bir $s$ sayısıyla bir tahmin.'],
        [r`s^2Ae^{st}+2\alpha\,sAe^{st}+\omega_0^2Ae^{st} = 0`, 'Her eğim alışta öne bir $s$ çarpanı iner.'],
        [r`(s^2+2\alpha s+\omega_0^2)\,Ae^{st} = 0`, r`Ortak çarpanı dışarı al. O hiçbir zaman sıfır olmaz ($A\ne0$ için).`],
        [r`s^2+2\alpha s+\omega_0^2 = 0`, 'Öyleyse parantez sıfır olmalı. Bu, **karakteristik denklemdir**.'],
        [r`s_{1,2} = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}`, 'İki kökü.'],
      ], title: 'Karakteristik denklem' },
      'Diferansiyel denklem, ikinci dereceden bir denkleme dönüştü. Artık her şey kökün içindekine bağlı.',
      { table: [['Durum', 'Koşul', 'Ne görürsün'], ['**Aşırı sönümlü**', r`$\alpha>\omega_0$`, 'iki gerçel kök, sönen iki üstel terim'], ['**Kritik sönümlü**', r`$\alpha=\omega_0$`, 'tek bir katlı kök'], ['**Az sönümlü**', r`$\alpha<\omega_0$`, 'kökün içi negatif, gerçel kök yok: çınlar']] },
      { video: 'damping' },
      { trap: r`$2\alpha$ ve $\omega_0^2$'yi okumadan önce denklemi, $\frac{d^2v}{dt^2}$'nin katsayısı **1** olacak şekilde yaz. Ortadaki katsayı da $\alpha$ değil, $2\alpha$'dır.` },
      { ask: { q: 'R = 400 Ω, L = 0.1 H, C = 1 µF olan seri devre. Hangi durumdur?', options: ['Aşırı sönümlü', 'Kritik sönümlü', 'Az sönümlü'], answer: 2, why: r`$\alpha = 400/0.2 = 2000$ s⁻¹ ve $\omega_0 = 1/\sqrt{10^{-7}} = 3162$ rad/s. $\alpha<\omega_0$.`, wrong: [r`$\alpha = R/2L$ ve $\omega_0 = 1/\sqrt{LC}$ değerlerini hesapla ve karşılaştır.`, r`Bunun için tam olarak $\alpha = \omega_0$ gerekir.`] } },
    ] },
    { title: 'Aşırı sönümlü: iki üstel terim', body: [
      r`$\alpha>\omega_0$ ise iki farklı gerçel kök vardır. İkisi de negatiftir, çünkü $\sqrt{\alpha^2-\omega_0^2}$, $\alpha$'dan küçüktür. Her kök bir çözüm verir, öyleyse toplamları da bir çözümdür.`,
      { eq: r`v(t) = A_1e^{s_1t}+A_2e^{s_2t}` },
      { h: 'İki sabiti bul' },
      { derive: [
        [r`v(0^+) = A_1+A_2`, '$t=0$ anında iki üstel terim de 1\'dir.'],
        [r`\frac{dv}{dt}(0^+) = s_1A_1+s_2A_2`, 'Önce eğimi al, ancak ondan sonra $t=0$ koy.'],
        [r`\frac{dv}{dt}(0^+) = \frac{i(0^+)}{C}`, 'Bu sayıyı devre söyler: $v$\'nin eğimi = kondansatör akımı bölü $C$. Bu akım indüktör akımıdır, o da sıçrayamaz.'],
      ], title: '$A_1$ ve $A_2$ için iki denklem' },
      { example: 'büyük direnç', text: 'Kondansatör 12 V\'a dolu ve akım yok. $t=0$ anında çevre kapatılıyor. $v(t)$ ve $i(t)$\'yi bul. Sonraki bölümlerde bu devreyi koruyor ve yalnızca $R$\'yi değiştiriyoruz.', fig2: 'W 0,4 0,0\nR1 R 0,0 4,0 2.5k i="i"\nL1 L 4,0 8,0 0.5\nC1 C 8,0 8,4 0.5u v="v\u00a0"\nW 0,4 8,4', alt: '2.5 kiloohm, 0.5 henry ve 0.5 mikrofaradlı çevre', steps: [
        ['İki karakteristik sayı.', r`\alpha = \frac{2500}{2\times0.5} = 2500\ \text{s}^{-1},\qquad \omega_0^2 = \frac{1}{0.25\times10^{-6}} = 4\times10^6`],
        [r`$\omega_0 = 2000$ rad/s, $\alpha$'dan küçük. Aşırı sönümlü. Kökler:`, r`s = -2500\pm\sqrt{6.25-4}\times10^3 \qquad = -2500\pm1500`],
        ['Öyleyse', r`s_1 = -1000\ \text{s}^{-1},\qquad s_2 = -4000\ \text{s}^{-1}`],
        ['Başlangıç değeri.', r`A_1+A_2 = 12`],
        ['Başlangıç eğimi. İndüktör akımın sıçramasına izin vermediği için $0^+$ anında akım sıfırdır.', r`-1000A_1-4000A_2 = 0\qquad \Rightarrow\;A_1 = -4A_2`],
        ['İki denklemi çöz.', r`A_2 = -4,\qquad A_1 = 16`],
        ['Gerilim.', r`v = 16\,e^{-1000t}-4\,e^{-4000t}\ \text{V}`],
        [r`Akım, $i = C\frac{dv}{dt}$'den. İki kısmın büyüklüğü aynı çıkar.`, r`i = -8\,(e^{-1000t}-e^{-4000t})\ \text{mA}`],
        ['Kontrol: $t=0$ anında $v = 12$ V ve $i = 0$ buluruz. Akım negatiftir, yani olması gerektiği gibi + levhadan çıkar.'],
      ] },
      { plot: { x: [0, 5], y: [-5, 17], xl: 't (ms)', yl: 'v (V)', alt: 'Gerilim 12 voltta yatay başlar ve söner. 16\'dan başlayan yavaş bir üstel ile eksi 4\'ten başlayan hızlı bir negatif üstelin toplamıdır.', series: [{ name: '$v$', f: t => 16 * E(-t) - 4 * E(-4 * t), c: 1 }, { name: 'yavaş kısım', f: t => 16 * E(-t), c: 2, dash: 1 }, { name: 'hızlı kısım', f: t => -4 * E(-4 * t), c: 3, dash: 1 }] }, cap: 'Hızlı kısım yaklaşık 1 ms sonra biter. O andan sonra yalnızca yavaş kısım kalır.' },
      { h: 'Yavaş ve hızlı' },
      r`Sıfıra daha yakın olan kök **yavaş** kısma aittir. Zaman sabiti $1/|s_1|$'dir, burada 1 ms. Her şeyin ne kadar süreceğini o belirler. Hızlı kısım yalnızca başlangıcı yuvarlatır: indüktör akımı sıfırda tuttuğu için $v$ yatay başlar.`,
      { derive: [
        [r`s_1s_2 = \omega_0^2`, 'Köklerin çarpımı.'],
        [r`|s_1|<\omega_0<|s_2|`, 'İki farklı pozitif sayının çarpımı $\\omega_0^2$ ise biri $\\omega_0$\'ın altında, öbürü üstündedir.'],
        [r`R\uparrow\;\Rightarrow\;|s_1|\downarrow`, r`$|s_1|+|s_2| = 2\alpha$ toplamı büyür, çarpım aynı kalır. Bu yüzden kökler birbirinden uzaklaşır ve yavaş olan daha da yavaşlar.`],
      ], title: 'Daha çok direnç onu yavaşlatır' },
      r`Çok büyük bir $R$ için yavaş kök yaklaşık $-\frac{1}{RC}$'dir: bildiğin RC devresi. Hızlı kök ise yaklaşık $-\frac RL$'dir: RL devresi.`,
      { trap: r`$A_1$ ve $A_2$'yi yalnızca başlangıç değerinden bulmaya kalkma. Tek denklem iki sayıyı belirleyemez. $0^+$ anındaki eğim her zaman gerekir.` },
      { ask: { q: r`$v = 9e^{-200t}-3e^{-600t}$ V. $t=0$ anında $\frac{dv}{dt}$ kaçtır?`, ans: 0, unit: 'V/s', why: r`$-1800+1800 = 0$. Demek ki bu devre akımsız başlamış.` } },
    ] },
    { title: 'Kritik sönümlü: katlı kök', body: [
      r`Şimdi $\alpha = \omega_0$. Kök $s = -\alpha$, iki kez. Yani elimizde tek sabitli tek bir üstel terim var, $e^{-\alpha t}$. İki başlangıç değeri için bu yetmez. İkinci bir çözüm olmalı. Onu nasıl buluruz?`,
      { h: 'Sönmeyi ayır' },
      r`$v = e^{-\alpha t}\,u(t)$ yaz. Burada $u$ yeni, bilinmeyen bir eğridir. Buna her zaman izin var: $u = v\,e^{\alpha t}$ diye tanımlaman yeter. $u$ hangi denkleme uyar? Sonucu bir sonraki bölümde yine kullanacağımız için bunu **her** $\alpha$ için yapıyoruz. Üs işareti burada eğim demektir: $u' = \frac{du}{dt}$.`,
      { derive: [
        [r`v' = e^{-\alpha t}\,(u'-\alpha u)`, 'Çarpım kuralı.'],
        [r`v'' = e^{-\alpha t}\,(u''-2\alpha u'+\alpha^2u)`, r`Bir kez daha çarpım kuralı: parantezin eğimi $u''-\alpha u'$'dür, $e^{-\alpha t}$'nin eğimi de $-\alpha(u'-\alpha u)$ verir.`],
        [r`v''+2\alpha v'+\omega_0^2v = 0`, 'Devre denklemi. Üç satırı yerine koy ve ortak $e^{-\\alpha t}$ çarpanını sadeleştir.'],
        [r`u''-2\alpha u'+\alpha^2u+2\alpha u'-2\alpha^2u+\omega_0^2u = 0`, 'Hepsi açık yazılmış.'],
        [r`u''+(\omega_0^2-\alpha^2)\,u = 0`, r`$u'$ içeren terimler birbirini götürür. **Sönme denklemden çıktı.**`],
      ], title: '$u$\'nun denklemi' },
      r`$\alpha = \omega_0$ için bu, olabilecek en basit denklemdir: $u'' = 0$. $u$'nun eğimi hiç değişmez. Öyleyse $u$ bir **doğrudur**.`,
      { key: r`**Kritik sönümlü** ($\alpha = \omega_0$)

$v(t) = (B_1+B_2t)\,e^{-\alpha t}$` },
      'O tuhaf $t$ çarpanı buradan gelir: bir doğru çarpı sönme.',
      { h: 'Bir bakış daha: birbirine yaklaşan iki kök' },
      r`Neredeyse eşit iki kök al. O zaman $\dfrac{e^{s_1t}-e^{s_2t}}{s_1-s_2}$ bir çözümdür, çünkü iki üstel terimin bir karışımıdır. Şimdi $s_2$'yi $s_1$'e kaydır. Kesir, $e^{st}$'nin $s$'ye göre eğimine, yani $t\,e^{st}$'ye dönüşür. Yeni çözüm, iki eski çözümün farkından geriye kalandır.`,
      { h: 'Sabitler' },
      { derive: [
        [r`v(0^+) = B_1`, '$t=0$ koy.'],
        [r`\frac{dv}{dt}(0^+) = B_2-\alpha B_1`, 'Çarpım kuralı, sonra $t=0$.'],
        [r`B_2 = \frac{dv}{dt}(0^+)+\alpha\,v(0^+)`, '$B_2$\'yi çek.'],
      ] },
      { example: 'tam 2 kΩ', text: 'Önceki devrenin aynısı, ama $R = 2$ kΩ. $L = 0.5$ H, $C = 0.5$ µF, $v(0) = 12$ V, başta akım yok.', steps: [
        ['Sönüm katsayısı ve doğal frekans eşit.', r`\alpha = \frac{2000}{1} = 2000\ \text{s}^{-1} = \omega_0`],
        ['Birinci sabit.', r`B_1 = 12\ \text{V}`],
        ['İkinci sabit. Başlangıç eğimi sıfırdır.', r`B_2 = 0+2000\times12 = 24\,000\ \text{V/s}`],
        ['Birlikte.', r`v = (12+24\,000\,t)\,e^{-2000t}\ \text{V}`],
        [r`1 ms'de: $(12+24)e^{-2}$.`, r`v(1\ \text{ms}) = 4.87\ \text{V}`],
      ] },
      { plot: { x: [0, 5], y: [0, 13], xl: 't (ms)', yl: 'v (V)', alt: '12 volttan başlayan kritik sönümlü eğri, aşırı sönümlü olanla karşılaştırılmış. Kritik sönümlü eğri sıfıra daha erken ulaşır.', series: [{ name: '$R = 2$ kΩ, kritik', f: t => (12 + 24 * t) * E(-2 * t), c: 2 }, { name: '$R = 2.5$ kΩ, aşırı sönümlü', f: t => 16 * E(-t) - 4 * E(-4 * t), c: 1 }] } },
      r`Verilen $L$ ve $C$ için sıfıra **çınlamadan en hızlı** kritik durum döner. Daha çok dirençte yavaş kök $|s_1|$, $\omega_0$'dan küçüktür, bu yüzden kuyruk uzar. Daha az dirençte gerilim sıfırın öbür tarafına geçerek salınır.`,
      { trap: r`$t$ çarpanı $v$'yi sınırsız büyütmez. $e^{-\alpha t}$, her doğrunun büyümesinden daha hızlı azalır. $t = 10/\alpha$ anında $\alpha t\,e^{-\alpha t}$ çarpımı 0.0005'e inmiştir bile.` },
      { ask: { q: r`Kritik sönümlü, $\alpha = 100$ s⁻¹, $v(0^+) = 5$ V ve $\frac{dv}{dt}(0^+) = -200$ V/s. $B_2$ kaçtır?`, ans: 300, unit: 'V/s', why: r`$B_2 = -200+100\times5 = 300$ V/s.` } },
    ] },
    { title: 'Az sönümlü: sönüp giden bir kosinüs', body: [
      r`Şimdi $\alpha<\omega_0$. Kökün içindeki sayı negatiftir, yani gerçel kök yoktur. Devam etmek için karmaşık sayılara ihtiyacın yok. $u$'nun denklemine yeniden bak:`,
      { eq: r`u''+(\omega_0^2-\alpha^2)\,u = 0,\qquad v = e^{-\alpha t}u` },
      r`Bu kez $\omega_0^2-\alpha^2$ **pozitiftir**. Yani bu, dersin başındaki LC devresinin denkleminin ta kendisidir, yalnızca frekansı farklıdır.`,
      { derive: [
        [r`\omega_d = \sqrt{\omega_0^2-\alpha^2}`, r`Yeni frekansa ad ver: rad/s cinsinden **sönümlü frekans**.`],
        [r`u''+\omega_d^2\,u = 0`, 'LC denklemi.'],
        [r`u = B_1\cos\omega_dt+B_2\sin\omega_dt`, 'Bunu 1. bölümde çözdük.'],
        [r`v = e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)`, 'Sönmeyi geri koy.'],
      ], title: 'Yine aynı denklem' },
      { key: r`**Az sönümlü** ($\alpha<\omega_0$)

$v(t) = e^{-\alpha t}\left(B_1\cos\omega_dt+B_2\sin\omega_dt\right)$, burada $\omega_d = \sqrt{\omega_0^2-\alpha^2}$` },
      r`Direnç iki şey yapar. $e^{-\alpha t}$ yoluyla salınımları söndürür. Bir de onları biraz yavaşlatır, çünkü $\omega_d$, $\omega_0$'dan küçüktür.`,
      { h: 'Sabitler' },
      { derive: [
        [r`v(0^+) = B_1`, 'Kosinüs 1, sinüs 0.'],
        [r`\frac{dv}{dt}(0^+) = -\alpha B_1+\omega_dB_2`, 'Çarpım kuralı. $t=0$ anında parantezin eğimi $\\omega_dB_2$\'dir.'],
        [r`B_2 = \frac{\frac{dv}{dt}(0^+)+\alpha\,v(0^+)}{\omega_d}`, '$B_2$\'yi çek.'],
      ] },
      { example: 'yalnızca 1.2 kΩ', text: '$R = 1.2$ kΩ ile aynı devre. $L = 0.5$ H, $C = 0.5$ µF, $v(0) = 12$ V, başta akım yok.', steps: [
        ['Sönüm katsayısı.', r`\alpha = \frac{1200}{1} = 1200\ \text{s}^{-1}<\omega_0 = 2000`],
        ['Sönümlü frekans.', r`\omega_d = \sqrt{2000^2-1200^2} = 1600\ \text{rad/s}`],
        ['Sabitler.', r`B_1 = 12,\qquad B_2 = \frac{0+1200\times12}{1600} = 9`],
        ['Gerilim.', r`v = e^{-1200t}(12\cos1600t+9\sin1600t)\ \text{V}`],
        [r`Tek kosinüs olarak: $M = \sqrt{12^2+9^2} = 15$ ve $\tan\varphi = \frac9{12}$.`, r`v = 15\,e^{-1200t}\cos(1600t-36.9^\circ)\ \text{V}`],
        ['İlk sıfır: açısı 90° olunca kosinüs sıfırdır, öyleyse $1600t = 126.9^\\circ = 2.214$ rad.', r`t = 1.38\ \text{ms}`],
      ] },
      { explore: { title: 'Direnci değiştir', live: false, text: '$L = 0.5$ H, $C = 0.5$ µF, $v(0) = 12$ V. Eğri formüllerden değil, adım adım hesaplayan bir devre çözücüden geliyor.', alt: 'R, 0.5 henry ve 0.5 mikrofaraddan oluşan seri çevre', params: [{ k: 'R', label: 'Direnç', min: 0, max: 6000, step: 100, val: 600, unit: 'Ω' }],
        circuit: p => `W 0,4 0,0
R1 R 0,0 4,0 ${p.R || '0.001'} show="${BCC.eng(p.R, 'Ω')}"
L1 L 4,0 8,0 0.5
C1 C 8,0 8,4 0.5u v="v "
W 0,4 8,4`,
        read: p => { const a = p.R, d = a * a - 4e6; return [[r`$\alpha$`, a + ' s⁻¹'], [r`$\omega_0$`, '2000 rad/s'], d > 0 ? ['Kökler', `${Math.round(-a + Math.sqrt(d))} ve ${Math.round(-a - Math.sqrt(d))} s⁻¹`.replace(/-/g, '−')] : d === 0 ? ['Kök', '−2000 s⁻¹, iki kez'] : [r`$\omega_d$`, Math.round(Math.sqrt(-d)) + ' rad/s'], ['Durum', d > 0 ? 'aşırı sönümlü' : d === 0 ? 'kritik sönümlü' : a ? 'az sönümlü' : 'sönüm yok']]; },
        plot: p => { const q = run(loop(p.R || 1e-3, .5, 5e-7, 12), .01, 800), a = p.R / 1e3, M = a < 2 ? 12 * 2 / Math.sqrt(4 - a * a) : 0, se = [{ name: '$v$', pts: pts(q.t, q.v), c: 1 }]; if (a && a < 1.7) se.push({ name: 'zarf', f: t => M * E(-a * t), c: 2, dash: 1 }, { f: t => -M * E(-a * t), c: 2, dash: 1 }); return { x: [0, 10], y: [-14, 14], xl: 't (ms)', yl: 'v (V)', alt: 'Seçilen direnç için kondansatör geriliminin zamana göre grafiği', series: se }; },
        note: p => p.R > 2000 ? 'Aşırı sönümlü. R\'yi daha da artırırsan kuyruk uzar.' : p.R === 2000 ? 'Tam kritik. Salınmadan sıfıra en hızlı dönüş budur.' : p.R ? 'Az sönümlü. Kesikli eğriler zarftır: $\\pm M\\,e^{-\\alpha t}$.' : 'Direnç olmayınca sonsuza dek salınır.' } },
      { iso: 'ringing', ratio: '3/2', alt: 'Bobini, kondansatörü ve sönüm düğmesi olan, osiloskop ekranına bağlı bir kutu. Düğmeyi çevir ve eğriyi izle.', cap: 'Sönüm düğmesini çevir ve eğrinin uzun çınlamadan ağır bir inişe geçişini izle. Aradaki, salınımın tam bittiği yeri bul.' },
      { trap: r`Kosinüste $t$'nin önündeki sayı $\omega_0$ değil, $\omega_d$'dir. Hafif sönümde neredeyse aynıdırlar. Burada 1600 ve 2000'dirler, yanlışını kullanırsan hesapladığın her süre bozulur.` },
      { ask: { q: r`$\omega_0 = 500$ rad/s ve $\alpha = 300$ s⁻¹. $\omega_d$ kaçtır?`, ans: 400, unit: 'rad/s', why: r`$\sqrt{500^2-300^2} = 400$.` } },
    ] },
    { title: 'Bütün bir soru, anahtardan yanıta', body: [
      'Gerçek bir soruda bir anahtar hareket eder ve iki başlangıç değerini kendin bulman gerekir. Yol hep aynıdır.',
      { key: r`**Yöntem, kaynaksız ikinci dereceden devre**

1. **Önce** ($t=0^-$): C açık devre, L tel. $v_C(0^-)$ ve $i_L(0^-)$'yi bul. İkisi de anahtarlama anını değişmeden geçer.
2. **Sonra**: yeni devreyi çiz. $\alpha$ ve $\omega_0$'ı bul, karşılaştır, biçimi seç.
3. **Başlangıç**: $v(0^+) = v_C(0^-)$ ve $\frac{dv}{dt}(0^+) = \frac{i_C(0^+)}{C}$. $i_C(0^+)$'yı, bilinen $i_L$ ile KAY'dan bul.
4. **Sabitler** bu iki sayıdan çıkar.` },
      { table: [['Durum', 'Biçim', 'Sabitler'], ['aşırı', r`$A_1e^{s_1t}+A_2e^{s_2t}$`, r`$A_1+A_2 = v_0$, $\;s_1A_1+s_2A_2 = v_0'$`], ['kritik', r`$(B_1+B_2t)\,e^{-\alpha t}$`, r`$B_1 = v_0$, $\;B_2 = v_0'+\alpha v_0$`], ['az', r`$e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)$`, r`$B_1 = v_0$, $\;B_2 = (v_0'+\alpha v_0)/\omega_d$`]] },
      r`Burada $v_0$, $v(0^+)$'nın, $v_0'$ ise $\frac{dv}{dt}(0^+)$'nın kısaltmasıdır.`,
      { example: 'enerji depolayan iki eleman da dolu', text: 'Anahtar uzun süredir kapalı ve $t=0$ anında açılıyor. $v(t)$\'yi bul.', fig2: 'V1 V 0,0 0,6 20 flip name=""\nR1 R 0,0 4,0 800\nS1 SW 4,0 7,0 state=closed name="S" show="t = 0"\nC1 C 7,0 7,6 0.5u v="v\u00a0"\nW 7,0 12,0\nL1 L 12,0 12,3 0.5 i="i_L"\nR2 R 12,3 12,6 1.2k\nW 0,6 12,6', alt: '20 volt, 800 ohm ve kapalı bir anahtar üzerinden bir düğüm. Oradan alt tele 0.5 mikrofarad ve yine alt tele 1.2 kiloohm ile seri 0.5 henry', steps: [
        ['**Önce.** Kondansatör açık devre, indüktör teldir. İki dirençten de tek bir akım geçer.', r`i_L(0) = \frac{20}{2000} = 10\ \text{mA},\qquad v(0) = 10\times1.2 = 12\ \text{V}`, 'V1 V 0,0 0,4 20 flip name=""\nR1 R 0,0 5,0 800\nCo OPEN 5,0 5,4 v="v"\nW 5,0 9,0\nR2 R 9,0 9,4 1.2k i="i_L"\nW 0,4 9,4', 'Anahtarlamadan önce: kondansatör açık devre, indüktörün yerinde tel'],
        ['**Sonra.** Kaynağın bağlantısı kesilir. C, L ve $R_2$ tek çevre oluşturur. Bu, seri bir devredir.', r`\alpha = \frac{1200}{2\times0.5} = 1200\ \text{s}^{-1},\qquad \omega_0 = 2000\ \text{rad/s}`, 'C1 C 0,0 0,4 0.5u flip v="\u00a0v"\nL1 L 0,0 6,0 0.5 i="i_L" iat=b\nR2 R 6,0 6,4 1.2k\nW 0,4 6,4', 'Anahtarlamadan sonra: kondansatör, indüktör ve 1.2 kiloohm tek çevrede, i_L artı levhadan çıkıyor'],
        ['Az sönümlü, sönümlü frekans öncekiyle aynı.', r`\omega_d = 1600\ \text{rad/s}`],
        ['**Başlangıç.** $i_L$ hâlâ akıyor, 10 mA. + levhadan çıktığı için kondansatör akımı $-10$ mA\'dir.', r`\frac{dv}{dt}(0^+) = \frac{-0.01}{0.5\times10^{-6}} = -20\,000\ \text{V/s}`],
        ['**Sabitler.**', r`B_1 = 12,\qquad B_2 = \frac{-20\,000+1200\times12}{1600} = -3.5`],
        ['Sonuç.', r`v = e^{-1200t}(12\cos1600t-3.5\sin1600t)\ \text{V}`],
        [r`Tek kosinüs olarak: $M = \sqrt{12^2+3.5^2} = 12.5$. $B_2$ negatiftir, öyleyse açı da negatiftir.`, r`v = 12.5\,e^{-1200t}\cos(1600t+16.3^\circ)\ \text{V}`],
        ['Başlangıcı kontrol et: $12.5\\cos16.3^\\circ = 12.0$ V.'],
      ] },
      r`Önceki bölümdeki örnekle karşılaştır. Aynı çevre, aynı başlangıç gerilimi, yine de başka bir eğri, çünkü indüktörden zaten akım geçiyordu. $\alpha$ ve $\omega_d$ **devreye** aittir. Sabitler **başlangıca** aittir.`,
      { trap: r`En sık yapılan hata $\frac{dv}{dt}(0^+)$'nın işaretidir. Şunu sor: indüktör akımı + levhaya giriyor mu, ondan çıkıyor mu? Çıkıyorsa $v$ düşer, yani eğim negatiftir.` },
      { trap: r`Devre önceden durgun diye $\frac{dv}{dt}(0^+)$ sıfır olmaz. $0^-$ anında kondansatör akımı sıfırdı. $0^+$ anında herhangi bir değer alabilir, çünkü kondansatörlerdeki akım sıçrayabilir.` },
      { ask: { q: 'C = 2 µF, gerilimi 10 V. $0^+$ anında + levhasından 6 mA\'lik bir indüktör akımı çıkıyor ve başka bir şey bağlı değil. $0^+$ anında dv/dt kaçtır?', ans: -3, unit: 'V/ms', why: r`$-6\,\text{mA}/2\,\mu\text{F} = -3000$ V/s $= -3$ V/ms.` } },
    ] },
    { title: 'Paralel RLC devresi', body: [
      'Şimdi üç eleman da aynı iki düğümü paylaşıyor. Tek bir ortak gerilimleri, $v$, ve üç farklı akımları var.',
      { fig: 'R1 R 0,0 0,4 R name="" flip i="i_R"\nW 0,0 10,0\nL1 L 5,0 5,4 L name="" i="i_L"\nC1 C 10,0 10,4 C name="" v="v\u00a0" i="i_C"\nW 0,4 10,4', alt: 'İki tel arasında yan yana R, L ve C, ortak v gerilimi ve aşağı yönlü i_R, i_L ve i_C akımları' },
      { derive: [
        [r`i_R+i_L+i_C = 0`, 'Üst telde KAY. Kaynak yok.'],
        [r`\frac vR+i_L+C\,\frac{dv}{dt} = 0`, 'Ohm yasası ve kondansatör yasası.'],
        [r`\frac1R\,\frac{dv}{dt}+\frac{di_L}{dt}+C\,\frac{d^2v}{dt^2} = 0`, '$i_L$\'den kurtulmak için bütün denklemin eğimini al.'],
        [r`\frac{di_L}{dt} = \frac vL`, 'İndüktör yasası.'],
        [r`\frac{d^2v}{dt^2}+\frac{1}{RC}\,\frac{dv}{dt}+\frac{1}{LC}\,v = 0`, 'Yerine koy ve $C$\'ye böl.'],
      ], title: 'KAY\'dan standart biçime' },
      { key: r`**Paralel RLC**

$\alpha = \dfrac{1}{2RC}$, $\quad\omega_0 = \dfrac{1}{\sqrt{LC}}$. Denklem aynı standart biçimdedir. Bu yüzden üç durum ve sabitlerin bütün formülleri aynen geçerlidir.` },
      { h: 'Ayna görüntüsü' },
      'Bunu hiç hesap yapmadan da yazabilirdin. Sol sütundaki sözcükleri sağ sütundakilerle değiştir: seri devre için doğru olan her cümle, paralel devre için doğru bir cümleye dönüşür. Buna **ikilik** denir.',
      { table: [['Seri devre', 'Paralel devre'], ['tek akım $i$', 'tek gerilim $v$'], ['KGY', 'KAY'], ['$L$', '$C$'], ['$C$', '$L$'], ['$R$', '$1/R$'], [r`$\alpha = \dfrac{R}{2L}$`, r`$\alpha = \dfrac{1/R}{2C} = \dfrac{1}{2RC}$`]] },
      { h: 'Hangi R söndürür?' },
      r`Seri devrede **büyük** $R$ güçlü söndürür. Paralel devrede **küçük** $R$ güçlü söndürür, çünkü büyük akım çeker. İki uç durum hatırlamana yardım eder. $R=0$ olan seri devre de $R=\infty$ olan paralel devre de yalın LC devresidir.`,
      { h: 'Başlangıç' },
      { eq: r`\frac{dv}{dt}(0^+) = \frac{i_C(0^+)}{C} = -\frac{1}{C}\left(\frac{v(0^+)}{R}+i_L(0^+)\right)` },
      'Kondansatör öbür iki akımı da karşılamak zorundadır. Seri devreden farkına dikkat et: $i_L(0)=0$ olsa bile eğim sıfır değildir, çünkü direnç hemen akım çeker.',
      { example: 'paralel, az sönümlü', text: 'Kondansatör 10 V\'a dolu. Anahtar $t=0$ anında kapanıyor. $v(t)$\'yi ve $v=0$ olan ilk anı bul.', fig2: 'C1 C 0,0 0,4 0.25u flip v="\u00a0v"\nS1 SW 0,0 4,0 state=open name="S" show="t = 0"\nR1 R 4,0 4,4 500\nW 4,0 9,0\nL1 L 9,0 9,4 0.16 i="i_L"\nW 0,4 9,4', alt: '0.25 mikrofarad, kapanan bir anahtar, sonra paralel 500 ohm ve 0.16 henry', steps: [
        ['Sönüm katsayısı ve doğal frekans.', r`\alpha = \frac{1}{2\times500\times0.25\times10^{-6}} = 4000\ \text{s}^{-1},\qquad \omega_0 = \frac{1}{\sqrt{4\times10^{-8}}} = 5000`],
        ['Az sönümlü.', r`\omega_d = \sqrt{5000^2-4000^2} = 3000\ \text{rad/s}`],
        ['Başlangıç. $i_L = 0$, ama direnç kondansatörden $10/500 = 20$ mA çeker.', r`\frac{dv}{dt}(0^+) = -\frac{0.02}{0.25\times10^{-6}} \qquad = -80\,000\ \text{V/s}`],
        ['Sabitler.', r`B_1 = 10,\qquad B_2 = \frac{-80\,000+40\,000}{3000} = -13.33`],
        ['Sonuç.', r`v = e^{-4000t}(10\cos3000t-13.33\sin3000t)\ \text{V}`],
        ['$\\tan3000t = 10/13.33 = 0.75$ olunca sıfırdır, öyleyse $3000t = 0.6435$.', r`t = 0.2145\ \text{ms}`],
      ] },
      { trap: r`Paralel devrede $\alpha = R/2L$ kullanma. $R = 500$ Ω ve $L = 0.16$ H için 4000 yerine 1563 verirdi. Önce karar ver: aynı akım mı (seri), aynı gerilim mi (paralel)?` },
      { ask: { q: 'Bir paralel RLC devresi aşırı sönümlü. Onu nasıl çınlatırsın?', options: ['R\'yi büyüt', 'R\'yi küçült', 'R fark etmez'], answer: 0, why: r`$R$ büyüyünce $\alpha = 1/2RC$ küçülür.`, wrong: ['', 'Bu, seri devre için doğrudur. Burada küçük R daha çok akım çeker ve daha çok söndürür.', r`$\alpha$, $R$'yi içerir.`] } },
    ] },
    { title: 'Kritik direnç ve eğriyi okumak', body: [
      { h: 'Kritik direnç' },
      { derive: [
        [r`\frac{R}{2L} = \frac{1}{\sqrt{LC}}\;\Rightarrow\; R_{cr} = 2\sqrt{\frac LC}`, r`**Seri.** $\alpha = \omega_0$ yaz ve $R$'yi çek. $R<R_{cr}$ için çınlar.`],
        [r`\frac{1}{2RC} = \frac{1}{\sqrt{LC}}\;\Rightarrow\; R_{cr} = \frac12\sqrt{\frac LC}`, r`**Paralel.** $R>R_{cr}$ için çınlar.`],
      ] },
      r`İşte yine $\sqrt{L/C}$. Aynı $L$ ve $C$ için serideki kritik direnç paraleldekinin dört katıdır.`,
      { h: 'Osiloskop sana ne söyler' },
      'Ekranda çınlayan bir gerilim görüyorsun. Ondan hangi sayıları çıkarabilirsin?',
      { plot: { x: [0, 3], y: [-10, 12], xl: 't (ms)', yl: 'v (V)', alt: 'Çınlayan gerilim, tepeleri 0\'da 10 volt, 0.5 milisaniyede 6 volt ve 1 milisaniyede 3.6 volt', series: [{ name: '$v$', f: t => 10 * E(-1.0217 * t) * (Math.cos(4 * PI * t) + 1.0217 / (4 * PI) * Math.sin(4 * PI * t)), c: 1 }, { name: 'zarf', f: t => 10.033 * E(-1.0217 * t), c: 2, dash: 1 }], marks: [{ x: 0, y: 10, label: '10 V' }, { x: .5, y: 6, label: '6 V', side: 't' }, { x: 1, y: 3.6, label: '3.6 V', side: 't' }] }, cap: 'Komşu tepelerin arası 0.5 ms.' },
      { derive: [
        [r`T_d = \frac{2\pi}{\omega_d}`, 'İki komşu tepe arasındaki süre. $\\omega_d$\'yi verir.'],
        [r`v(t+T_d) = e^{-\alpha(t+T_d)}\,(\dots) \qquad = e^{-\alpha T_d}\,v(t)`, 'Bir periyot sonra kosinüs ve sinüs öncekiyle aynıdır. Yalnızca sönme ilerlemiştir. Bu, **her** $t$ için geçerlidir.'],
        [r`\frac{\text{sonraki tepe}}{\text{bu tepe}} = e^{-\alpha T_d}`, 'Demek ki bütün tepeler birinden öbürüne aynı çarpanla küçülür. Bu, **çevrim başına sönmedir**.'],
        [r`\alpha = \frac{1}{T_d}\,\ln\frac{V_1}{V_2}`, 'Logaritma al.'],
        [r`\omega_0 = \sqrt{\omega_d^2+\alpha^2}`, r`$\omega_d^2 = \omega_0^2-\alpha^2$'den.`],
      ], title: 'Eğriden devreye' },
      { example: 'kutuda ne var?', text: 'Yukarıdaki eğri, $C = 0.1$ µF olan bir seri RLC devresinden geliyor. $L$ ve $R$\'yi bul.', steps: [
        ['Periyot 0.5 ms.', r`\omega_d = \frac{2\pi}{0.5\ \text{ms}} = 12\,566\ \text{rad/s}`],
        ['Komşuların oranı: $6/10$, sonra yine $3.6/6$. Güzel, oran sabit.', r`\alpha = \frac{\ln(10/6)}{0.5\ \text{ms}} = 1022\ \text{s}^{-1}`],
        ['Sönümsüz frekans.', r`\omega_0 = \sqrt{12\,566^2+1022^2} = 12\,608\ \text{rad/s}`],
        ['İndüktör.', r`L = \frac{1}{\omega_0^2C} \qquad = \frac{1}{1.590\times10^8\times10^{-7}} = 62.9\ \text{mH}`],
        ['Direnç.', r`R = 2\alpha L = 2\times1022\times0.0629 = 129\ \Omega`],
      ] },
      r`$n$ periyot üzerinden ölçüyorsan $\alpha = \frac{1}{nT_d}\ln\frac{V_1}{V_{n+1}}$ kullan. Bu daha doğru sonuç verir. Depolanan enerji $v^2$ ile orantılıdır, bu yüzden tepelerde çevrim başına $e^{-2\alpha T_d}$ çarpanıyla düşer: burada $0.6^2 = 0.36$. Yani her çevrimde %64 kaybolur.`,
      { explore: { title: 'Kendi eğrini oluştur', live: false, text: '$C = 0.1$ µF ve $v(0) = 10$ V olan seri devre. Çevrim başına yarıya inen bir sönme elde etmeye çalış.', params: [{ k: 'R', label: 'Direnç', min: 10, max: 1000, step: 10, val: 100, unit: 'Ω' }, { k: 'L', label: 'İndüktans', min: 10, max: 200, step: 5, val: 60, unit: 'mH' }],
        read: p => { const L = p.L * 1e-3, a = p.R / 2 / L, w2 = 1 / (L * 1e-7) - a * a, w = Math.sqrt(Math.max(w2, 0)); return w2 > 0 ? [['Periyot', 2 * PI / w, 's'], [r`$\alpha$`, Math.round(a) + ' s⁻¹'], ['Komşuların oranı', E(-a * 2 * PI / w).toFixed(3)], [r`$R_{cr}$`, 2 * Math.sqrt(L / 1e-7), 'Ω']] : [['Durum', 'çınlamaz'], [r`$\alpha$`, Math.round(a) + ' s⁻¹'], [r`$R_{cr}$`, 2 * Math.sqrt(L / 1e-7), 'Ω']]; },
        plot: p => { const q = run(loop(p.R, p.L * 1e-3, 1e-7, 10), .003, 1200); return { x: [0, 3], y: [-11, 11], xl: 't (ms)', yl: 'v (V)', alt: 'Kondansatör geriliminin çınlaması', series: [{ pts: pts(q.t, q.v), c: 1 }] }; },
        note: () => 'Komşuların oranı üç değere de bağlıdır. Görünen salınım sayısı, kabaca $e^{-\\alpha t}$ küçülene kadar sığan çevrim sayısıdır.' } },
      { trap: 'Bir tepeden **sonraki tepeye** ölç. Bir tepeden sonraki çukura yalnızca yarım periyot vardır.' },
      { trap: r`Bu yolla bulunan $R$, çevrenin toplam direncidir. Bobinin teli de buna dahildir.` },
      { ask: { q: 'Çınlayan bir gerilimin komşu tepeleri 8 V ve 2 V, araları 1 ms. α kaçtır?', ans: 1386, unit: 's⁻¹', why: r`$\ln4/1\,\text{ms} = 1386$ s⁻¹.` } },
    ] },
  ],
  recall: [
    ['İkinci türev sana ne söyler?', 'Eğimin nasıl değiştiğini. Pozitif: eğri yukarı bükülür. Negatif: aşağı bükülür. Sıfır: doğru.'],
    ['Kayıpsız LC devresinin denklemi', r`$\frac{d^2v}{dt^2} = -\frac{1}{LC}v$`],
    ['$V_0$ ile ve akımsız başlayınca çözümü', r`$v = V_0\cos\omega_0t$, burada $\omega_0 = \frac{1}{\sqrt{LC}}$`],
    ['$V_0$\'dan başlayan bir LC devresinde en büyük akım', r`$I_m = V_0\sqrt{C/L}$, $\frac12CV_0^2 = \frac12LI_m^2$'den.`],
    ['Kaynaksız ikinci dereceden devrenin standart biçimi', r`$v''+2\alpha v'+\omega_0^2v = 0$`],
    ['Seri RLC devresinde α ve ω₀', r`$\alpha = \frac{R}{2L}$, $\omega_0 = \frac{1}{\sqrt{LC}}$`],
    ['Paralel RLC devresinde α ve ω₀', r`$\alpha = \frac{1}{2RC}$, $\omega_0 = \frac{1}{\sqrt{LC}}$`],
    ['Karakteristik denklem ve kökleri', r`$s^2+2\alpha s+\omega_0^2 = 0$, $\;s = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}$`],
    ['Aşırı sönümlü: koşul ve biçim', r`$\alpha>\omega_0$: $\;A_1e^{s_1t}+A_2e^{s_2t}$`],
    ['Kritik sönümlü: koşul ve biçim', r`$\alpha=\omega_0$: $\;(B_1+B_2t)e^{-\alpha t}$`],
    ['Az sönümlü: koşul ve biçim', r`$\alpha<\omega_0$: $\;e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)$, $\;\omega_d = \sqrt{\omega_0^2-\alpha^2}$`],
    ['Kritik durumdaki $t$ çarpanı nereden gelir?', r`$v = e^{-\alpha t}u$ yaz. O zaman $u'' = 0$, yani $u$ bir doğrudur.`],
    ['Hangi iki başlangıç sayısı gerekir ve nereden gelirler?', r`$v(0^+) = v_C(0^-)$ ve $\frac{dv}{dt}(0^+) = i_C(0^+)/C$. $i_C$, KAY'dan ve değişmeyen $i_L$'den bulunur.`],
    ['Kritik direnç', r`Seri $2\sqrt{L/C}$, paralel $\frac12\sqrt{L/C}$.`],
    ['Çınlayan bir eğriden α nasıl okunur?', r`İki komşu tepeden $\alpha = \frac{1}{T_d}\ln\frac{V_1}{V_2}$.`],
    ['R artınca sönüm artar mı, azalır mı?', 'Seri: artar. Paralel: azalır.'],
  ],
  formulas: [
    ['Sönümsüz doğal frekans', r`\omega_0 = \frac{1}{\sqrt{LC}}`, 'Seri ve paralel.'],
    ['Seri devrede sönüm', r`\alpha = \frac{R}{2L}`, 'R, L ve C\'den tek akım geçer.'],
    ['Paralel devrede sönüm', r`\alpha = \frac{1}{2RC}`, 'R, L ve C\'nin uçlarında tek gerilim var.'],
    ['Karakteristik kökler', r`s_{1,2} = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}`, 'Toplam −2α, çarpım ω₀².'],
    ['Aşırı sönümlü', r`v = A_1e^{s_1t}+A_2e^{s_2t}`, 'α > ω₀.'],
    ['Kritik sönümlü', r`v = (B_1+B_2t)\,e^{-\alpha t}`, r`α = ω₀. $B_1 = v_0$, $B_2 = v_0'+\alpha v_0$.`],
    ['Az sönümlü', r`v = e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)`, r`α < ω₀. $B_1 = v_0$, $B_2 = (v_0'+\alpha v_0)/\omega_d$.`],
    ['Sönümlü frekans', r`\omega_d = \sqrt{\omega_0^2-\alpha^2}`, 'Yalnızca az sönümlü durumda.'],
    ['Başlangıç eğimi', r`\frac{dv}{dt}(0^+) = \frac{i_C(0^+)}{C}`, '+ levhaya giren kondansatör akımı.'],
    ['Kritik direnç', r`R_{cr} = 2\sqrt{\tfrac LC}\ \text{(seri)},\; \tfrac12\sqrt{\tfrac LC}\ \text{(paralel)}`, 'Seride bunun altında, paralelde üstünde çınlar.'],
    ['Çevrim başına sönme', r`\frac{V_2}{V_1} = e^{-\alpha T_d},\; T_d = \frac{2\pi}{\omega_d}`, 'Komşu tepeler.'],
    ['Enerji değiş tokuşu, kayıpsız', r`\tfrac12CV_m^2 = \tfrac12LI_m^2`, 'Yalnızca R = 0 için.'],
  ],
  problems: [
    { level: 1, title: 'Yalın bir LC devresi', text: '2 µF\'lık bir kondansatör 10 V\'a dolduruluyor. $t=0$ anında 5 mH\'lik ideal bir indüktöre bağlanıyor.',
      fig: 'C1 C 0,0 0,4 2u flip v="\u00a0v"\nS1 SW 0,0 4,0 state=open name="S" show="t = 0"\nL1 L 4,0 4,4 5m\nW 0,4 4,4', alt: '2 mikrofaradlık kondansatör, anahtar ve 5 milihenrylik indüktör tek çevrede',
      ask: [{ q: '$\\omega_0$ kaçtır?', ans: 10000, unit: 'rad/s' }, { q: 'En büyük akım kaçtır?', ans: 200, unit: 'mA' }, { q: 'Kondansatör ilk kez ne kadar süre sonra boşalır?', ans: 157.1, unit: 'µs' }],
      hints: ['En büyük akım için enerjileri karşılaştır.', 'Doludan boşa geçiş çeyrek periyottur.'],
      steps: [['Doğal frekans.', r`\omega_0 = \frac{1}{\sqrt{5\times10^{-3}\times2\times10^{-6}}} \qquad = \frac{1}{10^{-4}} = 10^4\ \text{rad/s}`], ['Bütün enerji indüktöre geçer.', r`\tfrac12CV_0^2 = \tfrac12LI_m^2\;\Rightarrow\;I_m \qquad = 10\sqrt{\frac{2\times10^{-6}}{5\times10^{-3}}} = 0.2\ \text{A}`], [r`$\cos\omega_0t = 0$ ilk kez $\omega_0t = \pi/2$'de olur.`, r`t = \frac{\pi/2}{10^4} = 157\ \mu\text{s}`]],
      check_note: r`$I_m = \omega_0CV_0 = 10^4\times2\times10^{-6}\times10 = 0.2$ A.`,
      check: () => { const q = run(loop(1e-6, 5e-3, 2e-6, 10), 9e-4, 9000), z = cross(q.t, q.v, 0, 1), z3 = cross(q.t, q.v, 0, 3); return [2 * PI / (z3 - z), Math.max(...q.i.map(Math.abs)) * 1e3, z * 1e6]; } },
    { level: 1, title: 'Sönümün adını koy', text: 'Kaynaksız bir seri devrede $R = 300$ Ω, $L = 50$ mH ve $C = 2$ µF.',
      ask: [{ q: r`$\alpha$ kaçtır?`, ans: 3000, unit: 's⁻¹' }, { q: r`$\omega_0$ kaçtır?`, ans: 3162, unit: 'rad/s' }, { q: 'Hangi durumdur?', options: ['Aşırı sönümlü', 'Kritik sönümlü', 'Az sönümlü'], answer: 2, why: r`$\alpha<\omega_0$, ama kıl payı.` }, { q: '$R$\'nin hangi değeri onu kritik sönümlü yapardı?', ans: 316.2, unit: 'Ω' }],
      hints: [r`Seri devre için $\alpha = R/2L$ ve $\omega_0 = 1/\sqrt{LC}$.`],
      steps: [['Sönüm katsayısı.', r`\alpha = \frac{300}{2\times0.05} = 3000\ \text{s}^{-1}`], ['Doğal frekans.', r`\omega_0 = \frac{1}{\sqrt{0.05\times2\times10^{-6}}} \qquad = \frac{1}{\sqrt{10^{-7}}} = 3162\ \text{rad/s}`], [r`$\alpha$, $\omega_0$'dan biraz küçüktür. Devre az sönümlüdür, ama çınlama çok zayıftır.`], ['Kritik direnç.', r`R_{cr} = 2\sqrt{\frac{0.05}{2\times10^{-6}}} \qquad = 2\times158.1 = 316\ \Omega`]],
      check: () => { const g = R => { const q = run(loop(R, .05, 2e-6, 10), 1e-3, 1000); return fit(q.t, q.v, 150, 500); }, [a, w2] = g(300); return [a, Math.sqrt(w2), a * a > w2 ? 0 : 2, bis(200, 400, R => { const [x, y] = g(R); return x * x < y; })]; } },
    { level: 1, title: 'İki kök', text: r`Bir gerilim, $t$ saniye cinsinden $\frac{d^2v}{dt^2}+5000\,\frac{dv}{dt}+4\times10^6\,v = 0$ denklemine uyuyor. Başta $v(0) = 6$ V ve $\frac{dv}{dt}(0) = 0$.`,
      ask: [{ q: 'İki kökten yavaş olanı $s_1$\'dir. Kaçtır?', ans: -1000, unit: 's⁻¹' }, { q: 'Yavaş üstel terimin önündeki sabit kaçtır?', ans: 8, unit: 'V' }, { q: '1 ms\'de $v$ kaçtır?', ans: 2.906, unit: 'V' }],
      hints: ['Karakteristik denklemi yaz. Toplamı −5000, çarpımı 4 000 000 olan iki sayı.', r`$A_1+A_2 = 6$ ve $s_1A_1+s_2A_2 = 0$.`],
      steps: [['Karakteristik denklem.', r`s^2+5000s+4\times10^6 = 0`], ['Çarpanlara ayrılır.', r`(s+1000)(s+4000) = 0`], ['Sıfıra daha yakın olan kök yavaş olandır.', r`s_1 = -1000,\qquad s_2 = -4000\ \text{s}^{-1}`], ['Başlangıç değeri ve başlangıç eğimi.', r`A_1+A_2 = 6,\qquad A_1+4A_2 = 0`], ['Denklemleri birbirinden çıkar.', r`A_2 = -2,\qquad A_1 = 8`], ['1 ms\'de.', r`v = 8\,e^{-1}-2\,e^{-4} \qquad = 2.943-0.037 = 2.906\ \text{V}`]],
      check: () => { const q = run(loop(5000, 1, .25e-6, 6), 8e-3, 8000), v = q.v, s1 = Math.log(v[7000] / v[6000]) / 1e-3; return [s1, v[7000] * E(-s1 * 7e-3), v[1000]]; } },
    { level: 2, title: 'Hiç yön değiştirmeyen akım', text: 'Anahtar uzun süredir kapalı ve $t=0$ anında açılıyor.',
      fig: 'V1 V 0,0 0,6 24 flip name=""\nR1 R 0,0 4,0 1k\nS1 SW 4,0 7,0 state=closed at=0 name="S" show="t = 0"\nR2 R 7,0 7,6 3k\nL1 L 7,0 12,0 0.5 i="i"\nC1 C 12,0 12,6 0.4u v="v\u00a0"\nW 0,6 12,6\nGND 0,6', alt: '24 volt, 1 kiloohm, kapalı bir anahtar üzerinden, toprağa 3 kiloohmu olan bir düğüm, sonra toprağa 0.4 mikrofaradla seri 0.5 henry',
      ask: [{ q: 'Anahtar açılmadan hemen önce $v$ kaçtır?', ans: 18, unit: 'V' }, { q: r`Açıldıktan sonra $\alpha$ kaçtır?`, ans: 3000, unit: 's⁻¹' }, { q: '$t = 1$ ms anında $v$ kaçtır?', ans: 8.247, unit: 'V' }, { q: 'Akımın büyüklüğü hangi anda en fazladır?', ans: 0.4024, unit: 'ms' }, { q: 'O anda akım ne kadardır? Büyüklüğünü yaz.', ans: 4.815, unit: 'mA' }],
      hints: ['Önce: kondansatör açık devredir, bu yüzden $L$\'den akım geçmez.', 'Sonra: $R_2$, L ve C tek çevredir.', 'Akım, eğiminin sıfır olduğu yerde en büyüktür.'],
      steps: [
        ['**Önce.** $L$ ve C\'den akım geçmez. $v$\'yi bir gerilim bölücü belirler.', r`v(0) = 24\times\frac{3}{1+3} = 18\ \text{V},\qquad i(0) = 0`],
        ['**Sonra.** Kaynağın bağlantısı kesilir. Tek çevre kalır: $R_2$\'li bir seri devre.', r`\alpha = \frac{3000}{2\times0.5} = 3000\ \text{s}^{-1},\qquad \omega_0^2 = \frac{1}{0.2\times10^{-6}} = 5\times10^6`, 'R2 R 0,0 0,4 3k flip\nL1 L 0,0 5,0 0.5 i="i"\nC1 C 5,0 5,4 0.4u v="v\u00a0"\nW 0,4 5,4', '3 kiloohm, 0.5 henry ve 0.4 mikrofaraddan oluşan çevre'],
        [r`$\omega_0 = 2236<3000$: aşırı sönümlü.`, r`s = -3000\pm\sqrt{9-5}\times10^3 \qquad = -1000,\ -5000`],
        ['Sabitler. $0^+$ anında akım sıfırdır, öyleyse $v$\'nin eğimi de sıfırdır.', r`A_1+A_2 = 18,\qquad A_1+5A_2 = 0`],
        ['Çöz.', r`A_2 = -4.5,\qquad A_1 = 22.5`],
        ['1 ms\'deki gerilim.', r`v = 22.5\,e^{-1}-4.5\,e^{-5} \qquad = 8.277-0.030 = 8.247\ \text{V}`],
        [r`Akım: $i = C\frac{dv}{dt}$.`, r`i = -9\,(e^{-1000t}-e^{-5000t})\ \text{mA}`],
        ['Parantezin eğimi şu durumda sıfırdır:', r`1000\,e^{-1000t} = 5000\,e^{-5000t}\qquad \Rightarrow\;e^{4000t} = 5`],
        ['Öyleyse', r`t = \frac{\ln5}{4000} = 0.402\ \text{ms}`],
        ['Yerine koy. Eksi işareti, akımın her an + levhadan çıktığını söyler.', r`|i| = 9\,(0.6687-0.1337) \qquad = 4.815\ \text{mA}`],
      ],
      check_note: r`Akımın en büyük olduğu anda indüktör gerilimi sıfırdır, öyleyse $v$, $R_2|i|$'ye eşit olmalı: $3\times4.815 = 14.45$ V. Ve $22.5\times0.6687-4.5\times0.1337 = 14.44$ V.`,
      check: ({ sim }) => { const s = sim().tran({ T: 6e-3, n: 12000 }), v = s.frames.map(f => f.vd('C1')), i = s.i('L1'), e = ext(s.t, i); const s1 = Math.log(v[12000] / v[10000]) / 1e-3, w2 = 1 / (.5 * .4e-6), s2 = w2 / s1; return [sim().dc().vd('C1'), -(s1 + s2) / 2, v[2000], e[0] * 1e3, Math.abs(e[1])* 1e3]; } },
    { level: 2, title: 'İndüktörden bir tekme', text: 'Anahtar uzun süredir kapalı ve $t=0$ anında açılıyor.',
      fig: 'V1 V 0,0 0,4 12 flip name=""\nR1 R 0,0 4,0 600\nS1 SW 4,0 7,0 state=closed at=0 name="S" show="t = 0"\nR2 R 7,0 7,4 500\nW 7,0 15,0\nL1 L 11,0 11,4 0.5 i="i_L"\nC1 C 15,0 15,4 0.5u v="v\u00a0"\nW 0,4 15,4\nGND 0,4', alt: '12 volt, 600 ohm, kapalı anahtar, sonra paralel 500 ohm, 0.5 henry ve 0.5 mikrofarad',
      ask: [{ q: 'Anahtar açılmadan hemen önce $i_L$ kaçtır?', ans: 20, unit: 'mA' }, { q: 'Anahtar açıldıktan sonra devre hangi durumdadır?', options: ['Aşırı sönümlü', 'Kritik sönümlü', 'Az sönümlü'], answer: 1, why: r`$\alpha = \omega_0 = 2000$.` }, { q: r`$0^+$ anında $\frac{dv}{dt}$ kaçtır?`, ans: -40, unit: 'V/ms' }, { q: '$v$\'nin en negatif değeri kaçtır?', ans: -7.358, unit: 'V' }],
      hints: ['Önce: indüktör teldir. $R_2$\'yi ve C\'yi kısa devre eder.', 'Sonra: paralel devre. $\\alpha = 1/2RC$.', r`$v(0)=0$ ile kritik biçim yalnızca $B_2\,t\,e^{-\alpha t}$'dir.`],
      steps: [
        ['**Önce.** İndüktör teldir, öyleyse $v=0$ ve $R_2$\'den akım geçmez.', r`i_L(0) = \frac{12}{600} = 20\ \text{mA},\qquad v(0) = 0`],
        ['**Sonra.** Aynı iki düğüm arasında üç eleman.', r`\alpha = \frac{1}{2\times500\times0.5\times10^{-6}} \qquad = 2000\ \text{s}^{-1}`, 'R2 R 0,0 0,4 500 flip\nW 0,0 10,0\nL1 L 5,0 5,4 0.5 i="i_L"\nC1 C 10,0 10,4 0.5u v="v\u00a0"\nW 0,4 10,4', '500 ohm, 0.5 henry ve 0.5 mikrofaraddan oluşan paralel devre'],
        ['Doğal frekans.', r`\omega_0 = \frac{1}{\sqrt{0.25\times10^{-6}}} \qquad = 2000\ \text{rad/s}`],
        ['Eşitler: kritik sönümlü.'],
        ['**Başlangıç.** $v=0$, öyleyse dirençten akım geçmez. İndüktörün 20 mA\'ini tek başına kondansatör karşılamak zorundadır.', r`\frac{dv}{dt}(0^+) = -\frac{0.02}{0.5\times10^{-6}} \qquad = -40\,000\ \text{V/s} = -40\ \text{V/ms}`],
        ['Sabitler: $B_1 = 0$ ve $B_2 = -40\\,000$.', r`v = -40\,000\,t\,e^{-2000t}\ \text{V}`],
        ['Eğim sıfır: $1-2000t = 0$.', r`t = 0.5\ \text{ms}`],
        ['Yerine koy.', r`v = -20\,e^{-1} = -7.36\ \text{V}`],
      ],
      check_note: 'Bütün kaynak gerilimleri pozitif olduğu halde gerilim negatiftir. İndüktör akımını üst düğümden çeker.',
      check: ({ sim }) => { const s = sim().tran({ T: 4e-3, n: 8000 }), v = s.frames.map(f => f.vd('C1')), e = ext(s.t, v), over = v.some(x => x > 1e-6); const tm = e[0]; /* critical: peak at 1/alpha with alpha = w0 */ return [sim().dc().i('L1') * 1e3, over ? 2 : Math.abs(tm * 2000 - 1) < .002 ? 1 : 0, slope0(s.t, v) / 1e3, e[1]]; } },
    { level: 2, title: 'Kutuda ne var?', text: 'Bir kutuda seri RLC devresi var. İndüktansının 100 mH olduğu biliniyor. Kondansatör gerilimi $t=0$ anında, akım yokken serbest bırakılıyor ve osiloskop bu eğriyi gösteriyor.',
      plot: { x: [0, 8], y: [-8, 10], xl: 't (ms)', yl: 'v (V)', alt: 'Çınlayan gerilim. Tepeler: 0\'da 8 volt, 2 milisaniyede 4 volt, 4 milisaniyede 2 volt.', series: [{ f: t => 8 * E(-.34657 * t) * (Math.cos(PI * t) + .34657 / PI * Math.sin(PI * t)) }], marks: [{ x: 0, y: 8, label: '8 V' }, { x: 2, y: 4, label: '4 V' }, { x: 4, y: 2, label: '2 V' }] },
      ask: [{ q: r`$\alpha$ kaçtır?`, ans: 346.6, unit: 's⁻¹' }, { q: '$R$ kaçtır?', ans: 69.31, unit: 'Ω' }, { q: '$C$ kaçtır?', ans: 1.001, unit: 'µF' }, { q: 'Zarf ne kadar süre sonra başlangıç değerinin %1 kadarına iner?', ans: 13.29, unit: 'ms' }],
      hints: ['İki komşu tepe: oranları $\\alpha$\'yı, araları $\\omega_d$\'yi verir.', r`$\omega_0^2 = \omega_d^2+\alpha^2$.`],
      steps: [
        ['Tepeler her 2 ms\'de yarıya iner.', r`\alpha = \frac{\ln2}{2\ \text{ms}} = 346.6\ \text{s}^{-1}`],
        ['Seri devre: $\\alpha = R/2L$.', r`R = 2\alpha L = 2\times346.6\times0.1 \qquad = 69.3\ \Omega`],
        ['Periyot 2 ms\'dir.', r`\omega_d = \frac{2\pi}{2\ \text{ms}} = 3142\ \text{rad/s}`],
        ['Sönümsüz frekans.', r`\omega_0^2 = 3142^2+346.6^2 \qquad = 9.990\times10^6`],
        ['Sığa.', r`C = \frac{1}{\omega_0^2L} \qquad = \frac{1}{9.990\times10^6\times0.1} = 1.001\ \mu\text{F}`],
        [r`Zarf: $e^{-\alpha t} = 0.01$.`, r`t = \frac{\ln100}{\alpha} = \frac{4.605}{346.6} = 13.3\ \text{ms}`],
      ],
      check_note: '1/100 çarpanı, 1/64 (altı yarılanma, 12 ms) ile 1/128 (yedi yarılanma, 14 ms) arasındadır. 13.3 ms uyuyor.',
      check: () => { /* adjust R and C until the simulated trace has its next maximum of 4 V at 2 ms */ let R = 50, C = .9e-6; for (let k = 0; k < 6; k++) { const q = run(loop(R, .1, C, 8), 3e-3, 6000), e = ext(q.t, q.v, 2); C *= (2e-3 / e[0]) ** 2; R *= Math.log(2) / Math.log(8 / e[1]); } const a = R / .2; let y = 1, t = 0; const h = 1e-6; while (y > .01) { y *= 1 - a * h + a * a * h * h / 2; t += h; } return [a, R, C * 1e6, t * 1e3]; } },
    { level: 3, title: 'Eşit sayılar', text: 'Anahtar uzun süredir kapalı ve $t=0$ anında açılıyor.',
      fig: 'V1 V 0,0 0,6 30 flip name=""\nR1 R 0,0 4,0 600\nS1 SW 4,0 7,0 state=closed at=0 name="S" show="t = 0"\nC1 C 7,0 7,6 1.25u v="v\u00a0"\nW 7,0 12,0\nL1 L 12,0 12,3 0.1 i="i_L"\nR2 R 12,3 12,6 400\nW 0,6 12,6\nGND 0,6', alt: '30 volt, 600 ohm, kapalı anahtar üzerinden bir düğüm. Oradan toprağa 1.25 mikrofarad ve yine toprağa 400 ohm ile seri 0.1 henry',
      ask: [{ q: r`Anahtar açıldıktan sonra $\omega_d$ kaçtır?`, ans: 2000, unit: 'rad/s' }, { q: r`$0^+$ anında $\frac{dv}{dt}$ kaçtır?`, ans: -24, unit: 'V/ms' }, { q: 'İlk kez hangi anda $v = 0$ olur?', ans: 0.7854, unit: 'ms' }, { q: '$v$\'nin en negatif değeri kaçtır?', ans: -0.8042, unit: 'V' }, { q: '$t=0$\'dan sonra $R_2$ toplam ne kadar ısı üretir?', ans: 135, unit: 'µJ' }],
      hints: ['Önce: $v$ ve $i_L$\'nin ikisi de sıfırdan farklıdır.', '$B_2$ sabitine dikkat et. Güzel bir şey oluyor.', 'Isı için: enerji nereden gelir ve nereye gider?'],
      steps: [
        ['**Önce.** İki dirençten de tek akım geçer.', r`i_L(0) = \frac{30}{1000} = 30\ \text{mA},\qquad v(0) = 30\times0.4 = 12\ \text{V}`],
        ['**Sonra.** C, L ve $R_2$ tek çevrede.', r`\alpha = \frac{400}{0.2} = 2000\ \text{s}^{-1},\qquad \omega_0^2 = \frac{1}{0.125\times10^{-6}} = 8\times10^6`, 'C1 C 0,0 0,4 1.25u flip v="\u00a0v"\nL1 L 0,0 6,0 0.1 i="i_L" iat=b\nR2 R 6,0 6,4 400\nW 0,4 6,4', '1.25 mikrofarad, 0.1 henry ve 400 ohmdan oluşan çevre'],
        ['Az sönümlü.', r`\omega_d = \sqrt{8-4}\times10^3 \qquad = 2000\ \text{rad/s}`],
        ['**Başlangıç.** $i_L$, + levhadan çıkar.', r`\frac{dv}{dt}(0^+) = -\frac{0.03}{1.25\times10^{-6}} \qquad = -24\,000\ \text{V/s}`],
        ['Sabitler.', r`B_1 = 12,\qquad B_2 = \frac{-24\,000+2000\times12}{2000} = 0`],
        ['Yalnızca kosinüs kalır.', r`v = 12\,e^{-2000t}\cos2000t\ \text{V}`],
        [r`İlk sıfır: $2000t = \pi/2$.`, r`t = 0.785\ \text{ms}`],
        ['Çarpım kuralıyla eğim.', r`\frac{dv}{dt} = -24\,000\,e^{-2000t}(\cos2000t+\sin2000t)`],
        [r`$\tan2000t = -1$ olunca sıfırdır, ilk kez $2000t = \frac{3\pi}{4}$'te.`, r`t = 1.178\ \text{ms}`],
        ['Yerine koy.', r`v = 12\,e^{-2.356}\times(-0.7071) \qquad = -0.804\ \text{V}`],
        ['**Isı.** Sonunda her şey durgundur. Depolanan enerjinin tamamı, çevredeki tek direnç olan $R_2$\'de ısıya dönüşmüştür.', r`w = \tfrac12Cv(0)^2+\tfrac12Li_L(0)^2`],
        ['Sayılar.', r`w = 90\ \mu\text{J}+45\ \mu\text{J} = 135\ \mu\text{J}`],
      ],
      check_note: 'Yarım periyot sonra gerilim $-12e^{-\\pi} = -0.52$ V\'tur, ondan biraz önceki minimumdan bir parça daha az negatif. Tutuyor.',
      check: ({ sim }) => { const s = sim().tran({ T: 6e-3, n: 24000 }), v = s.frames.map(f => f.vd('C1')), i = s.i('L1'), z = cross(s.t, v, 0, 1), z2 = cross(s.t, v, 0, 2), e = ext(s.t, v); let w = 0; for (let k = 1; k < i.length; k++) w += 400 * (i[k] ** 2 + i[k - 1] ** 2) / 2 * s.t[1]; return [PI / (z2 - z), slope0(s.t, v) / 1e3, z * 1e3, e[1], w * 1e6]; } },
    { level: 3, title: 'Çınlamayı durdur', text: '10 V\'luk bir kondansatör, $t=0$ anında paralel bir bobine ve dirence bağlanıyor. Fazla uzun çınlıyor. **Paralel bir direnç daha** eklemene izin var.',
      fig: 'C1 C 0,0 0,4 0.1u flip v="\u00a0v"\nS1 SW 0,0 4,0 state=open name="S" show="t = 0"\nL1 L 4,0 4,4 0.1\nW 4,0 13,0\nR1 R 8.5,0 8.5,4 2k\nR2 R 13,0 13,4 R_x name=""\nW 0,4 13,4', alt: 'Anahtarlı 0.1 mikrofaradlık kondansatör, sonra paralel 0.1 henry, 2 kiloohm ve ek R_x direnci',
      ask: [{ q: r`Ek direnç yokken: $\omega_d$ kaçtır?`, ans: 9682, unit: 'rad/s' }, { q: 'O yokken: her tepe bir öncekinin kaç katıdır?', ans: 0.1974, unit: '' }, { q: 'Hangi $R_x$ devreyi kritik sönümlü yapar?', ans: 666.7, unit: 'Ω' }, { q: 'Bu $R_x$ baştan beri takılıysa $v$, $t=0$\'dan sonra hiç sıfır olur mu? Olursa ne zaman?', ans: 0.1, unit: 'ms' }, { q: 'O durumda en negatif değeri kaçtır?', ans: -1.353, unit: 'V' }],
      hints: ['Paralel devre: $\\alpha = 1/2RC$.', 'Önce kritik sönüm için toplam paralel direnci bul. Sonra iletkenlikleri kullan.', r`$0^+$ anında dirençler akım çeker, bu yüzden $\frac{dv}{dt}(0^+)$ sıfır değildir.`],
      steps: [
        ['$R_x$ yokken.', r`\alpha = \frac{1}{2\times2000\times10^{-7}} \qquad = 2500\ \text{s}^{-1},\qquad \omega_0 = \frac{1}{\sqrt{10^{-8}}} = 10^4`],
        ['Sönümlü frekans.', r`\omega_d = \sqrt{10^8-6.25\times10^6} \qquad = 9682\ \text{rad/s}`],
        ['Çevrim başına sönme.', r`T_d = \frac{2\pi}{9682} = 0.649\ \text{ms},\qquad e^{-\alpha T_d} = e^{-1.622} = 0.197`],
        ['Kritik toplam direnç.', r`R = \tfrac12\sqrt{\frac LC} = \tfrac12\times1000 = 500\ \Omega`],
        ['Paralelde iletkenlikler toplanır.', r`\frac{1}{R_x} = \frac{1}{500}-\frac{1}{2000} = 1.5\ \text{mS}\qquad \Rightarrow\;R_x = 667\ \Omega`],
        [r`**$R_x$ ile başlangıç.** İndüktörde henüz akım yok. Dirençler kondansatörden $10/500 = 20$ mA çeker.`, r`\frac{dv}{dt}(0^+) = -\frac{0.02}{10^{-7}} \qquad = -2\times10^5\ \text{V/s}`],
        [r`Sabitler, $\alpha = 10^4$ ile.`, r`B_1 = 10,\qquad B_2 = -2\times10^5+10^4\times10 \qquad = -10^5`],
        ['Gerilim.', r`v = (10-10^5\,t)\,e^{-10^4t}\ \text{V}`],
        ['Doğru, sıfırdan bir kez geçer.', r`t = \frac{10}{10^5} = 0.1\ \text{ms}`],
        [r`Eğim: $e^{-10^4t}\,(-10^5-10^5+10^9t) = 0$.`, r`t = 0.2\ \text{ms}`],
        ['Yerine koy.', r`v = (10-20)\,e^{-2} = -1.353\ \text{V}`],
      ],
      check_note: 'Kritik sönümlü olmak, $v$\'nin sıfırı hiç geçmemesi demek değildir. En fazla **bir kez** geçer, çünkü bir doğrunun tek sıfırı vardır. Çınlayan bir devre ise tekrar tekrar geçer.',
      check: () => { const q = run(par(2000, .1, 1e-7, 10), 1.6e-3, 16000), z1 = cross(q.t, q.v, 0, 1), z2 = cross(q.t, q.v, 0, 2), m = ext(q.t, q.v, 2), m0 = ext(q.t, q.v, 4), Rt = bis(400, 700, R => { const c = run(par(R, .1, 1e-7, 10), 4e-4, 800), [x, y] = fit(c.t, c.v, 100, 300); return x * x > y; }), p = run(par(500, .1, 1e-7, 10), 1e-3, 10000); return [PI / (z2 - z1), m0[1] / m[1], 1 / (1 / Rt - 1 / 2000), cross(p.t, p.v, 0, 1) * 1e3, ext(p.t, p.v)[1]]; } },
    { level: 4, title: 'Yükü kayıpsız taşımak', text: r`$C_1$ 20 V'a dolu, $C_2$ boş. Anahtar $t=0$ anında kapanıyor. Diyot ideal: akımı yalnızca soldan sağa geçirir. Bir dirençle yapılan [yük paylaşımında](#/lesson/s5) iki kondansatör de aynı gerilimde biterdi. Burada öyle olmaz. Önce $R=0$ olsun.`,
      fig: 'C1 C 0,0 0,4 6u flip v="\u00a0v_1"\nS1 SW 0,0 3,0 state=open name="S" show="t = 0"\nR1 R 3,0 7,0 R name=""\nL1 L 7,0 11,0 5m i="i" name=""\nD1 D 11,0 14,0 name=""\nC2 C 14,0 14,4 3u v="v_2\u00a0"\nW 0,4 14,4', alt: '6 mikrofaradlık kondansatör, anahtar, R direnci, 5 milihenrylik indüktör, ideal diyot ve 3 mikrofaradlık kondansatör tek çevrede',
      ask: [{ q: '$R=0$: akım ne kadar süre akar?', ans: 314.2, unit: 'µs' }, { q: '$R=0$: $v_2$\'nin son değeri kaçtır?', ans: 26.67, unit: 'V' }, { q: 'Şimdi $R = 20$ Ω. $v_2$\'nin son değeri kaçtır?', ans: 20.35, unit: 'V' }, { q: '$R = 20$ Ω: ne kadar enerji ısıya dönüşür?', ans: 289.1, unit: 'µJ' }, { q: '$R$\'nin hangi değerinden sonra diyot artık fark yaratmaz?', ans: 100, unit: 'Ω' }],
      hints: ['$g = v_1-v_2$ farkına bak. İki gerilimi de aynı akım değiştirir, bu yüzden iki kondansatör seri bağlı tek kondansatör gibi davranır.', 'Akım sıfırdan başlar, yükselir ve sıfıra döner. O anda diyot ne yapar?', r`O anda $g$ ilk minimumundadır. $R=0$ için bu $-20$ V'tur. $R>0$ için yarım periyottaki sönmeyi kullan.`, 'Çevredeki akım ne zaman hiç geri dönmeye çalışmaz?'],
      steps: [
        ['**İki bilinmeyen yerine bir.** Diyot iletirken çevrede KGY:', r`v_1-v_2 = Ri+L\,\frac{di}{dt}`],
        [r`Farka $g = v_1-v_2$ de. Akım $C_1$'i boşaltır, $C_2$'yi doldurur.`, r`\frac{dg}{dt} = -\frac{i}{C_1}-\frac{i}{C_2} = -\frac{i}{C},\qquad C = \frac{6\times3}{9} = 2\ \mu\text{F}`],
        [r`Öyleyse $i = -C\frac{dg}{dt}$ ve $g$, seri eşdeğer sığa $C$ ile seri RLC denklemine uyar.`, r`\frac{d^2g}{dt^2}+\frac RL\,\frac{dg}{dt}+\frac{1}{LC}\,g = 0`, 'C1 C 0,0 0,4 2u flip v="\u00a0g"\nR1 R 0,0 4,0 R name=""\nL1 L 4,0 8,0 5m i="i"\nD1 D 8,0 11,0 name=""\nW 11,0 11,4 0,4', '20 voltta 2 mikrofaradlık tek kondansatörlü eşdeğer çevre'],
        ['Başlangıç: $g(0) = 20$ V ve akım yok, yani eğim sıfır.'],
        [r`**$R=0$.** $\omega_0 = 1/\sqrt{5\times10^{-3}\times2\times10^{-6}} = 10^4$ rad/s.`, r`g = 20\cos\omega_0t,\qquad i = \omega_0C\cdot20\,\sin\omega_0t`],
        [r`Akım $\omega_0t = \pi$'de yeniden sıfırdır. Ondan sonra negatif olurdu. Diyot akımı keser ve her şey olduğu gibi kalır.`, r`t = \frac{\pi}{10^4} = 314\ \mu\text{s}`],
        ['O anda $g = -20$ V. Taşınan yük:', r`q = C\,[20-(-20)] \qquad = 2\times40 = 80\ \mu\text{C}`],
        ['Son gerilimler.', r`v_2 = \frac{80}{3} = 26.67\ \text{V},\qquad v_1 = 20-\frac{80}{6} = 6.67\ \text{V}`],
        [r`**$R = 20$ Ω.**`, r`\alpha = \frac{20}{0.01} = 2000\ \text{s}^{-1},\qquad \omega_d = \sqrt{10^8-4\times10^6} \qquad = 9798\ \text{rad/s}`],
        [r`$g(0) = 20$ ve sıfır eğimle: $g = 20\,e^{-\alpha t}\left(\cos\omega_dt+\frac{\alpha}{\omega_d}\sin\omega_dt\right)$. Eğimi:`, r`\frac{dg}{dt} = -20\,\frac{\omega_0^2}{\omega_d}\,e^{-\alpha t}\sin\omega_dt`],
        [r`Demek ki akım $\omega_dt = \pi$'de durur. Orada kosinüs $-1$, sinüs 0'dır.`, r`g = -20\,e^{-\alpha\pi/\omega_d} \qquad = -20\,e^{-0.6413} = -10.53\ \text{V}`],
        ['Taşınan yük ve son gerilim.', r`q = 2\times(20+10.53) \qquad = 61.06\ \mu\text{C},\qquad v_2 = \frac{61.06}{3} = 20.35\ \text{V}`],
        [r`**Isı.** Yük çevre içinde hareket ederken depolanan enerji, $g$ gerilimli tek bir $C$ kondansatörü varmış gibi değişir.`, r`w = \tfrac12\times2\times(20^2-10.53^2) \qquad = 400-110.9 = 289\ \mu\text{J}`],
        ['**Fark yok.** Diyot yalnızca akım geri dönmek isterse önemlidir. Akımsız başlayan bir çevrede bu yalnızca az sönümlü durumda olur. Öyleyse kritik dirençten başlayarak:', r`R = 2\sqrt{\frac LC} = 2\sqrt{\frac{5\times10^{-3}}{2\times10^{-6}}} \qquad = 100\ \Omega`],
      ],
      check_note: r`$R=0$ için enerji: önce $\frac12\times6\times400 = 1200$ µJ. Sonra $\frac12\times6\times6.67^2+\frac12\times3\times26.67^2 = 133+1067 = 1200$ µJ. Hiçbir şey kaybolmaz. $R=20$ Ω için: $v_1 = 20-61.06/6 = 9.82$ V ve $1200-289.5-621.4 = 289$ µJ.`,
      check: () => { const f = (R, d = 1) => { const src = `C1 C 0,0 0,4 6u ic=20
R1 R 0,0 4,0 ${R}
L1 L 4,0 8,0 5m
${d ? 'D1 D 8,0 11,0' : 'W 8,0 11,0'}
C2 C 11,0 11,4 3u
W 0,4 11,4
GND 0,4`, s = BCC.sim(src).tran({ T: 5e-4, n: 5000, ic: true }), i = s.i('L1'), v2 = s.frames.map(q => q.vd('C2')); let k = 10; while (k < i.length && i[k] > 1e-7) k++; return { i, v2, k, t: s.t, s }; }; const a = f(1e-6), b = f(20); let w = 0; const h = b.t[1]; for (let k = 1; k < b.i.length; k++) w += 20 * (b.i[k] ** 2 + b.i[k - 1] ** 2) / 2 * h; const cr = bis(50, 150, R => { const s = BCC.sim(`C1 C 0,0 0,4 6u ic=20
R1 R 0,0 4,0 ${R}
L1 L 4,0 8,0 5m
W 8,0 11,0
C2 C 11,0 11,4 3u
W 0,4 11,4
GND 0,4`).tran({ T: 4e-4, n: 800, ic: true }), [x, y] = fit(s.t, s.i('L1'), 100, 300); return x * x < y; }); return [a.t[a.k] * 1e6, a.v2[5000], b.v2[5000], w * 1e6, cr]; } },
  ],
});
})();
