window.EFFETS = ({ S, scene, vite, calme, dodo, bouge }) => {
  const PAL = [["#ffffff", "#e8e2d0", "#7d7869"], ["#fff3d6", "#ff8a1f", "#8a2a00"], ["#ffffff", "#a9d4ff", "#3a78bd"], ["#f7d6ff", "#a63ddb", "#46146e"], ["#ffe9b8", "#c98a45", "#57310f"], ["#f2ead0", "#a89a68", "#484023"], ["#f6ffb0", "#a9c21c", "#4a5a05"], ["#dcc6ff", "#6b3fa0", "#210f3b"], ["#ffffff", "#9cc7d6", "#345a6a"], ["#fff6b0", "#ff8a1f", "#c41c0c"], ["#ffffff", "#3fa0ff", "#0d47a0"], ["#f0ffc0", "#53c234", "#125c18"], ["#ffffff", "#ffd91f", "#c27700"], ["#ffe3f0", "#ff4f95", "#84125b"], ["#ffffff", "#7fe0ff", "#1f7dae"], ["#e6e0ff", "#6b5cff", "#241896"], ["#d8c2d2", "#4b3a4a", "#0f0a0f"], ["#ffffff", "#ff9be6", "#ba3a9e"], ["#ffffff", "#ffcb05", "#2f8f8a"]];
  const VIF = ["#ffffff", "#ffcb05", "#0d0d11"], GRIS = ["#ffffff", "#c9c4ba", "#78736a"], VERT = ["#f2ffe0", "#4fd06a", "#0f6b35"];
  const FORME = ["anneau", "etoile", "lame", "rond", "carre", "roc", "rond", "rond", "carre", "flamme", "goutte", "feuille", "eclat", "anneau", "losange", "rond", "lame", "etoile", "losange"];
  const al = (a, b) => a + Math.random() * (b - a), rap = () => S.pvit ? .5 : 1, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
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

  let ctx = null, bus, echo, blanc, brun;
  const pret = () => {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const co = ctx.createDynamicsCompressor(), sr = ctx.sampleRate;
      co.threshold.value = -16; co.ratio.value = 5; co.attack.value = .002; co.release.value = .14;
      bus = ctx.createGain(); bus.connect(co).connect(ctx.destination);
      [blanc, brun] = [0, 1].map(z => { const b = ctx.createBuffer(1, sr * 2, sr), x = b.getChannelData(0); let l = 0; for (let i = 0; i < x.length; i++) { const w = Math.random() * 2 - 1; if (z) { l = (l + .02 * w) / 1.02; x[i] = l * 3.5; } else x[i] = w; } return b; });
      const ir = ctx.createBuffer(2, sr * 1.7, sr);
      [0, 1].forEach(c => { const x = ir.getChannelData(c); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3.2) * (i < 400 ? i / 400 : 1); });
      const cv2 = ctx.createConvolver(), g2 = ctx.createGain(); cv2.buffer = ir; g2.gain.value = .5; echo = cv2; cv2.connect(g2).connect(bus);
    }
    if (ctx.state === "suspended") ctx.resume();
    bus.gain.value = (S.vb / 100) ** 1.5 * 1.5;
  };
  let pan = 0, mix = 1;
  const MIX = { feu: 1.6, eau: 3, vague: 1.4, glace: 3.2, plante: 4.6, vent: 4, roc: 1.2, seisme: .9, psy: 3.6, spectre: 2.8, dragon: 2.2, tenebre: 1.2, fee: 3.4, acier: 1.3, poison: 2.9, insecte: 3.2, son: 3.6, rayon: 1.4, charge: 3.6, elan: 2.8, tranche: 1.25, croc: 2.6, coup: .8, crit: 4, explosion: .75, ko: 1.2, soin: 4, monte: 6, baisse: 6, rappel: 1.6, bouclier: 2.8, clic: 1, valide: 3.2, retour: 4, alerte: 4, mega: .9, crante: 2.2, victoire: 1.8, defaite: 1.7 };
  const sort = (G, o) => { let s = G; if (ctx.createStereoPanner) { const q = ctx.createStereoPanner(); q.pan.value = o.p === undefined ? pan : o.p; G.connect(q); s = q; } s.connect(bus); if (o.rv) { const e = ctx.createGain(); e.gain.value = o.rv; s.connect(e).connect(echo); } };
  const vol = (G, t, o) => { const a = o.a || .004, v = o.v * mix; G.gain.setValueAtTime(.0001, t); G.gain.exponentialRampToValueAtTime(Math.max(.0002, v), t + a); if (o.te) G.gain.setValueAtTime(v, t + o.te); G.gain.exponentialRampToValueAtTime(.0001, t + o.d); };
  const N = (t, o) => { const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(), G = ctx.createGain(); s.buffer = o.br ? brun : blanc; s.loop = true; q.type = o.y || "bandpass"; q.Q.value = o.q || .8; q.frequency.setValueAtTime(o.f, t); if (o.m) q.frequency.exponentialRampToValueAtTime(o.m, t + o.d * .45); q.frequency.exponentialRampToValueAtTime(o.f2 || o.f, t + o.d); vol(G, t, o); s.connect(q).connect(G); sort(G, o); s.start(t, Math.random() * 1.5); s.stop(t + o.d + .05); };
  const O = (t, o) => { const s = ctx.createOscillator(), G = ctx.createGain(); s.type = o.w || "sine"; s.frequency.setValueAtTime(o.f, t); if (o.m) s.frequency.exponentialRampToValueAtTime(o.m, t + o.d * .4); s.frequency.exponentialRampToValueAtTime(o.f2 || o.f, t + o.d); let fin = s; if (o.fm) { const m = ctx.createOscillator(), k = ctx.createGain(); m.frequency.value = o.fm; k.gain.value = o.fd; m.connect(k).connect(s.frequency); m.start(t); m.stop(t + o.d + .05); } if (o.lp) { const q = ctx.createBiquadFilter(); q.type = "lowpass"; q.frequency.value = o.lp; s.connect(q); fin = q; } vol(G, t, o); fin.connect(G); sort(G, o); s.start(t); s.stop(t + o.d + .05); };
  const notes = (t, l, e, o) => l.forEach((f, i) => O(t + i * e, { ...o, f }));
  const SONS = {
    feu(t) { N(t, { br: 1, y: "lowpass", f: 300, m: 2400, f2: 500, d: .95, v: .9, a: .05 }); N(t, { f: 700, m: 1500, f2: 300, d: .8, v: .28, a: .04, q: .6, rv: .2 }); for (let i = 0; i < 14; i++) N(t + al(.03, .75), { y: "highpass", f: 2600, d: .025, v: al(.05, .2) }); },
    eau(t) { N(t, { f: 420, m: 1700, f2: 500, d: .8, v: .5, a: .04, q: .7 }); N(t, { y: "highpass", f: 3800, d: .7, v: .09, a: .1 }); for (let i = 0; i < 9; i++) { const f = al(260, 800); O(t + al(0, .6), { f, f2: f * 2.1, d: .07, v: .07 }); } },
    vague(t) { N(t, { br: 1, y: "lowpass", f: 180, m: 1300, f2: 220, d: 1.25, v: 1.2, a: .3 }); N(t, { f: 500, m: 2400, f2: 600, d: 1.2, v: .38, a: .35, q: .5, rv: .3 }); },
    foudre(t) { [0, .06, .13].forEach((z, i) => N(t + z, { y: "highpass", f: 2200 - i * 500, d: .07, v: .5 })); O(t, { w: "sawtooth", f: 130, f2: 38, d: .4, v: .26, fm: 63, fd: 60 }); N(t + .05, { br: 1, y: "lowpass", f: 420, f2: 70, d: 1.15, v: 1.3, rv: .4 }); },
    glace(t) { [1568, 2349, 1976, 3136, 2637, 3951].forEach((f, i) => O(t + i * .045, { f, d: .5, v: .055, rv: .5 })); N(t, { y: "highpass", f: 5200, d: .45, v: .13, a: .03 }); N(t + .3, { f: 3300, f2: 1500, d: .12, v: .3 }); },
    plante(t) { N(t, { f: 2200, m: 900, f2: 1700, d: .42, v: .26, a: .03, q: 1.1 }); for (let i = 0; i < 8; i++) N(t + al(0, .4), { f: al(2500, 5000), d: .03, v: .12 }); },
    vent(t) { N(t, { f: 280, m: 1500, f2: 260, d: .95, v: .6, a: .15, q: 2.2, rv: .2 }); N(t + .08, { f: 700, m: 2600, f2: 500, d: .8, v: .16, a: .15, q: 4 }); },
    roc(t) { for (let i = 0; i < 5; i++) { const z = t + i * .085; O(z, { f: al(110, 160), f2: 42, d: .2, v: .55 }); N(z, { y: "lowpass", f: 1300, f2: 240, d: .13, v: .42 }); } },
    seisme(t) { O(t, { f: 62, f2: 28, d: 1.15, v: .95, fm: 11, fd: 9 }); N(t, { br: 1, y: "lowpass", f: 240, f2: 70, d: 1.25, v: 1.7, a: .03 }); for (let i = 0; i < 6; i++) N(t + i * .13, { y: "lowpass", f: 700, d: .09, v: .3 }); },
    psy(t) { O(t, { f: 440, m: 880, f2: 330, d: .85, v: .12, fm: 6.5, fd: 45, rv: .5, a: .05 }); O(t, { w: "triangle", f: 663, m: 1320, f2: 495, d: .85, v: .06, fm: 7, fd: 60, rv: .5, a: .08 }); },
    spectre(t) { O(t, { w: "triangle", f: 210, m: 120, f2: 260, d: .85, v: .2, fm: 4, fd: 30, a: .12, rv: .5 }); N(t, { f: 480, f2: 130, d: .85, v: .4, q: 7, a: .15, rv: .5 }); },
    dragon(t) { O(t, { w: "sawtooth", f: 74, m: 150, f2: 46, d: .8, v: .32, fm: 31, fd: 34, lp: 900 }); N(t, { f: 380, m: 1100, f2: 240, d: .8, v: .34, q: 1.4, a: .04, rv: .2 }); },
    tenebre(t) { O(t, { w: "sawtooth", f: 128, f2: 34, d: .75, v: .3, lp: 520, fm: 17, fd: 16 }); N(t, { br: 1, y: "lowpass", f: 700, f2: 90, d: .75, v: 1, rv: .3 }); },
    fee(t) { notes(t, [1047, 1319, 1568, 2093, 2637], .055, { w: "triangle", d: .55, v: .075, rv: .6 }); N(t, { y: "highpass", f: 6500, d: .5, v: .05, a: .1 }); },
    acier(t) { O(t, { w: "square", f: 415, d: .55, v: .1, fm: 587, fd: 700, rv: .4 }); O(t, { f: 1245, d: .7, v: .09, fm: 1761, fd: 400, rv: .4 }); N(t, { y: "highpass", f: 4500, d: .05, v: .35 }); },
    poison(t) { for (let i = 0; i < 11; i++) { const f = al(120, 330); O(t + i * .05, { f, f2: f * 1.9, d: .09, v: .16 }); } N(t, { y: "lowpass", f: 520, f2: 180, d: .6, v: .28 }); },
    insecte(t) { O(t, { w: "sawtooth", f: 205, d: .6, v: .13, fm: 27, fd: 90, lp: 2400, a: .04 }); O(t, { w: "sawtooth", f: 308, d: .6, v: .07, fm: 31, fd: 120, lp: 3000, a: .05 }); },
    son(t) { O(t, { w: "square", f: 330, m: 392, f2: 294, d: .55, v: .09, fm: 19, fd: 40, rv: .4 }); N(t, { f: 900, m: 1700, f2: 500, d: .55, v: .24, q: 1.5 }); },
    rayon(t) { O(t, { w: "sawtooth", f: 1300, f2: 170, d: .6, v: .11, rv: .2 }); O(t, { w: "square", f: 880, f2: 110, d: .62, v: .06 }); N(t, { f: 3200, f2: 500, d: .65, v: .28, a: .02 }); O(t, { f: 95, f2: 45, d: .6, v: .5 }); },
    charge(t) { O(t, { w: "sawtooth", f: 90, f2: 520, d: .42, v: .08, a: .15, lp: 1800 }); N(t, { f: 260, f2: 3200, d: .42, v: .17, a: .25, q: 2.5 }); },
    elan(t) { N(t, { f: 480, m: 2300, f2: 900, d: .2, v: .42, a: .04, q: 1.3 }); },
    tranche(t) { N(t, { y: "highpass", f: 2300, f2: 7800, d: .15, v: .36 }); O(t, { w: "triangle", f: 2700, f2: 700, d: .12, v: .09, rv: .3 }); },
    croc(t) { [0, .07].forEach(z => { N(t + z, { f: 1500, f2: 500, d: .05, v: .6 }); O(t + z, { w: "square", f: 230, f2: 80, d: .07, v: .16 }); }); },
    coup(t, o) { const f = o.f === undefined ? .4 : o.f, e = o.e || 0; if (e < 0) { O(t, { f: 120, f2: 52, d: .12, v: .4 }); N(t, { y: "lowpass", f: 520, f2: 180, d: .1, v: .4 }); return; } O(t, { f: 210, m: 70, f2: 36, d: .17 + .2 * f, v: .75 + .35 * f }); N(t, { y: "lowpass", f: 2600 + 2200 * f, f2: 260, d: .09 + .16 * f, v: .5 + .4 * f }); N(t, { y: "highpass", f: 3000, d: .022, v: .42 }); if (e > 0) { N(t + .03, { y: "lowpass", f: 5200, f2: 170, d: .48, v: .6, rv: .35 }); O(t + .02, { f: 105, f2: 26, d: .6, v: .95 }); O(t, { w: "square", f: 1480, f2: 370, d: .1, v: .07 }); } },
    crit(t) { [0, .05].forEach((z, i) => O(t + z, { w: "square", f: 1400 + i * 700, f2: 2100 + i * 700, d: .06, v: .08, rv: .3 })); },
    explosion(t) { N(t, { br: 1, y: "lowpass", f: 1900, f2: 60, d: 1.3, v: 2, rv: .5 }); O(t, { f: 120, f2: 22, d: .95, v: 1.1 }); N(t, { y: "lowpass", f: 6500, f2: 300, d: .4, v: .5 }); },
    ko(t) { O(t, { w: "square", f: 620, f2: 60, d: .62, v: .1, lp: 1800 }); O(t + .5, { f: 130, f2: 34, d: .3, v: .8 }); N(t + .5, { y: "lowpass", f: 900, f2: 140, d: .22, v: .5, rv: .3 }); },
    soin(t) { notes(t, [523, 659, 784, 1047, 1319], .065, { w: "triangle", d: .34, v: .085, rv: .4 }); },
    monte(t) { notes(t, [330, 415, 494, 659, 831], .045, { w: "square", d: .1, v: .05, rv: .2 }); },
    baisse(t) { notes(t, [659, 554, 440, 349, 277], .045, { w: "square", d: .1, v: .05, rv: .2 }); },
    ball(t) { O(t, { w: "square", f: 720, f2: 1500, d: .06, v: .09 }); N(t + .05, { y: "highpass", f: 3600, f2: 7000, d: .28, v: .25, rv: .3 }); O(t + .05, { f: 190, f2: 980, d: .22, v: .2 }); },
    rappel(t) { O(t, { f: 980, f2: 180, d: .22, v: .16 }); N(t, { y: "highpass", f: 6000, f2: 2500, d: .2, v: .14 }); },
    bouclier(t) { O(t, { f: 1046, d: .5, v: .1, fm: 1568, fd: 260, rv: .5 }); O(t, { w: "triangle", f: 523, f2: 784, d: .4, v: .1 }); },
    clic(t) { O(t, { w: "square", f: 960, f2: 720, d: .035, v: .045, p: 0 }); N(t, { y: "highpass", f: 4000, d: .015, v: .08, p: 0 }); },
    valide(t) { notes(t, [740, 1109], .05, { w: "square", d: .07, v: .05, p: 0 }); N(t, { f: 900, f2: 3000, d: .1, v: .12, p: 0 }); },
    retour(t) { notes(t, [660, 440], .045, { w: "square", d: .06, v: .04, p: 0 }); },
    alerte(t) { notes(t, [1319, 1047, 1319, 1047], .11, { w: "square", d: .08, v: .045, p: 0 }); },
    mega(t) { N(t, { f: 200, f2: 6000, d: .85, v: .4, a: .6, q: 1.6 }); O(t, { w: "sawtooth", f: 82, f2: 660, d: .85, v: .14, a: .5, lp: 2600 }); O(t + .85, { f: 130, f2: 28, d: .8, v: 1 }); N(t + .85, { y: "lowpass", f: 7000, f2: 200, d: .7, v: .6, rv: .6 }); notes(t + .87, [392, 494, 587, 784], 0, { w: "sawtooth", d: .9, v: .05, lp: 3000, rv: .5 }); },
    tera(t) { for (let i = 0; i < 12; i++) O(t + i * .05, { f: [1319, 1568, 1976, 2637, 3136][i % 5] * (i > 6 ? 1.5 : 1), d: .5, v: .05, rv: .6 }); O(t + .62, { f: 150, f2: 30, d: .7, v: .9 }); N(t + .62, { y: "highpass", f: 2500, f2: 8000, d: .7, v: .3, rv: .6 }); },
    crante(t) { O(t, { w: "square", f: 1250, f2: 800, d: .022, v: .05, p: 0 }); },
    arret(t) { O(t, { f: 180, f2: 60, d: .16, v: .6, p: 0 }); notes(t, [784, 1175], .05, { w: "square", d: .12, v: .06, p: 0 }); },
    victoire(t) { [[0, 523], [.12, 523], [.24, 523], [.36, 698], [.62, 622], [.8, 698], [.98, 880]].forEach(([z, f], i) => { O(t + z, { w: "square", f, d: i === 6 ? .9 : .17, v: .07, p: -.2, rv: .3, te: i === 6 ? .4 : .08 }); O(t + z, { w: "square", f: f * 1.26, d: i === 6 ? .9 : .17, v: .045, p: .2, rv: .3 }); }); [[0, 131], [.36, 175], [.62, 156], [.98, 175]].forEach(([z, f]) => O(t + z, { w: "triangle", f, d: .4, v: .22, p: 0 })); },
    defaite(t) { [[0, 440], [.22, 415], [.44, 392], [.66, 330]].forEach(([z, f], i) => O(t + z, { w: "triangle", f, f2: i === 3 ? 247 : f, d: i === 3 ? 1.1 : .24, v: .13, p: 0, rv: .4 })); }
  };
  const bruit = (k, o = {}) => { if (S.pmu || !S.vb || vite()) return; try { pret(); pan = o.p || 0; mix = MIX[k] || 1; SONS[k](ctx.currentTime + .005 + (o.dl || 0) / 1000 * rap(), o); } catch (e) {} };
  const TSON = ["son", "elan", "vent", "poison", "seisme", "roc", "insecte", "spectre", "acier", "feu", "eau", "plante", "foudre", "psy", "glace", "dragon", "tenebre", "fee", "tera"];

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
    async poing(A, F, p, t, M) { const B = F[0], n = M.multihit ? 1 : /closecombat|outrage|thrash|superpower/.test(M.id) ? 5 : 1, e = elan(A, B, .72, 230); bruit("elan"); await dodo(215); for (let i = 0; i < n; i++) { const x = B.x + (n > 1 ? al(-34, 34) : 0), y = B.y + (n > 1 ? al(-34, 34) : 0); fx(14, x, y, n > 1 ? 190 : 230, n > 1 ? 190 : 230, 210, [p[0], p[1], "#0d0d11"], { z: 8 }); fx(6, x, y, 170, 170, 260, p); if (n > 1) { bruit("coup", { f: .15 }); secoue(5); await dodo(75); } } setTimeout(() => e.retour(), 230 * rap()); },
    async pied(A, F, p, t, M) { return J.charge(A, F, p, t, M); },
    async charge(A, F, p, t, M) { const B = F[0], e = elan(A, B, .74, 230); bruit("elan"); for (let i = 0; i < 7; i++) grain({ x: A.x + (B.x - A.x) * i * .1, y: A.b - 4 + (B.b - A.b) * i * .1, vy: -40, dl: 80 + i * 18, d: 380, s: 9, s2: 2, c: "#e9e4d8" }); await dodo(215); if (t) { if (t === 9) fx(7, B.x, B.y, 230, 230, 480, p); else if (t === 12) F.forEach(b => fx(5, b.x, b.y - b.h * .9, b.h * 2.4, 110, 260, p, { r: 1.57 })); else if (t === 14) fx(9, B.x, B.y, 230, 230, 480, p); else if (t === 10) gerbe(B.x, B.y, 20, 330, p, "goutte", { g: 600 }); else fx(6, B.x, B.y, 200, 200, 300, p); bruit(TSON[t], { v: .5 }); } setTimeout(() => e.retour(), 200 * rap()); },
    async vite(A, F, p, t) { const B = F[0]; bruit("elan"); A.i && bouge(A.i, [{ opacity: 1 }, { opacity: 0, offset: .1 }, { opacity: 0, offset: .7 }, { opacity: 1 }], 420); entre(3, A, B, 54, 230, ["#ffffff", p[0], p[1]], { z: 1 }); for (let i = 0; i < 8; i++) grain({ x: A.x + (B.x - A.x) * i / 8, y: A.y + (B.y - A.y) * i / 8, vy: al(-60, 60), dl: i * 10, d: 260, s: 6, s2: 1, f: "losange", c: p[i % 3] }); await dodo(150); },
    async tranche(A, F, p, t, M) { const B = F[0], e = elan(A, B, .66, 210), n = /doublehit|dualwingbeat|crosschop|crosspoison|nightslash|xscissor/.test(M.id) ? 2 : 1; bruit("elan"); await dodo(190); bruit("tranche"); fx(8, B.x, B.y, 270, 190, 300, [p[0], p[1], p[2]], { r: -.7 }); fx(8, B.x, B.y, 250, 170, 300, ["#ffffff", p[0], p[1]], { r: n > 1 ? 2.4 : -.55, dl: 60 }); if (n > 1) bruit("tranche", { dl: 60 }); setTimeout(() => e.retour(), 220 * rap()); await dodo(70); },
    async croc(A, F, p, t) { const B = F[0], e = elan(A, B, .7, 220); bruit("elan"); await dodo(190); grain({ x: B.x, y: B.y, f: "crocs", d2: 1, s: 62, d: 340, c: "#ffffff" }); await dodo(130); bruit("croc"); if (t === 9) fx(7, B.x, B.y, 200, 200, 400, p); if (t === 12) fx(5, B.x, B.y, 220, 100, 260, p); if (t === 14) fx(9, B.x, B.y, 190, 190, 400, p); setTimeout(() => e.retour(), 160 * rap()); },
    async jet(A, F, p, t) { pousse(A); bruit(TSON[t]); F.forEach(b => { const a = tete(A, b); entre(t === 10 ? 2 : 1, a, b, t === 10 ? 92 : 150, 780, p, { l: 1.12 }); for (let i = 0; i < 16; i++) { const d = al(.3, .45); grain({ x: a.x, y: a.y, vx: (b.x - a.x + al(-40, 40)) / d, vy: (b.y - a.y + al(-40, 40)) / d, dl: i * 26, d: d * 1000, s: al(2, 5), s2: al(3, 8), f: FORME[t], c: p[i % 3], r: Math.atan2(b.y - a.y, b.x - a.x) + 1.57 }); } }); await dodo(430); },
    async nuee(A, F, p, t, M) { pousse(A); bruit(TSON[t]); const f = FORME[t] === "anneau" ? "etoile" : FORME[t]; F.forEach(b => { for (let i = 0; i < 26; i++) { const d = al(.3, .46), s = al(-60, 60); grain({ x: A.x, y: A.y, dl: i * 14, d: d * 1000, s: al(5, 9), s2: al(7, 13), f, c: p[i % 3], vr: al(-12, 12), v: u => [A.x + (b.x - A.x) * u + Math.sin(u * 3.14) * s, A.y + (b.y - A.y) * u - Math.sin(u * 3.14) * (30 + Math.abs(s) * .6)] }); } }); await dodo(420); },
    async rayon(A, F, p, t, M) { const gros = M.basePower >= 100; if (gros) { voile("rgba(6,6,16,.62)", 1150); fx(18, A.x, A.y - A.h * .1, 170, 170, 400, p); bruit("charge"); cadre(A.x, A.y, 1.1, 1100, .3); await dodo(360); } pousse(A); bruit("rayon"); bruit(TSON[t]); F.forEach(b => { const a = tete(A, b); entre(3, a, b, gros ? 170 : 84, 620, p, { l: 1.1 }); fx(6, a.x, a.y, 150, 150, 260, p); for (let i = 0; i < 12; i++) gerbe(b.x, b.y, 2, 280, p, t === 14 ? "losange" : "eclat", { dl: 90 + i * 34 }); }); secoue(gros ? 7 : 3); await dodo(330); },
    async orbe(A, F, p, t, M) { const a0 = { ...A, y: A.y - A.h * .15 }, lune = M.id === "moonblast"; bruit("charge"); if (M.basePower >= 100 || lune) voile("rgba(8,6,20,.5)", 1050); fx(18, a0.x, a0.y, 120, 120, 260, p); await dodo(230); pousse(A); bruit(TSON[t]); F.forEach(b => { const a = tete(A, b), z = M.basePower >= 100 ? 150 : 112; fx(4, a.x, a.y, z, z, 400, p, { v: u => [a.x + (b.x - a.x) * u * u, a.y + (b.y - a.y) * u * u - Math.sin(u * 3.14) * 46, .6 + .5 * u] }); for (let i = 0; i < 12; i++) grain({ x: a.x + (b.x - a.x) * (i / 12) ** 2, y: a.y + (b.y - a.y) * (i / 12) ** 2 - Math.sin(i / 12 * 3.14) * 46, dl: i * 32, d: 320, s: al(6, 12), s2: 1, c: p[i % 3], vy: al(-20, 40) }); }); await dodo(385); F.forEach(b => fx(t === 7 || t === 16 ? 19 : 7, b.x, b.y, 240, 240, 520, p)); },
    async foudre(A, F, p, t, M) { const g = M.basePower >= 90; if (g) voile("rgba(4,6,22,.6)", 900); pousse(A); await dodo(110); bruit("foudre"); F.forEach(b => { for (let i = 0; i < (g ? 4 : 2); i++) { const x = b.x + al(-46, 46), h = b.b + 30; fx(5, (x + b.x) / 2, h / 2 - 10, h, 190, 230, p, { r: Math.atan2(h, b.x - x), dl: i * 85, z: g ? 1.1 : .75 }); } fx(6, b.x, b.b, 300, 90, 420, p, { dl: 110 }); for (let i = 0; i < 5; i++) fx(5, b.x + al(-50, 50), b.y + al(-50, 50), 110, 50, 170, p, { r: al(0, 6), dl: 140 + i * 50, z: .8 }); }); secoue(g ? 9 : 4); if (g) image(50); await dodo(g ? 330 : 240); },
    async arc(A, F, p, t) { pousse(A); bruit("foudre"); F.forEach(b => { const a = tete(A, b); entre(5, a, b, 150, 380, p, { z: 1.1 }); entre(5, a, b, 100, 320, p, { z: .6, dl: 50 }); }); await dodo(260); },
    async seisme(A, F, p, t) { const y = A.i && bouge(A.i, [{ transform: "translateY(0)" }, { transform: "translateY(-46px)", offset: .45 }, { transform: "translateY(0) scale(1.1,.86)", offset: .8 }, { transform: "none" }], 420); await dodo(300); bruit("seisme"); secoue(17); setTimeout(() => secoue(11), 260 * rap()); fx(6, A.x, A.b, 700, 170, 620, p); F.forEach(b => { fx(16, b.x, b.b - 4, 460, 150, 1000, ["#ffe2a0", p[1], "#24130a"]); for (let i = 0; i < 20; i++) grain({ x: b.x + al(-90, 90), y: b.b + al(-8, 8), vx: al(-50, 50), vy: al(-460, -170), g: 1050, dl: al(0, 260), d: al(520, 860), s: al(5, 13), s2: 4, f: "roc", c: p[i % 3], vr: al(-7, 7) }); fx(10, b.x, b.b - 16, 380, 130, 900, ["#f1dfc0", "#b98f5c", "#6b4a28"], { dl: 90 }); }); await dodo(420); },
    async pilier(A, F, p, t) { pousse(A); await dodo(90); const roc = t === 5; bruit(roc ? "roc" : TSON[t]); F.forEach(b => { fx(16, b.x, b.b - 2, 260, 90, 800, [p[0], p[1], p[2]]); if (roc || t === 14) for (let i = 0; i < 7; i++) { const x = b.x + (i - 3) * 24, h = al(60, 120) * (1 - Math.abs(i - 3) * .16); grain({ x, y: b.b, f: "pic", s: h, s2: h, d: 640, dl: Math.abs(i - 3) * 26, c: p[i % 2 ? 1 : 0], c2: p[2], r: (i - 3) * .13, v: u => [x, b.b + 8 + h * (1 - Math.sin(Math.min(1, u * 4) * 1.57) * (u > .8 ? (1 - u) / .2 : 1))] }); } else fx(t === 10 ? 2 : 1, b.x, b.b - 120, 280, 170, 700, p, { r: -1.57 }); gerbe(b.x, b.b, 16, 420, p, roc ? "roc" : FORME[t], { a: -1.57, e: .8, g: 700 }); }); secoue(8); await dodo(260); },
    async chute(A, F, p, t, M) { pousse(A); const met = M.id === "dracometeor" || t === 15; if (met) { voile("rgba(10,4,30,.66)", 1500); bruit("dragon"); await dodo(200); } F.forEach(b => { for (let i = 0; i < (met ? 6 : 7); i++) { const x = b.x + al(-70, 70), dl = i * (met ? 90 : 60); if (met) { const x0 = x + 230, y0 = -90, y1 = b.b - al(0, 40); fx(4, 0, 0, 96, 96, 330, p, { dl, v: u => [x0 + (x - x0) * u, y0 + (y1 - y0) * u, 1] }); fx(1, (x0 + x) / 2, (y0 + y1) / 2, Math.hypot(x - x0, y1 - y0), 90, 400, p, { dl, r: Math.atan2(y1 - y0, x - x0) }); fx(7, x, y1, 210, 210, 520, p, { dl: dl + 320 }); bruit("coup", { dl: dl + 320, f: .5 }); } else { grain({ x, y: -30, vy: (b.b - 10) / .36, dl, d: 380, s: al(15, 27), f: "roc", c: p[i % 3], vr: al(-6, 6) }); fx(10, x, b.b - 8, 130, 60, 460, GRIS, { dl: dl + 350 }); } } }); if (!met) bruit("roc", { dl: 330 }); await dodo(met ? 560 : 430); secoue(met ? 13 : 7); if (met) await dodo(170); },
    async vague(A, F, p, t) { const B = F[0], d = B.x > A.x; bruit("vague"); cadre(B.x, B.y, 1.06, 1300, .75); fx(12, A.W / 2, A.H * .54, A.W * 1.15, A.H * .92, 1150, ["#ffffff", p[1], p[2]], { r: 0, v: d ? null : () => [A.W / 2, A.H * .54, 1] }); for (let i = 0; i < 26; i++) grain({ x: A.W * al(.05, .95), y: A.H * al(.35, .7), vx: al(60, 260), vy: al(-260, -90), g: 700, dl: 180 + i * 24, d: 620, s: al(3, 8), s2: 2, f: "goutte", c: p[i % 2], r: 1 }); await dodo(620); secoue(9); },
    async tornade(A, F, p, t) { pousse(A); bruit("vent"); if (t !== 2) bruit(TSON[t]); F.forEach(b => { fx(11, b.x, b.b - b.h * .85, 230, b.h * 2 + 40, 980, p); const f = t === 11 ? "feuille" : t === 14 ? "losange" : t === 9 ? "flamme" : "lame"; for (let i = 0; i < 26; i++) { const o = al(0, 6.28), h = al(0, b.h * 1.7); grain({ f, s: al(4, 8), s2: 3, dl: i * 18, d: 620, c: p[i % 3], vr: 9, v: u => [b.x + Math.cos(o + u * 11) * (24 + h * .42), b.b - h - u * 46 + Math.sin(o + u * 11) * 12] }); } }); await dodo(560); },
    async blizzard(A, F, p, t) { pousse(A); bruit("vent"); bruit("glace"); voile("rgba(190,225,250,.4)", 1000); [.2, .5, .78].forEach((y, i) => fx(2, A.W / 2, A.H * y, A.W * 1.3, A.H * .3, 820, ["#ffffff", "#d5f3ff", "#7fc4e6"], { dl: i * 90, r: .06 })); for (let i = 0; i < 60; i++) grain({ x: -20 + al(0, A.W * .3), y: al(0, A.H), vx: al(700, 1300), vy: al(-50, 120), dl: i * 9, d: 620, s: al(2, 7), f: i % 3 ? "rond" : "losange", c: p[i % 2], vr: 6 }); await dodo(380); F.forEach(b => fx(9, b.x, b.y, 270, 270, 640, p)); bruit("glace"); await dodo(60); },
    async cristaux(A, F, p) { pousse(A); bruit("glace"); F.forEach(b => { for (let i = 0; i < 9; i++) grain({ x: A.x, y: A.y, dl: i * 26, d: 260, s: 10, s2: 12, f: "losange", c: p[i % 3], r: 0, vr: 0, v: u => [A.x + (b.x - A.x) * u, A.y + (b.y - A.y) * u + (i - 4) * 12 * u] }); }); await dodo(270); F.forEach(b => fx(9, b.x, b.y, 220, 220, 520, p)); await dodo(40); },
    async psy(A, F, p, t, M) { if (M.basePower >= 90) voile("rgba(40,4,44,.5)", 1000); bruit("psy"); fx(17, A.x, A.y, 190, 190, 420, p, { z: 16 }); await dodo(200); F.forEach(b => { fx(17, b.x, b.y, 330, 330, 780, p, { z: 22 }); if (b.i) bouge(b.i, [0, 1, -1, 1, -1, 0].map(x => ({ transform: `translateY(${-14 * Math.abs(x)}px) skewX(${x * 9}deg)` })), 620); }); await dodo(430); },
    async onde(A, F, p, t, M) { pousse(A); bruit(M.flags.sound ? "son" : TSON[t]); const a = { ...A }; F.forEach(b => { for (let i = 0; i < 4; i++) fx(6, 0, 0, 230, 230, 520, p, { dl: i * 85, v: u => [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, .35 + .9 * u] }); }); if (M.flags.sound) for (let i = 0; i < 9; i++) grain({ x: A.x, y: A.y, vx: al(-60, 240) * Math.sign(F[0].x - A.x), vy: al(-220, -30), dl: i * 45, d: 620, s: 8, f: "note", c: p[i % 3], vr: 1 }); await dodo(470); },
    async noire(A, F, p, t) { bruit("tenebre"); voile("rgba(4,0,8,.55)", 900); fx(19, A.x, A.y, 200, 200, 420, p); await dodo(210); F.forEach(b => { fx(19, b.x, b.y, 320, 320, 720, p); fx(6, b.x, b.y, 340, 340, 520, p, { dl: 230 }); }); await dodo(330); },
    async eclat(A, F, p, t) { bruit(TSON[t]); voile("rgba(255,240,250,.4)", 700); fx(14, A.x, A.y, 260, 260, 420, p, { z: 11 }); await dodo(190); F.forEach(b => { fx(14, b.x, b.y, 250, 250, 420, p, { z: 13 }); gerbe(b.x, b.y, 20, 300, p, "etoile"); for (let i = 0; i < 5; i++) fx(14, b.x + al(-70, 70), b.y + al(-70, 70), 80, 80, 260, p, { z: 4, dl: 60 + i * 55 }); }); await dodo(240); },
    async etoilefeu(A, F, p, t) { voile("rgba(24,4,2,.55)", 1000); fx(18, A.x, A.y, 160, 160, 320, p); bruit("charge"); await dodo(280); pousse(A); bruit("feu"); F.forEach(b => { const a = tete(A, b); fx(4, 0, 0, 130, 130, 320, p, { v: u => [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, .7 + .5 * u] }); }); await dodo(300); F.forEach(b => { for (let i = 0; i < 5; i++) { const g = -1.57 + i * 1.2566; fx(1, b.x + Math.cos(g) * 64, b.y + Math.sin(g) * 64, 160, 86, 620, p, { r: g }); } fx(7, b.x, b.y, 190, 190, 620, p); }); },
    async explosion(A, F, p, t, M) { const boum = /explosion|selfdestruct|mindblown|mistyexplosion/.test(M.id); if (boum) { if (A.i) bouge(A.i, [{ filter: "none" }, { filter: "brightness(4)" }, { filter: "none" }, { filter: "brightness(6)" }], 420); bruit("charge"); await dodo(380); } bruit(boum ? "explosion" : "son"); fx(7, A.x, A.y, 760, 760, 900, boum ? PAL[9] : p); fx(6, A.x, A.y, 1100, 1100, 700, p); secoue(18); if (boum) image(90); await dodo(260); },
    async drain(A, F, p, t) { pousse(A); bruit("plante"); F.forEach(b => { fx(17, b.x, b.y, 190, 190, 620, p, { z: -16 }); for (let i = 0; i < 20; i++) { const o = al(-70, 70); grain({ f: "rond", s: al(5, 9), s2: 3, dl: 120 + i * 24, d: 420, c: p[i % 3], v: u => [b.x + (A.x - b.x) * u + Math.sin(u * 3.14) * o, b.y + (A.y - b.y) * u + Math.sin(u * 3.14) * o * .6] }); } }); await dodo(360); },
    async lames(A, F, p, t) { pousse(A); bruit("vent"); F.forEach(b => { for (let i = 0; i < 4; i++) fx(8, 0, 0, 150, 90, 330, p, { dl: i * 70, r: Math.atan2(b.y - A.y, b.x - A.x) + 1.57, v: u => [A.x + (b.x - A.x) * u + (i % 2 ? 26 : -26), A.y + (b.y - A.y) * u, .8 + .5 * u] }); }); bruit("tranche", { dl: 260 }); await dodo(420); }
  };
  const SIG = { earthquake: "seisme", bulldoze: "seisme", magnitude: "seisme", landswrath: "seisme", thousandwaves: "seisme", highhorsepower: "seisme", stompingtantrum: "seisme", sandsearstorm: "tornade", earthpower: "pilier", precipiceblades: "pilier", stoneedge: "pilier", blastburn: "pilier", lavaplume: "pilier", geyser: "pilier", frenzyplant: "pilier", scorchingsands: "pilier", diamondstorm: "chute", rockslide: "chute", rocktomb: "chute", ancientpower: "chute", powergem: "eclat", headlongrush: "charge", surf: "vague", muddywater: "vague", waterspout: "vague", sparklingaria: "onde", hydropump: "jet", hydrocannon: "rayon", originpulse: "rayon", steameruption: "jet", snipeshot: "rayon", thunder: "foudre", thunderbolt: "foudre", wildboltstorm: "foudre", fusionbolt: "foudre", boltstrike: "foudre", thundercage: "foudre", discharge: "foudre", voltswitch: "arc", thundershock: "arc", chargebeam: "arc", electroweb: "arc", zapcannon: "orbe", electroball: "orbe", risingvoltage: "foudre", dracometeor: "chute", dragonenergy: "chute", spacialrend: "lames", roaroftime: "rayon", dynamaxcannon: "rayon", eternabeam: "rayon", fireblast: "etoilefeu", inferno: "etoilefeu", magmastorm: "tornade", firespin: "tornade", eruption: "chute", heatwave: "tornade", fusionflare: "etoilefeu", blueflare: "etoilefeu", mindblown: "explosion", burningjealousy: "pilier", blizzard: "blizzard", icywind: "blizzard", glaciate: "blizzard", powdersnow: "blizzard", sheercold: "blizzard", icebeam: "rayon", freezedry: "cristaux", iciclecrash: "chute", iciclespear: "cristaux", iceshard: "cristaux", tripleaxel: "charge", hurricane: "tornade", bleakwindstorm: "tornade", springtidestorm: "tornade", twister: "tornade", gust: "tornade", airslash: "lames", aircutter: "lames", psychocut: "lames", razorleaf: "nuee", leafstorm: "tornade", petalblizzard: "tornade", leaftornado: "tornade", magicalleaf: "nuee", solarbeam: "rayon", solarblade: "tranche", gigadrain: "drain", megadrain: "drain", absorb: "drain", paraboliccharge: "drain", oblivionwing: "rayon", energyball: "orbe", shadowball: "orbe", focusblast: "orbe", aurasphere: "orbe", mistball: "orbe", lusterpurge: "rayon", moonblast: "orbe", electrodrift: "charge", weatherball: "orbe", sludgebomb: "orbe", sludgewave: "vague", gunkshot: "orbe", acidspray: "jet", venoshock: "nuee", malignantchain: "nuee", pyroball: "orbe", dragonpulse: "rayon", dragonbreath: "jet", clangingscales: "onde", hyperbeam: "rayon", triattack: "rayon", hypervoice: "onde", boomburst: "explosion", bugbuzz: "onde", overdrive: "onde", explosion: "explosion", selfdestruct: "explosion", mistyexplosion: "explosion", flashcannon: "rayon", steelbeam: "rayon", makeitrain: "nuee", doomdesire: "chute", darkpulse: "noire", nightdaze: "noire", fierywrath: "noire", hyperspacefury: "noire", dazzlinggleam: "eclat", fleurcannon: "rayon", lightofruin: "rayon", judgment: "chute", swift: "nuee", moongeistbeam: "rayon", hex: "noire", shadowforce: "charge", poltergeist: "nuee", closecombat: "poing", superpower: "poing", outrage: "poing", thrash: "poing", quickattack: "vite", extremespeed: "vite", aquajet: "vite", machpunch: "vite", bulletpunch: "vite", shadowsneak: "vite", accelerock: "vite", suckerpunch: "vite", jetpunch: "vite", vacuumwave: "orbe", thousandarrows: "chute", dragondarts: "nuee", secretsword: "tranche", watershuriken: "nuee", photongeyser: "rayon", thunderouskick: "charge", terastarstorm: "rayon", terablast: "rayon", meteorbeam: "rayon", hydrosteam: "jet", signalbeam: "rayon", psybeam: "rayon", aurorabeam: "rayon", bubblebeam: "nuee", bubble: "nuee", seedbomb: "chute", bulletseed: "nuee" };
  const SPE = ["onde", "orbe", "tornade", "orbe", "pilier", "eclat", "onde", "orbe", "rayon", "jet", "jet", "nuee", "foudre", "psy", "cristaux", "rayon", "noire", "eclat", "rayon"], PHY = { 4: "seisme", 5: "chute", 14: "cristaux", 2: "lames" };
  const lance = async (M, t, A, F) => {
    if (vite() || calme.matches || !A) return dodo(250);
    const p = PAL[t] || PAL[0], B = F[0];
    pan = 0;
    if (M.category === "Status") return statut(M, t, A, B, p);
    if (!B || B.x === A.x && B.y === A.y) return dodo(200);
    const f = M.flags, k = SIG[M.id] || (M.category === "Physical" && f.contact ? f.slicing ? "tranche" : f.bite ? "croc" : f.punch ? "poing" : "charge" : M.category === "Physical" ? PHY[t] || "nuee" : f.sound ? "onde" : SPE[t]);
    if ((M.basePower >= 90 || ["seisme", "vague", "chute"].includes(k)) && !["rayon", "vague"].includes(k)) cadre((A.x + B.x * 2) / 3, (A.y + B.y * 2) / 3, 1.07, 1200, .72);
    await J[k](A, F, p, t, M);
  };
  const statut = async (M, t, A, B, p) => {
    const id = M.id, vers = B && B.x !== A.x && M.target !== "self";
    if (/protect|detect|shield|guard|bunker|bulwark|obstruct|silktrap|endure/.test(id)) { bruit("bouclier"); fx(15, A.x, A.y, A.h * 2.1, A.h * 2.1, 620, VERT); return dodo(420); }
    if (/reflect|lightscreen|auroraveil|safeguard|mist$/.test(id)) { bruit("bouclier"); fx(15, A.x, A.y, A.h * 3, A.h * 2.2, 900, p); return dodo(560); }
    if (/recover|roost|softboiled|synthesis|moonlight|morningsun|slackoff|wish|rest$|healpulse|healbell|aromatherapy|milkdrink|shoreup|strengthsap|lifedew|junglehealing|lunarblessing|healorder/.test(id)) { bruit("soin"); fx(20, A.x, A.y - 10, A.h * 1.5, A.h * 2, 820, VERT); return dodo(420); }
    if (/stealthrock|spikes|stickyweb/.test(id)) { const y = B || A, d = B ? B : { x: A.W * .72, b: A.H * .54 }; bruit(id === "stealthrock" ? "roc" : "plante"); for (let i = 0; i < 9; i++) { const x = d.x + (i - 4) * 24; grain({ f: id === "stealthrock" ? "roc" : "losange", s: 7, s2: 13, dl: i * 34, d: 620, c: p[i % 3], vr: 7, v: u => { const w = Math.min(1, u * 1.5); return [A.x + (x - A.x) * w, A.y + (d.b - A.y) * w - Math.sin(w * 3.14) * 120]; } }); } return dodo(620); }
    if (/trickroom|wonderroom|magicroom|gravity/.test(id)) { bruit("psy"); voile("rgba(30,10,60,.5)", 1200); fx(17, A.W / 2, A.H / 2, A.W * 1.3, A.W * 1.3, 1100, p, { z: 20 }); return dodo(700); }
    if (id === "willowisp") { bruit("feu"); for (let i = 0; i < 3; i++) if (vers) fx(4, 0, 0, 62, 62, 620, ["#ffffff", "#8f7bff", "#3b1f8a"], { dl: i * 70, v: u => [A.x + (B.x - A.x) * u + Math.cos(u * 9 + i * 2.1) * 40 * (1 - u), A.y + (B.y - A.y) * u + Math.sin(u * 9 + i * 2.1) * 40 * (1 - u), 1] }); return dodo(720); }
    if (/thunderwave|electricterrain|charge$/.test(id)) { bruit("foudre"); if (vers) { entre(5, A, B, 110, 420, p, { z: .8 }); for (let i = 0; i < 6; i++) fx(5, B.x + al(-40, 40), B.y + al(-40, 40), 100, 46, 180, p, { r: al(0, 6), dl: 160 + i * 60, z: .8 }); } else fx(6, A.x, A.b, 620, 150, 620, p); return dodo(560); }
    if (/roar|whirlwind|tailwind|defog|hail|snowscape|chillyreception|sandstorm/.test(id)) { bruit("vent"); for (let i = 0; i < 40; i++) grain({ x: -20, y: al(0, A.H * .9), vx: al(800, 1500), vy: al(-30, 60), dl: i * 14, d: 700, s: al(3, 8), f: "lame", c: p[i % 3] }); return dodo(620); }
    if (/sunnyday|raindance/.test(id)) { bruit(id[0] === "s" ? "feu" : "eau"); fx(14, A.W * .5, A.H * .16, 260, 260, 800, p, { z: 12 }); return dodo(560); }
    if (/toxic$|poisongas|poisonpowder|sleeppowder|spore|stunspore|powder$|smokescreen|cottonspore/.test(id) && vers) { bruit("poison"); for (let i = 0; i < 26; i++) grain({ x: B.x + al(-60, 60), y: B.y - B.h * .9 + al(-20, 20), vx: al(-20, 20), vy: al(60, 150), dl: i * 20, d: 640, s: al(3, 8), f: i % 2 ? "bulle" : "rond", c: p[i % 3] }); fx(10, B.x, B.y, 240, 200, 900, p); return dodo(700); }
    if (/swordsdance|honeclaws|sharpen/.test(id)) { bruit("tranche"); bruit("tranche", { dl: 160 }); for (let i = 0; i < 6; i++) grain({ f: "lame", s: 26, s2: 20, d: 720, c: i % 2 ? "#fff" : "#9cc7d6", vr: 9, v: u => [A.x + Math.cos(i * 1.047 + u * 8) * 74, A.y + Math.sin(i * 1.047 + u * 8) * 30 - 20] }); return dodo(620); }
    if (/dragondance|quiverdance|shellsmash|victorydance|shiftgear|geomancy|clangoroussoul|noretreat|bulkup|coil|workup|howl/.test(id)) { bruit(TSON[t]); fx(19, A.x, A.y, A.h * 2.4, A.h * 2.4, 760, p); fx(20, A.x, A.y - 10, A.h * 1.5, A.h * 2.1, 820, p, { dl: 120 }); return dodo(620); }
    if (/calmmind|nastyplot|cosmicpower|meditate|trick$|switcheroo|hypnosis|sing$|yawn|confuseray|metronome/.test(id)) { bruit("psy"); fx(17, vers ? B.x : A.x, vers ? B.y : A.y, 250, 250, 780, p, { z: 14 }); return dodo(600); }
    if (/substitute|minimize|doubleteam/.test(id)) { bruit("elan"); fx(10, A.x, A.y, 230, 200, 700, GRIS); return dodo(420); }
    if (vers) { bruit(TSON[t]); for (let i = 0; i < 16; i++) grain({ dl: i * 20, d: 470, s: al(4, 8), f: ["anneau", "eclat"].includes(FORME[t]) ? "etoile" : FORME[t], c: p[i % 3], vr: 7, v: u => [A.x + (B.x - A.x) * u, A.y + (B.y - A.y) * u + Math.sin(u * 6.28 + i) * 18] }); await dodo(480); fx(17, B.x, B.y, 190, 190, 460, p, { z: -18 }); return dodo(200); }
    bruit(TSON[t]); fx(20, A.x, A.y - 10, A.h * 1.5, A.h * 2, 780, p); fx(6, A.x, A.b - 4, 240, 70, 480, p);
    return dodo(520);
  };

  let cadreYt = null, au = null, joue = "", garde = 0, etat = -1, liste = [];
  const cmd = (f, a) => { if (cadreYt && cadreYt.contentWindow) cadreYt.contentWindow.postMessage(JSON.stringify({ event: "command", func: f, args: a || [] }), "*"); };
  const niveau = () => { cmd("setVolume", [S.vm]); if (au) au.volume = Math.min(1, (S.vm / 100) ** 1.4 * .8); };
  addEventListener("message", e => {
    if (!cadreYt || e.source !== cadreYt.contentWindow || typeof e.data !== "string") return;
    let d; try { d = JSON.parse(e.data); } catch (x) { return; }
    if (d.event === "onReady" || d.event === "initialDelivery") niveau();
    const s = d.info && typeof d.info === "object" ? d.info.playerState : d.event === "onStateChange" ? d.info : undefined;
    if (s === undefined || s === null) { if (d.event === "onError") secours(); return; }
    etat = s;
    if (s === 1) { clearTimeout(garde); niveau(); }
    if (s === 0) { cmd("seekTo", [0, true]); cmd("playVideo"); }
  });
  const secours = () => { clearTimeout(garde); if (!joue || !liste.length) return; if (cadreYt) cadreYt.remove(); cadreYt = null; au = au || new Audio(); au.loop = true; au.src = liste[0]; liste = liste.slice(1).concat(liste[0]); niveau(); au.play().catch(() => addEventListener("pointerdown", () => { if (joue && au.src) au.play().catch(() => {}); }, { once: true })); };
  const stop = () => { clearTimeout(garde); joue = ""; etat = -1; if (cadreYt) cadreYt.remove(); cadreYt = null; if (au) au.pause(); };
  const piste = (id, hote, plan) => {
    if (joue === id && (cadreYt && cadreYt.isConnected || au && !au.paused)) return;
    stop(); joue = id; liste = plan;
    cadreYt = document.createElement("iframe");
    cadreYt.title = "Musique du combat"; cadreYt.allow = "autoplay; encrypted-media"; cadreYt.className = "ytb";
    cadreYt.src = "https://www.youtube-nocookie.com/embed/" + id + "?enablejsapi=1&autoplay=1&loop=1&playlist=" + id + "&playsinline=1&rel=0" + (/^http/.test(location.origin) ? "&origin=" + encodeURIComponent(location.origin) : "");
    cadreYt.onload = () => { if (cadreYt && cadreYt.contentWindow) { cadreYt.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*"); ["onStateChange", "onError", "onReady"].forEach(x => cmd("addEventListener", [x])); cmd("playVideo"); niveau(); } };
    hote.replaceChildren(cadreYt);
    garde = setTimeout(() => { if (etat !== 1) secours(); }, 9000);
  };

  return { fx, grain, gerbe, al, bruit, lance, choc, secoue, cadre, voile, image, PAL, VIF, GRIS, VERT, TSON, piste, stop, niveau, etat: () => ({ joue, etat, yt: !!cadreYt, mp3: au && !au.paused ? au.src : "" }), gl: () => init(), J, SIG };
};
EFFETS.zik = `GIn8_Q27WFY|Amaryllis|Rubis Oméga, Saphir Alpha|3|celeste
UDFWznA_L2k|Pierre Rochard|Rubis Oméga, Saphir Alpha|3|cimes
LaAGsbtETIg|Pierre Rochard|Rubis, Saphir, Émeraude|3|cimes
rXefFHRgyE0|Cynthia|Diamant, Perle, Platine|4|cimes
O0ajBL15Knk|N, dernier combat|Noir, Blanc|5|
LEbLAFHo5Ts|Ghetis|Noir, Blanc|5|
VxV0eDM-TUw|Ghetis|Noir 2, Blanc 2|5|
G1kHPeGqSw8|Iris|Noir 2, Blanc 2|5|
SYTS2sJWcIs|Red et Peter|HeartGold, SoulSilver|2|cimes
NFTemk99fLU|Ultra-Necrozma|Ultra-Soleil, Ultra-Lune|7|distorsion
RJKIrqO1Zas|Champions d'arène de Kanto|Rouge, Bleu, Jaune|1|
nXgAj5KdAC0|Maître de Kanto|Rouge, Bleu, Jaune|1|
Fupfr_eVLPo|Dresseurs de Kanto|Rouge, Bleu, Jaune|1|
-4vpdkEkup8|Blue|Rouge Feu, Vert Feuille|1|
Jxk9DqdYsJ4|Red|Or, Argent, Cristal|2|
fQagkch0yWU|Champions de Kanto|HeartGold, SoulSilver|2|
U730ft9yESk|Meneurs de Zone|Émeraude|3|
r2BWx32tXXo|Groudon et Kyogre|Rubis, Saphir, Émeraude|3|volcan
9sX_54hHcEE|Timmy|Rubis Oméga, Saphir Alpha|3|
5V0kzLYkYTM|Primo-Groudon et Primo-Kyogre|Rubis Oméga, Saphir Alpha|3|volcan
_jXNiy68kIM|Rayquaza|Rubis Oméga, Saphir Alpha|3|celeste
azjEe8oVh3Y|Deoxys|Rubis Oméga, Saphir Alpha|3|celeste
jKVrB60klMY|Dialga et Palkia|Diamant, Perle|4|cimes
496Lu7Vjl8s|Dialga et Palkia|Diamant Étincelant, Perle Scintillante|4|
iy4WUVI7Lrw|Giratina|Platine|4|distorsion
SE5dBmWml34|Hélio|Diamant, Perle, Platine|4|
ZuXI7qcNsHQ|Arceus|Diamant, Perle, Platine|4|celeste
SSDnyVq0kao|Meneurs de Zone|Platine|4|
osBuSrEho-U|Reshiram et Zekrom|Noir, Blanc|5|
2FN2EfesYR0|Nikolaï|Noir 2, Blanc 2|5|
llnXhrCn9Yo|Conseil 4 d'Unys|Noir, Blanc|5|
gFRw4tSDnjs|Champions d'Unys|Noir, Blanc|5|
06xfilsKkR4|Champions d'Unys|Noir 2, Blanc 2|5|
22EJRAU4IGM|Xerneas et Yveltal|X, Y|6|
LIsIdfNTC0M|Lysandre|X, Y|6|
xpgQa-TOk0M|Dianthéa|X, Y|6|
zQzl9_ja99s|Champions de Kalos|X, Y|6|
nD9NHjiEsYE|Ho-Oh|HeartGold|2|cerisiers
WnaVTcUDQMA|Elsa-Mina|Soleil, Lune|7|
REC7daXbjho|Guzma|Soleil, Lune|7|neon
mDLj143lxVk|Gladio|Soleil, Lune|7|
E4qdUsfuhh0|Ultra-Chimères|Soleil, Lune|7|distorsion
37riOeCnnpQ|Solgaleo et Lunala|Soleil, Lune|7|
TNZ7gllxeZs|Red et Blue|Soleil, Lune|7|
cKr616BOslU|Gardiens d'Alola|Soleil, Lune|7|plage
bUG_NS0xqSY|Tarak|Épée, Bouclier|8|
YogtSeb_O9s|Rosemary|Épée, Bouclier|8|neon
hcV6xVukj60|Champions de Galar|Épée, Bouclier|8|
FvrPBOWZRKY|Éthernatos|Épée, Bouclier|8|
0yqm7vrCp-g|Percupio|Légendes Arceus|8|celeste
Hs2i81noxnw|Menzi|Écarlate, Violet|9|
pTj1v1sAYXQ|Professeurs Olim et Turum|Écarlate, Violet|9|
yUw36wY8fMw|Pania|Écarlate, Violet|9|
uRbDCEJ23WI|Team Star|Écarlate, Violet|9|neon
ZWjev4CwBnY|Pepper|Écarlate, Violet|9|
t3ZVveJK9lU|Kassis|Le Disque Indigo|9|
3Py1MtAECV0|Zone Zéro|Écarlate, Violet|9|abysses
kAHHFc-gIeI|Miror B.|Pokémon Colosseum|3|desert
6XkhPGPdsD4|Commandants Ombre|Pokémon XD|3|
bPGuiZ48PbA|Dialga primal|Donjon Mystère|4|distorsion`.split("\n").map(l => { const [id, n, j, g, d] = l.split("|"); return { id, n, j, g: +g, d }; });
