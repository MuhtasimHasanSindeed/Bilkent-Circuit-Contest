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
  const circ = (() => { const cx = 150, cy = 160, R = 110, a = 40 * PI / 180, x = cx + R * Math.cos(a), y = cy - R * Math.sin(a), vx = x - 75 * Math.sin(a), vy = y - 75 * Math.cos(a); return drawing('Yarıçapı 1 olan bir çember üzerinde, omega t açısındaki bir nokta. Hız okunun uzunluğu omega\'dır ve ok yarıçapa diktir.', `<path class="axis" d="M20 ${cy}H300M${cx} 20V290"/><circle class="grid" cx="${cx}" cy="${cy}" r="${R}" fill="none"/><path class="guide" d="M${x} ${y}V${cy}M${x} ${y}H${cx}"/>` + arrow(cx, cy, x, y, 1) + arrow(x, y, vx, vy, 2) + `<text class="ml" x="${cx + 30}" y="${cy - 8}">ωt</text><text class="ml" x="${cx + 48}" y="${cy + 18}">cos ωt</text><text class="ml" x="${cx - 8}" y="${y + 32}" text-anchor="end">sin ωt</text><text class="ml" x="${vx + 26}" y="${vy + 8}">hız, uzunluğu ω</text><text class="ml" x="${x + 8}" y="${y + 14}">yarıçap 1</text>`, 'Nokta, yarıçapı 1 olan çember üzerinde hareket eder. Hız her an yarıçapa diktir.'); })();
  const tri = (() => { const x0 = 40, y0 = 210, A = 180, B = 135; return drawing('Dik üçgen: A uzunluğundaki okun ucuna, ona dik B uzunluğunda bir ok eklenmiştir. Başlangıç noktasını bitiş noktasına birleştiren bileşke okun uzunluğu M\'dir ve bu ok birinci oktan phi açısı kadar geridedir.', arrow(x0, y0 - B, x0 + A, y0 - B, 1) + arrow(x0 + A, y0 - B, x0 + A, y0, 2) + arrow(x0, y0 - B, x0 + A, y0, 3) + `<text class="ml" x="${x0 + A / 2}" y="${y0 - B - 12}" text-anchor="middle">A</text><text class="ml" x="${x0 + A + 12}" y="${y0 - B / 2 + 5}">B</text><text class="ml" x="${x0 + A / 2 - 14}" y="${y0 - B / 2 + 26}" text-anchor="end">M</text><text class="ml" x="${x0 + 48}" y="${y0 - B + 20}">φ</text>`, r`Şekil bir bütün olarak döner. Şeklin yatay eksendeki izdüşümü hem $A\cos\omega t+B\sin\omega t$'ye hem de $M\cos(\omega t-\varphi)$'ye eşittir.`, '0 40 270 195'); })();

