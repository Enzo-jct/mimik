import * as T from "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js";
T.ColorManagement.enabled = false;
const V = (x, y, z) => new T.Vector3(x, y, z), C = h => new T.Color(h), PI = Math.PI, lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mel = (a, b, t) => a + (b - a) * t, dou = t => (t = lim(t), t * t * (3 - 2 * t)), sort = t => 1 - (1 - lim(t)) ** 3, entre = t => lim(t) ** 3;
const hasard = g => () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const U = { uL: { value: V(.55, .62, .56).normalize() }, uS: { value: V(.55, .62, .56).normalize() }, uP: { value: 1 }, uTps: { value: 0 }, uLoin: { value: C("#2340e0") }, uB: { value: new T.Vector2(26, 190) }, uOmb: { value: C("#14238f") }, uSil: { value: 0 }, uSilC: { value: C("#0a0f2e") } };
const TRAME = `
uniform vec3 uL,uS,uLoin,uOmb,uSilC;uniform float uP,uSil;uniform vec2 uB;
float trame(float s){vec2 p=mat2(.7071,-.7071,.7071,.7071)*gl_FragCoord.xy/(s*uP);vec2 q=fract(p)-.5;return length(q)*1.41;}
vec3 brume(vec3 c,float z){float k=floor(clamp((z-uB.x)/(uB.y-uB.x),0.,1.)*4.+.02)/4.;return mix(c,uLoin,k*.86);}
`;
const PEAU = "#include <skinning_pars_vertex>", SKIN = "\n#include <beginnormal_vertex>\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\n#include <begin_vertex>\n#include <skinning_vertex>\nvec3 P=transformed,Nn=objectNormal;";
const aplat = (o = {}) => new T.ShaderMaterial({
  uniforms: { ...U, uDos: { value: C(o.dos || "#ff5fa2") }, uPlat: { value: o.plat || 0 }, uSeuil: { value: o.seuil === undefined ? .18 : o.seuil }, uMul: o.mul || { value: C("#fff") } }, side: o.dos ? T.DoubleSide : o.side || T.FrontSide, transparent: false,
  vertexShader: `${PEAU}\nattribute vec3 teinte;varying vec3 vN,vC;varying float vZ;void main(){${SKIN}
#ifdef USE_INSTANCING
P=(instanceMatrix*vec4(P,1.)).xyz;Nn=mat3(instanceMatrix)*Nn;
#endif
vN=normalize(mat3(modelMatrix)*Nn);vC=teinte;vec4 m=modelViewMatrix*vec4(P,1.);vZ=-m.z;gl_Position=projectionMatrix*m;}`,
  fragmentShader: `${TRAME}uniform vec3 uDos,uMul;uniform float uPlat,uSeuil;varying vec3 vN,vC;varying float vZ;void main(){vec3 n=normalize(vN),c=vC*uMul;${o.dos ? "if(!gl_FrontFacing){n=-n;c=uDos;}" : ""}
float l=dot(n,uL),g=trame(5.);float s=step(uSeuil+(g-.5)*.34,l);vec3 o=mix(c*.6,uOmb,.3);if(dot(c,vec3(1.))<.45)o=c*.45;c=mix(mix(o,c,s),c,uPlat);
c=brume(c,vZ);gl_FragColor=vec4(mix(c,uSilC,uSil),1.);}`
});
const contour = (px, coul) => new T.ShaderMaterial({
  uniforms: { ...U, uW: { value: px }, uC: { value: C(coul) }, uTaille: { value: new T.Vector2(1, 1) } }, side: T.BackSide,
  vertexShader: `${PEAU}\nuniform float uW,uP;uniform vec2 uTaille;void main(){${SKIN}
vec4 m=projectionMatrix*modelViewMatrix*vec4(P,1.);vec3 n=normalize(normalMatrix*Nn);vec2 d=normalize((projectionMatrix*vec4(n,0.)).xy+1e-5);m.xy+=d*uW*uP*2./uTaille*m.w;m.z+=.0006*m.w;gl_Position=m;}`,
  fragmentShader: "uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.);}"
});
let H, BIN;
const charge = async u => { const b = await (await fetch(u)).arrayBuffer(), n = new DataView(b).getUint32(0, true); H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); BIN = b.slice(4 + n); };
const vue = (K, o, n) => new K(BIN, o, n);

