/* Generated from ../mock.js by tools/i18n.mjs. Do not edit. */
/* Mock exams: timed or untimed, no feedback until you hand it in. Round 1 is marked by the page. Round 2 is a written paper with a marking scheme. */
(function () {
  const BCC = window.BCC, esc = BCC.esc, $ = s => document.querySelector(s);
  /* a paper in progress survives a reload, for example a change of language */
  let live = {}; try { live = JSON.parse(sessionStorage.getItem('bcc-mock') || '{}'); } catch (e) {} const keep = () => { try { sessionStorage.setItem('bcc-mock', JSON.stringify(live)); } catch (e) {} }; let id = 'r1', M;
  const hours = m => (m % 60 ? m + ' dakikalık' : m / 60 + ' saatlik');
  const past = k => BCC.store.d.mocks[k] || [];
  BCC.mockPage = function (a) {
    if (!/^r[12]$/.test(a || '')) return pickOne();
    id = a; BCC.load(`mocks/${id}.js`).then(() => { M = BCC.mocks[id]; live[id] ? paper() : intro(); }).catch(e => BCC.put(`<div class="wrap page"><h1>Bu bölüm yüklenemedi</h1><p>${esc(e.message)}. İnternet bağlantınızı kontrol edip sayfayı yenileyiniz.</p></div>`, 'Hata'));
  };
  function pickOne() {
    const row = (k, t, d) => { const p = past(k), best = p.length ? Math.max(...p.map(x => x[1])) : null; return `<li><a href="#/mock/${k}"><strong>${t}</strong><span>${d}</span><span class="cl">${live[k] ? 'Devam ediyor' : best === null ? 'Henüz çözülmedi' : 'En iyi sonuç: ' + best + ' / 100'}</span></a></li>`; };
    BCC.put(`<div class="wrap page"><h1>Deneme sınavları</h1><p class="sub">Deneme sınavı, ilgili turun dersleri tamamlandıktan sonra çözülmelidir. Sorular bu site için hazırlanmıştır; gerçek sınavların ön gösterimi değildir.</p><ul class="blist">${row('r1', '1. Tur: Ön Eleme', '20 kısa cevaplı ve çoktan seçmeli soru, 2 saat.')}${row('r2', '2. Tur: Eleme', '6 yazılı soru, 3 saat; kısmi puanlama için puanlama anahtarı verilmiştir.')}</ul></div>`, 'Deneme sınavları');
  }
  function intro() {
    const p = past(id), W = M.written;
    BCC.put(`<div class="wrap page narrow"><p><a href="#/mock">Tüm deneme sınavları</a></p><h1>${esc(M.title)}</h1><p class="sub">${W ? `${M.questions.length} yazılı soru, toplam 100 puan; Eleme sınavı için planlanan biçimde.` : `${M.questions.length} kısa cevaplı ve çoktan seçmeli soru, her biri ${M.points} puan; Ön Eleme sınavı için planlanan biçimde.`}</p><ul><li>Kâğıt, kalem ve ${W ? 'bilimsel' : 'basit'} bir hesap makinesi hazırlayınız.</li>${W ? '<li>Her soruya yaklaşık 25 dakika ayırınız ve kontrol için yarım saat bırakınız. Önce altı sorunun tamamını okuyunuz, ardından en iyi bildiğiniz sorudan başlayınız.</li><li>Tüm işlemleri sınavdaki gibi kâğıda yazınız. Bu sayfaya yalnızca sonuçları giriniz.</li><li>Sınav teslim edildiğinde sonuçlar otomatik olarak puanlanır. Ardından işlemlerinizi puanlama anahtarıyla karşılaştırarak kısmi puanınızı belirleyiniz.</li>' : '<li>Her soruya yaklaşık altı dakika ayırınız. Önce bildiğiniz soruları çözünüz.</li><li>Sınav teslim edilene kadar geri bildirim verilmez. Teslimden sonra her sorunun çözümü gösterilir.</li>'}<li>Sekme açık kaldığı sürece sayfadan ayrılabilir veya dili değiştirebilir, ardından sınava kaldığınız yerden devam edebilirsiniz.</li></ul><p class="row"><button class="btn big" type="button" id="t1">${hours(M.minutes)} süreyle başla</button><button class="btn big ghost" type="button" id="t0">Süresiz başla</button></p>${p.length ? `<h2>Önceki sonuçlar</h2><ul>${p.map(a => `<li>${new Date(a[0]).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}: ${a[1]} / 100${a[2] ? ', ' + a[2] + ' dakikada' : ''}</li>`).join('')}</ul>` : ''}</div>`, M.title);
    const go = timed => { live[id] = { t0: Date.now(), timed, a: {} }; keep(); paper(); };
    $('#t1').onclick = () => go(true); $('#t0').onclick = () => go(false);
  }
  const plot = q => (q.plot ? BCC.plot(q.plot) : ''), total = () => M.questions.reduce((n, q) => n + q.ask.length, 0);
  const field = (a, n, label) => (a.options ? a.options.map((o, k) => `<label class="radio"><input type="radio" name="${n}" value="${k}">${BCC.inline(o)}</label>`).join('') : `<label class="mnum"><span>${BCC.inline(a.q)}</span> <span class="num"><input type="text" name="${n}" autocomplete="off" spellcheck="false" aria-label="${label}${a.unit ? ', cevabın birimi ' + esc(a.unit) : ''}">${a.unit ? `<span class="unit" aria-hidden="true">${esc(a.unit)}</span>` : ''}</span></label>`);
  function paper() {
    const L = live[id], end = L.t0 + M.minutes * 6e4, W = M.written, key = id;
    BCC.put(`<div class="wrap page narrow mock"><h1>${esc(M.title)}</h1><div class="mbar"><span id="mt" role="timer"></span><span id="mc"></span><button class="btn small ghost" type="button" id="hide">${L.timed ? 'Saati gizle' : ''}</button></div><form id="mf">${M.questions.map((q, i) => `<fieldset class="mq" id="mq${i}"><legend>${W ? `${i + 1}. soru: ${BCC.inline(q.title)} (${q.points} puan)` : `${i + 1}. soru`}</legend>${BCC.md(q.text)}${q.fig ? BCC.fig(q) : ''}${plot(q)}${q.ask.map((a, k) => field(a, `m${i}_${k}`, W ? `${i + 1}. soru, ${'abcdefgh'[k]} şıkkı` : `${i + 1}. soru`)).join('')}</fieldset>`).join('')}<button class="btn big" type="submit">Sınavı teslim et</button><p id="mw" role="status"></p></form></div>`, M.title);
    const f = $('#mf'), mt = $('#mt'), mc = $('#mc'), N = total(), filled = () => Object.values(L.a).filter(x => x !== '').length;
    Object.keys(L.a).forEach(k => { const el = f.elements[k]; if (el) el.value = L.a[k]; });
    const count = () => (mc.textContent = `${filled()} / ${N} ${W ? 'sonuç yazıldı' : 'soru cevaplandı'}`);
    const read = e => { if (e.target.name) { L.a[e.target.name] = e.target.value; keep(); count(); } }; f.addEventListener('input', read); f.addEventListener('change', read); count();
    const hb = $('#hide'); if (!L.timed) hb.remove(); else hb.onclick = () => { mt.hidden = !mt.hidden; hb.textContent = mt.hidden ? 'Saati göster' : 'Saati gizle'; };
    const tick = () => { if (!live[key]) return; if (!L.timed) { mt.textContent = 'Süre yok'; return; } const s = Math.max(0, Math.round((end - Date.now()) / 1000)); mt.textContent = s ? `Kalan süre ${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : 'Süre doldu. Sınavı teslim edebilir veya süre sınırı olmadan tamamlayabilirsiniz.'; }; tick();
    const iv = setInterval(tick, 1000); BCC.onleave(() => clearInterval(iv));
    let warned = false;
    f.addEventListener('submit', e => { e.preventDefault(); const left = N - filled(); if (left && !warned) { warned = true; $('#mw').textContent = `${left} ${W ? (left === 1 ? 'sonuç' : 'sonuç') : left === 1 ? 'soru' : 'soru'} boş bırakıldı. Yine de teslim etmek için düğmeye yeniden basınız.`; return; } clearInterval(iv); result(); });
  }
  const right = (a, v) => v !== undefined && v !== '' && (a.options ? +v === a.answer : BCC.near(BCC.readNum(v, a.unit), a.ans, a.tol));
  const shown = (a, v) => (a.options ? BCC.inline(a.options[+v]) : esc(v) + (a.unit && !/[a-zΩ°µ]\s*$/i.test(v) ? ' ' + esc(a.unit) : ''));
  function result() {
    const L = live[id], W = M.written, D = BCC.store.d, mins = L.timed ? Math.min(999, Math.round((Date.now() - L.t0) / 6e4)) : 0, list = (D.mocks[id] = D.mocks[id] || []), entry = [Date.now(), 0, mins];
    const R = M.questions.map((q, i) => q.ask.map((a, k) => { const v = L.a[`m${i}_${k}`]; return { v, ok: right(a, v) }; }));
    const tick = W ? M.questions.map((q, i) => q.rubric.map(z => R[i][z[2]].ok)) : null;
    const got = i => (W ? M.questions[i].rubric.reduce((n, z, k) => n + (tick[i][k] ? z[1] : 0), 0) : R[i][0].ok ? M.points : 0), of = i => (W ? M.questions[i].points : M.points);
    const score = () => M.questions.reduce((n, _, i) => n + got(i), 0);
    const byS = () => { const by = {}; M.questions.forEach((q, i) => [].concat(q.s).forEach(s => { const b = (by[s] = by[s] || [0, 0]); b[0] += got(i); b[1] += of(i); })); return by; };
    const listHtml = () => { const by = byS(), weak = Object.keys(by).filter(k => by[k][0] < by[k][1]).sort((a, b) => by[a][0] / by[a][1] - by[b][0] / by[b][1]); return (weak.length ? weak : Object.keys(by)).map(k => { const s = BCC.SESSIONS.find(z => z.id === k); return `<li><a href="#/lesson/${k}"><strong>${s.n}. ${esc(s.title)}</strong><span></span><span class="cl">${by[k][0]} / ${by[k][1]} puan</span></a></li>`; }).join(''); };
    entry[1] = score(); list.push(entry); BCC.store.save(); delete live[id]; keep();
    BCC.put(`<div class="wrap page narrow mock"><h1 id="msc" aria-live="polite">100 üzerinden ${entry[1]}</h1><p class="sub">${mins ? `${mins} dakikada tamamlandı. ` : ''}${W ? 'Doğru sonuçların ve bu sonuçlara götüren işlemlerin puanları işaretlenmiştir. Şimdi kâğıdınızı inceleyiniz. Sonuç yanlış olsa bile, işleminizin karşıladığı her satırı işaretleyiniz; kâğıdınızda göstermediğiniz satırların işaretini kaldırınız.' : score() < 100 ? 'Tekrara listenin en üstündeki dersten başlayınız.' : 'Tüm cevaplar doğrudur.'}</p><h2>${W ? 'Dersler (en düşük sonuçtan başlayarak)' : 'Sonraki çalışma'}</h2><ul class="blist" id="mls">${listHtml()}</ul><h2>Sınav kâğıdınız</h2>${M.questions.map((q, i) => {
      const all = R[i].every(z => z.ok), none = R[i].every(z => !z.v);
      return `<article class="problem ${all ? 'done' : ''}"><header><h3>${i + 1}. ${BCC.inline(q.title)}</h3><span class="state ${all ? '' : 'miss'}" id="ms${i}">${W ? `${got(i)} / ${q.points} puan` : all ? 'Doğru' : none ? 'Boş' : 'Yanlış'}</span></header>${BCC.md(q.text)}${q.fig ? BCC.fig(q) : ''}${plot(q)}${q.ask.map((a, k) => { const z = R[i][k]; return `<p>${W ? BCC.inline(a.q) + '<br>' : ''}${z.v !== undefined && z.v !== '' ? `Cevabınız: <b>${shown(a, z.v)}</b>${W ? (z.ok ? ', doğru. ' : ', yanlış. ') : '. '}` : W ? 'Cevap verilmedi. ' : ''}${W && z.ok ? '' : `Doğru cevap: <b>${a.options ? BCC.inline(a.options[a.answer]) : String(a.ans).replace('-', '−') + (a.unit ? ' ' + esc(a.unit) : '')}</b>.`}</p>`; }).join('')}<details class="sol"><summary>Adım adım çözüm</summary>${BCC.steps(q.steps)}</details>${W ? `<fieldset class="mark"><legend>Puanlama anahtarı</legend>${q.rubric.map((z, k) => `<label><input type="checkbox" data-i="${i}" data-k="${k}"${tick[i][k] ? ' checked' : ''}><span>${BCC.inline(z[0])}</span><b>${z[1]} ${z[1] === 1 ? 'puan' : 'puan'}</b></label>`).join('')}</fieldset>` : ''}</article>`; }).join('')}<p><a class="btn" href="#/">Derslere dön</a></p></div>`, M.title + ' sonucu');
    document.querySelectorAll('.mark input').forEach(x => x.addEventListener('change', () => { const i = +x.dataset.i; tick[i][+x.dataset.k] = x.checked; entry[1] = score(); BCC.store.save(); $('#msc').textContent = `100 üzerinden ${entry[1]}`; const st = $('#ms' + i); st.textContent = `${got(i)} / ${of(i)} puan`; st.classList.toggle('miss', got(i) < of(i)); $('#mls').innerHTML = listHtml(); }));
    window.scrollTo(0, 0); $('#main').focus({ preventScroll: true });
  }
})();
