import { k, G, M, tools, page, txt, per, SHARED } from "./lib.mjs";
const W = 520, H = 400;
const SC = 4, G0 = 2 * SC; // drawing units per mm of gap
const B = { x: -46, y: -62, w: 212, d: 124, r: 9 };
const TR = { x: -18, y: 65, w: 76, d: 106, r: 7 };
const P = k.fitProjection([...k.boxCorners(B, -16, 0), ...k.boxCorners(TR, -16, 0), [0, -50, 122], [45, -50, 122]], W, H, { pad: 8, azimuth: 60, elevation: 30 });
const T = tools(P);
const { S, L, D, X, Y, Z, turn, box, cyl, pr, faceX, faceY, text, screw, post, base, top } = T;
const FZ = 1.8, R = 1.7;
const out = [];
// ---- two bases, joined by a bridge plate
out.push(base(B, 10), base(TR, 10));
out.push(box(4, 58, 0, 32, 12, 1.6, { r: 1.5, bevel: 0 }), screw(9, 64, 1.6, 1.6), screw(31, 64, 1.6, 1.6));
// rails for the plate carriage
for (const y of [-36, 31]) {
  out.push(box(-34, y, 0, 106, 5, 5, { r: 1, bevel: 0.4 }));
  out.push(D([[-29, y + 2.5, 5], [67, y + 2.5, 5]], { size: 0.7 }));
}
// gap scale on the front of the base: 1 mm is 4 units
const st = { x: -6, y: 49, w: 58, d: 7.5, r: 1 };
out.push(S(k.slabOf(st, 0, 0.8, P, 3), { tone: "lo", crease: "none" }));
const tk = k.topTicks(0, 40, 4, 5, st.y, 0.8, [2.4, 4.4], P);
out.push(L(tk.minor, { tone: "mid", className: "fine" }), L(tk.major, { tone: "hi", className: "fine" }));
out.push(text(top(48, 54.6, 0.8), "mm", { size: 5, tone: "hi", cls: "fine" }));
// track that guides the slab runner through both bases
for (const y0 of [-58, 74]) out.push(box(-5, y0, 0, 4, y0 < 0 ? 104 : 92, 3.4, { r: 0.8, bevel: 0, tone: "lo" }));
// ---- wires on the floor
const bend = (p, r = 8) => G.fillet(p, r);
const swX = 72, swY = -46;
const wire = (cls, pts) => out.push(M.cable(pts, R, P, { cls }));
wire("w-red", bend([[-13, 60, FZ], [-38, 60 - 5, FZ], [-38, -55, FZ], [40, -55, FZ], [40, swY, FZ], [56, swY, FZ]].map((p, i) => i < 2 ? [p[0], 55, FZ] : p)));
wire("w-red", [[93, swY, FZ], [104, swY, FZ]]);
wire("w-black", bend([[76, 55, FZ], [98, 55, FZ], [98, -30, FZ], [104, -30, FZ]]));
// ---- battery, behind the micrometer
{
  const x = 108, y = -54, w = 46, d = 32;
  let s = box(x - 5, y - 4, 0, w + 9, d + 8, 5, { r: 3 });
  s += pr("y", M.rrect(x, 5, w, 38, 3), y, y + d, { tone: "hi", crease: "lo", cls: "m-black" });
  const f = y + d;
  s += `<path class="bat-band" d="${M.line3([[x, f, 13], [x + w, f, 13], [x + w, f, 34], [x, f, 34]], P, true)}"/><path class="bat-side" d="${M.line3([[x + w, y, 13], [x + w, f, 13], [x + w, f, 34], [x + w, y, 34]], P, true)}"/>`;
  s += text(faceY(x + w / 2 + 5, f, 17.6), "12 V", { size: 17, cls: "bat-t" });
  s += post(x + 9, y + 9, 43, "m-red", 0.8) + post(x + 9, y + 24, 43, "m-black", 0.8);
  // leads drop down the near left side
  s = M.cable(bend([[104, swY, FZ], [104, swY, 48], [x + 7, swY + 1, 48]], 4), R, P, { cls: "w-red" }) + s;
  out.push(`<g>${s}</g>`);
  out.push(M.cable(bend([[104.5, -30, FZ], [104.5, -30, 48], [x + 7, -30, 48]], 4), R, P, { cls: "w-black" }));
}
// ---- battery switch: a small knife switch
{
  let s = box(56, swY - 9, 0, 37, 18, 6, { r: 3, tone: "hi", crease: "lo" });
  const clip = (x) => M.rrect(x - 4, 6, 8, 12, 2);
  const two = (y) => pr("y", clip(63), y, y + 2, { cls: "m-brass" }) + pr("y", clip(86), y, y + 2, { cls: "m-brass" });
  s += box(58, swY - 5, 6, 10, 10, 1.4, { className: "m-brass", bevel: 0, r: 1 }) + box(81, swY - 5, 6, 10, 10, 1.4, { className: "m-brass", bevel: 0, r: 1 });
  s += two(swY - 4) + `<g data-blade></g>` + two(swY + 2);
  out.push(`<g data-switch>${s}</g>`);
}
// ---- fixed plate (x from -5 to 0)
const PZ = 20, PH = 100, Y0 = -50;
const plateArt = (x0, x1) => pr("y", M.rect(x0, PZ, x1 - x0, PH), Y0, -Y0, { tone: "hi", crease: "lo", cls: "m-alu" });
const gusset = (x, dir) => (y) => pr("y", [[x, PZ], [x + dir * 13, PZ], [x, PZ + 34]], y, y + 6, { cls: "m-ceramic" });
{
  let s = box(-28, -44, 5, 28, 88, 7, { r: 2, bevel: 0.7 });
  s += box(-22, -46, 12, 22, 92, 8, { r: 1, className: "m-ceramic", bevel: 0 });
  s += gusset(-5, -1)(-36) + gusset(-5, -1)(30);
  s += plateArt(-5, 0);
  s += D([[-25, 40, 12], [-25, -40, 12]], { size: 0.7 });
  // terminal tab on the near edge, with its lead
  s += pr("y", M.rect(-4.5, 22, 4, 7), 50, 57, { cls: "m-brass" });
  s += M.cable(bend([[-18, 55, FZ], [-10, 55, FZ], [-10, 54.5, 25], [-4, 54.5, 25]], 4), R, P, { cls: "w-red" });
  out.push(s, `<g data-marks="p"></g>`);
}
// ---- slab goes here (between the two plates in depth)
out.push(`<g data-slab></g>`);
// ---- moving plate on its carriage, drawn at gap 0 and shifted along x
{
  let s = box(0, -44, 5, 30, 88, 7, { r: 2, bevel: 0.7 });
  s += box(0, -46, 12, 20, 92, 8, { r: 1, className: "m-ceramic", bevel: 0 });
  s += plateArt(0, 5);
  // engraved border and corner rivets on the outer face
  s += `<path class="iso-line fine" data-tone="lo" d="${M.line3([[5, -46, PZ + 4], [5, 46, PZ + 4], [5, 46, PZ + PH - 4], [5, -46, PZ + PH - 4]], P, true)}"/>`;
  s += D([[5, -42, PZ + PH - 8], [5, 42, PZ + PH - 8]], { size: 0.9 });
  s += text(faceX(5, 0, PZ + 62), "0.04 m\u00b2", { size: 13, tone: "mid" });
  s += gusset(5, 1)(-36) + gusset(5, 1)(30);
  s += box(20, -9, 12, 10, 18, 11, { r: 1.5 }) + D([[25, -5.5, 23], [25, 5.5, 23]], { size: 0.7 });
  s += pr("y", M.rect(0.5, 22, 4, 7), 50, 57, { cls: "m-brass" });
  out.push(`<g data-move transform="${k.translateAlong(P, [G0, 0, 0])}">${s}<g data-marks="n"></g></g>`);
}
out.push(`<g data-lead></g>`);
// ---- micrometer: bracket, sleeve, and a thimble that travels with the plate
{
  const F = X([0, 0, 17]);
  const spindle = `<g data-spindle></g>`;
  let s = box(74, -14, 0, 14, 28, 6, { r: 2 }) + D([[77.5, -10, 6], [77.5, 10, 6], [84.5, -10, 6], [84.5, 10, 6]], { size: 0.7 });
  s += pr("x", M.rrect(-10, 6, 20, 21, 5), 76, 86, { tone: "hi", crease: "lo" });
  s += turn([[86, 7.4], [89, 7.4]], F) + turn([[89, 5.4], [138, 5.4]], F, { tone: "hi", className: "m-alu" });
  let t = "";
  for (let i = 0; i <= 11; i++) { const x = 92 + i * SC; const a0 = 0.25, a1 = a0 + (i % 5 ? 0.5 : 0.85); const p = []; for (let j = 0; j <= 6; j++) { const a = a0 + ((a1 - a0) * j) / 6; p.push([x, 5.4 * Math.cos(a), 17 + 5.4 * Math.sin(a)]); } t += M.line3(p, P); }
  s += L(t, { tone: "hi", className: "fine" }).replace("<path", '<path data-free="both"') + L(M.line3([[89, 5.4 * Math.cos(0.25), 17 + 5.4 * Math.sin(0.25)], [138, 5.4 * Math.cos(0.25), 17 + 5.4 * Math.sin(0.25)]], P), { tone: "mid", className: "fine" });
  // thimble at gap 0
  let m = turn([[91, 6.6], [94, 8.6], [106, 8.6]], F, { tone: "hi", crease: "lo" }) + turn([[106, 9.6], [118, 9.6], [119.4, 8.4]], F, { tone: "hi", crease: "lo" }) + turn([[119.4, 4.6], [126, 4.6], [127, 3.8]], F, { tone: "hi" });
  m += `<g data-knurl></g>`;
  out.push(spindle, s, `<g data-thimble transform="${k.translateAlong(P, [G0, 0, 0])}">${m}</g>`);
}
const label = txt("A parallel plate capacitor on a bench. A fixed metal plate faces a second plate on a sliding carriage, a micrometer sets the gap, a dielectric slab slides between them on a track, and a 12 volt battery is wired to the plates through a switch.");
const svg = k.figureSvg({ width: W, height: H, label, body: out.join("") }).replace("<svg", '<svg preserveAspectRatio="xMaxYMid meet"');
const cell = (n, t, key, v) => `<div><dt>${t}</dt><dd data-r="${key}">${v}</dd></div>`;
const html = `<main class="iso-plate card side">
<div class="stage">${svg}
<dl class="read" data-readout>${cell("C", txt("Capacitance C"), "c", "177 pF")}${cell("V", txt("Voltage V"), "v", "12.0 V")}${cell("Q", txt("Charge Q"), "q", "2.12 nC")}${cell("E", txt("Energy E"), "e", "12.7 nJ")}</dl>
<p class="note">${txt("Each + on a plate edge is 0.5\u00a0nC. The gap is drawn 8 times too wide so you can see\u00a0it.")}</p></div>
<div class="ctl"><label class="sl"><span>${txt("Gap between plates")} <b data-d>2.0 mm</b></span><input type="range" min="1" max="10" step="0.1" value="2" data-gap aria-valuetext="${txt("2.0 millimetres")}"></label>
<button class="b" type="button" data-slabbtn><span class="l">${txt("Slide slab in")}</span><span class="s">${txt("Slab in")}</span></button>
<button class="b" type="button" data-bat><span class="l">${txt("Disconnect battery")}</span><span class="s">${txt("Unplug")}</span></button></div>
<p class="vh" aria-live="polite" data-live></p></main>`;
const css = `
.side .stage>svg{left:0;width:100%}.side .read{position:absolute;left:0;top:0;display:grid;grid-template-columns:1fr;gap:8px;pointer-events:none}.side .note{position:absolute;right:0;top:0;width:180px;text-align:right}
.side .b{flex:none}.side .ctl .b{min-width:124px}.side .ctl .b+.b{min-width:166px}
.bat-band{fill:#c9402a}.bat-side{fill:#9c3020}html[data-theme=dark] .bat-band{fill:#d9583f}html[data-theme=dark] .bat-side{fill:#8e3625}.ft.bat-t{fill:#fff}
.mk{fill:none;stroke-width:1.9;stroke-linecap:round}.mk.p{stroke:#b8301c}.mk.n{stroke:#0f4c66}html[data-theme=dark] .mk.p{stroke:#7d1504}html[data-theme=dark] .mk.n{stroke:#0b2b52}
[data-switch],[data-slab]{cursor:pointer}.ft.kap{fill:#16384a}html[data-theme=dark] .ft.kap{fill:#f2f8fb}
[data-r=q]{color:var(--i)}[data-r=v]{color:var(--v)}
@media(max-width:520px){.side .read{gap:2px}.side .read dt{font-size:11.5px;line-height:1.1}.side .read dd{line-height:1.05}.side .ctl .b,.side .ctl .b+.b{min-width:66px}.mk{stroke-width:1}}`;
const script = `${SHARED}
var P=${JSON.stringify(P)},SC=${SC},E0=8.854e-12,A=0.04,KAP=4,EMF=12,OUT=118;
var q=function(s){return document.querySelector(s)};
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var gap=q("[data-gap]"),slabB=q("[data-slabbtn]"),batB=q("[data-bat]"),live=q("[data-live]");
var el={slab:q("[data-slab]"),move:q("[data-move]"),th:q("[data-thimble]"),kn:q("[data-knurl]"),sp:q("[data-spindle]"),lead:q("[data-lead]"),bl:q("[data-blade]"),mp:q('[data-marks="p"]'),mn:q('[data-marks="n"]')};
var S={d:2,slab:false,on:true,out:OUT,to:OUT,blade:0,bto:0,Q:0,V:EMF};
// model: slab covers a share f of the plate area, the rest is air, so the two parts add in parallel
function cap(){var f=Math.max(0,1-S.out/100);return E0*A/(S.d/1000)*(1+(KAP-1)*f)}
function model(){var C=cap();if(S.on){S.V=EMF;S.Q=C*EMF}else S.V=S.Q/C;return {C:C,V:S.V,Q:S.Q,E:.5*S.Q*S.V}}
function sig(v){return v>=1000?v.toFixed(0):v>=100?v.toFixed(0):v>=10?v.toFixed(1):v.toFixed(2)}
function eng(j){return j>=1e-6?sig(j*1e6)+" \\u00b5J":sig(j*1e9)+" nJ"}
function shift(dx){var a=pt([dx,0,0],P),b=pt([0,0,0],P);return "translate("+(a[0]-b[0]).toFixed(2)+" "+(a[1]-b[1]).toFixed(2)+")"}
function mark(sign,x,y,z,face){var r=1.5,h=face==="y"?[[x-r,y,z],[x+r,y,z]]:[[x,y-r,z],[x,y+r,z]],v=face==="y"?[[x,y,z-r],[x,y,z+r]]:[[x-r,y,z],[x+r,y,z]];return line3(h,P)+(sign>0?line3(v,P):"")}
function marks(sign,x,n){
  var a=Math.floor(n/2),b=n-a,d="",i;
  for(i=0;i<a;i++)d+=mark(sign,x,50,120-100*(i+.5)/a,"y");
  for(i=0;i<b;i++)d+=mark(sign,x,50-100*(i+.5)/b,120,"z");
  return '<path class="mk '+(sign>0?"p":"n")+'" d="'+d+'"/>';
}
var key="";
function draw(){
  var m=model(),g=S.d*SC,y=S.out-50;
  var n=Math.max(m.Q>0?1:0,Math.round(m.Q/.5e-9));
  el.move.setAttribute("transform",shift(g));el.th.setAttribute("transform",shift(g));
  var o={tone:"hi",crease:"lo",cls:"m-glass"};
  el.slab.innerHTML=prism("y",rect(.4,4,g-.8,16),y,y+100,P,{tone:"mid",crease:"faint",cls:"m-iron"})+prism("y",rect(.2,20,g-.4,100),y,y+100,P,o)+
    '<text class="ft kap" font-size="23" text-anchor="middle" transform="'+mX(g-.1,y+50,62,P)+'">\\u03ba = 4</text>';
  if(key!==n){key=n;el.mp.innerHTML=marks(1,-2.5,n);el.mn.innerHTML=marks(-1,2.5,n)}
  // spindle between the carriage and the bracket
  el.sp.innerHTML=cable([[g+30,0,17],[76,0,17]],2.2,P,{cls:"w-steel"});
  // knurl turns with the thimble: half a millimetre a turn
  var k="",w=S.d*2*2*Math.PI,i;
  for(i=0;i<30;i++){var a=((i/30*2*Math.PI+w)%(2*Math.PI)),c=Math.cos(a),s=Math.sin(a);
    var f=c*Math.sin(P.azimuth*RAD)*Math.cos(P.elevation*RAD)+s*Math.sin(P.elevation*RAD);if(f<.12)continue;
    k+=line3([[106,9.6*c,17+9.6*s],[118,9.6*c,17+9.6*s]],P)}
  el.kn.innerHTML='<path class="iso-line fine" data-tone="lo" d="'+k+'"/>';
  var x=g+4.5,L=[[x,54.5,25],[x+7,54.5,25]];
  // slack lead: a hanging curve from the tab to the floor clip
  var c0=[x+4,54.5,25],c3=[80,55,1.8];for(i=1;i<=16;i++){var t=i/16,u=1-t;L.push([u*u*u*(x+7)+3*u*u*t*(x+22)+3*u*t*t*(c3[0]-20)+t*t*t*c3[0],55,u*u*u*25+3*u*u*t*25+3*u*t*t*1.8+t*t*t*1.8])}
  el.lead.innerHTML=cable(L,${R},P,{cls:"w-black"});
  var bl=[[-3,-1.6],[27,-1.6],[27,1.6],[-3,1.6]],hd=rrect(25,-3.4,17,6.8,2.6,3),cc=[63,13];
  el.bl.innerHTML=prism("y",spin(bl,cc,S.blade),${swY}-1.6,${swY}+1.6,P,{tone:"hi",cls:"m-brass"})+prism("y",spin(hd,cc,S.blade),${swY}-3.4,${swY}+3.4,P,{tone:"hi",cls:"m-red"});
  var t={c:sig(m.C*1e12)+" pF",v:(m.V>=100?m.V.toFixed(0):m.V.toFixed(1))+" V",q:sig(m.Q*1e9)+" nC",e:eng(m.E)};
  for(i in t){var e=q('[data-r="'+i+'"]');if(e.textContent!==t[i])e.textContent=t[i]}
  q("[data-d]").textContent=S.d.toFixed(1)+" mm";
}
var raf=0,last=0;
function tick(ms){
  var dt=last?Math.min((ms-last)/1000,.05):.016;last=ms;
  var e=calm?1:1-Math.exp(-dt/.16);
  S.out+=(S.to-S.out)*e;if(Math.abs(S.to-S.out)<.3)S.out=S.to;
  S.blade+=(S.bto-S.blade)*e;if(Math.abs(S.bto-S.blade)<.4)S.blade=S.bto;
  if(S.bto===0&&!S.on&&S.blade<4)S.on=true; // contact made when the blade is home
  draw();
  raf=(S.out!==S.to||S.blade!==S.bto)?requestAnimationFrame(tick):0;if(!raf)last=0;
}
function run(){if(!raf)raf=requestAnimationFrame(tick)}
var timer=0;
function say(){clearTimeout(timer);timer=setTimeout(function(){var m=model();live.textContent="${txt("Gap ")}"+S.d.toFixed(1)+"${txt(" millimetres, ")}"+(S.to===0?"${txt("slab in")}":"${txt("no slab")}")+"${txt(", battery ")}"+(S.on?"${txt("connected")}":"${txt("disconnected")}")+"${txt(". Capacitance ")}"+sig(m.C*1e12)+"${txt(" picofarads, voltage ")}"+m.V.toFixed(m.V>=100?0:1)+"${txt(" volts, charge ")}"+sig(m.Q*1e9)+"${txt(" nanocoulombs, energy ")}"+sig(m.E*1e9)+"${txt(" nanojoules.")}"},1100)}
gap.addEventListener("input",function(){S.d=+gap.value;gap.setAttribute("aria-valuetext",S.d.toFixed(1)+"${txt(" millimetres")}");run();say()});
function lab(b,l,s){b.querySelector('.l').textContent=l;b.querySelector('.s').textContent=s}
function slab(){S.slab=!S.slab;S.to=S.slab?0:OUT;lab(slabB,S.slab?"${txt("Take slab out")}":"${txt("Slide slab in")}",S.slab?"${txt("Slab out")}":"${txt("Slab in")}");run();say()}
function bat(){var on=S.bto!==0;S.bto=on?0:48;if(!on){model();S.on=false}
  lab(batB,on?"${txt("Disconnect battery")}":"${txt("Connect battery")}",on?"${txt("Unplug")}":"${txt("Plug in")}");run();say()}
slabB.addEventListener("click",slab);batB.addEventListener("click",bat);
el.slab.addEventListener("click",slab);q("[data-switch]").addEventListener("click",bat);
draw();
window.fig={state:S,model:model};
`;
page({ file: "capacitor.html", title: txt("Parallel plate capacitor"), css: css + ".w-steel{--w:#b9c6cf}html[data-theme=dark] .w-steel{--w:#8296a4}", body: html, script, used: ["red", "black", "brass", "alu", "ceramic", "glass", "iron"] });
