/* Mock exam: timed or untimed, no feedback until you hand it in. */
(function () {
  const BCC = window.BCC, esc = BCC.esc;
  BCC.mockPage = function () { BCC.load('mocks/r1.js').then(intro); };
  let live = null;
  function intro() {
    const M = BCC.mocks.r1, past = BCC.store.d.mocks.r1 || [];
    if (live) return paper();
    BCC.put(`<div class="wrap page narrow"><h1>${esc(M.title)}</h1><p class="sub">${M.questions.length} short-answer and multiple-choice questions, ${M.points} points each, in the format planned for the Pre-Selection exam.</p><ul><li>Have paper, a pen and a simple calculator ready.</li><li>Plan about six minutes per question. Do the ones you recognise first.</li><li>You get no feedback until you hand the paper in. Then every question opens with its solution.</li><li>You can leave this page and come back while the tab stays open.</li></ul><p class="row"><button class="btn big" type="button" id="t1">Start with a 2 hour timer</button><button class="btn big ghost" type="button" id="t0">Start without a timer</button></p>${past.length ? `<h2>Your earlier attempts</h2><ul>${past.map(a => `<li>${new Date(a[0]).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}: ${a[1]} out of 100${a[2] ? ', in ' + a[2] + ' minutes' : ''}</li>`).join('')}</ul>` : ''}</div>`, 'Mock exam');
    const go = timed => { live = { t0: Date.now(), timed, a: {} }; paper(); };
    document.getElementById('t1').onclick = () => go(true); document.getElementById('t0').onclick = () => go(false);
  }
  function paper() {
    const M = BCC.mocks.r1, end = live.t0 + M.minutes * 6e4;
    BCC.put(`<div class="wrap page narrow mock"><h1>${esc(M.title)}</h1><div class="mbar"><span id="mt" role="timer"></span><span id="mc"></span><button class="btn small ghost" type="button" id="hide">${live.timed ? 'Hide the clock' : ''}</button></div><form id="mf">${M.questions.map((q, i) => { const a = q.ask[0]; return `<fieldset class="mq" id="mq${i}"><legend>Question ${i + 1}</legend>${BCC.md(q.text)}${q.fig ? BCC.fig(q) : ''}${a.options ? a.options.map((o, k) => `<label class="radio"><input type="radio" name="m${i}" value="${k}">${BCC.inline(o)}</label>`).join('') : `<label class="mnum"><span>${BCC.inline(a.q)}</span> <span class="num"><input type="text" name="m${i}" autocomplete="off" spellcheck="false" aria-label="Question ${i + 1}, answer in ${esc(a.unit)}"><span class="unit" aria-hidden="true">${esc(a.unit)}</span></span></label>`}</fieldset>`; }).join('')}<button class="btn big" type="submit">Hand in the paper</button><p id="mw" role="status"></p></form></div>`, 'Mock exam');
    const f = document.getElementById('mf'), mt = document.getElementById('mt'), mc = document.getElementById('mc');
    Object.keys(live.a).forEach(k => { const el = f.elements[k]; if (el) el.value = live.a[k]; });
    const count = () => (mc.textContent = `${Object.values(live.a).filter(x => x !== '').length} of ${M.questions.length} answered`);
    const read = e => { if (e.target.name) { live.a[e.target.name] = e.target.value; count(); } }; f.addEventListener('input', read); f.addEventListener('change', read); count();
    const hb = document.getElementById('hide'); if (!live.timed) hb.remove(); else hb.onclick = () => { mt.hidden = !mt.hidden; hb.textContent = mt.hidden ? 'Show the clock' : 'Hide the clock'; };
    const tick = () => { if (!live) return; if (!live.timed) { mt.textContent = 'No timer'; return; } const s = Math.max(0, Math.round((end - Date.now()) / 1000)); mt.textContent = s ? `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} left` : 'Time is up. Hand in, or finish at your own pace.'; }; tick();
    const iv = setInterval(tick, 1000); BCC.onleave(() => clearInterval(iv));
    let warned = false;
    f.addEventListener('submit', e => { e.preventDefault(); const left = M.questions.length - Object.values(live.a).filter(x => x !== '').length; if (left && !warned) { warned = true; document.getElementById('mw').textContent = `${left} ${left === 1 ? 'question is' : 'questions are'} still empty. Press the button again to hand in anyway.`; return; } clearInterval(iv); result(); });
  }
  function result() {
    const M = BCC.mocks.r1, by = {}; let score = 0;
    const R = M.questions.map((q, i) => { const a = q.ask[0], v = live.a['m' + i]; let ok = false; if (v !== undefined && v !== '') ok = a.options ? +v === a.answer : BCC.near(BCC.readNum(v, a.unit), a.ans, a.tol); if (ok) score += M.points; const b = (by[q.s] = by[q.s] || [0, 0]); b[1]++; if (ok) b[0]++; return { ok, v }; });
    const mins = live.timed ? Math.min(999, Math.round((Date.now() - live.t0) / 6e4)) : 0; const D = BCC.store.d; (D.mocks.r1 = D.mocks.r1 || []).push([Date.now(), score, mins]); BCC.store.save(); live = null;
    const weak = Object.keys(by).filter(k => by[k][0] < by[k][1]).sort((a, b) => by[a][0] / by[a][1] - by[b][0] / by[b][1]);
    BCC.put(`<div class="wrap page narrow mock"><h1>${score} out of 100</h1><p class="sub">${mins ? `Finished in ${mins} minutes. ` : ''}${weak.length ? 'Start your revision with the session at the top of this list.' : 'Every answer is right.'}</p><ul class="blist">${(weak.length ? weak : Object.keys(by)).map(k => { const s = BCC.SESSIONS.find(z => z.id === k); return `<li><a href="#/lesson/${k}"><strong>${s.n}. ${esc(s.title)}</strong><span></span><span class="cl">${by[k][0]} of ${by[k][1]} right</span></a></li>`; }).join('')}</ul><h2>Your paper</h2>${M.questions.map((q, i) => { const a = q.ask[0], r = R[i]; return `<article class="problem ${r.ok ? 'done' : ''}"><header><h3>${i + 1}. ${BCC.inline(q.title)}</h3><span class="state ${r.ok ? '' : 'miss'}">${r.ok ? 'Right' : r.v ? 'Wrong' : 'Empty'}</span></header>${BCC.md(q.text)}${q.fig ? BCC.fig(q) : ''}<p>${r.v !== undefined && r.v !== '' ? `Your answer: <b>${a.options ? BCC.inline(a.options[+r.v]) : esc(r.v) + ' ' + esc(a.unit)}</b>. ` : ''}Correct answer: <b>${a.options ? BCC.inline(a.options[a.answer]) : a.ans + ' ' + esc(a.unit)}</b>.</p><details class="sol"><summary>Solution, step by step</summary>${BCC.steps(q.steps)}</details></article>`; }).join('')}<p><a class="btn" href="#/">Back to the sessions</a></p></div>`, 'Mock exam result');
    window.scrollTo(0, 0); document.getElementById('main').focus({ preventScroll: true });
  }
})();
