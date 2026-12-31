/* Generated from ../ui.js by tools/i18n.mjs. Do not edit. */
/* Content blocks -> HTML. Everything returns strings; widgets register a hydrate function that runs once the HTML is on the page. */
(function (root) {
  const BCC = (root.BCC = root.BCC || {});
  const esc = BCC.esc;
  let hyd = [], uid = 0;
  const later = fn => { const id = 'w' + ++uid; hyd.push([id, fn]); return id; };
  BCC.hydrate = () => { const h = hyd; hyd = []; h.forEach(([id, fn]) => { const el = document.getElementById(id); if (el) fn(el); }); };
  BCC.resetHydrate = () => { hyd = []; };
  BCC.later = later;

  const tex = (BCC.tex = (s, display) => (root.katex ? root.katex.renderToString(s, { displayMode: !!display, throwOnError: false, strict: false, output: 'htmlAndMathml' }) : esc(s)));
  /* a displayed line; parts separated by \\qquad may wrap onto a new line on narrow screens */
  /* where the file of the chosen language is: lessons/s1.js or lessons/tr/s1.js */
  BCC.path = f => (typeof L !== 'undefined' && L === 'tr' ? f.replace(/^(\w+)\//, '$1/tr/') : f);
  const eqn = (BCC.eqn = s => { const out = ['']; let d = 0; for (let i = 0; i < s.length; i++) { if (s[i] === '{') d++; if (s[i] === '}') d--; if (!d && s.startsWith('\\qquad', i) && !/\\begin|\\left(?![a-z])/.test(s)) { out.push(''); i += 5; } else out[out.length - 1] += s[i]; } return out.filter(x => x.trim()).map((x, i) => (i && /^\s*(\\;|\\,|\{\})*\s*(=|\+|-|\\ge|\\le|\\approx|\\cdot)/.test(x) ? `<span class="cont">${tex(x, true)}</span>` : tex(x, true))).join(' '); });
  /* small markdown: $math$, **bold**, *italic*, `code`, lines starting "- " or "1. ", blank line = new paragraph */
  const inline = (BCC.inline = s => {
    const keep = []; const hold = h => { keep.push(h); return '\u0001' + (keep.length - 1) + '\u0002'; };
    s = String(s).replace(/\$([^$]+)\$/g, (_, m) => hold(tex(m))).replace(/`([^`]+)`/g, (_, m) => hold('<code>' + esc(m) + '</code>'));
    s = esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\((#[^)]+|https?:[^)]+)\)/g, '<a href="$2">$1</a>');
    /* keep punctuation on the same line as the math before it */
    s = s.replace(/(\u0001\d+\u0002(?:['’][a-zçğıöşü]+[.,;:)?!]*|[.,;:)?!]+))/g, '<span class="nb">$1</span>');
    return s.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i]);
  });
  const md = (BCC.md = s => String(s).trim().split(/\n\s*\n/).map(p => {
    const ls = p.split('\n').map(l => l.trim());
    if (ls.every(l => /^- /.test(l))) return '<ul>' + ls.map(l => '<li>' + inline(l.slice(2)) + '</li>').join('') + '</ul>';
    if (ls.length > 1 && ls.every((l, i) => l.startsWith(i + 1 + '. '))) return '<ol>' + ls.map(l => '<li>' + inline(l.replace(/^\d+\. /, '')) + '</li>').join('') + '</ol>';
    return '<p>' + inline(ls.join(' ')) + '</p>';
  }).join(''));

  /* ---------- plots ---------- */
  const nice = (a, b, n = 5) => { const s0 = (b - a) / n, p = Math.pow(10, Math.floor(Math.log10(s0))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= s0 * 0.999); const r = []; for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + s * 1e-6; v += s) r.push(Math.abs(v) < s * 1e-9 ? 0 : +v.toPrecision(10)); return r; };
  /* {x:[a,b], y:[a,b], xl, yl, series:[{f|pts,name,c:1-5,dash}], marks:[{x,y,label,side}], h:[{y,label}], v:[{x,label}], alt, height} */
  BCC.plot = function (o) {
    const small = root.innerWidth && root.innerWidth < 620; /* fewer units across on phones keeps the labels readable */
    const W = small ? 370 : 560, H = small ? Math.min(o.height || 300, 270) : o.height || 300, l = small ? 48 : 56, r = 16, t = 14, b = 44;
    const lg = o.logx, u = lg ? Math.log10 : v => v, X = v => l + ((u(v) - u(o.x[0])) / (u(o.x[1]) - u(o.x[0]))) * (W - l - r), Y = v => H - b - ((v - o.y[0]) / (o.y[1] - o.y[0])) * (H - t - b);
    let s = '';
    const cid = 'c' + ++uid;
    const dec = []; if (lg) for (let e = Math.floor(u(o.x[0]) + 1e-9); e <= u(o.x[1]) + 1e-9; e++) for (let k = 1; k < 10; k++) { const v = k * Math.pow(10, e); if (v < o.x[0] * 0.999 || v > o.x[1] * 1.001) continue; if (k === 1) dec.push(v); else s += `<path class="grid fine" d="M${X(v)} ${t}V${H - b}"/>`; }
    const si = v => (lg && v >= 1 ? BCC.eng(v, ' ').replace(/\s+/g, ' ').trim() : String(+v.toPrecision(3)));
    (lg ? dec : nice(o.x[0], o.x[1], small ? 4 : 6)).forEach(v => { s += `<path class="grid" d="M${X(v)} ${t}V${H - b}"/><text class="tick" x="${X(v)}" y="${H - b + 17}" text-anchor="middle">${si(v).replace('-', '−')}</text>`; });
    nice(o.y[0], o.y[1], 5).forEach(v => { s += `<path class="grid" d="M${l} ${Y(v)}H${W - r}"/><text class="tick" x="${l - 8}" y="${Y(v) + 4}" text-anchor="end">${String(v).replace('-', '−')}</text>`; });
    const ax = lg ? o.x[0] : Math.max(o.x[0], Math.min(o.x[1], 0)), ay = Math.max(o.y[0], Math.min(o.y[1], 0));
    s += `<path class="axis" d="M${X(ax)} ${t}V${H - b}M${l} ${Y(ay)}H${W - r}"/><clipPath id="${cid}"><rect x="${l}" y="${t - 3}" width="${W - l - r}" height="${H - t - b + 6}"/></clipPath>`;
    (o.h || []).forEach(q => { s += `<path class="guide" d="M${l} ${Y(q.y)}H${W - r}"/>` + (q.label ? `<text class="gl" x="${W - r - 4}" y="${Y(q.y) - 6}" text-anchor="end">${BCC.subLabel(q.label)}</text>` : ''); });
    (o.v || []).forEach(q => { s += `<path class="guide" d="M${X(q.x)} ${t}V${H - b}"/>` + (q.label ? `<text class="gl" x="${X(q.x) + 5}" y="${t + 12}">${BCC.subLabel(q.label)}</text>` : ''); });
    s += `<g clip-path="url(#${cid})">`;
    o.series.forEach((q, i) => {
      const p = q.pts || Array.from({ length: 281 }, (_, k) => { const x = lg ? Math.pow(10, u(o.x[0]) + ((u(o.x[1]) - u(o.x[0])) * k) / 280) : o.x[0] + ((o.x[1] - o.x[0]) * k) / 280; return [x, q.f(x)]; });
      s += `<path class="ser c${q.c || i + 1}${q.dash ? ' dash' : ''}" d="${p.filter(z => isFinite(z[1])).map((z, k) => (k ? 'L' : 'M') + X(z[0]).toFixed(1) + ' ' + Y(Math.max(-1e6, Math.min(1e6, z[1]))).toFixed(1)).join('')}"/>`;
    });
    s += '</g>';
    (o.marks || []).forEach(m => { const sd = m.side || 'r'; s += `<circle class="mk" cx="${X(m.x)}" cy="${Y(m.y)}" r="4.5"/>` + (m.label ? `<text class="ml" x="${X(m.x) + (sd === 'r' ? 9 : sd === 'l' ? -9 : 0)}" y="${Y(m.y) + (sd === 't' ? -10 : sd === 'b' ? 20 : 5)}" text-anchor="${sd === 'r' ? 'start' : sd === 'l' ? 'end' : 'middle'}">${BCC.subLabel(m.label)}</text>` : ''); });
    s += `<text class="al" x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle">${BCC.subLabel(o.xl || '')}</text><text class="al" transform="translate(14 ${(t + H - b) / 2}) rotate(-90)" text-anchor="middle">${BCC.subLabel(o.yl || '')}</text>`;
    const named = o.series.filter(q => q.name);
    const leg = named.length > 1 || o.legend ? `<ul class="legend">${o.series.map((q, i) => (q.name ? `<li><svg width="26" height="10" aria-hidden="true"><path class="ser c${q.c || i + 1}${q.dash ? ' dash' : ''}" d="M1 5H25"/></svg>${inline(q.name)}</li>` : '')).join('')}</ul>` : '';
    return `<div class="plot"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.alt || (o.yl || '') + ' ; yatay eksen: ' + (o.xl || ''))}">${s}</svg>${leg}</div>`;
  };

  /* ---------- phasor diagrams ----------
     {items:[{m, a (degrees), name, c:1-5, from: index of the arrow whose tip it starts at, dash}], max, alt, cap} */
  BCC.phasor = function (o) {
    const S = 340, c = S / 2, rad = Math.PI / 180, tips = [];
    const it = o.items.map(q => { const b = q.from !== undefined ? tips[q.from] : [0, 0], t = [b[0] + q.m * Math.cos(q.a * rad), b[1] + q.m * Math.sin(q.a * rad)]; tips.push(t); return Object.assign({ b, t }, q); });
    const mx = o.max || Math.max(...it.flatMap(q => [Math.abs(q.t[0]), Math.abs(q.t[1]), Math.abs(q.b[0]), Math.abs(q.b[1])])) || 1, k = (c - 42) / mx, X = p => c + p[0] * k, Y = p => c - p[1] * k;
    let s = `<path class="axis" d="M12 ${c}H${S - 12}M${c} 12V${S - 12}"/><text class="tick" x="${S - 12}" y="${c + 18}" text-anchor="end">gerçel</text><text class="tick" x="${c + 7}" y="20">sanal</text>`;
    [0.5, 1].forEach(f => { s += `<circle class="grid" cx="${c}" cy="${c}" r="${(mx * k * f).toFixed(1)}" fill="none"/>`; });
    it.forEach((q, i) => {
      const [x1, y1, x2, y2] = [X(q.b), Y(q.b), X(q.t), Y(q.t)], L = Math.hypot(x2 - x1, y2 - y1), col = q.c || (i % 5) + 1; if (L < 1) return;
      const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(12, L * 0.6), w = h * 0.42;
      s += `<path class="ser c${col}${q.dash ? ' dash' : ''}" d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${(x2 - ux * h * 0.8).toFixed(1)} ${(y2 - uy * h * 0.8).toFixed(1)}"/><path class="ahead c${col}" d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${(x2 - ux * h - uy * w).toFixed(1)} ${(y2 - uy * h + ux * w).toFixed(1)}L${(x2 - ux * h + uy * w).toFixed(1)} ${(y2 - uy * h - ux * w).toFixed(1)}z"/>`;
      if (q.name) { const mid = q.from !== undefined, px = mid ? (x1 + x2) / 2 - uy * 16 : x2 + ux * 15, py = mid ? (y1 + y2) / 2 + ux * 16 : y2 + uy * 15; s += `<text class="ml" x="${px.toFixed(1)}" y="${(py + 5).toFixed(1)}" text-anchor="${mid ? 'middle' : ux > 0.35 ? 'start' : ux < -0.35 ? 'end' : 'middle'}">${BCC.subLabel(q.name)}</text>`; }
    });
    return `<div class="plot phasor"><svg viewBox="-22 -4 ${S + 44} ${S + 8}" role="img" aria-label="${esc(o.alt || 'Fazör diyagramı: ' + it.map(q => `${q.name || 'ok'}: ${+q.m.toPrecision(3)}, açısı ${+q.a.toFixed(1)} derece`).join(', '))}">${s}</svg></div>`;
  };

  /* ---------- number entry ---------- */
  const near = (BCC.near = (v, a, tol) => Math.abs(v - a) <= Math.max(Math.abs(a) * (tol || 0.02), 1e-9 + (a === 0 ? 1e-3 : 0)));
  const siScale = u => { const m = /^([GMkmuµnp])(?=[ΩVAWFHJCS]|s$|s\b|Hz|rad)/.exec(u || ''); return m ? { G: 1e9, M: 1e6, k: 1e3, m: 1e-3, u: 1e-6, 'µ': 1e-6, n: 1e-9, p: 1e-12 }[m[1]] : 1; };
  /* reads '4.7', '4,7', '4.7k' (then converted to the asked unit), '47/10' */
  BCC.readNum = function (s, unit) {
    s = String(s).trim().replace(/[−–]/g, '-').replace(/\s+/g, ' ');
    if (!s) return NaN;
    const hasPre = /^[+-]?[\d.,]+(?:e[+-]?\d+)?\s*[GMkKmuµnp](?![a-z]*m\b)/i.test(s) && !/^[+-]?[\d.,]+\s*(?:min|pct)/.test(s);
    const v = BCC.num(s);
    return hasPre ? v / siScale(unit) : v;
  };
  const numField = (id, unit, label) => `<span class="num"><input id="${id}" type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-label="${esc(label)}${unit ? ', birimi ' + esc(unit) : ''}">${unit ? `<span class="unit" aria-hidden="true">${esc(unit)}</span>` : ''}</span>`;

  /* spoken name for an option that is only a formula */
  const plain = t => t.replace(/\$/g, '').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1 over $2').replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\\times/g, ' times ').replace(/\\sqrt/g, ' square root of ').replace(/\\(left|right|,|;|!|quad)/g, ' ').replace(/\\([a-zA-Z]+)/g, ' $1 ').replace(/[{}\\]/g, '').replace(/-/g, ' minus ').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  /* one question: {q, ans, unit, tol, why} or {q, options, answer, why} */
  BCC.question = function (a, i, cb, o = {}) {
    const id = later(el => {
      const fb = el.querySelector('.fb');
      const say = (ok, h) => { el.classList.toggle('right', ok); el.classList.toggle('wrong', !ok); fb.innerHTML = h; if (cb) cb(i, ok); };
      if (a.options) {
        el.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
          const ok = +b.dataset.k === a.answer;
          el.querySelectorAll('.opt').forEach(z => { z.classList.remove('is-right', 'is-wrong'); z.setAttribute('aria-pressed', z === b); });
          b.classList.add(ok ? 'is-right' : 'is-wrong');
          say(ok, (ok ? '<b>Doğru.</b> ' : '<b>Yanlış seçenek.</b> ') + (ok ? inline(a.why || '') : inline((a.wrong && a.wrong[+b.dataset.k]) || 'Soruyu yeniden inceleyip başka bir seçenek işaretleyiniz.')));
        }));
      } else {
        const inp = el.querySelector('input');
        const go = () => {
          const v = BCC.readNum(inp.value, a.unit);
          if (!isFinite(v)) { fb.innerHTML = 'Bir sayı giriniz, örneğin 4.7 veya 4,7.'; el.classList.remove('right', 'wrong'); return; }
          const ok = near(v, a.ans, a.tol);
          let h = '';
          if (!ok) { if (near(-v, a.ans, a.tol) && a.ans) h = 'Büyüklük doğru, işaret yanlıştır. Okun yönünü veya + işaretinin yerini kontrol ediniz.'; else { const r = Math.abs(v / a.ans), k = Math.log10(r); if (a.ans && Math.abs(k) > 0.9 && Math.abs(k - Math.round(k)) < 0.008) h = `Sonuçta 10’un bir kuvveti kadar hata vardır. Cevap ${esc(a.unit || 'gösterilen birim')} cinsinden istenmektedir.`; else if (a.ans && (Math.abs(r - 2) < 0.03 || Math.abs(r - 0.5) < 0.01)) h = 'Sonuç, doğru değerin iki katı veya yarısıdır.'; else h = 'Denklemleri kontrol edip yeniden deneyiniz.'; } }
          say(ok, ok ? '<b>Doğru.</b> ' + inline(a.why || '') : '<b>Yanlış.</b> ' + h);
        };
        el.querySelector('.check').addEventListener('click', go);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
      }
    });
    const fid = id + 'i';
    return `<div class="q" id="${id}"><div class="qt">${o.n ? `<span class="qn">${o.n}</span>` : ''}<div>${md(a.q)}</div></div>` +
      (a.options ? `<div class="opts" role="group" aria-label="Seçenekler">${a.options.map((t, k) => `<button type="button" class="opt" data-k="${k}" aria-pressed="false">${/^\s*\$[^$]+\$\s*$/.test(t) ? `<span aria-hidden="true">${inline(t)}</span><span class="vh">${esc(plain(t))}</span>` : inline(t)}</button>`).join('')}</div>` : `<div class="ans">${numField(fid, a.unit, 'Cevabınız')}<button type="button" class="btn small check">Kontrol et</button></div>`) +
      `<div class="fb" role="status" aria-live="polite"></div></div>`;
  };

  /* step-by-step list revealed one at a time */
  BCC.steps = function (list, o = {}) {
    const id = later(el => {
      const li = [...el.querySelectorAll('li')], nx = el.querySelector('.next'), al = el.querySelector('.all'), st = el.querySelector('.cnt');
      let n = 0;
      const show = k => { li.forEach((x, i) => (x.hidden = i >= k)); const adv = k > n; n = k; nx.hidden = al.hidden = n >= li.length; nx.textContent = n ? 'Sonraki adımı göster' : '1. adımı göster'; st.textContent = n ? `Adım ${n} / ${li.length}` : ''; if (adv && k && li[k - 1]) { li[k - 1].tabIndex = -1; li[k - 1].focus({ preventScroll: true }); } if (n >= li.length && o.done) o.done(); };
      nx.addEventListener('click', () => { show(n + 1); if (o.first) o.first(); }); al.addEventListener('click', () => { show(li.length); if (o.first) o.first(); }); show(0);
    });
    return `<div class="steps" id="${id}"><ol>${list.map(s => `<li>${md(s[0])}${s[1] ? `<div class="eq">${eqn(s[1])}</div>` : ''}${s[2] ? fig({ fig: s[2], alt: s[3] || 'Bu adım için yeniden çizilmiş devre' }) : ''}</li>`).join('')}</ol><div class="row"><button type="button" class="btn small next">1. adımı göster</button><button type="button" class="btn small ghost all">Tüm adımları göster</button><span class="cnt" role="status"></span></div></div>`;
  };

  /* full problem card */
  BCC.problem = function (p, o = {}) {
    const key = o.key, done = key && BCC.store && BCC.store.solved(key);
    const got = {}, need = p.ask.length; let peek = false;
    const id = later(() => {});
    const cb = (i, ok) => { if (ok) got[i] = 1; if (Object.keys(got).length === need) { const el = document.getElementById(id); el.classList.add('done'); el.querySelector('.state').textContent = 'Çözüldü'; if (key && BCC.store) BCC.store.solve(key, peek); if (o.onsolve) o.onsolve(); } };
    return `<article class="problem lv${p.level || 0}${done ? ' done' : ''}" id="${id}"><header><h3>${o.n ? o.n + '. ' : ''}${inline(p.title)}</h3><span class="state">${done ? 'Çözüldü' : ''}</span></header>` +
      (p.src ? `<p class="src">${inline(p.src)}</p>` : '') + md(p.text) + (p.fig ? fig(p) : '') + (p.plot ? BCC.plot(p.plot) : '') + (p.phasor ? BCC.phasor(p.phasor) : '') +
      p.ask.map((a, i) => BCC.question(a, i, cb, { n: need > 1 ? '(' + 'abcdefg'[i] + ')' : '' })).join('') +
      (p.hints && p.hints.length ? `<div class="hints">${p.hints.map((h, i) => `<details><summary>İpucu ${p.hints.length > 1 ? i + 1 : ''}</summary>${md(h)}</details>`).join('')}</div>` : '') +
      `<details class="sol"><summary>Adım adım çözüm</summary>${BCC.steps(p.steps, { first: () => { peek = true; } })}${p.check_note ? `<div class="sanity"><b>Sağlama.</b> ${inline(p.check_note)}</div>` : ''}</details></article>`;
  };

  function fig(b) {
    const src = b.fig || b.live;
    return `<figure class="fig"><div class="figbox">${BCC.schem(src, { alt: b.alt, live: !!b.live, vals: b.vals, novolts: b.novolts, scale: b.scale })}</div>${b.cap ? `<figcaption>${inline(b.cap)}</figcaption>` : ''}</figure>`;
  }
  BCC.fig = fig;

  /* sliders + live circuit + plot. {params:[{k,label,min,max,step,val,unit,log}], circuit:p=>src, read:(p,sim)=>[[label,value,unit]], plot:p=>plotspec, note:p=>text, vals} */
  BCC.explore = function (x) {
    const id = later(el => {
      const P = {}; x.params.forEach(q => (P[q.k] = q.val));
      const out = el.querySelector('.xout'), nt = el.querySelector('.xnote'), rd = el.querySelector('.xread'), pl = el.querySelector('.xplot'), ph = el.querySelector('.xphasor');
      const draw = () => {
        const src = x.circuit && x.circuit(P); let sim = null;
        if (src) { out.innerHTML = BCC.schem(src, { live: x.live !== false, alt: x.alt, novolts: x.novolts }); try { sim = BCC.sim(src); } catch (e) { sim = null; } }
        if (x.read) rd.innerHTML = x.read(P, sim).map(r => `<div><dt>${inline(r[0])}</dt><dd>${typeof r[1] === 'number' ? BCC.eng(r[1], r[2] || '') : inline(r[1])}</dd></div>`).join('');
        if (x.plot) pl.innerHTML = BCC.plot(x.plot(P, sim));
        if (x.phasor) ph.innerHTML = BCC.phasor(x.phasor(P, sim));
        if (x.note) nt.innerHTML = inline(x.note(P, sim));
      };
      x.params.forEach(q => {
        if (q.options) { el.querySelectorAll(`[name="${id}${q.k}"]`).forEach(r => r.addEventListener('change', () => { P[q.k] = q.options[+r.value][1]; draw(); })); return; }
        const inp = el.querySelector(`[data-k="${q.k}"]`), o = el.querySelector(`[data-o="${q.k}"]`);
        const val = () => (q.log ? +Math.pow(10, +inp.value).toPrecision(2) : +inp.value);
        const f = () => { P[q.k] = val(); const t = BCC.eng(P[q.k], q.unit || ''); o.textContent = t; inp.setAttribute('aria-valuetext', t); };
        let raf = 0; inp.addEventListener('input', () => { f(); if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); }); f();
      });
      draw();
    });
    return `<section class="explore" id="${id}" aria-label="${esc(x.title || 'Uygulama')}"><h3>${inline(x.title || 'Uygulama')}</h3>${x.text ? md(x.text) : ''}<div class="xgrid"><div class="xout"></div><div class="xside"><div class="xctl">${x.params.map(q => q.options ? `<fieldset><legend>${inline(q.label)}</legend>${q.options.map((z, i) => `<label class="radio"><input type="radio" name="${id}${q.k}" value="${i}"${z[1] === q.val ? ' checked' : ''}>${inline(z[0])}</label>`).join('')}</fieldset>` : `<label class="slider"><span>${inline(q.label)}</span><output data-o="${q.k}"></output><input type="range" data-k="${q.k}" min="${q.log ? Math.log10(q.min) : q.min}" max="${q.log ? Math.log10(q.max) : q.max}" step="${q.log ? 0.01 : q.step || 'any'}" value="${q.log ? Math.log10(q.val) : q.val}" aria-label="${esc(q.label.replace(/\$/g, ''))}"></label>`).join('')}</div><dl class="xread" aria-live="polite"></dl></div></div>${x.phasor ? '<div class="xphasor"></div>' : ''}${x.plot ? '<div class="xplot"></div>' : ''}<p class="xnote" aria-live="polite"></p></section>`;
  };

  BCC.videos = BCC.videos || {};
  BCC.video = function (b) {
    const v = BCC.videos[b.video]; /* looked up now, because videos.js loads after this file */
    if (!v) return BCC.dev ? `<p class="note">[video ${esc(b.video)}]</p>` : '';
    return `<figure class="vid"><video controls preload="none" playsinline poster="${BCC.path(`videos/${b.video}.jpg`)}" aria-label="${esc(v.title)}"><source src="${BCC.path(`videos/${b.video}.mp4`)}" type="video/mp4"></video><figcaption><b>${esc(v.title)}</b> <span>${esc(v.length)}, sessiz; açıklamalar ekranda yazılıdır.</span><details><summary>Videonun yazılı anlatımı</summary>${v.script.map(s => '<p>' + inline(s) + '</p>').join('')}</details></figcaption></figure>`;
  };
  BCC.iso = b => `<figure class="iso"><iframe src="${BCC.path(`figures/${b.iso}.html`)}${document.documentElement.dataset.theme === 'dark' ? '' : '?light'}" title="${esc(b.alt || 'Etkileşimli şekil')}" loading="lazy" style="aspect-ratio:${b.ratio || '3/2'}"></iframe>${b.cap ? `<figcaption>${inline(b.cap)}</figcaption>` : ''}</figure>`;

  const block = (BCC.block = function (b) {
    if (typeof b === 'string') return md(b);
    if (Array.isArray(b)) return b.map(block).join('');
    if (b.h) return `<h3>${inline(b.h)}</h3>`;
    if (b.eq) return `<div class="eq">${eqn(b.eq)}</div>`;
    if (b.derive) return `<div class="derive">${b.title ? `<h3>${inline(b.title)}</h3>` : ''}<ol>${b.derive.map(s => `<li><div class="eq">${eqn(s[0])}</div><div class="why">${inline(s[1])}</div></li>`).join('')}</ol></div>`;
    if (b.fig || b.live) return fig(b);
    if (b.video) return BCC.video(b);
    if (b.iso) return BCC.iso(b);
    if (b.explore) return BCC.explore(b.explore);
    if (b.plot) return `<figure class="fig">${BCC.plot(b.plot)}${b.cap ? `<figcaption>${inline(b.cap)}</figcaption>` : ''}</figure>`;
    if (b.phasor) return `<figure class="fig">${BCC.phasor(b.phasor)}${b.cap ? `<figcaption>${inline(b.cap)}</figcaption>` : ''}</figure>`;
    if (b.key) return `<div class="key">${md(b.key)}</div>`;
    if (b.trap) return `<div class="trap"><b>Sık yapılan hata.</b> ${md(b.trap)}</div>`;
    if (b.ask) return `<div class="quick"><h3>Alıştırma</h3>${BCC.question(b.ask, 0)}</div>`;
    if (b.example) return `<div class="example"><h3>${inline('Çözümlü örnek: ' + b.example)}</h3>${b.text ? md(b.text) : ''}${b.fig2 ? fig({ fig: b.fig2, alt: b.alt }) : ''}<ol class="plain">${b.steps.map(s => `<li>${md(s[0])}${s[1] ? `<div class="eq">${eqn(s[1])}</div>` : ''}${s[2] ? fig({ fig: s[2], alt: s[3] || 'Yeniden çizilmiş devre' }) : ''}</li>`).join('')}</ol></div>`;
    if (b.table) return `<div class="tw"><table><thead><tr>${b.table[0].map(c => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${b.table.slice(1).map(r => `<tr>${r.map((c, i) => (i ? `<td>${inline(c)}</td>` : `<th scope="row">${inline(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (b.html) return b.html;
    throw new Error('unknown block: ' + Object.keys(b));
  });
})(typeof window !== 'undefined' ? window : globalThis);
