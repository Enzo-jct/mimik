window.GACHA = K => {
  const { RG, garde, PKI, P, RACINES, rare, force0, fiche0, debloque, esp, esc, de1, TYE, TYX, tyr, gros, art, im, nP, bruit, crie, CALME, HAS, redessine } = K;
  const hache = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
  const des = g => { let a = g; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const melange = (l, r) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jour = () => new Date().toLocaleDateString("sv"), ids = RACINES.map(p => p.id), R5 = ids.filter(rare), R4 = ids.filter(k => !rare(k) && force0(k) >= 525), R3 = ids.filter(k => !rare(k) && force0(k) < 525);
  const MAX5 = 50, TAUX = [.03, .17], DOU = { 3: 3, 4: 8, 5: 25 }, COL = { 3: "#ffeccb", 4: "#5fb0ff", 5: "#ffcb05" };
  const local = () => Date.now() - new Date().getTimezoneOffset() * 6e4, tranche = () => Math.floor(local() / 432e5), reste = () => (tranche() + 1) * 432e5 - local();
  const dans = x => { const m = Math.max(1, Math.ceil(x / 6e4)), h = Math.floor(m / 60); return h ? h + " h " + String(m % 60).padStart(2, "0") : m + " min"; };
  const banniere = (n = tranche()) => { const N = R5.length, k = melange(R5, des(hache("ordre" + Math.floor(n / N))))[n % N], r = des(hache("ban" + n)), ty = esp({ id: k }).types, l = melange(R4, r), m = l.filter(x => esp({ id: x }).types.some(t => ty.includes(t))); return { n, k, l: m.concat(l.filter(x => !m.includes(x))).slice(0, 3) }; };
  const solde = () => RG().gt - RG().gd, garantie = () => MAX5 - (RG().gd - RG().gp);
  const accueil = () => { const r = RG(); if (r.gc) return; r.gc = 1; r.gt += 10 + Object.values(r.rec).reduce((a, v) => a + Math.floor(v / 10), 0); garde(); };
  const tire = n => {
    const r = RG(), b = banniere(), o = [], own = R3.filter(fiche0);
    if (solde() < n) return o;
    for (let i = 0; i < n; i++) {
      r.gd++;
      const x = Math.random(), e = r.gd - r.gp >= MAX5 || x < TAUX[0] ? 5 : r.gd - r.g4 >= 10 || x < TAUX[1] ? 4 : 3, k = e === 5 ? b.k : e === 4 ? de1(Math.random() < .6 ? b.l : R4) : de1(own.length && Math.random() < .5 ? own : R3), c = Math.random() < (e === 5 ? .06 : .02), nv = !fiche0(k), q = nv ? 1 : DOU[e];
      if (e === 5) r.gp = r.gd; if (e > 3) r.g4 = r.gd;
      debloque({ k, a: de1(P.get(k).tal), c }, q, 1); o.push({ k, r: e, c, nv, b: q });
    }
    garde(1); return o;
  };

  const J = [["cap", 5, "Attrape 5 Pokémon"], ["cap", 10, "Attrape 10 Pokémon"], ["ko", 20, "Mets 20 adversaires K.O."], ["ko", 40, "Mets 40 adversaires K.O."], ["bos", 1, "Bats un boss"], ["bos", 3, "Bats 3 boss"], ["riv", 1, "Bats ton rival"], ["riv", 2, "Bats ton rival deux fois"], ["cha", 1, "Bats un champion"], ["evo", 2, "Fais évoluer 2 Pokémon"], ["evo", 5, "Fais évoluer 5 Pokémon"], ["ach", 4, "Achète 4 objets à la boutique"], ["vag", 15, "Passe 15 vagues"], ["vag", 30, "Passe 30 vagues"], ["type", 2, ""]];
  const auj = () => { const r = RG(), j = jour(); if (!r.mj || r.mj.j !== j) r.mj = { j, p: {}, f: {}, v: 0 }; return r.mj; };
  const missions = () => { const r = des(hache("mis" + jour())), o = []; for (const m of melange(J, r)) { if (o.length > 2) break; if (o.some(x => x.k === m[0])) continue; const t = Math.floor(r() * 18); o.push(m[0] === "type" ? { id: "t" + t, k: "t" + t, n: 2, t: "Attrape 2 Pokémon de type " + TYX[t][0], q: 2 } : { id: m[0] + m[1], k: m[0], n: m[1], t: m[2], q: 2 }); } return o; };
  const defi = () => { const r = des(hache("defi" + jour())), l = melange(R4.concat(R3.filter(k => force0(k) > 480)), r).slice(0, 3), g = melange(["a", "t", "y", "s", "e", "n"], r).slice(0, r() < .5 ? 1 : 2); return { l, ha: Object.fromEntries(g.map(k => [k, true])), g }; };
  const DEF = [[10, 1], [20, 2], [30, 3]], RGL = { a: "Attaques au hasard", t: "Talents au hasard", y: "Types au hasard", s: "Stats mélangées", e: "Évolutions au hasard", n: "Nuzlocke" };
  const mxR = (...k) => Math.max(0, ...(k.length ? k : Object.keys(RG().rec)).map(x => RG().rec[x] || 0)), st = k => (RG().st || {})[k] || 0;
  const SUC = { vag: ["Atteins la vague %", () => mxR(), [[10, 1], [30, 2], [50, 3], [75, 4], [100, 6], [150, 8], [200, 12], [300, 15]]], alp: ["Bats % alpha$", () => st("alp"), [[1, 3], [5, 6], [20, 12], [50, 20]]], cap: ["Attrape % Pokémon", () => st("cap"), [[10, 1], [50, 3], [150, 5], [400, 8]]], dex: ["Débloque % Pokémon de départ", () => ids.filter(fiche0).length, [[40, 2], [80, 3], [150, 5], [300, 8], [609, 20]]], bos: ["Bats % boss", () => st("bos"), [[3, 1], [15, 3], [50, 6]]], evo: ["Fais évoluer % Pokémon", () => st("evo"), [[5, 1], [30, 3], [100, 6]]], ch: ["Attrape % chromatique$", () => st("ch"), [[1, 2], [10, 5], [40, 8]]], fus: ["Fusionne % fois", () => st("fus"), [[1, 2], [10, 5]]], nuz: ["Atteins la vague % en Nuzlocke", () => mxR("rnz"), [[20, 2], [50, 6], [100, 12]]], coo: ["Atteins la vague % à plusieurs", () => mxR("rco"), [[10, 2], [30, 4], [50, 8]]], mys: ["Vis % rencontres", () => st("mys"), [[3, 1], [15, 3], [50, 6]]], rel: ["Ramasse % reliques", () => st("rel"), [[5, 1], [25, 3], [100, 6]]], inv: ["Invoque % fois", () => RG().gd, [[10, 1], [100, 5], [300, 10]]] };
  const succes = () => Object.entries(SUC).map(([id, [t, v, l]]) => { const i = (RG().sc || {})[id] || 0, x = l[i]; return x ? { id, i, n: x[0], q: x[1], v: v(), t: t.replace("%", x[0]).replace("$", x[0] > 1 ? "s" : "") } : { id, fini: 1, t: t.replace("%", l[l.length - 1][0]).replace("$", "s") }; });
  const prets = () => { const m = auj(); return missions().filter(x => !m.f[x.id] && (m.p[x.k] || 0) >= x.n).length + DEF.filter(([v]) => m.v >= v && !m.f["d" + v]).length + succes().filter(x => !x.fini && x.v >= x.n).length; };
  const suit = (z, u, v) => {
    const r = RG(), s = r.sn[u], o = z.stat; let ch = false;
    if (!s && v > 1 && !o.vag) { r.sn[u] = { ...o }; return; }
    const m = auj();
    Object.keys(o).forEach(k => { const d = o[k] - ((s || {})[k] || 0); if (!(d > 0)) return; ch = true; r.st[k] = (r.st[k] || 0) + d; m.p[k] = (m.p[k] || 0) + d; if (k === "pal") r.gt += d; });
    if (z.dj === m.j && v > m.v) { m.v = v; ch = true; }
    if (ch) { r.sn[u] = { ...o }; const c = Object.keys(r.sn); if (c.length > 60) delete r.sn[c.find(x => x !== u)]; }
    return ch;
  };
  const prend = (y, id) => {
    const r = RG(), m = auj(); let q = 0;
    if (y === "m") { const x = missions().find(a => a.id === id); if (x && !m.f[id] && (m.p[x.k] || 0) >= x.n) { m.f[id] = 1; q = x.q; } }
    if (y === "d") { const x = DEF.find(a => "d" + a[0] === id); if (x && !m.f[id] && m.v >= x[0]) { m.f[id] = 1; q = x[1]; } }
    if (y === "s") { const x = succes().find(a => a.id === id); if (x && !x.fini && x.v >= x.n) { r.sc[id] = x.i + 1; q = x.q; } }
    if (!q) return;
    r.gt += q; garde(1); bruit("brille"); redessine();
  };
  const mele = n => {
    const r = RG(), mx = (a, b) => { const o = { ...a }; Object.keys(b || {}).forEach(k => { o[k] = Math.max(o[k] || 0, +b[k] || 0); }); return o; };
    ["gt", "gd", "gp", "g4", "gc"].forEach(k => { r[k] = Math.max(r[k] || 0, +n[k] || 0); });
    r.st = mx(r.st, n.st); r.sc = mx(r.sc, n.sc);
    if (n.mj && n.mj.j && (!r.mj || n.mj.j > r.mj.j)) r.mj = n.mj; else if (n.mj && r.mj && n.mj.j === r.mj.j) r.mj = { j: r.mj.j, p: mx(r.mj.p, n.mj.p), f: mx(r.mj.f, n.mj.f), v: Math.max(r.mj.v, n.mj.v || 0) };
  };

  const ball = r => { const [a, b] = r === 5 ? ["#6d3aa8", "#f06ab0"] : r === 4 ? ["#15161c", "#ffcb05"] : ["#e3101c", ""]; return `<svg viewBox="-54 -54 108 108" aria-hidden="true"><circle r="50" fill="#0b0a0c"/><g class="bs"><path d="M-44 -4A44 44 0 0 1 44 -4z" fill="${a}"/>${r === 5 ? `<circle cx="-24" cy="-22" r="8" fill="${b}"/><circle cx="24" cy="-22" r="8" fill="${b}"/>` : r === 4 ? `<path d="M-30 -32-18 -41-18 -4-30 -4zM30 -32 18 -41 18 -4 30 -4z" fill="${b}"/>` : ""}</g><path d="M-44 4A44 44 0 0 0 44 4z" fill="#fff6e4"/><circle r="15" fill="#0b0a0c"/><circle r="9" fill="#fff6e4"/></svg>`; };
  const COR = `<svg class="cor" viewBox="-100 -100 200 200" aria-hidden="true"><path d="${Array.from({ length: 32 }, (_, i) => { const q = i % 2 ? 66 : i % 4 ? 84 : 98, a = i * Math.PI / 16; return (i ? "L" : "M") + (q * Math.sin(a)).toFixed(1) + " " + (-q * Math.cos(a)).toFixed(1); }).join("")}z"/><circle r="61"/></svg>`;
  const lg = t => Math.max(5, ...t.split(" ").map(w => w.length)), etoiles = r => `<span class="ets" aria-label="${r} étoiles">${"<i></i>".repeat(r)}</span>`, dodo = t => new Promise(r => setTimeout(r, t));
  const montre = async l => {
    document.getElementById("tir")?.remove();
    const o = document.createElement("div"), top = Math.max(...l.map(x => x.r)); let passe = CALME, tape = null, mort = false;
    o.id = "tir"; o.className = "n" + l.length; o.innerHTML = `<div class="fd"></div><div class="bls2">${l.map((x, i) => `<span style="--i:${i}">${ball(3)}</span>`).join("")}</div><div class="sc"></div><button class="ps">Passer</button>`;
    const sc = o.querySelector(".sc"), ferme = () => { if (mort) return; mort = true; removeEventListener("keydown", cl); document.documentElement.classList.remove("tirage"); o.remove(); redessine(); }, att = t => new Promise(r => { const f = () => { clearTimeout(h); tape = null; r(); }, h = t ? setTimeout(f, t) : 0; tape = f; }), cl = e => { if (mort) return; if (e.key === "Escape") { e.preventDefault(); if (o.classList.contains("fin")) return ferme(); passe = true; tape && tape(); return; } if (["Enter", " "].includes(e.key) && !o.classList.contains("fin")) { e.preventDefault(); tape && tape(); } };
    o.addEventListener("click", e => { const b = e.target.closest("button"); if (b && b.classList.contains("ps")) { passe = true; tape && tape(); return; } if (b && b.dataset.t) { const n = +b.dataset.t; if (!n) return ferme(); const q = tire(n); if (q.length) { mort = true; removeEventListener("keydown", cl); o.remove(); montre(q); } return; } tape && tape(); });
    document.body.append(o); document.documentElement.classList.add("tirage"); addEventListener("keydown", cl);
    const pre = Promise.race([Promise.all(l.map(x => { const i = new Image(); i.src = art(x.k); return i.decode().catch(() => {}); })), dodo(2600)]);
    if (!passe) {
      bruit("jette"); await att(900);
      for (let i = 0; i < 3 && !passe; i++) { o.classList.add("sec"); bruit("crante"); if (i === 2 && top > 3) { o.classList.add("h" + top); o.querySelectorAll(".bls2 span").forEach((s, j) => { if (l[j].r > 3) s.innerHTML = ball(l[j].r); }); bruit("fissure"); } await att(430); o.classList.remove("sec"); await dodo(60); }
      await pre; if (!passe) await att(top > 3 ? 520 : 160);
    }
    o.classList.add("vu");
    for (const x of l) {
      if (mort) return; if (passe && (x.r < 5 || CALME)) continue;
      const p = PKI.get(x.k);
      if (x.r === 5) { sc.innerHTML = `<div class="ec5">${COR}<img src="${art(x.k)}" alt=""></div>`; bruit("charge"); await dodo(1150); if (mort) return; }
      sc.innerHTML = `<div class="ca r${x.r}" style="--t:${TYX[TYE.indexOf(esp({ id: x.k }).types[0])][1]}"><i class="ra"></i><img class="pk${x.c ? " ch" : ""}" src="${art(x.k)}" alt=""><div class="tx">${etoiles(x.r)}<h3 data-brut style="--n:${lg(p.n)}">${gros(p.n)}</h3>${tyr(esp({ id: x.k }).types)}<p>${x.nv ? "<b>Nouveau</b> Il est à toi pour tous tes départs." : `<b>+${x.b} bonbons</b> Tu l'avais déjà.`}${x.c ? " <b class=\"cx\">✦ Chromatique</b>" : ""}</p></div></div>`;
      if (x.r === 5) bruit("fort"); else bruit("ball"); if (x.r > 3) crie(x.k);
      await att(l.length === 1 || x.r === 5 ? 0 : x.r === 4 ? 1700 : 800); await dodo(40);
    }
    if (mort) return;
    o.classList.add("fin"); bruit("brille");
    sc.innerHTML = `<div class="btr"><h3 data-brut>${gros(l.length > 1 ? "Ton tirage" : "Il est à toi")}</h3><ul>${l.slice().sort((a, b) => b.r - a.r).map((x, i) => `<li style="--r:${COL[x.r]};--i:${i}">${im({ k: x.k, c: x.c })}<b>${esc(nP(x.k))}</b>${etoiles(x.r)}<small class="${x.nv ? "nv" : ""}">${x.nv ? "Nouveau" : "+" + x.b + " bonbons"}${x.c ? " ✦" : ""}</small></li>`).join("")}</ul><p class="sld">Il te reste <b>${solde()}</b> ticket${solde() > 1 ? "s" : ""}.</p><div class="act2"><button class="rb or" data-t="0">C'est bon</button>${solde() >= l.length ? `<button class="rb" data-t="${l.length}">Encore ${l.length > 1 ? l.length + " fois" : "une fois"}</button>` : ""}</div></div>`;
    sc.querySelector("button").focus({ preventScroll: true });
  };

  const tk = n => `${n} ticket${n > 1 ? "s" : ""}`;
  const ecranInv = () => {
    const b = banniere(), p = PKI.get(b.k), ty = esp({ id: b.k }).types, s = solde(), g = garantie(), c = TYX[TYE.indexOf(ty[0])][1], su = banniere(b.n + 1), ok = fiche0(b.k);
    return `<section class="inv" style="--t:${c}"><div class="ban">${COR}<img class="sta" src="${art(b.k)}" alt=""><div class="bx1"><div class="lg1"><p class="chg">Change à midi et à minuit, <b>encore <span data-rst>${dans(reste())}</span></b></p>${etoiles(5)}</div><h3 style="--n:${lg(p.n)}">${gros(p.n)}</h3><div class="lg1">${tyr(ty)}<p class="djv">${ok ? `Tu l'as déjà. Un double donne ${DOU[5]} bonbons.` : "Pas encore à toi."}</p></div></div><ul class="sub">${b.l.map(k => `<li>${im({ k })}<b>${esc(nP(k))}</b>${etoiles(4)}</li>`).join("")}</ul></div>
      <div class="cmd"><p class="tks"><b>${s}</b> ticket${s > 1 ? "s" : ""}</p><div><button class="rb" data-c="rg" data-d="tir" data-i="1"${s < 1 ? " disabled" : ""}>Invoquer<small>1 ticket</small></button><button class="rb or" data-c="rg" data-d="tir" data-i="10"${s < 10 ? " disabled" : ""}>Invoquer dix fois<small>10 tickets</small></button></div><p class="gar"><span style="--w:${(MAX5 - g) / MAX5 * 100}%"></span>${esc(p.n)} est sûr de sortir dans <b>${g}</b> tirage${g > 1 ? "s" : ""} au plus.</p></div>
      <p class="exp">3 % de chances d'avoir la star, 14 % d'avoir un quatre étoiles, et au moins un sur dix tirages. Les tickets se gagnent en jouant : un toutes les dix vagues, et le reste dans les missions.</p>
      <p class="exp suv"><span class="mi no"><img src="${art(su.k)}" alt=""></span>La prochaine bannière</p></section>`;
  };
  const ligne = (t, v, n, q, y, id, fait) => `<li class="${fait ? "fait" : v >= n ? "pret" : ""}"><div><b>${esc(t)}</b><span class="jge"><i style="width:${Math.min(100, v / n * 100).toFixed(0)}%"></i></span></div><small>${fait ? "" : Math.min(v, n) + " / " + n}</small>${fait ? "<em>Fait</em>" : v >= n ? `<button class="rb or" data-c="rg" data-d="prd" data-q="${y}" data-k="${id}">Prendre<small>+${q}</small></button>` : `<em>+${tk(q)}</em>`}</li>`;
  const ecranMis = (solo, run) => {
    const m = auj(), d = defi(), minuit = 864e5 - local() % 864e5;
    return `<section class="mis"><div class="djo"><div><h3>${gros("Défi du jour")}</h3><p>La même équipe et les mêmes règles pour tout le monde, jusqu'à minuit. Va le plus loin possible.</p><p class="rgl">${d.g.map(k => `<b title="${esc(HAS[k][1])}">${RGL[k]}</b>`).join("")}</p></div><div class="eq3">${d.l.map(k => `<span>${im({ k })}<small>${esc(nP(k))}</small></span>`).join("")}</div>
      <div class="djp">${DEF.map(([v, q]) => m.f["d" + v] ? `<span class="fait">Vague ${v}<small>fait</small></span>` : m.v >= v ? `<button class="rb or" data-c="rg" data-d="prd" data-q="d" data-k="d${v}">Vague ${v}<small>+${q}</small></button>` : `<span>Vague ${v}<small>+${tk(q)}</small></span>`).join("")}</div>
      <div class="act2">${solo ? `${run ? `<button class="rb or" data-c="rg" data-d="repj">Continuer, vague ${run.v}</button>` : ""}<button class="rb${run ? " sec" : " or"}" data-c="rg" data-d="dj">${m.v ? "Recommencer" : "Relever le défi"}</button>` : "<p>Le défi se joue seul : lance-le depuis un autre mode.</p>"}${m.v ? `<p>Ton record du jour : vague <b>${m.v}</b></p>` : ""}</div></div>
      <h4>Aujourd'hui <small>nouvelles missions dans ${dans(minuit)}</small></h4><ul class="lmi">${missions().map(x => ligne(x.t, m.p[x.k] || 0, x.n, x.q, "m", x.id, m.f[x.id])).join("")}</ul>
      <h4>Succès</h4><ul class="lmi">${succes().sort((a, b) => !!a.fini - !!b.fini || (b.v >= b.n) - (a.v >= a.n)).map(x => x.fini ? ligne(x.t, 1, 1, 0, "s", x.id, 1) : ligne(x.t, x.v, x.n, x.q, "s", x.id)).join("")}</ul></section>`;
  };
  const loues = () => melange(R5.filter(k => PKI.get(k).s.reduce((a, b) => a + b) >= 480), des(hache("pret" + jour()))).slice(0, 3);
  const affiche = () => { const b = banniere(), s = solde(), n = prets(); return `<div class="pub"><button data-c="rg" data-d="on" data-q="inv" style="--t:${TYX[TYE.indexOf(esp({ id: b.k }).types[0])][1]}"><img src="${art(b.k)}" alt=""><span><b>${esc(nP(b.k))}</b><small>en bannière, encore <span data-rst>${dans(reste())}</span></small></span><em>${tk(s)}</em></button><button data-c="rg" data-d="on" data-q="mis"><span><b>${n ? n + " récompense" + (n > 1 ? "s" : "") + " à prendre" : "Missions et défi du jour"}</b><small>${n ? "dans les missions" : "de quoi gagner des tickets"}</small></span></button></div>`; };
  let vue = tranche();
  setInterval(() => { if (vue !== tranche()) { vue = tranche(); return redessine(); } document.querySelectorAll("[data-rst]").forEach(e => { e.textContent = dans(reste()); }); }, 15000);
  return { accueil, banniere, solde, tire, montre, missions, defi, auj, jour, suit, prend, prets, mele, ecranInv, ecranMis, affiche, loues, succes, rangs: [R3.length, R4.length, R5.length], fin: tranche };
};
