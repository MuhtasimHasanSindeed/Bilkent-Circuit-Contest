import { k, G, M, tools, page, txt, per, SHARED, LIVE, SIDE, cell } from "./lib.mjs";
const W = 560, H = 390;
const B = { x: -160, y: -64, w: 318, d: 142, r: 9 };
const P = k.fitProjection([...k.boxCorners(B, -16, 0), [-24, -50, 118], [146, -50, 118], [-146, -34, 88]], W, H, { pad: 6, azimuth: 60, elevation: 29 });
const T = tools(P);
const { S, L, D, X, Y, Z, turn, box, cyl, pr, faceX, faceY, text, screw, base, top } = T;
const out = [base(B, 10)];
const line = (pts, o) => L(M.line3(pts, P), o);
const bend = (p, r = 7) => G.fillet(p, r);
const FZ = 1.8, R = 1.7;
const wire = (cls, pts, r) => out.push(M.cable(bend(pts, r), R, P, { cls, flow: "i" }));
// ---- one model: series R, L, C. L is fixed, C follows the vane overlap, stations are fixed frequencies
const IND = 200e-6, C0 = 40, C1 = 400, F = (pf) => 1 / (2 * Math.PI * Math.sqrt(IND * pf * 1e-12));
const uOf = (khz) => (C1 - 1e12 / ((2 * Math.PI * khz * 1e3) ** 2 * IND)) / (C1 - C0); // knob position for a frequency
// ---- tuning capacitor, shaft along y
const SX = -84, SZ = 52, RS = 34, RR = 30, N = 6, Y0 = -34, DY = 9.6, TH = 1.4;
// ---- wires on the board
wire("w-red", [[-136, -20, FZ], [-136, 6, FZ], [-122, 6, FZ]], 5);
wire("w-black", [[-46, -8, FZ], [-34, -8, FZ], [-34, 12, FZ], [-10, 12, FZ]], 5);
wire("w-black", [[-146, -46, FZ], [-146, -56, FZ], [-30, -56, FZ], [-30, -20, FZ], [-20, -20, FZ]], 6);
// ---- coil, standing at the back left
{
  const cx = -136, cy = -36, r = 14;
  let s = cyl(cx, cy, 0, 19, 4, {}) + cyl(cx, cy, 4, r + 2.6, 4, { className: "m-wood" });
  const Fz = Z([cx, cy, 0]);
  s += turn([[8, r - 1.6], [80, r - 1.6]], Fz, { className: "m-ceramic", tone: "hi", crease: "none" });
  s += turn([[15, r], [70, r]], Fz, { className: "m-copper", tone: "hi", crease: "none" });
  let w = ""; for (let i = 1; i < 24; i++) w += G.arcOf(Fz, 15 + (55 * i) / 24, r, P);
  s += L(w, { tone: "mid", className: "wind" });
  s += turn([[80, r + 2.6], [84, r + 2.6]], Fz, { className: "m-wood" }) + `<path class="bore" d="${G.circleOf(Fz, 84.05, r - 5, P)}"/>`;
  for (const a of [30, 150, 270]) s += D([[cx + 13 * Math.cos(a * M.RAD), cy + 13 * Math.sin(a * M.RAD), 84]], { size: 0.6 });
  out.push(s);
}
// ---- capacitor frame and vanes, back to front. Rotor slots are filled by the script.
{
  let s = box(SX - 40, Y0 - 9, 0, 80, 84, 7, { r: 4, tone: "hi", crease: "lo", bevel: 1, className: "m-bakelite" });
  s += L(k.planOutline({ x: SX - 37, y: Y0 - 6, w: 74, d: 78, r: 3 }, 7, P, 4), { tone: "faint" });
  s += pr("y", [[SX - 34, 7], [SX + 34, 7], [SX + 34, 20], [SX + 9, SZ + 9], [SX - 9, SZ + 9], [SX - 34, 20]], Y0 - 5, Y0 - 2.5, { cls: "m-brass" });
  const st = []; for (let i = 0; i <= 24; i++) { const a = (180 + (180 * i) / 24) * M.RAD; st.push([SX + RS * Math.cos(a), SZ + RS * Math.sin(a)]); }
  for (let i = 0; i <= 10; i++) { const a = (360 - (180 * i) / 10) * M.RAD; st.push([SX + 7.5 * Math.cos(a), SZ + 7.5 * Math.sin(a)]); }
  const rods = [[SX - 25, SZ - 27], [SX + 25, SZ - 27]];
  const seg = (x, z, r, a, b, c) => turn([[a, r], [b, r]], Y([x, 0, z]), { className: c, crease: "none" });
  let y = Y0 - 2.5;
  for (let i = 0; i < N; i++) {
    const ys = Y0 + i * DY, yr = ys + DY / 2;
    if (ys > y) for (const [x, z] of rods) s += seg(x, z, 2, y, ys, "m-brass");
    s += seg(SX, SZ, 4.4, y, ys, "m-brass");
    s += pr("y", st, ys, ys + TH, { cls: "m-alu", crease: "none" });
    s += seg(SX, SZ, 4.4, ys, yr, "m-brass");
    s += `<g data-rot="${yr}"></g>`;
    y = yr + TH; for (const [x, z] of rods) s += seg(x, z, 2, ys + TH, y, "m-brass");
  }
  const yf = Y0 + N * DY;
  for (const [x, z] of rods) s += seg(x, z, 2, y, yf, "m-brass");
  s += seg(SX, SZ, 4.4, y, yf, "m-brass");
  s += pr("y", [[SX - 34, 7], [SX + 34, 7], [SX + 34, 13], [SX + 7, 19], [SX + 7, SZ + 5], [SX + 4, SZ + 8], [SX - 4, SZ + 8], [SX - 7, SZ + 5], [SX - 7, 19], [SX - 34, 13]], yf, yf + 2.5, { cls: "m-brass", tone: "hi" });
  for (const x of [SX - 27, SX + 27]) s += turn([[0, 2], [0.8, 2]], Y([x, yf + 2.5, 10]), { tone: "mid", className: "m-brass" });
  // shaft and tuning knob
  const F0 = Y([SX, yf + 2.5, SZ]);
  s += turn([[0, 5.4], [2, 5.4]], F0, { className: "m-brass" }) + turn([[2, 2.6], [12, 2.6]], F0, { className: "m-alu", crease: "none" });
  s += turn([[12, 15.5], [14.5, 15.5]], F0, { className: "m-ceramic", tone: "hi" }) + turn([[14.5, 11.5], [23, 10.8], [24, 9.8]], F0, { className: "m-bakelite", tone: "hi", crease: "faint" });
  s += `<g data-knob></g>`;
  out.push(s);
}
const KF = Y0 + N * DY + 2.5;
// ---- cabinet
const OX = -18, OW = 164, OY = -46, OF = 22, OH = 118;
const DX = OX + 13, DW = OW - 26, DZ = 80, DH = 27, PX0 = DX + 9, PW = DW - 18;
const MX = OX + 57, MZ = 18, MR = 38, MW = 46;
{
  let s = "";
  for (const x of [OX + 14, OX + OW - 14]) s += box(x - 9, OF - 16, 0, 18, 14, 5, { r: 2, className: "m-bakelite" });
  const arch = (d, r) => { const x0 = OX + d, x1 = OX + OW - d, z0 = 5 + d, z1 = OH - d, o = [[x0, z0], [x1, z0]]; for (let i = 0; i <= 8; i++) { const a = (i * 90 / 8) * M.RAD; o.push([x1 - r + r * Math.cos(a), z1 - r + r * Math.sin(a)]); } for (let i = 0; i <= 8; i++) { const a = (90 + i * 90 / 8) * M.RAD; o.push([x0 + r + r * Math.cos(a), z1 - r + r * Math.sin(a)]); } return o; };
  s += pr("y", arch(0, 18), OY, OF, { cls: "m-wood", tone: "hi", crease: "none" });
  // wood grain strips and vent slots on the side
  let v = ""; for (let i = 0; i < 5; i++) v += M.line3(M.rrect(-32, 34 + i * 10, 38, 3.4, 1.6).map(([a, b]) => [OX + OW, a, b]), P, true);
  s += L(v, { tone: "lo" });
  s += pr("y", arch(5, 14), OF, OF + 1.4, { tone: "hi", crease: "none", cls: "m-ceramic" });
  for (const [x, z] of [[OX + 11, 16], [OX + OW - 11, 16]]) s += turn([[0, 1.8], [0.7, 1.8]], Y([x, OF + 1.4, z]), { className: "m-brass", tone: "mid" });
  const f = OF + 1.5;
  // station scale
  s += pr("y", M.rrect(DX - 2.5, DZ - 2.5, DW + 5, DH + 5, 4), OF + 1.4, OF + 3, { cls: "m-brass", tone: "hi" });
  const win = M.rrect(DX, DZ, DW, DH, 2.4).map(([a, b]) => [a, OF + 3.1, b]);
  s += `<path class="dialface" d="${M.line3(win, P, true)}"/><clipPath id="win"><path d="${M.line3(win, P, true)}"/></clipPath>`;
  let mi = "", ma = "", tx = "";
  const xOf = (f0) => PX0 - DX + PW * uOf(f0), yb = 13.5;
  for (const f0 of [570, 580, 590, 610, 620, 630, 640, 650, 660, 670, 680, 690, 720, 740, 760, 780, 850, 900, 950, 1100, 1300, 1400, 1500, 1600]) mi += `M${xOf(f0).toFixed(2)} ${yb}V${yb - 2.6}`;
  for (const [f0, t] of [[600, "600"], [700, "700"], [800, "800"], [1000, "1000"], [1200, "1200"], [1700, "1700"]]) { ma += `M${xOf(f0).toFixed(2)} ${yb}V${yb - 4.4}`; tx += `<text class="ft" data-tone="hi" font-size="6.6" text-anchor="middle" x="${(xOf(f0) + (f0 === 1700 ? -1 : 0)).toFixed(2)}" y="7.4">${t}</text>`; }
  for (const [f0, t] of [[650, "A"], [1000, "B"]]) tx += `<path class="stn" d="M${xOf(f0).toFixed(2)} ${yb + 1.2}l-3 4.4h6z"/><text class="ft stnt" font-size="8" text-anchor="middle" x="${(xOf(f0) + 7).toFixed(2)}" y="${yb + 9.2}">${t}</text>`;
  tx += `<text class="ft" data-tone="hi" font-size="6.6" text-anchor="end" x="${DW - 5}" y="${DH - 4}">kHz</text>`;
  s += `<g clip-path="url(#win)"><g transform="${faceY(DX, OF + 3.1, DZ + DH)}"><path class="iso-line" data-tone="hi" d="M0 ${yb}H${DW}"/><path class="iso-line fine" data-tone="mid" data-free="end" d="${mi}"/><path class="iso-line" data-tone="hi" data-free="end" d="${ma}"/>${tx}<g data-ptr><path class="needle-sh" d="M1.4 0V${DH}"/><path class="needle" d="M0 0V${DH}"/></g></g></g>`;
  // tuning meter
  const mx0 = MX - 44, mz0 = 12;
  s += pr("y", M.rrect(mx0 - 2.5, mz0 - 2.5, 93, 63, 4.5), OF + 1.4, OF + 3, { cls: "m-black", tone: "hi" });
  const mw = M.rrect(mx0, mz0, 88, 58, 3).map(([a, b]) => [a, OF + 3.1, b]);
  s += `<path class="dialface" d="${M.line3(mw, P, true)}"/><clipPath id="mw"><path d="${M.line3(mw, P, true)}"/></clipPath>`;
  let a0 = "", t0 = "", t1 = "", t2 = "";
  for (let i = 0; i <= 28; i++) { const a = (-MW + (2 * MW * i) / 28) * M.RAD; a0 += `${i ? "L" : "M"}${(Math.sin(a) * MR).toFixed(2)} ${(-Math.cos(a) * MR).toFixed(2)}`; }
  for (let i = 0; i <= 20; i++) { const a = (-MW + (2 * MW * i) / 20) * M.RAD, l = i % 5 ? 2.4 : 4.6, d = `M${(Math.sin(a) * MR).toFixed(2)} ${(-Math.cos(a) * MR).toFixed(2)}L${(Math.sin(a) * (MR + l)).toFixed(2)} ${(-Math.cos(a) * (MR + l)).toFixed(2)}`; if (i % 5) t0 += d; else { t1 += d; const b = i ? a : -37 * M.RAD; t2 += `<text class="ft" data-tone="hi" font-size="6.6" text-anchor="middle" x="${(Math.sin(b) * (MR - 6)).toFixed(2)}" y="${(-Math.cos(b) * (MR - 6) + 2.2).toFixed(2)}">${i * 5}</text>`; } }
  s += `<g clip-path="url(#mw)"><g transform="${faceY(MX, OF + 3.2, MZ)}"><path class="iso-line" data-tone="hi" d="${a0}"/><path class="iso-line fine" data-tone="mid" data-free="end" d="${t0}"/><path class="iso-line" data-tone="hi" data-free="end" d="${t1}"/>${t2}<text class="ft" data-tone="hi" font-size="6.2" text-anchor="middle" y="-16">${txt("SIGNAL %")}</text><g data-needle transform="rotate(${-MW})"><path class="needle-sh" d="M1.3 1L1.3 ${-MR}"/><path class="needle" d="M0 0L0 ${-(MR + 2.6)}"/></g></g>`;
  s += `<path class="glint" d="${M.line3([[mx0 + 9, OF + 3.3, mz0 + 58], [mx0 + 20, OF + 3.3, mz0 + 58], [mx0 + 5, OF + 3.3, mz0], [mx0, OF + 3.3, mz0], [mx0, OF + 3.3, mz0 + 24]], P, true)}"/></g>`;
  s += turn([[0, 4], [1.6, 4], [2.2, 3.2]], Y([MX, OF + 3.1, MZ - 1]), { className: "m-black", tone: "hi" });
  // Q selector
  const qx = OX + OW - 31, qz = 36;
  s += text(faceY(qx - 11, f, 57), txt("LOW"), { size: txt("LOW") === "LOW" ? 7.6 : 5.4, cls: "pan" }) + text(faceY(qx + 11, f, 57), txt("HIGH"), { size: txt("LOW") === "LOW" ? 7.6 : 5.4, cls: "pan" }) + text(faceY(qx, f, 13), "Q", { size: 10, cls: "pan" });
  s += turn([[0, 13], [1.4, 13]], Y([qx, OF + 1.4, qz]), { className: "m-brass", tone: "hi" }) + turn([[1.4, 9.4], [7, 9]], Y([qx, OF + 1.4, qz]), { className: "m-bakelite", tone: "hi", crease: "faint" }) + `<g data-sel></g>`;
  out.push(s);
}
const QX = OX + OW - 31, QZ = 36;
// front label on the board
{
  const pl = { x: 20, y: 48, w: 92, d: 18, r: 2 };
  out.push(S(k.slabOf(pl, 0, 1, P, 3), { tone: "mid", crease: "none" }) + text(top(66, 60.4, 1), txt("L 200 \u00b5H, C 40 TO 400 pF"), { size: 7.4, tone: "hi" }) + D([[23, 57, 1], [109, 57, 1]], { size: 0.8 }));
}
const label = txt("An old radio set on a board. A variable capacitor with semicircular vanes that swing between fixed vanes when its knob turns, a fixed copper coil, and a wooden cabinet with a station scale, a tuning meter and a Q selector.");
const svg = k.figureSvg({ width: W, height: H, label, body: out.join("") }).replace("<svg", '<svg preserveAspectRatio="xMaxYMid meet"');
const html = `<main class="iso-plate card side tun">
<div class="stage">${svg}<dl class="read" data-readout>${cell(txt("Capacitance C"), txt("C"), "c", "")}${cell(txt("Resonance f\u2080"), txt("f\u2080"), "f", "")}${cell(txt("Meter |I|/I\u2098\u2090\u2093"), txt("Meter"), "m", "")}${cell(txt("Q at f\u2080"), txt("Q"), "q", "")}</dl>
<p class="msg"><span data-a></span><br><span data-b></span></p></div>
<div class="ctl"><label class="sl"><span><i class="l">${txt("Tuning knob")}</i><i class="s">${txt("Tuning")}</i> <b data-p></b></span><input type="range" min="0" max="1" step="0.002" value="0.5" data-tune></label>
<fieldset><legend>${txt("Selectivity")}</legend><div class="seg"><button class="b" type="button" data-q="0" aria-pressed="false">${txt("Low Q")}</button><button class="b" type="button" data-q="1" aria-pressed="true">${txt("High Q")}</button></div></fieldset></div>
<p class="vh" aria-live="polite" data-live></p></main>`;
const css = SIDE + `
.wind{stroke-width:.9!important}.bore{fill:#1a2a38}html[data-theme=dark] .bore{fill:#060d14}[data-r=m]{color:var(--i)}.msg{color:var(--ink)}
.ft.pan{fill:#14212c}.stn{fill:var(--v)}.ft.stnt{fill:var(--v)}[data-sel],[data-knob]{pointer-events:none}.iso-svg .ptr{fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round}
@media(max-width:520px){.wind{stroke-width:.4!important}.msg{left:0;right:auto;top:auto;bottom:0;text-align:left;max-width:128px}.iso-svg .ptr{stroke-width:1.1}}`;
const script = `${SHARED}
var P=${JSON.stringify(P)},SX=${SX},SZ=${SZ},RR=${RR},TH=${TH},KF=${KF},QX=${QX},QZ=${QZ},QF=${OF + 1.4},PX0=${PX0 - DX},PW=${PW},MW=${MW};
var IL=200e-6,CMIN=40e-12,CMAX=400e-12,RES=[90,12],STN=[["A",650e3],["B",1000e3]];
${LIVE}
var tune=q("[data-tune]"),needle=q("[data-needle]"),ptr=q("[data-ptr]"),knob=q("[data-knob]"),sel=q("[data-sel]"),rot=all("[data-rot]");
var S={u:.5,x:.5,hi:1,n:-MW,sa:30,phase:0};
// model: C falls in step with the overlap as the vanes swing out; |I|/Imax = R/|Z| at the station's frequency
function cap(u){return CMAX-(CMAX-CMIN)*u}
function res(f,u,R){var w=2*Math.PI*f,x=w*IL-1/(w*cap(u));return R/Math.sqrt(R*R+x*x)}
function model(){var R=RES[S.hi],C=cap(S.u),f=1/(2*Math.PI*Math.sqrt(IL*C)),a=res(STN[0][1],S.u,R),b=res(STN[1][1],S.u,R);return {C:C,f:f,Q:2*Math.PI*f*IL/R,a:a,b:b,m:Math.max(a,b)}}
function drawVanes(){
  // overlap 1 at u = 0 (vanes down inside the fixed ones), 0 at u = 1 (vanes straight up)
  var a=180+180*S.x,p=[],i,o={tone:"hi",crease:"none",cls:"m-brass"};
  for(i=0;i<=22;i++){var t=(180*i/22)*RAD;p.push([RR*Math.cos(t),RR*Math.sin(t)])}
  for(i=1;i<8;i++){var t2=(180+180*i/8)*RAD;p.push([6.5*Math.cos(t2),6.5*Math.sin(t2)])}
  var poly=spin(p,[SX,SZ],a);
  rot.forEach(function(g){var y=+g.dataset.rot;g.innerHTML=prism("y",poly,y,y+TH,P,o)});
  var F=KF+24.1,h='<path class="ptr" d="'+line3(spin([[0,2],[0,8.6]],[SX,SZ],a).map(function(p){return [p[0],F,p[1]]}),P)+'"/>',d="";
  for(i=0;i<24;i++)d+=line3(spin([[0,12.4],[0,i%6?14:15.4]],[SX,SZ],a+i*15).map(function(p){return [p[0],KF+14.6,p[1]]}),P);
  knob.innerHTML='<path class="iso-line fine" data-tone="mid" data-free="both" d="'+d+'"/>'+h;
  ptr.setAttribute("transform","translate("+(PX0+PW*S.x).toFixed(2)+" 0)");
}
function drawSel(){
  sel.innerHTML=prism("y",spin(rrect(-2.4,-9,4.8,21,2,3),[QX,QZ],S.sa),QF+7,QF+11,P,{tone:"hi",crease:"none",cls:"m-bakelite"})+'<path class="ptr" d="'+line3(spin([[0,3],[0,10]],[QX,QZ],S.sa).map(function(p){return [p[0],QF+11.1,p[1]]}),P)+'"/>';
}
function pc(v){return ${txt(`(v*100).toFixed(0)+"%"`)}}
function read(){
  var m=model();put("c",(m.C*1e12).toFixed(0)+" pF");put("f",(m.f/1e3).toFixed(0)+" kHz");put("m",pc(m.m));put("q",m.Q.toFixed(m.Q<20?1:0));
  q("[data-p]").textContent=pc(1-S.u)+"${txt(" overlap")}";q("[data-a]").textContent="A, 650 kHz: "+pc(m.a);q("[data-b]").textContent="B, 1000 kHz: "+pc(m.b);
}
function step(dt){
  var busy=false,e=calm?1:1-Math.exp(-dt/.09),m=model(),g=-MW+2*MW*m.m,t=S.hi?-30:30;
  if(S.x!==S.u){S.x+=(S.u-S.x)*e;if(Math.abs(S.u-S.x)<.0006)S.x=S.u;else busy=true;drawVanes()}
  if(S.n!==g){S.n+=(g-S.n)*e;if(Math.abs(g-S.n)<.05)S.n=g;else busy=true;needle.setAttribute("transform","rotate("+S.n.toFixed(2)+")")}
  if(S.sa!==t){S.sa+=(t-S.sa)*e;if(Math.abs(t-S.sa)<.4)S.sa=t;else busy=true;drawSel()}
  return busy;
}
function words(){var m=model();return "C "+(m.C*1e12).toFixed(0)+"${txt(" picofarads, resonance ")}"+(m.f/1e3).toFixed(0)+"${txt(" kilohertz, meter ")}"+${txt(`(m.m*100).toFixed(0)+" percent, Q "`)}+m.Q.toFixed(0)+${txt(`". Station A "+(m.a*100).toFixed(0)+" percent, station B "+(m.b*100).toFixed(0)+" percent."`)}}
function setU(){S.u=+tune.value;tune.setAttribute("aria-valuetext",(model().f/1e3).toFixed(0)+"${txt(" kilohertz")}");read();run()}
tune.addEventListener("input",function(){setU();say(words)});
all("[data-q]").forEach(function(b){b.addEventListener("click",function(){S.hi=+b.dataset.q;all("[data-q]").forEach(function(o){o.setAttribute("aria-pressed",o===b)});read();run();say(words,300)})});
setU();S.x=S.u;S.sa=-30;S.n=-MW+2*MW*model().m;needle.setAttribute("transform","rotate("+S.n.toFixed(2)+")");drawVanes();drawSel();
window.fig={state:S,model:model,res:res};
`;
page({ file: "tuner.html", title: txt("Tuning a radio"), css, body: html, script, used: ["red", "black", "copper", "brass", "alu", "ceramic", "wood", "bakelite"] });
