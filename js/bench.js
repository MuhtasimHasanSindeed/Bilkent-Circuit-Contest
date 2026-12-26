/* Circuit bench: draw with the mouse, a finger, or the keyboard, or type the circuit as text. */
(function () {
  const BCC = window.BCC, U = 24, W = 26, H = 14, esc = BCC.esc;
  const TOOLS = [['W', 'Wire'], ['R', 'Resistor', '1k'], ['V', 'Voltage source', '10'], ['I', 'Current source', '1m'], ['C', 'Capacitor', '1u'], ['D', 'Ideal diode'], ['SW', 'Switch'], ['AM', 'Ammeter'], ['GND', 'Ground'], ['N', 'Name a node'], ['X', 'Erase']];
  const EX = {
    'Voltage divider': 'V1 V 4,3 4,9 12 flip\nR1 R 4,3 10,3 1k\nR2 R 10,3 10,9 2k\nW 4,9 10,9\nGND 4,9\nN 10,3 A',
    'Unbalanced bridge': 'V1 V 3,3 3,11 12 flip\nW 3,3 10,3\nR1 R 10,3 6,7 1k flip\nR2 R 10,3 14,7 2k\nR3 R 6,7 10,11 3k flip\nR4 R 14,7 10,11 4k\nR5 R 6,7 14,7 5k\nW 3,11 10,11\nGND 3,11\nN 6,7 A l\nN 14,7 B r',
    'Two sources': 'V1 V 3,3 3,8 12 flip\nR1 R 3,3 9,3 4\nR2 R 9,3 9,8 4\nR3 R 9,3 15,3 2\nV2 V 15,3 15,8 6\nW 3,8 15,8\nGND 9,8\nN 9,3 A',
    'RC charging': 'V1 V 3,3 3,8 10 flip\nS1 SW 3,3 8,3 state=open at=0 show="closes at 0"\nR1 R 8,3 13,3 1k\nC1 C 13,3 13,8 10u\nW 3,8 13,8\nGND 3,8\nN 13,3 A',
    'Diode selector': 'V1 V 3,3 3,8 5 flip\nD1 D 3,3 9,3\nR1 R 9,3 9,8 1k\nD2 D 15,3 9,3\nV2 V 15,3 15,8 8\nW 3,8 15,8\nGND 9,8\nN 9,3 A',
  };
  BCC.benchPage = function () {
    let src = BCC.store.d.bench || EX['Voltage divider'], tool = 'R', sel = null, cur = [6, 5], from = null, hist = [];
    BCC.put(`<div class="wrap page bench"><h1>Circuit bench</h1><p class="sub">Pick a part, then drag on the grid from one end to the other. The voltages and currents update as you draw. Every circuit needs a ground.</p>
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
    const fresh = t => { const p = { SW: 'S', AM: 'A' }[t] || t; let k = 1; while (new RegExp('^' + p + k + '\\s', 'm').test(src)) k++; return p + k; };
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
      if (S) { const s = BCC.schem(src, { live: S.gnds.length > 0 }); inner = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }
      let dotsS = ''; for (let x = 0; x <= W; x++) for (let y = 0; y <= H; y++) dotsS += `M${x * U} ${y * U}h.01`;
      const g = ghost || (from && cur ? [from, cur] : null), foc = document.activeElement && document.activeElement.classList.contains('grid');
      bb.innerHTML = `<svg class="grid schem live" viewBox="-12 -12 ${W * U + 24} ${H * U + 24}" tabindex="0" role="application" aria-label="Drawing grid, cursor at column ${cur[0]}, row ${cur[1]}"><path class="gd" d="${dotsS}"/>${inner}${g ? `<path class="gh" d="M${g[0][0] * U} ${g[0][1] * U}L${g[1][0] * U} ${g[1][1] * U}"/>` : ''}<circle class="cu" cx="${cur[0] * U}" cy="${cur[1] * U}" r="8"/></svg>`;
      if (foc) bb.firstChild.focus({ preventScroll: true }); if (document.activeElement !== $('#ta')) $('#ta').value = lines().join('\n');
      const ed = $('#edit'), l = sel !== null ? lines()[sel] : null;
      if (l && !/^(W|GND|N) /.test(l)) {
        const k = l.split(/\s+/), hasV = ['R', 'V', 'I', 'C'].includes(k[1]);
        ed.innerHTML = `<b>${esc(k[0])}</b> ${hasV ? `<label>Value <input id="ev" value="${esc(k[4] || '')}" size="6"></label>` : k[1] === 'SW' ? `<button type="button" class="btn small ghost" id="tg">${/state=closed/.test(l) ? 'Open it' : 'Close it'}</button>` : ''} <button type="button" class="btn small ghost" id="rv">Reverse</button> <button type="button" class="btn small ghost" id="dl">Erase</button>`;
        const up = f => { const L = lines(); L[sel] = f(L[sel]); set(L.join('\n')); };
        if (hasV) $('#ev').onchange = e => { const v = e.target.value.replace(',', '.').replace('µ', 'u').replace(/\s/g, ''); if (!isFinite(BCC.num(v))) return (msg.textContent = 'Type a value such as 470, 4.7k or 10u.'); up(x => { const q = x.split(/\s+/); q[4] = v; return q.join(' '); }); };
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
        bt.innerHTML = `<div class="tw"><table><thead><tr><th scope="col">Part</th><th scope="col">Voltage, first end to second</th><th scope="col">Current, first end to second</th><th scope="col">Absorbed power</th></tr></thead><tbody>${S.els.filter(e => s.names[e.name]).map(e => `<tr><th scope="row">${esc(e.name)}</th><td>${BCC.eng(v0(d.vd(e.name)), 'V')}</td><td>${BCC.eng(Math.abs(d.i(e.name)) < 1e-11 ? 0 : d.i(e.name), 'A')}</td><td>${BCC.eng(Math.abs(d.p(e.name)) < 1e-11 ? 0 : d.p(e.name), 'W')}</td></tr>`).join('')}</tbody></table></div>`;
        const caps = S.els.filter(e => e.t === 'C'), sw = S.net.some(e => e.at !== undefined);
        if (caps.length) {
          /* time scale from the slowest capacitor alone */
          let tau = 0; caps.forEach(c => { const z = BCC.Sim(S.net.filter(e => e !== S.net.find(q => q.name === c.name)).map(e => (e.t === 'SW' && e.at !== undefined ? Object.assign({}, e, { on: !e.on, at: undefined }) : e))); let r = 1e3; try { r = z.req(c.nodes[0], c.nodes[1]); } catch (e) {} tau = Math.max(tau, Math.min(Math.abs(r), 1e8) * c.val); });
          const T = Math.max(tau * 5, 1e-9), R = s.tran({ T, n: 600, ic: !sw }), [k, u] = T >= 1 ? [1, 's'] : T >= 1e-3 ? [1e3, 'ms'] : [1e6, 'µs'];
          const Y = caps.map(c => R.frames.map(f => f.vd(c.name))), all = Y.flat(), lo = Math.min(0, ...all), hi = Math.max(0.001, ...all), pad = (hi - lo) * .08;
          tr.innerHTML = `<h2>Capacitor voltages in time</h2><p>${sw ? 'The switch acts at t = 0 after a long wait.' : 'All capacitors start empty at t = 0.'}</p>` + BCC.plot({ x: [0, T * k], y: [lo - (lo < 0 ? pad : 0), hi + pad], xl: `t (${u})`, yl: 'v (V)', legend: 1, alt: 'Capacitor voltages against time', series: caps.map((c, i) => ({ name: c.name, pts: R.t.map((t, j) => [t * k, Y[i][j]]), c: (i % 5) + 1 })) });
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
