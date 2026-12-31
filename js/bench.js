/* Circuit bench: draw with the mouse, a finger, or the keyboard, or type the circuit as text. */
(function () {
  const BCC = window.BCC, U = 24, W = 26, H = 14, esc = BCC.esc;
  const TOOLS = [['W', 'Wire'], ['R', 'Resistor', '1k'], ['V', 'Voltage source', '10'], ['I', 'Current source', '1m'], ['C', 'Capacitor', '1u'], ['L', 'Inductor', '10m'], ['VAC', 'Sine source', '5'], ['D', 'Ideal diode'], ['SW', 'Switch'], ['AM', 'Ammeter'], ['GND', 'Ground'], ['N', 'Name a node'], ['X', 'Erase']];
  const EX = {
    'Voltage divider': 'V1 V 4,3 4,9 12 flip\nR1 R 4,3 10,3 1k\nR2 R 10,3 10,9 2k\nW 4,9 10,9\nGND 4,9\nN 10,3 A',
    'Unbalanced bridge': 'V1 V 3,3 3,11 12 flip\nW 3,3 10,3\nR1 R 10,3 6,7 1k flip\nR2 R 10,3 14,7 2k\nR3 R 6,7 10,11 3k flip\nR4 R 14,7 10,11 4k\nR5 R 6,7 14,7 5k\nW 3,11 10,11\nGND 3,11\nN 6,7 A l\nN 14,7 B r',
    'Two sources': 'V1 V 3,3 3,8 12 flip\nR1 R 3,3 9,3 4\nR2 R 9,3 9,8 4\nR3 R 9,3 15,3 2\nV2 V 15,3 15,8 6\nW 3,8 15,8\nGND 9,8\nN 9,3 A',
    'RC charging': 'V1 V 3,3 3,8 10 flip\nS1 SW 3,3 8,3 state=open at=0 show="closes at 0"\nR1 R 8,3 13,3 1k\nC1 C 13,3 13,8 10u\nW 3,8 13,8\nGND 3,8\nN 13,3 A',
    'RL switch-on': 'V1 V 3,3 3,8 10 flip\nS1 SW 3,3 8,3 state=open at=0 show="closes at 0"\nR1 R 8,3 13,3 5\nL1 L 13,3 13,8 50m\nW 3,8 13,8\nGND 3,8\nN 13,3 A',
    'Ringing RLC': 'V1 V 3,3 3,8 10 flip\nS1 SW 3,3 7,3 state=open at=0 show="closes at 0"\nR1 R 7,3 11,3 40\nL1 L 11,3 16,3 10m\nC1 C 16,3 16,8 1u\nW 3,8 16,8\nGND 3,8\nN 16,3 A',
    'AC low-pass filter': 'V1 VAC 3,3 3,8 5 flip\nR1 R 3,3 9,3 1k\nC1 C 9,3 9,8 100n\nW 3,8 9,8\nGND 3,8\nN 9,3 A',
    'AC resonance': 'V1 VAC 3,3 3,8 1 flip\nR1 R 3,3 8,3 20\nL1 L 8,3 13,3 10m\nC1 C 13,3 13,8 100n\nW 3,8 13,8\nGND 3,8\nN 13,3 A',
    'Diode selector': 'V1 V 3,3 3,8 5 flip\nD1 D 3,3 9,3\nR1 R 9,3 9,8 1k\nD2 D 15,3 9,3\nV2 V 15,3 15,8 8\nW 3,8 15,8\nGND 9,8\nN 9,3 A',
  };
  BCC.benchPage = function () {
    let src = BCC.store.d.bench || EX['Voltage divider'], tool = 'R', sel = null, cur = [6, 5], from = null, hist = [];
    BCC.put(`<div class="wrap page bench"><h1>Circuit bench</h1><p class="sub">Pick a part, then drag on the grid from one end to the other. The voltages and currents update as you draw. Every circuit needs a ground. With a sine source, the bench solves the AC steady state at the frequency you choose.</p>
      <div class="tools" role="toolbar" aria-label="Parts">${TOOLS.map(t => `<button type="button" data-t="${t[0]}" aria-pressed="${t[0] === tool}">${t[1]}</button>`).join('')}</div>
      <div class="bboard" id="bb"></div>
      <div class="row"><button type="button" class="btn small ghost" id="un">Undo</button><button type="button" class="btn small ghost" id="cl">Clear</button><label>Example <select id="exs"><option value="">Choose one</option>${Object.keys(EX).map(k => `<option>${k}</option>`).join('')}</select></label><span id="edit"></span></div>
      <p class="gmsg" id="bm" role="status" aria-live="polite"></p>
      <div class="bres"><section aria-labelledby="bv"><h2 id="bv">Results</h2><div id="bt"></div></section><section aria-labelledby="btx"><h2 id="btx">The circuit as text</h2><p>You can also type here. One part per line: name, type, start, end, value. Example: <code>R1 R 4,3 10,3 1k</code></p><textarea id="ta" rows="9" spellcheck="false" aria-label="Circuit as text"></textarea><button type="button" class="btn small" id="ap">Draw this text</button></section></div>
      <section id="tr"></section>
      <details class="pre"><summary>Using the bench with a keyboard</summary><div><p>Move to the grid with Tab. Arrow keys move the cursor. Press Enter to start a part and Enter again to end it. Press Escape to cancel. Or write the circuit as text.</p></div></details></div>`, 'Circuit bench');
    const $ = s => document.querySelector(s), bb = $('#bb'), msg = $('#bm');
    const lines = () => src.split('\n').filter(x => x.trim());
    const set = (s, keep) => { if (!keep) { hist.push(src); if (hist.length > 60) hist.shift(); } src = s; BCC.store.d.bench = s; BCC.store.save(); draw(); };
    const fresh = t => { const p = { SW: 'S', AM: 'A', VAC: 'V' }[t] || t; let k = 1; while (new RegExp('^' + p + k + '\\s', 'm').test(src)) k++; return p + k; };
    const near = e => { const r = bb.querySelector('svg.grid').getBoundingClientRect(); return [Math.max(0, Math.min(W, Math.round(((e.clientX - r.left) / r.width) * W))), Math.max(0, Math.min(H, Math.round(((e.clientY - r.top) / r.height) * H)))]; };
    const dseg = (p, a, b) => { const L = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2, t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / L)) : 0; return Math.hypot(p[0] - a[0] - t * (b[0] - a[0]), p[1] - a[1] - t * (b[1] - a[1])); };
    const hit = p => { let best = -1, d = 0.75; lines().forEach((l, i) => { const q = [...l.matchAll(/(-?[\d.]+),(-?[\d.]+)(?=\s|$)/g)].map(m => [+m[1], +m[2]]); let k = 9; if (q.length === 1) k = Math.hypot(p[0] - q[0][0], p[1] - q[0][1]); for (let j = 1; j < q.length; j++) k = Math.min(k, dseg(p, q[j - 1], q[j])); if (k < d - (l[0] === 'W' ? 0 : 1e-6)) { d = k; best = i; } }); return best; };
    function place(a, b) {
      const same = a[0] === b[0] && a[1] === b[1], t = TOOLS.find(z => z[0] === tool);
      if (tool === 'X') { const i = hit(b); if (i < 0) return (msg.textContent = 'Nothing there to erase.'); const L = lines(); msg.textContent = 'Erased ' + L[i].split(' ')[0] + '.'; L.splice(i, 1); sel = null; return set(L.join('\n')); }
      if (tool === 'GND') return set(src + `\nGND ${b}`);
      if (tool === 'N') { let k = 0; while (new RegExp('^N \\S+ ' + 'ABCDEFGHJKLMNP'[k] + '\\b', 'm').test(src)) k++; return set(src + `\nN ${b} ${'ABCDEFGHJKLMNP'[k]}`); }
      if (same) { const i = hit(b); if (i >= 0 && !/^(W|GND|N) /.test(lines()[i])) { sel = i; draw(); } else msg.textContent = 'Drag from one end of the part to the other.'; return; }
      if (tool === 'W') return set(src + (a[0] !== b[0] && a[1] !== b[1] ? `\nW ${a} ${b[0]},${a[1]} ${b}` : `\nW ${a} ${b}`));
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 2) return (msg.textContent = 'Too short. A part needs at least two squares.');
      const n = fresh(tool); src.trim(); set(src + `\n${n} ${tool} ${a} ${b}${t[2] ? ' ' + t[2] : ''}${tool === 'SW' ? ' state=closed' : ''}`); sel = lines().length - 1; draw(); msg.textContent = `Added ${n}. Change its value below the grid.`;
    }
    function draw(ghost) {
      let S = null, inner = '', err = '';
      try { S = BCC.parse(src); } catch (e) { err = e.message; }
      if (S) { const s = BCC.schem(src, { live: S.gnds.length > 0 && !S.els.some(e => e.t === 'VAC' || e.t === 'IAC') }); inner = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }
      let dotsS = ''; for (let x = 0; x <= W; x++) for (let y = 0; y <= H; y++) dotsS += `M${x * U} ${y * U}h.01`;
      const g = ghost || (from && cur ? [from, cur] : null), foc = document.activeElement && document.activeElement.classList.contains('grid');
      bb.innerHTML = `<svg class="grid schem live" viewBox="-12 -12 ${W * U + 24} ${H * U + 24}" tabindex="0" role="application" aria-label="Drawing grid, cursor at column ${cur[0]}, row ${cur[1]}"><path class="gd" d="${dotsS}"/>${inner}${g ? `<path class="gh" d="M${g[0][0] * U} ${g[0][1] * U}L${g[1][0] * U} ${g[1][1] * U}"/>` : ''}<circle class="cu" cx="${cur[0] * U}" cy="${cur[1] * U}" r="8"/></svg>`;
      if (foc) bb.firstChild.focus({ preventScroll: true }); if (document.activeElement !== $('#ta')) $('#ta').value = lines().join('\n');
      const ed = $('#edit'), l = sel !== null ? lines()[sel] : null;
      if (l && !/^(W|GND|N) /.test(l)) {
        const k = l.split(/\s+/), hasV = ['R', 'V', 'I', 'C', 'L', 'VAC'].includes(k[1]);
        ed.innerHTML = `<b>${esc(k[0])}</b> ${hasV ? `<label>Value <input id="ev" value="${esc(k[4] || '')}" size="6"></label>${k[1] === 'VAC' ? ` <label>Phase in degrees <input id="ep" value="${(/ ph=(-?[\d.]+)/.exec(l) || [0, 0])[1]}" size="4"></label>` : ''}` : k[1] === 'SW' ? `<button type="button" class="btn small ghost" id="tg">${/state=closed/.test(l) ? 'Open it' : 'Close it'}</button>` : ''} <button type="button" class="btn small ghost" id="rv">Reverse</button> <button type="button" class="btn small ghost" id="dl">Erase</button>`;
        const up = f => { const L = lines(); L[sel] = f(L[sel]); set(L.join('\n')); };
        if (hasV) $('#ev').onchange = e => { const v = e.target.value.replace(',', '.').replace('µ', 'u').replace(/\s/g, ''); if (!isFinite(BCC.num(v))) return (msg.textContent = 'Type a value such as 470, 4.7k or 10u.'); up(x => { const q = x.split(/\s+/); q[4] = v; return q.join(' '); }); };
        if ($('#ep')) $('#ep').onchange = e => { const v = parseFloat(e.target.value.replace(',', '.').replace('−', '-')); if (!isFinite(v)) return (msg.textContent = 'Type an angle such as 30 or -45.'); up(x => x.replace(/ ph=\S+/, '') + (v ? ' ph=' + v : '')); };
        if ($('#tg')) $('#tg').onclick = () => up(x => (/state=closed/.test(x) ? x.replace('state=closed', 'state=open') : x.replace('state=open', 'state=closed')).replace(/ at=\S+/, '').replace(/ show="[^"]*"/, ''));
        $('#rv').onclick = () => up(x => x.replace(/^(\S+ \S+ )(\S+) (\S+)/, '$1$3 $2')); $('#dl').onclick = () => { const L = lines(); L.splice(sel, 1); sel = null; set(L.join('\n')); };
      } else ed.innerHTML = '';
      results(S, err);
    }
    function results(S, err) {
      const bt = $('#bt'), tr = $('#tr');
      if (!S) { bt.innerHTML = `<p>I cannot read the circuit: ${esc(err)}</p>`; tr.innerHTML = ''; return; }
      if (!S.els.length) { bt.innerHTML = '<p>The grid is empty. Pick a part and drag on the grid, or load an example.</p>'; tr.innerHTML = ''; return; }
      if (!S.gnds.length) { bt.innerHTML = '<p>Add a ground so that the voltages have a zero to be measured from.</p>'; tr.innerHTML = ''; return; }
      try {
        const s = BCC.sim(src), d = s.dc(), v0 = x => (Math.abs(x) < 1e-9 ? 0 : x);
const els = S.els.filter(e => s.names[e.name]), ac = S.els.some(e => e.t === 'VAC' || e.t === 'IAC'), dcSrc = S.els.some(e => ['V', 'BAT', 'I'].includes(e.t));
        const tab = (head, rows, cap) => `<div class="tw"><table>${cap ? `<caption>${cap}</caption>` : ''}<thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(q => `<tr><th scope="row">${esc(q[0])}</th>${q.slice(1).map(z => `<td>${z}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        const dcT = tab(['Part', 'Voltage, first end to second', 'Current, first end to second', 'Absorbed power'], els.map(e => [e.name, BCC.eng(v0(d.vd(e.name)), 'V'), BCC.eng(Math.abs(d.i(e.name)) < 3e-11 ? 0 : d.i(e.name), 'A'), BCC.eng(Math.abs(d.p(e.name)) < 1e-9 ? 0 : d.p(e.name), 'W')]), ac ? 'From the DC sources alone' : S.net.some(e => e.at !== undefined) ? 'At rest, before the switch acts' : '');
        if (ac) {
          const f = BCC.store.d.benchf || 1000, w = 2 * Math.PI * f, A = s.ac(w), C = BCC.C, ph = (z, u) => { const m = C.abs(z); return m < 1e-9 ? '0 ' + u : `${BCC.eng(m, u)} at ${String(+C.deg(z).toFixed(1)).replace('-', '−')}°`; };
          const had = document.activeElement && document.activeElement.id === 'bf';
          bt.innerHTML = `<p><label>Frequency of the sine sources <input id="bf" value="${f}" size="8" inputmode="decimal"> Hz</label></p>` + tab(['Part', 'Voltage, peak and phase', 'Current, peak and phase', 'Average absorbed power'], els.map(e => { const p = A.s(e.name)[0]; return [e.name, ph(A.vd(e.name), 'V'), ph(A.i(e.name), 'A'), BCC.eng(Math.abs(p) < 1e-12 ? 0 : p, 'W')]; }), 'From the sine sources, in the steady state') + (dcSrc ? dcT : '');
          const F = $('#bf'); if (had) F.focus(); F.onchange = () => { const v = BCC.readNum(F.value, 'Hz'); if (!(v > 0) || v > 1e12) return (msg.textContent = 'Type a frequency above zero, such as 50 or 1.5k.'); BCC.store.d.benchf = v; BCC.store.save(); draw(); };
          const nodes = S.marks.filter(m => m.name).slice(0, 5);
          if (nodes.length) { const dec = Math.floor(Math.log10(f)) - 2, x = [Math.pow(10, dec), Math.pow(10, dec + 5)], pts = nodes.map(() => []); let hi = 0; for (let k = 0; k <= 300; k++) { const q = x[0] * Math.pow(10, k / 60), r = s.ac(2 * Math.PI * q); nodes.forEach((m, i) => { const y = C.abs(r.v(m.name)); hi = Math.max(hi, y); pts[i].push([q, y]); }); }
            tr.innerHTML = '<h2>Peak voltage at the named nodes against frequency</h2><p>Name a node to add it to this graph.</p>' + BCC.plot({ x, y: [0, (hi || 1) * 1.08], logx: true, xl: 'f (Hz)', yl: 'peak (V)', legend: 1, alt: 'Peak node voltages against frequency', series: nodes.map((m, i) => ({ name: 'node ' + m.name, pts: pts[i], c: (i % 5) + 1 })), v: [{ x: f, label: 'now' }] });
          } else tr.innerHTML = '<p>Name a node to see its voltage against frequency.</p>';
          return;
        }
        bt.innerHTML = dcT;
        const st = S.els.filter(e => e.t === 'C' || e.t === 'L'), sw = S.net.some(e => e.at !== undefined);
        if (st.length) {
          /* first guess of the time scale: each storage part alone, then every L with every C */
          const after = S.net.map(e => (e.t === 'SW' && e.at !== undefined ? Object.assign({}, e, { on: !e.on, at: undefined }) : e));
          let T = 1e-9; const Ls = st.filter(e => e.t === 'L'), Cs = st.filter(e => e.t === 'C');
          st.forEach(c => { let r = 1e3; try { r = Math.abs(BCC.Sim(after.filter(e => e.name !== c.name)).req(c.nodes[0], c.nodes[1])); } catch (e) {} r = Math.max(1e-3, Math.min(r, 1e8)); T = Math.max(T, 6 * (c.t === 'C' ? r * c.val : c.val / r)); });
          Ls.forEach(l => Cs.forEach(c => { const p = 2 * Math.PI * Math.sqrt(l.val * c.val); T = Math.min(Math.max(T, 6 * p), 40 * p); }));
          const get = f => st.map(c => (c.t === 'C' ? f.vd(c.name) : f.i(c.name)));
          let R, Y; for (let k = 0; k < 7; k++) { R = s.tran({ T, n: 1500, ic: !sw }); Y = R.frames.map(get); /* cut the quiet tail */ let last = 0; st.forEach((_, i) => { const y = Y.map(q => q[i]), rg = Math.max(...y) - Math.min(...y), z = y[y.length - 1]; if (rg > 1e-12) y.forEach((q, j) => { if (Math.abs(q - z) > .01 * rg) last = Math.max(last, j); }); }); const fr = last / 1500; if (fr > 0 && fr < .45) T *= Math.max(fr * 1.5, .02); else break; }
          const [k, u] = T >= 1 ? [1, 's'] : T >= 1e-3 ? [1e3, 'ms'] : [1e6, 'µs'];
          const gr = (t, un, lab) => { const ix = st.map((e, i) => i).filter(i => st[i].t === t); if (!ix.length) return ''; const all = Y.flatMap(q => ix.map(i => q[i])), big = Math.max(...all.map(Math.abs)), [m, pu] = un === 'A' && big < 1 && big > 0 ? (big < 1e-3 ? [1e6, 'µA'] : [1e3, 'mA']) : [1, un], lo = Math.min(0, ...all) * m, hi = Math.max(1e-3, ...all.map(x => x * m)), pad = (hi - lo) * .08; return `<h3>${lab}</h3>` + BCC.plot({ x: [0, T * k], y: [lo - (lo < 0 ? pad : 0), hi + pad], xl: `t (${u})`, yl: `${t === 'C' ? 'v' : 'i'} (${pu})`, legend: 1, alt: lab + ' against time', series: ix.map((i, n) => ({ name: st[i].name, pts: R.t.map((z, j) => [z * k, Y[j][i] * m]), c: (n % 5) + 1 })) }); };
          tr.innerHTML = `<h2>What happens in time</h2><p>${sw ? 'The switch acts at t = 0 after a long wait.' : 'All capacitors and inductors start empty at t = 0.'}</p>` + gr('C', 'V', 'Capacitor voltages') + gr('L', 'A', 'Inductor currents');
        } else tr.innerHTML = '';
      } catch (e) { bt.innerHTML = `<p>${esc(e.message)}</p>`; tr.innerHTML = ''; }
    }
    document.querySelectorAll('.tools button').forEach(b => b.addEventListener('click', () => { tool = b.dataset.t; document.querySelectorAll('.tools button').forEach(z => z.setAttribute('aria-pressed', z === b)); from = null; }));
    let raf = 0;
    bb.addEventListener('pointerdown', e => { from = cur = near(e); bb.setPointerCapture(e.pointerId); e.preventDefault(); bb.firstChild.focus({ preventScroll: true }); draw(); });
    bb.addEventListener('pointermove', e => { if (!from || !bb.hasPointerCapture(e.pointerId)) return; const n = near(e); if (String(n) !== String(cur)) { cur = n; if (!raf) raf = requestAnimationFrame(() => { raf = 0; const p = bb.querySelector('.gh') || bb.firstChild.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'path')); p.setAttribute('class', 'gh'); if (from) p.setAttribute('d', `M${from[0] * U} ${from[1] * U}L${cur[0] * U} ${cur[1] * U}`); }); } });
    bb.addEventListener('pointerup', e => { if (!from) return; const a = from; from = null; cur = near(e); draw(); place(a, cur); });
    bb.addEventListener('pointercancel', () => { from = null; draw(); });
    bb.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { e.preventDefault(); cur = [Math.max(0, Math.min(W, cur[0] + m[0])), Math.max(0, Math.min(H, cur[1] + m[1]))]; draw(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (['GND', 'N', 'X'].includes(tool)) place(cur, cur); else if (from) { const a = from; from = null; place(a, cur); draw(); } else { from = cur.slice(); msg.textContent = `Started at column ${cur[0]}, row ${cur[1]}. Move and press Enter to finish.`; } } else if (e.key === 'Escape') { from = null; draw(); } });
    $('#un').onclick = () => { if (hist.length) { sel = null; set(hist.pop(), true); } }; $('#cl').onclick = () => { sel = null; set(''); };
    $('#exs').onchange = e => { if (EX[e.target.value]) { sel = null; set(EX[e.target.value]); } };
    $('#ap').onclick = () => { try { BCC.parse($('#ta').value); sel = null; set($('#ta').value); msg.textContent = 'Drawn.'; } catch (e) { msg.textContent = 'I cannot read this: ' + e.message; } };
    draw();
  };
})();
