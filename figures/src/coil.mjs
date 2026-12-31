import { k, G, M, tools, page, txt, per, SHARED, LIVE, SIDE, cell } from "./lib.mjs";
const W = 560, H = 390;
const B = { x: -138, y: -86, w: 298, d: 172, r: 11 };
const P = k.fitProjection([...k.boxCorners(B, -16, 0), [-126, -66, 80], [-52, -64, 88], [44, -64, 88]], W, H, { pad: 6, azimuth: 58, elevation: 30 });
const T = tools(P);
const { S, L, D, X, Y, turn, box, cyl, pr, faceX, faceY, text, screw, post, base, meter, top, battery } = T;
const FZ = 1.8, R = 1.7;
const bend = (p, r = 8) => G.fillet(p, r);
const out = [base(B, 10)];
const wire = (cls, flow, pts, r) => out.push(M.cable(bend(pts, r), R, P, { cls, flow }));
const jd = (x, y) => out.push(cyl(x, y, 0, 3.6, 4.2, { className: "m-brass" }));
// ---- geometry of the coil and its core
const CY = 24, CZ = 38, XA = -58, XB = 27, LC = 88, TRAVEL = 85, RC = 10;
const T1 = [16, 56], T2 = [-50, 56];
const SX = 88, SX2 = 124, SY = -58, SZ = 15; // knife switch: hinge, jaw, line, hinge height

// ---- wires on the floor, each one drawn in the direction the current takes
wire("w-red", "s", [[-76, -57, FZ], [-76, -76, FZ], [66, -76, FZ], [66, SY, FZ], [71, SY, FZ]]);
wire("w-red", "s", [[141, SY, FZ], [149, SY, FZ], [149, 76, FZ], [T1[0], 76, FZ]]);
wire("w-red", "d", [[-112, 50, FZ], [-112, 76, FZ], [T1[0], 76, FZ]]);
wire("w-red", "c", [[T1[0], 76, FZ], [T1[0], 64, FZ]], 1);
wire("w-black", "c", [[T2[0] - 3, 68, FZ], [-84, 68, FZ], [-84, -11, FZ], [24, -11, FZ], [24, -16, FZ]], 5);
wire("w-black", "c", [[-43, -24, FZ], [-70, -24, FZ]]);
wire("w-black", "s", [[-70, -24, FZ], [-70, -45, FZ]]);
wire("w-black", "d", [[-70, -24, FZ], [-112, -24, FZ], [-112, -7, FZ]]);
jd(T1[0], 76); jd(-70, -24);

