import { k, G, M, tools, page, txt, per, SHARED } from "./lib.mjs";
const W = 640, H = 330;
const U = 100; // drawing units per metre
const B = { x: -34, y: -30, w: 330, d: 66, r: 9 };
const P = k.fitProjection([...k.boxCorners(B, -14, 0), [86, -80, 106], [190, -80, 106]], W, H, { pad: 6, azimuth: 66, elevation: 28 });
const T = tools(P);
const { S, L, D, X, Y, Z, turn, box, cyl, pr, faceX, faceY, text, screw, post, base, top, meter } = T;
const FZ = 1.8, R = 1.7;
const bend = (p, r = 8) => G.fillet(p, r);
const out = [];
// back base for the ohmmeter, front base for the rail
const B2 = { x: 44, y: -84, w: 190, d: 50, r: 7 };
out.push(base(B2, 9));
const mx = 84, my = -78, mw = 112, md = 26, mh = 98;
const dec = [1, 10, 100, "1", "10"];
out.push(meter({ x: mx, y: my, w: mw, d: md, h: mh, r: 58, sweep: 48, n: 4, every: 1, unit: "\u03a9", cz: 20, labels: [["1 m", -48], ["10 m", -24], ["0.1", 0], ["1", 24], ["10", 48]],
  arcs: `<path class="iso-line fine" data-tone="mid" data-free="end" d="${[0, 1, 2, 3].flatMap((d) => [2, 3, 4, 5, 6, 7, 8, 9].map((n) => { const a = (-48 + 24 * (d + Math.log10(n))) * M.RAD; return `M${(Math.sin(a) * 58).toFixed(2)} ${(-Math.cos(a) * 58).toFixed(2)}L${(Math.sin(a) * 61).toFixed(2)} ${(-Math.cos(a) * 61).toFixed(2)}`; })).join("")}"/>` }));
