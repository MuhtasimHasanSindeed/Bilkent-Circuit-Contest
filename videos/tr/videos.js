/* Generated from ../videos.js by tools/i18n.mjs. Do not edit. */
window.BCC=window.BCC||{};
BCC.videos={
"current": {
 "title": 'Elektrik akımı: birim zamanda geçen yük',
 "length": "38 s",
 "script": [
  'Her biri bir coulomb olan yükler, teli temsil eden bir borunun içinde sağa doğru ilerler. Kesikli çizgiyle çizilmiş bir halka, borunun bir kesitini gösterir. Bu kesitten geçen yük sayılır.',
  'Telin altında, $q$ yükünün $t$ zamanına göre grafiği yer alır. Kesitten geçen her coulomb için grafik bir birim yükselir. 4 saniye sonunda 8 coulomb geçmiştir.',
  'Hareket durdurulur. Grafik 4 s içinde 8 C yükselmiştir; buna göre akım $i = 8/4 = 2$ A\'dir.',
  'Ardından yükler yarı hızla ilerler. 3 saniyede üç coulomb daha geçer, grafiğin eğimi küçülür ve akım 1 A olur.',
  'Yükler durur. Sayaç 11 C\'de kalır ve grafik yatay hâle gelir. Kesitten önemli miktarda yük geçmiş olmasına karşın akım artık sıfırdır.',
  'Sonuç: Akım, yük grafiğinin eğimidir: $i = dq/dt$.'
 ]
},
"kirchhoff": {
 "title": 'Kirchhoff yasaları',
 "length": "48 s",
 "script": [
  'Üç tel bir düğümde birleşir. Yükler düğüme soldan 3 A\'lik akımla gelir.',
  'Gelen her üç yükten biri yukarı (1 A), ikisi sağa (2 A) gider. Düğümde yük kaybolmaz ve birikmez; bu nedenle $3 = 1 + 2$ olur. Bu, Kirchhoff akım yasasıdır: Bir düğüme giren akımların toplamı, düğümden çıkan akımların toplamına eşittir.',
  'Görüntüye bir çevre gelir. Çevrede 12 V\'luk bir pil ile 2 Ω\'luk ve 4 Ω\'luk iki direnç vardır ve çevreden 2 A akım geçmektedir. Yandaki grafikte gerilim, yükseklik olarak gösterilir.',
  'Bir işaret a köşesinden başlayarak çevreyi bir kez dolaşır. Pil üzerinden geçerken yüksekliği 12 V artar.',
  'İşaretin yüksekliği 2 Ω\'luk dirençte $2\\times 2 = 4$ V, 4 Ω\'luk dirençte $2\\times 4 = 8$ V azalır. Başlangıç noktasına dönen tel boyunca yükseklik değişmez.',
  'İşaret, başladığı yüksekliğe geri döner: $12 - 4 - 8 = 0$. Bu, Kirchhoff gerilim yasasıdır: Bir çevredeki gerilim artış ve düşüşlerinin cebirsel toplamı sıfırdır.'
 ]
},
"thevenin": {
 "title": 'Thévenin eşdeğeri: bir kaynak ve bir direnç',
 "length": "55 s",
 "script": [
  'Bir kutunun içinde 12 V\'luk bir kaynak ile 3 Ω\'luk ve 6 Ω\'luk iki direnç, dışında ise a ve b uçları bulunur. Kutunun kapağı kapatılır; bundan sonra yalnızca bu uçlardan ölçüm yapılabilir.',
  'Uçlara hiçbir eleman bağlı değilken gerilim 8 V, akım sıfır ölçülür. Bu gerilim, açık devre gerilimi $V_{oc}$\'dir ve gerilim-akım grafiğinin ilk noktası olarak işaretlenir.',
  '6 Ω\'luk yük 6 V gerilimde 1 A, 2 Ω\'luk yük 4 V gerilimde 2 A çeker. Uçlar kısa devre edildiğinde gerilim 0 V, akım 4 A olur. Bu akım, kısa devre akımı $I_{sc}$\'dir.',
  'Bütün noktalar tek bir doğru üzerindedir: $v = 8 - 2i$.',
  'Doğrunun eğiminin mutlak değeri bir direnci verir: $R_{th} = V_{oc}/I_{sc} = 8/4 = 2$ Ω.',
  '8 V\'luk bir kaynak ile ona seri bağlı 2 Ω\'luk bir direnç tam olarak aynı doğruyu verir. Bu devre, kutunun içindeki devrenin yerine kullanılabilir; uçlardan yapılan hiçbir ölçüm ikisini birbirinden ayırt edemez.'
 ]
},
"rc-charging": {
 "title": 'Kondansatörün direnç üzerinden dolması',
 "length": "40 s",
 "script": [
  '10 V\'luk bir kaynak, bir direnç ve boş bir kondansatör bir çevre oluşturur. Grafik, kondansatör gerilimi $v_C$\'yi zamana göre gösterir. Zaman ekseni, zaman sabiti $\\tau = RC$ cinsinden bölünmüştür.',
  'Başlangıçta 10 V\'un tamamı direncin üzerindedir. Akımı, $v_C$ ile son değer arasındaki bu fark belirler. Bu nedenle akım büyük, eğrinin eğimi diktir.',
  'Kondansatör doldukça fark azalır, farkla birlikte akım da azalır ve eğri yatıklaşır.',
  'Bir zaman sabiti sonunda kondansatör gerilimi son değerinin %63\'üne, yani 6.32 V\'a ulaşır. $5\\tau$ sonunda bu oran %99\'un üzerindedir.',
  'Başlangıç noktasında çizilen teğet, 10 V doğrusunu tam $t = \\tau$ anında keser.',
  'Ardından teğet eğri boyunca kaydırılır. Teğet, hangi noktada çizilirse çizilsin, son değere bir zaman sabiti sonra ulaşır. Bu özellik, $\\tau$ değerinin grafikten kolayca okunmasını sağlar.'
 ]
},
"charge-sharing": {
 "title": 'İki kondansatör arasında yük paylaşımı',
 "length": "38 s",
 "script": [
  'İki kondansatör birer depo olarak çizilir. Deponun genişliği sığayı, sıvının yüksekliği gerilimi, sıvının kapladığı alan ise yükü gösterir. Birinci deponun genişliği 2 µF\'tır ve depo 12 V\'a kadar doludur. İkinci deponun genişliği 1 µF\'tır ve depo boştur.',
  'Yük $2\\times 12 = 24$ µC, depolanan enerji 144 µJ\'dür.',
  'Depoların arasındaki vana açılır. Bu işlem, kondansatörlerin bir telle birbirine bağlanmasına karşılık gelir. Yük, iki gerilim eşitlenene kadar yüksek seviyeden alçak seviyeye akar.',
  'Aynı 24 µC\'luk yük artık toplam 3 µF\'lık genişliğe yayılır; ortak seviye $24/3 = 8$ V olur. Depolarda sırasıyla 16 µC ve 8 µC yük bulunur.',
  'Enerji çubuğu 144 µJ\'den $\\tfrac12\\cdot 3\\cdot 8^2 = 96$ µJ\'e inmiştir. Aradaki 48 µJ, akım geçerken ısıya dönüşmüştür.',
  'Sonuç: Bu devrede yük korunur, depolanan enerji korunmaz. Hesaba her zaman yükten başlanmalıdır.'
 ]
},
"load-line": {
 "title": 'Yük doğrusuyla çalışma noktasının bulunması',
 "length": "45 s",
 "script": [
  'Bir $V_s$ kaynağı, seri bağlı 4 Ω\'luk bir direnç üzerinden bir lambayı besler. Lambanın akım-gerilim grafiği bir eğridir; bu nedenle lamba, Ohm yasasında tek bir sabit dirençle temsil edilemez.',
  'Kaynak ve direnç için olası noktalar bir doğru üzerindedir: $i = (V_s - v)/4$. $V_s = 8$ V için bu doğru, gerilim ekseninde 8 V\'tan akım ekseninde 2 A\'e uzanır.',
  'Lambanın ve kaynağın $v$ ve $i$ değerleri ortaktır; bu nedenle devre, iki grafiğin kesiştiği noktada çalışır. 8 V için bu nokta 4 V ve 1 A\'dir.',
  '$V_s$ artırıldığında doğru, eğimi değişmeden sağa kayar. 15 V\'ta kesişme noktası 9 V ve 1.5 A\'dir; lamba daha parlak yanar.',
  '$V_s$ 3 V\'a indirildiğinde kesişme noktası 1 V ve 0.5 A olur; lamba sönük yanar.',
  'Sonuç: İki grafik aynı eksenlerde çizilir ve kesişme noktası okunur. Bu noktaya çalışma noktası denir.'
 ]
},
"cube": {
 "title": 'Direnç küpü: karşılıklı iki köşe arasındaki direnç',
 "length": "45 s",
 "script": [
  'On iki adet 1 Ω\'luk direnç bir küpün ayrıtlarını oluşturur. $I$ akımı A köşesinden girer ve karşı köşe olan B\'den çıkar.',
  'A köşesindeki üç ayrıt özdeştir; bu nedenle her birinden $I/3$ akımı geçer. Bu ayrıtlar kalın çizgilerle vurgulanır.',
  'Sonraki her köşede akım iki eş ayrıta ayrılır ve ikiye bölünür. Ortadaki altı ayrıtın her birinden $I/6$ geçer; bu ayrıtlar daha ince çizilir.',
  'B köşesine yakın son üç ayrıtta akımlar ikişer ikişer birleşir: $I/6 + I/6 = I/3$.',
  'Bir işaret, A\'dan B\'ye üç ayrıttan oluşan bir yol izler. Bu yol üzerindeki gerilim düşümleri toplanır: $V_{AB} = \\tfrac{I}{3} + \\tfrac{I}{6} + \\tfrac{I}{3} = \\tfrac{5}{6}I$.',
  'Bu gerilim $I$\'ya bölünerek küpün eşdeğer direnci bulunur: $R = \\tfrac56$ Ω, yaklaşık 0.83 Ω.'
 ]
},
"ladder": {
 "title": 'Sonsuz merdiven devre',
 "length": "48 s",
 "script": [
  'Eş $R$ dirençlerinden oluşan bir merdiven devre sonsuza kadar sürer: Her bölümde üst kolda bir $R$, düşey kolda bir $R$ vardır. Sol uçtan görülen $x$ direnci aranmaktadır.',
  'İlk bölüm devreden çıkarılır. Kalan kısım sola kaydırıldığında ilk şekille tam olarak çakışır. Bu, aynı sonsuz merdivendir; dolayısıyla direnci de $x$\'tir.',
  'Buna göre ilk bölüm yerine konabilir ve ondan sonraki kısmın tamamı tek bir $x$ direnciyle gösterilebilir.',
  'Devre artık oldukça basittir: $R$, birbirine paralel $R$ ve $x$ dirençlerine seri bağlıdır. Buna göre $x = R + \\dfrac{Rx}{R+x}$ olur.',
  'Payda giderildiğinde $x^2 - Rx - R^2 = 0$ elde edilir.',
  'Direnç pozitif olmak zorunda olduğundan yalnızca bir kök alınır: $x = R\\,\\dfrac{1+\\sqrt5}{2} \\approx 1.618\\,R$.'
 ]
},
"power-sign": {
 "title": 'Güç çeken ve güç veren elemanlar',
 "length": "51 s",
 "script": [
  'Bir kutunun üst ucunda + işareti, alt ucunda − işareti vardır ve uçları arasındaki gerilim 5 V\'tur. 2 A\'lik akımın oku + uçtan girer. Yükün potansiyeli kutunun içinde 5 V azalır, kutudaki yeşil enerji seviyesi yükselir ve kutu $p = +vi = +10$ W güç çeker.',
  'İkinci kutuda akım + uçtan çıkar. Yükün potansiyeli 5 V artar, enerji seviyesi düşer ve çekilen güç $p = -vi = -10$ W olur. Bu kutu güç verir.',
  'Ardından 12 V\'luk bir pil, 3 Ω\'luk bir direnç ve 6 V\'luk bir pilden oluşan bir çevre incelenir. İki pilin de + ucu üsttedir. Akım $(12-6)/3 = 2$ A\'dir ve 12 V\'luk pilin + ucundan çıkar.',
  '12 V\'luk pilde akım + uçtan çıktığı için çekilen güç $-24$ W\'tır. Bu pil güç verir.',
  '6 V\'luk pilde akım + uçtan girdiği için pil $+12$ W güç çeker, yani şarj olur. Direncin uçları arasındaki gerilim 6 V\'tur; direnç $+12$ W güç çeker ve bunu ısıya çevirir.',
  'Devrenin tamamında çekilen güçlerin toplamı sıfırdır: $-24 + 12 + 12 = 0$. Sonuçlar bu eşitlikle kontrol edilebilir.'
 ]
},
"superposition": {
 "title": 'Süperpozisyon: kaynakların ayrı ayrı incelenmesi',
 "length": "40 s",
 "script": [
  '12 V\'luk bir kaynak, 4 Ω\'luk bir direnç üzerinden bir düğümü besler. İkinci bir 4 Ω\'luk direnç bu düğüm ile toprak arasına bağlıdır, 2 A\'lik bir kaynak da düğüme akım verir. Düğüm gerilimi $v$ aranmaktadır.',
  'Önce akım kaynağı sıfırlanır. Akımı sıfır olan bir akım kaynağı açık devredir. 4 Ω\'luk iki direnç 12 V\'u eşit paylaşır ve $v = 6$ V olur.',
  'Ardından bunun yerine gerilim kaynağı sıfırlanır. Gerilimi sıfır olan bir gerilim kaynağı kısa devredir. 2 A\'lik akım, birbirine paralel 4 Ω ve 4 Ω dirençlerinden, yani 2 Ω\'luk eşdeğer dirençten geçer. Buna göre $v = 2\\times 2 = 4$ V olur.',
  'Her sonuç için bir çubuk çizilir ve çubuklar üst üste konur: İki kaynak birlikte çalışırken $6 + 4 = 10$ V elde edilir.',
  'Düğümdeki akımlar bu sonucu doğrular. Soldan $(12-10)/4 = 0.5$ A gelir, kaynak 2 A verir ve toprağa $10/4 = 2.5$ A akar.'
 ]
},
"max-power": {
 "title": 'Maksimum güç aktarımı',
 "length": "39 s",
 "script": [
  'İç direnci 3 Ω olan 12 V\'luk bir kaynak $R_L$ yükünü besler. Grafik, yükün gücü $P$\'yi $R_L$\'ye göre gösterir.',
  'Yük direnci küçükken, örneğin 1 Ω iken, akım büyüktür (3 A), ancak yük gerilimi yalnızca 3 V\'tur. Güç 9 W\'tır.',
  'Yük direnci büyükken, örneğin 9 Ω iken, gerilim 9 V\'tur, ancak akım yalnızca 1 A\'dir. Güç yine 9 W\'tır.',
  'Bu iki değerin arasında eğrinin bir tepe noktası vardır. Tepe noktası $R_L = R_{th} = 3$ Ω\'dadır.',
  'Bu durumda akım 2 A, yük gerilimi ise kaynak geriliminin tam yarısı olan 6 V\'tur. Buna göre $P = 12$ W olur.',
  'Sonuç: Yük, direnci kaynağın iç direncine eşit olduğunda en büyük gücü çeker ve $P_{max} = V_{th}^2/(4R_{th})$ olur.'
 ]
},
"capacitor": {
 "title": 'Kondansatörde yük ve enerji',
 "length": "35 s",
 "script": [
  'İki metal levha karşılıklı durur. Yük, alttaki levhadan üstteki levhaya taşınır; bir levha +, diğer levha − yüklü olur.',
  'Grafik, gerilim $v$\'yi yük $q$\'ya göre gösterir. Bu grafik bir doğrudur: $v = q/C$. 2 µF\'lık bir kondansatörde 24 µC\'luk yük 12 V\'luk bir gerilim oluşturur.',
  'Küçük bir yükü taşımak için $v\\,\\Delta q$ kadar enerji gerekir. Bu enerji, doğrunun altında ince bir şerit olarak çizilir. Levhalar henüz boşa yakın olduğundan ilk şeritler kısadır. Sonraki şeritler daha uzundur.',
  'Bütün şeritler birlikte, tabanı $Q$ ve yüksekliği $V$ olan bir üçgen oluşturur.',
  'Üçgenin alanı depolanan enerjiye eşittir: $W = \\tfrac12 QV = \\tfrac12\\cdot 24\\cdot 12 = 144$ µJ. Bu ifade $\\tfrac12 CV^2$ ile aynıdır.'
 ]
},
"inductor": {
 "title": 'Bobinde akım değişimi ve gerilim',
 "length": "48 s",
 "script": [
  'Bir akım kaynağı 10 mH\'lik bir bobini besler. Yanda, aynı 6 ms\'lik süre için iki grafik vardır: Üstteki grafik $i$ akımını, alttaki grafik bobin gerilimi $v$\'yi gösterir. Yeşil çubuk ise depolanan enerjiyi gösterir.',
  'Akım 2 ms\'de 0\'dan 3 A\'e düzgün olarak yükselir. Eğim sabit olduğundan gerilim de sabittir: $v = L\\,\\dfrac{di}{dt} = 10\\text{ mH}\\cdot\\dfrac{3\\text{ A}}{2\\text{ ms}} = 15$ V.',
  'Ardından akım 3 A\'de sabit tutulur. Büyük bir akım geçmesine karşın eğim sıfırdır; bu nedenle gerilim de sıfırdır.',
  'Bu süre boyunca enerji çubuğu dolu kalır. Manyetik alanda $W = \\tfrac12 Li^2 = 45$ mJ enerji depolanmıştır.',
  'Akım, iki kat hızlı biçimde, 1 ms\'de sıfıra indirilir. Eğim negatif olduğundan gerilim işaret değiştirir ve $-30$ V olur. Bobin, akımın azalmasına karşı koyar ve enerjisini devreye geri verir.',
  'Sonuç: Bobinin gerilimi, akımın büyüklüğüne değil, akımın eğimine bağlıdır.'
 ]
},
"rl-switch": {
 "title": 'Bobinin kaynağa bağlanması ve kaynaktan ayrılması',
 "length": "57 s",
 "script": [
  '12 V\'luk bir kaynak, bir anahtar, 4 Ω\'luk bir direnç ve 8 mH\'lik bir bobin bir çevre oluşturur. İki grafik, akım $i$\'yi ve bobin gerilimi $v_L$\'yi zamana göre gösterir.',
  'Anahtar kapanır. Bobinin akımı ani olarak değişemez; bu nedenle akım sıfırdan başlar ve 12 V\'un tamamı bobinin üzerinde oluşur.',
  'Akım arttıkça direncin gerilimi artar, bobinin gerilimi azalır ve akımın yükselişi yavaşlar: $i = \\tfrac{V}{R}\\left(1 - e^{-t/\\tau}\\right)$. $\\tau = L/R = 2$ ms sonunda akım son değerinin %63\'üne, yani 1.9 A\'e ulaşır. Akım sonunda $12/4 = 3$ A\'de sabitlenir.',
  '$5\\tau$ sonra anahtar konum değiştirir ve kaynağın yerini kısa devre alır. Yükler aynı yönde ve yine 3 A\'lik akımla akmaya devam eder.',
  'Bu durumda akımı bobin sürdürür; bu nedenle bobinin gerilimi işaret değiştirir ve yaklaşık 0\'dan $-12$ V\'a geçer.',
  'Depolanan enerji dirençte ısıya dönüşür. Akım ve gerilim, aynı $\\tau$ zaman sabitiyle söner.'
 ]
},
"first-order": {
 "title": 'Birinci dereceden devrelerin genel formülü',
 "length": "57 s",
 "script": [
  '$x(t)$ eğrisi 2\'den 10\'a doğru yükselir. Bu eğri, bir kondansatörü veya bir indüktörü bulunan ve kaynakları sabit olan bir devredeki herhangi bir gerilimi ya da akımı temsil eder.',
  'Eğriyi üç değer belirler. Başlangıç değeri $x(0^+)$ bir noktayla, son değer $x(\\infty)$ kesikli bir çizgiyle, zaman sabiti $\\tau$ ise zaman ekseni üzerinde bir çubukla gösterilir.',
  'Eğri ile son değer arasındaki fark $0, \\tau, 2\\tau, 3\\tau, 4\\tau$ anlarında çizilir. Fark sırasıyla 8, 2.94, 1.08, 0.40, 0.15 olur; her $\\tau$ sonunda $e \\approx 2.72$\'ye bölünür.',
  'Buna göre herhangi bir andaki değer, son değer ile giderek azalan bir farkın toplamıdır: $x(t) = x(\\infty) + \\left[x(0^+) - x(\\infty)\\right]e^{-t/\\tau}$.',
  'Ardından başlangıç değeri 13\'e çıkarılır; eğri bu kez yükselmez, azalır. Son değer 5\'e indirilir ve eğri bu değere yaklaşır. Son olarak $\\tau$ 2 ms\'den 4 ms\'ye çıkarılır; aynı değişim iki kat uzun sürer.',
  'Sonuç: Başlangıç değeri, son değer ve $\\tau$ bulunduğunda çözüm doğrudan yazılabilir.'
 ]
},
"pulse": {
 "title": 'RC devresinin darbeye tepkisi',
 "length": "50 s",
 "script": [
  'Bir kaynak, 1 kΩ\'luk bir direnci ve 1 µF\'lık bir kondansatörü besler. Kaynak gerilimi 0\'dan 10 V\'a çıkar, bir süre bu değerde kalır ve yeniden 0 V\'a iner. Zaman sabiti $\\tau = RC = 1$ ms\'dir.',
  'İlk darbe 5 ms, yani $5\\tau$ sürer. Bu süre kondansatörün dolması için yeterlidir; gerilim 9.9 V\'a ulaşır.',
  'Darbe bittiğinde kaynağın gerilimi 0 V\'tur ve kaynak kısa devre gibi davranır. Yük direnç üzerinden geri akar ve gerilim sıfıra iner.',
  'İkinci darbe aynı yüksekliktedir, ancak yalnızca 0.5 ms sürer. Kondansatör gerilimi ancak $10\\,(1 - e^{-0.5}) = 3.9$ V\'a çıkabilir.',
  'Kondansatörün gerilimi ani olarak değişemediğinden boşalma bu 3.9 V\'tan başlar.',
  'Sonuç: Darbe süresi $\\tau$ ile karşılaştırılır. $\\tau$\'dan çok uzun bir darbe hemen hemen hiç değişmeden geçer. Çok daha kısa bir darbeden ise geriye yalnızca alçak ve yayvan bir tepe kalır.'
 ]
},
"lc-energy": {
 "title": 'Kondansatör ile bobin arasında enerji alışverişi',
 "length": "47 s",
 "script": [
  '10 V\'a yüklü 1 µF\'lık bir kondansatör, 10 mH\'lik bir bobine bağlanır. Üç çubuk; kondansatördeki enerjiyi, bobindeki enerjiyi ve bunların toplamını gösterir. Başlangıçta 50 µJ\'lük enerjinin tamamı kondansatördedir.',
  'Yük bobinden akmaya başlar. Gerilim düşerken akım yavaş yavaş artar ve enerji birinci çubuktan ikinci çubuğa geçer.',
  'Kondansatör boşaldığında akım, tepe değeri olan 100 mA\'e ulaşır ve 50 µJ\'lük enerjinin tamamı bobinde bulunur.',
  'Bobin akımı sürdürür; böylece kondansatör ters yönde $-10$ V\'a kadar dolar. Ardından süreç ters yönde işler ve döngü tekrarlanır.',
  'Grafiklerde akım, gerilimden çeyrek periyot sonra tepe değerini alır. Bu devrede enerjiyi ısıya dönüştüren bir eleman bulunmadığından toplam enerji çubuğu hiç değişmez.',
  'Salınımın hızı yalnızca $L$ ve $C$\'ye bağlıdır: $\\omega_0 = 1/\\sqrt{LC} = 10\\,000$ rad/s. Buna karşılık gelen periyot 0.63 ms\'dir.'
 ]
},
"damping": {
 "title": 'Sönümün üç türü',
 "length": "45 s",
 "script": [
  '10 V\'a yüklü bir kondansatör, 10 mH\'lik bir bobin ve bir $R$ direnci üzerinden boşalır. Grafik, $v_C$\'yi zamana göre gösterir. Bu videoda kondansatör ve bobin aynı kalır, yalnızca $R$ değiştirilir.',
  '40 Ω için gerilim, sıfırın iki yanında salınım yapar. Bu, az sönümlü durumdur. Direnç her salınımda enerji harcadığından tepeler, $e^{-\\alpha t}$ ile değişen kesikli bir zarfın içinde küçülür; burada $\\alpha = R/2L = 2000\\ \\mathrm{s}^{-1}$\'dir.',
  '$R$ arttıkça salınım daha çabuk söner. $R = 2\\sqrt{L/C} = 200$ Ω\'da salınım tam olarak ortadan kalkar. Bu, kritik sönümlü durumdur.',
  '500 Ω için de salınım olmaz, ancak büyük direnç akımı sınırlar ve gerilim yavaş yavaş azalır. Bu, aşırı sönümlü durumdur.',
  'Üç eğri, gerilimin sıfıra 0.5 V\'tan daha yakın kalmaya başladığı ana göre karşılaştırılır. Bu süre 200 Ω için 0.47 ms, 40 Ω için 1.37 ms, 500 Ω için 1.46 ms\'dir.',
  'Sonuç: Kritik sönüm, salınım olmadan sıfıra en hızlı dönüşü sağlar.'
 ]
},
"rlc-step": {
 "title": 'Basamak tepkisinde aşımın nedeni',
 "length": "60 s",
 "script": [
  'Seri bağlı 60 Ω, 10 mH ve boş bir 1 µF\'lık kondansatörden oluşan devreye 10 V\'luk bir basamak gerilimi uygulanır. İki grafik, kondansatör gerilimi $v_C$\'yi ve akım $i$\'yi aynı zaman aralığında gösterir.',
  'Bobin nedeniyle akım sıfırdan başlayarak yavaş yavaş artar. Bu nedenle $v_C$ sıfır eğimle başlar, sonra yükselir.',
  '$v_C$ 10 V\'a ulaştığında akım hâlâ 55 mA\'dir. Bobin, akımın ani olarak kesilmesini önler. Bu nedenle yük gelmeye devam eder ve gerilim 10 V\'u aşar.',
  'Gerilim, akımın sıfır olduğu anda tepe değerine ulaşır. Tepe değeri 13.7 V\'tur; buna göre aşım %37\'dir.',
  'Bu anda kondansatörün gerilimi kaynağınkinden büyüktür; akım ters yönde geçer ve gerilim düşer. Direnç enerjiyi ısıya dönüştürdüğünden her salınım bir öncekinden küçüktür.',
  'Dar bir bant, 10 V\'un çevresindeki %5\'lik aralığı gösterir. Gerilim 1.01 ms\'den sonra bu bandın içinde kalır. Bu süreye yerleşme süresi denir.'
 ]
},
"phasor": {
 "title": 'Dönen ok ve kosinüs dalgası',
 "length": "50 s",
 "script": [
  'Uzunluğu 3 olan bir ok sabit hızla döner. Okun yatay çizgi üzerindeki izdüşümü uzar, kısalır ve yön değiştirir.',
  'İzdüşüm dik olarak çizilir ve zaman ekseni boyunca ilerletilir. Ucu $3\\cos\\omega t$ eğrisini çizer.',
  'Uzunluğu 2 olan ikinci bir ok, 60° ileriden başlar ve kendi kosinüs eğrisini çizer. İki ok aynı hızla döndüğünden aralarındaki açı hiç değişmez.',
  'İkinci ok, birincinin ucuna taşınır. Başlangıç noktasından yeni uca çizilen ok, iki okun toplamıdır. Üç ok birlikte dönerken toplam oku, iki dalganın toplamını tam olarak çizer.',
  'Buna göre aynı frekanslı dalgalar, duran oklar toplanarak toplanabilir: $3\\angle 0^\\circ + 2\\angle 60^\\circ = 4.36\\angle 23.4^\\circ$. Bu oklara fazör denir.'
 ]
},
"impedance": {
 "title": 'Empedansın büyüklüğü ve açısı',
 "length": "56 s",
 "script": [
  '1 A\'lik aynı akım, üç elemandan geçirilir: 3 Ω\'luk bir direnç, $j\\omega L = j6$ Ω olan bir bobin ve $1/j\\omega C = -j2$ Ω olan bir kondansatör. Her elemanın altında bir akım oku ile bir gerilim oku birlikte döner ve kendi dalgalarını çizer.',
  'Dirençte gerilim, akımla aynı fazdadır. Bobinde gerilim akımın eğimine bağlı olduğundan akımdan 90° ileridedir. Kondansatörde önce yükün birikmesi gerektiğinden gerilim akımdan 90° geridedir.',
  'Ardından üç eleman seri bağlanır. Akım ortaktır; gerilimler ise ok olarak toplanır: 3 V sağa, 6 V yukarı ve 2 V aşağı.',
  'Toplam gerilim $3 + 6 + 2 = 11$ V değildir; 53.1° açılı, 5 V uzunluğunda bir oktur. Bobin ve kondansatörün gerilimleri birbirine zıt yönlüdür.',
  'Gerilimler 1 A\'e bölündüğünde aynı üçgen ohm cinsinden elde edilir. Bu, empedanstır: $Z = 3 + j6 - j2 = 3 + j4$ Ω. Büyüklüğü $|Z| = \\sqrt{3^2 + 4^2} = 5$ Ω\'dur.'
 ]
},
"ac-power": {
 "title": 'Ortalama gücün faz açısına bağlılığı',
 "length": "49 s",
 "script": [
  'Tepe değeri 10 V olan bir gerilim ile tepe değeri 2 A olan bir akım, dirençte olduğu gibi aynı fazda çizilir. Altta bunların çarpımı olan güç, $p = vi$, gösterilir ve eğrinin altındaki alan taranır.',
  'Güç 0 ile 20 W arasında değişir ve hiçbir zaman negatif olmaz. Kesikli çizgiyle gösterilen ortalama değeri 10 W\'tır.',
  'Ardından akım, bobinli bir devrede olduğu gibi gerilimin gerisinde kalır. $v$ ve $i$ zıt işaretli olduğunda güç negatiftir; bu, enerjinin kaynağa geri döndüğünü gösterir. $\\theta = 60^\\circ$ için ortalama güç 5 W\'a inmiştir.',
  'Yalnızca bobinin bulunduğu $\\theta = 90^\\circ$ durumunda sıfırın üstündeki ve altındaki alanlar eşittir. Alınan enerjinin tamamı geri verilir ve ortalama güç sıfırdır.',
  'Tepe değerleri hiç değişmemiş, yalnızca açı değişmiştir: $P = \\tfrac12 V_m I_m\\cos\\theta$.'
 ]
},
"resonance": {
 "title": 'Rezonans: bobin ve kondansatör gerilimlerinin dengelenmesi',
 "length": "59 s",
 "script": [
  'Tepe değeri 10 V olan bir sinüs kaynağı, seri bağlı 20 Ω, 10 mH ve 1 µF\'tan oluşan devreyi besler. Yalnızca kaynağın frekansı değiştirilir.',
  'Birinci grafik, bobinin ve kondansatörün akıma ne ölçüde karşı koyduğunu gösterir. Frekans arttıkça $\\omega L$ doğrusu yükselir, $1/\\omega C$ eğrisi alçalır.',
  'İki elemanın gerilimleri zıt yönlüdür; bu nedenle yalnızca eğriler arasındaki fark etkilidir. Frekans yükseldikçe fark azalır ve ikinci grafikte akımın arttığı görülür.',
  '$\\omega_0 = 1/\\sqrt{LC} = 10\\,000$ rad/s\'de eğriler kesişir; bobin ve kondansatörün gerilimleri birbirini götürür. Devrede yalnızca 20 Ω kaldığından akım, $10/20 = 0.5$ A ile tepe değerini alır. $\\omega_0$\'ın üzerinde bobin baskındır ve akım yeniden azalır.',
  'Direnç 50 Ω olduğunda tepe daha alçak (0.2 A) ve daha geniştir. Tepenin %71\'indeki genişlik $R/L$\'dir: 20 Ω için 2000 rad/s, 50 Ω için 5000 rad/s.',
  'Sonuç: Küçük direnç, yüksek ve dar bir tepe verir. Radyo alıcılarında tek bir istasyon böyle bir tepe yardımıyla seçilir.'
 ]
},
"filter": {
 "title": 'Alçak geçiren filtre',
 "length": "50 s",
 "script": [
  'Giriş, üzerinde hızlı bir dalgalanma (4000 rad/s) bulunan yavaş bir dalgadır (200 rad/s). Giriş 1 kΩ\'luk bir dirençten geçirilir, çıkış 1 µF\'lık bir kondansatörün uçlarından alınır.',
  'Çıkışta yavaş dalga hemen hemen hiç değişmemiş, dalgalanmanın büyük bölümü ise yok olmuştur.',
  'Bunun nedeni $1/\\omega C$ değeridir. Dalgalanma için kondansatörün reaktansı yalnızca 250 Ω\'dur; bu nedenle kondansatörün uçlarında küçük bir gerilim oluşur. Yavaş dalga için bu değer 5 kΩ\'dur ve gerilimin hemen hemen tamamı kondansatörün uçlarında kalır.',
  'Bir grafik, çıkışın girişe oranı olan kazancı, logaritmik bir eksende frekansa göre gösterir. Kazanç, yavaş dalga için 0.98, dalgalanma için 0.24\'tür.',
  'Geçen ve zayıflayan dalgalar arasındaki sınır, kazancın $1/\\sqrt2 = 0.707$ olduğu $\\omega_c = 1/RC = 1000$ rad/s kesim frekansıdır. Daha yavaş dalgalar geçer, çok daha hızlı dalgalar zayıflar.'
 ]
}
};
