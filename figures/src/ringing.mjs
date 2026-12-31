import { k, G, M, tools, page, txt, per, SHARED, LIVE, SIDE, cell } from "./lib.mjs";
const W = 560, H = 390;
const B = { x: -142, y: -62, w: 300, d: 146, r: 11 };
const P = k.fitProjection([...k.boxCorners(B, -16, 0), [16, -46, 112], [150, -46, 112], [-100, -20, 100]], W, H, { pad: 6, azimuth: 60, elevation: 29 });
const T = tools(P);
const { S, L, D, X, Y, Z, turn, box, cyl, pr, faceX, faceY, text, screw, post, base, top } = T;
const FZ = 1.8, R = 1.7;
const bend = (p, r = 8) => G.fillet(p, r);
const out = [base(B, 10)];
const line = (pts, o) => L(M.line3(pts, P), o);
// ---- console: x from CX to CX + CW, front face at CF, lid at CH
const CX = -130, CW = 126, CY = -48, CF = 24, CH = 50;
{
  let s = "";
  for (const x of [CX + 10, CX + CW - 10]) s += cyl(x, CF - 9, 0, 5, 4, { tone: "lo" });
  s += S(k.slabOf({ x: CX, y: CY, w: CW, d: CF - CY, r: 4 }, 4, CH - 4, P, 5, 1.2), { tone: "hi", crease: "lo", inner: L(k.sideSeam({ x: CX, y: CY, w: CW, d: CF - CY, r: 4 }, CH - 5, P, 5), { tone: "faint" }) });
  s += L(k.planOutline({ x: CX + 4, y: CY + 4, w: CW - 8, d: CF - CY - 8, r: 3 }, CH, P, 5), { tone: "faint" });
  for (const [x, y] of k.corners({ x: CX, y: CY, w: CW, d: CF - CY, r: 4 }, 9)) s += screw(x, y, CH, 1.8);
  // engraved panel on the front
  s += pr("y", M.rrect(CX + 6, 8, CW - 12, CH - 17, 3), CF, CF + 1, { tone: "mid" });
  for (const [x, z] of [[CX + 9.5, 11.5], [CX + 9.5, CH - 12.5], [CX + CW - 9.5, CH - 12.5]]) s += turn([[0, 1.5], [0.6, 1.5]], Y([x, CF + 1, z]), { tone: "lo", className: "fine" });
  s += text(faceY(CX + 34, CF + 1.1, 27), "L 10 mH", { size: 10.5, tone: "hi" }) + text(faceY(CX + 34, CF + 1.1, 14.5), "C 1 \u00b5F", { size: 10.5, tone: "hi" });
  out.push(s);
}
// ---- damping knob on the console front: 0 to 600 ohm over 270 degrees
const KX = -46, KZ = 24, KR = 11.5, KF = CF + 1;
{
  const at = (r) => -135 + (270 * r) / 600, tick = (a, a0, a1) => `M${(Math.sin(a * M.RAD) * a0).toFixed(2)} ${(-Math.cos(a * M.RAD) * a0).toFixed(2)}L${(Math.sin(a * M.RAD) * a1).toFixed(2)} ${(-Math.cos(a * M.RAD) * a1).toFixed(2)}`;
  let mi = "", ma = "", arc = "";
  for (let i = 0; i <= 12; i++) { const a = at(i * 50); if (i % 4) mi += tick(a, 13.4, 15); else ma += tick(a, 13.4, 16); }
  for (let i = 0; i <= 40; i++) { const a = at(i * 15) * M.RAD; arc += `${i ? "L" : "M"}${(Math.sin(a) * 13.4).toFixed(2)} ${(-Math.cos(a) * 13.4).toFixed(2)}`; }
  let s = `<g transform="${faceY(KX, KF + 0.1, KZ)}"><path class="iso-line" data-tone="mid" d="${arc}"/><path class="iso-line fine" data-tone="mid" data-free="end" d="${mi}"/><path class="iso-line" data-tone="hi" data-free="end" d="${ma}"/><path class="crit" d="${tick(at(200), 13.4, 18)}"/></g>`;
  const F = Y([KX, KF, KZ]);
  s += turn([[0, KR], [2, KR]], F, { className: "m-black", tone: "hi" }) + turn([[2, KR - 1.6], [10, KR - 2.2], [11, KR - 3]], F, { className: "m-black", tone: "hi", crease: "faint" });
  s += `<g data-knob></g>`;
  s += text(faceY(KX + 21.5, KF + 0.1, 34), "R", { size: 12, tone: "hi" });
  out.push(s);
}
// ---- capacitor and coil on the lid, joined in one loop with the resistor below
const LZ = CH + R;
const wire = (cls, pts, r = 5) => out.push(M.cable(bend(pts, r), R, P, { cls, flow: "q" }));
const C0 = [-100, -20], cr = 17, L0 = -66, L1 = -16, LY = -20, LCZ = CH + 23;
wire("w-black", [[-108, 1, LZ], [-108, 11, LZ], [-20, 11, LZ]]);
{
  let s = cyl(C0[0], C0[1], CH, cr + 2.6, 4);
  const F = Z([C0[0], C0[1], CH + 4]);
  s += turn([[0, cr], [4, cr]], F, { className: "m-blue", crease: "faint" }) + turn([[4, cr - 1.4], [5.6, cr - 1.4]], F, { className: "m-blue", crease: "none" }) + turn([[5.6, cr], [36, cr]], F, { className: "m-blue", tone: "hi", crease: "none" }) + turn([[36, cr], [38.4, cr - 2.6]], F, { className: "m-blue", tone: "hi", crease: "faint" });
  s += L(k.ring(C0[0], C0[1], cr - 5, CH + 42.4, P, 40), { tone: "faint" });
  const a0 = 60 * M.RAD, a1 = 92 * M.RAD, arc = (z, a, b) => Array.from({ length: 9 }, (_, i) => { const t = a + ((b - a) * i) / 8; return [C0[0] + cr * Math.cos(t), C0[1] + cr * Math.sin(t), z]; });
  s += `<path class="stripe" d="${M.line3([...arc(CH + 11, a0, a1), ...arc(CH + 39, a0, a1).reverse()], P, true)}"/>`;
  for (const z of [CH + 19, CH + 30]) s += `<path class="stripe-m" d="${M.line3(arc(z, a0 + 0.13, a1 - 0.13), P)}"/>`;
  s += box(-112, -4, CH, 24, 9, 2, { r: 1.5, tone: "mid", bevel: 0 });
  s += cyl(-108, 1, CH + 2, 3, 3.5, { className: "m-brass", steps: 6 }) + cyl(-92, 1, CH + 2, 3, 3.5, { className: "m-brass", steps: 6 });
  out.push(s);
}
wire("w-red", [[-92, 1, CH + 4], [-81, 1, CH + 4], [-74, 1, LZ], [-60, 1, LZ]], 3);
{
  let s = box(L0 - 3, LY - 14, CH, L1 - L0 + 6, 28, 3.5, { r: 2, tone: "mid" });
  const end = (x) => pr("x", M.rrect(LY - 17.5, CH + 3.5, 35, 38, 6), x, x + 4, { tone: "hi", crease: "faint", cls: "m-wood" });
  const F = X([0, LY, LCZ]), a = L0 + 4, b = L1 - 4, r = 15.5, n = 20;
  s += end(L0) + turn([[a, r], [b, r]], F, { className: "m-copper", tone: "hi", crease: "none" });
  let w = ""; for (let i = 1; i < n; i++) w += G.arcOf(F, a + ((b - a) * i) / n, r, P);
  s += L(w, { tone: "mid", className: "wind" }) + end(L1 - 4);
  s += `<path class="bore" d="${G.circleOf(X([L1, LY, LCZ]), 0.05, 6, P)}"/>` + L(G.circleOf(X([L1, LY, LCZ]), 0.05, 8.4, P), { tone: "mid" });
  for (const [y, z] of [[LY - 13, CH + 8], [LY + 13, CH + 8], [LY - 13, CH + 37], [LY + 13, CH + 37]]) s += turn([[0, 1.5], [0.6, 1.5]], X([L1, y, z]), { className: "m-brass", tone: "mid" });
  for (const x of [-60, -22]) s += cyl(x, 1, CH, 3.2, 4.4, { className: "m-brass", steps: 6 });
  out.push(s);
}
// binding posts that go down to the knob's resistor inside the box
wire("w-red", [[-22, 1, LZ + 1], [-13, 1, LZ + 1], [-13, 6, LZ]], 2.5);
out.push(cyl(-13, 7.5, CH, 3, 3.6, { className: "m-brass", steps: 6 }), cyl(-20, 11, CH, 3, 3.6, { className: "m-brass", steps: 6 }));

