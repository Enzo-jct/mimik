window.COMBAT = X => {
  const { $, esc, rand, shuffle, S, save, PK, PKI, TY, icoT, STN, ton, badge, cri, sprite, name, pion, commit, act, win, online, me, parti, total, six, camps, quiEst, silence } = X;
  const { Dex, Battle, State, toID } = PSIM;
  const calme = matchMedia("(prefers-reduced-motion:reduce)"), SC = SCENE({ calme });
  const SD = "https://play.pokemonshowdown.com/", G = () => X.G;
  const TYE = ["Normal", "Fighting", "Flying", "Poison", "Ground", "Rock", "Bug", "Ghost", "Steel", "Fire", "Water", "Grass", "Electric", "Psychic", "Ice", "Dragon", "Dark", "Fairy", "Stellar"];
  const TYX = TY.concat([["Stellaire", "#40b5a5"]]), ti = t => Math.max(0, TYE.indexOf(t));
  const bad = i => i < 18 ? badge(i) : `<span class="ty" style="--t:${TYX[18][1]}">${icoT(18)}Stellaire</span>`;
  const rond = t => `<span class="rd" style="--t:${TYX[t][1]}">${icoT(t)}</span>`;
  const gros = t => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) % 9973; return `<span class="gr" role="img" aria-label="${esc(t)}">${t.split(" ").map((w, z) => { let v = w.length > 2 ? 1 + (h + z * 3) % (w.length - 1) : -1; if (/i/i.test(w[v])) v += v > 1 ? -1 : 1; return `<span>${[...w].map((c, k) => `<i${k === v ? ' class="v"' : ""}>${esc(c)}</i>`).join("")}</span>`; }).join(" ")}</span>`; };
  const art = id => sprite(id).replace("pokemon/", "pokemon/other/official-artwork/");
  const FMT = { solo: "1 contre 1", double: "1 contre 1, en double", multi: "2 contre 2", royal: "Battle Royal", chasse: "La chasse", raid: "Raid", tous: "Chacun pour soi" };
  const FMTX = {
    royal: "Tous contre tous. Ça s'arrête dès que quelqu'un n'a plus de Pokémon. Un point par K.O., un point par Pokémon encore debout : le meilleur total gagne.",
    chasse: "Tu ne peux attaquer que ta proie, pendant qu'un autre te chasse. Ta proie éliminée, tu récupères la sienne. Le dernier debout gagne.",
    raid: "Trois dresseurs contre un boss géant. Chacun de ses coups touche les trois, et il change de comportement quand il souffre.",
    tous: "Tous contre tous, jusqu'au dernier debout."
  };
  const foule = () => ["royal", "chasse", "tous"].includes(G().fmt), nbEq = (g, i) => g.lab && !(g.fmt === "raid" && i === 3) ? g.lab : g.fmt !== "raid" ? g.ser ? 3 : 24 : i === 3 ? 1 : g.de ? 24 : 3;
  const REG = ["Team Preview", "Cancel Mod", "HP Percentage Mod", "Sleep Clause Mod", "Endless Battle Clause", "Max Team Size = 24", "Max Move Count = 24", "Max Level = 9999", "Default Level = 100", "+Past"];
  const D = () => CB ? CB.b.dex : Dex, regle = k => (G().reg || []).includes(k);
  const immu = (y, ty) => regle("inv") || D().getImmunity(y, ty), effi = (y, ty) => regle("inv") ? ty.reduce((a, t) => a + (D().getImmunity(y, t) ? -D().getEffectiveness(y, t) : 1), 0) : D().getEffectiveness(y, ty);

  const table = t => new Map(t.split("\n").map(r => { const [i, n, d] = r.split("|"); return [i, { i, n, d }]; }));
  const C = table(EQUIPES.c), T = table(EQUIPES.t), O = table(EQUIPES.o), CI = [...C.keys()], TI = [...T.keys()], OI = [...O.keys()];
  const A64 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_", deux = s => s.match(/../g).map(x => CI[A64.indexOf(x[0]) * 64 + A64.indexOf(x[1])]);
  const P = new Map(EQUIPES.p.split("\n").map(r => {
    const [id, ps, vrai, lv, tal, sets, req, l] = r.split("|"), t = tal.split(".").map(x => TI[parseInt(x, 36)]);
    return [+id, { ps, vrai: vrai || ps, lv: +lv, tal: t, req: req ? req.split(".").map(x => OI[parseInt(x, 36)]) : [], l, sets: sets.split(";").map(z => { const [a, o, m, y, d] = z.split(","); return { a: t[a], o: OI[parseInt(o, 36)], m: deux(m), t: parseInt(y, 36), d: d === "1" }; }) }];
  }));
  const apprend = k => { const l = P.get(k).l; return l === "*" ? CI.filter(m => m !== "struggle") : l[0] === "=" ? apprend(+l.slice(1)) : deux(l); };
  const NPS = new Map();
  PK.forEach(p => { const v = P.get(p.id).vrai; if (!NPS.has(v)) NPS.set(v, p); });
  const pkDe = id => NPS.get(id) || NPS.get(toID(Dex.species.get(id).baseSpecies)) || PK[0];
  const PLUS = { miracleberry: "Baie Miracle", mintberry: "Baie Menthe", pinkbow: "Ruban Rose", metalpowder: "Poudre Métal", stick: "Bâton", lustrousorb: "Orbe Perlé", flyinggem: "Joyau Vol", fightinggem: "Joyau Combat" };
  const nC = id => (C.get(toID(id)) || {}).n || (/^hiddenpower./.test(toID(id)) ? "Puissance Cachée" : String(id)), nT = id => (T.get(toID(id)) || {}).n || (/^embodyaspect/.test(toID(id)) ? "Force Mémorielle" : String(id)), nO = id => (O.get(toID(id)) || {}).n || PLUS[toID(id)] || (/memory$/.test(toID(id)) ? "ROM" : /iumz$/.test(toID(id)) ? "Cristal Z" : String(id));
  const de = x => /^Le /.test(x) ? "du " + x.slice(3) : /^[aeiouyhéèêëîïôûàâ]/i.test(x) ? "d'" + x : "de " + x;
  const image = id => { const s = Dex.species.get(id); return toID(s.baseSpecies) + (s.forme ? "-" + toID(s.forme) : ""); };
  const src = (m, dos) => SD + "sprites/ani" + (dos ? "-back" : "") + (m.shiny ? "-shiny" : "") + "/" + image(m.sp) + ".gif", cleDe = sp => SC.cle(Dex.species.get(sp)), brillant = m => !!m.shiny && CB.b.gen > 1, vu = (m, sp) => ({ k: cleDe(sp || m.sp), k2: m.fu ? cleDe(P.get(m.fu).vrai) : "", dos: pres().includes(m.s), chro: brillant(m) });
  const icone = o => { const k = o ? Dex.items.get(o).spritenum || 0 : 0; return o ? `<i class="ob" style="background-position:-${k % 16 * 24}px -${(k >> 4) * 24}px" title="${esc(nO(o))}"></i>` : `<i class="ob nu"></i>`; };

  const REPS = [["Équilibrée", [84, 84, 84, 84, 84, 84], "Serious"], ["Attaque et Vitesse", [4, 252, 0, 0, 0, 252], "Jolly"], ["Attaque Spéciale et Vitesse", [4, 0, 0, 252, 0, 252], "Timid"], ["PV et Attaque", [252, 252, 4, 0, 0, 0], "Adamant"], ["PV et Attaque Spéciale", [252, 0, 4, 252, 0, 0], "Modest"], ["Mur physique", [252, 0, 252, 0, 4, 0], "Bold", "Impish"], ["Mur spécial", [252, 0, 4, 0, 252, 0], "Calm", "Careful"]];
  const EV = ["hp", "atk", "def", "spa", "spd", "spe"];
  const frappe = m => m.map(x => Dex.moves.get(x)).filter(x => x.category !== "Status");
  const physique = m => { const f = frappe(m); return f.filter(x => x.category === "Physical").length * 2 >= f.length; };
  const repDef = (k, m) => {
    const s = PKI.get(k).s, f = frappe(m), mur = s[2] >= s[4] ? 5 : 6;
    if (G().niv) return 0;
    return !f.length || f.length < 2 && s[0] + s[2] + s[4] > 250 ? mur : (physique(m) ? 1 : 2) + (s[5] < 70 ? 2 : 0);
  };
  const plein = e => {
    if (e.z) { const s = D().species.get(e.z.species), a = toID(e.z.ability); return { k: e.k, p: { ps: s.id, vrai: s.id, tal: [...new Set([a, ...Object.values(s.abilities).map(toID)])], req: [], sets: [] }, a, o: toID(e.z.item), m: e.z.moves.map(toID), t: Math.max(0, ti(e.z.teraType)), r: 0, c: e.z.shiny, lv: e.z.level, n: e.nom || PKI.get(e.k).n }; }
    const p = P.get(e.k), dbl = G().fmt !== "solo", sol = p.sets.map((_, i) => i).filter(i => !p.sets[i].d), d = p.sets.findIndex(x => x.d), si = p.sets[e.s] ? e.s : dbl && d >= 0 ? d : sol[(e.v || 0) % sol.length], s = p.sets[si], m = e.m || s.m;
    return { k: e.k, p, si, a: e.a || s.a, o: p.req.length ? (p.req.includes(e.o) ? e.o : s.o) : e.o === undefined ? s.o : e.o, m, t: e.t === undefined ? s.t : e.t, r: e.r === undefined ? repDef(e.k, m) : e.r, c: !!e.c, lv: e.lv || (G().niv ? p.lv : 100), n: PKI.get(e.k).n };
  };
  const nature = x => REPS[x.r][physique(x.m) && REPS[x.r][3] ? 3 : 2];
  const stats = x => {
    const N = Dex.natures.get(nature(x));
    return PKI.get(x.k).s.map((b, i) => { const v = Math.floor((2 * b + 31 + Math.floor(REPS[x.r][1][i] / 4)) * x.lv / 100); return i ? Math.floor((v + 5) * (N.plus === EV[i] ? 1.1 : N.minus === EV[i] ? .9 : 1)) : b === 1 ? 1 : v + x.lv + 10; });
  };
  const moteurMon = (e, i) => { if (e.z) return { ...e.z, name: String(i) }; const x = plein(e); return { name: String(i), species: x.p.ps, item: x.o, ability: x.a, moves: x.m, nature: nature(x), evs: Object.fromEntries(EV.map((k, z) => [k, REPS[x.r][1][z]])), ivs: Object.fromEntries(EV.map(k => [k, 31])), level: x.lv, shiny: x.c, teraType: TYE[x.t], gender: "" }; };

  const SACO = "leftovers lifeorb choiceband choicespecs choicescarf focussash assaultvest rockyhelmet heavydutyboots expertbelt sitrusberry lumberry airballoon weaknesspolicy scopelens redcard ejectbutton muscleband wiseglasses throatspray whiteherb shellbell widelens clearamulet covertcloak safetygoggles ejectpack salacberry liechiberry petayaberry".split(" ").filter(o => O.has(o));
  const LIGNES = ["a", "o", "r", "t", 0, 1, 2, 3], de1 = l => l[rand(l.length)], vraie = M => M.category !== "Status" && (M.basePower >= 60 || M.multihit || M.basePowerCallback);
  const tire = (k, e, garde) => {
    const p = P.get(k), ty = Dex.species.get(p.vrai).types, l = apprend(k), r = { k, c: e ? e.c : !rand(20), m: [] }, g = z => e && garde.includes(z);
    r.a = g("a") ? e.a : de1(p.tal);
    r.o = g("o") ? e.o : p.req.length ? de1(p.req) : de1(SACO);
    r.r = g("r") ? e.r : rand(REPS.length);
    r.t = g("t") ? e.t : rand(5) < 2 ? ti(de1(ty)) : rand(18);
    const pris = [0, 1, 2, 3].filter(g).map(z => e.m[z]), f = l.filter(m => vraie(Dex.moves.get(m))), st = f.filter(m => ty.includes(Dex.moves.get(m).type));
    for (let z = 0; z < 4; z++) {
      if (g(z)) { r.m[z] = e.m[z]; continue; }
      const pris2 = pris.concat(r.m), libre = x => x.filter(m => !pris2.includes(m)), a = libre(pris2.some(m => st.includes(m)) ? pris2.filter(m => f.includes(m)).length < 2 || rand(5) < 2 ? f : l : st), b = a.length ? a : libre(l);
      if (b.length) r.m[z] = de1(b);
    }
    r.m = r.m.filter(Boolean);
    return r;
  };
  const BONUS = { rockyhelmet: .075, weaknesspolicy: .045, assaultvest: .045, sitrusberry: .04, leftovers: .04, lifeorb: .035, scopelens: .03, focussash: .03, choiceband: -.03, choicespecs: -.06, choicescarf: -.03, wiseglasses: -.03, safetygoggles: -.03, redcard: -.03 };
  const cote2 = x => {
    const v = stats(x), ty = Dex.species.get(x.p.vrai).types, f = x.m.map(m => Dex.moves.get(m)).filter(M => M.category !== "Status").map(M => [M.type, (M.basePower || 60) * (M.multihit ? 3 : 1) * (M.accuracy === true ? 1 : M.accuracy / 100) * (ty.includes(M.type) ? 1.5 : 1) * (ti(M.type) === x.t ? 1.4 : 1) * (M.flags.charge || M.flags.recharge || M.selfdestruct ? .55 : 1) * v[M.category === "Physical" ? 1 : 3], M.category]).sort((a, b) => b[1] - a[1]), h = f[0] || ["", 3000, ""], w = f.find(z => z[0] !== h[0]);
    return .2 * Math.log(h[1]) + .07 * (w ? w[1] / h[1] : 0) + .08 * Math.log(v[0]) + .1 * Math.log(v[2]) + .09 * Math.log(v[4]) + v[5] / 3000 + (x.o === "choiceband" && h[2] === "Physical" || x.o === "choicespecs" && h[2] === "Special" ? .09 : BONUS[x.o] || 0);
  };
  const NOTES = [["S", .92, "#ffcb05"], ["A", .72, "#3fc655"], ["B", .35, "#fff"], ["C", .12, "#f08030"], ["D", 0, "#d3202c"]], paliers = new Map();
  const valeur = e => cote2(plein(e));
  const noter = e => {
    const c = e.k + "-" + G().niv, v = valeur(e);
    if (!paliers.has(c)) { const l = Array.from({ length: 200 }, () => valeur(tire(e.k))).sort((a, b) => a - b); paliers.set(c, NOTES.map(z => l[z[1] * 200 | 0])); }
    return NOTES[paliers.get(c).findIndex((p, i) => i === 4 || v >= p)];
  };
  const mieux = k => [0, 1, 2, 3].map(() => tire(k)).sort((a, b) => valeur(b) - valeur(a))[0];
  const roule = j => { const g = G(); if (g.exp) g.rel = { ...g.rel, [j]: 5 }; g.eq[j] = g.eq[j].map(e => { if (humain(j) && !g.exp) return { ...tire(e.k), n: 3 }; return { ...mieux(e.k), n: 0 }; }); };

  const humain = j => j >= 0 && j < G().h;
  const aPlusieurs = () => RG(1) && !!G().rog.js, fiM = m => { const a = RG(1) && m.s % 2 && G().rog.adv; return a ? (a.cs ? a.cs[(m.s - 1) / 2] : a.l)[m.i] : {}; };
  const auto = i => !humain(G().ordre[i]) || (G().auto || []).includes(i);
  const cote = () => online() ? G().ordre.indexOf(me()) : G().ordre.filter(humain).length === 1 ? G().ordre.findIndex(humain) : -1;
  const bas = () => Math.max(0, cote());
  const hote = who => !online() || X.isHost() && who === me();
  const attend = i => { if (i >= G().ordre.length) return false; const s = CB.b.sides[i], r = s && s.activeRequest; return !CB.b.ended && !!r && !r.wait; };
  const essai = (s, t) => {
    const f = s.active.map(p => p && p.switchFlag), er = s.choose(t) ? "" : s.choice.error || "refus";
    s.active.forEach((p, k) => { if (p) p.switchFlag = f[k]; });
    s.clearChoice();
    return er;
  };
  const pres = () => { const b = bas(), g = G().ordre.map((_, i) => i); return g.filter(i => ami(i, b)); };
  const ami = (i, k) => G().fmt === "multi" ? i % 2 === k % 2 : G().fmt === "raid" ? (i === 3) === (k === 3) : i === k;
  const proie = (i, vit) => { const n = G().ordre.length; for (let k = 1; k < n; k++) if (vit((i + k) % n)) return (i + k) % n; return (i + 1) % n; };
  const ennemis = i => { const l = G().ordre.map((_, k) => k).filter(k => !ami(i, k)); return G().fmt === "chasse" ? [proie(i, k => CB.b.sides[k].pokemonLeft)] : l; };
  const serie = () => { const g = G(), pts = { ...(g.pts || {}) }, man = (g.man || 0) + 1; gagnants().forEach(i => { const j = g.ordre[i]; pts[j] = (pts[j] || 0) + 1; }); return { pts, man, fini: Math.max(0, ...Object.values(pts)) >= (g.ser + 1) / 2 || man >= g.ser * 2 }; };
  const score = () => CB.b.sides.slice(0, G().ordre.length).map((s, i) => ({ i, ko: s.mkko || 0, viv: s.pokemonLeft, pv: s.pokemon.reduce((a, p) => a + p.hp / p.maxhp, 0) })).sort((a, b) => b.ko + b.viv - a.ko - a.viv || b.ko - a.ko || b.pv - a.pv);

  let CB = null, E = { j: -1, i: -1, c: -1 }, choix = null, dernier = null, ecran = "", dessus = "", etatG = "", sac = false, garde = {}, neufs = null, partie = "";

  const propre = (k, d) => {
    const p = P.get(k), r = {};
    if (Number.isInteger(d.s) && p.sets[d.s]) r.s = d.s;
    if (p.tal.includes(d.a)) r.a = d.a;
    if (d.o === "" || O.has(d.o)) r.o = d.o;
    if (Array.isArray(d.m)) { const l = apprend(k), m = [...new Set(d.m)].filter(x => l.includes(x)).slice(0, 4); if (m.length) r.m = m; }
    if (TYX[d.t]) r.t = d.t;
    if (REPS[d.r]) r.r = d.r;
    if (typeof d.c === "boolean") r.c = d.c;
    return r;
  };
  let charge = null;
  const remonte = () => charge = charge || X.script("gens.js?v=1").catch(() => { charge = null; });
  const manque = () => { const g = G(); return g.phase === "combat" && g.gen < 9 && !PSIM.auHasard; };
  const chefDevant = () => { const g = G(); if (g.fmt === "raid") g.eq[g.ordre[3]].sort((a, b) => total(PKI.get(b.k)) - total(PKI.get(a.k))); };
  const RG = n => !!G() && G().rg === n;
  const demarre = () => {
    if (G().mode === "pfou") {
      if ((MO.vieux(G().cou) || G().cou === "epoq") && !PSIM.auHasard) { $("arene").innerHTML = '<p class="attente"><i></i>On remonte le temps…</p>'; return remonte().then(() => { if (PSIM.auHasard) return demarre(); G().note = "Les vieilles générations ne se chargent pas. Vérifie ta connexion."; commit("arene"); }); }
      G().note = ""; MO.equipes();
    }
    chefDevant();
    if (G().fmt === "double") G().ordre.forEach(j => { if (G().eq[j].length < 2) G().eq[j].push({ k: 129 }); });
    Object.assign(G(), { phase: "combat", chr: 0, cid: rand(1e9), graine: [0, 0, 0, 0].map(() => 1 + rand(65534)), coups: [], att: {}, auto: [] });
    avance();
  };
  const avance = () => {
    const g = G();
    suit();
    for (let t = 0; t < 600 && !CB.b.ended; t++) {
      const at = CB.b.sides.map((_, i) => i).filter(attend);
      if (!at.length || at.some(i => !auto(i) && !g.att[i])) break;
      g.coups.push(CB.b.sides.map((_, i) => at.includes(i) ? auto(i) ? ordi(i) : g.att[i] : null));
      g.att = {};
      suit();
    }
    commit("arene");
  };
  const agit = (k, d, who, x) => {
    const g = G(), j = online() ? who : Array.isArray(d) ? d[0] : d;
    if (g.mode === "pnuz" && k === "nz") return MO.agitNuz(d, who);
    if (g.rog && k === "rg") return AV.agit(d, who);
    if (manque()) return;
    if (g.phase === "equipe") {
      if (["cou", "reg", "roue", "ser"].includes(k) && g.mode === "pfou") return MO.agitFou(k, d, who);
      if (k === "fmt" && hote(who) && FMT[d]) { X.camps(g, d); chefDevant(); return commit("arene"); }
      if (k === "nb" && hote(who)) { g.nb = g.nb === 4 ? 3 : 4; X.camps(g, g.fmt); return commit("arene"); }
      if (k === "boss" && hote(who) && g.fmt === "raid" && g.h < 4) { g.eq[3] = X.boss(); return commit("arene"); }
      if (k === "opt" && hote(who) && d && typeof d === "object") { if (d.lieu === "" || SC.LIEUX[d.lieu]) g.lieu = d.lieu; ["niv", "tera", "deg"].forEach(z => { if (typeof d[z] === "boolean") g[z] = d[z]; }); if ([0, 1, 2].includes(d.lvl)) g.lvl = d.lvl; if (PREP[d.prep]) { d.tir = d.prep !== "main"; g.exp = d.prep === "exp"; } if (typeof d.tir === "boolean") { g.tir = d.tir; g.ok = {}; g.eq = g.eq.map(l => l.map(e => ({ k: e.k }))); } return commit("arene"); }
      if (k === "paire" && hote(who)) {
        const o = g.ordre;
        if (g.fmt === "raid") { g.ordre = [...o.slice(1), o[0]]; chefDevant(); }
        else if (o.length === 4) g.ordre = [o[0], o[2], o[3], o[1]];
        else { const l = []; for (let a = 0; a < g.h; a++) for (let b = a + 1; b < g.h; b++) l.push([a, b]); g.ordre = l[(l.findIndex(z => z.join() === o.join()) + 1) % l.length]; }
        g.ok = {};
        return commit("arene");
      }
      if (!g.eq[j] || !humain(j)) return;
      if (g.tir && g.exp && k === "chg") {
        const e = g.eq[j][d[1]];
        if (!e || !((g.rel || {})[j] > 0)) return;
        g.rel[j]--;
        g.eq[j][d[1]] = { ...mieux(e.k), n: 0 };
        delete g.ok[j];
        return commit("arene");
      }
      if (k === "press" && online() && !g.chr && g.ok[j]) { g.chr = 1 + rand(1e9); return commit("arene"); }
      if (k === "temps" && g.chr && hote(who)) return demarre();
      if (g.tir && k === "roule") {
        const e = g.eq[j][d[1]], v = Array.isArray(d[2]) ? d[2].filter(z => LIGNES.includes(z)) : [];
        if (!e || !(e.n > 0) || v.length > 7) return;
        g.eq[j][d[1]] = { ...tire(e.k, e, v), n: e.n - 1 };
        delete g.ok[j];
        return commit("arene");
      }
      if (g.tir && k === "mon" && d[2]) d[2] = { c: d[2].c };
      if (k === "mon" && g.eq[j][d[1]] && d[2] && typeof d[2] === "object") { const e = g.eq[j][d[1]], p = propre(e.k, d[2]); g.eq[j][d[1]] = "s" in p ? { k: e.k, s: p.s, c: e.c } : { ...e, ...p }; delete g.ok[j]; return commit("arene"); }
      if (!g.de && k === "pk" && g.eq[j][d[1]] && P.has(d[2])) { g.eq[j][d[1]] = { k: d[2] }; delete g.ok[j]; return commit("arene"); }
      if (!g.de && k === "tir") { g.eq[j] = six(); delete g.ok[j]; return commit("arene"); }
      if (!g.de && k === "colle" && Array.isArray(d[1])) { const l = d[1].filter(e => e && P.has(e.k)).slice(0, 6).map(e => ({ k: e.k, ...propre(e.k, e) })); if (l.length) g.eq[j] = l; delete g.ok[j]; return commit("arene"); }
      if (k === "pret") {
        if (!online()) return demarre();
        g.ok[j] = !g.ok[j];
        return g.ordre.filter(humain).every(z => g.ok[z] || parti(z)) ? demarre() : commit("arene");
      }
      return;
    }
    if (g.phase !== "combat") return;
    if (["rev", "ret", "fini", "suite"].includes(k)) {
      if (!CB || !CB.b.ended || !hote(who)) return;
      if (g.mode === "pnuz") return k === "fini" ? MO.apresNuz() : undefined;
      if (RG(1)) return k === "fini" ? AV.apres() : undefined;
      if (RG(2) && k === "ret") return AV.retour();
      const se = g.ser && serie();
      if (k === "rev") return g.ser ? undefined : demarre();
      if (k === "suite") { if (!se || se.fini) return; Object.assign(g, { phase: "equipe", ok: {}, coups: [], att: {}, pts: se.pts, man: se.man, lieu: "" }); return MO.agitFou("roue", null, who); }
      if (k === "ret") { Object.assign(g, { phase: "equipe", ok: {}, coups: [], att: {}, pts: {}, man: 0 }); if (g.tir) g.eq = g.eq.map(l => l.map(e => ({ k: e.k }))); return commit("arene"); }
      const w = gagnants(), h = w.map(i => g.ordre[i]).filter(humain);
      g.kos = CB.kos;
      if (se) { const m = Math.max(...Object.values(se.pts), 0), v = g.ordre.filter(j => m && se.pts[j] === m); return win(Object.fromEntries(v.filter(humain).map(z => [z, 5])), v.length === 1 || v.length === 2 && g.fmt === "multi" ? X.and(v.map(z => name(z))) + (v.length > 1 ? " gagnent la série" : " gagne la série") : "Égalité", g.ordre.filter(j => se.pts[j]).map(j => name(j) + " " + se.pts[j]).join(", ") + (g.ordre.some(j => se.pts[j]) ? ", en " : "Série en ") + se.man + " manche" + (se.man > 1 ? "s." : "."), v.length === 1 ? v[0] : -1); }
      return win(Object.fromEntries(h.map(z => [z, ["multi", "raid"].includes(g.fmt) ? 2 : 3])), w.length ? X.and(w.map(i => name(g.ordre[i]))) + (w.length > 1 ? " gagnent" : " gagne") : "Égalité", (FMTX[g.fmt] ? FMT[g.fmt] : "Combat " + FMT[g.fmt].toLowerCase()) + (g.coups.some(c => c.ff !== undefined) ? ", avec abandon." : ", plié en " + CB.b.turn + " tours."), w.length === 1 ? g.ordre[w[0]] : -1);
    }
    suit();
    const i = Number.isInteger(x) ? x : -1;
    if (k === "auto" && hote(who) && g.ordre[i] !== undefined) { g.auto = (g.auto || []).concat(i); return avance(); }
    if (!CB.b.sides[i] || online() && g.ordre[i] !== who || auto(i)) return;
    if (RG(1) && (k === "bal" || k === "fui")) return AV.lance(k, d, i);
    if (k === "ff" && !CB.b.ended && (!aPlusieurs() || hote(who))) { g.coups.push({ ff: i }); g.att = {}; return avance(); }
    if (k === "annule" && g.att[i]) { delete g.att[i]; return commit("arene"); }
    if (k !== "choix" || typeof d !== "string" || g.att[i] || !attend(i) || !d.startsWith(CB.fait + ":")) return;
    const s = CB.b.sides[i], t = d.slice(d.indexOf(":") + 1);
    if (essai(s, t)) return;
    g.att[i] = t;
    avance();
  };

  const neuf = i => ({ act: [], cond: {}, eq: CB.b.sides[i].pokemon.map((p, z) => ({ i: z, s: i, k: G().eq[G().ordre[i]][z].k, sp: p.species.id, lv: p.level, g: p.gender, fu: G().eq[G().ordre[i]][z].fu, nom: G().eq[G().ordre[i]][z].nom, mt: p.set.mo && p.set.mo.t, hp: 100, pv: p.maxhp + "/" + p.maxhp, st: "", ko: false, bo: {}, vol: [], item: null, tal: null, cp: {}, tera: "", ty: null, shiny: p.set.shiny })) });
  const cree = () => {
    const g = G(), o = { formatid: MO.formate(g), seed: g.graine };
    g.ordre.forEach((j, i) => o["p" + (i + 1)] = { name: String(i), team: g.eq[j].slice(0, nbEq(g, i)).map(moteurMon) });
    if (g.fmt === "raid") o.p4.team[0].mkx = [.75, 1, 1.3][g.lvl] * [o.p1, o.p2, o.p3].reduce((a, x) => a + x.team.length, 0);
    if (g.ordre.length === 3) o.p4 = { name: "3", team: [{ name: "0", species: "Magikarp", moves: ["splash"], ability: "Swift Swim", evs: {}, ivs: {}, level: 1 }] };
    if (CB) CB.mort = true;
    const dx = Dex.forFormat(Dex.formats.get(o.formatid)), tr = dx.trunc;
    if (g.rg) dx.trunc = (n, b) => g.eq.some(l => l.some(e => e.z.level > 250 || (e.z.mo.v || []).some(x => x > 3))) ? Math.trunc(n) : tr.call(dx, n, b);
    let bt;
    try { bt = new Battle(o); } finally { if (g.rg) dx.trunc = tr; }
    CB = { cid: g.cid, b: bt, fait: 0, lu: 0, q: [], meteo: "", champs: {}, tour: 0, kos: {}, ef: {}, journal: [], vite: g.coups.length > 0, dern: null };
    if (g.ordre.length === 3) CB.b.lose(CB.b.sides[3]);
    CB.des = CB.b.prng.getSeed();
    CB.c = g.ordre.map((_, i) => neuf(i));
    choix = null;
  };
  const suit = () => {
    const g = G();
    if (!CB || CB.cid !== g.cid) cree();
    const b = CB.b;
    while (CB.fait < g.coups.length) {
      const c = g.coups[CB.fait++];
      if (b.ended) continue;
      b.prng.setSeed(CB.des);
      if (c.ff !== undefined) { CB.q.push(["", "ff", String(c.ff)]); b.lose(b.sides[c.ff]); b.sides.forEach(s => { if (!b.ended && s.requestState && !s.pokemonLeft && !s.isChoiceDone()) s.autoChoose(); }); if (!b.ended && b.allChoicesDone()) b.commitChoices(); }
      else if (c.bal || c.fui) {
        CB.q.push(["", c.bal ? "mkball" : "mkfuite", c.bal || "", String(c.n || 0), c.ok ? "1" : "", String(c.s || 0), String(c.v || 1)]);
        if (c.ok) b.win(b.sides[0]);
        else if (c.att) b.sides[c.s].active[0].mkpasse = 1;
        else {
          b.sides[0].active[0].mkpasse = 1; b.sides[0].autoChoose();
          if (b.sides[1].activeRequest && !b.sides[1].activeRequest.wait && (!c.a || !b.sides[1].choose(c.a))) { b.sides[1].clearChoice(); b.sides[1].autoChoose(); }
          if (b.allChoicesDone()) b.commitChoices();
        }
      }
      else {
        b.sides.forEach((s, i) => { if (c[i] && !s.choose(c[i])) { s.clearChoice(); s.autoChoose(); } });
        b.sides.forEach((s, i) => { if (s.activeRequest && !s.activeRequest.wait && !s.isChoiceDone()) s.autoChoose(); });
        if (b.allChoicesDone()) b.commitChoices();
      }
      if (g.fmt === "royal" && !b.ended && !b.queue.list.length) { const z = b.sides.slice(0, g.ordre.length).findIndex((s, i) => !s.pokemonLeft && !g.coups.some(c => c.ff === i)); if (z >= 0) { b.add("-message", "mimik:Terminé:" + maitre(z) + " n'a plus de Pokémon. On compte les points."); b.win(b.sides[score()[0].i]); } }
      CB.des = b.prng.getSeed();
      choix = null;
    }
    const moi = cote();
    for (; CB.lu < b.log.length; CB.lu++) {
      const l = b.log[CB.lu];
      if (!l.startsWith("|split|")) { CB.q.push(l.split("|")); continue; }
      CB.q.push(b.log[CB.lu + (+l[8] - 1 === moi ? 1 : 2)].split("|"));
      CB.lu += 2;
    }
  };
  const gagnants = () => { const w = CB.b.log.filter(l => l.startsWith("|win|"))[0]; const l = w ? w.slice(5).split(" & ").map(Number) : []; return G().fmt === "raid" && l[0] < 3 ? [0, 1, 2] : l; };

  const cibles = (b, p, t) => {
    if (b.gameType === "singles" || !b.actions.targetTypeChoices(t)) return [];
    const f = G().fmt, i = p.side.n, va = k => /Ally/.test(t) ? f !== "raid" || ami(i, k) : !["chasse", "raid"].includes(f) || ennemis(i).includes(k);
    const l = [1, 2, 3, 4, -1, -2, -3, -4].filter(l => { try { const q = b.validTargetLoc(l, p, t) && p.getAtLoc(l); return q && !q.fainted && va(q.side.n); } catch (e) { return false; } });
    return f === "raid" && i === 3 ? l.slice(0, 1) : l;
  };
  const relance = r => !!r.side.pokemon.some(p => p.reviving);
  const banc = (r, s) => { const rev = relance(r), ko = i => / fnt$/.test(r.side.pokemon[i].condition); return r.side.pokemon.map((_, i) => i).filter(i => rev ? ko(i) : i >= s.active.length && !ko(i)); };
  const passe = (s, r, k) => r.forceSwitch ? !r.forceSwitch[k] : !s.active[k] || s.active[k].fainted || !!s.active[k].volatiles.commanding;
  const formules = a => [a.canTerastallize && "terastallize", a.canMegaEvo && "mega", a.canMegaEvoX && "megax", a.canMegaEvoY && "megay", a.canUltraBurst && "ultra", a.canZMove && "zmove"].filter(Boolean);
  const parPlace = (b, s, r, k) => {
    if (passe(s, r, k)) return ["pass"];
    const l = banc(r, s).map(i => "switch " + (i + 1));
    if (r.forceSwitch) return l.length ? l : ["pass"];
    const a = r.active[k], o = [], f = formules(a);
    a.moves.forEach((m, i) => {
      if (m.disabled || m.pp === 0) return;
      const c = cibles(b, s.active[k], m.target), dg = D().moves.get(m.id).category !== "Status";
      (c.length ? c.map(z => " " + (z > 0 ? "+" + z : z)) : [""]).forEach(z => {
        if (dg && z && !ennemis(s.n).includes(s.active[k].getAtLoc(+z).side.n)) return;
        const mg = f.find(q => /mega|ultra/.test(q));
        o.push("move " + (i + 1) + z + (mg ? " " + mg : ""));
        if (dg && f.includes("terastallize")) o.push("move " + (i + 1) + z + " terastallize");
        if (dg && f.includes("zmove") && a.canZMove[i]) o.push("move " + (i + 1) + z + " zmove");
      });
    });
    if (!o.length) o.push("move 1");
    return a.trapped ? o : o.concat(l);
  };
  const combos = (b, i) => {
    const s = b.sides[i], r = s.activeRequest;
    if (r.teamPreview) return ["default"];
    let l = [[]];
    s.active.forEach((_, k) => {
      const o = parPlace(b, s, r, k);
      l = l.flatMap(c => o.map(x => /^switch/.test(x) && c.includes(x) ? r.forceSwitch ? "pass" : null : /tera|mega|zmove/.test(x) && c.some(z => z.endsWith(x.split(" ").pop())) ? x.replace(/ (tera|mega|zmove)\w*$/, "") : x).filter(Boolean).map(x => c.concat(x)));
    });
    return shuffle([...new Set(l.map(c => c.join(", ")))]);
  };
  const menace = (p, q) => {
    if (!p || !q || p.fainted || q.fainted) return 0;
    const ty = q.getTypes();
    return Math.min(1.3, Math.max(0, ...p.moveSlots.map(z => {
      const m = D().moves.get(z.id);
      if (m.category === "Status" || !immu(m.type, ty)) return 0;
      const ph = m.category === "Physical";
      return .84 * (m.basePower || 60) * p.storedStats[ph ? "atk" : "spa"] / q.storedStats[ph ? "def" : "spd"] * (p.hasType(m.type) ? 1.5 : 1) * 2 ** effi(m.type, ty) / q.maxhp * p.level / 100;
    })));
  };
  const note = (b, i) => {
    let v = 0;
    b.sides.forEach((s, k) => {
      if (k >= G().ordre.length) return;
      const am = ami(i, k), poids = G().fmt === "raid" && k === 3 || G().al && k === 1 && i !== 1 ? 7 : 1;
      let x = 0, viv = 0;
      s.pokemon.forEach(p => { if (p.fainted) return; viv++; x += .35 + .65 * p.hp / p.maxhp - ({ slp: .22, frz: .3, par: .12, brn: .1, tox: .14, psn: .07 }[p.status] || 0); });
      s.active.forEach(p => {
        if (!p || p.fainted) return;
        x += Object.values(p.boosts).reduce((a, z) => a + z, 0) * .055 * (p.hp / p.maxhp) + (p.volatiles.substitute ? .12 : 0) - (p.volatiles.leechseed ? .1 : 0) - (p.volatiles.confusion ? .06 : 0);
        if (am) x += .16 * ennemis(i).reduce((a, z) => { const q = b.sides[z] && b.sides[z].active[0]; return a + menace(p, q) - menace(q, p); }, 0);
      });
      const c = s.sideConditions;
      x -= ((c.stealthrock ? .05 : 0) + (c.spikes ? .03 * c.spikes.layers : 0) + (c.toxicspikes ? .03 : 0) + (c.stickyweb ? .03 : 0)) * Math.max(0, viv - 1);
      x += (c.reflect ? .1 : 0) + (c.lightscreen ? .1 : 0) + (c.auroraveil ? .18 : 0) + (c.tailwind ? .12 : 0);
      v += (am ? x : -x) * poids;
    });
    return v;
  };
  const ordi = i => {
    const b = CB.b, r = b.sides[i].activeRequest, lvl = G().lvl;
    if (r.teamPreview) {
      const l = b.sides[i].pokemon.map((p, z) => z), f = ennemis(i).flatMap(z => b.sides[z].pokemon), v = l.map(z => f.reduce((a, q) => a + menace(b.sides[i].pokemon[z], q) - menace(q, b.sides[i].pokemon[z]), 0) + Math.random() * 1.5);
      return "team " + l.sort((x, y) => v[y] - v[x]).map(z => z + 1).join("");
    }
    const l = combos(b, i).slice(0, i > 1 && G().ordre.length > 4 ? 12 : 48);
    if (l.length === 1) return l[0];
    const att = l.filter(x => !/switch/.test(x));
    if (lvl === 0 && att.length && Math.random() < .55) return att[0];
    const t0 = performance.now(), txt = JSON.stringify(State.serializeBattle(b)), autres = b.sides.map((_, k) => k).filter(k => k !== i && attend(k)).map(k => [k, combos(b, k)]), pts = l.map(x => /switch/.test(x) && !r.forceSwitch ? -.07 : 0), nb = lvl === 2 ? 7 : 2;
    let t = 0;
    for (; t < nb && (!t || performance.now() - t0 < 420 * Math.max(.25, rap())); t++) {
      const rep = autres.map(([k, o]) => { const a = o.filter(x => !/switch/.test(x)), z = a.length && Math.random() < .85 ? a : o; return [k, z[rand(z.length)]]; }), gr = [0, 0, 0, 0].map(() => 1 + rand(65534));
      l.forEach((o, z) => {
        const c = State.deserializeBattle(txt);
        c.prng = new c.prng.constructor(gr); c.trunc = b.trunc;
        rep.forEach(([k, x]) => { if (!c.sides[k].choose(x)) { c.sides[k].clearChoice(); c.sides[k].autoChoose(); } });
        if (!c.sides[i].choose(o)) { pts[z] -= 99; return; }
        c.sides.forEach(s => { if (s.activeRequest && !s.activeRequest.wait && !s.isChoiceDone()) s.autoChoose(); });
        try { if (c.allChoicesDone()) c.commitChoices(); pts[z] += note(c, i); } catch (e) { pts[z] -= 5; }
      });
    }
    let m = 0;
    pts.forEach((v, z) => { pts[z] = v / t + Math.random() * (lvl === 2 ? .02 : .12); if (pts[z] > pts[m]) m = z; });
    return l[m];
  };

  const STA = { brn: ["BRÛ", "#e0532b", "est brûlé"], par: ["PAR", "#d9a400", "est paralysé : il risque de ne pas pouvoir attaquer"], psn: ["PSN", "#9141cb", "est empoisonné"], tox: ["TOX", "#6d2a9e", "est gravement empoisonné"], slp: ["SOM", "#77808f", "s'endort"], frz: ["GEL", "#2f9fc4", "est gelé"] };
  const STX = { brn: ["Brûlé", "flamme", "Attaque ÷2", "Ses attaques physiques font moitié moins mal, et il perd des PV à chaque tour."], par: ["Paralysé", "eclair", "Vitesse ÷2", "Beaucoup plus lent, et une chance sur quatre de ne pas pouvoir attaquer."], psn: ["Empoisonné", "bulle", "−1/8 PV", "Perd 1/8 de ses PV à chaque tour."], tox: ["Toxik", "crane", "de pire en pire", "Le poison fait plus mal à chaque tour."], slp: ["Endormi", "z", "n'attaque plus", "Ne peut pas attaquer tant qu'il dort."], frz: ["Gelé", "glace", "n'attaque plus", "Ne peut pas attaquer. Une petite chance de dégeler à chaque tour."] };
  const VOX = {
    mimikpatate: ["etoile", "#d3202c", "Doit toucher un adversaire pour la refiler avant qu'elle explose."], confusion: ["etoile", "#b8338f", "Une chance sur trois de se frapper lui-même."], leechseed: ["pousse", "#2f7d35", "Perd 1/8 de ses PV à chaque tour, et l'adversaire les récupère."], substitute: ["", "#2f7d6b", "Un clone encaisse les coups à sa place."], taunt: ["", "#b3261e", "Obligé d'utiliser des attaques qui font des dégâts."], encore: ["", "#a85f0c", "Obligé de refaire la même attaque."], disable: ["", "#5a606b", "Une de ses attaques est bloquée."], yawn: ["z", "#5d6678", "S'endort à la fin du prochain tour, sauf s'il est remplacé."], curse: ["crane", "#5a2d82", "Perd un quart de ses PV à chaque tour."], attract: ["coeur", "#c9305f", "Une chance sur deux de ne pas attaquer."], torment: ["", "#6b4a3a", "Ne peut pas utiliser deux fois de suite la même attaque."], focusenergy: ["", "#a87400", "Ses coups critiques sont beaucoup plus fréquents."], aquaring: ["goutte", "#2467b5", "Récupère 1/16 de ses PV à chaque tour."], ingrain: ["feuille", "#2f7d35", "Récupère 1/16 de ses PV à chaque tour, mais ne peut plus partir."], magnetrise: ["", "#8a7600", "Les attaques Sol ne le touchent plus."], perishsong: ["crane", "#33283f", "K.O. quand le compteur arrive à zéro, sauf s'il est remplacé."], saltcure: ["", "#7b7466", "Perd 1/8 de ses PV à chaque tour, le double s'il est Eau ou Acier."], syrupbomb: ["", "#a8441a", "Sa Vitesse baisse à chaque tour."], healblock: ["", "#8a2f5e", "Ne peut plus récupérer de PV."], throatchop: ["", "#5a606b", "Ne peut plus utiliser d'attaques sonores."], partiallytrapped: ["", "#965016", "Perd 1/8 de ses PV à chaque tour et ne peut pas partir."], trapped: ["", "#5a606b", "Ne peut pas être remplacé."], protosynthesis: ["soleil", "#b85a10", "Sa meilleure stat est renforcée."], quarkdrive: ["eclair", "#6a4bc4", "Sa meilleure stat est renforcée."], flashfire: ["flamme", "#c0401a", "Ses attaques Feu sont renforcées."], charge: ["eclair", "#8a7600", "Sa prochaine attaque Électrik est deux fois plus forte."], embargo: ["", "#5a606b", "Son objet ne marche plus."], imprison: ["", "#6b3fa0", "Les attaques qu'il connaît sont interdites en face."], nightmare: ["crane", "#3b2f6a", "Perd un quart de ses PV à chaque tour tant qu'il dort."], smackdown: ["", "#7a5a3a", "Les attaques Sol le touchent."], glaiverush: ["", "#8a2f2f", "Les coups qu'il reçoit font deux fois plus mal jusqu'à sa prochaine attaque."]
  };
  const COMPTE = new Set(["taunt", "encore", "disable", "yawn", "magnetrise", "healblock", "throatchop", "embargo", "perishsong"]);
  const TERX = {
    raindance: ["goutte", "#2467b5", "Les attaques Eau sont plus fortes, les attaques Feu plus faibles."], primordialsea: ["goutte", "#1c4f94", "Les attaques Eau sont plus fortes, les attaques Feu ne marchent plus."], sunnyday: ["soleil", "#cc5f0e", "Les attaques Feu sont plus fortes, les attaques Eau plus faibles."], desolateland: ["soleil", "#a83c0a", "Les attaques Feu sont plus fortes, les attaques Eau ne marchent plus."], sandstorm: ["sable", "#8d6a2f", "Tout le monde perd 1/16 de ses PV par tour, sauf les types Roche, Sol et Acier."], hail: ["flocon", "#3a7fa8", "Tout le monde perd 1/16 de ses PV par tour, sauf les types Glace."], snowscape: ["flocon", "#3a7fa8", "Les types Glace ont plus de Défense."], snow: ["flocon", "#3a7fa8", "Les types Glace ont plus de Défense."], deltastream: ["vent", "#3b7d6d", "Les types Vol n'ont plus de faiblesse."],
    electricterrain: ["eclair", "#8a7000", "Au sol : attaques Électrik plus fortes, impossible de s'endormir."], grassyterrain: ["feuille", "#2f7d35", "Au sol : attaques Plante plus fortes, et un peu de PV récupérés à chaque tour."], mistyterrain: ["vent", "#b04c8a", "Au sol : pas de statut, et les attaques Dragon font moitié moins mal."], psychicterrain: ["spirale", "#8a3fae", "Au sol : attaques Psy plus fortes, et les attaques prioritaires ne marchent plus."], trickroom: ["sablier", "#5444b8", "Les plus lents jouent en premier."], gravity: ["", "#4a4e62", "Tout le monde est cloué au sol, et on rate moins."], wonderroom: ["", "#96661c", "Défense et Défense Spéciale sont échangées."], magicroom: ["", "#22668f", "Les objets ne marchent plus."],
    stealthrock: ["roc", "#75593c", "Blesse ceux qui entrent, surtout s'ils craignent la Roche."], spikes: ["picot", "#515a6b", "Blessent ceux qui entrent en touchant le sol."], toxicspikes: ["toxique", "#6b2fa0", "Empoisonnent ceux qui entrent en touchant le sol."], stickyweb: ["toile", "#59626f", "Ralentit ceux qui entrent."], reflect: ["mur", "#b8481a", "Dégâts physiques réduits ¤."], lightscreen: ["mur", "#947200", "Dégâts spéciaux réduits ¤."], auroraveil: ["mur", "#1f7f86", "Tous les dégâts réduits ¤."], tailwind: ["vent", "#2f7f73", "Toute l'équipe est deux fois plus rapide."], safeguard: ["mur", "#2f69a0", "Protège des altérations de statut."], mist: ["vent", "#56658a", "Protège des baisses de stats."]
  };
  const bitI = n => n ? `<img src="${SC.icone(n)}" alt="">` : "";
  const puce = (x, t, n, c) => `<i${c || ""} style="--s:${x[1]}">${bitI(x[0])}<span>${t}</span>${n ? `<b>${n}</b>` : ""}</i>`;
  const FINST = { brn: "n'est plus brûlé", par: "n'est plus paralysé", psn: "n'est plus empoisonné", tox: "n'est plus empoisonné", slp: "se réveille", frz: "n'est plus gelé" };
  const BO = { atk: ["L'Attaque", "Atq"], def: ["La Défense", "Déf"], spa: ["L'Attaque Spéciale", "AtS"], spd: ["La Défense Spéciale", "DéS"], spe: ["La Vitesse", "Vit"], accuracy: ["La Précision", "Pré"], evasion: ["L'Esquive", "Esq"] };
  const METEO = { raindance: ["Pluie", "Il se met à pleuvoir !", "La pluie s'arrête."], primordialsea: ["Déluge", "Une pluie diluvienne s'abat !", "Le déluge s'arrête."], sunnyday: ["Soleil", "Le soleil brille très fort !", "Le soleil redevient normal."], desolateland: ["Canicule", "Le soleil devient brûlant !", "La canicule retombe."], sandstorm: ["Sable", "Une tempête de sable se lève !", "La tempête de sable se calme."], hail: ["Grêle", "Il se met à grêler !", "La grêle s'arrête."], snowscape: ["Neige", "Il se met à neiger !", "La neige s'arrête."], snow: ["Neige", "Il se met à neiger !", "La neige s'arrête."], deltastream: ["Vent", "Un vent mystérieux protège les types Vol !", "Le vent mystérieux tombe."] };
  const CHAMP = { electricterrain: ["Champ Électrifié", "#e6c229"], grassyterrain: ["Champ Herbu", "#5fae4b"], mistyterrain: ["Champ Brumeux", "#e8a6d3"], psychicterrain: ["Champ Psychique", "#b36fd1"], trickroom: ["Distorsion", "#7a6bd6"], gravity: ["Gravité", "#5b5f73"], wonderroom: ["Zone Étrange", "#c08a3e"], magicroom: ["Zone Magique", "#3e8ac0"] };
  const COTES = { stealthrock: ["Piège de Roc", "Des pierres pointues flottent"], spikes: ["Picots", "Des picots s'éparpillent"], toxicspikes: ["Pics Toxik", "Des pics empoisonnés s'éparpillent"], stickyweb: ["Toile Gluante", "Une toile gluante s'étend"], reflect: ["Protection", "Un mur contre les attaques physiques se dresse"], lightscreen: ["Mur Lumière", "Un mur contre les attaques spéciales se dresse"], auroraveil: ["Voile Aurore", "Un voile d'aurore descend"], tailwind: ["Vent Arrière", "Le vent souffle dans le dos"], safeguard: ["Rune Protect", "Un voile protège des statuts"], mist: ["Brume", "Une brume protège"] };
  const VOL = { mimikpatate: ["Bombe", "tient la patate chaude !", "n'a plus la bombe."], confusion: ["Confus", "devient confus !", "n'est plus confus."], leechseed: ["Vampigraine", "se fait planter une Vampigraine !", "n'a plus de Vampigraine."], substitute: ["Clone", "crée un clone !", "perd son clone !"], taunt: ["Provoc", "répond à la provocation !", "n'est plus provoqué."], encore: ["Encore", "est obligé de recommencer !", "n'est plus obligé de recommencer."], disable: ["Entrave", "a une attaque bloquée !", "retrouve son attaque."], yawn: ["Bâillement", "commence à s'endormir…", ""], curse: ["Maudit", "est maudit !", ""], attract: ["Amoureux", "tombe amoureux !", "n'est plus amoureux."], torment: ["Tourmente", "ne peut plus répéter la même attaque !", ""], focusenergy: ["Puissance", "se concentre à fond !", ""], aquaring: ["Anneau Hydro", "s'entoure d'un anneau d'eau !", ""], ingrain: ["Racines", "plante ses racines !", ""], magnetrise: ["Vol Magnétik", "lévite !", "ne lévite plus."], perishsong: ["Requiem", "", ""], saltcure: ["Salaison", "est couvert de sel !", ""], syrupbomb: ["Sirop", "est couvert de sirop !", ""], healblock: ["Anti-Soin", "ne peut plus se soigner !", "peut à nouveau se soigner."], throatchop: ["Muet", "ne peut plus utiliser de son !", "retrouve sa voix."], partiallytrapped: ["Piégé", "", ""], trapped: ["Coincé", "", ""], protosynthesis: ["Paléosynthèse", "", ""], quarkdrive: ["Charge Quantique", "", ""], flashfire: ["Torche", "alimente son feu !", ""], charge: ["Chargé", "se charge d'électricité !", ""], embargo: ["Embargo", "ne peut plus utiliser d'objet !", ""], imprison: ["Possessif", "verrouille ses attaques chez l'adversaire !", ""], nightmare: ["Cauchemar", "fait des cauchemars !", ""], smackdown: ["À terre", "tombe au sol !", ""], glaiverush: ["À découvert", "", ""] };
  const CANT = { flinch: "a peur et n'attaque pas !", par: "est paralysé, il ne peut pas attaquer !", slp: "dort profondément.", frz: "est gelé, il ne peut pas bouger !", recharge: "doit se reposer.", attract: "est trop amoureux pour attaquer !", truant: "paresse…", focuspunch: "perd sa concentration !", nopp: "n'a plus de PP !", taunt: "est provoqué, impossible d'utiliser cette attaque !", disable: "ne peut pas utiliser cette attaque !", gravity: "est cloué au sol par la gravité !", imprison: "a cette attaque verrouillée !", healblock: "ne peut pas se soigner !", throatchop: "ne peut pas utiliser de son !", shelltrap: "n'a pas déclenché son piège." };
  const CAUSES = { mimikbombe: "est pris dans l'explosion !", mimikmeteorite: "est percuté par la météorite !", mimikzone: "souffre dans la zone.", mimikrusse: "prend la balle !", mimikpatate: "avait la bombe dans les mains !", recoil: "subit le contrecoup.", brn: "souffre de sa brûlure.", psn: "souffre du poison.", tox: "souffre du poison.", leechseed: "se fait aspirer par la Vampigraine.", confusion: "est si confus qu'il se blesse !", sandstorm: "est fouetté par la tempête de sable.", hail: "est frappé par la grêle.", stealthrock: "est transpercé par le Piège de Roc !", spikes: "se blesse sur les Picots !", lifeorb: "perd des PV à cause de son Orbe Vie.", rockyhelmet: "se blesse sur le Casque Brut !", curse: "souffre de la malédiction.", nightmare: "fait un cauchemar.", saltcure: "souffre de la Salaison.", highjumpkick: "s'écrase au sol !", jumpkick: "s'écrase au sol !", supercellslam: "s'écrase au sol !", strugglerecoil: "subit le contrecoup." };
  const nomEff = x => { const s = String(x).replace(/^(move|ability|item): ?/, ""), i = toID(s); return /^item:/.test(x) ? nO(i) : /^ability:/.test(x) ? nT(i) : C.has(i) ? nC(i) : T.has(i) ? nT(i) : O.has(i) ? nO(i) : METEO[i] ? METEO[i][0] : CHAMP[i] ? CHAMP[i][0] : VOL[i] ? VOL[i][0] : s; };
  const qui = s => { const m = /^p(\d)([a-d])?: (\d+)$/.exec(s || ""); if (!m || !CB.c[m[1] - 1]) return null; const z = +m[1] - 1; return { m: CB.c[z].eq[+m[3]], s: z, p: G().fmt === "double" && m[2] ? m[2].charCodeAt(0) - 97 : 0 }; };
  const nP = m => m.nom || pkDe(m.sp).n, tyM = m => m.mt || D().species.get(m.sp).types;
  const mug = m => `<span class="mug${m.fu ? " fus" : ""}">${[pkDe(m.sp).id].concat(m.fu || []).map(i => `<img src="${SC.portrait(i)}" data-pm="${i}" alt="">`).join("")}</span>`;
  const maitre = s => name(G().ordre[s]).replace(" (ordi)", "");
  const nomM = m => { const n = nP(m), c = cote(), autre = G().ordre.length === 2; return m.s === c ? n : RG(1) && m.s % 2 ? n + (G().rog.adv.y === "s" ? " sauvage" : " adverse") : c >= 0 && autre ? n + " adverse" : n + " " + de(maitre(m.s)).replace(/^de /, "de "); };

  const ZIK = EFFETS.zik;
  const theme = () => { const g = G(), l = g.zik ? ZIK.filter(x => x.id === g.zik) : g.gen ? ZIK.filter(x => x.g === g.gen) : ZIK; return l[(g.graine ? g.graine[1] : rand(999)) % l.length]; };
  const lieu = () => { const g = G(), l = Object.keys(SC.LIEUX); return g.lieu || theme().d || l[g.graine[0] % l.length]; };
  const decor = k => `<img class="dec" src="decors/${k}.webp" alt=""><div class="cha"></div><div class="vo"></div>`;
  const LOIN3 = [[24, 1], [66, 1]], LOIN4 = [[20, 1], [50, 0], [80, 1]];
  const POS = { raid: [[[57, 1]], [[17, 0], [50, 1], [83, 0]]], solo: [[[60, 1]], [[36, 1]]], double: [[[55, 0], [82, 1]], [[14, 0], [33, 1]]] };
  POS.multi = POS.double;
  POS.m3 = [[[46, 0], [66, 1], [86, 0]], [[12, 0], [28, 1], [44, 0]]];
  POS.m4 = [[[38, 0], [55, 1], [72, 0], [88, 1]], [[10, 0], [23, 1], [36, 0], [49, 1]]];
  const places = () => {
    const p = pres(), loin = G().ordre.map((_, i) => i).filter(i => !p.includes(i) && !fantome(i)), f = G().fmt, k = f === "double" ? [0, 1] : [0], mk = (l, z) => l.flatMap(s => k.map(c => ({ s, c, dos: z === 1 }))).map((x, i) => ({ ...x, xy: (G().al && !z ? [[58, 1]] : f === "raid" && p[0] === 3 ? [LOIN4, [[32, 1]]][z] : foule() ? [loin.length < 3 ? LOIN3 : LOIN4, [[30, 1]]][z] : POS[f === "multi" && G().ordre.length > 4 ? "m" + G().ordre.length / 2 : f][z])[i] }));
    return mk(loin, 0).concat(mk(p, 1));
  };
  const el = (t, s, c) => $("arene").querySelector(`[data-${t}="${s}-${c}"]`);
  const fantome = i => !!G().al && i % 2 === 1 && i > 1;
  const actif = (s, c) => { const z = CB.c[s].act[c || 0]; return z === undefined || z === null ? null : CB.c[s].eq[z]; };
  const placeDe = m => { const c = CB.c[m.s].act.indexOf(m.i); return c < 0 ? null : c; };

  const VIT = [1, 2, 4, 8, 99], rap = () => 1 / S.pvx, nVit = () => S.pvx > 8 ? "Max" : "×" + S.pvx;
  if (!VIT.includes(S.pvx)) S.pvx = S.pvit ? 2 : 1;
  const TX = `<button data-c="vit" class="ic">Vitesse</button><button data-c="det" class="ic">Détail des attaques</button><button data-c="site" class="ic nu">Menu du site</button><button data-c="ff" class="ic nu">Abandonner</button>`;
  const teinte = s => { const p = pres(); return p.includes(s) ? "#2a7de1" : !foule() && p[0] !== 3 ? "#d3202c" : ["#d3202c", "#7b3fb5", "#23803f"][G().ordre.map((_, i) => i).filter(i => !p.includes(i)).indexOf(s)]; };
  [["vm", 45], ["vb", 70], ["vc", 60]].forEach(([k, v]) => { if (!(S[k] >= 0)) S[k] = v; });
  const jukes = () => `<select class="field" data-juk aria-label="Choisir la musique"><option value="">Au hasard</option>${[...new Set(ZIK.map(z => z.j))].map(j => `<optgroup label="${esc(j)}">${ZIK.filter(z => z.j === j).map(z => `<option value="${z.id}"${S.pjuk === z.id ? " selected" : ""}>${esc(z.n)}</option>`).join("")}</optgroup>`).join("")}</select>`;
  const noteB = `<button class="mn nt" data-mz="ouv" aria-label="Musique" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v10.300A3.800 3.800 0 1 0 11.500 18V8.500l7-1.700v5.500A3.800 3.800 0 1 0 21 16V2z"/></svg><b></b></button>`;
  const reglo = () => `<div class="jk"><label><span>Musique</span>${jukes()}</label></div>${[["vm", "Musique"], ["vb", "Bruitages"], ["vc", "Cris"]].map(([k, t]) => `<label class="vol"><span>${t}</span><input type="range" min="0" max="100" step="5" data-vol="${k}" value="${S[k]}" style="--v:${S[k]}%"><b>${S[k]}</b></label>`).join("")}`;
  const taille = () => { const cb = $("arene").querySelector(".cb"); if (cb) cb.style.setProperty("--zh", innerWidth >= 700 || innerWidth > innerHeight ? Math.min(innerHeight / 988, innerWidth / 1650) : Math.max(.8, Math.min(1.4, innerWidth / 390 * Math.min(1, innerHeight / 780)))); };
  addEventListener("resize", taille);
  const dresse = () => {
    const pl = places(), g = G(), hud = (k, l) => `<div class="hud ${k}"><div class="dr ${k}"></div><div class="pls ${k}">${l.map(p => `<button class="pl" data-pl="${p.s}-${p.c}" data-c="fi" style="--k:${teinte(p.s)}" hidden></button>`).join("")}</div></div>`;
    sac = false;
    $("arene").innerHTML = `<div class="cb f-${foule() ? "tous" : g.fmt} g-${g.fmt} n${g.ordre.length}${RG(1) && g.rog.adv.bos ? " bos" : ""}${RG(1) && g.rog.adv.alp ? " alp" : ""}${aPlusieurs() ? " co" : ""}${RG(1) && g.rog.adv.y === "s" ? " svg" : ""}"><div class="ar"><div class="tre"><div class="scn">${decor(lieu())}${["sol", "mon", "mur"].map(z => pl.map(p => `<div class="mon ${z === "mon" ? "" : z + " "}${p.dos ? "dos" : "face"} r${p.xy[1]}" data-${z}="${p.s}-${p.c}" style="left:${p.xy[0]}%;--x:${p.xy[0]}%;--k:${teinte(p.s)}"></div>`).join("")).join("")}<canvas class="gr2"></canvas><div class="met"></div></div></div></div>${hud("loin", pl.filter(p => !p.dos))}${hud("pres", pl.filter(p => p.dos))}<div class="prv" hidden></div><div class="tp" aria-hidden="true"></div><div class="cbT"><h2></h2><button class="mn vt" data-c="vit" aria-label="Vitesse du combat">${nVit()}</button>${noteB}<span class="chx"></span><button class="mn mu" data-c="muet" aria-label="Couper le son"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z"/><path class="on" d="M16 8c2.500 2 2.500 6 0 8M18.500 5c4.500 4 4.500 10 0 14"/><path class="off" d="m16.500 9 6 6m0-6-6 6"/></svg></button><button class="mn" data-c="opt" aria-label="Options" aria-expanded="false"><i></i></button></div><div class="ctl"><i class="cur" aria-hidden="true"></i><div class="ann" aria-hidden="true"></div><p class="msg" role="status"></p><div class="pan"></div></div><div class="lien" aria-hidden="true"></div><div class="opt">${reglo()}<div class="cbB">${TX}</div><p class="gpx">${GP}Le gros plan sort la première fois qu'un Pokémon lance une très grosse attaque : elle porte ce signe. Il sort aussi à chaque Méga-Évolution, Téracristal et attaque Z. « Passer » le saute.</p><details class="jr" open><summary>Journal du combat</summary><div class="jrl"></div></details><details class="cre"><summary>Crédits</summary><p>Pokémon appartient à Nintendo, Creatures et GAME FREAK. Mimik est un site de fans, gratuit.</p><p>Icônes des types : <a href="https://github.com/partywhale/pokemon-type-icons" target="_blank" rel="noopener">partywhale</a> (MIT).</p><p>Pokémon, bruitages et musiques : <a href="https://github.com/pagefaultgames/pokerogue-assets" target="_blank" rel="noopener">PokéRogue</a> (CC BY-NC-SA 4.0), avec des bruitages de Pokémon Reborn. Portraits : <a href="https://sprites.pmdcollab.org" target="_blank" rel="noopener">PMD SpriteCollab</a> (CC BY-NC 4.0). Illustrations : <a href="https://pokeapi.co" target="_blank" rel="noopener">PokéAPI</a>. Moteur et cris : <a href="https://pokemonshowdown.com" target="_blank" rel="noopener">Pokémon Showdown</a>.</p></details></div></div>`;
    taille();
    CB.journal.forEach(ecrit);
    informe(); bandeau(); outils(); sols();
    pl.forEach(p => pose(p.s, p.c));
    meteo();
    SC.decor($("arene").querySelector(".scn"), lieu());
    CB.c.forEach(c => c.eq.forEach(m => { SC.charge(vu(m)).catch(() => {}); [pkDe(m.sp).id].concat(m.fu || []).forEach(i => SC.affine(i).then(() => $("arene").querySelectorAll(`[data-pm="${i}"]`).forEach(x => { x.src = SC.portrait(i); }), () => {})); }));
    FX.prepare(["coup", "fort", "faible", "ko", "monte", "baisse", "ball", "jette", "soin", "fissure", "clic"]);
  };
  const outils = () => { const q = k => $("arene").querySelector(`.cbB [data-c="${k}"]`); if (!q("vit")) return; $("arene").querySelector(".mu").setAttribute("aria-pressed", !!S.pmu); q("det").setAttribute("aria-pressed", !!S.pdet); q("vit").setAttribute("aria-pressed", S.pvx > 1); q("vit").textContent = "Vitesse " + nVit(); $("arene").querySelector(".vt").textContent = nVit(); q("ff").hidden = CB.b.ended || aPlusieurs() && !hote(me()) || !G().ordre.some((_, i) => aMoi(i)); };
  const grand = () => { const a = RG(1) && G().rog.adv; return !a ? "" : a.alp ? a.rev ? "Revanche" : "Raid" : a.bos ? "Boss" : a.riv ? "Rival" : a.cha ? "Champion" : ""; };
  const entree = async () => {
    if (CB.vite || calme.matches || document.hidden) return;
    const a = G().rog.adv, t = grand(), d = document.createElement("div"), c = CB;
    d.className = "bsi dr2"; d.style.setProperty("--d", 2300 * rap() + "ms");
    d.innerHTML = `<i></i><i></i><img src="${SD}sprites/trainers/${a.spr}.png" alt=""><div>${gros(t)}<p>${esc(a.n)}</p><small>${a.l.length} Pokémon</small></div>`;
    $("arene").querySelector(".cb").append(d); bruit("fissure"); setTimeout(() => d.isConnected && bruit("fort"), 420 * rap());
    await dodo(2300); if (!c.mort) d.remove();
  };
  const PRISME = ["#ff5a4f", "#ffb02e", "#ffe14d", "#5fe08a", "#4fd0ff", "#7f8bff", "#e07bff"];
  const faille = () => { const p = (r, k) => Array.from({ length: 26 }, (_, i) => { const a = i * Math.PI / 13, q = (i % 2 ? .3 : .62 + Math.random() * .38) * r; return (i ? "L" : "M") + (Math.cos(a) * q).toFixed(1) + " " + (Math.sin(a) * q * k).toFixed(1); }).join("") + "z"; return `<svg viewBox="-100 -34 200 68" aria-hidden="true"><path d="${p(98, .3)}" fill="#08060a"/><path d="${p(66, .27)}" fill="var(--t)"/><path d="${p(38, .25)}" fill="#fff6e4"/></svg>`; };
  const surgit = async (m, B) => {
    const a = G().rog.adv, c = CB, x = a.l[0], n = nP(m), T = a.ult ? 5200 : a.alp ? 4300 : 3300, cb = $("arene").querySelector(".cb"), s = cb.querySelector(".scn"), d = document.createElement("div"), h = document.createElement("div"), t0 = a.ult ? 3600 : 0, y = TYX[ti(tyM(m)[0])][1];
    let fini = false;
    const t1 = performance.now();
    const pas = async u => { const t = performance.now(), r = (t0 + T * u) * rap() - t + t1; if (fini || c.mort || r < 5) return; await dodo(r / rap()); if (performance.now() - t < r * .8) fini = true; };
    const om = [...B.d.querySelectorAll(".om,.pi,.et")], cache = (e, ms) => e.animate([{ opacity: 0 }, { opacity: 0 }], { duration: ms * rap() });
    d.className = h.className = "srg" + (a.alp ? " alf" : "") + (a.ult ? " ult" : "");
    [d, h].forEach(e => { e.style.cssText = `--d:${T * rap()}ms;--w:${t0 * rap()}ms;--t:${y};--n:${Math.max(5, n.length)};--x:${B.x}px;--y:${B.b}px`; });
    d.innerHTML = `<i class="nui"></i>${a.ult ? '<i class="rai"></i>' : ""}<div class="nom"><b>${[...n].map((l, i) => `<u style="--i:${i};--c:${a.ult ? PRISME[i % 7] : "#ffeccb"}">${l === " " ? "&nbsp;" : esc(l)}</u>`).join("")}</b></div><div class="fai">${faille()}</div>`;
    h.classList.add("dev"); h.innerHTML = `<i></i><i></i>${a.ult ? `<div class="eve"><img src="${art(800)}" alt=""><p>Il a mangé la lumière</p></div>` : ""}<div class="brg">${gros(grand())}<p><b>Niveau ${x.lv}</b> ${a.alp ? "3 phases. " + (a.rev ? "Dernière chance." : aPlusieurs() ? "Vous tous contre lui." : "Impossible à attraper.") : x.bar > 1 ? x.bar + " barres de vie. Casse-les pour l'attraper." : ""}</p></div>`;
    const monte = B.i.animate([{ transform: "translateY(102%)", clipPath: "inset(-10% -30% 102% -30%)", filter: "brightness(0)" }, { transform: "translateY(64%)", clipPath: "inset(-10% -30% 64% -30%)", filter: "brightness(0)", offset: .3 }, { transform: "translateY(58%)", clipPath: "inset(-10% -30% 58% -30%)", filter: "brightness(0)", offset: .5 }, { transform: "translateY(0)", clipPath: "inset(-10% -30% 0% -30%)", filter: "brightness(0)", easing: "linear" }], { duration: T * .34 * rap(), delay: (t0 + T * .24) * rap(), fill: "both", easing: "cubic-bezier(.3,0,.2,1)" });
    om.forEach(e => cache(e, t0 + T * .6));
    s.insertBefore(d, s.querySelector(".mon")); cb.append(h); cb.classList.add("srgi");
    const roc = k => { gerbe(B.x, B.b, k, 620 * (B.H / 900 + .4), ["#1c1715", "#6b5a4c", "#3b2f2a"], "roc", { g: 1500, a: -1.57, e: 1, l: 2, s: 2.2 }); FX.secoue(7); };
    if (a.ult) { bruit("fissure"); await pas(-.4); if (!fini) bruit("brille"); await pas(-.12); if (!fini) bruit("fort"); await pas(0); }
    if (!fini) { bruit("fissure"); FX.secoue(12); roc(10); }
    await pas(.2); if (!fini) { bruit("earthquake", { max: 1500 }); roc(16); }
    await pas(.32); if (!fini) roc(12);
    await pas(.46); if (!fini) roc(22);
    await pas(.59);
    monte.cancel();
    if (!fini) {
      crie(m, a.alp); bruit("fort"); FX.image(110); FX.secoue(26); FX.voile("#fff", 420); FX.cadre(B.x, B.b - B.h * .45, a.alp ? 1.3 : 1.7, T * .46, .84);
      B.i.animate([{ filter: "brightness(9)" }, { filter: "none" }], { duration: 480 * rap() });
      fx(6, B.x, B.b - 6, B.h * 5, B.h * 1.5, 700, a.ult ? PAL[13] : PAL[ti(tyM(m)[0])] || PAL[0]); gerbe(B.x, B.b - B.h / 2, 30, 760, a.ult ? [PRISME[0], PRISME[2], PRISME[4]] : ["#fff", y, "#ffeccb"], "losange", { l: 1.8 });
      if (fiM(m).c) bruit("brille", { dl: 300 });
    }
    await pas(1);
    d.remove(); h.remove(); cb.classList.remove("srgi");
  };
  const titre = () => { const h = $("arene").querySelector(".cbT h2"); if (h) h.innerHTML = RG(1) ? `Vague <b>${G().rog.v}</b>` : CB.tour ? `Tour <b>${CB.tour}</b>` : ""; };
  const bandeau = () => {
    const p = pres(), g = G();
    titre();
    [["loin", g.ordre.map((_, i) => i).filter(i => !p.includes(i) && !fantome(i))], ["pres", p]].forEach(([k, l]) => {
      const d = $("arene").querySelector(".dr." + k);
      if (d) d.innerHTML = l.map(s => `<div class="dre" style="--k:${teinte(s)}"><b>${esc(maitre(s))}</b><span class="eqi">${CB.c[s].eq.map(m => `<img src="${sprite(m.k)}" alt="${esc(nP(m))}"${m.ko ? ' class="hs"' : placeDe(m) !== null ? ' class="la"' : ""}>`).join("")}</span>${role(s)}<span class="pg">${Object.entries(CB.c[s].cond).map(([c, n]) => puce(TERX[c] || ["", "#4a4d58"], (COTES[c] ? COTES[c][0] : esc(nomEff(c))) + (n > 1 ? " ×" + n : ""), duree(CB.b.sides[s].sideConditions[c]), ' data-c="fi" data-pl="ter"')).join("")}</span></div>`).join("");
    });
  };
  const duree = x => !CB.joue && x && x.duration ? x.duration : "";
  const role = s => {
    const g = G(), c = cote(), i = CB.inf;
    if (!i) return "";
    if (g.fmt === "royal") { const z = i.sc.find(x => x.i === s); return `<em class="ro" title="Un point par K.O., un point par Pokémon debout"><b>${z.ko + z.viv}</b> pts</em>`; }
    if (g.fmt !== "chasse" || !i.viv[s] || i.viv.filter(Boolean).length < 2) return "";
    return `<em class="ro${i.pr[s] === c ? " al" : ""}">${i.pr[s] === c ? "te chasse" : "chasse <b>" + esc(maitre(i.pr[s])) + "</b>"}</em>`;
  };
  const informe = () => { if (foule()) { const v = CB.b.sides.slice(0, G().ordre.length).map(s => s.pokemonLeft > 0); CB.inf = { sc: score(), viv: v, pr: v.map((_, i) => proie(i, k => v[k])) }; } };
  const terrain = () => {
    const f = CB.b.field, l = CB.meteo ? [[CB.meteo, METEO[CB.meteo][0], f.weatherState]] : [];
    return l.concat(Object.keys(CB.champs).map(x => [x, CHAMP[x] ? CHAMP[x][0] : nomEff(x), f.terrain === x ? f.terrainState : f.pseudoWeather[x]]));
  };
  const sols = () => {
    places().forEach(({ s, c }) => {
      const a = el("sol", s, c), b = el("mur", s, c), k = CB.c[s].cond, cle = JSON.stringify(k);
      if (!a || a._k === cle) return;
      a._k = cle;
      const cv = document.createElement("canvas");
      SC.sol(cv, k); a.replaceChildren(cv);
      if (k.stealthrock) [[-58, 34], [-40, 66], [46, 58], [62, 24]].forEach(([x, y], i) => { const r = SC.roche(i), z = document.createElement("canvas"); z.width = r.width; z.height = r.height; z.getContext("2d").drawImage(r, 0, 0); z.className = "rc"; z.style.cssText = `left:${x}px;bottom:${y}px;animation-delay:${-i * .7}s`; a.append(z); });
      b.innerHTML = [["reflect", "#ff8a4a"], ["lightscreen", "#ffd84a"], ["auroraveil", "#5fe0d8"]].filter(z => k[z[0]]).map((z, i) => `<i style="--m:${z[1]};--i:${i}"></i>`).join("");
    });
  };
  const meteo = () => {
    const c = Object.keys(CB.champs), t = c.find(x => /terrain/.test(x)), m = $("arene").querySelector(".met"), h = $("arene").querySelector(".cha");
    if (!m) return;
    h.style.setProperty("--c", t ? CHAMP[t][1] : c.includes("trickroom") ? CHAMP.trickroom[1] : "transparent");
    h.classList.toggle("on", !!(t || c.includes("trickroom")));
    const k = { raindance: "pluie", primordialsea: "deluge", sunnyday: "soleil", desolateland: "canicule", sandstorm: "sable", hail: "grele", snow: "neige", snowscape: "neige", deltastream: "vent" }[CB.meteo] || "", scn = m.closest(".scn") || $("arene").querySelector(".scn");
    m.className = "met " + k; scn.dataset.t = k;
    SC.temps(scn, m, k, Math.max(1.8, 2.4 * (parseFloat($("arene").querySelector(".cb").style.getPropertyValue("--zh")) || 1)));
    $("arene").querySelector(".chx").innerHTML = terrain().map(([k, t, d]) => puce(TERX[k] || ["", "#4a4d58"], t, duree(d), ' data-c="fi" data-pl="ter"')).join("");
  };
  const pose = (s, c) => {
    const d = el("mon", s, c), m = actif(s, c), dos = pres().includes(s);
    if (!d) return;
    if (!m || m.ko) { d.innerHTML = ""; d._sp = ""; plaque(s, c); return; }
    const u = src(m, dos), cle = u + m.i;
    if (d._sp !== cle) {
      d._sp = cle;
      const cv = document.createElement("canvas"), om = document.createElement("canvas"), et = document.createElement("canvas");
      cv.className = "sp"; om.className = "om"; et.className = "et"; d._e = { st: "", vol: [], maj() {} }; cv.width = cv.height = om.width = om.height = 160; cv.style.width = om.style.width = "80px";
      cv.setAttribute("role", "img"); cv.setAttribute("aria-label", nP(m));
      SC.sprite(cv, om, { ...vu(m), teinte: SC.LIEUX[lieu()][3], et, etat: d._e, al: fiM(m).al }).catch(() => { const im = new Image(), aut = [SD + "sprites/gen5" + (dos ? "-back" : "") + "/" + image(m.sp) + ".png", sprite(m.k)]; im.className = "sp"; im.alt = nP(m); im.onerror = () => { im.classList.add("px"); if (aut.length) im.src = aut.shift(); }; im.src = u; cv.replaceWith(im); om.remove(); et.remove(); });
      d.style.setProperty("--tb", (regle("tail") ? Math.max(.6, Math.min(1.55, m.lv / 95)) : 1) * (G().fmt === "raid" && s === 3 ? 1.6 : 1));
      d.innerHTML = '<i class="pi"></i><span class="bu"></span>';
      d.insertBefore(om, d.lastChild); d.insertBefore(cv, d.lastChild); d.insertBefore(et, d.lastChild);
      FX.prepare(m.mv || CB.b.sides[m.s].pokemon.find(p => +p.name === m.i).moves);
    }
    d.classList.toggle("alph", !!fiM(m).al);
    d.classList.toggle("clo", m.vol.includes("substitute"));
    d.style.setProperty("--te", m.tera ? TYX[ti(m.tera)][1] : "transparent");
    d.classList.toggle("tera", !!m.tera);
    plaque(s, c);
  };
  const coulPv = h => h > 50 ? "#3fc655" : h > 20 ? "#ffcb05" : "#ff3b3b";
  const mult = (k, v) => { const b = /acc|eva/.test(k) ? 3 : 2, x = v > 0 ? (b + v) / b : b / (b - v); return "×" + (Math.round(x * 100) / 100).toLocaleString("fr"); };
  const compte = (d, v, f) => { const a = d._v === undefined || CB.vite || document.hidden ? v : d._v, t0 = performance.now(), id = d._t = (d._t || 0) + 1, pas = t => { if (d._t !== id) return; const u = Math.min(1, Math.max(0, (t - t0) / 420 / rap())); d.innerHTML = f(Math.round(a + (v - a) * u)); if (u < 1 && a !== v) requestAnimationFrame(pas); }; d._v = v; pas(t0); };
  const SEXE = { M: '<svg class="sx" viewBox="0 0 12 12"><path d="M7 1h4v4M10.5 1.5 7 5" /><circle cx="4.7" cy="7.3" r="3.2"/></svg>', F: '<svg class="sx f" viewBox="0 0 12 12"><path d="M6 7.5V12M3.8 10h4.4"/><circle cx="6" cy="4.2" r="3.2"/></svg>' };
  const tyr = l => `<span class="tyr">${l.map(t => rond(ti(t))).join("")}</span>`;
  const fleches = v => { const a = v > 0 ? "▲" : "▼", n = Math.abs(v); return n < 4 ? a.repeat(n) : a + n; };
  const joueur = m => CB.b.sides[m.s].pokemon.find(p => +p.name === m.i);
  const perte = m => {
    const g = D().gen, p = joueur(m), ty = p.getTypes(), v = p.volatiles, tal = m.s === cote() ? p.ability : m.tal;
    if (tal === "magicguard" || m.hp <= 0) return 0;
    const st = { brn: g > 1 && g < 7 ? 1 / 8 : 1 / 16, psn: g > 1 ? 1 / 8 : 1 / 16, tox: Math.min(15, (p.statusState.stage || 0) + 1) / 16 }[m.st] || 0, w = CB.meteo, a = (...l) => l.some(t => ty.includes(t));
    let x = tal === "poisonheal" && /psn|tox/.test(m.st) ? 0 : st;
    if (m.vol.includes("leechseed")) x += 1 / 8;
    if (m.vol.includes("saltcure")) x += a("Water", "Steel") ? 1 / 4 : 1 / 8;
    if (m.vol.includes("curse")) x += 1 / 4;
    if (m.vol.includes("partiallytrapped")) x += g > 5 ? 1 / 8 : 1 / 16;
    if (w === "sandstorm" && !a("Rock", "Ground", "Steel") || w === "hail" && !a("Ice")) x += 1 / 16;
    return Math.min(m.hp, x * 100 / (p.mkx || 1));
  };
  const DOPE = { guts: [/brn|psn|tox/, "Attaque ×1,5", "augmente son Attaque de moitié"], quickfeet: [/./, "Vitesse ×1,5", "augmente sa Vitesse de moitié"], marvelscale: [/./, "Défense ×1,5", "augmente sa Défense de moitié"], toxicboost: [/psn|tox/, "Physique ×1,5", "augmente ses attaques physiques de moitié"], flareboost: [/brn/, "Spéciale ×1,5", "augmente ses attaques spéciales de moitié"], poisonheal: [/psn|tox/, "+1/8 PV", "lui rend 1/8 de ses PV à chaque tour au lieu de lui en enlever"] };
  const stx = m => {
    const x = STX[m.st], p = x && m.s % 2 === pres()[0] % 2 && joueur(m), a = p && [p.ability].concat(Object.keys(p.volatiles).map(k => k.replace("ability:", ""))).find(k => DOPE[k] && DOPE[k][0].test(m.st));
    return a ? [x[0], x[1], DOPE[a][1], `${nT(a)} ${DOPE[a][2]}.${a === "poisonheal" ? "" : m.st === "brn" || m.st === "psn" || m.st === "tox" ? " Il perd quand même des PV à chaque tour." : ""}`] : x;
  };
  const etiquettes = m => {
    const x = stx(m), v = joueur(m).volatiles, bou = G().fmt === "raid" && m.s === 3 && !CB.joue && CB.b.sides[3].mkbou;
    return (x ? `<i class="stt" style="--s:${STA[m.st][1]}">${bitI(x[1])}<b>${x[0]}</b><small>${m.st === "par" && D().gen < 7 ? "Vitesse ÷4" : x[2]}</small></i>` : "") + `<span class="etq">${G().al && m.s === 1 && !CB.joue && CB.b.mkraid.ch ? puce(["eclair", "#e3101c"], nC(CB.b.sides[1].pokemon[0].set.mo.ult) + " arrive", Math.max(1, Math.ceil(CB.b.mkraid.b / CB.b.sides[1].pokemon[0].maxhp * 100)) + " % à enlever") : ""}${bou ? puce(["mur", "#8a2020"], "Bouclier", bou) : ""}${m.tera ? `<i style="--s:${TYX[ti(m.tera)][1]}"><span>Téra ${TYX[ti(m.tera)][0]}</span></i>` : ""}${Object.entries(m.bo).filter(z => z[1]).map(([k, w]) => `<i class="${w > 0 ? "up" : "dn"}"><span>${BO[k][1]}</span> ${fleches(w)}</i>`).join("")}${m.vol.filter(w => VOL[w]).map(w => puce(VOX[w], VOL[w][0], COMPTE.has(w) ? duree(v[w]) : "")).join("")}</span>`;
  };
  const plaque = (s, c) => {
    const d = el("pl", s, c), m = actif(s, c), e = (el("mon", s, c) || {})._e;
    if (e && m && (e.st !== m.st || e.vol.join() !== m.vol.join())) { e.st = m.st; e.vol = m.vol.slice(); e.maj(); }
    if (!d) return;
    d.hidden = !m || m.ko;
    if (!m) return;
    const pk = pkDe(m.sp), cle = m.i + "-" + pk.id;
    if (d._i !== cle) { d._i = cle; d._st = ""; d.innerHTML = `${mug(m)}<span class="nm"></span><span class="hp"><i class="tr"></i><i class="pv"></i><i class="mq"></i></span><span class="ch"></span><span class="bs"></span><span class="tg"></span><span class="obs"></span>`; }
    const [, a, b, n, z, t] = d.children, [v, mx] = m.pv && s === cote() ? m.pv.split("/").map(Number) : [Math.ceil(m.hp), 0], ty = m.tera ? [m.tera] : m.ty || tyM(m), q = perte(m), h = etiquettes(m);
    d.style.setProperty("--n", nP(m).length);
    a.innerHTML = `<b>${esc(nP(m))}</b>${SEXE[m.g] || ""}${m.lv !== 100 ? `<small>N.${m.lv}</small>` : ""}`;
    d.classList.toggle("bas", m.hp <= 20);
    d.classList.toggle("boss", G().fmt === "raid" && s === 3);
    d.classList.toggle("geant", !!G().al && s === 1);
    const sg = fiM(m).bar || 0;
    b.classList.toggle("sgs", sg > 1); if (sg > 1) b.style.setProperty("--sg", sg);
    b.children[0].style.width = b.children[1].style.width = m.hp + "%";
    b.children[1].style.background = coulPv(m.hp);
    b.children[2].style.cssText = `left:${m.hp - q}%;width:${q}%`;
    compte(n, v, x => `<b>${x}</b><small>${mx ? "/" + mx : "%"}</small>`);
    z.innerHTML = tyr(ty);
    if (t._h !== h) { t.innerHTML = h; t._h = h; }
    if (RG(1)) { const o = d.lastChild, w = AV.bande(joueur(m), (G().ordre.length > 2 && !(G().al && s === 1) ? 7 : 11) - (innerWidth < 700 ? 3 : 0)); if (o._h !== w) { o.innerHTML = w; o._h = w; d.classList.toggle("avo", !!w); } }
    if (m.st && d._st !== m.st && t.firstChild) t.firstChild.classList.add("neu");
    d._st = m.st;
  };
  const maj = m => { const c = placeDe(m); if (c !== null) plaque(m.s, c); };

  const dodo = ms => CB.vite ? null : new Promise(ok => { const c = CB; c.reveil = ok; setTimeout(ok, ms * rap()); });
  const ecrit = x => { const l = $("arene").querySelector(".jrl"); if (!l) return; const [t, k] = x, bas = l.scrollTop + l.clientHeight > l.scrollHeight - 30; l.insertAdjacentHTML("beforeend", k === "t" ? `<h4>${esc(t)}</h4>` : `<p${k ? ` class="${k}"` : ""}>${esc(t)}</p>`); if (bas) l.scrollTop = l.scrollHeight; };
  const dit = (t, k) => { if (!t) return; t = (t[0].toUpperCase() + t.slice(1)).replace(/ ([!?:…])/g, "\u00a0$1"); CB.journal.push([t, k]); ecrit([t, k]); const m = $("arene").querySelector(".msg"); if (m && k !== "t" && !CB.vite) ligneMsg(m, t); };
  const ligneMsg = (m, t) => { if (!CB.joue) m.replaceChildren(); m.insertAdjacentHTML("beforeend", `<span>${esc(t)}</span>`); while (m.children.length > 5) m.firstChild.remove(); };
  const annonce = (m, id, y) => {
    const d = $("arene").querySelector(".ann"), a = d && d.firstElementChild, bon = !fige();
    if (!d) return;
    if (a && bon) passeV(double(a, { ...ou(a), r: "-2deg" }), [{ clipPath: "inset(-10px -20px -10px -20px)" }, { clipPath: "inset(-10px -20px -10px 110%)", translate: "50px 0" }], 170, 0, FUITE);
    d.innerHTML = m && !CB.vite ? `<div style="--t:${TYX[y][1]};--k:${teinte(m.s)};--n:${nC(id).length}">${rond(y)}<small>${esc(nomM(m))}</small>${gros(nC(id))}</div>` : "";
    const x = d.firstElementChild, c = m && placeDe(m), p = x && c !== null && el("pl", m.s, c);
    if (!p || !bon) return;
    const o = ou(x), t = ou(p);
    an(p, [{ transform: "none" }, { transform: "scale(1.08)", offset: .3 }, { transform: "none" }], 260);
    an(x, [{ translate: `${t.x - o.x}px ${t.y - o.y}px`, scale: ".22", opacity: 0 }, { opacity: 1, offset: .2 }, { translate: "0 0", scale: "1", opacity: 1 }], 330);
  };
  const tampon = (t, k, ms) => { const d = $("arene").querySelector(".tp"); if (!d || CB.vite || calme.matches) return; const b = document.createElement("div"); b.className = k; b.innerHTML = t; b.style.animationDuration = ms * rap() + "ms"; d.replaceChildren(b); setTimeout(() => b.remove(), ms * rap()); };
  const coupe = async (m, t, sp, k) => {
    const d = $("arene").querySelector(".tp"), id = pkDe(sp || m.sp).id;
    if (!d || CB.vite || calme.matches || document.hidden) return;
    const im = new Image(), ms = 1500 * rap();
    im.alt = ""; im.src = art(id);
    const ok = await Promise.race([im.decode().then(() => 1, () => 0), dodo(900)]);
    if (CB.vite) return;
    bruit("fissure"); setTimeout(() => crie(m), ms * .16);
    SC.entaille(d, { im: ok ? im : null, vise: SC.vise(id), k: k || teinte(m.s), miroir: pres().includes(m.s), ms, texte: gros(t) });
    return dodo(1420);
  };
  const bulle = (m, t, k, f) => { const c = m && placeDe(m), d = c !== null && c !== undefined && el("mon", m.s, c); if (!d || CB.vite || !d.querySelector(".bu")) return; const b = document.createElement("b"); b.innerHTML = t; b.className = k || ""; if (f) b.style.cssText = f; d.querySelector(".bu").append(b); setTimeout(() => b.remove(), 1300 * rap()); };
  const bouge = (d, kf, ms) => { if (!d || CB.vite || calme.matches) return null; const o = { duration: ms * rap(), easing: "ease-out" }, e = d.nextSibling; if (e && e.className === "et") e.animate(kf, o); return d.animate(kf, o).finished.catch(() => {}); };

  const FX = EFFETS({ S, SC, scene: () => $("arene").querySelector(".scn"), vite: () => !!CB && CB.vite, calme, dodo, bouge }), { fx, grain, gerbe, al, bruit, PAL } = FX;
  if (!S.pmu && S.vm) FX.branche();
  const crie = (m, bas) => { if (S.pmu || !S.vc || CB.vite) return; const a = new Audio(cri(pkDe(m.sp))); a.volume = Math.min(1, (S.vc / 100) ** 1.4 * .75 * FORT("vbr")); if (bas) { a.preservesPitch = false; a.playbackRate = .72; } a.play().catch(() => {}); };
  const PISTES = ["bw-rival", "bw-subway-trainer", "bw-trainer", "bw2-kanto-gym-leader", "bw2-rival", "dpp-rival", "dpp-trainer", "hgss-johto-trainer", "hgss-kanto-trainer", "oras-rival", "oras-trainer", "sm-rival", "sm-trainer", "xy-rival", "xy-trainer"];
  const MZ = { z: null, h: [], off: false, tire: false }, mz = document.createElement("div"), mns = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  mz.className = "mzk"; mz.hidden = true;
  mz.innerHTML = `<p><b></b><small></small></p><div class="mzt"><span>0:00</span><input type="range" min="0" max="1" step="1" value="0" data-mz="pos" aria-label="Avancer ou reculer dans la musique"><span>0:00</span></div><div class="mzb">${[["av", "Musique d'avant", "M5 5h3v14H5zM20 5v14L9 12z"], ["pause", "Pause", "M6 5h4v14H6zM14 5h4v14h-4z"], ["ap", "Musique d'après", "M16 5h3v14h-3zM4 5v14l11-7z"]].map(([k, t, d]) => `<button data-mz="${k}" aria-label="${t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`).join("")}</div><div class="mzm" role="group" aria-label="À la fin du morceau">${[["suite", "À la suite"], ["boucle", "En boucle"]].map(([k, t]) => `<button data-mz="${k}">${t}</button>`).join("")}</div>${jukes()}`;
  document.body.append(mz);
  const barre = () => {
    const ici = X.vue() === "arene" && !!G(), t = ici && FX.temps(), d = t && t.d || 0, [a, p, b] = mz.querySelectorAll(".mzt>*"), z = MZ.z;
    if (!ici) mz.hidden = true;
    document.querySelectorAll('[data-mz="ouv"]').forEach(x => { x.setAttribute("aria-expanded", !mz.hidden); const n = x.querySelector("b"); if (n) n.textContent = z && !MZ.off ? z.n : ""; });
    if (mz.hidden) return;
    mz.querySelector("p b").textContent = z ? z.n : "Pas de musique"; mz.querySelector("p small").textContent = z ? "Pokémon " + z.j : "";
    mz.querySelector('[data-mz="pause"] path').setAttribute("d", MZ.off || !t ? "M7 4v16l13-8z" : "M6 5h4v14H6zM14 5h4v14h-4z");
    mz.querySelector("[data-juk]").value = S.pjuk || "";
    mz.querySelectorAll(".mzm button").forEach(x => x.setAttribute("aria-pressed", (x.dataset.mz === "boucle") === !!S.pbo));
    if (MZ.tire || MZ.off) return;
    p.disabled = !d; p.max = Math.max(1, Math.floor(d)); p.value = t ? t.t : 0; p.style.setProperty("--v", (d ? t.t / d * 100 : 0) + "%"); a.textContent = mns(t ? t.t : 0); b.textContent = mns(d);
  };
  setInterval(() => { if (!mz.hidden) barre(); }, 400);
  const voisin = () => { const g = G(), l = g && g.gen && !g.rg ? ZIK.filter(x => x.g === g.gen) : ZIK, v = g && g.zik && !MZ.h.includes(g.zik) && ZIK.find(x => x.id === g.zik), n = l.filter(x => !MZ.h.includes(x.id)); return v || de1(n.length ? n : l); };
  const enchaine = () => { MZ.fini = (G() || {}).zik; if (S.pjuk) { S.pjuk = ""; save(); } MZ.z = voisin(); musique(); };
  const musique = () => {
    const g = G(), la = X.vue() === "arene" && !!g, fixe = ZIK.find(x => x.id === S.pjuk), voulu = la && g.zik && (g.mode === "pnuz" || g.zif) && g.zik !== MZ.fini && ZIK.find(x => x.id === g.zik);
    if (!la) MZ.z = MZ.fini = null;
    if (MZ.off || S.pmu || !S.vm || !la || !(g.rog && g.rg !== 2 && g.rog.ph !== "fin") && (!CB || g.phase !== "combat" || CB.b.ended && !CB.joue)) { FX.stop(!la); return barre(); }
    const z = MZ.z = fixe || voulu || MZ.z || theme();
    if (MZ.h[MZ.h.length - 1] !== z.id) MZ.h = MZ.h.filter(x => x !== z.id).concat(z.id).slice(-60);
    if (FX.etat().joue !== z.id) silence();
    FX.piste(z, shuffle(PISTES.map(x => SD + "audio/" + x + ".mp3")), !!S.pbo, enchaine);
    barre();
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-mz]"), k = b && b.dataset.mz;
    if (!b) { if (!mz.hidden && !mz.contains(e.target)) { mz.hidden = true; barre(); } return; }
    if (k === "ouv") { mz.hidden = !mz.hidden; if (!mz.hidden) { const r = b.getBoundingClientRect(), q = +getComputedStyle(mz).zoom || 1; mz.style.left = Math.max(10, Math.min(r.left, innerWidth - mz.offsetWidth * q - 10)) / q + "px"; mz.style.top = (r.bottom + 6) / q + "px"; } return barre(); }
    if (k === "pause") { MZ.off = !MZ.off; if (!MZ.off && S.pmu) { S.pmu = false; save(); if (CB) outils(); } return musique(); }
    if (k === "suite" || k === "boucle") { S.pbo = k === "boucle"; save(); musique(); return FX.niveau(); }
    if (k !== "av" && k !== "ap") return;
    const t = FX.temps(); MZ.off = false; S.pjuk = ""; save();
    if (k === "av" && t && t.t > 4) { FX.va(0); return barre(); }
    if (k === "ap") return enchaine();
    MZ.fini = (G() || {}).zik; MZ.h.pop(); const id = MZ.h.pop(); MZ.z = ZIK.find(x => x.id === id) || voisin(); musique();
  });
  mz.addEventListener("input", e => { if (e.target.dataset.mz !== "pos") return; MZ.tire = true; const p = e.target; p.style.setProperty("--v", p.value / p.max * 100 + "%"); p.previousElementSibling.textContent = mns(+p.value); });
  mz.addEventListener("change", e => { if (e.target.dataset.mz === "pos") { MZ.tire = false; return FX.va(+e.target.value); } S.pjuk = e.target.value; MZ.off = false; save(); if (!S.pjuk) MZ.z = voisin(); $("arene").querySelectorAll("[data-juk]").forEach(x => { x.value = S.pjuk; }); musique(); });
  const centre = m => {
    const c = m && placeDe(m), d = c !== null && c !== undefined && el("mon", m.s, c), a = $("arene").querySelector(".ar");
    if (!d || !a) return null;
    const i = d.querySelector(".sp"), h = Math.min(i && i.clientHeight || 90, 170);
    return { x: d.offsetLeft, b: d.offsetTop, y: d.offsetTop - h / 2, h, d, i, W: a.clientWidth, H: a.clientHeight };
  };
  const touche = async (m, avant, cause) => {
    const B = centre(m), pt = Math.round(avant - m.hp);
    const x = STX[cause] ? [STX[cause][1], { brn: "#ff7a3d", psn: "#c68bf0", tox: "#b36be8" }[cause] || "#fff"] : VOX[cause] ? [VOX[cause][0], { leechseed: "#8be06a", confusion: "#ff8fd6" }[cause] || "#fff"] : TERX[cause] ? [TERX[cause][0], "#fff"] : null;
    if (pt > 0) bulle(m, (x ? bitI(x[0]) : "") + "−" + pt + " %", "dg", x ? "color:" + x[1] : "");
    maj(m);
    if (B) { const d = B.d.classList.contains("dos") ? -1 : 1, f = 6 + Math.min(26, pt * .5); bouge(B.i, [{ transform: "none" }, { transform: `translate(${d * f}px,${-d * f * .3}px) rotate(${d * f * .3}deg)`, offset: .18 }, { transform: "none" }], 420); bouge(B.i, [{ opacity: 1 }, { opacity: .2 }, { opacity: 1 }, { opacity: .2 }, { opacity: 1 }], 340); }
    if (m.hp > 0 && m.hp <= 20 && avant > 20 && aMoi(m.s)) bruit("alerte", { dl: 420 });
    return dodo(460);
  };

  const GROSSES = new Set("judgment spacialrend roaroftime shadowforce sacredfire aeroblast precipiceblades originpulse dragonascent oblivionwing landswrath thousandarrows thousandwaves coreenforcer hyperspacefury hyperspacehole diamondstorm steameruption sunsteelstrike moongeistbeam photongeyser spectralthief plasmafists behemothblade behemothbash dynamaxcannon astralbarrage glaciallance collisioncourse electrodrift wickedblow surgingstrikes magmastorm seedflare crushgrip secretsword relicsong searingshot freezeshock iceburn glaciate fusionflare fusionbolt ivycudgel terastarstorm malignantchain bloodmoon ragingfury esperwing springtidestorm bleakwindstorm wildboltstorm sandsearstorm populationbomb meteorassault doomdesire psystrike sheercold fissure guillotine horndrill clangorousscales multiattack trumpcard lastrespects ragefist".split(" "));
  const ampleur = (m, M) => (M.basePower >= 130 || GROSSES.has(M.id)) && !(m.vus || {})[M.id];
  const GP = '<svg class="gp" viewBox="0 0 26 14" role="img" aria-label="Déclenche un gros plan"><path fill="#ffcb05" d="M4 0h22l-4 14H0z"/><path fill="#0d0d11" d="M5 7.500Q13-.5 21 6.500 13 14 5 7.500z"/><circle cx="13" cy="7" r="2.600" fill="#fff"/></svg>';
  const FXT = { "-supereffective": ["Super efficace !", "se", "C'est super efficace !"], "-resisted": ["Peu efficace", "re", "Ce n'est pas très efficace."], "-crit": ["Critique !", "se", "Coup critique !"] };
  const lire = (m, c) => { const [h, st] = String(c).split(" "), [a, b] = h.split("/"); m.hp = b ? Math.max(0, +a / +b * 100) : 0; m.pv = b ? h : m.pv.replace(/^\d+/, "0"); m.st = st && STA[st] ? st : ""; };
  const entre = async (q, d, c, mode) => {
    const m = q.m, [sp, ...r] = d.split(", "), av = actif(q.s, q.p);
    if (av && av !== m) {
      if (!av.ko && mode === "switch") { dit(maitre(q.s) + " rappelle " + nP(av) + "."); const A = centre(av); if (A) { bruit("rappel"); fx(6, A.x, A.y, 170, 170, 300, PAL[9]); bouge(A.i, [{ transform: "scale(1)", opacity: 1, filter: "none" }, { transform: "scale(1)", filter: "brightness(6)", offset: .3 }, { transform: "scale(.1)", opacity: 0, filter: "brightness(6)" }], 300); await dodo(290); } }
      av.bo = {}; av.vol = []; av.ty = null;
      if (!av.ko && !D().species.get(av.sp).isMega) av.sp = CB.b.sides[q.s].pokemon.find(p => +p.name === av.i).baseSpecies.id;
    }
    m.sp = toID(sp); m.g = r.includes("M") ? "M" : r.includes("F") ? "F" : ""; m.vol = []; m.bo = {}; m.vu = true;
    lire(m, c);
    CB.c[q.s].act[q.p] = m.i;
    const nu = RG(1) && mode === "switch" && CB.tour < 1, sv = nu && q.s % 2 && G().rog.adv.y === "s", dj = nu && !(q.s % 2) && G().rog.v % 10 !== 1;
    if (!dj) dit(sv ? `Un ${nP(m)}${fiM(m).al ? " alpha" : ""}${fiM(m).c ? " chromatique" : ""} sauvage apparaît !` : mode === "drag" ? nomM(m) + " est traîné sur le terrain !" : mode === "replace" ? "L'illusion se dissipe : c'était " + nP(m) + " !" : maitre(q.s) + " envoie " + nP(m) + " !");
    pose(q.s, q.p);
    bandeau();
    const B = centre(m);
    if (dj) return dodo(120);
    if (!B || CB.vite || calme.matches) { crie(m); return dodo(620); }
    if (sv && G().rog.adv.bos && q.s === 1 && !document.hidden) { await Promise.race([SC.charge(vu(m)).catch(() => {}), dodo(1500)]); return surgit(m, B); }
    if (sv) { crie(m); bouge(B.i, [{ transform: "translateX(180px)", filter: "brightness(0)", opacity: 0 }, { transform: "translateX(0)", filter: "brightness(0)", opacity: 1, offset: .6 }, { transform: "none", filter: "none" }], 620); if (fiM(m).c) { bruit("brille", { dl: 420 }); setTimeout(() => gerbe(B.x, B.y, 26, 300, ["#fff", "#ffe27a", "#7fe0ff"], "etoile", { l: 1.6 }), 460); } return dodo(720); }
    bruit("jette");
    const g = B.d.classList.contains("dos") ? -30 : B.W + 30, y0 = B.H * .5, y1 = B.b - 34;
    grain({ f: "ball", s: 13, d: 380, vr: 16, v: u => [g + (B.x - g) * u, y0 + (y1 - y0) * u - Math.sin(u * 3.14) * B.H * .24] });
    bouge(B.i, [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(0)", opacity: 0, offset: .46 }, { transform: "scale(.2)", opacity: 1, filter: "brightness(8)", offset: .47 }, { transform: "scale(1.1)", filter: "brightness(4)", offset: .72 }, { transform: "scale(1)", opacity: 1, filter: "none" }], 800);
    await dodo(375);
    bruit("ball"); crie(m);
    fx(14, B.x, B.y, 210, 210, 300, FX.VIF, { z: 12 }); fx(6, B.x, B.b - 10, 260, 110, 420, PAL[9]); gerbe(B.x, B.b - 30, 14, 300, ["#fff", "#d3202c", "#ffcb05"], "carre", { g: 500 });
    return dodo(520);
  };
  const capte = async ([b, n, ok, qs, qv]) => {
    const m = actif(qv, 0), B = centre(m), T = { p: ["Poké Ball", "#d3202c"], s: ["Super Ball", "#2f6fd6"], h: ["Hyper Ball", "#2b2b33"], m: ["Master Ball", "#8b3fc4"] }[b], rate = ["Oh non, il s'est libéré !", "Il a failli rester dedans !", "Presque ! Il est sorti !", "Il ne manquait presque rien !"][n];
    dit(X.name(G().ordre[qs]) + " lance une " + T[0] + " !");
    if (!B || CB.vite || calme.matches) { await dodo(400); return dit(ok ? nP(m) + " est attrapé !" : rate, ok ? "ko" : ""); }
    const i = document.createElement("i"), an = (kf, d, o) => i.animate(kf, { duration: d * rap(), fill: "forwards", ...o }), x = -B.W * .34, y = B.H * .2, c = CB;
    i.className = "mkb"; i.style.cssText = `left:${B.x}px;top:${B.b}px;--h:${T[1]}`;
    B.d.parentNode.append(i);
    const cache = o => B.i && [B.i, B.i.nextSibling].forEach(e => { if (e && e.style) e.style.opacity = o; });
    bruit("jette");
    an(Array.from({ length: 13 }, (_, k) => { const u = k / 12; return { transform: `translate(${x * (1 - u)}px,${y * (1 - u) - B.h * .55 * u - Math.sin(u * 3.14) * B.H * .2}px) rotate(${u * 900}deg)` }; }), 480);
    await dodo(480);
    bruit("rappel"); fx(6, B.x, B.y, 190, 190, 340, PAL[9]);
    bouge(B.i, [{ transform: "scale(1)", filter: "none" }, { transform: "scale(1)", filter: "brightness(8)", offset: .3 }, { transform: "scale(.05)", filter: "brightness(8)", opacity: 0 }], 360);
    await dodo(350); cache(0);
    const h = B.h * .55;
    an([{ transform: `translateY(${-h}px)`, easing: "cubic-bezier(.5,0,1,.6)" }, { transform: "none", offset: .45, easing: "cubic-bezier(0,.5,.5,1)" }, { transform: `translateY(${-h * .3}px)`, offset: .68, easing: "cubic-bezier(.5,0,1,.6)" }, { transform: "none", offset: .88 }, { transform: "none" }], 620);
    await dodo(780);
    for (let k = 0; k < (ok ? 3 : n); k++) { bruit("crante"); an([0, -20, 0, 16, 0].map(r => ({ transform: `rotate(${r}deg)` })), 380); await dodo(720); }
    if (c.mort) return;
    if (ok) { bruit("arret"); i.classList.add("ok"); gerbe(B.x, B.b - 24, 5, 260, ["#ffcb05", "#fff"], "etoile", { a: -1.57, e: .8, g: 500, l: 1.5 }); dit(nP(m) + " est attrapé !", "ko"); return dodo(1100); }
    bruit("ball"); i.remove(); cache(""); crie(m);
    fx(14, B.x, B.y, 210, 210, 300, FX.VIF, { z: 12 });
    bouge(B.i, [{ transform: "scale(.1)", filter: "brightness(8)" }, { transform: "scale(1.1)", filter: "brightness(4)", offset: .6 }, { transform: "none", filter: "none" }], 320);
    dit(rate);
    return dodo(620);
  };
  const mue = async (m, sp) => {
    const B = centre(m), mg = D().species.get(sp).isMega || D().species.get(sp).isPrimal || toID(sp) === "necrozmaultra";
    SC.charge(vu(m, sp)).catch(() => {});
    if (mg) { FX.prepare(["mega"]); dit(pkDe(sp).n + " !"); await coupe(m, pkDe(sp).n, sp); }
    if (B && mg) { bruit("mega"); FX.voile("rgba(6,6,16,.6)", 1300); fx(18, B.x, B.y, 260, 260, 860, FX.VIF); fx(19, B.x, B.y, 260, 260, 900, PAL[13]); }
    if (B && !CB.vite) { if (mg) for (let i = 0; i < 26; i++) { const a = al(0, 6.28); grain({ x: B.x + Math.cos(a) * 90, y: B.y + Math.sin(a) * 90, vx: -Math.cos(a) * 180, vy: -Math.sin(a) * 180, dl: i * 12, d: 480, s: 6, s2: 2, f: "losange", c: TYX[[9, 10, 11, 12, 13, 17][i % 6]][1] }); } bouge(B.i, [{ filter: "none" }, { filter: "brightness(0) invert(1)" }], mg ? 860 : 200); await dodo(mg ? 850 : 200); }
    m.sp = toID(sp);
    const c = placeDe(m);
    if (c !== null) pose(m.s, c);
    if (mg) { crie(m); if (B) { FX.image(80); FX.secoue(16); fx(14, B.x, B.y, 430, 430, 420, FX.VIF, { z: 15 }); fx(6, B.x, B.y, 560, 560, 620, PAL[13]); fx(13, B.W / 2, B.H / 2, B.W, B.H, 380, ["#ffffff", "#ffffff", "#ffffff"]); gerbe(B.x, B.y, 34, 520, ["#ff4f95", "#ffcb05", "#7fe0ff"], "losange"); } }
    return dodo(mg ? 700 : 200);
  };
  const ligne = async l => {
    const t = l[1], kw = {}, a = l.slice(2).filter(x => { const m = /^\[(\w+)\] ?(.*)$/.exec(x); if (m) kw[m[1]] = m[2] || true; return !m; });
    if (G().ordre.length === 3 && /^p4/.test(a[0] || "")) return;
    const q = qui(a[0]), m = q && q.m, nm = m ? nomM(m) : "", fr = kw.from ? toID(String(kw.from).replace(/^\w+: /, "")) : "", of = kw.of && qui(kw.of), eff = a[1] ? toID(String(a[1]).replace(/^\w+: ?/, "")) : "", cd = a[0] ? toID(String(a[0]).replace(/^\w+: ?/, "")) : "";
    if (kw.from && /^ability:/.test(kw.from) && (of || q) && !["-ability", "-damage", "-heal"].includes(t)) { const z = /^-(weather|fieldstart)$/.test(t) || !m || of ? of && of.m || m : m; if (z) { z.tal = fr; bulle(z, nT(fr), "tl"); } }
    if (kw.from && /^item:/.test(kw.from) && (of || q)) { const z = (of || q).m; if (z.item === null) z.item = fr; }
    switch (t) {
      case "switch": case "drag": case "replace": if (m) return entre(q, a[1], a[2] || "100/100", t); return;
      case "turn": annonce(); CB.tour = +a[0]; titre(); return dit("Tour " + a[0], "t");
      case "ff": return dit(maitre(+a[0]) + " abandonne.");
      case "move": {
        const M = D().moves.get(a[1]), T2 = qui(a[2]);
        if (!kw.from || !/ability|lockedmove/.test(kw.from)) m.cp[M.id] = (m.cp[M.id] || 0) + 1;
        CB.dern = m;
        annonce(m, M.id, ["terablast", "terastarstorm"].includes(M.id) && m.tera ? ti(m.tera) : ti(M.type));
        dit(nm + " utilise " + (kw.zeffect ? "la puissance Z sur " : "") + nC(M.id) + " !");
        if (kw.still) return dodo(300);
        const foule = kw.spread ? String(kw.spread).split(",").filter(z => /^p\d/.test(z)).map(z => { const x = CB.c[+z[1] - 1], c = G().fmt === "double" ? z.charCodeAt(2) - 97 : 0; return x && actif(+z[1] - 1, c); }).filter(Boolean) : T2 ? [T2.m] : [], ty = ["terablast", "terastarstorm"].includes(M.id) && m.tera ? ti(m.tera) : ti(M.type), A = centre(m), F = foule.map(centre).filter(Boolean);
        CB.ty = ty; CB.ef = {};
        if (ampleur(m, M) && F.length) { (m.vus = m.vus || {})[M.id] = 1; await coupe(m, nC(M.id)); }
        if (M.flags.sound && /roar|growl|howl|hypervoice|disarmingvoice/.test(M.id)) crie(m); await FX.lance(M, ty, A, F);
        return dodo(M.category === "Status" ? 120 : 40);
      }
      case "cant": dit(nm + " " + (CANT[eff] || "ne peut pas attaquer !")); return dodo(700);
      case "faint": { const B = centre(m); m.ko = true; m.hp = 0; m.st = ""; dit(nm + " est K.O. !", "ko"); if (CB.dern && CB.dern !== m && !ami(CB.dern.s, m.s)) { const k = CB.dern.s + "-" + CB.dern.i; CB.kos[k] = (CB.kos[k] || 0) + 1; } crie(m, 1); bruit("ko"); maj(m); tampon(`<small>${esc(nP(m))}</small>${gros("K.O.")}`, "kos", 1100); if (B) { bouge(B.i, [{ transform: "translateY(0)", opacity: 1, clipPath: "inset(0 0 0 0)" }, { transform: "translateY(60%)", opacity: .6, clipPath: "inset(0 0 60% 0)" }], 480); await dodo(470); } pose(q.s, q.p); bandeau(); return dodo(350); }
      case "-damage": {
        const av = m.hp;
        lire(m, a[1]);
        if (kw.from) dit(CAUSES[fr] ? nm + " " + CAUSES[fr] : kw.partiallytrapped || VOL[fr] ? nm + " souffre : " + nomEff(kw.from) + "." : nm + " est blessé par " + nomEff(kw.from) + (of && of.m !== m ? " (" + nomM(of.m) + ")" : "") + "."); else {
          const B = centre(m), z = (CB.ef || {})[m.s + "-" + m.i] || {}, f = Math.min(1, (av - m.hp) / 70);
          bruit(z.e > 0 || z.c ? "fort" : z.e < 0 ? "faible" : "coup");
          if (B) FX.choc(B, CB.ty || 0, f, z.e || 0, z.c);
          z.c = 0;
        }
        if (kw.from) bruit(fr);
        return touche(m, av, fr);
      }
      case "-heal": {
        const av = m.hp, B = centre(m);
        lire(m, a[1]);
        if (!kw.silent) dit(fr === "drain" ? nm + " aspire de l'énergie !" : kw.from && !/^mimik/.test(kw.from) ? nm + " récupère des PV : " + nomEff(kw.from) + "." : nm + " récupère des PV !");
        if (B) { fx(20, B.x, B.y - 8, B.h * 1.4, B.h * 1.8, 700, FX.VERT); for (let i = 0; i < 9; i++) grain({ x: B.x + al(-38, 38), y: B.b - al(0, 30), vy: al(-150, -80), dl: i * 40, d: 620, s: 7, f: "croix", c: i % 2 ? "#4fd06a" : "#fff" }); }
        if (m.hp - av > .5) bulle(m, "+" + Math.round(m.hp - av) + " %", "so");
        bruit("soin"); maj(m);
        return dodo(480);
      }
      case "-sethp": lire(m, a[1]); maj(m); return dodo(300);
      case "-status": m.st = STA[a[1]] ? a[1] : ""; if (m.st) { dit(nm + " " + STA[m.st][2] + " !"); bulle(m, bitI(STX[m.st][1]) + STX[m.st][0], "sta", "background:" + STA[m.st][1]); bruit(m.st); } maj(m); return dodo(520);
      case "-curestatus": m.st = ""; if (!kw.silent) dit(nm + " " + (FINST[a[1]] || "est guéri") + "."); maj(m); return dodo(300);
      case "-cureteam": CB.c[q.s].eq.forEach(z => { z.st = ""; maj(z); }); dit("L'équipe de " + maitre(q.s) + " est soignée de ses statuts !"); return dodo(400);
      case "-boost": case "-unboost": {
        const v = +a[2], up = t === "-boost", B = centre(m), n = BO[a[1]];
        if (!n) return;
        m.bo[a[1]] = Math.max(-6, Math.min(6, (m.bo[a[1]] || 0) + (up ? v : -v)));
        dit(n[0] + " " + de(nm) + " " + (!v ? "ne peut pas " + (up ? "monter plus haut" : "descendre plus bas") : up ? ["augmente", "augmente beaucoup", "monte en flèche"][Math.min(2, v - 1)] : ["baisse", "baisse beaucoup", "s'effondre"][Math.min(2, v - 1)]) + " !");
        if (v) { bulle(m, n[1] + " " + fleches(up ? v : -v), "sta", "background:" + (up ? "#1f8a3c" : "#c3202b")); bruit(up ? "monte" : "baisse"); if (B) fx(20, B.x, B.y, B.h * 1.3, B.h * 1.7, 620, PAL[up ? 9 : 10], { r: up ? 0 : Math.PI }); if (B && !CB.vite) for (let i = 0; i < 6; i++) grain({ x: B.x + al(-34, 34), y: up ? B.b - 10 : B.y - B.h / 3, vy: up ? -150 : 150, dl: i * 40, d: 480, s: 8, r: up ? 0 : Math.PI, f: "fleche", c: up ? "#e0532b" : "#2980ef" }); }
        maj(m);
        return dodo(v ? 420 : 200);
      }
      case "-setboost": m.bo[a[1]] = +a[2]; dit((BO[a[1]] || ["La stat"])[0] + " " + de(nm) + (+a[2] === 6 ? " passe au maximum !" : " change !")); maj(m); return dodo(400);
      case "-swapboost": { const o = qui(a[1]); if (o) { const l2 = a[2] ? a[2].split(", ").map(toID) : Object.keys(BO); l2.forEach(k => { [m.bo[k], o.m.bo[k]] = [o.m.bo[k] || 0, m.bo[k] || 0]; }); maj(o.m); } dit(nm + " échange ses changements de stats !"); maj(m); return dodo(400); }
      case "-copyboost": { const o = qui(a[1]); if (o) m.bo = { ...o.m.bo }; dit(nm + " copie les changements de stats !"); maj(m); return dodo(400); }
      case "-invertboost": Object.keys(m.bo).forEach(k => m.bo[k] *= -1); dit("Les changements de stats " + de(nm) + " sont inversés !"); maj(m); return dodo(400);
      case "-clearboost": m.bo = {}; dit("Les stats " + de(nm) + " reviennent à la normale."); maj(m); return dodo(300);
      case "-clearpositiveboost": case "-clearnegativeboost": Object.keys(m.bo).forEach(k => { if (m.bo[k] > 0 === (t === "-clearpositiveboost")) m.bo[k] = 0; }); maj(m); return dodo(300);
      case "-clearallboost": CB.c.forEach(c => c.eq.forEach(z => { z.bo = {}; maj(z); })); dit("Toutes les stats reviennent à la normale !"); return dodo(400);
      case "-weather": {
        if (kw.upkeep) return;
        const av = METEO[CB.meteo];
        CB.meteo = METEO[cd] ? cd : "";
        dit(CB.meteo ? METEO[CB.meteo][1] : av ? av[2] : ""); meteo(); if (CB.meteo && kw.from) bruit(CB.meteo);
        return dodo(650);
      }
      case "-fieldstart": CB.champs[cd] = 1; dit(CHAMP[cd] ? cd === "trickroom" ? "Les dimensions sont faussées : les plus lents jouent en premier !" : CHAMP[cd][0] + " !" : nomEff(a[0]) + " !"); meteo(); if (kw.from) bruit(cd); return dodo(600);
      case "-fieldend": delete CB.champs[cd]; dit((CHAMP[cd] ? CHAMP[cd][0] : nomEff(a[0])) + " : c'est terminé."); meteo(); return dodo(350);
      case "-sidestart": case "-sideend": {
        const s = +a[0][1] - 1, c = CB.c[s].cond, on = t === "-sidestart";
        if (on) c[eff] = (c[eff] || 0) + 1; else delete c[eff];
        dit(on ? COTES[eff] ? COTES[eff][1] + " du côté " + de(maitre(s)) + " !" : nomEff(a[1]) + " du côté " + de(maitre(s)) + " !" : nomEff(a[1]) + " disparaît du côté " + de(maitre(s)) + ".");
        bandeau(); sols();
        return dodo(500);
      }
      case "-swapsideconditions": { const x = CB.c.map(c => c.cond); CB.c.forEach((c, i) => c.cond = x[i ^ 1] || {}); bandeau(); sols(); return dodo(300); }
      case "-start": {
        if (eff === "typechange") { m.ty = (a[2] || "").split("/"); dit(nm + " devient de type " + m.ty.map(z => TYX[ti(z)][0]).join(" et ") + " !"); return dodo(400); }
        if (eff === "typeadd") { dit(nm + " gagne le type " + TYX[ti(a[2])][0] + " !"); return dodo(400); }
        const p = /^perish(\d)$/.exec(eff), pq = /^(protosynthesis|quarkdrive)(\w+)$/.exec(eff);
        if (p) { if (!m.vol.includes("perishsong")) m.vol = m.vol.concat("perishsong"); bulle(m, "Requiem " + p[1], "sta", "background:#33283f"); dit("Requiem : plus que " + p[1] + " pour " + nm + "."); maj(m); return dodo(250); }
        if (pq) { m.vol = m.vol.concat(pq[1]); dit(VOL[pq[1]][0] + " : " + (BO[pq[2]] || ["la stat"])[0] + " " + de(nm) + " est renforcée !"); maj(m); return dodo(450); }
        if (!m.vol.includes(eff)) m.vol = m.vol.concat(eff);
        if (/^(confusion|attract)$/.test(eff)) bruit(eff);
        dit(VOL[eff] && VOL[eff][1] ? nm + " " + VOL[eff][1] : nm + " : " + nomEff(a[1]) + ".");
        if (VOX[eff]) bulle(m, bitI(VOX[eff][0]) + VOL[eff][0], "sta", "background:" + VOX[eff][1]);
        pose(q.s, q.p);
        return dodo(480);
      }
      case "-end": {
        const pq = /^(protosynthesis|quarkdrive)/.exec(eff), k = pq ? pq[1] : eff;
        m.vol = m.vol.filter(v => v !== k);
        if (!kw.silent) dit(VOL[k] ? VOL[k][2] && nm + " " + VOL[k][2] : /futuresight|doomdesire/.test(k) ? nm + " subit " + nomEff(a[1]) + " !" : nm + " : " + nomEff(a[1]) + ", c'est fini.");
        pose(q.s, q.p);
        return dodo(300);
      }
      case "-supereffective": case "-resisted": case "-crit": { const x = FXT[t]; if (t !== "-crit") (CB.ef[m.s + "-" + m.i] = CB.ef[m.s + "-" + m.i] || {}).e = t === "-resisted" ? -1 : 1; else (CB.ef[m.s + "-" + m.i] = CB.ef[m.s + "-" + m.i] || {}).c = 1; bulle(m, x[0], x[1]); dit(x[2]); return; }
      case "-immune": bulle(m, "Sans effet", "re"); dit("Ça n'affecte pas " + nm + "…"); return dodo(520);
      case "-miss": { const o = qui(a[1]); bulle(o ? o.m : m, "Raté", "re"); dit(nm + " rate son attaque !"); return dodo(520); }
      case "-fail": dit(a[1] && eff !== "unboost" && nomEff(a[1]) !== a[1] ? nm + " : " + nomEff(a[1]) + " n'a aucun effet." : "Mais ça échoue !"); return dodo(480);
      case "-block": bulle(m, nomEff(a[1]), "tl"); dit(nm + " est protégé par " + nomEff(a[1]) + " !"); return dodo(480);
      case "-notarget": case "-nothing": dit("Mais rien ne se passe !"); return dodo(400);
      case "-ohko": dit("K.O. en un coup !"); return dodo(300);
      case "-hitcount": dit("Touché " + a[1] + " fois !"); return dodo(250);
      case "-item": if (m) m.item = toID(a[1]); dit((m ? nm : "L'adversaire") + (kw.from && fr !== "frisk" && !kw.identify ? " obtient " : " tient ") + nO(a[1]) + " !"); return dodo(480);
      case "-enditem": if (kw.eat) bruit("mange"); m.item = ""; dit(kw.eat ? nm + " mange sa " + nO(a[1]) + "." : fr === "knockoff" ? nm + " perd son objet : " + nO(a[1]) + " !" : /^focus/.test(eff) ? nm + " tient bon grâce à " + nO(a[1]) + " !" : nm + " utilise " + nO(a[1]) + "."); return dodo(480);
      case "-ability": m.tal = eff; bulle(m, nT(a[1]), "tl"); dit(nm + " : talent " + nT(a[1]) + "."); return dodo(560);
      case "-endability": dit("Le talent " + de(nm) + " est annulé !"); return dodo(400);
      case "-transform": { const o = qui(a[1]); if (o) { dit(nm + " se transforme en " + nP(o.m) + " !"); return mue(m, o.m.sp); } return; }
      case "detailschange": case "-formechange": { const s = D().species.get(a[1].split(",")[0]); if (s.exists && s.id !== m.sp) { if (!s.isMega && !s.isPrimal && !kw.silent) dit(nm + " change de forme !"); return mue(m, s.id); } return; }
      case "-mega": case "-primal": case "-burst": dit(pkDe(CB.b.sides[q.s].pokemon.find(p => +p.name === m.i).species.id).n + (t === "-primal" ? " retrouve sa forme primitive !" : t === "-burst" ? " : Ultra-Explosion !" : " : méga-évolution !")); return dodo(700);
      case "-zpower": { const B = centre(m); dit(nm + " déploie toute sa puissance Z !"); await coupe(m, "Puissance Z", "", "#c99a00"); if (B) for (let i = 0; i < 4; i++) grain({ x: B.x, y: B.y, dl: i * 90, d: 460, s: 90, s2: 8, f: "anneau", c: ["#ffcb05", "#fff"][i % 2] }); return dodo(700); }
      case "-terastallize": { const B = centre(m), y = ti(a[1]); m.tera = a[1]; dit(nm + " se téracristallise en type " + TYX[y][0] + " !"); FX.prepare(["tera"]); await coupe(m, "Téra " + TYX[y][0], "", TYX[y][1]); if (B) { const p = PAL[y]; bruit("tera"); FX.voile("rgba(6,6,16,.6)", 1100); fx(18, B.x, B.y, 240, 240, 660, p); fx(9, B.x, B.y, 180, 180, 900, p); await dodo(640); fx(9, B.x, B.y, 460, 460, 700, p); fx(14, B.x, B.y, 340, 340, 360, p, { z: 13 }); fx(13, B.W / 2, B.H / 2, B.W, B.H, 340, ["#ffffff", "#ffffff", "#ffffff"]); gerbe(B.x, B.y, 34, 480, p, "losange", { s: 1.3 }); FX.secoue(12); FX.image(70); } pose(q.s, q.p); return dodo(550); }
      case "-activate": {
        if (!m) return;
        if (eff === "protect" || /^(protect|detect|kingsshield|spikyshield|banefulbunker|obstruct|silktrap|burningbulwark|maxguard|wideguard|quickguard|matblock|craftyshield)$/.test(eff)) { const B = centre(m); bulle(m, "Protégé", "re"); dit(nm + " se protège !"); if (B) { bruit("bouclier"); fx(15, B.x, B.y, B.h * 2.1, B.h * 2.1, 480, FX.VERT); } return dodo(480); }
        if (eff === "substitute") { bulle(m, "Le clone encaisse", "re"); dit("Le clone encaisse à la place " + de(nm) + " !"); return dodo(400); }
        if (/^ability:/.test(a[1])) { m.tal = eff; bulle(m, nT(eff), "tl"); dit(nm + " : talent " + nT(eff) + "."); return dodo(400); }
        dit(eff === "confusion" ? nm + " est confus !" : eff === "attract" ? nm + " est amoureux !" : eff === "struggle" ? nm + " n'a plus d'attaque utilisable !" : eff === "destinybond" ? nm + " entraîne son adversaire dans sa chute !" : eff === "trapped" ? nm + " ne peut plus s'enfuir !" : eff ? nm + " : " + nomEff(a[1]) + "." : "");
        return dodo(380);
      }
      case "-fieldactivate": dit(cd === "perishsong" ? "Tous ceux qui entendent le Requiem tomberont dans 3 tours !" : cd === "payday" ? "Une pluie de pièces !" : nomEff(a[0]) + " !"); return dodo(400);
      case "-prepare": dit(nm + " prépare " + nC(a[1]) + "…"); return dodo(500);
      case "-singleturn": case "-singlemove": dit(/protect|guard|shield|detect|bunker|obstruct|silktrap|bulwark/.test(eff) ? nm + " se met à l'abri !" : eff === "endure" ? nm + " se prépare à tenir bon !" : eff === "focuspunch" ? nm + " se concentre !" : /followme|ragepowder|spotlight/.test(eff) ? nm + " attire toute l'attention !" : eff === "helpinghand" ? nm + " est encouragé !" : eff === "destinybond" ? nm + " veut entraîner son adversaire avec lui !" : /roost|snatch|glaiverush/.test(eff) ? "" : nm + " : " + nomEff(a[1]) + "."); return dodo(300);
      case "-message": { const q = /^mimik=(.+)$/.exec(a[0]); if (q) { dit("Le dé tombe sur " + q[1] + "."); bruit("crante"); tampon(gros(q[1]), "kos rou", 700); return dodo(420); } const z = /^mimik:(.+?):(.*)$/.exec(a.join("|")); if (z) { const ph = /^Phase (\d)$/.exec(z[1]); if (ph) { const d = $("arene").querySelector(".cb"); d.classList.add("ph" + ph[1]); FX.voile("rgba(227,16,28,.6)", 900); bruit("fissure"); bruit("fort"); } dit(z[1] + ". " + z[2]); bruit("arret"); tampon(`<small>${esc(z[2])}</small>${gros(z[1])}`, "kos rou", 1500); return dodo(1300); } } if (/Sleep Clause/.test(a[0])) { dit("Clause sommeil : un seul adversaire endormi à la fois."); return dodo(400); } return;
      case "mkboss": return entree();
      case "mkball": return capte([a[0], +a[1], !!a[2], +a[3], +a[4]]);
      case "mkfuite": bruit("rappel"); dit(a[2] ? aPlusieurs() ? "Tout le monde prend la fuite." : "Tu prends la fuite." : "Impossible de fuir !"); return dodo(500);
      case "win": { if (RG(1)) return dodo(120); const w = a[0].split(" & ").map(Number).map(maitre); dit(X.and(w) + (w.length > 1 ? " gagnent" : " gagne") + " le combat !", "ko"); if (cote() < 0 || gagnants().includes(cote())) FX.fanfare(); else FX.stop(); return dodo(300); }
      case "tie": dit("Égalité : tout le monde est au tapis !", "ko");
    }
  };
  const cale = () => {
    const b = CB.b;
    b.sides.forEach((sd, s) => {
      const c = CB.c[s], moi = s === cote();
      if (!c) return;
      sd.pokemon.forEach(p => {
        const m = c.eq[+p.name];
        if (p.illusion && !moi) return;
        m.hp = p.hp / p.maxhp * 100; m.pv = p.hp + "/" + p.maxhp; m.st = STA[p.status] ? p.status : ""; m.ko = p.fainted || !p.hp; m.sp = p.species.id; m.bo = { ...p.boosts }; m.vol = Object.keys(p.volatiles).filter(v => VOL[v]); m.tera = p.terastallized || "";
      });
      if (!b.ended) c.act = sd.active.map(p => p ? p.illusion && !moi ? +p.illusion.name : +p.name : null);
      c.cond = Object.fromEntries(Object.entries(sd.sideConditions).map(([k, v]) => [k, v.layers || 1]));
    });
    CB.meteo = METEO[b.field.weather] ? b.field.weather : "";
    CB.champs = Object.fromEntries([b.field.terrain, ...Object.keys(b.field.pseudoWeather)].filter(x => CHAMP[x]).map(x => [x, 1]));
    if (!$("arene").querySelector(".ar")) return;
    places().forEach(p => pose(p.s, p.c));
    informe(); bandeau(); meteo(); sols();
  };
  const joue = async () => {
    const c = CB;
    if (c.joue) return;
    c.joue = true; sac = false; c.vite = S.pvx > 8;
    $("arene").querySelector(".msg").replaceChildren();
    if (c.q.some(l => /^(switch|move|mkball|mkfuite)$/.test(l[1]))) panneau();
    if (calque() && calque().childElementCount) await dodo(300);
    while (c.q.length && !c.mort) { try { await ligne(c.q.shift()); } catch (e) { if (!c.mort) window.CBERR = (window.CBERR || []).concat(String(e.stack || e).slice(0, 300)); } }
    c.joue = false; c.vite = false;
    if (c.mort) return;
    const d = c.journal.filter(x => x[1] !== "t").pop(), m = $("arene").querySelector(".msg");
    if (d && m) ligneMsg(m, d[0]);
    annonce();
    cale(); musique(); panneau(); outils();
  };

  const aMoi = i => online() ? i === cote() && !auto(i) : !auto(i);
  const tour = () => G().ordre.map((_, i) => i).find(i => aMoi(i) && attend(i) && !G().att[i]);
  const GIM = { terastallize: "Téracristal", mega: "Méga-Évolution", megax: "Méga-Évolution X", megay: "Méga-Évolution Y", ultra: "Ultra-Explosion", zmove: "Attaque Z" };
  const typesDe = (p, s) => p.illusion && s !== cote() ? tyM(CB.c[s].eq[+p.illusion.name]) : p.getTypes();
  let rang = null;
  const racine = id => { let s = Dex.species.get(id); while (s.prevo) s = Dex.species.get(s.prevo); return toID(s.baseSpecies); };
  const rangs = (id, l) => { const o = (S.pco || {})[racine(id)] || [], n = x => { const k = o.indexOf(x); return k < 0 ? 99 : k; }; return l.map((_, i) => i).sort((a, b) => n(l[a]) - n(l[b]) || a - b); };
  const echange = (id, l, a, b) => { const r = racine(id), o = rangs(id, l).map(i => l[i]), x = o.indexOf(a), y = o.indexOf(b); if (x < 0 || y < 0) return; [o[x], o[y]] = [o[y], o[x]]; S.pco = { ...S.pco, [r]: o.concat(((S.pco || {})[r] || []).filter(m => !o.includes(m))).slice(0, 16) }; save(); };
  const remplace = (id, a, b) => { const r = racine(id), o = (S.pco || {})[r]; if (o && o.includes(a)) { S.pco[r] = o.filter(m => m !== b).map(m => m === a ? b : m); save(); } };
  const gaffe = (b, p, M, i) => {
    if (M.target !== "allAdjacent" || !["multi", "double"].includes(G().fmt)) return "";
    const l = b.getAllActive().filter(q => q !== p && !q.fainted && !ennemis(i).includes(q.side.n) && p.isAdjacent(q) && effet(M.id, p, q, q.side.n) !== "nul");
    return !l.length ? "" : `<u class="gaffe">Blesse ${l.length > 1 ? "tes alliés" : G().fmt === "double" ? "ton allié" : esc(maitre(l[0].side.n))}</u>`;
  };
  const effet = (id, p, q, s) => {
    const M = D().moves.get(id);
    if (M.category === "Status" || M.damage || M.damageCallback || M.ohko) return "";
    const y = id === "terablast" && p.terastallized ? p.terastallized : M.type, ty = typesDe(q, s);
    if (id !== "thousandarrows" && !immu(y, ty)) return "nul";
    const e = effi(y, ty) + (id === "freezedry" && ty.includes("Water") ? 2 : 0);
    return e > 0 ? "fort" : e < 0 ? "faible" : "";
  };
  const EFT = { nul: "Sans effet", fort: "Super efficace", faible: "Peu efficace" };
  const catI = M => { const [t, c, d] = CATI[M.category]; return `<i class="cai" style="--c:${c}" title="${t}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></i>`; };
  const pct = M => catI(M) + CATI[M.category][0] + (M.category === "Status" ? "" : " · " + (M.basePower ? "Puiss. " + M.basePower : "Puiss. variable")) + (M.accuracy === true ? "" : " · " + M.accuracy + " %");
  const envoie = (i, txt) => {
    const er = essai(CB.b.sides[i], txt);
    choix = null; sac = false;
    if (er) { CB.non = /trapped/i.test(er) ? "Impossible de fuir : il est piégé !" : /disabled/i.test(er) ? "Cette attaque est bloquée." : "Ce choix n'est pas possible, essaie autre chose."; return panneau(); }
    CB.non = ""; dessus = "";
    if (online() && !hote(me())) { CB.envoi = { f: CB.fait, t: Date.now() }; setTimeout(panneau, 5000); panneau(); }
    act("f", ["choix", CB.fait + ":" + txt, i]);
  };
  const avanceChoix = i => {
    const s = CB.b.sides[i], r = s.activeRequest;
    for (;;) {
      const k = choix.l.length;
      if (k >= s.active.length) return envoie(i, choix.l.join(", "));
      const dispo = banc(r, s).filter(z => !choix.l.includes("switch " + (z + 1)));
      if (passe(s, r, k) || r.forceSwitch && !dispo.length) { choix.l.push("pass"); continue; }
      choix.m = null; choix.g = "";
      return panneau();
    }
  };
  const offs = {};
  const eqDe = (s, z) => +CB.b.sides[s].activeRequest.side.pokemon[z].ident.split(": ")[1];
  const boutonMon = (s, r, z, off, k) => { const m = CB.c[s].eq[+r.side.pokemon[z].ident.split(": ")[1]], ko = m.ko; offs[z] = off ? "" : k; return `<div class="swb"><button class="sw${ko ? " mort" : ""}" data-c="${k}" data-d="${z}"${off ? " disabled" : ""} style="--k:#2a7de1;--n:${nP(m).length}">${mug(m)}<span class="nm"><b>${esc(nP(m))}</b></span><span class="hp"><i class="pv" style="width:${m.hp}%;background:${coulPv(m.hp)}"></i></span><span class="ch">${ko ? "<b>K.O.</b>" : `<b>${m.pv.split("/")[0]}</b><small>/${m.pv.split("/")[1]}</small>`}</span><span class="bs">${tyr(m.tera ? [m.tera] : tyM(m))}${m.st ? `<i class="stm" style="--s:${STA[m.st][1]}">${bitI(STX[m.st][1])}${STX[m.st][0]}</i>` : ""}</span></button><button class="fbt" data-c="fi" data-pl="${s}-r${z}" aria-label="Fiche de ${esc(nP(m))}">Fiche</button></div>`; };
  const voit = (p, id) => !(G().mode === "pfou" && G().reg.includes("cache")) || (p.moveSlots.find(z => z.id === id) || { used: true }).used;
  const bienveille = m => !!D().moves.get(m.id).flags.heal || /Ally/.test(m.target);
  const actions = i => {
    const b = CB.b, s = b.sides[i], r = s.activeRequest, multi = G().ordre.filter(humain).length > 1 && !online(), qd = multi ? maitre(i) + " : " : "";
    if (multi && !aPlusieurs() && CB.main !== i) return `<p class="q">Au tour de <b>${esc(maitre(i))}</b>. Les autres regardent ailleurs.</p><button class="bt gd" data-c="main" data-d="${i}"><b>C'est moi, je choisis</b></button>`;
    if (r.teamPreview) {
      const nb = s.active.length;
      choix = choix && choix.i === i ? choix : { i, l: [], t: [] };
      return `<p class="q">${qd}${nb > 1 ? choix.t.length ? "Et avec qui ?" : "Quels sont tes deux premiers Pokémon ?" : "Qui envoies-tu en premier ?"}</p><div class="sws">${r.side.pokemon.map((p, z) => boutonMon(i, r, z, choix.t.includes(z), "prem")).join("")}</div>`;
    }
    if (!choix || choix.i !== i) { choix = { i, l: [], m: null, g: "" }; const k0 = s.active.length; while (choix.l.length < k0 && passe(s, r, choix.l.length)) choix.l.push("pass"); if (choix.l.length >= k0) { setTimeout(() => envoie(i, choix ? choix.l.join(", ") : "default")); return ""; } }
    const k = choix.l.length, p = s.active[k], a = r.active && r.active[k], pris = z => choix.l.includes("switch " + (z + 1)), l = banc(r, s), non = CB.non ? `<p class="ko">${CB.non}</p>` : "", rev = choix.l.some(x => x !== "pass") ? `<button class="bt" data-c="recu"><b>Retour</b></button>` : "";
    const ech = `<div class="sws">${r.side.pokemon.map((q, z) => z < s.active.length && !relance(r) ? "" : boutonMon(i, r, z, !l.includes(z) || pris(z) || a && a.trapped, "sw")).join("")}</div>`;
    if (r.forceSwitch) return `<p class="q">${qd}${relance(r) ? "Qui veux-tu ranimer ?" : "Qui envoies-tu à la place ?"}</p>${non}${ech}<div class="act">${rev}</div>`;
    if (sac === "bal") return `${AV.balles(i)}<div class="act"><button class="bt" data-c="sac"><b>Retour</b></button></div>`;
    if (sac) return `<p class="q">${a.trapped ? `<b>${esc(nP(CB.c[i].eq[+p.name]))}</b> est piégé, impossible de le changer` : "Qui prend sa place ?"}</p>${ech}<div class="act"><button class="bt" data-c="sac"><b>Retour</b></button></div>`;
    const nm = esc(nP(CB.c[i].eq[+p.name])), en = ennemis(i).flatMap(z => b.sides[z].active.map(q => [q, z])).filter(x => x[0] && !x[0].fainted);
    if (choix.m !== null) {
      const m = a.moves[choix.m], soin = bienveille(m), allie = z => !ennemis(i).includes(p.getAtLoc(z).side.n), l = cibles(b, p, m.target), duo = G().fmt === "multi";
      const carte = z => { const q = p.getAtLoc(z), si = q.side.n, e = effet(m.id, p, q, si), v = actif(si, G().fmt === "double" ? q.position : 0); const al = allie(z), sur = al && choix.gaf === z; return `<button class="sw${al ? " ami" : ""}${sur ? " sur" : ""}" data-c="cib" data-d="${z}" aria-label="${esc(nP(v) + (al ? ", avec toi" : ""))}" data-m="${si}-${G().fmt === "double" ? q.position : 0}" style="--k:${teinte(si)};--n:${nP(v).length}">${mug(v)}<span class="nm"><b>${sur ? "Frapper " + esc(duo ? maitre(si) : nP(v)) + "\u00a0?" : esc(al && duo ? maitre(si) : nP(v))}</b></span><span class="hp"><i class="pv" style="width:${v.hp}%;background:${coulPv(v.hp)}"></i></span><span class="bs">${sur ? "<i class=cf>Touche encore</i>" : `${e ? `<i class="${e}">${EFT[e]}</i>` : ""}<i class="vo">${esc(maitre(si))}</i>`}</span></button>`; };
      const adv = l.filter(z => !allie(z)), ams = l.filter(allie), A = adv.length ? `<div class="cib">${adv.map(carte).join("")}</div>` : "", B = ams.length ? `<section class="amis"><small>${duo ? ams.length > 1 ? "Tes potes" : "Ton pote" : "Ton équipe"}</small><div class="cib">${ams.map(carte).join("")}</div></section>` : "";
      return `${verrou(voit(p, m.id) ? nC(m.id) : "???", "sur qui ?", voit(p, m.id) ? ti(D().moves.get(m.id).type) : 0)}${soin ? B + A : A + B}<div class="act"><button class="bt" data-c="recu"><b>Retour</b></button></div>`;
    }
    const f = formules(a), Z = choix.g === "zmove" ? a.canZMove : null;
    return `<p class="q">${rang ? rang.a ? "Avec laquelle on l'échange ?" : "Touche deux attaques pour les échanger." : `${qd ? qd + "que fait" : "Que doit faire"} <b>${nm}</b> ?`}${G().fmt === "chasse" && G().ordre.length > 2 ? ` Ta proie : <b>${esc(maitre(ennemis(i)[0]))}</b>.` : ""}${a.moves.length > 1 ? `<button class="ordb" data-c="ord" aria-pressed="${!!rang}">${rang ? "C'est bon" : "Ordre"}</button>` : ""}</p>${non}<div class="cps${rang ? " rng" : ""}">${rangs(p.set.species, a.moves.map(m => m.id)).map((z, n) => {
      const m = a.moves[z], K = rang ? "ordc" : "cp", pri = rang && rang.a === m.id ? " pri" : "";
      if (m.id === "recharge") return `<button class="atk" style="--t:#4a4d58;--n:10" data-c="cp" data-d="${z}"><kbd>${n + 1}</kbd>${gros("Se reposer")}<span class="nf">Sa dernière attaque l'a épuisé, il passe ce tour.</span></button>`;
      const M = D().moves.get(m.id), y = m.id === "terablast" && (p.terastallized || choix.g === "terastallize") ? TYE[ti(p.teraType)] : M.type, c = ti(y), e = en.length === 1 ? effet(m.id, p, en[0][0], en[0][1]) : "", off = m.disabled || m.pp === 0 || Z && !Z[z];
      if (!voit(p, m.id)) return `<button class="atk${pri}" style="--t:#4a4d58;--n:3" data-c="${K}" data-d="${z}"${off && !rang ? " disabled" : ""}><span class="rd" style="--t:#4a4d58">?</span><kbd>${n + 1}</kbd>${gros("???")}<span class="nf">À toi de découvrir</span></button>`;
      const nom = Z && Z[z] ? nC(Z[z].move) : nC(m.id), d = esc((C.get(m.id) || {}).d || "");
      return `<button class="atk${pri}" style="--t:${TYX[c][1]};--n:${nom.length}" data-c="${K}" data-d="${z}"${off && !rang ? " disabled" : ""}>${rond(c)}<kbd>${n + 1}</kbd>${gros(nom)}<span class="nf${S.pdet ? " lg" : ""}">${S.pdet ? catI(M) + d : pct(M)}</span>${m.maxpp ? `<em>${!calme.matches && ampleur(CB.c[i].eq[+p.name], M) ? GP : ""}<b>${m.pp}</b>/${m.maxpp}</em>` : ""}${gaffe(b, p, M, i) || (e ? `<u class="${e}">${EFT[e]}</u>` : "")}${depli(M, p, en)}</button>`;
    }).join("")}</div><div class="act"><button class="bt eqb" data-c="sac"><i></i><b>Équipe</b><small>${l.length}</small></button>${RG(1) ? AV.boutons(i) : ""}${f.map(g => { const y = ti(p.teraType), t = g === "terastallize"; return `<button class="bt gim" data-c="gim" data-d="${g}" aria-pressed="${choix.g === g}" style="--t:${t ? TYX[y][1] : "#ffcb05"}">${t ? rond(y) : ""}<b>${GIM[g]}</b></button>`; }).join("")}${rev}</div>`;
  };
  const degat = (M, p, q, si) => {
    if (M.category === "Status" || !M.basePower || M.damage || M.ohko) return "";
    const m = actif(si, G().fmt === "double" ? q.position : 0) || {}, vus = m.tera && m.tera !== "Stellar" ? [m.tera] : p.side.n === si ? q.getTypes() : tyM(m), y = M.id === "terablast" && p.terastallized ? p.terastallized : M.type;
    if (!immu(y, vus)) return `<span class="dga"><small>Sur ${esc(nP(m))}</small><b>Aucun effet</b></span>`;
    const ph = M.category === "Physical", pk = pkDe(m.sp), bo = (m.bo || {})[ph ? "def" : "spd"] || 0, st = b => Math.floor((2 * b + 52) * m.lv / 100 + 5), df = st(pk.s[ph ? 2 : 4]) * (bo > 0 ? (2 + bo) / 2 : 2 / (2 - bo)), pv = Math.floor((2 * pk.s[0] + 52) * m.lv / 100) + m.lv + 10, w = CB.b.field.effectiveWeather(), eau = /rain|primordial/.test(w), sol = /sun|desolate/.test(w);
    const base = (Math.floor(Math.floor((2 * p.level / 5 + 2) * M.basePower * CB.b.runEvent(ph ? "ModifyAtk" : "ModifySpA", p, q, D().getActiveMove(M), p.getStat(ph ? "atk" : "spa", false, true)) / df) / 50) + 2) * (p.getTypes().includes(y) ? 1.5 : 1) * 2 ** effi(y, vus) * (y === "Water" ? eau ? 1.5 : sol ? .5 : 1 : y === "Fire" ? sol ? 1.5 : eau ? .5 : 1 : 1) * (ph && p.status === "brn" ? .5 : 1), h = [].concat(M.multihit || 1);
    const a = Math.max(1, Math.round(base * .85 * h[0] / pv * 100)), b = Math.max(1, Math.round(base * h[h.length - 1] / pv * 100)), r = Math.ceil(m.hp);
    return `<span class="dga"><small>Sur ${esc(nP(m))}, environ</small><b>${a >= r ? "K.O. presque sûr" : `${a === b ? a : a + " à " + b} % de sa vie${b >= r ? ", K.O. possible" : ""}`}</b><i class="dgb" style="--r:${r}%;--a:${Math.min(r, a)}%;--b:${Math.min(r, b)}%"></i></span>`;
  };
  const CATI = { Physical: ["Physique", "#e8491d", '<path d="M12 1l2.600 6.200 6.300-2.500-2.500 6.300L23 12l-4.600 2.900 2.500 6.300-6.300-2.500L12 23l-2.600-4.300-6.300 2.500 2.500-6.300L1 12l4.600-1-2.500-6.300 6.300 2.500z"/>'], Special: ["Spéciale", "#3f63d8", '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>'], Status: ["Statut", "#7d8390", '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.600a3.700 3.700 0 0 1 0 7.400 3.700 3.700 0 0 0 0 7.400A7.400 7.400 0 0 1 12 4.600z"/>'] };
  const cati = M => { const [t, c, d] = CATI[M.category]; return `<span class="cat" style="--c:${c}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}</span>`; };
  const depli = (M, p, en) => `<span class="dsc"><span class="dsi"><span class="dsl">${cati(M)}<span>${TYX[ti(M.type)][0]}</span><span>Puissance <b>${M.category === "Status" ? "—" : M.basePower || "variable"}</b></span><span>Précision <b>${M.accuracy === true ? "toujours" : M.accuracy + " %"}</b></span>${M.priority ? `<span>${M.priority > 0 ? "Passe en premier" : "Passe en dernier"}</span>` : ""}</span><span class="dst">${esc((C.get(M.id) || {}).d || "Pas de description.")}</span>${G().deg ? en.map(([q, z]) => { try { return degat(M, p, q, z); } catch (e) { return ""; } }).join("") : ""}</span></span>`;
  const effetL = (x, t, d, e) => `<li>${puce(x, t, d)}<span>${e.replace("¤", CB.b.activePerHalf > 1 ? "d'un tiers" : "de moitié")}${d ? ` <u>Encore ${d} tour${d > 1 ? "s" : ""}.</u>` : ""}</span></li>`;
  const ficheTer = () => {
    const l = terrain().map(([k, t, d]) => effetL(TERX[k] || ["", "#4a4d58"], t, duree(d), (TERX[k] || [])[2] || "")).join(""), q = G().ordre.map((_, i) => [i, Object.entries(CB.c[i].cond)]).filter(z => z[1].length);
    if (!l && !q.length) { dessus = ""; return ""; }
    return `<div class="fic" data-o="ter" style="--k:#ffcb05"><button class="bt" data-c="fi"><b>Fermer</b></button><h3>${gros("Le terrain")}</h3>${l ? `<ul class="efs">${l}</ul>` : ""}${q.map(([i, z]) => `<h4 style="--k:${teinte(i)}">Du côté ${esc(de(maitre(i)))}</h4><ul class="efs">${z.map(([k, n]) => effetL(TERX[k] || ["", "#4a4d58"], (COTES[k] ? COTES[k][0] : nomEff(k)) + (n > 1 ? " ×" + n : ""), duree(CB.b.sides[i].sideConditions[k]), (TERX[k] || [])[2] || "")).join("")}</ul>`).join("")}</div>`;
  };
  const fiche = () => {
    if (dessus === "ter") return ficheTer();
    const [s0, c] = dessus.split("-"), s = +s0, z = c[0] === "r" ? +c.slice(1) : -1, rq = CB.b.sides[s].activeRequest, m = z < 0 ? actif(s, +c) : rq && rq.side.pokemon[z] ? CB.c[s].eq[eqDe(s, z)] : null;
    if (!m) { dessus = ""; return ""; }
    const p = CB.b.sides[s].pokemon.find(q => +q.name === m.i), moi = z >= 0 || s === cote(), ty = (m.tera && m.tera !== "Stellar" ? [m.tera] : p.illusion && !moi ? tyM(m) : p.getTypes()), pk = pkDe(m.sp), x = plein(G().eq[G().ordre[s]][m.i]);
    const fb = TYE.slice(0, 18).map(t => [t, immu(t, ty) ? 2 ** effi(t, ty) : 0]), li = (f, t) => { const l = fb.filter(z => f(z[1])); return l.length ? `<p><small>${t}</small>${l.map(z => bad(ti(z[0])) + (z[1] === 4 || z[1] === .25 ? "<b>×" + (z[1] === 4 ? 4 : "¼") + "</b>" : "")).join("")}</p>` : ""; };
    const en = moi && !(rq && rq.teamPreview) ? ennemis(s).flatMap(k => CB.b.sides[k].active.map((q, j) => [q, k, actif(k, j)])).filter(q => q[0] && !q[0].fainted && q[2]) : [], sur = en.length > 1, vu = id => en.map(([q, k, w]) => [effet(id, p, q, k), nP(w)]).filter(q => q[0]).map(([e, n]) => `<u class="${e}">${EFT[e]}${sur ? " sur " + esc(n) : ""}</u>`).join("");
    const face = en.map(([, , w]) => { const l = (w.tera && w.tera !== "Stellar" ? [w.tera] : tyM(w)).map(t => [t, immu(t, ty) ? 2 ** effi(t, ty) : 0]); return `<p class="fac">${mug(w)}<span>Face à <b>${esc(nP(w))}</b>, ${l.map(([t, x]) => `${bad(ti(t))} <b class="${x > 1 ? "mal" : x < 1 ? "bien" : ""}">${x ? "×" + (x === .5 ? "½" : x === .25 ? "¼" : x) : "aucun effet"}</b>`).join(" ")}</span></p>`; }).join("");
    const rg = z < 0 ? [] : rq.side.pokemon.map((_, k) => k).filter(k => k in offs), pas = d => s + "-r" + rg[(rg.indexOf(z) + d + rg.length) % rg.length];
    const v = Object.keys(m.cp), sp = b => Math.floor(Math.floor((2 * b + 31 + 63) * m.lv / 100 + 5) * 1.1), bp = pk.s[5];
    const ef = (m.st ? effetL([STX[m.st][1], STA[m.st][1]], STX[m.st][0], "", stx(m)[3]) : "") + m.vol.filter(w => VOL[w]).map(w => effetL(VOX[w], VOL[w][0], COMPTE.has(w) ? duree(p.volatiles[w]) : "", VOX[w][2])).join("");
    const bs = Object.keys(BO).filter((k, i) => i < 5 || m.bo[k]).map((k, i) => { const w = m.bo[k] || 0, b = i < 5 ? pk.s[i + 1] : 0; return `<li class="${w > 0 ? "up" : w < 0 ? "dn" : ""}"><small>${i < 5 ? STN[i + 1] : BO[k][0].replace(/^(L'|La )/, "")}</small><i style="--w:${b ? Math.min(100, b / 1.8) : 50}%;--c:${b ? ton(b) : "#8d909c"}"></i><b>${b ? moi ? p.getStat(k, false, true) : b : ""}</b>${w ? `<em>${mult(k, w)}</em>` : "<em></em>"}</li>`; }).join("");
    const cp = (moi ? p.moveSlots.filter(z => voit(p, z.id)).map(z => [z.id, z.pp + "/" + z.maxpp]) : v.map(z => [z, ""])).map(([z, n]) => { const M = D().moves.get(z), y = ti(M.type); return `<li style="--t:${TYX[y][1]}">${rond(y)}<b>${esc(nC(z))}</b><em>${n}</em><small><span>${pct(M)}</span>${moi ? vu(z) : ""}${esc((C.get(z) || {}).d || "")}</small></li>`; }).join("");
    const tal = moi ? toID(p.ability) : m.tal ? toID(m.tal) : "", ob = moi ? toID(p.item) : m.item ? toID(m.item) : "", dit = (t, n, d) => `<div class="fid"><small>${t}</small><b>${n}</b>${d ? `<p>${esc(d)}</p>` : ""}</div>`;
    return `<div class="fic gde" data-o="${s}-${c}" style="--k:${teinte(s)}"><button class="bt" data-c="fi"><b>Fermer</b></button><div class="fia"><img src="${art(pk.id)}" alt=""><h3 style="--n:${nP(m).length}">${gros(nP(m))}</h3><span class="tys">${ty.map(t => bad(ti(t))).join("")}</span><div class="fiv"><span class="hp"><i class="pv" style="width:${m.hp}%;background:${coulPv(m.hp)}"></i></span><b>${m.pv && moi ? m.pv.replace("/", " / ") + " PV" : Math.ceil(m.hp) + " %"}</b></div>${ef ? `<ul class="efs">${ef}</ul>` : ""}${face}${z < 0 ? "" : `<div class="fiq"><button class="bt" data-c="fi" data-pl="${pas(-1)}" data-f="-1" aria-label="Pokémon d'avant"><b>‹</b></button>${offs[z] ? `<button class="bt gd" data-c="${offs[z]}" data-d="${z}"><b>Envoyer</b></button>` : `<p>${m.ko ? "K.O." : "Impossible de l'envoyer"}</p>`}<button class="bt" data-c="fi" data-pl="${pas(1)}" data-f="1" aria-label="Pokémon d'après"><b>›</b></button></div>`}</div><div class="fib"><div class="fit"><h4>${moi ? "Ses stats" : "Ses stats de base"}</h4><ul class="sts">${bs}</ul></div><div class="fit fai">${li(z => z > 1, "Craint")}${li(z => z > 0 && z < 1, "Résiste à")}${li(z => !z, "Insensible à")}</div><div class="fit duo2">${dit("Talent", tal ? nT(tal) : "Inconnu", tal ? (T.get(tal) || {}).d : x.p.tal.map(nT).join(", "))}${dit("Objet", ob ? icone(ob) + nO(ob) : moi ? "Aucun" : m.item === null ? "Inconnu" : "Plus rien", ob ? ((O.get(ob) || {}).d || "").replace(/^Objet à tenir\. /, "") : "")}${RG(1) && p.set.mo && Object.keys(p.set.mo.i || {}).length ? `<div class="fid"><small>Tout ce qu'il porte</small><ul class="sac">${AV.sac({ i: p.set.mo.i, v: (p.set.mo.v || []).map(x => Math.round((x - 1) * 10)) })}</ul></div>` : ""}${moi && RG(1) ? dit("Nature", ...AV.nature(p.set.nature).split(" : ")) : ""}${dit("Vitesse", moi ? p.getStat("spe", false, false) : "au plus " + sp(bp), moi ? "" : "Sans compter un objet ou un bonus")}</div><div class="fit"><h4>${moi ? "Ses attaques" : "Attaques déjà vues"}</h4>${cp ? `<ul class="fcp">${cp}</ul>` : `<p>Aucune pour l'instant.</p>`}</div></div></div>`;
  };
  const finHtml = () => {
    const g = G(), w = gagnants(), c = cote(), k = Object.entries(CB.kos).sort((a, b) => b[1] - a[1])[0], best = k && k[0].split("-").map(Number), m = best && CB.c[best[0]].eq[best[1]], t = !w.length ? "Égalité" : (c < 0 ? w.some(i => humain(g.ordre[i])) : w.includes(c)) ? "Victoire" : "Défaite", tr = m && joueur(m).transformed;
    const v3 = X.troisD() && w.length, se = g.ser && serie();
    return `<div class="fin ${t === "Défaite" ? "perdu" : ""}${v3 ? " v3d" : ""}">${v3 ? '<i class="v3f"></i>' : m ? `<img class="art" src="${art(tr ? m.k : pkDe(m.sp).id)}" alt="">` : ""}<h3>${gros(t)}</h3><p class="vic">${w.length ? esc(X.and(w.map(maitre))) + (w.length > 1 ? " gagnent" : " gagne") + " !" : "Tout le monde est au tapis"}</p>${se ? `<ol class="ser">${g.ordre.map(j => `<li><b>${esc(name(j))}</b><em>${se.pts[j] || 0}</em></li>`).join("")}</ol>` : ""}${g.fmt === "royal" ? `<ol class="cla">${score().map(z => `<li><b>${esc(maitre(z.i))}</b><span>${z.ko} K.O. + ${z.viv} debout</span><em>${z.ko + z.viv}</em></li>`).join("")}</ol>` : ""}${m ? `<p class="mvp">${v3 ? `<img src="${sprite(tr ? m.k : pkDe(m.sp).id)}" alt="">` : ""}<b>${esc(tr ? m.nom || PKI.get(m.k).n : nP(m))}</b> ${esc(de(maitre(m.s)))}, ${k[1]} K.O.</p>` : ""}<div class="act">${hote(me()) && G().mode === "pnuz" ? `<button class="bt gd" data-c="fini"><b>Continuer</b></button>` : hote(me()) && se ? `${se.fini ? `<button class="bt gd" data-c="fini"><b>Terminer</b></button><button class="bt" data-c="ret"><b>Nouvelle série</b></button>` : `<button class="bt gd" data-c="suite"><b>Manche suivante</b></button><button class="bt" data-c="fini"><b>Arrêter là</b></button>`}` : hote(me()) ? `<button class="bt gd" data-c="rev"><b>${G().mode === "pfou" ? "Encore un" : "Revanche"}</b></button><button class="bt" data-c="ret"><b>${G().mode === "pfou" ? "Changer les règles" : G().tir ? "Nouveau tirage" : "Changer les équipes"}</b></button><button class="bt" data-c="fini"><b>Terminer</b></button>` : `<p class="q">En attente de ${esc(name(0))} pour la suite.</p>`}</div></div>`;
  };
  const sacre = d => {
    const g = G(), w = gagnants(), k = Object.entries(CB.kos).sort((a, b) => b[1] - a[1])[0], s = k && w.includes(+k[0].split("-")[0]) ? +k[0].split("-")[0] : w[0], f = d.querySelector(".v3f");
    if (!f || !X.victoire(f, g.ordre[s], g.cid)) return;
    if (!calme.matches) { bruit("voile"); setTimeout(() => f.isConnected && bruit("fissure"), 1290); }
  };
  const apercu = () => {
    const d = $("arene").querySelector(".prv"), av = CB.b.sides.some(s => s.activeRequest && s.activeRequest.teamPreview);
    if (!d) return;
    d.hidden = !av;
    if (av && !d.innerHTML) { const p = pres(), l = i => `<div style="--k:${teinte(i)};--n:${maitre(i).length}">${gros(maitre(i))}<p>${CB.c[i].eq.map(m => `<span>${mug(m)}${tyr(tyM(m))}</span>`).join("")}</p></div>`; d.innerHTML = `<div class="hau">${G().ordre.map((_, i) => i).filter(i => !p.includes(i)).map(l).join("")}</div><div class="cb2">${p.map(l).join("")}</div><b class="duv">VS</b>${G().mode === "pfou" ? `<p class="rgl"><b>${MO.COUPES[G().cou][0]}</b>${G().reg.map(k => `<i>${MO.REGLES[k][0]}</i>`).join("")}</p>` : ""}`; }
  };
  const VIVE = "cubic-bezier(.16,1.25,.3,1)", FUITE = "cubic-bezier(.55,0,.85,.4)";
  const fige = () => !CB || CB.vite || calme.matches || document.hidden || !$("arene").animate;
  const an = (d, kf, ms, dl, ea, fi) => d.animate(kf, { duration: ms * rap(), delay: (dl || 0) * rap(), easing: ea || VIVE, fill: fi || "backwards" });
  const ou = d => { const a = $("arene").querySelector(".cb").getBoundingClientRect(), r = d.getBoundingClientRect(); return { x: r.left + r.width / 2 - a.left, y: r.top + r.height / 2 - a.top, w: d.offsetWidth, h: d.offsetHeight }; };
  const calque = () => $("arene").querySelector(".lien");
  const double = (d, o) => {
    const v = document.createElement("div"), n = d.cloneNode(true);
    v.className = "lo"; v.style.cssText = `left:${o.x - o.w / 2}px;top:${o.y - o.h / 2}px;width:${o.w}px;height:${o.h}px;rotate:${o.r}`;
    n.removeAttribute("data-c"); n.tabIndex = -1; v.append(n);
    return v;
  };
  const passeV = (v, kf, ms, dl, ea) => { calque().append(v); const a = an(v, kf, ms, dl, ea, "both"); a.finished.catch(() => {}).then(() => v.remove()); return a; };
  const nappe = (o, sens) => {
    const c = $("arene").querySelector(".ctl"), z = ou(c), H = Math.max(z.h, 300), g = z.x - z.w / 2 - 40, b = z.y + z.h / 2 + 30, t = b - H - 60, W = z.w + 120;
    ["", "rg"].forEach((k, i) => {
      const v = document.createElement("div"); v.className = "nap " + k; v.style.cssText = `left:${g}px;top:${t}px;width:${W}px;height:${b - t}px`; if (i) v.innerHTML = gros("Équipe");
      const X = o.x - g, Y = o.y - t, w = o.w / 2, h = o.h / 2, P = (...l) => "polygon(" + l.map(([x, y]) => x + "px " + y + "px").join(",") + ")", HH = b - t;
      const f = [P([X - w, Y - h], [X + w, Y - h], [X + w, Y + h], [X - w, Y + h]), P([i ? 34 : 0, HH * .16 + i * 9], [W, i * 9 - 20], [W + 60, HH], [i ? -30 : -60, HH + 20]), P([W * .95 + i * 14, -20], [W + 40, -20], [W + 60, HH], [W * .84 + i * 14, HH + 20])];
      passeV(v, (sens < 0 ? [f[2], f[1], f[0]] : f).map((clipPath, z) => ({ clipPath, offset: [0, .46, 1][z], easing: z ? "cubic-bezier(.6,0,.3,1)" : "cubic-bezier(.2,.8,.3,1)" })), 380, i * 45, "linear");
    });
  };
  const vise = x => {
    const c = $("arene").querySelector(".cur"), a = $("arene").querySelector(".vise"), q = $("arene").querySelector(".cible");
    if (a && a !== x) a.classList.remove("vise");
    if (q) q.classList.remove("cible");
    if (!c) return;
    c.classList.toggle("on", !!x);
    if (!x) return;
    x.classList.add("vise");
    let X = 0, Y = 0; for (let d = x; d && !d.classList.contains("ctl"); d = d.offsetParent) { X += d.offsetLeft; Y += d.offsetTop; }
    const at = x.classList.contains("atk"), g = at ? [6, 5] : [9, 7], st = getComputedStyle(x), o = st.transformOrigin.split(" ").map(parseFloat);
    if (at && innerWidth >= 700) X -= 16;
    c.style.cssText = `width:${x.offsetWidth + g[0] * 2}px;height:${x.offsetHeight + g[1] * 2}px;transform-origin:${o[0] + g[0]}px ${o[1] + g[1]}px;transform:translate(${X - g[0]}px,${Y - g[1]}px) rotate(${st.rotate.replace("none", "0deg")})`;
    if (x.dataset.m) { const m = $("arene").querySelector(`[data-mon="${x.dataset.m}"]`); const b = m && m.querySelector(".sp"); if (m) { m.classList.add("cible"); m.classList.toggle("alli", x.classList.contains("ami")); } if (b) m.style.setProperty("--c", Math.max(64, Math.min(240, Math.max(b.getBoundingClientRect().width, b.getBoundingClientRect().height))) + "px"); }
  };
  let pli = 0, tenu = null;
  const replie = () => { clearTimeout(pli); $("arene").querySelectorAll(".atk.ouv").forEach(x => x.classList.remove("ouv")); };
  const deplie = (x, ms, f) => { replie(); if (x && x.classList.contains("atk")) pli = setTimeout(() => { if (!x.isConnected) return; x.classList.add("ouv"); bruit("clic"); if (f) f(); }, ms); };
  const lie = (d, h, cle, e) => {
    const cb = d.closest(".cb"), av = d._m || "", [ka, ia, pa] = av.split(":"), kb = cle.split(":")[0], suite = av !== cle, bon = !fige() && av && cb.querySelector(".prv").hidden && kb !== "fin", clic = dernier && d.contains(dernier) ? dernier : null, k = clic ? clic.dataset.c : "";
    const vieux = bon && suite ? [...d.querySelectorAll(ka === "fiche" ? ".fic" : ".atk,.sw,.act>.bt,.ver")].filter(x => x.offsetWidth).map(x => ({ n: x, o: { ...ou(x), r: getComputedStyle(x).rotate }, elu: x === clic })) : [];
    d.innerHTML = h; d._m = cle; dernier = null; cb.dataset.m = kb; cb.dataset.e = e;
    vise(null); clearTimeout(pli);
    if (!bon) return void (kb === "atk" && souris.matches && vise(d.querySelector(".atk:not(:disabled)")));
    const eq = d.querySelector(".eqb"), mien = (t, i, c) => { const x = el(t, i, c); return x && !x.hidden ? x : null; };
    if (!suite) { if (k === "gim") { d.querySelectorAll(".atk").forEach((x, i) => an(x, [{ transform: "scaleY(.06)" }, { transform: "none" }], 230, i * 34)); const g = d.querySelector(".gim[aria-pressed=true]"), p = mien("mon", ia, pa), a = p && actif(+ia, +pa), B = a && centre(a); if (g) an(g, [{ transform: "scale(1.22) rotate(-4deg)" }, { transform: "none" }], 320); if (g && B) gerbe(B.x, B.y, 18, 260, [g.style.getPropertyValue("--t"), "#fff"], "losange", { g: -120 }); } return; }
    const elu = vieux.find(z => z.elu), pl = mien("pl", ia, pa), oPl = pl && ou(pl), oEq = eq && ou(eq), nx = [...d.querySelectorAll(".atk,.sw")], oNx = nx.map(ou), sv = $("arene").querySelector(`[data-mon="${cle.split(":").slice(1).join("-")}"] .sp`), oSv = sv && ou(sv);
    vieux.forEach((z, i) => {
      const v = double(z.n, z.o), o = z.o;
      if (ka === "fiche") { const q = $("arene").querySelector(`[data-pl="${z.n.dataset.o}"]`), t = q && ou(q); return passeV(v, [{ opacity: 1 }, t ? { translate: `${t.x - o.x}px ${t.y - o.y}px`, scale: String(Math.min(.4, t.w / o.w)), opacity: 0 } : { opacity: 0 }], 200, 0, FUITE); }
      if (k === "sac" && z.n === clic && kb === "sws") return nappe(o, 1);
      if (z.elu && (k === "cp" || k === "sw" || k === "prem") && kb !== "cib") {
        const t = oPl;
        v.classList.add("elu");
        const fini = passeV(v, [{ scale: "1" }, { scale: "1.1", translate: "-14px 0", offset: .3, easing: FUITE }, t ? { translate: `${t.x - o.x}px ${t.y - o.y}px`, scale: ".3", rotate: "0deg", opacity: .9, offset: .94 } : { translate: "-40px 0", scale: "1.2", opacity: 0, offset: .94 }, { translate: t ? `${t.x - o.x}px ${t.y - o.y}px` : "-40px 0", scale: ".3", opacity: 0 }], 330, 0, "linear");
        if (t) fini.finished.then(() => { an(pl, [{ transform: "none" }, { transform: "scale(1.09) skewX(-4deg)", offset: .35 }, { transform: "none" }], 240); }).catch(() => {});
        return;
      }
      if (z.elu && k === "cib") { const m = $("arene").querySelector(`[data-mon="${z.n.dataset.m}"] .sp`), t = m && ou(m); v.classList.add("elu"); return passeV(v, [{ scale: "1.08", offset: .25, easing: FUITE }, t ? { translate: `${t.x - o.x}px ${t.y - o.y}px`, scale: ".12", opacity: .2 } : { scale: "1.3", opacity: 0 }], 300, 0, "linear"); }
      if (z.elu && kb === "cib") { const t = d.querySelector(".ver"), q = t && ou(t); if (q) an(t, [{ translate: `${o.x - q.x}px ${o.y - q.y}px`, scale: `${o.w / q.w} ${o.h / q.h}` }, { translate: "0 0", scale: "1" }], 320); return; }
      if (ka === "sws" && kb === "atk" && eq && z.n.classList.contains("sw")) { const t = oEq; return passeV(v, [{ opacity: 1 }, { translate: `${t.x - o.x}px ${t.y - o.y}px`, scale: ".16", rotate: (i % 2 ? 14 : -14) + "deg", opacity: .4 }], 210, (vieux.length - i) * 16, FUITE); }
      passeV(v, [{ opacity: 1 }, { translate: `${o.w * .5 + 120}px ${(i - 2) * 14}px`, rotate: (i % 2 ? 7 : -5) + "deg", opacity: 0 }], 200, i * 22, FUITE);
    });
    const bas = [...d.querySelectorAll(".act>.bt")], Q = d.querySelector(".q"), src = kb === "sws" ? elu ? elu.o : oPl : kb === "cib" ? elu && elu.o : ["sws", "cib", "fiche"].includes(ka) ? null : oSv;
    if (kb === "fiche") { const f = d.querySelector(".fic"), q = $("arene").querySelector(`[data-pl="${f.dataset.o}"]`), t = q && ou(q), o = ou(f); if (t) an(f, [{ translate: `${t.x - o.x}px ${t.y - o.y}px`, scale: `${t.w / o.w} ${t.h / o.h}`, opacity: .4 }, { translate: "0 0", scale: "1", opacity: 1 }], 280); return; }
    nx.forEach((x, i) => { const o = oNx[i]; an(x, src ? [{ translate: `${src.x - o.x}px ${src.y - o.y}px`, scale: ".14", transform: `rotate(${kb === "sws" ? (i % 2 ? 24 : -24) : -10}deg)`, opacity: 0 }, { opacity: 1, offset: .25 }, { translate: "0 0", scale: "1", transform: "none", opacity: 1 }] : [{ translate: "60% 0", transform: "rotate(5deg)", opacity: 0 }, { translate: "0 0", transform: "none", opacity: 1 }], kb === "sws" ? 340 : 320, (k === "sac" && kb === "sws" ? 90 : 30) + i * 36); });
    bas.forEach((x, i) => an(x, [{ translate: "0 70px", opacity: 0 }, { translate: "0 0", opacity: 1 }], 260, 110 + i * 40));
    if (Q) an(Q, [{ clipPath: "inset(0 100% 0 0)", translate: "-30px 0" }, { clipPath: "inset(0 -20px 0 0)", translate: "0 0" }], 240, 40);
    if (eq && ka === "sws") an(eq, [{ transform: "scale(1)" }, { transform: "scale(1.25) rotate(-5deg)", offset: .5 }, { transform: "none" }], 260, 190);
    if (nx.length && souris.matches) vise(nx.find(x => !x.disabled) || null);
  };
  const verrou = (id, t, y) => `<div class="ver" style="--t:${y === undefined ? "#2a7de1" : TYX[y][1]};--n:${id.length}">${y === undefined ? "" : rond(y)}${gros(id)}${t ? `<small>${t}</small>` : ""}</div>`;
  const promis = i => (G().att[i] || "").split(", ").map((t, k) => {
    const m = /^(move|switch) (\d+)/.exec(t), s = CB.b.sides[i], a = m && m[1] === "move" && s.activeRequest && s.activeRequest.active && s.activeRequest.active[k].moves[m[2] - 1], q = m && m[1] === "switch" && s.pokemon[m[2] - 1];
    return a ? verrou(nC(a.id), "", ti(D().moves.get(a.id).type)) : q ? verrou(nP(CB.c[i].eq[+q.name]), "entre en jeu") : "";
  }).join("");
  const panneau = () => {
    const d = $("arene").querySelector(".pan");
    if (!d) return;
    apercu();
    let h = "";
    if (!CB) return;
    let e = "joue";
    if (CB.joue) h = `<button class="bt" data-c="passe"><b>Passer</b></button>`;
    else if (CB.b.ended && RG(1)) { e = "joue"; const c = CB; if (!c.suite) c.suite = setTimeout(() => { if (CB === c && !c.mort) act("f", ["fini", null]); }, 420 * rap()); }
    else if (CB.b.ended) { h = finHtml(); e = "fin"; }
    else {
      const v = CB.envoi, i = v && v.f === CB.fait && Date.now() - v.t < 4500 ? undefined : tour(), c = cote(), att = G().ordre.map((_, z) => z).filter(z => attend(z) && !G().att[z] && !auto(z) && (i !== undefined || z !== c));
      e = i === undefined ? "att" : "choix";
      Object.keys(offs).forEach(k => delete offs[k]);
      if (i !== undefined) h = actions(i);
      else h = `<p class="q">${att.length ? "En attente de " + esc(X.and(att.map(maitre))) + "…" : online() ? "C'est parti…" : "L'ordi réfléchit…"}</p>${c >= 0 && G().att[c] ? promis(c) : ""}${c >= 0 && G().att[c] ? `<button class="bt" data-c="annule"><b>Changer mon choix</b></button>` : ""}${online() && hote(me()) && att.length ? `<button class="lk" data-c="auto" data-d="${att[0]}">${esc(maitre(att[0]))} ne répond plus ? Laisser l'ordi jouer</button>` : ""}`;
    }
    if (dessus && !CB.joue && !CB.b.ended) h = fiche() + h;
    if (!d.closest(".cb").querySelector(".prv").hidden) e = "prv";
    if (d._h !== h) { const i = choix ? choix.i : cote(); lie(d, h, (/^<div class="fic"/.test(h) ? "fiche" : !/choix|prv/.test(e) ? e : h.includes('class="cib"') ? "cib" : h.includes('class="sws"') ? "sws" : h.includes('class="cps"') ? "atk" : "main") + ":" + i + ":" + (choix ? Math.min(choix.l.length, CB.b.activePerHalf - 1) : 0), e); d._h = h; if (e === "fin") sacre(d); }
    d.closest(".cb").dataset.e = e;
  };

  const exporte = eq => eq.map(e => { const x = plein(e), sp = Dex.species.get(x.p.ps); return `${sp.name}${x.o ? " @ " + Dex.items.get(x.o).name : ""}\nAbility: ${Dex.abilities.get(x.a).name}\nTera Type: ${TYE[x.t]}\nEVs: ${REPS[x.r][1].map((v, i) => v ? v + " " + ["HP", "Atk", "Def", "SpA", "SpD", "Spe"][i] : "").filter(Boolean).join(" / ")}\n${nature(x)} Nature\n${x.m.map(m => "- " + Dex.moves.get(m).name).join("\n")}`; }).join("\n\n");
  const importe = t => t.replace(/\r/g, "").split(/\n\s*\n/).map(b => {
    const l = b.trim().split("\n").map(z => z.trim()), m = /^(.*?)(?: \((?:M|F)\))?(?: @ (.+))?$/.exec(l[0] || "");
    if (!m || !m[1]) return null;
    const br = /\(([^()]+)\)\s*$/.exec(m[1]), o = toID(m[2]), it = Dex.items.get(o), s = [br && br[1], m[1]].filter(Boolean).map(z => Dex.species.get(z)).find(z => z.exists);
    if (!s) return null;
    const mg = it.megaStone ? (typeof it.megaStone === "string" ? it.megaStone : it.megaStone[s.name] || Object.values(it.megaStone)[0]) : "", v = toID(mg) || s.id, pk = NPS.get(v) || NPS.get(s.id);
    if (!pk) return null;
    const f = k => { const z = l.find(y => y.startsWith(k)); return z ? z.slice(k.length).trim() : ""; }, ev = f("EVs:"), g = EV.map((k, i) => +((new RegExp("(\\d+) " + ["HP", "Atk", "Def", "SpA", "SpD", "Spe"][i]).exec(ev) || [])[1] || 0)), fort = g.map((x, i) => x > 180 ? i : -1).filter(i => i >= 0).join("");
    const e = { k: pk.id, o: it.exists && O.has(o) ? o : "", m: l.filter(z => z.startsWith("- ")).map(z => toID(z.slice(2).split("/")[0])), c: /^Yes/i.test(f("Shiny:")) };
    if (f("Ability:")) e.a = toID(f("Ability:"));
    if (f("Tera Type:")) e.t = ti(f("Tera Type:"));
    const R = { "15": 1, "35": 2, "01": 3, "03": 4, "02": 5, "04": 6 }[fort];
    e.r = R === undefined ? 0 : R;
    return e;
  }).filter(Boolean);

  const sel = (k, l, v) => `<select class="field" data-ch="${k}">${l.map(([x, t]) => `<option value="${esc(x)}"${String(x) === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  const carteCp = (id, k, c, on) => { const M = Dex.moves.get(id), y = ti(M.type); return `<button class="cp${on ? " on" : ""}" style="--t:${TYX[y][1]}" data-c="${k}" data-d="${c}" aria-pressed="${!!on}">${rond(y)}<b>${esc(nC(id))}</b><span>${cati(M)}${M.category === "Status" ? "" : `<em>${M.basePower || "?"}</em>`}</span><small>${esc((C.get(id) || {}).d || "")}</small></button>`; };
  const listeCp = (e, x) => { const q = X.mou(E.q || ""), l = apprend(e.k).map(m => [m, Dex.moves.get(m)]).filter(([m, M]) => !x.m.includes(m) && (!q || X.mou(nC(m)).includes(q) || X.mou(TYX[ti(M.type)][0]).startsWith(q))), ty = Dex.species.get(x.p.vrai).types; l.sort((a, b) => (b[1].category !== "Status") - (a[1].category !== "Status") || (b[1].basePower * (ty.includes(b[1].type) ? 1.5 : 1)) - (a[1].basePower * (ty.includes(a[1].type) ? 1.5 : 1)) || nC(a[0]).localeCompare(nC(b[0]))); return l.map(([m, M]) => { const y = ti(M.type); return `<li><button data-c="mets" data-d="${m}">${bad(y)}<span><b>${esc(nC(m))}</b><small>${{ Physical: "Physique", Special: "Spéciale", Status: "Statut" }[M.category]}${M.category === "Status" ? "" : " · " + (M.basePower || "variable")}${M.accuracy === true ? "" : " · " + M.accuracy + " %"}</small><small>${esc(C.get(m).d)}</small></span></button></li>`; }).join("") || "<li>Aucune attaque de ce nom.</li>"; };
  const editeur = (e, x) => {
    const p = x.p, ds = sel => (sel ? `<small class="ds">${esc(sel)}</small>` : "");
    let ns = 0;
    return `<div class="edi">${E.c >= 0 ? `<div class="chc"><div class="chh"><h4>${x.m[E.c] ? "Remplacer " + esc(nC(x.m[E.c])) : "Ajouter une attaque"}</h4><button class="mini" data-c="slot" data-d="${E.c}">Retour</button></div><input class="field" data-q placeholder="Chercher une attaque ou un type" aria-label="Chercher une attaque" value="${esc(E.q || "")}"><ul class="lcp">${listeCp(e, x)}</ul></div>` : `
      ${p.sets.length > 1 ? `<div class="seg">${p.sets.map((s, i) => `<button data-c="set" data-d="${i}" aria-pressed="${i === x.si}">${s.d ? "Pour le 2v2" : "Set " + ++ns}</button>`).join("")}</div>` : ""}
      <div class="cps">${x.m.map((m, i) => carteCp(m, "slot", i, 0)).join("")}${x.m.length < 4 ? `<button class="cp vide" data-c="slot" data-d="${x.m.length}"><b>+ Ajouter une attaque</b></button>` : ""}</div>
      <div class="gr2"><label><span>Objet ${icone(x.o)}</span>${p.req.length ? sel("o", p.req.map(o => [o, nO(o)]), x.o) : sel("o", [["", "Aucun"]].concat(OI.filter(o => O.get(o).d && !Dex.items.get(o).megaStone && !Dex.items.get(o).isPrimalOrb && (!Dex.items.get(o).itemUser || Dex.items.get(o).itemUser.some(u => toID(u) === p.ps)) || o === x.o || /iumz$/.test(o) && o !== "ultranecroziumz").sort((a, b) => nO(a).localeCompare(nO(b))).map(o => [o, nO(o)])), x.o)}${ds(x.o && O.get(x.o) && (O.get(x.o).d || "").replace(/^Objet à tenir\. /, ""))}</label>
      <label><span>Talent</span>${sel("a", p.tal.map(t => [t, nT(t)]), x.a)}${ds(T.get(x.a).d)}</label>
      <label><span>Répartition</span>${sel("r", REPS.map((r, i) => [i, r[0]]), x.r)}</label>
      ${G().tera ? `<label><span>Type Téracristal</span>${sel("t", TYX.map((t, i) => [i, t[0]]), x.t)}</label>` : ""}</div>`}</div>`;
  };
  const LIEUN = { prairie: "Prairie", cerisiers: "Cerisiers", plage: "Plage", canyon: "Canyon", desert: "Désert", cimes: "Cimes", aurore: "Banquise", volcan: "Volcan", abysses: "Abysses", celeste: "Arène céleste", neon: "Ville la nuit", distorsion: "Distorsion" };
  const maps = () => { const g = G(), ho = hote(me()); return `<div class="mps" role="group" aria-label="La map"><button data-c="lieu" data-d="" aria-pressed="${!g.lieu}"${ho ? "" : " disabled"}><i class="hz">?</i><b>Au hasard</b></button>${Object.keys(LIEUN).map((k, i) => `<button data-c="lieu" data-d="${k}" aria-pressed="${g.lieu === k}"${ho ? "" : " disabled"}><i style="background-position:${i % 4 * 100 / 3}% ${(i >> 2) * 50}%"></i><b>${LIEUN[k]}</b></button>`).join("")}</div>`; };
  const heros = (e, x) => {
    const pk = PKI.get(e.k), st = stats(x);
    return `<div class="hro"><img class="hra" src="${art(e.k).replace("official-artwork/", x.c ? "official-artwork/shiny/" : "official-artwork/")}" alt=""><div class="hrn" style="--n:${x.n.length}">${gros(x.n)}<span class="tys">${pk.t.map(badge).join("")}</span></div><ul class="sts">${st.map((v, i) => `<li><small>${STN[i]}</small><i style="--w:${Math.min(100, v / (i ? 5.2 : 7))}%;--c:${ton(pk.s[i])}"></i><b>${v}</b></li>`).join("")}</ul><div class="hrc">${G().de ? "" : `<form class="clueForm" data-pk><input class="field" list="nomsPk" maxlength="30" autocomplete="off" placeholder="Le remplacer par…" aria-label="Le remplacer par un autre Pokémon"><button class="mini">OK</button></form><p class="ko" role="status"></p>`}<label class="tog sm"><input type="checkbox" data-ch="c"${x.c ? " checked" : ""}><span>Chromatique</span></label></div></div>`;
  };
  const fiches = (eq, j) => {
    const i = eq[E.i] ? E.i : 0, e = eq[i], g = garde[j + "-" + i] = garde[j + "-" + i] || [];
    if (e.n === undefined) return '<p class="hint">Le tirage arrive…</p>';
    const x = plein(e), st = stats(x), nt = noter(e), nv = neufs && neufs.i === i ? neufs.g : null, M = x.m.map(m => Dex.moves.get(m));
    const li = (z, h) => `<button class="lig${typeof z === "number" ? " cap" : ""}${nv && !nv.includes(z) ? " nv" : ""}" data-c="gar" data-d="${z}" aria-pressed="${g.includes(z)}"${e.n ? "" : " disabled"}>${h}</button>`;
    neufs = null;
    return `<div class="tir"><div class="ong">${eq.map((q, z) => { const n = noter(q); return `<button data-c="ong" data-d="${z}" aria-pressed="${z === i}" aria-label="${esc(PKI.get(q.k).n)}, note ${n[0]}"><img src="${sprite(q.k)}" alt=""><b style="--t:${n[2]}">${n[0]}</b></button>`; }).join("")}</div>
      <div class="fip"><div class="tet"><img src="${art(e.k)}" alt=""><div>${gros(x.n)}<span class="tyr">${PKI.get(e.k).t.map(rond).join("")}${x.c ? "<i>Chromatique</i>" : ""}</span></div><b class="nte${nv ? " nv" : ""}" style="--t:${nt[2]}">${nt[0]}</b></div>
      ${li("a", `<small>Talent</small><b>${esc(nT(x.a))}</b><em>${esc(T.get(x.a).d)}</em>`)}${li("o", `<small>Objet</small><b>${icone(x.o)}${esc(nO(x.o))}</b><em>${esc(((O.get(x.o) || {}).d || "").replace(/^Objet à tenir\. /, ""))}</em>`)}${li("r", `<small>Stats</small><b>${esc(REPS[x.r][0])}</b><span class="sta">${st.map((v, z) => `<span><small>${STN[z]}</small><i style="--w:${Math.min(100, v / (z ? 5.2 : 7))}%;--c:${REPS[x.r][1][z] > 200 ? "#ffcb05" : "#8d909c"}"></i><b>${v}</b></span>`).join("")}</span>`)}${G().tera ? li("t", `<small>Téracristal</small><b>${rond(x.t)}${TYX[x.t][0]}</b>`) : ""}
      ${M.map((m, z) => li(z, `${rond(ti(m.type))}<b>${esc(nC(m.id))}</b><em>${TYX[ti(m.type)][0]} · ${pct(m)}</em>`)).join("")}</div></div>`;
  };
  const PREP = { exp: "Express", tir: "Réglages fins", main: "Tout à la main" };
  const express = (eq, j) => {
    if (eq.some(e => e.n === undefined)) return '<p class="hint">Le tirage arrive…</p>';
    const r = (G().rel || {})[j] || 0;
    return `<div class="xpr">${eq.map((e, i) => {
      const x = plein(e), n = noter(e), nv = neufs && neufs.i === i;
      return `<article class="xp${nv ? " nv" : ""}" style="--t:${TYX[PKI.get(e.k).t[0]][1]}"><header><img src="${sprite(e.k)}" alt=""><div><b>${esc(x.n)}</b>${tyr(PKI.get(e.k).t.map(t => TYE[t]))}</div><strong style="--t:${n[2]}" aria-label="Note ${n[0]}">${n[0]}</strong></header><p>${icone(x.o)}<span>${esc(nO(x.o))}<small>${esc(nT(x.a))} · ${esc(REPS[x.r][0])}</small></span></p><ul>${x.m.map(m => { const M = Dex.moves.get(m); return `<li>${rond(ti(M.type))}<span>${catI(M)}${esc(nC(m))}</span><em>${M.category === "Status" ? "–" : M.basePower || "?"}</em></li>`; }).join("")}</ul><button data-c="chg" data-d="${i}"${r ? "" : " disabled"}>Changer</button></article>`;
    }).join("")}</div>`;
  };
  const labos = eq => `<div class="xpr">${eq.map(e => {
    if (!e.z) return "";
    const z = e.z, v = Object.values(z.mo.s);
    return `<article class="xp" style="--t:${TYX[ti(z.mo.t[0])][1]}"><header><img src="${sprite(e.k)}" alt=""><div><b>${esc(e.nom)}</b>${tyr(z.mo.t)}</div><strong style="--t:#ffcb05" aria-label="Total ${v.reduce((a, b) => a + b, 0)}">${v.reduce((a, b) => a + b, 0)}</strong></header><p>${icone(z.item)}<span>${esc(nO(z.item))}<small>${esc(nT(z.ability))}</small></span></p><ul>${z.moves.map(m => { const M = Dex.moves.get(m); return `<li>${rond(ti(M.type))}<span>${catI(M)}${esc(nC(m))}</span><em>${M.category === "Status" ? "–" : M.basePower || "?"}</em></li>`; }).join("")}</ul><p class="sx">${v.map((x, i) => `<span>${STN[i]} <b>${x}</b></span>`).join("")}</p></article>`;
  }).join("")}</div>`;
  let chr = { id: 0, f: 0 }, vuL = "";
  const compteur = () => {
    const g = G(), d = $("arene").querySelector(".chr");
    if (!g || !g.chr || g.phase !== "equipe") { chr.id = 0; return; }
    if (chr.id !== g.chr) { chr = { id: g.chr, f: Date.now() + 6e4, i: setInterval(() => compteur(), 500) }; }
    const s = Math.max(0, Math.ceil((chr.f - Date.now()) / 1000));
    if (d) d.textContent = s + " s";
    if (!s) { clearInterval(chr.i); if (hote(me())) act("f", ["temps", me()]); }
  };
  const rejet = (eq, j) => {
    const i = eq[E.i] ? E.i : 0, e = eq[i], g = garde[j + "-" + i] || [], n = e.n || 0;
    return `<button class="go jn" data-c="roule"${n && g.length < 8 ? "" : " disabled"}>${n ? g.length ? "Relancer le reste" : "Tout relancer" : "Plus de relance"}<span class="jet" aria-label="${n} relance${n > 1 ? "s" : ""}">${[0, 1, 2].map(z => `<i${z < n ? ' class="on"' : ""}></i>`).join("")}</span></button>`;
  };
  const monJ = () => { const g = G(), l = g.ordre.filter(humain); return online() ? me() : l.includes(E.j) ? E.j : l[0]; };
  const affiche = camp => { const g = G(), o = g.ordre, v = "<em>contre</em>"; return g.fmt === "multi" ? camp([o[0], o[2]]) + v + camp([o[1], o[3]]) : g.fmt === "raid" ? camp(o.slice(0, 3)) + v + (humain(o[3]) ? camp([o[3]]) : `<span class="bos"><img src="${art(g.eq[3][0].k)}" alt=""><b>${g.mode === "pfou" ? "Un boss surprise" : esc(PKI.get(g.eq[3][0].k).n)}</b></span>`) : g.fmt === "chasse" ? o.map(z => camp([z])).join("<em>chasse</em>") : o.map(z => camp([z])).join(v); };
  const formats = () => {
    const g = G(), ho = hote(me()), bt = l => l.map(([k, t]) => `<button data-c="fmt" data-d="${k}" aria-pressed="${k === g.fmt}">${t}</button>`).join(""), lk = (k, t) => `<button class="lk" data-c="${k}">${t}</button>`;
    const tx = FMTX[g.fmt] ? `<p class="hint fmx"><b>${FMT[g.fmt]}.</b> ${FMTX[g.fmt]}</p>` : "";
    if (!ho) return (tx || `<p class="hint">${FMT[g.fmt]}.</p>`) + `<p class="hint">${esc(name(0))} choisit le format.</p>`;
    const trois = `<div class="seg fm">${bt([["royal", "Battle Royal"], ["chasse", "La chasse"], ["raid", "Raid"], ["tous", "Dernier debout"]])}</div>`, deux = `<div class="seg fm">${bt([["solo", "1 contre 1"], ["double", "En double"], ["multi", "2 contre 2"]])}</div>`;
    return `<div class="fms">${g.h === 3 ? trois + deux : deux + trois}</div>` + tx + (g.fmt === "raid" ? g.h === 4 ? lk("paire", "Changer qui joue le boss") : g.mode === "pcom" ? lk("boss", "Un autre boss") : "" : foule() && g.h < 4 ? lk("nb", g.nb === 4 ? "Jouer à trois" : "Faire venir un quatrième dresseur (ordi)") : g.fmt === "multi" && g.h > 1 || g.ordre.length === 2 && g.h > 2 ? lk("paire", g.ordre.length === 2 ? "Changer qui affronte qui" : "Changer les duos") : "");
  };
  let fond = "", vuP = "";
  const atelier = () => {
    const g = G(), H = g.ordre.filter(humain), j = monJ(), moi = humain(j) && !!g.eq[j], ho = hote(me()), camp = l => l.map(z => `<span>${pion(z)}<b>${esc(name(z))}</b></span>`).join(""), eq = moi ? g.eq[j].slice(0, nbEq(g, g.ordre.indexOf(j))) : [];
    const o = g.ordre, aff = affiche(camp);
    const nbo = o.filter(z => !humain(z)).length, joue2 = o.includes(j), att = H.filter(z => !g.ok[z]);
    if (moi && !g.tir && !eq[E.i]) E.i = 0;
    const K = Object.keys(LIEUN), L = g.lieu || K[[...String(g.id)].reduce((a, z) => a + z.charCodeAt(0), 0) % K.length], av = fond && fond !== L && !calme.matches ? fond : "", e0 = moi && !g.tir && !g.lab ? eq[E.i] : null, x0 = e0 && plein(e0), n0 = $("arene").querySelector(".edi,.lcp"), haut = n0 ? n0.scrollTop : 0, mh = ($("arene").querySelector(".mps") || {}).scrollLeft || 0, neuf = E.i + "-" + (e0 ? e0.k : "") !== vuP;
    fond = L; vuP = E.i + "-" + (e0 ? e0.k : "");
    const page = `<div class="at prp${g.tir || g.lab ? " tr" : ""}${neuf ? " nv" : ""}"><div class="fd" aria-hidden="true">${av ? `<i style="background-image:url(decors/${av}.webp)"></i>` : ""}<i class="${av ? "vient" : ""}" style="background-image:url(decors/${L}.webp)"></i></div>
      <div class="ph"><div class="pt"><div class="round"><h2>${g.lab ? "Tes monstres" : g.tir ? "Le tirage" : "Prépare ton équipe"}</h2></div><div class="aff">${aff}</div></div>
      <div class="pf">${formats()}</div></div>
      ${!online() && H.length > 1 ? `<div class="seg pj">${H.map(z => `<button data-c="jou" data-d="${z}" aria-pressed="${z === j}">${esc(name(z))}</button>`).join("")}</div>` : ""}
      ${moi && g.lab ? `<div class="ptr"><p class="hint gch">Voilà ce que ça donne. Le nombre jaune, c'est le total des stats.</p>${labos(eq)}</div>` : moi && g.tir && g.exp ? `<div class="ptr"><p class="hint gch">Ton équipe est prête à jouer. Tu peux changer un Pokémon qui ne te va pas, <b>cinq fois en tout</b>.<span class="jet">${[0, 1, 2, 3, 4].map(z => `<i${z < ((g.rel || {})[j] || 0) ? ' class="on"' : ""}></i>`).join("")}</span></p>${express(eq, j)}</div>` : moi && g.tir ? `<div class="ptr"><p class="hint gch">Touche ce que tu veux garder, relance le reste. Trois relances par Pokémon.</p>${fiches(eq, j)}</div>` : moi ? `<div class="scp"><ul class="eqp">${eq.map((e, i) => { const x = plein(e); return `<li><button data-c="ed" data-d="${i}" aria-pressed="${E.i === i}" style="--t:${TYX[PKI.get(e.k).t[0]][1]}"><img class="spr" src="${sprite(e.k)}" alt=""><span><b>${esc(x.n)}</b>${tyr(PKI.get(e.k).t.map(t => TYE[t]))}</span>${icone(x.o)}</button></li>`; }).join("")}</ul>${heros(e0, x0)}${editeur(e0, x0)}</div>` : `<p class="hint">Tu regardes, le combat va commencer.</p>`}
      <div class="pm"><h3>La map${ho ? "" : ` <small>${esc(name(0))} choisit</small>`}</h3>${maps()}</div>
      <div class="bar"><p class="hint">${g.chr ? '<b class="chr"></b> avant le combat. ' : ""}${online() && att.length < H.length ? "En attente de " + esc(X.and(att.map(name))) + "." : g.note || ""}</p><div class="bas2"><details class="rgs"${E.r ? " open" : ""}><summary class="go alt">Réglages</summary><div class="rgp">${ho ? `<div class="sheet"><h3>Le combat</h3>${nbo ? `<p class="lb">Niveau de l'ordi</p><div class="seg">${["Tranquille", "Normal", "Costaud"].map((t, i) => `<button data-c="lvl" data-d="${i}" aria-pressed="${i === g.lvl}">${t}</button>`).join("")}</div>` : ""}${g.lab ? "" : `<p class="lb">Préparation</p><div class="seg">${Object.entries(PREP).map(([z, t]) => `<button data-c="prep" data-d="${z}" aria-pressed="${z === (g.tir ? g.exp ? "exp" : "tir" : "main")}">${t}</button>`).join("")}</div>`}<label class="tog sm"><input type="checkbox" data-op="tera"${g.tera ? " checked" : ""}><span>Téracristallisation<small>Une fois par combat, un Pokémon change de type.</small></span></label><label class="tog sm"><input type="checkbox" data-op="deg"${g.deg ? " checked" : ""}><span>Dégâts estimés<small>En restant sur une attaque, on voit à peu près ce qu'elle enlève.</small></span></label><label class="tog sm"><input type="checkbox" data-op="niv"${g.niv ? " checked" : ""}><span>Niveaux équilibrés<small>Comme sur Showdown : les Pokémon faibles sont à un niveau plus haut. Sinon, tout le monde est niveau 100.</small></span></label></div>` : ""}
      ${moi && !g.de ? `<div class="sheet"><h3>Mon équipe</h3><div class="duo2"><button class="mini" data-c="tir">${g.tir ? "Six autres" : "Au hasard"}</button>${g.tir ? "" : `<button class="mini" data-c="garde">Garder celle-ci</button>`}</div>${S.peq ? `<button class="lk" data-c="repr">Reprendre mon équipe gardée</button>` : ""}<details class="info"><summary>Coller une équipe Showdown</summary><textarea class="field" rows="5" data-sd placeholder="Garchomp @ Rocky Helmet…" aria-label="Équipe au format Showdown"></textarea><div class="duo2"><button class="mini" data-c="colle">Prendre cette équipe</button><button class="mini" data-c="copie">Copier la mienne</button></div><p class="ko" role="status"></p></details></div>` : ""}<div class="sheet son"><h3>Le son</h3>${reglo()}</div></div></details>${moi && g.tir && !g.exp ? rejet(eq, j) : ""}${online() && moi && g.ok[j] && att.length && !g.chr ? '<button class="go alt" data-c="press">Presser les autres</button>' : ""}${joue2 && moi || !online() ? `<button class="go${g.ok[j] ? " alt" : ""}" data-c="pret">${online() ? g.ok[j] ? "Prêt ! Toucher pour annuler" : "Je suis prêt" : "Au combat !"}</button>` : ""}</div></div></div>`;
    if (neuf || !$("arene").querySelector(".prp")) $("arene").innerHTML = page; else X.change($("arene"), page);
    neufs = null;
    compteur();
    const n1 = $("arene").querySelector(".edi"), m1 = $("arene").querySelector(".mps");
    if (n1 && !neuf) n1.scrollTop = haut;
    if (m1.scrollLeft !== mh) m1.scrollLeft = mh;
    if (!mh && g.lieu && vuL !== g.lieu) { const z = m1.querySelector("[aria-pressed=true]"); m1.scrollLeft = z.offsetLeft - m1.clientWidth / 2; }
    vuL = g.lieu;
    $("arene").querySelector(".rgs").ontoggle = e => { E.r = e.target.open; };
  };

  const volet = cb => { const on = cb.classList.toggle("ouv"), j = cb.querySelector(".jrl"); cb.querySelector(".mn").setAttribute("aria-expanded", on); j.scrollTop = j.scrollHeight; };
  const change = (i, d) => act("f", ["mon", [monJ(), i, d]]);
  $("arene").addEventListener("click", e => {
    const b = e.target.closest("[data-c]"), g = G();
    if (!b || !g) { const cb = $("arene").querySelector(".cb.ouv"); if (cb && !e.target.closest(".opt")) return volet(cb); if (CB && dessus && !e.target.closest(".fic")) { dessus = ""; return panneau(); } if (CB && CB.joue && e.target.closest(".ar,.ctl") && CB.reveil) CB.reveil(); return; }
    const k = b.dataset.c, d = b.dataset.d;
    dernier = b;
    bruit({ sac: "retour", recu: "retour", opt: "retour", fi: "retour", roule: "crante" }[k] || "clic");
    if (g.phase === "nuz") return MO.clicNuz(b);
    if (g.phase === "rog" || d === "jnl") return AV.clic(b);
    if (g.phase === "equipe") {
      if (["cou", "reg", "roue", "ser"].includes(k)) return act("f", [k, d]);
      const j = monJ(), x = E.i >= 0 && g.eq[j] && g.eq[j][E.i] && plein(g.eq[j][E.i]), ko = b.closest(".sheet") && b.closest(".sheet").querySelector(".ko");
      if (["fmt", "paire", "nb", "boss"].includes(k)) return act("f", [k, d]);
      if (k === "lieu") { bruit("clic"); return act("f", ["opt", { lieu: d }]); }
      if (k === "lvl") return act("f", ["opt", { lvl: +d }]);
      if (k === "prep") return act("f", ["opt", { prep: d }]);
      if (k === "press") return act("f", ["press", j]);
      if (k === "chg") { neufs = { i: +d }; return act("f", ["chg", [j, +d]]); }
      if (k === "jou") { neufs = null; E = { j: +d, i: -1, c: -1 }; return atelier(); }
      if (k === "ong") { E = { ...E, i: +d }; return atelier(); }
      if (k === "gar" || k === "roule") {
        const z = E.i >= 0 && g.eq[j][E.i] ? E.i : 0, q = garde[j + "-" + z] = garde[j + "-" + z] || [], v = /^\d$/.test(d) ? +d : d;
        if (k === "gar") { if (q.includes(v)) q.splice(q.indexOf(v), 1); else q.push(v); return atelier(); }
        neufs = { i: z, g: q.slice() };
        return act("f", ["roule", [j, z, q.slice()]]);
      }
      if (k === "ed") { E = { ...E, i: +d, c: -1, q: "" }; bruit("clic"); return atelier(); }
      if (k === "slot") { E.c = E.c === +d ? -1 : +d; E.q = ""; return atelier(); }
      if (k === "set") { E.c = -1; return change(E.i, { s: +d }); }
      if (k === "mets") { const m = x.m.slice(); m[E.c] = d; E.c = -1; return change(E.i, { m }); }
      if (k === "tir") { E.i = -1; garde = {}; return act("f", ["tir", [j]]); }
      if (k === "garde") { S.peq = g.eq[j]; save(); b.textContent = "Gardée !"; return; }
      if (k === "repr") { E.i = -1; return act("f", ["colle", [j, S.peq]]); }
      if (k === "colle") { const l = importe($("arene").querySelector("[data-sd]").value); if (!l.length) { ko.textContent = "Je ne reconnais aucun Pokémon là-dedans. Colle l'export de Showdown tel quel."; return; } E.i = -1; return act("f", ["colle", [j, l]]); }
      if (k === "copie") { const t = $("arene").querySelector("[data-sd]"); t.value = exporte(g.eq[j]); t.select(); if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(() => { ko.textContent = "Copiée !"; }).catch(() => {}); return; }
      if (k === "pret") { E.i = -1; return act("f", ["pret", j]); }
      return;
    }
    const i = choix ? choix.i : tour();
    if (k === "opt") return volet(b.closest(".cb"));
    if (k === "site") return X.accueil();
    if (k === "vit") { S.pvx = VIT[(VIT.indexOf(S.pvx) + 1) % VIT.length]; save(); outils(); if (CB.joue) { CB.vite = S.pvx > 8; if (CB.vite && CB.reveil) CB.reveil(); } return; }
    if (["muet", "det"].includes(k)) { const z = { muet: "pmu", det: "pdet" }[k]; S[z] = !S[z]; save(); outils(); if (k === "det" && !CB.joue) panneau(); return musique(); }
    if (k === "passe") { CB.vite = true; if (CB.reveil) CB.reveil(); return; }
    if (k === "fi") { const z = b.dataset.pl || ""; dessus = dessus === z ? "" : z; return panneau(); }
    if (k === "ff") { const z = online() ? cote() : tour(); if (z !== undefined && z >= 0 && confirm(aPlusieurs() ? "Abandonner ? La partie s'arrête pour tout le monde." : RG(1) ? "Abandonner ? Ta partie s'arrête ici." : G().fmt === "multi" ? "Abandonner ? Ton duo perd le combat." : "Abandonner le combat ?")) act("f", ["ff", null, z]); return; }
    if (k === "auto") return act("f", ["auto", null, +d]);
    if (k === "annule") { CB.envoi = null; return act("f", ["annule", null, cote()]); }
    if (["rev", "ret", "fini", "suite"].includes(k)) return act("f", [k, null]);
    if (CB.joue || i === undefined) return;
    if (k === "main") { CB.main = +d; choix = null; return panneau(); }
    if (!choix) return panneau();
    if (k !== "ord" && k !== "ordc") rang = null;
    if (k === "prem" || k === "sw") dessus = "";
    if (k === "prem") { choix.t.push(+d); const s = CB.b.sides[i]; if (choix.t.length < Math.min(s.active.length, s.pokemon.length)) return panneau(); return envoie(i, "team " + choix.t.concat(s.pokemon.map((_, z) => z).filter(z => !choix.t.includes(z))).map(z => z + 1).join("")); }
    if (k === "sac") { sac = !sac; return panneau(); }
    if (k === "balls") { sac = "bal"; return panneau(); }
    if (k === "bal" || k === "fui") { sac = false; choix = null; return act("f", [k, d || null, i]); }
    if (k === "gim") { choix.g = choix.g === d ? "" : d; return panneau(); }
    if (k === "recu") { if (choix.m !== null) choix.m = null; else { while (choix.l.length && choix.l[choix.l.length - 1] === "pass") choix.l.pop(); choix.l.pop(); } return panneau(); }
    if (k === "sw") { sac = false; choix.l.push("switch " + (+d + 1)); return avanceChoix(i); }
    const p = CB.b.sides[i].active[choix.l.length], a = CB.b.sides[i].activeRequest.active[choix.l.length], fini = (m, c) => { choix.l.push("move " + (m + 1) + (c ? " " + (c > 0 ? "+" + c : c) : "") + (choix.g ? " " + choix.g : "")); avanceChoix(i); };
    if (k === "cp") { const c = cibles(CB.b, p, a.moves[+d].target); if (c.length > 1) { choix.m = +d; choix.gaf = null; return panneau(); } return fini(+d, c[0]); }
    if (k === "ord") { rang = rang ? null : { a: "" }; return panneau(); }
    if (k === "ordc" && rang) { const l = a.moves.map(m => m.id), x = l[+d]; if (!rang.a) rang.a = x; else { if (rang.a !== x) echange(p.set.species, l, rang.a, x); rang.a = ""; } return panneau(); }
    if (k === "cib") { if (!ennemis(i).includes(p.getAtLoc(+d).side.n) && !bienveille(a.moves[choix.m]) && choix.gaf !== +d) { choix.gaf = +d; return panneau(); } return fini(choix.m, +d); }
  });
  $("arene").addEventListener("change", e => {
    const c = e.target.closest("[data-ch]"), o = e.target.closest("[data-op]"), v = e.target.dataset;
    if (AV.saisie(e)) return;
    if (v.vol) return save();
    if (v.juk !== undefined) { S.pjuk = e.target.value; save(); return musique(); }
    if (o) return act("f", ["opt", { [o.dataset.op]: o.checked }]);
    if (!c) return;
    const k = c.dataset.ch;
    change(E.i, { [k]: k === "c" ? c.checked : k === "r" || k === "t" ? +c.value : c.value });
  });
  $("arene").addEventListener("input", e => { if (e.target.dataset.rgq !== undefined) return AV.saisie(e); const v = e.target.dataset.vol; if (v) { S[v] = +e.target.value; e.target.style.setProperty("--v", S[v] + "%"); e.target.nextElementSibling.textContent = S[v]; if (v === "vm") { if (S.vm && !S.pmu && FX.etat().joue) FX.niveau(); else musique(); } else if (v === "vb") bruit("clic"); return; } if (e.target.dataset.q === undefined) return; E.q = e.target.value; const x = G().eq[monJ()][E.i]; $("arene").querySelector(".lcp").innerHTML = listeCp(x, plein(x)); });
  $("arene").addEventListener("submit", e => {
    e.preventDefault();
    if (e.target.dataset.rgn !== undefined) return AV.nomme(e.target);
    if (e.target.dataset.nz !== undefined) return act("f", ["nz", ["nom", e.target.querySelector("input").value]]);
    const i = e.target.querySelector("input"), d = quiEst(i.value), ex = PK.find(p => X.mou(p.n) === X.mou(i.value));
    if (!d && !ex) { e.target.nextElementSibling.textContent = "« " + i.value.trim() + " » : je ne connais pas ce Pokémon."; return i.select(); }
    act("f", ["pk", [monJ(), E.i, ex ? ex.id : d]]);
  });
  const souris = matchMedia("(hover:hover) and (min-width:700px)");
  const CHOIX = ".pan .atk:not(:disabled),.pan .sw:not(:disabled),.pan .act>.bt:not(:disabled)";
  ["pointerover", "pointerdown", "focusin"].forEach(t => $("arene").addEventListener(t, e => { if (t === "pointerover" && e.pointerType !== "mouse") return; const x = CB && e.target.closest(CHOIX); if (x && !x.classList.contains("vise")) vise(x); }));
  $("arene").addEventListener("pointerover", e => { if (e.pointerType !== "mouse" || !CB) return; const x = e.target.closest(".pan .atk"); if (x ? !x.contains(e.relatedTarget) : $("arene").querySelector(".atk.ouv")) deplie(x, 650); });
  $("arene").addEventListener("pointerout", e => { const x = e.pointerType === "mouse" && e.target.closest(".pan .atk"); if (x && !x.contains(e.relatedTarget)) replie(); });
  $("arene").addEventListener("pointerdown", e => { tenu = null; const x = CB && e.pointerType !== "mouse" && e.target.closest(".pan .atk"); if (x) deplie(x, 380, () => { tenu = x; if (navigator.vibrate) navigator.vibrate(12); }); else if (CB && e.pointerType !== "mouse") replie(); });
  ["pointerup", "pointercancel"].forEach(t => $("arene").addEventListener(t, e => { if (e.pointerType !== "mouse" && !tenu) clearTimeout(pli); }));
  $("arene").addEventListener("contextmenu", e => { if (CB && e.target.closest(".pan .atk")) e.preventDefault(); const f = CB && e.target.closest(".swb"); if (f) { e.preventDefault(); f.querySelector(".fbt").click(); } });
  $("arene").addEventListener("click", e => { const x = tenu; tenu = null; if (x && e.target.closest(".atk") === x) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  addEventListener("resize", () => { const x = CB && $("arene").querySelector(".vise"); if (x) vise(x); });
  document.addEventListener("keydown", e => {
    if (X.vue() === "arene" && CB && !CB.joue && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && !e.ctrlKey && !e.metaKey) {
      const f = $("arene").querySelector(".fic.gde"), q = f ? { ArrowLeft: '[data-f="-1"]', ArrowRight: '[data-f="1"]', Escape: ".bt[data-c=fi]", f: ".bt[data-c=fi]" }[e.key.length > 1 ? e.key : e.key.toLowerCase()] : 0, b = f ? q && f.querySelector(q) : e.key.toLowerCase() === "f" && ($("arene").querySelector(".swb:hover .fbt") || $("arene").querySelector(".swb:has(.vise) .fbt"));
      if (b) { e.preventDefault(); return b.click(); }
      if (f) return;
    }
    if (X.vue() === "arene" && CB && !CB.joue && /^Arrow/.test(e.key) && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) {
      const l = [...$("arene").querySelectorAll(CHOIX)], i = l.findIndex(x => x.classList.contains("vise")), g = l[i] && l[i].classList.contains("sw") ? 2 : 1, z = l[i < 0 ? 0 : Math.max(0, Math.min(l.length - 1, i + { ArrowDown: g, ArrowUp: -g, ArrowRight: 1, ArrowLeft: -1 }[e.key]))];
      if (z) { e.preventDefault(); if (z !== l[i]) bruit("clic"); z.focus({ preventScroll: true }); vise(z); deplie(z, 900); }
      return;
    }
    if (X.vue() === "arene" && CB && e.key === "Escape") { const cb = $("arene").querySelector(".cb.ouv"); if (cb) return volet(cb); if (sac) { sac = false; return panneau(); } }
    if (X.vue() !== "arene" || !CB || CB.joue || !/^[1-4]$/.test(e.key) || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    const b = $("arene").querySelectorAll('.pan .atk')[e.key - 1];
    if (b && !b.disabled) b.click();
  });

  const MO = MODES({ catI, X, Dex, toID, P, TI, SACO, CI, NPS, REG, tire, apprend, plein, moteurMon, pkDe, vraie, de1, nC, nT, nO, dO: o => ((O.get(o) || {}).d || "").replace(/^Objet à tenir\. /, ""), ti, TYX, TYE, rond, gros, art, icone, hote, humain, demarre, cb: () => CB, gagnants, reglo, bruit, tyr, formats: () => formats(), maps: () => maps(), affiche: c => affiche(c) });
  const AV = AVENTURE({ rangs, echange, remplace, pct, catI, X, Dex, toID, P, SACO, NPS, C, T, O, apprend, plein, de1, nC, nT, nO, dO: o => ((O.get(o) || {}).d || "").replace(/^Objet à tenir\. /, ""), ti, TYX, TYE, rond, gros, art, icone, noteB, hote, demarre: () => demarre(), avance: () => avance(), ordi, attend, cb: () => CB, gagnants, bruit, tyr, MO, SC, ZIK });
  const cbtPeint = () => api.peint();
  const rideau = () => {
    const a = $("arene"), v = document.createElement("div"), p = document.createElement("div"), q = document.createElement("div"), z = a.getBoundingClientRect();
    v.className = "rid"; v.inert = true; q.id = a.id; q.className = a.className; q.style.cssText = `position:absolute;left:${z.left}px;top:${z.top}px;width:${z.width}px;max-width:none;margin:0`;
    p.style.background = getComputedStyle(document.body).backgroundColor; q.append(...a.childNodes); p.append(q); v.append(p);
    return () => {
      const H = innerHeight * .34, W = innerWidth, P = (g, d) => t => { const X = -W * .2 + t * (W * 1.5 + H); return `polygon(${X + g}px 0,${X + d}px 0,${X + d - H}px 100%,${X + g - H}px 100%)`; };
      document.body.append(v);
      const l = [[p, 0, W * 4]].concat([["#d3202c", -.3, -.12], ["#0d0d11", -.14, .05], ["#ffcb05", .07, .095], ["#ffffff", -.33, -.315]].map(([k, g, d]) => { const i = document.createElement("i"); i.style.background = k; v.append(i); return [i, g * W, d * W]; }));
      Promise.all(l.map(([d, g, e]) => { const f = P(g, e); return d.animate([{ clipPath: f(0) }, { clipPath: f(1) }], { duration: 640, easing: "cubic-bezier(.65,0,.3,1)", fill: "both" }).finished; })).catch(() => {}).then(() => v.remove());
    };
  };
  const glisse = f => {
    const Z = ".eqp>li,.lig,.at .sheet,.fip .tet,.nzl>*", l = () => [...$("arene").querySelectorAll(Z)], a = l().map(x => x.getBoundingClientRect().top), o = $("arene").querySelector(".edi") && E.i;
    f();
    if (!a.length || !$("arene").animate) return;
    l().forEach((x, i) => { const d = a[i] - x.getBoundingClientRect().top; if (a[i] !== undefined && Math.abs(d) > 2 && Math.abs(d) < 1500) x.animate([{ translate: `0 ${d}px` }, { translate: "0 0" }], { duration: 280, easing: VIVE }); });
    const e = $("arene").querySelector(".edi");
    if (e && o !== E.i) { e.animate([{ clipPath: "polygon(0 0,100% 0,100% 0,0 0)" }, { clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)" }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" }); e.querySelectorAll(".cp").forEach((x, i) => x.animate([{ translate: "-40px 0", opacity: 0 }, { translate: "0 0", opacity: 1 }], { duration: 260, delay: 40 + i * 35, easing: VIVE, fill: "backwards" })); }
  };
  const api = {
    agit,
    compte: () => AV.compte(),
    recupere: c => AV.recupere(c),
    calme: musique,
    fort: () => S.vm && FX.etat().joue ? FX.niveau() : musique(),
    peint() {
      const g = G(), a = $("arene"), k = g.phase + (g.phase === "combat" ? g.cid : ""), r = ecran && ecran !== k && !(RG(1) && g.rog.v % 10 !== 1) && !calme.matches && !document.hidden && a.offsetParent ? rideau() : null;
      ecran = k;
      if (!(g.phase === "combat" && CB && CB.b.ended)) X.victoire(null);
      if (r || a.querySelector(".cb") || calme.matches) api.peins(); else glisse(() => api.peins());
      if (r) r();
    },
    peins() {
      const g = G();
      AV.recolte();
      if (g.phase === "rog") { etatG = ""; if (CB) CB.mort = true; CB = null; musique(); return AV.ecran(); }
      if (g.phase === "nuz") { etatG = ""; if (CB) CB.mort = true; CB = null; musique(); return MO.ecranNuz(); }
      if (manque()) { $("arene").innerHTML = '<p class="attente"><i></i>On remonte le temps…</p>'; remonte().then(() => PSIM.auHasard && G() && X.vue() === "arene" && cbtPeint()); return; }
      if (g.phase === "equipe") {
        etatG = "";
        if (CB) CB.mort = true;
        CB = null; musique();
        if (partie !== g.id + "-" + g.cid) { partie = g.id + "-" + g.cid; garde = {}; E = { j: -1, i: -1, c: -1 }; }
        if (g.lab && hote(me()) && g.eq.some(l => l.some(e => !e.z))) {
          const sort = () => PK[rand(PK.length)].id;
          g.eq = g.eq.map(l => l.slice(0, g.lab).map(e => e.z ? e : MO.labo(e.lab ? e : { lab: [e.k, sort(), e.k, sort(), sort()] })));
          if (online()) return commit("arene");
        }
        if (g.tir && hote(me()) && g.eq.some(l => l.some(e => e.n === undefined))) { g.eq.forEach((l, j) => { if (l.some(e => e.n === undefined)) roule(j); }); if (online()) return commit("arene"); }
        return g.mode === "pfou" ? MO.ecranFou() : atelier();
      }
      suit();
      if (etatG !== g.cid) { etatG = g.cid; dessus = ""; dresse(); musique(); if (grand() && !G().rog.adv.bos && !CB.fait) CB.q.unshift(["", "mkboss"]); }
      else if (!CB.joue) outils();
      if (CB.q.length) joue(); else if (!CB.joue) panneau();
      if (RG(1)) AV.journal();
    },
    bilan() {
      const g = G(), k = g.kos || {};
      if (g.mode === "pnuz") return MO.bilanNuz();
      if (RG(1)) return AV.bilan();
      return g.ordre.map((j, i) => `<div class="team"><div class="th">${pion(j)}<div><b>${esc(name(j))}</b></div></div><ul>${g.eq[j].slice(0, nbEq(g, i)).map((e, z) => `<li><img class="spr" src="${sprite(e.k)}" alt=""><span>${esc(e.nom || PKI.get(e.k).n)}<small>${plein(e).m.map(nC).join(", ")}</small></span><b>${k[i + "-" + z] ? k[i + "-" + z] + " K.O." : ""}</b></li>`).join("")}</ul></div>`).join("");
    },
    test: { AV, cb: () => CB, apprend, tour, combos, ordi, importe, exporte, plein, stats, C, T, O, P, tire, valeur, noter, roule, moteur: moteurMon, FX, MO, SC, coupe, peint: () => { CB.c.forEach((c, s) => c.act.forEach((_, k) => pose(s, k))); bandeau(); meteo(); sols(); } }
  };
  return api;
};
