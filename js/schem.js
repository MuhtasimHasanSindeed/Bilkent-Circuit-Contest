/* Schematics. One text description draws the diagram and builds the netlist.
   See AUTHORING.md for the language. */
(function (root) {
  const BCC = (root.BCC = root.BCC || {});
  const U = 24; /* pixels per grid unit */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const UNIT = { R: 'Ω', POT: 'Ω', LAMP: 'Ω', GAL: 'Ω', FUSE: 'Ω', C: 'F', L: 'H', V: 'V', BAT: 'V', I: 'A', DZ: 'V', VAC: 'V', IAC: 'A' };
  const P2 = ['R', 'POT', 'LAMP', 'GAL', 'C', 'L', 'V', 'BAT', 'I', 'E', 'F', 'G', 'H', 'D', 'DZ', 'LED', 'AM', 'VM', 'SW', 'X', 'OPEN', 'FUSE', 'VAC', 'IAC', 'Z'];
  const cache = {};
  /* '3+4j', '-5j', '8' -> [re, im] */
  BCC.cnum = function (s) { s = String(s).replace(/\s/g, '').replace(/−/g, '-'); let re = 0, im = 0, ok = false; const x = /([+-]?)(\d*\.?\d+)?(j?)(\d*\.?\d+)?/g; let m; while ((m = x.exec(s)) && m[0]) { ok = true; const v = parseFloat(m[2] || m[4] || (m[3] ? 1 : 0)) * (m[1] === '-' ? -1 : 1); if (m[3]) im += v; else re += v; } return ok ? [re, im] : [NaN, NaN]; };
  BCC.cshow = z => { const f = v => String(+Math.abs(v).toPrecision(4)); if (!z[1]) return (z[0] < 0 ? '−' : '') + f(z[0]); if (!z[0]) return (z[1] < 0 ? '−' : '') + 'j' + f(z[1]); return (z[0] < 0 ? '−' : '') + f(z[0]) + (z[1] < 0 ? ' − j' : ' + j') + f(z[1]); };

  BCC.parse = function (src) {
    if (cache[src]) return cache[src];
    const els = [], wires = [], gnds = [], marks = [], texts = [], ports = [];
    const pt = s => { const m = s.match(/^(-?[\d.]+),(-?[\d.]+)$/); if (!m) throw new Error('bad point "' + s + '"'); return [+m[1], +m[2]]; };
    src.split('\n').forEach(raw => {
      const line = raw.replace(/(^|\s)#.*$/, '').trim(); if (!line) return;
      const tk = line.match(/(?:[^\s"]+="[^"]*"|"[^"]*"|\S+)/g), o = {}, pos = [];
      tk.forEach((t, i) => { const m = t.match(/^([a-zA-Z]+)=(.*)$/); if (i && m) o[m[1]] = m[2].replace(/^"|"$/g, ''); else if (i > 3 && /^(flip|irev|vrev|nolabel|stack)$/.test(t)) o[t] = '1'; else pos.push(t.replace(/^"|"$/g, '')); });
      const k = pos[0];
      try {
        if (k === 'W') { const p = pos.slice(1).map(pt); for (let i = 1; i < p.length; i++) wires.push([p[i - 1], p[i]]); }
        else if (k === 'GND') pos.slice(1).forEach(p => gnds.push(pt(p)));
        else if (k === 'N') marks.push({ p: pt(pos[1]), name: pos[2], side: pos[3] || 't', o });
        else if (k === 'P') { ports.push({ p: pt(pos[1]), label: pos[2] || '', side: pos[3] || 'r' }); if (pos[2]) marks.push({ p: pt(pos[1]), name: pos[2], hidden: true }); }
        else if (k === 'T') texts.push({ p: pt(pos[1]), s: pos.slice(2).join(' '), o });
        else if (pos[1] === 'SPDT') { const c = pt(pos[2]), dx = o.dir === 'l' ? -2 : 2; els.push({ name: k, t: 'SPDT', pts: [c, [c[0] + dx, c[1] - 1], [c[0] + dx, c[1] + 1]], o }); }
        else {
          const t = pos[1]; if (!P2.includes(t)) throw new Error('unknown element type ' + t);
          const a = pt(pos[2]), b = pt(pos[3]); if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.99) throw new Error('element is shorter than 2 units');
          els.push({ name: k, t, pts: [a, b], raw: pos[4], o });
        }
      } catch (e) { throw new Error(e.message + ' in: ' + raw); }
    });
    /* nodes: join everything that touches */
    const key = p => p[0] + ',' + p[1], par = {};
    const find = k => { if (par[k] === undefined) par[k] = k; while (par[k] !== k) k = par[k]; return k; };
    const join = (a, b) => { par[find(a)] = find(b); };
    const all = []; els.forEach(e => e.pts.forEach(p => all.push(p))); wires.forEach(w => all.push(...w)); gnds.forEach(p => all.push(p)); marks.forEach(m => all.push(m.p)); ports.forEach(m => all.push(m.p));
    const on = (p, [a, b]) => { const c = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); if (Math.abs(c) > 1e-6) return false; const d = (p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1]), L = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2; return d >= -1e-6 && d <= L + 1e-6; };
    all.forEach(p => { find(key(p)); wires.forEach(w => { if (on(p, w)) join(key(p), key(w[0])); }); });
    wires.forEach(w => join(key(w[0]), key(w[1])));
    const nm = {}; let cnt = 0;
    if (gnds.length) { gnds.forEach(g => join(key(g), key(gnds[0]))); nm[find(key(gnds[0]))] = '0'; }
    const alias = {};
    marks.forEach(m => { if (!m.name) return; const r = find(key(m.p)); if (nm[r] === undefined) nm[r] = m.name; alias[m.name] = nm[r]; });
    const node = p => { const r = find(key(p)); if (nm[r] === undefined) nm[r] = '_' + ++cnt; return nm[r]; };
    const N = s => (alias[s] !== undefined ? alias[s] : s);
    const net = [];
    els.forEach(e => {
      const n = e.pts.map(node), num = e.o.val !== undefined ? BCC.num(e.o.val) : BCC.num(e.raw), o = e.o;
      e.nodes = n; e.val = num;
      const base = { name: e.name, n, val: isFinite(num) ? num : undefined };
      const add = x => net.push(Object.assign(base, x));
      if (['R', 'POT', 'LAMP', 'GAL', 'FUSE'].includes(e.t)) add({ t: 'R' });
      else if (['C', 'L'].includes(e.t)) add({ t: e.t, ic: o.ic ? BCC.num(o.ic) : undefined });
      else if (['V', 'BAT', 'I'].includes(e.t)) add({ t: e.t === 'I' ? 'I' : 'V', ac: o.ac ? BCC.num(o.ac) : undefined });
      else if (e.t === 'VAC' || e.t === 'IAC') { base.val = 0; add({ t: e.t === 'IAC' ? 'I' : 'V', ac: isFinite(num) ? num : 0, ph: o.ph ? BCC.num(o.ph) : 0 }); }
      else if (e.t === 'Z') { const z = BCC.cnum(o.val !== undefined ? o.val : e.raw || ''); add({ t: 'Z', zr: z[0], zi: z[1] }); }
      else if (e.t === 'E' || e.t === 'G') add({ t: e.t, ctrl: (o.ctrl || '').split(',').map(N) });
      else if (e.t === 'F' || e.t === 'H') add({ t: e.t, sense: o.sense });
      else if (e.t === 'D' || e.t === 'LED') add({ t: 'D', vf: o.vf ? BCC.num(o.vf) : 0 });
      else if (e.t === 'DZ') add({ t: 'DZ', vz: num, vf: o.vf ? BCC.num(o.vf) : 0 });
      else if (e.t === 'AM') add({ t: 'AM' });
      else if (e.t === 'VM' && isFinite(num)) add({ t: 'R' });
      else if (e.t === 'SW') add({ t: 'SW', on: o.state === 'closed', at: o.at !== undefined ? o.at.split(',').map(BCC.num) : undefined });
      else if (e.t === 'SPDT') {
        const up = o.state !== 'b', at = o.at !== undefined ? o.at.split(',').map(BCC.num) : undefined;
        net.push({ name: e.name + 'a', t: 'SW', n: [n[0], n[1]], on: up, at }, { name: e.name + 'b', t: 'SW', n: [n[0], n[2]], on: !up, at });
      }
    });
    return (cache[src] = { els, wires, gnds, marks, texts, ports, net, node, key, on, alias: N });
  };
  /* netlist -> solver. vals: {R1: 100, V1: {val: fn}} */
  BCC.sim = function (src, vals) {
    const p = BCC.parse(src), s = BCC.Sim(p.net);
    const bad = p.net.filter(e => e.val === undefined && ['R', 'C', 'L', 'V', 'I', 'E', 'F', 'G', 'H'].includes(e.t) && !(vals && vals[e.name] !== undefined));
    if (bad.length) throw new Error('no value for ' + bad.map(e => e.name).join(', '));
    const w = vals ? s.with(vals) : s; w.alias = p.alias; return w;
  };

  /* ---------- drawing ---------- */
  const sub = (s, auto) => {
    s = String(s);
    let out = '';
    const re = auto ? /([A-Za-zαβωτφθ])_?(\{[^}]*\}|(?:(?<=_)[A-Za-z0-9]+|\d+[A-Za-z]?))|([^A-Za-zαβωτφθ]+|.)/g : /([A-Za-zαβωτφθ])_(\{[^}]*\}|[A-Za-z0-9]+)|([\s\S])/g;
    let m; while ((m = re.exec(s))) out += m[1] ? `<tspan font-style="italic">${esc(m[1])}</tspan><tspan font-size=".74em" dy=".28em">${esc(m[2].replace(/[{}]/g, ''))}</tspan><tspan dy="-.21em">\u200b</tspan>` : /^[A-Za-zαβωτφθ]$/.test(s) ? `<tspan font-style="italic">${esc(m[3])}</tspan>` : esc(m[3]);
    return out;
  };
  BCC.subLabel = sub;
  const SP = { T: 'T', G: 'G', M: 'M', k: 'k', m: 'm', u: 'µ', n: 'n', p: 'p' };
  function valText(e) {
    if (e.o.show !== undefined) return e.o.show;
    if (e.raw === undefined || (e.t === 'X')) return '';
    if (e.t === 'Z') { const z = BCC.cnum(e.raw); return isFinite(z[0]) && /^[-+\d.j]+$/.test(e.raw) ? BCC.cshow(z) + ' Ω' : e.raw; }
    if ((e.t === 'VAC' || e.t === 'IAC') && /^[\d.]+[munkM]?$/.test(e.raw)) { const m = e.raw.match(/^([\d.]+)([munkM]?)$/); return m[1] + '∠' + (e.o.ph || '0').replace('-', '−') + '° ' + (SP[m[2]] || '') + UNIT[e.t]; }
    const m = String(e.raw).match(/^([+-]?[\d.]+)([TGMkmunp]?)$/);
    if (m && UNIT[e.t]) return m[1].replace('-', '−') + ' ' + (SP[m[2]] || '') + UNIT[e.t];
    return e.raw;
  }
  const L = (x1, y1, x2, y2, c = '') => `<path class="s ${c}" d="M${x1} ${y1}L${x2} ${y2}"/>`;
  const Pth = (d, c = '') => `<path class="s ${c}" d="${d}"/>`;
  /* bodies are drawn along +x, centred at 0; returns [halfLength, svg] */
  const BODY = {
    R: () => [21, Pth('M-21 0l3.5-7 7 14 7-14 7 14 7-14 7 14 3.5-7')],
    POT: () => [21, BODY.R()[1] + Pth('M-13 13L13-13M13-13l-7 1.6M13-13l-1.6 7')],
    FUSE: () => [18, Pth('M-18-6h36v12h-36zM-18 0h36')],
    C: () => [4, Pth('M-4-12V12M4-12V12', 'b')],
    L: () => [24, Pth('M-24 0a6 6 0 0 1 12 0a6 6 0 0 1 12 0a6 6 0 0 1 12 0a6 6 0 0 1 12 0')],
    V: e => [16, `<circle class="s f" r="16"/>` + Pth('M-11 0h7M-7.5-3.5v7', 'thin')],
    BAT: () => [7, Pth('M-7-13V13M3-13V13', '') + Pth('M-2-6V6M7-6V6', 'b')],
    I: () => [16, `<circle class="s f" r="16"/>` + Pth('M-9 0H9M9 0l-5-4M9 0l-5 4')],
    dV: () => [17, Pth('M-17 0L0-15L17 0L0 15z', 'f') + Pth('M-11.5 0h6M-8.5-3v6', 'thin')],
    dI: () => [17, Pth('M-17 0L0-15L17 0L0 15z', 'f') + Pth('M-9 0H9M9 0l-5-4M9 0l-5 4')],
    D: () => [9, Pth('M-9-9V9L9 0z', 'fill') + Pth('M9-9V9', 'b')],
    DZ: () => [9, Pth('M-9-9V9L9 0z', 'fill') + Pth('M13-12L9-9V9L5 12', 'b')],
    LED: () => [9, BODY.D()[1] + Pth('M1-13l6-7M7-20l-4 1M7-20l-1 4M8-11l6-7M14-18l-4 1M14-18l-1 4', 'thin')],
    X: () => [22, Pth('M-22-9h44v18h-44z', 'f')],
    LAMP: () => [14, `<circle class="s f" r="14"/>` + Pth('M-10-10L10 10M-10 10L10-10')],
    AM: () => [14, `<circle class="s f" r="14"/>`], VM: () => [14, `<circle class="s f" r="14"/>`], GAL: () => [14, `<circle class="s f" r="14"/>`],
    OPEN: () => [0, ''],
    VAC: () => [16, `<circle class="s f" r="16"/>`], IAC: () => BODY.I(), Z: () => [22, Pth('M-22-9h44v18h-44z', 'f')],
  };
  function txt(x, y, s, anchor = 'middle', cls = '') { return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" class="${cls}">${s}</text>`; }

  /* o: {alt, live, vals, compact, onpick} -> svg string */
  BCC.schem = function (src, o = {}) {
    const S = BCC.parse(src);
    let body = '', labels = '', flow = '', x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    const ext = (x, y, w = 0, h = 0) => { x0 = Math.min(x0, x - w); x1 = Math.max(x1, x + w); y0 = Math.min(y0, y - h); y1 = Math.max(y1, y + h); };
    const tw = (s, k = 8.2) => String(s).replace(/[_{}]/g, '').length * k;
    /* live solution: every wire piece becomes a tiny resistor so branch currents split correctly */
    let live = null;
    if (o.live) try { live = solveLive(S, o.vals); } catch (e) { live = null; }
    const vcol = v => (live ? ` style="stroke:${BCC.voltColor(v, live.lo, live.hi)}"` : '');
    const label = (x, y, s, side, cls = '', auto = false) => { /* side: l r t b */
      const w = tw(s), h = 7;
      if (side === 'r') { labels += txt(x, y + 5, sub(s, auto), 'start', cls); ext(x + w / 2, y, w / 2, h); }
      else if (side === 'l') { labels += txt(x, y + 5, sub(s, auto), 'end', cls); ext(x - w / 2, y, w / 2, h); }
      else if (side === 't') { labels += txt(x, y, sub(s, auto), 'middle', cls); ext(x, y - 5, w / 2, 9); }
      else { labels += txt(x, y + 11, sub(s, auto), 'middle', cls); ext(x, y + 7, w / 2, 9); }
    };
    if (live) live.wires.forEach(w => { const [a, b] = [w.a, w.b].map(p => [p[0] * U, p[1] * U]); body += `<path class="s w" d="M${a}L${b}"${vcol(w.v)}/>`; flow += dots([a, b], w.i, live.imax); ext(...a); ext(...b); });
    else S.wires.forEach(([a, b]) => { body += L(a[0] * U, a[1] * U, b[0] * U, b[1] * U, 'w'); ext(a[0] * U, a[1] * U); ext(b[0] * U, b[1] * U); });

    S.els.forEach(e => {
      const eo = e.o;
      if (e.t === 'SPDT') {
        const [c, a, b] = e.pts.map(p => [p[0] * U, p[1] * U]), s = Math.sign(a[0] - c[0]);
        const to = eo.state === 'b' ? b : a;
        body += `<g data-el="${esc(e.name)}">` + L(c[0], c[1], c[0] + s * 8, c[1]) + L(a[0] - s * 8, a[1], a[0], a[1]) + L(b[0] - s * 8, b[1], b[0], b[1]) + L(c[0] + s * 8, c[1], to[0] - s * 10, to[1], 'b') + [[c[0] + s * 8, c[1]], [a[0] - s * 8, a[1]], [b[0] - s * 8, b[1]]].map(p => `<circle class="s term" cx="${p[0]}" cy="${p[1]}" r="3"/>`).join('') + '</g>';
        ext(c[0], c[1]); ext(a[0], a[1]); ext(b[0], b[1]);
        label(c[0] + s * 20, a[1] - 14, eo.show || e.name, 't', '', !eo.show);
        return;
      }
      const [a, b] = e.pts.map(p => [p[0] * U, p[1] * U]), dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      const ux = dx / len, uy = dy / len, cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2;
      ext(a[0], a[1]); ext(b[0], b[1]);
      const kind = e.t === 'E' || e.t === 'H' ? 'dV' : e.t === 'F' || e.t === 'G' ? 'dI' : e.t;
      const va = live ? live.v(e.nodes[0]) : 0, vb = live ? live.v(e.nodes[1]) : 0, ic = live && live.i[e.name] !== undefined ? live.i[e.name] : 0;
      let half, art;
      if (e.t === 'SW') {
        const closed = eo.state === 'closed';
        half = 15; art = `<circle class="s term" cx="-12" r="3"/><circle class="s term" cx="12" r="3"/>` + (closed ? L(-9, 0, 9, 0, 'b') : L(-9.5, -1.5, 9, -12, 'b'));
      } else [half, art] = BODY[kind](e);
      const up = o.pick ? ` tabindex="0" role="button" aria-label="${esc(e.name + ' ' + valText(e))}"` : '';
      body += `<g data-el="${esc(e.name)}" class="el${o.hot && o.hot.includes(e.name) ? ' hot' : ''}"${up}>`;
      if (o.pick) body += `<rect class="hit" x="${cx - 34}" y="${cy - 34}" width="68" height="68" rx="8"/>`;
      if (e.t !== 'OPEN') {
        body += `<path class="s w" d="M${a}L${cx - ux * half} ${cy - uy * half}"${vcol(va)}/><path class="s w" d="M${cx + ux * half} ${cy + uy * half}L${b}"${vcol(vb)}/>`;
        body += `<g transform="translate(${cx} ${cy}) rotate(${ang.toFixed(2)})"${live && ['R', 'POT'].includes(e.t) ? vcol((va + vb) / 2) + ' class="livebody"' : ''}>${art}</g>`;
        if (['V', 'E', 'H'].includes(e.t)) { const k = e.t === 'V' ? 6.5 : 7.5; body += Pth(`M${(cx + ux * k - 3.3).toFixed(1)} ${(cy + uy * k).toFixed(1)}h6.6`, 'thin'); } /* the minus stays level */
        if (e.t === 'VAC') { /* the sine stays upright; + marks the first terminal */ body += Pth(`M${cx - 8} ${cy}c3-9 5-9 8 0s5 9 8 0`); const ox = cx - ux * 24 - uy * 10, oy = cy - uy * 24 + ux * 10; body += txt(ox, oy + 5, '+', 'middle', 'pol'); }
        if (e.t === 'AM' || e.t === 'VM' || e.t === 'GAL') body += txt(cx, cy + 5, { AM: 'A', VM: 'V', GAL: 'G' }[e.t], 'middle', 'meter');
      } else body += `<circle class="s term" cx="${a[0]}" cy="${a[1]}" r="3"/><circle class="s term" cx="${b[0]}" cy="${b[1]}" r="3"/>`;
      body += '</g>';
      if (live) flow += e.t === 'OPEN' ? '' : dots([a, [cx - ux * half, cy - uy * half]], ic, live.imax) + dots([[cx + ux * half, cy + uy * half], b], ic, live.imax);
      /* labels */
      const horiz = Math.abs(dx) >= Math.abs(dy) * 1.5, diag = !horiz && Math.abs(dx) > 1;
      const vt = valText(e), nmT = eo.name !== undefined ? eo.name : ['AM', 'VM', 'GAL', 'OPEN'].includes(e.t) && !vt ? '' : eo.show !== undefined && ['E', 'F', 'G', 'H'].includes(e.t) ? '' : e.name;
      const off = { V: 20, I: 20, VAC: 21, IAC: 20, Z: 14, E: 20, F: 20, G: 20, H: 20, C: 17, BAT: 18, AM: 19, VM: 19, GAL: 19, LAMP: 19, SW: 16, X: 14, OPEN: 8 }[e.t] || 14;
      const hide = eo.nolabel !== undefined, parts = hide ? [] : [[nmT, true], [vt, false]].filter(p => p[0]);
      const fl = eo.flip !== undefined;
      if (horiz) {
        const y = fl ? cy + off : cy - off;
        if (parts.length === 2 && !eo.stack) { /* name and value on one line */
          const s = parts[0][0], t = parts[1][0], w = tw(s, 8.6) + 7 + tw(t);
          labels += `<text x="${cx}" y="${fl ? y + 10 : y}" text-anchor="middle">${sub(s, true)}<tspan dx="6" class="val">${sub(t)}</tspan></text>`; ext(cx, fl ? y + 6 : y - 5, w / 2, 9);
        } else parts.forEach((p, i) => label(cx, fl ? y + i * 17 : y - (parts.length - 1 - i) * 17, p[0], fl ? 'b' : 't', p[1] ? '' : 'val', p[1]));
      } else {
        const s = fl ? 'l' : 'r', k = diag ? 1 : 0, nx = diag ? off * 0.8 : off;
        const yy = diag ? (dx * dy > 0 ? (fl ? 9 : -9) : (fl ? -9 : 9)) : 0;
        parts.forEach((p, i) => label(cx + (fl ? -nx : nx), cy + yy + (i - (parts.length - 1) / 2) * 17, p[0], s, p[1] ? '' : 'val', p[1]));
      }
      if (eo.v !== undefined) { /* + label - on the side away from the name */
        const d = { V: 24, I: 26, VAC: 28, IAC: 26, C: 25, LAMP: 26, AM: 26, VM: 26, GAL: 26 }[e.t] || (e.t === 'OPEN' ? 0 : 20), sgn = fl ? -1 : 1, k = Math.min(len / 2 - 5, 27), rv = eo.vrev !== undefined ? -1 : 1;
        const px = horiz ? cx - ux * k * rv : cx - sgn * d, py = horiz ? cy + sgn * d : cy - uy * k * rv;
        const qx = horiz ? cx + ux * k * rv : px, qy = horiz ? py : cy + uy * k * rv;
        labels += txt(px, py + 5, '+', 'middle', 'pol') + txt(qx, qy + 5, '−', 'middle', 'pol'); ext(px, py, 6, 8); ext(qx, qy, 6, 8);
        const mx = horiz ? cx : px, w = tw(eo.v) / 2;
        if (horiz) label(cx, py - 5, eo.v, 'b', 'vlab'); else if (e.t === 'OPEN') { labels += txt(mx, cy + 5, sub(eo.v), 'middle', 'vlab'); ext(mx, cy, w, 8); } else label(px + sgn * 5, cy, eo.v, fl ? 'r' : 'l', 'vlab');
      }
      if (eo.i !== undefined) { /* arrow on the lead */
        const rv = eo.irev !== undefined ? -1 : 1, near = len / 2 - half, atEnd = eo.iat === 'b';
        const hv = eo.v !== undefined, m = half + near * (hv && horiz ? 0.68 : 0.5), sx = cx + (atEnd ? 1 : -1) * ux * m, sy = cy + (atEnd ? 1 : -1) * uy * m;
        labels += `<path class="iarr" transform="translate(${sx} ${sy}) rotate(${ang + (rv < 0 ? 180 : 0)})" d="M6 0L-5-5.5V5.5z"/>`;
        const nameSide = hv, up = horiz && nameSide !== fl, rt = !horiz && nameSide !== fl; /* beside the name when the + and - marks use the other side */
        if (horiz) label(sx, sy + (up ? -11 : 9), eo.i, up ? 't' : 'b', 'ilab'); else label(sx + (rt ? 11 : -11), sy, eo.i, rt ? 'r' : 'l', 'ilab');
      }
    });
    /* junction dots */
    const deg = {}, pts = {};
    const cand = []; S.wires.forEach(w => cand.push(...w)); S.els.forEach(e => cand.push(...e.pts)); S.gnds.forEach(p => cand.push(p));
    cand.forEach(p => (pts[S.key(p)] = p));
    Object.keys(pts).forEach(k => { const p = pts[k]; let d = 0; S.els.forEach(e => e.pts.forEach(q => { if (S.key(q) === k) d++; })); S.gnds.forEach(q => { if (S.key(q) === k) d += 0; }); const dirs = new Set(); S.wires.forEach(w => { if (S.on(p, w)) w.forEach(q => { const h = Math.hypot(q[0] - p[0], q[1] - p[1]); if (h > 1e-6) dirs.add(((q[0] - p[0]) / h).toFixed(2) + ',' + ((q[1] - p[1]) / h).toFixed(2)); }); }); deg[k] = d + dirs.size; });
    Object.keys(deg).forEach(k => { if (deg[k] >= 3) body += `<circle class="dot" cx="${pts[k][0] * U}" cy="${pts[k][1] * U}" r="3.6"/>`; });
    S.gnds.forEach(p => { const x = p[0] * U, y = p[1] * U; body += Pth(`M${x} ${y}v9M${x - 11} ${y + 9}h22M${x - 7} ${y + 13.5}h14M${x - 3} ${y + 18}h6`); ext(x, y + 10, 12, 10); });
    S.ports.forEach(q => { const x = q.p[0] * U, y = q.p[1] * U; body += `<circle class="s term" cx="${x}" cy="${y}" r="3.6"/>`; ext(x, y, 4, 4); if (q.label) label(x + (q.side === 'r' ? 9 : q.side === 'l' ? -9 : 0), y + (q.side === 't' ? -9 : q.side === 'b' ? 8 : 0), q.label, q.side, 'node', true); });
    S.marks.forEach(m => {
      if (m.hidden) return; const x = m.p[0] * U, y = m.p[1] * U, s = m.side; let t = m.o.show !== undefined ? m.o.show : m.name;
      if (live && !o.novolts) t += ' ' + BCC.eng(live.v(S.alias(m.name)), 'V');
      body += `<circle class="dot node" cx="${x}" cy="${y}" r="4"/>`;
      if (t) label(x + (s === 'r' ? 9 : s === 'l' ? -9 : 0), y + (s === 't' ? -10 : s === 'b' ? 8 : 0), t, s, 'node', m.o.show === undefined && !live);
    });
    S.texts.forEach(t => { const c = t.o.color ? '' : 'note'; labels += txt(t.p[0] * U, t.p[1] * U + 5, sub(t.s), 'middle', c); ext(t.p[0] * U, t.p[1] * U, tw(t.s) / 2, 9); });
    const pad = 8, W = x1 - x0 + 2 * pad, H = y1 - y0 + 2 * pad;
    const sc = o.scale || 1;
    return `<svg class="schem${live ? ' live' : ''}" viewBox="${(x0 - pad).toFixed(1)} ${(y0 - pad).toFixed(1)} ${W.toFixed(1)} ${H.toFixed(1)}" style="max-width:${(W * 1.12 * sc).toFixed(0)}px;min-width:${(W * 0.74).toFixed(0)}px" ${o.pick ? 'role="group"' : 'role="img"'} aria-label="${esc(o.alt || 'Circuit diagram')}">${body}${flow}${labels}</svg>`;
  };
  function dots([a, b], i, imax) {
    if (!imax || Math.abs(i) < imax * 1e-4) return '';
    const r = Math.abs(i) / imax, dur = (0.55 / Math.max(Math.sqrt(r), 0.1)).toFixed(2);
    const [p, q] = i > 0 ? [a, b] : [b, a];
    return `<path class="flow" d="M${p}L${q}" style="animation-duration:${dur}s"/>`;
  }
  BCC.voltColor = function (v, lo, hi) {
    const t = hi - lo < 1e-12 ? 0 : Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
    /* low: blue, high: red-orange; both clear 3:1 on the page in either theme */
    const A = [38, 110, 190], M = [140, 84, 160], B = [212, 62, 38], f = (p, q, u) => p.map((c, i) => Math.round(c + (q[i] - c) * u));
    return 'rgb(' + (t < 0.5 ? f(A, M, t * 2) : f(M, B, t * 2 - 1)).join(',') + ')';
  };
  function solveLive(S, vals) {
    const names = {}, net = [], RW = 1e-6;
    const kp = p => 'p' + S.key(p), gset = new Set(S.gnds.map(S.key));
    const k = p => (gset.has(S.key(p)) ? '0' : kp(p));
    const pts = {}; const add = p => (pts[S.key(p)] = p);
    S.wires.forEach(w => w.forEach(add)); S.els.forEach(e => e.pts.forEach(add)); S.gnds.forEach(add); S.marks.forEach(m => add(m.p)); S.ports.forEach(m => add(m.p));
    const P = Object.values(pts), W = [], seen = new Set();
    S.wires.forEach(w => { const on = P.filter(p => S.on(p, w)).sort((p, q) => Math.hypot(p[0] - w[0][0], p[1] - w[0][1]) - Math.hypot(q[0] - w[0][0], q[1] - w[0][1])); for (let i = 1; i < on.length; i++) { const id = [S.key(on[i - 1]), S.key(on[i])].sort().join('|'); if (seen.has(id)) continue; seen.add(id); W.push({ a: on[i - 1], b: on[i] }); } });
    const where = {}; S.els.forEach(e => e.pts.forEach((p, i) => { if (!where[e.nodes[i]]) where[e.nodes[i]] = k(p); })); S.marks.forEach(m => { const n = S.node(m.p); if (!where[n]) where[n] = k(m.p); });
    S.net.forEach(x => { const base = x.name.replace(/[ab]$/, ''), e = S.els.find(q => q.name === x.name) || S.els.find(q => q.name === base); const c = Object.assign({}, x); if (vals && vals[x.name] !== undefined) Object.assign(c, typeof vals[x.name] === 'object' ? vals[x.name] : { val: vals[x.name] }); c.n = e.t === 'SPDT' ? [k(e.pts[0]), k(e.pts[x.name.endsWith('a') ? 1 : 2])] : e.pts.map(k); if (c.ctrl) c.ctrl = c.ctrl.map(n => where[n] || n); net.push(c); });
    W.forEach((w, i) => net.push({ name: '__w' + i, t: 'R', n: [k(w.a), k(w.b)], val: RW }));
    /* tie multiple grounds and pick a reference when none is drawn */
    const s = BCC.Sim(net), noG = !S.gnds.length, d = s.dc();
    const cur = {}; net.forEach(e => { try { cur[e.name] = d.i(e.name); } catch (_) {} });
    const ref = noG ? net[0].n[0] : null, V = q => { if (noG && q === ref) return 0; try { return d.v(q); } catch (_) { return 0; } };
    W.forEach((w, i) => { w.i = cur['__w' + i]; w.v = V(k(w.a)); });
    const vs = P.map(p => V(k(p))), im = Math.max(...Object.values(cur).map(Math.abs), 0);
    return { wires: W, i: cur, v: n => { return where[n] ? V(where[n]) : n === '0' ? 0 : 0; }, lo: Math.min(...vs), hi: Math.max(...vs), imax: im };
  }
  BCC.solveLive = (src, vals) => solveLive(BCC.parse(src), vals);
  BCC.esc = esc;
})(typeof window !== 'undefined' ? window : globalThis);
