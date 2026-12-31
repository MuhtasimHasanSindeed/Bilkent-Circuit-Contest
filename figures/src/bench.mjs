import { k, G, M, tools, page, txt, per, SHARED } from "./lib.mjs";
const W = 700, H = 500;
const B = { x: -152, y: -96, w: 304, d: 186, r: 12 };
const P = k.fitProjection([...k.boxCorners(B, -18, 0), [-128, -76, 82], [-86, -76, 82], [-40, -84, 88], [60, -84, 88], [-88, 40, 78]], W, H, { pad: 12, azimuth: 53, elevation: 33 });
P.origin[1] -= 8;
const T = tools(P);
const { S, L, D, X, Y, Z, turn, box, cyl, pr, faceY, text, screw, post, base, meter, top } = T;
const items = [];
const put = (key, svg) => items.push({ key: Array.isArray(key) ? M.dep(key, P) : key, svg });
const floor = [];
const R = 1.7, FZ = 1.8;
// route: floor legs drawn first (nothing stands under them); a riser is its own piece
const at = {};
function wire(cls, flow, floorPts, risers = []) {
  // risers: [{pts, key, end: "start"|"end"}]
  let s = 0;
  const order = [];
  let fp = floorPts.map((p) => [...p]);
  const st = risers.find((r) => r.end === "start"), en = risers.find((r) => r.end === "end");
  const toward = (p, q, by) => G.add3(p, G.mul3(G.unit3(G.sub3(q, p)), by));
  if (st) { const p = fp[0], e = toward(p, fp[1], 6); order.push({ ...st, pts: G.fillet([...st.pts, e], 4) }); fp[0] = toward(p, fp[1], 5); }
  order.push({ pts: fp, floor: true });
  if (en) { const n = fp.length, p = fp[n - 1], e = toward(p, fp[n - 2], 6); order.push({ ...en, pts: G.fillet([e, ...en.pts], 4) }); fp[n - 1] = toward(p, fp[n - 2], 5); }
  for (const o of order) {
    const svg = M.cable(o.pts, R, P, { cls, flow, at: s });
    s += M.len2(o.pts, P);
    if (o.floor) floor.push(svg); else put(o.key, svg);
  }
}
const bend = (pts, r = 9) => G.fillet(pts, r);

