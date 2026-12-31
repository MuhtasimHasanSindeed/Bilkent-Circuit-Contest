/* Generated from ../videos.js by tools/i18n.mjs. Do not edit. */
window.BCC=window.BCC||{};
BCC.videos={
"current": {
 "title": 'Akım, saniyede geçen yüktür',
 "length": "38 s",
 "script": [
  'Her biri bir coulomb olan yükler, teli temsil eden bir borunun içinde sağa doğru ilerler. Kesikli bir halka bir kesiti gösterir. Buradan geçen yükü sayarız.',
  'Telin altında yük $q$ - zaman $t$ grafiği var. Kesitten geçen her coulomb için grafik bir birim yükselir. 4 saniye sonra 8 coulomb geçmiş olur.',
  'Hareket durur. Çizgi 4 s içinde 8 C yükseldi, öyleyse akım $i = 8/4 = 2$ A\'dir.',
  'Sonra yükler yarı hızla ilerler. 3 saniyede üç coulomb daha geçer, çizgi daha az diktir ve akım 1 A olur.',
  'Yükler durur. Sayaç 11 C\'de kalır ve çizgi yatay olur. Çok yük geçmiş olsa da akım artık sıfırdır.',
  'Sonuç: akım, yük grafiğinin eğimidir, $i = dq/dt$.'
 ]
},
"kirchhoff": {
 "title": 'Kirchhoff\'un iki yasası',
 "length": "49 s",
 "script": [
  'Üç tel bir düğümde birleşir. Yükler soldan 3 A ile gelir.',
  'Gelen her üç yükten biri yukarı (1 A), ikisi sağa (2 A) gider. Hiçbiri kaybolmaz ve hiçbiri birikmez, yani $3 = 1 + 2$. Bu, akım yasasıdır: giren akım çıkan akıma eşittir.',
  'Görüntü değişir: 12 V\'luk bir pil, 2 Ω\'luk ve 4 Ω\'luk iki dirençten oluşan, 2 A taşıyan bir çevre. Yanında gerilimin yükseklik olarak çizildiği bir grafik var.',
  'Bir işaretçi a köşesinden başlayıp çevreyi bir kez dolaşır. Pil onu 12 V yukarı çıkarır.',
  '2 Ω\'luk direnç onu $2\\times 2 = 4$ V, 4 Ω\'luk direnç ise $2\\times 4 = 8$ V aşağı indirir. Başlangıca dönen düz tel boyunca yükseklik değişmez.',
  'İşaretçi başladığı yüksekliğe geri döner: $12 - 4 - 8 = 0$. Bu, gerilim yasasıdır: bir çevredeki iniş ve çıkışların toplamı sıfırdır.'
 ]
},
"thevenin": {
 "title": 'Kaynak ve dirençlerden oluşan her kutu, bir kaynak ve bir dirençtir',
 "length": "51 s",
 "script": [
  'Bir kutunun içinde 12 V\'luk bir kaynak, 3 Ω\'luk ve 6 Ω\'luk iki direnç var. Dışarıya a ve b adlı iki uç çıkıyor. Kapak kapanır, artık yalnızca bu uçlardan ölçüm yapabiliriz.',
  'Hiçbir şey bağlı değilken 8 V okuruz, akım yoktur. Bu, açık devre gerilimi $V_{oc}$\'dir ve gerilim-akım grafiğinin ilk noktası olarak işaretlenir.',
  '6 Ω\'luk yük 6 V\'ta 1 A, 2 Ω\'luk yük 4 V\'ta 2 A çeker. Düz tel 0 V\'ta 4 A verir: bu, kısa devre akımı $I_{sc}$\'dir.',
  'Bütün noktalar tek bir doğru üzerindedir: $v = 8 - 2i$.',
  'Doğrunun eğiminin büyüklüğü bir dirençtir: $R_{th} = V_{oc}/I_{sc} = 8/4 = 2$ Ω.',
  '8 V\'luk bir kaynak ve ona seri bağlı 2 Ω tam olarak aynı doğruyu verir. Kutunun içindekilerin yerine geçebilir ve dışarıdan bakan hiç kimse farkı anlayamaz.'
 ]
},
"rc-charging": {
 "title": 'Bir kondansatörü direnç üzerinden doldurmak',
 "length": "38 s",
 "script": [
  '10 V\'luk bir kaynak, bir direnç ve boş bir kondansatör bir çevre oluşturur. Grafik, kondansatör gerilimi $v_C$\'yi zamana göre gösterir. Zaman, zaman sabiti $\\tau = RC$ cinsinden ölçülür.',
  'Başta 10 V\'un tamamı direncin üzerindedir. Akımı yürüten, $v_C$ ile son değer arasındaki bu farktır. Bu yüzden yük hızlı akar ve eğri diktir.',
  'Kondansatör doldukça fark azalır, onunla birlikte akım da azalır ve eğri yatıklaşır.',
  'Bir zaman sabiti sonra kondansatör yolun %63\'ünü almıştır: 6.32 V. $5\\tau$ sonra %99\'un üzerindedir.',
  'Başlangıçta çizilen teğet, 10 V çizgisine tam $t = \\tau$ anında ulaşır.',
  'Sonra teğet eğri boyunca kayar. Hangi noktadan çizilirse çizilsin, son değere bir zaman sabiti sonra ulaşır. Bir grafikten $\\tau$\'yu okumanın hızlı yolu budur.'
 ]
},
"charge-sharing": {
 "title": 'İki kondansatör arasında yük paylaşımı',
 "length": "38 s",
 "script": [
  'İki kondansatör birer depo olarak çizilir. Deponun genişliği sığayı, sıvının yüksekliği gerilimi, alan ise yükü gösterir. Birinin genişliği 2 µF\'tır ve 12 V\'a kadar doludur. Diğerinin genişliği 1 µF\'tır ve boştur.',
  'Yük $2\\times 12 = 24$ µC, depolanan enerji 144 µJ\'dür.',
  'Depoların arasındaki vana açılır. Bu, kondansatörleri bir telle bağlamak demektir. Yük, iki gerilim eşitlenene kadar yüksek seviyeden alçak seviyeye akar.',
  'Aynı 24 µC artık toplam 3 µF\'lık genişliğe yayılır, ortak seviye $24/3 = 8$ V olur. Depolarda 16 µC ve 8 µC vardır.',
  'Enerji çubuğu 144 µJ\'den $\\tfrac12\\cdot 3\\cdot 8^2 = 96$ µJ\'e inmiştir. Eksilen 48 µJ, akım geçerken ısıya dönüşmüştür.',
  'Sonuç: burada yük korunur, depolanan enerji korunmaz. Hesaba her zaman yükten başla.'
 ]
},
"load-line": {
 "title": 'Yük doğrusuyla çalışma noktasını bulmak',
 "length": "43 s",
 "script": [
  'Bir $V_s$ kaynağı, seri bağlı 4 Ω\'luk bir direnç üzerinden bir lambayı besler. Lambanın akım-gerilim grafiği bir eğridir, bu yüzden tek bir sabit dirençle Ohm yasası burada işe yaramaz.',
  'Kaynak ve direnç yalnızca bir doğru üzerindeki noktalara izin verir: $i = (V_s - v)/4$. $V_s = 8$ V için bu doğru, gerilim eksenindeki 8 V\'tan akım eksenindeki 2 A\'e uzanır.',
  'Lambanın ve kaynağın $v$ ve $i$ değerleri ortaktır, bu yüzden devre iki grafiğin kesiştiği yerde çalışmak zorundadır. 8 V için bu nokta 4 V ve 1 A\'dir.',
  '$V_s$ artınca doğru, eğimi değişmeden sağa kayar. 15 V\'ta kesişme noktası 9 V ve 1.5 A\'dir, lamba daha parlaktır.',
  '$V_s$ 3 V\'a indirilince kesişme noktası 1 V ve 0.5 A\'e gelir, lamba sönüktür.',
  'Sonuç: iki grafiği aynı eksenlere çiz ve kesişme noktasını oku. Buna çalışma noktası denir.'
 ]
},
"cube": {
 "title": 'Direnç küpü: köşeden karşı köşeye',
 "length": "43 s",
 "script": [
  'On iki tane 1 Ω\'luk direnç bir küpün ayrıtlarını oluşturur. Bir $I$ akımı A köşesinden girer, karşı köşe B\'den çıkar.',
  'A\'daki üç ayrıt birbirinin aynısıdır, bu yüzden her biri $I/3$ taşır. Kalın çizgilerle parlarlar.',
  'Sonraki her köşede akım iki eş ayrıtla karşılaşır ve ikiye bölünür. Ortadaki altı ayrıtın her biri $I/6$ taşır ve daha ince çizilir.',
  'B\'ye yaklaşınca akımlar son üç ayrıtta ikişer ikişer birleşir: $I/6 + I/6 = I/3$.',
  'Bir işaretçi A\'dan B\'ye üç ayrıtlık bir yol izler. Gerilim düşümleri toplanır: $V_{AB} = \\tfrac{I}{3} + \\tfrac{I}{6} + \\tfrac{I}{3} = \\tfrac{5}{6}I$.',
  '$I$\'ya bölünce bütün küpün direnci bulunur: $R = \\tfrac56$ Ω, yaklaşık 0.83 Ω.'
 ]
},
"ladder": {
 "title": 'Sonsuz merdiven devre',
 "length": "44 s",
 "script": [
  'Eş $R$ dirençlerinden oluşan bir merdiven sonsuza kadar gider: üstte bir $R$, aşağı doğru bir $R$, sonra yine aynısı. Sol uçtan görülen $x$ direncini arıyoruz.',
  'İlk bölüm çıkarılır. Kalan kısım sola kayar ve ilk şeklin üstüne tam oturur. Bu, aynı sonsuz merdivendir, yani direnci de $x$\'tir.',
  'Öyleyse ilk bölümü geri koyabilir ve ondan sonraki her şeyin yerine tek bir $x$ direnci yazabiliriz.',
  'Artık devre küçüktür: $R$, ($R$ ile $x$ paralel) grubuna seri bağlıdır, yani $x = R + \\dfrac{Rx}{R+x}$.',
  'Paydayı yok edince $x^2 - Rx - R^2 = 0$ çıkar.',
  'Direnç pozitif olmak zorundadır, bu yüzden tek kökü alırız: $x = R\\,\\dfrac{1+\\sqrt5}{2} \\approx 1.618\\,R$.'
 ]
},
"power-sign": {
 "title": 'Kim güç çeker, kim güç verir?',
 "length": "48 s",
 "script": [
  'Bir kutunun üstünde + işareti, altında − işareti var, aralarındaki gerilim 5 V. 2 A\'lik akım oku + uçtan girer. Yük içeride 5 V aşağı iner, kutudaki yeşil enerji seviyesi yükselir ve kutu $p = +vi = +10$ W çeker.',
  'İkinci kutuda ok + uçtan çıkar. Yük 5 V yukarı çıkar, enerji seviyesi düşer ve çekilen güç $p = -vi = -10$ W olur. Bu kutu güç verir.',
  'Sırada 12 V\'luk bir pil, 3 Ω\'luk bir direnç ve 6 V\'luk bir pilden oluşan bir çevre var. İki pilin de + ucu üsttedir. Akım $(12-6)/3 = 2$ A\'dir ve 12 V\'luk pilin + ucundan çıkar.',
  '12 V\'luk pilde akım + uçtan çıkar, bu yüzden çektiği güç $-24$ W\'tır. Yani güç verir.',
  '6 V\'luk pilde akım + uca girer, bu yüzden pil $+12$ W çeker. Şarj olmaktadır. Direncin uçları arasında 6 V vardır, o da $+12$ W çeker ve bunu ısıya çevirir.',
  'Tüm devrede çekilen güçlerin toplamı sıfırdır: $-24 + 12 + 12 = 0$. Cevaplarını bununla kontrol et.'
 ]
},
"superposition": {
 "title": 'Süperpozisyon: her seferinde tek kaynak',
 "length": "39 s",
 "script": [
  '12 V\'luk bir kaynak, 4 Ω üzerinden bir düğümü besler. İkinci bir 4 Ω\'luk direnç düğümden toprağa gider, 2 A\'lik bir kaynak da düğüme akım basar. Düğüm gerilimi $v$\'yi arıyoruz.',
  'Önce akım kaynağı sıfırlanır. Sıfır amperlik kaynak bir boşluktur. 4 Ω\'luk iki direnç 12 V\'u paylaşır ve $v = 6$ V olur.',
  'Sonra bunun yerine gerilim kaynağı sıfırlanır. Sıfır voltluk kaynak düz bir teldir. 2 A artık 4 Ω\'a paralel 4 Ω görür. Bu 2 Ω eder, yani $v = 2\\times 2 = 4$ V.',
  'Her sonuç için bir çubuk çizilir ve çubuklar üst üste konur: iki kaynak da açıkken $6 + 4 = 10$ V.',
  'Düğüm bunu doğrular. Soldan $(12-10)/4 = 0.5$ A gelir, kaynak 2 A ekler ve toprağa $10/4 = 2.5$ A iner.'
 ]
},
"max-power": {
 "title": 'Maksimum güç aktarımı',
 "length": "37 s",
 "script": [
  'İç direnci 3 Ω olan 12 V\'luk bir kaynak, $R_L$ yükünü besler. Grafik, yükün gücü $P$\'yi $R_L$\'ye göre gösterir.',
  'Yük direnci küçükken, örneğin 1 Ω iken, akım büyüktür (3 A) ama yük gerilimi yalnızca 3 V\'tur. Güç 9 W\'tır.',
  'Yük direnci büyükken, örneğin 9 Ω iken, gerilim 9 V\'tur ama akım yalnızca 1 A\'dir. Güç yine 9 W\'tır.',
  'İkisinin arasında eğrinin bir tepesi vardır. Tepe, $R_L = R_{th} = 3$ Ω\'dadır.',
  'Orada akım 2 A\'dir ve yük, kaynak geriliminin tam yarısını, 6 V\'u alır. Böylece $P = 12$ W olur.',
  'Sonuç: yük en çok gücü, direnci kaynağın iç direncine eşitken alır ve $P_{max} = V_{th}^2/(4R_{th})$ olur.'
 ]
},
"capacitor": {
 "title": 'Kondansatör yük ve enerji depolar',
 "length": "31 s",
 "script": [
  'İki metal levha karşı karşıya durur. Yük alttaki levhadan üsttekine taşınır; bir tarafta +, diğer tarafta − kalır.',
  'Grafik, gerilim $v$\'yi yük $q$\'ya göre gösterir. Bu bir doğrudur: $v = q/C$. 2 µF\'lık bir kondansatörde 24 µC, 12 V verir.',
  'Azıcık yük taşımak $v\\,\\Delta q$ kadar enerji ister. Bu, doğrunun altında ince bir şerit olarak çizilir. İlk şeritler kısadır, çünkü levhalar neredeyse boştur. Sonraki şeritler uzundur.',
  'Bütün şeritler birlikte, tabanı $Q$ ve yüksekliği $V$ olan bir üçgeni doldurur.',
  'Üçgenin alanı depolanan enerjidir: $W = \\tfrac12 QV = \\tfrac12\\cdot 24\\cdot 12 = 144$ µJ. Bu, $\\tfrac12 CV^2$ ile aynıdır.'
 ]
},
"inductor": {
 "title": 'Bobin değişime karşı koyar',
 "length": "46 s",
 "script": [
  'Bir akım kaynağı 10 mH\'lik bir bobini besler. Yanında aynı 6 ms için iki grafik vardır: üstte akım $i$, altta bobin gerilimi $v$. Yeşil bir çubuk da depolanan enerjiyi gösterir.',
  'Akım 2 ms\'de 0\'dan 3 A\'e düzgün biçimde yükselir. Eğim sabittir, bu yüzden gerilim de sabittir: $v = L\\,\\dfrac{di}{dt} = 10\\text{ mH}\\cdot\\dfrac{3\\text{ A}}{2\\text{ ms}} = 15$ V.',
  'Sonra akım 3 A\'de tutulur. Büyük bir akım geçtiği hâlde eğim sıfırdır, bu yüzden gerilim de sıfırdır.',
  'Bu sırada enerji çubuğu dolu kalır. Manyetik alanda $W = \\tfrac12 Li^2 = 45$ mJ vardır.',
  'Akım iki kat hızlı, 1 ms\'de sıfıra indirilir. Eğim negatiftir, bu yüzden gerilim ters döner ve $-30$ V olur. Bobin akımı sürdürmeye çalışır ve enerjisi devreye geri döner.',
  'Sonuç: bobinin gerilimi, akımın büyüklüğünü değil eğimini izler.'
 ]
},
"rl-switch": {
 "title": 'Bobini kaynağa bağlamak ve ayırmak',
 "length": "54 s",
 "script": [
  '12 V\'luk bir kaynak, bir anahtar, 4 Ω\'luk bir direnç ve 8 mH\'lik bir bobin bir çevre oluşturur. İki grafik, akım $i$\'yi ve bobin gerilimi $v_L$\'yi zamana göre gösterir.',
  'Anahtar kapanır. Bobinin akımı sıçrayamaz, bu yüzden sıfırdan başlar ve 12 V\'un tamamı bobinin üzerindedir.',
  'Akım büyüdükçe direnç gerilimin daha çoğunu alır, bobine daha azı kalır, böylece yükseliş yavaşlar: $i = \\tfrac{V}{R}\\left(1 - e^{-t/\\tau}\\right)$. $\\tau = L/R = 2$ ms sonra akım yolun %63\'ünü almıştır: 1.9 A. Sonunda $12/4 = 3$ A\'de sabitlenir.',
  '$5\\tau$ sonra anahtar konum değiştirir ve kaynağın yerini düz bir tel alır. Yükler aynı yönde, yine 3 A ile akmayı sürdürür.',
  'Artık akımı bobin yürütür, bu yüzden gerilimi ters döner: 0 dolayından $-12$ V\'a.',
  'Depolanan enerji dirençte ısıya dönüşür. Akım ve gerilim aynı $\\tau$ zaman sabitiyle söner.'
 ]
},
"first-order": {
 "title": 'Birinci dereceden her devre için tek formül',
 "length": "55 s",
 "script": [
  'Bir $x(t)$ eğrisi 2\'den 10\'a doğru yükselir. Bu eğri, tek kondansatörlü veya tek indüktörlü ve sabit kaynaklı bir devredeki herhangi bir gerilimi ya da akımı temsil eder.',
  'Eğriyi üç sayı belirler. Başlangıç $x(0^+)$ bir noktayla, son değer $x(\\infty)$ kesikli bir çizgiyle, zaman sabiti $\\tau$ ise zaman ekseninde bir çubukla gösterilir.',
  'Eğri ile son değer arasındaki fark $0, \\tau, 2\\tau, 3\\tau, 4\\tau$ anlarında çizilir: 8, 2.94, 1.08, 0.40, 0.15. Her $\\tau$ bu farkı $e \\approx 2.72$\'ye böler.',
  'Yani değer, son değer artı küçülen bir farktır: $x(t) = x(\\infty) + \\left[x(0^+) - x(\\infty)\\right]e^{-t/\\tau}$.',
  'Sonra başlangıç 13\'e çıkar, eğri yükselmek yerine düşer. Son değer 5\'e iner, eğri bu kez oraya gider. En son $\\tau$ 2 ms\'den 4 ms\'ye çıkarak iki katı olur ve aynı yol iki kat uzun sürer.',
  'Sonuç: başlangıcı, sonu ve $\\tau$\'yu bul, cevabı hemen yaz.'
 ]
},
"pulse": {
 "title": 'RC devresine bir darbe',
 "length": "48 s",
 "script": [
  'Bir kaynak, 1 kΩ\'luk bir direnci ve 1 µF\'lık bir kondansatörü besler. 0\'dan 10 V\'a sıçrar, bir süre orada kalır ve 0 V\'a düşer. Zaman sabiti $\\tau = RC = 1$ ms\'dir.',
  'İlk darbe 5 ms, yani $5\\tau$ sürer. Kondansatör dolmaya zaman bulur ve 9.9 V\'a çıkar.',
  'Darbe bitince kaynak 0 V\'tadır ve düz bir tel gibi davranır. Yük dirençten geri akar ve gerilim sıfıra iner.',
  'İkinci darbe aynı yüksekliktedir ama yalnızca 0.5 ms sürer. Kondansatör ancak $10\\,(1 - e^{-0.5}) = 3.9$ V\'a çıkabilir.',
  'Boşalma bu 3.9 V\'tan başlar, çünkü kondansatörün gerilimi sıçrayamaz.',
  'Sonuç: darbe süresini $\\tau$ ile karşılaştır. $\\tau$\'dan çok daha geniş bir darbe neredeyse hiç değişmeden geçer, çok daha dar bir darbe ise geriye yalnızca alçak, yayvan bir tümsek bırakır.'
 ]
},
"lc-energy": {
 "title": 'Kondansatör ile bobinin enerji alışverişi',
 "length": "48 s",
 "script": [
  '10 V\'a yüklü 1 µF\'lık bir kondansatör, 10 mH\'lik bir bobine bağlanır. Üç çubuk, kondansatördeki enerjiyi, bobindeki enerjiyi ve bunların toplamını gösterir. Başta enerjinin tamamı, 50 µJ, kondansatördedir.',
  'Yük bobinden akmaya başlar. Gerilim düşerken akım yavaş yavaş artar ve enerji ilk çubuktan ikinciye geçer.',
  'Kondansatör boşaldığında akım tepe değerindedir, 100 mA, ve 50 µJ\'ün tamamı bobindedir.',
  'Bobin akımı sürdürür, bu da kondansatörü ters yönde $-10$ V\'a doldurur. Sonra her şey tersine işler ve bu böyle tekrarlanır.',
  'Grafiklerde akımın tepesi, gerilimin tepesinden çeyrek periyot sonra gelir. Toplam çubuğu hiç değişmez, çünkü bu devrede enerjiyi ısıya çeviren bir şey yoktur.',
  'Hız yalnızca $L$ ve $C$\'ye bağlıdır: $\\omega_0 = 1/\\sqrt{LC} = 10\\,000$ rad/s, bu da 0.63 ms\'lik bir periyot verir.'
 ]
},
"damping": {
 "title": 'Durulmanın üç yolu',
 "length": "43 s",
 "script": [
  '10 V\'a yüklü bir kondansatör, 10 mH\'lik bir bobin ve bir $R$ direnci üzerinden boşalır. Grafik, $v_C$\'yi zamana göre gösterir. Bu videoda kondansatör ve bobin hiç değişmez, yalnızca $R$ değişir.',
  '40 Ω ile gerilim bir o yana bir bu yana salınır. Bu, az sönümlü durumdur. Direnç her salınımdan enerji alır, bu yüzden tepeler kesikli bir zarfın içinde küçülür. Zarf $e^{-\\alpha t}$\'yi izler, $\\alpha = R/2L = 2000\\ \\mathrm{s}^{-1}$.',
  '$R$ arttıkça çınlama daha çabuk söner. $R = 2\\sqrt{L/C} = 200$ Ω\'da tam kaybolur. Bu, kritik sönümlü durumdur.',
  '500 Ω\'da da çınlama yoktur ama büyük direnç akımı kısar ve gerilim yavaş yavaş iner. Bu, aşırı sönümlü durumdur.',
  'Üç eğri, sıfırın 0.5 V yakınına kalıcı olarak girdikleri ana göre karşılaştırılır: 200 Ω için 0.47 ms, 40 Ω için 1.37 ms, 500 Ω için 1.46 ms.',
  'Sonuç: kritik sönüm, hiç çınlamadan en hızlı dönüştür.'
 ]
},
"rlc-step": {
 "title": 'Gerilim neden hedefi aşar?',
 "length": "56 s",
 "script": [
  'Seri bağlı 60 Ω, 10 mH ve boş bir 1 µF\'lık kondansatöre 10 V\'luk bir basamak uygulanır. İki grafik, kondansatör gerilimi $v_C$\'yi ve akım $i$\'yi aynı süre boyunca gösterir.',
  'Bobin yüzünden akım sıfırdan başlayıp yavaş yavaş artar, bu yüzden $v_C$ yatık başlar, sonra yükselir.',
  '$v_C$ 10 V\'a ulaştığında akım hâlâ 55 mA\'dir. Bobin akımı birden durdurmaz, bu yüzden yük gelmeye devam eder ve gerilim 10 V\'u aşar.',
  'Tepe, akımın sıfır olduğu anda gelir. Değeri 13.7 V\'tur, yani aşım %37\'dir.',
  'Artık kondansatörün gerilimi kaynağınkinden yüksektir, bu yüzden akımı geri iter ve gerilim düşer. Her salınım bir öncekinden küçüktür, çünkü direnç enerjiyi ısıya çevirir.',
  'Dar bir bant, 10 V\'un çevresindeki %5\'lik aralığı gösterir. Gerilim 1.01 ms\'den sonra hep bu bandın içinde kalır. Buna yerleşme süresi denir.'
 ]
},
"phasor": {
 "title": 'Dönen bir ok kosinüs çizer',
 "length": "49 s",
 "script": [
  'Uzunluğu 3 olan bir ok sabit hızla döner. Yatay çizgideki gölgesi uzar, kısalır ve taraf değiştirir.',
  'Gölge dik tutulur ve bir zaman ekseni boyunca ilerletilir. Ucu $3\\cos\\omega t$ kosinüsünü çizer.',
  'Uzunluğu 2 olan ikinci bir ok 60° ileriden başlar ve kendi kosinüsünü çizer. İkisi de aynı hızla döner, bu yüzden aralarındaki açı hiç değişmez.',
  'İkinci ok birincinin ucuna taşınır. Başlangıçtan yeni uca giden ok, ikisinin toplamıdır. Üçü birlikte dönerken toplam oku, tam olarak iki dalganın toplamını çizer.',
  'Yani aynı frekanstaki dalgalar, duran oklar toplanarak toplanabilir: $3\\angle 0^\\circ + 2\\angle 60^\\circ = 4.36\\angle 23.4^\\circ$. Bu oklara fazör denir.'
 ]
},
"impedance": {
 "title": 'Empedans: yönü olan direnç',
 "length": "56 s",
 "script": [
  'Aynı akım, 1 A, üç elemandan geçer: 3 Ω\'luk bir direnç, $j\\omega L = j6$ Ω olan bir bobin ve $1/j\\omega C = -j2$ Ω olan bir kondansatör. Her elemanın altında bir akım oku ile bir gerilim oku birlikte döner ve dalgalarını çizer.',
  'Dirençte gerilim akımla aynı fazdadır. Bobinde 90° ileridedir, çünkü akımın eğimini izler. Kondansatörde 90° geridedir, çünkü önce yükün birikmesi gerekir.',
  'Sonra üç eleman seri bağlanır. Akımları ortaktır, bu yüzden gerilimleri ok olarak toplanır: 3 V sağa, 6 V yukarı ve 2 V aşağı.',
  'Toplam, $3 + 6 + 2 = 11$ V değil, 53.1°\'lik açıda 5 V uzunluğunda bir oktur. Bobin ve kondansatör birbirine karşı çalışır.',
  '1 A\'e bölünce aynı üçgen ohm cinsinden elde edilir. Bu, empedanstır: $Z = 3 + j6 - j2 = 3 + j4$ Ω, büyüklüğü $|Z| = \\sqrt{3^2 + 4^2} = 5$ Ω.'
 ]
},
"ac-power": {
 "title": 'Ortalama güç açıya bağlıdır',
 "length": "47 s",
 "script": [
  'Tepe değeri 10 V olan bir gerilim ve tepe değeri 2 A olan bir akım, dirençteki gibi aynı fazda çizilir. Altlarında çarpımları, yani güç $p = vi$ vardır ve altındaki alan boyanmıştır.',
  'Güç 0 ile 20 W arasında salınır ve hiç sıfırın altına inmez. Kesikli çizgiyle gösterilen ortalaması 10 W\'tır.',
  'Sonra akım, bobinli bir devredeki gibi geride bırakılır. $v$ ve $i$ zıt işaretli olduğunda güç negatiftir, yani enerji kaynağa geri akar. $\\theta = 60^\\circ$\'de ortalama 5 W\'a inmiştir.',
  '$\\theta = 90^\\circ$\'de, yani yalnızca bobin varken, sıfırın üstündeki ve altındaki alanlar eşittir. Ne kadar enerji gittiyse o kadarı geri gelir ve ortalama sıfırdır.',
  'Tepe değerleri hiç değişmedi. Yalnızca açı değişti: $P = \\tfrac12 V_m I_m\\cos\\theta$.'
 ]
},
"resonance": {
 "title": 'Rezonans: bobin ve kondansatör birbirini götürür',
 "length": "58 s",
 "script": [
  'Tepe değeri 10 V olan bir sinüs kaynağı, seri bağlı 20 Ω, 10 mH ve 1 µF\'ı besler. Yalnızca frekansı değiştirilir.',
  'Bir grafik, bobinin ve kondansatörün akıma ne kadar karşı koyduğunu gösterir. Frekans arttıkça $\\omega L$ doğrusu büyür, $1/\\omega C$ eğrisi küçülür.',
  'İkisinin gerilimleri zıt yönlüdür, bu yüzden yalnızca eğrilerin arasındaki fark önemlidir. Frekans yükseldikçe fark azalır ve ikinci grafikte akımın arttığı görülür.',
  '$\\omega_0 = 1/\\sqrt{LC} = 10\\,000$ rad/s\'de eğriler kesişir, bobin ve kondansatör birbirini götürür. Geriye yalnızca 20 Ω kalır, akım $10/20 = 0.5$ A ile tepe yapar. $\\omega_0$\'ın üstünde bobin baskın çıkar ve akım yeniden düşer.',
  'Bunun yerine 50 Ω olursa tepe daha alçak (0.2 A) ve daha geniştir. Tepenin %71\'indeki genişlik $R/L$\'dir: 20 Ω için 2000 rad/s, 50 Ω için 5000 rad/s.',
  'Sonuç: küçük direnç yüksek, dar bir tepe verir. Radyo, tek bir istasyonu böyle bir tepeyle seçer.'
 ]
},
"filter": {
 "title": 'Alçak geçiren filtre',
 "length": "48 s",
 "script": [
  'Giriş, üstünde hızlı bir dalgalanma (4000 rad/s) olan yavaş bir dalgadır (200 rad/s). 1 kΩ\'luk bir dirençten geçer, çıkış ise 1 µF\'lık bir kondansatörün uçlarından alınır.',
  'Çıkışta yavaş dalga neredeyse hiç değişmemiştir, dalgalanmanın çoğu ise yok olmuştur.',
  'Bunun nedeni $1/\\omega C$\'dir. Dalgalanma için kondansatör yalnızca 250 Ω\'dur, yani kolay bir yoldur ve üzerinde az gerilim kalır. Yavaş dalga için 5 kΩ\'dur ve gerilimin neredeyse tamamı onda kalır.',
  'Bir grafik, kazancı, yani çıkış bölü girişi, logaritmik eksende frekansa göre gösterir. Yavaş dalganın kazancı 0.98, dalgalanmanınki 0.24\'tür.',
  'Geçmek ile sönmek arasındaki sınır, kazancın $1/\\sqrt2 = 0.707$ olduğu $\\omega_c = 1/RC = 1000$ rad/s kesim frekansıdır. Daha yavaş dalgalar geçer, çok daha hızlı olanlar söner.'
 ]
}
};
