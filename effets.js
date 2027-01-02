window.EFFETS = ({ S, SC, scene, vite, calme, dodo, bouge }) => {
  const PAL = [["#ffffff", "#e8e2d0", "#7d7869"], ["#fff3d6", "#ff8a1f", "#8a2a00"], ["#ffffff", "#a9d4ff", "#3a78bd"], ["#f7d6ff", "#a63ddb", "#46146e"], ["#ffe9b8", "#c98a45", "#57310f"], ["#f2ead0", "#a89a68", "#484023"], ["#f6ffb0", "#a9c21c", "#4a5a05"], ["#dcc6ff", "#6b3fa0", "#210f3b"], ["#ffffff", "#9cc7d6", "#345a6a"], ["#fff6b0", "#ff8a1f", "#c41c0c"], ["#ffffff", "#3fa0ff", "#0d47a0"], ["#f0ffc0", "#53c234", "#125c18"], ["#ffffff", "#ffd91f", "#c27700"], ["#ffe3f0", "#ff4f95", "#84125b"], ["#ffffff", "#7fe0ff", "#1f7dae"], ["#e6e0ff", "#6b5cff", "#241896"], ["#d8c2d2", "#4b3a4a", "#0f0a0f"], ["#ffffff", "#ff9be6", "#ba3a9e"], ["#ffffff", "#ffcb05", "#2f8f8a"]];
  const VIF = ["#ffffff", "#ffcb05", "#0d0d11"], GRIS = ["#ffffff", "#c9c4ba", "#78736a"], VERT = ["#f2ffe0", "#4fd06a", "#0f6b35"];
  const FORME = ["anneau", "etoile", "lame", "rond", "carre", "roc", "rond", "rond", "carre", "flamme", "goutte", "feuille", "eclat", "anneau", "losange", "rond", "lame", "etoile", "losange"];
  const al = (a, b) => a + Math.random() * (b - a), rap = () => 1 / (S.pvx || 1), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const VS = `#version 300 es
uniform vec2 R,P,D;uniform float r;out vec2 p;void main(){p=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;vec2 q=p*D*.5;float c=cos(r),s=sin(r);q=P+vec2(q.x*c-q.y*s,q.x*s+q.y*c);gl_Position=vec4(q/R*vec2(2,-2)+vec2(-1,1),0,1);}`;
  const FS = `#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform int K;uniform float u,t,s,q,z;uniform vec3 a,b,c;
float h(vec2 v){vec3 k=fract(vec3(v.xyx)*.1031);k+=dot(k,k.yzx+33.33);return fract((k.x+k.y)*k.z);}
float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float f(vec2 v){float r=0.,w=.53;for(int i=0;i<4;i++){r+=w*n(v);v=mat2(1.6,1.2,-1.2,1.6)*v+3.1;w*=.5;}return r;}
float l(float x,float k){float i=floor(x);return mix(h(vec2(i,k)),h(vec2(i+1.,k)),fract(x));}
float S(float x,float y,float v){return smoothstep(x,y,v);}
vec2 R(vec2 v,float x){float C=cos(x),Z=sin(x);return vec2(v.x*C-v.y*Z,v.x*Z+v.y*C);}
vec4 T(float v){float w=clamp(fwidth(v),.004,.2);float e=S(-w,w,v),m=S(-w,w,v-.2),k=S(-w,w,v-.52);return vec4(mix(mix(c,b,m),a,k)*e,e);}
void main(){float X=p.x*.5+.5,Y=.5-.5*p.y,r=length(p),A=atan(p.y,p.x)/6.2831853+.5,v=-1.,H=u*1.9,Q=(u-.48)*2.2,k;o=vec4(0);
if(K==1){float w=mix(.14,.86,pow(X,.8));k=f(vec2(X*q*1.7-t*5.,p.y*1.9+s));v=1.05*(1.-abs(p.y+(k-.5)*.7*X)/w)+(k-.5)*1.5*(.3+X);v-=S(H-.3,H,X)*1.7+S(Q,Q-.3,X)*1.7;o=T(v*.8);}
else if(K==2){float w=mix(.3,.62,X)*(1.+.1*sin(X*q*7.-t*34.));k=f(vec2(X*q*1.1-t*9.,p.y*5.+s));v=.9*(1.-abs(p.y)/w)+(k-.5)*.95;v-=S(H-.12,H,X)*1.7+S(Q,Q-.2,X)*1.7;o=T(v);}
else if(K==3){float e=S(0.,.1,u)*(1.-S(.74,1.,u)),w=e*(.6+.09*sin(X*q*9.-t*46.)+.16*(n(vec2(X*q*5.-t*30.,s))-.5));v=1.-abs(p.y)/max(w,.001);v-=S(H*3.-.08,H*3.,X)*2.+S(.05,.0,X)*.9;if(e>.01)o=T(v*1.05);}
else if(K==4){k=f(R(p,r*3.4-t*6.)*2.6+s);v=(.74+.12*(k-.5)-r)*1.5+(k-.5)*.55;o=T(v);}
else if(K==5){float g=floor(t*20.)*3.7+s,y=(l(X*q*1.3,g)-.5)*1.1+(l(X*q*3.4,g+9.)-.5)*.62+(l(X*q*8.,g+5.)-.5)*.2;y*=S(0.,.1,X)*S(1.,.9,X);float w=.2*(1.-u*u)*z,x0=.25+.35*h(vec2(g,2.)),y2=y+(X-x0)*(h(vec2(g,5.))-.5)*3.6;v=1.-abs(p.y-y)/w;if(X>x0&&X<x0+.34)v=max(v,.75-abs(p.y-y2)/w-(X-x0)*1.6);o=T(v);}
else if(K==6){k=f(p*3.+s);float G=.2+.7*(1.-pow(1.-u,3.)),w=(1.-u)*(1.-u)*.2+.012;v=1.-abs(r-G)/w+(k-.5)*1.5*u;o=T(v*.9);}
else if(K==7){float G=.94*(1.-pow(1.-min(u*1.8,1.),3.));k=f(p*2.1+s+vec2(0,t*.9));v=1.05*(1.-r/max(G,.01))+(k-.5)*1.15;v-=S(.3,1.,u)*(1.5*f(p*3.4-s)+.5+.5*(1.-r));o=T(v);}
else if(K==8){float y=p.y+.62*p.x*p.x-.3,w=.3*pow(max(1.-abs(p.x),0.),.75)*(1.-.5*u),g=-1.+u*4.2,m=-1.5+(u-.36)*4.2;v=(y>0.?1.-y/w:1.+y/(w*.35))-S(g-.12,g,p.x)*2.-S(m+.3,m,p.x)*2.;o=T(v*1.1);}
else if(K==9){float g=A*13.,i=floor(g),d=fract(g)-.5,L=(.4+.55*h(vec2(i,s)))*(1.-pow(1.-min(u*2.6,1.),3.));v=.44*(1.-r/max(L,.01))-abs(d);float w=max(fwidth(r)*2.,.01),e=S(0.,w*2.,v)*(1.-S(.72,1.,u));o=vec4(mix(c,d>0.?a:b,S(.05,.07,v))*e,e);}
else if(K==10){k=f(p*vec2(1.5,2.5)+s);v=(1.-r)*1.1+(k-.5)*1.2-S(.2,1.,u)*1.5*k-u*.5;o=T(v)*.9;}
else if(K==11){float e=S(0.,.16,u)*(1.-S(.78,1.,u)),w=mix(.2,.86,Y)*e,x=(p.x-.12*sin(Y*5.+t*8.))/max(w,.01);k=sin(asin(clamp(x,-1.,1.))*2.2+Y*17.-t*20.)*.5+.5;v=(1.-abs(x))*.75+(k-.5)*.75+(n(vec2(x*3.,Y*9.-t*6.))-.5)*.4-S(.9,1.,Y)*.6;o=T(v)*.94;}
else if(K==12){float x=-1.5+u*3.3,d=p.x-x-.5*Y*Y,g=.8*exp(-d*d*(d>0.?26.:2.2))+.2*S(.25,-.3,d);g+=.05*sin(p.x*q*9.-t*9.)+.07*(n(vec2(p.x*q*4.-t*4.,s))-.5);g*=S(0.,.12,u)*(1.-S(.86,1.,u));v=g-Y;float w=fwidth(v)*1.4,e=S(-w,w,v);k=f(vec2(p.x*q*2.4-t*5.,Y*5.+s));o=vec4(mix(mix(a,b,S(.05,.08,v+(k-.5)*.12)),c,S(.3,.36,v+(k-.5)*.35))*e,e);}
else if(K==13){vec2 g=p*vec2(q,1.);float d=length(g)/length(vec2(q,1.)),i=floor(A*150.),j=h(vec2(i,floor(t*16.)+s)),m=fract(A*150.)-.5;v=step(.62,j)*S(.5*(1.-S(.3+.42*j,1.,d))+.0,.0,.5-abs(m)*1.05)*0.+step(.6,j)*step(.34+.4*h(vec2(i,s)),d)*step(abs(m),.5*S(.25,1.,d));o=vec4(a,1.)*v*(1.-u)*.9;}
else if(K==14){float g=A*z,i=floor(g),d=abs(fract(g)-.5)*2.,L=.5+.5*h(vec2(i,s)),G=mix(.3,L,pow(1.-d,1.7))*(u<.3?S(-.12,.3,u):1.-S(.55,1.,u)*.9);v=(G-r)*2.6;o=T(v);}
else if(K==15){vec2 g=p*5.2,e=vec2(1,1.7320508),i=mod(g,e)-e*.5,j=mod(g-e*.5,e)-e*.5,m=dot(i,i)<dot(j,j)?i:j,y=abs(m);k=max(dot(y,e*.5),y.x);float w=(S(.4,.46,k)+.16)*S(.96,.9,r)*(1.-S(.6,1.,u)),G=S(.3,.0,abs(r-u*1.3))*.8;w=min(1.,w*(.75+G)+S(.05,.02,abs(r-.93))*(1.-S(.6,1.,u)));o=vec4(mix(b,a,G)*w,w);}
else if(K==16){vec2 g=p*4.+s,i=floor(g),j=fract(g);float x=9.,y=9.;for(int m=-1;m<2;m++)for(int e=-1;e<2;e++){vec2 w=vec2(e,m);w+=vec2(h(i+w),h(i+w+7.))-j;float d=dot(w,w);if(d<x){y=x;x=d;}else if(d<y)y=d;}k=sqrt(y)-sqrt(x);float G=1.-pow(1.-min(u*2.2,1.),3.);v=1.-k/(.26*max(0.,1.-r/max(G,.01))*(1.-S(.6,1.,u))+.0001);if(r<G)o=T(v);}
else if(K==17){float g=A*6.2831853;v=sin(r*13.-t*z+.5*sin(g*3.+t*3.))*.75+.05;v-=S(.62,1.,r)*1.6+S(.5,1.,u)*1.6+S(.16,.0,u)*1.6;o=T(v)*.86;}
else if(K==18){float g=A*26.,i=floor(g),j=fract(h(vec2(i,s))+t*2.),d=fract(g)-.5,y=1.-j;v=(1.-abs(r-y)/.17)-abs(d)*3.4;v=max(v,(u*.34-r)*3.+(f(p*6.+t*3.)-.5)*.7);v-=S(.93,1.,u)*2.;o=T(v);}
else if(K==19){float e=S(0.,.2,u)*(1.-S(.7,1.,u));k=f(R(p,2.6/(r+.22)-t*7.)*2.3+s);v=(.86*e-r)*1.25+(k-.5)*1.3;o=T(v);o.rgb*=S(.04,.22*e+.05,r);}
else if(K==20){float i=floor(p.x*11.),d=fract(p.x*11.)-.5,j=h(vec2(i,s)),y=fract(j+t*(.9+j)*1.2),L=.18+.4*j;v=min(1.-abs(d)*2.7,(L-abs(Y-y))*4.);v*=S(1.,.6,abs(p.x));v-=S(.6,1.,u)*1.4+S(.72,1.,Y)*1.2;o=T(v*.8);}
else if(K==21){float y=abs(p.y),g=.5-.5*cos(min(u*2.4,1.)*3.14159)-S(.7,1.,u),x=.5+.5*cos(p.x*28.);v=(.92-abs(p.x)*.35)-(1.-g)*.95-pow(1.-abs(2.*fract(p.x*4.)-1.),.8)*.5*g;v=y-(1.-v);v*=S(1.,.94,abs(p.x));o=T(v*1.6+.02)*step(y,.96);}
}`;
  const cv = document.createElement("canvas"), U = {};
  cv.className = "fx";
  let g = null, lots = [], tic = 0;
  const init = () => {
    if (g !== null) return g;
    g = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false }) || 0;
    if (!g) return g;
    const pr = g.createProgram();
    [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]].forEach(([y, s]) => { const x = g.createShader(y); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) window.CBERR = (window.CBERR || []).concat("fx " + g.getShaderInfoLog(x)); g.attachShader(pr, x); });
    g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return g = 0;
    g.useProgram(pr); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    ["R", "P", "D", "r", "K", "u", "t", "s", "q", "z", "a", "b", "c"].forEach(k => U[k] = g.getUniformLocation(pr, k));
    cv.addEventListener("webglcontextlost", e => { e.preventDefault(); g = 0; lots = []; });
    cv.addEventListener("webglcontextrestored", () => { g = null; });
    return g;
  };
  const peint = () => {
    const now = performance.now(), W = cv.clientWidth, H = cv.clientHeight, d = Math.min(1.5, devicePixelRatio || 1);
    lots = lots.filter(l => now < l.t0 + l.d);
    tic = lots.length && g ? requestAnimationFrame(peint) : 0;
    if (!g || !W) return;
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    g.viewport(0, 0, cv.width, cv.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.uniform2f(U.R, W, H);
    lots.forEach(l => {
      if (now < l.t0) return;
      const u = (now - l.t0) / l.d, m = l.v ? l.v(u) : [l.x, l.y, 1];
      g.uniform1i(U.K, l.k); g.uniform2f(U.P, m[0], m[1]); g.uniform2f(U.D, l.w * m[2], l.h * m[2]); g.uniform1f(U.r, l.r); g.uniform1f(U.u, u); g.uniform1f(U.t, (now - l.t0) / 1000 / rap()); g.uniform1f(U.s, l.s); g.uniform1f(U.q, l.w / l.h); g.uniform1f(U.z, l.z);
      ["a", "b", "c"].forEach((k, i) => g.uniform3fv(U[k], l.p[i]));
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    });
  };
  const fx = (k, x, y, w, h, d, pal, o = {}) => {
    if (vite() || calme.matches || !init()) return;
    const s = scene();
    if (s && cv.parentNode !== s) s.insertBefore(cv, s.querySelector("canvas.gr2"));
    lots.push({ k, x, y, w, h, r: o.r || 0, z: o.z || 1, v: o.v, s: Math.floor(al(1, 90)), p: pal.map(rgb), d: d * rap(), t0: performance.now() + (o.dl || 0) * rap() });
    if (!tic) tic = requestAnimationFrame(peint);
  };
  const entre = (k, A, B, h, d, pal, o = {}) => { const x = B.x - A.x, y = B.y - A.y, L = Math.hypot(x, y) * (o.l || 1); fx(k, A.x + x / 2 * (o.l || 1), A.y + y / 2 * (o.l || 1), L, h, d, pal, { ...o, r: Math.atan2(y, x) }); };

  const parts = [];
  let raf = 0;
  const dessine = () => {
    const s = scene(), c = s && s.querySelector("canvas.gr2"), t = performance.now();
    for (let i = parts.length - 1; i >= 0; i--) if (t > parts[i].t + parts[i].d) parts.splice(i, 1);
    raf = parts.length && c ? requestAnimationFrame(dessine) : 0;
    if (!c) return;
    const r = Math.min(2, devicePixelRatio || 1), w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r), k = c.getContext("2d");
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    k.setTransform(r, 0, 0, r, 0, 0);
    k.clearRect(0, 0, w, h);
    parts.forEach(p => {
      if (t < p.t) return;
      const u = (t - p.t) / p.d, s = (t - p.t) / 1000 / rap(), x = p.v ? p.v(u)[0] : p.x + p.vx * s, y = p.v ? p.v(u)[1] : p.y + p.vy * s + p.g * s * s / 2, z = Math.max(.1, p.s + (p.s2 - p.s) * u);
      k.save();
      k.globalAlpha = u > .7 ? (1 - u) / .3 : 1;
      k.fillStyle = k.strokeStyle = p.c;
      k.translate(x, y);
      k.rotate(p.r + p.vr * s);
      k.beginPath();
      if (p.f === "anneau") { k.lineWidth = Math.max(1.5, 7 * (1 - u)); k.ellipse(0, 0, z, z * (p.pl || 1), 0, 0, 7); k.stroke(); }
      else if (p.f === "rond") { k.arc(0, 0, z, 0, 7); k.fill(); }
      else if (p.f === "bulle") { k.lineWidth = 2; k.arc(0, 0, z, 0, 7); k.stroke(); k.beginPath(); k.arc(-z * .35, -z * .35, z * .22, 0, 7); k.fill(); }
      else if (p.f === "note") { k.lineWidth = z * .3; k.ellipse(0, z, z * .75, z * .55, -.4, 0, 7); k.fill(); k.beginPath(); k.moveTo(z * .65, z); k.lineTo(z * .65, -z * 1.6); k.lineTo(z * 1.6, -z); k.stroke(); }
      else if (p.f === "carre") k.fillRect(-z, -z, z * 2, z * 2);
      else if (p.f === "croix") { k.fillRect(-z, -z / 3, z * 2, z / 1.5); k.fillRect(-z / 3, -z, z / 1.5, z * 2); }
      else if (p.f === "fleche") { k.moveTo(0, -z); k.lineTo(z, 0); k.lineTo(z / 2.4, 0); k.lineTo(z / 2.4, z); k.lineTo(-z / 2.4, z); k.lineTo(-z / 2.4, 0); k.lineTo(-z, 0); k.fill(); }
      else if (p.f === "pic") { k.beginPath(); k.rect(-z, -z * 3, z * 2, z * 3 - (p.v(u)[1] - p.v(.5)[1])); k.clip(); k.beginPath(); k.moveTo(-z * .2, 0); k.lineTo(-z * .13, -z * .55); k.lineTo(z * .03, -z); k.lineTo(z * .16, -z * .5); k.lineTo(z * .22, 0); k.fill(); k.fillStyle = p.c2; k.beginPath(); k.moveTo(z * .03, -z); k.lineTo(z * .16, -z * .5); k.lineTo(z * .22, 0); k.lineTo(z * .04, 0); k.fill(); }
      else if (p.f === "ball") { const A = [["#d3202c", Math.PI, 0], ["#ffffff", 0, Math.PI]]; A.forEach(q => { k.fillStyle = q[0]; k.beginPath(); k.arc(0, 0, z, q[1], q[2]); k.fill(); }); k.strokeStyle = "#0d0d11"; k.lineWidth = z * .22; k.beginPath(); k.arc(0, 0, z, 0, 7); k.moveTo(-z, 0); k.lineTo(z, 0); k.stroke(); k.fillStyle = "#fff"; k.beginPath(); k.arc(0, 0, z * .32, 0, 7); k.fill(); k.stroke(); }
      else if (p.f === "crocs") { const o = p.d2 * (1 - Math.min(1, u * 2.6)) * z; k.strokeStyle = "#0d0d11"; k.lineWidth = z * .07; [-1, 1].forEach(q => { k.beginPath(); k.moveTo(-z * 1.2, q * (z * .95 + o)); for (let i = 0; i <= 6; i++) k.lineTo((-1.2 + .4 * i) * z, q * ((i % 2 ? .04 : .62) * z + o)); k.lineTo(z * 1.2, q * (z * .95 + o)); k.closePath(); k.fill(); k.stroke(); }); }
      else {
        const m = { losange: 4, eclat: 4, etoile: 10, roc: 7, flamme: 5, goutte: 5, feuille: 2, lame: 2, petale: 2 }[p.f];
        if (m === 2) { k.moveTo(-z * 1.6, 0); k.quadraticCurveTo(0, -z * 1.3, z * 1.6, 0); k.quadraticCurveTo(0, p.f === "lame" ? -z * .3 : z * 1.3, -z * 1.6, 0); }
        else if (m === 5) { k.moveTo(0, -z * 1.7); k.quadraticCurveTo(z * 1.3, z * .2, 0, z); k.quadraticCurveTo(-z * 1.3, z * .2, 0, -z * 1.7); }
        else for (let i = 0; i < m; i++) { const a = i / m * 6.283, q = p.f === "etoile" && i % 2 ? z * .45 : p.f === "eclat" && i % 2 ? z * .28 : p.f === "roc" ? z * (.75 + (i * 37 % 10) / 28) : z; k.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
        k.closePath(); k.fill();
        if (p.f === "roc" && z > 8) { k.fillStyle = "rgba(0,0,0,.28)"; k.beginPath(); k.moveTo(-z * .7, z * .1); k.lineTo(z * .8, z * .2); k.lineTo(z * .3, z * .75); k.lineTo(-z * .4, z * .7); k.fill(); }
      }
      k.restore();
    });
  };
  const grain = o => { if (vite() || calme.matches) return; parts.push({ x: 0, y: 0, vx: 0, vy: 0, g: 0, s: 5, s2: o.s === undefined ? 5 : o.s, f: "rond", c: "#fff", r: 0, vr: 0, ...o, d: (o.d || 500) * rap(), t: performance.now() + (o.dl || 0) * rap() }); if (!raf) raf = requestAnimationFrame(dessine); };
  const gerbe = (x, y, nb, v, pal, f, o = {}) => { for (let i = 0; i < nb; i++) { const a = o.a === undefined ? al(0, 6.28) : al(o.a - o.e, o.a + o.e), w = al(v * .35, v); grain({ x, y, vx: Math.cos(a) * w, vy: Math.sin(a) * w, g: o.g || 0, d: al(260, 560) * (o.l || 1), s: al(3, 8) * (o.s || 1), s2: 1, f, c: pal[i % 3], r: a + 1.57, vr: ["goutte", "flamme"].includes(f) ? 0 : al(-9, 9), dl: (o.dl || 0) + (o.et ? i * o.et : 0) }); } };

  let ctx = null, bus;
  const NOMS = SONS[0].split("|").map(n => "audio/battle_anims/" + encodeURIComponent((n[0] === "~" ? "PRSFX- " + n.slice(1) : n) + (/\.\w+$/.test(n) ? "" : ".wav")));
  const PAR = new Map(SONS[1].split("\n").map(l => { const [k, v] = l.split(" "); return [k, v.split(",").map(x => { const [n, t, v, p] = x.split("."); return [NOMS[parseInt(n, 36)], (+t || 0) * 50, (+v || 100) / 100, (+p || 100) / 100]; })]; }));
  const SE = { coup: "se/hit", fort: "se/hit_strong", faible: "se/hit_weak", ko: "se/faint", monte: "se/stat_up", baisse: "se/stat_down", ball: "se/pb_rel", rappel: "se/pb_rel", jette: "se/pb_throw", clic: "ui/select", retour: "ui/menu_open", alerte: "se/low_hp", crante: "se/pb_tray_ball", arret: "se/pb_lock", fissure: "se/shing", brille: "se/shine", charge: "se/charge", rayon: "se/beam" };
  const COMPO = { soin: "commonhealthup", bouclier: "commonprotect", brn: "commonburn", psn: "commonpoison", tox: "commontoxic", par: "commonparalysis", slp: "commonsleep", frz: "commonfrozen", confusion: "commonconfusion", attract: "commonattract", leechseed: "commonleechseed", saltcure: "commonsaltcure", curse: "commoncurse", mange: "commonuseitem", raindance: "commonrain", primordialsea: "commonheavyrain", sunnyday: "commonsunny", desolateland: "commonharshsun", sandstorm: "commonsandstorm", hail: "commonhail", snow: "commonsnow", snowscape: "commonsnow", deltastream: "commonstrongwinds", electricterrain: "commonelectricterrain", grassyterrain: "commongrassyterrain", mistyterrain: "commonmistyterrain", psychicterrain: "commonpsychicterrain" };
  PAR.set("mega", [["audio/battle_anims/PRSFX-%20Mega%20Evolution1.wav", 0, 1, 1], ["audio/battle_anims/PRSFX-%20Mega%20Evolution2.wav", 800, 1, 1]]);
  PAR.set("tera", [["audio/se/charge.wav", 0, .8, 1], ["audio/se/sparkle.wav", 420, 1, 1], ["audio/se/shine.wav", 640, 1, 1]]);
  const PARTYPE = ["tackle", "karatechop", "gust", "acid", "mudslap", "rockthrow", "bugbite", "shadowball", "metalclaw", "ember", "watergun", "vinewhip", "thundershock", "confusion", "iceshard", "dragonbreath", "bite", "fairywind", "terablast"];
  const pret = () => {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const co = ctx.createDynamicsCompressor();
      co.threshold.value = -14; co.ratio.value = 4; co.attack.value = .003; co.release.value = .16;
      bus = ctx.createGain(); bus.connect(co).connect(ctx.destination);
    }
    bus.gain.value = (S.vb / 100) ** 1.5 * 1.3 * FORT("vbr");
  };
  const juste = b => {
    const d = b.getChannelData(0), w = Math.max(1, Math.floor(b.sampleRate * .05));
    let m = 0;
    for (let i = 0; i < d.length; i += w) { let s = 0, n = 0; for (let k = i; k < i + w && k < d.length; k += 4) { s += d[k] * d[k]; n++; } m = Math.max(m, s / n); }
    return Math.min(2.2, Math.max(.45, .17 / Math.sqrt(m || 1)));
  };
  const BANQUE = new Map();
  const son = u => {
    if (BANQUE.has(u)) return BANQUE.get(u);
    const z = SC.deux(u, x => fetch(x).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then(b => ctx.decodeAudioData(b)).then(b => { b.juste = juste(b); return b; });
    BANQUE.set(u, z); z.catch(() => BANQUE.delete(u));
    if (BANQUE.size > 140) BANQUE.delete(BANQUE.keys().next().value);
    return z;
  };
  const joueSon = (u, dl, v, p) => { const t = ctx.currentTime + dl / 1000; son(u).then(b => { if (vite() || ctx.currentTime > t + .4) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = p; g.gain.value = v * b.juste; s.connect(g).connect(bus); s.start(Math.max(ctx.currentTime, t)); }, () => {}); };
  const sonsDe = k => SE[k] ? [["audio/" + SE[k] + ".wav", 0, 1, 1]] : PAR.get(COMPO[k] || k);
  const bruit = (k, o = {}) => {
    if (S.pmu || !S.vb || vite()) return;
    const l = sonsDe(k);
    if (!l) return;
    try { pret(); if (ctx.state === "suspended") ctx.resume(); const f = l[l.length - 1][1], c = o.max && f > o.max ? o.max / f : 1; l.forEach(([u, t, v, p]) => joueSon(u, ((o.dl || 0) + t * c) * rap(), v * (o.v || 1), p)); } catch (e) {}
  };
  const prepare = l => { if (S.pmu || !S.vb) return; try { pret(); l.forEach(k => (sonsDe(k) || []).forEach(x => son(x[0]).catch(() => {}))); } catch (e) {} };

  const cadre = (x, y, z, ms, tient) => { const s = scene(); if (!s || vite() || calme.matches) return; s.style.transformOrigin = x + "px " + y + "px"; const a = "scale(" + z + ")"; s.animate([{ transform: getComputedStyle(s).transform === "none" ? "scale(1)" : getComputedStyle(s).transform }, { transform: a, offset: .22, easing: "ease-in-out" }, { transform: a, offset: tient || .7 }, { transform: "scale(1)" }], { duration: ms * rap(), easing: "cubic-bezier(.2,.8,.2,1)" }); };
  const secoue = f => { const s = scene(); if (s) bouge(s.parentNode, [0, 1, -1, .75, -.6, .4, -.2, 0].map((x, i) => ({ transform: `translate(${x * f}px,${(i % 2 ? .6 : -.5) * x * f}px)` })), 360); };
  const voile = (c, ms) => { const s = scene(), d = s && s.querySelector(".vo"); if (d && !vite() && !calme.matches) { d.style.background = c; d.animate([{ opacity: 0 }, { opacity: 1, offset: .18 }, { opacity: 1, offset: .75 }, { opacity: 0 }], { duration: ms * rap() }); } };
  const image = ms => { const s = scene(); if (s && !vite() && !calme.matches) { s.classList.add("choc"); setTimeout(() => s.classList.remove("choc"), ms * rap()); } };

  const choc = (B, t, f, e, crit) => {
    const p = PAL[t] || PAL[0], z = 1 + f * .9 + (e > 0 ? .35 : 0);
    if (e < 0) { fx(14, B.x, B.y, 110, 110, 220, GRIS, { z: 7 }); gerbe(B.x, B.y, 6, 130, GRIS, "carre", { s: .7 }); secoue(2); return; }
    fx(14, B.x, B.y, 190 * z, 190 * z, 260, [p[0], p[1], "#0d0d11"], { z: 9 });
    fx(6, B.x, B.y, 260 * z, 260 * z, 420, p);
    gerbe(B.x, B.y, Math.round(10 + 14 * f), 260 + 260 * f, p, FORME[t] === "anneau" ? "etoile" : FORME[t]);
    secoue(4 + 12 * f + (e > 0 ? 5 : 0));
    const w = 150 * z;
    if (t === 4 || t === 5 || f > .75) fx(10, B.x, B.b - 4, 230 * z, 58 * z, 560, GRIS, { dl: 60 });
    if (t === 9 || t === 18) fx(7, B.x, B.y, w, w, 520, p, { dl: 40 });
    else if (t === 12) for (let i = 0; i < 5; i++) fx(5, B.x + al(-50, 50), B.y + al(-50, 50), w, 56, 170, p, { r: al(0, 6), dl: i * 50, z: .8 });
    else if (t === 14) fx(9, B.x, B.y, w * 1.2, w * 1.2, 460, p, { dl: 30 });
    else if (t === 10) { gerbe(B.x, B.b, 22, 460, p, "goutte", { a: -1.57, e: 1, g: 900 }); fx(6, B.x, B.b - 4, w * 2, w * .55, 460, p); }
    else if (t === 7 || t === 16) fx(19, B.x, B.y, w * 1.3, w * 1.3, 460, p, { dl: 30 });
    else if (t === 13 || t === 17) fx(17, B.x, B.y, w * 1.4, w * 1.4, 480, p, { z: 20, dl: 30 });
    else if (t === 4 || t === 5) gerbe(B.x, B.b, 12, 380, p, "roc", { a: -1.57, e: 1.1, g: 900, s: 1.4 });
    if (e > 0 || crit || f > .5) fx(13, B.W / 2, B.H / 2, B.W, B.H, 280, ["#ffffff", "#ffffff", "#ffffff"]);
    if ((e > 0 || crit) && f > .3) image(70);
  };

  const elan = (A, B, part, ms) => { if (!A.i || vite() || calme.matches) return { retour() {} }; const x = (B.x - A.x) * part, y = (B.y - A.y) * part, r = rap(), a = A.i.animate([{ transform: "translate(0,0)" }, { transform: `translate(${-x * .1}px,${-y * .1}px) scale(1.06,.92)`, offset: .42, easing: "cubic-bezier(.6,0,1,.6)" }, { transform: `translate(${x}px,${y}px) scale(.95,1.05)` }], { duration: ms * r, fill: "forwards" }); return { retour() { const b = A.i.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: `translate(${x * .4}px,${y * .4 - 26}px)`, offset: .5 }, { transform: "translate(0,0)" }], { duration: 300 * r, easing: "ease-out" }); a.cancel(); return b; } }; };
  const pousse = A => bouge(A.i, [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.9)", offset: .4 }, { transform: "scale(.94,1.1)", offset: .6 }, { transform: "scale(1,1)" }], 380);
  const tete = (A, B) => ({ ...A, x: A.x + Math.sign(B.x - A.x) * A.h * .18, y: A.y - A.h * .1 });
  const sur = (A, x, y) => ({ ...A, x, y });

  const J = {
    async poing(A, F, p, t, M) { const B = F[0], n = M.multihit ? 1 : /closecombat|outrage|thrash|superpower/.test(M.id) ? 5 : 1, e = elan(A, B, .72, 230); await dodo(215); for (let i = 0; i < n; i++) { const x = B.x + (n > 1 ? al(-34, 34) : 0), y = B.y + (n > 1 ? al(-34, 34) : 0); fx(14, x, y, n > 1 ? 190 : 230, n > 1 ? 190 : 230, 210, [p[0], p[1], "#0d0d11"], { z: 8 }); fx(6, x, y, 170, 170, 260, p); if (n > 1) { secoue(5); await dodo(75); } } setTimeout(() => e.retour(), 230 * rap()); },
    async pied(A, F, p, t, M) { return J.charge(A, F, p, t, M); },
    async charge(A, F, p, t, M) { const B = F[0], e = elan(A, B, .74, 230); for (let i = 0; i < 7; i++) grain({ x: A.x + (B.x - A.x) * i * .1, y: A.b - 4 + (B.b - A.b) * i * .1, vy: -40, dl: 80 + i * 18, d: 380, s: 9, s2: 2, c: "#e9e4d8" }); await dodo(215); if (t) { if (t === 9) fx(7, B.x, B.y, 230, 230, 480, p); else if (t === 12) F.forEach(b => fx(5, b.x, b.y - b.h * .9, b.h * 2.4, 110, 260, p, { r: 1.57 })); else if (t === 14) fx(9, B.x, B.y, 230, 230, 480, p); else if (t === 10) gerbe(B.x, B.y, 20, 330, p, "goutte", { g: 600 }); else fx(6, B.x, B.y, 200, 200, 300, p); } setTimeout(() => e.retour(), 200 * rap()); },
    async vite(A, F, p, t) { const B = F[0]; A.i && bouge(A.i, [{ opacity: 1 }, { opacity: 0, offset: .1 }, { opacity: 0, offset: .7 }, { opacity: 1 }], 420); entre(3, A, B, 54, 230, ["#ffffff", p[0], p[1]], { z: 1 }); for (let i = 0; i < 8; i++) grain({ x: A.x + (B.x - A.x) * i / 8, y: A.y + (B.y - A.y) * i / 8, vy: al(-60, 60), dl: i * 10, d: 260, s: 6, s2: 1, f: "losange", c: p[i % 3] }); await dodo(150); },
    async tranche(A, F, p, t, M) { const B = F[0], e = elan(A, B, .66, 210), n = /doublehit|dualwingbeat|crosschop|crosspoison|nightslash|xscissor/.test(M.id) ? 2 : 1; await dodo(190); fx(8, B.x, B.y, 270, 190, 300, [p[0], p[1], p[2]], { r: -.7 }); fx(8, B.x, B.y, 250, 170, 300, ["#ffffff", p[0], p[1]], { r: n > 1 ? 2.4 : -.55, dl: 60 }); setTimeout(() => e.retour(), 220 * rap()); await dodo(70); },
    async croc(A, F, p, t) { const B = F[0], e = elan(A, B, .7, 220); await dodo(190); grain({ x: B.x, y: B.y, f: "crocs", d2: 1, s: 62, d: 340, c: "#ffffff" }); await dodo(130); if (t === 9) fx(7, B.x, B.y, 200, 200, 400, p); if (t === 12) fx(5, B.x, B.y, 220, 100, 260, p); if (t === 14) fx(9, B.x, B.y, 190, 190, 400, p); setTimeout(() => e.retour(), 160 * rap()); },
    async jet(A, F, p, t) { pousse(A); F.forEach(b => { const a = tete(A, b); entre(t === 10 ? 2 : 1, a, b, t === 10 ? 92 : 150, 780, p, { l: 1.12 }); for (let i = 0; i < 16; i++) { const d = al(.3, .45); grain({ x: a.x, y: a.y, vx: (b.x - a.x + al(-40, 40)) / d, vy: (b.y - a.y + al(-40, 40)) / d, dl: i * 26, d: d * 1000, s: al(2, 5), s2: al(3, 8), f: FORME[t], c: p[i % 3], r: Math.atan2(b.y - a.y, b.x - a.x) + 1.57 }); } }); await dodo(430); },
    async nuee(A, F, p, t, M) { pousse(A); const f = FORME[t] === "anneau" ? "etoile" : FORME[t]; F.forEach(b => { for (let i = 0; i < 26; i++) { const d = al(.3, .46), s = al(-60, 60); grain({ x: A.x, y: A.y, dl: i * 14, d: d * 1000, s: al(5, 9), s2: al(7, 13), f, c: p[i % 3], vr: al(-12, 12), v: u => [A.x + (b.x - A.x) * u + Math.sin(u * 3.14) * s, A.y + (b.y - A.y) * u - Math.sin(u * 3.14) * (30 + Math.abs(s) * .6)] }); } }); await dodo(420); },
    async rayon(A, F, p, t, M) { const gros = M.basePower >= 100; if (gros) { voile("rgba(6,6,16,.62)", 1150); fx(18, A.x, A.y - A.h * .1, 170, 170, 400, p); cadre(A.x, A.y, 1.1, 1100, .3); await dodo(360); } pousse(A); F.forEach(b => { const a = tete(A, b); entre(3, a, b, gros ? 170 : 84, 620, p, { l: 1.1 }); fx(6, a.x, a.y, 150, 150, 260, p); for (let i = 0; i < 12; i++) gerbe(b.x, b.y, 2, 280, p, t === 14 ? "losange" : "eclat", { dl: 90 + i * 34 }); }); secoue(gros ? 7 : 3); await dodo(330); },
    async orbe(A, F, p, t, M) { const a0 = { ...A, y: A.y - A.h * .15 }, lune = M.id === "moonblast"; if (M.basePower >= 100 || lune) voile("rgba(8,6,20,.5)", 1050); fx(18, a0.x, a0.y, 120, 120, 260, p); await dodo(230); pousse(A); F.forEach(b => { const a = tete(A, b), z = M.basePower >= 100 ? 150 : 112; fx(4, a.x, a.y, z, z, 400, p, { v: u => [a.x + (b.x - a.x) * u * u, a.y + (b.y - a.y) * u * u - Math.sin(u * 3.14) * 46, .6 + .5 * u] }); for (let i = 0; i < 12; i++) grain({ x: a.x + (b.x - a.x) * (i / 12) ** 2, y: a.y + (b.y - a.y) * (i / 12) ** 2 - Math.sin(i / 12 * 3.14) * 46, dl: i * 32, d: 320, s: al(6, 12), s2: 1, c: p[i % 3], vy: al(-20, 40) }); }); await dodo(385); F.forEach(b => fx(t === 7 || t === 16 ? 19 : 7, b.x, b.y, 240, 240, 520, p)); },
    async foudre(A, F, p, t, M) { const g = M.basePower >= 90; if (g) voile("rgba(4,6,22,.6)", 900); pousse(A); await dodo(110); F.forEach(b => { for (let i = 0; i < (g ? 4 : 2); i++) { const x = b.x + al(-46, 46), h = b.b + 30; fx(5, (x + b.x) / 2, h / 2 - 10, h, 190, 230, p, { r: Math.atan2(h, b.x - x), dl: i * 85, z: g ? 1.1 : .75 }); } fx(6, b.x, b.b, 300, 90, 420, p, { dl: 110 }); for (let i = 0; i < 5; i++) fx(5, b.x + al(-50, 50), b.y + al(-50, 50), 110, 50, 170, p, { r: al(0, 6), dl: 140 + i * 50, z: .8 }); }); secoue(g ? 9 : 4); if (g) image(50); await dodo(g ? 330 : 240); },
    async arc(A, F, p, t) { pousse(A); F.forEach(b => { const a = tete(A, b); entre(5, a, b, 150, 380, p, { z: 1.1 }); entre(5, a, b, 100, 320, p, { z: .6, dl: 50 }); }); await dodo(260); },
    async seisme(A, F, p, t) { const y = A.i && bouge(A.i, [{ transform: "translateY(0)" }, { transform: "translateY(-46px)", offset: .45 }, { transform: "translateY(0) scale(1.1,.86)", offset: .8 }, { transform: "none" }], 420); await dodo(300); secoue(17); setTimeout(() => secoue(11), 260 * rap()); fx(6, A.x, A.b, 700, 170, 620, p); F.forEach(b => { fx(16, b.x, b.b - 4, 460, 150, 1000, ["#ffe2a0", p[1], "#24130a"]); for (let i = 0; i < 20; i++) grain({ x: b.x + al(-90, 90), y: b.b + al(-8, 8), vx: al(-50, 50), vy: al(-460, -170), g: 1050, dl: al(0, 260), d: al(520, 860), s: al(5, 13), s2: 4, f: "roc", c: p[i % 3], vr: al(-7, 7) }); fx(10, b.x, b.b - 16, 380, 130, 900, ["#f1dfc0", "#b98f5c", "#6b4a28"], { dl: 90 }); }); await dodo(420); },
    async pilier(A, F, p, t) { pousse(A); await dodo(90); const roc = t === 5; F.forEach(b => { fx(16, b.x, b.b - 2, 260, 90, 800, [p[0], p[1], p[2]]); if (roc || t === 14) for (let i = 0; i < 7; i++) { const x = b.x + (i - 3) * 24, h = al(60, 120) * (1 - Math.abs(i - 3) * .16); grain({ x, y: b.b, f: "pic", s: h, s2: h, d: 640, dl: Math.abs(i - 3) * 26, c: p[i % 2 ? 1 : 0], c2: p[2], r: (i - 3) * .13, v: u => [x, b.b + 8 + h * (1 - Math.sin(Math.min(1, u * 4) * 1.57) * (u > .8 ? (1 - u) / .2 : 1))] }); } else fx(t === 10 ? 2 : 1, b.x, b.b - 120, 280, 170, 700, p, { r: -1.57 }); gerbe(b.x, b.b, 16, 420, p, roc ? "roc" : FORME[t], { a: -1.57, e: .8, g: 700 }); }); secoue(8); await dodo(260); },
    async chute(A, F, p, t, M) { pousse(A); const met = M.id === "dracometeor" || t === 15; if (met) { voile("rgba(10,4,30,.66)", 1500); await dodo(200); } F.forEach(b => { for (let i = 0; i < (met ? 6 : 7); i++) { const x = b.x + al(-70, 70), dl = i * (met ? 90 : 60); if (met) { const x0 = x + 230, y0 = -90, y1 = b.b - al(0, 40); fx(4, 0, 0, 96, 96, 330, p, { dl, v: u => [x0 + (x - x0) * u, y0 + (y1 - y0) * u, 1] }); fx(1, (x0 + x) / 2, (y0 + y1) / 2, Math.hypot(x - x0, y1 - y0), 90, 400, p, { dl, r: Math.atan2(y1 - y0, x - x0) }); fx(7, x, y1, 210, 210, 520, p, { dl: dl + 320 }); } else { grain({ x, y: -30, vy: (b.b - 10) / .36, dl, d: 380, s: al(15, 27), f: "roc", c: p[i % 3], vr: al(-6, 6) }); fx(10, x, b.b - 8, 130, 60, 460, GRIS, { dl: dl + 350 }); } } }); await dodo(met ? 560 : 430); secoue(met ? 13 : 7); if (met) await dodo(170); },
    async vague(A, F, p, t) { const B = F[0], d = B.x > A.x; cadre(B.x, B.y, 1.06, 1300, .75); fx(12, A.W / 2, A.H * .54, A.W * 1.15, A.H * .92, 1150, ["#ffffff", p[1], p[2]], { r: 0, v: d ? null : () => [A.W / 2, A.H * .54, 1] }); for (let i = 0; i < 26; i++) grain({ x: A.W * al(.05, .95), y: A.H * al(.35, .7), vx: al(60, 260), vy: al(-260, -90), g: 700, dl: 180 + i * 24, d: 620, s: al(3, 8), s2: 2, f: "goutte", c: p[i % 2], r: 1 }); await dodo(620); secoue(9); },
    async tornade(A, F, p, t) { pousse(A); F.forEach(b => { fx(11, b.x, b.b - b.h * .85, 230, b.h * 2 + 40, 980, p); const f = t === 11 ? "feuille" : t === 14 ? "losange" : t === 9 ? "flamme" : "lame"; for (let i = 0; i < 26; i++) { const o = al(0, 6.28), h = al(0, b.h * 1.7); grain({ f, s: al(4, 8), s2: 3, dl: i * 18, d: 620, c: p[i % 3], vr: 9, v: u => [b.x + Math.cos(o + u * 11) * (24 + h * .42), b.b - h - u * 46 + Math.sin(o + u * 11) * 12] }); } }); await dodo(560); },
    async blizzard(A, F, p, t) { pousse(A); voile("rgba(190,225,250,.4)", 1000); [.2, .5, .78].forEach((y, i) => fx(2, A.W / 2, A.H * y, A.W * 1.3, A.H * .3, 820, ["#ffffff", "#d5f3ff", "#7fc4e6"], { dl: i * 90, r: .06 })); for (let i = 0; i < 60; i++) grain({ x: -20 + al(0, A.W * .3), y: al(0, A.H), vx: al(700, 1300), vy: al(-50, 120), dl: i * 9, d: 620, s: al(2, 7), f: i % 3 ? "rond" : "losange", c: p[i % 2], vr: 6 }); await dodo(380); F.forEach(b => fx(9, b.x, b.y, 270, 270, 640, p)); await dodo(60); },
    async cristaux(A, F, p) { pousse(A); F.forEach(b => { for (let i = 0; i < 9; i++) grain({ x: A.x, y: A.y, dl: i * 26, d: 260, s: 10, s2: 12, f: "losange", c: p[i % 3], r: 0, vr: 0, v: u => [A.x + (b.x - A.x) * u, A.y + (b.y - A.y) * u + (i - 4) * 12 * u] }); }); await dodo(270); F.forEach(b => fx(9, b.x, b.y, 220, 220, 520, p)); await dodo(40); },
    async psy(A, F, p, t, M) { if (M.basePower >= 90) voile("rgba(40,4,44,.5)", 1000); fx(17, A.x, A.y, 190, 190, 420, p, { z: 16 }); await dodo(200); F.forEach(b => { fx(17, b.x, b.y, 330, 330, 780, p, { z: 22 }); if (b.i) bouge(b.i, [0, 1, -1, 1, -1, 0].map(x => ({ transform: `translateY(${-14 * Math.abs(x)}px) skewX(${x * 9}deg)` })), 620); }); await dodo(430); },
    async onde(A, F, p, t, M) { pousse(A); const a = { ...A }; F.forEach(b => { for (let i = 0; i < 4; i++) fx(6, 0, 0, 230, 230, 520, p, { dl: i * 85, v: u => [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, .35 + .9 * u] }); }); if (M.flags.sound) for (let i = 0; i < 9; i++) grain({ x: A.x, y: A.y, vx: al(-60, 240) * Math.sign(F[0].x - A.x), vy: al(-220, -30), dl: i * 45, d: 620, s: 8, f: "note", c: p[i % 3], vr: 1 }); await dodo(470); },
    async noire(A, F, p, t) { voile("rgba(4,0,8,.55)", 900); fx(19, A.x, A.y, 200, 200, 420, p); await dodo(210); F.forEach(b => { fx(19, b.x, b.y, 320, 320, 720, p); fx(6, b.x, b.y, 340, 340, 520, p, { dl: 230 }); }); await dodo(330); },
    async eclat(A, F, p, t) { voile("rgba(255,240,250,.4)", 700); fx(14, A.x, A.y, 260, 260, 420, p, { z: 11 }); await dodo(190); F.forEach(b => { fx(14, b.x, b.y, 250, 250, 420, p, { z: 13 }); gerbe(b.x, b.y, 20, 300, p, "etoile"); for (let i = 0; i < 5; i++) fx(14, b.x + al(-70, 70), b.y + al(-70, 70), 80, 80, 260, p, { z: 4, dl: 60 + i * 55 }); }); await dodo(240); },
    async etoilefeu(A, F, p, t) { voile("rgba(24,4,2,.55)", 1000); fx(18, A.x, A.y, 160, 160, 320, p); await dodo(280); pousse(A); F.forEach(b => { const a = tete(A, b); fx(4, 0, 0, 130, 130, 320, p, { v: u => [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, .7 + .5 * u] }); }); await dodo(300); F.forEach(b => { for (let i = 0; i < 5; i++) { const g = -1.57 + i * 1.2566; fx(1, b.x + Math.cos(g) * 64, b.y + Math.sin(g) * 64, 160, 86, 620, p, { r: g }); } fx(7, b.x, b.y, 190, 190, 620, p); }); },
    async explosion(A, F, p, t, M) { const boum = /explosion|selfdestruct|mindblown|mistyexplosion/.test(M.id); if (boum) { if (A.i) bouge(A.i, [{ filter: "none" }, { filter: "brightness(4)" }, { filter: "none" }, { filter: "brightness(6)" }], 420); await dodo(380); } fx(7, A.x, A.y, 760, 760, 900, boum ? PAL[9] : p); fx(6, A.x, A.y, 1100, 1100, 700, p); secoue(18); if (boum) image(90); await dodo(260); },
    async drain(A, F, p, t) { pousse(A); F.forEach(b => { fx(17, b.x, b.y, 190, 190, 620, p, { z: -16 }); for (let i = 0; i < 20; i++) { const o = al(-70, 70); grain({ f: "rond", s: al(5, 9), s2: 3, dl: 120 + i * 24, d: 420, c: p[i % 3], v: u => [b.x + (A.x - b.x) * u + Math.sin(u * 3.14) * o, b.y + (A.y - b.y) * u + Math.sin(u * 3.14) * o * .6] }); } }); await dodo(360); },
    async lames(A, F, p, t) { pousse(A); F.forEach(b => { for (let i = 0; i < 4; i++) fx(8, 0, 0, 150, 90, 330, p, { dl: i * 70, r: Math.atan2(b.y - A.y, b.x - A.x) + 1.57, v: u => [A.x + (b.x - A.x) * u + (i % 2 ? 26 : -26), A.y + (b.y - A.y) * u, .8 + .5 * u] }); }); await dodo(420); }
  };
  const SIG = { earthquake: "seisme", bulldoze: "seisme", magnitude: "seisme", landswrath: "seisme", thousandwaves: "seisme", highhorsepower: "seisme", stompingtantrum: "seisme", sandsearstorm: "tornade", earthpower: "pilier", precipiceblades: "pilier", stoneedge: "pilier", blastburn: "pilier", lavaplume: "pilier", geyser: "pilier", frenzyplant: "pilier", scorchingsands: "pilier", diamondstorm: "chute", rockslide: "chute", rocktomb: "chute", ancientpower: "chute", powergem: "eclat", headlongrush: "charge", surf: "vague", muddywater: "vague", waterspout: "vague", sparklingaria: "onde", hydropump: "jet", hydrocannon: "rayon", originpulse: "rayon", steameruption: "jet", snipeshot: "rayon", thunder: "foudre", thunderbolt: "foudre", wildboltstorm: "foudre", fusionbolt: "foudre", boltstrike: "foudre", thundercage: "foudre", discharge: "foudre", voltswitch: "arc", thundershock: "arc", chargebeam: "arc", electroweb: "arc", zapcannon: "orbe", electroball: "orbe", risingvoltage: "foudre", dracometeor: "chute", dragonenergy: "chute", spacialrend: "lames", roaroftime: "rayon", dynamaxcannon: "rayon", eternabeam: "rayon", fireblast: "etoilefeu", inferno: "etoilefeu", magmastorm: "tornade", firespin: "tornade", eruption: "chute", heatwave: "tornade", fusionflare: "etoilefeu", blueflare: "etoilefeu", mindblown: "explosion", burningjealousy: "pilier", blizzard: "blizzard", icywind: "blizzard", glaciate: "blizzard", powdersnow: "blizzard", sheercold: "blizzard", icebeam: "rayon", freezedry: "cristaux", iciclecrash: "chute", iciclespear: "cristaux", iceshard: "cristaux", tripleaxel: "charge", hurricane: "tornade", bleakwindstorm: "tornade", springtidestorm: "tornade", twister: "tornade", gust: "tornade", airslash: "lames", aircutter: "lames", psychocut: "lames", razorleaf: "nuee", leafstorm: "tornade", petalblizzard: "tornade", leaftornado: "tornade", magicalleaf: "nuee", solarbeam: "rayon", solarblade: "tranche", gigadrain: "drain", megadrain: "drain", absorb: "drain", paraboliccharge: "drain", oblivionwing: "rayon", energyball: "orbe", shadowball: "orbe", focusblast: "orbe", aurasphere: "orbe", mistball: "orbe", lusterpurge: "rayon", moonblast: "orbe", electrodrift: "charge", weatherball: "orbe", sludgebomb: "orbe", sludgewave: "vague", gunkshot: "orbe", acidspray: "jet", venoshock: "nuee", malignantchain: "nuee", pyroball: "orbe", dragonpulse: "rayon", dragonbreath: "jet", clangingscales: "onde", hyperbeam: "rayon", triattack: "rayon", hypervoice: "onde", boomburst: "explosion", bugbuzz: "onde", overdrive: "onde", explosion: "explosion", selfdestruct: "explosion", mistyexplosion: "explosion", flashcannon: "rayon", steelbeam: "rayon", makeitrain: "nuee", doomdesire: "chute", darkpulse: "noire", nightdaze: "noire", fierywrath: "noire", hyperspacefury: "noire", dazzlinggleam: "eclat", fleurcannon: "rayon", lightofruin: "rayon", judgment: "chute", swift: "nuee", moongeistbeam: "rayon", hex: "noire", shadowforce: "charge", poltergeist: "nuee", closecombat: "poing", superpower: "poing", outrage: "poing", thrash: "poing", quickattack: "vite", extremespeed: "vite", aquajet: "vite", machpunch: "vite", bulletpunch: "vite", shadowsneak: "vite", accelerock: "vite", suckerpunch: "vite", jetpunch: "vite", vacuumwave: "orbe", thousandarrows: "chute", dragondarts: "nuee", secretsword: "tranche", watershuriken: "nuee", photongeyser: "rayon", thunderouskick: "charge", terastarstorm: "rayon", terablast: "rayon", meteorbeam: "rayon", hydrosteam: "jet", signalbeam: "rayon", psybeam: "rayon", aurorabeam: "rayon", bubblebeam: "nuee", bubble: "nuee", seedbomb: "chute", bulletseed: "nuee" };
  const SPE = ["onde", "orbe", "tornade", "orbe", "pilier", "eclat", "onde", "orbe", "rayon", "jet", "jet", "nuee", "foudre", "psy", "cristaux", "rayon", "noire", "eclat", "rayon"], PHY = { 4: "seisme", 5: "chute", 14: "cristaux", 2: "lames" };
  const lance = async (M, t, A, F) => {
    if (vite() || calme.matches || !A) return dodo(250);
    const p = PAL[t] || PAL[0], B = F[0];
    bruit(PAR.has(M.id) ? M.id : M.flags.sound ? "" : PARTYPE[t], { max: 620 });
    if (M.category === "Status") return statut(M, t, A, B, p);
    if (!B || B.x === A.x && B.y === A.y) return dodo(200);
    const f = M.flags, k = SIG[M.id] || (M.category === "Physical" && f.contact ? f.slicing ? "tranche" : f.bite ? "croc" : f.punch ? "poing" : "charge" : M.category === "Physical" ? PHY[t] || "nuee" : f.sound ? "onde" : SPE[t]);
    if ((M.basePower >= 90 || ["seisme", "vague", "chute"].includes(k)) && !["rayon", "vague"].includes(k)) cadre((A.x + B.x * 2) / 3, (A.y + B.y * 2) / 3, 1.07, 1200, .72);
    await J[k](A, F, p, t, M);
  };
  const statut = async (M, t, A, B, p) => {
    const id = M.id, vers = B && B.x !== A.x && M.target !== "self";
    if (/protect|detect|shield|guard|bunker|bulwark|obstruct|silktrap|endure/.test(id)) { fx(15, A.x, A.y, A.h * 2.1, A.h * 2.1, 620, VERT); return dodo(420); }
    if (/reflect|lightscreen|auroraveil|safeguard|mist$/.test(id)) { fx(15, A.x, A.y, A.h * 3, A.h * 2.2, 900, p); return dodo(560); }
    if (/recover|roost|softboiled|synthesis|moonlight|morningsun|slackoff|wish|rest$|healpulse|healbell|aromatherapy|milkdrink|shoreup|strengthsap|lifedew|junglehealing|lunarblessing|healorder/.test(id)) { fx(20, A.x, A.y - 10, A.h * 1.5, A.h * 2, 820, VERT); return dodo(420); }
    if (/stealthrock|spikes|stickyweb/.test(id)) { const y = B || A, d = B ? B : { x: A.W * .72, b: A.H * .54 }; for (let i = 0; i < 9; i++) { const x = d.x + (i - 4) * 24; grain({ f: id === "stealthrock" ? "roc" : "losange", s: 7, s2: 13, dl: i * 34, d: 620, c: p[i % 3], vr: 7, v: u => { const w = Math.min(1, u * 1.5); return [A.x + (x - A.x) * w, A.y + (d.b - A.y) * w - Math.sin(w * 3.14) * 120]; } }); } return dodo(620); }
    if (/trickroom|wonderroom|magicroom|gravity/.test(id)) { voile("rgba(30,10,60,.5)", 1200); fx(17, A.W / 2, A.H / 2, A.W * 1.3, A.W * 1.3, 1100, p, { z: 20 }); return dodo(700); }
    if (id === "willowisp") { for (let i = 0; i < 3; i++) if (vers) fx(4, 0, 0, 62, 62, 620, ["#ffffff", "#8f7bff", "#3b1f8a"], { dl: i * 70, v: u => [A.x + (B.x - A.x) * u + Math.cos(u * 9 + i * 2.1) * 40 * (1 - u), A.y + (B.y - A.y) * u + Math.sin(u * 9 + i * 2.1) * 40 * (1 - u), 1] }); return dodo(720); }
    if (/thunderwave|electricterrain|charge$/.test(id)) { if (vers) { entre(5, A, B, 110, 420, p, { z: .8 }); for (let i = 0; i < 6; i++) fx(5, B.x + al(-40, 40), B.y + al(-40, 40), 100, 46, 180, p, { r: al(0, 6), dl: 160 + i * 60, z: .8 }); } else fx(6, A.x, A.b, 620, 150, 620, p); return dodo(560); }
    if (/roar|whirlwind|tailwind|defog|hail|snowscape|chillyreception|sandstorm/.test(id)) { for (let i = 0; i < 40; i++) grain({ x: -20, y: al(0, A.H * .9), vx: al(800, 1500), vy: al(-30, 60), dl: i * 14, d: 700, s: al(3, 8), f: "lame", c: p[i % 3] }); return dodo(620); }
    if (/sunnyday|raindance/.test(id)) { fx(14, A.W * .5, A.H * .16, 260, 260, 800, p, { z: 12 }); return dodo(560); }
    if (/toxic$|poisongas|poisonpowder|sleeppowder|spore|stunspore|powder$|smokescreen|cottonspore/.test(id) && vers) { for (let i = 0; i < 26; i++) grain({ x: B.x + al(-60, 60), y: B.y - B.h * .9 + al(-20, 20), vx: al(-20, 20), vy: al(60, 150), dl: i * 20, d: 640, s: al(3, 8), f: i % 2 ? "bulle" : "rond", c: p[i % 3] }); fx(10, B.x, B.y, 240, 200, 900, p); return dodo(700); }
    if (/swordsdance|honeclaws|sharpen/.test(id)) { for (let i = 0; i < 6; i++) grain({ f: "lame", s: 26, s2: 20, d: 720, c: i % 2 ? "#fff" : "#9cc7d6", vr: 9, v: u => [A.x + Math.cos(i * 1.047 + u * 8) * 74, A.y + Math.sin(i * 1.047 + u * 8) * 30 - 20] }); return dodo(620); }
    if (/dragondance|quiverdance|shellsmash|victorydance|shiftgear|geomancy|clangoroussoul|noretreat|bulkup|coil|workup|howl/.test(id)) { fx(19, A.x, A.y, A.h * 2.4, A.h * 2.4, 760, p); fx(20, A.x, A.y - 10, A.h * 1.5, A.h * 2.1, 820, p, { dl: 120 }); return dodo(620); }
    if (/calmmind|nastyplot|cosmicpower|meditate|trick$|switcheroo|hypnosis|sing$|yawn|confuseray|metronome/.test(id)) { fx(17, vers ? B.x : A.x, vers ? B.y : A.y, 250, 250, 780, p, { z: 14 }); return dodo(600); }
    if (/substitute|minimize|doubleteam/.test(id)) { fx(10, A.x, A.y, 230, 200, 700, GRIS); return dodo(420); }
    if (vers) { for (let i = 0; i < 16; i++) grain({ dl: i * 20, d: 470, s: al(4, 8), f: ["anneau", "eclat"].includes(FORME[t]) ? "etoile" : FORME[t], c: p[i % 3], vr: 7, v: u => [A.x + (B.x - A.x) * u, A.y + (B.y - A.y) * u + Math.sin(u * 6.28 + i) * 18] }); await dodo(480); fx(17, B.x, B.y, 190, 190, 460, p, { z: -18 }); return dodo(200); }
    fx(20, A.x, A.y - 10, A.h * 1.5, A.h * 2, 780, p); fx(6, A.x, A.b - 4, 240, 70, 480, p);
    return dodo(520);
  };

  let cadreYt = null, yt = 0, vu = "", au = null, fan = null, joue = "", mis = "", garde = 0, etat = -1, liste = [], boucle = 0, tourne = false, apres = null, ou = 0, long = 0;
  const cmd = (f, a) => { if (cadreYt && cadreYt.pret && cadreYt.contentWindow) cadreYt.contentWindow.postMessage(JSON.stringify({ event: "command", func: f, args: a || [] }), "*"); };
  const niveau = () => { const v = Math.min(1, (S.vm / 100) ** 1.4 * .8 * FORT()); cmd("setVolume", [Math.min(100, S.vm * FORT())]); if (au) au.volume = v; if (fan) fan.volume = v; };
  const lance1 = () => { if (vu === joue) cmd("playVideo"); else { vu = joue; etat = -1; ou = long = 0; cmd("loadVideoById", [{ videoId: joue, suggestedQuality: "tiny" }]); } niveau(); };
  const coince = () => { if (!joue || joue !== vu || mis === joue) return; if (!tourne && apres) return apres(); if (ou < 2) return secours(); vu = ""; lance1(); veille(9000); };
  const veille = ms => { clearTimeout(garde); garde = setTimeout(() => { if (etat !== 1) coince(); }, ms); };
  addEventListener("message", e => {
    if (!cadreYt || e.source !== cadreYt.contentWindow || typeof e.data !== "string") return;
    let d; try { d = JSON.parse(e.data); } catch (x) { return; }
    if (!yt && (d.event === "onReady" || d.event === "initialDelivery")) { yt = 1; if (joue) lance1(); }
    if (d.info && typeof d.info === "object" && joue === vu) { if (d.info.currentTime >= 0) ou = d.info.currentTime; if (d.info.duration) long = d.info.duration; }
    const s = d.info && typeof d.info === "object" ? d.info.playerState : d.event === "onStateChange" ? d.info : undefined;
    if (s === undefined || s === null) { if (d.event === "onError") coince(); return; }
    const avant = etat;
    etat = s;
    if (!joue && s === 1) return cmd("pauseVideo");
    if (s === 1) { clearTimeout(garde); niveau(); }
    if (s === 3 && avant !== 3) veille(ou < 2 ? 9000 : 6000);
    if (s === 0 && avant > 0 && joue === vu) { if (tourne || !apres) { cmd("seekTo", [0, true]); cmd("playVideo"); } else apres(); }
  });
  const lecteur = id => {
    if (cadreYt) return;
    yt = 0; vu = id;
    cadreYt = document.createElement("iframe");
    cadreYt.title = "Musique du combat"; cadreYt.allow = "autoplay; encrypted-media"; cadreYt.className = "ytb"; cadreYt.tabIndex = -1;
    cadreYt.src = "https://www.youtube-nocookie.com/embed/" + id + "?enablejsapi=1&autoplay=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&playsinline=1&rel=0" + (/^http/.test(location.origin) ? "&origin=" + encodeURIComponent(location.origin) : "");
    cadreYt.onload = () => { if (cadreYt && cadreYt.contentWindow) window.ECOUTE(cadreYt, 1); };
    document.body.append(cadreYt);
  };
  const lit = () => { niveau(); au.play().catch(e => { if (e.name === "NotAllowedError") addEventListener("pointerdown", () => { if (joue && joue === mis) au.play().catch(() => {}); }, { once: true }); }); };
  const suivante = () => { if (!joue) return; if (!liste.length) { garde = setTimeout(() => { if (joue && apres) apres(); }, 6000); return; } mis = joue; [au.src, boucle] = liste.shift(); lit(); };
  const secours = () => { clearTimeout(garde); if (!au) { au = new Audio(); au.onended = () => { if (!joue) return; if (tourne || !apres) { au.currentTime = boucle; au.play().catch(() => {}); } else apres(); }; au.ontimeupdate = () => { const r = au.duration - au.currentTime; if (!tourne && apres && r < 4) au.volume = Math.min(1, (S.vm / 100) ** 1.4 * .8 * FORT()) * Math.max(0, r / 4); }; au.onerror = suivante; } suivante(); };
  const stop = fin => { clearTimeout(garde); joue = ""; etat = -1; if (au) au.pause(); if (fan) fan.pause(); if (fin && cadreYt) { cadreYt.remove(); cadreYt = null; } else cmd("pauseVideo"); };
  const piste = (z, plan, sans, fini) => {
    tourne = sans; apres = fini;
    if (joue === z.id && (au && !au.paused || cadreYt && !z.f)) return;
    if (fan) fan.pause();
    if (mis === z.id && au && !au.error) { joue = z.id; return lit(); }
    stop(); joue = z.id; liste = plan.map(u => [u, 0]);
    if (z.f) { liste.unshift(...[SC.PR, SC.PR2].map(u => [u + "audio/bgm/battle_" + z.f + ".mp3", z.b])); return secours(); }
    if (mis) mis = "";
    if (cadreYt) { if (yt) lance1(); } else lecteur(z.id);
    veille(9000);
  };
  const temps = () => !joue ? null : mis === joue ? { t: au.currentTime, d: au.duration || 0 } : { t: ou, d: long };
  const va = t => { if (mis === joue && au) { au.currentTime = t; niveau(); } else { ou = t; cmd("seekTo", [t, true]); } };
  const fanfare = () => { if (S.pmu || !S.vm || vite()) return; stop(); fan = fan || new Audio(SC.PR + "audio/bgm/bw/victory_trainer.mp3"); fan.currentTime = 0; niveau(); fan.play().catch(() => {}); };
  const branche = () => ["https://www.youtube-nocookie.com", "https://www.youtube.com", "https://cdn.jsdelivr.net"].forEach(u => { if (document.head.querySelector(`link[href="${u}"]`)) return; const l = document.createElement("link"); l.rel = "preconnect"; l.href = u; document.head.append(l); });

  return { fx, grain, gerbe, al, bruit, lance, choc, secoue, cadre, voile, image, PAL, VIF, GRIS, VERT, prepare, fanfare, branche, piste, stop, niveau, temps, va, etat: () => ({ joue, etat, yt: !!cadreYt, mp3: au && !au.paused ? au.src : "" }), gl: () => init(), J, SIG };
};
EFFETS.zik = `GIn8_Q27WFY|Amaryllis|Rubis Oméga, Saphir Alpha|3|celeste
UDFWznA_L2k|Pierre Rochard|Rubis Oméga, Saphir Alpha|3|cimes|hoenn_champion_g6|11.762
rXefFHRgyE0|Cynthia|Diamant, Perle, Platine|4|cimes
O0ajBL15Knk|N, dernier combat|Noir, Blanc|5||rival_3|17.586
LEbLAFHo5Ts|Ghetis|Noir, Blanc|5||final|16.453
VxV0eDM-TUw|Ghetis|Noir 2, Blanc 2|5||plasma_boss|25.624
G1kHPeGqSw8|Iris|Noir 2, Blanc 2|5||champion_iris|10.145
SYTS2sJWcIs|Red et Peter|HeartGold, SoulSilver|2|cimes
NFTemk99fLU|Ultra-Necrozma|Ultra-Soleil, Ultra-Lune|7|distorsion|legendary_ultra_nec|10.344
-4vpdkEkup8|Blue|Rouge Feu, Vert Feuille|1|
Jxk9DqdYsJ4|Red|Or, Argent, Cristal|2|
fQagkch0yWU|Champions de Kanto|HeartGold, SoulSilver|2|
U730ft9yESk|Meneurs de Zone|Émeraude|3|
r2BWx32tXXo|Groudon et Kyogre|Rubis, Saphir, Émeraude|3|volcan
9sX_54hHcEE|Timmy|Rubis Oméga, Saphir Alpha|3|
5V0kzLYkYTM|Primo-Groudon et Primo-Kyogre|Rubis Oméga, Saphir Alpha|3|volcan
_jXNiy68kIM|Rayquaza|Rubis Oméga, Saphir Alpha|3|celeste|legendary_rayquaza|10.495
azjEe8oVh3Y|Deoxys|Rubis Oméga, Saphir Alpha|3|celeste|legendary_deoxys|13.333
jKVrB60klMY|Dialga et Palkia|Diamant, Perle|4|cimes
496Lu7Vjl8s|Dialga et Palkia|Diamant Étincelant, Perle Scintillante|4|
iy4WUVI7Lrw|Giratina|Platine|4|distorsion
SE5dBmWml34|Hélio|Diamant, Perle, Platine|4|
ZuXI7qcNsHQ|Arceus|Diamant, Perle, Platine|4|celeste
SSDnyVq0kao|Meneurs de Zone|Platine|4|
osBuSrEho-U|Reshiram et Zekrom|Noir, Blanc|5||legendary_res_zek|18.329
2FN2EfesYR0|Nikolaï|Noir 2, Blanc 2|5||colress|12.234
llnXhrCn9Yo|Conseil 4 d'Unys|Noir, Blanc|5||unova_elite|17.73
gFRw4tSDnjs|Champions d'Unys|Noir, Blanc|5||unova_gym|19.145
06xfilsKkR4|Champions d'Unys|Noir 2, Blanc 2|5|
22EJRAU4IGM|Xerneas et Yveltal|X, Y|6||legendary_xern_yvel|26.468
LIsIdfNTC0M|Lysandre|X, Y|6||flare_boss|8.085
xpgQa-TOk0M|Dianthéa|X, Y|6||kalos_champion|10.38
zQzl9_ja99s|Champions de Kalos|X, Y|6||kalos_gym|44.81
nD9NHjiEsYE|Ho-Oh|HeartGold|2|cerisiers|legendary_ho_oh|17.668
WnaVTcUDQMA|Elsa-Mina|Soleil, Lune|7||aether_boss|11.33
REC7daXbjho|Guzma|Soleil, Lune|7|neon|skull_boss|13.13
mDLj143lxVk|Gladio|Soleil, Lune|7|
E4qdUsfuhh0|Ultra-Chimères|Soleil, Lune|7|distorsion|legendary_ub|9.818
37riOeCnnpQ|Solgaleo et Lunala|Soleil, Lune|7||legendary_sol_lun|6.525
TNZ7gllxeZs|Red et Blue|Soleil, Lune|7|
cKr616BOslU|Gardiens d'Alola|Soleil, Lune|7|plage|legendary_tapu|0.0
bUG_NS0xqSY|Tarak|Épée, Bouclier|8||galar_champion|61.635
YogtSeb_O9s|Rosemary|Épée, Bouclier|8|neon
hcV6xVukj60|Champions de Galar|Épée, Bouclier|8||galar_gym|171.262
FvrPBOWZRKY|Éthernatos|Épée, Bouclier|8||legendary_eternatus_p1|11.102
0yqm7vrCp-g|Percupio|Légendes Arceus|8|celeste
Hs2i81noxnw|Menzi|Écarlate, Violet|9||champion_nemona|14.914
pTj1v1sAYXQ|Professeurs Olim et Turum|Écarlate, Violet|9|
yUw36wY8fMw|Pania|Écarlate, Violet|9|
uRbDCEJ23WI|Team Star|Écarlate, Violet|9|neon
ZWjev4CwBnY|Pepper|Écarlate, Violet|9|
t3ZVveJK9lU|Kassis|Le Disque Indigo|9||champion_kieran|7.206
3Py1MtAECV0|Zone Zéro|Écarlate, Violet|9|abysses|legendary_kor_mir|6.442
kAHHFc-gIeI|Miror B.|Pokémon Colosseum|3|desert
6XkhPGPdsD4|Commandants Ombre|Pokémon XD|3|
bPGuiZ48PbA|Dialga primal|Donjon Mystère|4|distorsion
r-kanto_gym|Champions d'arène de Kanto|Noir 2, Blanc 2|1||kanto_gym|13.857
r-kanto_champion|Maître de Kanto|Noir 2, Blanc 2|1|cimes|kanto_champion|13.95
r-legendary_kanto|Oiseaux légendaires et Mewtwo|X, Y|1||legendary_kanto|32.966
r-rocket_grunt|Team Rocket|HeartGold, SoulSilver|1||rocket_grunt|12.707
r-rocket_boss|Giovanni|Ultra-Soleil, Ultra-Lune|1||rocket_boss|9.115
r-johto_gym|Champions d'arène de Johto|Noir 2, Blanc 2|2||johto_gym|12.911
r-johto_champion|Maître de Johto|Noir 2, Blanc 2|2|cimes|johto_champion|23.498
r-legendary_raikou|Raikou|HeartGold, SoulSilver|2||legendary_raikou|12.632
r-legendary_entei|Entei|HeartGold, SoulSilver|2|volcan|legendary_entei|2.905
r-legendary_suicune|Suicune|HeartGold, SoulSilver|2||legendary_suicune|12.636
r-legendary_lugia|Lugia|HeartGold, SoulSilver|2|abysses|legendary_lugia|19.77
r-hoenn_gym|Champions d'arène de Hoenn|Noir 2, Blanc 2|3||hoenn_gym|12.379
r-hoenn_champion_g5|Maître de Hoenn|Noir 2, Blanc 2|3|cimes|hoenn_champion_g5|11.328
r-hoenn_elite|Conseil 4 de Hoenn|Rubis Oméga, Saphir Alpha|3||hoenn_elite|11.35
r-aqua_magma_grunt|Team Aqua et Team Magma|Rubis Oméga, Saphir Alpha|3||aqua_magma_grunt|12.062
r-aqua_magma_boss|Arthur et Max|Rubis Oméga, Saphir Alpha|3|volcan|aqua_magma_boss|14.847
r-legendary_regis_g5|Regirock, Regice et Registeel|Noir 2, Blanc 2|3||legendary_regis_g5|49.5
r-legendary_regis_g6|Regirock, Regice et Registeel|Rubis Oméga, Saphir Alpha|3||legendary_regis_g6|21.13
r-legendary_gro_kyo|Groudon et Kyogre|Rubis Oméga, Saphir Alpha|3|volcan|legendary_gro_kyo|10.547
r-legendary_mew|Mew|Émeraude|3||legendary_mew|0
r-final_encounter|Rayquaza|Donjon Mystère DX|3|celeste|final_encounter|19.159
r-sinnoh_gym|Champions d'arène de Sinnoh|Noir 2, Blanc 2|4||sinnoh_gym|13.122
r-sinnoh_champion|Cynthia|Noir 2, Blanc 2|4|cimes|sinnoh_champion|12.235
r-galactic_grunt|Team Galaxie|Diamant Étincelant, Perle Scintillante|4||galactic_grunt|13.043
r-galactic_admin|Commandants de la Team Galaxie|Diamant Étincelant, Perle Scintillante|4||galactic_admin|11.997
r-galactic_boss|Hélio|Diamant Étincelant, Perle Scintillante|4|distorsion|galactic_boss|106.962
r-legendary_lake_trio|Créhelf, Créfollet et Créfadet|Rubis Oméga, Saphir Alpha|4||legendary_lake_trio|16.887
r-legendary_sinnoh|Légendaires de Sinnoh|Rubis Oméga, Saphir Alpha|4||legendary_sinnoh|22.77
r-legendary_dia_pal|Dialga et Palkia|Rubis Oméga, Saphir Alpha|4|cimes|legendary_dia_pal|16.009
r-legendary_giratina|Giratina|Rubis Oméga, Saphir Alpha|4|distorsion|legendary_giratina|10.451
r-legendary_arceus|Arceus|HeartGold, SoulSilver|4|celeste|legendary_arceus|9.595
r-legendary_origin_forme|Dialga et Palkia originels|Légendes Arceus|4|celeste|legendary_origin_forme|18.961
r-champion_alder|Goyah|Noir, Blanc|5||champion_alder|27.653
r-rival|Rival|Noir, Blanc|5||rival|14.11
r-rival_2|N|Noir, Blanc|5||rival_2|17.714
r-trainer|Dresseurs d'Unys|Noir, Blanc|5||trainer|13.686
r-wild|Pokémon sauvage|Noir, Blanc|5||wild|12.703
r-wild_strong|Pokémon sauvage puissant|Noir, Blanc|5||wild_strong|13.94
r-plasma_grunt|Team Plasma|Noir, Blanc|5||plasma_grunt|14.758
r-legendary_unova|Légendaires d'Unys|Noir, Blanc|5||legendary_unova|13.855
r-legendary_kyurem|Kyurem|Noir, Blanc|5||legendary_kyurem|18.314
r-kalos_elite|Conseil 4 de Kalos|X, Y|6||kalos_elite|12.34
r-flare_grunt|Team Flare|X, Y|6||flare_grunt|4.228
r-jacinthe|Violine|Légendes Z-A|6||jacinthe|0
r-rogue_mega|Méga-Ferox|Légendes Z-A|6|neon|rogue_mega|0
r-alola_elite|Conseil 4 d'Alola|Soleil, Lune|7||alola_elite|19.212
r-champion_kukui|Professeur Euphorbe|Soleil, Lune|7||champion_kukui|15.784
r-alola_champion|Maître d'Alola|Ultra-Soleil, Ultra-Lune|7||alola_champion|13.025
r-skull_grunt|Team Skull|Soleil, Lune|7|neon|skull_grunt|20.87
r-skull_admin|Apocyne|Soleil, Lune|7|neon|skull_admin|15.463
r-aether_grunt|Fondation Æther|Soleil, Lune|7||aether_grunt|16
r-legendary_dusk_dawn|Necrozma|Ultra-Soleil, Ultra-Lune|7|distorsion|legendary_dusk_dawn|5.211
r-galar_elite|Tournoi des Champions|Épée, Bouclier|8||galar_elite|164.069
r-mustard|Mustar|Épée, Bouclier|8||mustard|22.442
r-macro_grunt|Macro Cosmos|Épée, Bouclier|8||macro_grunt|11.56
r-oleana|Liv|Épée, Bouclier|8||oleana|14.11
r-macro_boss|Shehroz|Épée, Bouclier|8||macro_boss|11.42
r-legendary_zac_zam|Zacian et Zamazenta|Épée, Bouclier|8||legendary_zac_zam|11.424
r-legendary_eternatus_p2|Éthernatos Infinimax|Épée, Bouclier|8|distorsion|legendary_eternatus_p2|0
r-legendary_birds_galar|Oiseaux légendaires de Galar|Épée, Bouclier|8||legendary_birds_galar|0.175
r-legendary_glas_spec|Blizzeval et Spectreval|Épée, Bouclier|8||legendary_glas_spec|12.503
r-legendary_calyrex|Sylveroy|Épée, Bouclier|8||legendary_calyrex|50.641
r-legendary_riders|Sylveroy cavalier|Épée, Bouclier|8||legendary_riders|18.155
r-paldea_gym|Champions d'arène de Paldea|Écarlate, Violet|9||paldea_gym|127.489
r-paldea_elite|Conseil 4 de Paldea|Écarlate, Violet|9||paldea_elite|12.77
r-bb_elite|Conseil 4 de l'Institut Myrtille|Écarlate, Violet|9||bb_elite|19.434
r-champion_geeta|Alisma|Écarlate, Violet|9||champion_geeta|37.447
r-star_grunt|Sbires de la Team Star|Écarlate, Violet|9|neon|star_grunt|133.362
r-star_admin|Boss de la Team Star|Écarlate, Violet|9|neon|star_admin|9.493
r-star_boss|Cassiopée|Écarlate, Violet|9|neon|star_boss|25.764
r-legendary_ruinous|Trésors du fléau|Écarlate, Violet|9||legendary_ruinous|6.333
r-legendary_loyal_three|Adoramis|Écarlate, Violet|9||legendary_loyal_three|6.5
r-legendary_ogerpon|Ogerpon|Écarlate, Violet|9||legendary_ogerpon|14.335
r-legendary_pecharunt|Pêchaminus|Écarlate, Violet|9||legendary_pecharunt|6.508
r-legendary_terapagos|Terapagos|Écarlate, Violet|9|abysses|legendary_terapagos|24.377`.split("\n").map(l => { const [id, n, j, g, d, f, b] = l.split("|"); return { id, n, j, g: +g, d, f, b: +b || 0 }; });