// ---- battery
{
  const x = -128, y = -66;
  out.push(battery({ x, y, w: 42, d: 28, h: 56, label: "6 V" }));
  out.push(M.cable(bend([[x + 40, y + 9, 68.5], [-76, y + 9, 68.5], [-76, y + 9, FZ]], 5), R, P, { cls: "w-red", flow: "s" }));
  out.push(M.cable(bend([[-70, y + 21, FZ], [-70, y + 21, 68.5], [x + 40, y + 21, 68.5]], 5), R, P, { cls: "w-black", flow: "s" }));
}
// ---- ammeter, in series with the coil
{
  const x = -54, y = -66, w = 94, d = 26;
  out.push(meter({ x, y, w, d, h: 88, r: 49, sweep: 46, n: 16, every: 4, unit: "A", cz: 19, labels: [["0", -39], ["0.2", -23], ["0.4", 0], ["0.6", 23], ["0.8", 46]] }));
  for (const [tx, c] of [[-36, "m-black"], [24, "m-red"]]) out.push(box(tx - 7, -31, 0, 14, 14, 4, { r: 2 }) + post(tx, -24, 4, c, 0.8));
}
// ---- knife switch
{
  let s = box(SX - 15, SY - 13, 0, 67, 26, 7, { r: 4, tone: "hi", crease: "lo", bevel: 0.8 });
  s += L(k.planOutline({ x: SX - 12, y: SY - 10, w: 61, d: 20, r: 2.5 }, 7, P, 4), { tone: "faint" });
  for (const x of [SX, SX2]) s += box(x - 6, SY - 6, 7, 12, 12, 1.5, { className: "m-brass", bevel: 0, r: 1 });
  for (const [x, dx] of [[SX, -9.5], [SX2, 9.5]]) s += cyl(x + dx, SY, 7, 3.4, 3, { className: "m-brass" }) + L(k.lineOnTop([x + dx - 2.6, SY - 2], [x + dx + 2.6, SY + 2], 10, P), { tone: "lo", className: "fine" });
  const jaw = [[SX2 - 5, 8.5], [SX2 + 5, 8.5], [SX2 + 5, 15], [SX2 + 3.4, 21], [SX2 - 3.4, 21], [SX2 - 5, 15]], ear = M.rrect(SX - 5, 8.5, 10, 12.5, 2.4);
  s += pr("y", ear, SY - 4.6, SY - 2.4, { cls: "m-brass" }) + pr("y", jaw, SY - 4.6, SY - 2.4, { cls: "m-brass" });
  s += `<g data-blade></g>`;
  s += pr("y", ear, SY + 2.4, SY + 4.6, { cls: "m-brass" }) + pr("y", jaw, SY + 2.4, SY + 4.6, { cls: "m-brass" });
  s += turn([[0, 2.8], [1.4, 2.8], [1.8, 2.2]], Y([SX, SY + 4.6, SZ]), { className: "m-brass" });
  out.push(`<g data-switch>${s}</g>`);
}
// ---- flyback diode on a terminal block, cathode band toward the front
{
  let s = box(-123, -6, 0, 22, 52, 7, { r: 3, tone: "hi", crease: "lo", bevel: 0.8 });
  s += L(k.planOutline({ x: -120.5, y: -3.5, w: 17, d: 47, r: 2 }, 7, P, 4), { tone: "faint" });
  const F = Y([-112, 0, 15]);
  const pillar = (y) => cyl(-112, y, 7, 4, 5.5, { className: "m-brass", steps: 6 });
  s += pillar(2) + turn([[0, 1.3], [12, 1.3]], F, { className: "m-alu", crease: "none" });
  s += turn([[10, 4.6], [11, 6], [25, 6]], F, { className: "m-black", tone: "hi", crease: "faint" }) + turn([[25, 6.1], [28.5, 6.1]], F, { className: "m-ceramic", crease: "none" }) + turn([[28.5, 6], [30, 6], [31, 4.6]], F, { className: "m-black", tone: "hi", crease: "faint" });
  s += pillar(38) + turn([[31, 1.3], [40, 1.3]], F, { className: "m-alu", crease: "none" });
  for (const y of [2, 38]) s += cyl(-112, y, 16, 3, 2.4, { className: "m-brass" });
  out.push(s);
}
// ---- coil former on its plinth
{
  let s = box(XA - 6, CY - 29, 0, XB - XA + 10, 71, 8, { r: 4, tone: "hi", crease: "lo", bevel: 1 });
  s += L(k.planOutline({ x: XA - 3, y: CY - 26, w: XB - XA + 4, d: 65, r: 2.5 }, 8, P, 4), { tone: "faint" });
  const end = (x) => pr("x", M.rrect(CY - 26, 8, 52, 57, 7), x, x + 5, { tone: "hi", crease: "faint", cls: "m-wood" });
  s += end(XA);
  const F = X([0, CY, CZ]), a = XA + 5, b = XB - 5, r = 22.5, n = 30;
  s += turn([[a, r], [b, r]], F, { className: "m-copper", tone: "hi", crease: "none" });
  let w = ""; for (let i = 1; i < n; i++) w += G.arcOf(F, a + ((b - a) * i) / n, r, P);
  s += L(w, { tone: "mid", className: "wind" });
  const hot = `<path class="hot" data-hot d="${w}"/>`;
  s += hot + end(XB - 5);
  for (const [y, z] of [[CY - 19, 15], [CY + 19, 15], [CY - 19, 58], [CY + 19, 58]]) s += turn([[0, 2], [0.8, 2]], X([XB, y, z]), { tone: "mid", className: "m-brass" });
  s += S(G.disc(0, 1.2, RC + 4.5, X([XB, CY, CZ]), P), { className: "m-brass", crease: "none" });
  s += `<path class="bore" d="${G.circleOf(X([XB, CY, CZ]), 1.25, RC + 1.6, P)}"/>`;
  s += text(top(-17, 61, 8), txt("COIL, 10 \u03a9"), { size: 8, tone: "hi" });
  s += post(T1[0], T1[1], 8, "m-red", 0.85) + post(T2[0], T2[1], 8, "m-black", 0.85);
  out.push(s);
  out.push(M.cable(bend([[T1[0], 58, 11], [T1[0], 69, 11], [T1[0], 69, FZ], [T1[0], 71.5, FZ]], 2.5), R, P, { cls: "w-red", flow: "-c" }));
  out.push(M.cable(bend([[T2[0], 58, 11], [T2[0], 68, 11], [T2[0], 68, FZ], [T2[0] - 8, 68, FZ]], 2.2), R, P, { cls: "w-black", flow: "c" }));
}
// ---- rails, scale and the sliding core
for (const y of [CY - 14, CY + 9]) out.push(box(XB + 5, y, 0, 110, 5, 5, { r: 1, bevel: 0.4 }), D([[XB + 9, y + 2.5, 5], [XB + 111, y + 2.5, 5]], { size: 0.7 }));
out.push(box(XB + 111, CY - 15, 0, 6, 30, 9, { r: 1.2, bevel: 0.5 }));
const st = { x: 33, y: 46, w: 98, d: 13, r: 1 };
out.push(S(k.slabOf(st, 0, 1, P, 3), { tone: "mid", crease: "none" }));
// carriage pointer sits at x = core end + 7; 100 % in is the left end
const X0 = XB + LC + 7 - TRAVEL, tk = k.topTicks(X0, X0 + TRAVEL, TRAVEL / 10, 5, st.y, 1, [2.6, 4.6], P);
out.push(L(tk.minor, { tone: "mid", className: "fine" }), L(tk.major, { tone: "hi" }));
for (const [x, t] of [[X0 + 5, txt("100%")], [X0 + TRAVEL / 2, "50"], [X0 + TRAVEL, "0"]]) out.push(text(top(x, 56.8, 1), t, { size: 6.6, tone: "hi" }));
out.push(`<g data-core></g>`);

