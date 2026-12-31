/* Circuit solver: modified nodal analysis. DC, AC, transient.
   Works on a netlist: [{name,t,n:[nodes],val,...opts}]. Node '0' is ground. */
(function (root) {
  const BCC = (root.BCC = root.BCC || {});
  const SUF = { T: 1e12, G: 1e9, M: 1e6, k: 1e3, K: 1e3, m: 1e-3, u: 1e-6, 'µ': 1e-6, 'μ': 1e-6, n: 1e-9, p: 1e-12, f: 1e-15 };
  /* '4.7k' -> 4700, '2,5 mA' -> 0.0025. Returns NaN if it is not a number. */
  BCC.num = function (s) {
    if (typeof s === 'number') return s;
    if (s == null) return NaN;
    s = String(s).trim().replace('−', '-').replace(',', '.');
    const m = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*([a-zA-Zµμ]*)/);
    if (!m) { const f = s.match(/^([+-]?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); return f ? f[1] / f[2] : NaN; }
    const frac = s.match(/^([+-]?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
    if (frac) return frac[1] / frac[2];
    const u = m[2];
    let k = 1;
    if (u && SUF[u[0]] !== undefined && !(u === 'm') || u === 'm') k = SUF[u[0]];
    return parseFloat(m[1]) * k;
  };
  /* 0.0047 -> '4.7 m' + unit */
  BCC.eng = function (x, unit = '', dig = 3) {
    if (unit === '%') { const v = String(+x.toPrecision(dig)).replace('-', '−'); return typeof L !== 'undefined' && L === 'tr' ? '%' + v : v + ' %'; }
    if (!isFinite(x)) return x > 0 ? '∞ ' + unit : x < 0 ? '−∞ ' + unit : '–';
    const a = Math.abs(x);
    if (a < 1e-15) return '0' + (unit ? ' ' + unit : '');
    const P = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']];
    if (!unit) return String(+x.toPrecision(dig)).replace('-', '−');
    let p = P.find(q => a >= q[0] * 0.99995) || P[P.length - 1];
    return String(+(x / p[0]).toPrecision(dig)).replace('-', '−') + ' ' + p[1] + unit;
  };

  /* ---- complex helpers: numbers are [re,im] ---- */
  const C = (BCC.C = {
    of: (r, i = 0) => [r, i],
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    div: (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
    abs: a => Math.hypot(a[0], a[1]),
    deg: a => (Math.atan2(a[1], a[0]) * 180) / Math.PI,
    polar: (m, d) => [m * Math.cos((d * Math.PI) / 180), m * Math.sin((d * Math.PI) / 180)],
    inv: a => C.div([1, 0], a),
    par: (a, b) => C.div(C.mul(a, b), C.add(a, b)),
  });

  function solveR(A, b) {
    const n = b.length;
    for (let c = 0; c < n; c++) {
      let p = c, m = Math.abs(A[c][c]);
      for (let r = c + 1; r < n; r++) { const q = Math.abs(A[r][c]); if (q > m) { m = q; p = r; } }
      if (m < 1e-18) return null;
      if (p !== c) { [A[p], A[c]] = [A[c], A[p]]; [b[p], b[c]] = [b[c], b[p]]; }
      const Ac = A[c], d = Ac[c];
      for (let r = c + 1; r < n; r++) {
        const f = A[r][c] / d;
        if (f === 0) continue;
        const Ar = A[r];
        for (let k = c; k < n; k++) Ar[k] -= f * Ac[k];
        b[r] -= f * b[c];
      }
    }
    for (let r = n - 1; r >= 0; r--) { let s = b[r]; for (let k = r + 1; k < n; k++) s -= A[r][k] * b[k]; b[r] = s / A[r][r]; }
    return b;
  }
  function solveC(Ar, Ai, br, bi) {
    /* real 2n x 2n embedding keeps the code short; circuits here are small */
    const n = br.length, A = [], b = [];
    for (let r = 0; r < n; r++) { A.push([...Ar[r], ...Ai[r].map(x => -x)]); b.push(br[r]); }
    for (let r = 0; r < n; r++) { A.push([...Ai[r], ...Ar[r]]); b.push(bi[r]); }
    const x = solveR(A, b);
    return x && br.map((_, i) => [x[i], x[i + n]]);
  }

  const VTH = 0.025; /* thermal voltage used everywhere on this site: 25 mV */
  const GMIN = 1e-12;
  const BR = new Set(['V', 'E', 'H', 'L', 'OA', 'D', 'DZ', 'AM', 'SW', 'XF', 'NPN', 'PNP', 'CP']);

  function Sim(net) {
    const els = net.map(e => Object.assign({}, e));
    const names = {};
    const idx = { 0: -1 };
    let N = 0;
    els.forEach(e => { names[e.name] = e; e.n.forEach(k => { if (idx[k] === undefined) idx[k] = N++; }); (e.ctrl || []).forEach(k => { if (idx[k] === undefined) idx[k] = N++; }); });
    let M = N;
    els.forEach(e => {
      if (BR.has(e.t)) {
        e.b = M;
        M += e.t === 'XF' && !e.ideal ? 2 : e.t === 'NPN' || e.t === 'PNP' ? 2 : 1;
      }
    });
    /* a circuit with no ground still solves: its first node is tied to 0 V */
    const hasG = els.some(e => e.n.includes('0'));
    const I = k => idx[k];
    const srcVal = (e, t) => {
      if (e.kill) return 0;
      if (typeof e.val === 'function') return e.val(t === undefined ? 0 : t);
      return e.val || 0;
    };
    const swOn = (e, t) => {
      let on = !!e.on;
      if (e.at !== undefined && t !== undefined) { const L = Array.isArray(e.at) ? e.at : [e.at]; L.forEach(a => { if (t >= a) on = !on; }); }
      return on;
    };

    /* one real solve of the linearised circuit
       mode: {t, h, hist, method} for transient, {} for DC */
    function assemble(st, x, o) {
      const A = Array.from({ length: M }, () => new Float64Array(M)), b = new Array(M).fill(0);
      const a = (r, c, v) => { if (r >= 0 && c >= 0) A[r][c] += v; };
      const rhs = (r, v) => { if (r >= 0) b[r] += v; };
      const G = (p, q, g) => { a(p, p, g); a(q, q, g); a(p, q, -g); a(q, p, -g); };
      const branch = (p, q, k) => { a(p, k, 1); a(q, k, -1); a(k, p, 1); a(k, q, -1); };
      const X = k => (k < 0 ? 0 : x[k]);
      for (let i = 0; i < N; i++) A[i][i] += GMIN;
      if (!hasG && N) A[0][0] += 1;
      for (const e of els) {
        const p = I(e.n[0]), q = I(e.n[1]), k = e.b;
        switch (e.t) {
          case 'R': G(p, q, 1 / Math.max(e.val, 1e-9)); break;
          case 'Z': G(p, q, 1 / Math.max(e.zr, 1e-3)); break; /* an impedance box only has a meaning in .ac() */
          case 'C':
            if (o.h) {
              const c = e.val, H = o.hist[e.name], tr = o.tr;
              const g = (tr ? 2 : 1) * c / o.h, ieq = g * H.v + (tr ? H.i : 0);
              G(p, q, g); rhs(p, ieq); rhs(q, -ieq);
            } else if (o.ic) { G(p, q, 1e9); const v = e.ic || 0; rhs(p, 1e9 * v); rhs(q, -1e9 * v); }
            break;
          case 'L':
            if (o.ic) { a(p, k, 1); a(q, k, -1); a(k, k, 1); rhs(k, e.ic || 0); break; }
            branch(p, q, k);
            if (!o.h) a(k, k, -1e-9);
            if (o.h) { const H = o.hist[e.name], r = (o.tr ? 2 : 1) * e.val / o.h; a(k, k, -r); rhs(k, -r * H.i - (o.tr ? H.v : 0)); }
            break;
          case 'XF': {
            const s1 = I(e.n[2]), s2 = I(e.n[3]);
            if (e.ideal) { /* v2 = n v1 ; i1 = -n i2 ; unknown i2 (into secondary dot) */
              a(s1, k, 1); a(s2, k, -1); a(p, k, -e.ratio); a(q, k, e.ratio);
              a(k, s1, 1); a(k, s2, -1); a(k, p, -e.ratio); a(k, q, e.ratio);
            } else {
              const k2 = k + 1;
              a(p, k, 1); a(q, k, -1); a(k, p, 1); a(k, q, -1);
              a(s1, k2, 1); a(s2, k2, -1); a(k2, s1, 1); a(k2, s2, -1);
              if (!o.h && !o.ic) { a(k, k, -1e-9); a(k2, k2, -1e-9); }
              if (o.ic) { A[k].fill(0); A[k2].fill(0); a(k, k, 1); a(k2, k2, 1); }
              if (o.h) {
                const H = o.hist[e.name], f = (o.tr ? 2 : 1) / o.h, T = o.tr ? 1 : 0;
                a(k, k, -f * e.L1); a(k, k2, -f * e.M); rhs(k, -f * (e.L1 * H.i + e.M * H.i2) - T * H.v);
                a(k2, k2, -f * e.L2); a(k2, k, -f * e.M); rhs(k2, -f * (e.L2 * H.i2 + e.M * H.i) - T * H.v2);
              }
            }
            break;
          }
          case 'V': branch(p, q, k); rhs(k, srcVal(e, o.t)); break;
          case 'AM': branch(p, q, k); break;
          case 'I': { const v = srcVal(e, o.t); rhs(p, -v); rhs(q, v); break; }
          case 'SW': a(p, k, 1); a(q, k, -1); if (swOn(e, o.t)) { a(k, p, 1); a(k, q, -1); } else a(k, k, 1); break;
          case 'E': { const c = e.ctrl.map(I); branch(p, q, k); a(k, c[0], -e.val); a(k, c[1], e.val); break; }
          case 'G': { const c = e.ctrl.map(I); a(p, c[0], e.val); a(p, c[1], -e.val); a(q, c[0], -e.val); a(q, c[1], e.val); break; }
          case 'H': case 'F': {
            const s = names[e.sense]; if (!s) throw new Error(e.name + ': no element ' + e.sense);
            const add = (r, g) => { /* r gets g * i(sense) */
              if (s.b !== undefined) a(r, s.b, g);
              else if (s.t === 'R') { a(r, I(s.n[0]), g / s.val); a(r, I(s.n[1]), -g / s.val); }
              else if (s.t === 'I') rhs(r, -g * srcVal(s, o.t));
              else throw new Error('cannot sense current of ' + s.name);
            };
            if (e.t === 'H') { branch(p, q, k); add(k, -e.val); } else { add(p, e.val); add(q, -e.val); }
            break;
          }
          case 'OA': { /* n: [out, plus, minus] */
            const pl = I(e.n[1]), mi = I(e.n[2]);
            a(p, k, 1);
            const s = st[e.name];
            if (s === 1 || s === -1) { a(k, p, 1); rhs(k, s > 0 ? e.vmax : e.vmin); }
            else if (e.A) { a(k, p, 1 / e.A); a(k, pl, -1); a(k, mi, 1); }
            else { a(k, pl, 1); a(k, mi, -1); }
            break;
          }
          case 'D': case 'DZ': {
            a(p, k, 1); a(q, k, -1);
            if (e.model === 'exp') {
              const nv = (e.nn || 1) * VTH, vd = st[e.name] === undefined ? 0.6 : st[e.name];
              const ex = Math.exp(Math.min(vd / nv, 80)), g = (e.Is * ex) / nv, i0 = e.Is * (ex - 1) - g * vd;
              a(k, k, 1); a(k, p, -g); a(k, q, g); rhs(k, i0);
            } else {
              const s = st[e.name] || 0;
              if (s === 1) { a(k, p, 1); a(k, q, -1); a(k, k, -(e.rd || 0)); rhs(k, e.vf || 0); }
              else if (s === -1) { a(k, p, 1); a(k, q, -1); a(k, k, -(e.rz || 0)); rhs(k, -e.vz); }
              else a(k, k, 1);
            }
            break;
          }
          case 'NMOS': case 'PMOS': { /* n: [d,g,s]; K = k'W/L, i = K/2 (vov)^2 */
            const sg = e.t === 'NMOS' ? 1 : -1, d = I(e.n[0]), g = I(e.n[1]), s = I(e.n[2]);
            const m = mos(e, sg * (X(g) - X(s)), sg * (X(d) - X(s)));
            const i0 = sg * (m.i - m.gm * m.vgs - m.gds * m.vds);
            a(d, g, m.gm); a(d, d, m.gds); a(d, s, -m.gm - m.gds);
            a(s, g, -m.gm); a(s, d, -m.gds); a(s, s, m.gm + m.gds);
            rhs(d, -i0); rhs(s, i0);
            break;
          }
          case 'NPN': case 'PNP': { /* n: [c,b,e] unknowns ic, ib (into c and b for NPN) */
            const sg = e.t === 'NPN' ? 1 : -1, c = I(e.n[0]), bb = I(e.n[1]), em = I(e.n[2]), kc = k, kb = k + 1;
            a(c, kc, sg); a(bb, kb, sg); a(em, kc, -sg); a(em, kb, -sg);
            const s = st[e.name] || 0, be = e.vbe === undefined ? 0.7 : e.vbe;
            if (s === 0) { a(kc, kc, 1); a(kb, kb, 1); }
            else {
              a(kb, bb, sg); a(kb, em, -sg); rhs(kb, be);
              if (s === 1) {
                a(kc, kc, 1); a(kc, kb, -(e.val || 100));
                if (e.VA) { const bi = (e.val || 100) * Math.max(X(kb), 0) / e.VA; a(kc, c, -sg * bi); a(kc, em, sg * bi); }
              } else { a(kc, c, sg); a(kc, em, -sg); rhs(kc, e.vcesat === undefined ? 0.2 : e.vcesat); }
            }
            break;
          }
        }
      }
      return [A, b];
    }
    function mos(e, vgs, vds) {
      const K = e.val, vt = Math.abs(e.vt === undefined ? 1 : e.vt), l = e.lambda || 0, vo = vgs - vt;
      let i, gm, gds, reg, flip = false;
      if (vds < 0) { flip = true; }
      const vd = Math.max(vds, 0);
      if (vo <= 0) { i = 0; gm = 0; gds = 1e-9; reg = 'cutoff'; if (o_softstart) { gm = K * 0.05; } i = gds * vd; }
      else if (vd < vo) { i = K * (vo * vd - (vd * vd) / 2); gm = K * vd; gds = Math.max(K * (vo - vd), 1e-9); reg = 'triode'; }
      else { i = (K / 2) * vo * vo * (1 + l * vd); gm = K * vo * (1 + l * vd); gds = Math.max((K / 2) * vo * vo * l, 1e-12); reg = 'saturation'; }
      return { i, gm, gds, vgs, vds: flip ? 0 : vds, reg };
    }
    let o_softstart = false;
    const pw = els.filter(e => ((e.t === 'D' || e.t === 'DZ') && e.model !== 'exp') || e.t === 'NPN' || e.t === 'PNP' || (e.t === 'OA' && e.vmax !== undefined));
    const ex = els.filter(e => (e.t === 'D' || e.t === 'DZ') && e.model === 'exp');
    const fets = els.filter(e => e.t === 'NMOS' || e.t === 'PMOS' || ((e.t === 'NPN' || e.t === 'PNP') && e.VA));

    function newton(st, x0, o) {
      let x = x0 ? x0.slice() : new Array(M).fill(0);
      if (!x0 && fets.length) els.forEach(e => { if (e.t === 'V' && e.n[1] === '0') x[I(e.n[0])] = srcVal(e, o.t); });
      if (!ex.length && !fets.length) { const [A, b] = assemble(st, x, o); return solveR(A, b); }
      for (let it = 0; it < 400; it++) {
        o_softstart = it < 5 && !x0;
        const [A, b] = assemble(st, x, o), y = solveR(A, b);
        if (!y) return null;
        let err = 0;
        const lim = it < 200 ? 1 : 0.3;
        for (let i = 0; i < M; i++) { let d = y[i] - x[i]; if (i < N && fets.length) d = Math.max(-lim, Math.min(lim, d)); err = Math.max(err, Math.abs(d) / (1e-6 + Math.abs(y[i]))); x[i] += d; }
        ex.forEach(e => {
          const nv = (e.nn || 1) * VTH, vo = st[e.name] === undefined ? 0.6 : st[e.name];
          let v = (I(e.n[0]) < 0 ? 0 : y[I(e.n[0])]) - (I(e.n[1]) < 0 ? 0 : y[I(e.n[1])]);
          if (v > vo && v > 0.5) v = vo + nv * Math.log(1 + Math.max(v - vo, 0) / nv);
          if (Math.abs(v - vo) > 1e-9) err = Math.max(err, Math.abs(v - vo) * 1e3);
          st[e.name] = v;
        });
        if (err < 1e-9 && !o_softstart) return x;
      }
      return x;
    }
    const g = (x, k) => { const i = I(k); if (i === undefined) throw new Error('no node ' + k); return i < 0 ? 0 : x[i]; };
    function violation(e, s, x) {
      const tol = 1e-7;
      if (e.t === 'D' || e.t === 'DZ') {
        const v = g(x, e.n[0]) - g(x, e.n[1]), i = x[e.b];
        if (s === 1) return i < -1e-10 ? 0 : null;
        if (s === -1) return i > 1e-10 ? 0 : null;
        if (v > (e.vf || 0) + tol) return 1;
        if (e.t === 'DZ' && v < -e.vz - tol) return -1;
        return null;
      }
      if (e.t === 'OA') {
        const vo = g(x, e.n[0]), d = g(x, e.n[1]) - g(x, e.n[2]);
        if (s === 0) return vo > e.vmax + tol ? 1 : vo < e.vmin - tol ? -1 : null;
        return s === 1 ? (d < -tol ? 0 : null) : d > tol ? 0 : null;
      }
      const sg = e.t === 'NPN' ? 1 : -1, vbe = sg * (g(x, e.n[1]) - g(x, e.n[2])), vce = sg * (g(x, e.n[0]) - g(x, e.n[2])), ic = x[e.b], ib = x[e.b + 1];
      const be = e.vbe === undefined ? 0.7 : e.vbe, cs = e.vcesat === undefined ? 0.2 : e.vcesat;
      if (s === 0) return vbe > be + tol ? 1 : null;
      if (ib < -1e-12) return 0;
      if (s === 1) return vce < cs - tol ? 2 : null;
      return ic > (e.val || 100) * ib + 1e-10 ? 1 : ic < -1e-10 ? 0 : null;
    }
    function settle(st, x0, o) {
      let x;
      for (let it = 0; it < 60; it++) {
        x = newton(st, x0, o);
        if (!x) break;
        let ch = false;
        for (const e of pw) { const v = violation(e, st[e.name] || 0, x); if (v !== null) { st[e.name] = v; ch = true; break; } }
        if (!ch) return x;
      }
      /* fall back to trying every combination of device states */
      const opts = pw.map(e => (e.t === 'D' ? [0, 1] : e.t === 'NPN' || e.t === 'PNP' ? [1, 2, 0] : [0, 1, -1]));
      const tot = opts.reduce((s, q) => s * q.length, 1);
      if (tot <= 6561) for (let c = 0; c < tot; c++) {
        let r = c; pw.forEach((e, i) => { st[e.name] = opts[i][r % opts[i].length]; r = Math.floor(r / opts[i].length); });
        x = newton(st, null, o);
        if (x && x.every(isFinite) && pw.every(e => violation(e, st[e.name], x) === null)) return x;
      }
      if (!x) throw new Error('The circuit has no unique solution (check for shorted voltage sources or open current sources).');
      return x;
    }
    function wrap(x, st, t) {
      const R = {
        x, st, t,
        v: (a, b) => g(x, a) - (b === undefined ? 0 : g(x, b)),
        i(name) {
          const e = names[name]; if (!e) throw new Error('no element ' + name);
          if (e.t === 'R') return (g(x, e.n[0]) - g(x, e.n[1])) / e.val;
          if (e.t === 'Z') return (g(x, e.n[0]) - g(x, e.n[1])) / Math.max(e.zr, 1e-3);
          if (e.t === 'I') return srcVal(e, t);
          if (e.t === 'G') return e.val * (g(x, e.ctrl[0]) - g(x, e.ctrl[1]));
          if (e.t === 'F') return e.val * R.i(e.sense);
          if (e.t === 'C') return R.hist ? R.hist[name].i : 0;
          if (e.t === 'NMOS' || e.t === 'PMOS') { const sg = e.t === 'NMOS' ? 1 : -1; return mos(e, sg * (g(x, e.n[1]) - g(x, e.n[2])), sg * (g(x, e.n[0]) - g(x, e.n[2]))).i; }
          if (e.t === 'XF' && e.ideal) return -e.ratio * x[e.b];
          return x[e.b];
        },
        ib: name => x[names[name].b + 1],
        vd: name => { const e = names[name]; return g(x, e.n[0]) - g(x, e.n[1]); },
        /* power absorbed (passive sign convention) */
        p: name => R.vd(name) * R.i(name),
        region: name => { const e = names[name]; if (e.t === 'NMOS' || e.t === 'PMOS') { const sg = e.t === 'NMOS' ? 1 : -1; return mos(e, sg * (g(x, e.n[1]) - g(x, e.n[2])), sg * (g(x, e.n[0]) - g(x, e.n[2]))).reg; } return e.t === 'NPN' || e.t === 'PNP' ? ['cutoff', 'active', 'saturation'][st[name] || 0] : ['off', 'on'][st[name] || 0] || 'breakdown'; },
      };
      return R;
    }
    const api = {
      els, names, nodes: () => Object.keys(idx),
      dc(o = {}) { const st = {}; const x = settle(st, null, { t: o.t }); return wrap(x, st, o.t); },
      /* AC phasors at angular frequency w. Independent sources use .ac (default 0) and .ph in degrees. */
      ac(w) {
        const st = {}, op = api.dc();
        const Ar = Array.from({ length: M }, () => new Array(M).fill(0)), Ai = Array.from({ length: M }, () => new Array(M).fill(0)), br = new Array(M).fill(0), bi = new Array(M).fill(0);
        const a = (r, c, v, im = 0) => { if (r >= 0 && c >= 0) { Ar[r][c] += v; Ai[r][c] += im; } };
        const G = (p, q, r, im = 0) => { a(p, p, r, im); a(q, q, r, im); a(p, q, -r, -im); a(q, p, -r, -im); };
        const branch = (p, q, k) => { a(p, k, 1); a(q, k, -1); a(k, p, 1); a(k, q, -1); };
        for (let i = 0; i < N; i++) Ar[i][i] += GMIN;
        if (!hasG && N) Ar[0][0] += 1;
        for (const e of els) {
          const p = I(e.n[0]), q = I(e.n[1]), k = e.b;
          const S = e.kill ? [0, 0] : C.polar(e.ac || 0, e.ph || 0);
          if (e.t === 'R') G(p, q, 1 / Math.max(e.val, 1e-9));
          else if (e.t === 'Z') { const y = C.inv([e.zr, e.zi]); G(p, q, y[0], y[1]); }
          else if (e.t === 'C') G(p, q, 0, w * e.val);
          else if (e.t === 'L') { branch(p, q, k); a(k, k, 0, -w * e.val); }
          else if (e.t === 'V') { branch(p, q, k); br[k] += S[0]; bi[k] += S[1]; }
          else if (e.t === 'AM') branch(p, q, k);
          else if (e.t === 'I') { if (p >= 0) { br[p] -= S[0]; bi[p] -= S[1]; } if (q >= 0) { br[q] += S[0]; bi[q] += S[1]; } }
          else if (e.t === 'SW') { a(p, k, 1); a(q, k, -1); if (e.on) { a(k, p, 1); a(k, q, -1); } else a(k, k, 1); }
          else if (e.t === 'E') { const c = e.ctrl.map(I); branch(p, q, k); a(k, c[0], -e.val); a(k, c[1], e.val); }
          else if (e.t === 'G') { const c = e.ctrl.map(I); a(p, c[0], e.val); a(p, c[1], -e.val); a(q, c[0], -e.val); a(q, c[1], e.val); }
          else if (e.t === 'H' || e.t === 'F') {
            const s = names[e.sense];
            const add = (r, f) => { if (s.b !== undefined) a(r, s.b, f); else if (s.t === 'R') { a(r, I(s.n[0]), f / s.val); a(r, I(s.n[1]), -f / s.val); } else if (s.t === 'Z') { const y = C.inv([s.zr, s.zi]); a(r, I(s.n[0]), f * y[0], f * y[1]); a(r, I(s.n[1]), -f * y[0], -f * y[1]); } else if (s.t === 'C') { a(r, I(s.n[0]), 0, f * w * s.val); a(r, I(s.n[1]), 0, -f * w * s.val); } else throw new Error('cannot sense ' + s.name); };
            if (e.t === 'H') { branch(p, q, k); add(k, -e.val); } else { add(p, e.val); add(q, -e.val); }
          } else if (e.t === 'OA') {
            const pl = I(e.n[1]), mi = I(e.n[2]); a(p, k, 1);
            if (e.gbw) { /* A(jw) = A0/(1+jw A0/wt) */ const wt = 2 * Math.PI * e.gbw; a(k, p, 1 / (e.A || 1e12), w / wt); a(k, pl, -1); a(k, mi, 1); }
            else if (e.A) { a(k, p, 1 / e.A); a(k, pl, -1); a(k, mi, 1); } else { a(k, pl, 1); a(k, mi, -1); }
          } else if (e.t === 'D' || e.t === 'DZ') {
            if (e.model === 'exp') { a(p, k, 1); a(q, k, -1); const gd = (op.i(e.name) + e.Is) / ((e.nn || 1) * VTH); a(k, k, 1); a(k, p, -gd); a(k, q, gd); }
            else { a(p, k, 1); a(q, k, -1); if (op.st[e.name]) { a(k, p, 1); a(k, q, -1); a(k, k, -(op.st[e.name] === 1 ? e.rd || 0 : e.rz || 0)); } else a(k, k, 1); }
          } else if (e.t === 'NMOS' || e.t === 'PMOS') {
            const sg = e.t === 'NMOS' ? 1 : -1, d = p, gg = q, s = I(e.n[2]);
            const m = mos(e, sg * op.v(e.n[1], e.n[2]), sg * op.v(e.n[0], e.n[2]));
            a(d, gg, m.gm); a(d, s, -m.gm); a(s, gg, -m.gm); a(s, s, m.gm); G(d, s, m.gds);
            if (e.cgs) G(gg, s, 0, w * e.cgs); if (e.cgd) G(gg, d, 0, w * e.cgd);
          } else if (e.t === 'NPN' || e.t === 'PNP') {
            const c = p, bb = q, em = I(e.n[2]), ic = Math.abs(op.i(e.name)), gm = ic / VTH, be = e.val || 100;
            a(k, k, 1); a(k + 1, k + 1, 1);
            if (op.st[e.name] === 1) { G(bb, em, gm / be); a(c, bb, gm); a(c, em, -gm); a(em, bb, -gm); a(em, em, gm); if (e.VA) G(c, em, ic / e.VA); if (e.cpi) G(bb, em, 0, w * e.cpi); if (e.cmu) G(bb, c, 0, w * e.cmu); }
          } else if (e.t === 'XF') {
            const s1 = I(e.n[2]), s2 = I(e.n[3]);
            if (e.ideal) { a(s1, k, 1); a(s2, k, -1); a(p, k, -e.ratio); a(q, k, e.ratio); a(k, s1, 1); a(k, s2, -1); a(k, p, -e.ratio); a(k, q, e.ratio); }
            else { branch(p, q, k); branch(s1, s2, k + 1); a(k, k, 0, -w * e.L1); a(k, k + 1, 0, -w * e.M); a(k + 1, k + 1, 0, -w * e.L2); a(k + 1, k, 0, -w * e.M); }
          }
        }
        const x = solveC(Ar, Ai, br, bi);
        if (!x) throw new Error('AC solve failed');
        const V = n => { const i = I(n); if (i === undefined) throw new Error('no node ' + n); return i < 0 ? [0, 0] : x[i]; };
        const R = {
          v: (p, q) => C.sub(V(p), q === undefined ? [0, 0] : V(q)),
          i(name) { const e = names[name], d = R.v(e.n[0], e.n[1]); if (e.t === 'R') return C.mul(d, [1 / e.val, 0]); if (e.t === 'Z') return C.div(d, [e.zr, e.zi]); if (e.t === 'C') return C.mul(d, [0, w * e.val]); if (e.t === 'I') return C.polar(e.ac || 0, e.ph || 0); if (e.t === 'XF' && e.ideal) return C.mul(x[e.b], [-e.ratio, 0]); return x[e.b]; },
          i2: name => x[names[name].b + (names[name].ideal ? 0 : 1)],
          vd: name => R.v(names[name].n[0], names[name].n[1]),
          /* complex power absorbed, peak phasors: S = V I* / 2 */
          s(name) { const v = R.vd(name), i = R.i(name); return C.mul(C.mul(v, [i[0], -i[1]]), [0.5, 0]); },
        };
        return R;
      },
      /* Transient. o: {T, n (steps), ic: use element .ic values, else DC state with t<0 switches} */
      tran(o) {
        const n = o.n || 2000, h = o.T / n, st = {};
        /* a source given as a function, or a switch with "at", is read at t=-tiny for the initial state */
        const t0 = -1e-15;
        let x = settle(st, null, o.ic ? { t: t0, ic: true } : { t: t0 });
        const hist = {};
        const rec = (e, x, i) => { const v = g(x, e.n[0]) - g(x, e.n[1]); return { v, i }; };
        els.forEach(e => {
          if (e.t === 'C') hist[e.name] = { v: g(x, e.n[0]) - g(x, e.n[1]), i: 0 };
          if (e.t === 'L') hist[e.name] = { v: o.ic ? 0 : g(x, e.n[0]) - g(x, e.n[1]), i: x[e.b] };
          if (e.t === 'XF' && !e.ideal) hist[e.name] = { v: 0, v2: 0, i: o.ic ? 0 : x[e.b], i2: o.ic ? 0 : x[e.b + 1] };
        });
        const evs = []; els.forEach(e => { if (e.at !== undefined) evs.push(...[].concat(e.at)); }); (o.events || []).forEach(v => evs.push(v));
        const step = (t, h, tr) => {
          const y = settle(st, x, { t, h, tr, hist });
          els.forEach(e => {
            const H = hist[e.name]; if (!H) return;
            if (e.t === 'C') { const v = g(y, e.n[0]) - g(y, e.n[1]); const i = ((tr ? 2 : 1) * e.val / h) * (v - H.v) - (tr ? H.i : 0); hist[e.name] = { v, i }; }
            else if (e.t === 'L') hist[e.name] = { v: g(y, e.n[0]) - g(y, e.n[1]), i: y[e.b] };
            else hist[e.name] = { v: g(y, e.n[0]) - g(y, e.n[1]), v2: g(y, e.n[2]) - g(y, e.n[3]), i: y[e.b], i2: y[e.b + 1] };
          });
          x = y;
        };
        const T = [], F = [];
        const snap = t => { const w = wrap(x, Object.assign({}, st), t); w.hist = Object.assign({}, hist); T.push(t); F.push(w); };
        /* tiny backward-Euler steps after each discontinuity damp trapezoidal ringing */
        const kick = t => { for (let q = 0; q < 2; q++) step(t + 1e-15, h * 1e-6, false); };
        kick(0); snap(0);
        for (let s = 1; s <= n; s++) {
          const ta = (s - 1) * h, tb = s * h;
          let t = ta;
          evs.filter(v => v > ta + 1e-15 && v <= tb).sort((p, q) => p - q).forEach(v => { if (v - t > h * 1e-9) step(v - h * 1e-9, v - t, true); t = v; kick(v); });
          if (tb - t > h * 1e-9) { if (t === ta && s > 1 && !evs.some(v => Math.abs(v - ta) < 1e-15)) step(tb, tb - t, true); else { const q = (tb - t) / 8; for (let j = 1; j <= 8; j++) step(t + j * q, q, j > 2); } }
          snap(tb);
        }
        const at = t => { const u = Math.max(0, Math.min(n, t / h)), i = Math.min(n - 1, Math.floor(u)); return [F[i], F[i + 1], u - i]; };
        return {
          t: T, frames: F,
          v: (a, b) => F.map(f => f.v(a, b)), i: name => F.map(f => f.i(name)),
          vAt: (t, a, b) => { const [p, q, u] = at(t); return p.v(a, b) * (1 - u) + q.v(a, b) * u; },
          iAt: (t, name) => { const [p, q, u] = at(t); return p.i(name) * (1 - u) + q.i(name) * u; },
          end: F[n],
        };
      },
      /* Thévenin equivalent seen from nodes a,b (linear circuits) */
      thev(a, b = '0') {
        const voc = api.dc().v(a, b);
        const T = (i) => Sim(els.concat([{ name: '__t', t: 'I', n: [b, a], val: i }])).dc().v(a, b);
        const s = 1e-3, r = (T(s) - voc) / s;
        return { voc, r, isc: voc / r };
      },
      /* resistance between two nodes with independent sources switched off */
      req(a, b = '0') {
        const k = els.map(e => (e.t === 'V' || e.t === 'I' ? Object.assign({}, e, { kill: true }) : e));
        return Sim(k.concat([{ name: '__t', t: 'I', n: [b, a], val: 1 }])).dc().v(a, b);
      },
      /* impedance at w seen from a,b with sources off, as [re,im] */
      z(w, a, b = '0') {
        const k = els.map(e => (e.t === 'V' || e.t === 'I' ? Object.assign({}, e, { kill: true }) : e));
        return Sim(k.concat([{ name: '__t', t: 'I', n: [b, a], val: 0, ac: 1 }])).ac(w).v(a, b);
      },
      /* copy with changed values: with({R1:100, V1:{val:5}}) */
      with(ch) { return Sim(net.map(e => (ch[e.name] === undefined ? e : Object.assign({}, e, typeof ch[e.name] === 'object' ? ch[e.name] : { val: ch[e.name] })))); },
      /* keep only one independent source on (superposition) */
      only(name) { return Sim(net.map(e => ((e.t === 'V' || e.t === 'I') && e.name !== name ? Object.assign({}, e, { kill: true }) : e))); },
    };
    return api;
  }
  BCC.Sim = Sim;
})(typeof window !== 'undefined' ? window : globalThis);