// ---- oscilloscope
const OX = 14, OW = 138, OY = -48, OF = 22, OH = 112;
const SW = 96, DV = SW / 10, SH = DV * 6, sx = OX + 9, sz = 42; // 10 by 6 divisions
{
  let s = "";
  for (const x of [OX + 12, OX + OW - 12]) s += cyl(x, OF - 9, 0, 6, 5, { tone: "lo" });
  s += pr("y", M.rrect(OX, 5, OW, OH - 5, 7), OY, OF - 5, { tone: "hi", crease: "lo" });
  // vent slots on the right side of the case
  let v = ""; for (let i = 0; i < 6; i++) v += M.line3(M.rrect(-38, 40 + i * 9, 40, 3, 1.4).map(([a, b]) => [OX + OW, a, b]), P, true);
  s += L(v, { tone: "lo" });
  s += pr("y", M.rrect(OX - 1.5, 3.5, OW + 3, OH - 2, 8), OF - 5, OF, { tone: "hi", crease: "lo" });
  s += pr("y", M.rrect(sx - 4, sz - 4, SW + 8, SH + 8, 5), OF, OF + 1.6, { tone: "mid", cls: "m-black" });
  const scr = M.rrect(sx, sz, SW, SH, 3).map(([a, b]) => [a, OF + 1.7, b]);
  s += `<path class="crt" d="${M.line3(scr, P, true)}"/><clipPath id="crt"><path d="${M.line3(scr, P, true)}"/></clipPath>`;
  let g = "", ax = "";
  for (let i = 1; i < 10; i++) g += `M${(i * DV).toFixed(2)} 0V${SH}`;
  for (let i = 1; i < 6; i++) if (i !== 3) g += `M0 ${(i * DV).toFixed(2)}H${SW}`;
  ax = `M0 ${3 * DV}H${SW}`;
  s += `<g clip-path="url(#crt)"><g transform="${faceY(sx, OF + 1.8, sz + SH)}"><path class="grat" d="${g}"/><path class="grat ax" d="${ax}"/><path class="env" data-env d=""/><path class="tr-g" data-trg d=""/><path class="tr" data-tr d=""/><circle class="spot" data-spot r="1.9" cx="0" cy="0"/></g></g>`;
  s += `<path class="glint" d="${M.line3([[sx + 8, OF + 1.9, sz + SH], [sx + 22, OF + 1.9, sz + SH], [sx + 4, OF + 1.9, sz], [sx, OF + 1.9, sz], [sx, OF + 1.9, sz + 24]], P, true)}"/>`;
  s += text(faceY(sx + 24, OF + 0.1, 28), txt("0.2 ms/div"), { size: 8.6, tone: "hi" }) + text(faceY(sx + 75, OF + 0.1, 28), txt("2 V/div"), { size: 8.6, tone: "hi" });
  const kx = OX + OW - 17;
  for (const [z, r, a] of [[88, 8, -40], [66, 8, 30], [45, 5.5, 0]]) {
    const F = Y([kx, OF, z]);
    s += turn([[0, r], [1.5, r]], F, { tone: "mid" }) + turn([[1.5, r - 1.4], [7, r - 1.8], [7.8, r - 2.6]], F, { className: "m-black", tone: "hi", crease: "faint" });
    s += line([[kx, OF + 7.9, z], [kx + Math.sin(a * M.RAD) * (r - 2.7), OF + 7.9, z + Math.cos(a * M.RAD) * (r - 2.7)]], { tone: "hi", className: "ptr" }).replace("<path", '<path data-free="start"');
  }
  for (const [x, c] of [[sx + 6, "m-brass"], [kx, "m-green"]]) s += turn([[0, 4.6], [1.2, 4.6]], Y([x, OF, 14]), { tone: "mid", steps: 6 }) + turn([[1.2, 3], [c === "m-green" ? 2.4 : 6, 3]], Y([x, OF, 14]), { className: c, tone: "hi" });
  s += L(k.sideSeam ? M.line3([[sx + 18, OF, 14], [kx - 8, OF, 14]], P) : "", { tone: "faint" }).replace("<path", '<path data-free="both"');
  out.push(s);
}
// probe lead from the console to the scope input
{
  const x0 = -16, x1 = sx + 6, z0 = 15;
  out.push(turn([[0, 4.2], [1.2, 4.2]], Y([x0, KF, z0]), { tone: "mid" }) + turn([[1.2, 2.8], [5, 2.8]], Y([x0, KF, z0]), { className: "m-brass" }));
  out.push(M.cable(bend([[x0, KF + 5, z0], [x0, KF + 13, z0], [x0, KF + 13, FZ], [x0, KF + 20, FZ], [x1, KF + 20, FZ], [x1, OF + 14, FZ], [x1, OF + 14, 14], [x1, OF + 6, 14]], 5), R, P, { cls: "w-black" }));
}
// ---- release key in front of the console
const HX = -86, HY = 60, HZ = 14;
{
  let s = box(HX - 40, HY - 12, 0, 74, 24, 7, { r: 4, tone: "hi", crease: "lo", bevel: 0.8 });
  s += L(k.planOutline({ x: HX - 37, y: HY - 9, w: 68, d: 18, r: 2.5 }, 7, P, 4), { tone: "faint" });
  s += cyl(HX - 22, HY, 7, 3.4, 2, { className: "m-brass" }) + cyl(HX + 24, HY, 7, 3, 3, { className: "m-brass" });
  s += pr("y", [[HX - 6, 7], [HX + 6, 7], [HX + 3, 17], [HX - 3, 17]], HY - 7, HY - 4.4, { cls: "m-brass" });
  s += `<g data-key></g>`;
  s += pr("y", [[HX - 6, 7], [HX + 6, 7], [HX + 3, 17], [HX - 3, 17]], HY + 4.4, HY + 7, { cls: "m-brass" }) + turn([[0, 1.8], [1, 1.8]], Y([HX, HY + 7, HZ]), { className: "m-brass" });
  out.push(M.cable(bend([[HX + 24, HY - 11, FZ], [HX + 24, HY - 24, FZ]], 3), R, P, { cls: "w-red" }), M.cable(bend([[HX - 10, HY - 11, FZ], [HX - 10, HY - 24, FZ]], 3), R, P, { cls: "w-black" }));
  out.push(`<g data-press>${s}</g>`);
  const pl = { x: HX + 46, y: HY - 5, w: 46, d: 19, r: 2 };
  out.push(S(k.slabOf(pl, 0, 1, P, 3), { tone: "mid", crease: "none" }) + text(top(pl.x + 23, HY + 7.8, 1), txt("CHARGE 5 V"), { size: 8, tone: "hi" }));
}
{
  const pl = { x: 40, y: 50, w: 92, d: 20, r: 2 };
  out.push(S(k.slabOf(pl, 0, 1, P, 3), { tone: "mid", crease: "none" }) + text(top(86, 63.4, 1), txt("CRITICAL R = 2\u221a(L/C) = 200 \u03a9"), { size: 7.4, tone: "hi" }) + D([[43, 60, 1], [129, 60, 1]], { size: 0.8 }));
}
const label = txt("A capacitor and a coil joined in a loop on top of a console, with a damping knob for the resistance on the front, a release key, and an oscilloscope whose screen shows the capacitor voltage after the key is released.");
const svg = k.figureSvg({ width: W, height: H, label, body: out.join("") }).replace("<svg", '<svg preserveAspectRatio="xMaxYMid meet"');
const html = `<main class="iso-plate card side rin">
<div class="stage">${svg}<dl class="read" data-readout>${cell(txt("Resistance R"), txt("R"), "r", "")}${cell("\u03b1 = R/2L", "\u03b1 = R/2L", "a", "")}${cell("\u03c9\u2080 = 1/\u221a(LC)", "\u03c9\u2080", "w", "")}${cell(txt("Response"), txt("Response"), "d", "")}</dl>
<p class="msg"><span class="l">${txt("The sweep runs 2500 times slower than real.")}</span><span class="s">${txt("2500\u00d7 slower")}</span></p></div>
<div class="ctl"><label class="sl"><span><i class="l">${txt("Damping knob, R")}</i><i class="s">${txt("Damping R")}</i> <b data-p></b></span><input type="range" min="4" max="600" step="4" value="40" data-res></label>
<button class="b" type="button" data-crit><span class="l">${txt("Set critical R")}</span><span class="s">${txt("Critical")}</span></button>
<button class="b" type="button" data-go>${txt("Release")}</button></div>
<p class="vh" aria-live="polite" data-live></p></main>`;
const css = SIDE + `
.rin .b{flex:none}.wind{stroke-width:.9!important}.bore{fill:#1a2a38}html[data-theme=dark] .bore{fill:#060d14}
.stripe{fill:#e9f4f8}.iso-svg .stripe-m{fill:none;stroke:#1c4d64;stroke-width:1.6}html[data-theme=dark] .stripe{fill:#cfe3ec}
.crt{fill:#0c2430;stroke:#050d13;stroke-width:1}.iso-svg .grat{fill:none;stroke:#2b5363;stroke-width:.7}.iso-svg .grat.ax{stroke:#5f8b9c;stroke-width:1}
.iso-svg .tr{fill:none;stroke:#8df5c4;stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}.iso-svg .tr-g{fill:none;stroke:#8df5c4;stroke-width:6;opacity:.16;stroke-linejoin:round}.iso-svg .env{fill:none;stroke:#f3c969;stroke-width:1;stroke-dasharray:3 3;opacity:.85}.spot{fill:#e9fff5}
.iso-svg .crit{fill:none;stroke:var(--i);stroke-width:2.4;stroke-linecap:round}.iso-svg .ptr{stroke:#fff;stroke-width:1.6}[data-press]{cursor:pointer}
@media(max-width:520px){.wind{stroke-width:.4!important}.iso-svg .tr{stroke-width:1.5}.iso-svg .tr-g{stroke-width:4}.iso-svg .grat{stroke-width:.4}.iso-svg .env{stroke-width:.7}}`;
const script = `${SHARED}
var P=${JSON.stringify(P)},KX=${KX},KZ=${KZ},KR=${KR},KF=${KF},HX=${HX},HY=${HY},HZ=${HZ},DV=${DV},WD=${SW};
var IL=.01,IC=1e-6,V0=5,SPAN=.002,SLOW=2500,W0=1/Math.sqrt(IL*IC),RC=2*Math.sqrt(IL/IC);
${LIVE}
var res=q("[data-res]"),go=q("[data-go]"),crit=q("[data-crit]"),key=q("[data-key]"),knob=q("[data-knob]"),tr=q("[data-tr]"),trg=q("[data-trg]"),env=q("[data-env]"),spot=q("[data-spot]");
// t runs from 0 (release) to SPAN; hold > 0 while the key is down and the capacitor sits at 5 V
var S={R:40,r:40,t:SPAN,hold:0,tilt:6};
function kind(R){return Math.abs(R-RC)<1e-6?0:R<RC?-1:1}
function vc(t,R){
  var a=R/(2*IL),k=kind(R);
  if(k===0)return V0*Math.exp(-a*t)*(1+a*t);
  if(k<0){var w=Math.sqrt(W0*W0-a*a);return V0*Math.exp(-a*t)*(Math.cos(w*t)+a/w*Math.sin(w*t))}
  var b=Math.sqrt(a*a-W0*W0),s1=-a+b,s2=-a-b;return V0*(s1*Math.exp(s2*t)-s2*Math.exp(s1*t))/(s1-s2);
}
var NAME={"-1":"${txt("Underdamped")}","0":"${txt("Critical")}","1":"${txt("Overdamped")}"};
function X(t){return t/SPAN*WD}
function Yv(v){return 3*DV-v/2*DV}
function drawTrace(){
  var n=Math.max(1,Math.round(240*S.t/SPAN)),d="",i,t;
  for(i=0;i<=n;i++){t=S.t*i/n;d+=(i?"L":"M")+X(t).toFixed(2)+" "+Yv(vc(t,S.r)).toFixed(2)}
  if(S.hold>0)d="M0 "+Yv(V0).toFixed(2)+"H0.1";
  tr.setAttribute("d",d);trg.setAttribute("d",d);
  spot.setAttribute("cx",X(S.hold>0?0:S.t).toFixed(2));spot.setAttribute("cy",Yv(S.hold>0?V0:vc(S.t,S.r)).toFixed(2));
  spot.style.opacity=S.t<SPAN||S.hold>0?1:0;
  var e="";if(kind(S.r)<0&&S.hold<=0){[1,-1].forEach(function(g){var a=S.r/(2*IL),m=V0*W0/Math.sqrt(W0*W0-a*a);if(m>9)return;for(i=0;i<=60;i++){t=SPAN*i/60;e+=(i?"L":"M")+X(t).toFixed(2)+" "+Yv(g*m*Math.exp(-a*t)).toFixed(2)}})}
  env.setAttribute("d",e);
  // the marks on the wires move as far as the charge has moved
  var qn=(V0-(S.hold>0?V0:vc(S.t,S.r)))/V0;
  all("[data-flow-in=q]").forEach(function(f){f.style.opacity=S.t<SPAN||S.hold>0?.95:0;f.style.strokeDashoffset=(-qn*26).toFixed(1)});
}
function drawKnob(){
  var c=[KX,KZ],a=-(-135+270*S.r/600);
  var h=prism("y",spin(rrect(-2.2,4-KR,4.4,2*KR-7,1.6,2),c,a),KF+11,KF+14.5,P,{tone:"hi",crease:"none",cls:"m-black"});
  h+='<path class="iso-line ptr" d="'+line3(spin([[0,1],[0,KR-3.4]],c,a).map(function(p){return [p[0],KF+14.6,p[1]]}),P)+'"/>';
  knob.innerHTML=h;
}
function drawKey(){
  var c=[HX,HZ],o=function(m){return {tone:"hi",crease:"faint",cls:m}},a=S.tilt;
  var pad=spin([[-22,1.8]],c,a)[0],k=[],i;for(i=0;i<22;i++)k.push([pad[0]+8*Math.cos(i/11*Math.PI),HY+8*Math.sin(i/11*Math.PI)]);
  var s=k.map(function(p){return [pad[0]+(p[0]-pad[0])*.4,HY+(p[1]-HY)*.4]});
  key.innerHTML=prism("y",spin(rrect(-30,-1.8,60,3.6,1.4,2),c,a),HY-3.6,HY+3.6,P,o("m-brass"))+prism("z",s,pad[1],pad[1]+3.5,P,{tone:"hi",crease:"none",cls:"m-brass"})+prism("z",k,pad[1]+3.5,pad[1]+7.5,P,{tone:"hi",crease:"none",cls:"m-red"});
}
function num(v){return Math.round(v).toString().replace(/\\B(?=(\\d{3})+$)/g,"\\u2009")}
function read(){put("r",S.R+" \\u03a9");put("a",num(S.R/(2*IL))+" /s");put("w",num(W0)+" rad/s");put("d",NAME[kind(S.R)]);q("[data-p]").textContent=S.R+" \\u03a9";res.setAttribute("aria-valuetext",S.R+"${txt(" ohms, ")}"+NAME[kind(S.R)].toLowerCase())}
function words(){var a=S.R/(2*IL),k=kind(S.R);return "R "+S.R+"${txt(" ohms, alpha ")}"+Math.round(a)+"${txt(" per second, omega nought ")}"+Math.round(W0)+"${txt(" radians per second. ")}"+(k<0?"${txt("Underdamped: the voltage rings at ")}"+(Math.sqrt(W0*W0-a*a)/2/Math.PI/1000).toFixed(2)+"${txt(" kilohertz.")}":k?"${txt("Overdamped: the voltage creeps to zero without crossing it.")}":"${txt("Critically damped: the fastest return to zero with no ringing.")}")}
var DOWN=6,UP=-5;
function step(dt){
  var busy=false,e=calm?1:1-Math.exp(-dt/.1),g=S.hold>0?DOWN:UP;
  if(S.r!==S.R){S.r+=(S.R-S.r)*e;if(Math.abs(S.r-S.R)<.4)S.r=S.R;else busy=true;drawKnob()}
  if(S.tilt!==g){S.tilt+=(g-S.tilt)*(calm?1:1-Math.exp(-dt/.05));if(Math.abs(g-S.tilt)<.1)S.tilt=g;else busy=true;drawKey()}
  if(S.hold>0){S.hold-=dt;busy=true}
  else if(S.t<SPAN){S.t=Math.min(SPAN,S.t+dt/SLOW);busy=true;if(S.t===SPAN)say(words(),0)}
  drawTrace();return busy;
}
function release(){if(calm){S.t=SPAN;S.hold=0;say("${txt("Released. ")}"+words(),0)}else{S.t=0;S.hold=.7;say("${txt("Capacitor charged to 5 volts, then released.")}",0)}run()}
go.addEventListener("click",release);q("[data-press]").addEventListener("click",release);
function setR(v){S.R=v;read();run()}
res.addEventListener("input",function(){setR(+res.value);say(words)});
crit.addEventListener("click",function(){res.value=RC;setR(Math.round(RC));say(words,200)});
S.R=+res.value;S.r=S.R;S.tilt=UP;read();drawKnob();drawKey();drawTrace();
window.fig={state:S,vc:vc,W0:W0,RC:RC};
`;
page({ file: "ringing.html", title: txt("Ringing and damping"), css, body: html, script, used: ["red", "blue", "black", "copper", "brass", "green", "wood"] });
