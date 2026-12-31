/* Turkish version. The English files are the only source. This tool lists their text, and writes the Turkish copies from a table.
   node tools/i18n.mjs extract js/app.js     text that has no Turkish yet, to i18n/work/app.txt
   node tools/i18n.mjs merge js/app.js       reads i18n/work/app.tr.txt (same @@ numbers), checks it, adds it to i18n/tr/app.json
   node tools/i18n.mjs review js/app.js      English and Turkish side by side, to i18n/work/app.review.txt; corrected blocks go into app.tr.txt, then merge
   node tools/i18n.mjs build [files]         writes the tr/ copies
   Needs acorn (npm i acorn). */
import fs from 'fs';import path from 'path';import {createRequire} from 'module';import {fileURLToPath} from 'url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const req = createRequire(process.env.NODE_LIBS || ROOT + '/'); const acorn = req('acorn');
const lessons = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 't1', 't2', 't3', 't4', 't5', 't6'];
export const FILES = [...lessons.flatMap(l => [`lessons/${l}.js`, `lessons/${l}.book.js`]), 'mocks/r1.js', 'mocks/r2.js', 'js/syllabus.js', 'js/ui.js', 'js/app.js', 'js/games.js', 'js/games2.js', 'js/bench.js', 'js/mock.js', 'videos/videos.js'];
const NOCALL = new Set('v i p s vd z thev req vAt iAt with only join split replace includes indexOf startsWith endsWith match test load getElementById querySelector querySelectorAll addEventListener removeEventListener getAttribute toggleAttribute closest matches createElement createElementNS toggle add remove contains getItem setItem eng num alias find RegExp $ polar'.split(' '));
const NOPROP = new Set('id unit u bu k video iso side c s t kind type level ratio src'.split(' '));
const UNITS = /^(krad\/s|rad\/s|Mrad\/s|kHz|MHz|VAR|rad|mrad|dB|div|eng|cos|sin|tan|log|exp)$/;
const words = s => (s.match(/[A-Za-z’']{2,}/g) || []).filter(w => !UNITS.test(w));
const isDsl = s => /(^|\n)\s*\S+ (R|POT|LAMP|GAL|C|L|V|BAT|I|E|F|G|H|D|DZ|LED|AM|VM|SW|SPDT|X|OPEN|FUSE|VAC|IAC|Z) -?[\d.⟦]+,?/.test(s) || /(^|\n)\s*(W|GND|P|N|T) (-?[\d.]+,-?[\d.]+|⟦)/.test(s);
/* the pieces of text inside one literal: whole text for prose, only the quoted labels for a circuit, only \text{} for a formula */
function pieces(s) {
  if (isDsl(s)) return [...s.matchAll(/"([^"\n]*)"/g)].filter(m => words(m[1].replace(/⟦\d+⟧/g, '')).some(w => w.length > 2 || /^(at|to|of|on|in)$/.test(w))).map(m => ({ a: m.index + 1, b: m.index + 1 + m[1].length, k: 'label' }));
  const noMath = s.replace(/\$[^$]*\$/g, ' ');
  if (!s.includes('$') && /\\[a-zA-Z]+|[_^]\{/.test(s) && !/<\w/.test(s) || !s.includes('$') && /^[^a-z]*=/.test(s) && words(noMath).length === 0) return [...s.matchAll(/\\text(?:bf|rm)?\{([^{}]*)\}/g)].filter(m => words(m[1]).some(w => w.length > 2 && !/^(kHz|mA|kΩ)$/.test(w))).map(m => { const o = m.index + m[0].indexOf('{') + 1; return { a: o, b: o + m[1].length, k: 'formula' }; });
  return words(noMath.replace(/<[^>]*>/g, t => (/(alt|title|aria-label|placeholder)=/.test(t) ? t : ' ')).replace(/⟦\d+⟧/g, ' ')).length || /\\text\{[^}]*[a-z]{3}/.test(s) ? [{ a: 0, b: s.length, k: 'text' }] : [];
}
/* every literal of a file, with ${} parts of a template shown as ⟦n⟧ */
let UI = false; /* in js/ files a short title may sit in a property called t */
export function scan(code) {
  const ast = acorn.parse(code, { ecmaVersion: 2022, sourceType: 'script' }), out = [];
  const go = (n, up, prop) => {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Literal') { if (typeof n.value === 'string' && !(up && up.type === 'Property' && up.key === n && !up.computed)) out.push({ n, s: n.value, prop, raw: 0, ex: [] }); return; }
    if (n.type === 'TemplateLiteral') { const raw = up && up.type === 'TaggedTemplateExpression' ? 1 : 0; let s = ''; n.quasis.forEach((q, i) => { s += raw ? q.value.raw : q.value.cooked; if (n.expressions[i]) s += `⟦${i + 1}⟧`; }); out.push({ n, s, prop, raw, tpl: 1, ex: n.expressions }); n.expressions.forEach(e => go(e, n, prop)); return; }
    if (n.type === 'CallExpression' || n.type === 'NewExpression') { const c = n.callee, nm = c.type === 'MemberExpression' ? c.property.name : c.name; go(c, n, prop); n.arguments.forEach((a, i) => { if ((a.type === 'Literal' || a.type === 'TemplateLiteral') && (NOCALL.has(nm) || nm === 'setAttribute' && i === 0)) { if (a.type === 'TemplateLiteral') a.expressions.forEach(e => go(e, a, prop)); return; } go(a, n, prop); }); return; }
    if (n.type === 'Property') { if (n.computed) go(n.key, n, prop); go(n.value, n, n.key.name || n.key.value || prop); return; }
    if (n.type === 'BinaryExpression' && /^[!=]==?$/.test(n.operator)) { [n.left, n.right].forEach(x => x.type !== 'Literal' && go(x, n, prop)); return; }
    if (n.type === 'SwitchCase') { n.consequent.forEach(x => go(x, n, prop)); return; }
    if (n.type === 'MemberExpression') { go(n.object, n, prop); if (n.computed && n.property.type !== 'Literal') go(n.property, n, prop); return; }
    for (const k in n) { if (k === 'type' || k === 'start' || k === 'end') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && x.type && go(x, n, prop)); else if (v && typeof v.type === 'string') go(v, n, prop); }
  };
  go(ast, null, '');
  out.forEach(l => { l.p = NOPROP.has(l.prop) && !(UI && l.prop === 't' && /[a-z]{3}/.test(l.s)) && !/ .* /.test(l.s) && !isDsl(l.s) ? [] : pieces(l.s); });
  return out;
}
const base = f => path.basename(f, '.js'), store = f => path.join(ROOT, 'i18n/tr', base(f) + '.json'), work = (f, x = '') => path.join(process.env.WORK || path.join(ROOT, 'i18n/work'), base(f) + x + '.txt');
const table = f => (fs.existsSync(store(f)) ? JSON.parse(fs.readFileSync(store(f), 'utf8')) : { text: {}, code: [] });
const list = f => { UI = f.startsWith('js/'); const m = new Map(); scan(fs.readFileSync(path.join(ROOT, f), 'utf8')).forEach(l => l.p.forEach(q => { const s = l.s.slice(q.a, q.b); if (!m.has(s)) m.set(s, q.k === 'text' ? l.prop || 'text' : q.k); })); return m; };
const bag = (s, re) => (s.match(re) || []).map(x => x.replace(/\s+/g, '')).sort().join('|');
const MATH = s => (s.match(/\$[^$]+\$/g) || []).map(x => x.replace(/\\text(bf|rm)?\{[^{}]*\}/g, 'T').replace(/(\\,)?\\%/g, '').replace(/\s+/g, '')).sort().join('|');
export function verify(en, tr) {
  const e = [];
  if (MATH(en) !== MATH(tr)) e.push('formulas differ');
  if (bag(en, /⟦\d+⟧/g) !== bag(tr, /⟦\d+⟧/g)) e.push('⟦⟧ parts differ');
  if (bag(en, /<\/?[a-z][a-z0-9]*/gi) !== bag(tr, /<\/?[a-z][a-z0-9]*/gi)) e.push('tags differ');
  if (bag(en, /\]\([^)]*\)/g) !== bag(tr, /\]\([^)]*\)/g)) e.push('links differ');
  if ((en.match(/\*\*/g) || []).length !== (tr.match(/\*\*/g) || []).length) e.push('bold marks differ');
  if ((tr.match(/\$/g) || []).length % 2) e.push('odd number of $');
  const num = s => bag(s.replace(/\$[^$]*\$/g, ' ').replace(/⟦\d+⟧/g, ' ').replace(/<[^>]*>/g, ' '), /\d+(?:[.,]\d+)*/g); if (num(en) !== num(tr)) e.push(`numbers differ: ${num(en)} / ${num(tr)}`);
  if (/—/.test(tr)) e.push('em dash'); if (/[âÃ�]Ä|Å[^\s]/.test(tr)) e.push('broken letters');
  return e;
}
const pct = t => t.replace(/(\$[^$]*\$)|([−-]?)(\d[\d.]*|⟦\d+⟧) ?%/g, (m, f, g, n) => (f ? f.replace(/([−-]?)(\d[\d.]*)(?:\\,)?\\%/g, (_, h, k) => h + '\\%' + k) : g + '%' + n)); /* Turkish writes %63 */
const parseWork = t => { const m = {}; t.split(/^@@/m).slice(1).forEach(b => { const i = b.indexOf('\n'), n = b.slice(0, i).trim().split(/\s/)[0]; m[n] = b.slice(i + 1).replace(/\n$/, ''); }); return m; };
function encode(l, s) { /* back to source code */
  if (!l.tpl) return "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
  if (l.raw) { if (/`/.test(s)) throw new Error('backtick in a formula text: ' + s.slice(0, 60)); return s; }
  return s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}
export function translate(f, code, T) {
  UI = f.startsWith('js/');
  T.code.forEach(([a, b]) => { if (!code.includes(a)) throw new Error(`${f}: code to replace not found: ${a.slice(0, 80)}`); code = code.split(a).join(b); });
  const L = scan(code), at = new Map(L.map(l => [l.n, l])), miss = [];
  const txt = l => { let s = l.s, d = 0; l.p.forEach(q => { const en = l.s.slice(q.a, q.b), t = T.text[en]; if (t === undefined && T.code.some(c => c[1].includes(en) || c[1].replace(/\\\\/g, '\\').includes(en))) return; if (t === undefined) { miss.push(en); return; } const tr = t === '=' ? en : t; s = s.slice(0, q.a + d) + tr + s.slice(q.b + d); d += tr.length - en.length; }); return s; };
  const inner = L.map(l => ({ l, a: l.n.start, b: l.n.end })).sort((x, y) => x.a - y.a || y.b - x.b);
  const render = (from, to) => { let o = '', i = from; for (const q of inner) { if (q.a < i || q.b > to || q.a < from) continue; o += code.slice(i, q.a) + lit(q.l); i = q.b; } return o + code.slice(i, to); };
  const lit = l => { if (!l.tpl && /^\d+(\.\d+)? ?%$/.test(l.s)) return "'%" + l.s.replace(/ ?%$/, '') + "'"; /* %63 in Turkish */ if (!l.tpl) return l.p.length ? encode(l, txt(l)) : code.slice(l.n.start, l.n.end); const s = txt(l); return '`' + s.split(/(⟦\d+⟧)/).map(x => { const m = /^⟦(\d+)⟧$/.exec(x); return m ? '${' + render(l.ex[m[1] - 1].start, l.ex[m[1] - 1].end) + '}' : encode(l, x); }).join('') + '`'; };
  const out = render(0, code.length); return { out, miss };
}
const [cmd, ...fs_] = process.argv[1] === fileURLToPath(import.meta.url) ? process.argv.slice(2) : [];
const files = fs_.length ? fs_ : FILES;
if (cmd === 'extract') for (const f of files) { const T = table(f), m = list(f); let o = '', n = 0, c = 0; for (const [s, k] of m) { n++; if (T.text[s] === undefined) { o += `@@${n} ${k}\n${s}\n`; c += s.length; } } fs.mkdirSync(path.dirname(work(f)), { recursive: true }); fs.writeFileSync(work(f), o); console.log(f, o ? o.split(/^@@/m).length - 1 : 0, 'items', c, 'letters', work(f)); }
if (cmd === 'merge') for (const f of files) { const T = table(f), m = [...list(f).keys()], W = parseWork(fs.readFileSync(work(f, '.tr'), 'utf8')); let ok = 0, bad = 0; for (const n in W) { const en = m[n - 1]; let tr = W[n]; if (en === undefined) { bad++; console.log(`${f} @@${n}: no such item`); continue; } if (tr !== '=') tr = /^\s*/.exec(en)[0] + tr.trim() + /\s*$/.exec(en)[0]; tr = pct(tr); const e = tr === '=' ? [] : verify(en, tr); if (e.length) { bad++; console.log(`${f} @@${n}: ${e.join('; ')}\n   EN ${en.slice(0, 160).replace(/\n/g, ' ')}\n   TR ${tr.slice(0, 160).replace(/\n/g, ' ')}`); } else { T.text[en] = tr; ok++; } } const left = m.filter(s => T.text[s] === undefined).length; Object.keys(T.text).forEach(s => { if (!m.includes(s)) delete T.text[s]; }); fs.mkdirSync(path.dirname(store(f)), { recursive: true }); fs.writeFileSync(store(f), JSON.stringify(T, null, 1)); console.log(`${f}: ${ok} accepted, ${bad} rejected, ${left} still without Turkish`); }
if (cmd === 'review') for (const f of files) { const T = table(f), m = [...list(f)]; let o = '', n = 0; m.forEach(([s, k], i) => { const t = T.text[s]; if (t === '=' ) return; n++; o += `@@${i + 1} ${k}\n${s}\n==> ${t}\n`; }); fs.mkdirSync(path.dirname(work(f)), { recursive: true }); fs.writeFileSync(work(f, '.review'), o); console.log(f, n, work(f, '.review')); } /* English and Turkish side by side */
if (cmd === 'build') { let tot = 0; for (const f of files) { if (!fs.existsSync(store(f))) { console.log('no table for', f); tot++; continue; } const { out, miss } = translate(f, fs.readFileSync(path.join(ROOT, f), 'utf8'), table(f)); acorn.parse(out, { ecmaVersion: 2022 }); const o = path.join(ROOT, path.dirname(f), 'tr', path.basename(f)); fs.mkdirSync(path.dirname(o), { recursive: true }); fs.writeFileSync(o, '/* Generated from ../' + path.basename(f) + ' by tools/i18n.mjs. Do not edit. */\n' + out); if (miss.length) { tot += miss.length; console.log(f, miss.length, 'texts without Turkish, for example:', miss[0].slice(0, 70)); } } console.log(tot ? tot + ' gaps' : 'Turkish files complete'); process.exitCode = tot ? 1 : 0; }