const label = txt("A copper coil on a wooden former with an iron core that slides in and out of it. The coil is wired to a 6 volt battery through a knife switch, with an ammeter in series and a flyback diode across the coil and the meter.");
const svg = k.figureSvg({ width: W, height: H, label, body: out.join("") }).replace("<svg", '<svg preserveAspectRatio="xMaxYMid meet"');
const html = `<main class="iso-plate card side coi">
<div class="stage">${svg}<dl class="read" data-readout>${cell(txt("Inductance L"), txt("L"), "l", "")}${cell(txt("Time constant L/R"), txt("\u03c4 = L/R"), "t", "")}${cell(txt("Current i"), txt("Current i"), "i", "")}${cell(txt("Stored energy"), txt("Energy"), "e", "")}</dl>
<p class="msg"><b data-clock></b><span class="l">${txt("Time runs 200 times slower than real. Total R is 10 \u03a9, ideal diode.")}</span><span class="s">${txt("200\u00d7 slower")}</span></p></div>
<div class="ctl"><label class="sl"><span><i class="l">${txt("Iron core inside the coil")}</i><i class="s">${txt("Core in coil")}</i> <b data-p></b></span><input type="range" min="0" max="100" step="1" value="50" data-pos></label>
<button class="b" type="button" data-go aria-pressed="false"><span class="l">${txt("Close the switch")}</span><span class="s">${txt("Close switch")}</span></button><button class="b" type="button" data-step hidden>${txt("Step one \u03c4")}</button></div>
<p class="vh" aria-live="polite" data-live></p></main>`;
const css = SIDE + `
.coi [data-go]{flex:none;min-width:158px}.wind{stroke-width:.9!important}.bore{fill:#1a2a38}html[data-theme=dark] .bore{fill:#060d14}
.iso-svg .hot{fill:none;stroke:#ffdf94;stroke-width:1.2;opacity:0}
[data-r=i]{color:var(--i)}[data-switch]{cursor:pointer}.msg b{display:block;color:var(--ink)}
@media(max-width:520px){.coi [data-go]{min-width:92px}.iso-svg .hot{stroke-width:.45}.msg{left:0;right:auto;top:auto;bottom:0;text-align:left;max-width:128px}.wind{stroke-width:.4!important}}`;
const script = `${SHARED}
var P=${JSON.stringify(P)},CY=${CY},CZ=${CZ},XB=${XB},LC=${LC},TR=${TRAVEL},RC=${RC},SX=${SX},SY=${SY},SZ=${SZ};
var V=6,R=10,L0=.02,L1=.18,SLOW=200,OPEN=52,SW=46,FULL=.8;
${LIVE}
var pos=q("[data-pos]"),go=q("[data-go]"),stp=q("[data-step]"),clock=q("[data-clock]"),needle=q("[data-needle]"),core=q("[data-core]"),blade=q("[data-blade]");
// model: L grows with the length of iron inside, di/dt = (v - R i)/L. A hand moves the core in
// about a second, hundreds of time constants, so the voltage of that motion is left out.
var S={f:.5,x:.5,on:false,i:0,t:null,ang:OPEN,to:OPEN,phase:0};
function ind(){return L0+L1*S.f}
function goal(){return S.on?V/R:0}
function model(){var l=ind();return {L:l,tau:l/R,i:S.i,E:.5*l*S.i*S.i}}
function ma(a){return a*1000}
function mA(a){return a<.0005?"0 mA":ma(a).toFixed(0)+" mA"}
function mJ(e){e*=1000;return e<.005?"0 mJ":e<10?e.toFixed(2)+" mJ":e.toFixed(1)+" mJ"}
function drawCore(){
  var o={tone:"hi",crease:"none",cls:"m-iron"},xr=XB+LC-TR*S.x,c=[],i,n=30;
  for(i=0;i<n;i++)c.push([CY+RC*Math.cos(i/n*2*Math.PI),CZ+RC*Math.sin(i/n*2*Math.PI)]);
  var h=prism("z",rrect(xr,CY-17,14,34,2,2),5,10,P,{tone:"hi",crease:"lo"});
  h+=prism("x",c,XB+1.2,xr+1,P,o);
  h+=prism("x",[[CY-9,10],[CY+9,10],[CY+13,CZ-6],[CY+13,CZ+9],[CY+8,CZ+14],[CY-8,CZ+14],[CY-13,CZ+9],[CY-13,CZ-6]],xr+1,xr+13,P,{tone:"hi",crease:"lo"});
  var k=[];for(i=0;i<18;i++)k.push([CY+7*Math.cos(i/9*Math.PI),CZ+7*Math.sin(i/9*Math.PI)]);
  var s=k.map(function(p){return [CY+(p[0]-CY)*.42,CZ+(p[1]-CZ)*.42]});
  h+=prism("x",s,xr+13,xr+17,P,{tone:"hi",crease:"none"})+prism("x",k,xr+17,xr+24,P,{tone:"hi",crease:"faint",cls:"m-red"});
  // pointer on the scale strip
  h+=prism("z",[[xr+4,CY+17],[xr+10,CY+17],[xr+10,CY+20],[xr+7,CY+24.5],[xr+4,CY+20]],5,7,P,{tone:"hi",crease:"none",cls:"m-red"});
  core.innerHTML=h;
}
function drawBlade(){
  var c=[SX,SZ],a=S.ang,o=function(m){return {tone:"hi",crease:"faint",cls:m}};
  blade.innerHTML=prism("y",spin(rect(-4,-2.2,46,4.4),c,a),SY-1.7,SY+1.7,P,o("m-brass"))+prism("y",spin(rect(40,-3.2,4,6.4),c,a),SY-3.2,SY+3.2,P,o("m-brass"))+prism("y",spin(rrect(42,-4.4,22,8.8,3.4,3),c,a),SY-4.4,SY+4.4,P,o("m-red"));
}
function read(){
  var m=model();put("l",(m.L*1000).toFixed(0)+" mH");put("t",(m.tau*1000).toFixed(1)+" ms");put("i",mA(m.i));put("e",mJ(m.E));
  q("[data-p]").textContent=${txt(`Math.round(S.f*100)+"%"`)};
  clock.textContent=S.t===null?"":${txt(`(S.t*1000).toFixed(1)+" ms after "+(S.on?"closing":"opening")`)};
}
function show(){
  needle.setAttribute("transform","rotate("+(-SW+2*SW*Math.min(1.02,S.i/FULL)).toFixed(2)+")");
  var g=S.i<.004?0:Math.min(1,.35+S.i/(V/R)*.65);
  all("[data-flow-in]").forEach(function(f){var n=f.dataset.flowIn,b=n[0]==="-",m=b?n.slice(1):n,act=m==="c"||(m==="s"?S.on:!S.on);
    f.style.opacity=act?g.toFixed(2):0;f.style.strokeDashoffset=((b?1:-1)*S.phase).toFixed(1)});
  q("[data-hot]").style.opacity=(S.i/(V/R)*.85).toFixed(2);
  read();
}
function advance(t){S.i=goal()+(S.i-goal())*Math.exp(-t*R/ind());if(S.t!==null)S.t+=t}
function done(){return Math.abs(S.i-goal())<.002*V/R}
function settle(){S.i=goal()}
var told=true;
function step(dt){
  var busy=false,e=calm?1:1-Math.exp(-dt/.12);
  if(S.x!==S.f){S.x+=(S.f-S.x)*e;if(Math.abs(S.f-S.x)<.002)S.x=S.f;else busy=true;drawCore()}
  if(S.ang!==S.to){S.ang+=Math.sign(S.to-S.ang)*Math.min(Math.abs(S.to-S.ang),dt*190);drawBlade();busy=true;if(S.on&&S.ang===0)S.t=0}
  // current starts when the blade is home, and leaves the battery path as soon as it lifts
  if(!calm&&!(S.on&&S.ang>0)&&!done()){advance(dt/SLOW);if(done())settle();else busy=true;
    if(S.i===goal()&&!told){told=true;say(S.on?"${txt("Current has settled at 600 milliamperes. Stored energy ")}"+mJ(model().E).replace(" mJ","${txt(" millijoules")}")+".":"${txt("Current has died away. No energy left in the coil.")}",0)}}
  if(!calm&&S.i>.004){S.phase+=S.i/(V/R)*110*dt;busy=true}
  show();return busy;
}
function flip(){
  S.on=!S.on;S.to=S.on?0:OPEN;S.t=S.on&&!calm?null:0;told=false;
  go.setAttribute("aria-pressed",S.on);go.querySelector(".l").textContent=S.on?"${txt("Open the switch")}":"${txt("Close the switch")}";go.querySelector(".s").textContent=S.on?"${txt("Open switch")}":"${txt("Close switch")}";
  if(calm){S.ang=S.to;drawBlade()}
  say((S.on?"${txt("Switch closed. Current climbs toward 600 milliamperes")}":"${txt("Switch open. Current goes on through the diode and dies away")}")+"${txt(" with a time constant of ")}"+(model().tau*1000).toFixed(1)+"${txt(" milliseconds.")}"+(calm?"${txt(" Press Step to move on by one time constant.")}":""),0);
  run();
}
go.addEventListener("click",flip);q("[data-switch]").addEventListener("click",flip);
stp.hidden=!calm;stp.addEventListener("click",function(){if(S.t===null)S.t=0;advance(ind()/R);if(done())settle();show();say("${txt("Current ")}"+mA(S.i).replace("mA","${txt("milliamperes")}")+${txt(`", "+(S.t*1000).toFixed(1)+" milliseconds after "+(S.on?"closing":"opening")`)}+".",200)});
function setPos(){S.f=+pos.value/100;pos.setAttribute("aria-valuetext",${txt(`pos.value+" percent in"`)})}
pos.addEventListener("input",function(){setPos();run();say(function(){var m=model();return "${txt("Core ")}"+pos.value+"${txt(" percent in. Inductance ")}"+(m.L*1000).toFixed(0)+"${txt(" millihenries, time constant ")}"+(m.tau*1000).toFixed(1)+"${txt(" milliseconds.")}"})});
setPos();S.x=S.f;drawCore();drawBlade();show();
window.fig={state:S,model:model,advance:advance};
`;
page({ file: "coil.html", title: txt("A coil and its current"), css, body: html, script, used: ["red", "black", "copper", "brass", "alu", "ceramic", "iron", "wood"] });