// ---------- battery (9 V block in a tray, clip on top)
const bx = -132, by = -78;
{
  let s = box(bx - 5, by - 5, 0, 58, 40, 7, { r: 4, tone: "mid" });
  s += screw(bx - 1, by + 31, 7, 1.6) + screw(bx + 49, by + 31, 7, 1.6);
  s += pr("y", M.rrect(bx, 7, 48, 62, 3), by, by + 30, { tone: "hi", crease: "lo", cls: "m-black" });
  const f = by + 30;
  s += `<path class="bat-band" d="${M.line3([[bx, f, 26], [bx + 48, f, 26], [bx + 48, f, 56], [bx, f, 56]], P, true)}"/><path class="bat-side" d="${M.line3([[bx + 48, by, 26], [bx + 48, f, 26], [bx + 48, f, 56], [bx + 48, by, 56]], P, true)}"/>`;
  s += text(faceY(bx + 24, f, 33.5), "9 V", { size: 21, cls: "bat-t" });
  s += text(faceY(bx + 9, f, 60), "+", { size: 10, cls: "bat-pm" }) + text(faceY(bx + 39, f, 60), "&#8722;", { size: 10, cls: "bat-pm" });
  s += L(M.line3([[bx, f, 13], [bx + 48, f, 13], [bx + 48, by, 13]], P), { tone: "mid", className: "fine" });
  s += cyl(bx + 12, by + 15, 69, 5, 3, { className: "m-brass" }) + cyl(bx + 36, by + 15, 69, 6, 3, { className: "m-brass", steps: 6 });
  s += box(bx + 2, by + 4, 72, 46, 22, 5, { r: 4, className: "m-black", tone: "hi", bevel: 0.8 });
  s += L(k.ring(bx + 12, by + 15, 5.2, 77, P, 24) + k.ring(bx + 36, by + 15, 5.2, 77, P, 24), { tone: "faint" });
  put([bx + 24, by + 15, 30], s);
}
// ---------- double throw knife switch
const sy = 40, hx = -88, reach = 33, hz = 17;
const SWK = M.dep([hx, sy, 10], P);
{
  let s = box(hx - 47, sy - 21, 0, 94, 42, 8, { r: 5, tone: "hi", crease: "lo", bevel: 1, className: "" });
  s += L(k.planOutline({ x: hx - 43.5, y: sy - 17.5, w: 87, d: 35, r: 3 }, 8, P, 5), { tone: "faint" });
  for (const x of [hx - reach, hx, hx + reach]) {
    s += box(x - 5.5, sy - 17, 8, 11, 23, 1.6, { r: 1.5, className: "m-brass", bevel: 0 });
    s += cyl(x, sy - 12.5, 9.6, 3.6, 2.4, { className: "m-brass" }) + L(k.lineOnTop([x - 2.8, sy - 14.7], [x + 2.8, sy - 10.3], 12, P), { tone: "lo", className: "fine" });
  }
  s += box(hx - 5.5, sy + 4, 8, 11, 13.5, 1.6, { r: 1.5, className: "m-brass", bevel: 0 }) + cyl(hx, sy + 13, 9.6, 3.6, 2.4, { className: "m-brass" });
  const ear = (x, w) => M.rrect(x - w, 9.6, 2 * w, 13, 2.4);
  const clip = (x) => [[x - 5, 9.6], [x + 5, 9.6], [x + 5, 17], [x + 3.4, 23], [x - 3.4, 23], [x - 5, 17]];
  for (const [x, p] of [[hx - reach, clip(hx - reach)], [hx, ear(hx, 5)], [hx + reach, clip(hx + reach)]]) s += pr("y", p, sy - 4.6, sy - 2.4, { cls: "m-brass" });
  s += `<g data-blade></g>`;
  let f = "";
  for (const [x, p] of [[hx - reach, clip(hx - reach)], [hx, ear(hx, 5)], [hx + reach, clip(hx + reach)]]) f += pr("y", p, sy + 2.4, sy + 4.6, { cls: "m-brass" });
  f += turn([[0, 3.2], [1.6, 3.2], [2, 2.6]], Y([hx, sy + 4.6, hz]), { className: "m-brass" });
  f += text(top(hx - reach, sy + 14.5, 8), txt("CHARGE"), { size: 5.8, tone: "hi", cls: "fine" }) + text(top(hx + reach, sy + 14.5, 8), txt("DISCHARGE"), { size: 5.8, tone: "hi", cls: "fine" });
  put(SWK, `<g data-switch>${s}${f}</g>`);
}
// ---------- resistor on ceramic standoffs
const rx0 = -10, rx1 = 66, ry = 40, rz = 31;
{
  const stand = (x) => {
    let s = box(x - 8, ry - 9, 0, 16, 18, 3, { r: 2 });
    s += turn([[0, 6.6], [3, 6.6], [3.6, 5.2], [6, 5.2], [6.6, 6.6], [9, 6.6], [9.6, 5.2], [12, 5.2], [12.6, 6.6], [15, 6.6], [15.6, 5.2], [19, 5.2]], Z([x, ry, 3]), { className: "m-ceramic", crease: "faint" });
    s += cyl(x, ry, 22, 6, 2.4, { className: "m-brass", steps: 6 }) + cyl(x, ry, 24.4, 3, rz - 24.4 - 1.4, { className: "m-brass" });
    return s;
  };
  put([rx0, ry, 14], stand(rx0));
  const F = X([0, ry, rz]);
  const rod = (a, b) => turn([[a, 1.4], [b, 1.4]], F, { className: "m-alu", crease: "none" });
  const prof = (x) => 9 + 2.6 * (1 / (1 + Math.exp((x - 17) / 1.3)) + 1 / (1 + Math.exp((43 - x) / 1.3)));
  const knots = [[4, 6.5, 1], [4.6, 9.2, 1], [6, 11, 1], [8, 11.6, 1]];
  for (let x = 11; x <= 49; x += 1.5) knots.push([x, prof(x), 1]);
  knots.push([52, 11.6, 1], [54, 11, 1], [55.4, 9.2, 1], [56, 6.5, 1]);
  let s = rod(rx0 - 5, 4) + turn(knots, F, { className: "m-film", tone: "hi" });
  // 15 k ohm: brown, green, orange, gold
  for (const [x, w, c] of [[9, 4.4, "brown"], [19.5, 4.4, "green"], [27.5, 4.4, "orange"], [48, 4, "gold"]]) {
    const r = (x) => prof(x) + 0.15;
    s += S(G.bandOfProfile([[x, r(x)], [x + w, r(x + w)]], F, P, {}), { className: "m-" + c, tone: "mid", crease: "none" });
  }
  s += rod(56, rx1 + 5);
  for (const x of [rx0, rx1]) if (x === rx0) s = turn([[-3, 3], [3, 3]], X([x, ry, rz]), { className: "m-brass" }) + s;
  put([28, ry, rz], s);
  put([rx1, ry, 14], stand(rx1));
  put([rx1 + 1, ry, rz + 2], turn([[-3, 3], [3, 3]], X([rx1, ry, rz]), { className: "m-brass" }));
}
// ---------- capacitor on its block
const cx = 116, cy = -30, cr = 21;
{
  let s = box(cx - 27, cy - 26, 0, 54, 76, 8, { r: 5, tone: "hi", crease: "lo", bevel: 1 });
  s += L(k.planOutline({ x: cx - 24, y: cy - 23, w: 48, d: 70, r: 3 }, 8, P, 5), { tone: "faint" });
  for (const x of [cx - 13, cx + 13]) s += box(x - 3, cy + 10, 8, 6, 28, 1.4, { r: 1, bevel: 0, className: "m-brass" });
  s += cyl(cx, cy, 8, cr + 3, 5, { bevel: 0.6 }) + D([[cx - 16, cy + 17.5, 13], [cx + 22, cy + 7, 13]], { size: 0.7 });
  const F = Z([cx, cy, 13]);
  s += turn([[0, cr], [6, cr]], F, { className: "m-blue", crease: "faint" }) + turn([[6, cr - 1.6], [8, cr - 1.6]], F, { className: "m-blue", crease: "none" });
  s += turn([[8, cr], [62, cr]], F, { className: "m-blue", tone: "hi", crease: "none" }) + turn([[62, cr], [65, cr - 3]], F, { className: "m-blue", tone: "hi", crease: "faint", });
  // minus stripe on the side
  const a0 = 38 * M.RAD, a1 = 66 * M.RAD, arc = (z, a, b) => Array.from({ length: 9 }, (_, i) => { const t = a + ((b - a) * i) / 8; return [cx + cr * Math.cos(t), cy + cr * Math.sin(t), z]; });
  s += `<path class="stripe" d="${M.line3([...arc(22, a0, a1), ...arc(75, a0, a1).reverse()], P, true)}"/>`;
  for (const z of [32, 48, 64]) { const t0 = 45 * M.RAD, t1 = 59 * M.RAD; s += `<path class="stripe-m" d="${M.line3(arc(z, t0, t1), P)}"/>`; }
  s += L(k.ring(cx, cy, cr - 6, 78, P, 48), { tone: "faint" });
  s += L([30, 150, 270].map((a) => k.lineOnTop([cx, cy], [cx + (cr - 6) * Math.cos(a * M.RAD), cy + (cr - 6) * Math.sin(a * M.RAD)], 78, P)).join(""), { tone: "faint" });
  put([cx, cy, 30], s);
  put([cx - 13, cy + 40, 14], post(cx - 13, cy + 38, 8, "m-black", 0.95));
  put([cx + 13, cy + 40, 14], post(cx + 13, cy + 38, 8, "m-red", 0.95));
}
// ---------- voltmeter across the capacitor
const mx = -44, my = -84, mw = 104, md = 30, mh = 88;
put([mx + mw / 2, my + 10, 30], meter({ x: mx, y: my, w: mw, d: md, h: mh, r: 53, sweep: 48, n: 20, every: 4, labels: [0, 2, 4, 6, 8, 10].map((v, i) => [v, -48 + (96 * i) / 5]), unit: "V", cz: 18 }));
const mt = [[mx + 26, "m-black"], [mx + mw - 26, "m-red"]];
for (const [x, c] of mt) { put([x, my + md + 14, 6], box(x - 7, my + md + 7, 0, 14, 14, 4, { r: 2 }) + post(x, my + md + 14, 4, c, 0.8)); }

