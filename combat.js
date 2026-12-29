window.COMBAT = X => {
  const { $, esc, rand, shuffle, S, save, PK, PKI, TY, TYB, STN, ton, badge, cri, sprite, name, pion, commit, act, win, online, me, total, six, camps, quiEst, silence } = X;
  const { Dex, Battle, State, toID } = PSIM;
  const SD = "https://play.pokemonshowdown.com/", G = () => X.G;
  const TYE = ["Normal", "Fighting", "Flying", "Poison", "Ground", "Rock", "Bug", "Ghost", "Steel", "Fire", "Water", "Grass", "Electric", "Psychic", "Ice", "Dragon", "Dark", "Fairy", "Stellar"];
  const TYX = TY.concat([["Stellaire", "#3f9f9a"]]), ti = t => Math.max(0, TYE.indexOf(t)), clair = i => i < 18 && !TYB.includes(i);
  const bad = i => i < 18 ? badge(i) : `<span class="ty" style="--t:${TYX[18][1]}">Stellaire</span>`;
  const FMT = { solo: "1 contre 1", double: "1 contre 1, en double", multi: "2 contre 2", tous: "Chacun pour soi" };
  const REG = ["Team Preview", "Cancel Mod", "HP Percentage Mod", "Sleep Clause Mod", "Endless Battle Clause", "Max Team Size = 24", "Max Move Count = 24", "Max Level = 9999", "Default Level = 100", "+Past"];
  Dex.formats.extend([["solo", "singles"], ["double", "doubles"], ["multi", "multi"], ["tous", "freeforall"]].flatMap(([k, g]) => ["", " st"].map(z => ({ name: "[Gen 9] Mimik " + k + z, mod: "gen9", gameType: g, ruleset: z ? REG.concat("Terastal Clause") : REG, section: "Mimik" }))));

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
  const nC = id => (C.get(toID(id)) || {}).n || String(id), nT = id => (T.get(toID(id)) || {}).n || String(id), nO = id => (O.get(toID(id)) || {}).n || String(id);
  const de = x => /^[aeiouyhéèêëîïôûàâ]/i.test(x) ? "d'" + x : "de " + x;
  const image = id => { const s = Dex.species.get(id); return toID(s.baseSpecies) + (s.forme ? "-" + toID(s.forme) : ""); };
  const src = (m, dos) => SD + "sprites/ani" + (dos ? "-back" : "") + (m.shiny ? "-shiny" : "") + "/" + image(m.sp) + ".gif";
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
    const p = P.get(e.k), dbl = G().fmt !== "solo", sol = p.sets.map((_, i) => i).filter(i => !p.sets[i].d), d = p.sets.findIndex(x => x.d), si = p.sets[e.s] ? e.s : dbl && d >= 0 ? d : sol[(e.v || 0) % sol.length], s = p.sets[si], m = e.m || s.m;
    return { k: e.k, p, si, a: e.a || s.a, o: p.req.length ? (p.req.includes(e.o) ? e.o : s.o) : e.o === undefined ? s.o : e.o, m, t: e.t === undefined ? s.t : e.t, r: e.r === undefined ? repDef(e.k, m) : e.r, c: !!e.c, lv: G().niv ? p.lv : 100, n: PKI.get(e.k).n };
  };
  const nature = x => REPS[x.r][physique(x.m) && REPS[x.r][3] ? 3 : 2];
  const stats = x => {
    const N = Dex.natures.get(nature(x));
    return PKI.get(x.k).s.map((b, i) => { const v = Math.floor((2 * b + 31 + Math.floor(REPS[x.r][1][i] / 4)) * x.lv / 100); return i ? Math.floor((v + 5) * (N.plus === EV[i] ? 1.1 : N.minus === EV[i] ? .9 : 1)) : b === 1 ? 1 : v + x.lv + 10; });
  };
  const moteurMon = (e, i) => { const x = plein(e); return { name: String(i), species: x.p.ps, item: x.o, ability: x.a, moves: x.m, nature: nature(x), evs: Object.fromEntries(EV.map((k, z) => [k, REPS[x.r][1][z]])), ivs: Object.fromEntries(EV.map(k => [k, 31])), level: x.lv, shiny: x.c, teraType: TYE[x.t], gender: "" }; };

  const humain = j => j >= 0 && j < G().h;
  const auto = i => !humain(G().ordre[i]) || (G().auto || []).includes(i);
  const cote = () => online() ? G().ordre.indexOf(me()) : G().ordre.filter(humain).length === 1 ? G().ordre.findIndex(humain) : -1;
  const bas = () => Math.max(0, cote());
  const hote = who => !online() || who === me();
  const attend = i => { const s = CB.b.sides[i], r = s && s.activeRequest; return !CB.b.ended && !!r && !r.wait; };
  const pres = () => { const b = bas(), g = G().ordre.map((_, i) => i); return G().fmt === "multi" ? g.filter(i => i % 2 === b % 2) : [b]; };
  const ennemis = i => G().ordre.map((_, k) => k).filter(k => G().fmt === "multi" ? k % 2 !== i % 2 : k !== i);

  let CB = null, E = { j: -1, i: -1, c: -1 }, choix = null, dessus = "", zik = null, etatG = "";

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
  const demarre = () => {
    if (G().fmt === "double") G().ordre.forEach(j => { if (G().eq[j].length < 2) G().eq[j].push({ k: 129 }); });
    Object.assign(G(), { phase: "combat", cid: rand(1e9), graine: [0, 0, 0, 0].map(() => 1 + rand(65534)), coups: [], att: {}, auto: [] });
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
    if (g.phase === "equipe") {
      if (k === "fmt" && hote(who) && FMT[d]) { X.camps(g, d); return commit("arene"); }
      if (k === "opt" && hote(who) && d && typeof d === "object") { ["niv", "tera"].forEach(z => { if (typeof d[z] === "boolean") g[z] = d[z]; }); if ([0, 1, 2].includes(d.lvl)) g.lvl = d.lvl; return commit("arene"); }
      if (k === "paire" && hote(who)) {
        const o = g.ordre;
        if (o.length === 4) g.ordre = [o[0], o[2], o[3], o[1]];
        else { const l = []; for (let a = 0; a < g.h; a++) for (let b = a + 1; b < g.h; b++) l.push([a, b]); g.ordre = l[(l.findIndex(z => z.join() === o.join()) + 1) % l.length]; }
        g.ok = {};
        return commit("arene");
      }
      if (!g.eq[j] || !humain(j)) return;
      if (k === "mon" && g.eq[j][d[1]] && d[2] && typeof d[2] === "object") { const e = g.eq[j][d[1]], p = propre(e.k, d[2]); g.eq[j][d[1]] = "s" in p ? { k: e.k, s: p.s, c: e.c } : { ...e, ...p }; delete g.ok[j]; return commit("arene"); }
      if (!g.de && k === "pk" && g.eq[j][d[1]] && P.has(d[2])) { g.eq[j][d[1]] = { k: d[2] }; delete g.ok[j]; return commit("arene"); }
      if (!g.de && k === "tir") { g.eq[j] = six(); delete g.ok[j]; return commit("arene"); }
      if (!g.de && k === "colle" && Array.isArray(d[1])) { const l = d[1].filter(e => e && P.has(e.k)).slice(0, 6).map(e => ({ k: e.k, ...propre(e.k, e) })); if (l.length) g.eq[j] = l; delete g.ok[j]; return commit("arene"); }
      if (k === "pret") {
        if (!online()) return demarre();
        g.ok[j] = !g.ok[j];
        return g.ordre.filter(humain).every(z => g.ok[z]) ? demarre() : commit("arene");
      }
      return;
    }
    if (g.phase !== "combat") return;
    if (k === "rev" || k === "ret" || k === "fini") {
      if (!CB || !CB.b.ended || !hote(who)) return;
      if (k === "rev") return demarre();
      if (k === "ret") { Object.assign(g, { phase: "equipe", ok: {}, coups: [], att: {} }); return commit("arene"); }
      const w = gagnants(), h = w.map(i => g.ordre[i]).filter(humain);
      g.kos = CB.kos;
      return win(Object.fromEntries(h.map(z => [z, g.ordre.length > 2 && g.fmt === "multi" ? 2 : 3])), w.length ? X.and(w.map(i => name(g.ordre[i]))) + (w.length > 1 ? " gagnent" : " gagne") : "Égalité", "Combat " + FMT[g.fmt].toLowerCase() + (g.coups.some(c => c.ff !== undefined) ? ", avec abandon." : ", plié en " + CB.b.turn + " tours."), w.length === 1 ? g.ordre[w[0]] : -1);
    }
    suit();
    const i = Number.isInteger(x) ? x : -1;
    if (k === "auto" && hote(who) && g.ordre[i] !== undefined) { g.auto = (g.auto || []).concat(i); return avance(); }
    if (!CB.b.sides[i] || online() && g.ordre[i] !== who || auto(i)) return;
    if (k === "ff" && !CB.b.ended) { g.coups.push({ ff: i }); g.att = {}; return avance(); }
    if (k === "annule" && g.att[i]) { delete g.att[i]; return commit("arene"); }
    if (k !== "choix" || typeof d !== "string" || g.att[i] || !attend(i) || !d.startsWith(CB.fait + ":")) return;
    const s = CB.b.sides[i], t = d.slice(d.indexOf(":") + 1), ok = s.choose(t);
    s.clearChoice();
    if (!ok) return;
    g.att[i] = t;
    avance();
  };

  const neuf = i => ({ act: [], cond: {}, eq: CB.b.sides[i].pokemon.map((p, z) => ({ i: z, s: i, k: G().eq[G().ordre[i]][z].k, sp: p.species.id, lv: p.level, g: p.gender, hp: 100, pv: p.maxhp + "/" + p.maxhp, st: "", ko: false, bo: {}, vol: [], item: null, tal: null, cp: {}, tera: "", ty: null, shiny: p.set.shiny })) });
  const cree = () => {
    const g = G(), o = { formatid: "gen9mimik" + g.fmt + (g.tera ? "" : "st"), seed: g.graine };
    g.ordre.forEach((j, i) => o["p" + (i + 1)] = { name: String(i), team: g.eq[j].map(moteurMon) });
    if (CB) CB.mort = true;
    CB = { cid: g.cid, b: new Battle(o), fait: 0, lu: 0, q: [], meteo: "", champs: {}, tour: 0, kos: {}, journal: [], vite: g.coups.length > 0, dern: null };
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
      else {
        b.sides.forEach((s, i) => { if (c[i] && !s.choose(c[i])) { s.clearChoice(); s.autoChoose(); } });
        b.sides.forEach((s, i) => { if (attend(i) && !s.isChoiceDone()) s.autoChoose(); });
        if (b.allChoicesDone()) b.commitChoices();
      }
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
  const gagnants = () => { const w = CB.b.log.filter(l => l.startsWith("|win|"))[0]; return w ? w.slice(5).split(" & ").map(Number) : []; };

  const cibles = (b, p, t) => {
    if (b.gameType === "singles" || !b.actions.targetTypeChoices(t)) return [];
    return [1, 2, 3, -1, -2].filter(l => { try { const q = b.validTargetLoc(l, p, t) && p.getAtLoc(l); return q && !q.fainted; } catch (e) { return false; } });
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
      const c = cibles(b, s.active[k], m.target), dg = Dex.moves.get(m.id).category !== "Status";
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
      const m = Dex.moves.get(z.id);
      if (m.category === "Status" || !Dex.getImmunity(m.type, ty)) return 0;
      const ph = m.category === "Physical";
      return .84 * (m.basePower || 60) * p.storedStats[ph ? "atk" : "spa"] / q.storedStats[ph ? "def" : "spd"] * (p.hasType(m.type) ? 1.5 : 1) * 2 ** Dex.getEffectiveness(m.type, ty) / q.maxhp * p.level / 100;
    })));
  };
  const note = (b, i) => {
    let v = 0;
    b.sides.forEach((s, k) => {
      const ami = b.gameType === "multi" ? k % 2 === i % 2 : k === i;
      let x = 0, viv = 0;
      s.pokemon.forEach(p => { if (p.fainted) return; viv++; x += .35 + .65 * p.hp / p.maxhp - ({ slp: .22, frz: .3, par: .12, brn: .1, tox: .14, psn: .07 }[p.status] || 0); });
      s.active.forEach(p => {
        if (!p || p.fainted) return;
        x += Object.values(p.boosts).reduce((a, z) => a + z, 0) * .055 * (p.hp / p.maxhp) + (p.volatiles.substitute ? .12 : 0) - (p.volatiles.leechseed ? .1 : 0) - (p.volatiles.confusion ? .06 : 0);
        if (ami) x += .16 * ennemis(i).reduce((a, z) => { const q = b.sides[z] && b.sides[z].active[0]; return a + menace(p, q) - menace(q, p); }, 0);
      });
      const c = s.sideConditions;
      x -= ((c.stealthrock ? .05 : 0) + (c.spikes ? .03 * c.spikes.layers : 0) + (c.toxicspikes ? .03 : 0) + (c.stickyweb ? .03 : 0)) * Math.max(0, viv - 1);
      x += (c.reflect ? .1 : 0) + (c.lightscreen ? .1 : 0) + (c.auroraveil ? .18 : 0) + (c.tailwind ? .12 : 0);
      v += ami ? x : -x;
    });
    return v;
  };
  const ordi = i => {
    const b = CB.b, r = b.sides[i].activeRequest, lvl = G().lvl;
    if (r.teamPreview) {
      const l = b.sides[i].pokemon.map((p, z) => z), f = ennemis(i).flatMap(z => b.sides[z].pokemon), v = l.map(z => f.reduce((a, q) => a + menace(b.sides[i].pokemon[z], q) - menace(q, b.sides[i].pokemon[z]), 0) + Math.random() * 1.5);
      return "team " + l.sort((x, y) => v[y] - v[x]).map(z => z + 1).join("");
    }
    const l = combos(b, i).slice(0, 48);
    if (l.length === 1) return l[0];
    const att = l.filter(x => !/switch/.test(x));
    if (lvl === 0 && att.length && Math.random() < .55) return att[0];
    const t0 = performance.now(), txt = JSON.stringify(State.serializeBattle(b)), autres = b.sides.map((_, k) => k).filter(k => k !== i && attend(k)).map(k => [k, combos(b, k)]), pts = l.map(x => /switch/.test(x) && !r.forceSwitch ? -.07 : 0), nb = lvl === 2 ? 7 : 2;
    let t = 0;
    for (; t < nb && (!t || performance.now() - t0 < 420); t++) {
      const rep = autres.map(([k, o]) => { const a = o.filter(x => !/switch/.test(x)), z = a.length && Math.random() < .85 ? a : o; return [k, z[rand(z.length)]]; }), gr = [0, 0, 0, 0].map(() => 1 + rand(65534));
      l.forEach((o, z) => {
        const c = State.deserializeBattle(txt);
        c.prng = new c.prng.constructor(gr);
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
  const FINST = { brn: "n'est plus brûlé", par: "n'est plus paralysé", psn: "n'est plus empoisonné", tox: "n'est plus empoisonné", slp: "se réveille", frz: "n'est plus gelé" };
  const BO = { atk: ["L'Attaque", "Atq"], def: ["La Défense", "Déf"], spa: ["L'Attaque Spéciale", "AtS"], spd: ["La Défense Spéciale", "DéS"], spe: ["La Vitesse", "Vit"], accuracy: ["La Précision", "Pré"], evasion: ["L'Esquive", "Esq"] };
  const METEO = { raindance: ["Pluie", "Il se met à pleuvoir !", "La pluie s'arrête."], primordialsea: ["Déluge", "Une pluie diluvienne s'abat !", "Le déluge s'arrête."], sunnyday: ["Soleil", "Le soleil brille très fort !", "Le soleil redevient normal."], desolateland: ["Canicule", "Le soleil devient brûlant !", "La canicule retombe."], sandstorm: ["Sable", "Une tempête de sable se lève !", "La tempête de sable se calme."], hail: ["Grêle", "Il se met à grêler !", "La grêle s'arrête."], snowscape: ["Neige", "Il se met à neiger !", "La neige s'arrête."], snow: ["Neige", "Il se met à neiger !", "La neige s'arrête."], deltastream: ["Vent", "Un vent mystérieux protège les types Vol !", "Le vent mystérieux tombe."] };
  const CHAMP = { electricterrain: ["Champ Électrifié", "#e6c229"], grassyterrain: ["Champ Herbu", "#5fae4b"], mistyterrain: ["Champ Brumeux", "#e8a6d3"], psychicterrain: ["Champ Psychique", "#b36fd1"], trickroom: ["Distorsion", "#7a6bd6"], gravity: ["Gravité", "#5b5f73"], wonderroom: ["Zone Étrange", "#c08a3e"], magicroom: ["Zone Magique", "#3e8ac0"] };
  const COTES = { stealthrock: ["Piège de Roc", "Des pierres pointues flottent"], spikes: ["Picots", "Des picots s'éparpillent"], toxicspikes: ["Pics Toxik", "Des pics empoisonnés s'éparpillent"], stickyweb: ["Toile Gluante", "Une toile gluante s'étend"], reflect: ["Protection", "Un mur contre les attaques physiques se dresse"], lightscreen: ["Mur Lumière", "Un mur contre les attaques spéciales se dresse"], auroraveil: ["Voile Aurore", "Un voile d'aurore descend"], tailwind: ["Vent Arrière", "Le vent souffle dans le dos"], safeguard: ["Rune Protect", "Un voile protège des statuts"], mist: ["Brume", "Une brume protège"] };
  const VOL = { confusion: ["Confus", "devient confus !", "n'est plus confus."], leechseed: ["Vampigraine", "se fait planter une Vampigraine !", "n'a plus de Vampigraine."], substitute: ["Clone", "crée un clone !", "perd son clone !"], taunt: ["Provoc", "répond à la provocation !", "n'est plus provoqué."], encore: ["Encore", "est obligé de recommencer !", "n'est plus obligé de recommencer."], disable: ["Entrave", "a une attaque bloquée !", "retrouve son attaque."], yawn: ["Bâillement", "commence à s'endormir…", ""], curse: ["Maudit", "est maudit !", ""], attract: ["Amoureux", "tombe amoureux !", "n'est plus amoureux."], torment: ["Tourmente", "ne peut plus répéter la même attaque !", ""], focusenergy: ["Puissance", "se concentre à fond !", ""], aquaring: ["Anneau Hydro", "s'entoure d'un anneau d'eau !", ""], ingrain: ["Racines", "plante ses racines !", ""], magnetrise: ["Vol Magnétik", "lévite !", "ne lévite plus."], perishsong: ["Requiem", "", ""], saltcure: ["Salaison", "est couvert de sel !", ""], syrupbomb: ["Sirop", "est couvert de sirop !", ""], healblock: ["Anti-Soin", "ne peut plus se soigner !", "peut à nouveau se soigner."], throatchop: ["Muet", "ne peut plus utiliser de son !", "retrouve sa voix."], partiallytrapped: ["Piégé", "", ""], trapped: ["Coincé", "", ""], protosynthesis: ["Paléosynthèse", "", ""], quarkdrive: ["Charge Quantique", "", ""], flashfire: ["Torche", "alimente son feu !", ""], charge: ["Chargé", "se charge d'électricité !", ""], embargo: ["Embargo", "ne peut plus utiliser d'objet !", ""], imprison: ["Possessif", "verrouille ses attaques chez l'adversaire !", ""], nightmare: ["Cauchemar", "fait des cauchemars !", ""], smackdown: ["À terre", "tombe au sol !", ""], glaiverush: ["À découvert", "", ""] };
  const CANT = { flinch: "a peur et n'attaque pas !", par: "est paralysé, il ne peut pas attaquer !", slp: "dort profondément.", frz: "est gelé, il ne peut pas bouger !", recharge: "doit se reposer.", attract: "est trop amoureux pour attaquer !", truant: "paresse…", focuspunch: "perd sa concentration !", nopp: "n'a plus de PP !", taunt: "est provoqué, impossible d'utiliser cette attaque !", disable: "ne peut pas utiliser cette attaque !", gravity: "est cloué au sol par la gravité !", imprison: "a cette attaque verrouillée !", healblock: "ne peut pas se soigner !", throatchop: "ne peut pas utiliser de son !", shelltrap: "n'a pas déclenché son piège." };
  const CAUSES = { recoil: "subit le contrecoup.", brn: "souffre de sa brûlure.", psn: "souffre du poison.", tox: "souffre du poison.", leechseed: "se fait aspirer par la Vampigraine.", confusion: "est si confus qu'il se blesse !", sandstorm: "est fouetté par la tempête de sable.", hail: "est frappé par la grêle.", stealthrock: "est transpercé par le Piège de Roc !", spikes: "se blesse sur les Picots !", lifeorb: "perd des PV à cause de son Orbe Vie.", rockyhelmet: "se blesse sur le Casque Brut !", curse: "souffre de la malédiction.", nightmare: "fait un cauchemar.", saltcure: "souffre de la Salaison.", highjumpkick: "s'écrase au sol !", jumpkick: "s'écrase au sol !", supercellslam: "s'écrase au sol !", strugglerecoil: "subit le contrecoup." };
  const nomEff = x => { const s = String(x).replace(/^(move|ability|item): ?/, ""), i = toID(s); return /^item:/.test(x) ? nO(i) : /^ability:/.test(x) ? nT(i) : C.has(i) ? nC(i) : T.has(i) ? nT(i) : O.has(i) ? nO(i) : METEO[i] ? METEO[i][0] : CHAMP[i] ? CHAMP[i][0] : VOL[i] ? VOL[i][0] : s; };
  const qui = s => { const m = /^p(\d)([a-d])?: (\d+)$/.exec(s || ""); if (!m || !CB.c[m[1] - 1]) return null; const z = +m[1] - 1; return { m: CB.c[z].eq[+m[3]], s: z, p: G().fmt === "double" && m[2] ? m[2].charCodeAt(0) - 97 : 0 }; };
  const maitre = s => name(G().ordre[s]).replace(" (ordi)", "");
  const nomM = m => { const n = pkDe(m.sp).n, c = cote(), autre = G().ordre.length === 2; return m.s === c ? n : c >= 0 && autre ? n + " adverse" : n + " " + de(maitre(m.s)).replace(/^de /, "de "); };

  const DECOR = [
    ["#bfe3f2", "#a5d378", "#93c566", '<path fill="#8fc58a" d="M0 118 60 70l50 38 70-52 80 58 60-40 80 44v40H0z"/><path fill="#6fae62" d="M0 128 40 104l60 20 80-24 90 26 60-18 70 18v24H0z"/>'],
    ["#a9dcf0", "#ecd9a0", "#dfc684", '<path fill="#3f9fd0" d="M0 92h400v52H0z"/><path fill="#6fbbe0" d="M0 104h150v5H0zM210 116h190v5H210zM60 128h170v4H60z"/><path fill="#fff" d="M280 40h60v8h-60zM300 32h30v8h-30zM60 54h70v8H60z"/>'],
    ["#4d4350", "#85705f", "#74604f", '<path fill="#3a323e" d="M0 0h400v40l-30 26-20-22-34 44-26-40-40 30-30-34-46 52-34-46-44 36-36-50-28 34L0 48z"/><path fill="#5f5364" d="M0 140 36 96l30 44 44-30 40 30h110l30-36 40 36 34-24 36 24v10H0z"/>'],
    ["#d3e4f0", "#eef5fa", "#d5e4ee", '<path fill="#a9c3d8" d="M0 140 80 44l70 80 60-70 90 86 50-50 50 50v10H0z"/><path fill="#fff" d="M80 44l24 28-14-2-10 10-12-12-12 6zM210 54l22 24-14 0-10 10-10-12-14 6z"/>'],
    ["#1f2a4d", "#3f6a5c", "#36594e", '<path fill="#f3efd2" d="M330 22h16v4h4v16h-4v4h-16v-4h-4V26h4z"/><path fill="#fff" d="M40 30h2v2h-2zM90 60h2v2h-2zM150 24h2v2h-2zM210 50h2v2h-2zM260 28h2v2h-2zM290 74h2v2h-2zM120 84h2v2h-2z"/><path fill="#172038" d="M0 140V96l30 14 34-34 40 40 50-30 60 34 44-40 52 44 40-24 50 30v14z"/>'],
    ["#2b2e38", "#c7ccd4", "#b4bac4", '<path fill="#4a4f5e" d="M0 40h400v100H0z"/><path fill="#3a3e4b" d="M0 64h400v4H0zM0 92h400v4H0zM0 120h400v4H0z"/><path fill="#d3202c" d="M0 128h400v14H0z"/><path fill="#fff" d="M0 134h400v2H0z"/>'],
    ["#5a2a2c", "#6b4a45", "#5b3d39", '<path fill="#3a1a1d" d="M66 140 158 60h36l92 80z"/><path fill="#ff7a2b" d="M158 60h36l-7 14-9-5-7 28-8-19-8 7z"/><path fill="#45201f" d="M0 140 40 100l40 40zM280 140l60-50 60 50z"/>'],
    ["#f0c987", "#dcb06a", "#cfa05a", '<path fill="#e3a861" d="M0 140V110l80-24 60 20 90-34 80 30 90-18v56z"/><path fill="#c98a49" d="M40 140V86h40v-14h30v68zM300 140V76h24V62h40v78z"/>']
  ];
  const decor = k => { const [c, s, s2, d] = DECOR[k % DECOR.length]; return `<svg class="dec" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${c}" d="M0 0h400v260H0z"/>${d}<path fill="${s}" d="M0 140h400v120H0z"/><path fill="${s2}" d="M0 150h400v5H0zM0 168h400v7H0zM0 192h400v10H0zM0 224h400v14H0z"/><g fill="#000" opacity=".12">${{ solo: '<ellipse cx="292" cy="140" rx="82" ry="15"/><ellipse cx="108" cy="240" rx="106" ry="19"/>', tous: '<ellipse cx="200" cy="142" rx="185" ry="16"/><ellipse cx="146" cy="241" rx="100" ry="17"/>' }[G().fmt] || '<ellipse cx="284" cy="138" rx="100" ry="17"/><ellipse cx="146" cy="222" rx="122" ry="19"/>'}</g></svg>`; };
  const POS = { solo: [[[73, 53]], [[27, 92]]], double: [[[62, 49], [86, 55]], [[18, 82], [49, 85]]], tous: [[[18, 56], [50, 54], [82, 56]], [[34, 93]]] };
  POS.multi = POS.double;
  const places = () => {
    const p = pres(), loin = G().ordre.map((_, i) => i).filter(i => !p.includes(i)), f = G().fmt, k = f === "double" ? [0, 1] : [0], mk = (l, z) => l.flatMap(s => k.map(c => ({ s, c, dos: z === 1 }))).map((x, i) => ({ ...x, xy: POS[f][z][i] }));
    return mk(loin, 0).concat(mk(p, 1));
  };
  const el = (t, s, c) => $("arene").querySelector(`[data-${t}="${s}-${c}"]`);
  const actif = (s, c) => { const z = CB.c[s].act[c || 0]; return z === undefined || z === null ? null : CB.c[s].eq[z]; };
  const placeDe = m => { const c = CB.c[m.s].act.indexOf(m.i); return c < 0 ? null : c; };

  const TX = `<button data-c="zik" class="ic" aria-label="Musique"></button><button data-c="son" class="ic" aria-label="Bruitages"></button><button data-c="vit" class="ic" aria-label="Vitesse"></button><button data-c="ff" class="ic">Abandonner</button>`;
  const dresse = () => {
    const pl = places(), g = G();
    $("arene").innerHTML = `<div class="cb f-${g.fmt}"><div class="cbT"><h2></h2><div class="cbB">${TX}</div></div><div class="cbG"><div class="dr loin"></div><div class="ar">${decor(g.graine[0])}<div class="cha"></div>${pl.map(p => `<div class="mon ${p.dos ? "dos" : "face"}" data-mon="${p.s}-${p.c}" style="left:${p.xy[0]}%;top:${p.xy[1]}%"></div>`).join("")}<canvas></canvas><div class="met"></div><div class="pls loin">${pl.filter(p => !p.dos).map(p => `<button class="pl" data-pl="${p.s}-${p.c}" data-c="fi" hidden></button>`).join("")}</div><div class="pls pres">${pl.filter(p => p.dos).map(p => `<button class="pl" data-pl="${p.s}-${p.c}" data-c="fi" hidden></button>`).join("")}</div><div class="prv" hidden></div></div><p class="msg" role="status"></p><div class="dr pres"></div><div class="pan"></div></div><details class="jr"><summary>Journal du combat</summary><div class="jrl"></div></details></div>`;
    if (matchMedia("(min-width:1000px)").matches) $("arene").querySelector(".jr").open = true;
    CB.journal.forEach(ecrit);
    bandeau(); outils();
    pl.forEach(p => pose(p.s, p.c));
    meteo();
    PK.length && CB.c.forEach(c => c.eq.forEach(m => { new Image().src = src(m, pres().includes(m.s)); }));
  };
  const outils = () => { const q = k => $("arene").querySelector(`.cbB [data-c="${k}"]`); if (!q("zik")) return; q("zik").textContent = "Musique"; q("zik").setAttribute("aria-pressed", !!S.pzik); q("son").textContent = "Sons"; q("son").setAttribute("aria-pressed", !!S.pson); q("vit").textContent = "Rapide"; q("vit").setAttribute("aria-pressed", !!S.pvit); q("ff").hidden = CB.b.ended || !G().ordre.some((_, i) => aMoi(i)); };
  const titre = () => { const h = $("arene").querySelector(".cbT h2"); if (h) h.textContent = CB.tour ? "Tour " + CB.tour : "Aperçu"; };
  const bandeau = () => {
    const p = pres(), g = G();
    titre();
    [["loin", g.ordre.map((_, i) => i).filter(i => !p.includes(i))], ["pres", p]].forEach(([k, l]) => {
      const d = $("arene").querySelector(".dr." + k);
      if (d) d.innerHTML = l.map(s => `<div class="dre">${pion(g.ordre[s])}<div><b>${esc(name(g.ordre[s]))}</b><span class="eqi">${CB.c[s].eq.map(m => `<img src="${sprite(m.k)}" alt="${esc(pkDe(m.sp).n)}"${m.ko ? ' class="hs"' : placeDe(m) !== null ? ' class="la"' : ""}>`).join("")}</span></div><span class="pg">${Object.entries(CB.c[s].cond).map(([c, n]) => `<i>${COTES[c] ? COTES[c][0] : esc(nomEff(c))}${n > 1 ? " ×" + n : ""}${duree(CB.b.sides[s].sideConditions[c])}</i>`).join("")}</span></div>`).join("");
    });
  };
  const duree = x => !CB.joue && x && x.duration ? " " + x.duration : "";
  const meteo = () => {
    const c = Object.keys(CB.champs), t = c.find(x => /terrain/.test(x)), m = $("arene").querySelector(".met"), h = $("arene").querySelector(".cha");
    if (!m) return;
    h.style.background = t ? CHAMP[t][1] : c.includes("trickroom") ? CHAMP.trickroom[1] : "";
    h.classList.toggle("on", !!(t || c.includes("trickroom")));
    m.className = "met " + ({ raindance: "pluie", primordialsea: "pluie", sunnyday: "soleil", desolateland: "soleil", sandstorm: "sable", hail: "neige", snow: "neige", snowscape: "neige", deltastream: "vent" }[CB.meteo] || "");
    m.innerHTML = `<span class="chx">${(CB.meteo ? [`<i>${METEO[CB.meteo][0]}${duree(CB.b.field.weatherState)}</i>`] : []).concat(c.map(x => `<i>${CHAMP[x] ? CHAMP[x][0] : esc(nomEff(x))}${duree(CB.b.field.terrain === x ? CB.b.field.terrainState : CB.b.field.pseudoWeather[x])}</i>`)).join("")}</span>`;
  };
  const pose = (s, c) => {
    const d = el("mon", s, c), m = actif(s, c), dos = pres().includes(s);
    if (!d) return;
    if (!m || m.ko) { d.innerHTML = ""; d._sp = ""; plaque(s, c); return; }
    const u = src(m, dos), cle = u + m.i;
    if (d._sp !== cle) {
      d._sp = cle;
      const im = new Image(), b = "/" + image(m.sp) + ".png", aut = [SD + "sprites/gen5" + (dos ? "-back" : "") + b, sprite(m.k)];
      im.className = "sp"; im.alt = pkDe(m.sp).n; im.draggable = false;
      im.onerror = () => { im.classList.add("px"); if (aut.length) im.src = aut.shift(); };
      im.src = u;
      d.innerHTML = '<i class="om"></i><span class="bu"></span>';
      d.insertBefore(im, d.lastChild);
    }
    d.classList.toggle("clo", m.vol.includes("substitute"));
    d.style.setProperty("--te", m.tera ? TYX[ti(m.tera)][1] : "transparent");
    d.classList.toggle("tera", !!m.tera);
    plaque(s, c);
  };
  const coulPv = h => h > 50 ? "#2a9d4b" : h > 20 ? "#f2c200" : "#e5383b";
  const mult = (k, v) => { const b = /acc|eva/.test(k) ? 3 : 2, x = v > 0 ? (b + v) / b : b / (b - v); return "×" + (Math.round(x * 100) / 100).toLocaleString("fr"); };
  const plaque = (s, c) => {
    const d = el("pl", s, c), m = actif(s, c);
    if (!d) return;
    d.hidden = !m || m.ko;
    if (!m) return;
    if (d._i !== m.i) { d._i = m.i; d.innerHTML = '<span class="nm"></span><span class="hp"><i></i></span><span class="bs"></span>'; }
    const [a, b, z] = d.children;
    a.innerHTML = `<b>${esc(pkDe(m.sp).n)}</b>${m.g === "M" ? "<em>♂</em>" : m.g === "F" ? '<em class="f">♀</em>' : ""}${m.lv < 100 ? `<small>N.${m.lv}</small>` : ""}<span>${m.pv && s === cote() ? m.pv.split(" ")[0] : Math.ceil(m.hp) + " %"}</span>`;
    b.firstChild.style.width = m.hp + "%";
    b.firstChild.style.background = coulPv(m.hp);
    z.innerHTML = (m.st ? `<i style="background:${STA[m.st][1]}">${STA[m.st][0]}</i>` : "") + (m.tera ? `<i style="background:${TYX[ti(m.tera)][1]}">Téra ${TYX[ti(m.tera)][0]}</i>` : "") + Object.entries(m.bo).filter(x => x[1]).map(([k, v]) => `<i class="${v > 0 ? "up" : "dn"}">${mult(k, v)} ${BO[k][1]}</i>`).join("") + m.vol.filter(v => VOL[v]).map(v => `<i class="vo">${VOL[v][0]}</i>`).join("");
  };
  const maj = m => { const c = placeDe(m); if (c !== null) plaque(m.s, c); };

  const calme = matchMedia("(prefers-reduced-motion:reduce)");
  const dodo = ms => CB.vite ? null : new Promise(ok => { const c = CB; c.reveil = ok; setTimeout(ok, ms * (S.pvit ? .5 : 1)); });
  const ecrit = x => { const l = $("arene").querySelector(".jrl"); if (!l) return; const [t, k] = x, bas = l.scrollTop + l.clientHeight > l.scrollHeight - 30; l.insertAdjacentHTML("beforeend", k === "t" ? `<h4>${esc(t)}</h4>` : `<p${k ? ` class="${k}"` : ""}>${esc(t)}</p>`); if (bas) l.scrollTop = l.scrollHeight; };
  const dit = (t, k) => { if (!t) return; t = (t[0].toUpperCase() + t.slice(1)).replace(/ ([!?:…])/g, "\u00a0$1"); CB.journal.push([t, k]); ecrit([t, k]); const m = $("arene").querySelector(".msg"); if (m && k !== "t" && !CB.vite) m.textContent = t; };
  const bulle = (m, t, k) => { const c = m && placeDe(m), d = c !== null && c !== undefined && el("mon", m.s, c); if (!d || CB.vite || !d.querySelector(".bu")) return; const b = document.createElement("b"); b.textContent = t; b.className = k || ""; d.querySelector(".bu").append(b); setTimeout(() => b.remove(), S.pvit ? 800 : 1300); };
  const bouge = (d, kf, ms) => d && !CB.vite && !calme.matches ? d.animate(kf, { duration: ms * (S.pvit ? .5 : 1), easing: "ease-out" }).finished.catch(() => {}) : null;

  let ctx = null;
  const son = (f, d, v, brut) => {
    if (!S.pson || CB.vite) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const t = ctx.currentTime, g = ctx.createGain();
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); g.connect(ctx.destination);
      if (brut) {
        const b = ctx.createBuffer(1, ctx.sampleRate * d, ctx.sampleRate), x = b.getChannelData(0), s = ctx.createBufferSource(), q = ctx.createBiquadFilter();
        for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
        q.type = "lowpass"; q.frequency.setValueAtTime(f * 6, t); q.frequency.exponentialRampToValueAtTime(f, t + d);
        s.buffer = b; s.connect(q).connect(g); s.start(t);
      } else { const o = ctx.createOscillator(); o.type = "square"; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (brut === 0 ? 2 : .5), t + d); o.connect(g); o.start(t); o.stop(t + d); }
    } catch (e) {}
  };
  const crie = (m, bas) => { if (!S.pson || CB.vite) return; const a = new Audio(cri(pkDe(m.sp))); a.volume = .35; if (bas) { a.preservesPitch = false; a.playbackRate = .72; } a.play().catch(() => {}); };
  const PISTES = ["bw-rival", "bw-subway-trainer", "bw-trainer", "bw2-kanto-gym-leader", "bw2-rival", "dpp-rival", "dpp-trainer", "hgss-johto-trainer", "hgss-kanto-trainer", "oras-rival", "oras-trainer", "sm-rival", "sm-trainer", "xy-rival", "xy-trainer"];
  const musique = () => {
    const on = S.pzik && X.vue() === "arene" && CB && G() && G().phase === "combat" && !CB.b.ended;
    if (!on) { if (zik) zik.pause(); return; }
    const u = SD + "audio/" + PISTES[G().graine[1] % PISTES.length] + ".mp3";
    if (!zik) { zik = new Audio(); zik.loop = true; zik.volume = .28; }
    if (zik._u !== u) { zik._u = u; zik.src = u; }
    if (zik.paused) { silence(); zik.play().catch(() => {}); }
  };

  const CF = [["#ffffff", "#d8d8d2", "#9fa19f"], ["#ff8000", "#ffd08a", "#7a3300"], ["#ffffff", "#cfe6fb", "#81b9ef"], ["#9141cb", "#c79be6", "#5c2488"], ["#915121", "#c98f55", "#5e3312"], ["#9a9468", "#6d6948", "#cdc8a4"], ["#91a119", "#c9d66a", "#5d680c"], ["#704170", "#2d1a2e", "#b48ab4"], ["#60a1b8", "#d3e4ea", "#ffffff"], ["#e62829", "#ff8a1f", "#ffd23f"], ["#2980ef", "#8fc1ff", "#ffffff"], ["#3fa129", "#9bdb7c", "#1f6b10"], ["#fac000", "#fff3b0", "#ffffff"], ["#ef4179", "#ffb0c8", "#8f2bb0"], ["#3dcef3", "#d8f7ff", "#ffffff"], ["#5060e1", "#a9b3ff", "#ffffff"], ["#3a2c2d", "#8c7475", "#1c1516"], ["#ef70ef", "#ffd9ff", "#ffffff"], ["#3f9f9a", "#ffcb05", "#ef4179"]];
  const GENRE = ["onde", "choc", "vent", "jet", "seisme", "chute", "jet", "orbe", "jet", "jet", "jet", "jet", "foudre", "onde", "jet", "rayon", "orbe", "jet", "rayon"];
  const FORME = ["anneau", "etoile", "lame", "rond", "carre", "roc", "rond", "rond", "carre", "flamme", "goutte", "feuille", "eclair", "anneau", "losange", "rond", "lame", "etoile", "losange"];
  const parts = [];
  let raf = 0;
  const dessine = () => {
    const c = $("arene").querySelector("canvas"), t = performance.now();
    for (let i = parts.length - 1; i >= 0; i--) if (t > parts[i].t + parts[i].d) parts.splice(i, 1);
    raf = parts.length && c ? requestAnimationFrame(dessine) : 0;
    if (!c) return;
    const r = Math.min(2, devicePixelRatio || 1), w = c.clientWidth * r, h = c.clientHeight * r, k = c.getContext("2d");
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    k.setTransform(r, 0, 0, r, 0, 0);
    k.clearRect(0, 0, w, h);
    parts.forEach(p => {
      if (t < p.t) return;
      const u = (t - p.t) / p.d, s = (t - p.t) / 1000, x = p.x + p.vx * s, y = p.y + p.vy * s + p.g * s * s / 2, z = p.s + (p.s2 - p.s) * u;
      k.save();
      k.globalAlpha = u > .7 ? (1 - u) / .3 : 1;
      k.fillStyle = k.strokeStyle = p.c;
      k.translate(x, y);
      k.rotate(p.r + p.vr * s);
      k.beginPath();
      if (p.f === "anneau") { k.lineWidth = Math.max(1.5, 7 * (1 - u)); k.ellipse(0, 0, z, z * (p.pl || 1), 0, 0, 7); k.stroke(); }
      else if (p.f === "eclair") { k.lineWidth = 5; k.lineJoin = "miter"; k.moveTo(0, 0); for (let i = 1; i <= 7; i++) k.lineTo(i === 7 ? 0 : (i % 2 ? 1 : -1) * p.s, p.l * i / 7); k.stroke(); k.strokeStyle = "#fff"; k.lineWidth = 2; k.stroke(); }
      else if (p.f === "trait") { k.lineWidth = z; k.moveTo(0, 0); k.lineTo(p.l * Math.min(1, u * 3), 0); k.stroke(); }
      else if (p.f === "rond") { k.arc(0, 0, z, 0, 7); k.fill(); }
      else if (p.f === "carre") k.fillRect(-z, -z, z * 2, z * 2);
      else if (p.f === "croix") { k.fillRect(-z, -z / 3, z * 2, z / 1.5); k.fillRect(-z / 3, -z, z / 1.5, z * 2); }
      else if (p.f === "fleche") { k.moveTo(0, -z); k.lineTo(z, 0); k.lineTo(z / 2.4, 0); k.lineTo(z / 2.4, z); k.lineTo(-z / 2.4, z); k.lineTo(-z / 2.4, 0); k.lineTo(-z, 0); k.fill(); }
      else {
        const n = { losange: 4, etoile: 10, roc: 7, flamme: 5, goutte: 5, feuille: 2, lame: 2 }[p.f];
        if (n === 2) { k.moveTo(-z * 1.6, 0); k.quadraticCurveTo(0, -z * 1.3, z * 1.6, 0); k.quadraticCurveTo(0, p.f === "lame" ? -z * .3 : z * 1.3, -z * 1.6, 0); }
        else if (n === 5) { k.moveTo(0, -z * 1.7); k.quadraticCurveTo(z * 1.3, z * .2, 0, z); k.quadraticCurveTo(-z * 1.3, z * .2, 0, -z * 1.7); }
        else for (let i = 0; i < n; i++) { const a = i / n * 6.283, q = p.f === "etoile" && i % 2 ? z * .45 : p.f === "roc" ? z * (.75 + (i * 37 % 10) / 28) : z; k.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
        k.fill();
      }
      k.restore();
    });
  };
  const grain = o => { parts.push({ x: 0, y: 0, vx: 0, vy: 0, g: 0, d: 500, s: 5, s2: o.s === undefined ? 5 : o.s, f: "rond", c: "#fff", r: 0, vr: 0, ...o, t: performance.now() + (o.dl || 0) }); if (!raf) raf = requestAnimationFrame(dessine); };
  const al = (a, b) => a + Math.random() * (b - a);
  const centre = m => {
    const c = m && placeDe(m), d = c !== null && c !== undefined && el("mon", m.s, c), a = $("arene").querySelector(".ar");
    if (!d || !a) return null;
    const i = d.querySelector(".sp"), h = Math.min(i && i.clientHeight || 90, 170);
    return { x: d.offsetLeft, b: d.offsetTop, y: d.offsetTop - h / 2, h, d, i, W: a.clientWidth, H: a.clientHeight };
  };
  const secoue = f => bouge($("arene").querySelector(".ar"), [0, 1, -1, .7, -.6, .3, 0].map(x => ({ transform: `translate(${x * f}px,${-x * f / 2}px)` })), 380);
  const impact = (B, t, gros) => {
    const c = CF[t] || CF[0];
    for (let i = 0; i < (gros ? 16 : 10); i++) { const a = al(0, 6.28), v = al(90, gros ? 330 : 220); grain({ x: B.x, y: B.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, d: al(260, 460), s: al(4, 8), s2: 1, f: ["anneau", "eclair"].includes(FORME[t]) ? "etoile" : FORME[t], c: c[i % 3], r: a, vr: al(-8, 8) }); }
    grain({ x: B.x, y: B.y, d: 300, s: 8, s2: gros ? 74 : 48, f: "anneau", c: c[0] });
  };
  const lance = async (M, t, A, B, foule) => {
    if (CB.vite || calme.matches || !A) return dodo(250);
    const c = CF[t], g = GENRE[t], f = FORME[t], vit = S.pvit ? .5 : 1;
    if (M.category === "Status") {
      if (B && B !== A && M.target !== "self") { for (let i = 0; i < 12; i++) grain({ x: A.x + al(-14, 14), y: A.y + al(-14, 14), vx: (B.x - A.x) / .5, vy: (B.y - A.y) / .5, dl: i * 24, d: 500, s: al(3, 7), f: ["anneau", "eclair"].includes(f) ? "rond" : f, c: c[i % 3], vr: 6 }); son(420, .25, .05, 0); await dodo(520); grain({ x: B.x, y: B.y, d: 420, s: 60, s2: 10, f: "anneau", c: c[0] }); return dodo(150); }
      for (let i = 0; i < 3; i++) grain({ x: A.x, y: A.b - 6, vy: -A.h * 1.6, dl: i * 110, d: 520, s: A.h * .45, s2: A.h * .3, f: "anneau", pl: .32, c: c[i] });
      son(330, .3, .05, 0);
      return dodo(480);
    }
    if (!B || B === A) return dodo(200);
    const dx = B.x - A.x, dy = B.y - A.y;
    if (M.category === "Physical" && M.flags.contact) {
      const q = bouge(A.i, [{ transform: "translate(0,0)" }, { transform: `translate(${-dx * .06}px,${-dy * .06}px)`, offset: .25 }, { transform: `translate(${dx * .62}px,${dy * .62}px)`, offset: .6 }, { transform: "translate(0,0)" }], 460);
      son(160, .12, .04);
      await dodo(270);
      foule.forEach(b => impact(b, t, 1));
      if (g === "foudre") foule.forEach(b => grain({ x: b.x, y: 0, l: b.y, d: 260, s: 14, f: "eclair", c: c[0] }));
      return q && dodo(60);
    }
    if (g === "seisme") { secoue(9); son(60, .5, .22, 1); foule.forEach(b => { for (let i = 0; i < 16; i++) grain({ x: b.x + al(-46, 46), y: b.b, vx: al(-30, 30), vy: al(-330, -140), g: 700, d: al(420, 760), s: al(3, 8), f: "carre", c: c[i % 3], vr: al(-6, 6) }); }); return dodo(380); }
    if (g === "chute") { foule.forEach(b => { for (let i = 0; i < 7; i++) { const s = al(10, 19); grain({ x: b.x + al(-40, 40), y: -20, vy: (b.y + 30) / .42, dl: i * 55, d: 430, s, f: "roc", c: c[i % 3], vr: al(-5, 5) }); } }); await dodo(420); secoue(5); son(90, .3, .2, 1); return; }
    if (g === "foudre") { foule.forEach(b => { for (let i = 0; i < 3; i++) grain({ x: b.x + al(-18, 18), y: 0, l: b.y + 20, dl: i * 90, d: 190, s: al(10, 22), f: "eclair", c: c[0] }); }); son(1400, .3, .06); await dodo(300); foule.forEach(b => impact(b, t)); return; }
    if (g === "rayon") { foule.forEach(b => { const L = Math.hypot(b.x - A.x, b.y - A.y), r = Math.atan2(b.y - A.y, b.x - A.x); [22, 14, 6].forEach((s, i) => grain({ x: A.x, y: A.y, l: L, d: 460, s, s2: s, r, f: "trait", c: c[i] })); }); son(240, .45, .07); await dodo(360); foule.forEach(b => impact(b, t, 1)); return; }
    if (g === "onde") { for (let i = 0; i < 4; i++) foule.forEach(b => grain({ x: A.x, y: A.y, vx: (b.x - A.x) / .45, vy: (b.y - A.y) / .45, dl: i * 80, d: 450, s: 8, s2: 40, f: "anneau", c: c[i % 3] })); son(520, .35, .05); await dodo(450); foule.forEach(b => impact(b, t)); return; }
    if (g === "orbe") { foule.forEach(b => { [20, 13].forEach((s, i) => grain({ x: A.x, y: A.y, vx: (b.x - A.x) / .5, vy: (b.y - A.y) / .5, d: 500, s: s * .5, s2: s, c: c[i ? 2 : 0] })); for (let i = 0; i < 9; i++) grain({ x: A.x + (b.x - A.x) * i / 10, y: A.y + (b.y - A.y) * i / 10, dl: i * 48, d: 280, s: al(4, 9), s2: 1, c: c[1] }); }); son(140, .4, .07); await dodo(480); foule.forEach(b => impact(b, t, 1)); return; }
    foule.forEach(b => { const ex = b.x - A.x, ey = b.y - A.y; for (let i = 0; i < 24; i++) { const dv = al(.34, .5); grain({ x: A.x, y: A.y, vx: (ex + al(-26, 26)) / dv, vy: (ey + al(-26, 26)) / dv - (f === "goutte" ? 60 : 0), g: f === "goutte" ? 260 : 0, dl: i * 15, d: dv * 1000, s: al(3, 6), s2: al(6, 12), f, c: c[i % 3], r: ["flamme", "goutte", "lame"].includes(f) ? Math.atan2(ey, ex) + 1.57 : al(0, 6), vr: ["feuille", "carre", "etoile", "losange"].includes(f) ? al(-9, 9) : 0 }); } });
    son(t === 9 ? 300 : 500, .4, .1, 1);
    await dodo(430);
    foule.forEach(b => impact(b, t));
  };
  const touche = async (m, avant) => {
    const B = centre(m), pt = Math.round(avant - m.hp);
    if (pt > 0) bulle(m, "−" + pt + " %", "dg");
    maj(m);
    if (B) bouge(B.i, [{ opacity: 1 }, { opacity: .15 }, { opacity: 1 }, { opacity: .15 }, { opacity: 1 }], 320);
    return dodo(420);
  };

  const FXT = { "-supereffective": ["Super efficace !", "se", "C'est super efficace !"], "-resisted": ["Peu efficace", "re", "Ce n'est pas très efficace."], "-crit": ["Critique !", "se", "Coup critique !"] };
  const lire = (m, c) => { const [h, st] = String(c).split(" "), [a, b] = h.split("/"); m.hp = b ? Math.max(0, +a / +b * 100) : 0; m.pv = b ? h : m.pv.replace(/^\d+/, "0"); m.st = st && STA[st] ? st : ""; };
  const entre = async (q, d, c, mode) => {
    const m = q.m, [sp, ...r] = d.split(", "), av = actif(q.s, q.p);
    if (av && av !== m) {
      if (!av.ko && mode === "switch") { dit(maitre(q.s) + " rappelle " + pkDe(av.sp).n + "."); const A = centre(av); if (A) { bouge(A.i, [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(.1)", opacity: 0 }], 240); await dodo(240); } }
      av.bo = {}; av.vol = []; av.ty = null;
      if (!av.ko && !Dex.species.get(av.sp).isMega) av.sp = CB.b.sides[q.s].pokemon.find(p => +p.name === av.i).baseSpecies.id;
    }
    m.sp = toID(sp); m.g = r.includes("M") ? "M" : r.includes("F") ? "F" : ""; m.vol = []; m.bo = {}; m.vu = true;
    lire(m, c);
    CB.c[q.s].act[q.p] = m.i;
    dit(mode === "drag" ? nomM(m) + " est traîné sur le terrain !" : mode === "replace" ? "L'illusion se dissipe : c'était " + pkDe(m.sp).n + " !" : maitre(q.s) + " envoie " + pkDe(m.sp).n + " !");
    pose(q.s, q.p);
    bandeau();
    crie(m);
    const B = centre(m);
    if (B && !CB.vite) { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; grain({ x: B.x, y: B.b - 30, vx: Math.cos(a) * 190, vy: Math.sin(a) * 130, d: 340, s: 6, s2: 2, f: "carre", c: i % 2 ? "#fff" : "#d3202c" }); } bouge(B.i, [{ transform: "scale(.1)", filter: "brightness(6)" }, { transform: "scale(1.06)", filter: "brightness(2)", offset: .7 }, { transform: "scale(1)", filter: "none" }], 360); }
    return dodo(620);
  };
  const mue = async (m, sp) => {
    const B = centre(m), mg = Dex.species.get(sp).isMega || Dex.species.get(sp).isPrimal;
    if (B && !CB.vite) { if (mg) for (let i = 0; i < 26; i++) { const a = al(0, 6.28); grain({ x: B.x + Math.cos(a) * 90, y: B.y + Math.sin(a) * 90, vx: -Math.cos(a) * 180, vy: -Math.sin(a) * 180, dl: i * 12, d: 480, s: 6, s2: 2, f: "losange", c: TYX[[9, 10, 11, 12, 13, 17][i % 6]][1] }); } bouge(B.i, [{ filter: "none" }, { filter: "brightness(0) invert(1)" }], mg ? 520 : 200); await dodo(mg ? 520 : 200); }
    m.sp = toID(sp);
    const c = placeDe(m);
    if (c !== null) pose(m.s, c);
    if (mg) crie(m);
    return dodo(mg ? 500 : 200);
  };
  const ligne = async l => {
    const t = l[1], kw = {}, a = l.slice(2).filter(x => { const m = /^\[(\w+)\] ?(.*)$/.exec(x); if (m) kw[m[1]] = m[2] || true; return !m; });
    const q = qui(a[0]), m = q && q.m, nm = m ? nomM(m) : "", fr = kw.from ? toID(String(kw.from).replace(/^\w+: /, "")) : "", of = kw.of && qui(kw.of), eff = a[1] ? toID(String(a[1]).replace(/^\w+: ?/, "")) : "", cd = a[0] ? toID(String(a[0]).replace(/^\w+: ?/, "")) : "";
    if (kw.from && /^ability:/.test(kw.from) && (of || q) && !["-ability", "-damage", "-heal"].includes(t)) { const z = /^-(weather|fieldstart)$/.test(t) || !m || of ? of && of.m || m : m; if (z) { z.tal = fr; bulle(z, nT(fr), "tl"); } }
    if (kw.from && /^item:/.test(kw.from) && (of || q)) { const z = (of || q).m; if (z.item === null) z.item = fr; }
    switch (t) {
      case "switch": case "drag": case "replace": if (m) return entre(q, a[1], a[2] || "100/100", t); return;
      case "turn": CB.tour = +a[0]; titre(); return dit("Tour " + a[0], "t");
      case "ff": return dit(maitre(+a[0]) + " abandonne.");
      case "move": {
        const M = Dex.moves.get(a[1]), T2 = qui(a[2]);
        if (!kw.from || !/ability|lockedmove/.test(kw.from)) m.cp[M.id] = (m.cp[M.id] || 0) + 1;
        CB.dern = m;
        dit(nm + " utilise " + (kw.zeffect ? "la puissance Z sur " : "") + nC(M.id) + " !");
        if (kw.still) return dodo(300);
        const foule = kw.spread ? String(kw.spread).split(",").filter(z => /^p\d/.test(z)).map(z => { const x = CB.c[+z[1] - 1], c = G().fmt === "double" ? z.charCodeAt(2) - 97 : 0; return x && actif(+z[1] - 1, c); }).filter(Boolean) : T2 ? [T2.m] : [], ty = ["terablast", "terastarstorm"].includes(M.id) && m.tera ? ti(m.tera) : ti(M.type), A = centre(m), F = foule.map(centre).filter(Boolean);
        await lance(M, ty, A, F[0], F);
        return dodo(M.category === "Status" ? 120 : 40);
      }
      case "cant": dit(nm + " " + (CANT[eff] || "ne peut pas attaquer !")); return dodo(700);
      case "faint": { const B = centre(m); m.ko = true; m.hp = 0; m.st = ""; dit(nm + " est K.O. !", "ko"); if (CB.dern && CB.dern !== m && ennemis(CB.dern.s).includes(m.s)) { const k = CB.dern.s + "-" + CB.dern.i; CB.kos[k] = (CB.kos[k] || 0) + 1; } crie(m, 1); maj(m); if (B) { bouge(B.i, [{ transform: "translateY(0)", opacity: 1, clipPath: "inset(0 0 0 0)" }, { transform: "translateY(60%)", opacity: .6, clipPath: "inset(0 0 60% 0)" }], 480); await dodo(470); } pose(q.s, q.p); bandeau(); return dodo(350); }
      case "-damage": {
        const av = m.hp;
        lire(m, a[1]);
        if (kw.from) dit(CAUSES[fr] ? nm + " " + CAUSES[fr] : kw.partiallytrapped || VOL[fr] ? nm + " souffre : " + nomEff(kw.from) + "." : nm + " est blessé par " + nomEff(kw.from) + (of && of.m !== m ? " (" + nomM(of.m) + ")" : "") + "."); else son(CB.eff === 1 ? 150 : CB.eff === -1 ? 70 : 105, CB.eff === 1 ? .32 : .2, CB.eff === -1 ? .1 : .2, 1);
        CB.eff = 0;
        return touche(m, av);
      }
      case "-heal": {
        const av = m.hp, B = centre(m);
        lire(m, a[1]);
        if (!kw.silent) dit(fr === "drain" ? nm + " aspire de l'énergie !" : kw.from ? nm + " récupère des PV : " + nomEff(kw.from) + "." : nm + " récupère des PV !");
        if (B && !CB.vite) for (let i = 0; i < 8; i++) grain({ x: B.x + al(-34, 34), y: B.b - al(0, 30), vy: al(-120, -70), dl: i * 40, d: 620, s: 6, f: "croix", c: "#2a9d4b" });
        if (m.hp - av > .5) bulle(m, "+" + Math.round(m.hp - av) + " %", "so");
        son(620, .3, .04, 0); maj(m);
        return dodo(480);
      }
      case "-sethp": lire(m, a[1]); maj(m); return dodo(300);
      case "-status": m.st = STA[a[1]] ? a[1] : ""; if (m.st) { dit(nm + " " + STA[m.st][2] + " !"); bulle(m, STA[m.st][0], "sta"); } maj(m); return dodo(520);
      case "-curestatus": m.st = ""; if (!kw.silent) dit(nm + " " + (FINST[a[1]] || "est guéri") + "."); maj(m); return dodo(300);
      case "-cureteam": CB.c[q.s].eq.forEach(z => { z.st = ""; maj(z); }); dit("L'équipe de " + maitre(q.s) + " est soignée de ses statuts !"); return dodo(400);
      case "-boost": case "-unboost": {
        const v = +a[2], up = t === "-boost", B = centre(m), n = BO[a[1]];
        if (!n) return;
        m.bo[a[1]] = Math.max(-6, Math.min(6, (m.bo[a[1]] || 0) + (up ? v : -v)));
        dit(n[0] + " " + de(nm) + " " + (!v ? "ne peut pas " + (up ? "monter plus haut" : "descendre plus bas") : up ? ["augmente", "augmente beaucoup", "monte en flèche"][Math.min(2, v - 1)] : ["baisse", "baisse beaucoup", "s'effondre"][Math.min(2, v - 1)]) + " !");
        if (v) { bulle(m, (up ? "+" : "−") + v + " " + n[1], up ? "so" : "dg"); son(up ? 440 : 520, .22, .04, up ? 0 : undefined); if (B && !CB.vite) for (let i = 0; i < 6; i++) grain({ x: B.x + al(-34, 34), y: up ? B.b - 10 : B.y - B.h / 3, vy: up ? -150 : 150, dl: i * 40, d: 480, s: 8, r: up ? 0 : Math.PI, f: "fleche", c: up ? "#e0532b" : "#2980ef" }); }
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
        dit(CB.meteo ? METEO[CB.meteo][1] : av ? av[2] : ""); meteo();
        return dodo(650);
      }
      case "-fieldstart": CB.champs[cd] = 1; dit(CHAMP[cd] ? cd === "trickroom" ? "Les dimensions sont faussées : les plus lents jouent en premier !" : CHAMP[cd][0] + " !" : nomEff(a[0]) + " !"); meteo(); return dodo(600);
      case "-fieldend": delete CB.champs[cd]; dit((CHAMP[cd] ? CHAMP[cd][0] : nomEff(a[0])) + " : c'est terminé."); meteo(); return dodo(350);
      case "-sidestart": case "-sideend": {
        const s = +a[0][1] - 1, c = CB.c[s].cond, on = t === "-sidestart";
        if (on) c[eff] = (c[eff] || 0) + 1; else delete c[eff];
        dit(on ? COTES[eff] ? COTES[eff][1] + " du côté " + de(maitre(s)) + " !" : nomEff(a[1]) + " du côté " + de(maitre(s)) + " !" : nomEff(a[1]) + " disparaît du côté " + de(maitre(s)) + ".");
        bandeau();
        return dodo(500);
      }
      case "-swapsideconditions": { const x = CB.c.map(c => c.cond); CB.c.forEach((c, i) => c.cond = x[i ^ 1] || {}); bandeau(); return dodo(300); }
      case "-start": {
        if (eff === "typechange") { m.ty = (a[2] || "").split("/"); dit(nm + " devient de type " + m.ty.map(z => TYX[ti(z)][0]).join(" et ") + " !"); return dodo(400); }
        if (eff === "typeadd") { dit(nm + " gagne le type " + TYX[ti(a[2])][0] + " !"); return dodo(400); }
        const p = /^perish(\d)$/.exec(eff), pq = /^(protosynthesis|quarkdrive)(\w+)$/.exec(eff);
        if (p) { dit("Requiem : plus que " + p[1] + " pour " + nm + "."); return dodo(250); }
        if (pq) { m.vol = m.vol.concat(pq[1]); dit(VOL[pq[1]][0] + " : " + (BO[pq[2]] || ["la stat"])[0] + " " + de(nm) + " est renforcée !"); maj(m); return dodo(450); }
        if (!m.vol.includes(eff)) m.vol = m.vol.concat(eff);
        dit(VOL[eff] && VOL[eff][1] ? nm + " " + VOL[eff][1] : nm + " : " + nomEff(a[1]) + ".");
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
      case "-supereffective": case "-resisted": case "-crit": { const x = FXT[t]; if (t !== "-crit") CB.eff = t === "-resisted" ? -1 : 1; bulle(m, x[0], x[1]); dit(x[2]); return dodo(60); }
      case "-immune": bulle(m, "Sans effet", "re"); dit("Ça n'affecte pas " + nm + "…"); return dodo(520);
      case "-miss": { const o = qui(a[1]); bulle(o ? o.m : m, "Raté", "re"); dit(nm + " rate son attaque !"); return dodo(520); }
      case "-fail": dit(a[1] && eff !== "unboost" && nomEff(a[1]) !== a[1] ? nm + " : " + nomEff(a[1]) + " n'a aucun effet." : "Mais ça échoue !"); return dodo(480);
      case "-block": bulle(m, nomEff(a[1]), "tl"); dit(nm + " est protégé par " + nomEff(a[1]) + " !"); return dodo(480);
      case "-notarget": case "-nothing": dit("Mais rien ne se passe !"); return dodo(400);
      case "-ohko": dit("K.O. en un coup !"); return dodo(300);
      case "-hitcount": dit("Touché " + a[1] + " fois !"); return dodo(250);
      case "-item": m.item = toID(a[1]); dit(nm + (kw.from && !kw.identify ? " obtient " : " tient ") + nO(a[1]) + " !"); return dodo(480);
      case "-enditem": m.item = ""; dit(kw.eat ? nm + " mange sa " + nO(a[1]) + "." : fr === "knockoff" ? nm + " perd son objet : " + nO(a[1]) + " !" : /^focus/.test(eff) ? nm + " tient bon grâce à " + nO(a[1]) + " !" : nm + " utilise " + nO(a[1]) + "."); return dodo(480);
      case "-ability": m.tal = eff; bulle(m, nT(a[1]), "tl"); dit(nm + " : talent " + nT(a[1]) + "."); return dodo(560);
      case "-endability": dit("Le talent " + de(nm) + " est annulé !"); return dodo(400);
      case "-transform": { const o = qui(a[1]); if (o) { dit(nm + " se transforme en " + pkDe(o.m.sp).n + " !"); return mue(m, o.m.sp); } return; }
      case "detailschange": case "-formechange": { const s = Dex.species.get(a[1].split(",")[0]); if (s.exists && s.id !== m.sp) { if (!s.isMega && !s.isPrimal && !kw.silent) dit(nm + " change de forme !"); return mue(m, s.id); } return; }
      case "-mega": case "-primal": case "-burst": dit(pkDe(CB.b.sides[q.s].pokemon.find(p => +p.name === m.i).species.id).n + (t === "-primal" ? " retrouve sa forme primitive !" : t === "-burst" ? " : Ultra-Explosion !" : " : méga-évolution !")); return dodo(500);
      case "-zpower": { const B = centre(m); dit(nm + " déploie toute sa puissance Z !"); if (B) for (let i = 0; i < 4; i++) grain({ x: B.x, y: B.y, dl: i * 90, d: 460, s: 90, s2: 8, f: "anneau", c: ["#ffcb05", "#fff"][i % 2] }); return dodo(700); }
      case "-terastallize": { const B = centre(m), y = ti(a[1]); m.tera = a[1]; dit(nm + " se téracristallise en type " + TYX[y][0] + " !"); if (B && !CB.vite) { for (let i = 0; i < 30; i++) { const g = al(0, 6.28); grain({ x: B.x + Math.cos(g) * 80, y: B.y + Math.sin(g) * 80, vx: -Math.cos(g) * 160, vy: -Math.sin(g) * 160, dl: i * 14, d: 500, s: al(5, 10), s2: 2, f: "losange", c: i % 3 ? TYX[y][1] : "#fff", vr: 5 }); } son(700, .6, .05, 0); await dodo(700); impact(B, y, 1); } pose(q.s, q.p); return dodo(550); }
      case "-activate": {
        if (!m) return;
        if (eff === "protect" || /^(protect|detect|kingsshield|spikyshield|banefulbunker|obstruct|silktrap|burningbulwark|maxguard|wideguard|quickguard|matblock|craftyshield)$/.test(eff)) { const B = centre(m); bulle(m, "Protégé", "re"); dit(nm + " se protège !"); if (B) grain({ x: B.x, y: B.y, d: 420, s: B.h * .55, s2: B.h * .62, f: "anneau", c: "#2a9d4b" }); return dodo(480); }
        if (eff === "substitute") { bulle(m, "Le clone encaisse", "re"); dit("Le clone encaisse à la place " + de(nm) + " !"); return dodo(400); }
        if (/^ability:/.test(a[1])) { m.tal = eff; bulle(m, nT(eff), "tl"); dit(nm + " : talent " + nT(eff) + "."); return dodo(400); }
        dit(eff === "confusion" ? nm + " est confus !" : eff === "attract" ? nm + " est amoureux !" : eff === "struggle" ? nm + " n'a plus d'attaque utilisable !" : eff === "destinybond" ? nm + " entraîne son adversaire dans sa chute !" : eff === "trapped" ? nm + " ne peut plus s'enfuir !" : eff ? nm + " : " + nomEff(a[1]) + "." : "");
        return dodo(380);
      }
      case "-fieldactivate": dit(cd === "perishsong" ? "Tous ceux qui entendent le Requiem tomberont dans 3 tours !" : cd === "payday" ? "Une pluie de pièces !" : nomEff(a[0]) + " !"); return dodo(400);
      case "-prepare": dit(nm + " prépare " + nC(a[1]) + "…"); return dodo(500);
      case "-singleturn": case "-singlemove": dit(/protect|guard|shield|detect|bunker|obstruct|silktrap|bulwark/.test(eff) ? nm + " se met à l'abri !" : eff === "endure" ? nm + " se prépare à tenir bon !" : eff === "focuspunch" ? nm + " se concentre !" : /followme|ragepowder|spotlight/.test(eff) ? nm + " attire toute l'attention !" : eff === "helpinghand" ? nm + " est encouragé !" : eff === "destinybond" ? nm + " veut entraîner son adversaire avec lui !" : /roost|snatch|glaiverush/.test(eff) ? "" : nm + " : " + nomEff(a[1]) + "."); return dodo(300);
      case "-message": if (/Sleep Clause/.test(a[0])) { dit("Clause sommeil : un seul adversaire endormi à la fois."); return dodo(400); } return;
      case "win": { const w = a[0].split(" & ").map(Number).map(maitre); dit(X.and(w) + (w.length > 1 ? " gagnent" : " gagne") + " le combat !", "ko"); return dodo(300); }
      case "tie": dit("Égalité : tout le monde est au tapis !", "ko");
    }
  };
  const cale = () => {
    const b = CB.b;
    b.sides.forEach((sd, s) => {
      const c = CB.c[s], moi = s === cote();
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
    bandeau(); meteo();
  };
  const joue = async () => {
    const c = CB;
    if (c.joue) return;
    c.joue = true;
    if (c.q.some(l => l[1] === "switch" || l[1] === "move")) panneau();
    while (c.q.length && !c.mort) { try { await ligne(c.q.shift()); } catch (e) { window.CBERR = (window.CBERR || []).concat(String(e.stack || e).slice(0, 300)); } }
    c.joue = false; c.vite = false;
    if (c.mort) return;
    const d = c.journal.filter(x => x[1] !== "t").pop(), m = $("arene").querySelector(".msg");
    if (d && m) m.textContent = d[0];
    cale(); musique(); panneau(); outils();
  };

  const aMoi = i => online() ? i === cote() && !auto(i) : !auto(i);
  const tour = () => G().ordre.map((_, i) => i).find(i => aMoi(i) && attend(i) && !G().att[i]);
  const GIM = { terastallize: "Téracristal", mega: "Méga-Évolution", megax: "Méga-Évolution X", megay: "Méga-Évolution Y", ultra: "Ultra-Explosion", zmove: "Attaque Z" };
  const typesDe = (p, s) => p.illusion && s !== cote() ? Dex.species.get(CB.c[s].eq[+p.illusion.name].sp).types : p.getTypes();
  const effet = (id, p, q, s) => {
    const M = Dex.moves.get(id);
    if (M.category === "Status" || M.damage || M.damageCallback || M.ohko) return "";
    const y = id === "terablast" && p.terastallized ? p.terastallized : M.type, ty = typesDe(q, s);
    if (id !== "thousandarrows" && !Dex.getImmunity(y, ty)) return "nul";
    const e = Dex.getEffectiveness(y, ty) + (id === "freezedry" && ty.includes("Water") ? 2 : 0);
    return e > 0 ? "fort" : e < 0 ? "faible" : "";
  };
  const EFT = { nul: "Sans effet", fort: "Super efficace", faible: "Peu efficace" };
  const pct = M => (M.category === "Status" ? "Statut" : (M.basePower ? "Puiss. " + M.basePower : "Puiss. variable")) + (M.accuracy === true ? "" : " · " + M.accuracy + " %");
  const envoie = (i, txt) => {
    const s = CB.b.sides[i], ok = s.choose(txt), er = s.choice.error;
    s.clearChoice();
    choix = null;
    if (!ok) { CB.non = /trapped/i.test(er) ? "Impossible de fuir : il est piégé !" : /disabled/i.test(er) ? "Cette attaque est bloquée." : "Ce choix n'est pas possible, essaie autre chose."; return panneau(); }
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
  const boutonMon = (s, r, z, off, k) => { const m = CB.c[s].eq[+r.side.pokemon[z].ident.split(": ")[1]], ko = m.ko; return `<button class="sw" data-c="${k}" data-d="${z}"${off ? " disabled" : ""}><img class="spr" src="${sprite(m.k)}" alt=""><span><b>${esc(pkDe(m.sp).n)}</b>${m.st ? `<i style="background:${STA[m.st][1]}">${STA[m.st][0]}</i>` : ""}<span class="hp"><i style="width:${m.hp}%;background:${coulPv(m.hp)}"></i></span><small>${ko ? "K.O." : m.pv}</small></span></button>`; };
  const actions = i => {
    const b = CB.b, s = b.sides[i], r = s.activeRequest, multi = G().ordre.filter(humain).length > 1 && !online(), qd = multi ? maitre(i) + " : " : "";
    if (multi && CB.main !== i) return `<p class="q">Au tour de <b>${esc(maitre(i))}</b>. Les autres regardent ailleurs.</p><button class="go" data-c="main" data-d="${i}">C'est moi, à moi de choisir</button>`;
    if (r.teamPreview) {
      const nb = s.active.length;
      choix = choix && choix.i === i ? choix : { i, l: [], t: [] };
      return `<p class="q">${qd}${nb > 1 ? choix.t.length ? "Et avec qui ?" : "Quels sont tes deux premiers Pokémon ?" : "Qui envoies-tu en premier ?"}</p><div class="sws">${r.side.pokemon.map((p, z) => boutonMon(i, r, z, choix.t.includes(z), "prem")).join("")}</div>`;
    }
    if (!choix || choix.i !== i) { choix = { i, l: [], m: null, g: "" }; const k0 = s.active.length; while (choix.l.length < k0 && passe(s, r, choix.l.length)) choix.l.push("pass"); if (choix.l.length >= k0) { setTimeout(() => envoie(i, choix ? choix.l.join(", ") : "default")); return ""; } }
    const k = choix.l.length, p = s.active[k], a = r.active && r.active[k], pris = z => choix.l.includes("switch " + (z + 1)), l = banc(r, s), non = CB.non ? `<p class="ko">${CB.non}</p>` : "", rev = choix.l.some(x => x !== "pass") ? `<button class="lk" data-c="recu">Revenir en arrière</button>` : "";
    const ech = `<div class="sws">${r.side.pokemon.map((q, z) => z < s.active.length && !relance(r) ? "" : boutonMon(i, r, z, !l.includes(z) || pris(z) || a && a.trapped, "sw")).join("")}</div>`;
    if (r.forceSwitch) return `<p class="q">${qd}${relance(r) ? "Qui veux-tu ranimer ?" : "Qui envoies-tu à la place ?"}</p>${non}${ech}${rev}`;
    const nm = esc(pkDe(p.species.id).n), en = ennemis(i).flatMap(z => b.sides[z].active.map(q => [q, z])).filter(x => x[0] && !x[0].fainted);
    if (choix.m !== null) {
      const m = a.moves[choix.m];
      return `<p class="q">${nC(m.id)} : sur qui ?</p><div class="cib">${cibles(b, p, m.target).map(z => { const q = p.getAtLoc(z), si = q.side.n, e = effet(m.id, p, q, si), v = actif(si, G().fmt === "double" ? q.position : 0); return `<button class="sw${ennemis(i).includes(si) ? "" : " ami"}" data-c="cib" data-d="${z}"><img class="spr" src="${sprite(v.k)}" alt=""><span><b>${esc(pkDe(v.sp).n)}</b><small>${esc(maitre(si))}${e ? " · " + EFT[e] : ""}</small></span></button>`; }).join("")}</div><button class="lk" data-c="recu">Revenir aux attaques</button>`;
    }
    const f = formules(a), Z = choix.g === "zmove" ? a.canZMove : null;
    return `<p class="q">${qd}Que doit faire <b>${nm}</b> ?</p>${non}<div class="cps">${a.moves.map((m, z) => {
      const M = Dex.moves.get(m.id), y = m.id === "terablast" && (p.terastallized || choix.g === "terastallize") ? TYE[ti(p.teraType)] : M.type, c = ti(y), e = en.length === 1 ? effet(m.id, p, en[0][0], en[0][1]) : "", off = m.disabled || m.pp === 0 || Z && !Z[z];
      return `<button class="cp${clair(c) ? " cl" : ""}" style="--t:${TYX[c][1]}" data-c="cp" data-d="${z}"${off ? " disabled" : ""} title="${esc((C.get(m.id) || {}).d || "")}"><b>${esc(Z && Z[z] ? nC(Z[z].move) : nC(m.id))}</b><span>${TYX[c][0]} · ${pct(M)}</span>${m.maxpp ? `<em>${m.pp}/${m.maxpp}</em>` : ""}${e ? `<u class="${e}">${EFT[e]}</u>` : ""}${S.pdet ? `<small>${esc((C.get(m.id) || {}).d || "")}</small>` : ""}</button>`;
    }).join("")}</div>${f.length ? `<div class="gim">${f.map(g => `<button data-c="gim" data-d="${g}" aria-pressed="${choix.g === g}"${g === "terastallize" ? ` style="--t:${TYX[ti(p.teraType)][1]}"` : ""}>${GIM[g]}${g === "terastallize" ? " " + TYX[ti(p.teraType)][0] : ""}</button>`).join("")}</div>` : ""}<h4>${a.trapped ? "Il ne peut pas être changé" : "Ou change de Pokémon"}</h4>${ech}<div class="lks">${rev}<button class="lk" data-c="det">${S.pdet ? "Cacher les descriptions" : "Voir ce que font les attaques"}</button></div>`;
  };
  const fiche = () => {
    const [s, c] = dessus.split("-").map(Number), m = actif(s, c);
    if (!m) { dessus = ""; return ""; }
    const p = CB.b.sides[s].pokemon.find(q => +q.name === m.i), moi = s === cote(), ty = (m.tera && m.tera !== "Stellar" ? [m.tera] : p.illusion && !moi ? Dex.species.get(m.sp).types : p.getTypes()), pk = pkDe(m.sp), x = plein(G().eq[G().ordre[s]][m.i]);
    const fb = TYE.slice(0, 18).map(t => [t, Dex.getImmunity(t, ty) ? 2 ** Dex.getEffectiveness(t, ty) : 0]), li = (f, t) => { const l = fb.filter(z => f(z[1])); return l.length ? `<p><small>${t}</small>${l.map(z => bad(ti(z[0])) + (z[1] === 4 || z[1] === .25 ? "<b>×" + (z[1] === 4 ? 4 : "¼") + "</b>" : "")).join("")}</p>` : ""; };
    const v = Object.keys(m.cp), sp = b => Math.floor(Math.floor((2 * b + 31 + 63) * m.lv / 100 + 5) * 1.1), bp = pk.s[5];
    return `<div class="fic"><button class="lk" data-c="fi">Fermer</button><h3><img class="spr" src="${sprite(m.k)}" alt="">${esc(pk.n)}<span class="tys">${ty.map(t => bad(ti(t))).join("")}</span></h3>${li(z => z > 1, "Craint")}${li(z => z > 0 && z < 1, "Résiste à")}${li(z => !z, "Insensible à")}<p><small>Talent</small>${moi ? nT(p.ability) : m.tal ? nT(m.tal) : "Inconnu (" + x.p.tal.map(nT).join(", ") + ")"}</p><p><small>Objet</small>${moi ? p.item ? nO(p.item) : "Aucun" : m.item === null ? "Inconnu" : m.item ? nO(m.item) : "Plus rien"}</p><p><small>${moi ? "Attaques" : "Attaques vues"}</small>${moi ? p.moveSlots.map(z => nC(z.id) + " (" + z.pp + "/" + z.maxpp + ")").join(", ") : v.length ? v.map(nC).join(", ") : "Aucune pour l'instant"}</p><p><small>Vitesse</small>${moi ? p.getStat("spe", false, false) : "au plus " + sp(bp) + ", sans objet ni bonus"}</p></div>`;
  };
  const finHtml = () => {
    const g = G(), w = gagnants(), k = Object.entries(CB.kos).sort((a, b) => b[1] - a[1])[0], best = k && k[0].split("-").map(Number), m = best && CB.c[best[0]].eq[best[1]];
    return `<p class="vic">${w.length ? esc(X.and(w.map(maitre))) + (w.length > 1 ? " gagnent" : " gagne") + " !" : "Égalité"}</p>${m ? `<p class="mvp"><img class="spr" src="${sprite(m.k)}" alt=""><span>Meilleur Pokémon : <b>${esc(pkDe(m.sp).n)}</b> ${esc(de(maitre(m.s)))}, ${k[1]} K.O.</span></p>` : ""}${hote(me()) ? `<button class="go" data-c="rev">Revanche</button><div class="duo2"><button class="mini" data-c="ret">Retoucher les équipes</button><button class="mini" data-c="fini">Terminer</button></div>` : `<p class="hint">En attente de ${esc(name(0))} pour la suite.</p>`}`;
  };
  const apercu = () => {
    const d = $("arene").querySelector(".prv"), av = CB.b.sides.some(s => s.activeRequest && s.activeRequest.teamPreview);
    if (!d) return;
    d.hidden = !av;
    if (av && !d.innerHTML) { const p = pres(), l = i => `<div>${CB.c[i].eq.map(m => `<img src="${sprite(m.k)}" alt="${esc(pkDe(m.sp).n)}">`).join("")}</div>`; d.innerHTML = `<div class="hau">${G().ordre.map((_, i) => i).filter(i => !p.includes(i)).map(l).join("")}</div><div class="cb2">${p.map(l).join("")}</div>`; }
  };
  const panneau = () => {
    const d = $("arene").querySelector(".pan");
    if (!d) return;
    apercu();
    let h = "";
    if (!CB) return;
    if (CB.joue) h = `<button class="lk" data-c="passe">Passer l'animation</button>`;
    else if (CB.b.ended) h = finHtml();
    else {
      const v = CB.envoi, i = v && v.f === CB.fait && Date.now() - v.t < 4500 ? undefined : tour(), c = cote(), att = G().ordre.map((_, z) => z).filter(z => attend(z) && !G().att[z] && !auto(z) && (i !== undefined || z !== c));
      if (dessus) h = fiche();
      if (i !== undefined) h += actions(i);
      else h += `<p class="q">${att.length ? "En attente de " + esc(X.and(att.map(maitre))) + "…" : online() ? "C'est parti…" : "L'ordi réfléchit…"}</p>${c >= 0 && G().att[c] ? `<button class="lk" data-c="annule">Changer mon choix</button>` : ""}${online() && hote(me()) && att.length ? `<button class="lk" data-c="auto" data-d="${att[0]}">${esc(maitre(att[0]))} ne répond plus ? L'ordi joue à sa place</button>` : ""}`;
    }
    if (d._h !== h) { d.innerHTML = h; d._h = h; }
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
  const carteCp = (id, k, c, on) => { const M = Dex.moves.get(id), y = ti(M.type); return `<button class="cp${clair(y) ? " cl" : ""}${on ? " on" : ""}" style="--t:${TYX[y][1]}" data-c="${k}" data-d="${c}"><b>${esc(nC(id))}</b><span>${TYX[y][0]} · ${pct(M)}</span></button>`; };
  const listeCp = (e, x) => { const q = X.mou(E.q || ""), l = apprend(e.k).map(m => [m, Dex.moves.get(m)]).filter(([m, M]) => !x.m.includes(m) && (!q || X.mou(nC(m)).includes(q) || X.mou(TYX[ti(M.type)][0]).startsWith(q))), ty = Dex.species.get(x.p.vrai).types; l.sort((a, b) => (b[1].category !== "Status") - (a[1].category !== "Status") || (b[1].basePower * (ty.includes(b[1].type) ? 1.5 : 1)) - (a[1].basePower * (ty.includes(a[1].type) ? 1.5 : 1)) || nC(a[0]).localeCompare(nC(b[0]))); return l.map(([m, M]) => { const y = ti(M.type); return `<li><button data-c="mets" data-d="${m}">${bad(y)}<span><b>${esc(nC(m))}</b><small>${{ Physical: "Physique", Special: "Spéciale", Status: "Statut" }[M.category]}${M.category === "Status" ? "" : " · " + (M.basePower || "variable")}${M.accuracy === true ? "" : " · " + M.accuracy + " %"}</small><small>${esc(C.get(m).d)}</small></span></button></li>`; }).join("") || "<li>Aucune attaque de ce nom.</li>"; };
  const editeur = (e, x) => {
    const p = x.p, st = stats(x), ds = sel => (sel ? `<small class="ds">${esc(sel)}</small>` : "");
    let ns = 0;
    return `<div class="edi">${p.sets.length > 1 ? `<div class="seg">${p.sets.map((s, i) => `<button data-c="set" data-d="${i}" aria-pressed="${i === x.si}">${s.d ? "Pour le 2v2" : "Set " + ++ns}</button>`).join("")}</div>` : ""}
      <h4>Attaques <small>touche-en une pour la remplacer</small></h4><div class="cps">${x.m.map((m, i) => carteCp(m, "slot", i, E.c === i)).join("")}${x.m.length < 4 ? `<button class="cp vide" data-c="slot" data-d="${x.m.length}"><b>+ Ajouter</b></button>` : ""}</div>
      ${E.c >= 0 ? `<div class="chc"><input class="field" data-q placeholder="Chercher une attaque ou un type" aria-label="Chercher une attaque" value="${esc(E.q || "")}"><ul class="lcp">${listeCp(e, x)}</ul></div>` : ""}
      <div class="gr2"><label><span>Objet</span>${p.req.length ? sel("o", p.req.map(o => [o, nO(o)]), x.o) : sel("o", [["", "Aucun"]].concat(OI.filter(o => O.get(o).d && !Dex.items.get(o).megaStone && !Dex.items.get(o).isPrimalOrb && (!Dex.items.get(o).itemUser || Dex.items.get(o).itemUser.some(u => toID(u) === p.ps)) || o === x.o || /iumz$/.test(o) && o !== "ultranecroziumz").sort((a, b) => nO(a).localeCompare(nO(b))).map(o => [o, nO(o)])), x.o)}${ds(x.o && O.get(x.o) && O.get(x.o).d)}</label>
      <label><span>Talent</span>${sel("a", p.tal.map(t => [t, nT(t)]), x.a)}${ds(T.get(x.a).d)}</label>
      <label><span>Répartition</span>${sel("r", REPS.map((r, i) => [i, r[0]]), x.r)}</label>
      ${G().tera ? `<label><span>Type Téracristal</span>${sel("t", TYX.map((t, i) => [i, t[0]]), x.t)}</label>` : ""}</div>
      <div class="sta">${st.map((v, i) => `<span><small>${STN[i]}</small><i style="--w:${Math.min(100, v / (i ? 5.2 : 7))}%;--c:${ton(PKI.get(e.k).s[i])}"></i><b>${v}</b></span>`).join("")}</div>
      <label class="tog sm"><input type="checkbox" data-ch="c"${x.c ? " checked" : ""}><span>Chromatique</span></label>
      ${G().de ? "" : `<form class="clueForm" data-pk><input class="field" list="nomsPk" maxlength="30" autocomplete="off" placeholder="Le remplacer par…" aria-label="Le remplacer par un autre Pokémon"><button class="mini">OK</button></form><p class="ko" role="status"></p>`}</div>`;
  };
  const monJ = () => { const g = G(), l = g.ordre.filter(humain); return online() ? me() : l.includes(E.j) ? E.j : l[0]; };
  const atelier = () => {
    const g = G(), H = g.ordre.filter(humain), j = monJ(), moi = humain(j) && !!g.eq[j], ho = hote(me()), camp = l => l.map(z => `<span>${pion(z)}<b>${esc(name(z))}</b></span>`).join(""), eq = moi ? g.eq[j] : [];
    const o = g.ordre, aff = g.fmt === "multi" ? camp([o[0], o[2]]) + "<em>contre</em>" + camp([o[1], o[3]]) : o.map(z => camp([z])).join("<em>contre</em>");
    const nbo = o.filter(z => !humain(z)).length, joue2 = o.includes(j), att = H.filter(z => !g.ok[z]);
    const f = [["solo", "1 contre 1"], ["double", "En double"], ["multi", "2 contre 2"], ["tous", "Chacun pour soi"]];
    $("arene").innerHTML = `<div class="at"><div class="round"><h2>Prépare ton équipe</h2></div><div class="aff">${aff}</div>
      ${ho ? `<div class="seg fm">${f.map(([k, t]) => `<button data-c="fmt" data-d="${k}" aria-pressed="${k === g.fmt}">${t}</button>`).join("")}</div>` : `<p class="hint">${FMT[g.fmt]}. ${esc(name(0))} choisit le format.</p>`}
      ${ho && (g.fmt === "multi" && g.h > 1 || o.length === 2 && g.h > 2) ? `<button class="lk" data-c="paire">${o.length === 2 ? "Changer qui affronte qui" : "Changer les duos"}</button>` : ""}
      <div class="at2"><div>${!online() && H.length > 1 ? `<div class="seg">${H.map(z => `<button data-c="jou" data-d="${z}" aria-pressed="${z === j}">${esc(name(z))}</button>`).join("")}</div>` : ""}
      ${moi ? `<ul class="eqp">${eq.map((e, i) => { const x = plein(e), on = E.i === i; return `<li class="${on ? "on" : ""}"><button data-c="ed" data-d="${i}" aria-expanded="${on}"><img class="spr" src="${sprite(e.k)}" alt=""><span><b>${esc(x.n)}</b><span class="tys">${PKI.get(e.k).t.map(badge).join("")}</span><small>${x.m.map(nC).join(", ")}</small></span>${icone(x.o)}</button>${on ? editeur(e, x) : ""}</li>`; }).join("")}</ul>` : `<p class="hint">Tu regardes, le combat va commencer.</p>`}</div>
      <div>${ho ? `<div class="sheet"><h3>Réglages</h3>${nbo ? `<p class="lb">Niveau de l'ordi</p><div class="seg">${["Tranquille", "Normal", "Costaud"].map((t, i) => `<button data-c="lvl" data-d="${i}" aria-pressed="${i === g.lvl}">${t}</button>`).join("")}</div>` : ""}<label class="tog sm"><input type="checkbox" data-op="tera"${g.tera ? " checked" : ""}><span>Téracristallisation<small>Une fois par combat, un Pokémon change de type.</small></span></label><label class="tog sm"><input type="checkbox" data-op="niv"${g.niv ? " checked" : ""}><span>Niveaux équilibrés<small>Comme sur Showdown : les Pokémon faibles sont à un niveau plus haut. Sinon, tout le monde est niveau 100.</small></span></label></div>` : ""}
      ${moi && !g.de ? `<div class="sheet"><h3>Mon équipe</h3><div class="duo2"><button class="mini" data-c="tir">Au hasard</button><button class="mini" data-c="garde">Garder celle-ci</button></div>${S.peq ? `<button class="lk" data-c="repr">Reprendre mon équipe gardée</button>` : ""}<details class="info"><summary>Coller une équipe Showdown</summary><textarea class="field" rows="5" data-sd placeholder="Garchomp @ Rocky Helmet…" aria-label="Équipe au format Showdown"></textarea><div class="duo2"><button class="mini" data-c="colle">Prendre cette équipe</button><button class="mini" data-c="copie">Copier la mienne</button></div><p class="ko" role="status"></p></details></div>` : ""}</div></div>
      <div class="bar"><p class="hint">${online() && att.length < H.length ? "En attente de " + esc(X.and(att.map(name))) + "." : g.note || ""}</p>${joue2 && moi || !online() ? `<button class="go${g.ok[j] ? " alt" : ""}" data-c="pret">${online() ? g.ok[j] ? "Prêt ! Toucher pour annuler" : "Je suis prêt" : "Au combat !"}</button>` : ""}</div></div>`;
  };

  const change = (i, d) => act("f", ["mon", [monJ(), i, d]]);
  $("arene").addEventListener("click", e => {
    const b = e.target.closest("[data-c]"), g = G();
    if (!b || !g) { if (CB && CB.joue && e.target.closest(".ar") && CB.reveil) CB.reveil(); return; }
    const k = b.dataset.c, d = b.dataset.d;
    if (g.phase === "equipe") {
      const j = monJ(), x = E.i >= 0 && g.eq[j] && g.eq[j][E.i] && plein(g.eq[j][E.i]), ko = b.closest(".sheet") && b.closest(".sheet").querySelector(".ko");
      if (k === "fmt" || k === "paire") return act("f", [k, d]);
      if (k === "lvl") return act("f", ["opt", { lvl: +d }]);
      if (k === "jou") { E = { j: +d, i: -1, c: -1 }; return atelier(); }
      if (k === "ed") { E = { ...E, i: E.i === +d ? -1 : +d, c: -1, q: "" }; return atelier(); }
      if (k === "slot") { E.c = E.c === +d ? -1 : +d; E.q = ""; return atelier(); }
      if (k === "set") { E.c = -1; return change(E.i, { s: +d }); }
      if (k === "mets") { const m = x.m.slice(); m[E.c] = d; E.c = -1; return change(E.i, { m }); }
      if (k === "tir") { E.i = -1; return act("f", ["tir", [j]]); }
      if (k === "garde") { S.peq = g.eq[j]; save(); b.textContent = "Gardée !"; return; }
      if (k === "repr") { E.i = -1; return act("f", ["colle", [j, S.peq]]); }
      if (k === "colle") { const l = importe($("arene").querySelector("[data-sd]").value); if (!l.length) { ko.textContent = "Je ne reconnais aucun Pokémon là-dedans. Colle l'export de Showdown tel quel."; return; } E.i = -1; return act("f", ["colle", [j, l]]); }
      if (k === "copie") { const t = $("arene").querySelector("[data-sd]"); t.value = exporte(g.eq[j]); t.select(); if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(() => { ko.textContent = "Copiée !"; }).catch(() => {}); return; }
      if (k === "pret") { E.i = -1; return act("f", ["pret", j]); }
      return;
    }
    const i = choix ? choix.i : tour();
    if (k === "zik" || k === "son" || k === "vit") { const z = { zik: "pzik", son: "pson", vit: "pvit" }[k]; S[z] = !S[z]; save(); outils(); return musique(); }
    if (k === "passe") { CB.vite = true; if (CB.reveil) CB.reveil(); return; }
    if (k === "fi") { const z = b.dataset.pl || ""; dessus = dessus === z ? "" : z; return panneau(); }
    if (k === "ff") { const z = online() ? cote() : tour(); if (z !== undefined && z >= 0 && confirm(G().fmt === "multi" ? "Abandonner ? Ton duo perd le combat." : "Abandonner le combat ?")) act("f", ["ff", null, z]); return; }
    if (k === "auto") return act("f", ["auto", null, +d]);
    if (k === "annule") { CB.envoi = null; return act("f", ["annule", null, cote()]); }
    if (k === "rev" || k === "ret" || k === "fini") return act("f", [k, null]);
    if (CB.joue || i === undefined) return;
    if (k === "main") { CB.main = +d; choix = null; return panneau(); }
    if (!choix) return panneau();
    if (k === "prem") { choix.t.push(+d); const s = CB.b.sides[i]; if (choix.t.length < Math.min(s.active.length, s.pokemon.length)) return panneau(); return envoie(i, "team " + choix.t.concat(s.pokemon.map((_, z) => z).filter(z => !choix.t.includes(z))).map(z => z + 1).join("")); }
    if (k === "det") { S.pdet = !S.pdet; save(); return panneau(); }
    if (k === "gim") { choix.g = choix.g === d ? "" : d; return panneau(); }
    if (k === "recu") { if (choix.m !== null) choix.m = null; else { while (choix.l.length && choix.l[choix.l.length - 1] === "pass") choix.l.pop(); choix.l.pop(); } return panneau(); }
    if (k === "sw") { choix.l.push("switch " + (+d + 1)); return avanceChoix(i); }
    const p = CB.b.sides[i].active[choix.l.length], a = CB.b.sides[i].activeRequest.active[choix.l.length], fini = (m, c) => { choix.l.push("move " + (m + 1) + (c ? " " + (c > 0 ? "+" + c : c) : "") + (choix.g ? " " + choix.g : "")); avanceChoix(i); };
    if (k === "cp") { const c = cibles(CB.b, p, a.moves[+d].target); if (c.length > 1) { choix.m = +d; return panneau(); } return fini(+d, c[0]); }
    if (k === "cib") return fini(choix.m, +d);
  });
  $("arene").addEventListener("change", e => {
    const c = e.target.closest("[data-ch]"), o = e.target.closest("[data-op]");
    if (o) return act("f", ["opt", { [o.dataset.op]: o.checked }]);
    if (!c) return;
    const k = c.dataset.ch;
    change(E.i, { [k]: k === "c" ? c.checked : k === "r" || k === "t" ? +c.value : c.value });
  });
  $("arene").addEventListener("input", e => { if (e.target.dataset.q === undefined) return; E.q = e.target.value; const x = G().eq[monJ()][E.i]; $("arene").querySelector(".lcp").innerHTML = listeCp(x, plein(x)); });
  $("arene").addEventListener("submit", e => {
    e.preventDefault();
    const i = e.target.querySelector("input"), d = quiEst(i.value), ex = PK.find(p => X.mou(p.n) === X.mou(i.value));
    if (!d && !ex) { e.target.nextElementSibling.textContent = "« " + i.value.trim() + " » : je ne connais pas ce Pokémon."; return i.select(); }
    act("f", ["pk", [monJ(), E.i, ex ? ex.id : d]]);
  });
  document.addEventListener("keydown", e => {
    if (X.vue() !== "arene" || !CB || CB.joue || !/^[1-4]$/.test(e.key) || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    const b = $("arene").querySelectorAll('.pan [data-c="cp"]')[e.key - 1];
    if (b && !b.disabled) b.click();
  });

  return {
    agit,
    calme: musique,
    peint() {
      const g = G();
      if (g.phase === "equipe") {
        etatG = "";
        if (CB) CB.mort = true;
        CB = null; musique();
        return atelier();
      }
      suit();
      if (etatG !== g.cid) { etatG = g.cid; dessus = ""; dresse(); musique(); }
      else if (!CB.joue) outils();
      if (CB.q.length) joue(); else if (!CB.joue) panneau();
    },
    bilan() {
      const g = G(), k = g.kos || {};
      return g.ordre.map((j, i) => `<div class="team"><div class="th">${pion(j)}<div><b>${esc(name(j))}</b></div></div><ul>${g.eq[j].map((e, z) => `<li><img class="spr" src="${sprite(e.k)}" alt=""><span>${esc(PKI.get(e.k).n)}<small>${plein(e).m.map(nC).join(", ")}</small></span><b>${k[i + "-" + z] ? k[i + "-" + z] + " K.O." : ""}</b></li>`).join("")}</ul></div>`).join("");
    },
    test: { cb: () => CB, apprend, tour, combos, ordi, importe, exporte, plein, stats, C, T, O, P }
  };
};
