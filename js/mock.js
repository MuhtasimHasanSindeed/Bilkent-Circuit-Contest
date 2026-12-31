/* Mock exams: timed or untimed, no feedback until you hand it in. Round 1 is marked by the page. Round 2 is a written paper with a marking scheme. */
(function () {
  const BCC = window.BCC, esc = BCC.esc, $ = s => document.querySelector(s);
  /* a paper in progress survives a reload, for example a change of language */
  let live = {}; try { live = JSON.parse(sessionStorage.getItem('bcc-mock') || '{}'); } catch (e) {} const keep = () => { try { sessionStorage.setItem('bcc-mock', JSON.stringify(live)); } catch (e) {} }; let id = 'r1', M;
  const hours = m => (m % 60 ? m + ' minute' : m / 60 + ' hour');
  const past = k => BCC.store.d.mocks[k] || [];
  BCC.mockPage = function (a) {
    if (!/^r[12]$/.test(a || '')) return pickOne();
    id = a; BCC.load(`mocks/${id}.js`).then(() => { M = BCC.mocks[id]; live[id] ? paper() : intro(); }).catch(e => BCC.put(`<div class="wrap page"><h1>This part did not load</h1><p>${esc(e.message)}. Check your connection and reload the page.</p></div>`, 'Error'));
  };
  function pickOne() {
    const row = (k, t, d) => { const p = past(k), best = p.length ? Math.max(...p.map(x => x[1])) : null; return `<li><a href="#/mock/${k}"><strong>${t}</strong><span>${d}</span><span class="cl">${live[k] ? 'In progress' : best === null ? 'Not taken yet' : 'Best so far: ' + best + ' out of 100'}</span></a></li>`; };
    BCC.put(`<div class="wrap page"><h1>Mock exams</h1><p class="sub">Take one when you have finished the sessions of that round. The questions were written for this site and are not a preview of the real papers.</p><ul class="blist">${row('r1', 'Round 1: Pre-Selection', '20 short-answer and multiple-choice questions, 2 hours.')}${row('r2', 'Round 2: Selection', '6 written problems, 3 hours, with a marking scheme for partial credit.')}</ul></div>`, 'Mock exams');
  }
  function intro() {
    const p = past(id), W = M.written;
    BCC.put(`<div class="wrap page narrow"><p><a href="#/mock">All mock exams</a></p><h1>${esc(M.title)}</h1><p class="sub">${W ? `${M.questions.length} written problems, 100 points in total, in the format planned for the Selection exam.` : `${M.questions.length} short-answer and multiple-choice questions, ${M.points} points each, in the format planned for the Pre-Selection exam.`}</p><ul><li>Have paper, a pen and a ${W ? 'scientific' : 'simple'} calculator ready.</li>${W ? '<li>Plan about 25 minutes per problem and keep half an hour for checking. Read all six first and begin with the one you like best.</li><li>Write full working on paper, as you would in the exam. Type only the results here.</li><li>When you hand in, the page marks your results. You then compare your working with the marking scheme and give yourself the partial credit that it earns.</li>' : '<li>Plan about six minutes per question. Do the ones you recognise first.</li><li>You get no feedback until you hand the paper in. Then every question opens with its solution.</li>'}<li>You can leave this page or change the language and come back while the tab stays open.</li></ul><p class="row"><button class="btn big" type="button" id="t1">Start with a ${hours(M.minutes)} timer</button><button class="btn big ghost" type="button" id="t0">Start without a timer</button></p>${p.length ? `<h2>Your earlier attempts</h2><ul>${p.map(a => `<li>${new Date(a[0]).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}: ${a[1]} out of 100${a[2] ? ', in ' + a[2] + ' minutes' : ''}</li>`).join('')}</ul>` : ''}</div>`, M.title);
    const go = timed => { live[id] = { t0: Date.now(), timed, a: {} }; keep(); paper(); };
    $('#t1').onclick = () => go(true); $('#t0').onclick = () => go(false);
  }
  const plot = q => (q.plot ? BCC.plot(q.plot) : ''), total = () => M.questions.reduce((n, q) => n + q.ask.length, 0);
  const field = (a, n, label) => (a.options ? a.options.map((o, k) => `<label class="radio"><input type="radio" name="${n}" value="${k}">${BCC.inline(o)}</label>`).join('') : `<label class="mnum"><span>${BCC.inline(a.q)}</span> <span class="num"><input type="text" name="${n}" autocomplete="off" spellcheck="false" aria-label="${label}${a.unit ? ', answer in ' + esc(a.unit) : ''}">${a.unit ? `<span class="unit" aria-hidden="true">${esc(a.unit)}</span>` : ''}</span></label>`);
  function paper() {
    const L = live[id], end = L.t0 + M.minutes * 6e4, W = M.written, key = id;
    BCC.put(`<div class="wrap page narrow mock"><h1>${esc(M.title)}</h1><div class="mbar"><span id="mt" role="timer"></span><span id="mc"></span><button class="btn small ghost" type="button" id="hide">${L.timed ? 'Hide the clock' : ''}</button></div><form id="mf">${M.questions.map((q, i) => `<fieldset class="mq" id="mq${i}"><legend>${W ? `Problem ${i + 1}: ${BCC.inline(q.title)} (${q.points} points)` : `Question ${i + 1}`}</legend>${BCC.md(q.text)}${q.fig ? BCC.fig(q) : ''}${plot(q)}${q.ask.map((a, k) => field(a, `m${i}_${k}`, W ? `Problem ${i + 1}, part ${'abcdefgh'[k]}` : `Question ${i + 1}`)).join('')}</fieldset>`).join('')}<button class="btn big" type="submit">Hand in the paper</button><p id="mw" role="status"></p></form></div>`, M.title);
    const f = $('#mf'), mt = $('#mt'), mc = $('#mc'), N = total(), filled = () => Object.values(L.a).filter(x => x !== '').length;
    Object.keys(L.a).forEach(k => { const el = f.elements[k]; if (el) el.value = L.a[k]; });
    const count = () => (mc.textContent = `${filled()} of ${N} ${W ? 'results filled in' : 'answered'}`);
    const read = e => { if (e.target.name) { L.a[e.target.name] = e.target.value; keep(); count(); } }; f.addEventListener('input', read); f.addEventListener('change', read); count();
    const hb = $('#hide'); if (!L.timed) hb.remove(); else hb.onclick = () => { mt.hidden = !mt.hidden; hb.textContent = mt.hidden ? 'Show the clock' : 'Hide the clock'; };
    const tick = () => { if (!live[key]) return; if (!L.timed) { mt.textContent = 'No timer'; return; } const s = Math.max(0, Math.round((end - Date.now()) / 1000)); mt.textContent = s ? `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} left` : 'Time is up. Hand in, or finish at your own pace.'; }; tick();
    const iv = setInterval(tick, 1000); BCC.onleave(() => clearInterval(iv));
    let warned = false;
    f.addEventListener('submit', e => { e.preventDefault(); const left = N - filled(); if (left && !warned) { warned = true; $('#mw').textContent = `${left} ${W ? (left === 1 ? 'result is' : 'results are') : left === 1 ? 'question is' : 'questions are'} still empty. Press the button again to hand in anyway.`; return; } clearInterval(iv); result(); });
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
    const listHtml = () => { const by = byS(), weak = Object.keys(by).filter(k => by[k][0] < by[k][1]).sort((a, b) => by[a][0] / by[a][1] - by[b][0] / by[b][1]); return (weak.length ? weak : Object.keys(by)).map(k => { const s = BCC.SESSIONS.find(z => z.id === k); return `<li><a href="#/lesson/${k}"><strong>${s.n}. ${esc(s.title)}</strong><span></span><span class="cl">${by[k][0]} of ${by[k][1]} points</span></a></li>`; }).join(''); };
    entry[1] = score(); list.push(entry); BCC.store.save(); delete live[id]; keep();
    BCC.put(`<div class="wrap page narrow mock"><h1 id="msc" aria-live="polite">${entry[1]} out of 100</h1><p class="sub">${mins ? `Finished in ${mins} minutes. ` : ''}${W ? 'Marks for right results are filled in, together with the working that leads to them. Now go through your paper. Tick every line that your working earns, even where the result went wrong, and untick a line that you did not show.' : score() < 100 ? 'Start your revision with the session at the top of this list.' : 'Every answer is right.'}</p><h2>${W ? 'Sessions, weakest first' : 'Where to go next'}</h2><ul class="blist" id="mls">${listHtml()}</ul><h2>Your paper</h2>${M.questions.map((q, i) => {
      const all = R[i].every(z => z.ok), none = R[i].every(z => !z.v);
      return `<article class="problem ${all ? 'done' : ''}"><header><h3>${i + 1}. ${BCC.inline(q.title)}</h3><span class="state ${all ? '' : 'miss'}" id="ms${i}">${W ? `${got(i)} of ${q.points} points` : all ? 'Right' : none ? 'Empty' : 'Wrong'}</span></header>${BCC.md(q.text)}${q.fig ? BCC.fig(q) : ''}${plot(q)}${q.ask.map((a, k) => { const z = R[i][k]; return `<p>${W ? BCC.inline(a.q) + '<br>' : ''}${z.v !== undefined && z.v !== '' ? `Your answer: <b>${shown(a, z.v)}</b>${W ? (z.ok ? ', right. ' : ', wrong. ') : '. '}` : W ? 'No answer. ' : ''}${W && z.ok ? '' : `Correct answer: <b>${a.options ? BCC.inline(a.options[a.answer]) : String(a.ans).replace('-', '−') + (a.unit ? ' ' + esc(a.unit) : '')}</b>.`}</p>`; }).join('')}<details class="sol"><summary>Solution, step by step</summary>${BCC.steps(q.steps)}</details>${W ? `<fieldset class="mark"><legend>Marking scheme</legend>${q.rubric.map((z, k) => `<label><input type="checkbox" data-i="${i}" data-k="${k}"${tick[i][k] ? ' checked' : ''}><span>${BCC.inline(z[0])}</span><b>${z[1]} ${z[1] === 1 ? 'point' : 'points'}</b></label>`).join('')}</fieldset>` : ''}</article>`; }).join('')}<p><a class="btn" href="#/">Back to the sessions</a></p></div>`, M.title + ' result');
    document.querySelectorAll('.mark input').forEach(x => x.addEventListener('change', () => { const i = +x.dataset.i; tick[i][+x.dataset.k] = x.checked; entry[1] = score(); BCC.store.save(); $('#msc').textContent = `${entry[1]} out of 100`; const st = $('#ms' + i); st.textContent = `${got(i)} of ${of(i)} points`; st.classList.toggle('miss', got(i) < of(i)); $('#mls').innerHTML = listHtml(); }));
    window.scrollTo(0, 0); $('#main').focus({ preventScroll: true });
  }
})();
