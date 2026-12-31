import { k, G, M, tools, page, txt, per, SHARED } from "./lib.mjs";
const W = 560, H = 390;
// instrument case on the left, shunt rack on the right
const B = { x: -112, y: -34, w: 296, d: 92, r: 10 };
const P = k.fitProjection([...k.boxCorners(B, -14, 0), [-100, -30, 134], [16, -30, 134], [170, -20, 70]], W, H, { pad: 6, azimuth: 63, elevation: 27 });
const T = tools(P);
const { S, L, D, X, Y, Z, turn, box, cyl, pr, faceX, faceY, text, screw, post, base, top } = T;
const FZ = 1.8, R = 1.7;
const out = [base(B, 9)];
const bend = (p, r = 7) => G.fillet(p, r);
const wireOld = (cls, pts, flow = "", at = 0) => M.cable(pts, R, P, { cls, flow, at });
const F1 = -4; // front plane of the case back wall
// ---- wires on the floor
const TX = [-74, -14], TY = 44;            // case terminals: + left, - right
const PL = 60, PR = 160;                    // copper posts of the shunt rack
// ---- instrument case: back wall, shell sides, open window
const cx = -44, cz = 40, CW = 124, x0 = cx - CW / 2, ZH = 132;
{
  let s = box(x0 - 4, -32, 0, CW + 8, 70, 6, { r: 4, tone: "hi", crease: "lo", bevel: 1 });
  s += pr("y", M.rrect(x0, 6, CW, ZH - 6, 9), -28, 26, { tone: "hi", crease: "lo" });
  // window recess: the inside is drawn in the plane y = 26, looking at a floor at y = -4
  const w = M.rrect(x0 + 7, 15, CW - 14, ZH - 23, 5);
  s += `<path class="cavity" d="${M.line3(w.map(([a, b]) => [a, 26, b]), P, true)}"/>`;
  s += `<clipPath id="win"><path d="${M.line3(w.map(([a, b]) => [a, 26, b]), P, true)}"/></clipPath><g clip-path="url(#win)">`;
  // recess walls: back panel edge plus the far left and bottom walls
  s += `<path class="cav-back" d="${M.line3(M.rect(x0 + 7, 15, CW - 14, ZH - 23).map(([a, b]) => [a, 2, b]), P, true)}"/>`;
  s += `<path class="cav-floor" d="${M.line3([[x0 + 7, 2, 15], [x0 + CW - 7, 2, 15], [x0 + CW - 7, 26, 15], [x0 + 7, 26, 15]], P, true)}"/>`;
  s += `<path class="iso-line" data-tone="mid" d="${M.line3([[x0 + 7, 26, 15], [x0 + 7, 2, 15], [x0 + CW - 7, 2, 15]], P)}"/><path class="iso-line" data-tone="mid" d="${M.line3([[x0 + 7, 2, 15], [x0 + 7, 2, ZH - 8]], P)}"/>`;
  // horseshoe magnet with pole shoes, extruded toward the viewer
  const arc = (r, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + ((b - a) * i) / n) * M.RAD; return [cx + r * Math.cos(t), cz + 6 + r * Math.sin(t)]; });
  const mz = cz + 6;
  const rr = 17;
  const left = [...arc(rr, 128, 232), [cx - 13, mz - 22], [cx - 38, mz - 22], [cx - 38, mz + 17], [cx - 13, mz + 17]];
  const right = [...arc(rr, -52, 52), [cx + 13, mz + 17], [cx + 38, mz + 17], [cx + 38, mz - 22], [cx + 13, mz - 22]];
  s += pr("y", M.rect(cx - 38, mz - 29, 76, 7), 3, 13, { cls: "m-iron", tone: "hi" });
  s += pr("y", left, 3, 13, { cls: "m-red", tone: "hi" }) + pr("y", right, 3, 13, { cls: "m-blue", tone: "hi" });
  s += text(faceY(cx - 27.5, 13, mz - 5.5), "N", { size: 17, cls: "pole" }) + text(faceY(cx + 27.5, 13, mz - 5.5), "S", { size: 17, cls: "pole" });
  // soft iron core
  s += turn([[3, 13], [12.4, 13], [13, 12.4]], Y([cx, 0, mz]), { className: "m-iron", tone: "hi" });
  // moving coil: rebuilt as it turns, in front of the core
  s += `<g data-coil></g>`;
  // bridge that carries the front pivot
  s += pr("y", M.rrect(cx - 3.4, mz - 31, 6.8, 31 + 4, 3), 17.4, 19, { cls: "m-brass", tone: "hi" });
  s += turn([[0, 1.8], [0.8, 1.8]], Y([cx, 19, mz - 27]), { tone: "lo" });
  // scale plate
  const sr = 55, SW = 46;
  const pl = [...Array.from({ length: 19 }, (_, i) => { const a = (-SW - 4 + ((2 * SW + 8) * i) / 18) * M.RAD; return [cx + Math.sin(a) * (sr + 12), mz + Math.cos(a) * (sr + 12)]; }), ...Array.from({ length: 19 }, (_, i) => { const a = (SW + 4 - ((2 * SW + 8) * i) / 18) * M.RAD; return [cx + Math.sin(a) * (sr - 11), mz + Math.cos(a) * (sr - 11)]; })];
  for (const q of [-SW + 4, SW - 4]) s += turn([[13, 2], [18, 2]], Y([cx + Math.sin(q * M.RAD) * 52, 0, mz + Math.cos(q * M.RAD) * 52]), { tone: "lo" });
  s += pr("y", pl, 18, 19.4, { tone: "mid" });
  const m = faceY(cx, 19.5, mz);
  let a = "", mi = "", ma = "", t = "";
  for (let i = 0; i <= 40; i++) { const q = (-SW + (2 * SW * i) / 40) * M.RAD; a += `${i ? "L" : "M"}${(Math.sin(q) * sr).toFixed(2)} ${(-Math.cos(q) * sr).toFixed(2)}`; }
  for (let i = 0; i <= 20; i++) { const q = (-SW + (2 * SW * i) / 20) * M.RAD, l = i % 5 ? 3 : 5.6; const d = `M${(Math.sin(q) * sr).toFixed(2)} ${(-Math.cos(q) * sr).toFixed(2)}L${(Math.sin(q) * (sr + l)).toFixed(2)} ${(-Math.cos(q) * (sr + l)).toFixed(2)}`; if (i % 5) mi += d; else { ma += d; t += `<text class="ft" data-tone="hi" font-size="7.6" text-anchor="middle" x="${(Math.sin(q) * (sr - 7.2)).toFixed(2)}" y="${(-Math.cos(q) * (sr - 7.2) + 2.7).toFixed(2)}">${i * 5}</text>`; } }
  s += `<g transform="${m}"><path class="iso-line" data-tone="hi" d="${a}"/><path class="iso-line fine" data-tone="mid" data-free="end" d="${mi}"/><path class="iso-line" data-tone="hi" data-free="end" d="${ma}"/>${t}<text class="ft" data-tone="hi" font-size="9" text-anchor="middle" x="0" y="-30">\u00b5A</text></g>`;
  // end stops
  for (const q of [-SW - 4.5, SW + 7]) s += turn([[0, 1.5], [21, 1.5]], Y([cx + Math.sin(q * M.RAD) * 38, 2, mz + Math.cos(q * M.RAD) * 38]), { className: "m-brass" });
  s += `<g data-spring></g><g transform="${faceY(cx, 19.6, mz)}"><g data-needle transform="rotate(-46)"><path class="needle-sh" d="M1.6 1L1.6 ${-sr}"/><path class="needle" d="M0 9L0 ${-(sr + 4)}"/><path class="cw" d="M-2.4 7h4.8v5h-4.8z"/></g></g>`;
  s += turn([[0, 2.8], [1.6, 2.8], [2.4, 1.7]], Y([cx, 19.6, mz]), { className: "m-brass", tone: "hi" });
  s += `<path class="glint" d="${M.line3([[x0 + 22, 26, ZH - 8], [x0 + 42, 26, ZH - 8], [x0 + 19, 26, 15], [x0 + 7, 26, 15], [x0 + 7, 26, 44]], P, true)}"/></g>`;
  s += `<path class="iso-line" data-tone="hi" d="${M.line3(w.map(([a, b]) => [a, 26, b]), P, true)}"/>`;
  for (const [a, b] of [[x0 + 4, 10.4], [x0 + CW - 4, 10.4]]) s += turn([[0, 1.9], [0.8, 1.9]], Y([a, 26, b]), { tone: "lo", className: "fine" });
  s += text(faceY(cx, 26.1, 8.7), txt("coil 1 k\u03a9"), { size: 5.6, tone: "hi" });
  out.push(s);
  for (const [x, c] of [[TX[0], "m-red"], [TX[1], "m-black"]]) out.push(post(x, 33, 6, c, 0.75));
}

