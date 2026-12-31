/* Generated from ../syllabus.js by tools/i18n.mjs. Do not edit. */
/* The rounds and sessions of the contest syllabus. */
(function (root) {
  const BCC = (root.BCC = root.BCC || {});
  BCC.SESSIONS = [
    { id: 's1', round: 1, n: 1, title: 'Devrelerin dili', line: 'Yük, akım, gerilim, güç, Ohm yasası, özdirenç, pasif işaret kuralı' },
    { id: 's2', round: 1, n: 2, title: 'Kirchhoff yasaları ve eşdeğer direnç', line: 'KAY, KGY, bölücüler, köprüler, simetri, Y–Δ, küp, merdiven ve ızgara devreleri' },
    { id: 's3', round: 1, n: 3, title: 'Sistematik çözümleme', line: 'Düğüm gerilimleri, göz akımları, süperpozisyon, Millman, bağımlı kaynaklar' },
    { id: 's4', round: 1, n: 4, title: 'Eşdeğer devreler ve ölçme', line: 'Thévenin, Norton, maksimum güç, gerçek piller, ampermetre ve voltmetre' },
    { id: 's5', round: 1, n: 5, title: 'Kondansatörler', line: 'Q = CV, depolanan enerji, dielektrikler, yük paylaşımı ve enerji kaybı' },
    { id: 's6', round: 1, n: 6, title: 'RC devrelerinde geçici durum', line: 'Zaman sabiti, başlangıç değeri, son değer, ardışık anahtarlamalar' },
    { id: 's7', round: 1, n: 7, title: 'Doğrusal olmayan elemanlar', line: 'İdeal diyotlar, lambalar, yük doğruları ve karma soruların çözümü' },
    { id: 't1', round: 2, n: 1, title: 'İndüktörler ve RL devreleri', line: 'v = L di/dt, manyetik enerji, indüktör akımının sürekliliği, RL geçici durumu' },
    { id: 't2', round: 2, n: 2, title: 'Birinci dereceden devreler', line: 'Birinci dereceden diferansiyel denklemler, ardışık anahtarlamalar, darbeler, çok anahtarlı devreler' },
    { id: 't3', round: 2, n: 3, title: 'RLC devrelerinde doğal tepki', line: 'LC salınımı, seri ve paralel RLC, aşırı, kritik ve az sönümlü durumlar' },
    { id: 't4', round: 2, n: 4, title: 'RLC devrelerinde basamak tepkisi', line: 'Başlangıç koşulları, basamak tepkisi, aşım, sönümün devreden belirlenmesi' },
    { id: 't5', round: 2, n: 5, title: 'Sinüzoidal kalıcı durum', line: 'Karmaşık sayılar, fazörler, empedans, etkin değer, ortalama güç, güç katsayısı' },
    { id: 't6', round: 2, n: 6, title: 'Rezonans ve filtreler', line: 'Rezonans, kalite katsayısı, bant genişliği, birinci dereceden RC ve RL filtreleri' },
  ];
  BCC.ROUNDS = [
    { n: 1, name: 'Ön Eleme', sub: 'Doğru akım devreleri, ölçme ve kondansatör', mock: 'r1' },
    { n: 2, name: 'Eleme', sub: 'RL, RLC ve AC devreleri', mock: 'r2' },
  ];
  BCC.inRound = n => BCC.SESSIONS.filter(s => s.round === n);
  BCC.lessons = {}; BCC.books = {}; BCC.mocks = {}; BCC.games = BCC.games || {};
  BCC.lesson = l => { BCC.lessons[l.id] = l; };
  BCC.book = (id, list) => { BCC.books[id] = list; };
  BCC.mock = m => { BCC.mocks[m.id] = m; };
  /* resistor colour code, digit 0 to 9 */
  BCC.BAND = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];
})(typeof window !== 'undefined' ? window : globalThis);