// ---------- wires
const A = [hx - reach, sy - 12.5], C = [hx, sy + 8], Bk = [hx + reach, sy - 12.5];
const px = bx + 48, ret = -6;
const clipZ = 74.5;
wire("w-red", "a", bend([[px + 10, by + 22, FZ], [px + 10, -22, FZ], [A[0], -22, FZ], [A[0], sy - 23, FZ]]), [
  { end: "start", key: [px + 6, by + 24, 40], pts: bend([[px, by + 22, clipZ], [px + 10, by + 22, clipZ], [px + 10, by + 22, FZ]], 5) },
  { end: "end", key: SWK - 6, pts: bend([[A[0], sy - 23.4, FZ], [A[0], sy - 23, 12.5], [A[0], sy - 13, 12.5]], 3) }]);
const jx = px + 20;
wire("w-black", "-a", bend([[jx, by + 10, FZ], [jx, ret, FZ], [bx + 48 + 29, ret, FZ]]), [{ end: "start", key: [px + 6, by + 8, 40], pts: bend([[px, by + 10, clipZ], [jx, by + 10, clipZ], [jx, by + 10, FZ]], 5) }]);
const capm = [cx - 13, cy + 38], capp = [cx + 13, cy + 38];

const jd = (x, y) => floor.push(cyl(x, y, 0, 3.6, 4.2, { className: "m-brass" }));
const bxj = Bk[0];
const w = 21.6; // front face of the capacitor block, plus the cable
wire("w-black", "-c", bend([[bxj, ret, FZ], [81, ret, FZ], [81, 34, FZ], [capm[0], 34, FZ], [capm[0], w, FZ]], 8), [
  { end: "end", key: [capm[0], w + 6, 12], pts: bend([[capm[0], w, FZ], [capm[0], w, 12], [capm[0], capm[1] + 3, 12]], 2.5) }]);