BCC.lesson({
  id: 't3',
  intro: 'Aynı devrede bir kondansatör ve bir indüktör bulunduğunda enerji bu iki eleman arasında gidip gelebilir. Gerilim sönümlü salınım yapabilir, salınım yapmadan yavaşça sıfıra yaklaşabilir veya bu iki durumun tam sınırında bulunabilir. Bu derste üç davranış da Kirchhoff yasalarından çıkarılır ve hangisinin gerçekleşeceğinin R, L ve C değerlerinden nasıl belirleneceği gösterilir.',
  goals: [
    'LC devresinin denklemini çıkarmak ve çözümünün neden sinüs veya kosinüs olduğunu göstermek',
    'Kondansatör ile indüktör arasındaki enerji alışverişini incelemek',
    r`Seri ve paralel RLC devrelerinin denklemlerini çıkarmak, $\alpha$ ve $\omega_0$ değerlerini belirlemek`,
    'Denklemi üç durum için çözmek: aşırı sönümlü, kritik sönümlü, az sönümlü',
    r`Çözümdeki iki sabiti $v(0^+)$ ve $\frac{dv}{dt}(0^+)$ değerlerinden bulmak`,
    'Kritik direnci bulmak',
    r`Sönümlü salınım eğrisinden $\alpha$ ve $\omega_d$'yi, ardından R, L veya C'yi bulmak`,
  ],
  prereqs: [
    { title: 'İkinci türev', body: [
      r`Bir kondansatör geriliminin ($v$) eğimi $\frac{dv}{dt}$'dir. Bu eğim de zamanla değişen bir büyüklüktür; dolayısıyla onun da bir eğimi vardır. Bu büyüklüğe **ikinci türev** denir ve şöyle yazılır:`,
      { eq: r`\frac{d^2v}{dt^2} = \frac{d}{dt}\left(\frac{dv}{dt}\right)` },
      r`Birimi volt/saniye karedir: V/s². Aynı kavram hareket konusunda da kullanılır: konumun eğimi hız, hızın eğimi ivmedir.`,
      'İkinci türevin nasıl hesaplandığı küçük bir tabloyla gösterilebilir. Bir eğriden saniyede bir örnek alınır:',
      { table: [['$t$ (s)', '0', '1', '2', '3', '4'], ['$v$ (V)', '0', '1', '4', '9', '16'], ['saniyedeki değişim', '1', '3', '5', '7', ''], ['değişimin değişimi', '2', '2', '2', '', '']] },
      '- İkinci türev **pozitif** ise eğim artar. Eğri yukarı doğru bükülür (çukur biçimi).\n- İkinci türev **negatif** ise eğim azalır. Eğri aşağı doğru bükülür (tepe biçimi).\n- İkinci türev her an **sıfır** ise eğim hiç değişmez. Eğri bir doğrudur: $v = a+bt$.',
      { plot: { x: [0, 6], y: [-1.3, 1.7], xl: 't', yl: 'değer', height: 250, alt: 'Bir dalga: eğri sıfırın üstünde aşağı doğru, sıfırın altında yukarı doğru bükülür.', series: [{ f: t => Math.cos(t), c: 1 }], marks: [{ x: .5, y: Math.cos(.5), label: 'aşağı bükülür', side: 't' }, { x: PI, y: -1, label: 'yukarı bükülür', side: 't' }] } },
      { ask: { q: r`Bir gerilimin eğimi, $t$ saniye olmak üzere V/s cinsinden $\frac{dv}{dt} = 6t$'dir. $\frac{d^2v}{dt^2}$ kaçtır?`, ans: 6, unit: 'V/s²', why: 'Eğim her saniyede 6 V/s artar.' } },
    ] },
    { title: r`İki türev kuralı: $e^{st}$ ve çarpımlar`, body: [
      r`$e^x$'in eğiminin kendi değerine eşit olduğu [RC devrelerinde geçici durum](#/lesson/s6/0) dersinde gösterilmişti. Şimdi üsse $st$ yazılır; burada $s$ herhangi bir sabit sayıdır.`,
      { derive: [
        [r`e^{s(t+h)}-e^{st} = e^{st}\,(e^{sh}-1)`, 'Değişken çok küçük bir $h$ adımı kadar artırılır ve üs kuralı uygulanır.'],
        [r`\approx e^{st}\cdot sh`, r`Çok küçük bir $x$ üssü için $e^x\approx1+x$'tir.`],
        [r`\frac{d}{dt}e^{st} = s\,e^{st}`, 'İki taraf $h$ adımına bölünür. **Bu fonksiyonun türevini almak, onu $s$ ile çarpmaya eşdeğerdir.**'],
        [r`\frac{d^2}{dt^2}e^{st} = s^2\,e^{st}`, 'Türev bir kez daha alınır: fonksiyon yeniden $s$ ile çarpılır.'],
      ], title: '$e^{st}$\'nin türevi' },
      { h: 'Çarpımın türevi' },
      r`$u$ ve $w$'nin ikisi de zamanla değişsin. Kenarları $u$ ve $w$ olan bir dikdörtgenin alanı $uw$ çarpımına eşittir. Çok kısa bir sürede kenarlar $\Delta u$ ve $\Delta w$ kadar artar.`,
      { derive: [
        [r`\Delta(uw) = w\,\Delta u+u\,\Delta w+\Delta u\,\Delta w`, 'Dikdörtgenin alanına iki şerit ve çok küçük bir köşe eklenir.'],
        [r`\frac{d}{dt}(uw) = \frac{du}{dt}\,w+u\,\frac{dw}{dt}`, 'İki taraf zaman adımına bölünür. Köşenin alanı çok küçük iki sayının çarpımı olduğundan ihmal edilir.'],
        [r`\frac{d}{dt}(u^2) = 2u\,\frac{du}{dt}`, '$w=u$ özel durumu, enerji hesaplarında kullanılacaktır.'],
      ], title: 'Çarpım kuralı' },
      { ask: { q: r`$t\,e^{-3t}$ fonksiyonunun $t=0$ anındaki eğimi kaçtır?`, ans: 1, unit: '', why: r`Çarpım kuralından $1\cdot e^{-3t}+t\cdot(-3)e^{-3t}$ elde edilir. $t=0$ için bu ifadenin değeri 1'dir.` } },
    ] },
    { title: 'Zamanın fonksiyonu olarak sinüs ve kosinüs', body: [
      'Bir noktanın, yarıçapı 1 olan bir çember üzerinde dolandığı kabul edilsin. Noktanın açısı **radyan** cinsinden ölçülür: açı, yay uzunluğunun yarıçapa oranıdır. Tam bir tur $2\\pi$ radyandır; $\\pi$ radyan 180°\'ye eşittir.',
      r`Açı zamanla düzgün olarak artar: açı $= \omega t$. $\omega$ (omega), rad/s cinsinden **açısal frekanstır**. Noktanın yatay koordinatı $\cos\omega t$, düşey koordinatı $\sin\omega t$'dir.`,
      circ,
      { derive: [
        [r`T = \frac{2\pi}{\omega}`, r`**Periyot** $T$, tam bir tur için geçen süredir. Bu sürede açı $2\pi$ kadar artar.`],
        [r`\text{hız} = \omega`, 'Yarıçapı 1 olan bir çemberde, birim zamanda alınan yay uzunluğu birim zamanda taranan açıya eşittir.'],
        [r`\text{yön} = \omega t+90^\circ`, 'Nokta çember boyunca, yarıçapa dik doğrultuda hareket eder.'],
        [r`\frac{d}{dt}\cos\omega t = -\omega\sin\omega t`, 'Hızın yatay bileşenidir. Şekilde sola yönelik olduğundan işareti eksidir.'],
        [r`\frac{d}{dt}\sin\omega t = \omega\cos\omega t`, 'Hızın düşey bileşenidir.'],
        [r`\frac{d^2}{dt^2}\cos\omega t = -\omega^2\cos\omega t`, 'İki kural art arda uygulanır. Sinüs için de aynı sonuç elde edilir.'],
      ], title: 'Türevlerin dönen nokta yardımıyla bulunması' },
      r`Ayrıca $\cos^2\omega t+\sin^2\omega t = 1$ eşitliği geçerlidir. Bu, noktanın belirlediği dik üçgende Pisagor teoremidir.`,
      { ask: { q: r`$t$ saniye cinsinden olduğuna göre $\cos(2000t)$'nin periyodu kaç milisaniyedir?`, ans: 3.1416, unit: 'ms', why: r`Periyot $2\pi/2000 = 3.14$ ms'dir.` } },
      { trap: '$\\cos(\\omega t)$ hesaplanırken hesap makinesi **radyan** moduna ayarlanmalıdır. $\\omega$ rad/s cinsinden olduğunda $\\omega t$ çarpımı radyan cinsindendir.' },
    ] },
    { title: 'Kosinüs ve sinüs toplamının tek bir kosinüsle yazılması', body: [
      r`Çözümler çoğu zaman $A\cos\omega t+B\sin\omega t$ biçiminde elde edilir. Bu ifade tek bir dalgaya karşılık gelir. Bunu göstermek için birlikte dönen iki ok kullanılır.`,
      tri,
      { derive: [
        [r`A\cos\omega t`, r`$\omega t$ açısındaki, $A$ uzunluğundaki okun yatay izdüşümüdür.`],
        [r`B\sin\omega t = B\cos(\omega t-90^\circ)`, 'Çeyrek tur geride olan, $B$ uzunluğundaki okun yatay izdüşümüdür.'],
        [r`M = \sqrt{A^2+B^2}`, 'İkinci ok birincinin ucuna yerleştirilir. Oklar birbirine dik olduğundan bileşke okun uzunluğu Pisagor teoremiyle bulunur.'],
        [r`\tan\varphi = \frac BA`, 'Bileşke ok, birinci oktan $\\varphi$ açısı kadar geridedir.'],
        [r`A\cos\omega t+B\sin\omega t = M\cos(\omega t-\varphi)`, 'Bileşke okun izdüşümü, iki okun izdüşümlerinin toplamına eşittir.'],
      ] },
      { trap: r`Hesap makinesinin verdiği $\varphi = \tan^{-1}(B/A)$ değeri yalnızca $A>0$ için doğrudur. $A$ negatifse sonuca 180° eklenmelidir.` },
      { ask: { q: r`$3\cos\omega t+4\sin\omega t$ ifadesi tek bir kosinüs olarak yazılabilir. Bu kosinüsün genliği kaçtır?`, ans: 5, unit: '', why: r`Genlik $\sqrt{3^2+4^2} = 5$'tir. Sonuç 7 değildir, çünkü iki dalga tepe değerine aynı anda ulaşmaz.` } },
    ] },
    { title: 'İkinci dereceden denklemin çözümü', body: [
      r`$s^2+2\alpha s+\omega_0^2 = 0$ denklemini sağlayan $s$ değerlerine ihtiyaç duyulacaktır. Çözüm, tam kareye tamamlama yöntemiyle bulunur.`,
      { derive: [
        [r`s^2+2\alpha s = -\omega_0^2`, 'Sabit terim sağ tarafa geçirilir.'],
        [r`s^2+2\alpha s+\alpha^2 = \alpha^2-\omega_0^2`, r`İki tarafa $\alpha^2$ eklenir.`],
        [r`(s+\alpha)^2 = \alpha^2-\omega_0^2`, r`Sol taraf tam karedir: $(s+\alpha)^2 = s^2+2\alpha s+\alpha^2$.`],
        [r`s = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}`, 'İki tarafın karekökü alınır. Kök pozitif veya negatif olabilir.'],
      ] },
      r`$(s-s_1)(s-s_2) = s^2-(s_1+s_2)s+s_1s_2$ açılımı denklemle karşılaştırılır. İki çözümün **toplamı** $-2\alpha$, **çarpımı** $\omega_0^2$'dir. Bu özellik, sonuçların hızlı bir biçimde denetlenmesini sağlar.`,
      { ask: { q: r`$s^2+7s+10=0$ denkleminin bir çözümü $-2$'dir. Diğer çözüm kaçtır?`, ans: -5, unit: '', why: 'Köklerin çarpımı 10, toplamı −7 olmalıdır.' } },
    ] },
    { title: 'Önceki derslerden: L ve C', body: [
      '- **Kondansatör.** $i = C\\,\\frac{dv}{dt}$; $i$ oku, $v$\'nin + ucundan girer. Gerilim ani olarak değişemez. Depolanan enerji $\\frac12Cv^2$\'dir. Bkz. [RC devrelerinde geçici durum](#/lesson/s6).\n- **İndüktör.** $v = L\\,\\frac{di}{dt}$; $i$ oku, $v$\'nin + ucundan girer. Akım ani olarak değişemez. Depolanan enerji $\\frac12Li^2$\'dir. Bkz. [İndüktörler ve RL devreleri](#/lesson/t1).\n- **DC kaynaklı bir devrede uzun süre sonra** kondansatör açık devre, indüktör kısa devre gibi davranır.\n- Bu elemanlardan yalnızca biri ve bir direnç bulunan devrede tek bir üstel terim oluşur. Bkz. [Birinci dereceden devreler](#/lesson/t2).',
    ] },
  ],
  sections: [
    { title: 'Yalnızca L ve C içeren devre: sönümsüz salınım', body: [
      r`Bir kondansatör $V_0$ gerilimine doldurulmuştur ve $t=0$ anında bir indüktöre bağlanmaktadır. Devrede hiç direnç yoktur.`,
      { fig: 'W 0,4 0,0\nS1 SW 0,0 4,0 state=closed name="S"\nL1 L 4,0 9,0 L name="" i="i"\nC1 C 9,0 9,4 C name="" v="v\u00a0"\nW 0,4 9,4', alt: 'Üst ucu artı olan v gerilimli C kondansatörü, L indüktörü ve kapalı bir anahtar tek bir çevre oluşturur. i akımı indüktörden geçerek kondansatörün üst levhasına girer.', cap: '$i$ okunun yönü, kondansatörün + ucundan girecek biçimde seçilmiştir. Gerçek akım başlangıçta ters yönde olduğundan $i$ önce negatif çıkar. Bu durum çözümü etkilemez.' },
      'Devrenin davranışı önce formül kullanılmadan incelenir.',
      '1. Kondansatör gerilimi indüktörün uçlarına uygulanır. İndüktör akımı ani olarak değişemediğinden sıfırdan başlayarak artar.\n2. Akım kondansatörü boşaltır. $v=0$ olduğunda akımı artıran bir gerilim kalmaz. Ancak akım bu anda en büyük değerindedir ve indüktör akımının ani olarak sıfırlanması mümkün değildir.\n3. Akım aynı yönde sürer ve kondansatörü **ters kutuplu** olarak doldurur.\n4. Akım sıfıra indiğinde kondansatör, ters işaretli olarak yeniden doludur. Ardından aynı olaylar ters yönde yinelenir.',
      { h: 'Devrenin denklemi' },
      { derive: [
        [r`L\,\frac{di}{dt}+v = 0`, 'Çevreye $i$ oku yönünde KGY uygulanır: önce indüktör gerilimi, sonra kondansatör gerilimi yazılır.'],
        [r`i = C\,\frac{dv}{dt}`, '$i$ oku, kondansatörün + ucundan girer.'],
        [r`\frac{di}{dt} = C\,\frac{d^2v}{dt^2}`, 'İki tarafın da türevi alınır. İkinci türev bu adımda ortaya çıkar.'],
        [r`LC\,\frac{d^2v}{dt^2}+v = 0`, 'Sonuç KGY denkleminde yerine yazılır.'],
        [r`\frac{d^2v}{dt^2} = -\frac{1}{LC}\,v`, 'Denklem düzenlenir. Sözlü ifadesi şöyledir: **eğri her zaman sıfıra doğru bükülür; sıfırdan uzaklaştıkça bükülme artar.**'],
      ], title: 'KGY\'den $v$ için tek bir denklemin elde edilmesi' },
      { h: 'Denklemi sağlayan eğri' },
      r`İkinci türevi, kendisinin negatif bir sabitle çarpımına eşit olan bir fonksiyon gereklidir. Kosinüs ve sinüs bu özelliğe sahiptir: $\frac{d^2}{dt^2}\cos\omega t = -\omega^2\cos\omega t$.`,
      { derive: [
        [r`v = A\cos\omega_0t+B\sin\omega_0t`, '$A$ ve $B$ serbest sabitler olmak üzere ikisinin toplamı denenir.'],
        [r`\frac{d^2v}{dt^2} = -\omega_0^2\,v`, 'Her terim aynı çarpanı alır; bu nedenle toplam da aynı çarpanı alır.'],
        [r`\omega_0^2 = \frac{1}{LC}`, 'Sonuç devre denklemiyle karşılaştırılır. Buradan frekans belirlenir.'],
        [r`v(0) = A = V_0`, r`$t=0$ anında kosinüs 1, sinüs 0'dır.`],
        [r`\frac{dv}{dt}(0) = \omega_0B = \frac{i(0)}{C} = 0`, '$v$\'nin başlangıçtaki eğimi, başlangıç akımıyla belirlenir. Bu devrede akım sıfırdır; dolayısıyla $B=0$ olur.'],
      ], title: 'Deneme çözümünün denetlenmesi' },
      { key: r`**Kayıpsız LC devresi**

$v(t) = V_0\cos\omega_0t$, burada $\omega_0 = \dfrac{1}{\sqrt{LC}}$

$\omega_0$, rad/s cinsinden **sönümsüz doğal frekanstır**. Periyot $T_0 = 2\pi\sqrt{LC}$'dir.` },
      r`Birim denetimi yapılabilir: $1\,\text{H}\cdot1\,\text{F} = \frac{\text{V\,s}}{\text{A}}\cdot\frac{\text{A\,s}}{\text{V}} = 1\,\text{s}^2$ olduğundan $\sqrt{LC}$'nin birimi saniyedir. Hesaplarda şu bağıntı kolaylık sağlar: H × µF = ms².`,
      { video: 'lc-energy' },
      { explore: { title: 'LC devresinin incelenmesi', live: false, params: [{ k: 'V', label: 'Başlangıç gerilimi $V_0$', min: 2, max: 20, step: 1, val: 12, unit: 'V' }, { k: 'L', label: 'İndüktans', min: 0.1, max: 2, step: 0.1, val: 0.5, unit: 'H' }, { k: 'C', label: 'Sığa (µF cinsinden)', min: 0.1, max: 2, step: 0.1, val: 0.5 }],
        read: p => { const w = 1e3 / Math.sqrt(p.L * p.C); return [[r`$\omega_0$`, Math.round(w) + ' rad/s'], ['Periyot', 2 * PI / w, 's'], ['En büyük akım', p.V * Math.sqrt(p.C * 1e-6 / p.L), 'A'], ['Enerji', .5 * p.C * 1e-6 * p.V * p.V, 'J']]; },
        plot: p => { const w = 1 / Math.sqrt(p.L * p.C), I = p.V * Math.sqrt(p.C / p.L); return { x: [0, 10], y: [-Math.max(p.V, I) * 1.1, Math.max(p.V, I) * 1.1], xl: 't (ms)', yl: 'V ve mA', alt: 'Kosinüs biçimindeki kondansatör gerilimi ve eksi sinüs biçimindeki akım', series: [{ name: '$v$ (V)', f: t => p.V * Math.cos(w * t), c: 1 }, { name: '$i$ (mA)', f: t => -I * Math.sin(w * t), c: 2 }] }; },
        note: () => 'Başlangıç gerilimi dalgaların genliğini değiştirir, periyodu değiştirmez. $L$ veya $C$ dört katına çıkarıldığında periyot iki katına çıkar.' } },
      { trap: r`$\omega_0$'ın birimi **radyan/saniyedir**. Saniyedeki salınım sayısı ise hertz cinsinden $f_0 = \omega_0/2\pi$'dir. Bu iki büyüklük karıştırılmamalıdır.` },
      { ask: { q: 'L = 0.2 H ve C = 5 µF olduğuna göre ω₀ kaç rad/s\'dir?', ans: 1000, unit: 'rad/s', why: r`$LC = 0.2\times5 = 1$ ms² olduğundan $\sqrt{LC} = 1$ ms ve $\omega_0 = 1000$ rad/s bulunur.` } },
    ] },
    { title: 'LC devresinde enerji alışverişi', body: [
      r`LC devresinde akım ve gerilim birbirine bağlıdır. $v = V_0\cos\omega_0t$ ifadesinden akım bulunur:`,
      { derive: [
        [r`i = C\,\frac{dv}{dt} = -\omega_0CV_0\sin\omega_0t`, 'Kosinüsün türevi alınır.'],
        [r`I_m = \omega_0CV_0 = V_0\sqrt{\frac CL}`, r`En büyük akım bulunur. $\omega_0 = 1/\sqrt{LC}$ yerine yazılır.`],
      ] },
      r`$\sqrt{L/C}$ büyüklüğünün birimi ohmdur. Bu büyüklük, gerilim genliğinin akım genliğine oranını verir: $V_0 = I_m\sqrt{L/C}$. İlerideki bölümlerde yeniden kullanılacaktır.`,
      { h: 'Enerjinin zamanla değişimi' },
      { derive: [
        [r`w_C = \tfrac12Cv^2 = \tfrac12CV_0^2\cos^2\omega_0t`, 'Kondansatörde depolanan enerji yazılır.'],
        [r`w_L = \tfrac12Li^2 = \tfrac12L\cdot\frac CLV_0^2\sin^2\omega_0t`, 'İndüktörde depolanan enerji yazılır. $L$ sadeleşir.'],
        [r`w_C+w_L = \tfrac12CV_0^2`, r`$\cos^2+\sin^2 = 1$ olduğundan toplam enerji zamanla değişmez. Çevrede enerjiyi ısıya dönüştüren bir eleman yoktur.`],
      ], title: 'Toplam enerjinin sabit olması' },
      { plot: { x: [0, PI], y: [0, 42], xl: 't (ms)', yl: 'enerji (µJ)', alt: 'Kondansatörde ve indüktörde depolanan enerji. Biri en büyük değerindeyken diğeri sıfırdır. Toplam enerji, 36 mikrojulde yatay bir doğrudur.', series: [{ name: 'kondansatörde', f: t => 36 * Math.cos(2 * t) ** 2, c: 1 }, { name: 'indüktörde', f: t => 36 * Math.sin(2 * t) ** 2, c: 2 }, { name: 'toplam', f: () => 36, c: 4, dash: 1 }] }, cap: r`$L = 0.5$ H, $C = 0.5$ µF, $V_0 = 12$ V için gerilimin bir periyodu. Bu sürede enerji **iki kez** indüktöre geçer ve kondansatöre geri döner.` },
      r`Birçok soruda diferansiyel denkleme gerek kalmadan yalnızca bu enerji dengesi yeterlidir. $v$ tepe değerindeyken $i=0$'dır ve enerjinin tamamı $C$'dedir. $i$ tepe değerindeyken $v=0$'dır ve enerjinin tamamı $L$'dedir.`,
      { key: r`**Dirençsiz devrede enerji korunumu ile kısa yol**

$\tfrac12Cv^2+\tfrac12Li^2 = \text{sabit}$. Buna göre aynı anda alınan her $v$ ve $i$ çifti için $V_m = \sqrt{v^2+\tfrac LC\,i^2}$ geçerlidir.` },
      { example: 'küçük kaynak gerilimi, büyük kondansatör gerilimi', text: 'Anahtar uzun süredir kapalıdır ve $t=0$ anında açılmaktadır. Kondansatör geriliminin en büyük değerini bulunuz.', fig2: 'V1 V 0,0 0,4 6 flip name=""\nR1 R 0,0 4,0 12\nS1 SW 4,0 7,0 state=closed name="S" show="t = 0"\nL1 L 7,0 7,4 0.1 i="i_L"\nW 7,0 11,0\nC1 C 11,0 11,4 10u v="v\u00a0"\nW 0,4 11,4', alt: '6 voltluk kaynak, 12 ohm, bir anahtar ve ardından alt düğüme paralel bağlı 0.1 henri ile 10 mikrofarad', steps: [
        ['**Anahtar açılmadan önce.** İndüktör kısa devredir; bu nedenle $v=0$\'dır. Kondansatör boştur.', r`i_L(0) = \frac{6}{12} = 0.5\ \text{A},\qquad v(0) = 0`],
        ['**Anahtar açıldıktan sonra.** Kaynak ve direnç devreden ayrılır. L ve C kendi aralarında bir çevre oluşturur. Enerjinin tamamı indüktördedir.', r`w = \tfrac12\times0.1\times0.5^2 = 12.5\ \text{mJ}`, 'L1 L 0,0 0,4 0.1 flip i="i_L"\nW 0,0 5,0\nC1 C 5,0 5,4 10u v="v\u00a0"\nW 0,4 5,4', 'Tek çevrede yalnızca indüktör ve kondansatör bulunur'],
        ['Gerilim tepe değerindeyken enerjinin tamamı kondansatördedir.', r`V_m = I\sqrt{\frac LC} = 0.5\sqrt{\frac{0.1}{10^{-5}}} = 50\ \text{V}`],
        ['$i_L$ akımı indüktörde aşağı doğru akmayı sürdürür. Çevrede kondansatör üzerinden **yukarı** doğru döner; dolayısıyla üst levhadan çıkar. Bu nedenle $v$ önce negatif olur.', r`v = -50\sin(1000t)\ \text{V}`],
      ] },
      '6 V\'luk bir kaynakla 50 V\'luk bir gerilim elde edilmiştir. Bu sonuç enerjinin korunumuna aykırı değildir: enerji indüktörde yavaş yavaş depolanmış ve ardından küçük sığalı bir kondansatöre aktarılmıştır.',
      { ask: { q: 'Dirençsiz bir LC devresinde gerilimin tepe değeri 10 V\'tur. Enerjinin yarısı indüktördeyken $v$\'nin büyüklüğü kaç volttur?', ans: 7.071, unit: 'V', why: r`Bu anda $\frac12Cv^2$ toplam enerjinin yarısıdır; buradan $v = 10/\sqrt2$ bulunur.` } },
    ] },
    { title: 'Dirençli devre: RLC denklemi', body: [
      'Her gerçek çevrenin bir direnci vardır. Bu durumda akım dirençten de geçer ve her salınımda enerjinin bir kısmı ısıya dönüşür.',
      { fig: RLC, alt: 'Seri RLC çevresi: R direnci, L indüktörü ve C kondansatörü. i akımı R ve L\'den geçerek C\'nin üst levhasına girer; v, C\'nin uçları arasındaki gerilimdir.', cap: 'Kaynaksız seri RLC devresi. Üç elemandan da aynı akım geçer.' },
      { derive: [
        [r`R\,i+L\,\frac{di}{dt}+v = 0`, 'Çevreye $i$ oku yönünde KGY uygulanır.'],
        [r`i = C\,\frac{dv}{dt},\qquad \frac{di}{dt} = C\,\frac{d^2v}{dt^2}`, 'Kondansatörden de aynı akım geçer.'],
        [r`LC\,\frac{d^2v}{dt^2}+RC\,\frac{dv}{dt}+v = 0`, 'Her iki ifade yerine yazılır.'],
        [r`\frac{d^2v}{dt^2}+\frac RL\,\frac{dv}{dt}+\frac{1}{LC}\,v = 0`, 'Denklem $LC$\'ye bölünür; böylece ilk terimdeki türev yalnız kalır.'],
        [r`\frac{d^2v}{dt^2}+2\alpha\,\frac{dv}{dt}+\omega_0^2\,v = 0`, r`İki katsayıya ad verilir. Elde edilen biçime **standart biçim** denir.`],
      ], title: 'KGY\'den standart biçimin elde edilmesi' },
      { key: r`**Seri RLC**

$\alpha = \dfrac{R}{2L}$ (sönüm katsayısı, s⁻¹ cinsinden), $\quad\omega_0 = \dfrac{1}{\sqrt{LC}}$ (rad/s cinsinden)` },
      r`$2\alpha$'daki 2 çarpanı, yalnızca sonraki formülleri sadeleştirmek için kullanılır. $\alpha$'nın birimi $\Omega/\text{H} = 1/\text{s}$'dir. Bazı kitaplarda bu birim Np/s olarak yazılır.`,
      { h: 'Çözümde iki serbest sabitin bulunması' },
      { derive: [
        [r`v_1,\;v_2\ \text{çözüm}\qquad \Rightarrow\; A_1v_1+A_2v_2\ \text{de çözüm}`, 'Toplam denklemde yerine yazılır. Toplamın türevi türevlerin toplamına eşittir; bu nedenle sol taraf $A_1\\cdot0+A_2\\cdot0 = 0$ olur.'],
        [r`\text{başlangıç: } v(0^+)\ \text{ve}\ i(0^+)`, 'Devrede enerji depolayan iki eleman bulunduğundan devrenin geçmişi **iki** sayıyla özetlenir. Bu iki değerin sağlanması için iki serbest sabit gerekir.'],
      ] },
      { h: 'Çözümün tekliği' },
      'Denklemin başka bir çözümü yoktur. Bu, yalnızca enerji kullanılarak kısaca kanıtlanabilir.',
      { derive: [
        [r`w = \tfrac12Cv^2+\tfrac12Li^2`, 'Depolanan enerji yazılır. Bu enerji hiçbir zaman negatif olamaz.'],
        [r`\frac{dw}{dt} = v\cdot C\frac{dv}{dt}+i\cdot L\frac{di}{dt}`, 'Karenin türevi kuralı uygulanır.'],
        [r`= v\,i+i\,(-Ri-v) = -R\,i^2`, 'Eleman bağıntıları ve KGY yerine yazılır. Depolanan enerjinin azalma hızı, $R$\'de ısıya dönüşen güce eşittir. Bu nedenle enerji hiçbir zaman artamaz.'],
        [r`d = v_{\text{biri}}-v_{\text{diğeri}}`, 'Başlangıç değerleri aynı olan iki çözüm bulunduğu varsayılsın. Bunların farkı da bir çözümdür ve sıfır gerilim ile sıfır akımla, dolayısıyla sıfır enerjiyle başlar.'],
        [r`w_d = 0\ \text{her zaman}`, 'Enerji artamaz ve negatif olamaz. Bu nedenle fark her an sıfırdır ve iki çözüm aynıdır.'],
      ], title: 'Çözümün başlangıç değerleriyle belirlenmesi' },
      'Sonuç olarak, bir fonksiyon hangi yolla bulunmuş olursa olsun, denklemi ve iki başlangıç değerini sağlıyorsa **tek** çözümdür.',
      { h: r`$e^{st}$ biçiminde çözüm` },
      'Birinci ve ikinci türevi kendisiyle aynı biçimde olan bir fonksiyon aranır. Bu durumda üç terim her an birbirini götürebilir. Üstel fonksiyon bu özelliğe sahiptir.',
      { derive: [
        [r`v = A\,e^{st}`, 'Bilinmeyen bir $s$ sayısı içeren deneme çözümü yazılır.'],
        [r`s^2Ae^{st}+2\alpha\,sAe^{st}+\omega_0^2Ae^{st} = 0`, 'Her türev alma işlemi bir $s$ çarpanı getirir.'],
        [r`(s^2+2\alpha s+\omega_0^2)\,Ae^{st} = 0`, r`Ortak çarpan parantez dışına alınır. Bu çarpan ($A\ne0$ için) hiçbir zaman sıfır olmaz.`],
        [r`s^2+2\alpha s+\omega_0^2 = 0`, 'Bu nedenle parantezin içi sıfır olmalıdır. Elde edilen denkleme **karakteristik denklem** denir.'],
        [r`s_{1,2} = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}`, 'Denklemin iki kökü yazılır.'],
      ], title: 'Karakteristik denklem' },
      'Diferansiyel denklem, ikinci dereceden bir cebirsel denkleme dönüşmüştür. Çözümün biçimi, karekök içindeki ifadenin işaretine bağlıdır.',
      { table: [['Durum', 'Koşul', 'Çözümün biçimi'], ['**Aşırı sönümlü**', r`$\alpha>\omega_0$`, 'iki gerçel kök, sönen iki üstel terim'], ['**Kritik sönümlü**', r`$\alpha=\omega_0$`, 'bir çift katlı kök'], ['**Az sönümlü**', r`$\alpha<\omega_0$`, 'karekökün içi negatif, gerçel kök yok: sönümlü salınım']] },
      { video: 'damping' },
      { trap: r`$2\alpha$ ve $\omega_0^2$ belirlenmeden önce denklem, $\frac{d^2v}{dt^2}$'nin katsayısı **1** olacak biçimde yazılmalıdır. Ortadaki terimin katsayısının $\alpha$ değil, $2\alpha$ olduğuna dikkat edilmelidir.` },
      { ask: { q: 'Seri bir devrede R = 400 Ω, L = 0.1 H ve C = 1 µF\'dır. Devre hangi sönüm durumundadır?', options: ['Aşırı sönümlü', 'Kritik sönümlü', 'Az sönümlü'], answer: 2, why: r`$\alpha = 400/0.2 = 2000$ s⁻¹ ve $\omega_0 = 1/\sqrt{10^{-7}} = 3162$ rad/s bulunur. Buna göre $\alpha<\omega_0$'dır.`, wrong: [r`$\alpha = R/2L$ ve $\omega_0 = 1/\sqrt{LC}$ değerlerini hesaplayıp karşılaştırınız.`, r`Bunun için tam olarak $\alpha = \omega_0$ olması gerekir.`] } },
    ] },
    { title: 'Aşırı sönümlü durum: iki üstel terim', body: [
      r`$\alpha>\omega_0$ olduğunda iki farklı gerçel kök vardır. $\sqrt{\alpha^2-\omega_0^2}$, $\alpha$'dan küçük olduğundan her iki kök de negatiftir. Köklerin her biri bir çözüm verir; bu çözümlerin toplamı da bir çözümdür.`,
      { eq: r`v(t) = A_1e^{s_1t}+A_2e^{s_2t}` },
      { h: 'İki sabitin bulunması' },
      { derive: [
        [r`v(0^+) = A_1+A_2`, '$t=0$ anında her iki üstel terim de 1\'dir.'],
        [r`\frac{dv}{dt}(0^+) = s_1A_1+s_2A_2`, 'Önce türev alınır, ardından $t=0$ yazılır.'],
        [r`\frac{dv}{dt}(0^+) = \frac{i(0^+)}{C}`, 'Bu değer devreden bulunur: $v$\'nin eğimi, kondansatör akımının $C$\'ye bölümüdür. Kondansatör akımı indüktör akımına eşittir ve bu akım ani olarak değişemez.'],
      ], title: '$A_1$ ve $A_2$ için iki denklem' },
      { example: 'büyük direnç değeri', text: 'Kondansatör 12 V\'a doldurulmuştur ve devrede akım yoktur. $t=0$ anında çevre kapatılmaktadır. $v(t)$ ve $i(t)$\'yi bulunuz. Sonraki bölümlerde aynı devre kullanılacak, yalnızca $R$ değiştirilecektir.', fig2: 'W 0,4 0,0\nR1 R 0,0 4,0 2.5k i="i"\nL1 L 4,0 8,0 0.5\nC1 C 8,0 8,4 0.5u v="v\u00a0"\nW 0,4 8,4', alt: '2.5 kiloohm, 0.5 henri ve 0.5 mikrofaraddan oluşan çevre', steps: [
        ['Karakteristik denklemin iki parametresi hesaplanır.', r`\alpha = \frac{2500}{2\times0.5} = 2500\ \text{s}^{-1},\qquad \omega_0^2 = \frac{1}{0.25\times10^{-6}} = 4\times10^6`],
        [r`$\omega_0 = 2000$ rad/s, $\alpha$'dan küçüktür; devre aşırı sönümlüdür. Kökler:`, r`s = -2500\pm\sqrt{6.25-4}\times10^3 \qquad = -2500\pm1500`],
        ['Buna göre', r`s_1 = -1000\ \text{s}^{-1},\qquad s_2 = -4000\ \text{s}^{-1}`],
        ['Başlangıç değeri uygulanır.', r`A_1+A_2 = 12`],
        ['Başlangıç eğimi bulunur. İndüktör akımı ani olarak değişemediğinden $0^+$ anında akım sıfırdır.', r`-1000A_1-4000A_2 = 0\qquad \Rightarrow\;A_1 = -4A_2`],
        ['İki denklem birlikte çözülür.', r`A_2 = -4,\qquad A_1 = 16`],
        ['Gerilim ifadesi yazılır.', r`v = 16\,e^{-1000t}-4\,e^{-4000t}\ \text{V}`],
        [r`Akım, $i = C\frac{dv}{dt}$ bağıntısından bulunur. İki terimin katsayıları mutlak değerce eşit çıkar.`, r`i = -8\,(e^{-1000t}-e^{-4000t})\ \text{mA}`],
        ['Sağlama: $t=0$ anında $v = 12$ V ve $i = 0$ elde edilir. Akım negatiftir; yani beklendiği gibi + levhadan çıkar.'],
      ] },
      { plot: { x: [0, 5], y: [-5, 17], xl: 't (ms)', yl: 'v (V)', alt: 'Gerilim 12 volttan yatay olarak başlar ve söner. Bu eğri, 16\'dan başlayan yavaş bir üstel ile eksi 4\'ten başlayan hızlı bir negatif üstelin toplamıdır.', series: [{ name: '$v$', f: t => 16 * E(-t) - 4 * E(-4 * t), c: 1 }, { name: 'yavaş bileşen', f: t => 16 * E(-t), c: 2, dash: 1 }, { name: 'hızlı bileşen', f: t => -4 * E(-4 * t), c: 3, dash: 1 }] }, cap: 'Hızlı bileşen yaklaşık 1 ms sonra ihmal edilebilir hâle gelir. Bundan sonra yalnızca yavaş bileşen etkilidir.' },
      { h: 'Yavaş ve hızlı bileşenler' },
      r`Sıfıra daha yakın olan kök **yavaş** bileşene aittir. Bu bileşenin zaman sabiti $1/|s_1|$'dir ve burada 1 ms'dir. Sönmenin toplam süresini bu bileşen belirler. Hızlı bileşen yalnızca eğrinin başlangıcını etkiler: indüktör akımı başlangıçta sıfır olduğundan $v$ yatay olarak başlar.`,
      { derive: [
        [r`s_1s_2 = \omega_0^2`, 'Köklerin çarpımı yazılır.'],
        [r`|s_1|<\omega_0<|s_2|`, 'İki farklı pozitif sayının çarpımı $\\omega_0^2$ ise bunlardan biri $\\omega_0$\'dan küçük, diğeri büyüktür.'],
        [r`R\uparrow\;\Rightarrow\;|s_1|\downarrow`, r`$|s_1|+|s_2| = 2\alpha$ toplamı artarken çarpım değişmez. Bu nedenle kökler birbirinden uzaklaşır ve yavaş bileşen daha da yavaşlar.`],
      ], title: 'Direncin artmasının yavaşlatıcı etkisi' },
      r`Çok büyük $R$ değerlerinde yavaş kök yaklaşık $-\frac{1}{RC}$'dir; bu, RC devresinin köküdür. Hızlı kök ise yaklaşık $-\frac RL$'dir; bu da RL devresinin köküdür.`,
      { trap: r`$A_1$ ve $A_2$ yalnızca başlangıç değerinden bulunamaz, çünkü tek bir denklem iki bilinmeyeni belirlemez. $0^+$ anındaki eğim de her zaman gereklidir.` },
      { ask: { q: r`$v = 9e^{-200t}-3e^{-600t}$ V olduğuna göre $t=0$ anında $\frac{dv}{dt}$ kaçtır?`, ans: 0, unit: 'V/s', why: r`Eğim $-1800+1800 = 0$ bulunur. Demek ki bu devrenin başlangıç akımı sıfırdır.` } },
    ] },
    { title: 'Kritik sönümlü durum: çift katlı kök', body: [
      r`Bu durumda $\alpha = \omega_0$'dır ve $s = -\alpha$ çift katlı köktür. Yalnızca tek sabitli bir üstel terim, $e^{-\alpha t}$ elde edilir. İki başlangıç değerini sağlamak için bu yeterli değildir; ikinci bir çözüm daha bulunmalıdır.`,
      { h: 'Sönme çarpanının ayrılması' },
      r`$v = e^{-\alpha t}\,u(t)$ yazılır; burada $u$ yeni bir bilinmeyen fonksiyondur. Bu yazım her zaman mümkündür, çünkü $u = v\,e^{\alpha t}$ olarak tanımlanabilir. $u$'nun sağladığı denklem aranmaktadır. Sonuç bir sonraki bölümde de kullanılacağından işlem **her** $\alpha$ değeri için yapılır. Burada üs işareti türevi gösterir: $u' = \frac{du}{dt}$.`,
      { derive: [
        [r`v' = e^{-\alpha t}\,(u'-\alpha u)`, 'Çarpım kuralı uygulanır.'],
        [r`v'' = e^{-\alpha t}\,(u''-2\alpha u'+\alpha^2u)`, r`Çarpım kuralı bir kez daha uygulanır: parantezin türevi $u''-\alpha u'$'dür; $e^{-\alpha t}$'nin türevi ise $-\alpha(u'-\alpha u)$ terimini verir.`],
        [r`v''+2\alpha v'+\omega_0^2v = 0`, 'Üç satır devre denkleminde yerine yazılır ve ortak $e^{-\\alpha t}$ çarpanı sadeleştirilir.'],
        [r`u''-2\alpha u'+\alpha^2u+2\alpha u'-2\alpha^2u+\omega_0^2u = 0`, 'Bütün terimler açık olarak yazılır.'],
        [r`u''+(\omega_0^2-\alpha^2)\,u = 0`, r`$u'$ içeren terimler birbirini götürür. **Sönme terimi denklemden kalkar.**`],
      ], title: '$u$ için elde edilen denklem' },
      r`$\alpha = \omega_0$ için denklem en basit biçimini alır: $u'' = 0$. $u$'nun eğimi hiç değişmez; dolayısıyla $u$ bir **doğrudur**.`,
      { key: r`**Kritik sönümlü** ($\alpha = \omega_0$)

$v(t) = (B_1+B_2t)\,e^{-\alpha t}$` },
      '$t$ çarpanı buradan kaynaklanır: çözüm, bir doğru ile sönme çarpanının çarpımıdır.',
      { h: 'İkinci yaklaşım: birbirine yaklaşan iki kök' },
      r`Birbirine çok yakın iki kök ele alınsın. $\dfrac{e^{s_1t}-e^{s_2t}}{s_1-s_2}$ ifadesi iki üstel terimin doğrusal birleşimi olduğundan bir çözümdür. $s_2$, $s_1$'e yaklaştırıldığında bu kesir $e^{st}$'nin $s$'ye göre türevine, yani $t\,e^{st}$'ye yaklaşır. Buna göre yeni çözüm, önceki iki çözümün farkının limitidir.`,
      { h: 'Sabitlerin bulunması' },
      { derive: [
        [r`v(0^+) = B_1`, '$t=0$ yazılır.'],
        [r`\frac{dv}{dt}(0^+) = B_2-\alpha B_1`, 'Çarpım kuralı uygulanır, ardından $t=0$ yazılır.'],
        [r`B_2 = \frac{dv}{dt}(0^+)+\alpha\,v(0^+)`, 'Denklem $B_2$ için çözülür.'],
      ] },
      { example: 'direnç tam 2 kΩ', text: 'Önceki devrede $R = 2$ kΩ alınmaktadır. $L = 0.5$ H, $C = 0.5$ µF, $v(0) = 12$ V\'tur ve başlangıç akımı sıfırdır.', steps: [
        ['Sönüm katsayısı ile doğal frekans eşittir.', r`\alpha = \frac{2000}{1} = 2000\ \text{s}^{-1} = \omega_0`],
        ['Birinci sabit bulunur.', r`B_1 = 12\ \text{V}`],
        ['İkinci sabit bulunur. Başlangıç eğimi sıfırdır.', r`B_2 = 0+2000\times12 = 24\,000\ \text{V/s}`],
        ['Sabitler yerine yazılır.', r`v = (12+24\,000\,t)\,e^{-2000t}\ \text{V}`],
        [r`1 ms anındaki değer: $(12+24)e^{-2}$.`, r`v(1\ \text{ms}) = 4.87\ \text{V}`],
      ] },
      { plot: { x: [0, 5], y: [0, 13], xl: 't (ms)', yl: 'v (V)', alt: '12 volttan başlayan kritik sönümlü eğri ile aşırı sönümlü eğrinin karşılaştırılması. Kritik sönümlü eğri sıfıra daha erken yaklaşır.', series: [{ name: '$R = 2$ kΩ, kritik', f: t => (12 + 24 * t) * E(-2 * t), c: 2 }, { name: '$R = 2.5$ kΩ, aşırı sönümlü', f: t => 16 * E(-t) - 4 * E(-4 * t), c: 1 }] } },
      r`Verilen $L$ ve $C$ için **salınım yapmadan sıfıra en hızlı yaklaşan** tepki, kritik sönümlü tepkidir. Direnç daha büyükse yavaş kök $|s_1|$, $\omega_0$'dan küçük olur ve sönme uzar. Direnç daha küçükse gerilim sıfırdan geçerek salınım yapar.`,
      { trap: r`$t$ çarpanı $v$'nin sınırsız büyümesine yol açmaz. $e^{-\alpha t}$'nin azalması, herhangi bir doğrunun artmasından daha hızlıdır. $t = 10/\alpha$ anında $\alpha t\,e^{-\alpha t}$ çarpımı 0.0005'e inmiştir.` },
      { ask: { q: r`Kritik sönümlü bir devrede $\alpha = 100$ s⁻¹, $v(0^+) = 5$ V ve $\frac{dv}{dt}(0^+) = -200$ V/s'dir. $B_2$ kaçtır?`, ans: 300, unit: 'V/s', why: r`$B_2 = -200+100\times5 = 300$ V/s.` } },
    ] },
    { title: 'Az sönümlü durum: genliği azalan kosinüs', body: [
      r`Bu durumda $\alpha<\omega_0$'dır. Karekök içindeki sayı negatif olduğundan gerçel kök yoktur. Çözüme karmaşık sayılar kullanılmadan devam edilebilir. Bunun için $u$'nun denklemi yeniden ele alınır:`,
      { eq: r`u''+(\omega_0^2-\alpha^2)\,u = 0,\qquad v = e^{-\alpha t}u` },
      r`Burada $\omega_0^2-\alpha^2$ **pozitiftir**. Bu nedenle denklem, bu derste ilk olarak incelenen LC devresinin denklemiyle aynıdır; yalnızca frekans farklıdır.`,
      { derive: [
        [r`\omega_d = \sqrt{\omega_0^2-\alpha^2}`, r`Yeni frekansa **sönümlü frekans** denir; birimi rad/s'dir.`],
        [r`u''+\omega_d^2\,u = 0`, 'LC devresinin denklemi elde edilir.'],
        [r`u = B_1\cos\omega_dt+B_2\sin\omega_dt`, 'Bu denklem 1. bölümde çözülmüştü.'],
        [r`v = e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)`, 'Sönme çarpanı yeniden eklenir.'],
      ], title: 'Denklemin LC denklemine indirgenmesi' },
      { key: r`**Az sönümlü** ($\alpha<\omega_0$)

$v(t) = e^{-\alpha t}\left(B_1\cos\omega_dt+B_2\sin\omega_dt\right)$, burada $\omega_d = \sqrt{\omega_0^2-\alpha^2}$` },
      r`Direncin iki etkisi vardır. $e^{-\alpha t}$ çarpanıyla salınımların genliğini azaltır. Ayrıca salınımları biraz yavaşlatır, çünkü $\omega_d$, $\omega_0$'dan küçüktür.`,
      { h: 'Sabitlerin bulunması' },
      { derive: [
        [r`v(0^+) = B_1`, 'Kosinüs 1, sinüs 0 olur.'],
        [r`\frac{dv}{dt}(0^+) = -\alpha B_1+\omega_dB_2`, 'Çarpım kuralı uygulanır. $t=0$ anında parantezin türevi $\\omega_dB_2$\'dir.'],
        [r`B_2 = \frac{\frac{dv}{dt}(0^+)+\alpha\,v(0^+)}{\omega_d}`, 'Denklem $B_2$ için çözülür.'],
      ] },
      { example: 'direnç 1.2 kΩ', text: 'Aynı devrede $R = 1.2$ kΩ alınmaktadır. $L = 0.5$ H, $C = 0.5$ µF, $v(0) = 12$ V\'tur ve başlangıç akımı sıfırdır.', steps: [
        ['Sönüm katsayısı.', r`\alpha = \frac{1200}{1} = 1200\ \text{s}^{-1}<\omega_0 = 2000`],
        ['Sönümlü frekans.', r`\omega_d = \sqrt{2000^2-1200^2} = 1600\ \text{rad/s}`],
        ['Sabitler bulunur.', r`B_1 = 12,\qquad B_2 = \frac{0+1200\times12}{1600} = 9`],
        ['Gerilim ifadesi yazılır.', r`v = e^{-1200t}(12\cos1600t+9\sin1600t)\ \text{V}`],
        [r`Çözüm tek bir kosinüsle yazılır: $M = \sqrt{12^2+9^2} = 15$ ve $\tan\varphi = \frac9{12}$.`, r`v = 15\,e^{-1200t}\cos(1600t-36.9^\circ)\ \text{V}`],
        ['Gerilimin ilk sıfır olduğu an bulunur: kosinüs, açısı 90° olduğunda sıfırdır; buradan $1600t = 126.9^\\circ = 2.214$ rad elde edilir.', r`t = 1.38\ \text{ms}`],
      ] },
      { explore: { title: 'Direncin sönüme etkisi', live: false, text: '$L = 0.5$ H, $C = 0.5$ µF, $v(0) = 12$ V. Eğri formüllerle değil, devreyi küçük zaman adımlarıyla çözen sayısal bir yöntemle elde edilmiştir.', alt: 'R, 0.5 henri ve 0.5 mikrofaraddan oluşan seri çevre', params: [{ k: 'R', label: 'Direnç', min: 0, max: 6000, step: 100, val: 600, unit: 'Ω' }],
        circuit: p => `W 0,4 0,0
R1 R 0,0 4,0 ${p.R || '0.001'} show="${BCC.eng(p.R, 'Ω')}"
L1 L 4,0 8,0 0.5
C1 C 8,0 8,4 0.5u v="v "
W 0,4 8,4`,
        read: p => { const a = p.R, d = a * a - 4e6; return [[r`$\alpha$`, a + ' s⁻¹'], [r`$\omega_0$`, '2000 rad/s'], d > 0 ? ['Kökler', `${Math.round(-a + Math.sqrt(d))} ve ${Math.round(-a - Math.sqrt(d))} s⁻¹`.replace(/-/g, '−')] : d === 0 ? ['Kök', '−2000 s⁻¹, çift katlı'] : [r`$\omega_d$`, Math.round(Math.sqrt(-d)) + ' rad/s'], ['Durum', d > 0 ? 'aşırı sönümlü' : d === 0 ? 'kritik sönümlü' : a ? 'az sönümlü' : 'sönümsüz']]; },
        plot: p => { const q = run(loop(p.R || 1e-3, .5, 5e-7, 12), .01, 800), a = p.R / 1e3, M = a < 2 ? 12 * 2 / Math.sqrt(4 - a * a) : 0, se = [{ name: '$v$', pts: pts(q.t, q.v), c: 1 }]; if (a && a < 1.7) se.push({ name: 'zarf', f: t => M * E(-a * t), c: 2, dash: 1 }, { f: t => -M * E(-a * t), c: 2, dash: 1 }); return { x: [0, 10], y: [-14, 14], xl: 't (ms)', yl: 'v (V)', alt: 'Seçilen direnç için kondansatör geriliminin zamana göre grafiği', series: se }; },
        note: p => p.R > 2000 ? 'Devre aşırı sönümlüdür. R daha da artırılırsa sönme uzar.' : p.R === 2000 ? 'Devre tam olarak kritik sönümlüdür. Salınım yapmadan sıfıra en hızlı yaklaşan tepki budur.' : p.R ? 'Devre az sönümlüdür. Kesikli eğriler zarfı gösterir: $\\pm M\\,e^{-\\alpha t}$.' : 'Direnç olmadığında salınım sonsuza dek sürer.' } },
      { iso: 'ringing', ratio: '3/2', alt: 'Bir bobin, bir kondansatör ve bir sönüm düğmesi içeren, osiloskop ekranına bağlı bir kutu. Düğme çevrildikçe ekrandaki eğri değişir.', cap: 'Sönüm düğmesini çeviriniz ve eğrinin uzun süren salınımdan salınımsız, yavaş bir azalmaya geçişini inceleyiniz. Salınımın sona erdiği sınır konumunu bulunuz.' },
      { trap: r`Kosinüste $t$'nin katsayısı $\omega_0$ değil, $\omega_d$'dir. Küçük sönümde bu iki değer birbirine çok yakındır. Bu devrede ise 1600 ve 2000'dir; yanlış değer kullanılırsa hesaplanan bütün süreler yanlış çıkar.` },
      { ask: { q: r`$\omega_0 = 500$ rad/s ve $\alpha = 300$ s⁻¹ olduğuna göre $\omega_d$ kaç rad/s'dir?`, ans: 400, unit: 'rad/s', why: r`$\sqrt{500^2-300^2} = 400$.` } },
    ] },
    { title: 'Anahtarlamalı bir devrenin tam çözümü', body: [
      'Sorularda çoğunlukla bir anahtar konum değiştirir ve iki başlangıç değerinin devreden bulunması gerekir. İzlenecek yol her zaman aynıdır.',
      { key: r`**Yöntem: kaynaksız ikinci dereceden devre**

1. **Anahtarlamadan önce** ($t=0^-$): C açık devre, L kısa devredir. $v_C(0^-)$ ve $i_L(0^-)$ bulunur. Her iki değer de anahtarlama anında değişmez.
2. **Anahtarlamadan sonra**: yeni devre çizilir. $\alpha$ ve $\omega_0$ bulunup karşılaştırılır ve çözümün biçimi belirlenir.
3. **Başlangıç değerleri**: $v(0^+) = v_C(0^-)$ ve $\frac{dv}{dt}(0^+) = \frac{i_C(0^+)}{C}$. $i_C(0^+)$, bilinen $i_L$ kullanılarak KAY'dan bulunur.
4. **Sabitler** bu iki değerden hesaplanır.` },
      { table: [['Durum', 'Biçim', 'Sabitler'], ['aşırı', r`$A_1e^{s_1t}+A_2e^{s_2t}$`, r`$A_1+A_2 = v_0$, $\;s_1A_1+s_2A_2 = v_0'$`], ['kritik', r`$(B_1+B_2t)\,e^{-\alpha t}$`, r`$B_1 = v_0$, $\;B_2 = v_0'+\alpha v_0$`], ['az', r`$e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)$`, r`$B_1 = v_0$, $\;B_2 = (v_0'+\alpha v_0)/\omega_d$`]] },
      r`Burada $v_0$, $v(0^+)$'yı; $v_0'$ ise $\frac{dv}{dt}(0^+)$'yı gösterir.`,
      { example: 'başlangıçta her iki elemanda da enerji bulunan devre', text: 'Anahtar uzun süredir kapalıdır ve $t=0$ anında açılmaktadır. $v(t)$\'yi bulunuz.', fig2: 'V1 V 0,0 0,6 20 flip name=""\nR1 R 0,0 4,0 800\nS1 SW 4,0 7,0 state=closed name="S" show="t = 0"\nC1 C 7,0 7,6 0.5u v="v\u00a0"\nW 7,0 12,0\nL1 L 12,0 12,3 0.5 i="i_L"\nR2 R 12,3 12,6 1.2k\nW 0,6 12,6', alt: '20 voltluk kaynak, 800 ohm ve kapalı bir anahtar üzerinden bir düğüme bağlıdır. Bu düğüm ile alt düğüm arasında iki kol vardır: 0.5 mikrofarad ve 1.2 kiloohm ile seri 0.5 henri.', steps: [
        ['**Anahtar açılmadan önce.** Kondansatör açık devre, indüktör kısa devredir. Her iki dirençten de aynı akım geçer.', r`i_L(0) = \frac{20}{2000} = 10\ \text{mA},\qquad v(0) = 10\times1.2 = 12\ \text{V}`, 'V1 V 0,0 0,4 20 flip name=""\nR1 R 0,0 5,0 800\nCo OPEN 5,0 5,4 v="v"\nW 5,0 9,0\nR2 R 9,0 9,4 1.2k i="i_L"\nW 0,4 9,4', 'Anahtarlamadan önce: kondansatör açık devre, indüktör kısa devre'],
        ['**Anahtar açıldıktan sonra.** Kaynak devreden ayrılır. C, L ve $R_2$ tek bir çevre oluşturur. Bu, seri bir RLC devresidir.', r`\alpha = \frac{1200}{2\times0.5} = 1200\ \text{s}^{-1},\qquad \omega_0 = 2000\ \text{rad/s}`, 'C1 C 0,0 0,4 0.5u flip v="\u00a0v"\nL1 L 0,0 6,0 0.5 i="i_L" iat=b\nR2 R 6,0 6,4 1.2k\nW 0,4 6,4', 'Anahtarlamadan sonra: kondansatör, indüktör ve 1.2 kiloohm tek çevrededir; i_L artı levhadan çıkar'],
        ['Devre az sönümlüdür; sönümlü frekans önceki örnektekiyle aynıdır.', r`\omega_d = 1600\ \text{rad/s}`],
        ['**Başlangıç değerleri.** $i_L$ ani olarak değişmez ve 10 mA\'dir. Bu akım + levhadan çıktığından kondansatör akımı $-10$ mA\'dir.', r`\frac{dv}{dt}(0^+) = \frac{-0.01}{0.5\times10^{-6}} = -20\,000\ \text{V/s}`],
        ['**Sabitler.**', r`B_1 = 12,\qquad B_2 = \frac{-20\,000+1200\times12}{1600} = -3.5`],
        ['Sonuç yazılır.', r`v = e^{-1200t}(12\cos1600t-3.5\sin1600t)\ \text{V}`],
        [r`Çözüm tek bir kosinüsle yazılır: $M = \sqrt{12^2+3.5^2} = 12.5$. $B_2$ negatif olduğundan açı da negatiftir.`, r`v = 12.5\,e^{-1200t}\cos(1600t+16.3^\circ)\ \text{V}`],
        ['Başlangıç değeriyle sağlama yapılır: $12.5\\cos16.3^\\circ = 12.0$ V.'],
      ] },
      r`Bu sonuç, önceki bölümdeki örnekle karşılaştırılabilir. Çevre ve başlangıç gerilimi aynı olduğu hâlde eğri farklıdır, çünkü indüktörün başlangıç akımı sıfır değildir. $\alpha$ ve $\omega_d$ **devre elemanlarına**, sabitler ise **başlangıç değerlerine** bağlıdır.`,
      { trap: r`En sık yapılan hata, $\frac{dv}{dt}(0^+)$'nın işaretinde yapılır. İndüktör akımının + levhaya girdiği mi, yoksa bu levhadan çıktığı mı belirlenmelidir. Akım çıkıyorsa $v$ azalır, dolayısıyla eğim negatiftir.` },
      { trap: r`Devrenin anahtarlamadan önce kalıcı durumda olması, $\frac{dv}{dt}(0^+)$'nın sıfır olmasını gerektirmez. $0^-$ anında kondansatör akımı sıfırdır. $0^+$ anında ise herhangi bir değer alabilir, çünkü kondansatör akımı ani olarak değişebilir.` },
      { ask: { q: 'C = 2 µF\'lık bir kondansatörün gerilimi 10 V\'tur. $0^+$ anında + levhasından 6 mA\'lik indüktör akımı çıkmaktadır ve kondansatöre başka bir eleman bağlı değildir. $0^+$ anında dv/dt kaçtır?', ans: -3, unit: 'V/ms', why: r`$-6\,\text{mA}/2\,\mu\text{F} = -3000$ V/s $= -3$ V/ms.` } },
    ] },
    { title: 'Paralel RLC devresi', body: [
      'Bu devrede üç eleman aynı iki düğüm arasına bağlıdır. Elemanların ortak bir gerilimi ($v$) ve üç farklı akımı vardır.',
      { fig: 'R1 R 0,0 0,4 R name="" flip i="i_R"\nW 0,0 10,0\nL1 L 5,0 5,4 L name="" i="i_L"\nC1 C 10,0 10,4 C name="" v="v\u00a0" i="i_C"\nW 0,4 10,4', alt: 'İki düğüm arasında paralel bağlı R, L ve C; ortak gerilim v ve aşağı yönlü i_R, i_L, i_C akımları' },
      { derive: [
        [r`i_R+i_L+i_C = 0`, 'Üst düğüme KAY uygulanır. Devrede kaynak yoktur.'],
        [r`\frac vR+i_L+C\,\frac{dv}{dt} = 0`, 'Ohm yasası ve kondansatörün akım-gerilim bağıntısı yazılır.'],
        [r`\frac1R\,\frac{dv}{dt}+\frac{di_L}{dt}+C\,\frac{d^2v}{dt^2} = 0`, '$i_L$\'yi yok etmek için denklemin iki tarafının türevi alınır.'],
        [r`\frac{di_L}{dt} = \frac vL`, 'İndüktörün akım-gerilim bağıntısı yazılır.'],
        [r`\frac{d^2v}{dt^2}+\frac{1}{RC}\,\frac{dv}{dt}+\frac{1}{LC}\,v = 0`, 'Bağıntılar yerine yazılır ve denklem $C$\'ye bölünür.'],
      ], title: 'KAY\'dan standart biçimin elde edilmesi' },
      { key: r`**Paralel RLC**

$\alpha = \dfrac{1}{2RC}$, $\quad\omega_0 = \dfrac{1}{\sqrt{LC}}$. Denklem aynı standart biçimdedir. Bu nedenle üç sönüm durumu ve sabitler için verilen bütün formüller burada da geçerlidir.` },
      { h: 'Dualite' },
      'Bu sonuç hesap yapılmadan da yazılabilir. Seri devre için doğru olan bir ifadede sol sütundaki terimler sağ sütundaki karşılıklarıyla değiştirilirse paralel devre için doğru olan bir ifade elde edilir. Bu özelliğe **dualite** denir.',
      { table: [['Seri devre', 'Paralel devre'], ['tek akım $i$', 'tek gerilim $v$'], ['KGY', 'KAY'], ['$L$', '$C$'], ['$C$', '$L$'], ['$R$', '$1/R$'], [r`$\alpha = \dfrac{R}{2L}$`, r`$\alpha = \dfrac{1/R}{2C} = \dfrac{1}{2RC}$`]] },
      { h: 'Direncin sönüme etkisi' },
      r`Seri devrede **büyük** $R$, sönümü artırır. Paralel devrede ise **küçük** $R$ sönümü artırır, çünkü büyük akım çeker. Bu durum iki uç değerle kolayca hatırlanabilir: $R=0$ olan seri devre ve $R=\infty$ olan paralel devre, dirençsiz LC devresine eşdeğerdir.`,
      { h: 'Başlangıç eğimi' },
      { eq: r`\frac{dv}{dt}(0^+) = \frac{i_C(0^+)}{C} = -\frac{1}{C}\left(\frac{v(0^+)}{R}+i_L(0^+)\right)` },
      'Kondansatör, diğer iki elemanın akımını da karşılamak zorundadır. Seri devreden farklı olarak, $i_L(0)=0$ olsa bile eğim sıfır değildir, çünkü dirençten hemen akım geçmeye başlar.',
      { example: 'az sönümlü paralel devre', text: 'Kondansatör 10 V\'a doldurulmuştur. Anahtar $t=0$ anında kapanmaktadır. $v(t)$\'yi ve $v=0$ olduğu ilk anı bulunuz.', fig2: 'C1 C 0,0 0,4 0.25u flip v="\u00a0v"\nS1 SW 0,0 4,0 state=open name="S" show="t = 0"\nR1 R 4,0 4,4 500\nW 4,0 9,0\nL1 L 9,0 9,4 0.16 i="i_L"\nW 0,4 9,4', alt: '0.25 mikrofarad, kapanan bir anahtar ve ardından paralel bağlı 500 ohm ile 0.16 henri', steps: [
        ['Sönüm katsayısı ve doğal frekans hesaplanır.', r`\alpha = \frac{1}{2\times500\times0.25\times10^{-6}} = 4000\ \text{s}^{-1},\qquad \omega_0 = \frac{1}{\sqrt{4\times10^{-8}}} = 5000`],
        ['Devre az sönümlüdür.', r`\omega_d = \sqrt{5000^2-4000^2} = 3000\ \text{rad/s}`],
        ['Başlangıç değerleri belirlenir. $i_L = 0$\'dır, ancak direnç kondansatörden $10/500 = 20$ mA çeker.', r`\frac{dv}{dt}(0^+) = -\frac{0.02}{0.25\times10^{-6}} \qquad = -80\,000\ \text{V/s}`],
        ['Sabitler bulunur.', r`B_1 = 10,\qquad B_2 = \frac{-80\,000+40\,000}{3000} = -13.33`],
        ['Sonuç.', r`v = e^{-4000t}(10\cos3000t-13.33\sin3000t)\ \text{V}`],
        ['$\\tan3000t = 10/13.33 = 0.75$ olduğunda gerilim sıfırdır; buradan $3000t = 0.6435$ bulunur.', r`t = 0.2145\ \text{ms}`],
      ] },
      { trap: r`Paralel devrede $\alpha = R/2L$ kullanılmamalıdır. $R = 500$ Ω ve $L = 0.16$ H için bu formül 4000 yerine 1563 verir. Önce elemanların akımının mı (seri), geriliminin mi (paralel) ortak olduğu belirlenmelidir.` },
      { ask: { q: 'Aşırı sönümlü bir paralel RLC devresinin salınım yapması için ne yapılmalıdır?', options: ['R büyütülmelidir', 'R küçültülmelidir', 'R\'nin etkisi yoktur'], answer: 0, why: r`$R$ arttığında $\alpha = 1/2RC$ azalır.`, wrong: ['', 'Bu ifade seri devre için doğrudur. Paralel devrede küçük R daha büyük akım çeker ve sönümü artırır.', r`$\alpha$, $R$'yi içerir.`] } },
    ] },
    { title: 'Kritik direnç ve salınım eğrisinden değer okuma', body: [
      { h: 'Kritik direnç' },
      { derive: [
        [r`\frac{R}{2L} = \frac{1}{\sqrt{LC}}\;\Rightarrow\; R_{cr} = 2\sqrt{\frac LC}`, r`**Seri devre.** $\alpha = \omega_0$ yazılır ve denklem $R$ için çözülür. $R<R_{cr}$ ise devre salınım yapar.`],
        [r`\frac{1}{2RC} = \frac{1}{\sqrt{LC}}\;\Rightarrow\; R_{cr} = \frac12\sqrt{\frac LC}`, r`**Paralel devre.** $R>R_{cr}$ ise devre salınım yapar.`],
      ] },
      r`Sonuçta yine $\sqrt{L/C}$ büyüklüğü yer alır. Aynı $L$ ve $C$ için seri devrenin kritik direnci, paralel devreninkinin dört katıdır.`,
      { h: 'Osiloskop eğrisinden elde edilen bilgiler' },
      'Osiloskop ekranında sönümlü salınım yapan bir gerilim görüldüğünde, bu eğriden aşağıdaki büyüklükler bulunabilir.',
      { plot: { x: [0, 3], y: [-10, 12], xl: 't (ms)', yl: 'v (V)', alt: 'Sönümlü salınım yapan gerilim; tepe değerleri 0\'da 10 volt, 0.5 milisaniyede 6 volt ve 1 milisaniyede 3.6 volttur', series: [{ name: '$v$', f: t => 10 * E(-1.0217 * t) * (Math.cos(4 * PI * t) + 1.0217 / (4 * PI) * Math.sin(4 * PI * t)), c: 1 }, { name: 'zarf', f: t => 10.033 * E(-1.0217 * t), c: 2, dash: 1 }], marks: [{ x: 0, y: 10, label: '10 V' }, { x: .5, y: 6, label: '6 V', side: 't' }, { x: 1, y: 3.6, label: '3.6 V', side: 't' }] }, cap: 'Ardışık tepeler arasındaki süre 0.5 ms\'dir.' },
      { derive: [
        [r`T_d = \frac{2\pi}{\omega_d}`, 'Ardışık iki tepe arasındaki süre ölçülür. Bu süreden $\\omega_d$ bulunur.'],
        [r`v(t+T_d) = e^{-\alpha(t+T_d)}\,(\dots) \qquad = e^{-\alpha T_d}\,v(t)`, 'Bir periyot sonra kosinüs ve sinüs aynı değerleri alır. Yalnızca sönme çarpanı değişmiştir. Bu özellik **her** $t$ için geçerlidir.'],
        [r`\frac{\text{sonraki tepe}}{\text{bu tepe}} = e^{-\alpha T_d}`, 'Buna göre her tepe değeri, bir öncekinin aynı çarpanla küçülmüş hâlidir. Bu orana **çevrim başına sönme** denir.'],
        [r`\alpha = \frac{1}{T_d}\,\ln\frac{V_1}{V_2}`, 'İki tarafın logaritması alınır.'],
        [r`\omega_0 = \sqrt{\omega_d^2+\alpha^2}`, r`$\omega_d^2 = \omega_0^2-\alpha^2$ bağıntısından bulunur.`],
      ], title: 'Eğriden devre elemanlarının bulunması' },
      { example: 'bilinmeyen devre elemanları', text: 'Yukarıdaki eğri, $C = 0.1$ µF olan bir seri RLC devresine aittir. $L$ ve $R$\'yi bulunuz.', steps: [
        ['Periyot 0.5 ms\'dir.', r`\omega_d = \frac{2\pi}{0.5\ \text{ms}} = 12\,566\ \text{rad/s}`],
        ['Ardışık tepelerin oranı $6/10$ ve $3.6/6$\'dır. İki oran eşittir; dolayısıyla sönme çarpanı sabittir.', r`\alpha = \frac{\ln(10/6)}{0.5\ \text{ms}} = 1022\ \text{s}^{-1}`],
        ['Sönümsüz doğal frekans hesaplanır.', r`\omega_0 = \sqrt{12\,566^2+1022^2} = 12\,608\ \text{rad/s}`],
        ['İndüktans bulunur.', r`L = \frac{1}{\omega_0^2C} \qquad = \frac{1}{1.590\times10^8\times10^{-7}} = 62.9\ \text{mH}`],
        ['Direnç bulunur.', r`R = 2\alpha L = 2\times1022\times0.0629 = 129\ \Omega`],
      ] },
      r`Ölçüm $n$ periyot üzerinden yapılırsa $\alpha = \frac{1}{nT_d}\ln\frac{V_1}{V_{n+1}}$ bağıntısı kullanılır. Bu yöntem daha doğru sonuç verir. Depolanan enerji $v^2$ ile orantılı olduğundan tepe anlarındaki enerji her çevrimde $e^{-2\alpha T_d}$ çarpanıyla azalır. Bu örnekte çarpan $0.6^2 = 0.36$'dır; yani her çevrimde enerjinin %64'ü kaybolur.`,
      { explore: { title: 'Salınım eğrisinin eleman değerleriyle değişimi', live: false, text: 'Seri devrede $C = 0.1$ µF ve $v(0) = 10$ V\'tur. Tepe değerinin her çevrimde yarıya indiği bir sönme elde etmeye çalışınız.', params: [{ k: 'R', label: 'Direnç', min: 10, max: 1000, step: 10, val: 100, unit: 'Ω' }, { k: 'L', label: 'İndüktans', min: 10, max: 200, step: 5, val: 60, unit: 'mH' }],
        read: p => { const L = p.L * 1e-3, a = p.R / 2 / L, w2 = 1 / (L * 1e-7) - a * a, w = Math.sqrt(Math.max(w2, 0)); return w2 > 0 ? [['Periyot', 2 * PI / w, 's'], [r`$\alpha$`, Math.round(a) + ' s⁻¹'], ['Ardışık tepelerin oranı', E(-a * 2 * PI / w).toFixed(3)], [r`$R_{cr}$`, 2 * Math.sqrt(L / 1e-7), 'Ω']] : [['Durum', 'salınım yok'], [r`$\alpha$`, Math.round(a) + ' s⁻¹'], [r`$R_{cr}$`, 2 * Math.sqrt(L / 1e-7), 'Ω']]; },
        plot: p => { const q = run(loop(p.R, p.L * 1e-3, 1e-7, 10), .003, 1200); return { x: [0, 3], y: [-11, 11], xl: 't (ms)', yl: 'v (V)', alt: 'Kondansatör geriliminin sönümlü salınımı', series: [{ pts: pts(q.t, q.v), c: 1 }] }; },
        note: () => 'Ardışık tepelerin oranı üç değere de bağlıdır. Görülebilen salınımların sayısı, yaklaşık olarak $e^{-\\alpha t}$ çok küçülünceye kadar tamamlanan çevrimlerin sayısıdır.' } },
      { trap: 'Süre, bir tepeden **sonraki tepeye** kadar ölçülmelidir. Bir tepe ile onu izleyen çukur arasındaki süre yalnızca yarım periyottur.' },
      { trap: r`Bu yolla bulunan $R$, çevrenin toplam direncidir. Bobinin sargı direnci de bu değere dahildir.` },
      { ask: { q: 'Sönümlü salınım yapan bir gerilimin ardışık iki tepe değeri 8 V ve 2 V, aralarındaki süre 1 ms\'dir. α kaçtır?', ans: 1386, unit: 's⁻¹', why: r`$\ln4/1\,\text{ms} = 1386$ s⁻¹.` } },
    ] },
  ],
  recall: [
    ['İkinci türev neyi gösterir?', 'Eğimin nasıl değiştiğini gösterir. Pozitif ise eğri yukarı, negatif ise aşağı doğru bükülür. Sıfır ise eğri bir doğrudur.'],
    ['Kayıpsız LC devresinin denklemi', r`$\frac{d^2v}{dt^2} = -\frac{1}{LC}v$`],
    ['Başlangıç gerilimi $V_0$, başlangıç akımı sıfır olan LC devresinin çözümü', r`$v = V_0\cos\omega_0t$, burada $\omega_0 = \frac{1}{\sqrt{LC}}$`],
    ['Başlangıç gerilimi $V_0$ olan bir LC devresinde en büyük akım', r`$I_m = V_0\sqrt{C/L}$; bu sonuç $\frac12CV_0^2 = \frac12LI_m^2$ eşitliğinden bulunur.`],
    ['Kaynaksız ikinci dereceden bir devrenin standart denklemi', r`$v''+2\alpha v'+\omega_0^2v = 0$`],
    ['Seri RLC devresinde α ve ω₀', r`$\alpha = \frac{R}{2L}$, $\omega_0 = \frac{1}{\sqrt{LC}}$`],
    ['Paralel RLC devresinde α ve ω₀', r`$\alpha = \frac{1}{2RC}$, $\omega_0 = \frac{1}{\sqrt{LC}}$`],
    ['Karakteristik denklem ve kökleri', r`$s^2+2\alpha s+\omega_0^2 = 0$, $\;s = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}$`],
    ['Aşırı sönümlü: koşul ve biçim', r`$\alpha>\omega_0$: $\;A_1e^{s_1t}+A_2e^{s_2t}$`],
    ['Kritik sönümlü: koşul ve biçim', r`$\alpha=\omega_0$: $\;(B_1+B_2t)e^{-\alpha t}$`],
    ['Az sönümlü: koşul ve biçim', r`$\alpha<\omega_0$: $\;e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)$, $\;\omega_d = \sqrt{\omega_0^2-\alpha^2}$`],
    ['Kritik sönümlü çözümdeki $t$ çarpanı nereden kaynaklanır?', r`$v = e^{-\alpha t}u$ yazıldığında $u'' = 0$ elde edilir; dolayısıyla $u$ bir doğrudur.`],
    ['Hangi iki başlangıç değeri gereklidir ve bunlar nasıl bulunur?', r`$v(0^+) = v_C(0^-)$ ve $\frac{dv}{dt}(0^+) = i_C(0^+)/C$ değerleri gereklidir. $i_C$, ani olarak değişmeyen $i_L$ kullanılarak KAY'dan bulunur.`],
    ['Kritik direnç', r`Seri devrede $2\sqrt{L/C}$, paralel devrede $\frac12\sqrt{L/C}$'dir.`],
    ['Sönümlü salınım eğrisinden α nasıl bulunur?', r`Ardışık iki tepe değerinden $\alpha = \frac{1}{T_d}\ln\frac{V_1}{V_2}$ bağıntısıyla bulunur.`],
    ['R arttığında sönüm artar mı, azalır mı?', 'Seri devrede artar, paralel devrede azalır.'],
  ],
  formulas: [
    ['Sönümsüz doğal frekans', r`\omega_0 = \frac{1}{\sqrt{LC}}`, 'Seri ve paralel devrede geçerlidir.'],
    ['Seri devrede sönüm katsayısı', r`\alpha = \frac{R}{2L}`, 'R, L ve C\'den aynı akım geçer.'],
    ['Paralel devrede sönüm katsayısı', r`\alpha = \frac{1}{2RC}`, 'R, L ve C\'nin gerilimi ortaktır.'],
    ['Karakteristik kökler', r`s_{1,2} = -\alpha\pm\sqrt{\alpha^2-\omega_0^2}`, 'Toplamları −2α, çarpımları ω₀²\'dir.'],
    ['Aşırı sönümlü', r`v = A_1e^{s_1t}+A_2e^{s_2t}`, 'α > ω₀.'],
    ['Kritik sönümlü', r`v = (B_1+B_2t)\,e^{-\alpha t}`, r`α = ω₀. $B_1 = v_0$, $B_2 = v_0'+\alpha v_0$.`],
    ['Az sönümlü', r`v = e^{-\alpha t}(B_1\cos\omega_dt+B_2\sin\omega_dt)`, r`α < ω₀. $B_1 = v_0$, $B_2 = (v_0'+\alpha v_0)/\omega_d$.`],
    ['Sönümlü frekans', r`\omega_d = \sqrt{\omega_0^2-\alpha^2}`, 'Yalnızca az sönümlü durumda geçerlidir.'],
    ['Başlangıç eğimi', r`\frac{dv}{dt}(0^+) = \frac{i_C(0^+)}{C}`, 'i_C, + levhaya giren kondansatör akımıdır.'],
    ['Kritik direnç', r`R_{cr} = 2\sqrt{\tfrac LC}\ \text{(seri)},\; \tfrac12\sqrt{\tfrac LC}\ \text{(paralel)}`, 'Seri devre bu değerin altında, paralel devre üstünde salınım yapar.'],
    ['Çevrim başına sönme', r`\frac{V_2}{V_1} = e^{-\alpha T_d},\; T_d = \frac{2\pi}{\omega_d}`, 'Ardışık tepe değerleri.'],
    ['Kayıpsız devrede enerji korunumu', r`\tfrac12CV_m^2 = \tfrac12LI_m^2`, 'Yalnızca R = 0 için geçerlidir.'],
  ],
  problems: [
    { level: 1, title: 'Dirençsiz LC devresi', text: '2 µF\'lık bir kondansatör 10 V\'a doldurulmuştur ve $t=0$ anında 5 mH\'lik ideal bir indüktöre bağlanmaktadır.',
      fig: 'C1 C 0,0 0,4 2u flip v="\u00a0v"\nS1 SW 0,0 4,0 state=open name="S" show="t = 0"\nL1 L 4,0 4,4 5m\nW 0,4 4,4', alt: '2 mikrofaradlık kondansatör, anahtar ve 5 milihenrilik indüktörden oluşan tek çevre',
      ask: [{ q: '$\\omega_0$\'ı bulunuz.', ans: 10000, unit: 'rad/s' }, { q: 'En büyük akımı bulunuz.', ans: 200, unit: 'mA' }, { q: 'Kondansatörün ilk kez boşaldığı anı bulunuz.', ans: 157.1, unit: 'µs' }],
      hints: ['En büyük akımı bulmak için iki elemandaki en büyük enerjileri eşitleyiniz.', 'Kondansatörün dolu durumdan boş duruma geçmesi çeyrek periyot sürer.'],
      steps: [['Doğal frekans hesaplanır.', r`\omega_0 = \frac{1}{\sqrt{5\times10^{-3}\times2\times10^{-6}}} \qquad = \frac{1}{10^{-4}} = 10^4\ \text{rad/s}`], ['Enerjinin tamamı indüktöre aktarılır.', r`\tfrac12CV_0^2 = \tfrac12LI_m^2\;\Rightarrow\;I_m \qquad = 10\sqrt{\frac{2\times10^{-6}}{5\times10^{-3}}} = 0.2\ \text{A}`], [r`$\cos\omega_0t = 0$ eşitliği ilk kez $\omega_0t = \pi/2$ için sağlanır.`, r`t = \frac{\pi/2}{10^4} = 157\ \mu\text{s}`]],
      check_note: r`$I_m = \omega_0CV_0 = 10^4\times2\times10^{-6}\times10 = 0.2$ A.`,
      check: () => { const q = run(loop(1e-6, 5e-3, 2e-6, 10), 9e-4, 9000), z = cross(q.t, q.v, 0, 1), z3 = cross(q.t, q.v, 0, 3); return [2 * PI / (z3 - z), Math.max(...q.i.map(Math.abs)) * 1e3, z * 1e6]; } },
    { level: 1, title: 'Sönüm durumunun belirlenmesi', text: 'Kaynaksız bir seri devrede $R = 300$ Ω, $L = 50$ mH ve $C = 2$ µF\'dır.',
      ask: [{ q: r`$\alpha$'yı bulunuz.`, ans: 3000, unit: 's⁻¹' }, { q: r`$\omega_0$'ı bulunuz.`, ans: 3162, unit: 'rad/s' }, { q: 'Devrenin sönüm durumunu belirleyiniz.', options: ['Aşırı sönümlü', 'Kritik sönümlü', 'Az sönümlü'], answer: 2, why: r`$\alpha<\omega_0$'dır; ancak iki değer birbirine çok yakındır.` }, { q: 'Devrenin kritik sönümlü olması için gereken $R$ değerini bulunuz.', ans: 316.2, unit: 'Ω' }],
      hints: [r`Seri devre için $\alpha = R/2L$ ve $\omega_0 = 1/\sqrt{LC}$ bağıntılarını kullanınız.`],
      steps: [['Sönüm katsayısı.', r`\alpha = \frac{300}{2\times0.05} = 3000\ \text{s}^{-1}`], ['Doğal frekans hesaplanır.', r`\omega_0 = \frac{1}{\sqrt{0.05\times2\times10^{-6}}} \qquad = \frac{1}{\sqrt{10^{-7}}} = 3162\ \text{rad/s}`], [r`$\alpha$, $\omega_0$'dan biraz küçüktür. Devre az sönümlüdür, ancak salınım çok zayıftır.`], ['Kritik direnç hesaplanır.', r`R_{cr} = 2\sqrt{\frac{0.05}{2\times10^{-6}}} \qquad = 2\times158.1 = 316\ \Omega`]],
      check: () => { const g = R => { const q = run(loop(R, .05, 2e-6, 10), 1e-3, 1000); return fit(q.t, q.v, 150, 500); }, [a, w2] = g(300); return [a, Math.sqrt(w2), a * a > w2 ? 0 : 2, bis(200, 400, R => { const [x, y] = g(R); return x * x < y; })]; } },
    { level: 1, title: 'Karakteristik köklerden çözüm', text: r`Bir gerilim, $t$ saniye cinsinden olmak üzere $\frac{d^2v}{dt^2}+5000\,\frac{dv}{dt}+4\times10^6\,v = 0$ denklemini sağlamaktadır. Başlangıçta $v(0) = 6$ V ve $\frac{dv}{dt}(0) = 0$'dır.`,
      ask: [{ q: 'İki kökten yavaş olanı $s_1$ ile gösterilmektedir. Bu kökü bulunuz.', ans: -1000, unit: 's⁻¹' }, { q: 'Yavaş üstel terimin katsayısını bulunuz.', ans: 8, unit: 'V' }, { q: '1 ms anındaki $v$ gerilimini bulunuz.', ans: 2.906, unit: 'V' }],
      hints: ['Karakteristik denklemi yazınız ve toplamı −5000, çarpımı 4 000 000 olan iki sayıyı bulunuz.', r`$A_1+A_2 = 6$ ve $s_1A_1+s_2A_2 = 0$ denklemlerini kullanınız.`],
      steps: [['Karakteristik denklem.', r`s^2+5000s+4\times10^6 = 0`], ['Denklem çarpanlarına ayrılır.', r`(s+1000)(s+4000) = 0`], ['Sıfıra daha yakın olan kök, yavaş bileşenin köküdür.', r`s_1 = -1000,\qquad s_2 = -4000\ \text{s}^{-1}`], ['Başlangıç değeri ve başlangıç eğimi uygulanır.', r`A_1+A_2 = 6,\qquad A_1+4A_2 = 0`], ['Denklemler taraf tarafa çıkarılır.', r`A_2 = -2,\qquad A_1 = 8`], ['1 ms anındaki değer hesaplanır.', r`v = 8\,e^{-1}-2\,e^{-4} \qquad = 2.943-0.037 = 2.906\ \text{V}`]],
      check: () => { const q = run(loop(5000, 1, .25e-6, 6), 8e-3, 8000), v = q.v, s1 = Math.log(v[7000] / v[6000]) / 1e-3; return [s1, v[7000] * E(-s1 * 7e-3), v[1000]]; } },
    { level: 2, title: 'Seri RLC devresinde akımın en büyük değeri', text: 'Anahtar uzun süredir kapalıdır ve $t=0$ anında açılmaktadır.',
      fig: 'V1 V 0,0 0,6 24 flip name=""\nR1 R 0,0 4,0 1k\nS1 SW 4,0 7,0 state=closed at=0 name="S" show="t = 0"\nR2 R 7,0 7,6 3k\nL1 L 7,0 12,0 0.5 i="i"\nC1 C 12,0 12,6 0.4u v="v\u00a0"\nW 0,6 12,6\nGND 0,6', alt: '24 voltluk kaynak, 1 kiloohm ve kapalı bir anahtar üzerinden bir düğüme bağlıdır. Bu düğüm ile toprak arasında 3 kiloohm ve ona paralel olarak 0.4 mikrofaradla seri 0.5 henri vardır.',
      ask: [{ q: 'Anahtar açılmadan hemen önceki $v$ gerilimini bulunuz.', ans: 18, unit: 'V' }, { q: r`Anahtar açıldıktan sonraki $\alpha$ değerini bulunuz.`, ans: 3000, unit: 's⁻¹' }, { q: '$t = 1$ ms anındaki $v$ gerilimini bulunuz.', ans: 8.247, unit: 'V' }, { q: 'Akımın büyüklüğünün en fazla olduğu anı bulunuz.', ans: 0.4024, unit: 'ms' }, { q: 'Bu andaki akımın büyüklüğünü bulunuz.', ans: 4.815, unit: 'mA' }],
      hints: ['Anahtar açılmadan önce kondansatör açık devredir; bu nedenle $L$\'den akım geçmez.', 'Anahtar açıldıktan sonra $R_2$, L ve C tek bir çevre oluşturur.', 'Akım, eğiminin sıfır olduğu anda en büyük değerini alır.'],
      steps: [
        ['**Anahtar açılmadan önce.** $L$ ve C\'den akım geçmez. $v$, gerilim bölücüyle bulunur.', r`v(0) = 24\times\frac{3}{1+3} = 18\ \text{V},\qquad i(0) = 0`],
        ['**Anahtar açıldıktan sonra.** Kaynak devreden ayrılır. Geriye $R_2$\'yi içeren tek bir çevre, yani bir seri devre kalır.', r`\alpha = \frac{3000}{2\times0.5} = 3000\ \text{s}^{-1},\qquad \omega_0^2 = \frac{1}{0.2\times10^{-6}} = 5\times10^6`, 'R2 R 0,0 0,4 3k flip\nL1 L 0,0 5,0 0.5 i="i"\nC1 C 5,0 5,4 0.4u v="v\u00a0"\nW 0,4 5,4', '3 kiloohm, 0.5 henri ve 0.4 mikrofaraddan oluşan çevre'],
        [r`$\omega_0 = 2236<3000$ olduğundan devre aşırı sönümlüdür.`, r`s = -3000\pm\sqrt{9-5}\times10^3 \qquad = -1000,\ -5000`],
        ['Sabitler bulunur. $0^+$ anında akım sıfırdır; bu nedenle $v$\'nin eğimi de sıfırdır.', r`A_1+A_2 = 18,\qquad A_1+5A_2 = 0`],
        ['Denklemler çözülür.', r`A_2 = -4.5,\qquad A_1 = 22.5`],
        ['1 ms anındaki gerilim hesaplanır.', r`v = 22.5\,e^{-1}-4.5\,e^{-5} \qquad = 8.277-0.030 = 8.247\ \text{V}`],
        [r`Akım, $i = C\frac{dv}{dt}$ bağıntısından bulunur.`, r`i = -9\,(e^{-1000t}-e^{-5000t})\ \text{mA}`],
        ['Parantezin türevi şu durumda sıfırdır:', r`1000\,e^{-1000t} = 5000\,e^{-5000t}\qquad \Rightarrow\;e^{4000t} = 5`],
        ['Buna göre', r`t = \frac{\ln5}{4000} = 0.402\ \text{ms}`],
        ['Bulunan an yerine yazılır. Eksi işareti, akımın her an + levhadan çıktığını gösterir.', r`|i| = 9\,(0.6687-0.1337) \qquad = 4.815\ \text{mA}`],
      ],
      check_note: r`Akımın en büyük olduğu anda indüktör gerilimi sıfırdır; bu nedenle $v$, $R_2|i|$'ye eşit olmalıdır: $3\times4.815 = 14.45$ V. Gerilim ifadesinden de $22.5\times0.6687-4.5\times0.1337 = 14.44$ V bulunur.`,
      check: ({ sim }) => { const s = sim().tran({ T: 6e-3, n: 12000 }), v = s.frames.map(f => f.vd('C1')), i = s.i('L1'), e = ext(s.t, i); const s1 = Math.log(v[12000] / v[10000]) / 1e-3, w2 = 1 / (.5 * .4e-6), s2 = w2 / s1; return [sim().dc().vd('C1'), -(s1 + s2) / 2, v[2000], e[0] * 1e3, Math.abs(e[1])* 1e3]; } },
    { level: 2, title: 'İndüktör akımıyla başlayan paralel RLC devresi', text: 'Anahtar uzun süredir kapalıdır ve $t=0$ anında açılmaktadır.',
      fig: 'V1 V 0,0 0,4 12 flip name=""\nR1 R 0,0 4,0 600\nS1 SW 4,0 7,0 state=closed at=0 name="S" show="t = 0"\nR2 R 7,0 7,4 500\nW 7,0 15,0\nL1 L 11,0 11,4 0.5 i="i_L"\nC1 C 15,0 15,4 0.5u v="v\u00a0"\nW 0,4 15,4\nGND 0,4', alt: '12 volt, 600 ohm, kapalı anahtar ve ardından paralel bağlı 500 ohm, 0.5 henri ile 0.5 mikrofarad',
      ask: [{ q: 'Anahtar açılmadan hemen önceki $i_L$ akımını bulunuz.', ans: 20, unit: 'mA' }, { q: 'Anahtar açıldıktan sonra devrenin sönüm durumunu belirleyiniz.', options: ['Aşırı sönümlü', 'Kritik sönümlü', 'Az sönümlü'], answer: 1, why: r`$\alpha = \omega_0 = 2000$.` }, { q: r`$0^+$ anındaki $\frac{dv}{dt}$ değerini bulunuz.`, ans: -40, unit: 'V/ms' }, { q: '$v$\'nin en negatif değerini bulunuz.', ans: -7.358, unit: 'V' }],
      hints: ['Anahtar açılmadan önce indüktör kısa devredir; $R_2$ ve C\'nin uçlarını kısa devre eder.', 'Anahtar açıldıktan sonra devre paraleldir: $\\alpha = 1/2RC$.', r`$v(0)=0$ olduğunda kritik sönümlü çözüm $B_2\,t\,e^{-\alpha t}$ biçimine indirgenir.`],
      steps: [
        ['**Anahtar açılmadan önce.** İndüktör kısa devredir; bu nedenle $v=0$\'dır ve $R_2$\'den akım geçmez.', r`i_L(0) = \frac{12}{600} = 20\ \text{mA},\qquad v(0) = 0`],
        ['**Anahtar açıldıktan sonra.** Üç eleman aynı iki düğüm arasında paralel bağlıdır.', r`\alpha = \frac{1}{2\times500\times0.5\times10^{-6}} \qquad = 2000\ \text{s}^{-1}`, 'R2 R 0,0 0,4 500 flip\nW 0,0 10,0\nL1 L 5,0 5,4 0.5 i="i_L"\nC1 C 10,0 10,4 0.5u v="v\u00a0"\nW 0,4 10,4', '500 ohm, 0.5 henri ve 0.5 mikrofaraddan oluşan paralel devre'],
        ['Doğal frekans hesaplanır.', r`\omega_0 = \frac{1}{\sqrt{0.25\times10^{-6}}} \qquad = 2000\ \text{rad/s}`],
        ['İki değer eşittir; devre kritik sönümlüdür.'],
        ['**Başlangıç değerleri.** $v=0$ olduğundan dirençten akım geçmez. İndüktörün 20 mA\'lik akımının tamamını kondansatör sağlar.', r`\frac{dv}{dt}(0^+) = -\frac{0.02}{0.5\times10^{-6}} \qquad = -40\,000\ \text{V/s} = -40\ \text{V/ms}`],
        ['Sabitler $B_1 = 0$ ve $B_2 = -40\\,000$ bulunur.', r`v = -40\,000\,t\,e^{-2000t}\ \text{V}`],
        ['Eğim sıfıra eşitlenir: $1-2000t = 0$.', r`t = 0.5\ \text{ms}`],
        ['Bulunan an yerine yazılır.', r`v = -20\,e^{-1} = -7.36\ \text{V}`],
      ],
      check_note: 'Bütün kaynak gerilimleri pozitif olduğu hâlde bulunan gerilim negatiftir, çünkü indüktör, akımını üst düğümden çeker.',
      check: ({ sim }) => { const s = sim().tran({ T: 4e-3, n: 8000 }), v = s.frames.map(f => f.vd('C1')), e = ext(s.t, v), over = v.some(x => x > 1e-6); const tm = e[0]; /* critical: peak at 1/alpha with alpha = w0 */ return [sim().dc().i('L1') * 1e3, over ? 2 : Math.abs(tm * 2000 - 1) < .002 ? 1 : 0, slope0(s.t, v) / 1e3, e[1]]; } },
    { level: 2, title: 'Osiloskop eğrisinden R ve C\'nin bulunması', text: 'Bir kutunun içinde seri RLC devresi vardır. Devrenin indüktansının 100 mH olduğu bilinmektedir. Kondansatör, akım sıfırken $t=0$ anında boşalmaya bırakılmakta ve osiloskopta aşağıdaki gerilim eğrisi görülmektedir.',
      plot: { x: [0, 8], y: [-8, 10], xl: 't (ms)', yl: 'v (V)', alt: 'Sönümlü salınım yapan gerilim. Tepe değerleri 0\'da 8 volt, 2 milisaniyede 4 volt, 4 milisaniyede 2 volttur.', series: [{ f: t => 8 * E(-.34657 * t) * (Math.cos(PI * t) + .34657 / PI * Math.sin(PI * t)) }], marks: [{ x: 0, y: 8, label: '8 V' }, { x: 2, y: 4, label: '4 V' }, { x: 4, y: 2, label: '2 V' }] },
      ask: [{ q: r`$\alpha$'yı bulunuz.`, ans: 346.6, unit: 's⁻¹' }, { q: '$R$\'yi bulunuz.', ans: 69.31, unit: 'Ω' }, { q: '$C$\'yi bulunuz.', ans: 1.001, unit: 'µF' }, { q: 'Zarfın, başlangıç değerinin %1\'ine indiği anı bulunuz.', ans: 13.29, unit: 'ms' }],
      hints: ['Ardışık iki tepenin oranından $\\alpha$\'yı, aralarındaki süreden $\\omega_d$\'yi bulunuz.', r`$\omega_0^2 = \omega_d^2+\alpha^2$.`],
      steps: [
        ['Tepe değerleri her 2 ms\'de yarıya iner.', r`\alpha = \frac{\ln2}{2\ \text{ms}} = 346.6\ \text{s}^{-1}`],
        ['Seri devre için $\\alpha = R/2L$ bağıntısı kullanılır.', r`R = 2\alpha L = 2\times346.6\times0.1 \qquad = 69.3\ \Omega`],
        ['Periyot 2 ms\'dir.', r`\omega_d = \frac{2\pi}{2\ \text{ms}} = 3142\ \text{rad/s}`],
        ['Sönümsüz doğal frekans hesaplanır.', r`\omega_0^2 = 3142^2+346.6^2 \qquad = 9.990\times10^6`],
        ['Sığa hesaplanır.', r`C = \frac{1}{\omega_0^2L} \qquad = \frac{1}{9.990\times10^6\times0.1} = 1.001\ \mu\text{F}`],
        [r`Zarf için $e^{-\alpha t} = 0.01$ yazılır.`, r`t = \frac{\ln100}{\alpha} = \frac{4.605}{346.6} = 13.3\ \text{ms}`],
      ],
      check_note: '1/100 oranı, 1/64 (altı yarılanma, 12 ms) ile 1/128 (yedi yarılanma, 14 ms) arasındadır. Bulunan 13.3 ms bu aralıktadır.',
      check: () => { /* adjust R and C until the simulated trace has its next maximum of 4 V at 2 ms */ let R = 50, C = .9e-6; for (let k = 0; k < 6; k++) { const q = run(loop(R, .1, C, 8), 3e-3, 6000), e = ext(q.t, q.v, 2); C *= (2e-3 / e[0]) ** 2; R *= Math.log(2) / Math.log(8 / e[1]); } const a = R / .2; let y = 1, t = 0; const h = 1e-6; while (y > .01) { y *= 1 - a * h + a * a * h * h / 2; t += h; } return [a, R, C * 1e6, t * 1e3]; } },
    { level: 3, title: 'Gerilimin en küçük değeri ve dirençte açığa çıkan ısı', text: 'Anahtar uzun süredir kapalıdır ve $t=0$ anında açılmaktadır.',
      fig: 'V1 V 0,0 0,6 30 flip name=""\nR1 R 0,0 4,0 600\nS1 SW 4,0 7,0 state=closed at=0 name="S" show="t = 0"\nC1 C 7,0 7,6 1.25u v="v\u00a0"\nW 7,0 12,0\nL1 L 12,0 12,3 0.1 i="i_L"\nR2 R 12,3 12,6 400\nW 0,6 12,6\nGND 0,6', alt: '30 voltluk kaynak, 600 ohm ve kapalı bir anahtar üzerinden bir düğüme bağlıdır. Bu düğüm ile toprak arasında 1.25 mikrofarad ve ona paralel olarak 400 ohm ile seri 0.1 henri vardır.',
      ask: [{ q: r`Anahtar açıldıktan sonraki $\omega_d$ değerini bulunuz.`, ans: 2000, unit: 'rad/s' }, { q: r`$0^+$ anındaki $\frac{dv}{dt}$ değerini bulunuz.`, ans: -24, unit: 'V/ms' }, { q: '$v = 0$ eşitliğinin ilk kez sağlandığı anı bulunuz.', ans: 0.7854, unit: 'ms' }, { q: '$v$\'nin en negatif değerini bulunuz.', ans: -0.8042, unit: 'V' }, { q: '$t=0$\'dan sonra $R_2$\'de açığa çıkan toplam ısıyı bulunuz.', ans: 135, unit: 'µJ' }],
      hints: ['Anahtar açılmadan önce $v$ ve $i_L$\'nin ikisi de sıfırdan farklıdır.', '$B_2$ sabitini hesapladığınızda çözümün sadeleştiğini göreceksiniz.', 'Isıyı bulmak için başlangıçta depolanan enerjiyi ve bu enerjinin nerede harcandığını belirleyiniz.'],
      steps: [
        ['**Anahtar açılmadan önce.** Her iki dirençten de aynı akım geçer.', r`i_L(0) = \frac{30}{1000} = 30\ \text{mA},\qquad v(0) = 30\times0.4 = 12\ \text{V}`],
        ['**Anahtar açıldıktan sonra.** C, L ve $R_2$ tek bir çevre oluşturur.', r`\alpha = \frac{400}{0.2} = 2000\ \text{s}^{-1},\qquad \omega_0^2 = \frac{1}{0.125\times10^{-6}} = 8\times10^6`, 'C1 C 0,0 0,4 1.25u flip v="\u00a0v"\nL1 L 0,0 6,0 0.1 i="i_L" iat=b\nR2 R 6,0 6,4 400\nW 0,4 6,4', '1.25 mikrofarad, 0.1 henri ve 400 ohmdan oluşan çevre'],
        ['Devre az sönümlüdür.', r`\omega_d = \sqrt{8-4}\times10^3 \qquad = 2000\ \text{rad/s}`],
        ['**Başlangıç değerleri.** $i_L$, + levhadan çıkar.', r`\frac{dv}{dt}(0^+) = -\frac{0.03}{1.25\times10^{-6}} \qquad = -24\,000\ \text{V/s}`],
        ['Sabitler bulunur.', r`B_1 = 12,\qquad B_2 = \frac{-24\,000+2000\times12}{2000} = 0`],
        ['Çözümde yalnızca kosinüs terimi kalır.', r`v = 12\,e^{-2000t}\cos2000t\ \text{V}`],
        [r`Gerilim ilk kez $2000t = \pi/2$ için sıfır olur.`, r`t = 0.785\ \text{ms}`],
        ['Türev, çarpım kuralıyla alınır.', r`\frac{dv}{dt} = -24\,000\,e^{-2000t}(\cos2000t+\sin2000t)`],
        [r`Türev $\tan2000t = -1$ olduğunda sıfırdır; bu ilk kez $2000t = \frac{3\pi}{4}$ için gerçekleşir.`, r`t = 1.178\ \text{ms}`],
        ['Bulunan an yerine yazılır.', r`v = 12\,e^{-2.356}\times(-0.7071) \qquad = -0.804\ \text{V}`],
        ['**Isı.** Son durumda akım ve gerilim sıfırdır. Başlangıçta depolanan enerjinin tamamı, çevredeki tek direnç olan $R_2$\'de ısıya dönüşmüştür.', r`w = \tfrac12Cv(0)^2+\tfrac12Li_L(0)^2`],
        ['Sayısal değerler yerine yazılır.', r`w = 90\ \mu\text{J}+45\ \mu\text{J} = 135\ \mu\text{J}`],
      ],
      check_note: 'Yarım periyot sonra gerilim $-12e^{-\\pi} = -0.52$ V\'tur. Bu değer, kısa süre önceki minimumdan mutlak değerce biraz küçüktür; dolayısıyla sonuç tutarlıdır.',
      check: ({ sim }) => { const s = sim().tran({ T: 6e-3, n: 24000 }), v = s.frames.map(f => f.vd('C1')), i = s.i('L1'), z = cross(s.t, v, 0, 1), z2 = cross(s.t, v, 0, 2), e = ext(s.t, v); let w = 0; for (let k = 1; k < i.length; k++) w += 400 * (i[k] ** 2 + i[k - 1] ** 2) / 2 * s.t[1]; return [PI / (z2 - z), slope0(s.t, v) / 1e3, z * 1e3, e[1], w * 1e6]; } },
    { level: 3, title: 'Paralel dirençle kritik sönümün sağlanması', text: '10 V\'a doldurulmuş bir kondansatör, $t=0$ anında paralel bağlı bir bobin ile bir dirence bağlanmaktadır. Salınım gereğinden uzun sürmektedir. Devreye yalnızca **bir paralel direnç** daha eklenebilir.',
      fig: 'C1 C 0,0 0,4 0.1u flip v="\u00a0v"\nS1 SW 0,0 4,0 state=open name="S" show="t = 0"\nL1 L 4,0 4,4 0.1\nW 4,0 13,0\nR1 R 8.5,0 8.5,4 2k\nR2 R 13,0 13,4 R_x name=""\nW 0,4 13,4', alt: 'Anahtarlı 0.1 mikrofaradlık kondansatör ve ardından paralel bağlı 0.1 henri, 2 kiloohm ve ek R_x direnci',
      ask: [{ q: r`Ek direnç yokken $\omega_d$'yi bulunuz.`, ans: 9682, unit: 'rad/s' }, { q: 'Ek direnç yokken her tepe değerinin bir önceki tepe değerine oranını bulunuz.', ans: 0.1974, unit: '' }, { q: 'Devreyi kritik sönümlü yapan $R_x$ değerini bulunuz.', ans: 666.7, unit: 'Ω' }, { q: 'Bu $R_x$ direnci başlangıçtan itibaren bağlı ise $v$, $t=0$\'dan sonra sıfır olur mu? Olursa bu anı bulunuz.', ans: 0.1, unit: 'ms' }, { q: 'Bu durumda gerilimin en negatif değerini bulunuz.', ans: -1.353, unit: 'V' }],
      hints: ['Paralel devre için $\\alpha = 1/2RC$ bağıntısını kullanınız.', 'Önce kritik sönüm için gereken toplam paralel direnci bulunuz. Ardından iletkenlikleri kullanınız.', r`$0^+$ anında dirençler akım çeker; bu nedenle $\frac{dv}{dt}(0^+)$ sıfır değildir.`],
      steps: [
        ['$R_x$ bağlı değilken sönüm katsayısı ve frekanslar bulunur.', r`\alpha = \frac{1}{2\times2000\times10^{-7}} \qquad = 2500\ \text{s}^{-1},\qquad \omega_0 = \frac{1}{\sqrt{10^{-8}}} = 10^4`],
        ['Sönümlü frekans.', r`\omega_d = \sqrt{10^8-6.25\times10^6} \qquad = 9682\ \text{rad/s}`],
        ['Çevrim başına sönme hesaplanır.', r`T_d = \frac{2\pi}{9682} = 0.649\ \text{ms},\qquad e^{-\alpha T_d} = e^{-1.622} = 0.197`],
        ['Kritik toplam direnç bulunur.', r`R = \tfrac12\sqrt{\frac LC} = \tfrac12\times1000 = 500\ \Omega`],
        ['Paralel bağlantıda iletkenlikler toplanır.', r`\frac{1}{R_x} = \frac{1}{500}-\frac{1}{2000} = 1.5\ \text{mS}\qquad \Rightarrow\;R_x = 667\ \Omega`],
        [r`**$R_x$ bağlıyken başlangıç değerleri.** İndüktörün başlangıç akımı sıfırdır. Dirençler kondansatörden $10/500 = 20$ mA çeker.`, r`\frac{dv}{dt}(0^+) = -\frac{0.02}{10^{-7}} \qquad = -2\times10^5\ \text{V/s}`],
        [r`Sabitler $\alpha = 10^4$ için hesaplanır.`, r`B_1 = 10,\qquad B_2 = -2\times10^5+10^4\times10 \qquad = -10^5`],
        ['Gerilim ifadesi yazılır.', r`v = (10-10^5\,t)\,e^{-10^4t}\ \text{V}`],
        ['Çözümdeki doğru, sıfırdan yalnızca bir kez geçer.', r`t = \frac{10}{10^5} = 0.1\ \text{ms}`],
        [r`Eğim sıfıra eşitlenir: $e^{-10^4t}\,(-10^5-10^5+10^9t) = 0$.`, r`t = 0.2\ \text{ms}`],
        ['Bulunan an yerine yazılır.', r`v = (10-20)\,e^{-2} = -1.353\ \text{V}`],
      ],
      check_note: 'Kritik sönüm, $v$\'nin sıfırdan hiç geçmeyeceği anlamına gelmez. Bir doğrunun tek bir sıfırı olduğundan gerilim sıfırdan en fazla **bir kez** geçer. Salınım yapan bir devrede ise gerilim sıfırdan defalarca geçer.',
      check: () => { const q = run(par(2000, .1, 1e-7, 10), 1.6e-3, 16000), z1 = cross(q.t, q.v, 0, 1), z2 = cross(q.t, q.v, 0, 2), m = ext(q.t, q.v, 2), m0 = ext(q.t, q.v, 4), Rt = bis(400, 700, R => { const c = run(par(R, .1, 1e-7, 10), 4e-4, 800), [x, y] = fit(c.t, c.v, 100, 300); return x * x > y; }), p = run(par(500, .1, 1e-7, 10), 1e-3, 10000); return [PI / (z2 - z1), m0[1] / m[1], 1 / (1 / Rt - 1 / 2000), cross(p.t, p.v, 0, 1) * 1e3, ext(p.t, p.v)[1]]; } },
    { level: 4, title: 'İndüktör ve diyot üzerinden yük aktarımı', text: r`$C_1$ 20 V'a doldurulmuştur, $C_2$ boştur. Anahtar $t=0$ anında kapanmaktadır. Diyot idealdir ve akımı yalnızca soldan sağa geçirir. Yalnızca dirençle yapılan [yük paylaşımında](#/lesson/s5) iki kondansatörün son gerilimleri eşit olur; bu devrede ise farklıdır. İlk iki şıkta $R=0$ alınız.`,
      fig: 'C1 C 0,0 0,4 6u flip v="\u00a0v_1"\nS1 SW 0,0 3,0 state=open name="S" show="t = 0"\nR1 R 3,0 7,0 R name=""\nL1 L 7,0 11,0 5m i="i" name=""\nD1 D 11,0 14,0 name=""\nC2 C 14,0 14,4 3u v="v_2\u00a0"\nW 0,4 14,4', alt: '6 mikrofaradlık kondansatör, anahtar, R direnci, 5 milihenrilik indüktör, ideal diyot ve 3 mikrofaradlık kondansatörden oluşan tek çevre',
      ask: [{ q: '$R=0$ için akımın ne kadar süre aktığını bulunuz.', ans: 314.2, unit: 'µs' }, { q: '$R=0$ için $v_2$\'nin son değerini bulunuz.', ans: 26.67, unit: 'V' }, { q: '$R = 20$ Ω için $v_2$\'nin son değerini bulunuz.', ans: 20.35, unit: 'V' }, { q: '$R = 20$ Ω için ısıya dönüşen enerjiyi bulunuz.', ans: 289.1, unit: 'µJ' }, { q: '$R$\'nin hangi değerinden itibaren diyodun devreye etkisi kalmaz?', ans: 100, unit: 'Ω' }],
      hints: ['$g = v_1-v_2$ farkını inceleyiniz. Her iki gerilimi de aynı akım değiştirir; bu nedenle iki kondansatör, seri eşdeğerleri olan tek bir kondansatör gibi davranır.', 'Akım sıfırdan başlar, yükselir ve yeniden sıfıra iner. Diyodun bu andaki durumunu belirleyiniz.', r`Bu anda $g$ ilk minimum değerindedir. $R=0$ için bu değer $-20$ V'tur. $R>0$ için yarım periyottaki sönmeyi hesaba katınız.`, 'Çevredeki akımın hangi durumda hiç yön değiştirme eğilimi göstermeyeceğini belirleyiniz.'],
      steps: [
        ['**İki bilinmeyenin bire indirilmesi.** Diyot iletimdeyken çevreye KGY uygulanır:', r`v_1-v_2 = Ri+L\,\frac{di}{dt}`],
        [r`Fark $g = v_1-v_2$ olarak tanımlanır. Akım $C_1$'i boşaltır ve $C_2$'yi doldurur.`, r`\frac{dg}{dt} = -\frac{i}{C_1}-\frac{i}{C_2} = -\frac{i}{C},\qquad C = \frac{6\times3}{9} = 2\ \mu\text{F}`],
        [r`Buradan $i = -C\frac{dg}{dt}$ elde edilir ve $g$, seri eşdeğer sığa $C$ ile yazılan seri RLC denklemini sağlar.`, r`\frac{d^2g}{dt^2}+\frac RL\,\frac{dg}{dt}+\frac{1}{LC}\,g = 0`, 'C1 C 0,0 0,4 2u flip v="\u00a0g"\nR1 R 0,0 4,0 R name=""\nL1 L 4,0 8,0 5m i="i"\nD1 D 8,0 11,0 name=""\nW 11,0 11,4 0,4', 'Gerilimi 20 volt olan 2 mikrofaradlık tek kondansatörlü eşdeğer çevre'],
        ['Başlangıçta $g(0) = 20$ V\'tur ve akım sıfırdır; dolayısıyla eğim de sıfırdır.'],
        [r`**$R=0$.** $\omega_0 = 1/\sqrt{5\times10^{-3}\times2\times10^{-6}} = 10^4$ rad/s.`, r`g = 20\cos\omega_0t,\qquad i = \omega_0C\cdot20\,\sin\omega_0t`],
        [r`Akım $\omega_0t = \pi$ için yeniden sıfır olur. Diyot olmasaydı bu andan sonra akım negatif olurdu. Diyot kesime girer ve gerilimler bu andaki değerlerinde kalır.`, r`t = \frac{\pi}{10^4} = 314\ \mu\text{s}`],
        ['Bu anda $g = -20$ V\'tur. Aktarılan yük hesaplanır:', r`q = C\,[20-(-20)] \qquad = 2\times40 = 80\ \mu\text{C}`],
        ['Son gerilimler bulunur.', r`v_2 = \frac{80}{3} = 26.67\ \text{V},\qquad v_1 = 20-\frac{80}{6} = 6.67\ \text{V}`],
        [r`**$R = 20$ Ω.**`, r`\alpha = \frac{20}{0.01} = 2000\ \text{s}^{-1},\qquad \omega_d = \sqrt{10^8-4\times10^6} \qquad = 9798\ \text{rad/s}`],
        [r`$g(0) = 20$ ve sıfır başlangıç eğimi için $g = 20\,e^{-\alpha t}\left(\cos\omega_dt+\frac{\alpha}{\omega_d}\sin\omega_dt\right)$ elde edilir. Bu ifadenin türevi şöyledir:`, r`\frac{dg}{dt} = -20\,\frac{\omega_0^2}{\omega_d}\,e^{-\alpha t}\sin\omega_dt`],
        [r`Buna göre akım $\omega_dt = \pi$ için sıfır olur. Bu anda kosinüs $-1$, sinüs 0'dır.`, r`g = -20\,e^{-\alpha\pi/\omega_d} \qquad = -20\,e^{-0.6413} = -10.53\ \text{V}`],
        ['Aktarılan yük ve son gerilim hesaplanır.', r`q = 2\times(20+10.53) \qquad = 61.06\ \mu\text{C},\qquad v_2 = \frac{61.06}{3} = 20.35\ \text{V}`],
        [r`**Isı.** Yük çevre içinde aktarılırken depolanan enerjideki değişim, gerilimi $g$ olan tek bir $C$ kondansatörünün enerjisindeki değişime eşittir.`, r`w = \tfrac12\times2\times(20^2-10.53^2) \qquad = 400-110.9 = 289\ \mu\text{J}`],
        ['**Diyodun etkisiz olduğu durum.** Diyot, yalnızca akım yön değiştirme eğilimi gösterdiğinde etkilidir. Başlangıç akımı sıfır olan bir çevrede bu yalnızca az sönümlü durumda gerçekleşir. Bu nedenle diyot, kritik dirençten itibaren etkisizdir:', r`R = 2\sqrt{\frac LC} = 2\sqrt{\frac{5\times10^{-3}}{2\times10^{-6}}} \qquad = 100\ \Omega`],
      ],
      check_note: r`$R=0$ için enerji karşılaştırılır: başlangıçta $\frac12\times6\times400 = 1200$ µJ, sonda $\frac12\times6\times6.67^2+\frac12\times3\times26.67^2 = 133+1067 = 1200$ µJ'dür. Enerji kaybı yoktur. $R=20$ Ω için $v_1 = 20-61.06/6 = 9.82$ V'tur ve ısıya dönüşen enerji $1200-289.5-621.4 = 289$ µJ'dür.`,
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
