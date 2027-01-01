window.MODES = Y => {
  const { catI, X, Dex, toID, P, TI, SACO, CI, NPS, REG, tire, apprend, plein, moteurMon, pkDe, vraie, de1, nC, nT, nO, ti, TYX, TYE, rond, gros, art, icone, hote, humain, demarre, cb, gagnants, reglo, bruit, tyr } = Y;
  const { $, esc, rand, shuffle, S, save, PK, PKI, sprite, name, pion, commit, act, win, online, me, total } = X, G = () => X.G, SD = "https://play.pokemonshowdown.com/";
  const mega = p => /[mz]/.test(p.c), esp = p => Dex.species.get(P.get(p.id).vrai), EV = ["hp", "atk", "def", "spa", "spd", "spe"];

  const REGLES = {
    roul: ["Roulette", "À la fin de chaque tour, il se passe un truc. Personne ne sait quoi.", 1],
    metro: ["Métronome", "Une seule attaque pour tout le monde, et elle fait n'importe quoi.", 0, "coups"],
    chaos: ["Attaques au hasard", "Quatre nouvelles attaques à chaque tour.", 1, "coups"],
    hack: ["Hackmons", "N'importe quel talent et n'importe quelles attaques sur n'importe qui.", 0],
    fusion: ["Fusions", "Deux Pokémon collés ensemble : la tête de l'un, les jambes de l'autre.", 0],
    pv1: ["Un seul PV", "Le premier qui touche a gagné.", 1],
    inv: ["Types inversés", "Le Feu craint la Plante, et tout le reste pareil.", 1],
    tail: ["Géants et nains", "Du niveau 40 au niveau 160, et la taille qui va avec.", 0],
    types: ["Types au hasard", "Un Magicarpe Dragon et Acier, ça peut arriver.", 0],
    stats: ["Stats mélangées", "Les six stats changent de place. Le mur devient un canon.", 0],
    meteo: ["Météo folle", "Le temps et le terrain changent à chaque tour.", 1],
    bombe: ["K.O. explosifs", "Un Pokémon qui tombe emporte un quart des PV d'en face.", 1],
    crit: ["Tout est critique", "Chaque coup porté est un coup critique.", 1],
    lent: ["Monde à l'envers", "Les plus lents jouent en premier, tout le combat.", 1, "ordre"],
    pile: ["Pile ou face", "La vitesse ne sert plus à rien : l'ordre est tiré au sort à chaque tour.", 1, "ordre"],
    des: ["Dés pipés", "Un dé à chaque coup : de quatre fois moins à trois fois plus de dégâts.", 1],
    rafale: ["Rafales", "Chaque attaque frappe entre deux et cinq fois, un peu moins fort.", 1],
    patate: ["Patate chaude", "Quelqu'un tient une bombe. Touche un adversaire pour la lui refiler avant qu'elle pète.", 1],
    russe: ["Roulette russe", "Un tir à la fin de chaque tour. Une balle, six chambres, une seule victime.", 1],
    chaise: ["Chaises musicales", "À la fin du tour, tout le monde rentre et quelqu'un d'autre prend la place.", 1],
    meta: ["Métamorphoses", "À la fin du tour, chacun devient un autre Pokémon, avec ses attaques.", 1, "coups"],
    talent: ["Talents tournants", "Un nouveau talent pour chacun à la fin de chaque tour.", 1],
    colis: ["Colis surprise", "Un nouvel objet pour chacun à la fin de chaque tour.", 1],
    butin: ["Butin", "Un K.O. rapporte une attaque volée au vaincu, jusqu'à six.", 1, "coups"],
    neige: ["Boule de neige", "Chaque K.O. fait monter toutes les stats du vainqueur.", 1],
    remonte: ["Remontada", "Plus ton équipe est en retard, plus elle tape fort.", 1],
    vamp: ["Vampires", "Chaque attaque rend la moitié de ce qu'elle enlève.", 1],
    zone: ["La zone", "À partir du quatrième tour, tout le monde perd des PV. De plus en plus.", 1],
    cache: ["Attaques cachées", "Tu ne vois le nom d'une attaque qu'après l'avoir lancée.", 0]
  };
  const COUPES = {
    tout: ["Tout le monde", "Six Pokémon au hasard, niveaux équilibrés.", 151], leg: ["Légendaires", "Que des dieux, dans les deux camps.", 383], mega: ["Tous méga", "Six Méga-Évolutions par équipe.", 10034], mono: ["Un seul type", "Chaque équipe tire son type.", 700], clone: ["Clones", "Tout le monde a six fois le même.", 132], bebe: ["Bébés", "Ceux qui n'ont pas encore évolué.", 175], nuls: ["Les nuls", "Les pires stats du Pokédex.", 191], magi: ["Magicarpe", "Six Magicarpe, avec des attaques volées ailleurs.", 129],
    vrac: ["Le vrac", "De Magicarpe à Arceus, tous au même niveau. Aucune justice.", 493], epoq: ["Voyage dans le temps", "Chaque Pokémon arrive avec son équipement d'une génération différente.", 251], miroir: ["Miroir", "Les deux camps ont exactement la même équipe.", 122], champ: ["Champions", "L'équipe d'un grand dresseur, tirée au sort.", 445], start: ["Starters", "Que des starters, tous évolués.", 257], lourd: ["Poids lourds", "Deux cents kilos minimum.", 143], mini: ["Minuscules", "Cinquante centimètres maximum.", 778],
    g1: ["Génération 1", "Rouge et Bleu.", 6], g2: ["Génération 2", "Or et Argent.", 249], g3: ["Génération 3", "Rubis et Saphir.", 384], g4: ["Génération 4", "Diamant et Perle.", 445], g5: ["Génération 5", "Noir et Blanc.", 643], g6: ["Génération 6", "X et Y.", 658], g7: ["Génération 7", "Soleil et Lune.", 791], g8: ["Génération 8", "Épée et Bouclier.", 887], g9: ["Génération 9", "Écarlate et Violet.", 1007]
  };
  const vieux = c => /^g\d$/.test(c), pools = {}, BAN = "struggle sketch celebrate holdhands happyhour revivalblessing batonpass shedtail teleport allyswitch".split(" ");
  const pool = d => pools[d.gen] = pools[d.gen] || CI.filter(m => { const M = d.moves.get(m); return M.exists && M.gen <= d.gen && !M.isZ && !M.isMax && !BAN.includes(m) && !/^hiddenpower./.test(m); });
  const quatre = (d, tir) => { const l = pool(d), f = l.filter(m => vraie(d.moves.get(m))), r = []; while (r.length < 4) { const m = tir(r.length < 3 ? f : l); if (!r.includes(m)) r.push(m); } return r; };

  const regle = (k, o) => { Dex.data.Rulesets["mimik" + k] = { effectType: "Rule", name: "mimik" + k, ...o }; };
  const vifs = b => b.getAllActive().filter(p => p.hp > 0), dire = (b, t, d) => b.add("-message", "mimik:" + t + ":" + d);
  regle("espece", {
    onBegin() { this.getAllPokemon().forEach(p => { if (!p.set.mo) return; p.maxhp = 0; p.setSpecies(p.baseSpecies); p.baseTypes = p.types.slice(); }); },
    onModifySpeciesPriority: 2,
    onModifySpecies(s, t) { const o = t && t.set && t.set.mo; if (!o || t.mkmeta && t.mkmeta === s.id) return; const n = this.dex.deepClone(s); if (o.s) n.baseStats = { ...o.s }; if (o.v) n.baseStats = Object.fromEntries(EV.map((k, i) => [k, n.baseStats[k] === 1 ? 1 : Math.round(n.baseStats[k] * o.v[i])])); if (o.t) n.types = o.t.slice(); return n; }
  });
  regle("inv", { onNegateImmunity: false, onEffectivenessPriority: 1, onEffectiveness(m, c, t, M) { if (M && !this.dex.getImmunity(M, t)) return 1; if (m) return -m; } });
  regle("pv1", { onBegin() { this.getAllPokemon().forEach(p => { p.baseMaxhp = p.maxhp = p.hp = 1; }); } });
  regle("crit", { onModifyCritRatio() { return 5; } });
  regle("bombe", { onFaint(t) { t.foes().forEach(p => { if (p.hp > 0) this.damage(Math.max(1, Math.floor(p.baseMaxhp / 4)), p, t, this.dex.conditions.get("mimikbombe")); }); } });
  regle("lent", { onBattleStart() { this.field.addPseudoWeather("trickroom", this.sides[0].pokemon[0], this.dex.conditions.get("mimiklent")); if (this.field.pseudoWeather.trickroom) this.field.pseudoWeather.trickroom.duration = 0; } });
  regle("meteo", { onFieldResidualOrder: 29, onFieldResidual() {
    const w = ["raindance", "sunnyday", "sandstorm", this.gen > 8 ? "snowscape" : "hail", ...(this.gen > 5 ? ["primordialsea", "desolateland", "deltastream"] : [])].filter(x => this.field.weather !== x && this.dex.conditions.get(x).exists);
    this.field.clearWeather(); this.field.setWeather(this.sample(w), this.sides[0].active[0], this.dex.conditions.get("mimikmeteo"));
    if (this.gen > 6 && this.randomChance(1, 2)) this.field.setTerrain(this.sample(["electricterrain", "grassyterrain", "mistyterrain", "psychicterrain"]), this.sides[0].active[0], this.dex.conditions.get("mimikmeteo"));
  } });
  regle("chaos", { onFieldResidualOrder: 30, onFieldResidual() {
    vifs(this).forEach(p => {
      if (["twoturnmove", "lockedmove", "mustrecharge", "bide", "uproar", "rollout", "iceball"].some(v => p.volatiles[v])) return;
      ["choicelock", "encore", "disable", "torment", "taunt"].forEach(v => p.removeVolatile(v));
      p.moveSlots = quatre(this.dex, l => this.sample(l)).map(m => slot(this.dex, m));
      p.baseMoveSlots = p.moveSlots.slice();
    });
  } });
  const ROUE = [
    ["Pause goûter", "Tout le monde récupère la moitié de ses PV.", b => vifs(b).forEach(p => b.heal(p.baseMaxhp / 2, p, p, null))],
    ["Météorite", "Un quart des PV en moins pour tout le monde.", b => vifs(b).forEach(p => b.damage(Math.max(1, p.baseMaxhp / 4), p, p, b.dex.conditions.get("mimikmeteorite")))],
    ["Salle de muscu", "Une stat au hasard monte de deux crans.", b => vifs(b).forEach(p => b.boost({ [b.sample(["atk", "def", "spa", "spd", "spe"])]: 2 }, p, p, null))],
    ["Gueule de bois", "Une stat au hasard s'effondre.", b => vifs(b).forEach(p => b.boost({ [b.sample(["atk", "def", "spa", "spd", "spe"])]: -2 }, p, p, null))],
    ["Rhume des foins", "Quelqu'un tombe malade.", b => { const l = vifs(b).filter(p => !p.status); if (l.length) b.sample(l).trySetStatus(b.sample(["brn", "par", "psn", "slp"])); }],
    ["Partage", "Les PV sont mis en commun.", b => { const l = vifs(b), m = l.reduce((a, p) => a + p.hp / p.maxhp, 0) / l.length; l.forEach(p => { p.sethp(Math.max(1, Math.round(m * p.maxhp))); b.add("-sethp", p, p.getHealth); }); }],
    ["Vases communicants", "Les PV sont échangés.", b => { const l = vifs(b), v = l.map(p => p.hp / p.maxhp); l.forEach((p, i) => { p.sethp(Math.max(1, Math.round(v[(i + 1) % l.length] * p.maxhp))); b.add("-sethp", p, p.getHealth); }); }],
    ["Crise d'identité", "Tout le monde change de type.", b => vifs(b).forEach(p => { const t = b.sample(b.dex.types.names().filter(x => x !== "Stellar")); if (p.setType(t)) b.add("-start", p, "typechange", t); })],
    ["Grand ménage", "Tous les changements de stats disparaissent.", b => { b.add("-clearallboost"); vifs(b).forEach(p => p.clearBoosts()); }],
    ["Sens dessus dessous", "Les plus lents passent devant.", b => b.field.addPseudoWeather("trickroom", b.sides[0].active[0], b.dex.conditions.get("mimikroul"))],
    ["Jumeaux", "Quelqu'un copie celui d'en face.", b => { const l = vifs(b); if (!l.length) return; const p = b.sample(l), q = l.find(z => z.side !== p.side); if (q && !p.transformed && !q.transformed) p.transformInto(q); }],
    ["Dernière chance", "Celui qui a le moins de PV se réveille d'un coup.", b => { const l = vifs(b).sort((x, y) => x.hp / x.maxhp - y.hp / y.maxhp); if (l[0]) b.boost({ atk: 1, spa: 1, spe: 1 }, l[0], l[0], null); }],
    ["Une journée normale", "Il ne se passe rien. Pour l'instant.", () => {}]
  ];
  regle("roul", { onFieldResidualOrder: 28, onFieldResidual() { const [t, d, f] = this.sample(ROUE.filter(([x]) => !(this.gen < 2 && x === "Crise d'identité" || this.gen < 4 && x === "Sens dessus dessous" || genre(this) === "raid" && ["Partage", "Vases communicants"].includes(x)))); dire(this, t, d); f(this); } });

  const nomP = p => pkDe(p.species.id).n, camp3 = b => genre(b) === "raid" ? 3 : 9;
  const slot = (d, m) => { const M = d.moves.get(m), n = M.noPPBoosts ? M.pp : Math.floor(M.pp * 8 / 5); return { move: M.name, id: M.id, pp: n, maxpp: n, target: M.target, disabled: false, disabledSource: "", used: false }; };
  const occupe = p => ["twoturnmove", "lockedmove", "mustrecharge", "bide", "uproar", "rollout", "iceball"].some(v => p.volatiles[v]);
  regle("pile", { onFractionalPriority() { return this.random(1, 90) / 100; } });
  regle("des", { onModifyDamage() { const k = this.sample([[1, 4], [1, 2], [1, 2], [1, 1], [3, 2], [3, 2], [2, 1], [3, 1]]); if (k[0] !== k[1]) this.add("-message", "mimik=" + { 25: "×¼", 50: "×½", 150: "×1,5", 200: "×2", 300: "×3" }[k[0] / k[1] * 100]); return this.chainModify(k[0] / k[1]); } });
  regle("rafale", { onModifyMovePriority: -5, onModifyMove(m) { if (m.category === "Status" || m.multihit || m.selfdestruct || m.damage || m.damageCallback || m.ohko || m.basePower < 20 || m.flags.futuremove) return; m.multihit = [2, 5]; m.basePower = Math.round(m.basePower * .42); } });
  regle("vamp", { onModifyMove(m) { if (m.category !== "Status" && !m.drain) m.drain = [1, 2]; } });
  regle("neige", { onFaint(t, s) { if (s && s !== t && s.hp > 0 && s.side !== t.side) this.boost({ atk: 1, def: 1, spa: 1, spd: 1, spe: 1 }, s, s, null); } });
  regle("remonte", { onModifyDamage(d, s, t) { if (!s || !t || s.side.n >= camp3(this)) return; const k = t.side.pokemonLeft - s.side.pokemonLeft; if (k > 0) return this.chainModify(1 + k * .3); } });
  regle("butin", { onFaint(t, s) {
    if (!s || s === t || !(s.hp > 0) || s.side === t.side || s.transformed || s.moveSlots.length > 5) return;
    const l = t.baseMoveSlots.map(z => z.id).filter(m => !s.moveSlots.some(z => z.id === m) && !["struggle", "metronome"].includes(m));
    if (!l.length) return;
    const z = slot(this.dex, this.sample(l));
    s.moveSlots = s.moveSlots.concat(z); s.baseMoveSlots = s.baseMoveSlots.concat(z);
    dire(this, "Butin", nomP(s) + " vole " + nC(z.id) + " à " + nomP(t) + ".");
  } });
  regle("talent", { onFieldResidualOrder: 30, onFieldResidual() {
    const l = TI.filter(t => { const a = this.dex.abilities.get(t); return a.exists && a.gen <= this.gen && !["noability", "wonderguard", "truant", "slowstart", "defeatist", "zenmode", "imposter", "illusion", "commander", "battlebond"].includes(t); });
    if (l.length) vifs(this).forEach(p => { if (p.side.n < camp3(this)) p.setAbility(this.sample(l), p); });
  } });
  regle("colis", { onFieldResidualOrder: 30, onFieldResidual() {
    const l = SACO.filter(o => { const x = this.dex.items.get(o); return x.exists && x.gen <= this.gen; });
    if (l.length) vifs(this).forEach(p => { if (p.side.n >= camp3(this)) return; p.removeVolatile("choicelock"); const o = this.dex.items.get(this.sample(l)); p.item = ""; if (p.setItem(o.id)) this.add("-item", p, o.name, "[from] move: Trick"); });
  } });
  regle("chaise", { onFieldResidualOrder: 31, onFieldResidual() { this.sides.forEach(s => { if (s.n < camp3(this)) s.active.forEach((p, i) => { if (p && p.hp > 0 && !occupe(p)) this.actions.dragIn(s, i); }); }); } });
  regle("zone", { onFieldResidualOrder: 27, onFieldResidual() {
    if (this.turn < 4) return;
    if (this.turn === 4) dire(this, "La zone", "Elle se referme. Il va falloir finir vite.");
    vifs(this).forEach(p => this.damage(Math.max(1, Math.floor(p.baseMaxhp * Math.min(8, this.turn - 3) / 16)), p, p, this.dex.conditions.get("mimikzone")));
  } });
  regle("russe", { onFieldResidualOrder: 26, onFieldResidual() {
    const l = vifs(this).filter(p => p.side.n < camp3(this)), k = this.mkbal = (this.mkbal || 0) + 1;
    if (!l.length) return;
    const p = this.sample(l);
    if (this.random(7 - Math.min(6, k))) return dire(this, "Clic", nomP(p) + " a eu chaud. Il reste " + (6 - k) + " chambre" + (k < 5 ? "s." : "."));
    this.mkbal = 0;
    dire(this, "Bang", "C'est tombé sur " + nomP(p) + ".");
    this.damage(p.maxhp, p, p, this.dex.conditions.get("mimikrusse"));
  } });
  const passe = (b, p) => { b.mkpat.p = p; b.add("-start", p, "mimikpatate"); };
  regle("patate", {
    onFieldResidualOrder: 26,
    onFieldResidual() {
      const l = vifs(this).filter(p => p.side.n < camp3(this)), o = this.mkpat;
      if (!l.length) return;
      if (!o || !o.p) { this.mkpat = { t: this.random(2, 5) }; const p = this.sample(l); dire(this, "Patate chaude", nomP(p) + " tient la bombe. Il doit toucher quelqu'un pour s'en débarrasser."); return passe(this, p); }
      if (!(o.p.hp > 0 && o.p.isActive)) { const q = o.p.side.active.find(z => z && z.hp > 0) || this.sample(l); passe(this, q); }
      if (--o.t > 0) return;
      const p = o.p;
      o.p = null;
      this.add("-end", p, "mimikpatate", "[silent]");
      dire(this, "Boum", "La bombe explose sur " + nomP(p) + ".");
      this.damage(Math.ceil(p.baseMaxhp * .6), p, p, this.dex.conditions.get("mimikpatate"));
    },
    onDamagingHit(d, t, s) { const o = this.mkpat; if (!o || !o.p || o.p !== s || t === s || !(t.hp > 0) || t.side === s.side || t.side.n >= camp3(this)) return; this.add("-end", s, "mimikpatate", "[silent]"); passe(this, t); },
    onSwitchIn(p) { const o = this.mkpat; if (o && o.p && !(o.p.hp > 0 && o.p.isActive) && o.p.side === p.side) passe(this, p); }
  });
  let formes;
  regle("meta", { onFieldResidualOrder: 30, onFieldResidual() {
    formes = formes || {};
    const l = formes[this.gen] = formes[this.gen] || PK.filter(p => { const s = this.dex.species.get(P.get(p.id).vrai); return !mega(p) && total(p) > 420 && s.exists && s.gen <= this.gen && NPS.get(s.id) && !/Zygarde|Terapagos|Palafin|Aegislash|Wishiwashi/.test(s.name); });
    vifs(this).forEach(p => {
      if (occupe(p) || p.side.n >= camp3(this)) return;
      const q = this.sample(l), s = this.dex.species.get(P.get(q.id).vrai), a = apprend(q.id).filter(m => { const M = this.dex.moves.get(m); return M.exists && M.gen <= this.gen && !BAN.includes(m); }), f = a.filter(m => vraie(this.dex.moves.get(m))), r = [];
      if (!f.length) return;
      ["choicelock", "encore", "disable", "torment", "taunt", "substitute"].forEach(v => p.removeVolatile(v));
      p.mkmeta = s.id;
      p.formeChange(s, this.effect, false);
      if (this.gen < 3) this.add("-formechange", p, s.name);
      if (this.gen > 2) p.ability = this.dex.toID(s.abilities[0]);
      const st = f.filter(m => s.types.includes(this.dex.moves.get(m).type));
      for (let i = 0; i < 40 && r.length < Math.min(4, a.length); i++) { const m = this.sample(!r.length && st.length ? st : r.length < 3 ? f : a); if (!r.includes(m)) r.push(m); }
      p.moveSlots = r.map(m => slot(this.dex, m));
    });
  } });

  const genre = b => { const m = /mode(chasse|raid)/.exec(b.format.id); return m ? m[1] : ""; };
  const proie = s => { for (let k = 1; k < 4; k++) { const q = s.battle.sides[(s.n + k) % 4]; if (q.pokemonLeft) return q; } return s; };
  const face = s => { const k = genre(s.battle), l = s.battle.sides; return k === "chasse" ? [proie(s)] : k !== "raid" ? null : s.n === 3 ? l.slice(0, 3) : [l[3]]; };
  let greffe = b => {
    greffe = () => {};
    const A = Object.getPrototypeOf(b.sides[0]), B = Object.getPrototypeOf(b.sides[0].pokemon[0]), a = { ...Object.fromEntries(["foes", "foeSidesWithConditions", "foePokemonLeft", "activeTeam", "hasAlly"].map(k => [k, A[k]])) }, ami = B.isAlly;
    const meute = s => genre(s.battle) === "raid" && s.n < 3;
    A.foes = function (t) { const l = face(this); return l ? l.map(s => s.active[0]).filter(p => p && p.side !== this && (t || !!p.hp)) : a.foes.call(this, t); };
    A.foeSidesWithConditions = function () { return face(this) || a.foeSidesWithConditions.call(this); };
    A.foePokemonLeft = function () { return genre(this.battle) === "raid" ? face(this).reduce((n, s) => n + s.pokemonLeft, 0) : a.foePokemonLeft.call(this); };
    A.activeTeam = function () { return meute(this) ? this.battle.sides.slice(0, 3).map(s => s.active[0]) : a.activeTeam.call(this); };
    A.hasAlly = function (p) { return meute(this) ? p.side.n < 3 : a.hasAlly.call(this, p); };
    B.isAlly = function (p) { return !!p && meute(this.side) ? p.side.n < 3 : ami.call(this, p); };
  };
  regle("chasse", { onBegin() { greffe(this); } });
  regle("royal", {
    onDamagingHit(d, t, s) { if (s && s.side !== t.side) t.side.mkpar = s.side.n; },
    onSwitchIn(p) { p.side.mkpar = -1; },
    onFaint(t, s) { const n = s && s.side !== t.side ? s.side.n : t.side.mkpar, q = n >= 0 && this.sides[n]; if (q) q.mkko = (q.mkko || 0) + 1; }
  });
  const chef = p => p && p.side.n === 3, TENACE = "superfang ruination naturesmadness guardianofalola endeavor painsplit destinybond".split(" ");
  regle("raid", {
    onBegin() { greffe(this); this.sides[3].pokemon.forEach(p => { p.mkx = p.set.mkx || 9; p.maxhp = p.baseMaxhp = p.hp = Math.round(p.maxhp * p.mkx); }); this.sides[3].mkph = 0; this.sides[3].mkbou = 0; [0, 1, 2].forEach(i => this.sides[i].foe = this.sides[3]); },
    onModifyMovePriority: -9,
    onModifyMove(m, p) { if (chef(p) ? ["normal", "any", "adjacentFoe", "randomNormal"].includes(m.target) : m.target === "allAdjacent") m.target = "allAdjacentFoes"; },
    onDamage(d, t, s, e) { if (chef(t) && e && e.effectType !== "Move" && e.id !== "recoil") return Math.max(1, Math.round(d / t.mkx)); },
    onTryHeal(d, t, s, e) { if (chef(t) && !(e && ["drain", "leechseed"].includes(e.id))) return Math.max(1, Math.round(d / t.mkx * 2)); },
    onTryHit(t, s, m) { if (chef(t) && s !== t && (m.ohko || TENACE.includes(m.id))) { this.add("-immune", t); return null; } },
    onTryAddVolatile(v, t) { if (chef(t) && ["flinch", "perishsong", "destinybond"].includes(v.id)) return null; },
    onModifyDamage(d, s, t) { if (chef(t) && t.side.mkbou) return this.chainModify(.5); },
    onFieldResidualOrder: 29,
    onFieldResidual() {
      const c = this.sides[3], p = c.active[0];
      if (!p || !p.hp) return;
      if (c.mkbou && !--c.mkbou) dire(this, "Bouclier brisé", "Le boss encaisse de nouveau tout.");
      const v = p.hp / p.maxhp, k = v < .33 ? 2 : v < .66 ? 1 : 0;
      if (k <= c.mkph) return;
      c.mkph = k;
      dire(this, k < 2 ? "Coup de sang" : "Bouclier", k < 2 ? "Le boss se soigne de tout et frappe plus fort." : "Pendant trois tours, le boss encaisse moitié moins.");
      p.cureStatus();
      ["confusion", "leechseed", "taunt", "encore", "disable", "attract", "yawn", "saltcure", "curse", "partiallytrapped"].forEach(z => p.removeVolatile(z));
      const b = {};
      Object.keys(p.boosts).forEach(z => { if (p.boosts[z] < 0) b[z] = -p.boosts[z]; });
      if (Object.keys(b).length) this.boost(b, p, p, null);
      if (k < 2) this.boost({ atk: 1, spa: 1 }, p, p, null); else c.mkbou = 3;
    }
  });

  const JEU = { solo: "singles", double: "doubles", multi: "multi" };
  const formate = g => {
    const n = g.gen || 9, st = n === 9 && !g.tera, r = (g.reg || []).filter(k => REGLES[k] && REGLES[k][2]), mo = g.eq.some(l => l.some(e => e.z && e.z.mo)), gros = g.fmt === "multi" && g.ordre.length > 4 ? g.ordre.length : 0, nom = `[Gen ${n}] Mimik mode ${[g.fmt, gros && "n" + gros, st && "st", mo && "mo", g.rg && "av" + g.rg, g.al && "al", ...r].filter(Boolean).join(" ")}`, id = toID(nom);
    if (!Dex.formats.get(id).exists) Dex.formats.extend([{ name: nom, mod: "gen" + n, gameType: JEU[g.fmt] || "freeforall", ...(gros ? { playerCount: gros } : {}), ruleset: (g.rg === 1 ? REG.filter(x => x !== "Team Preview") : REG).concat(st ? "Terastal Clause" : [], mo ? "mimikespece" : [], g.rg ? "mimikaventure" : [], g.al ? "mimikalpha" : [], r.concat(["royal", "chasse", "raid"].includes(g.fmt) ? g.fmt : []).map(k => "mimik" + k)), section: "Mimik" }]);
    return id;
  };

  const choisit = (f, nb, tous) => { const r = []; for (const p of shuffle(PK.filter(f))) { if (r.length === nb) break; if (!r.some(q => q.d === p.d) && (tous || !mega(p) || !r.some(mega))) r.push(p); } return r.map(p => p.id); };
  const FIL = { tout: p => total(p) > 400, leg: p => /[lf]/.test(p.c) && total(p) > 540 && !mega(p), bebe: p => !esp(p).prevo && esp(p).evos.length > 0, nuls: p => total(p) < 331, mega, vrac: p => !mega(p), miroir: p => total(p) > 400, start: p => /s/.test(p.c) && !mega(p) && !esp(p).evos.length, lourd: p => p.w >= 2000 && !mega(p), mini: p => p.h <= 5 && total(p) > 250 && !mega(p) };
  const complete = l => l.concat(choisit(p => total(p) > 480 && !mega(p) && !l.includes(p.id), 6 - l.length));
  const voy = c => /[aeiouyàâéèêëîïôöûü]/i.test(c || "");
  const fusNom = (a, b) => {
    const c = Math.ceil(a.length * .55), d = Math.floor(b.length * .5);
    for (const i of [0, 1, -1]) for (const j of [0, -1, 1]) if (voy(a[c + i - 1]) !== voy(b[d + j]) && /[a-zà-ÿ]/i.test(b[d + j] || "") && c + i > 1) return a.slice(0, c + i) + b.slice(d + j).toLowerCase();
    return a.slice(0, c) + b.slice(d).toLowerCase();
  };
  const equipes = () => {
    const g = G(), c = g.cou, R = k => g.reg.includes(k);
    g.gen = vieux(c) ? +c[1] : 9; g.tera = g.gen === 9; g.niv = !["bebe", "nuls", "magi", "vrac"].includes(c);
    const arme = (n, x, y) => ({ k: pkDe(toID(x.species)).id, z: { species: x.species, moves: x.moves.map(toID), ability: x.ability, item: x.item, level: x.level, shiny: !!x.shiny, gender: x.gender || "", evs: x.evs, ivs: x.ivs, nature: x.nature || "Serious", teraType: x.teraType || TYE[y] } });
    const grands = shuffle(BOSS.filter(b => b[5].length > 4));
    const d = g.gen === 9 ? Dex : Dex.mod("gen" + g.gen), clone = choisit(p => total(p) > 300 && !mega(p), 1)[0], tyx = TYE.slice(0, 18).filter(t => d.types.get(t).exists && !d.types.get(t).isNonstandard);
    g.eq = g.eq.map((_, j) => {
      const y = rand(18);
      let l;
      if (vieux(c)) l = PSIM.auHasard(g.gen, g.fmt === "double", [0, 0, 0, 0].map(() => 1 + rand(65534))).map(x => arme(g.gen, x, y));
      else if (c === "epoq") l = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6).map(n => { for (let e = 0; e < 40; e++) { const r = PSIM.auHasard(n, false, [0, 0, 0, 0].map(() => 1 + rand(65534))).map(x => arme(n, x, y)).find(x => total(PKI.get(x.k)) > 380 && Dex.species.get(x.z.species).exists); if (r) { if (n < 3) { r.z.evs = { hp: 85, atk: 85, def: 85, spa: 85, spd: 85, spe: 85 }; r.z.ivs = {}; r.z.nature = "Serious"; r.z.ability = Dex.species.get(r.z.species).abilities[0]; } r.ep = n; return r; } } return { k: 151, z: moteurMon({ k: 151, v: 0 }, 0) }; });
      else l = (c === "clone" ? Array(6).fill(clone) : c === "magi" ? Array(6).fill(129) : c === "mono" ? choisit(p => p.t.includes(y) && total(p) > 380, 6) : c === "champ" ? complete(grands[j % grands.length][5]) : choisit(FIL[c === "tout" && g.fmt === "raid" && j === g.ordre[3] ? "leg" : c], 6, c === "mega")).map(k => {
        const e = c === "clone" || rand(3) === 0 ? { ...tire(k) } : { k, v: rand(9), c: !rand(20) }, z = moteurMon(e, 0);
        if (c === "mega") { const s = Dex.species.get(P.get(k).vrai); z.species = s.id; z.ability = s.abilities[0]; z.item = de1(SACO); }
        if (c === "magi") z.moves = quatre(d, de1);
        return { k, z };
      });
      return l.map(e => {
        const z = e.z, r = { k: e.k, z }, bs = d.species.get(z.species).baseStats, mo = {};
        delete z.name;
        if (R("fusion")) {
          const p = PK.filter(q => !mega(q) && total(q) > 400 && q.d !== PKI.get(e.k).d && NPS.get(P.get(q.id).vrai) && d.species.get(P.get(q.id).vrai).exists && d.species.get(P.get(q.id).vrai).gen <= d.gen), q = p[rand(p.length)], s = d.species.get(P.get(q.id).vrai), a = d.species.get(z.species).types;
          r.fu = q.id; r.nom = fusNom(PKI.get(PKI.get(e.k).d).n, PKI.get(q.d).n);
          mo.s = Object.fromEntries(EV.map(k => [k, Math.round(["hp", "spa", "spd"].includes(k) ? (2 * bs[k] + s.baseStats[k]) / 3 : (bs[k] + 2 * s.baseStats[k]) / 3)]));
          mo.t = [...new Set([a[0], s.types[1] || s.types[0]])];
          const m = plein({ k: q.id, v: rand(9) }).m.filter(x => d.moves.get(x).gen <= d.gen && !z.moves.includes(x)); z.moves = [...new Set(z.moves.slice(0, 2).concat(m.slice(0, 2), z.moves.slice(2)))].slice(0, 4);
        }
        if (R("types")) mo.t = shuffle(tyx.slice()).slice(0, 1 + rand(2));
        if (R("stats")) { const v = shuffle(Object.values(mo.s || bs)); mo.s = Object.fromEntries(EV.map((k, i) => [k, v[i]])); }
        if (mo.s || mo.t) z.mo = mo;
        if (R("hack")) { z.moves = quatre(d, de1); if (d.gen > 2) z.ability = de1(TI.filter(t => d.abilities.get(t).exists && d.abilities.get(t).gen <= d.gen && t !== "noability")); if (d.gen === 9) z.item = de1(SACO); }
        if (R("chaos")) z.moves = quatre(d, de1);
        if (R("metro")) z.moves = ["metronome"];
        if (R("tail")) z.level = Math.round(40 + 120 * Math.random() ** 1.2);
        if (R("pv1")) { if (toID(z.item) === "focussash") z.item = ""; if (toID(z.ability) === "sturdy") z.ability = "pressure"; }
        return r;
      });
    });
    if (c === "miroir") g.eq = g.eq.map(() => JSON.parse(JSON.stringify(g.eq[0])));
  };

  let vu = 0, tourne = 0;
  const seg = (k, l, v) => `<div class="seg">${l.map(([x, t]) => `<button data-c="${k}" data-d="${x}" aria-pressed="${String(x) === String(v)}">${t}</button>`).join("")}</div>`;
  const rouleaux = g => [[COUPES[g.cou][0], COUPES[g.cou][2]], ...[0, 1, 2].map(i => g.reg[i] ? [REGLES[g.reg[i]][0]] : ["Rien"])];
  const ecranFou = () => {
    const g = G(), ho = hote(me()), H = g.ordre.filter(humain), att = H.filter(z => !g.ok[z]), moi = online() ? g.ok[me()] : false, rl = rouleaux(g), nbo = g.ordre.some(z => !humain(z)), pl = g.reg.length > 3 ? g.reg.slice(3).map(k => REGLES[k][0]).join(", ") : "";
    const tuile = k => `<button class="cou" data-c="cou" data-d="${k}" aria-pressed="${g.cou === k}"${ho ? "" : " disabled"}><img src="${sprite(COUPES[k][2])}" alt=""><b>${COUPES[k][0]}</b><small>${COUPES[k][1]}</small></button>`;
    const camp = l => l.map(z => `<span>${pion(z)}<b>${esc(name(z))}</b></span>`).join(""), o = g.ordre, aff = Y.affiche(camp);
    const page = `<div class="at fou"><div class="round"><h2>${g.ser ? "La série" : "Combats délirants"}</h2>${g.ser ? `<p class="mnc">${esc(manche(g))}</p>` : ""}</div><div class="aff">${aff}</div>
      <div class="mch"><div class="rlx">${rl.map(([t, i], z) => `<div class="rl${z ? "" : " un"}"><small>${z ? "Règle" : "Coupe"}</small>${i ? `<img src="${sprite(i)}" alt="">` : ""}<b>${t}</b></div>`).join("")}</div>${pl ? `<p>Et aussi : ${pl}.</p>` : ""}${ho ? `<button class="lev" data-c="roue">Tirer au sort</button>` : ""}</div>
      ${Y.formats()}
      <h3>La série <small>trois Pokémon chacun, et tout est retiré au sort à chaque manche</small></h3>${ho ? seg("ser", [[0, "Un seul combat"], [3, "2 manches gagnantes"], [5, "3 manches gagnantes"]], g.ser || 0) : `<p class="hint">${g.ser ? (g.ser + 1) / 2 + " manches gagnantes" : "Un seul combat"}</p>`}
      <h3>La coupe</h3><div class="cous">${Object.keys(COUPES).filter(k => !vieux(k)).map(tuile).join("")}</div>
      <h3>Par génération <small>sprites, règles et musiques d'époque</small></h3><div class="cous ge">${Object.keys(COUPES).filter(vieux).map(tuile).join("")}</div>
      <h3>Les règles folles <small>autant que tu veux</small></h3><div class="regs">${Object.entries(REGLES).map(([k, r]) => `<button data-c="reg" data-d="${k}" aria-pressed="${g.reg.includes(k)}"${ho ? "" : " disabled"}><b>${r[0]}</b><small>${r[1]}</small></button>`).join("")}</div>
      <h3>La map</h3>${Y.maps()}
      <div class="at2 deux">${nbo && ho ? `<div class="sheet"><h3>Niveau de l'ordi</h3>${seg("lvl", [[0, "Tranquille"], [1, "Normal"], [2, "Costaud"]], g.lvl)}</div>` : ""}${ho ? `<div class="sheet"><h3>De l'aide</h3><label class="tog sm"><input type="checkbox" data-op="deg"${g.deg ? " checked" : ""}><span>Dégâts estimés<small>En restant sur une attaque, on voit à peu près ce qu'elle enlève.</small></span></label></div>` : ""}<div class="sheet son"><h3>Le son</h3>${reglo()}</div></div>
      <div class="bar"><p class="hint">${online() && att.length < H.length ? "En attente de " + esc(X.and(att.map(name))) + "." : g.note || ""}</p>${!online() || H.includes(me()) ? `<button class="go${moi ? " alt" : ""}" data-c="pret">${online() ? moi ? "Prêt ! Toucher pour annuler" : "Je suis prêt" : "Au combat !"}</button>` : ""}</div></div>`;
    if ($("arene").querySelector(".fou")) X.change($("arene"), page); else $("arene").innerHTML = page;
    if (g.rou && g.rou !== vu && !matchMedia("(prefers-reduced-motion:reduce)").matches) anime(g, rl);
    vu = g.rou || 0;
  };
  const anime = (g, rl) => {
    const l = [...$("arene").querySelectorAll(".rl")], id = tourne = g.rou, t0 = performance.now(), noms = [Object.values(COUPES), Object.values(REGLES)];
    l.forEach(x => x.classList.add("va"));
    const pas = () => {
      if (tourne !== id || !l[0].isConnected) return;
      const t = performance.now() - t0;
      let reste = 0;
      l.forEach((x, i) => {
        if (!x.classList.contains("va")) return;
        if (t > 650 + i * 330) { x.classList.remove("va"); x.classList.add("fixe"); x.querySelector("b").textContent = rl[i][0]; if (rl[i][1]) x.querySelector("img").src = sprite(rl[i][1]); bruit("arret"); return; }
        reste = 1;
        const c = noms[i ? 1 : 0], z = c[rand(c.length)];
        x.querySelector("b").textContent = z[0];
        if (!i) x.querySelector("img").src = sprite(z[2]);
      });
      if (!reste) return;
      bruit("crante");
      setTimeout(pas, 75);
    };
    pas();
  };
  const manche = g => { const t = g.ordre.filter(j => (g.pts || {})[j]).sort((a, b) => g.pts[b] - g.pts[a]).map(j => name(j) + " " + g.pts[j]); return "Manche " + ((g.man || 0) + 1) + (t.length ? ". " + t.join(", ") + "." : "."); };
  const agitFou = (k, d, who) => {
    const g = G();
    if (!hote(who)) return;
    if (k === "ser" && [0, 3, 5].includes(+d)) { Object.assign(g, { ser: +d, pts: {}, man: 0, ok: {} }); return commit("arene"); }
    if (k === "cou" && COUPES[d]) { g.cou = d; g.ok = {}; return commit("arene"); }
    if (k === "reg" && REGLES[d]) { const x = REGLES[d][3]; g.reg = g.reg.includes(d) ? g.reg.filter(z => z !== d) : g.reg.filter(z => !x || REGLES[z][3] !== x).concat(d); g.ok = {}; return commit("arene"); }
    if (k === "roue") {
      const l = shuffle(Object.keys(REGLES)).filter((z, i, t) => !REGLES[z][3] || t.findIndex(q => REGLES[q][3] === REGLES[z][3]) === i);
      Object.assign(g, { cou: de1(Object.keys(COUPES)), reg: l.slice(0, 1 + rand(3)), rou: 1 + rand(1e9), ok: {} });
      return commit("arene");
    }
  };

  const BOSS = [
    ["Pierre", "brock", 12, "r-kanto_gym", "canyon", [74, 95], "Le premier badge. Mon Onix va t'écraser."],
    ["Ondine", "misty", 20, "fQagkch0yWU", "abysses", [54, 120, 121], "Tout pour l'attaque, tout pour les types Eau !"],
    ["Major Bob", "ltsurge", 26, "r-kanto_gym", "plage", [100, 25, 26], "L'électricité m'a sauvé pendant la guerre."],
    ["Blanche", "whitney", 30, "fQagkch0yWU", "prairie", [35, 39, 241], "Mon Écrémeuh a déjà fait pleurer des milliers de gamins."],
    ["Mortimer", "morty", 35, "fQagkch0yWU", "cerisiers", [92, 200, 93, 94], "Je vois ce que les autres ne voient pas."],
    ["Norman", "norman", 39, "U730ft9yESk", "desert", [264, 288, 327, 289], "Je ne te ferai aucun cadeau."],
    ["Inezia", "elesa", 43, "gFRw4tSDnjs", "neon", [587, 595, 180, 523], "Prépare-toi à être ébloui."],
    ["Giovanni", "giovanni", 48, "r-kanto_champion", "volcan", [53, 51, 31, 34, 112], "La Team Rocket ne perd jamais."],
    ["N", "n", 54, "O0ajBL15Knk", "distorsion", [565, 567, 584, 571, 644], "Je veux séparer les Pokémon des humains."],
    ["Pierre Rochard", "steven", 60, "UDFWznA_L2k", "cimes", [227, 344, 346, 348, 306, 376], "Montre-moi ce que vous valez, toi et tes Pokémon."],
    ["Amaryllis", "zinnia", 65, "GIn8_Q27WFY", "celeste", [706, 334, 715, 697, 10089], "Le Peuple du Dragon attend ce jour depuis mille ans."],
    ["Cynthia", "cynthia", 72, "rXefFHRgyE0", "cimes", [442, 407, 423, 350, 448, 445], "Je vais t'affronter avec tout ce que j'ai."],
    ["Red", "red", 80, "SYTS2sJWcIs", "aurore", [25, 131, 143, 3, 9, 6], "…"]
  ];
  const DEP = [[1, 152, 252, 387, 495, 650, 722, 810, 906], [4, 155, 255, 390, 498, 653, 725, 813, 909], [7, 158, 258, 393, 501, 656, 728, 816, 912]];
  const evolue = (k, L) => { let s = esp({ id: k }), r = k; for (;;) { const l = s.evos.map(x => Dex.species.get(x)).filter(x => (x.evoLevel || (x.evoType === "useItem" ? 30 : x.evoType === "levelFriendship" ? 24 : 34)) <= L && NPS.has(x.id)); if (!l.length) return r; s = de1(l); r = NPS.get(s.id).id; } };
  const lignee = k => { let s = esp({ id: k }); while (s.prevo) s = Dex.species.get(s.prevo); return s.id; };
  const SOUT = "swordsdance calmmind nastyplot dragondance bulkup recover roost synthesis moonlight morningsun softboiled slackoff thunderwave willowisp toxic leechseed sleeppowder hypnosis stealthrock agility growth howl screech confuseray sandattack smokescreen".split(" ");
  const coups = (k, L, av, s = PKI.get(k).s, ty = esp({ id: k }).types) => {
    const cap = 45 + L * 1.1, l = apprend(k).map(m => Dex.moves.get(m)).filter(M => M.category !== "Status" && M.basePower && M.basePower * (M.multihit ? 3 : 1) <= cap && !M.flags.charge && !M.flags.recharge && !M.selfdestruct && !M.flags.futuremove && !["lastresort", "dreameater", "belch", "focuspunch", "steelroller", "synchronoise", "fakeout", "firstimpression", "terablast"].includes(M.id));
    const v = new Map(l.map(M => [M.id, M.basePower * (M.multihit ? 3 : 1) * (M.accuracy === true ? 1 : M.accuracy / 100) * (ty.includes(M.type) ? 1.6 : 1) * s[M.category === "Physical" ? 1 : 3] * ((av || []).includes(M.id) ? 1.18 : .85 + Math.random() * .3)])), r = [], pris = new Set();
    l.sort((a, b) => v.get(b.id) - v.get(a.id)).forEach(M => { if (r.length < 3 && !pris.has(M.type)) { r.push(M.id); pris.add(M.type); } });
    const st = apprend(k).filter(m => SOUT.includes(m) && !r.includes(m)), q = l.filter(M => !r.includes(M.id)).map(M => M.id);
    const der = (av || []).find(m => st.includes(m)) || (st.length && rand(3) ? de1(st) : q[0]);
    if (der) r.push(der);
    if (!r.length) r.push(...apprend(k).slice(0, 4));
    return r.length ? r : ["tackle"];
  };
  const mon = (k, L) => ({ k, m: coups(k, L), a: de1(P.get(k).tal), o: "", c: !rand(12), lv: L });
  const niv = z => BOSS[z.e][2];
  const neuf = () => ({ e: 0, t: [], m: [], ph: "depart", r: 0, j: 0, mb: 0, msg: "", ch: DEP.map(l => de1(l)), per: Array(G().h).fill(0) });
  const route = z => {
    const L = niv(z), eu = z.t.concat(z.m).map(x => lignee(x.k)), r = [];
    for (let i = 0; r.length < 3 && i < 900; i++) {
      const p = PK[rand(PK.length)], leg = /[lfu]/.test(p.c);
      if (mega(p) || leg && (z.e < 4 || rand(9)) || !leg && esp(p).prevo) continue;
      const k = evolue(p.id, L), t = total(PKI.get(k));
      if (!leg && i < 800 && (t < 220 + z.e * 22 || t > 370 + z.e * 25) || eu.includes(lignee(k)) || r.some(x => lignee(x) === lignee(k))) continue;
      r.push(k);
    }
    Object.assign(z, { ph: "route", h: r, s: null });
  };
  const suite = z => { if (z.t.length > 6) { z.ph = "lache"; return; } if (z.r < 2) { z.r++; route(z); } else z.ph = "boss"; };
  const nomM = m => m.nom || PKI.get(m.k).n;
  const chance = (z, k) => z.mb ? 100 : /[lfu]/.test(PKI.get(k).c) ? 12 : Math.max(22, Math.min(85, Math.round(112 - total(PKI.get(k)) / 7)));
  const garde = () => { const z = G().nuz; if (!online()) { S.pnz = z.ph === "fin" || !z.t.length ? null : z; save(); } commit("arene"); };
  const cadeaux = z => { const l = shuffle(SACO.filter(o => !z.t.some(m => m.o === o))).slice(0, 3).map(o => ({ y: "o", o })); if (!rand(3)) l[0] = { y: "n" }; if (z.m.length && !rand(4)) l[1] = { y: "r" }; if (!rand(5)) l[2] = { y: "c" }; return l; };
  const monte = z => {
    const L = niv(z), ev = [];
    z.t.forEach(m => { const k = evolue(m.k, L); if (k !== m.k) { ev.push(nomM(m) + " évolue en " + PKI.get(k).n + " !"); m.k = k; if (!P.get(k).tal.includes(m.a)) m.a = de1(P.get(k).tal); } m.lv = L + (m.b || 0); m.m = coups(k, L, m.m); });
    return ev.join(" ");
  };
  const recul = z => z.e < 3 ? 1 : z.e < 8 ? 0 : z.e < 10 ? 4 : 7;
  const camp = (b, z) => b[5].map((k, i) => { const x = b[2] - Math.max(0, b[5].length - 1 - i) - recul(z); return b[2] >= 54 ? { k, lv: x, v: 0 } : { ...mon(k, b[2]), c: false, lv: x }; });
  const range = () => { const R = X.R; [R.names, R.looks, R.ids].forEach(l => l.splice(G().h)); };
  const agitNuz = (d, who) => {
    const g = G(), z = g.nuz;
    if (g.phase !== "nuz" || !Array.isArray(d) || online() && who !== z.j && !hote(who)) return;
    const [a, i, c] = d;
    if (a === "repr" && z.ph === "depart" && S.pnz && !online()) { g.nuz = { ...S.pnz, j: S.pnz.j % g.h, per: Array(g.h).fill(0).map((_, k) => (S.pnz.per || [])[k] || 0) }; return garde(); }
    if (a === "dep" && z.ph === "depart" && z.ch[i]) { z.t = [mon(z.ch[i], niv(z))]; Object.assign(z, { ph: "nom", n: 0, msg: "" }); return garde(); }
    if (a === "herbe" && z.ph === "route" && z.h[i]) { const k = z.h[i]; Object.assign(z, { ph: "sauv", s: { k, p: chance(z, k), n: 3, c: !rand(12) }, msg: "" }); return garde(); }
    if (a === "ball" && z.ph === "sauv") {
      const s = z.s, n = PKI.get(s.k).n;
      if (rand(100) < s.p) { if (z.mb) z.mb--; z.t.push({ ...mon(s.k, niv(z)), c: s.c }); Object.assign(z, { ph: "nom", n: z.t.length - 1, msg: n + " est attrapé !" }); return garde(); }
      s.n--; s.f = (s.f || 0) + 1;
      if (!s.n || !rand(4)) { z.msg = s.n ? n + " s'est enfui." : "Plus de Ball : " + n + " t'échappe."; suite(z); } else z.msg = de1(["Raté !", "Il était à deux doigts d'y rester !", "Mince, il s'est libéré !"]);
      return garde();
    }
    if (a === "passe" && z.ph === "sauv") { z.msg = "Tu laisses filer " + PKI.get(z.s.k).n + "."; suite(z); return garde(); }
    if (a === "nom" && z.ph === "nom") { const t = String(i || "").trim().slice(0, 12); if (t) z.t[z.n].nom = t; z.msg = ""; suite(z); return garde(); }
    if (a === "lache" && z.ph === "lache" && z.t[i]) { z.msg = nomM(z.t[i]) + " repart dans la nature."; z.t.splice(i, 1); suite(z); return garde(); }
    if (a === "prend" && z.ph === "butin" && z.b[i]) {
      const b = z.b[i];
      if (b.y === "o") { if (!z.t[c]) return; z.t[c].o = b.o; }
      else if (b.y === "n") { if (!z.t[c]) return; z.t[c].b = (z.t[c].b || 0) + 3; }
      else if (b.y === "r") { if (!z.m[c]) return; const m = z.m.splice(c, 1)[0]; z.t.push({ ...mon(m.k, niv(z)), ...m.x }); }
      else z.mb++;
      z.e++; z.r = 1; z.j = (z.j + 1) % g.h; z.msg = monte(z);
      if (z.t.length > 6) z.ph = "lache"; else { z.r = 1; route(z); }
      return garde();
    }
    if (a === "va" && z.ph === "boss") {
      const b = BOSS[z.e], R = X.R;
      range(); R.names.push(b[0] + " (ordi)"); R.looks.push(X.randomLook()); if (online()) R.ids.push("ordi" + g.h);
      const eq = Array.from({ length: g.h + 1 }, () => []);
      eq[z.j] = z.t; eq[g.h] = camp(b, z);
      Object.assign(g, { eq, ordre: [z.j, g.h], fmt: "solo", niv: false, tera: false, lvl: z.e < 3 ? 0 : z.e < 8 ? 1 : 2, zik: b[3], lieu: b[4], z0: z.t.length });
      return demarre();
    }
    if (a === "fin" && z.ph === "fin") { range(); const h = Array.from({ length: g.h }, (_, k) => k), m = z.m.length; return win(Object.fromEntries(h.map(k => [k, z.g ? 5 : Math.floor(z.e / 4)])), z.g ? "Champion !" : "Fin de l'aventure", (z.g ? "Red est tombé. " : "Battus par " + BOSS[z.e][0] + ", étape " + (z.e + 1) + " sur 13. ") + (m ? m + (m > 1 ? " Pokémon perdus en route." : " Pokémon perdu en route.") : "Aucun mort, c'est historique."), -1); }
  };
  const apresNuz = () => {
    const g = G(), z = g.nuz, ok = gagnants().includes(0), c = cb(), morts = c.b.sides[0].pokemon.filter(p => !ok || p.fainted).map(p => +p.name);
    morts.forEach(i => { const m = z.t[i]; z.m.push({ k: m.k, nom: m.nom, e: z.e, j: z.j, x: { nom: m.nom, a: m.a, o: "", c: m.c } }); });
    z.per[z.j] += morts.length;
    z.t = z.t.filter((_, i) => !morts.includes(i));
    range();
    z.msg = morts.length ? "" : "Aucun mort. Propre.";
    if (!ok || !z.t.length) Object.assign(z, { ph: "fin", g: 0 }); else if (z.e === BOSS.length - 1) Object.assign(z, { ph: "fin", g: 1 }); else Object.assign(z, { ph: "butin", b: cadeaux(z), d: morts.length });
    Object.assign(g, { phase: "nuz", coups: [], att: {}, ordre: [0], eq: [z.t], zik: "", lieu: "" });
    garde();
  };

  let prise = -1, tom = "";
  const fiche = (m, i, a) => `<${a ? `button data-c="nz" data-d="${a}" data-i="${i}"` : "div"} class="nzm"><img src="${sprite(m.k)}" alt=""><b>${esc(nomM(m))}</b><small>N.${m.lv}${m.nom ? " · " + esc(PKI.get(m.k).n) : ""}</small>${tyr(esp({ id: m.k }).types)}${m.o ? `<em>${icone(m.o)}${esc(nO(m.o))}</em>` : ""}${a ? "" : `<p>${m.m.map(x => catI(Dex.moves.get(x)) + esc(nC(x))).join(", ")}</p>`}</${a ? "button" : "div"}>`;
  const tombe = m => `<li><img src="${sprite(m.k)}" alt=""><b>${esc(nomM(m))}</b><small>${esc(BOSS[m.e][0])}</small></li>`;
  const ecranNuz = () => {
    const g = G(), z = g.nuz, b = BOSS[z.e], moi = !online() || me() === z.j, bt = (a, t, i, cls) => `<button class="nzb${cls ? " " + cls : ""}" data-c="nz" data-d="${a}"${i === undefined ? "" : ` data-i="${i}"`}${moi ? "" : " disabled"}>${t}</button>`, qd = g.h > 1 && z.ph !== "fin" ? `<p class="nzj">${pion(z.j)}Au tour de <b>${esc(name(z.j))}</b></p>` : "";
    if (z.ph !== "butin") prise = -1;
    let h = "";
    if (z.ph === "depart") h = `<h3>${gros("Nuzlocke")}</h3><p>Treize dresseurs, une seule équipe. Un Pokémon K.O. est mort pour de bon. Choisis ton premier compagnon.</p><div class="nz3">${z.ch.map((k, i) => `<button data-c="nz" data-d="dep" data-i="${i}"${moi ? "" : " disabled"}><img src="${art(k)}" alt=""><b>${esc(PKI.get(k).n)}</b>${tyr(esp({ id: k }).types)}</button>`).join("")}</div>${S.pnz && !online() ? bt("repr", `Reprendre ma partie, étape ${S.pnz.e + 1}`, undefined, "sec") : ""}`;
    if (z.ph === "route") h = `<h3>${gros("Hautes herbes")}</h3><p>Ça bouge à trois endroits. Tu n'en fouilles qu'un, et tu n'attrapes qu'un seul Pokémon ici.</p><div class="nz3">${z.h.map((k, i) => `<button class="hrb" data-c="nz" data-d="herbe" data-i="${i}"${moi ? "" : " disabled"}><i></i>${rond(ti(esp({ id: k }).types[0]))}<b>Type ${TYX[ti(esp({ id: k }).types[0])][0]}</b></button>`).join("")}</div>`;
    if (z.ph === "sauv") { const s = z.s, p = PKI.get(s.k); h = `<div class="nzs"><img class="nza${s.f ? " rate" : ""}" src="${art(s.k)}" alt=""><div><h3>${gros(p.n)}</h3>${tyr(esp({ id: s.k }).types)}<p class="nzp"><b>${s.p} %</b> de chances de l'attraper</p><div class="nzo">${[0, 1, 2].map(i => `<i${i < s.n ? ' class="on"' : ""}></i>`).join("")}</div>${bt("ball", z.mb ? "Lancer la Master Ball" : "Lancer une Ball")}${bt("passe", "Le laisser partir", undefined, "sec")}</div></div>`; }
    if (z.ph === "nom") { const m = z.t[z.n]; h = `<div class="nzs"><img class="nza" src="${art(m.k)}" alt=""><form data-nz><h3>${gros(PKI.get(m.k).n)}</h3><p>Donne-lui un surnom. Tu vas t'attacher, c'est fait pour.</p><input class="field" maxlength="12" autocomplete="off" placeholder="${esc(PKI.get(m.k).n)}" aria-label="Surnom"${moi ? "" : " disabled"}><button class="nzb"${moi ? "" : " disabled"}>C'est parti</button></form></div>`; }
    if (z.ph === "lache") h = `<h3>${gros("Équipe pleine")}</h3><p>Six places, pas une de plus. Qui repart dans la nature ?</p><div class="nzl">${z.t.map((m, i) => fiche(m, i, moi ? "lache" : "")).join("")}</div>`;
    if (z.ph === "boss") h = `<div class="nzs bos"><img class="nzd" src="${SD}sprites/trainers/${b[1]}.png" alt=""><div><h3>${gros(b[0])}</h3><p class="cit">« ${esc(b[6])} »</p><p>${b[5].length} Pokémon, jusqu'au niveau ${b[2] - recul(z)}.</p><div class="omb">${b[5].map(k => `<img src="${sprite(k)}" alt="">`).join("")}</div>${bt("va", "Combattre")}</div></div>`;
    if (z.ph === "butin") {
      const x = z.b[prise];
      h = `<h3>${gros("Victoire")}</h3><p>${z.d ? z.d + (z.d > 1 ? " Pokémon sont morts" : " Pokémon est mort") + " pendant ce combat. " : ""}${x ? x.y === "r" ? "Qui revient d'entre les morts ?" : "Pour qui ?" : "Prends une récompense."}</p>` + (x ? `<div class="nzl">${(x.y === "r" ? z.m : z.t).map((m, i) => `<button class="nzm" data-c="nz" data-d="cible" data-i="${i}"><img src="${sprite(m.k)}" alt=""><b>${esc(nomM(m))}</b><small>${m.o ? "Tient " + esc(nO(m.o)) : m.lv ? "N." + m.lv : esc(BOSS[m.e][0])}</small></button>`).join("")}</div>${bt("prise", "Choisir autre chose", -1, "sec")}` : `<div class="nz3">${z.b.map((q, i) => `<button data-c="nz" data-d="prise" data-i="${i}"${moi ? "" : " disabled"}>${q.y === "o" ? icone(q.o) : `<img class="obj" src="${SD}sprites/itemicons/${{ n: "rare-candy", r: "max-revive", c: "master-ball" }[q.y]}.png" alt="">`}<b>${q.y === "o" ? esc(nO(q.o)) : { n: "Super Bonbon", r: "Rappel Max", c: "Master Ball" }[q.y]}</b><small>${q.y === "o" ? esc(Y.dO(q.o)) : { n: "Trois niveaux de plus que les autres, pour toujours.", r: "Ramène un mort. Personne ne dira rien.", c: "Ta prochaine capture ne peut pas rater." }[q.y]}</small></button>`).join("")}</div>`);
    }
    if (z.ph === "fin") h = `<h3>${gros(z.g ? "Champion" : "Game over")}</h3><p>${z.g ? "Treize dresseurs battus. Red te salue sans un mot." : "Toute l'équipe est tombée contre " + esc(b[0]) + ", à l'étape " + (z.e + 1) + " sur 13."}</p>${g.h > 1 ? `<p>${z.per.map((v, i) => esc(name(i)) + " en a perdu " + v).join(", ")}.</p>` : ""}${hote(me()) ? bt("fin", "Terminer") : ""}`;
    $("arene").innerHTML = `<div class="nz" style="--bg:url(decors/${b[4]}.webp)"><ol class="pis" aria-label="Étape ${z.e + 1} sur 13">${BOSS.map((q, i) => `<li class="${i < z.e || z.g ? "fait" : i === z.e ? "la" : ""}"><img src="${SD}sprites/trainers/${q[1]}.png" alt="${esc(q[0])}" title="${esc(q[0])}"></li>`).join("")}</ol>${qd}${z.msg ? `<p class="nzg" role="status">${esc(z.msg)}</p>` : ""}<section class="nzc ph-${z.ph}">${h}</section>${z.t.length ? `<h4>Mon équipe <small>${z.t.length} sur 6</small></h4><div class="nzl">${z.t.map((m, i) => fiche(m, i)).join("")}</div>` : ""}${z.m.length ? `<h4>Le cimetière <small>${z.m.length}</small></h4><ul class="cim">${z.m.map(tombe).join("")}</ul>` : ""}</div>`;
    const s = z.ph === "sauv" && z.s.f ? "f" + z.s.f + z.s.k : z.ph === "nom" && z.msg ? "n" + z.n : "";
    if (s && s !== tom) bruit(s[0] === "f" ? "retour" : "brille");
    tom = s;
  };
  const clicNuz = b => {
    const d = b.dataset.d, i = b.dataset.i === undefined ? undefined : +b.dataset.i, z = G().nuz;
    if (d === "prise") { prise = i; if (z.b[i] && z.b[i].y === "c") return act("f", ["nz", ["prend", i, 0]]); return ecranNuz(); }
    if (d === "cible") return act("f", ["nz", ["prend", prise, i]]);
    if (d === "ball") bruit("jette");
    act("f", ["nz", [d, i]]);
  };
  const bilanNuz = () => { const z = G().nuz, l = (t, m) => m.length ? `<div class="team"><div class="th"><div><b>${t}</b></div></div><ul>${m.map(e => `<li><img class="spr" src="${sprite(e.k)}" alt=""><span>${esc(nomM(e))}<small>${e.m ? e.m.map(nC).join(", ") : "Tombé contre " + esc(BOSS[e.e][0])}</small></span></li>`).join("")}</ul></div>` : ""; return l("Les survivants", z.t) + l("Le cimetière", z.m); };

  const labo = e => {
    const [c, t, s, a, m] = e.lab, bs = Array.isArray(s) ? s : PKI.get(s).s, ty = esp({ id: t }).types.slice(), ph = bs[1] >= bs[3];
    return { k: c, lab: e.lab, nom: c === s || Array.isArray(s) ? PKI.get(c).n : fusNom(PKI.get(PKI.get(c).d).n, PKI.get(PKI.get(s).d).n), z: { species: esp({ id: c }).id, moves: coups(m, 100, null, bs, ty), ability: de1(P.get(a).tal), item: de1(["leftovers", "sitrusberry", "lifeorb", "focussash", "expertbelt", "rockyhelmet", "weaknesspolicy", "lumberry"].filter(x => SACO.includes(x))) || "", level: 100, evs: Object.fromEntries(EV.map(k => [k, 85])), ivs: Object.fromEntries(EV.map(k => [k, 31])), nature: ph ? "Adamant" : "Modest", shiny: !rand(20), gender: "", teraType: ty[0], mo: { s: Object.fromEntries(EV.map((k, i) => [k, bs[i]])), t: ty } } };
  };
  return { labo, regle, dire, fusNom, esp, mega, EV, REGLES, COUPES, BOSS, formate, equipes, ecranFou, agitFou, neuf, ecranNuz, agitNuz, apresNuz, clicNuz, bilanNuz, vieux, evolue, coups, mon, camp, monte, quatre };
};