for (const [x, c] of [[58, "m-red"], [222, "m-black"]]) out.push(box(x - 7, -58, 0, 14, 14, 4, { r: 2 }), post(x, -51, 4, c, 0.9));
out.push(base(B, 9));
// rail, scale strip and feet
for (const y of [-9, 5]) out.push(box(-24, y, 0, 310, 4, 5, { r: 1, bevel: 0.4 }));
const st = { x: -8, y: 19, w: 232, d: 10, r: 1 };
out.push(S(k.slabOf(st, 0, 1, P, 3), { tone: "mid", crease: "none" }));
const tk = k.topTicks(0, 200, 10, 5, st.y, 1, [2.6, 4.4], P);
out.push(L(tk.minor, { tone: "mid", className: "fine" }), L(tk.major, { tone: "hi" }));
for (const [x, t] of [[0, "0"], [50, "0.5"], [100, "1"], [150, "1.5"], [200, "2"], [213, "m"]]) out.push(text(top(x, 28.3, 1), t, { size: 5.8, tone: "hi" }));
// meter leads on the floor: left goes round the left end, right is a slack cable
out.push(M.cable(bend([[58, -42, FZ], [58, -36, FZ], [-6, -36, FZ]].map((p) => p), 5), R, P, { cls: "w-red" }).replace(/^[\s\S]*$/, ""));
const clamp = (x, dir) => {
  // x is the clamp's inner face; the jaw block sits on the outer side
  const a = dir < 0 ? x - 22 : x;
  let s = box(a - 2, -13, 0, 26, 26, 5 + 3, { r: 2, bevel: 0.7 });
  s += box(a, -10, 8, 22, 20, 8, { r: 1.5, className: "m-ceramic" });
  return s;
};
const jaws = (x, dir) => {
  const a = dir < 0 ? x - 18 : x + 4;
  return { back: box(a, -10, 16, 14, 20, 5, { r: 1, className: "m-brass", bevel: 0.4 }), a };
};
{
  const { a, back } = jaws(0, -1);
  out.push(`<g data-far="l">${clamp(0, -1)}${back}</g>`);
  const r = jaws(0, 1);
  out.push(`<g data-far="r">${clamp(0, 1)}${r.back}</g>`);
  out.push(`<g data-bar></g>`);
}
// tops of the two jaws are redrawn with the bar's thickness, so they always bite
out.push(`<g data-near></g>`);
const label = txt("A metal bar held between two brass clamps on a bench rail with a scale in metres. The right clamp slides, so the bar can be made longer, and an ohmmeter is connected to both clamps.");
const svg = k.figureSvg({ width: W, height: H, label, body: out.join("") }).replace("<svg", '<svg preserveAspectRatio="xMaxYMid meet"');
const cell = (t, s, key, v) => `<div><dt><span class="l">${t}</span><span class="s">${s}</span></dt><dd data-r="${key}">${v}</dd></div>`;
const html = `<main class="iso-plate card side wir">
<div class="stage">${svg}<dl class="read" data-readout>${cell(txt("Resistance R"), txt("Resistance R"), "r", "")}${cell(txt("Resistivity \u03c1"), txt("Resistivity"), "p", "")}</dl><p class="msg" data-msg></p></div>
<div class="ctl two"><label class="sl"><span>${txt("Length")} <b data-l></b></span><input type="range" min="0.5" max="2" step="0.05" value="1" data-len></label>
<label class="sl"><span><i class="l">${txt("Cross-section")}</i><i class="s">${txt("Section")}</i> <b data-a></b></span><input type="range" min="0.5" max="4" step="0.1" value="2" data-area></label>
<fieldset><legend class="vh">${txt("Material")}</legend><div class="seg">${["Copper", "Aluminium", "Nichrome"].map((n) => txt(n)).map((t, i) => `<button class="b" type="button" data-mat="${i}" aria-pressed="${!i}">${t}</button>`).join("")}</div></fieldset>
<button class="b st" type="button" data-stretch><span class="l">${txt("Stretch: double L, halve A")}</span><span class="s">${txt("Stretch")}</span></button></div>
<p class="vh" aria-live="polite" data-live></p></main>`;
const css = `
.wir .two{display:grid;grid-template-columns:1fr 1fr;gap:0 18px;align-items:center}.wir i{font-style:normal}.wir .st{width:100%}.wir .seg .b{flex:1;padding:6px 8px}
.side .stage>svg{left:0;width:100%}.side .read{position:absolute;left:0;top:0;display:grid;gap:8px;pointer-events:none}
.msg{position:absolute;right:0;top:0;margin:0;font-size:14px;color:var(--mute);max-width:150px;text-align:right}
[data-r=r]{color:var(--i)}.w-steel{--w:#b9c6cf}
@media(max-width:520px){.wir .two{gap:0 8px;grid-template-columns:1.75fr 1fr}.wir .seg{gap:3px}.wir .seg .b{padding:3px 2px;font-size:12px;flex:auto}.side .read{gap:3px}.wir input[type=range]{height:44px;margin-top:-10px;margin-bottom:-4px}.wir .read dd{font-size:15px}.msg{display:none}}`;
const script = `${SHARED}
var P=${JSON.stringify(P)},U=${U},R=${R},SW=48;
var RHO=[1.7e-8,2.8e-8,1.1e-6],NAME=["${txt("Copper")}","${txt("Aluminium")}","${txt("Nichrome")}"],CLS=["m-copper","m-alu","m-nichrome"];
var q=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var len=q("[data-len]"),area=q("[data-area]"),stretch=q("[data-stretch]"),live=q("[data-live]"),msg=q("[data-msg]"),needle=q("[data-needle]");
var S={L:1,A:2,m:0,l:1,a:2,n:-SW};
function res(L,A,m){return RHO[m]*L/(A*1e-6)}
function ohm(r){var u=r<.9995?[1e3," m\\u03a9"]:[1," \\u03a9"],x=r*u[0];return (x>=99.95?x.toFixed(0):x>=9.995?x.toFixed(1):x.toFixed(2))+u[1]}
function plain(r){return ohm(r).replace(" m\\u03a9","${txt(" milliohms")}").replace(" \\u03a9","${txt(" ohms")}")}
function shift(dx){var a=pt([dx,0,0],P),b=pt([0,0,0],P);return "translate("+(a[0]-b[0]).toFixed(2)+" "+(a[1]-b[1]).toFixed(2)+")"}
var Z0=21;
function jaw(x,r){ // upper jaw, screw and lead terminal of one clamp; x is the block's left edge
  var h=2*r,o={tone:"hi",crease:"faint",cls:"m-brass"},s="";
  s+=prism("z",rrect(x,-10,14,20,1.2,2),Z0+h,Z0+h+5,P,o);
  var ring=[],i;for(i=0;i<16;i++)ring.push([x+7+3.4*Math.cos(i*Math.PI/8),3.4*Math.sin(i*Math.PI/8)]);
  s+=prism("z",ring,Z0+h+5,Z0+h+9,P,o);
  s+=prism("y",rrect(x-1,Z0+h+9,16,4,1.6,3),-2,2,P,{tone:"hi",cls:"m-iron"});
  return s;
}
function bolt(x,y,r){var a=[];for(var i=0;i<10;i++)a.push([x+1.5*Math.cos(i*Math.PI/5),y+1.5*Math.sin(i*Math.PI/5)]);return prism("z",a,Z0,Z0+2*r,P,{tone:"mid",cls:"m-iron",crease:"faint"})}
function sag(a,b,n){var o=[];for(var i=0;i<=n;i++){var t=i/n,u=1-t;o.push([u*u*u*a[0]+3*u*u*t*a[1]+3*u*t*t*b[1]+t*t*t*b[0]])}return o}
function bez(p0,p1,p2,p3){var o=[];for(var i=0;i<=22;i++){var t=i/22,u=1-t,k=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];o.push([0,1,2].map(function(j){return k[0]*p0[j]+k[1]*p1[j]+k[2]*p2[j]+k[3]*p3[j]}))}return o}
function draw(){
  var X1=S.l*U,r=5.2*Math.sqrt(S.a),i,yz=[],n=28,zc=Z0+r;
  q('[data-far="r"]').setAttribute("transform",shift(X1));
  for(i=0;i<n;i++)yz.push([r*Math.cos(i/n*2*Math.PI),zc+r*Math.sin(i/n*2*Math.PI)]);
  var bar=prism("x",yz,-21,X1+21,P,{tone:"hi",crease:"none",cls:CLS[S.m]});
  // leads from the ohmmeter posts to the far side of each clamp
  var zt=Z0-2.5;
  var lead=cable(bez([58,-47,11],[58,-26,22],[-11,-44,-2],[-11,-10,zt]),R,P,{cls:"w-red"})+cable(bez([222,-47,11],[222,-26,22],[X1+11,-44,-2],[X1+11,-10,zt]),R,P,{cls:"w-black"});
  var back=bolt(-11,-7.6,r)+bolt(X1+11,-7.6,r),front=bolt(-11,7.6,r)+bolt(X1+11,7.6,r);
  q("[data-bar]").innerHTML=back+bar;
  q("[data-leads]").innerHTML=lead;
  q("[data-near]").innerHTML=front+jaw(-18,r)+jaw(X1+4,r);
  needle.setAttribute("transform","rotate("+S.n.toFixed(2)+")");
}
function angle(){return Math.max(-SW,Math.min(SW,-SW+24*(Math.log10(res(S.L,S.A,S.m))+3)))}
function sci(m){return ["1.7 \\u00d7 10\\u207b\\u2078","2.8 \\u00d7 10\\u207b\\u2078","1.1 \\u00d7 10\\u207b\\u2076"][m]+" \\u03a9 m"}
function read(){
  var t={r:ohm(res(S.L,S.A,S.m)),p:sci(S.m),l:S.L.toFixed(2)+" m",a:S.A.toFixed(2)+" mm\\u00b2"};
  q('[data-r=r]').textContent=t.r;q('[data-r=p]').textContent=t.p;
  q("[data-l]").textContent=t.l;q("[data-a]").textContent=t.a;
  len.setAttribute("aria-valuetext",S.L.toFixed(2)+"${txt(" metres")}");area.setAttribute("aria-valuetext",S.A.toFixed(2)+"${txt(" square millimetres")}");
  stretch.disabled=S.L*2>2.0001||S.A/2<.4999;
}
var raf=0,last=0;
function tick(ms){
  var dt=last?Math.min((ms-last)/1000,.05):.016;last=ms;var e=calm?1:1-Math.exp(-dt/.18),g=angle(),b=false;
  [["l","L",.001],["a","A",.004]].forEach(function(k){S[k[0]]+=(S[k[1]]-S[k[0]])*e;if(Math.abs(S[k[1]]-S[k[0]])<k[2])S[k[0]]=S[k[1]];else b=true});
  S.n+=(g-S.n)*e;if(Math.abs(g-S.n)<.05)S.n=g;else b=true;
  draw();raf=b?requestAnimationFrame(tick):0;if(!raf)last=0;
}
function run(){if(!raf)raf=requestAnimationFrame(tick)}
var timer=0;
function say(t){clearTimeout(timer);timer=setTimeout(function(){live.textContent=(t||"")+NAME[S.m]+"${txt(" bar, ")}"+S.L.toFixed(2)+"${txt(" metres long, ")}"+S.A.toFixed(2)+"${txt(" square millimetres. Resistance ")}"+plain(res(S.L,S.A,S.m))+"."},900)}
var plainNote="${txt("Bar drawn about 90 times too thick for its length")}";
function upd(t){msg.textContent=t||plainNote;read();run();say(t?t+". ":"")}
len.addEventListener("input",function(){S.L=+len.value;upd()});
area.addEventListener("input",function(){S.A=+area.value;upd()});
all("[data-mat]").forEach(function(b){b.addEventListener("click",function(){S.m=+b.dataset.mat;all("[data-mat]").forEach(function(o){o.setAttribute("aria-pressed",o===b)});upd()})});
stretch.addEventListener("click",function(){
  if(stretch.disabled)return;var r0=res(S.L,S.A,S.m);S.L*=2;S.A/=2;len.value=S.L;area.value=S.A;
  var had=document.activeElement===stretch;upd("${txt("Same volume: ")}"+ohm(r0)+"${txt(" became ")}"+ohm(res(S.L,S.A,S.m))+"${txt(", 4 times as much")}");if(had&&stretch.disabled)len.focus();
});
msg.textContent=plainNote;read();S.n=angle();draw();
window.fig={state:S,res:res};
`;
const fixed = html.replace('<g data-far="l">', '<g data-leads></g><g data-far="l">');
page({ file: "wire.html", title: txt("Resistance of a bar"), css, body: fixed, script, used: ["red", "black", "brass", "copper", "alu", "nichrome", "ceramic", "iron"] });