const SEG = 18;
class Corps {
  constructor(J) { this.J = J; this.p = []; this.c = []; this.si = []; this.sw = []; this.ix = []; this.i = Object.fromEntries(H.os.map((o, i) => [o[0], i])); }
  som(x, y, z, c, w) { this.p.push(x, y, z); this.c.push(c); const l = w.slice(0, 4); while (l.length < 4) l.push(["hips", 0]); l.forEach(([b, v]) => { this.si.push(this.i[b]); this.sw.push(v); }); return this.p.length / 3 - 1; }
  tube(rg, c, o = {}) {
    const n = o.n || SEG, [a0, a1] = o.arc || [0, 2 * PI], clos = !o.arc, m = clos ? n : n + 1, b = this.p.length / 3;
    rg.forEach(r => { for (let k = 0; k < m; k++) { const a = a0 + (a1 - a0) * k / n, e = 2 / (r.e || 2), cs = Math.cos(a), sn = Math.sin(a), x = Math.sign(cs) * Math.abs(cs) ** e * r.r[0], y = Math.sign(sn) * Math.abs(sn) ** e * r.r[1]; const q = [0, 1, 2].map(i => r.c[i] + r.u[i] * x + r.v[i] * y); if (o.min !== undefined) q[1] = Math.max(q[1], o.min); this.som(...q, r.t === undefined ? c : r.t, r.w); } });
    for (let j = 0; j < rg.length - 1; j++) for (let k = 0; k < n; k++) { const p = b + j * m + k, q = b + j * m + (k + 1) % m, s = p + m, t = q + m; o.inv ? this.ix.push(p, s, q, q, s, t) : this.ix.push(p, q, s, q, t, s); }
    [[o.b0, 0], [o.b1, rg.length - 1]].forEach(([f, j]) => { if (!f) return; const r = rg[j], z = this.som(...r.c, r.t === undefined ? c : r.t, r.w); for (let k = 0; k < n; k++) { const p = b + j * m + k, q = b + j * m + (k + 1) % m; (j === 0) !== !!o.inv ? this.ix.push(z, q, p) : this.ix.push(z, p, q); } });
  }
  plaque(li, c, z, w) {
    const b = this.p.length / 3, K = 6;
    li.forEach(([y, x0, x1]) => { for (let k = 0; k <= K; k++) { const x = mel(x0, x1, k / K); this.som(x, y, this.torse(x, y) + z, c, w(y)); } });
    for (let j = 0; j < li.length - 1; j++) for (let k = 0; k < K; k++) { const p = b + j * (K + 1) + k; this.ix.push(p, p + K + 1, p + 1, p + 1, p + K + 1, p + K + 2); }
  }
  torse(x, y) { const l = this.prof; let i = 1; while (i < l.length - 1 && l[i][0] < y) i++; const a = l[i - 1], b = l[i], t = lim((y - a[0]) / (b[0] - a[0])), rx = mel(a[1], b[1], t), rz = mel(a[2], b[2], t); return mel(a[3], b[3], t) + rz * Math.sqrt(Math.max(.02, 1 - (x / rx) ** 2)); }
}
const TETE = { rx: .148, ry: .178, rz: .15, y: .15, z: .012 };
const fabrique = () => {
  const os = H.os.map(([n, , t, q]) => { const b = new T.Bone(); b.name = n; b.position.fromArray(t); b.quaternion.fromArray(q); return b; }), N = Object.fromEntries(os.map(b => [b.name, b]));
  H.os.forEach(([, p], i) => { if (p >= 0) os[p].add(os[i]); });
  const LG = 1.17; ["L", "R"].forEach(c => { ["shin", "foot"].forEach(k => N[k + "." + c].position.multiplyScalar(LG)); ["forearm", "hand"].forEach(k => N[k + "." + c].position.multiplyScalar(1.05)); N["thigh." + c].position.x *= .92; });
  os.forEach(b => { if (/f_|thumb/.test(b.name)) b.position.multiplyScalar(1.2); });
  const hy = N.hips.position.y; N.hips.position.y = hy + .828 * (LG - 1);
  N.hips.updateMatrixWorld(true);
  const J = {}; os.forEach(b => J[b.name] = new T.Vector3().setFromMatrixPosition(b.matrixWorld));
  const g = new Corps(J), X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], dy = J.hips.y - .917;
  const [PE, MA, DO, PA, BL, AC, SE] = [0, 1, 2, 3, 4, 5, 6];
  const W = { h: [["hips", 1]], h1: [["hips", .4], ["spine.001", .6]], s12: [["spine.001", .5], ["spine.002", .5]], s23: [["spine.002", .45], ["spine.003", .55]], s3: [["spine.003", 1]], sn: [["spine.003", .55], ["neck", .45]] };
  g.prof = [[.85, .118, .092, -.02], [.94, .128, .1, -.018], [1.05, .108, .086, -.012], [1.15, .124, .096, -.006], [1.27, .158, .114, -.006], [1.38, .178, .114, -.012], [1.45, .158, .09, -.016], [1.495, .074, .062, -.014]].map(l => [l[0] + dy, l[1], l[2], l[3]]);
  const wt = [W.h, W.h, W.h1, W.s12, W.s23, W.s3, W.s3, W.sn];
  g.tube(g.prof.map((l, i) => ({ c: [0, l[0], l[3]], u: X, v: [0, 0, -1], r: [l[1], l[2]], e: 2.3, w: wt[i] })), MA, { b0: 1, b1: 1 });
  const wy = y => y - dy > 1.33 ? W.s3 : y - dy > 1.2 ? W.s23 : W.s12, yy = l => l.map(([y, a, b]) => [y + dy, a, b]);
  g.plaque(yy([[1.475, -.062, .062], [1.4, -.055, .055], [1.32, -.038, .038], [1.24, -.02, .02], [1.17, -.002, .002]]), BL, .006, wy);
  g.plaque(yy([[1.47, -.017, .017], [1.435, -.012, .012], [1.3, -.02, .02], [1.21, -.012, .012], [1.18, -.001, .001]]), AC, .013, wy);
  [-1, 1].forEach(s => { const l = [[1.485, .05, .094], [1.42, .056, .118], [1.37, .046, .104], [1.35, .043, .12], [1.26, .022, .07], [1.165, 0, .02]].map(([y, a, b]) => s < 0 ? [y, -b, -a] : [y, a, b]); g.plaque(yy(l), DO, .016, wy); });
  g.tube([[1.475, .082, .076, 0], [1.53, .105, .1, -.012], [1.6, .128, .124, -.026]].map(([y, a, b, z], i) => ({ c: [0, y + dy, z - .012], u: X, v: [0, 0, -1], r: [a, b], w: i ? [["spine.003", .7], ["neck", .3]] : W.s3 })), MA, { arc: [-.62, PI + .62], n: 16 });
  g.tube([[1.6, .126, .122, -.026], [1.53, .1, .095, -.012], [1.475, .077, .071, 0]].map(([y, a, b, z], i) => ({ c: [0, y + dy, z - .012], u: X, v: [0, 0, -1], r: [a, b], w: i < 2 ? [["spine.003", .7], ["neck", .3]] : W.s3 })), DO, { arc: [-.62, PI + .62], n: 16 });
  g.tube([[1.035, .117, .095], [1.075, .117, .096]].map(([y, a, b]) => ({ c: [0, y + dy, -.012], u: X, v: [0, 0, -1], r: [a, b], e: 2.3, w: W.h1 })), SE);
  g.tube([[1.47, .052], [1.6, .05]].map(([y, r], i) => ({ c: [0, y + dy, -.008], u: X, v: [0, 0, -1], r: [r, r], w: i ? [["neck", .5], ["head", .5]] : W.sn })), PE);
  ["L", "R"].forEach((c, k) => {
    const s = k ? -1 : 1, a = J["upper_arm." + c], b = J["forearm." + c], h = J["hand." + c], w = (p, q, t) => [[p + "." + c, 1 - t], [q + "." + c, t]], ar = (x, r, q, t) => ({ c: [x, mel(a.y, h.y, lim((x - a.x) / (h.x - a.x))), a.z], u: Y, v: [0, 0, s], r: [r, r * .95], w: q, t });
    const l = (t, r, q, z) => ar(t < 1 ? mel(a.x, b.x, t) : mel(b.x, h.x, t - 1), r, q, z);
    g.tube([l(-.25, .05, [["shoulder." + c, .4], ["spine.003", .6]]), l(-.05, .064, w("shoulder", "upper_arm", .4)), l(.12, .068, w("shoulder", "upper_arm", .8)), l(.32, .064, w("shoulder", "upper_arm", 1)), l(.6, .057, w("upper_arm", "forearm", 0)), l(.88, .053, w("upper_arm", "forearm", .25)), l(1, .055, w("upper_arm", "forearm", .5)), l(1.12, .052, w("upper_arm", "forearm", .8)), l(1.5, .053, w("forearm", "hand", 0)), l(1.78, .06, w("forearm", "hand", .05)), l(1.8, .07, w("forearm", "hand", .08), DO), l(1.93, .074, w("forearm", "hand", .15), DO), l(1.92, .04, w("forearm", "hand", .2), DO)], MA, { b0: 1, b1: 1, n: 14 });
    const p = J["thigh." + c], q = J["shin." + c], f = J["foot." + c], jb = (t, rx, rz, w2, z) => { const A = t < 1 ? p : q, B = t < 1 ? q : f, u = t < 1 ? t : t - 1; return { c: [mel(A.x, B.x, u), mel(A.y, B.y, u), mel(A.z, B.z, u) + (z || 0)], u: X, v: Z, r: [rx, rz], w: w2 }; };
    g.tube([jb(-.1, .06, .08, W.h), jb(.02, .076, .09, [["hips", .5], ["thigh." + c, .5]]), jb(.2, .078, .086, w("thigh", "shin", 0), .004), jb(.6, .062, .068, w("thigh", "shin", 0), .004), jb(.88, .052, .057, w("thigh", "shin", .25), .004), jb(1, .05, .055, w("thigh", "shin", .5), .004), jb(1.12, .049, .054, w("thigh", "shin", .8)), jb(1.45, .05, .058, w("shin", "foot", 0), -.006), jb(1.85, .056, .064, w("shin", "foot", .1)), jb(1.97, .062, .072, w("shin", "foot", .3), .006)], PA, { b0: 1, b1: 1, n: 14 });
    const so = [[-.125, .02, .026, .045], [-.11, .042, .05, .055], [-.04, .052, .068, .07], [.05, .056, .056, .055], [.13, .06, .042, .043], [.21, .054, .034, .036], [.29, .034, .024, .03], [.325, .008, .012, .028]];
    g.tube(so.map(([z, x, y, cy]) => ({ c: [f.x, cy, z - .015], u: X, v: Y, r: [x, y], e: 2.6, w: z < .1 ? [["foot." + c, 1]] : z < .16 ? w("foot", "toe", .5) : [["toe." + c, 1]] })), AC, { b0: 1, b1: 1, min: .012, n: 14 });
    g.tube(so.map(([z, x], i) => ({ c: [f.x, .008, z * 1.03 - .015], u: X, v: Y, r: [x * 1.12, .012], w: z < .1 ? [["foot." + c, 1]] : z < .16 ? w("foot", "toe", .5) : [["toe." + c, 1]] })), BL, { b0: 1, b1: 1, n: 10 });
  });
  const he = J.head, te = [], NT = 11; for (let i = 0; i <= NT; i++) { const a = -PI / 2 + PI * i / NT, cy = Math.sin(a), cr = Math.max(.001, Math.cos(a)); te.push({ c: [0, he.y + TETE.y + Math.sign(cy) * Math.abs(cy) ** .86 * TETE.ry, TETE.z], u: X, v: [0, 0, -1], r: [TETE.rx * cr ** .78, TETE.rz * cr ** .78], e: 2.35, w: [["head", 1]] }); }
  g.tube(te, PE, { n: 22 });
  const [nv, ni, op, , oj, ow, oi] = H.mains, mp = vue(Float32Array, op, nv * 3), mj = vue(Uint8Array, oj, nv * 4), mw = vue(Uint8Array, ow, nv * 4), mi = vue(Uint16Array, oi, ni), b0 = g.p.length / 3, OH = { L: V(.739, 1.441, -.065), R: V(-.739, 1.441, -.065) };
  for (let i = 0; i < nv; i++) { const c = mp[i * 3] > 0 ? "L" : "R", o = OH[c], h = J["hand." + c]; g.p.push(h.x + (mp[i * 3] - o.x) * 1.2, h.y + (mp[i * 3 + 1] - o.y) * 1.2, h.z + (mp[i * 3 + 2] - o.z) * 1.2); g.c.push(PE); for (let k = 0; k < 4; k++) { g.si.push(mj[i * 4 + k]); g.sw.push(mw[i * 4 + k] / 255); } }
  for (let i = 0; i < ni; i++) g.ix.push(b0 + mi[i]);
  const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(g.p, 3)); geo.setAttribute("skinIndex", new T.Uint8BufferAttribute(g.si, 4)); geo.setAttribute("skinWeight", new T.Float32BufferAttribute(g.sw, 4)); geo.setAttribute("teinte", new T.Float32BufferAttribute(new Float32Array(g.p.length), 3)); geo.setIndex(g.ix); geo.computeVertexNormals();
  return { os, N, J, geo, tons: g.c, LG, prof: g.prof };
};
const peau = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3), k = C(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute("teinte", new T.BufferAttribute(a, 3)); return g; };
const colle = l => {
  const p = [], n = [], t = [], ix = []; let b = 0;
  l.forEach(g => { const c = g.attributes.position.count; if (!g.index) g.setIndex([...Array(c).keys()]); g.computeVertexNormals(); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); t.push(...g.attributes.teinte.array); g.index.array.forEach(i => ix.push(i + b)); b += c; });
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(n, 3)); g.setAttribute("teinte", new T.Float32BufferAttribute(t, 3)); g.setIndex(ix); return g;
};
const K0 = "#14162a", sx = TETE.rx / 13, sy = TETE.ry / 15, y3 = y => TETE.y + (30 - y) * sy;
const tour = (pts, c, n = 26) => peau(new T.LatheGeometry(pts.slice().reverse().map(([r, y]) => new T.Vector2(Math.max(.0001, r * sx), y3(y))), n), c);
const poseG = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x * sx, y3(y), z * sx); return g; };
const boite = (w, h, d, c, ...a) => poseG(peau(new T.BoxGeometry(w * sx, h * sx, d * sx).toNonIndexed(), c), ...a);
const cone = (r, h, c, n, ...a) => poseG(peau(new T.ConeGeometry(r * sx, h * sx, n || 12), c), ...a);
const boule = (r, c, ...a) => poseG(peau(new T.SphereGeometry(r * sx, 14, 10), c), ...a);
const anneau = (r, e, c, ...a) => poseG(peau(new T.TorusGeometry(r * sx, e * sx, 8, 28), c), ...a);
const piques = (l, c) => l.map(([x, y, z, h, r, ax, az]) => { const g = new T.ConeGeometry(r * sx, h * sx, 6); g.translate(0, h * sx * .4, 0); g.rotateX(ax); g.rotateZ(az); g.translate(x * sx, y3(y), z * sx); return peau(g, c); });
const crin = (c, k = 1) => { const l = [], h = hasard(5); for (let a = 0; a < 15; a++) { const t = a / 15 * 2 * PI, dv = Math.sin(t); if (dv > .55) continue; l.push([Math.cos(t) * 9, 21, dv * 9, (17 + h() * 7) * k, 5.4, dv * -.1 + dv * .75, -Math.cos(t) * .85]); } for (let a = 0; a < 7; a++) { const t = a / 7 * 2 * PI; l.push([Math.cos(t) * 5, 17, Math.sin(t) * 5 - 1, (23 + h() * 6) * k, 6, Math.sin(t) * .32, -Math.cos(t) * .4]); } l.push([-6, 20, 11, 9, 4, 1.9, .5], [0, 19, 12, 10, 4, 1.9, 0], [6, 20, 11, 9, 4, 1.9, -.5]); return [tour([[0, 13], [9, 14.5], [13.2, 20], [13.6, 25], [12, 27]], c), ...piques(l, c)]; };
const calotte = (c, t = 12) => tour([[0, t], [7, t + 1], [12, t + 5.5], [13.8, 23], [13.9, 24.5], [13, 24.6]], c);
const HATS = {
  "Feutre": () => [tour([[0, 9.6], [6, 8.2], [9.6, 9.6], [12.4, 15], [13.4, 19.4]], K0), tour([[13, 15.2], [13.3, 15], [14, 18.6], [13.6, 18.8]], "#ff4b3e"), tour([[13, 19], [22, 20.6], [23.4, 19.6], [22.6, 21.6], [13, 20.6], [12.6, 20.4]], K0)],
  "Casquette": () => [calotte("#ff4b3e", 11), boule(1.7, K0, 0, 11, 0), poseG(peau(new T.CylinderGeometry(11.5 * sx, 11.5 * sx, 1.5 * sx, 20, 1, false, -PI / 2, PI), K0), 0, 22.6, 8, .12)],
  "Casquette à l'envers": () => [calotte("#47e5b0", 11), boule(1.7, K0, 0, 11, 0), poseG(peau(new T.CylinderGeometry(11.5 * sx, 11.5 * sx, 1.5 * sx, 20, 1, false, PI / 2, PI), K0), 0, 22.6, -8, -.12)],
  "Couronne": () => [tour([[11.6, 22.4], [12.6, 16.4], [12.9, 16.4], [12, 22.6], [11.4, 22.6]], "#ffd23f"), ...[0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => { const a = i / 8 * 2 * PI; return [cone(4.6, 8, "#ffd23f", 4, Math.cos(a) * 12.4, 13.6, Math.sin(a) * 12.4), boule(1.5, "#ff4b3e", Math.cos(a) * 12.6, 9.4, Math.sin(a) * 12.6)]; })],
  "Haut-de-forme": () => [tour([[0, 1], [12.4, 1], [11, 14]], K0), tour([[11, 13.4], [11.6, 13.4], [11.6, 18], [11, 18]], "#ff5fa2"), tour([[11, 17.6], [11.4, 19.4], [20, 18.2], [20.6, 19.2], [12, 21.6], [11, 21.4]], K0)],
  "Bonnet": () => [tour([[0, 9.6], [6, 10.4], [11.6, 14.4], [13.8, 21]], "#47e5b0"), tour([[13.4, 19.4], [14.8, 20.2], [15, 23.6], [14, 25.2], [13, 24.8]], "#ffffff"), boule(4.4, "#ffffff", 0, 7.4, 0)],
  "Crête": () => piques([[0, 20, 9, 13, 4.4, .9, 0], [0, 17.4, 5, 17, 4.8, .45, 0], [0, 16, 0, 20, 5, 0, 0], [0, 17, -5, 18, 4.8, -.5, 0], [0, 20, -9.5, 15, 4.4, -1, 0]], "#b6f25c"),
  "Auréole": () => [anneau(10.5, 1.4, "#ffd23f", 0, 8.4, 0, PI / 2)],
  "Cornes": () => [[-1, 1]].flat().flatMap(s => piques([[s * 8, 18, 2, 9, 4, .15, -s * .75], [s * 12.6, 13.6, 3, 11, 2.7, .1, -s * .1]], "#ff4b3e")),
  "Rien": () => [],
  "Chapeau de paille": () => [tour([[0, 9.6], [7, 10], [11.6, 13], [12.8, 19]], "#f2d16b"), tour([[12.8, 14.8], [13.2, 14.8], [13.8, 19], [13, 19]], "#ff4b3e"), tour([[12.6, 18.8], [23, 20], [24, 21], [23, 21.6], [12.4, 20.4]], "#f2d16b")],
  "Bandeau ninja": () => [tour([[13, 16.8], [14, 17], [14.5, 22.6], [13.6, 23]], "#2340e0"), boite(13, 5, 1.6, "#cfd3dc", 0, 19.8, 14.4), ...[[-1, 11], [1, 13]].map(([s, h]) => boite(3, h, .8, "#2340e0", s * 3, 25, -15, .5, 0, s * .25))],
  "Super Saiyan": () => crin("#ffd23f"),
  "Cheveux blancs": () => crin("#f4f4f8", .72),
  "Skibidi": () => [tour([[0, 23.6], [8, 23], [10.6, 20], [13.4, 16], [13.8, 13.4], [9, 13], [8, 15.4], [0, 16]], "#ffffff"), boite(17, 11, 6, "#ffffff", 0, 7.4, -10), boite(4, 1.4, 1.2, "#cfd3dc", -5, 4, -6.6)],
  "Cône de chantier": () => [tour([[0, 0], [1.8, 0], [3.5, 5.4]], "#ff8a3d"), tour([[3.5, 5.4], [5.4, 10.6]], "#ffffff"), tour([[5.4, 10.6], [6.6, 13.8]], "#ff8a3d"), tour([[6.6, 13.8], [7.9, 17.4]], "#ffffff"), tour([[7.9, 17.4], [8.8, 19.6]], "#ff8a3d"), boite(25, 2.6, 25, "#ff8a3d", 0, 20.2, 0)],
  "Bonnet de Noël": () => [tour([[0, 8], [5, 9.6], [11.4, 14.4], [13.4, 20.6]], "#ff4b3e"), tour([[13, 19], [14.8, 20], [14.9, 23.4], [13, 24.6]], "#ffffff"), ...piques([[5, 13, -1, 15, 7, -.1, -1.3], [12, 11.4, -2, 13, 5, -.1, -2.3]], "#ff4b3e"), boule(3.8, "#ffffff", 20, 18, -3)],
  "Oreilles de chat": () => [-1, 1].flatMap(s => [cone(5.4, 11, K0, 4, s * 8.4, 13.6, 0, 0, PI / 4, -s * .22), cone(3.4, 7.6, "#ff5fa2", 4, s * 8.3, 14.6, 2, 0, PI / 4, -s * .22)]),
  "Chapeau de sorcier": () => [...[[0, 12.4, 19, 9, 10], [1, 9.6, 12, 8, 6.4]].map(([x, r, y, h, r2]) => poseG(peau(new T.CylinderGeometry(r2 * sx, r * sx, h * sx, 20), "#6b4cff"), x, y - 3, -x, -.05 * x, 0, -.08 * x)), poseG(peau(new T.ConeGeometry(6.6 * sx, 13 * sx, 20), "#6b4cff"), 3.4, 1, -3, -.35, 0, -.3), tour([[12, 15.4], [12.6, 15.4], [12.9, 18.6], [12, 18.6]], "#ffd23f"), tour([[12, 18.4], [23, 20.4], [23.6, 21.4], [12, 20.8]], "#6b4cff")]
};
const CLIP = {};
const clip = n => CLIP[n] || (CLIP[n] = (([f, d, q, p, m]) => ({ f, d, q: vue(Int16Array, q, f * 22 * 4), p: vue(Float32Array, p, f * 3), m: vue(Int16Array, m, 30 * 4) }))(H.clips[n]));
const q1 = new T.Quaternion(), q2 = new T.Quaternion(), v1 = V(), v2 = V(), v3 = V(), m1 = new T.Matrix4();
class Tissu {
  constructor(col, doub, NX = 15, NY = 8) {
    this.nx = NX; this.ny = NY; const n = NX * NY; this.p = new Float32Array(n * 3); this.o = new Float32Array(n * 3); this.l = .112; this.neuf = true;
    const ix = []; for (let j = 0; j < NY - 1; j++) for (let i = 0; i < NX - 1; i++) { const a = j * NX + i; ix.push(a, a + 1, a + NX, a + 1, a + NX + 1, a + NX); }
    this.geo = new T.BufferGeometry(); this.geo.setAttribute("position", new T.BufferAttribute(this.p, 3)); this.geo.setAttribute("normal", new T.BufferAttribute(new Float32Array(n * 3), 3)); this.geo.setIndex(ix); peau(this.geo, col);
    this.bo = new T.BufferGeometry(); this.bp = new Float32Array(n * 3); this.bo.setAttribute("position", new T.BufferAttribute(this.bp, 3)); this.bo.setIndex(ix);
    this.m = new T.Mesh(this.geo, aplat({ dos: doub })); this.mb = new T.Mesh(this.bo, new T.ShaderMaterial({ uniforms: { uC: { value: C("#fff") } }, side: T.DoubleSide, vertexShader: "void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z+=.0009*gl_Position.w;}", fragmentShader: "uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.);}" }));
    this.m.frustumCulled = this.mb.frustumCulled = false; this.vent = V();
  }
  pas(anc, corps, dt) {
    const { nx, ny, p, o, l } = this, N = nx * ny;
    if (this.neuf) { this.neuf = false; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = (j * nx + i) * 3, a = anc[i], e = j * .12; p[k] = o[k] = a.x + a.nx * j * l * .22; p[k + 1] = o[k + 1] = a.y - j * l; p[k + 2] = o[k + 2] = a.z + a.nz * j * l * .22; } }
    const g = -9 * dt * dt, wx = this.vent.x * dt * dt, wy = this.vent.y * dt * dt, wz = this.vent.z * dt * dt, t = U.uTps.value;
    for (let k = nx; k < N; k++) { const i = k * 3, f = .965, tb = 1 + .6 * Math.sin(t * 13 + k * .9 + (k / nx | 0) * .8); for (let c = 0; c < 3; c++) { const v = (p[i + c] - o[i + c]) * f; o[i + c] = p[i + c]; p[i + c] += v; } p[i] += wx * tb; p[i + 1] += g + wy * tb; p[i + 2] += wz * tb; }
    for (let i = 0; i < nx; i++) { const k = i * 3; p[k] = anc[i].x; p[k + 1] = anc[i].y; p[k + 2] = anc[i].z; }
    const lie = (a, b, d, fixe) => { const i = a * 3, j = b * 3, x = p[j] - p[i], y = p[j + 1] - p[i + 1], z = p[j + 2] - p[i + 2], q = Math.sqrt(x * x + y * y + z * z) || 1e-6, e = (q - d) / q, ga = fixe ? 0 : .5, gb = fixe ? 1 : .5; p[i] += x * e * ga; p[i + 1] += y * e * ga; p[i + 2] += z * e * ga; p[j] -= x * e * gb; p[j + 1] -= y * e * gb; p[j + 2] -= z * e * gb; };
    for (let it = 0; it < 4; it++) {
      for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx; i++) lie(j * nx + i, (j + 1) * nx + i, l, j === 0);
      for (let j = 1; j < ny; j++) { const d = this.lx * (1 + j * .15); for (let i = 0; i < nx - 1; i++) lie(j * nx + i, j * nx + i + 1, d); }
      for (let k = nx; k < N; k++) { const i = k * 3; for (const [a, b, r] of corps) { const ax = b.x - a.x, ay = b.y - a.y, az = b.z - a.z, L = ax * ax + ay * ay + az * az, u = lim(((p[i] - a.x) * ax + (p[i + 1] - a.y) * ay + (p[i + 2] - a.z) * az) / L), dx = p[i] - a.x - ax * u, dy = p[i + 1] - a.y - ay * u, dz = p[i + 2] - a.z - az * u, q = Math.sqrt(dx * dx + dy * dy + dz * dz); if (q < r && q > 1e-5) { const e = r / q - 1; p[i] += dx * e; p[i + 1] += dy * e; p[i + 2] += dz * e; } } if (this.sol !== undefined && p[i + 1] < this.sol) p[i + 1] = this.sol; }
    }
  }
  fini(cam, W, px) {
    this.geo.attributes.position.needsUpdate = true; this.geo.computeVertexNormals();
    const { nx, ny, p, bp } = this; bp.set(p); const f = px * 2 / W / cam.projectionMatrix.elements[5] * 1;
    const bord = (k, i) => { v1.fromArray(p, k * 3); v2.fromArray(p, i * 3); v3.copy(v1).sub(v2).normalize().multiplyScalar(f * v1.distanceTo(cam.position) + .001); bp[k * 3] += v3.x; bp[k * 3 + 1] += v3.y; bp[k * 3 + 2] += v3.z; };
    for (let j = 0; j < ny; j++) { bord(j * nx, j * nx + 1); bord(j * nx + nx - 1, j * nx + nx - 2); } for (let i = 0; i < nx; i++) bord((ny - 1) * nx + i, (ny - 2) * nx + i);
    this.bo.attributes.position.needsUpdate = true;
  }
}
const visage = (P, look) => new Promise(ok => { const im = new Image(), s = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="16 14 32 32">${((P.eyes[look.eyes] || P.eyes[0]).d) + ((P.mouth[look.mouth] || P.mouth[0]).d)}</svg>`; im.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 512; c.getContext("2d").drawImage(im, 0, 0, 512, 512); const t = new T.CanvasTexture(c); t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; ok(t); }; im.onerror = () => ok(null); im.src = "data:image/svg+xml," + encodeURIComponent(s); });
class Agent {
  constructor(look, D, o = {}) {
    const f = fabrique(); Object.assign(this, f); this.look = look; this.D = D; this.bord = o.bord || "#ffffff"; this.px = o.px || 2.6;
    const c = D.COLORS[look.c] || "#ff5fa2", TON = [c, "#1a1e3a", c, "#101226", "#ffffff", c, "#0b0c18"], a = this.geo.attributes.teinte.array, k = TON.map(C);
    this.tons.forEach((t, i) => k[t].toArray(a, i * 3));
    this.g = new T.Group(); this.corps = new T.Group(); this.g.add(this.corps); this.corps.add(this.N.hips);
    this.sq = new T.Skeleton(this.os); const pose = m => { const s = new T.SkinnedMesh(this.geo, m); s.frustumCulled = false; this.corps.add(s); s.bind(this.sq, new T.Matrix4()); return s; };
    this.mb = contour(this.px, this.bord); pose(aplat()); pose(this.mb); this.tete = new T.Group(); this.N.head.add(this.tete); this.tete.quaternion.copy(this.N.head.getWorldQuaternion(q1)).invert();
    const nom = (D.PARTS.hat[look.hat] || {}).n, h = (HATS[nom] || HATS.Feutre)(); if (h.length) { const g = colle(h); this.chap = new T.Mesh(g, aplat({ side: T.DoubleSide })); this.tete.add(this.chap, new T.Mesh(g, this.mb)); this.chap.frustumCulled = false; }
    const gv = new T.PlaneGeometry(1, 1, 22, 22), p = gv.attributes.position, uv = gv.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * 2, y = p.getY(i) * 2, X = lim(x * 1.23, -.999, .999), Y = lim(y * 1.0666, -.999, .999); const cr = (1 - Math.abs(Y) ** 2.3) ** .43, xx = lim(X, -cr, cr), z = Math.max(0, 1 - Math.abs(xx / Math.max(.05, cr)) ** 2.35) ** (1 / 2.35) * cr; p.setXYZ(i, xx * TETE.rx * 1.006, TETE.y + Y * TETE.ry, TETE.z + z * TETE.rz * 1.03 + .002); uv.setXY(i, .5 + xx * 13 / 32, .5 + Y * 15 / 32); }
    this.vis = new T.Mesh(gv, new T.MeshBasicMaterial({ transparent: true, depthWrite: false })); this.vis.visible = false; this.tete.add(this.vis); visage(D.PARTS, look).then(t => { if (t) { this.vis.material.map = t; this.vis.material.needsUpdate = true; this.vis.visible = true; } });
    this.tis = new Tissu("#1a1e3a", c); this.monde = new T.Group(); this.monde.add(this.g, this.tis.m, this.tis.mb); this.tis.mb.material.uniforms.uC.value = C(this.bord);
    this.anc = []; const nx = this.tis.nx, b = this.prof[2]; for (let i = 0; i < nx; i++) { const t = -.95 + (PI + 1.9) * i / (nx - 1) + PI; this.anc.push({ l: V(Math.cos(t) * (b[1] + .012), b[0] + .012, b[3] + Math.sin(t) * -(b[2] + .012) * -1), x: 0, y: 0, z: 0, nx: Math.cos(t), nz: Math.sin(t) }); }
    this.inv = new T.Matrix4().copy(this.N["spine.001"].matrixWorld).invert(); this.anc.forEach(q => q.l.applyMatrix4(this.inv)); this.tis.lx = 2 * PI * .115 * (PI + 1.9) / (2 * PI) / (nx - 1) * 1.12; this.acc = 0;
  }
  pose(n, t, o = {}) {
    const c = clip(n), boucle = o.boucle !== false && /Loop|Aim/.test(n), x = boucle ? ((t / c.d % 1) + 1) % 1 * (c.f - 1) : lim(t / c.d) * (c.f - 1), i = Math.min(c.f - 1, Math.floor(x)), j = Math.min(c.f - 1, i + 1), f = x - i, w = o.w === undefined ? 1 : o.w, os = o.os;
    if (w <= 0) return this;
    for (let b = 0; b < 22; b++) { if (os && !os.test(this.os[b].name)) continue; const a = (i * 22 + b) * 4, d = (j * 22 + b) * 4; q1.set(c.q[a], c.q[a + 1], c.q[a + 2], c.q[a + 3]).normalize(); q2.set(c.q[d], c.q[d + 1], c.q[d + 2], c.q[d + 3]).normalize(); q1.slerp(q2, f); w < 1 ? this.os[b].quaternion.slerp(q1, w) : this.os[b].quaternion.copy(q1); }
    if (!os || o.mains) for (let b = 0; b < 30; b++) { const a = b * 4; q1.set(c.m[a], c.m[a + 1], c.m[a + 2], c.m[a + 3]).normalize(); w < 1 ? this.os[22 + b].quaternion.slerp(q1, w) : this.os[22 + b].quaternion.copy(q1); }
    if (!os) { v1.fromArray(c.p, i * 3).lerp(v2.fromArray(c.p, j * 3), f); v1.y *= 1 + .8 * (this.LG - 1) + .02; this.N.hips.position.lerp(v1, w); }
    return this;
  }
  vise(noms, cible, w = 1) { this.monde.updateMatrixWorld(true); noms.forEach(n => { const b = this.N[n]; b.getWorldPosition(v1); v2.copy(cible).sub(v1).normalize(); b.parent.getWorldQuaternion(q1); v2.applyQuaternion(q1.clone().invert()); v3.set(0, 1, 0).applyQuaternion(b.quaternion); q2.setFromUnitVectors(v3, v2); q2.multiply(b.quaternion); b.quaternion.slerp(q2, w); b.updateMatrixWorld(true); }); return this; }
  tourne(n, x, y, z) { q1.setFromEuler(new T.Euler(x, y, z)); this.N[n].quaternion.multiply(q1); return this; }
  os3(n, v = V()) { return this.N[n].getWorldPosition(v); }
  bouge(dt, cam, h) {
    this.monde.updateMatrixWorld(true); const s = this.N["spine.001"].matrixWorld; this.anc.forEach(q => { v1.copy(q.l).applyMatrix4(s); q.x = v1.x; q.y = v1.y; q.z = v1.z; });
    const J = n => this.os3(n), co = [[J("thigh.L"), J("shin.L"), .1], [J("shin.L"), J("foot.L"), .085], [J("thigh.R"), J("shin.R"), .1], [J("shin.R"), J("foot.R"), .085], [J("hips"), J("spine.002"), .115]];
    this.acc = Math.min(.1, this.acc + dt); if (this.tis.neuf) this.acc = .12; while (this.acc > 0) { this.tis.pas(this.anc, co, 1 / 90); this.acc -= 1 / 90; }
    this.tis.fini(cam, h, this.px * U.uP.value);
  }
}
const BT = 60 / 127, HR = 34, MONDES = {
  g: { ciel: "#2340e0", ciel2: "#4f6bff", mur1: "#1a2fb3", mur2: "#0e1a72", toit: "#2036c4", vitre: "#13238f", fen: "#ffd23f", fen2: "#ffffff", omb: "#14238f", lune: "#ffd23f", sol: "#0b1450", encre: "#0a0f2e" },
  p: { ciel: "#d3202c", ciel2: "#ff5a4a", mur1: "#8f1120", mur2: "#4a0711", toit: "#a81524", vitre: "#6d0c18", fen: "#ffffff", fen2: "#ffcb05", omb: "#5c0a14", lune: "#ffffff", sol: "#2c040a", encre: "#1c0407" },
  b: { ciel: "#0d6b50", ciel2: "#17a075", mur1: "#0b4a39", mur2: "#05261d", toit: "#0e5844", vitre: "#073428", fen: "#ffc93c", fen2: "#f7f3e8", omb: "#06291f", lune: "#ff6b2c", sol: "#031b14", encre: "#04120d" }
}, PAL = {}; Object.keys(MONDES.g).forEach(k => PAL[k] = { value: C(MONDES.g[k]) }); PAL.ciel = U.uLoin; PAL.omb = U.uOmb; PAL.encre = U.uSilC;
let MO = "g"; const palette = k => { MO = k; Object.entries(MONDES[k]).forEach(([n, c]) => PAL[n].value.set(c)); };
const immeuble = () => new T.ShaderMaterial({
  uniforms: { ...U, mur1: PAL.mur1, mur2: PAL.mur2, toit: PAL.toit, vitre: PAL.vitre, fen: PAL.fen, fen2: PAL.fen2 },
  vertexShader: `attribute float g;varying vec3 vP,vN;varying float vZ,vG;void main(){vec3 t=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vP=position*t;vN=normal;vG=g;vec4 w=instanceMatrix*vec4(position,1.);vN=normalize(mat3(instanceMatrix)*(normal/t));vec4 m=modelViewMatrix*w;vZ=-m.z;gl_Position=projectionMatrix*m;}`,
  fragmentShader: `${TRAME}uniform vec3 mur1,mur2,toit,vitre,fen,fen2;varying vec3 vP,vN;varying float vZ,vG;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){vec3 n=normalize(vN),c;float l=dot(n,uS);if(n.y>.5)c=toit;else{c=l>.0?mur1:mur2;if(vG>=0.){vec2 u=vec2(abs(n.x)>.5?vP.z:vP.x,vP.y)+vec2(50.,0.);float ty=floor(fract(vG*7.)*3.);vec2 s=ty<1.?vec2(2.3,3.1):ty<2.?vec2(1.7,3.4):vec2(4.2,3.);vec2 q=u/s,f=fract(q),i=floor(q);float px=max(fwidth(q.x),fwidth(q.y));float a=step(.2,f.x)*step(f.x,.8)*step(.24,f.y)*step(f.y,ty<2.?.78:.6);float r=h(i+floor(vG*91.));vec3 w=r>.74?(r>.955?fen2:fen):vitre;if(l<=0.&&r<=.74)w=mur1;c=mix(c,w,a*(1.-smoothstep(.28,.6,px)));}}
c=brume(c,vZ);gl_FragColor=vec4(mix(c,uSilC,uSil),1.);}`
});
const nom2 = { croissant: "croissant", baguette: "loaf-baguette", donut: "donut-sprinkles", donut2: "donut-chocolate", pancakes: "pancakes", gaufre: "waffle", pizza: "pizza", cupcake: "cupcake", frites: "fries", cookie: "cookie-chocolate", muffin: "muffin", burger: "burger" };
const bouffe = n => { const [nv, ni, p, no, c, x] = H.bouffe[nom2[n]], a = vue(Int16Array, p, nv * 3), t = vue(Uint8Array, c, nv * 3), m = vue(Int8Array, no, nv * 3), g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(Float32Array.from(a, v => v / 32767), 3)); g.setAttribute("normal", new T.BufferAttribute(Float32Array.from(m, v => v / 127), 3)); g.setAttribute("teinte", new T.BufferAttribute(Float32Array.from(t, v => Math.min(1, v / 255 * 1.12)), 3)); g.setIndex(Array.from(vue(Uint16Array, x, ni))); return g; };
const viennois = () => {
  const p = [], c = [], ix = [], N = 9, P = 7, K = 20, tons = ["#f2b25a", "#e2963d", "#c97a2b"].map(C); let k0 = 0;
  for (let s = 0; s < N; s++) for (let j = 0; j <= P; j++) { const u = (s + j / P) / N * 2 - 1, m = s < N / 2 - .6 ? j / P : s > N / 2 - .4 ? 1 - j / P : Math.sin(j / P * PI) * .6 + .4, a = u * 1.95 - PI / 2, e = Math.max(.02, 1 - Math.abs(u) ** 2.1) ** .72 * .27, r = e * (.84 + .2 * m) + .012, R = .56; for (let k = 0; k < K; k++) { const b = k / K * 2 * PI, q = R + Math.cos(b) * r * 1.02; p.push(Math.cos(a) * q, Math.sin(a) * q, Math.sin(b) * r); const t = m < .16 ? tons[2] : (k / K * 14 | 0) % 7 === 3 ? tons[1] : tons[0]; c.push(t.r, t.g, t.b); } if (j < P) for (let k = 0; k < K; k++) { const x = k0 + k, y = k0 + (k + 1) % K; ix.push(x, x + K, y, y, x + K, y + K); } k0 += K; }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("teinte", new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
};
const lettre = (ch, prof, face, cote) => {
  const [l, cmd] = H.lettres[ch], sp = new T.ShapePath(); cmd.forEach(([o, ...a]) => o === "m" ? sp.moveTo(...a) : o === "l" ? sp.lineTo(...a) : o === "q" ? sp.quadraticCurveTo(...a) : 0);
  const g = new T.ExtrudeGeometry(sp.toShapes(false), { depth: prof, bevelEnabled: false, curveSegments: 5 }); g.translate(-l / 2, 0, -prof / 2); const n = g.attributes.normal, a = new Float32Array(n.count * 3), f = C(face), s = C(cote); for (let i = 0; i < n.count; i++)(Math.abs(n.getZ(i)) > .5 ? f : s).toArray(a, i * 3); g.setAttribute("teinte", new T.BufferAttribute(a, 3)); return [g, l];
};
const VOILE = `varying vec2 v;uniform float uT,uA,uB,uF,uInv,uAsp,uBar,uH,uHy;uniform vec2 uC;uniform vec3 uCl,uCf,uCe;float h(float x){return fract(sin(x*127.1)*43758.5);}
void main(){vec2 p=v-uC;p.x*=uAsp;vec4 o=vec4(0.);float t=floor(uT*22.);
if(uA>0.){float a=atan(p.y,p.x)*26.,i=floor(a),f=abs(fract(a)-.5)*2.;float r=length(p),n=h(i+t*13.),d=mix(1.5,.32,uA)+h(i*3.1+t)*.55;if(n>.45&&r>d&&f<(r-d)*1.6)o=vec4(uCl,1.);}
if(uB>0.){float y=v.y*46.,i=floor(y),f=abs(fract(y)-.5)*2.,n=h(i+t*7.),x=fract(v.x*.35+uT*2.6*(1.+h(i))+h(i*9.));if(n>1.-uB*.4&&f<(.4+.4*h(i*5.))*x/.42&&x<.42)o=vec4(uCl,1.);}
float b=uBar*(.5+(v.x-.5)*.16),b2=uBar*(.5-(v.x-.5)*.16);if(uBar>0.&&(v.y>1.-b||v.y<b2))o=vec4(uCe,1.);
if(uF>0.)o=mix(o,vec4(uCf,1.),uF);gl_FragColor=o;}`;
class Monde {
  constructor(cv, D) {
    this.D = D; this.cv = cv; this.R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" }); this.R.outputColorSpace = T.LinearSRGBColorSpace; this.R.autoClear = false; this.R.info.autoReset = false;
    this.sc = new T.Scene(); this.cam = new T.PerspectiveCamera(40, 1, .06, 700); this.cible = V(); this.agents = []; this.ville(); this.objets(); this.fx();
    this.taille();
  }
  taille() { const w = this.cv.clientWidth || innerWidth, h = this.cv.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, this.dmax || 2); this.w = w; this.h = h; this.asp = w / h; this.R.setPixelRatio(d); this.R.setSize(w, h, false); U.uP.value = d * lim(Math.min(w, h) / 760, .62, 1.3); this.contours = this.contours || []; this.contours.forEach(m => m.uniforms.uTaille.value.set(w * d, h * d)); this.pxh = h * d; if (this.vo) this.vo.uAsp.value = this.asp; }
  bord(px, c) { const m = contour(px, c); (this.contours = this.contours || []).push(m); m.uniforms.uTaille.value.set(this.w * this.R.getPixelRatio() || 1, this.pxh || 1); return m; }
  agent(look, o) { const a = new Agent(look, this.D, o); this.contours.push(a.mb); a.mb.uniforms.uTaille.value.set(this.w * this.R.getPixelRatio(), this.pxh); this.sc.add(a.monde); this.agents.push(a); return a; }
  jette(a) { this.sc.remove(a.monde); this.agents = this.agents.filter(x => x !== a); this.contours = this.contours.filter(x => x !== a.mb); a.monde.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.map && o.material.map.dispose(); o.material.dispose(); } }); a.sq.dispose(); }
  ville() {
    const h = hasard(77), L = [], aj = (x, y, z, w, H2, d, g) => L.push([x, y, z, w, H2, d, g]);
    for (let z = -50; z < 470; z += 15) for (const s of [-1, 1]) for (let r = 0; r < 4; r++) {
      const w = 11 + h() * 4, d = 11 + h() * 3.6, av = z > 158 && z < 262, pr = z < 68 || av, x = s * (r === 0 ? (pr ? 15 : 9.6) + w / 2 : (pr ? 15 : 10) + 8 + r * 17 + h() * 4), H2 = av ? (r === 0 ? 24 + h() * 22 : 34 + h() * 40) : z > 338 && z < 410 && r === 0 ? 14 + h() * 10 : pr ? (r === 0 ? 14 + h() * 15 : 20 + h() * 26) : r === 0 ? 26 + h() * 30 : 34 + h() * 44; if (z > 268 && z < 330 && r === 0) continue; if (z > 352 && z < 392 && r === 0) continue;
      aj(x, 0, z, w, H2, d, h()); if (h() < .4) aj(x + (h() - .5) * 2, H2, z + (h() - .5) * 2, w * .58, 5 + h() * 11, d * .58, h()); else { aj(x + (h() - .5) * w * .5, H2, z + (h() - .5) * d * .5, 2.4, 1.7, 2.2, -1); if (h() < .6) aj(x + (h() - .5) * w * .6, H2, z + (h() - .5) * d * .6, .3, 7 + h() * 7, .3, -1); }
    }
    for (let i = 0; i < 90; i++) { const a = i / 90 * 2 * PI + h() * .06, r = 250 + h() * 90; aj(Math.cos(a) * r * .8, 0, 200 + Math.sin(a) * r * 1.35, 22 + h() * 18, 50 + h() * 80, 22 + h() * 16, h()); }
    const DT = L.length; aj(0, 0, 10, 12.4, HR, 100, .41);
    for (let z = -36; z < 58; z += 9 + h() * 6) { const s = h() < .5 ? -1 : 1; aj(s * 4.6, HR, z, 1.6, 1.3 + h(), 2.6, -1); if (h() < .7) aj(-s * 5, HR, z + 4, .16, 3 + h() * 3, .16, -1); }
    [-1, 1].forEach(s => aj(s * 6.05, HR, 10, .3, .55, 100, -1));
    L.unshift(...L.splice(DT)); this.nt = L.length; for (let i = 0; i < 26; i++) aj((i < 13 ? -1 : 1) * 17, 0, 268 + (i % 13) * 5, 3.6, 20, 3.6, -1);
    const g = new T.BoxGeometry(1, 1, 1); g.translate(0, .5, 0); g.setAttribute("g", new T.InstancedBufferAttribute(new Float32Array(L.map(l => l[6])), 1)); this.im = new T.InstancedMesh(g, immeuble(), L.length); const m = new T.Matrix4(); L.forEach((l, i) => this.im.setMatrixAt(i, m.makeScale(l[3], l[4], l[5]).setPosition(l[0], l[1], l[2]))); this.im.frustumCulled = false; this.sc.add(this.im); this.L = L;
    const pf = []; for (let i = 0; i < 26; i++) pf.push([70 + (i % 2) * 14, 0, -70 + i * 11 + h() * 4, 9 + h() * 5, HR - 9 + h() * 9 + (i % 5 === 0 ? 7 : 0), 12, h()], ...(h() < .5 ? [[70, 0, -70 + i * 11, .5, HR + 6 + h() * 6, .5, -1]] : [])); const g2 = new T.BoxGeometry(1, 1, 1); g2.translate(0, .5, 0); g2.setAttribute("g", new T.InstancedBufferAttribute(new Float32Array(pf.map(l => l[6])), 1)); this.profil = new T.InstancedMesh(g2, this.im.material, pf.length); pf.forEach((l, i) => this.profil.setMatrixAt(i, m.makeScale(l[3], l[4], l[5]).setPosition(l[0], l[1], l[2]))); this.profil.frustumCulled = false; this.profil.visible = false; this.sc.add(this.profil); this.toits = this.nt - DT;
    const sol = new T.Mesh(new T.PlaneGeometry(900, 1100).rotateX(-PI / 2).translate(0, 0, 200), new T.ShaderMaterial({ uniforms: { ...U, sol: PAL.sol, fen: PAL.fen, fen2: PAL.fen2, mur: PAL.mur2 }, vertexShader: "varying vec3 p;varying float z;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);z=-m.z;gl_Position=projectionMatrix*m;}", fragmentShader: `${TRAME}uniform vec3 sol,fen,fen2,mur;uniform float uTps;varying vec3 p;varying float z;void main(){float x=abs(p.x);vec3 c=x<9.?sol:mur;if(x<.16&&fract(p.z/7.)<.55)c=fen2;if(x>7.9&&x<8.15)c=fen2;if(x<7.4&&abs(mod(p.z,60.)-30.)<2.2&&fract(p.x/1.7)<.5)c=fen2;if(abs(x-4.)<1.&&z>24.){float d=p.x>0.?1.:-1.,k=fract((p.z+d*uTps*22.)/26.+floor(p.x)*.37);if(k<.07&&fract(p.x)<.5)c=d>0.?fen:fen2;}gl_FragColor=vec4(brume(c,z),1.);}` })); this.sc.add(sol);
    const ciel = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { ...U, c2: PAL.ciel2, uH: { value: 0 } }, vertexShader: "varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,1.,1.);}", fragmentShader: `${TRAME}uniform vec3 c2;uniform float uH;varying vec2 v;void main(){float g=clamp(1.-(v.y-uH)*.9,0.,1.);float t=trame(9.);gl_FragColor=vec4(t<g*g*.95?c2:uLoin,1.);}` })); ciel.frustumCulled = false; ciel.renderOrder = -9; this.ciel = ciel; this.sc.add(ciel);
    this.lune = new T.Mesh(new T.CircleGeometry(1, 72), new T.ShaderMaterial({ uniforms: { ...U, c: PAL.lune }, vertexShader: "varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `${TRAME}uniform vec3 c;varying vec2 v;void main(){float g=clamp((-v.x*.6-v.y)*.9+.1,0.,1.);if(trame(8.)<g*.9)discard;gl_FragColor=vec4(c,1.);}` })); this.sc.add(this.lune);
  }
  pose(g, m, x, y, z, s = 1, rx = 0, ry = 0, rz = 0, bd = this.be) { const o = new T.Group(); o.add(new T.Mesh(g, m)); if (bd) { const b = new T.Mesh(g, bd); o.add(b); } o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.set(rx, ry, rz); return o; }
  objets() {
    this.be = this.bord(2.2, "#0a0f2e"); this.bb = this.bord(2.6, "#ffffff"); const m = this.ma = aplat({ seuil: .02 }), G = { g: new T.Group(), p: new T.Group(), b: new T.Group() }; this.G = G; Object.values(G).forEach(g => this.sc.add(g)); const F = {}; Object.keys(nom2).forEach(k => F[k] = bouffe(k)); F.croissant = viennois();
    [["croissant", 0, 54, 100, 11, 0, 0, 0], ["baguette", -17, 30, 78, 30, 0, .9, 1.12], ["frites", 17, 44, 84, 17, 0, -.5, 0], ["pancakes", -18, 40, 116, 17, 0, .6, 0], ["cupcake", 19, 44, 122, 17, 0, 0, 0], ["pizza", -13, 34, 98, 13, 1.2, 0, .5], ["cookie", 11.5, 26, 106, 10, PI / 2, 0, 1.2], ["muffin", 28, 40, 60, 16, 0, 0, 0], ["donut2", -12.5, 22, 132, 12, 0, .3, 1.45], ["burger", 23, 36, 40, 17, 0, .7, 0], ["croissant", -27, 42, 44, 13, .2, .7, .5], ["gaufre", 30, 52, 100, 15, 1.2, -.7, 0], ["baguette", 19, 30, 18, 26, 0, -.5, 1.25], ["donut2", -24, 30, 14, 15, 1.1, 1.2, 0], ["cupcake", -34, 44, 80, 20, 0, 0, 0], ["pancakes", 34, 40, 140, 20, 0, 0, 0]].forEach(([n, x, y, z, s, rx, ry, rz]) => G.g.add(this.pose(F[n], m, x, y, z, s, rx, ry, rz)));
    this.trou = this.pose(peau(new T.TorusGeometry(9.2, 3.9, 18, 44), "#f2a65a"), m, 0, 33, 150); const gl = new T.TorusGeometry(9.2, 4.05, 18, 60), pp = gl.attributes.position, h = hasard(9); for (let i = 0; i < pp.count; i++) { const a = Math.atan2(pp.getY(i), pp.getX(i)), z = pp.getZ(i); if (z > -.6 + Math.sin(a * 9) * .55) pp.setZ(i, -.6 + Math.sin(a * 9) * .55); } this.trou.add(new T.Mesh(peau(gl, "#ff5fa2"), aplat({ seuil: .02, side: T.DoubleSide })));
    const ve = []; for (let i = 0; i < 90; i++) { const a = h() * 2 * PI, b = h() * PI + PI, r = 9.2 + Math.cos(b) * 4.1, g = new T.CapsuleGeometry(.16, .9, 2, 6); g.rotateZ(h() * 6); g.translate(Math.cos(a) * r, Math.sin(a) * r, Math.sin(b) * 4.1 * .98); if (Math.sin(b) > -.35) continue; ve.push(peau(g, ["#ffffff", "#ffd23f", "#47e5b0", "#2340e0"][i % 4])); } this.trou.add(new T.Mesh(colle(ve), m)); this.sc.add(this.trou);
    const cab = []; [-1, 1].forEach(s => { const a = V(s * .95, 2.1, 0), b = V(s * .5, .2, 0), c = new T.CylinderGeometry(.009, .009, a.distanceTo(b), 5); c.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())); c.translate((a.x + b.x) / 2, (a.y + b.y) / 2, 0); cab.push(peau(c, "#0a0f2e")); }); this.cro = G.g.children[0]; this.cro.add(new T.Mesh(colle(cab), m));
    const bg = []; const de = (a, b, c, n = 14) => { const p = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; p.push(new T.Vector2(Math.sin(t), Math.cos(t))); } bg.push(peau(new T.LatheGeometry(p.reverse(), 40), c)); }; de(0, PI / 2 - .075, "#ff3b3b"); de(PI / 2 - .075, PI / 2 + .075, "#14161f", 3); de(PI / 2 + .075, PI, "#ffffff"); const bo = (r, e, c) => { const g = new T.CylinderGeometry(r, r, e, 30); g.rotateX(PI / 2); g.translate(0, 0, .97); bg.push(peau(g, c)); }; bo(.26, .1, "#14161f"); bo(.18, .16, "#ffffff"); bo(.1, .19, "#d9dde6"); const bg2 = colle(bg); this.balle = this.pose(bg2, m, 0, 6, 200, 6, 0, PI, 0, this.bb); G.p.add(this.balle);
    [[-19, 48, 176, 7], [22, 50, 214, 9], [-24, 60, 236, 8], [17, 46, 252, 5]].forEach(([x, y, z, s]) => G.p.add(this.pose(bg2, m, x, y, z, s, .3, .5, .2)));
    const tl = new T.TextureLoader(); this.spr = {}; const sp = (n, s, x, y, z, on, ry = PI) => { const g = new T.PlaneGeometry(1, 1, 20, 14), t = tl.load((this.D.base || "") + n + ".webp"); t.anisotropy = 4; const q = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { ...U, t: { value: t }, on: { value: on }, ph: { value: x }, uTps: U.uTps }, vertexShader: "uniform float uTps,on,ph;varying vec2 v;varying float z;void main(){v=uv;vec3 p=position;p.y+=sin(p.x*5.+uTps*7.+ph)*on;p.z+=cos(p.x*4.-uTps*6.)*on*2.;vec4 m=modelViewMatrix*vec4(p,1.);z=-m.z;gl_Position=projectionMatrix*m;}", fragmentShader: `${TRAME}uniform sampler2D t;varying vec2 v;varying float z;void main(){vec4 c=texture2D(t,v);if(c.a<.5)discard;vec3 k=c.rgb/max(c.a,.001);k=floor(k*7.+.5)/7.;gl_FragColor=vec4(brume(k,z*.6),1.);}` })); q.scale.setScalar(s); q.position.set(x, y, z); q.rotation.y = ry; G.p.add(q); return this.spr[n] = q; };
    ["rayquaza", "ronflex", "dracaufeu", "pikachu", "ectoplasma", "lucario"].forEach((n, i) => sp(n, 10, 0, 40, 200, [.05, .004, .02, .01, .02, .008][i]));
    const vi = [], an = (r0, r1, y, c, e = .34) => { const g = new T.CylinderGeometry(r1, r1, e, 64); g.translate(0, y - e / 2, 0); vi.push(peau(g, c)); }; for (let i = 0; i < 9; i++) an(0, 13 - i * 1.05, .01 + i * .012, i % 2 ? "#1d2027" : "#101218", i ? .05 : .5); an(0, 4.2, .14, "#ff6b2c", .06); an(0, 3.4, .16, "#ffc93c", .05); an(0, .4, .3, "#ffffff", .3); for (const a of [0, PI]) { const g = new T.CircleGeometry(12.7, 10, a, .32); g.rotateX(-PI / 2); g.translate(0, .125, 0); vi.push(peau(g, "#4a5160")); } this.disque = this.pose(colle(vi), m, 0, 30, 300, 1, 0, 0, 0, this.bb); G.b.add(this.disque);
    const pl = [], bx = (w, h2, d, x, y, z, c) => { const g = new T.BoxGeometry(w, h2, d); g.translate(x, y, z); pl.push(peau(g.toNonIndexed(), c)); }; bx(33, 3, 33, 0, 28, 300, "#ff6b2c"); bx(29, 26, 29, 0, 13.6, 300, "#0b4a39"); const cy = (r, l, x, y, z, c, rx) => { const g = new T.CylinderGeometry(r, r, l, 28); g.rotateX(rx || 0); g.translate(x, y, z); pl.push(peau(g, c)); }; cy(1.9, 3.4, 13.4, 31, 313.4, "#f7f3e8"); [[-27, 284], [27, 284], [-27, 318], [27, 318]].forEach(([x, z], i) => { bx(12, 26, 11, x, 43, z, "#12231d"); [36, 48].forEach((y, k) => { cy(k ? 3.2 : 4.6, 1, x, y, z - 5.6, "#2a3a34", PI / 2); cy(k ? 2.4 : 3.6, 1.4, x, y, z - 5.6, "#ff6b2c", PI / 2); cy(k ? .9 : 1.4, 1.9, x, y, z - 5.6, "#ffc93c", PI / 2); }); }); G.b.add(new T.Mesh(colle(pl), m));
    const br = []; { const g = new T.CylinderGeometry(.42, .42, 17, 12); g.rotateX(PI / 2); g.translate(0, 0, -8.5); br.push(peau(g, "#ffffff")); const k = new T.BoxGeometry(1.7, .9, 3.4); k.translate(0, -.2, -18); br.push(peau(k.toNonIndexed(), "#ffc93c")); const q = new T.ConeGeometry(.3, 1.2, 8); q.rotateX(PI); q.translate(0, -1, -18.8); br.push(peau(q, "#ff6b2c")); const c = new T.CylinderGeometry(1.2, 1.2, 1.6, 20); c.rotateX(PI / 2); c.translate(0, 0, 2); br.push(peau(c, "#12231d")); } this.bras = this.pose(colle(br), m, 13.4, 33.6, 313.4, 1, 0, .62, 0, this.be); G.b.add(this.bras);
    this.mots = new T.Group(); const lo = [["M", "#ffffff"], ["I", "#ffd23f"], ["M", "#ffffff"], ["I", "#ff5fa2"], ["K", "#ffffff"]]; let x = 0; lo.forEach(([c, f], i) => { const [g, l] = lettre(c, .2, f, "#0a0f2e"), o = this.pose(g, m, 0, 0, 0, 1, 0, 0, 0, this.be); o.userData = { x: x + l / 2, r: [-.05, .06, -.03, .08, -.06][i], y: [0, -.03, .02, -.05, 0][i], i }; x += l + .035; this.mots.add(o); }); this.mots.children.forEach(o => o.userData.x -= (x - .035) / 2); this.mots.position.set(0, 0, 372); this.mots.rotation.y = PI; this.mots.scale.setScalar(11); this.sc.add(this.mots);
    const et = (n, r0, r1, g, c, y) => { const s = new T.Shape(), q = hasard(g); for (let i = 0; i < n * 2; i++) { const a = i / n * PI, r = i % 2 ? r0 * (.7 + q() * .6) : r1 * (.5 + q() * .8); i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const e = new T.ShapeGeometry(s); e.rotateX(-PI / 2); e.translate(0, y, 0); return peau(e, c); }; this.trouS = new T.Mesh(colle([et(15, 1.4, 6.4, 3, "#ffffff", .03), et(15, 1.2, 5.9, 3, "#05081c", .05), et(9, .7, 2.2, 8, "#1b2a8f", .07)]), aplat({ plat: 1, side: T.DoubleSide })); this.trouS.position.set(0, 0, 351); this.sc.add(this.trouS);
    this.panneau = new T.Mesh(new T.PlaneGeometry(26, 9), new T.MeshBasicMaterial({ color: "#fff", side: T.DoubleSide })); this.panneau.position.set(0, HR + 9.5, 2); this.sc.add(this.panneau); const c2 = document.createElement("canvas"); c2.width = 1040; c2.height = 360; this.pc = c2; this.panneau.material.map = new T.CanvasTexture(c2);
    const ch = []; [-10, 0, 10].forEach(x => { const g = new T.BoxGeometry(.35, 9, .35); g.translate(x, HR + 2, 1.7); ch.push(peau(g.toNonIndexed(), "#0a0f2e")); }); G.g.add(new T.Mesh(colle(ch), m));
  }
  affiche(t) { const tel = this.asp < .8, c = this.pc.getContext("2d"); c.fillStyle = "#ffd23f"; c.fillRect(0, 0, 1040, 360); c.fillStyle = "#0a0f2e"; for (let y = 0; y < 360; y += 14) for (let x = 0; x < 1040; x += 14) { const r = 6 * (x / 1040) ** 1.6; c.beginPath(); c.arc(x + (y / 14 % 2) * 7, y, r, 0, 7); c.fill(); } c.fillRect(0, 0, 1040, 14); c.fillRect(0, 346, 1040, 14); const m = t.split(" "), li = tel ? [m.slice(0, -1).join(" "), m[m.length - 1]] : [t]; let s = 300; do { c.font = s + "px Anton,Impact,sans-serif"; s -= 8; } while (Math.max(...li.map(x => c.measureText(x).width)) > (tel ? 520 : 940) || s * li.length * 1.05 > 330); c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = 26; c.strokeStyle = "#0a0f2e"; li.forEach((x, i) => { const y = 190 + (i - (li.length - 1) / 2) * s * 1.12; c.strokeText(x, 520, y); c.fillStyle = "#fff"; c.fillText(x, 520, y); }); this.panneau.material.map.needsUpdate = true; }
  fx() {
    this.corde = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 6), new T.MeshBasicMaterial({ color: "#fff" })); this.corde.frustumCulled = false; this.sc.add(this.corde);
    const s = new T.Shape(), q = hasard(4); for (let i = 0; i < 22; i++) { const a = i / 11 * PI, r = i % 2 ? .42 + q() * .1 : .8 + q() * .5; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(r, 0); } const g = new T.ShapeGeometry(s); this.etoile = new T.Group(); [["#0a0f2e", 1.25, 0], ["#ffffff", 1, .01], ["#ff5fa2", .62, .02]].forEach(([c, k, z]) => { const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: c, depthTest: false })); m.scale.setScalar(k); m.position.z = z; m.renderOrder = 20 + z * 100; this.etoile.add(m); }); this.sc.add(this.etoile);
    const NB = 46, gb = peau(new T.TetrahedronGeometry(.5), "#ffffff"); this.gravats = new T.InstancedMesh(gb, aplat({ mul: PAL.toit }), NB); this.gravats.frustumCulled = false; this.sc.add(this.gravats); const h = hasard(31); this.gv = Array.from({ length: NB }, () => { const a = h() * 2 * PI, v = 4 + h() * 13; return [Math.cos(a) * v, 7 + h() * 17, Math.sin(a) * v, h() * 9, h() * 9, .3 + h() * 1.3]; });
    const gp = peau(new T.IcosahedronGeometry(1, 2), "#ffffff"); this.nuages = new T.InstancedMesh(gp, aplat({ seuil: -.1 }), 16); this.nuagesB = new T.InstancedMesh(gp, this.bord(2.4, "#0a0f2e"), 16); this.nuages.frustumCulled = this.nuagesB.frustumCulled = false; this.sc.add(this.nuages, this.nuagesB); this.nv = Array.from({ length: 16 }, (_, i) => [i / 16 * 2 * PI + h() * .3, 5 + h() * 6, .45 + h() * .8]);
    this.sv = new T.Scene(); this.cv2 = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.vo = { uT: U.uTps, uA: { value: 0 }, uB: { value: 0 }, uF: { value: 0 }, uInv: { value: 0 }, uAsp: { value: 1 }, uBar: { value: 0 }, uH: { value: 0 }, uHy: { value: 0 }, uC: { value: new T.Vector2(.5, .5) }, uCl: { value: C("#ffffff") }, uCf: { value: C("#ffffff") }, uCe: { value: C("#07091a") } }; const v = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: this.vo, transparent: true, depthTest: false, depthWrite: false, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: VOILE })); v.frustumCulled = false; this.sv.add(v);
  }
  monde(k) { palette(k); Object.entries(this.G).forEach(([n, g]) => g.visible = n === k); this.k = k; this.trou.visible = k !== "b"; this.panneau.visible = k === "g"; }
  tends(a, b, ep = 1) { const c = this.corde; if (!a) { c.visible = false; return; } c.visible = true; const l = a.distanceTo(b); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), v1.copy(b).sub(a).normalize()); const r = .0022 * ep * Math.max(1.2, this.cam.position.distanceTo(c.position)); c.scale.set(r, l, r); }
  eclat(p, s, t) { const e = this.etoile; e.visible = !!p && t > 0 && t < 1; if (!e.visible) return; e.position.copy(p); e.quaternion.copy(this.cam.quaternion); e.rotateZ(t * .7); e.scale.setScalar(s * (t < .35 ? sort(t / .35) : 1 - entre((t - .35) / .65) * .9)); }
  explose(p, t) { const o = t >= 0 && t < 2.6; this.gravats.visible = o; this.nuages.visible = this.nuagesB.visible = t >= 0 && t < 1.5; if (!o) return; const m = new T.Matrix4(), q = new T.Quaternion(); this.gv.forEach(([x, y, z, a, b, s], i) => { const h = p.y + .2 + y * t - 13 * t * t; m.compose(v1.set(p.x + x * t, Math.max(p.y - 3, h), p.z + z * t), q.setFromEuler(new T.Euler(a * t * 2, b * t * 2, 0)), v2.setScalar(s)); this.gravats.setMatrixAt(i, m); }); this.gravats.instanceMatrix.needsUpdate = true; this.nv.forEach(([a, v, s], i) => { const e = sort(t / 1.1), r = 1.2 + v * e; m.compose(v1.set(p.x + Math.cos(a) * r, p.y + .5 + e * 1.4, p.z + Math.sin(a) * r), q.identity(), v2.setScalar(Math.max(.001, s * Math.sin(lim(t / 1.35) ** .6 * PI)))); this.nuages.setMatrixAt(i, m); this.nuagesB.setMatrixAt(i, m); }); this.nuages.instanceMatrix.needsUpdate = this.nuagesB.instanceMatrix.needsUpdate = true; }
  vise(p, t, fov = 40, roul = 0) { const c = this.cam; c.position.copy(p); c.up.set(0, 1, 0); c.lookAt(t); if (roul) c.rotateZ(roul); const k = Math.max(1, .92 / this.asp) ** .82; c.fov = 2 * Math.atan(Math.tan(fov * PI / 360) * k) * 180 / PI; c.aspect = this.asp; c.updateProjectionMatrix(); c.updateMatrixWorld(); this.cible.copy(t); }
  astre(d, r, ha, az) { const c = this.cam.position; this.lune.position.set(c.x + Math.sin(az) * d, ha, c.z + Math.cos(az) * d); this.lune.scale.setScalar(r); this.lune.quaternion.copy(this.cam.quaternion); }
  seul(o) { this.profil.visible = o; this.im.count = o ? this.toits : this.im.instanceMatrix.count; }
  rend(dt) { const q = this.cam.quaternion; v1.set(-.5, .62, .6).applyQuaternion(q); v1.y = Math.max(.25, v1.y); U.uL.value.copy(v1).normalize(); this.agents.forEach(a => { if (a.monde.visible) a.bouge(dt, this.cam, this.pxh); }); v1.set(0, 0, -1).applyQuaternion(this.cam.quaternion); this.ciel.material.uniforms.uH.value = -v1.y * 2.2; this.R.info.reset(); this.R.clear(); this.R.render(this.sc, this.cam); const o = this.vo; if (o.uA.value || o.uB.value || o.uF.value || o.uBar.value) this.R.render(this.sv, this.cv2); }
}
const VIDE = 28 * BT, CHUTE = VIDE + 2.5, SOL = CHUTE + .95, IMPACT = SOL + .42;
Agent.prototype.place = function (x, y, z, rx = 0, ry = 0, rz = 0, piv = 0) { this.g.position.set(x, y, z); this.g.rotation.set(rx, ry, rz, "YXZ"); this.corps.position.y = -piv; return this; };
const mer = t => Math.sin(t * 31) * .6 + Math.sin(t * 47.3 + 2) * .4, elan = (t, k = 7, a = 1.1) => t <= 0 ? 0 : 1 - Math.exp(-k * t) * Math.cos(t * k * 2.1) * a - Math.exp(-k * 3 * t) * (1 - a);
const NOMS = [[8, 12, "g"], [20, 23, "p"], [24, 27, "b"]];
class Film {
  constructor(M, look) { this.M = M; this.a = M.agent(look); this.gens = []; this.lieu = "g"; this.cache = new Map(); this.n = -1; this.sc = "titre"; this.dec = [0, 0]; this.plans = this.liste(); const r = new T.Raycaster(), cr = M.G.g.children[0]; M.sc.updateMatrixWorld(true); r.set(V(0, 53, 100), V(0, -1, 0)); const h = r.intersectObject(cr, true)[0]; this.hc = h ? h.point.y : 55; r.set(V(0, 40, 100), V(0, 1, 0)); const b = r.intersectObject(cr, true)[0]; this.bc = b ? b.point.y : 47.5; }
  liste() {
    const { M, a } = this, o = M.vo, V3 = V, tel = () => M.asp < .8, hd = V(), main = V();
    const Q = V(0, 0, 100), LC = 25;
    return [
      [0, (t, u, T0) => { const z = -30 + 11 * t; a.place(0, HR, z).pose("Sprint_Loop", T0 * 1.3); a.tis.vent.set(0, 10, -8); M.vise(V3(1.9, HR + .3, z + 1.5 - u * .5), V3(0, HR + .46, z + .12), 40, .1); o.uB.value = .55; }],
      [2, (t, u, T0) => { const z = -24 + 11 * t; a.place(0, HR, z).pose("Sprint_Loop", T0 * 1.3); a.tis.vent.set(0, 10, -8); a.monde.updateMatrixWorld(true); a.os3("head", hd); M.vise(V3(-.62 + u * .5, HR + 1.5, z + 1.9 - u * .32), V3(hd.x, HR + 1.66, z + .1), 34, -.12 + u * .05); o.uB.value = .4; }],
      [4, (t, u, T0) => { const z = -26 + 11 * t, n = t < 2 * BT, d = (tel() ? 10 : 15) * (n ? 1 : .55); a.place(0, HR, z).pose("Sprint_Loop", T0 * 1.3); a.tis.vent.set(0, 16, -4); M.vise(V3(-d, HR + (n ? 2.3 : 1.3), z + .5 + (n ? 0 : 1.6)), V3(0, HR + (n ? 1.75 : 1.2), z + .4), 26, n ? 0 : -.07); U.uSil.value = n ? 1 : 0; M.seul(true); M.astre(300, tel() ? 50 : 58, HR + 26, PI / 2 - .02); o.uB.value = n ? 0 : .3; }],
      [8, (t, u, T0) => { const z = 5 + 11 * t, e = entre(u); a.place(0, HR, z).pose("Sprint_Loop", T0 * 1.3); a.tis.vent.set(0, 12, -6); M.vise(V3(mel(-1.6, .5, u), HR + mel(.7, 1.1, e), z + mel(10, 2, e)), V3(0, HR + mel(2.6, 1.45, e), z), 48, mel(.05, -.1, u)); o.uB.value = .3 * u; }],
      [12, (t, u) => { a.place(0, HR + 8.4 * t - 5.2 * t * t, 57.4 + 15 * t, -.12 + t * .3, 0, 0, 0).pose("Jump_Start", .22 + t).pose("Jump_Loop", t, { w: dou(t / .3) }); a.tis.vent.set(0, 6, -6); M.vise(V3(-2.4, HR + .5, 50 + u * 5), V3(0, HR + 2.2 + 5 * t - 3 * t * t, 57 + 15 * t), 54, .06); o.uA.value = .35; }],
      [14, (t, u) => { const f = BT, p = V3(0, HR + 4 - 2.2 * t * t, 72 + 8 * t); a.place(p.x, p.y, p.z, .1, .25, 0, 1).pose("Jump_Loop", t); Q.y = this.bc; a.vise(["upper_arm.R", "forearm.R", "hand.R"], V3(-3, Q.y + 6, 100), dou(t / .2)); a.tis.vent.set(0, 7, -9); a.monde.updateMatrixWorld(true); a.os3("hand.R", main); M.vise(V3(-2.6 - u * .5, p.y + 1.3, p.z + 3.9), V3(-.25, p.y + .35, p.z + .3), 38, .16 - u * .1); if (t > f) { const k = lim((t - f) / .13); M.tends(main, V3(0, 0, 0).copy(main).lerp(V3(-3, Q.y + 6, 100), k), 1.6); M.eclat(main, .62, (t - f) / .22); } o.uB.value = .3; o.uA.value = t > f ? .75 : 0; }],
      [16, (t, u) => { Q.y = this.bc + .3; const th = mel(-1.02, .92, (1 - Math.cos(u * PI)) / 2 * .85 + u * .15), p = V3(0, Q.y - LC * Math.cos(th), 100 + LC * Math.sin(th)); a.place(p.x, p.y, p.z, -th * .8 + .5, 0, 0, 2.05).pose("Jump_Loop", t); a.tourne("thigh.L", -.5, 0, 0).tourne("shin.L", .9, 0, 0).tourne("thigh.R", .25, 0, 0); a.vise(["upper_arm.R", "forearm.R"], Q).vise(["upper_arm.L", "forearm.L"], V3(1.5, p.y - 1.5, p.z - 3), .7); a.monde.updateMatrixWorld(true); a.os3("hand.R", main); M.tends(main, Q, 1.3); a.tis.vent.set(0, 3, 0); M.vise(V3(mel(-4.4, -5, u), p.y + mel(1.4, -1.6, u), p.z + mel(4.4, -3.8, dou(u))), V3(0, p.y + .6, p.z), 58, mel(-.22, .26, u)); o.uB.value = .35; }],
      [18.4, (t, u) => { const p = V3(0, mel(28.6, 33, u) + 7 * u * (1 - u) * 1.6, mel(119, 152, u)); a.place(p.x, p.y, p.z, u * 2 * PI + .6, 0, 0, 1).pose("Jump_Loop", t).pose("Roll", .45, { w: .75 * Math.sin(u * PI), boucle: false }); a.tis.vent.set(0, 0, 0); M.vise(V3(mel(1.8, 0, u), p.y + mel(-1.6, .5, u), p.z - mel(7, 5.4, u)), V3(0, 33, 152), mel(50, 74, u), mel(.2, 0, u)); o.uA.value = .3 + u * .5; }],
      [20, (t, u) => { M.monde("p"); const p = V3(0, mel(34, 12.6, entre(u) * .7 + u * .3), mel(153, 200, u)); a.place(p.x, p.y, p.z, .75 - u * .7, 0, Math.sin(t * 7) * .12, 1).pose("Jump_Loop", t); a.vise(["upper_arm.R", "forearm.R"], V3(-4, p.y + 1.2, p.z - 1), .85).vise(["upper_arm.L", "forearm.L"], V3(4, p.y + 1.2, p.z - 1), .85); a.tis.vent.set(0, 14, 0); M.vise(V3(mel(-1.5, -2.6, u), p.y + mel(1.6, 3.4, u), p.z - mel(4.2, 7, u)), V3(0, mel(32, 13, u), 206), 60, mel(-.14, .06, u)); M.astre(260, 58, 70, .1); o.uA.value = .4 * (1 - u); }],
      [21.5, (t, u) => { M.monde("p"); const s = .26, e = Math.max(0, t - s), D = 2.5 * BT - s, k = lim(e / D), p = V3(0, 12.05 + 40 * k - 9 * k * k, 200 + 56 * k); a.place(p.x, p.y, p.z, k * 5.6 * (k > .15 ? 1 : 0) * 0, 0, 0, 0).pose("Jump_Land", .1 + t * .5, { boucle: false }).pose("Jump_Start", .3 + e, { w: dou(e / .08) }).pose("Jump_Loop", e, { w: dou((e - .2) / .2) }); const q = Math.sin(lim(t / .5) * PI * 3) * Math.exp(-t * 6) * .24; M.balle.scale.set(6 * (1 + q * .6), 6 * (1 - q), 6 * (1 + q * .6)); M.balle.position.y = 6 * (1 - q); if (t < s) a.g.position.y = 12 * (1 - q); a.tis.vent.set(0, 0, 0); M.eclat(t < .2 ? V3(0, 12, 202) : null, 4.2, t / .2); const kk = dou(k * 1.7), c0 = V3(-5.4, 8.6, 184.5), c1 = V3(p.x - 2.6, p.y - 3.4, p.z - 5.6); M.vise(c0.lerp(c1, kk), V3(0, mel(9.4, p.y + 1.4, kk), mel(200, p.z + 1, kk)), 56, .1 - u * .2); M.astre(260, 58, 80, .1); o.uB.value = k * .45; }],
      [24, (t, u) => { M.monde("b"); const q = BT, k = lim(t / q), p = V3(0, k < 1 ? 30.2 + 17 * (1 - k * k) : 30.2, mel(284, 295, k) + Math.max(0, t - q - .2) * 9); a.place(p.x, p.y, p.z, k < 1 ? .3 - .3 * k : 0, 0, 0, 0).pose("Jump_Loop", t).pose("Jump_Land", .08 + (t - q), { w: k < 1 ? 0 : 1, boucle: false }).pose("Sprint_Loop", t * 1.3, { w: dou((t - q - .15) / .15) }); a.tis.vent.set(0, k < 1 ? 14 : 4, 0); M.disque.rotation.y = -t * 5; M.eclat(k >= 1 && t - q < .2 ? V3(0, 30.4, 297) : null, 3, (t - q) / .2); M.vise(V3(mel(-13, -7.5, u), mel(44, 34, dou(u)), mel(272, 283, u)), V3(0, 32.5, mel(300, 302, u)), 58, .14 - u * .1); M.astre(260, 60, 78, -.12); o.uA.value = .5 * (1 - lim(t / .3)); }],
      [26, (t, u, T0) => { M.monde("b"); const z = 310.9 + 11.4 * t; a.place(0, 30.2, z).pose("Sprint_Loop", T0 * 1.3); a.tis.vent.set(0, 6, -4); M.disque.rotation.y = -t * 5; M.vise(V3(mel(-7, -9.4, u), mel(31.2, 30.7, u), mel(315, 321.2, u)), V3(0, 31.1, mel(z, 320.4, u)), 46, -.05); M.astre(260, 60, 60, PI * .62); o.uB.value = .35 * (1 - u); }],
      ["v", (t, u) => { M.monde("b"); const r = lim(1 - t / .9), ph = t < .9 ? .9 * (1 - r * r) * .5 : .45; const ch = lim((t - 2.28) / .22); a.place(0, 30.2 - 24 * ch * ch, 321.67).pose("Sprint_Loop", VIDE * 1.3 + ph * 2).pose("Idle_Loop", t, { w: dou((t - .55) / .3) }); const bas = dou((t - .95) / .16) * (1 - dou((t - 1.5) / .14)), cot = dou((t - 1.6) / .14); a.tourne("neck", bas * .5, 0, 0).tourne("head", bas * .45 - cot * .08, -cot * .85, 0).tourne("spine.003", bas * .25, -cot * .3, 0); if (t > 1.95) a.vise(["upper_arm.R", "forearm.R", "hand.R"], V3(-1.1, 33 + Math.sin(t * 24) * .1, 322.3 + Math.sin(t * 24) * .8), dou((t - 1.95) / .12)); a.tis.vent.set(0, ch > 0 ? 30 : 0, 0); M.disque.rotation.y = -5 * .2 * (1 - (1 - lim(t / .5)) ** 2); const z = lim((t - 1.6) / .12); M.vise(V3(mel(-9.4, -4.5, dou(z)), mel(30.7, 29.9, z), mel(321.2, 323.9, dou(z))), V3(0, mel(31.1, 31.5, z), mel(320.4, 321.5, z)), mel(46, 36, dou(z))); M.astre(260, 60, 60, PI * .62); }],
      ["c", (t, u) => { M.monde("g"); const y = 40 - 34 * u * (.6 + .4 * u); a.place(0, y, 351, -PI / 2, 0, t * 1.2, 1).pose("Swim_Idle_Loop", t * 3.4); a.vise(["upper_arm.R", "forearm.R"], V3(-2 + Math.sin(t * 22), y + 2, 350 + Math.cos(t * 22)), .8).vise(["upper_arm.L", "forearm.L"], V3(2 + Math.cos(t * 23), y + 2, 350 + Math.sin(t * 23)), .8); a.tis.vent.set(0, 34, 0); M.vise(V3(.4, y + mel(2.6, 4.6, u), 350.2), V3(0, y, 351), 62, t * .8); o.uA.value = .85; }],
      ["s", (t, u) => { M.monde("g"); const y = 24 * (1 - u) + .6; a.place(0, y, 351, -PI / 2 + .3, .5, 0, 1).pose("Swim_Idle_Loop", t * 3.4); a.tis.vent.set(0, 34, 0); M.vise(V3(.3, .3, 349.4), V3(0, y + 1, 351), 60, .2); U.uSil.value = 1; const w = V3(0, 0, -1).applyQuaternion(M.cam.quaternion); M.lune.position.copy(M.cam.position).addScaledVector(w, 300); M.lune.scale.setScalar(tel() ? 105 : 92); M.lune.quaternion.copy(M.cam.quaternion); }]
    ];
  }
  bornes(i) { const d = p => p === "v" ? VIDE : p === "c" ? CHUTE : p === "s" ? SOL : p * BT; return [d(this.plans[i][0]), i + 1 < this.plans.length ? d(this.plans[i + 1][0]) : IMPACT]; }
  net() { const { M } = this, o = M.vo; o.uA.value = o.uB.value = o.uF.value = o.uBar.value = 0; o.uC.value.set(.5, .5); U.uSil.value = 0; M.seul(false); M.tends(null); M.eclat(null); M.explose(V(0, 0, 351), -1); this.dec = [0, 0]; M.astre(300, 48, 120, .25); M.balle.scale.setScalar(6); M.balle.position.y = 6; M.bras.rotation.y = .62; M.cro.scale.setScalar(11); M.cro.position.y = 54; M.G.g.children.forEach(o => o.visible = true); M.mots.visible = M.trouS.visible = false; }
  film(t, dt) {
    this.a.monde.visible = true; this.gens.forEach(g => g.a.monde.visible = false);
    let i = this.plans.length - 1; while (i > 0 && this.bornes(i)[0] > t) i--; const [a, b] = this.bornes(i), f = this.plans[i][1], joue = x => { this.net(); this.betes(false); if (this.M.k !== "g") this.M.monde("g"); f(x - a, lim((x - a) / (b - a)), x); };
    if (this.n !== i) { this.n = i; this.a.tis.neuf = true; for (let k = 16; k > 0; k--) { U.uTps.value = t - k / 60; joue(Math.max(a, t - k / 60)); this.a.bouge(1 / 60, this.M.cam, this.M.pxh); } }
    U.uTps.value = t; joue(t); this.M.vo.uBar.value = this.M.asp > 1 ? .085 : .06; if (t - a < .045 && [4, 6, 8, 11].includes(i)) { this.M.vo.uF.value = 1; this.M.vo.uCf.value.set("#ffffff"); } this.M.rend(dt);
  }
  fit(W, H, fov) { const { M } = this, z = this.zone ? this.zone() : { x: 0, y: 0, w: M.w, h: M.h }, k = Math.max(1, .92 / M.asp) ** .82, s = Math.min(z.w / W, z.h / H); this.dec = [((z.x + z.w / 2) / M.w - .5) * 2, (.5 - (z.y + z.h / 2) / M.h) * 2]; return M.h / (2 * Math.tan(fov * PI / 360) * k * s); }
  scenes(k, t, T0) {
    const { M, a } = this, bat = Math.max(0, 1 - ((T0 % BT) / BT) * 2.6), o = M.vo, haut = M.asp < .8;
    if (k === "loge") return this.loge(t, T0, bat);
    if (k === "titre") {
      M.monde("g"); M.mots.visible = M.trouS.visible = true;
      M.mots.children.forEach(m => { const { x, r, y, i } = m.userData, e = elan(t - .05 - i * .055, 7, 1.25), b = t > 1.6 ? bat * .035 * (i % 2 ? 1 : -1) : 0; m.position.set(x, y - 1.35 * (1 - e) + b * .4, 0); m.rotation.set((1 - e) * .9, 0, r + b * .5); m.scale.set(1 - b * .4, 1 + Math.abs(b), 1); });
      const lv = dou((t - 2.7) / .5), ps = dou((t - 2.2) / .4); a.place(0, .02, 350.8, 0, PI - .25 * (1 - ps), 0).pose("Death01", 9, { boucle: false }).pose("Crouch_Idle_Loop", t, { w: ps }).pose("Idle_Loop", t, { w: lv }); if (t < 2.2) { const g = Math.sin(t * 40) * Math.exp(-t * 5) * .2; a.tourne("thigh.L", -.5 + g, 0, .1).tourne("shin.L", .4 - g, 0, 0); }
      a.tis.vent.set(Math.sin(t * .7) * 3, 0, 1); const d = this.fit(30.6, 14, 40), rec = sort(t / .8), s = Math.exp(-t * 4.5) * 1.1, dz = mel(9, d, rec), der = Math.sin(t * .23) * 1.2 * lim(t / 3);
      M.vise(V(der + mer(t) * s * .5, mel(1, 3.1, rec) + mer(t + 5) * s * .5, 372 - dz), V(mer(t + 9) * s * .3, 4.6, 372), 40, mer(t + 3) * s * .05); this.dec = this.dec.map(x => x * rec); M.explose(V(0, 0, 351), t); M.astre(260, haut ? 44 : 60, 96, haut ? -.12 : .2);
      if (t < .05) { o.uF.value = 1; o.uCf.value.set("#ffffff"); } else if (t < .13) U.uSil.value = 1; if (t < .5) o.uA.value = .7 * (1 - t / .5);
    } else if (k === "soir") {
      M.monde("g"); const e = 4.6; M.cro.scale.setScalar(e); M.cro.position.y = this.hc + (54 - this.hc) / 11 * e; a.place(0, this.hc - .57, 99.35, 0, PI, 0).pose("Sitting_Talking_Loop", t); a.tourne("head", 0, Math.sin(t * .8) * .1, bat * .06); a.tis.vent.set(4 + Math.sin(t * 1.3) * 3, 1, 2);
      const d = this.fit(6.6, 5.6, 42), y = this.hc - .1; M.vise(V((-.36 + Math.sin(t * .3) * .1) * d, y - .1 * d, 99.4 - .93 * d), V(0, y, 99.6), 42, .05); M.astre(300, haut ? 60 : 82, 100, .02);
    } else if (k === "poke") {
      M.monde("p"); const q = bat * .05, y0 = 12 + Math.sin(t * 1.4) * .16; M.balle.scale.set(2.3 * (1 + q), 2.3 * (1 - q), 2.3 * (1 + q)); M.balle.position.y = y0 - 2.3 * (1 + q); a.place(0, y0 - 4.6 * q - .03, 199.9, 0, PI - .3, 0).pose("Idle_Loop", t); a.vise(["upper_arm.R", "forearm.R", "hand.R"], V(1.6, y0 + 6, 197.6), .97); a.tis.vent.set(-5 + Math.sin(t) * 3, 1, 3);
      const d = this.fit(7, 7, 46); M.vise(V((-.27 + Math.sin(t * .3) * .09) * d, 10.8 - .06 * d, 200 - .95 * d), V(0, 10.8, 200), 46, -.05); M.astre(300, haut ? 60 : 78, 100, 0);
    } else {
      M.monde("b"); a.place(0, 30.22, 300, 0, PI + .2, 0).pose("Dance_Loop", T0); a.tis.vent.set(0, 0, 0); M.disque.rotation.y = -t * 3.4; M.bras.rotation.y = 1.25; const d = this.fit(4.6, 3.6, 46); M.vise(V((.38 + Math.sin(t * .3) * .1) * d, 31 + .36 * d, 300 - .86 * d), V(0, 31, 300), 46, .06); M.astre(300, haut ? 60 : 80, 84, -.02);
    }
    this.betes(k === "poke");
  }
  loge(t, T0, bat) {
    const { M } = this, L = this.gens, n = L.length, col = M.asp < .8 ? (n > 4 ? Math.ceil(n / 2) : n) : (n > 7 ? Math.ceil(n / 2) : n), E = n > 1 ? 1.08 : 1; M.monde(this.lieu); M.panneau.visible = false; M.G.g.children.forEach(o => { if (o.position.z && o.position.z < 62) o.visible = false; }); this.betes(false);
    L.forEach((g, i) => {
      const r = i / col | 0, c = Math.min(col, n - r * col), x = -(i % col - (c - 1) / 2) * E - r * .3, z = 28 + r * 1.5 + Math.abs(i % col - (c - 1) / 2) * .16, s = t - g.t0 - .06 * i, A = g.a, ch = lim(s / .24), y = HR + (r ? .5 : 0) + (1 - ch * ch) * 6, d = i * 1.7;
      A.monde.visible = s > 0; const ry = PI + (n === 1 ? (this.tour ? this.tour(t) : .28) : x * -.08);
      A.place(x, y, z, 0, ry, 0).pose(g.e === "danse" ? "Dance_Loop" : g.e === "parle" ? "Idle_Talking_Loop" : "Idle_Loop", (g.e === "danse" ? T0 : t) + d); if (g.e === "mort") A.pose("Death01", s - .4, { boucle: false, w: dou((s - .3) / .15) }); else A.pose("Jump_Loop", t, { w: 1 - ch }).pose("Jump_Land", .08 + s - .24, { boucle: false, w: ch >= 1 ? 1 - dou((s - .45) / .25) : 0 });
      if (g.e !== "mort") A.tourne("head", 0, Math.sin(t * .6 + d) * .16, 0); A.tis.vent.set(ch < 1 ? 0 : 5 + Math.sin(t * 1.1 + d) * 4, ch < 1 ? 24 : 1, 2);
    });
    const H = n > col ? 3.2 : 2.6, d = this.fit(Math.max(2.1, col * E + 1), H, 38), y = HR + (n > col ? 1.35 : 1.08); M.vise(V((-.1 + Math.sin(t * .25) * .05) * d, y + .02 * d, 28 - d), V(0, y, 28), 38, .035); M.astre(300, 48 + bat * 1.4, HR + 40, -.1); const q = this.teinte; if (q) PAL.lune.value.set(q);
  }
  betes(m) { const S = this.M.spr, tel = this.M.asp < .8; [["rayquaza", 7.5, 41, 214, 24, tel ? 5 : 11, tel ? 21 : 18.5, 224, tel ? 17 : 21], ["dracaufeu", -9.5, 45, 238, 19, tel ? -7 : -11, tel ? 23 : 19, 226, tel ? 13 : 17], ["ronflex", -10.5, 20, 212, 14, tel ? -4.4 : -8, tel ? 10 : 9.5, 212, tel ? 8.5 : 11], ["pikachu", 6.4, 25, 184, 6, tel ? 2.5 : 4.2, tel ? 8.6 : 9.4, 201.5, 2.8], ["ectoplasma", 10.4, 15, 208, 11, tel ? 4.6 : 9, tel ? 11.5 : 9, 210, tel ? 6.5 : 8], ["lucario", -7.6, 30, 196, 7, tel ? -2.8 : -4.2, tel ? 7.4 : 9.6, 201, tel ? 3 : 3.4]].forEach(([n, ...p]) => { const q = m ? 4 : 0; S[n].position.set(p[q], p[q + 1], p[q + 2]); S[n].scale.setScalar(p[q + 3]); S[n].rotation.y = PI + (m ? 0 : p[0] * -.03); }); }
  decale() { const p = this.M.cam.projectionMatrix.elements; p[8] = -this.dec[0]; p[9] = -this.dec[1]; this.M.cam.projectionMatrixInverse.copy(this.M.cam.projectionMatrix).invert(); }
  qui(look) { const c = JSON.stringify(look), { M } = this; if (JSON.stringify(this.a.look) === c) return; M.jette(this.a); this.a = M.agent({ ...look }); this.n = -1; }
  loger(l, lieu, teinte) {
    const m = this.cache, neuf = l.map((g, i) => { const c = i + JSON.stringify(g.look) + g.e, d = m.get(c); m.delete(c); return d || { c, e: g.e, a: this.M.agent({ ...g.look }), t0: null }; }); m.forEach(g => this.M.jette(g.a)); m.clear(); neuf.forEach(g => m.set(g.c, g)); this.gens = neuf; this.lieu = lieu; this.teinte = teinte;
  }
  menu(k, t, T0, dt, av, tv = 9) {
    const D = .46, o = this.M.vo, av2 = av && tv < D / 2, s = av2 ? av : k, lo = s === "loge", joue = (x, b) => { this.net(); this.scenes(s, x, b); }; U.uTps.value = T0; this.a.monde.visible = !lo; this.gens.forEach(g => { g.a.monde.visible = lo; if (lo && g.t0 === null) g.t0 = t + (av ? .12 : 0); });
    if (this.n !== s) { this.n = s; const l = lo ? this.gens.map(g => g.a) : [this.a]; l.forEach(a => a.tis.neuf = true); joue(t, T0); for (let i = 0; i < 14; i++) l.forEach(a => a.bouge(1 / 60, this.M.cam, this.M.pxh)); }
    joue(t, T0); this.decale(); if (av && tv < D) { const x = tv / D, y = x < .5 ? entre(x * 2) : -entre((1 - x) * 2); this.M.cam.rotateY(-y * 1.5); this.M.cam.rotateZ(y * .3); this.M.cam.updateMatrixWorld(); o.uB.value = Math.max(o.uB.value, .9 * Math.sin(x * PI)); }
    this.M.rend(dt);
  }
}
const PISTE = "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c6/06/b8/c606b88e-97d6-1c0f-dffd-e784ffb5a2cb/mzaf_12835063273688695903.plus.aac.p.m4a", DEP = 11.39, REP = 26.51;
class Son {
  constructor() { this.octets = fetch(PISTE).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); this.muet = false; }
  ouvre() {
    if (this.c) { if (this.c.state === "suspended") this.c.resume(); return this.pret; }
    const K = window.AudioContext || window.webkitAudioContext; if (!K) return this.pret = Promise.resolve(); const c = this.c = new K(); c.resume(); this.f = c.createBiquadFilter(); this.f.type = "lowpass"; this.f.frequency.value = 20000; this.v = c.createGain(); this.v.gain.value = 0; this.e = c.createGain(); this.e.gain.value = .5; this.f.connect(this.v).connect(c.destination); this.e.connect(c.destination);
    const n = c.createBuffer(1, c.sampleRate, c.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.br = n;
    return this.pret = this.octets.then(b => b && c.decodeAudioData(b)).then(b => { this.b = b; }).catch(() => {});
  }
  joue(off) { if (!this.b) return; this.stop(); const s = this.s = this.c.createBufferSource(); s.buffer = this.b; s.loop = true; s.loopStart = 5.7193; s.loopEnd = 28.3963; s.connect(this.f); s.start(0, off); this.t0 = this.c.currentTime - off; }
  stop() { if (this.s) { try { this.s.stop(); } catch (e) {} this.s = null; } }
  niveau(v, f = 20000, d = .25) { if (!this.c) return; const t = this.c.currentTime; this.v.gain.setTargetAtTime(this.muet ? 0 : v, t, d / 3); this.f.frequency.setTargetAtTime(f, t, d / 3); }
  bruit(d, f0, f1, v, q = 1, type = "bandpass", w = 0) { if (!this.c || this.muet) return; const c = this.c, t = c.currentTime + w, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.br; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f).connect(g).connect(this.e); s.start(t, Math.random()); s.stop(t + d + .02); }
  note(d, f0, f1, v, type = "sine", w = 0) { if (!this.c || this.muet) return; const c = this.c, t = c.currentTime + w, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(this.e); o.start(t); o.stop(t + d + .02); }
  fx(n) {
    if (n === "vent") this.bruit(.3, 500, 2600, .35, .8); else if (n === "grappin") { this.bruit(.09, 3800, 900, .9, 1); this.bruit(.24, 1200, 5200, .35, 3, "bandpass", .05); this.note(.12, 900, 180, .4, "square"); }
    else if (n === "rebond") { this.note(.34, 130, 460, .55, "triangle"); this.bruit(.06, 900, 300, .5); } else if (n === "pose") { this.note(.16, 160, 50, .8); this.bruit(.08, 700, 200, .5); }
    else if (n === "rayure") { [0, .1, .21].forEach((w, i) => this.bruit(.13, i % 2 ? 3400 : 900, i % 2 ? 700 : 3800, .9, 5, "bandpass", w)); if (this.s) { const p = this.s.playbackRate, t = this.c.currentTime; p.setValueAtTime(1, t); p.linearRampToValueAtTime(.05, t + .3); this.s.stop(t + .32); this.s = null; } }
    else if (n === "tombe") this.note(.95, 1500, 220, .2, "triangle"); else if (n === "boum") { this.note(.7, 150, 28, 1.3); this.bruit(.5, 2400, 90, 1.2, .5, "lowpass"); this.bruit(1.1, 500, 60, .5, .4, "lowpass"); }
    else if (n === "choix") { this.bruit(.045, 5200, 2100, .5, 2); this.note(.07, 620, 940, .16, "square"); } else if (n === "clac") { this.bruit(.05, 2600, 900, .8, 1.4); this.note(.09, 240, 90, .5, "triangle"); } else if (n === "retour") { this.bruit(.05, 1500, 3000, .4, 2); this.note(.09, 520, 260, .16, "square"); }
  }
}
const REPERES = [[2 * BT, "vent"], [6 * BT, "vent"], [12 * BT, "vent"], [15 * BT, "grappin"], [18.4 * BT, "vent"], [20 * BT, "vent"], [20.4 * BT, "nom:poke"], [21.5 * BT, "rebond"], [22 * BT, "finnom"], [24 * BT, "vent"], [24.4 * BT, "nom:bt"], [25 * BT, "pose"], [26.4 * BT, "finnom"], [VIDE, "rayure"], [VIDE + 1.62, "euh"], [CHUTE - .2, "tombe"], [CHUTE - .1, "fineuh"], [IMPACT, "boum"]];
class Regie {
  constructor(cv, D, look) { this.D = D; this.M = new Monde(cv, D); this.F = new Film(this.M, look); this.son = new Son(); this.k = null; this.av = null; this.t = 0; this.tv = 9; this.ms = 12; this.sub = false; addEventListener("resize", () => this.taille()); this.boucle = this.boucle.bind(this); document.addEventListener("visibilitychange", () => { if (!document.hidden) this.der = 0; if (this.son.c) document.hidden ? this.son.c.suspend() : this.son.c.resume(); }); }
  taille() { this.M.taille(); }
  get T() { const s = this.son; return s.s && s.c.state === "running" ? s.c.currentTime - s.t0 : performance.now() / 1000; }
  va() { if (!this.raf) { this.der = 0; this.raf = requestAnimationFrame(this.boucle); } }
  pause() { cancelAnimationFrame(this.raf); this.raf = 0; }
  film(quand) { this.quand = quand; this.k = "film"; this.t = 0; this.F.n = -1; this.ir = 0; if (this.son.b) { this.son.joue(DEP); this.son.niveau(.62, 20000, .02); } this.va(); }
  coupe() { if (this.k === "film") { this.t = IMPACT; this.ir = REPERES.length - 1; this.son.stop(); } }
  scene(k, whip = true) { if (this.k === k) return; this.av = whip && this.k && this.k !== "film" ? this.k : null; this.k = k; this.t = k === "titre" && whip ? 4 : 0; this.tav = this.av ? this.told || 4 : 0; this.tv = 0; if (!this.av) this.F.n = -1; if (k === "loge") this.F.gens.forEach(g => g.t0 = null); this.va(); }
  fixe(k) { this.pause(); this.k = k; this.F.gens.forEach(g => g.t0 = null); this.F.n = -1; const f = () => this.F.menu(k, k === "loge" ? 0 : 6, 6, 1 / 60); f(); if (k === "loge") { this.F.gens.forEach(g => g.a.tis.neuf = true); this.F.menu(k, 6, 6, 1 / 60); } this.ms = 12; }
  async chauffe() { for (const t of [.1, 3, 4.2, 5.8, 7.4, 8.9, 9.7, 10.4, 11.6, 12.6, 13.8, 15, 15.9, 16.4]) { this.F.film(t, 1 / 60); await new Promise(r => setTimeout(r, 8)); } this.fixe("titre"); this.k = null; }
  boucle(n) {
    this.raf = requestAnimationFrame(this.boucle); if (this.k !== "film" && this.der && n - this.der < 11) return; const brut = this.der ? (n - this.der) / 1000 : 1 / 60; this.der = n; const dt = Math.min(brut, .1), M = this.M, F = this.F;
    if (this.k === "film") {
      const s = this.son; this.t = s.s && s.c.state === "running" && this.t < VIDE ? Math.max(this.t, s.c.currentTime - s.t0 - DEP) : this.t + dt; while (this.ir < REPERES.length && this.t >= REPERES[this.ir][0]) { const e = REPERES[this.ir++][1]; this.son.fx(e); this.quand(e); }
      if (this.t < IMPACT) return F.film(this.t, dt); this.k = "titre"; this.t = 0; this.F.n = -1; this.av = null; if (s.b) { s.joue(REP); s.niveau(.62, 20000, .01); }
    }
    if (F.zone && this.k !== "titre") { const z = F.zone(); if (z.y + z.h < -20 || z.h < 4) { this.der = 0; return; } }
    this.t += dt; this.tv += dt; this.told = this.t; if (this.av && this.tv > .46) this.av = null; F.menu(this.k, this.av && this.tv < .23 ? this.tav + this.tv : this.t, this.T, dt, this.av, this.tv);
    this.ms += (Math.min(brut, .1) * 1000 - this.ms) * .05; if (this.ms > 26 && (M.dmax || 2) > 1 && this.t > 2) { M.dmax = Math.max(1, (M.dmax || Math.min(2, devicePixelRatio)) - .5); this.ms = 14; M.taille(); }
  }
}
const DUREE = IMPACT;
export const ouvre = async (cv, D, look) => { await charge(D.base + "monde.bin"); return new Regie(cv, D, look); };
export { DUREE };
