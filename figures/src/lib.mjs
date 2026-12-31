import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const KIT = process.env.ANATOMY_KIT || "/tmp/an/kit"; // the anatomy skill's kit folder
export const k = await import(join(KIT, "iso-kit.mjs"));
export const G = await import(join(KIT, "lathe.mjs"));
import * as M from "./shared.mjs";
export { M };
const HERE = dirname(fileURLToPath(import.meta.url));
// ---- language: "node bench.mjs" writes figures/bench.html, "node bench.mjs --lang tr" writes figures/tr/bench.html.
// Every text a reader sees goes through txt("English"). The Turkish is in text.tr.mjs, per figure or under "all".
// A key can also be a piece of the browser script where the word order changes; its Turkish is again script.
const li = process.argv.indexOf("--lang");
export const LANG = li < 0 ? "en" : process.argv[li + 1];
if (!["en", "tr"].includes(LANG)) throw new Error(`unknown language: ${LANG}`);
const FIG = basename(process.argv[1], ".mjs");
const TABLE = LANG === "en" ? null : (await import(`./text.${LANG}.mjs`)).default;
const missing = new Set(), used = new Set(), given = [];
export function txt(en) {
  if (!TABLE) return en;
  const own = TABLE[FIG] || {}, v = en in own ? own[en] : TABLE.all[en];
  if (v === undefined) { missing.add(en); return en; }
  used.add(en); given.push(v);
  return v;
}
// a value that differs by language, for text sizes and places
export const per = (en, tr) => (LANG === "tr" ? tr : en);
// Stops the build when a text , was never sent through txt(), or is no longer used.
function checkTexts(html) {
  if (!TABLE) return;
  const bad = [...missing].map((s) => `no translation: ${s}`);
  for (const s of Object.keys(TABLE[FIG] || {})) if (!used.has(s)) bad.push(`translation not used: ${s}`);
  const [, markup, script] = html.match(/<body>([\s\S]*?)<script>([\s\S]*)<\/script>/);
  const ok = (s) => given.some((g) => g.includes(s));
  const seen = [...markup.replace(/<[^>]*>/g, "\n").split("\n"), ...[...markup.matchAll(/(?:aria-label|aria-valuetext|title|alt)="([^"]*)"/g)].map((m) => m[1])];
  for (const s of seen.map((v) => v.trim())) if (/\p{L}{4}/u.test(s) && !ok(s)) bad.push(`text not sent through txt(): ${s}`);
  for (const [, s] of script.replace(/^\s*\/\/.*$/gm, "").replace(/class="[^"]*"|\(prefers-[^)]*\)/g, "").matchAll(/"([^"\n]*)"/g)) if (/^[^<=]*\p{L}{2}[,.:]? \p{L}{2}[^<=]*$/u.test(s) && !ok(s)) bad.push(`script text not sent through txt(): ${s}`);
  if (bad.length) throw new Error(`${FIG}, language ${LANG}:\n  ${bad.join("\n  ")}`);
}
export const SHARED = readFileSync(join(HERE, "shared.mjs"), "utf8").replace(/^export /gm, "");

export function tools(P) {
  const at = (p) => k.iso(p, P);
  const S = (paths, style) => k.solidSvg(paths, style);
  const L = (d, style) => k.lineSvg(d, style);
  const D = (pts, style) => k.dotsSvg(pts.map(at), style);
  const X = (o) => G.frameOf(o, [1, 0, 0], [0, 1, 0], [0, 0, 1]);
  const Z = (o) => G.frameOf(o, [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  const Y = (o) => G.frameOf(o, [0, 1, 0], [1, 0, 0], [0, 0, 1]);
  const turn = (prof, F, o = {}) => S(G.solidOf(prof, F, P), o);
  const box = (x, y, z, w, d, h, o = {}) => S(k.slabOf({ x, y, w, d, r: o.r ?? 1.5 }, z, h, P, 4, o.bevel ?? 0.6), { tone: "mid", ...o });
  const cyl = (x, y, z, r, h, o = {}) => S(k.cylinder(x, y, r, z, h, P, o.steps ?? 36, o.bevel ?? 0), { tone: "mid", ...o });
  const pr = (axis, poly, a, b, o = {}) => M.prism(axis, poly, a, b, P, { tone: "mid", ...o });
  // text and flat art on the +y face at depth y: local units are world units, v runs down
  const faceY = (x, y, z) => { const o = at([x, y, z]), a = at([x + 1, y, z]), b = at([x, y, z - 1]); return `matrix(${[a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]].map((v) => +v.toFixed(3)).join(" ")})`; };
  const faceX = (x, y, z) => { const o = at([x, y, z]), a = at([x, y - 1, z]), b = at([x, y, z - 1]); return `matrix(${[a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]].map((v) => +v.toFixed(3)).join(" ")})`; };
  const top = (x, y, z) => k.topMatrix([x, y], z, P, "x");
  const text = (m, s, o = {}) => `<text class="ft ${o.cls || ""}" data-tone="${o.tone || "mid"}" transform="${m}" font-size="${o.size || 5}" text-anchor="${o.anchor || "middle"}">${s}</text>`;
  const screw = (x, y, z, r = 2.4) => L(k.ring(x, y, r, z, P, 18), { tone: "lo", className: "fine" }) + L(k.lineOnTop([x - r * 0.72, y - r * 0.68], [x + r * 0.72, y + r * 0.68], z, P), { tone: "lo", className: "fine" });
  // binding post: hex nut, metal stem, coloured knurled cap
  const post = (x, y, z, cls, s = 1) => cyl(x, y, z, 4.6 * s, 2 * s, { steps: 6, bevel: 0 }) + cyl(x, y, z + 2 * s, 2 * s, 3 * s, { crease: "none" }) + cyl(x, y, z + 5 * s, 4.2 * s, 6 * s, { className: cls, bevel: 0.7 }) + L(k.knurl(x, y, 4.2 * s, z + 5 * s, z + 11 * s, 22, P, 0), { tone: "faint", className: "fine" }) + D([[x, y, z + 11 * s]], { size: 0.6 });
  const base = (B, h, { foot = 6, ruler } = {}) => {
    const out = [`<path class="iso-halo" d="${k.haloOf(B, -h - foot, h, P)}"/>`];
    for (const [x, y] of [...k.corners(B, 20)].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P)))
      out.push(cyl(x, y, -h - foot, 9, 2, { tone: "lo" }), cyl(x, y, -h - foot + 2, 7, foot - 2, {}));
    out.push(S(k.slabOf(B, -h, h, P, 9, 1.8), { tone: "hi", crease: "lo", inner: L(k.sideSeam(B, -h + 3, P, 9), { tone: "faint" }) }));
    out.push(L(k.planOutline(k.insetPlan(B, 6), 0, P, 9), { tone: "faint" }));
    for (const [x, y] of k.corners(B, 12)) out.push(screw(x, y, 0, 3));
    return out.join("");
  };
  // upright panel meter, face on +y. Needle is one <g data-needle> turned by rotate() in face units.
  const meter = ({ x, y, z = 0, w, d, h, r, sweep = 45, n = 10, every = 5, labels = [], unit = "V", cx = x + w / 2, cz = z + h * 0.24, arcs = "", id = "needle", start = -sweep }) => {
    const F = y + d, out = [];
    out.push(box(x - 4, y - 3, z, w + 8, d + 9, 5, { r: 2.5, tone: "mid" }));
    out.push(D([[x - 0.5, F + 3, z + 5], [x + w + 0.5, F + 3, z + 5]], { size: 0.7 }));
    out.push(pr("y", M.rrect(x, z + 5, w, h - 5, 5), y, F, { tone: "hi", crease: "lo" }));
    const wx = x + 5, wz = cz + 3.5, ww = w - 10, wh = z + h - 5 - wz;
    out.push(pr("y", M.rrect(wx - 1.6, wz - 1.6, ww + 3.2, wh + 3.2, 3.4), F, F + 1.6, { tone: "mid" }));
    out.push(`<path class="dialface" d="${M.line3(M.rrect(wx, wz, ww, wh, 2.4).map(([a, b]) => [a, F + 1.6, b]), P, true)}"/>`);
    const arc = (rr, a0, a1) => { const p = []; for (let i = 0; i <= 28; i++) { const a = (a0 + ((a1 - a0) * i) / 28) * M.RAD; p.push([Math.sin(a) * rr, -Math.cos(a) * rr]); } return p; };
    let art = `<path class="iso-line" data-tone="hi" d="${M.pathD(arc(r, -sweep, sweep).map(([a, b]) => [a, b]))}"/>`;
    const tick = (a, a0, a1) => `M${(Math.sin(a * M.RAD) * a0).toFixed(2)} ${(-Math.cos(a * M.RAD) * a0).toFixed(2)}L${(Math.sin(a * M.RAD) * a1).toFixed(2)} ${(-Math.cos(a * M.RAD) * a1).toFixed(2)}`;
    let mi = "", ma = "";
    for (let i = 0; i <= n; i++) { const a = -sweep + (2 * sweep * i) / n; if (i % every) mi += tick(a, r, r + 2.6); else ma += tick(a, r, r + 5); }
    art += `<path class="iso-line fine" data-tone="mid" data-free="end" d="${mi}"/><path class="iso-line" data-tone="hi" data-free="end" d="${ma}"/>${arcs}`;
    for (const [t, a] of labels) art += `<text class="ft" data-tone="hi" font-size="7" text-anchor="middle" x="${(Math.sin(a * M.RAD) * (r - 7.4)).toFixed(2)}" y="${(-Math.cos(a * M.RAD) * (r - 7.4) + 2.4).toFixed(2)}">${t}</text>`;
    art += `<text class="ft" data-tone="hi" font-size="8.5" font-weight="700" text-anchor="middle" x="0" y="${(-r * 0.47).toFixed(1)}">${unit}</text>`;
    const m = faceY(cx, F + 1.7, cz);
    const clip = `cp${id}`;
    out.push(`<clipPath id="${clip}"><path d="${M.line3(M.rrect(wx, wz, ww, wh, 2.4).map(([a, b]) => [a, F + 1.7, b]), P, true)}"/></clipPath>`);
    out.push(`<g transform="${m}">${art}</g>`);
    out.push(`<g clip-path="url(#${clip})"><g transform="${m}"><g data-needle="${id}" transform="rotate(${start})"><path class="needle-sh" d="M1.4 1L1.4 ${-r - 1}"/><path class="needle" d="M0 0L0 ${-(r + 3.4)}"/></g></g></g>`);
    out.push(`<path class="glint" d="${M.line3([[wx + ww * 0.1, F + 1.8, wz + wh], [wx + ww * 0.22, F + 1.8, wz + wh], [wx + ww * 0.06, F + 1.8, wz], [wx, F + 1.8, wz], [wx, F + 1.8, wz + wh * 0.42]], P, true)}"/>`);
    out.push(turn([[0, 4.4], [1.6, 4.4], [2.2, 3.6]], Y([cx, F, (z + 5 + wz) / 2 - 0.4]), { tone: "mid" }));
    const q = (z + 5 + wz) / 2 - 0.4;
    out.push(L(M.line3([[cx - 3, F + 2.2, q - 2], [cx + 3, F + 2.2, q + 2]], P), { tone: "mid" }));
    for (const sx of [x + 6, x + w - 6]) out.push(turn([[0, 1.8], [0.8, 1.8]], Y([sx, F, q]), { tone: "lo", className: "fine" }));
    return out.join("");
  };
  // 9 V style block battery in a tray with a clip on top: used by the Round 2 figures
  const battery = ({ x, y, w = 44, d = 28, h = 56, label = "6 V" }) => {
    let s = box(x - 5, y - 5, 0, w + 10, d + 10, 7, { r: 4, tone: "mid" });
    s += pr("y", M.rrect(x, 7, w, h, 3), y, y + d, { tone: "hi", crease: "lo", cls: "m-black" });
    const f = y + d, a = h * 0.32, b = h * 0.8;
    s += `<path class="bat-band" d="${M.line3([[x, f, a], [x + w, f, a], [x + w, f, b], [x, f, b]], P, true)}"/><path class="bat-side" d="${M.line3([[x + w, y, a], [x + w, f, a], [x + w, f, b], [x + w, y, b]], P, true)}"/>`;
    s += text(faceY(x + w / 2, f, a + (b - a) * 0.22), label, { size: 19, cls: "bat-t" });
    s += text(faceY(x + 9, f, h - 3.5), "+", { size: 10, cls: "bat-pm" }) + text(faceY(x + w - 9, f, h - 3.5), "&#8722;", { size: 10, cls: "bat-pm" });
    s += cyl(x + 11, y + d / 2, h + 7, 5, 3, { className: "m-brass" }) + cyl(x + w - 11, y + d / 2, h + 7, 6, 3, { className: "m-brass", steps: 6 });
    s += box(x + 2, y + 4, h + 10, w - 4, d - 8, 5, { r: 4, className: "m-black", tone: "hi", bevel: 0.8 });
    return s;
  };
  return { battery, P, at, S, L, D, X, Y, Z, turn, box, cyl, pr, faceY, faceX, top, text, screw, post, base, meter, k, G, M };
}

// Shared start of the live scripts of the Round 2 figures, and the CSS they have in common.
export const LIVE = `
var q=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches,seen=true;
var live=q("[data-live]"),liveT=0;
function put(k,t){var e=q('[data-r="'+k+'"]');if(e&&e.textContent!==t)e.textContent=t}
function say(t,ms){clearTimeout(liveT);liveT=setTimeout(function(){live.textContent=typeof t==="function"?t():t},ms==null?900:ms)}
function shift(v){var a=pt(v,P),b=pt([0,0,0],P);return "translate("+(a[0]-b[0]).toFixed(2)+" "+(a[1]-b[1]).toFixed(2)+")"}
var raf=0,last=0;
function run(){if(!raf&&seen)raf=requestAnimationFrame(tick)}
function tick(ms){var dt=last?Math.min((ms-last)/1000,.05):.016;last=ms;raf=0;if(step(dt)&&seen)raf=requestAnimationFrame(tick);else last=0}
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;if(seen)run()}).observe(q(".stage"));
`;
export const SIDE = `
.side .stage>svg{left:0;width:100%}.side .read{position:absolute;left:0;top:0;display:grid;grid-template-columns:1fr;gap:8px;pointer-events:none}
.msg{position:absolute;right:0;top:0;margin:0;font-size:14px;line-height:1.25;color:var(--mute);max-width:170px;text-align:right;pointer-events:none}input[type=range]:focus-visible{outline-offset:-3px}.sl i{font-style:normal}[hidden]{display:none!important}
.bat-band{fill:#c9402a}.bat-side{fill:#9c3020}html[data-theme=dark] .bat-band{fill:#c04a34}html[data-theme=dark] .bat-side{fill:#8e3625}.ft.bat-t,.ft.bat-pm{fill:#fff}
@media(max-width:520px){.side .read{gap:2px}.side .read dt{line-height:1.1}.side .read dd{line-height:1.05}.msg{font-size:11.5px;max-width:92px}}`;
export const cell = (t, s, key, v) => `<div><dt><span class="l">${t}</span><span class="s">${s}</span></dt><dd data-r="${key}">${v}</dd></div>`;

// ---- colour classes: a base colour becomes a full tone set in each theme
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return "#" + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
const set = (c, dark) => { const ink = dark ? "#050b12" : "#10243a"; const s = dark ? [0.52, 0.38, 0.24, 0.1] : [0.34, 0.22, 0.1, 0]; return `--anatomy-paper:${c};--anatomy-face:${c};--anatomy-top:${mix(c, "#ffffff", dark ? 0.1 : 0.22)};--anatomy-lit-top:${mix(c, "#ffffff", 0.3)};--anatomy-lit-shade:${c};${s.map((v, i) => `--anatomy-shade-${i}:${mix(c, ink, v)}`).join(";")};--anatomy-faint:${mix(c, ink, dark ? 0.6 : 0.4)};--anatomy-lo:${mix(c, ink, dark ? 0.7 : 0.6)}`; };
const COL = { red: ["#c9402a", "#e0604a"], blue: ["#2f7fa3", "#4e9fc4"], black: ["#3b4a58", "#33434f"], film: ["#8fc4da", "#5fa3c0"], brown: ["#7a4a28", "#a06a42"], green: ["#2e8b4a", "#3f9f5c"], orange: ["#ee7d16", "#ee8a30"], gold: ["#c0922a", "#c99b38"], brass: ["#d9b564", "#b8954a"], copper: ["#c9794a", "#c47a50"], alu: ["#cfd8de", "#9fb0bc"], nichrome: ["#8d8a86", "#7b7a78"], ceramic: ["#f7f4ec", "#c9d2d6"], glass: ["#bfe0ec", "#3f7f9a"], iron: ["#6b7f90", "#50677a"], wood: ["#c79a63", "#7d5a38"], bakelite: ["#5b3a2c", "#4a3026"] };
const colours = (used) => used.map((n) => `.m-${n}{${set(COL[n][0], false)}}html[data-theme=dark] .m-${n}{${set(COL[n][1], true)}}`).join("\n") + `\nhtml[data-theme=dark] [class*="m-"]{--anatomy-hi:#dbe7ee;--anatomy-mid:#0b1722}[class*="m-"]{--anatomy-mid:#33485b}`;
export function page({ file, title, css = "", body, script, used = [], transparent = false }) {
  const fonts = LANG === "en" ? "../vendor/fonts" : "../../vendor/fonts";
  const html = `<!doctype html>
<html lang="${LANG}" class="iso" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<script>if(/[?&]light\\b/.test(location.search))document.documentElement.dataset.theme="light"</script>
<style>
@font-face{font-family:Atkinson;src:url(${fonts}/atkinson-hyperlegible-next-latin-wght-normal.woff2) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:Barlow;src:url(${fonts}/barlow-semi-condensed-latin-600-normal.woff2) format("woff2");font-weight:600;font-display:swap}${per("", `
@font-face{font-family:Atkinson;src:url(${fonts}/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2) format("woff2");font-weight:200 800;font-display:swap;unicode-range:U+0100-0130,U+0132-02BA}
@font-face{font-family:Barlow;src:url(${fonts}/barlow-semi-condensed-latin-ext-600-normal.woff2) format("woff2");font-weight:600;font-display:swap;unicode-range:U+0100-0130,U+0132-02BA}
@font-face{font-family:Barlow;src:url(${fonts}/barlow-semi-condensed-latin-700-normal.woff2) format("woff2");font-weight:700;font-display:swap}
@font-face{font-family:Barlow;src:url(${fonts}/barlow-semi-condensed-latin-ext-700-normal.woff2) format("woff2");font-weight:700;font-display:swap;unicode-range:U+0100-0130,U+0132-02BA}`)}
html{color-scheme:light;--page:${transparent ? "transparent" : "#eef5f8"};--ink:#10243a;--mute:#4a5f72;--line:#8aa3b3;--act:#125a78;--act-ink:#fff;--v:#125a78;--i:#b8301c;--ctl:#fff;
--anatomy-paper:#f4f9fb;--anatomy-face:#fff;--anatomy-top:#fff;--anatomy-shade-0:#aebfca;--anatomy-shade-1:#c3d2db;--anatomy-shade-2:#dae5eb;--anatomy-shade-3:#ebf2f6;--anatomy-lit-top:#fff;--anatomy-lit-shade:#e4eef3;--anatomy-hi:#1c3046;--anatomy-mid:#4f667a;--anatomy-lo:#8297a6;--anatomy-faint:#b9c9d3;--anatomy-lit:#10243a;--anatomy-halo:#10243a;--anatomy-halo-opacity:.26;--anatomy-dot:#10243a;--anatomy-weight:.8px;--dial:#fffdf6}
html[data-theme=dark]{color-scheme:dark;--page:${transparent ? "transparent" : "#172838"};--ink:#e8f0f5;--mute:#a9bccb;--line:#5d788b;--act:#8fd0ea;--act-ink:#0b1a26;--v:#8fd0ea;--i:#ff9d80;--ctl:#0f1c29;
--anatomy-paper:#1b3040;--anatomy-face:#24404f;--anatomy-top:#2b4557;--anatomy-shade-0:#0d1a25;--anatomy-shade-1:#13222f;--anatomy-shade-2:#1a2d3c;--anatomy-shade-3:#223a4b;--anatomy-lit-top:#3a5a6e;--anatomy-lit-shade:#294556;--anatomy-hi:#d3e2ea;--anatomy-mid:#8ba4b4;--anatomy-lo:#5b7789;--anatomy-faint:#3b5567;--anatomy-lit:#fff;--anatomy-halo:#03080d;--anatomy-halo-opacity:.55;--anatomy-dot:#e8f0f5;--dial:#0f1c29}
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:var(--page)}
body{color:var(--ink);font:400 15px/1.35 Atkinson,system-ui,-apple-system,"Segoe UI",sans-serif}
button,input{font:inherit;color:inherit}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.iso-svg{display:block;width:100%;height:100%;overflow:visible}.iso-svg path,.iso-svg circle{vector-effect:non-scaling-stroke}
.iso-fill,.iso-shade,.iso-top{stroke:none}.iso-fill{fill:var(--anatomy-paper)}.iso-top{fill:var(--anatomy-top)}
.iso-solid[data-lit]>.iso-fill{fill:var(--anatomy-face)}.iso-solid[data-lit]>.iso-top{fill:var(--anatomy-lit-top)}.iso-solid[data-lit]>.iso-edge{stroke:var(--anatomy-lit);stroke-width:1.3}
${[0, 1, 2, 3].map((i) => `.iso-shade[data-shade="${i}"]{fill:var(--anatomy-shade-${i})}.iso-solid[data-seamless]>.iso-shade[data-shade="${i}"]{stroke:var(--anatomy-shade-${i});stroke-width:.4}`).join("")}
.iso-solid[data-seamless]>.iso-top{stroke:var(--anatomy-top);stroke-width:.4}.iso-halo{fill:var(--anatomy-halo);filter:blur(8px);opacity:var(--anatomy-halo-opacity);transform:translateY(5px)}
.iso-line{fill:none;stroke:var(--anatomy-lo);stroke-width:var(--anatomy-weight);stroke-linecap:round;stroke-linejoin:round}
${["hi", "mid", "lo", "faint", "lit"].map((t) => `.iso-line[data-tone=${t}]{stroke:var(--anatomy-${t})}`).join("")}
.iso-dots circle{fill:var(--anatomy-dot);opacity:.55}
.ft{font-family:Barlow,"Arial Narrow",system-ui,sans-serif;font-weight:600;fill:var(--anatomy-mid);user-select:none}.ft[data-tone=hi]{fill:var(--anatomy-hi)}.ft[data-tone=lo]{fill:var(--anatomy-lo)}
.iso-svg .cable path{fill:none;vector-effect:none;stroke-linejoin:round;stroke-linecap:butt}.cb-ink{stroke:var(--anatomy-hi)}.cb-body{stroke:var(--w,var(--anatomy-shade-2))}.cb-shine{stroke:#fff;opacity:.4}
.w-red{--w:#c9402a}.w-blue{--w:#2f7fa3}.w-black{--w:#46586a}html[data-theme=dark] .w-red{--w:#d9583f}html[data-theme=dark] .w-blue{--w:#4797bb}html[data-theme=dark] .w-black{--w:#5a7083}html[data-theme=dark] .cb-ink{stroke:#0a141d}html[data-theme=dark] .cb-shine{opacity:.25}
.iso-svg .cable .cb-flow{stroke:#fff6c9;stroke-dasharray:3 13;stroke-linecap:round;opacity:0}
.dialface{fill:var(--dial);stroke:var(--anatomy-mid);stroke-width:.8}.needle{fill:none;stroke:var(--i);stroke-width:2.2;stroke-linecap:round}.needle-sh{fill:none;stroke:var(--anatomy-hi);opacity:.18;stroke-width:2}.glint{fill:#fff;opacity:.16}html[data-theme=dark] .glint{opacity:.05}
:focus-visible{outline:3px solid var(--act);outline-offset:2px}
.card{height:100%;display:flex;flex-direction:column;padding:10px 14px 12px;overflow:hidden}
.stage{flex:1;min-height:0;position:relative}.stage>svg{position:absolute;inset:0}
.read{display:flex;gap:4px 22px;margin:0;justify-content:space-between}.read>div{min-width:0}.read dt{font-size:13px;color:var(--mute);line-height:1.2}.read dd{margin:0;font:600 23px/1.15 Barlow,"Arial Narrow",system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap}
.ctl{display:flex;gap:8px 14px;align-items:flex-end;flex-wrap:nowrap}.sl{flex:1;min-width:0;display:block}.sl span{display:flex;justify-content:space-between;gap:8px;font-size:14px;line-height:1.2;white-space:nowrap}.sl b{font-variant-numeric:tabular-nums}
input[type=range]{display:block;width:100%;height:44px;margin:0;accent-color:var(--act);cursor:pointer;background:transparent;-webkit-appearance:none;appearance:none;border-radius:6px}
input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:var(--line)}input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:var(--line)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-10px;border-radius:50%;background:var(--act);border:3px solid var(--ctl)}input[type=range]::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:var(--act);border:3px solid var(--ctl)}
.b{min-height:44px;min-width:44px;padding:6px 14px;border:2px solid var(--act);border-radius:8px;background:var(--ctl);color:var(--act);font-weight:600;line-height:1.15;cursor:pointer;touch-action:manipulation}.b.on,.b[aria-pressed=true]{background:var(--act);color:var(--act-ink)}.b[disabled]{opacity:.65;cursor:default}
fieldset{border:0;margin:0;padding:0;min-width:0}legend{font-size:14px;padding:0;margin-bottom:4px;line-height:1.2}.seg{display:flex;gap:4px}
.note{margin:0;font-size:13px;color:var(--mute);line-height:1.25}
.s{display:none}
@media(max-width:520px){.fine{display:none}.card{padding:6px 8px 6px}.read{gap:2px 8px}.read dt{font-size:11.5px}.read dd{font-size:15.5px}.ctl{gap:4px 8px}.sl span,legend{font-size:12px}.b{padding:3px 6px;font-size:12.5px}.l{display:none}.s{display:inline}.note{display:none}html{--anatomy-weight:.55px}.needle{stroke-width:1.6}}
${colours(used)}
${css}
</style>
</head>
<body>
${body}
<script>
(function(){
${script}
})();
</script>
</body>
</html>
`;
  checkTexts(html);
  const dir = LANG === "en" ? "" : LANG;
  mkdirSync(join(HERE, "..", dir), { recursive: true });
  writeFileSync(join(HERE, "..", dir, file), html);
  console.log("wrote", join(dir, file), Math.round(html.length / 1024) + " KB");
}