wire("w-black", "d", [[bxj, ret, FZ], [bxj, sy - 23, FZ]], [{ end: "end", key: SWK - 6, pts: bend([[bxj, sy - 23.4, FZ], [bxj, sy - 23, 12.5], [bxj, sy - 13, 12.5]], 3) }]);
jd(bxj, ret);
wire("w-red", "c", bend([[hx, 63.4, FZ], [hx, 76, FZ], [rx0, 76, FZ], [rx0, 53, FZ]], 9), [
  { end: "start", key: SWK + 6, pts: bend([[hx, sy + 13, 12.5], [hx, 63, 12.5], [hx, 63.4, FZ]], 3) },
  { end: "end", key: [rx0, 53, 14], pts: bend([[rx0, 53, FZ], [rx0, 53, 23.4], [rx0, ry + 5, 23.4]], 4) }]);
wire("w-red", "c", bend([[rx1, 53, FZ], [rx1, 66, FZ], [capp[0], 66, FZ], [capp[0], w, FZ]], 9), [
  { end: "start", key: [rx1, 53, 14], pts: bend([[rx1, ry + 5, 23.4], [rx1, 53, 23.4], [rx1, 53, FZ]], 4) },
  { end: "end", key: [capp[0], w + 6, 12], pts: bend([[capp[0], w, FZ], [capp[0], w, 12], [capp[0], capp[1] + 3, 12]], 2.5) }]);
const my2 = my + md + 14;
wire("w-black", "", [[mt[0][0], my2 + 9, FZ], [mt[0][0], ret, FZ]], [{ end: "start", key: [mt[0][0], my2 + 12, 5], pts: bend([[mt[0][0], my2 + 3, 7], [mt[0][0], my2 + 9, 7], [mt[0][0], my2 + 9, FZ]], 2.5) }]);
jd(mt[0][0], ret);
wire("w-red", "", bend([[mt[1][0], my2 + 9, FZ], [mt[1][0], my2 + 21, FZ], [73, my2 + 21, FZ], [73, -63, FZ], [147, -63, FZ], [147, capp[1], FZ]], 6), [
  { end: "start", key: [mt[1][0], my2 + 12, 5], pts: bend([[mt[1][0], my2 + 3, 7], [mt[1][0], my2 + 9, 7], [mt[1][0], my2 + 9, FZ]], 2.5) },
  { end: "end", key: [145, capp[1], 12], pts: bend([[147, capp[1], FZ], [147, capp[1], 12], [capp[0] + 3, capp[1], 12]], 2.5) }]);
