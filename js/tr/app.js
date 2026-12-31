/* Generated from ../app.js by tools/i18n.mjs. Do not edit. */
/* Router, saved progress, lesson reader and the other pages. */
(function () {
  const BCC = window.BCC, $ = (s, e = document) => e.querySelector(s), esc = BCC.esc, main = $('#main');
  /* ---------- saved progress (this browser only) ---------- */
  const KEY = 'bcc-r1'; let D = { solved: {}, seen: {}, cards: {}, games: {}, mocks: {} }; const parts = Object.keys(D);
  try { D = Object.assign(D, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode: progress lasts until the tab closes */ }
  const obj = x => x && typeof x === 'object' && !Array.isArray(x); /* drop anything an older version saved in another form */
  parts.forEach(k => { if (!obj(D[k])) D[k] = {}; });
  if (typeof D.bench !== 'string') delete D.bench;
  if (!(D.benchf > 0)) delete D.benchf;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} };
  BCC.store = {
    d: D, save,
    solved: k => !!D.solved[k],
    solve(k, peek) { D.solved[k] = peek ? 1 : 2; save(); refreshMeter(); },
    see(id, i) { (D.seen[id] = D.seen[id] || {})[i] = 1; save(); },
    game: (id, lv) => { D.games[id] = Math.max(D.games[id] || 0, lv); save(); },
  };
  const COUNT = { 1: 0, 2: 0, 3: 0, 4: 0 };
  function levels(id) { /* how many of the four levels are finished */
    const L = BCC.lessons[id], idx = BCC.INDEX[id]; if (!idx) return 0;
    let n = 0; [1, 2, 3, 4].forEach(l => { const ks = idx[l] || []; if (ks.length && ks.every(k => D.solved[id + '.' + k])) n++; }); return n;
  }
  BCC.levels = levels;

  /* the resistor that stands for a session: 1st band round number, 2nd band session, 3rd band levels finished, 4th gold when all are done */
  BCC.resistor = function (s, o = {}) {
    const lv = levels(s.id), b = BCC.BAND, all = lv === 4;
    const band = (x, c, w = 13) => `<rect x="${x}" y="${x > 168 ? 6 : 12}" width="${w}" height="${x > 168 ? 48 : 36}" class="band ${c}"/>`;
    return `<svg class="res${o.up ? ' up' : ''}" viewBox="${o.up ? '0 0 60 190' : '0 0 260 60'}" aria-hidden="true">${o.up ? '<g transform="translate(60 -35) rotate(90)">' : '<g>'}<path class="lead" d="M0 30H260"/><path class="body" d="M58 6c10 0 14 6 24 6h96c10 0 14-6 24-6s18 8 18 24-8 24-18 24-14-6-24-6H82c-10 0-14 6-24 6S40 46 40 30 48 6 58 6z"/>${band(88, b[s.round])}${band(112, b[s.n])}${band(136, b[lv])}${all ? band(178, 'gold') : `<rect x="178.5" y="8.5" width="12" height="43" class="band none"/>`}<path class="shine" d="M52 17c10-3 18 3 30 3h96c12 0 20-6 30-3"/></g></svg>`;
  };

  /* ---------- lazy script loading ---------- */
  const loaded = {};
  const load = src => (loaded[src] = loaded[src] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = BCC.path(src); s.onload = ok; s.onerror = () => { delete loaded[src]; no(new Error('Yüklenemedi: ' + src)); }; document.head.append(s); }));
  const getLesson = id => load(`lessons/${id}.js`).then(() => load(`lessons/${id}.book.js`).catch(() => {})).then(() => BCC.lessons[id]);
  BCC.load = load; BCC.getLesson = getLesson;

  const put = (html, title) => { main.innerHTML = html; document.title = title + ' | Bilkent Devre Yarışması'; BCC.hydrate(); wide(); };
  /* anything wider than its box scrolls, so it must be reachable with the keyboard */
  const wide = () => {
    /* a display equation that is a little too wide is set slightly smaller before it is allowed to scroll */
    main.querySelectorAll('.eq').forEach(e => { e.style.fontSize = ''; const r = e.clientWidth / e.scrollWidth; if (r < 1 && r > 0) e.style.fontSize = Math.max(.76, r * .985).toFixed(3) + 'em'; });
    main.querySelectorAll('.eq,.figbox,.gfig,.xout,.tw,.sheet dd').forEach(e => { if (e.scrollWidth > e.clientWidth + 1) { e.tabIndex = 0; e.setAttribute('role', 'group'); e.setAttribute('aria-label', e.matches('.tw') ? 'Tablo, yana kaydırılabilir' : e.matches('.figbox,.gfig,.xout') ? 'Çizim, yana kaydırılabilir' : 'Denklem, yana kaydırılabilir'); } });
  };
  let wq = 0; new MutationObserver(() => { if (!wq) wq = requestAnimationFrame(() => { wq = 0; wide(); }); }).observe(main, { childList: true, subtree: true });
  addEventListener('resize', () => wide()); main.addEventListener('toggle', () => wide(), true);
  document.fonts && document.fonts.ready.then(() => wide());
  function refreshMeter() { const t = $('#prog'); if (!t) return; const n = BCC.SESSIONS.reduce((a, s) => a + levels(s.id), 0); t.textContent = `${n} / ${BCC.SESSIONS.length * 4} seviye tamamlandı`; }

  /* ---------- home ---------- */
  const nm = s => `${s.round}. Tur, ${s.n}. ders`;
  function home() {
    /* continue where the reader was last, or with the first unfinished session of that round */
    const last = BCC.SESSIONS.find(s => s.id === D.last), pool = last ? BCC.inRound(last.round) : BCC.SESSIONS, next = (last && levels(last.id) < 4 ? last : null) || pool.find(s => levels(s.id) < 4) || BCC.SESSIONS.find(s => levels(s.id) < 4) || BCC.SESSIONS[0], started = Object.keys(D.seen).length;
    const row = s => { const lv = levels(s.id); return `<li><a href="#/lesson/${s.id}">${BCC.resistor(s, { up: 1 })}<span class="ct"><strong>${s.n}. ${esc(s.title)}</strong><span>${esc(s.line)}</span></span><span class="cl">${lv === 4 ? '4 seviyenin tümü tamamlandı' : lv ? lv + ' / 4 seviye tamamlandı' : D.seen[s.id] ? 'Başlandı' : 'Başlanmadı'}</span></a></li>`; };
    put(`<section class="hero"><div class="hero-in"><div class="hero-t"><h1>Bilkent Devre Yarışması’na hazırlık</h1><p>1. ve 2. Tur konuları, akımın tanımından rezonansa kadar. Tüm formüller türetilir, her devre site üzerinde çözülüp doğrulanabilir ve her ders bir zor soruyla sona erer.</p><p class="cta"><a class="btn big" href="#/lesson/${next.id}">${started ? 'Devam et: ' + nm(next).replace('Round ', 'Round\u00a0') : '1. Tura başla'}</a>${started ? '<a class="btn big ghost" href="#/mock">Deneme sınavı</a>' : '<a class="btn big ghost" href="#/lesson/t1">2. Tura başla</a>'}</p></div><div class="hero-f"><iframe src="${BCC.path('figures/bench.html')}${document.documentElement.dataset.theme === 'dark' ? '' : '?light'}" title="Anahtarı çalıştırılabilen bir devre: pil, bir direnç üzerinden kondansatörü doldurur; ölçü aletinin ibresi gerilimi gösterir" loading="eager"></iframe></div></div></section>
    <section class="wrap series" aria-labelledby="ses"><h2 id="ses">İki turda on üç ders</h2><p class="sub">Her ders bir dirençle gösterilir. Renk koduna göre ilk iki bant turun ve dersin numarasını, üçüncü bant tamamlanan seviye sayısını verir. Dört seviye de tamamlandığında altın renkli bir bant eklenir.</p>
    <div class="branches">${BCC.ROUNDS.map(r => `<div><h3 id="round${r.n}">${r.n}. Tur: ${r.name}</h3><p class="rsub">${r.sub}</p><ol class="chain" aria-labelledby="round${r.n}">${BCC.inRound(r.n).map(row).join('')}</ol></div>`).join('')}</div></section>
    <section class="wrap" aria-labelledby="pr"><h2 id="pr">Uygulama</h2><div class="prac">
      <a href="#/games"><strong>Oyunlar</strong><span>Direnç ağlarını sadeleştirme, arızalı elemanı bulma, sönümlü salınımı eşleştirme, fazör oluşturma ve rezonansa ayarlama.</span></a>
      <a href="#/bench"><strong>Devre simülatörü</strong><span>Çizilen herhangi bir devrenin çözümü: doğru akım, anahtarlama sonrası geçici durum veya seçilen frekansta sinüzoidal kalıcı durum.</span></a>
      <a href="#/book"><strong>Kitaptan sorular</strong><span>Alexander ve Sadiku’nun kitabından uyarlanmış, derslere göre sıralanmış, ayrıntılı çözümlü ek sorular.</span></a>
      <a href="#/review"><strong>Bilgi kartları</strong><span>Kavramların ve formüllerin tekrarı. Bilinmeyen kartlar daha kısa aralıklarla yeniden sorulur.</span></a>
      <a href="#/formulas"><strong>Formül kâğıtları</strong><span>Ezbere bilmeye değer her sonuç; her tur için yazdırılabilir bir sayfa.</span></a>
      <a href="#/mock"><strong>Deneme sınavları</strong><span>Her tur için bir tane: 2 saatte 20 kısa soru, 3 saatte 6 yazılı soru.</span></a></div></section>
    <section class="wrap exam" aria-labelledby="ex"><h2 id="ex">Sınavlar nasıl olacak?</h2><div class="cols"><div><h3>1. Tur, Ön Eleme</h3><p>2 saatte yaklaşık 20 kısa cevaplı ve çoktan seçmeli soru, 100 puan üzerinden. İlk 120 kişi 2. Tura geçer. Planlanan tarih 31 Ocak 2027 Pazar.</p><p>Cebir ve doğrusal denklem sistemleri bilmen yeter. Kapsam dışı: indüktörler, alternatif akım, işlemsel yükselteçler, transistörler ve ideal anahtar dışındaki diyotlar.</p></div><div><h3>2. Tur, Eleme</h3><p>3 saatte altı yazılı soru; kısmi puan verilir, toplam 100 puan. İlk 80 kişi Çeyrek Finale geçer. Planlanan tarih 28 Şubat 2027 Pazar.</p><p>1. Turdaki her şeyin bilindiği varsayılır. Türev, diferansiyel denklemler ve karmaşık sayılar burada sıfırdan anlatılır. Kapsam dışı: Laplace dönüşümü, işlemsel yükselteçler, transistörler, iki kapılı devreler ve üç fazlı güç.</p></div></div><p>İki sınav da Bilkent’te, yüz yüze ve kâğıt üzerinde yapılacak. İlk 120 ve ilk 80 kişilik kontenjan, lise ve lisans sıralamaları arasında paylaşılır. Bütün bu bilgiler 28 Kasım 2026 tarihli taslak plandan alınmıştır ve değişebilir; IEEE Bilkent’in resmî kanallarından doğrula.</p></section>`, 'Ana sayfa');
  }

  /* ---------- lesson reader ---------- */
  const LV = { 1: ['1. Seviye', 'Temel sorular. Her soru tek bir kavrama dayanır.'], 2: ['2. Seviye', 'Sınav düzeyinde sorular. Her soruda iki kavram birlikte kullanılır.'], 3: ['3. Seviye', 'İleri düzey sorular. Hesaba başlamadan önce yöntem seçilmelidir.'], 4: ['Zor soru', 'Yarışmanın en zor düzeyinde bir soru. İpuçlarını açmadan önce soru üzerinde en az yirmi dakika çalışınız.'] };
  function stagesOf(L) {
    const st = [{ t: 'Giriş', k: 'pre' }];
    L.sections.forEach((s, i) => st.push({ t: s.title, k: 'sec', i }));
    st.push({ t: 'Tekrar', k: 'recall' });
    [1, 2, 3, 4].forEach(l => { if (L.problems.some(p => p.level === l)) st.push({ t: LV[l][0], k: 'lv', l }); });
    if ((BCC.books[L.id] || []).length) st.push({ t: 'Kitaptan sorular', k: 'book' });
    return st;
  }
  BCC.stagesOf = stagesOf;
  function lesson(id, at) {
    const S = BCC.SESSIONS.find(s => s.id === id); if (!S) return notFound();
    getLesson(id).then(L => {
      const st = stagesOf(L), i = Math.max(0, Math.min(st.length - 1, +at || 0)), c = st[i], seen = D.seen[id] || {};
      BCC.store.see(id, i); D.last = id; save();
      const status = (s, j) => (s.k === 'lv' ? (L.problems.map((p, q) => [p, q]).filter(z => z[0].level === s.l).every(z => D.solved[id + '.' + z[1]]) ? 'done' : '') : seen[j] ? 'done' : '');
      let body = '';
      if (c.k === 'pre') body = `<div class="intro">${BCC.md(L.intro)}</div><h2>Kazanımlar</h2><ul class="goals">${L.goals.map(g => `<li>${BCC.inline(g)}</li>`).join('')}</ul><h2>Ön bilgiler</h2><p>Emin olmadığınız başlıkları açıp inceleyiniz. Tümünü biliyorsanız sonraki bölüme geçiniz.</p>${L.prereqs.map(p => `<details class="pre"><summary>${BCC.inline(p.title)}</summary><div>${BCC.block(p.body)}</div></details>`).join('')}`;
      else if (c.k === 'sec') body = `<h2>${BCC.inline(c.t)}</h2>` + BCC.block(L.sections[c.i].body);
      else if (c.k === 'recall') body = `<h2>Tekrar</h2><p>Kartı çevirmeden önce cevabı yazınız veya sesli olarak söyleyiniz. Bu kartlar <a href="#/review">bilgi kartları</a> bölümünde de yer alır; bilinmeyenler orada daha kısa aralıklarla yeniden sorulur.</p><div class="cards">${L.recall.map(r => `<details class="card"><summary>${BCC.inline(r[0])}</summary><div>${BCC.md(r[1])}</div></details>`).join('')}</div>`;
      else if (c.k === 'lv') { let n = 0; body = `<h2>${LV[c.l][0]}</h2><p class="sub">${LV[c.l][1]}</p>` + L.problems.map((p, q) => (p.level === c.l ? BCC.problem(p, { key: id + '.' + q, n: L.problems.filter(z => z.level === c.l).length > 1 ? ++n : 0 }) : '')).join(''); }
      else body = bookHtml(id);
      const nxt = st[i + 1], nS = BCC.SESSIONS.find(z => z.round === S.round && z.n === S.n + 1);
      put(`<div class="lesson t-${BCC.BAND[S.n]}"><header class="lhead"><div class="lh-in">${BCC.resistor(S)}<div><p class="lr">${S.round}. Tur: ${BCC.ROUNDS[S.round - 1].name}</p><h1>${S.n}. ${esc(S.title)}</h1></div></div></header>
        <div class="lbody"><nav class="rail" aria-label="Bu dersin bölümleri"><details class="railbox"><summary>Bölüm ${i + 1} / ${st.length}: ${BCC.inline(c.t)}</summary><ol>${st.map((s, j) => `<li class="${status(s, j)}${s.k === 'lv' ? ' lvl' : ''}"><a href="#/lesson/${id}/${j}"${j === i ? ' aria-current="step"' : ''}>${BCC.inline(s.t)}${status(s, j) ? `<span class="vh"> (${s.k === 'lv' ? 'çözüldü' : 'görüntülendi'})</span>` : ''}</a></li>`).join('')}</ol></details></nav>
        <div class="content" id="content">${body}<nav class="pn" aria-label="Önceki ve sonraki bölüm">${i ? `<a class="btn ghost" href="#/lesson/${id}/${i - 1}">Geri: ${BCC.inline(st[i - 1].t)}</a>` : '<span></span>'}${nxt ? `<a class="btn" href="#/lesson/${id}/${i + 1}">İleri: ${BCC.inline(nxt.t)}</a>` : nS ? `<a class="btn" href="#/lesson/${nS.id}">Sonraki ders: ${esc(nS.title)}</a>` : `<a class="btn" href="#/mock/r${S.round}">${S.round}. Tur deneme sınavı</a>`}</nav></div></div></div>`, `${S.title}: ${String(c.t).replace(/\$/g, '')}`);
      const rb = $('.railbox'), wide = matchMedia('(min-width:1000px)'); rb.open = wide.matches;
    }).catch(oops);
  }
  function bookHtml(id) {
    const B = BCC.books[id] || [];
    return `<h2>Kitaptan sorular</h2><p>Bu sorular Alexander ve Sadiku’nun <em>Fundamentals of Electric Circuits</em> kitabındaki sorulardan uyarlanmıştır. Metinleri ve çizimleri yeniden hazırlanmış, sayısal değerleri değiştirilmiştir. Başlığın altındaki numara, sorunun kitaptaki karşılığını gösterir.</p>` + B.map((p, i) => BCC.problem(p, { key: id + '.b' + i, n: i + 1 })).join('');
  }
  function book() {
    put('<div class="wrap page"><h1>Kitaptan sorular</h1><p>Sorular yükleniyor…</p></div>', 'Kitaptan sorular');
    Promise.all(BCC.SESSIONS.map(s => getLesson(s.id).catch(() => {}))).then(() => put(`<div class="wrap page"><h1>Kitaptan sorular</h1><p class="sub">Alexander ve Sadiku’nun <em>Fundamentals of Electric Circuits</em> kitabından uyarlanmış, derslere göre sıralanmış ek sorular.</p>${BCC.ROUNDS.map(r => `<section class="rgroup"><h2>${r.n}. Tur: ${r.name}</h2><ul class="blist">${BCC.inRound(r.n).map(s => { const B = BCC.books[s.id] || [], st = BCC.lessons[s.id] ? stagesOf(BCC.lessons[s.id]).length - 1 : 0, n = B.filter((_, i) => D.solved[s.id + '.b' + i]).length; return B.length ? `<li><a href="#/lesson/${s.id}/${st}"><strong>${s.n}. ${esc(s.title)}</strong><span>${B.map(p => BCC.inline(p.title)).join(', ')}</span><span class="cl">${n} / ${B.length} çözüldü</span></a></li>` : ''; }).join('')}</ul></section>`).join('')}</div>`, 'Kitaptan sorular'));
  }

  /* ---------- flash cards: Leitner boxes 1, 2, 4, 8, 16 days ---------- */
  function review() {
    put('<div class="wrap page"><h1>Bilgi kartları</h1><p>Kartlar yükleniyor…</p></div>', 'Bilgi kartları');
    Promise.all(BCC.SESSIONS.map(s => getLesson(s.id).catch(() => {}))).then(() => {
      const all = []; BCC.SESSIONS.forEach(s => (BCC.lessons[s.id] ? BCC.lessons[s.id].recall : []).forEach((r, i) => all.push({ k: s.id + '.' + i, s, r })));
      const lr = (BCC.SESSIONS.find(s => s.id === D.last) || { round: 1 }).round; let pick = new Set(BCC.inRound(lr).map(s => s.id)), Q = [], cur = null, shown = 0;
      const day = 864e5, due = c => { const q = D.cards[c.k]; return !q || q[1] <= Date.now(); };
      put(`<div class="wrap page narrow"><h1>Bilgi kartları</h1><p class="sub">Cevabı düşündükten sonra kartı çeviriniz ve bilip bilmediğinizi işaretleyiniz. Bilinen kartlar giderek daha uzun aralıklarla, bilinmeyen kartlar ise aynı oturumda yeniden sorulur.</p>${BCC.ROUNDS.map(r => `<fieldset class="pick"><legend>${r.n}. Tur</legend>${BCC.inRound(r.n).map(s => `<label class="chip"><input type="checkbox"${pick.has(s.id) ? ' checked' : ''} value="${s.id}">${s.n}. ${esc(s.title)}</label>`).join('')}</fieldset>`).join('')}<div id="deck" aria-live="polite"></div></div>`, 'Bilgi kartları');
      const deck = $('#deck');
      const fill = every => { Q = all.filter(c => pick.has(c.s.id) && (every || due(c))); for (let i = Q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [Q[i], Q[j]] = [Q[j], Q[i]]; } next(); };
      const next = () => {
        cur = Q.shift();
        if (!cur) { deck.innerHTML = `<div class="fc end"><p><b>${pick.size ? 'Tekrar edilecek kart yoktur.' : 'En az bir ders seçiniz.'}</b> ${pick.size ? 'Yarın yeniden deneyebilir veya şimdi tüm kartları tekrar edebilirsiniz.' : ''}</p>${pick.size ? '<button class="btn" id="again" type="button">Tüm kartları tekrar et</button>' : ''}</div>`; const a = $('#again'); if (a) a.onclick = () => fill(true); return; }
        deck.innerHTML = `<div class="fc t-${BCC.BAND[cur.s.n]}"><p class="fcs">${nm(cur.s)}, bu karttan sonra kalan: ${Q.length}</p><div class="fcq">${BCC.md(cur.r[0])}</div><button type="button" class="btn" id="turn">Cevabı göster</button></div>`;
        $('#turn').onclick = () => { $('#turn').outerHTML = `<div class="fca" tabindex="-1">${BCC.md(cur.r[1])}</div><div class="row"><button type="button" class="btn ghost" id="no">Bilemedim</button><button type="button" class="btn" id="yes">Bildim</button></div>`; $('.fca').focus(); $('#yes').onclick = () => { const b = Math.min((D.cards[cur.k] ? D.cards[cur.k][0] : 0) + 1, 5); D.cards[cur.k] = [b, Date.now() + day * Math.pow(2, b - 1) - 36e5]; save(); next(); foc(); }; $('#no').onclick = () => { D.cards[cur.k] = [0, 0]; save(); Q.splice(Math.min(3, Q.length), 0, cur); next(); foc(); }; };
      };
      const foc = () => { const b = $('#deck button'); if (b) b.focus(); };
      document.querySelectorAll('.pick input').forEach(x => x.addEventListener('change', () => { x.checked ? pick.add(x.value) : pick.delete(x.value); fill(); }));
      fill();
    });
  }
  function formulas(rd) {
    const R = BCC.ROUNDS.find(r => 'r' + r.n === rd) || BCC.ROUNDS[(BCC.SESSIONS.find(s => s.id === D.last) || { round: 1 }).round - 1];
    put('<div class="wrap page"><h1>Formül kâğıdı</h1><p>Yükleniyor…</p></div>', 'Formül kâğıdı');
    Promise.all(BCC.inRound(R.n).map(s => getLesson(s.id).catch(() => {}))).then(() => { put(`<div class="wrap page sheet"><h1>Formül kâğıdı, ${R.n}. Tur</h1><nav class="lvls noprint" aria-label="Turlar">${BCC.ROUNDS.map(r => `<a href="#/formulas/r${r.n}"${r === R ? ' aria-current="page"' : ''}>${r.n}. Tur</a>`).join('')}</nav><p class="sub">${R.n}. Turun ezbere bilinmesi gereken formülleri ve geçerlilik koşulları.</p><p class="noprint"><button class="btn small" type="button" id="pr">Bu sayfayı yazdır</button></p>${BCC.inRound(R.n).map(s => { const L = BCC.lessons[s.id]; return L ? `<section class="t-${BCC.BAND[s.n]}"><h2>${s.n}. ${esc(s.title)}</h2><dl>${L.formulas.map(f => `<div><dt>${BCC.inline(f[0])}</dt><dd>${BCC.tex(f[1], true)}<p>${BCC.inline(f[2] || '')}</p></dd></div>`).join('')}</dl></section>` : ''; }).join('')}</div>`, 'Formül kâğıdı'); $('#pr').onclick = () => print(); });
  }
  function about() {
    put(`<div class="wrap page narrow"><h1>Bu site hakkında</h1><p>IEEE Bilkent Öğrenci Kolu ile Bilkent Elektrik ve Elektronik Mühendisliği Bölümünün düzenlediği Bilkent Devre Yarışması’nın 1. ve 2. Turu (Ön Eleme ve Eleme) için hazırlanmış, bireysel çalışmaya uygun, ücretsiz bir ders sitesidir. Hazırlayan: Muhtasim Hasan Sindeed.</p><h2>İçeriğin kaynakları</h2><p>Konuların sırası yarışmanın konu listesine göre düzenlenmiştir. İşaret kuralları ve konu akışında ayrıca Bilkent Üniversitesinde kullanılan EEE 202 Devre Teorisi notları ve slaytları esas alınmıştır; bunlar arasında Ayhan Altıntaş ve Manouchehr Takrimi’nin notları da bulunmaktadır. Anlatımlar, çizimler ve sorular bu site için hazırlanmıştır.</p><p>Kitaptan sorular, C. K. Alexander ve M. N. O. Sadiku’nun <em>Fundamentals of Electric Circuits</em> (McGraw-Hill) kitabından uyarlanmıştır. Metinler yeniden yazılmış, sayısal değerler değiştirilmiştir. Özgün sorular için kitaba başvurunuz. Soru numaraları baskıdan baskıya değişebildiğinden numarayla birlikte konu da karşılaştırılmalıdır.</p><p>Soruların hiçbiri yarışmanın soru çağrısından alınmamıştır; içerik, sınav sorularının ön gösterimi niteliğinde değildir.</p><h2>Cevapların doğrulanması</h2><p>Sitedeki her devre tek bir tanımla saklanır; bu tanım hem çizimde hem de devre çözücüde kullanılır. Cevap anahtarları çözücünün sonuçlarıyla, çözücünün uygulanamadığı durumlarda ise ikinci bir hesapla karşılaştırılmıştır. Bir hata tespit ederseniz lütfen sitenin GitHub sayfasından bildiriniz. Türkçe metinde ondalık ayırıcı olarak, çizimlerde ve hesap makinelerinde olduğu gibi nokta kullanılmıştır; cevap girilirken virgül de kullanılabilir.</p><h2>İlerleme kaydı</h2><p>İlerleme kaydı yalnızca bu tarayıcıda saklanır ve iki dilde ortaktır. Hiçbir veri dışarıya gönderilmez.</p><p><button class="btn ghost" type="button" id="wipe">İlerleme kaydını sil</button> <span id="wiped" role="status"></span></p><h2>Kullanılan araçlar</h2><p>Formüllerde KaTeX, videolarda Manim, yazı tipi olarak Atkinson Hyperlegible Next ve Barlow Semi Condensed kullanılmıştır.</p></div>`, 'Hakkında');
    let armed = false; $('#wipe').onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Silmek için yeniden bas'; return; } Object.keys(D).forEach(k => (D[k] = k === 'last' ? undefined : {})); save(); armed = false; e.target.textContent = 'İlerleme kaydını sil'; $('#wiped').textContent = 'İlerleme kaydı silindi.'; refreshMeter(); };
  }
  const notFound = () => put('<div class="wrap page"><h1>Sayfa bulunamadı</h1><p><a href="#/">Ana sayfaya</a> dönerek bir ders seçiniz.</p></div>', 'Bulunamadı');
  const oops = e => { console.error(e); put(`<div class="wrap page"><h1>Bu bölüm yüklenemedi</h1><p>${esc(e.message)}. İnternet bağlantınızı kontrol edip sayfayı yenileyiniz.</p></div>`, 'Hata'); };

  /* ---------- router ---------- */
  let cleanup = null; BCC.onleave = fn => (cleanup = fn);
  BCC.put = put;
  const viaScript = (f, go) => load(f).then(go).catch(oops);
  let first = true;
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    BCC.resetHydrate();
    const [p, a, b] = location.hash.replace(/^#\/?/, '').split('/');
    if (location.hash && !location.hash.startsWith('#/')) return; /* in-page anchors */
    if (!p) home(); else if (p === 'lesson') lesson(a, b); else if (p === 'review') review(); else if (p === 'formulas') formulas(a); else if (p === 'about') about(); else if (p === 'book') book();
    else if (p === 'games') load('js/games.js').then(() => load('js/games2.js')).then(() => BCC.gamesPage(a, b)).catch(oops); else if (p === 'bench') viaScript('js/bench.js', () => BCC.benchPage()); else if (p === 'mock') viaScript('js/mock.js', () => BCC.mockPage(a)); else notFound();
    document.querySelectorAll('.nav a').forEach(x => { const h = x.getAttribute('href').slice(2); x.toggleAttribute('aria-current', p === h || (h === '' && (!p || p === 'lesson'))); });
    window.scrollTo(0, 0); if (!first) main.focus({ preventScroll: true }); first = false; refreshMeter();
    $('.nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false');
  }
  addEventListener('hashchange', route);
  $('#menu').addEventListener('click', () => { const o = $('.nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', o); });
  $('#skip').addEventListener('click', e => { e.preventDefault(); const c = $('#content') || main; c.tabIndex = -1; c.focus(); });
  $('#theme').addEventListener('click', () => { const h = document.documentElement, d = h.dataset.theme === 'dark' ? 'light' : 'dark'; h.dataset.theme = d; try { localStorage.setItem('bcc-theme', d); } catch (e) {} lab(); document.querySelectorAll('iframe[src^="figures/"]').forEach(f => { f.src = f.src.split('?')[0] + (d === 'dark' ? '' : '?light'); }); });
  const lab = () => ($('#theme').textContent = document.documentElement.dataset.theme === 'dark' ? 'Açık tema' : 'Koyu tema'); lab();
  route();
})();