// ---- floor wires (nothing stands on them)
wireF("w-red", [[TX[0], 44, FZ], [TX[0], 53, FZ], [36, 53, FZ], [36, 4, FZ], [47, 4, FZ]], "g");
wireF("w-black", [[TX[1], 44, FZ], [TX[1], 46, FZ], [26, 46, FZ], [26, -24, FZ], [175, -24, FZ], [175, 4, FZ], [173, 4, FZ]], "-g");
wireF("w-red", [[PL, 46, FZ], [PL, 19, FZ]], "i");
wireF("w-black", [[PR, 46, FZ], [PR, 19, FZ]], "-i");
function wireF(cls, pts, flow) { out.push(M.cable(bend(pts, 6), R, P, { cls, flow })); }
out.push(M.cable(bend([[TX[0], 36, 10], [TX[0], 43, 10], [TX[0], 43, FZ], [TX[0], 47, FZ]], 2.6), R, P, { cls: "w-red", flow: "g" }));
out.push(M.cable(bend([[TX[1], 36, 10], [TX[1], 43, 10], [TX[1], 43, FZ], [TX[1], 46, FZ], [TX[1] + 6, 46, FZ]], 2.6), R, P, { cls: "w-black", flow: "-g" }));
// supply posts and plate
const plate = { x: 82, y: 43, w: 56, d: 11, r: 1.5 };
out.push(S(k.slabOf(plate, 0, 1, P, 3), { tone: "mid", crease: "none" }), text(top(110, 51.4, 1), txt("SUPPLY 0 TO 100 mA"), { size: 5.6, tone: "hi", cls: "fine" }));
// ---- rack: insulating back panel and two copper posts
const RZ = [84, 55, 26];
{
  let s = box(PL - 14, -16, 0, PR - PL + 28, 30, 6, { r: 4, tone: "hi", crease: "lo", bevel: 1 });
  s += pr("y", M.rrect(PL - 11, 6, PR - PL + 22, 98, 5), -13, -5, { tone: "hi", crease: "lo" });
  for (const x of [PL - 6, PR + 6]) for (const z of [12, 98]) s += turn([[0, 1.8], [0.8, 1.8]], Y([x, -5, z]), { tone: "lo", className: "fine" });
  for (const z of [40.5, 69.5]) s += pr("y", M.rrect(PL + 14, z - 1.2, PR - PL - 28, 2.4, 1), -5, -4.4, { tone: "lo" });
  for (const x of [PL, PR]) {
    for (const z of [11, 94]) s += turn([[-5, 4.6], [-1, 4.6]], Y([x, 0, z]), { className: "m-ceramic" });
    s += pr("y", M.rrect(x - 5, 7, 10, 92, 1.5), -1, 6, { cls: "m-copper", tone: "hi" });
    s += turn([[0, 2.2], [1.2, 2.2]], Y([x, 6, 94]), { className: "m-brass", tone: "mid" });
  }
  out.push(s);
}
out.push(M.cable(bend([[42, 4, FZ], [48, 4, FZ], [48, 4, 10.5], [55, 4, 10.5]], 2.4), R, P, { cls: "w-red", flow: "g" }));
out.push(M.cable(bend([[175, 0, FZ], [175, 4, FZ], [173, 4, 10.5], [165, 4, 10.5]], 2.4), R, P, { cls: "w-black", flow: "-g" }));
for (const [x, c, f] of [[PL, "w-red", "i"], [PR, "w-black", "-i"]]) out.push(M.cable(bend([[x, 24, FZ], [x, 18, FZ], [x, 18, 10.5], [x, 7, 10.5]], 2.6), R, P, { cls: c, flow: f }));
// shunts: built pulled out (y offset 16) and slid home to touch the posts
const D0 = 16;
RZ.forEach((z, i) => {
  let pins = "";
  for (const x of [PL, PR]) pins += turn([[6, 1.5], [36, 1.5], [36.6, 1]], Y([x, 0, z - 5]), { className: "m-ceramic", crease: "none" });
  let s = "";
  const lug = (x) => pr("y", M.rrect(x - 7, z - 8, 14, 16, 2), 6, 15, { cls: "m-copper", tone: "hi" }) + turn([[0, 3], [1.6, 3]], Y([x, 15, z + 2.5]), { className: "m-brass" }) + L(M.line3([[x - 2.2, 16.6, z + 0.5], [x + 2.2, 16.6, z + 4.5]], P), { tone: "mid", className: "fine" });
  s += lug(PL);
  const F = X([0, 10.5, z]);
  if (i === 0 || i === 1) {
    const r = i ? 6.4 : 4.6, n = i ? 15 : 34, a = PL + 12, b = PR - 12;
    s += turn([[PL + 7, 1.6], [PR - 7, 1.6]], F, { className: "m-brass", crease: "none" });
    s += turn([[a - 2, r + 2], [a, r + 2]], F, { className: "m-ceramic" }) + turn([[a, r], [b, r]], F, { className: i ? "m-brass" : "m-ceramic", crease: "none" });
    let w = ""; for (let q = 1; q < n; q++) w += G.arcOf(F, a + ((b - a) * q) / n, r, P);
    s += L(w, { tone: i ? "mid" : "hi", className: i ? "wind2" : "wind" });
    s += turn([[b, r + 2], [b + 2, r + 2]], F, { className: "m-ceramic" });
  } else {
    s += pr("y", [[PL + 7, z - 5], [PL + 16, z - 7.5], [PR - 16, z - 7.5], [PR - 7, z - 5], [PR - 7, z + 5], [PR - 16, z + 7.5], [PL + 16, z + 7.5], [PL + 7, z + 5]], 8, 14, { cls: "m-brass", tone: "hi" });
  }
  s += lug(PR);
  s += pr("y", M.rrect(PL + 28, z - 7, 44, 14, 2), 17.4, 18.8, { tone: "hi" });
  s += text(faceY(PL + 50, 18.9, z - 4), ["1 mA", "10 mA", "100 mA"][i], { size: 11.5, tone: "hi" });
  out.push(pins, `<g data-sh="${i + 1}" transform="${k.translateAlong(P, [0, D0, 0])}">${s}</g>`);
});
for (const [x, c, m, f] of [[PL, "w-red", "m-red", "i"], [PR, "w-black", "m-black", "-i"]]) {
  out.push(post(x, 49, 0, m, 0.95));
}
const label = txt("A moving coil galvanometer with its front glass, showing the magnet, the coil, the hairspring, the needle and a scale from 0 to 100 microamperes. Beside it a rack holds three shunt resistors for 1, 10 and 100 milliamperes. The chosen shunt slides back to touch two copper posts in parallel with the coil.");
const svg = k.figureSvg({ width: W, height: H, label, body: out.join("") }).replace("<svg", '<svg preserveAspectRatio="xMaxYMid meet"');
const cell = (t, s, key, v) => `<div><dt><span class="l">${t}</span><span class="s">${s}</span></dt><dd data-r="${key}">${v}</dd></div>`;
const html = `<main class="iso-plate card side met">
<div class="stage">${svg}<dl class="read" data-readout>${cell(txt("Full scale"), txt("Full scale"), "f", "100 \u00b5A")}${cell(txt("Shunt resistance"), txt("Shunt R"), "r", txt("no shunt"))}${cell(txt("Coil current"), txt("Coil"), "g", "50.0 \u00b5A")}${cell(txt("Shunt current"), txt("Shunt"), "s", "0 mA")}</dl><p class="msg" data-msg hidden>${txt("Over range")}<span class="l">${txt(": needle at the end stop")}</span></p></div>
<div class="ctl"><fieldset><legend>${txt("Shunt")}</legend><div class="seg">${[txt("None"), "1 mA", "10 mA", "100 mA"].map((t, i) => `<button class="b" type="button" data-pick="${i}" aria-pressed="${!i}">${t}</button>`).join("")}</div></fieldset>
<label class="sl"><span><i class="l">${txt("Current applied")}</i><i class="s">${txt("Applied")}</i> <b data-i>50 \u00b5A</b></span><input type="range" min="0" max="81" step="1" value="15" data-cur aria-valuetext="${txt("50 microamperes")}"></label></div>
<p class="vh" aria-live="polite" data-live></p></main>`;
const css = `
.cavity{fill:#9fb3c0}.cav-back{fill:#dfe9ee}.cav-floor{fill:#c3d2db}html[data-theme=dark] .cavity{fill:#0b1620}html[data-theme=dark] .cav-back{fill:#15242f}html[data-theme=dark] .cav-floor{fill:#0f1c27}
.ft.pole{fill:#fff}.sl i{font-style:normal}.cw{fill:var(--i);stroke:none}
.wind{stroke-width:1.1!important}.iso-svg .spr{fill:none;stroke:var(--spr);stroke-width:1.3}html{--spr:#7a5a10}html[data-theme=dark]{--spr:#f0c45a}
[data-sh]{cursor:pointer}[data-sh].on .iso-edge{stroke:var(--anatomy-lit);stroke-width:1.2}
.side .stage>svg{left:0;width:100%}.side .read{position:absolute;left:0;top:0;display:grid;grid-template-columns:1fr;gap:8px;pointer-events:none}
.msg{position:absolute;right:0;top:0;margin:0;padding:4px 10px;border-radius:6px;background:var(--i);color:var(--page);font-weight:700;font-size:14px}[hidden]{display:none!important}
[data-r=g],[data-r=s]{color:var(--i)}
.met .b{padding:6px 12px}
@media(max-width:520px){.met .b{padding:3px 4px;min-width:44px;font-size:12px}.seg{gap:3px}.msg{font-size:12px;top:0;padding:2px 7px}.wind,.wind2{stroke-width:.5!important}.side .read{gap:2px}.side .read dt{line-height:1.1}.side .read dd{line-height:1.05}}`;
const script = `${SHARED}
var P=${JSON.stringify(P)},CX=${cx},MZ=${cz + 6},SW=46,IG=100e-6,RG=1000,RANGE=[1e-4,1e-3,1e-2,1e-1],D0=${D0};
var q=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
// 0, then 1 2 3 ... round values from 10 uA to 100 mA, 20 steps a decade
var IV=[0];for(var i=0;i<=80;i++){var v=Math.pow(10,-5+i/20),p=Math.pow(10,Math.floor(Math.log10(v)+1e-9)-1);IV.push(Math.round(v/p)*p)}
var cur=q("[data-cur]"),live=q("[data-live]"),msg=q("[data-msg]"),needle=q("[data-needle]"),coil=q("[data-coil]"),spr=q("[data-spring]");
var S={pick:0,I:0,ang:-SW,vel:0,ys:[0,D0,D0,D0],ph:{i:0,g:0}};
function rs(n){return n?IG*RG/(RANGE[n]-IG):Infinity}
function model(){var r=rs(S.pick),g=S.pick?S.I*r/(r+RG):S.I;return {Rs:r,Ig:g,Is:S.I-g}}
function amp(a){if(a===0)return "0 \u00b5A";var u=a<.9995e-3?[1e6," \u00b5A"]:[1e3," mA"],x=a*u[0];return (x>=99.95?x.toFixed(0):x>=9.995?x.toFixed(1):x.toFixed(2))+u[1]}
function ohm(r){return r===Infinity?"${txt("no shunt")}":(r>=100?r.toFixed(1):r>=10?r.toFixed(2):r.toFixed(3))+" \u03a9"}
function plain(a){return amp(a).replace(" \u00b5A","${txt(" microamperes")}").replace(" mA","${txt(" milliamperes")}")}
function shift(dy){var a=pt([0,dy,0],P),b=pt([0,0,0],P);return "translate("+(a[0]-b[0]).toFixed(2)+" "+(a[1]-b[1]).toFixed(2)+")"}
function drawMove(){
  needle.setAttribute("transform","rotate("+S.ang.toFixed(2)+")");
  var c=[CX,MZ],o={tone:"hi",crease:"faint",cls:"m-copper"},t=-S.ang,h="";
  var sideL=prism("y",spin(rect(-16.4,-3.4,2.8,6.8),c,t),3,13,P,o),sideR=prism("y",spin(rect(13.6,-3.4,2.8,6.8),c,t),3,13,P,o);
  var bar=prism("y",spin(rrect(-16.4,-3.4,32.8,6.8,1.4,2),c,t),13,17,P,o);
  var ln="";[-1.2,1.2].forEach(function(z){ln+=line3(spin([[-16.4,z],[16.4,z]],c,t).map(function(p){return [p[0],17,p[1]]}),P)});
  coil.innerHTML=sideL+sideR+bar+'<path class="iso-line fine" data-tone="mid" d="'+ln+'"/>';
  // hairspring: outer end fixed on the bridge, inner end turns with the needle
  var pts=[],N=90,a1=-90,a0=-90-3*360-S.ang;for(var i=0;i<=N;i++){var u=i/N,a=(a0+(a1-a0)*u)*RAD,r=3+8.5*u;pts.push([CX+r*Math.cos(a),19.5,MZ+r*Math.sin(a)])}
  spr.innerHTML='<path class="spr" d="'+line3(pts,P)+'"/>';
}
function read(){
  var m=model(),over=m.Ig>IG*1.0001,t={f:S.pick?["","1.00 mA","10.0 mA","100 mA"][S.pick]:"100 \u00b5A",r:ohm(m.Rs),g:amp(m.Ig),s:S.pick?amp(m.Is):"0 mA"};
  for(var i in t){var e=q('[data-r="'+i+'"]');if(e.textContent!==t[i])e.textContent=t[i]}
  q("[data-i]").textContent=amp(S.I);msg.hidden=!over;
}
var raf=0,last=0;
function goal(){var f=model().Ig/IG;return -SW+2*SW*Math.min(f,1.05)}
function speed(a){return a<1e-7?0:25+26*Math.log10(a/1e-6)}
function tick(ms){
  var dt=last?Math.min((ms-last)/1000,.04):.016;last=ms;var g=goal(),n,busy=false;
  if(calm){S.ang=g;S.vel=0}else{for(n=0;n<4;n++){S.vel+=((g-S.ang)*110-S.vel*14)*dt/4;S.ang+=S.vel*dt/4;var top=SW*1.105;if(S.ang>top){S.ang=top;S.vel*=-.25}if(S.ang<-SW-1){S.ang=-SW-1;S.vel*=-.25}}}
  if(Math.abs(g-S.ang)<.03&&Math.abs(S.vel)<.1){S.ang=g;S.vel=0}else busy=true;
  for(n=1;n<4;n++){var to=n===S.pick?0:D0;S.ys[n]+=(to-S.ys[n])*(calm?1:1-Math.exp(-dt/.13));if(Math.abs(to-S.ys[n])<.1)S.ys[n]=to;else busy=true;q('[data-sh="'+n+'"]').setAttribute("transform",shift(S.ys[n]))}
  drawMove();
  var m=model();if(!calm){S.ph.i+=speed(S.I)*dt;S.ph.g+=speed(m.Ig)*dt}
  all("[data-flow-in]").forEach(function(f){var k=f.dataset.flowIn;if(!k)return;var a=k.slice(-1),c=a==="i"?S.I:m.Ig;f.style.opacity=c>0?.95:0;f.style.strokeDashoffset=((k[0]==="-"?1:-1)*S.ph[a]).toFixed(1)});
  raf=(busy||(!calm&&S.I>0&&seen))?requestAnimationFrame(tick):0;if(!raf)last=0;
}
var seen=true;if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;run()}).observe(q(".stage"));
function run(){if(!raf)raf=requestAnimationFrame(tick)}
var timer=0;
function say(){clearTimeout(timer);timer=setTimeout(function(){var m=model();live.textContent=(m.Ig>IG*1.0001?"${txt("Over range, needle at the end stop. ")}":"")+"${txt("Applied ")}"+plain(S.I)+"${txt(". Full scale ")}"+["${txt("100 microamperes")}","${txt("1 milliampere")}","${txt("10 milliamperes")}","${txt("100 milliamperes")}"][S.pick]+". "+(S.pick?"${txt("Shunt ")}"+ohm(m.Rs).replace("\u03a9","${txt("ohms")}")+". ":"${txt("No shunt. ")}")+"${txt("Coil ")}"+plain(m.Ig)+"${txt(", shunt ")}"+plain(m.Is)+"."},900)}
function pick(n){S.pick=n;all("[data-pick]").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.pick===n)});all("[data-sh]").forEach(function(g){g.classList.toggle("on",+g.dataset.sh===n)});read();run();say()}
function setI(){S.I=IV[+cur.value];cur.setAttribute("aria-valuetext",plain(S.I));read();run()}
cur.addEventListener("input",function(){setI();say()});
all("[data-pick]").forEach(function(b){b.addEventListener("click",function(){pick(+b.dataset.pick)})});
all("[data-sh]").forEach(function(g){g.addEventListener("click",function(){var n=+g.dataset.sh;pick(S.pick===n?0:n)})});
setI();drawMove();
window.fig={state:S,model:model,IV:IV};
`;
page({ file: "meter.html", title: txt("Galvanometer and shunts"), css, body: html, script, used: ["red", "blue", "black", "brass", "copper", "ceramic", "iron"] });
