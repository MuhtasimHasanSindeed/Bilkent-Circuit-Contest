/* Generated from ../games.js by tools/i18n.mjs. Do not edit. */
/* Round 1 games. All answers come from the circuit solver. */
(function (root) {
  const BCC = root.BCC, esc = BCC.esc, G = {};
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
  const say = (el, cls, h) => { el.className = 'gmsg ' + cls; el.innerHTML = h; };

  /* ---------- 1. Shrink it ---------- */
  const P = (a, b) => `P ${a} a l
P ${b} b l
`;
  G.shrink = {
    name: 'Devreyi sadeleştirme', skill: 'Seri, paralel ve dengeli köprüler', session: 2,
    how: 'İki direnç seçiniz ve bunların nasıl bağlı olduğunu belirtiniz. Seçim doğruysa dirençler tek bir dirence indirgenir. a ile b arasında tek bir direnç kalıncaya kadar devam ediniz. Üzerinden akım geçmeyen bir direnç devreden çıkarılabilir.',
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
        if (sel.length !== 1) return 'Önce tam olarak bir direnç seçiniz.';
        const net = S.net.concat([{ name: 'Vt', t: 'V', n: T, val: 1 }]), i = BCC.Sim(net).dc().i(sel[0]);
        return Math.abs(i) < 1e-9 ? null : `a ile b arasına bir kaynak bağlandığında ${sel[0]} direncinden akım geçer; bu nedenle bu direnç çıkarılamaz.`;
      }
      if (sel.length !== 2) return 'Önce tam olarak iki direnç seçiniz.';
      const [x, y] = sel.map(n => node[n]), shared = x.filter(n => y.includes(n));
      if (act === 'par') return x[0] !== x[1] && y[0] !== y[1] && x.every(n => y.includes(n)) ? null : 'Bu dirençler paralel değildir. Paralel bağlantıda bir direncin iki ucu, diğer direncin iki ucuna bağlıdır.';
      if (!shared.length) return 'Bu dirençlerin ortak düğümü yoktur; bu nedenle seri değildirler.';
      const ok = shared.some(n => !T.includes(n) && S.els.reduce((c, e) => c + e.nodes.filter(q => q === n).length, 0) === 2 && x[0] !== x[1] && y[0] !== y[1]);
      if (ok) return x.every(n => y.includes(n)) ? 'Bağlantıyı yeniden inceleyiniz.' : null;
      return shared.some(n => T.includes(n)) ? 'Dirençlerin ortak düğümü devrenin bir ucudur. Bu uçtan akım girip çıkabileceğinden dirençler seri değildir.' : 'Ortak düğüme başka bir eleman da bağlıdır. Dirençlerden aynı akım geçmediğinden bu dirençler seri değildir.';
    },
    doIt(st, act, sel) {
      const f = n => st.R.find(e => e.n === n);
      if (act === 'none') st.R = st.R.filter(e => e.n !== sel[0]);
      else { const [x, y] = sel.map(f); if (act === 'par') { x.v = (x.v * y.v) / (x.v + y.v); st.R = st.R.filter(e => e !== y); } else { x.v += y.v; st.R = st.R.filter(e => e !== y); st.W.push(y.p); } }
      return this.prune(st);
    },
    play(el, lv, win) {
      let st = this.parse(this.levels[lv]), sel = [], bad = 0; const start = BCC.sim(this.levels[lv]).req('a', 'b'), hist = [];
      el.innerHTML = `<div class="gfig"></div><div class="row"><button class="btn" data-a="ser" type="button">Seri: birleştir</button><button class="btn" data-a="par" type="button">Paralel: birleştir</button><button class="btn ghost" data-a="none" type="button">Akım yok: çıkar</button><button class="btn ghost" data-a="undo" type="button">Geri al</button></div><p class="gmsg" role="status" aria-live="polite">Bir direnç seçiniz: dirence tıklayınız veya Tab tuşuyla dirence gelip Enter tuşuna basınız.</p>`;
      const fig = el.querySelector('.gfig'), msg = el.querySelector('.gmsg');
      const draw = foc => { fig.innerHTML = BCC.schem(this.src(st), { pick: 1, hot: sel, alt: 'a ile b arasındaki direnç devresi, kalan: ' + st.R.length + ' direnç', scale: 1.15 }); fig.querySelectorAll('[data-el]').forEach(g => { g.setAttribute('aria-pressed', sel.includes(g.dataset.el)); const t = () => { const n = g.dataset.el; sel = sel.includes(n) ? sel.filter(z => z !== n) : sel.concat(n).slice(-2); draw(n); }; g.addEventListener('click', t); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } }); }); if (foc) { const g = fig.querySelector(`[data-el="${foc}"]`); if (g) g.focus(); } };
      el.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        const a = b.dataset.a;
        if (a === 'undo') { if (hist.length) { st = JSON.parse(hist.pop()); sel = []; draw(); say(msg, '', 'Son işlem geri alındı.'); } return; }
        const no = this.can(st, a, sel);
        if (no) { bad++; say(msg, 'no', no); return; }
        hist.push(JSON.stringify(st)); const s0 = sel.slice(); this.doIt(st, a, sel); sel = []; draw();
        const e = st.R.find(q => q.n === s0[0]);
        say(msg, 'yes', a === 'none' ? `${s0[0]} devreden çıkarıldı. Devrenin eşdeğer direnci değişmez.` : `${s0.join(' ve ').replace(/ ve (?=.* ve )/g, ', ')} birleştirildi; eşdeğer direnç ${+e.v.toPrecision(4)} Ω'dur.`);
        if (st.R.length === 1) { say(msg, 'yes', `<b>Tamamlandı.</b> Devrenin eşdeğer direnci ${+start.toPrecision(4)} Ω'dur. ${bad ? `${bad} yanlış ${bad === 1 ? 'deneme yapıldı' : 'deneme yapıldı'}.` : 'Yanlış deneme yapılmadı.'}`); win(); }
      }));
      draw();
    },
  };

  /* ---------- 2. Solve it ---------- */
  const E = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20], VV = [6, 9, 10, 12, 15, 18, 20, 24, 30];
  const nice = x => isFinite(x) && Math.abs(x) > 1e-6 && Math.abs(x * 10 - Math.round(x * 10)) < 1e-7;
  const SOLVE = [
    { t: 'Gerilim bölücüler', f: () => ({ src: `V1 V 0,0 0,6 ${pick(VV)} flip
R1 R 0,0 5,0 ${pick(E)}k
R2 R 5,0 5,3 ${pick(E)}k
R3 R 5,3 5,6 ${pick(E)}k
W 0,6 5,6
GND 0,6
N 5,0 A
N 5,3 B l`, q: 'B düğümünün gerilimi nedir?', u: 'V', g: s => s.dc().v('B') }) },
    { t: 'Akım bölücüler', f: () => ({ src: `I1 I 0,4 0,0 ${pick([6, 9, 12, 15, 18, 24, 30])}m flip
R1 R 4,0 4,4 ${pick(E)}k i="i"
R2 R 8,0 8,4 ${pick(E)}k
W 0,0 8,0
W 0,4 8,4
GND 0,4`, q: '$R_1$\'den geçen $i$ akımı nedir?', u: 'mA', g: s => s.dc().i('R1') * 1e3 }) },
    { t: 'Eşdeğer direnç', f: () => ({ src: `P 0,0 a l
P 0,4 b l
R1 R 0,0 4,0 ${pick(E)}
R2 R 4,0 4,4 ${pick(E)}
R3 R 4,0 8,0 ${pick(E)}
R4 R 8,0 8,4 ${pick(E)}
R5 R 12,0 12,4 ${pick(E)}
W 8,0 12,0
W 0,4 12,4`, q: 'a ile b arasındaki eşdeğer direnç nedir?', u: 'Ω', g: s => s.req('a', 'b') }) },
    { t: 'Tek düğüm, iki kaynak', f: () => ({ src: `V1 V 0,0 0,4 ${pick(VV)} flip
R1 R 0,0 5,0 ${pick(E)}
R3 R 5,0 5,4 ${pick(E)}
R2 R 5,0 10,0 ${pick(E)}
V2 V 10,0 10,4 ${pick(VV)}
W 0,4 10,4
GND 5,4
N 5,0 A`, q: 'A düğümünün gerilimi nedir?', u: 'V', g: s => s.dc().v('A') }) },
    { t: 'İki düğüm', f: () => ({ src: `V1 V 0,0 0,4 ${pick(VV)} flip
R1 R 0,0 5,0 ${pick(E)}
R2 R 5,0 5,4 ${pick(E)}
R3 R 5,0 10,0 ${pick(E)}
R4 R 10,0 10,4 ${pick(E)}
I1 I 14,4 14,0 ${pick([1, 2, 3])}
W 10,0 14,0
W 0,4 14,4
GND 5,4
N 5,0 A
N 10,0 B`, q: 'B düğümünün gerilimi nedir?', u: 'V', g: s => s.dc().v('B') }) },
    { t: 'Bağımlı kaynak', f: () => { const k = pick([2, 3, 4]); return { src: `V1 V 0,0 0,4 ${pick(VV)} flip
R1 R 0,0 5,0 ${pick(E)} i="i_x"
R2 R 5,0 5,4 ${pick(E)}
W 5,0 9,0
F1 F 9,4 9,0 ${k} sense=R1 show="${k}i_x"
W 0,4 9,4
GND 5,4
N 5,0 A`, q: `Bağımlı kaynak, $i_x$ akımının ${k} katını yukarı doğru vermektedir. A düğümünün gerilimi nedir?`, u: 'V', g: s => s.dc().v('A') }; } },
    { t: 'Thévenin', f: () => ({ src: `V1 V 0,0 0,4 ${pick(VV)} flip
R1 R 0,0 5,0 ${pick(E)}
R2 R 5,0 5,4 ${pick(E)}
I1 I 9,4 9,0 ${pick([1, 2, 3])}
W 5,0 9,0
R3 R 9,0 14,0 ${pick(E)}
P 14,0 a r
P 14,4 b r
W 0,4 14,4`, q: 'Açık devre (Thévenin) gerilimi $v_{ab}$ nedir?', u: 'V', g: s => s.thev('a', 'b').voc }) },
    { t: 'Kalıcı durumda kondansatörler', f: () => ({ src: `V1 V 0,0 0,4 ${pick(VV)} flip
R1 R 0,0 5,0 ${pick(E)}k
R2 R 5,0 5,4 ${pick(E)}k
C1 C 5,0 10,0 ${pick([1, 2, 5])}u v="v_C"
R3 R 10,0 10,4 ${pick(E)}k
I1 I 14,4 14,0 ${pick([1, 2, 3])}m
W 10,0 14,0
W 0,4 14,4
GND 5,4`, q: 'Devre uzun süredir bağlıdır. $v_C$ nedir?', u: 'V', g: s => s.dc().vd('C1') }) },
  ];
  G.solve = {
    name: 'Devre çözme', skill: 'Devrelerin hızlı ve doğru çözülmesi', session: 3, how: 'Her seferinde yeni ve rastgele bir devre verilir. Bir seviyenin tamamlanması için dört doğru cevap gereklidir. Her sorudan sonra çözülmüş devre, akımlarıyla birlikte gösterilir.',
    levels: SOLVE, make(lv) { for (let k = 0; k < 4000; k++) { const c = this.levels[lv].f(); try { const a = c.g(BCC.sim(c.src)); if ((c.nice || nice)(a)) { c.a = a; return c; } } catch (e) {} } throw new Error('no circuit'); },
    play(el, lv, win) {
      let ok = 0, c;
      el.innerHTML = `<p class="gcount" aria-live="polite"></p><div class="gfig"></div><div class="gq"></div><p class="gmsg" role="status" aria-live="polite"></p><div class="row"><button class="btn" type="button" id="gn" hidden>Sonraki devre</button></div>`;
      const next = () => {
        c = this.make(lv); let tries = 0; el.querySelector('.gcount').textContent = `${this.levels[lv].t}: ${ok} / 4 doğru`;
        el.querySelector('.gfig').innerHTML = BCC.schem(c.src, { alt: 'Rastgele devre: ' + c.src.replace(/\n/g, '; '), scale: 1.1 }); say(el.querySelector('.gmsg'), '', ''); el.querySelector('#gn').hidden = true;
        el.querySelector('.gq').innerHTML = BCC.question({ q: c.q, ans: c.a, unit: c.u }, 0, (i, good) => {
          const m = el.querySelector('.gmsg');
          if (el.querySelector('#gn').hidden === false) return;
          if (good) { ok++; el.querySelector('.gcount').textContent = `${this.levels[lv].t}: ${ok} / 4 doğru`; if (ok === 4) { say(m, 'yes', '<b>Seviye tamamlandı.</b> Aynı seviyede devam edebilir veya sonraki seviyeye geçebilirsiniz.'); win(); } }
          else if (++tries >= 2) say(m, 'no', `Doğru cevap: ${BCC.eng(c.a)} ${c.u}. ${c.sol ? 'Çözümü inceleyiniz, ardından yeni bir soru çözünüz.' : 'Çözülmüş devreyi inceleyiniz, ardından yeni bir soru çözünüz.'}`); else return;
          if (c.sol) m.insertAdjacentHTML('beforeend', `<div class="eq">${BCC.eqn(c.sol(c.a))}</div>`); else try { el.querySelector('.gfig').innerHTML = BCC.schem(c.src, { live: true, alt: 'Aynı devrenin çözümü', scale: 1.1 }); } catch (e) {}
          el.querySelector('#gn').hidden = false; el.querySelectorAll('.gq input,.gq button').forEach(z => (z.disabled = true)); el.querySelector('#gn').focus();
        }); BCC.hydrate();
      };
      el.querySelector('#gn').onclick = () => { next(); const i = el.querySelector('.gq input'); if (i) i.focus(); }; next();
    },
  };

  /* ---------- 3. Find the fault ---------- */
  const base = 'V1 V 0,0 0,6 12 flip name=""\nGND 0,6\n';
  G.fault = {
    name: 'Arızanın bulunması', skill: 'Ölçüm sonuçlarından çıkarım yapma', session: 4, how: 'Devredeki bir direnç arızalıdır: ya açık devre ya da kısa devre olmuştur. Düğüm gerilimlerini toprağa göre, olabildiğince az sayıda ölçümle belirleyiniz. Ardından arızalı direnci ve arıza türünü seçiniz.',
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
      el.innerHTML = `<div class="gfig">${BCC.schem(L.src, { alt: 'Dirençlerinden biri arızalı olan devre', scale: 1.1 })}</div>${L.show ? `<p>Arızasız devrede ölçülen değerler: ${F.nodes.map((n, i) => `${n} = ${BCC.eng(F.good[i], 'V')}`).join(', ')}.</p>` : '<p>Arızasız devrede ölçülmesi gereken değerleri hesaplayınız ve ölçüm sonuçlarıyla karşılaştırınız.</p>'}<div class="row"><span><b>Ölçüm noktası:</b></span>${F.nodes.map(n => `<button class="btn ghost" type="button" data-n="${n}">${n} düğümü</button>`).join('')}<span class="cnt"></span></div><p class="readings" aria-live="polite"></p><div class="row accuse"><label>Arızalı direnç <select id="fp">${F.parts.map(p => `<option>${p}</option>`).join('')}</select></label><label>Arıza türü <select id="fk"><option value="open">açık devre</option><option value="short">kısa devre</option></select></label><button class="btn" type="button" id="fa">Arızayı bildir</button></div><p class="gmsg" role="status" aria-live="polite"></p>`;
      const cnt = el.querySelector('.cnt'), msg = el.querySelector('.gmsg'); const upd = () => { cnt.textContent = `Kalan: ${left} ${left === 1 ? 'ölçüm' : 'ölçüm'}`; el.querySelector('.readings').textContent = Object.keys(seen).map(n => `${n} = ${BCC.eng(Math.abs(seen[n]) < 0.005 ? 0 : seen[n], 'V')}`).join('. '); };
      el.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { const n = b.dataset.n; if (seen[n] !== undefined) return; if (!left) return say(msg, 'no', 'Ölçüm hakkı kalmadı. Eldeki ölçümlere göre karar veriniz.'); left--; seen[n] = f.v[F.nodes.indexOf(n)]; upd(); })); upd();
      el.querySelector('#fa').onclick = () => {
        if (over) return; const p = el.querySelector('#fp').value, k = el.querySelector('#fk').value; over = true;
        const good = p === f.e && k === f.k, g = F.list.find(q => q.e === p && q.k === k);
        el.querySelector('.gfig').innerHTML = BCC.schem(L.src, { live: true, vals: { [f.e]: f.k === 'open' ? 1e9 : 1e-3 }, alt: 'Arızalı devrenin çözümü', scale: 1.1 });
        say(msg, good ? 'yes' : 'no', (good ? `<b>Doğru.</b> Arızalı direnç ${f.e}, arıza türü ${f.k === 'open' ? 'açık devre' : 'kısa devre'}dir.` : `<b>Yanlış.</b> Arızalı direnç ${f.e}, arıza türü ${f.k === 'open' ? 'açık devre' : 'kısa devre'}dir. ${g ? `${p} ${k === 'open' ? 'açık devre' : 'kısa devre'} olsaydı şu değerler ölçülürdü: ${F.nodes.map((n, i) => `${n} = ${BCC.eng(Math.abs(g.v[i]) < .005 ? 0 : g.v[i], 'V')}`).join(', ')}.` : ''}`) + ' Şekilde devrenin gerçek durumu gösterilmektedir. <button class="btn small" type="button" id="fagain">Başka bir devre</button>');
        el.querySelector('#fagain').onclick = () => this.play(el, lv, win); if (good) win();
      };
    },
  };

  /* ---------- 4. Hit the target ---------- */
  const T1 = v => `V1 V 0,0 0,4 12 flip name=""
R1 R 0,0 5,0 ${v[0]}k
R2 R 5,0 5,4 ${v[1]}k
W 0,4 5,4
GND 0,4
N 5,0 A r`;
  G.target = {
    name: 'Hedef değere göre tasarım', skill: 'Sınırlı sayıda elemanla tasarım', session: 2, how: 'Devre hedef değeri sağlayacak şekilde kutudan dirençler seçiniz. Her direnç yalnızca bir kez kullanılabilir. Beş deneme hakkı vardır; bu nedenle denemeden önce hesap yapınız.',
    levels: [
      { slots: 2, box: [1, 2, 3, 5, 10], src: T1, goal: '$v_A$ = 4 V olacak şekilde dirençleri seçiniz.', a: 4, u: 'V', g: s => s.dc().v('A') },
      { slots: 2, box: [1, 1.5, 2.2, 3.3, 4.7, 6.8], src: T1, goal: '$v_A$ = 5 V olacak şekilde dirençleri seçiniz. En çok %2 sapma kabul edilir.', a: 5, u: 'V', g: s => s.dc().v('A') },
      { slots: 3, box: [1, 2, 3, 4, 6, 12], src: v => `P 0,0 a l
P 0,4 b l
R1 R 0,0 5,0 ${v[0]}k
R2 R 5,0 5,4 ${v[1]}k
R3 R 9,0 9,4 ${v[2]}k
W 5,0 9,0
W 0,4 9,4`, goal: 'a ile b arasındaki eşdeğer direnç 5 kΩ olacak şekilde dirençleri seçiniz.', a: 5, u: 'kΩ', g: s => s.req('a', 'b') / 1e3 },
      { slots: 3, box: [1, 2, 3, 4, 6, 8], src: v => `V1 V 0,3 0,7 12 flip name=""
W 0,3 0,0 5,0
R1 R 5,0 5,3.5 3k
R2 R 5,3.5 5,7 ${v[0]}k
R3 R 10,0 10,3.5 ${v[1]}k
R4 R 10,3.5 10,7 ${v[2]}k
R5 R 5,3.5 10,3.5 5k i="i"
W 5,0 10,0
W 0,7 10,7
GND 0,7`, goal: 'Köprüyü dengeleyiniz: $R_5$\'ten geçen akım $i$ = 0 olmalıdır.', a: 0, u: 'mA', g: s => s.dc().i('R5') * 1e3 },
      { slots: 3, box: [1, 2, 3, 6, 9, 12], src: v => `V1 V 0,0 0,4 18 flip name=""
R1 R 0,0 5,0 ${v[0]}k
R2 R 5,0 5,4 ${v[1]}k
R3 R 5,0 10,0 ${v[2]}k
P 10,0 a r
P 10,4 b r
W 0,4 10,4`, goal: 'Thévenin gerilimi 6 V **ve** Thévenin direnci 3 kΩ olan bir kaynak oluşturunuz.', a: 6, u: 'V', g: s => s.thev('a', 'b').voc, b: 3, bu: 'kΩ', h: s => s.thev('a', 'b').r / 1e3 },
      { slots: 2, box: [10, 22, 33, 47, 68, 100], src: v => `V1 V 0,0 0,4 10 flip name=""
S1 SW 0,0 4,0 state=closed name=""
R1 R 4,0 8,0 ${v[0]}k
R2 R 8,0 8,4 ${v[1]}k
C1 C 12,0 12,4 1u
W 8,0 12,0
W 0,4 12,4
GND 0,4
N 8,0 T show=""`, goal: 'Kondansatörün 15 ms zaman sabitiyle yüklenmesi için dirençleri seçiniz. En çok %3 sapma kabul edilir.', a: 15, u: 'ms', tol: .03, g: s => s.req('T', '0') * 1e-6 * 1e3 },
    ],
    ok(L, v) { const s = BCC.sim(L.src(v)), a = L.g(s), n = (x, y, t) => Math.abs(x - y) <= Math.max(Math.abs(y) * (t || .02), 1e-6), b = L.h ? L.h(s) : 0; return { a, b, ok: n(a, L.a, L.tol) && (!L.h || n(b, L.b)) }; },
    play(el, lv, win) {
      const L = this.levels[lv]; let left = 5, v = Array.from({ length: L.slots }, (_, i) => L.box[i]); const names = BCC.parse(L.src(v)).els.filter(e => e.t === 'R' && !(lv === 3 && (e.name === 'R1' || e.name === 'R5'))).map(e => e.name);
      el.innerHTML = `<p class="goal">${BCC.inline(L.goal)}</p><div class="gfig"></div><div class="row accuse">${names.map((n, i) => `<label>${n} <select data-i="${i}">${L.box.map((b, j) => `<option value="${b}"${j === i ? ' selected' : ''}>${b} kΩ</option>`).join('')}</select></label>`).join('')}<button class="btn" type="button" id="tt">Dene</button><span class="cnt"></span></div><p class="gmsg" role="status" aria-live="polite"></p><ol class="log"></ol>`;
      const msg = el.querySelector('.gmsg'), draw = live => { el.querySelector('.gfig').innerHTML = BCC.schem(L.src(v), { alt: 'Oluşturulan devre', live, scale: 1.1 }); el.querySelector('.cnt').textContent = `Kalan: ${left} ${left === 1 ? 'deneme' : 'deneme'}`; };
      el.querySelectorAll('select').forEach(s => s.addEventListener('change', () => { v[+s.dataset.i] = +s.value; draw(); }));
      el.querySelector('#tt').onclick = () => {
        if (left <= 0) return; if (new Set(v).size < v.length) return say(msg, 'no', 'Her direnç yalnızca bir kez kullanılabilir. Dirençlerden birini değiştiriniz.');
        left--; const r = this.ok(L, v); draw(true); el.querySelector('.log').insertAdjacentHTML('beforeend', `<li>${v.map((x, i) => names[i] + ' = ' + x + ' kΩ').join(', ')}: ${BCC.eng(Math.abs(r.a) < 1e-9 ? 0 : r.a)} ${L.u}${L.h ? ` ve ${BCC.eng(r.b)} ${L.bu}` : ''}</li>`);
        if (r.ok) { say(msg, 'yes', '<b>Hedef değer sağlandı.</b>'); win(); left = 0; draw(true); el.querySelector('#tt').disabled = true; } else if (!left) { say(msg, 'no', 'Deneme hakkı kalmadı. Önce tasarım denklemini yazınız, ardından yeniden başlayınız. <button class="btn small" type="button" id="tr">Yeniden başla</button>'); el.querySelector('#tr').onclick = () => this.play(el, lv, win); } else say(msg, 'no', `Ölçülen değer: ${BCC.eng(Math.abs(r.a) < 1e-9 ? 0 : r.a)} ${L.u}. ${r.a > L.a ? 'Bu değer hedeften büyüktür.' : r.a < L.a ? 'Bu değer hedeften küçüktür.' : 'İki değerden yalnızca biri doğrudur.'}`);
      };
      draw();
    },
  };

  /* ---------- 5. Predict the curve ---------- */
  const RC = (s, o) => Object.assign({ src: s, name: '$v_C$', g: f => f.vd('C1') }, o);
  G.predict = {
    name: 'Geçici durum eğrisinin tahmini', skill: 'Başlangıç değeri, son değer, zaman sabiti', session: 6, how: 'Anahtar uzun süredir aynı konumdadır ve t = 0 anında konum değiştirmektedir. Beklediğiniz başlangıç değerini, son değeri ve zaman sabitini ayarlayınız. Ardından tahmin ettiğiniz eğriyi gerçek eğriyle karşılaştırınız.',
    levels: [
      RC('V1 V 0,0 0,4 10 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="0\'da kapanır" name=""\nR1 R 4,0 8,0 1k\nC1 C 8,0 8,4 10u v="v_C"\nW 0,4 8,4\nGND 0,4', { tau: 10, note: 'Kondansatör başlangıçta boştur, son gerilimi kaynak gerilimine eşittir ve $\\tau = RC$\'dir.' }),
      RC('V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=closed at=0 show="0\'da açılır" name=""\nR1 R 4,0 8,0 1k\nR2 R 8,0 8,4 3k\nC1 C 12,0 12,4 5u v="v_C"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { tau: 15, note: 'Anahtar açılmadan önce gerilim bölücü 9 V verir. Anahtar açıldıktan sonra kondansatör yalnızca 3 kΩ\'luk direnç üzerinden boşalır.' }),
      RC('V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="0\'da kapanır" name=""\nR1 R 4,0 8,0 6k\nR2 R 8,0 8,4 3k\nC1 C 12,0 12,4 5u v="v_C"\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { tau: 10, note: 'Kondansatörün uçlarından görülen direnç, 6 kΩ ile 3 kΩ\'un paralel eşdeğeri olan 2 kΩ\'dur.' }),
      RC('V1 V 0,3 0,7 10 flip name=""\nR1 R 0,3 4,3 2k\nS1 SPDT 6,3 state=a at=0 dir=l show="t = 0" name=""\nW 4,3 4,2\nV2 V 4,4 4,7 5\nR2 R 6,3 10,3 2k\nC1 C 10,3 10,7 5u v="v_C"\nW 0,7 10,7\nGND 0,7', { tau: 10, note: 'Gerilim 10 V\'tan başlar ve 5 V\'ta kalıcı duruma ulaşır. Anahtar konum değiştirdikten sonra akım yolunda yalnızca sağdaki 2 kΩ\'luk direnç bulunur.' }),
      RC('V1 V 0,0 0,4 12 flip name=""\nS1 SW 0,0 4,0 state=open at=0 show="0\'da kapanır" name=""\nR1 R 4,0 8,0 6k i="i"\nR2 R 8,0 8,4 3k\nC1 C 12,0 12,4 5u\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { name: '$i$', g: f => f.i('R1') * 1e3, unit: 'mA', tau: 10, max: 4, step: .1, note: '$0^+$ anında boş kondansatör kısa devre gibi davranır ve $i = 12/6 = 2$ mA olur. Kalıcı durumda $i = 12/9 = 1.33$ mA\'dir. $v_C$ ani olarak değişmediği hâlde akım ani olarak değişir.' }),
      RC('I1 I 0,4 0,0 4m flip name=""\nR1 R 4,0 4,4 5k\nS1 SW 4,0 8,0 state=closed at=0 show="0\'da açılır" name=""\nW 0,0 4,0\nC1 C 8,0 8,4 2u v="v_C"\nR2 R 12,0 12,4 5k\nW 8,0 12,0\nW 0,4 12,4\nGND 0,4', { tau: 10, note: 'Anahtar açılmadan önce 4 mA\'lik akım, 2.5 kΩ\'luk eşdeğer dirençte 10 V oluşturur. Anahtar açıldıktan sonra sağ taraf kaynaktan ayrılır ve kondansatör $R_2$ üzerinden boşalır.' }),
    ],
    truth(L) { const s = BCC.sim(L.src).tran({ T: L.tau * 1e-3 * 8, n: 1600 }); return { x0: L.g(s.frames[0]), x1: L.g(s.end), t: s.t.map(z => z * 1e3), y: s.frames.map(L.g) }; },
    play(el, lv, win) {
      const L = this.levels[lv], T = this.truth(L), mx = L.max || 15, u = L.unit || 'V';
      el.innerHTML = `<div class="gfig">${BCC.schem(L.src, { alt: 'Anahtarlı devre', scale: 1.1 })}</div><p>$t > 0$ için ${BCC.inline(L.name)} eğrisini tahmin ediniz.</p>`.replace('$t > 0$', BCC.tex('t>0')) + `<div class="three">${[['x0', 'Anahtarlamadan hemen sonraki değer', L.min || 0, mx, L.step || .5, u], ['x1', 'Son değer', L.min || 0, mx, L.step || .5, u], ['tau', 'Zaman sabiti', 1, 40, 1, 'ms']].map(q => `<label class="slider"><span>${q[1]}</span><output id="o${q[0]}"></output><input type="range" id="${q[0]}" min="${q[2]}" max="${q[3]}" step="${q[4]}" value="${q[0] === 'tau' ? 20 : L.min ? 0 : mx / 2}" data-u="${q[5]}"></label>`).join('')}</div><div class="gplot"></div><div class="row"><button class="btn" type="button" id="pc">Gerçek eğriyle karşılaştır</button></div><p class="gmsg" role="status" aria-live="polite"></p>`;
      const v = id => +el.querySelector('#' + id).value; let show = false;
      const draw = () => { ['x0', 'x1', 'tau'].forEach(i => { const e = el.querySelector('#' + i), t = +(+e.value).toFixed(2) + ' ' + e.dataset.u; el.querySelector('#o' + i).textContent = t; e.setAttribute('aria-valuetext', t); }); const X = L.tau * 5; el.querySelector('.gplot').innerHTML = BCC.plot({ x: [0, X], y: [(L.min || 0) * 1.05, mx * 1.05], xl: 't (ms)', yl: `değer (${u})`, alt: 'Tahmin edilen eğri' + (show ? ' ve gerçek eğri' : ''), legend: 1, series: [{ name: 'tahmin edilen eğri', f: t => v('x1') + (v('x0') - v('x1')) * Math.exp(-t / v('tau')), dash: show, c: 1 }].concat(show ? [{ name: 'gerçek eğri', pts: T.t.map((t, i) => [t, T.y[i]]).filter(p => p[0] <= X), c: 2 }] : []) }); };
      el.querySelectorAll('input').forEach(i => i.addEventListener('input', draw)); draw();
      el.querySelector('#pc').onclick = () => {
        show = true; draw(); const e0 = Math.abs(v('x0') - T.x0) <= mx * .021, e1 = Math.abs(v('x1') - T.x1) <= mx * .021, et = Math.abs(v('tau') - L.tau) <= L.tau * .06, m = el.querySelector('.gmsg');
        if (e0 && e1 && et) { say(m, 'yes', '<b>Tahmin edilen eğri doğrudur.</b> ' + BCC.inline(L.note)); win(); } else say(m, 'no', `${[[e0, 'başlangıç değeri'], [e1, 'son değer'], [et, 'zaman sabiti']].filter(z => !z[0]).map(z => z[1]).join(' ve ').replace(/ ve (?=.* ve )/g, ', ')} ${[e0, e1, et].filter(z => !z).length > 1 ? 'hatalıdır' : 'hatalıdır'}. Kaydırıcıların değerlerini değiştiriniz ve eğrileri yeniden karşılaştırınız.`.replace(/^./, c => c.toLocaleUpperCase('tr')));
      };
    },
  };

  /* ---------- 6. On or off ---------- */
  G.diodes = {
    name: 'Diyotların durumunun belirlenmesi', skill: 'İdeal diyotlarda varsayım, çözüm ve doğrulama', session: 7, how: 'İdeal diyotlardan hangilerinin iletimde olduğunu belirleyiniz. Ardından cevabınızı kontrol ediniz. Çözülmüş devre, sonucun nedenini gösterir.',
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
      el.innerHTML = `<div class="gfig">${BCC.schem(src, { alt: 'İdeal diyotlu devre', scale: 1.1 })}</div>${T.map(d => `<fieldset class="pick"><legend>${d.n} diyodu</legend><label class="chip"><input type="radio" name="${d.n}" value="1">iletimde (kısa devre)</label><label class="chip"><input type="radio" name="${d.n}" value="0">kesimde (açık devre)</label></fieldset>`).join('')}<button class="btn" type="button" id="dc">Kontrol et</button><p class="gmsg" role="status" aria-live="polite"></p>`;
      el.querySelector('#dc').onclick = () => {
        const m = el.querySelector('.gmsg'), a = T.map(d => { const r = el.querySelector(`[name="${d.n}"]:checked`); return r ? +r.value : null; }); if (a.includes(null)) return say(m, 'no', 'Her diyot için iletim veya kesim durumunu seçiniz.');
        const good = T.every((d, i) => !!a[i] === d.on);
        if (!good) { let why = ''; try { const vals = {}, c = BCC.parse(src).net.map(e => { const k = T.findIndex(d => d.n === e.name); return k < 0 ? e : { name: e.name, t: 'SW', n: e.n, on: !!a[k] }; }), s = BCC.Sim(c).dc(); T.some((d, k) => { if (a[k] && s.i(d.n) < -1e-9) { why = `Bu seçime göre ${d.n} diyodundan ters yönde ${BCC.eng(-s.i(d.n), 'A')} akım geçmesi gerekir. İdeal bir diyot ters yönde akım geçirmez.`; return true; } if (!a[k] && s.vd(d.n) > 1e-6) { why = `Bu seçime göre ${d.n} diyodu, uçlarında ileri yönde ${BCC.eng(s.vd(d.n), 'V')} gerilim varken kesimdedir. İdeal bir diyot bu durumda iletime geçer.`; return true; } return false; }); } catch (e) { why = 'Bu seçim çelişkiye yol açar: gerilimleri farklı iki düğüm kısa devreyle birleştirilmiş olur.'; } return say(m, 'no', '<b>Seçilen durumlar tutarlı değildir.</b> ' + why); }
        el.querySelector('.gfig').innerHTML = BCC.schem(src, { live: true, alt: 'Devrenin çözümü', scale: 1.1 });
        say(m, 'yes', '<b>Doğru.</b> ' + T.map(d => d.on ? `${d.n} iletimdedir ve ileri yönde ${BCC.eng(d.i, 'A')} akım geçirir.` : `${d.n} kesimdedir ve uçlarında ters yönde ${BCC.eng(Math.abs(d.v), 'V')} gerilim vardır.`).join(' ')); win();
      };
    },
  };

  BCC.G = G;
  BCC.gamesPage = function (id, at) {
    const D = BCC.store.d, g = G[id];
    if (!g) return BCC.put(`<div class="wrap page"><h1>Oyunlar</h1><p class="sub">Her oyun, sınavda gerekli olan bir beceriyi geliştirir. Seviyeler giderek zorlaşır; istenen seviyeden başlanabilir.</p>${BCC.ROUNDS.map(r => `<section class="rgroup"><h2>${r.n}. Tur</h2><ul class="blist">${Object.keys(G).filter(k => (G[k].round || 1) === r.n).map(k => { const n = G[k].levels.length, d = Object.keys(D.games).filter(z => z.startsWith(k + '.')).length; return `<li><a href="#/games/${k}"><strong>${G[k].name}</strong><span>${G[k].skill}. İlgili ders: ${G[k].session}.</span><span class="cl">${d} / ${n} seviye</span></a></li>`; }).join('')}</ul></section>`).join('')}</div>`, 'Oyunlar');
    const n = g.levels.length, first = [...Array(n).keys()].find(i => !D.games[id + '.' + i]), lv = Math.max(0, Math.min(n - 1, at !== undefined ? at - 1 || 0 : first === undefined ? 0 : first));
    BCC.put(`<div class="wrap page game"><p><a href="#/games">Bütün oyunlar</a></p><h1>${g.name}</h1><p class="sub">${esc(g.how)}</p><nav class="lvls" aria-label="Seviyeler">${g.levels.map((_, i) => `<a href="#/games/${id}/${i + 1}"${i === lv ? ' aria-current="page"' : ''} class="${D.games[id + '.' + i] ? 'done' : ''}">${i + 1}. seviye<span class="vh">${D.games[id + '.' + i] ? ', tamamlandı' : ''}</span></a>`).join('')}</nav><section id="stage" aria-label="${lv + 1}. seviye"></section><p class="gnext" hidden>${lv + 1 < n ? `<a class="btn" href="#/games/${id}/${lv + 2}">${lv + 2}. seviyeye geç</a>` : '<a class="btn" href="#/games">Son seviye tamamlandı. Başka bir oyun seç</a>'}</p></div>`, g.name);
    g.play(document.getElementById('stage'), lv, () => { BCC.store.game(id + '.' + lv, 1); document.querySelector('.gnext').hidden = false; document.querySelectorAll('.lvls a')[lv].classList.add('done'); });
  };
})(typeof window !== 'undefined' ? window : globalThis);
