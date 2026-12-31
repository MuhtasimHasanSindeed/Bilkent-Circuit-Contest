/* Round 1 games. All answers come from the circuit solver. */
(function (root) {
  const BCC = root.BCC, esc = BCC.esc, G = {};
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
  const say = (el, cls, h) => { el.className = 'gmsg ' + cls; el.innerHTML = h; };

  /* ---------- 1. Shrink it ---------- */
  const P = (a, b) => `P ${a} a l\nP ${b} b l\n`;
  G.shrink = {
    name: 'Shrink it', skill: 'Series, parallel and balanced bridges', session: 2,
    how: 'Select two resistors, then say how they are connected. If you are right they merge into one. Get down to a single resistor between a and b. A resistor that carries no current can be removed.',
    levels: [
      P('0,0', '0,4') + 'R1 R 0,0 4,0 3\nR2 R 4,0 4,4 5\nW 0,4 4,4',
      P('0,0', '0,4') + 'R1 R 0,0 4,0 4\nR2 R 4,0 4,4 3\nR3 R 8,0 8,4 6\nW 4,0 8,0\nW 0,4 8,4',
      P('0,0', '0,4') + 'R1 R 0,0 4,0 2\nR2 R 4,0 4,4 12\nR3 R 4,0 8,0 5\nR4 R 8,0 8,4 7\nW 0,4 8,4',
      P('0,0', '0,4') + 'R1 R 0,0 4,0 1\nR2 R 4,0 4,4 20\nR3 R 4,0 8,0 4\nR4 R 8,0 8,4 10\nR5 R 12,0 12,4 15\nW 8,0 12,0\nW 0,4 12,4\nR6 R 0,4 0,7 3\nW 0,7 4,7 4,4',
      P('0,3', '8,3').replace('b l', 'b r') + 'R1 R 0,3 4,0 2\nR2 R 4,0 8,3 6\nR3 R 0,3 4,6 4 flip\nR4 R 4,6 8,3 12 flip\nR5 R 4,0 4,6 9',
      P('0,0', '0,4') + 'R1 R 0,0 4,0 6\nW 0,0 0,-3 8,-3 8,0\nR2 R 4,0 8,0 12\nR3 R 4,0 4,4 4\nW 0,4 8,4\nR4 R 8,0 8,4 8',
      P('0,0', '0,6') + 'R1 R 0,0 4,0 5\nR2 R 4,0 4,3 6\nR3 R 4,3 4,6 6\nR4 R 9,0 9,3 6\nR5 R 9,3 9,6 6\nR6 R 4,3 9,3 10\nW 4,0 9,0\nW 0,6 9,6\nR7 R 13,0 13,6 3\nW 9,0 13,0\nW 9,6 13,6',
      P('0,0', '0,4') + 'R1 R 0,0 4,0 1\nR2 R 4,0 4,4 2\nR3 R 4,0 8,0 1\nR4 R 8,0 8,4 2\nR5 R 8,0 12,0 1\nR6 R 12,0 12,4 2\nR7 R 12,0 16,0 1\nR8 R 16,0 16,4 1\nW 0,4 16,4',
    ],
    parse(src) { /* split wires where parts meet them */
      const S = BCC.parse(src), pts = {}, k = S.key; const add = p => (pts[k(p)] = p);
      S.wires.forEach(w => w.forEach(add)); S.els.forEach(e => e.pts.forEach(add)); S.ports.forEach(q => add(q.p));
      const W = []; S.wires.forEach(w => { const on = Object.values(pts).filter(p => S.on(p, w)).sort((p, q) => Math.hypot(p[0] - w[0][0], p[1] - w[0][1]) - Math.hypot(q[0] - w[0][0], q[1] - w[0][1])); for (let i = 1; i < on.length; i++) W.push([on[i - 1], on[i]]); });
      return { R: S.els.map(e => ({ n: e.name, p: e.pts, v: e.val, flip: e.o.flip })), W, ports: S.ports };
    },
    src(st) { return st.ports.map(q => `P ${q.p} ${q.label} ${q.side}`).join('\n') + '\n' + st.R.map(e => `${e.n} R ${e.p[0]} ${e.p[1]} val=${e.v} show="${+e.v.toPrecision(4)} Ω"${e.flip ? ' flip' : ''}`).join('\n') + '\n' + st.W.map(w => `W ${w[0]} ${w[1]}`).join('\n'); },
    prune(st) { for (let go = true; go;) { go = false; const d = {}; const c = p => (d[p] = (d[p] || 0) + 1); st.W.forEach(w => w.forEach(c)); st.R.forEach(e => e.p.forEach(c)); st.ports.forEach(q => c(q.p)); const n = st.W.length; st.W = st.W.filter(w => d[w[0]] > 1 && d[w[1]] > 1 && String(w[0]) !== String(w[1])); if (st.W.length !== n) go = true; } return st; },
    can(st, act, sel) { /* returns null if allowed, or the reason it is not */
      const S = BCC.parse(this.src(st)), node = {}; S.els.forEach(e => (node[e.name] = e.nodes));
      const T = ['a', 'b'].map(S.alias);
      if (act === 'none') {
        if (sel.length !== 1) return 'Select exactly one resistor first.';
        const net = S.net.concat([{ name: 'Vt', t: 'V', n: T, val: 1 }]), i = BCC.Sim(net).dc().i(sel[0]);
        return Math.abs(i) < 1e-9 ? null : `${sel[0]} does carry current when a source is connected to a and b, so it must stay.`;
      }
      if (sel.length !== 2) return 'Select exactly two resistors first.';
      const [x, y] = sel.map(n => node[n]), shared = x.filter(n => y.includes(n));
      if (act === 'par') return x[0] !== x[1] && y[0] !== y[1] && x.every(n => y.includes(n)) ? null : 'They are not in parallel. In parallel, both ends of one are joined to both ends of the other.';
      if (!shared.length) return 'They do not even share a node, so they are not in series.';
      const ok = shared.some(n => !T.includes(n) && S.els.reduce((c, e) => c + e.nodes.filter(q => q === n).length, 0) === 2 && x[0] !== x[1] && y[0] !== y[1]);
      if (ok) return x.every(n => y.includes(n)) ? 'Look again.' : null;
      return shared.some(n => T.includes(n)) ? 'The node they share is a terminal. Current can enter or leave there, so they are not in series.' : 'Something else is also joined to the node they share, so they do not carry the same current.';
    },
    doIt(st, act, sel) {
      const f = n => st.R.find(e => e.n === n);
      if (act === 'none') st.R = st.R.filter(e => e.n !== sel[0]);
      else { const [x, y] = sel.map(f); if (act === 'par') { x.v = (x.v * y.v) / (x.v + y.v); st.R = st.R.filter(e => e !== y); } else { x.v += y.v; st.R = st.R.filter(e => e !== y); st.W.push(y.p); } }
      return this.prune(st);
    },
    play(el, lv, win) {
      let st = this.parse(this.levels[lv]), sel = [], bad = 0; const start = BCC.sim(this.levels[lv]).req('a', 'b'), hist = [];
      el.innerHTML = `<div class="gfig"></div><div class="row"><button class="btn" data-a="ser" type="button">In series: merge</button><button class="btn" data-a="par" type="button">In parallel: merge</button><button class="btn ghost" data-a="none" type="button">No current: remove</button><button class="btn ghost" data-a="undo" type="button">Undo</button></div><p class="gmsg" role="status" aria-live="polite">Click a resistor, or move to it with Tab and press Enter.</p>`;
      const fig = el.querySelector('.gfig'), msg = el.querySelector('.gmsg');
      const draw = foc => { fig.innerHTML = BCC.schem(this.src(st), { pick: 1, hot: sel, alt: 'Resistor network between a and b, ' + st.R.length + ' resistors left', scale: 1.15 }); fig.querySelectorAll('[data-el]').forEach(g => { g.setAttribute('aria-pressed', sel.includes(g.dataset.el)); const t = () => { const n = g.dataset.el; sel = sel.includes(n) ? sel.filter(z => z !== n) : sel.concat(n).slice(-2); draw(n); }; g.addEventListener('click', t); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } }); }); if (foc) { const g = fig.querySelector(`[data-el="${foc}"]`); if (g) g.focus(); } };
      el.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        const a = b.dataset.a;
        if (a === 'undo') { if (hist.length) { st = JSON.parse(hist.pop()); sel = []; draw(); say(msg, '', 'Went back one move.'); } return; }
        const no = this.can(st, a, sel);
        if (no) { bad++; say(msg, 'no', no); return; }
        hist.push(JSON.stringify(st)); const s0 = sel.slice(); this.doIt(st, a, sel); sel = []; draw();
        const e = st.R.find(q => q.n === s0[0]);
        say(msg, 'yes', a === 'none' ? `${s0[0]} removed. Nothing else changes.` : `${s0.join(' and ')} become ${+e.v.toPrecision(4)} Ω.`);
        if (st.R.length === 1) { say(msg, 'yes', `<b>Done.</b> The whole network is ${+start.toPrecision(4)} Ω. ${bad ? `You had ${bad} wrong ${bad === 1 ? 'try' : 'tries'}.` : 'No wrong tries.'}`); win(); }
      }));
      draw();
    },
  };

  /* ---------- 2. Solve it ---------- */
  const E = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20], VV = [6, 9, 10, 12, 15, 18, 20, 24, 30];
  const nice = x => isFinite(x) && Math.abs(x) > 1e-6 && Math.abs(x * 10 - Math.round(x * 10)) < 1e-7;
  const SOLVE = [
    { t: 'Voltage dividers', f: () => ({ src: `V1 V 0,0 0,6 ${pick(VV)} flip\nR1 R 0,0 5,0 ${pick(E)}k\nR2 R 5,0 5,3 ${pick(E)}k\nR3 R 5,3 5,6 ${pick(E)}k\nW 0,6 5,6\nGND 0,6\nN 5,0 A\nN 5,3 B l`, q: 'What is the voltage at node B?', u: 'V', g: s => s.dc().v('B') }) },
    { t: 'Current dividers', f: () => ({ src: `I1 I 0,4 0,0 ${pick([6, 9, 12, 15, 18, 24, 30])}m flip\nR1 R 4,0 4,4 ${pick(E)}k i="i"\nR2 R 8,0 8,4 ${pick(E)}k\nW 0,0 8,0\nW 0,4 8,4\nGND 0,4`, q: 'What is the current $i$ in $R_1$?', u: 'mA', g: s => s.dc().i('R1') * 1e3 }) },
    { t: 'Equivalent resistance', f: () => ({ src: `P 0,0 a l\nP 0,4 b l\nR1 R 0,0 4,0 ${pick(E)}\nR2 R 4,0 4,4 ${pick(E)}\nR3 R 4,0 8,0 ${pick(E)}\nR4 R 8,0 8,4 ${pick(E)}\nR5 R 12,0 12,4 ${pick(E)}\nW 8,0 12,0\nW 0,4 12,4`, q: 'What is the resistance between a and b?', u: 'Ω', g: s => s.req('a', 'b') }) },
    { t: 'One node, two sources', f: () => ({ src: `V1 V 0,0 0,4 ${pick(VV)} flip\nR1 R 0,0 5,0 ${pick(E)}\nR3 R 5,0 5,4 ${pick(E)}\nR2 R 5,0 10,0 ${pick(E)}\nV2 V 10,0 10,4 ${pick(VV)}\nW 0,4 10,4\nGND 5,4\nN 5,0 A`, q: 'What is the voltage at node A?', u: 'V', g: s => s.dc().v('A') }) },
    { t: 'Two nodes', f: () => ({ src: `V1 V 0,0 0,4 ${pick(VV)} flip\nR1 R 0,0 5,0 ${pick(E)}\nR2 R 5,0 5,4 ${pick(E)}\nR3 R 5,0 10,0 ${pick(E)}\nR4 R 10,0 10,4 ${pick(E)}\nI1 I 14,4 14,0 ${pick([1, 2, 3])}\nW 10,0 14,0\nW 0,4 14,4\nGND 5,4\nN 5,0 A\nN 10,0 B`, q: 'What is the voltage at node B?', u: 'V', g: s => s.dc().v('B') }) },
    { t: 'Dependent source', f: () => { const k = pick([2, 3, 4]); return { src: `V1 V 0,0 0,4 ${pick(VV)} flip\nR1 R 0,0 5,0 ${pick(E)} i="i_x"\nR2 R 5,0 5,4 ${pick(E)}\nW 5,0 9,0\nF1 F 9,4 9,0 ${k} sense=R1 show="${k}i_x"\nW 0,4 9,4\nGND 5,4\nN 5,0 A`, q: `The diamond pushes ${k} times $i_x$ upwards. What is the voltage at node A?`, u: 'V', g: s => s.dc().v('A') }; } },
    { t: 'Thévenin', f: () => ({ src: `V1 V 0,0 0,4 ${pick(VV)} flip\nR1 R 0,0 5,0 ${pick(E)}\nR2 R 5,0 5,4 ${pick(E)}\nI1 I 9,4 9,0 ${pick([1, 2, 3])}\nW 5,0 9,0\nR3 R 9,0 14,0 ${pick(E)}\nP 14,0 a r\nP 14,4 b r\nW 0,4 14,4`, q: 'What is the open-circuit (Thévenin) voltage $v_{ab}$?', u: 'V', g: s => s.thev('a', 'b').voc }) },
    { t: 'Capacitors at rest', f: () => ({ src: `V1 V 0,0 0,4 ${pick(VV)} flip\nR1 R 0,0 5,0 ${pick(E)}k\nR2 R 5,0 5,4 ${pick(E)}k\nC1 C 5,0 10,0 ${pick([1, 2, 5])}u v="v_C"\nR3 R 10,0 10,4 ${pick(E)}k\nI1 I 14,4 14,0 ${pick([1, 2, 3])}m\nW 10,0 14,0\nW 0,4 14,4\nGND 5,4`, q: 'The circuit has been connected for a long time. What is $v_C$?', u: 'V', g: s => s.dc().vd('C1') }) },
  ];
  G.solve = {
    name: 'Solve it', skill: 'Fast, correct circuit solving', session: 3, how: 'A new random circuit every time. Get four right to finish a level. After each one you see the solved circuit with its currents.',
    levels: SOLVE, make(lv) { for (let k = 0; k < 4000; k++) { const c = this.levels[lv].f(); try { const a = c.g(BCC.sim(c.src)); if ((c.nice || nice)(a)) { c.a = a; return c; } } catch (e) {} } throw new Error('no circuit'); },
    play(el, lv, win) {
      let ok = 0, c;
      el.innerHTML = `<p class="gcount" aria-live="polite"></p><div class="gfig"></div><div class="gq"></div><p class="gmsg" role="status" aria-live="polite"></p><div class="row"><button class="btn" type="button" id="gn" hidden>Next circuit</button></div>`;
      const next = () => {
        c = this.make(lv); let tries = 0; el.querySelector('.gcount').textContent = `${this.levels[lv].t}: ${ok} of 4 right`;
        el.querySelector('.gfig').innerHTML = BCC.schem(c.src, { alt: 'Random circuit: ' + c.src.replace(/\n/g, '; '), scale: 1.1 }); say(el.querySelector('.gmsg'), '', ''); el.querySelector('#gn').hidden = true;
        el.querySelector('.gq').innerHTML = BCC.question({ q: c.q, ans: c.a, unit: c.u }, 0, (i, good) => {
          const m = el.querySelector('.gmsg');
          if (el.querySelector('#gn').hidden === false) return;
          if (good) { ok++; el.querySelector('.gcount').textContent = `${this.levels[lv].t}: ${ok} of 4 right`; if (ok === 4) { say(m, 'yes', '<b>Level finished.</b> Keep going if you like, or pick the next level.'); win(); } }
          else if (++tries >= 2) say(m, 'no', `The answer is ${BCC.eng(c.a)} ${c.u}. ${c.sol ? 'Read how it goes, then try another one.' : 'Study the solved circuit, then try another one.'}`); else return;
          if (c.sol) m.insertAdjacentHTML('beforeend', `<div class="eq">${BCC.eqn(c.sol(c.a))}</div>`); else try { el.querySelector('.gfig').innerHTML = BCC.schem(c.src, { live: true, alt: 'The same circuit solved', scale: 1.1 }); } catch (e) {}
          el.querySelector('#gn').hidden = false; el.querySelectorAll('.gq input,.gq button').forEach(z => (z.disabled = true)); el.querySelector('#gn').focus();
        }); BCC.hydrate();
      };
      el.querySelector('#gn').onclick = () => { next(); const i = el.querySelector('.gq input'); if (i) i.focus(); }; next();
    },
  };

  /* ---------- 3. Find the fault ---------- */
  const base = 'V1 V 0,0 0,6 12 flip name=""\nGND 0,6\n';
  G.fault = {
    name: 'Find the fault', skill: 'Reasoning from measurements', session: 4, how: 'One resistor has failed. It is either open (a gap) or shorted (a wire). Measure node voltages against ground with as few readings as you can, then name the part and the failure.',
    levels: [
      { show: true, probes: 3, src: base + 'R1 R 0,0 6,0 1k\nR2 R 6,0 6,3 2k\nR3 R 6,3 6,6 3k\nW 0,6 6,6\nN 6,0 A\nN 6,3 B l' },
      { show: true, probes: 3, src: base + 'R1 R 0,0 5,0 2k\nR2 R 5,0 5,6 4k\nR3 R 5,0 10,0 2k\nR4 R 10,0 10,6 2k\nW 0,6 10,6\nN 5,0 A\nN 10,0 B' },
      { probes: 2, src: base + 'R1 R 0,0 5,0 1k\nR2 R 5,0 5,6 2k\nR3 R 5,0 10,0 1k\nR4 R 10,0 10,6 1k\nW 0,6 10,6\nN 5,0 A\nN 10,0 B' },
      { probes: 3, src: base + 'R1 R 0,0 5,0 1k\nR2 R 5,0 5,3 1k\nR3 R 5,3 5,6 2k\nW 0,0 0,-3 10,-3\nR5 R 10,-3 10,3 3k\nR6 R 10,3 10,6 3k\nW 0,6 10,6\nR4 R 5,3 10,3 2k\nN 5,0 A\nN 5,3 B l\nN 10,3 C r' },
      { probes: 2, src: base + 'R1 R 0,0 5,0 1k\nR2 R 5,0 5,6 2k\nR3 R 5,0 10,0 1k\nR4 R 10,0 10,6 2k\nR5 R 10,0 15,0 1k\nR6 R 15,0 15,6 1k\nW 0,6 15,6\nN 5,0 A\nN 10,0 B\nN 15,0 C' },
    ],
    faults(L) { /* only failures that can be told apart from node voltages */
      const S = BCC.parse(L.src), nodes = S.marks.map(m => m.name), good = BCC.sim(L.src).dc(), sig = {};
      S.els.filter(e => e.t === 'R').forEach(e => ['open', 'short'].forEach(k => { const d = BCC.sim(L.src, { [e.name]: k === 'open' ? 1e9 : 1e-3 }).dc(), v = nodes.map(n => d.v(n)), id = v.map(x => x.toFixed(1)).join('|'); (sig[id] = sig[id] || []).push({ e: e.name, k, v }); }));
      return { nodes, good: nodes.map(n => good.v(n)), list: Object.values(sig).filter(a => a.length === 1).map(a => a[0]), parts: S.els.filter(e => e.t === 'R').map(e => e.name) };
    },
    play(el, lv, win) {
      const L = this.levels[lv], F = this.faults(L), f = pick(F.list), seen = {}; let left = L.probes, over = false;
      el.innerHTML = `<div class="gfig">${BCC.schem(L.src, { alt: 'Circuit with one failed resistor', scale: 1.1 })}</div>${L.show ? `<p>A healthy board reads ${F.nodes.map((n, i) => `${n} = ${BCC.eng(F.good[i], 'V')}`).join(', ')}.</p>` : '<p>Work out what a healthy board would read, then compare.</p>'}<div class="row"><span><b>Measure:</b></span>${F.nodes.map(n => `<button class="btn ghost" type="button" data-n="${n}">Node ${n}</button>`).join('')}<span class="cnt"></span></div><p class="readings" aria-live="polite"></p><div class="row accuse"><label>Failed part <select id="fp">${F.parts.map(p => `<option>${p}</option>`).join('')}</select></label><label>Failure <select id="fk"><option value="open">open</option><option value="short">shorted</option></select></label><button class="btn" type="button" id="fa">Name the fault</button></div><p class="gmsg" role="status" aria-live="polite"></p>`;
      const cnt = el.querySelector('.cnt'), msg = el.querySelector('.gmsg'); const upd = () => { cnt.textContent = `${left} ${left === 1 ? 'reading' : 'readings'} left`; el.querySelector('.readings').textContent = Object.keys(seen).map(n => `${n} reads ${BCC.eng(Math.abs(seen[n]) < 0.005 ? 0 : seen[n], 'V')}`).join('. '); };
      el.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { const n = b.dataset.n; if (seen[n] !== undefined) return; if (!left) return say(msg, 'no', 'No readings left. Decide from what you know.'); left--; seen[n] = f.v[F.nodes.indexOf(n)]; upd(); })); upd();
      el.querySelector('#fa').onclick = () => {
        if (over) return; const p = el.querySelector('#fp').value, k = el.querySelector('#fk').value; over = true;
        const good = p === f.e && k === f.k, g = F.list.find(q => q.e === p && q.k === k);
        el.querySelector('.gfig').innerHTML = BCC.schem(L.src, { live: true, vals: { [f.e]: f.k === 'open' ? 1e9 : 1e-3 }, alt: 'The failed board solved', scale: 1.1 });
        say(msg, good ? 'yes' : 'no', (good ? `<b>Right.</b> ${f.e} is ${f.k === 'open' ? 'open' : 'shorted'}.` : `<b>Not that one.</b> It was ${f.e}, ${f.k === 'open' ? 'open' : 'shorted'}. ${g ? `If ${p} were ${k === 'open' ? 'open' : 'shorted'}, the board would read ${F.nodes.map((n, i) => `${n} = ${BCC.eng(Math.abs(g.v[i]) < .005 ? 0 : g.v[i], 'V')}`).join(', ')}.` : ''}`) + ' The drawing shows the board as it really is. <button class="btn small" type="button" id="fagain">Another board</button>');
        el.querySelector('#fagain').onclick = () => this.play(el, lv, win); if (good) win();
      };
    },
  };

  /* ---------- 4. Hit the target ---------- */
  const T1 = v => `V1 V 0,0 0,4 12 flip name=""\nR1 R 0,0 5,0 ${v[0]}k\nR2 R 5,0 5,4 ${v[1]}k\nW 0,4 5,4\nGND 0,4\nN 5,0 A r`;
  G.target = {
    name: 'Hit the target', skill: 'Design with a small parts box', session: 2, how: 'Choose resistors from the box so that the circuit meets the target. Each part can be used once. You have five tests, so calculate before you try.',
    levels: [
      { slots: 2, box: [1, 2, 3, 5, 10], src: T1, goal: 'Make $v_A$ = 4 V.', a: 4, u: 'V', g: s => s.dc().v('A') },
      { slots: 2, box: [1, 1.5, 2.2, 3.3, 4.7, 6.8], src: T1, goal: 'Make $v_A$ = 5 V, within 2 %.', a: 5, u: 'V', g: s => s.dc().v('A') },
      { slots: 3, box: [1, 2, 3, 4, 6, 12], src: v => `P 0,0 a l\nP 0,4 b l\nR1 R 0,0 5,0 ${v[0]}k\nR2 R 5,0 5,4 ${v[1]}k\nR3 R 9,0 9,4 ${v[2]}k\nW 5,0 9,0\nW 0,4 9,4`, goal: 'Make the resistance between a and b equal to 5 kΩ.', a: 5, u: 'kΩ', g: s => s.req('a', 'b') / 1e3 },
      { slots: 3, box: [1, 2, 3, 4, 6, 8], src: v => `V1 V 0,3 0,7 12 flip name=""\nW 0,3 0,0 5,0\nR1 R 5,0 5,3.5 3k\nR2 R 5,3.5 5,7 ${v[0]}k\nR3 R 10,0 10,3.5 ${v[1]}k\nR4 R 10,3.5 10,7 ${v[2]}k\nR5 R 5,3.5 10,3.5 5k i="i"\nW 5,0 10,0\nW 0,7 10,7\nGND 0,7`, goal: 'Balance the bridge, so that $i$ = 0 in $R_5$.', a: 0, u: 'mA', g: s => s.dc().i('R5') * 1e3 },
      { slots: 3, box: [1, 2, 3, 6, 9, 12], src: v => `V1 V 0,0 0,4 18 flip name=""\nR1 R 0,0 5,0 ${v[0]}k\nR2 R 5,0 5,4 ${v[1]}k\nR3 R 5,0 10,0 ${v[2]}k\nP 10,0 a r\nP 10,4 b r\nW 0,4 10,4`, goal: 'Build a source with Thévenin voltage 6 V **and** Thévenin resistance 3 kΩ.', a: 6, u: 'V', g: s => s.thev('a', 'b').voc, b: 3, bu: 'kΩ', h: s => s.thev('a', 'b').r / 1e3 },
      { slots: 2, box: [10, 22, 33, 47, 68, 100], src: v => `V1 V 0,0 0,4 10 flip name=""\nS1 SW 0,0 4,0 state=closed name=""\nR1 R 4,0 8,0 ${v[0]}k\nR2 R 8,0 8,4 ${v[1]}k\nC1 C 12,0 12,4 1u\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4\nN 8,0 T show=""`, goal: 'Charge the capacitor with a time constant of 15 ms, within 3 %.', a: 15, u: 'ms', tol: .03, g: s => s.req('T', '0') * 1e-6 * 1e3 },
    ],
    ok(L, v) { const s = BCC.sim(L.src(v)), a = L.g(s), n = (x, y, t) => Math.abs(x - y) <= Math.max(Math.abs(y) * (t || .02), 1e-6), b = L.h ? L.h(s) : 0; return { a, b, ok: n(a, L.a, L.tol) && (!L.h || n(b, L.b)) }; },
    play(el, lv, win) {
      const L = this.levels[lv]; let left = 5, v = Array.from({ length: L.slots }, (_, i) => L.box[i]); const names = BCC.parse(L.src(v)).els.filter(e => e.t === 'R' && !(lv === 3 && (e.name === 'R1' || e.name === 'R5'))).map(e => e.name);
      el.innerHTML = `<p class="goal">${BCC.inline(L.goal)}</p><div class="gfig"></div><div class="row accuse">${names.map((n, i) => `<label>${n} <select data-i="${i}">${L.box.map((b, j) => `<option value="${b}"${j === i ? ' selected' : ''}>${b} kΩ</option>`).join('')}</select></label>`).join('')}<button class="btn" type="button" id="tt">Test it</button><span class="cnt"></span></div><p class="gmsg" role="status" aria-live="polite"></p><ol class="log"></ol>`;
      const msg = el.querySelector('.gmsg'), draw = live => { el.querySelector('.gfig').innerHTML = BCC.schem(L.src(v), { alt: 'Your circuit', live, scale: 1.1 }); el.querySelector('.cnt').textContent = `${left} ${left === 1 ? 'test' : 'tests'} left`; };
      el.querySelectorAll('select').forEach(s => s.addEventListener('change', () => { v[+s.dataset.i] = +s.value; draw(); }));
      el.querySelector('#tt').onclick = () => {
        if (left <= 0) return; if (new Set(v).size < v.length) return say(msg, 'no', 'Each part can be used only once. Change one of them.');
        left--; const r = this.ok(L, v); draw(true); el.querySelector('.log').insertAdjacentHTML('beforeend', `<li>${v.map((x, i) => names[i] + ' = ' + x + ' kΩ').join(', ')}: ${BCC.eng(Math.abs(r.a) < 1e-9 ? 0 : r.a)} ${L.u}${L.h ? ` and ${BCC.eng(r.b)} ${L.bu}` : ''}</li>`);
        if (r.ok) { say(msg, 'yes', '<b>On target.</b>'); win(); left = 0; draw(true); el.querySelector('#tt').disabled = true; } else if (!left) { say(msg, 'no', 'Out of tests. Write down the design equation first, then start again. <button class="btn small" type="button" id="tr">Start again</button>'); el.querySelector('#tr').onclick = () => this.play(el, lv, win); } else say(msg, 'no', `Measured ${BCC.eng(Math.abs(r.a) < 1e-9 ? 0 : r.a)} ${L.u}. ${r.a > L.a ? 'Too high.' : r.a < L.a ? 'Too low.' : 'One of the two values is right.'}`);
      };
      draw();
    },
  };

  /* ---------- 5. Predict the curve ---------- */
  const RC = (s, o) => Object.assign({ src: s, name: '$v_C$', g: f => f.vd('C1') }, o);
  G.predict = {
    name: 'Predict the curve', skill: 'Initial value, final value, time constant', session: 6, how: 'The switch acts at t = 0 after a long wait. Set the starting value, the final value and the time constant that you expect. Then draw your curve against the true one.',
    levels: [
      RC('V1 V 0,0 0,4 10 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nR1 R 4,0 8,0 1k\nC1 C 8,0 8,4 10u v="v_C"\nW 0,4 8,4\nGND 0,4', { tau: 10, note: 'The capacitor starts empty, ends at the source voltage, and $\\tau = RC$.' }),
      RC('V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 show="opens at 0" name=""\nR1 R 4,0 8,0 1k\nR2 R 8,0 8,4 3k\nC1 C 12,0 12,4 5u v="v_C"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { tau: 15, note: 'Before: a divider gives 9 V. After: only the 3 kΩ is left to discharge it.' }),
      RC('V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nR1 R 4,0 8,0 6k\nR2 R 8,0 8,4 3k\nC1 C 12,0 12,4 5u v="v_C"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { tau: 10, note: 'The capacitor sees 6 kΩ and 3 kΩ in parallel, 2 kΩ.' }),
      RC('V1 V 0,3 0,7 10 flip name=""\nR1 R 0,3 4,3 2k\nS1 SPDT 6,3 state=a at=0 dir=l show="t = 0" name=""\nW 4,3 4,2\nV2 V 4,4 4,7 5\nR2 R 6,3 10,3 2k\nC1 C 10,3 10,7 5u v="v_C"\nW 0,7 10,7\nGND 0,7', { tau: 10, note: 'It starts at 10 V, ends at 5 V, and only the right 2 kΩ is in the path after the switch moves.' }),
      RC('V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nR1 R 4,0 8,0 6k i="i"\nR2 R 8,0 8,4 3k\nC1 C 12,0 12,4 5u\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { name: '$i$', g: f => f.i('R1') * 1e3, unit: 'mA', tau: 10, max: 4, step: .1, note: 'At $0^+$ the empty capacitor acts as a wire, so $i = 12/6 = 2$ mA. At the end $i = 12/9 = 1.33$ mA. The current jumps even though $v_C$ does not.' }),
      RC('I1 I 0,4 0,0 4m flip name=""\nR1 R 4,0 4,4 5k\nS1 SW 4,0 8,0 state=closed at=0 show="opens at 0" name=""\nW 0,0 4,0\nC1 C 8,0 8,4 2u v="v_C"\nR2 R 12,0 12,4 5k\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { tau: 10, note: 'Before: 4 mA into 2.5 kΩ gives 10 V. After: the right side is cut off from the source and discharges through $R_2$.' }),
    ],
    truth(L) { const s = BCC.sim(L.src).tran({ T: L.tau * 1e-3 * 8, n: 1600 }); return { x0: L.g(s.frames[0]), x1: L.g(s.end), t: s.t.map(z => z * 1e3), y: s.frames.map(L.g) }; },
    play(el, lv, win) {
      const L = this.levels[lv], T = this.truth(L), mx = L.max || 15, u = L.unit || 'V';
      el.innerHTML = `<div class="gfig">${BCC.schem(L.src, { alt: 'Switched circuit', scale: 1.1 })}</div><p>Predict ${BCC.inline(L.name)} for $t > 0$.</p>`.replace('$t > 0$', BCC.tex('t>0')) + `<div class="three">${[['x0', 'Value just after the switch', L.min || 0, mx, L.step || .5, u], ['x1', 'Final value', L.min || 0, mx, L.step || .5, u], ['tau', 'Time constant', 1, 40, 1, 'ms']].map(q => `<label class="slider"><span>${q[1]}</span><output id="o${q[0]}"></output><input type="range" id="${q[0]}" min="${q[2]}" max="${q[3]}" step="${q[4]}" value="${q[0] === 'tau' ? 20 : L.min ? 0 : mx / 2}" data-u="${q[5]}"></label>`).join('')}</div><div class="gplot"></div><div class="row"><button class="btn" type="button" id="pc">Compare with the true curve</button></div><p class="gmsg" role="status" aria-live="polite"></p>`;
      const v = id => +el.querySelector('#' + id).value; let show = false;
      const draw = () => { ['x0', 'x1', 'tau'].forEach(i => { const e = el.querySelector('#' + i), t = +(+e.value).toFixed(2) + ' ' + e.dataset.u; el.querySelector('#o' + i).textContent = t; e.setAttribute('aria-valuetext', t); }); const X = L.tau * 5; el.querySelector('.gplot').innerHTML = BCC.plot({ x: [0, X], y: [(L.min || 0) * 1.05, mx * 1.05], xl: 't (ms)', yl: `value (${u})`, alt: 'Your predicted curve' + (show ? ' and the true curve' : ''), legend: 1, series: [{ name: 'your prediction', f: t => v('x1') + (v('x0') - v('x1')) * Math.exp(-t / v('tau')), dash: show, c: 1 }].concat(show ? [{ name: 'true curve', pts: T.t.map((t, i) => [t, T.y[i]]).filter(p => p[0] <= X), c: 2 }] : []) }); };
      el.querySelectorAll('input').forEach(i => i.addEventListener('input', draw)); draw();
      el.querySelector('#pc').onclick = () => {
        show = true; draw(); const e0 = Math.abs(v('x0') - T.x0) <= mx * .021, e1 = Math.abs(v('x1') - T.x1) <= mx * .021, et = Math.abs(v('tau') - L.tau) <= L.tau * .06, m = el.querySelector('.gmsg');
        if (e0 && e1 && et) { say(m, 'yes', '<b>Your curve is right.</b> ' + BCC.inline(L.note)); win(); } else say(m, 'no', `${[[e0, 'the starting value'], [e1, 'the final value'], [et, 'the time constant']].filter(z => !z[0]).map(z => z[1]).join(' and ')} ${[e0, e1, et].filter(z => !z).length > 1 ? 'are' : 'is'} off. Change your sliders and compare again.`.replace(/^t/, 'T'));
      };
    },
  };

  /* ---------- 6. On or off ---------- */
  G.diodes = {
    name: 'On or off', skill: 'Ideal diodes: assume, solve, check', session: 7, how: 'Decide which ideal diodes conduct. Then compare. The solved circuit shows you why.',
    levels: [
      'V1 V 0,0 0,4 10 flip name=""\nR1 R 0,0 5,0 1k name=""\nD1 D 5,0 9,0\nV2 V 9,0 9,4 4 name=""\nW 0,4 9,4\nGND 0,4',
      'V1 V 0,0 0,4 5 flip name=""\nD1 D 0,0 5,0\nR1 R 5,0 5,4 1k name=""\nD2 D 10,0 5,0\nV2 V 10,0 10,4 8 name=""\nW 0,4 10,4\nGND 5,4',
      'V1 V 0,0 0,5 10 flip name=""\nR1 R 0,0 5,0 5k name=""\nD1 D 5,0 5,5\nD2 D 5,0 9,0\nR2 R 9,0 13,0 5k name=""\nV2 V 13,5 13,0 5 name=""\nW 0,5 13,5\nGND 5,5',
      'V1 V 0,0 0,5 12 flip name=""\nR1 R 0,0 5,0 2k name=""\nD1 D 5,0 5,5\nR2 R 5,0 9,0 2k name=""\nD2 D 9,5 9,0\nR3 R 9,0 13,0 4k name=""\nV2 V 13,5 13,0 8 name=""\nW 0,5 13,5\nGND 5,5',
      'V1 V 0,0 0,6 10 flip name=""\nR1 R 0,0 4,0 1k name=""\nD1 D 4,0 4,3\nV2 V 4,3 4,6 6 name=""\nD2 D 4,0 9,0\nR2 R 9,0 9,6 1k name=""\nW 0,6 9,6\nGND 4,6',
      'V1 V 0,0 0,6 15 flip name=""\nR1 R 0,0 4,0 3k name=""\nD1 D 4,0 4,3\nV2 V 4,3 4,6 9 name=""\nR3 R 4,0 9,0 1k name=""\nD2 D 9,0 9,3\nV3 V 9,3 9,6 5 name=""\nD3 D 13,0 9,0\nR4 R 13,0 13,6 2k name=""\nW 0,6 13,6\nGND 4,6',
    ],
    truth(src) { const d = BCC.sim(src).dc(), D = BCC.parse(src).els.filter(e => e.t === 'D'); return D.map(e => ({ n: e.name, on: d.i(e.name) > 1e-9, i: d.i(e.name), v: d.vd(e.name) })); },
    play(el, lv, win) {
      const src = this.levels[lv], T = this.truth(src);
      el.innerHTML = `<div class="gfig">${BCC.schem(src, { alt: 'Circuit with ideal diodes', scale: 1.1 })}</div>${T.map(d => `<fieldset class="pick"><legend>${d.n} is</legend><label class="chip"><input type="radio" name="${d.n}" value="1">on (a wire)</label><label class="chip"><input type="radio" name="${d.n}" value="0">off (a gap)</label></fieldset>`).join('')}<button class="btn" type="button" id="dc">Check</button><p class="gmsg" role="status" aria-live="polite"></p>`;
      el.querySelector('#dc').onclick = () => {
        const m = el.querySelector('.gmsg'), a = T.map(d => { const r = el.querySelector(`[name="${d.n}"]:checked`); return r ? +r.value : null; }); if (a.includes(null)) return say(m, 'no', 'Choose on or off for every diode.');
        const good = T.every((d, i) => !!a[i] === d.on);
        if (!good) { let why = ''; try { const vals = {}, c = BCC.parse(src).net.map(e => { const k = T.findIndex(d => d.n === e.name); return k < 0 ? e : { name: e.name, t: 'SW', n: e.n, on: !!a[k] }; }), s = BCC.Sim(c).dc(); T.some((d, k) => { if (a[k] && s.i(d.n) < -1e-9) { why = `With your choice, ${d.n} would carry ${BCC.eng(-s.i(d.n), 'A')} backwards. An ideal diode cannot do that.`; return true; } if (!a[k] && s.vd(d.n) > 1e-6) { why = `With your choice, ${d.n} would be off with ${BCC.eng(s.vd(d.n), 'V')} pushing it forwards. It would turn on.`; return true; } return false; }); } catch (e) { why = 'Your choice leads to a contradiction: two different voltages joined by wires.'; } return say(m, 'no', '<b>That does not hold together.</b> ' + why); }
        el.querySelector('.gfig').innerHTML = BCC.schem(src, { live: true, alt: 'The circuit solved', scale: 1.1 });
        say(m, 'yes', '<b>Right.</b> ' + T.map(d => d.on ? `${d.n} carries ${BCC.eng(d.i, 'A')} forwards.` : `${d.n} is off with ${BCC.eng(Math.abs(d.v), 'V')} across it in reverse.`).join(' ')); win();
      };
    },
  };

  BCC.G = G;
  BCC.gamesPage = function (id, at) {
    const D = BCC.store.d, g = G[id];
    if (!g) return BCC.put(`<div class="wrap page"><h1>Games</h1><p class="sub">Each game trains one skill that the exam rewards. Levels get harder, and you can start anywhere.</p>${BCC.ROUNDS.map(r => `<section class="rgroup"><h2>Round ${r.n}</h2><ul class="blist">${Object.keys(G).filter(k => (G[k].round || 1) === r.n).map(k => { const n = G[k].levels.length, d = Object.keys(D.games).filter(z => z.startsWith(k + '.')).length; return `<li><a href="#/games/${k}"><strong>${G[k].name}</strong><span>${G[k].skill}. Goes with session ${G[k].session}.</span><span class="cl">${d} of ${n} levels</span></a></li>`; }).join('')}</ul></section>`).join('')}</div>`, 'Games');
    const n = g.levels.length, first = [...Array(n).keys()].find(i => !D.games[id + '.' + i]), lv = Math.max(0, Math.min(n - 1, at !== undefined ? at - 1 || 0 : first === undefined ? 0 : first));
    BCC.put(`<div class="wrap page game"><p><a href="#/games">All games</a></p><h1>${g.name}</h1><p class="sub">${esc(g.how)}</p><nav class="lvls" aria-label="Levels">${g.levels.map((_, i) => `<a href="#/games/${id}/${i + 1}"${i === lv ? ' aria-current="page"' : ''} class="${D.games[id + '.' + i] ? 'done' : ''}">Level ${i + 1}<span class="vh">${D.games[id + '.' + i] ? ', finished' : ''}</span></a>`).join('')}</nav><section id="stage" aria-label="Level ${lv + 1}"></section><p class="gnext" hidden>${lv + 1 < n ? `<a class="btn" href="#/games/${id}/${lv + 2}">Go to level ${lv + 2}</a>` : '<a class="btn" href="#/games">That was the last level. Choose another game</a>'}</p></div>`, g.name);
    g.play(document.getElementById('stage'), lv, () => { BCC.store.game(id + '.' + lv, 1); document.querySelector('.gnext').hidden = false; document.querySelectorAll('.lvls a')[lv].classList.add('done'); });
  };
})(typeof window !== 'undefined' ? window : globalThis);
