/* Round 2 games. Every answer comes from the circuit solver or from a formula that the tests compare with it. */
(function (root) {
  const BCC = root.BCC, G = BCC.G, C = BCC.C, r = String.raw;
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
  const say = (el, cls, h) => { el.className = 'gmsg ' + cls; el.innerHTML = h; };
  const isNice = d => x => isFinite(x) && Math.abs(x) > 1e-6 && Math.abs(x * d - Math.round(x * d)) < 1e-6;
  const sig = (x, n) => String(+x.toPrecision(n || 3)).replace('-', '−');
  const slider = (id, label, min, max, step, val, unit) => `<label class="slider"><span>${label}</span><output id="o${id}"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" data-u="${unit}"></label>`;
  const showVal = (el, id) => { const e = el.querySelector('#' + id), t = sig(+e.value, 4) + (e.dataset.u === '°' ? '°' : ' ' + e.dataset.u); el.querySelector('#o' + id).textContent = t; e.setAttribute('aria-valuetext', t); return +e.value; };

  /* ---------- 1. Inductor curves ---------- */
  const RL = (src, o) => Object.assign({ src, name: '$i_L$', g: f => f.i('L1'), unit: 'A', max: 4, step: .1, tau: 10 }, o);
  const SHUNT = 'V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 show="opens at 0" name=""\nR1 R 4,0 8,0 4\nR2 R 8,0 8,4 3 VMARK\nL1 L 12,0 12,4 30m i="i_L"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4';
  G.inductor = Object.assign({}, G.predict, {
    name: 'Predict the inductor', round: 2, skill: 'RL circuits: starting value, final value, time constant', session: 1,
    levels: [
      RL('V1 V 0,0 0,4 10 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nR1 R 4,0 8,0 5\nL1 L 8,0 8,4 50m i="i_L"\nW 0,4 8,4\nGND 0,4', { note: 'The current starts at 0 because it cannot jump. It ends at $10/5 = 2$ A, when the coil acts as a wire, and $\\tau = L/R = 10$ ms.' }),
      RL('V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nR1 R 4,0 8,0 6\nR2 R 8,0 8,4 3\nL1 L 12,0 12,4 20m i="i_L"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { note: 'At the end the coil shorts out $R_2$, so $i_L = 12/6 = 2$ A. The coil sees 6 Ω and 3 Ω in parallel: $\\tau = 20/2 = 10$ ms.' }),
      RL(SHUNT.replace(' VMARK', ''), { note: 'Before: the coil is a wire across $R_2$, so $i_L = 12/4 = 3$ A. After: it can only run round through $R_2$, $\\tau = 30/3 = 10$ ms.' }),
      RL(SHUNT.replace('VMARK', 'v="v"'), { name: '$v$', g: f => f.vd('R2'), unit: 'V', min: -15, max: 15, step: .5, note: 'The 3 A must keep flowing down through the coil, so it comes up through $R_2$: $v(0^+) = -3\\cdot 3 = -9$ V. The voltage jumps, the current does not.' }),
      RL('V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nR1 R 4,0 8,0 2 i="i_1"\nR2 R 8,0 8,4 4\nL1 L 12,0 12,4 40m\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { name: '$i_1$', g: f => f.i('R1'), max: 8, tau: 30, note: 'At $0^+$ the coil is still a gap, so $i_1 = 12/6 = 2$ A. At the end it is a wire, so $i_1 = 12/2 = 6$ A. $\\tau = 40/(2\\parallel 4) = 30$ ms.' }),
      RL('V1 V 0,3 0,7 10 flip name=""\nR1 R 0,3 4,3 5\nS1 SPDT 6,3 state=a at=0 dir=l show="t = 0" name=""\nW 4,3 4,2\nR3 R 4,4 4,7 2\nR2 R 6,3 10,3 5\nL1 L 10,3 10,7 70m i="i_L"\nW 0,7 10,7\nGND 0,7', { max: 2, step: .05, note: 'Before: $10/(5+5) = 1$ A. After: no source is left, and the current dies out through $5 + 2 = 7$ Ω, so $\\tau = 70/7 = 10$ ms.' }),
    ],
  });

  /* ---------- 2. Jump or not ---------- */
  G.jump = {
    name: 'Jump or not', round: 2, skill: 'Initial conditions: what can change in an instant', session: 2,
    how: 'The circuit has rested for a long time. At t = 0 the switch acts. Decide for each marked quantity whether it jumps at that instant or carries on from the value it had.',
    levels: [
      { src: 'V1 V 0,0 0,4 10 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nR1 R 4,0 8,0 5 i="i"\nC1 C 8,0 8,4 1m v="v_C"\nW 0,4 8,4\nGND 0,4', q: [['$v_C$', f => f.vd('C1'), 'V'], ['$i$', f => f.i('R1'), 'A']] },
      { src: 'V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 show="opens at 0" name=""\nR1 R 4,0 8,0 4\nR2 R 8,0 8,4 6 v="v_2"\nL1 L 12,0 12,4 30m i="i_L"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', q: [['$i_L$', f => f.i('L1'), 'A'], ['$v_2$', f => f.vd('R2'), 'V']] },
      { src: 'V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 show="opens at 0" name=""\nR1 R 4,0 8,0 2 v="v_1"\nR2 R 8,0 8,4 4 i="i_2"\nC1 C 12,0 12,4 1m i="i_C"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', q: [['$v_1$', f => f.vd('R1'), 'V'], ['$i_2$', f => f.i('R2'), 'A'], ['$i_C$', f => f.i('C1'), 'A']] },
      { src: 'V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nL1 L 4,0 8,0 10m i="i_L" v="v_L"\nR2 R 8,0 8,4 4\nC1 C 12,0 12,4 1m i="i_C" v="v_C"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', q: [['$i_L$', f => f.i('L1'), 'A'], ['$v_L$', f => f.vd('L1'), 'V'], ['$v_C$', f => f.vd('C1'), 'V'], ['$i_C$', f => f.i('C1'), 'A']] },
      { src: 'I1 I 0,4 0,0 3 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 show="opens at 0" name=""\nR1 R 4,0 4,4 6 i="i_R"\nR3 R 8,0 8,2 3 name=""\nL1 L 8,2 8,4 20m i="i_L" iat=b\nC1 C 13,0 13,4 1m i="i_C"\nW 4,0 13,0\nW 0,4 13,4\nR4 R -4,0 -4,4 6 flip name=""\nW -4,0 0,0\nW -4,4 0,4\nGND 4,4', q: [['$i_R$', f => f.i('R1'), 'A'], ['$i_L$', f => f.i('L1'), 'A'], ['$i_C$', f => f.i('C1'), 'A']] },
    ],
    truth(L) { const s = BCC.sim(L.src), a = s.dc(), b = s.tran({ T: 1e-6, n: 40 }).frames[0]; return L.q.map(z => { const x = z[1](a), y = z[1](b); return { x: Math.abs(x) < 1e-6 ? 0 : x, y: Math.abs(y) < 1e-3 ? 0 : y, jump: Math.abs(x - y) > 0.01 }; }); },
    play(el, lv, win) {
      const L = this.levels[lv], T = this.truth(L);
      el.innerHTML = `<div class="gfig">${BCC.schem(L.src, { alt: 'Switched circuit at rest before t = 0', scale: 1.1 })}</div>${L.q.map((z, i) => `<fieldset class="pick"><legend>${BCC.inline(z[0])} at the switch</legend><label class="chip"><input type="radio" name="j${i}" value="1">jumps</label><label class="chip"><input type="radio" name="j${i}" value="0">does not jump</label></fieldset>`).join('')}<button class="btn" type="button" id="jc">Check</button><p class="gmsg" role="status" aria-live="polite"></p>`;
      el.querySelector('#jc').onclick = () => {
        const m = el.querySelector('.gmsg'), a = T.map((_, i) => { const q = el.querySelector(`[name="j${i}"]:checked`); return q ? +q.value : null; });
        if (a.includes(null)) return say(m, 'no', 'Decide for every quantity.');
        const wrong = T.map((t, i) => i).filter(i => !!a[i] !== T[i].jump);
        if (wrong.length) return say(m, 'no', `${wrong.length === 1 ? 'One is wrong' : wrong.length + ' are wrong'}: look at ${wrong.map(i => BCC.inline(L.q[i][0])).join(', ')} again. Only a capacitor’s voltage and an inductor’s current are held. Freeze those two and solve the circuit once before and once after.`);
        say(m, 'yes', '<b>Right.</b> ' + T.map((t, i) => `${BCC.inline(L.q[i][0])} ${t.jump ? 'goes from' : 'stays at'} ${BCC.eng(t.x, L.q[i][2]) + (t.jump ? ' to ' + BCC.eng(t.y, L.q[i][2]) : '')}.`).join(' ')); win();
      };
    },
  };

  /* ---------- 3. Match the ringing ---------- */
  /* x(0) = 1, x'(0) = d, x'' + 2a x' + w0² x = 0 */
  const resp = (a, w0, d) => { const q = a * a - w0 * w0; if (Math.abs(q) < 1e-6 * w0 * w0) return t => (1 + (d + a) * t) * Math.exp(-a * t); if (q < 0) { const w = Math.sqrt(-q); return t => Math.exp(-a * t) * (Math.cos(w * t) + ((d + a) / w) * Math.sin(w * t)); } const k = Math.sqrt(q), s1 = -a + k, s2 = -a - k, A = (d - s2) / (s1 - s2); return t => A * Math.exp(s1 * t) + (1 - A) * Math.exp(s2 * t); };
  const SER = 'C1 C 0,0 0,4 C ic=10 v="v" flip\nL1 L 0,0 5,0 L\nR1 R 5,0 5,4 R\nW 0,4 5,4', PAR = 'C1 C 0,0 0,4 C v="v" flip\nL1 L 4,0 4,4 L\nR1 R 8,0 8,4 R\nW 0,0 8,0\nW 0,4 8,4';
  G.ring = {
    name: 'Match the ringing', round: 2, skill: 'Reading α and ω₀ from a trace, and choosing the damping', session: 3,
    how: 'The dashed trace was recorded from this circuit. Find the part values that produce it. Read the period and the decay from the trace and calculate, then check.',
    levels: [
      { src: 'C1 C 0,0 0,4 C v="v" flip\nL1 L 5,0 5,4 L\nW 0,0 5,0\nW 0,4 5,4', kind: 'ser', text: 'A charged capacitor and a 10 mH coil with no resistance. Which capacitance gives this swing?', p: { L: 10, C: 1, R: 0 }, s: { C: [.1, 4, .05, 3] }, T: 2, note: 'One period lasts $2\\pi\\sqrt{LC} = 0.628$ ms, so $C = T^2/(4\\pi^2 L) = 1$ µF.' },
      { src: SER, kind: 'ser', text: 'Series RLC with a 10 mH coil. Find $R$ and $C$.', p: { L: 10, C: .5, R: 60 }, s: { R: [10, 400, 5, 200], C: [.1, 4, .05, 2] }, T: 2, note: '$\\alpha = R/2L = 3000$ per second sets how fast the peaks shrink, and $\\omega_0 = 1/\\sqrt{LC}$ sets how often they come.' },
      { src: SER, kind: 'ser', text: 'With 10 mH and 1 µF, find the resistance that brings the voltage down fastest without crossing zero.', p: { L: 10, C: 1, R: 200 }, s: { R: [20, 600, 5, 60] }, T: 1.2, tol: .03, note: 'Critical damping needs $\\alpha = \\omega_0$, so $R = 2\\sqrt{L/C} = 200$ Ω.' },
      { src: PAR, kind: 'par', text: 'Parallel RLC with a 4 mH coil. Find $R$ and $C$.', p: { L: 4, C: .4, R: 250 }, s: { R: [20, 1000, 10, 100], C: [.1, 4, .05, 2] }, T: 1.6, note: 'In parallel $\\alpha = 1/(2RC)$, so a larger resistance rings for longer.' },
      { src: 'V1 V 0,0 0,4 10 flip name=""\nS1 SW 0,0 3,0 state=open at=0 show="closes at 0" name=""\nR1 R 3,0 7,0 R\nL1 L 7,0 11,0 L\nC1 C 11,0 11,4 C v="v"\nW 0,4 11,4', kind: 'step', text: 'A 10 V step into a series RLC circuit with 1 µF. Find $R$ and $L$ from the overshoot.', p: { L: 25, C: 1, R: 90 }, s: { R: [10, 400, 5, 300], L: [1, 60, 1, 8] }, T: 4, note: 'The overshoot fixes $\\alpha/\\omega_d$, and the time of the peak is $\\pi/\\omega_d$. Together they give $R$ and $L$.' },
    ],
    par(k, v) { const L = v.L * 1e-3, c = v.C * 1e-6; return { a: k === 'par' ? 1 / (2 * v.R * c) : v.R / (2 * L), w: 1 / Math.sqrt(L * c) }; },
    curve(k, v) { const q = this.par(k, v), f = resp(q.a, q.w, k === 'par' ? -2 * q.a : 0); return t => (k === 'step' ? 10 - 10 * f(t) : 10 * f(t)); },
    play(el, lv, win) {
      const L = this.levels[lv], v = Object.assign({}, L.p), U = { R: 'Ω', L: 'mH', C: 'µF' }, N = { R: 'Resistance R', L: 'Inductance L', C: 'Capacitance C' };
      el.innerHTML = `<p class="goal">${BCC.inline(L.text)}</p><div class="gfig">${BCC.schem(L.src, { alt: 'The circuit under test', scale: 1.05, vals: {} })}</div><div class="gplot"></div><div class="three">${Object.keys(L.s).map(k => slider('k' + k, N[k], ...L.s[k], U[k])).join('')}</div><p class="cnt gread"></p><div class="row"><button class="btn" type="button" id="rc">Check my values</button></div><p class="gmsg" role="status" aria-live="polite"></p>`;
      const draw = () => {
        Object.keys(L.s).forEach(k => (v[k] = showVal(el, 'k' + k)));
        const q = this.par(L.kind, v), y = L.kind === 'step' ? [0, 18] : [-10, 10.5]; el.querySelector('.gread').innerHTML = BCC.inline(`Your circuit: $\\alpha = ${sig(q.a)}$ s⁻¹, $\\omega_0 = ${sig(q.w)}$ rad/s, ${q.a === 0 ? 'undamped' : Math.abs(q.a / q.w - 1) < .01 ? 'critically damped' : q.a > q.w ? 'overdamped' : 'underdamped'}.`);
        const T0 = this.curve(L.kind, L.p), Y = this.curve(L.kind, v);
        el.querySelector('.gplot').innerHTML = BCC.plot({ x: [0, L.T], y, xl: 't (ms)', yl: 'v (V)', legend: 1, height: 280, alt: 'Recorded trace and the trace of your circuit', series: [{ name: 'recorded', f: t => T0(t * 1e-3), dash: 1, c: 2 }, { name: 'your circuit', f: t => Y(t * 1e-3), c: 1 }] });
      };
      el.querySelectorAll('input').forEach(i => i.addEventListener('input', draw)); draw();
      el.querySelector('#rc').onclick = () => {
        const m = el.querySelector('.gmsg'), a = this.par(L.kind, v), b = this.par(L.kind, L.p), ea = b.a ? a.a / b.a - 1 : 0, ew = a.w / b.w - 1, ta = L.tol || .08, tw = .035;
        if (Math.abs(ea) <= ta + 1e-9 && Math.abs(ew) <= tw) { say(m, 'yes', '<b>That is the circuit.</b> ' + BCC.inline(L.note)); return win(); }
        say(m, 'no', [Math.abs(ew) > tw ? (ew > 0 ? 'Your circuit swings too fast. $\\omega_0$ has to come down.' : 'Your circuit swings too slowly. $\\omega_0$ has to go up.') : 'The timing is right.', Math.abs(ea) > ta ? (ea > 0 ? 'It dies out too fast: $\\alpha$ is too large.' : 'It dies out too slowly: $\\alpha$ is too small.') : 'The decay is right.'].map(BCC.inline).join(' '));
      };
    },
  };

  /* ---------- 4. Build the phasor ---------- */
  const norm = a => { a = ((a + 180) % 360 + 360) % 360 - 180; return a === -180 ? 180 : a; };
  const ang = a => (a < 0 ? '-' : '+') + Math.abs(a) + '^\\circ', AA = [-150, -135, -120, -90, -60, -45, -30, 30, 45, 60, 90, 120, 135, 150];
  G.phasor = {
    name: 'Build the phasor', round: 2, skill: 'From waves to arrows and back', session: 5,
    how: 'Set the length and the angle of the arrow so that it stands for the wave in the question. Cosine is the reference and the length is the peak value. Four right finishes a level.',
    levels: [
      { t: 'Read a cosine', tol: 5, f: () => { const m = 2 + rnd(9), a = pick(AA); return { q: `$v(t) = ${m}\\cos(\\omega t ${ang(a)})$ V`, m, a, u: 'V', why: 'Copy the peak and the angle.' }; } },
      { t: 'Sines and minus signs', tol: 5, f: () => { const m = 2 + rnd(9), a = pick([-60, -45, -30, 0, 30, 45, 60]), s = rnd(3); return s === 0 ? { q: `$v(t) = ${m}\\sin(\\omega t ${a ? ang(a) : ''})$ V`, m, a: a - 90, u: 'V', why: 'A sine is a cosine 90° behind: $\\sin x = \\cos(x-90^\\circ)$.' } : s === 1 ? { q: `$v(t) = -${m}\\cos(\\omega t ${a ? ang(a) : ''})$ V`, m, a: a + 180, u: 'V', why: 'A minus sign turns the arrow by 180°.' } : { q: `$v(t) = -${m}\\sin(\\omega t ${a ? ang(a) : ''})$ V`, m, a: a + 90, u: 'V', why: '$-\\sin x = \\cos(x+90^\\circ)$.' }; } },
      { t: 'Read it from a graph', tol: 8, f: () => { const m = 2 + rnd(9), a = pick([-135, -90, -60, -45, 45, 60, 90, 135]); return { q: 'The graph shows $v(t)$. One period is 12 ms.', m, a, u: 'V', plot: { x: [-6, 12], y: [-11, 11], xl: 't (ms)', yl: 'v (V)', height: 240, alt: `A cosine wave with period 12 ms and peak ${m} V. The peak nearest to t = 0 is at ${sig((-a / 360) * 12)} ms.`, series: [{ f: t => m * Math.cos((2 * Math.PI * t) / 12 + (a * Math.PI) / 180) }] }, why: 'Find the peak nearest to $t=0$. If it comes early (at negative time) the angle is positive. Every millisecond is $360/12 = 30^\\circ$.' }; } },
      { t: 'Through R, L or C', tol: 5, f: () => { const k = pick(['R', 'L', 'C']), x = pick([2, 4, 5, 10]), m = 1 + rnd(9), a = pick([-60, -45, -30, 0, 30, 45, 60]), z = k === 'R' ? `${x}` : k === 'L' ? `j${x}` : `-j${x}`, V = m * x, d = { R: 0, L: -90, C: 90 }[k]; return { q: `The voltage across ${{ R: 'a resistor', L: 'an inductor', C: 'a capacitor' }[k]} is $${V}\\angle ${a}^\\circ$ V and its impedance is $${z}$ Ω. Build the current.`, m, a: a + d, u: 'A', why: { R: 'A resistor keeps the angle: divide the lengths.', L: 'Dividing by $j$ turns the arrow back by 90°. The current lags.', C: 'Dividing by $-j$ turns the arrow forward by 90°. The current leads.' }[k] }; } },
      { t: 'Add two waves', tol: 5, f: () => { const p = pick([[3, 4], [4, 3], [6, 8], [8, 6]]), a = pick([-90, -60, -30, 0, 30, 60, 90]), s = pick([1, -1]), z = C.add(C.polar(p[0], a), C.polar(p[1], a + 90 * s)); return { q: `Build the sum of $${p[0]}\\angle ${a}^\\circ$ V and $${p[1]}\\angle ${norm(a + 90 * s)}^\\circ$ V.`, m: C.abs(z), a: C.deg(z), u: 'V', parts: [[p[0], a], [p[1], a + 90 * s]], why: 'The two arrows are at right angles, so the length comes from Pythagoras and the angle from the arctangent of the two lengths.' }; } },
    ],
    ok(q, m, a, tol) { return Math.abs(m - q.m) <= .26 && Math.abs(norm(a - q.a)) <= tol; },
    play(el, lv, win) {
      const L = this.levels[lv]; let n = 0, q;
      el.innerHTML = `<p class="gcount" aria-live="polite"></p><p class="goal gask"></p><div class="gplot"></div><div class="gph"></div><div class="three">${slider('pm', 'Length', 0, 11, .5, 5, 'V')}${slider('pa', 'Angle', -180, 180, 1, 0, '°')}</div><div class="row"><button class="btn" type="button" id="pk">Check the arrow</button><button class="btn" type="button" id="pn" hidden>Next one</button></div><p class="gmsg" role="status" aria-live="polite"></p>`;
      const g = s => el.querySelector(s); let shown = false, tries = 0;
      const draw = () => { const m = showVal(el, 'pm'), a = showVal(el, 'pa'), it = []; if (q.parts) { it.push({ m: q.parts[0][0], a: q.parts[0][1], c: 5, dash: 1 }, { m: q.parts[1][0], a: q.parts[1][1], from: 0, c: 5, dash: 1 }); } if (shown) it.push({ m: q.m, a: q.a, c: 3, name: 'answer' }); if (m) it.push({ m, a, c: 1, name: shown ? '' : 'yours' }); g('.gph').innerHTML = BCC.phasor({ items: it, max: 11 }); };
      const count = () => (g('.gcount').textContent = `${L.t}: ${n} of 4 right`);
      const next = () => { q = L.f(); q.a = norm(q.a); shown = false; tries = 0; count(); g('.gask').innerHTML = BCC.inline(q.q); g('.gplot').innerHTML = q.plot ? BCC.plot(q.plot) : ''; g('#pm').dataset.u = q.u; g('#pm').value = 5; g('#pa').value = 0; g('#pk').hidden = false; g('#pn').hidden = true; say(g('.gmsg'), '', ''); draw(); };
      el.querySelectorAll('input').forEach(i => i.addEventListener('input', draw));
      g('#pk').onclick = () => {
        const m = +g('#pm').value, a = +g('#pa').value, ok = this.ok(q, m, a, L.tol), M = g('.gmsg'), end = () => { shown = true; draw(); g('#pk').hidden = true; g('#pn').hidden = false; g('#pn').focus(); };
        if (ok) { n++; count(); say(M, 'yes', (n === 4 ? '<b>Level finished.</b> ' : '<b>Right.</b> ') + BCC.inline(q.why)); if (n === 4) win(); return end(); }
        const lm = Math.abs(m - q.m) <= .26, la = Math.abs(norm(a - q.a)) <= L.tol;
        if (++tries < 2) return say(M, 'no', lm ? 'The length is right, the angle is not.' : la ? 'The angle is right, the length is not.' : 'Neither the length nor the angle is right yet.');
        say(M, 'no', `It is ${sig(q.m)} ${q.u} at ${sig(q.a)}°. ` + BCC.inline(q.why)); end();
      };
      g('#pn').onclick = () => { next(); g('#pm').focus(); }; next();
    },
  };

  /* ---------- 5. Solve it, Round 2 ---------- */
  const R0 = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20], pl = (a, b) => (a * b) / (a + b);
  G.solve2 = Object.assign({}, G.solve, {
    name: 'Solve it, Round 2', round: 2, skill: 'One short calculation for every idea of the round', session: 5,
    how: 'A new random circuit every time. Get four right to finish a level. After each one you see how the calculation goes.',
    levels: [
      { t: 'RL time constant', f: () => { const a = pick(R0), b = pick(R0), L = pick([5, 10, 12, 20, 24, 30, 60]); return { src: `V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nR1 R 4,0 8,0 ${a}\nR2 R 8,0 8,4 ${b}\nL1 L 12,0 12,4 ${L}m\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4`, q: 'What is the time constant after the switch closes?', u: 'ms', g: () => L / pl(a, b), sol: x => r`R = ${a}\parallel ${b} = ${sig(pl(a, b))}\ \Omega,\qquad \tau = \frac{L}{R} = ${sig(x, 4)}\ \text{ms}` }; } },
      { t: 'Energy in a coil', f: () => { const V = pick([6, 10, 12, 20, 24]), a = pick(R0), b = pick(R0), c = pick(R0), L = pick([2, 5, 10, 20, 50]); const i = (V / (a + pl(b, c))) * b / (b + c); return { src: `V1 V 0,0 0,4 ${V} flip name=""\nR1 R 0,0 5,0 ${a}\nR2 R 5,0 5,4 ${b}\nR3 R 5,0 10,0 ${c}\nL1 L 10,0 10,4 ${L}m i="i_L"\nW 0,4 10,4\nGND 5,4`, q: 'The circuit has been connected for a long time. How much energy is stored in the coil?', u: 'mJ', g: s => { const j = s.dc().i('L1'); return isNice(10)(j) ? .5 * L * j * j : NaN; }, nice: isNice(100), sol: x => r`i_L = ${sig(i)}\ \text{A},\qquad w = \tfrac12 L i_L^2 = ${sig(x, 4)}\ \text{mJ}` }; } },
      { t: 'Just after the switch', f: () => { const V = pick([6, 9, 12, 15, 18, 20, 24, 30]), a = pick(R0), b = pick(R0); return { src: `V1 V 0,0 0,4 ${V} flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="closes at 0" name=""\nR1 R 4,0 8,0 ${a}\nR2 R 8,0 8,4 ${b}\nL1 L 12,0 12,4 10m v="v_L"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4`, q: 'What is $v_L$ just after the switch closes?', u: 'V', g: () => (V * b) / (a + b), sol: x => r`i_L(0^+) = 0,\ \text{so the coil is a gap:}\qquad v_L(0^+) = ${V}\cdot\frac{${b}}{${a}+${b}} = ${sig(x, 4)}\ \text{V}` }; } },
      { t: 'Critical damping', f: () => { const p = pick([[4, 10], [9, 10], [16, 10], [25, 10], [2.5, 1], [10, 1], [10, 4], [8, 5], [5, 2], [40, 1]]), rs = pick([5, 10, 20]); return { src: `V1 V 0,0 0,4 10 flip name=""\nR1 R 0,0 4,0 ${rs}\nR2 R 4,0 8,0 ${1} show="?"\nL1 L 8,0 12,0 ${p[0]}m\nC1 C 12,0 12,4 ${p[1]}u\nW 0,4 12,4`, q: 'Which value of $R_2$ makes this circuit critically damped?', u: 'Ω', g: () => 2 * Math.sqrt((p[0] * 1e-3) / (p[1] * 1e-6)) - rs, nice: x => x > 0 && isNice(10)(x), sol: x => r`R_1+R_2 = 2\sqrt{L/C} = ${sig(x + rs, 4)}\ \Omega,\qquad R_2 = ${sig(x, 4)}\ \Omega` }; } },
      { t: 'Size of an impedance', f: () => { const p = pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [9, 12], [8, 15]]), x = pick([2, 3, 5, 7]), s = pick([1, -1]), xl = s > 0 ? p[1] + x : x, xc = s > 0 ? x : p[1] + x; return { src: `P 0,0 a l\nP 0,4 b l\nZ_1 Z 0,0 4,0 ${p[0]}\nZ_2 Z 4,0 8,0 ${xl}j\nZ_3 Z 8,0 8,4 -${xc}j\nW 0,4 8,4`, q: 'What is $|Z_{ab}|$?', u: 'Ω', g: s => C.abs(s.z(1, 'a', 'b')), sol: z => r`Z = ${p[0]} + j(${xl}-${xc}) = ${p[0]} ${xl > xc ? '+' : '-'} j${Math.abs(xl - xc)},\qquad |Z| = \sqrt{${p[0]}^2+${Math.abs(xl - xc)}^2} = ${sig(z, 4)}\ \Omega` }; } },
      { t: 'Average power', f: () => { const p = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]), I = pick([1, 2, 3, 4]), V = I * p[2]; return { src: `V_s VAC 0,0 0,4 ${V} flip\nZ_1 Z 0,0 5,0 ${p[0]}\nZ_2 Z 5,0 5,4 ${pick(['', '-'])}${p[1]}j\nW 0,4 5,4`, q: 'The source phasor is a peak value. What is the average power it delivers?', u: 'W', g: s => s.ac(1).s('Z_1')[0], sol: x => r`I_m = \frac{${V}}{${p[2]}} = ${I}\ \text{A},\qquad P = \tfrac12 I_m^2 R = ${sig(x, 4)}\ \text{W}` }; } },
      { t: 'Resonance', f: () => { const p = pick([[1, 1], [10, 1], [1, .1], [4, 1], [2.5, .4], [10, .25], [25, .4], [2, .05], [5, .8]]); return { src: `V_s VAC 0,0 0,4 V_s flip\nR1 R 0,0 4,0 ${pick([5, 10, 20])}\nL1 L 4,0 8,0 ${p[0]}m\nC1 C 8,0 8,4 ${p[1]}u\nW 0,4 8,4`, q: 'What is the resonant frequency $\\omega_0$?', u: 'krad/s', g: () => 1e-3 / Math.sqrt(p[0] * 1e-3 * p[1] * 1e-6), nice: x => x > 0, sol: x => r`\omega_0 = \frac{1}{\sqrt{LC}} = ${sig(x, 4)}\ \text{krad/s}` }; } },
      { t: 'Cutoff with a load', f: () => { const a = pick(R0), b = pick(R0), c = pick([1, 2, 5, 10, 20, 50]); return { src: `V_s VAC 0,0 0,4 V_s flip\nR1 R 0,0 5,0 ${a}k\nC1 C 5,0 5,4 ${c}n\nR2 R 9,0 9,4 ${b}k v="v_{out}"\nW 5,0 9,0\nW 0,4 9,4`, q: 'What is the cutoff frequency $\\omega_c$ of this loaded low-pass filter?', u: 'krad/s', g: () => 1e3 / (pl(a, b) * c), sol: x => r`R = ${a}\parallel ${b} = ${sig(pl(a, b))}\ \text{k}\Omega,\qquad \omega_c = \frac{1}{RC} = ${sig(x, 4)}\ \text{krad/s}` }; } },
    ],
  });

  /* ---------- 6. Tune it ---------- */
  const q = x => { const e = [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'u'], [1e-9, 'n'], [1e-12, 'p']].find(z => x >= z[0] * .9999); return +(x / e[0]).toPrecision(4) + e[1]; };
  const f0 = v => 1 / (2 * Math.PI * Math.sqrt(v.L * v.C));
  G.tune = {
    name: 'Tune it', round: 2, skill: 'Choosing parts for a cutoff, a resonance and a Q', session: 6,
    how: 'Choose parts from the box so that the measured response meets the target. You have five measurements, so work out the products and ratios that you need first.',
    levels: [
      { goal: 'Low-pass filter with a cutoff of 1.59 kHz, within 5 %.', box: { R: [1e3, 2.2e3, 4.7e3, 1e4], C: [1e-9, 4.7e-9, 1e-8, 4.7e-8, 1e-7] }, src: v => `V_s VAC 0,0 0,4 1 flip show="V_in"\nR1 R 0,0 5,0 ${q(v.R)}\nC1 C 5,0 5,4 ${q(v.C)}\nW 0,4 5,4\nGND 0,4\nP 5,0 out r`, m: [['cutoff', v => 1 / (2 * Math.PI * v.R * v.C), 1591.5, 'Hz', .05]], tip: 'You need $RC = 1/(2\\pi f_c) = 0.1$ ms.' },
      { goal: 'High-pass filter with a cutoff of 15.9 kHz, within 5 %.', box: { R: [100, 220, 470, 1e3], L: [1e-3, 2.2e-3, 4.7e-3, 1e-2] }, src: v => `V_s VAC 0,0 0,4 1 flip show="V_in"\nR1 R 0,0 5,0 ${q(v.R)}\nL1 L 5,0 5,4 ${q(v.L)}\nW 0,4 5,4\nGND 0,4\nP 5,0 out r`, m: [['cutoff', v => v.R / (2 * Math.PI * v.L), 15915, 'Hz', .05]], tip: 'You need $R/L = 2\\pi f_c = 10^5$ per second.' },
      { goal: 'Tune the circuit to 5.03 kHz, within 3 %.', box: { L: [1e-4, 1e-3, 4.7e-3, 1e-2], C: [1e-8, 4.7e-8, 1e-7, 4.7e-7, 1e-6] }, R: 33, m: [['resonance', f0, 5033, 'Hz', .03]], tip: 'You need $LC = 1/(2\\pi f_0)^2 = 10^{-9}$ s².' },
      { goal: 'Tune to 5.03 kHz with a quality factor of 10. Both within 6 %.', box: { R: [10, 22, 33, 100], L: [1e-3, 4.7e-3, 1e-2], C: [1e-8, 4.7e-8, 1e-7, 1e-6] }, m: [['resonance', f0, 5033, 'Hz', .06], ['Q', v => Math.sqrt(v.L / v.C) / v.R, 10, '', .06]], tip: 'Fix $LC$ first, then use $Q = \\frac{1}{R}\\sqrt{L/C}$.' },
      { goal: 'Band-pass at 15.9 kHz that is 1.59 kHz wide. Both within 5 %.', box: { R: [4.7, 10, 47, 100, 470], L: [1e-4, 1e-3, 4.7e-3, 1e-2], C: [1e-9, 1e-8, 1e-7, 1e-6] }, m: [['resonance', f0, 15915, 'Hz', .05], ['width', v => v.R / (2 * Math.PI * v.L), 1591.5, 'Hz', .05]], tip: 'The width depends only on $R/L = 2\\pi\\cdot 1590 = 10^4$ per second.' },
    ],
    src(L, v) { return L.src ? L.src(v) : `V_s VAC 0,0 0,4 1 flip show="V_in"\nL1 L 0,0 4,0 ${q(v.L)}\nC1 C 4,0 8,0 ${q(v.C)}\nR1 R 8,0 8,4 ${q(v.R)}\nW 0,4 8,4\nGND 0,4\nP 8,0 out r`; },
    ok(L, v) { return L.m.map(m => Math.abs(m[1](v) / m[2] - 1) <= m[4]); },
    play(el, lv, win) {
      const L = this.levels[lv], U = { R: 'Ω', L: 'H', C: 'F' }, ks = Object.keys(L.box), v = { R: L.R }; let left = 5; ks.forEach(k => (v[k] = L.box[k][0]));
      el.innerHTML = `<p class="goal">${BCC.inline(L.goal)}</p><div class="gfig"></div><div class="row accuse">${ks.map(k => `<label>${k} <select data-k="${k}">${L.box[k].map(x => `<option value="${x}">${BCC.eng(x, U[k])}</option>`).join('')}</select></label>`).join('')}<button class="btn" type="button" id="tm">Measure the response</button><span class="cnt"></span></div><div class="gplot"></div><p class="gmsg" role="status" aria-live="polite"></p><ol class="log"></ol>`;
      const $ = s => el.querySelector(s), msg = $('.gmsg'), fig = () => { $('.gfig').innerHTML = BCC.schem(this.src(L, v), { alt: 'Your filter', scale: 1.05 }); $('.cnt').textContent = `${left} ${left === 1 ? 'measurement' : 'measurements'} left`; };
      el.querySelectorAll('select').forEach(s => s.addEventListener('change', () => { v[s.dataset.k] = +s.value; fig(); $('.gplot').innerHTML = ''; }));
      $('#tm').onclick = () => {
        if (left <= 0) return; left--; const s = BCC.sim(this.src(L, v)), ft = L.m[0][2], a = Math.pow(10, Math.floor(Math.log10(ft)) - 1), pts = []; for (let i = 0; i <= 400; i++) { const f = a * Math.pow(10, i / 100); pts.push([f, C.abs(s.ac(2 * Math.PI * f).v('out'))]); }
        $('.gplot').innerHTML = BCC.plot({ x: [a, a * 1e4], y: [0, 1.1], logx: true, xl: 'f (Hz)', yl: '|Vout / Vin|', height: 280, alt: 'Measured gain against frequency', series: [{ pts }], h: [{ y: .7071, label: '0.707' }], v: [{ x: ft, label: 'target' }] }); fig();
        const vals = L.m.map(m => m[1](v)), ok = this.ok(L, v), t = L.m.map((m, i) => `${m[0]} ${m[3] ? BCC.eng(vals[i], m[3]) : sig(vals[i])}`).join(', ');
        $('.log').insertAdjacentHTML('beforeend', `<li>${ks.map(k => BCC.eng(v[k], U[k])).join(', ')}: ${t}</li>`);
        if (ok.every(Boolean)) { say(msg, 'yes', '<b>On target.</b> ' + BCC.inline(L.tip)); $('#tm').disabled = true; left = 0; return win(); }
        if (!left) { say(msg, 'no', 'Out of measurements. ' + BCC.inline(L.tip) + ' <button class="btn small" type="button" id="ta">Start again</button>'); $('#ta').onclick = () => this.play(el, lv, win); return; }
        say(msg, 'no', L.m.map((m, i) => (ok[i] ? `The ${m[0]} is right.` : `The ${m[0]} is too ${vals[i] > m[2] ? 'high' : 'low'}.`)).join(' '));
      };
      fig();
    },
  };
  Object.keys(G).forEach(k => (G[k].round = G[k].round || 1));
})(typeof window !== 'undefined' ? window : globalThis);
