// Projection and dynamic prisms. Used by the build scripts and inlined into the pages (exports stripped).
export const RAD = Math.PI / 180;
export function cam(P) {
  const a = P.azimuth * RAD, e = P.elevation * RAD;
  return { sa: Math.sin(a), ca: Math.cos(a), se: Math.sin(e), ce: Math.cos(e), k: P.scale * Math.sqrt(1.6) };
}
export function pt(p, P) {
  const c = cam(P);
  return [P.origin[0] + (p[0] * c.sa - p[1] * c.ca) * c.k, P.origin[1] + ((p[0] * c.ca + p[1] * c.sa) * c.se - p[2] * c.ce) * c.k];
}
export function dep(p, P) {
  const c = cam(P);
  return (p[0] * c.ca + p[1] * c.sa) * c.ce + p[2] * c.se;
}
const n1 = (v) => String(Math.round(v * 10) / 10);
export const pathD = (pts, closed) => pts.map((p, i) => (i ? "L" : "M") + n1(p[0]) + " " + n1(p[1])).join("") + (closed ? "Z" : "");
export const line3 = (pts, P, closed) => pathD(pts.map((p) => pt(p, P)), closed);
// A prism of any simple polygon, extruded along an axis: "y" takes [x,z] points, "x" takes [y,z], "z" takes [x,y].
export function prism(axis, poly, s0, s1, P, o = {}) {
  const c = cam(P);
  const put = axis === "y" ? (q, s) => [q[0], s, q[1]] : axis === "x" ? (q, s) => [s, q[0], q[1]] : (q, s) => [q[0], q[1], s];
  let area = 0;
  poly.forEach((q, i) => { const r = poly[(i + 1) % poly.length]; area += q[0] * r[1] - r[0] * q[1]; });
  const ring = area > 0 ? poly : [...poly].reverse();
  const N = ring.length;
  const view = [c.ca * c.ce, c.sa * c.ce, c.se];
  const light = [-c.sa, c.ca, 1.25];
  const ll = Math.hypot(light[0], light[1], light[2]);
  const tone = (n) => { const s = (n[0] * light[0] + n[1] * light[1] + n[2] * light[2]) / ll; return s < -0.25 ? 0 : s < 0.1 ? 1 : s < 0.45 ? 2 : 3; };
  const ns = ring.map((q, i) => { const r = ring[(i + 1) % N]; const dx = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dx, dy) || 1; return put([dy / l, -dx / l], 0); });
  const seen = ns.map((n) => n[0] * view[0] + n[1] * view[1] + n[2] * view[2] > 1e-4);
  const quads = [];
  ring.forEach((q, i) => {
    if (!seen[i]) return;
    const r = ring[(i + 1) % N];
    const mid = put([(q[0] + r[0]) / 2, (q[1] + r[1]) / 2], (s0 + s1) / 2);
    const cls = ns[i][2] > 0.9 ? `class="iso-top"` : `class="iso-shade" data-shade="${tone(ns[i])}"`;
    let h = `<path ${cls} d="${line3([put(q, s0), put(r, s0), put(r, s1), put(q, s1)], P, true)}"/>`;
    h += `<path class="iso-line iso-edge" data-tone="${o.tone || "hi"}" d="${line3([put(q, s0), put(r, s0)], P)}"/>`;
    const p = (i + N - 1) % N, nx = (i + 1) % N;
    const sharp = (a, b) => ns[a][0] * ns[b][0] + ns[a][1] * ns[b][1] + ns[a][2] * ns[b][2] < 0.8;
    if (!seen[p]) h += `<path class="iso-line iso-edge" data-tone="${o.tone || "hi"}" d="${line3([put(q, s0), put(q, s1)], P)}"/>`;
    else if (sharp(p, i)) h += `<path class="iso-line iso-crease" data-tone="${o.crease || "faint"}" d="${line3([put(q, s0), put(q, s1)], P)}"/>`;
    if (!seen[nx]) h += `<path class="iso-line iso-edge" data-tone="${o.tone || "hi"}" d="${line3([put(r, s0), put(r, s1)], P)}"/>`;
    quads.push({ k: dep(mid, P), h });
  });
  quads.sort((a, b) => a.k - b.k);
  const face = line3(ring.map((q) => put(q, s1)), P, true);
  const fn = put([0, 0], 1);
  const cap = axis === "z" ? `class="iso-top"` : `class="iso-shade" data-shade="${tone(fn)}"`;
  const inner = o.inner || "";
  return `<g class="iso-solid ${o.cls || ""}"${o.lit ? " data-lit" : ""} data-seamless>${quads.map((q) => q.h).join("")}<path ${cap} d="${face}"/>${inner}<path class="iso-line iso-edge" data-tone="${o.tone || "hi"}" d="${face}"/></g>`;
}
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export function rrect(x, y, w, h, r, n = 4) {
  const out = [];
  for (const [cx, cy, a] of [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]])
    for (let i = 0; i <= n; i++) { const t = (a + (90 * i) / n) * RAD; out.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); }
  return out;
}
export const spin = (poly, [cx, cy], deg) => { const c = Math.cos(deg * RAD), s = Math.sin(deg * RAD); return poly.map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]); };
// A cable: ink outline, coloured body, shine, and an optional current overlay. Screen widths scale with the drawing.
export function cable(pts, r, P, o = {}) {
  const flat = pts.map((p) => pt(p, P));
  const ext = flat.map((p) => [...p]), grow = (a, b) => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [a[0] + ((a[0] - b[0]) / l) * 0.9, a[1] + ((a[1] - b[1]) / l) * 0.9]; };
  ext[0] = grow(flat[0], flat[1]); ext[ext.length - 1] = grow(flat[flat.length - 1], flat[flat.length - 2]);
  const d = pathD(flat), db = pathD(ext), w = 2 * r * cam(P).k;
  return `<g class="cable ${o.cls || ""}"><path class="cb-ink" stroke-width="${n1(w + 1.7)}" d="${d}"/><path class="cb-body" stroke-width="${n1(w)}" d="${db}"/><path class="cb-shine" stroke-width="${n1(w * 0.28)}" transform="translate(${n1(-w * 0.13)} ${n1(-w * 0.2)})" d="${db}"/>${o.flow ? `<path class="cb-flow" data-flow-in="${o.flow}" data-at="${n1(o.at || 0)}" stroke-width="${n1(Math.max(w * 0.62, 2))}" d="${d}"/>` : ""}</g>`;
}
export const len2 = (pts, P) => { const f = pts.map((p) => pt(p, P)); let s = 0; for (let i = 1; i < f.length; i++) s += Math.hypot(f[i][0] - f[i - 1][0], f[i][1] - f[i - 1][1]); return s; };
export const mY = (x, y, z, P) => { const o = pt([x, y, z], P), a = pt([x + 1, y, z], P), b = pt([x, y, z - 1], P); return `matrix(${[a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]].map((v) => +v.toFixed(3)).join(" ")})`; };
export const mX = (x, y, z, P) => { const o = pt([x, y, z], P), a = pt([x, y - 1, z], P), b = pt([x, y, z - 1], P); return `matrix(${[a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]].map((v) => +v.toFixed(3)).join(" ")})`; };