// nameplate and ruler on the bench front
const plate = { x: 0, y: 60, w: 54, d: 22, r: 2 };
let furniture = S(k.slabOf(plate, 0, 1.2, P, 4), { tone: "mid", crease: "none" });
furniture += text(top(27, 69.4, 1.2), "15 k\u03a9 \u00d7 100 \u00b5F", { size: 7.4, tone: "hi" }) + text(top(27, 78.2, 1.2), "= 1.5 s", { size: 7.4, tone: "hi" });
furniture += D([[3, 71, 1.2], [51, 71, 1.2]], { size: 0.8 });

items.sort((a, b) => a.key - b.key);
const body = base(B, 12) + furniture + floor.join("") + items.map((i) => i.svg).join("");
const label = txt("A circuit on a bench: a 9 volt battery, a double throw knife switch, a 15 kilohm resistor on ceramic posts, a 100 microfarad capacitor, and a needle voltmeter across the capacitor.");
const svg = k.figureSvg({ width: W, height: H, label, body }).replace("<svg", '<svg preserveAspectRatio="xMidYMid meet"');
const html = `<main class="iso-plate bench"><div class="stage">${svg}</div>
<button class="go" type="button" aria-pressed="false"><svg viewBox="0 0 30 24" width="30" height="24" aria-hidden="true"><circle cx="15" cy="18" r="3"/><path d="M3 18h3M24 18h3"/><path class="lv" d="M15 18L4 10"/></svg><span>${txt("Flip the switch")}</span></button>
<div class="rd" data-readout><b data-v>0.0 V</b><span data-s>${txt("on the capacitor")}</span><span class="tc">${txt("time constant 1.5 s")}</span></div>
<p class="vh" aria-live="polite" data-live></p></main>`;
const css = `
.bench{position:relative;height:100%;width:100%}.bench .stage{position:absolute;inset:0}
.go{position:absolute;left:1.5%;bottom:2.5%;display:inline-flex;align-items:center;gap:9px;min-height:48px;padding:8px 18px 8px 13px;border:2px solid var(--ink);border-radius:9px;background:var(--gb);color:var(--ink);font-weight:700;font-size:16px;cursor:pointer;touch-action:manipulation}
.go svg{fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}.go .lv{transition:transform .35s;transform-origin:15px 18px}.go[aria-pressed=false] .lv{transform:rotate(108deg)}.go:hover{background:var(--gh)}
html{--gb:#fff;--gh:#e3f2f8}html[data-theme=dark]{--gb:#0f1c29;--gh:#1c3344;--act:#f2f8fb}html:not([data-theme=dark]){--act:#10243a}
.rd{position:absolute;right:2%;bottom:2.5%;text-align:right;color:var(--ink);line-height:1.25;pointer-events:none}.rd b{display:block;font:600 40px/1 Barlow,"Arial Narrow",system-ui,sans-serif;font-variant-numeric:tabular-nums}.rd span{display:block;font-size:15px}
.bat-band{fill:#c9402a}.bat-side{fill:#9c3020}html[data-theme=dark] .bat-band{fill:#d9583f}html[data-theme=dark] .bat-side{fill:#8e3625}
.ft.bat-t{fill:#fff}.ft.bat-pm{fill:#fff}.stripe{fill:#e9f4f8}.iso-svg .stripe-m{fill:none;stroke:#1c4d64;stroke-width:1.6}html[data-theme=dark] .stripe{fill:#cfe3ec}
[data-switch]{cursor:pointer}.hit{fill:transparent}
.iso-svg .cable .cb-flow[data-flow-in=""]{display:none}
@media(max-width:520px){.go{min-height:44px;padding:4px 9px 4px 6px;gap:5px;font-size:13.5px;bottom:1%;left:1%}.go svg{width:25px}.rd b{font-size:25px}.rd span{font-size:12px;line-height:1.2}.rd{bottom:1%}}
@media(prefers-reduced-motion:reduce){.go .lv{transition:none}}`;
const script = `${SHARED}
var P=${JSON.stringify(P)},HX=${hx},HZ=${hz},SY=${sy};
var E=9,TAU=1.5,UP=5,DOWN=175;
var q=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var blade=q("[data-blade]"),needle=q("[data-needle]"),go=q(".go"),vt=q("[data-v]"),st=q("[data-s]"),live=q("[data-live]");
var flows=all("[data-flow-in]");
var on=false,v0=0,t0=0,settled=true,ang=UP,from=UP,to=UP,bt=0,phase=0,last=0,raf=0,said=true;
var target=function(){return on?E:0};
var volts=function(t){return settled?target():target()+(v0-target())*Math.exp(-Math.max(0,t-t0)/TAU)};
function drawBlade(a){
  var c=[HX,HZ],t=[[-5,-2.4],[37,-2.4],[37,2.4],[-5,2.4]];
  var h=rrect(35,-4.6,30,9.2,4,3);
  var ferr=rect(33,-3.4,4,6.8);
  var o=function(cls){return {tone:"hi",crease:"faint",cls:cls}};
  var bl=prism("y",spin(t,c,a),SY-1.8,SY+1.8,P,o("m-brass"));
  var fe=prism("y",spin(ferr,c,a),SY-3.4,SY+3.4,P,o("m-brass"));
  var ha=prism("y",spin(h,c,a),SY-5,SY+5,P,o("m-red"));
  // the end of the lever nearer the viewer is painted last
  blade.innerHTML=a>90?ha+fe+bl:bl+fe+ha;
}
function show(v,i){
  needle.setAttribute("transform","rotate("+(-48+96*v/10).toFixed(2)+")");
  var s=v.toFixed(1)+" V"; if(vt.textContent!==s)vt.textContent=s;
  var w=settled?(on?"${txt("capacitor charged")}":"${txt("capacitor empty")}"):(on?"${txt("charging")}":"${txt("discharging")}"); if(st.textContent!==w)st.textContent=w;
  var g=Math.min(1,Math.abs(i)/E*2.2);
  flows.forEach(function(f){var n=f.dataset.flowIn,back=n[0]==="-",m=n.replace("-","");
    var act=m==="c"||(m==="a"&&on)||(m==="d"&&!on);
    f.style.opacity=act&&!settled&&ang===to?g.toFixed(2):0;
    f.style.strokeDashoffset=((back?1:-1)*(m==="d"?-1:1)*phase+ +f.dataset.at).toFixed(1);});
}
function frame(ms){
  var t=ms/1000,dt=last?Math.min(t-last,.05):.016; last=t;
  if(ang!==to){var p=Math.min(1,(t-bt)/.42);p=p<.5?2*p*p:1-2*(1-p)*(1-p);ang=from+(to-from)*p;if((t-bt)>=.42)ang=to;drawBlade(ang);if(ang===to){v0=pend;t0=t;settled=false}}
  var v=ang===to?volts(t):pend;
  var i=target()-v;
  if(ang===to&&!settled&&Math.abs(i)<.05){settled=true;v=target();if(!said){said=true;live.textContent=on?"${txt("Capacitor charged to 9.0 volts.")}":"${txt("Capacitor empty, 0.0 volts.")}"}}
  phase+=i/E*dt*150;
  show(v,i);
  raf=(ang!==to||!settled)?requestAnimationFrame(frame):0; if(!raf)last=0;
}
var pend=0;
function flip(quiet){
  var t=performance.now()/1000;
  pend=ang===to?volts(t):pend;
  on=!on; go.setAttribute("aria-pressed",on);
  from=ang;to=on?DOWN:UP;bt=t;
  if(calm){ang=to;settled=true;drawBlade(ang);show(target(),0);if(!quiet)live.textContent=on?"${txt("Capacitor charged to 9.0 volts after about 8 seconds.")}":"${txt("Capacitor discharged to 0.0 volts after about 8 seconds.")}";return}
  said=!!quiet; if(!quiet)live.textContent=on?"${txt("Switch closed to the battery. Charging toward 9 volts with a time constant of 1.5 seconds.")}":"${txt("Battery off. Discharging through the resistor toward 0 volts.")}";
  if(!raf){last=0;raf=requestAnimationFrame(frame)}
}
var touched=false;
go.addEventListener("click",function(){touched=true;flip()});
q("[data-switch]").addEventListener("click",function(){touched=true;flip()});
drawBlade(ang);show(0,0);
window.bench={volts:function(){return ang===to?volts(performance.now()/1000):pend},tau:TAU,flip:flip,t0:function(){return t0}};
if(!calm)setTimeout(function(){if(!touched)flip(true)},1100);
`;
page({ file: "bench.html", title: txt("Charging a capacitor"), css, body: html, script, transparent: true, used: ["red", "blue", "black", "film", "brown", "green", "orange", "gold", "brass", "alu", "ceramic"] });
