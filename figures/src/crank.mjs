import { k, G, M, tools, page, txt, per, SHARED, LIVE, SIDE, cell } from "./lib.mjs";
const W = 560, H = 390;
const B = { x: -172, y: -34, w: 318, d: 74, r: 10 };
const P = k.fitProjection([...k.boxCorners(B, -16, 0), [22, -5, 116], [136, -5, 112], [-160, -12, 112]], W, H, { pad: 6, azimuth: 62, elevation: 27 });
const T = tools(P);
const { S, L, D, X, Y, Z, turn, box, cyl, pr, faceY, text, screw, base, top } = T;
const out = [base(B, 10)];
const line = (pts, o) => L(M.line3(pts, P), o);
// ---- the machine. Wheel centre (WX, WZ), pins at radius A, pens at x = PX, paper in the plane y = PY
const WX = 72, WZ = 60, A = 30, RW = 41, PX = -16, PY = 2, PL = -148, Z0 = 20, Z1 = 100, TURN = 72; // TURN: paper length for one turn
const GX = 13, F1 = 11, F2 = -15, KX = 124, KZ = 26, KA = 12;
const RY = -4, RR = 6, RL = PL - 4, RRL = 8; // supply roll on the right, take-up roll on the left
// ---- feet of the paper frame, back bar
for (const x of [RL, -2]) out.push(box(x - 13, -16, 0, 26, 26, 7, { r: 3, tone: "mid" }));
// ---- rear guide rod and rear yoke (pin 2). Its slotted bar runs behind the wheel housing.
out.push(box(GX - 7, F2 - 6, 0, 14, 12, 6, { r: 2 }), cyl(GX, F2, 6, 2, 106, { className: "m-alu", crease: "none" }));
out.push(`<g data-y2>${pr("y", M.rrect(PX - 2, WZ - 2.6, WX + 40 - PX, 5.2, 1), F2 - 2, F2 + 2, { cls: "m-blue" })}${pr("y", M.rrect(GX - 5, WZ - 8, 10, 16, 1.6), F2 - 5, F2 + 5, { cls: "m-blue" })}</g>`);
// ---- paper on its two rolls
{
  const roll = (x, r) => cyl(x, RY, 7, r + 3, 3, {}) + turn([[10, r], [110, r]], Z([x, RY, 0]), { tone: "hi", className: "paper", crease: "none" }) + cyl(x, RY, 110, r + 3, 3, {}) + cyl(x, RY, 113, 2.4, 4, { className: "m-brass" }) + D([[x, RY, 117]], { size: 0.6 });
  const bar = (z) => box(RL, RY - 2.5 - 9, z, -2 - RL, 4, 4, { r: 0.8, bevel: 0 });
  out.push(roll(RL, RRL));
  const pap = [[RL, PY + 2, Z0 - 6], [-2, PY, Z0 - 6], [-2, PY, Z1 + 6], [RL, PY + 2, Z1 + 6]];
  const pp = pap.map(([x, , z]) => [x, PY, z]);
  out.push(`<path class="sheet" d="${M.line3(pp, P, true)}"/><clipPath id="sheet"><path d="${M.line3(pp, P, true)}"/></clipPath>`);
  out.push(`<g clip-path="url(#sheet)"><path class="pg" d="${[-1, -0.5, 0.5, 1].map((v) => M.line3([[RL, PY, WZ + v * A], [-2, PY, WZ + v * A]], P)).join("")}"/><path class="pg" data-grid d=""/><path class="pg ax" d="${M.line3([[RL, PY, WZ], [-2, PY, WZ]], P)}"/><path class="t2" data-t2 d=""/><path class="t1" data-t1 d=""/><g data-spot2></g></g>`);
  out.push(roll(-2, RR));
}
// ---- time ruler on the base in front of the paper: one division is a quarter turn
{
  const st = { x: PL - 4, y: 18, w: PX - PL + 12, d: 15, r: 1 };
  out.push(S(k.slabOf(st, 0, 1, P, 3), { tone: "mid", crease: "none" }));
  let mi = "", ma = "";
  for (let i = 0; PX - (i * TURN) / 12 >= PL; i++) { const x = PX - (i * TURN) / 12, d = k.lineOnTop([x, st.y], [x, st.y + (i % 3 ? 2.6 : 5)], 1, P); if (i % 3) mi += d; else ma += d; }
  out.push(L(mi, { tone: "mid", className: "fine" }), L(ma, { tone: "hi" }));
  out.push(text(top(PX - 1, st.y + 13, 1), txt("NOW"), { size: 7, tone: "hi" }), text(top(PX - TURN, st.y + 13, 1), txt("1 TURN AGO"), { size: 7, tone: "hi" }));
}
// ---- wheel housing: a plate with a bored ring that carries the wheel by its rim
{
  const hx = 17, hw = KX + 16 - hx;
  let s = box(hx - 4, -14, 0, hw + 8, 32, 7, { r: 3, tone: "hi", crease: "lo", bevel: 1 });
  s += pr("y", M.rrect(hx, 7, hw, 104, 8), -6, 5, { tone: "hi", crease: "lo" });
  for (const [x, z] of [[hx + 7, 14], [hx + 7, 104], [hx + hw - 7, 104], [hx + hw - 7, 14]]) s += turn([[0, 2.2], [0.8, 2.2]], Y([x, 5, z]), { tone: "lo" });
  // degree marks, counted counterclockwise from the top
  const tick = (a, a0, a1) => `M${(-Math.sin(a * M.RAD) * a0).toFixed(2)} ${(-Math.cos(a * M.RAD) * a0).toFixed(2)}L${(-Math.sin(a * M.RAD) * a1).toFixed(2)} ${(-Math.cos(a * M.RAD) * a1).toFixed(2)}`;
  let mi = "", ma = ""; for (let a = 0; a < 360; a += 10) { if (a % 30) mi += tick(a, RW + 1.6, RW + 3.4); else ma += tick(a, RW + 1.6, RW + 4.6); }
  s += S(G.disc(0, 0.8, RW + 1.6, Y([WX, 5, WZ]), P), { tone: "mid", crease: "none" });
  s += `<g transform="${faceY(WX, 5.1, WZ)}"><path class="iso-line fine" data-tone="mid" data-free="end" d="${mi}"/><path class="iso-line" data-tone="hi" data-free="end" d="${ma}"/>${[["0\u00b0", 0, -46.4], ["90\u00b0", -49.4, 2.4], ["180\u00b0", 0, 51], ["270\u00b0", 51, 2.4]].map(([t, x, y]) => `<text class="ft fine" data-tone="hi" font-size="6.4" text-anchor="middle" x="${x}" y="${y}">${t}</text>`).join("")}</g>`;
  // the wheel face: spokes, hub and the two phasor lines turn as one flat drawing
  s += `<path class="wheel" d="${G.circleOf(Y([WX, 5.9, WZ]), 0, RW - 0.6, P)}"/>`;
  s += `<g transform="${faceY(WX, 5.9, WZ)}" data-hit><circle class="hitc" r="${RW}"/><g data-wheel>`;
  let sp = ""; for (let i = 0; i < 6; i++) { const w = []; for (const [r, d] of [[13, 21], [34, 26], [34, -26 + 60], [13, -21 + 60]]) w.push([Math.sin((i * 60 + d) * M.RAD) * r, -Math.cos((i * 60 + d) * M.RAD) * r]); sp += `M${w.map((p) => p.map((v) => v.toFixed(2)).join(" ")).join("L")}Z`; }
  let rim = ""; for (let i = 0; i < 48; i++) { const a = i * 7.5; rim += tick(a, RW - 2.6, RW - 0.7); }
  s += `<path class="iso-line" data-tone="lo" d="${sp}"/><path class="iso-line fine" data-tone="lo" d="${rim}"/><circle class="iso-line" data-tone="mid" r="${RW - 2.6}"/><circle class="iso-line" data-tone="lo" r="4"/>`;
  s += `<path class="ph2" data-ph2 d=""/><path class="arcp" data-arc d=""/><path class="ph1" d="M0 0L0 ${-A}"/></g></g>`;
  // crank hub, geared one to one to the wheel behind the plate
  s += turn([[0, 7.4], [2, 7.4], [2, 4.4], [5, 4.4]], Y([KX, 5, KZ]), { className: "m-brass", tone: "hi" });
  for (const x of [hx + 14, hx + hw - 14]) s += D([[x, 14, 7]], { size: 0.8 });
  out.push(s, `<g data-pin2></g>`);
}
// ---- front guide rod, front yoke with its slot, crank handle
out.push(box(GX - 7, F1 - 4, 0, 14, 11, 6, { r: 2 }), cyl(GX, F1 + 1, 6, 2, 106, { className: "m-alu", crease: "none" }));
{
  const xl = WX - A - 8, xr = WX + A + 8, h = 7.5, q = 4.2;
  // one outline: arm, bar, then a hairline cut into the slot and round it
  const poly = [[PX - 1, WZ - 2.4], [xl, WZ - 2.4], [xl, WZ - h], [xr, WZ - h], [xr, WZ + h], [xl, WZ + h], [xl, WZ + 2.4], [PX - 1, WZ + 2.4]];
  const bar = pr("y", poly, F1 - 2, F1 + 2, { cls: "m-red" });
  const sl = M.rrect(WX - A - 4.4, WZ - q, 2 * A + 8.8, 2 * q, 3.6, 5);
  const slotF = sl.map(([a, b]) => [a, F1 + 2.05, b]), slotB = sl.map(([a, b]) => [a, F1 - 2, b]);
  const nib = turn([[PY, 0.5], [PY + 4, 1.8], [F1 - 2, 1.8]], Y([PX, 0, WZ]), { className: "m-black", tone: "hi" });
  out.push(`<g data-y1>${nib}${bar}${pr("y", M.rrect(GX - 5, WZ - 8, 10, 16, 1.6), F1 - 4, F1 + 6, { cls: "m-red" })}<path class="slotw" d="${M.line3(slotF, P, true)}"/><clipPath id="slot"><path d="${M.line3(slotF, P, true)}"/></clipPath><g clip-path="url(#slot)"><path class="slotb" d="${M.line3(slotB, P, true)}"/></g><path class="iso-line" data-tone="hi" d="${M.line3(slotF, P, true)}"/>${pr("y", [[PX - 5, WZ - 3], [PX + 3, WZ - 3], [PX + 3, WZ + 3], [PX - 5, WZ + 3]], F1 - 3, F1 + 3, { cls: "m-black" })}</g>`);
}
out.push(`<g data-pin1></g><g data-crank></g>`);

