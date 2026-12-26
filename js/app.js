/* Router, saved progress, lesson reader and the other pages. */
(function () {
  const BCC = window.BCC, $ = (s, e = document) => e.querySelector(s), esc = BCC.esc, main = $('#main');
  /* ---------- saved progress (this browser only) ---------- */
  const KEY = 'bcc-r1'; let D = { solved: {}, seen: {}, cards: {}, games: {}, mocks: {} };
  try { D = Object.assign(D, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode: progress lasts until the tab closes */ }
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

  /* the resistor that stands for a session: 1st band round, 2nd band session, 3rd band levels finished, 4th gold when all are done */
  BCC.resistor = function (s, o = {}) {
    const lv = levels(s.id), b = BCC.BAND, all = lv === 4;
    const band = (x, c, w = 13) => `<rect x="${x}" y="${x > 168 ? 6 : 12}" width="${w}" height="${x > 168 ? 48 : 36}" class="band ${c}"/>`;
    return `<svg class="res${o.up ? ' up' : ''}" viewBox="${o.up ? '0 0 60 190' : '0 0 260 60'}" aria-hidden="true">${o.up ? '<g transform="translate(60 -35) rotate(90)">' : '<g>'}<path class="lead" d="M0 30H260"/><path class="body" d="M58 6c10 0 14 6 24 6h96c10 0 14-6 24-6s18 8 18 24-8 24-18 24-14-6-24-6H82c-10 0-14 6-24 6S40 46 40 30 48 6 58 6z"/>${band(88, b[1])}${band(112, b[s.n])}${band(136, b[lv])}${all ? band(178, 'gold') : `<rect x="178.5" y="8.5" width="12" height="43" class="band none"/>`}<path class="shine" d="M52 17c10-3 18 3 30 3h96c12 0 20-6 30-3"/></g></svg>`;
  };

  /* ---------- lazy script loading ---------- */
  const loaded = {};
  const load = src => (loaded[src] = loaded[src] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; no(new Error('Could not load ' + src)); }; document.head.append(s); }));
  const getLesson = id => load(`lessons/${id}.js`).then(() => load(`lessons/${id}.book.js`).catch(() => {})).then(() => BCC.lessons[id]);
  BCC.load = load; BCC.getLesson = getLesson;

  const put = (html, title) => { main.innerHTML = html; document.title = title + ' | Bilkent Circuit Contest, Round 1'; BCC.hydrate(); wide(); };
  /* anything wider than its box scrolls, so it must be reachable with the keyboard */
  const wide = () => main.querySelectorAll('.eq,.figbox,.gfig,.xout,.tw,.sheet dd').forEach(e => { if (e.scrollWidth > e.clientWidth + 1) { e.tabIndex = 0; e.setAttribute('role', 'group'); e.setAttribute('aria-label', e.matches('.tw') ? 'Table, scrolls sideways' : e.matches('.figbox,.gfig,.xout') ? 'Diagram, scrolls sideways' : 'Equation, scrolls sideways'); } });
  addEventListener('resize', () => wide()); main.addEventListener('toggle', () => wide(), true);
  document.fonts && document.fonts.ready.then(() => wide());
  function refreshMeter() { const t = $('#prog'); if (!t) return; const n = BCC.SESSIONS.reduce((a, s) => a + levels(s.id), 0); t.textContent = `${n} of 28 levels done`; }

  /* ---------- home ---------- */
  function home() {
    const next = BCC.SESSIONS.find(s => levels(s.id) < 4) || BCC.SESSIONS[0], started = Object.keys(D.seen).length;
    put(`<section class="hero"><div class="hero-in"><div class="hero-t"><h1>Get ready for Round\u00a01 of the Bilkent Circuit Contest</h1><p>Seven sessions, from what a current is to load lines. Every formula is derived, every circuit can be solved and checked here, and each session ends with one hard problem.</p><p class="cta"><a class="btn big" href="#/lesson/${next.id}">${started ? 'Continue with session ' + next.n : 'Start session 1'}</a><a class="btn big ghost" href="#/mock">Take the mock exam</a></p></div><div class="hero-f"><iframe src="figures/bench.html${document.documentElement.dataset.theme === 'dark' ? '' : '?light'}" title="A bench circuit you can switch on: a battery charges a capacitor through a resistor while a meter needle follows" loading="eager"></iframe></div></div></section>
    <section class="wrap series" aria-labelledby="ses"><h2 id="ses">The seven sessions, in series</h2><p class="sub">Each session is a resistor. Its first two bands read 1 and the session number in the colour code. The third band counts the levels you have finished, and a gold band appears when all four are done.</p>
    <ol class="chain">${BCC.SESSIONS.map(s => { const lv = levels(s.id); return `<li><a href="#/lesson/${s.id}">${BCC.resistor(s, { up: 1 })}<span class="ct"><strong>${s.n}. ${esc(s.title)}</strong><span>${esc(s.line)}</span></span><span class="cl">${lv === 4 ? 'All 4 levels done' : lv ? lv + ' of 4 levels done' : D.seen[s.id] ? 'Started' : 'Not started'}</span></a></li>`; }).join('')}</ol></section>
    <section class="wrap" aria-labelledby="pr"><h2 id="pr">Practise</h2><div class="prac">
      <a href="#/games"><strong>Games</strong><span>Shrink networks, hunt nodes, find the faulty part, hit the target voltage, match a transient.</span></a>
      <a href="#/bench"><strong>Circuit bench</strong><span>Draw any circuit and read its voltages and currents. Use it to check your own homework.</span></a>
      <a href="#/book"><strong>Textbook practice</strong><span>Extra problems adapted from Alexander and Sadiku, sorted by session, with full solutions.</span></a>
      <a href="#/review"><strong>Flash cards</strong><span>Recall the ideas and formulas. Cards you miss come back sooner.</span></a>
      <a href="#/formulas"><strong>Formula sheet</strong><span>Every result from the seven sessions on one printable page.</span></a>
      <a href="#/mock"><strong>Mock exam</strong><span>Twenty questions in two hours, in the style of the Pre-Selection paper.</span></a></div></section>
    <section class="wrap exam" aria-labelledby="ex"><h2 id="ex">What the Pre-Selection exam looks like</h2><div class="cols"><div><p>The exam is on paper, in person at Bilkent. It lasts 2 hours and has about 20 short-answer and multiple-choice questions, marked out of 100. The top 120 go on to Round 2, counting the high-school and undergraduate leaderboards together.</p><p>You need algebra and simultaneous linear equations. Derivatives and exponentials are taught here when they first come up.</p></div><div><p>The planned exam date is Sunday 31 January 2027, after online sessions from 11 to 29 January. These details come from the draft plan of 28 November 2026 and can change, so confirm them on IEEE Bilkent’s official channels.</p><p>Not in Round 1: inductors, AC, op-amps, transistors, and diodes beyond the ideal switch.</p></div></div></section>`, 'Home');
  }

  /* ---------- lesson reader ---------- */
  const LV = { 1: ['Level 1', 'Warm-up. One idea at a time.'], 2: ['Level 2', 'Standard exam questions. Two ideas together.'], 3: ['Level 3', 'Demanding. Choose the method before you calculate.'], 4: ['Hard problem', 'One problem at the top of the contest’s range. Give it twenty minutes before you open a hint.'] };
  function stagesOf(L) {
    const st = [{ t: 'Before you start', k: 'pre' }];
    L.sections.forEach((s, i) => st.push({ t: s.title, k: 'sec', i }));
    st.push({ t: 'Recall', k: 'recall' });
    [1, 2, 3, 4].forEach(l => { if (L.problems.some(p => p.level === l)) st.push({ t: LV[l][0], k: 'lv', l }); });
    if ((BCC.books[L.id] || []).length) st.push({ t: 'Textbook practice', k: 'book' });
    return st;
  }
  BCC.stagesOf = stagesOf;
  function lesson(id, at) {
    const S = BCC.SESSIONS.find(s => s.id === id); if (!S) return notFound();
    getLesson(id).then(L => {
      const st = stagesOf(L), i = Math.max(0, Math.min(st.length - 1, +at || 0)), c = st[i], seen = D.seen[id] || {};
      BCC.store.see(id, i);
      const status = (s, j) => (s.k === 'lv' ? (L.problems.map((p, q) => [p, q]).filter(z => z[0].level === s.l).every(z => D.solved[id + '.' + z[1]]) ? 'done' : '') : seen[j] ? 'done' : '');
      let body = '';
      if (c.k === 'pre') body = `<div class="intro">${BCC.md(L.intro)}</div><h2>What you will be able to do</h2><ul class="goals">${L.goals.map(g => `<li>${BCC.inline(g)}</li>`).join('')}</ul><h2>What you need first</h2><p>Open anything you are not sure of. If it is all familiar, move on.</p>${L.prereqs.map(p => `<details class="pre"><summary>${BCC.inline(p.title)}</summary><div>${BCC.block(p.body)}</div></details>`).join('')}`;
      else if (c.k === 'sec') body = `<h2>${BCC.inline(c.t)}</h2>` + BCC.block(L.sections[c.i].body);
      else if (c.k === 'recall') body = `<h2>Recall</h2><p>Say each answer out loud or write it down before you turn the card. These cards also go into <a href="#/review">flash cards</a>, where missed ones come back sooner.</p><div class="cards">${L.recall.map(r => `<details class="card"><summary>${BCC.inline(r[0])}</summary><div>${BCC.md(r[1])}</div></details>`).join('')}</div>`;
      else if (c.k === 'lv') { let n = 0; body = `<h2>${LV[c.l][0]}</h2><p class="sub">${LV[c.l][1]}</p>` + L.problems.map((p, q) => (p.level === c.l ? BCC.problem(p, { key: id + '.' + q, n: L.problems.filter(z => z.level === c.l).length > 1 ? ++n : 0 }) : '')).join(''); }
      else body = bookHtml(id);
      const nxt = st[i + 1], nS = BCC.SESSIONS[S.n];
      put(`<div class="lesson t-${BCC.BAND[S.n]}"><header class="lhead"><div class="lh-in">${BCC.resistor(S)}<h1>${S.n}. ${esc(S.title)}</h1></div></header>
        <div class="lbody"><nav class="rail" aria-label="Parts of this session"><details class="railbox"><summary>Part ${i + 1} of ${st.length}: ${BCC.inline(c.t)}</summary><ol>${st.map((s, j) => `<li class="${status(s, j)}${s.k === 'lv' ? ' lvl' : ''}"><a href="#/lesson/${id}/${j}"${j === i ? ' aria-current="step"' : ''}>${BCC.inline(s.t)}${status(s, j) ? `<span class="vh"> (${s.k === 'lv' ? 'solved' : 'visited'})</span>` : ''}</a></li>`).join('')}</ol></details></nav>
        <div class="content" id="content">${body}<nav class="pn" aria-label="Previous and next part">${i ? `<a class="btn ghost" href="#/lesson/${id}/${i - 1}">Back: ${BCC.inline(st[i - 1].t)}</a>` : '<span></span>'}${nxt ? `<a class="btn" href="#/lesson/${id}/${i + 1}">Next: ${BCC.inline(nxt.t)}</a>` : nS ? `<a class="btn" href="#/lesson/${nS.id}">Next session: ${esc(nS.title)}</a>` : '<a class="btn" href="#/mock">Take the mock exam</a>'}</nav></div></div></div>`, `${S.title}: ${String(c.t).replace(/\$/g, '')}`);
      const rb = $('.railbox'), wide = matchMedia('(min-width:1000px)'); rb.open = wide.matches;
    }).catch(oops);
  }
  function bookHtml(id) {
    const B = BCC.books[id] || [];
    return `<h2>Textbook practice</h2><p>These follow problems in Alexander and Sadiku, <em>Fundamentals of Electric Circuits</em>. They are reworded, redrawn and use different numbers. The number under each title tells you which problem to open if you have the book.</p>` + B.map((p, i) => BCC.problem(p, { key: id + '.b' + i, n: i + 1 })).join('');
  }
  function book() {
    put('<div class="wrap page"><h1>Textbook practice</h1><p>Loading problems…</p></div>', 'Textbook practice');
    Promise.all(BCC.SESSIONS.map(s => getLesson(s.id).catch(() => {}))).then(() => put(`<div class="wrap page"><h1>Textbook practice</h1><p class="sub">Extra problems adapted from Alexander and Sadiku, <em>Fundamentals of Electric Circuits</em>, sorted by session.</p><ul class="blist">${BCC.SESSIONS.map(s => { const B = BCC.books[s.id] || [], st = BCC.lessons[s.id] ? stagesOf(BCC.lessons[s.id]).length - 1 : 0, n = B.filter((_, i) => D.solved[s.id + '.b' + i]).length; return B.length ? `<li><a href="#/lesson/${s.id}/${st}"><strong>${s.n}. ${esc(s.title)}</strong><span>${B.map(p => BCC.inline(p.title)).join(', ')}</span><span class="cl">${n} of ${B.length} solved</span></a></li>` : ''; }).join('')}</ul></div>`, 'Textbook practice'));
  }

  /* ---------- flash cards: Leitner boxes 1, 2, 4, 8, 16 days ---------- */
  function review() {
    put('<div class="wrap page"><h1>Flash cards</h1><p>Loading cards…</p></div>', 'Flash cards');
    Promise.all(BCC.SESSIONS.map(s => getLesson(s.id).catch(() => {}))).then(() => {
      const all = []; BCC.SESSIONS.forEach(s => (BCC.lessons[s.id] ? BCC.lessons[s.id].recall : []).forEach((r, i) => all.push({ k: s.id + '.' + i, s, r })));
      let pick = new Set(BCC.SESSIONS.map(s => s.id)), Q = [], cur = null, shown = 0;
      const day = 864e5, due = c => { const q = D.cards[c.k]; return !q || q[1] <= Date.now(); };
      put(`<div class="wrap page narrow"><h1>Flash cards</h1><p class="sub">Answer in your head, turn the card, then say honestly how it went. A card you know waits longer each time. A card you miss comes back in this round.</p><fieldset class="pick"><legend>Sessions</legend>${BCC.SESSIONS.map(s => `<label class="chip"><input type="checkbox" checked value="${s.id}">${s.n}. ${esc(s.title)}</label>`).join('')}</fieldset><div id="deck" aria-live="polite"></div></div>`, 'Flash cards');
      const deck = $('#deck');
      const fill = every => { Q = all.filter(c => pick.has(c.s.id) && (every || due(c))); for (let i = Q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [Q[i], Q[j]] = [Q[j], Q[i]]; } next(); };
      const next = () => {
        cur = Q.shift();
        if (!cur) { deck.innerHTML = `<div class="fc end"><p><b>${pick.size ? 'No cards are due.' : 'Choose at least one session.'}</b> ${pick.size ? 'Come back tomorrow, or go through all of them now.' : ''}</p>${pick.size ? '<button class="btn" id="again" type="button">Go through all cards</button>' : ''}</div>`; const a = $('#again'); if (a) a.onclick = () => fill(true); return; }
        deck.innerHTML = `<div class="fc t-${BCC.BAND[cur.s.n]}"><p class="fcs">Session ${cur.s.n}, ${Q.length} left after this</p><div class="fcq">${BCC.md(cur.r[0])}</div><button type="button" class="btn" id="turn">Show the answer</button></div>`;
        $('#turn').onclick = () => { $('#turn').outerHTML = `<div class="fca" tabindex="-1">${BCC.md(cur.r[1])}</div><div class="row"><button type="button" class="btn ghost" id="no">I missed it</button><button type="button" class="btn" id="yes">I knew it</button></div>`; $('.fca').focus(); $('#yes').onclick = () => { const b = Math.min((D.cards[cur.k] ? D.cards[cur.k][0] : 0) + 1, 5); D.cards[cur.k] = [b, Date.now() + day * Math.pow(2, b - 1) - 36e5]; save(); next(); foc(); }; $('#no').onclick = () => { D.cards[cur.k] = [0, 0]; save(); Q.splice(Math.min(3, Q.length), 0, cur); next(); foc(); }; };
      };
      const foc = () => { const b = $('#deck button'); if (b) b.focus(); };
      document.querySelectorAll('.pick input').forEach(x => x.addEventListener('change', () => { x.checked ? pick.add(x.value) : pick.delete(x.value); fill(); }));
      fill();
    });
  }
  function formulas() {
    put('<div class="wrap page"><h1>Formula sheet</h1><p>Loading…</p></div>', 'Formula sheet');
    Promise.all(BCC.SESSIONS.map(s => getLesson(s.id).catch(() => {}))).then(() => { put(`<div class="wrap page sheet"><h1>Formula sheet</h1><p class="sub">Everything in Round 1 that is worth knowing by heart, and when you may use it.</p><p class="noprint"><button class="btn small" type="button" id="pr">Print this page</button></p>${BCC.SESSIONS.map(s => { const L = BCC.lessons[s.id]; return L ? `<section class="t-${BCC.BAND[s.n]}"><h2>${s.n}. ${esc(s.title)}</h2><dl>${L.formulas.map(f => `<div><dt>${BCC.inline(f[0])}</dt><dd>${BCC.tex(f[1], true)}<p>${BCC.inline(f[2] || '')}</p></dd></div>`).join('')}</dl></section>` : ''; }).join('')}</div>`, 'Formula sheet'); $('#pr').onclick = () => print(); });
  }
  function about() {
    put(`<div class="wrap page narrow"><h1>About this site</h1><p>A free, self-study course for Round 1 (Pre-Selection) of the Bilkent Circuit Contest, organised by the IEEE Bilkent Student Branch with the Bilkent EEE Department. Made by Muhtasim Hasan Sindeed.</p><h2>Where the material comes from</h2><p>The order of topics follows the contest’s Round 1 syllabus. Conventions and the order of ideas also follow the EEE 202 Circuit Theory notes and slides used at Bilkent, including those of Ayhan Altıntaş and Manouchehr Takrimi. The explanations, drawings and problems here were written for this site.</p><p>The textbook practice sets are adapted from C. K. Alexander and M. N. O. Sadiku, <em>Fundamentals of Electric Circuits</em>, McGraw-Hill. They are reworded and use different numbers. For the originals, use the book. Problem numbers differ between editions, so check the topic as well as the number.</p><p>None of these problems come from the contest’s call for problems, and nothing here is a preview of the exam.</p><h2>How answers are checked</h2><p>Each circuit on the site is stored once, and that description both draws the diagram and feeds a circuit solver. The answer keys were compared with the solver, or with a second calculation where the solver does not apply. If you still find a mistake, please report it on the site’s GitHub page.</p><h2>Your progress</h2><p>Progress is saved in this browser only. Nothing is sent anywhere.</p><p><button class="btn ghost" type="button" id="wipe">Delete my progress</button> <span id="wiped" role="status"></span></p><h2>Built with</h2><p>KaTeX for formulas, Manim for the videos, and the typefaces Atkinson Hyperlegible Next and Barlow Semi Condensed.</p></div>`, 'About');
    let armed = false; $('#wipe').onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Press again to delete it'; return; } Object.keys(D).forEach(k => (D[k] = {})); save(); armed = false; e.target.textContent = 'Delete my progress'; $('#wiped').textContent = 'Progress deleted.'; refreshMeter(); };
  }
  const notFound = () => put('<div class="wrap page"><h1>That page does not exist</h1><p><a href="#/">Go to the start page</a> and pick a session.</p></div>', 'Not found');
  const oops = e => { console.error(e); put(`<div class="wrap page"><h1>This part did not load</h1><p>${esc(e.message)}. Check your connection and reload the page.</p></div>`, 'Error'); };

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
    if (!p) home(); else if (p === 'lesson') lesson(a, b); else if (p === 'review') review(); else if (p === 'formulas') formulas(); else if (p === 'about') about(); else if (p === 'book') book();
    else if (p === 'games') viaScript('js/games.js', () => BCC.gamesPage(a, b)); else if (p === 'bench') viaScript('js/bench.js', () => BCC.benchPage()); else if (p === 'mock') viaScript('js/mock.js', () => BCC.mockPage(a)); else notFound();
    document.querySelectorAll('.nav a').forEach(x => { const h = x.getAttribute('href').slice(2); x.toggleAttribute('aria-current', p === h || (h === '' && (!p || p === 'lesson'))); });
    window.scrollTo(0, 0); if (!first) main.focus({ preventScroll: true }); first = false; refreshMeter();
    $('.nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false');
  }
  addEventListener('hashchange', route);
  $('#menu').addEventListener('click', () => { const o = $('.nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', o); });
  $('#skip').addEventListener('click', e => { e.preventDefault(); const c = $('#content') || main; c.tabIndex = -1; c.focus(); });
  $('#theme').addEventListener('click', () => { const h = document.documentElement, d = h.dataset.theme === 'dark' ? 'light' : 'dark'; h.dataset.theme = d; try { localStorage.setItem('bcc-theme', d); } catch (e) {} lab(); document.querySelectorAll('iframe[src^="figures/"]').forEach(f => { f.src = f.src.split('?')[0] + (d === 'dark' ? '' : '?light'); }); });
  const lab = () => ($('#theme').textContent = document.documentElement.dataset.theme === 'dark' ? 'Light theme' : 'Dark theme'); lab();
  route();
})();