const label = txt("A hand cranked wheel with two pins. Pin 1 moves a red slotted yoke up and down and pin 2 moves a blue one behind the wheel. Each yoke carries a pen, and the paper strip moves left past the pens, so each pin draws a cosine wave.");
const svg = k.figureSvg({ width: W, height: H, label, body: out.join("") }).replace("<svg", '<svg preserveAspectRatio="xMaxYMid meet"');
const html = `<main class="iso-plate card side cra">
<div class="stage">${svg}<dl class="read" data-readout>${cell(txt("Angle of pin 1"), txt("Pin 1 angle"), "a", "")}${cell(txt("Height of pin 1"), txt("Pin 1 height"), "h", "")}${cell(txt("Height of pin 2"), txt("Pin 2 height"), "g", "")}</dl>
<p class="msg"><b data-lead></b><span class="l">${txt("0\u00b0 is straight up. A is the radius of the pins.")}</span></p></div>
<div class="ctl"><label class="sl"><span><i class="l">${txt("Phase of pin 2 against pin 1")}</i><i class="s">${txt("Phase of pin 2")}</i> <b data-p></b></span><input type="range" min="-180" max="180" step="5" value="60" data-phase></label>
<button class="b" type="button" data-step><span class="l">${txt("Step 15\u00b0")}</span><span class="s">+15\u00b0</span></button>
<button class="b" type="button" data-go aria-pressed="false"><span class="l">${txt("Turn the crank")}</span><span class="s">${txt("Turn")}</span></button></div>
<p class="vh" aria-live="polite" data-live></p></main>`;
const css = SIDE + `
.cra .b{flex:none}.cra [data-go]{min-width:146px}.cra .msg b{display:block;font-size:17px;color:var(--ink);line-height:1.2;margin-bottom:2px}
html{--p1:#b8301c;--p2:#1f6d92;--sheet:#fffdf4;--grid:#c9d6dd}html[data-theme=dark]{--p1:#ff9d80;--p2:#8fd0ea;--sheet:#0f1f2c;--grid:#2c4657}
[data-r=h]{color:var(--p1)}[data-r=g]{color:var(--p2)}
.paper{--anatomy-paper:var(--sheet)}.sheet{fill:var(--sheet);fill-opacity:.9;stroke:var(--anatomy-mid);stroke-width:.8}.iso-svg .pg{fill:none;stroke:var(--grid);stroke-width:.8}.iso-svg .pg.ax{stroke:var(--anatomy-lo);stroke-width:1.1}
.iso-svg .t1,.iso-svg .t2{fill:none;stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}.iso-svg .t1{stroke:var(--p1)}.iso-svg .t2{stroke:var(--p2)}
.wheel{fill:var(--anatomy-shade-3);stroke:var(--anatomy-hi);stroke-width:.9}.hitc{fill:transparent}[data-hit]{cursor:grab;touch-action:none}[data-hit]:active{cursor:grabbing}
.iso-svg .ph1,.iso-svg .ph2{fill:none;stroke-width:3;stroke-linecap:round}.iso-svg .ph1{stroke:var(--p1)}.iso-svg .ph2{stroke:var(--p2)}.iso-svg .arcp{fill:none;stroke:var(--anatomy-hi);stroke-width:1.4}
.slotw{fill:#7d2417}.slotb{fill:var(--anatomy-shade-3)}html[data-theme=dark] .slotw{fill:#7a2c1d}[data-y1]{pointer-events:none}.pn{fill:#fff}
@media(max-width:520px){.cra [data-go]{min-width:58px}.cra .msg{max-width:none}.cra .msg b{font-size:13px;white-space:nowrap}.iso-svg .t1,.iso-svg .t2{stroke-width:1.5}.iso-svg .ph1,.iso-svg .ph2{stroke-width:1.8}.iso-svg .pg{stroke-width:.4}}`;
const script = `${SHARED}
var P=${JSON.stringify(P)},WX=${WX},WZ=${WZ},A=${A},PX=${PX},PY=${PY},PL=${PL},RL=${RL},TURN=${TURN},F1=${F1},KX=${KX},KZ=${KZ},KA=${KA},Z0=${Z0},Z1=${Z1};
${LIVE}
var ph=q("[data-phase]"),go=q("[data-go]"),stp=q("[data-step]"),el={};["y1","y2","t1","t2","grid","wheel","ph2","arc","pin1","pin2","crank","spot2"].forEach(function(n){el[n]=q("[data-"+n+"]")});
// model: pins at angles a and a + p, counted counterclockwise from straight up; the paper has
// moved left by TURN for every 360 degrees, so ink at x was put down (PX - x)/TURN turns ago.
var S={a:30,p:60,goal:60,on:false,to:null};
function h(deg){return A*Math.cos(deg*RAD)}
function norm(d){d=((d%360)+360)%360;return d}
function ring(x,z,r,n){var o=[];for(var i=0;i<n;i++)o.push([x+r*Math.cos(i/n*2*Math.PI),z+r*Math.sin(i/n*2*Math.PI)]);return o}
function trace(off){var d=[],x;for(x=PX;x>=RL;x-=1)d.push([x,PY,WZ+h(S.a+off-(PX-x)/TURN*360)]);return line3(d,P)}
function draw(){
  var z1=h(S.a),z2=h(S.a+S.p),o={tone:"hi",crease:"none"},i,g=[],x;
  el.y1.setAttribute("transform",shift([0,0,z1]));el.y2.setAttribute("transform",shift([0,0,z2]));
  el.t1.setAttribute("d",trace(0));el.t2.setAttribute("d",trace(S.p));
  // a paper line every quarter turn moves with the paper
  var m=(norm(S.a)%90)/360*TURN;for(x=PX-m;x>=RL;x-=TURN/4)g.push(line3([[x,PY,14],[x,PY,106]],P));
  for(x=PX-m+TURN/4;x<-2;x+=TURN/4)g.push(line3([[x,PY,14],[x,PY,106]],P));el.grid.setAttribute("d",g.join(""));
  el.wheel.setAttribute("transform","rotate("+(-S.a).toFixed(2)+")");
  var s=-S.p*RAD;el.ph2.setAttribute("d","M0 0L"+(Math.sin(s)*A).toFixed(2)+" "+(-Math.cos(s)*A).toFixed(2));
  var n=Math.max(2,Math.ceil(Math.abs(S.p)/6)),d="";for(i=0;i<=n;i++){var t=s*i/n;d+=(i?"L":"M")+(Math.sin(t)*17).toFixed(2)+" "+(-Math.cos(t)*17).toFixed(2)}el.arc.setAttribute("d",Math.abs(S.p)>1?d:"");
  function pin(a,y0,y1,r,cls,txt){var X=WX-A*Math.sin(a*RAD),Z=WZ+A*Math.cos(a*RAD);
    return prism("y",ring(X,Z,r,20),y0,y1,P,{tone:"hi",crease:"none",cls:cls})+'<text class="ft pn" font-size="7.5" text-anchor="middle" y="2.7" transform="'+mY(X,y1+.1,Z,P)+'">'+txt+"</text>"}
  el.pin2.innerHTML=pin(S.a+S.p,6,8.4,5,"m-blue","2");
  el.pin1.innerHTML=prism("y",ring(WX-A*Math.sin(S.a*RAD),WZ+A*Math.cos(S.a*RAD),3.8,18),F1-2,F1+2,P,{tone:"hi",crease:"none",cls:"m-alu"})+pin(S.a,F1+2,F1+4.5,5.4,"m-red","1");
  var a=S.a,c=[KX,KZ],hx=KX-KA*Math.sin(a*RAD),hz=KZ+KA*Math.cos(a*RAD);
  el.crank.innerHTML=prism("y",spin(rrect(-3.4,-4,6.8,KA+8,3,4),c,a),10,13,P,{tone:"hi",crease:"none",cls:"m-brass"})+prism("y",ring(KX,KZ,2.2,12),13,14,P,o)+prism("y",ring(hx,hz,1.8,12),13,16,P,o)+prism("y",ring(hx,hz,3.8,18),16,30,P,{tone:"hi",crease:"none",cls:"m-black"});
  // pen 2 writes from behind: its wet point shows through the paper
  el.spot2.innerHTML='<path class="t2" d="'+line3([[PX,PY,WZ+z2],[PX+.1,PY,WZ+z2]],P)+'" style="stroke-width:7px"/>';
  read();
}
function f2(v){var t=(v/A).toFixed(2);return (t==="-0.00"?"0.00":t).replace("-","\\u2212")+" A"}
function lead(){var p=S.goal;return p===0?"${txt("In phase")}":Math.abs(p)===180?"${txt("Opposite phase")}":${txt(`"Pin "+(p>0?2:1)+" leads by "+Math.abs(p)+"\\u00b0"`)}}
function read(){
  put("a",Math.round(norm(S.a))%360+"\\u00b0");put("h",f2(h(S.a)));put("g",f2(h(S.a+S.p)));
  var l=lead(),e=q("[data-lead]");if(e.textContent!==l)e.textContent=l;
}
function step(dt){
  var busy=false;
  if(S.p!==S.goal){S.p+=(S.goal-S.p)*(calm?1:1-Math.exp(-dt/.1));if(Math.abs(S.goal-S.p)<.2)S.p=S.goal;else busy=true}
  if(S.on){S.a+=60*dt;busy=true}
  else if(S.to!==null){S.a+=(S.to-S.a)*(calm?1:1-Math.exp(-dt/.09));if(Math.abs(S.to-S.a)<.15){S.a=S.to;S.to=null}else busy=true}
  draw();return busy;
}
function words(){return "${txt("Pin 1 at ")}"+Math.round(norm(S.to===null?S.a:S.to))%360+"${txt(" degrees, height ")}"+f2(h(S.to===null?S.a:S.to)).replace("\\u2212","${txt("minus ")}").replace(" A","${txt(" times A")}")+". "+lead().replace("\\u00b0","${txt(" degrees")}")+"."}
function halt(){S.on=false;go.setAttribute("aria-pressed","false");go.querySelector(".l").textContent="${txt("Turn the crank")}";go.querySelector(".s").textContent="${txt("Turn")}"}
go.addEventListener("click",function(){if(S.on){halt();say(words,100)}else{S.on=true;S.to=null;go.setAttribute("aria-pressed","true");go.querySelector(".l").textContent="${txt("Stop")}";go.querySelector(".s").textContent="${txt("Stop")}";say("${txt("Turning counterclockwise, one turn in 6 seconds.")}",0)}run()});
if(calm)go.hidden=true; // with reduced motion the reader steps the crank instead
stp.addEventListener("click",function(){if(S.on)halt();S.to=Math.round(((S.to===null?S.a:S.to)+15)/15)*15;run();say(words,500)});
function setP(){S.goal=+ph.value;q("[data-p]").textContent=(S.goal>0?"+":"")+String(S.goal).replace("-","\\u2212")+"\\u00b0";ph.setAttribute("aria-valuetext",S.goal+"${txt(" degrees, ")}"+lead().toLowerCase().replace("\\u00b0","${txt(" degrees")}"))}
ph.addEventListener("input",function(){setP();run();say(words)});
// drag the wheel round
var hit=q("[data-hit]"),grab=null;
function ang(e){var p=new DOMPoint(e.clientX,e.clientY).matrixTransform(hit.getScreenCTM().inverse());return Math.atan2(-p.x,-p.y)/RAD}
hit.addEventListener("pointerdown",function(e){halt();S.to=null;grab=ang(e);hit.setPointerCapture(e.pointerId);e.preventDefault()});
hit.addEventListener("pointermove",function(e){if(grab===null)return;var a=ang(e),d=a-grab;d-=Math.round(d/360)*360;grab=a;S.a+=d;run()});
["pointerup","pointercancel"].forEach(function(n){hit.addEventListener(n,function(){if(grab!==null){grab=null;say(words,300)}})});
setP();S.p=S.goal;draw();
window.fig={state:S,h:h};
`;
page({ file: "crank.html", title: txt("A phasor and its shadow"), css, body: html, script, used: ["red", "blue", "black", "brass", "alu"] });
