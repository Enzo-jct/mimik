window.AVENTURE = Y => {
  const { rangs, echange, remplace, pct, catI, X, Dex, toID, P, SACO, NPS, C, T, O, apprend, plein, de1, nC, nT, nO, dO, ti, TYX, TYE, rond, gros, art, icone, noteB, hote, demarre, avance, ordi, attend, cb, gagnants, bruit, tyr, MO, SC, ZIK } = Y;
  const { $, esc, rand, shuffle, S, PK, PKI, sprite, name, pion, commit, act, win, online, me, parti, total, STN } = X;
  const { regle, dire, fusNom, esp, mega, EV, BOSS, evolue, coups, quatre } = MO;
  const G = () => X.G, SD = "https://play.pokemonshowdown.com/", API = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/";
  const CLE = "mimik-aventure", PMAX = 30, borne = (x, a, b) => Math.min(b, Math.max(a, x)), nP = k => PKI.get(k).n;

  const vide = () => ({ dx: {}, pan: [], ote: [], fini: [], run: {}, rec: {}, nb: 0, uid: "", gt: 0, gd: 0, gp: 0, g4: 0, gc: 0, st: {}, sc: {}, sn: {}, mj: null, tr: {} });
  let RG;
  try { RG = { ...vide(), ...JSON.parse(localStorage.getItem(CLE) || "{}") }; } catch (e) { RG = vide(); }
  const NU = { t: 0, vu: "", der: 0 };
  const pousse = () => {
    clearTimeout(NU.t); NU.t = 0;
    const u = X.nuage && X.nuage.uid(), txt = JSON.stringify(RG);
    if (!u || RG.uid !== u || txt === NU.vu) return;
    NU.der = Date.now();
    X.nuage.ecris(txt).then(() => { NU.vu = txt; }, () => {});
  };
  const garde = vite => {
    try { const o = JSON.parse(localStorage.getItem(CLE) || "{}"); if (o.uid === RG.uid) Object.values(o.run || {}).forEach(range); } catch (e) {}
    try { localStorage.setItem(CLE, JSON.stringify(RG)); } catch (e) {}
    if (vite) return pousse();
    if (!NU.t && X.nuage && X.nuage.uid()) NU.t = setTimeout(pousse, Math.max(1500, 20000 - Date.now() + NU.der));
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden && NU.t) pousse(); });

  const TALB = "hugepower purepower intimidate speedboost adaptability technician toughclaws moxie beastboost regenerator multiscale filter thickfat waterabsorb voltabsorb flashfire sapsipper lightningrod stormdrain motordrive drought drizzle sandstream snowwarning electricsurge psychicsurge grassysurge mistysurge guts protean tintedlens sniper serenegrace ironfist strongjaw megalauncher sharpness reckless punkrock transistor dragonsmaw waterbubble fluffy icescales furcoat stamina justified defiant competitive download magicguard magicbounce roughskin flamebody static cursedbody prankster galewings triage simple compoundeyes victorystar hustle parentalbond skilllink aerilate pixilate refrigerate galvanize shadowshield prismarmor wonderguard supremeoverlord swordofruin beadsofruin goodasgold purifyingsalt analytic toxicchain steamengine berserk angerpoint gluttony solarpower sandrush swiftswim chlorophyll slushrush poisonheal shedskin naturalcure noguard".split(" ").filter(a => T.has(a) && Dex.abilities.get(a).exists);
  const NATS = "Adamant Modest Jolly Timid Bold Impish Calm Careful Brave Quiet Lonely Mild Naive Hasty Serious".split(" "), NATF = "Rigide Modeste Jovial Timide Assuré Malin Calme Prudent Brave Discret Solo Doux Naïf Pressé Sérieux".split(" ");
  const natF = n => NATF[NATS.indexOf(n)] || "Sérieux", natD = n => { const N = Dex.natures.get(n), s = k => STN[EV.indexOf(k)]; return N.plus ? `+10 % ${s(N.plus)}, −10 % ${s(N.minus)}` : "aucun effet"; };
  const APP = new Map(window.APPRENDS.split("\n").map(r => r.split("|"))), A64 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_", CI = [...C.keys()], chif = x => A64.indexOf(x[0]) * 64 + A64.indexOf(x[1]);
  const lecons = k => { const l = APP.get(String(k)) || ""; return l[0] === "=" ? lecons(l.slice(1)) : (l.match(/..../g) || []).map(x => [chif(x), CI[chif(x.slice(2))]]); };
  const degats = m => { const M = Dex.moves.get(m); return M.category !== "Status" && (M.basePower > 0 || !!M.basePowerCallback || !!M.damage); };
  const appris = (k, L) => {
    const l = [...new Set(lecons(k).filter(x => x[0] <= L).map(x => x[1]).reverse())], r = l.slice(0, 4);
    if (!r.some(degats)) { const d = l.find(degats) || de1(apprend(k).filter(m => degats(m) && Dex.moves.get(m).basePower <= 60).concat("tackle")); if (r.length > 3) r.pop(); r.push(d); }
    return r.reverse();
  };
  const parent = k => { let s = esp({ id: k }); if (s.isMega || s.isPrimal) s = Dex.species.get(s.baseSpecies); while (s.prevo) s = Dex.species.get(s.prevo); return (NPS.get(s.id) || PKI.get(k)).id; };
  const suites = k => esp({ id: k }).evos.map(x => NPS.get(toID(x))).filter(Boolean).map(p => p.id);
  const seuil = s => s.evoLevel || (s.evoType === "useItem" ? 30 : s.evoType === "levelFriendship" ? 24 : 34);
  const RACINES = PK.filter(p => !mega(p) && parent(p.id) === p.id && P.has(p.id)), FORCE = new Map();
  const force0 = k => { if (!FORCE.has(k)) FORCE.set(k, Math.max(total(PKI.get(k)), ...suites(k).map(force0))); return FORCE.get(k); };
  const rare = k => /[lfu]/.test(PKI.get(k).c);
  const DEP = [1, 4, 7, 152, 155, 158, 252, 255, 258, 387, 390, 393, 495, 498, 501, 650, 653, 656, 722, 725, 728, 810, 813, 816, 906, 909, 912];
  const tals = m => P.get(m.k).tal.concat(mega(PKI.get(m.k)) ? P.get(PKI.get(m.k).d).tal : [], m.fu ? P.get(m.fu).tal : []);
  const libres = (m, h) => (h && h.t ? TALB : [...new Set(tals(m))]).filter(t => t !== m.a && !(m.pa || []).includes(t));
  const vrai = m => {
    if (!m.pa) return m;
    const n = m.pa.length, l = tals(m);
    m.pa = m.pa.filter(t => t !== m.a && l.includes(t));
    while (m.pa.length < n && libres(m).length) m.pa.push(libres(m)[0]);
    if (!m.pa.length) { delete m.pa; delete m.sp; }
    return m;
  };
  const passif = (k, a) => libres({ k, a }).pop();
  const cout0 = k => borne(Math.round((force0(k) - 330) / 66) + (rare(k) ? 3 : 0), 1, 10);
  const fiche0 = k => RG.dx[k] || (DEP.includes(k) ? [1, 0, 0] : null);
  const cout = (k, f) => { const d = f || fiche0(k); return Math.max(1, cout0(k) - (d ? (d[0] & 8 ? 1 : 0) + (d[0] & 16 ? 1 : 0) : 0)); };
  const prix = (k, q) => ({ p: 8 + cout0(k) * 2, c1: 6 + cout0(k) * 2, c2: 14 + cout0(k) * 4 })[q];
  const faut = k => cout0(k) < 4 ? 1 : cout0(k) < 6 ? 2 : 3;
  const debloque = (m, n = 1, sur = n > 1 || m.c) => {
    const b = parent(m.k), d = RG.dx[b] || (DEP.includes(b) ? [1, 0, 0] : [0, 0, 0]), neuf = !(d[0] & 1), i = P.get(b).tal.indexOf(m.a);
    if (neuf && !sur && (RG.tr[b] = (RG.tr[b] || 0) + 1) < faut(b)) return -b;
    delete RG.tr[b];
    RG.dx[b] = [d[0] | 1 | (m.c ? 2 : 0), d[1] + n, d[2] | (i > 0 ? 1 << i : 0)];
    return neuf ? b : 0;
  };
  const reste = b => b > 0 ? nP(b) + " est débloqué pour tes prochains départs." : b < 0 ? "Encore " + (faut(-b) - RG.tr[-b]) + " à attraper pour débloquer " + nP(-b) + "." : "";

  const BIO = { prairie: ["Prairie", [0, 11, 6, 2]], cerisiers: ["Cerisiers", [11, 17, 0, 6]], plage: ["Plage", [10, 2, 0, 4]], canyon: ["Canyon", [5, 4, 1, 8]], desert: ["Désert", [4, 9, 5, 3]], cimes: ["Cimes", [14, 5, 2, 15]], aurore: ["Banquise", [14, 10, 7, 13]], volcan: ["Volcan", [9, 5, 15, 4]], abysses: ["Abysses", [10, 16, 3, 15]], celeste: ["Arène céleste", [2, 17, 15, 13]], neon: ["Ville la nuit", [12, 8, 3, 16]], distorsion: ["Distorsion", [7, 13, 16, 8]], lune: ["Lune", [17, 13, 5, 0]], cristaux: ["Grotte de cristal", [5, 14, 17, 8]], manoir: ["Manoir hanté", [7, 16, 3, 9]], champis: ["Forêt de champignons", [11, 3, 17, 6]], jungle: ["Temple de la jungle", [11, 6, 1, 15]], centrale: ["Centrale", [12, 8, 9, 0]], ruines: ["Ville en ruine", [9, 16, 4, 1]], megalopole: ["Ultra-Mégalopole", [13, 12, 15, 8]] };
  const nivV = v => 1 + v / 2 + (v / 25) ** 2, capV = v => Math.min(9999, Math.ceil(nivV(Math.ceil(v / 10) * 10) * 1.15) + 2), nivo = x => borne(Math.round(x), 1, 9999);
  const HAS = { a: ["Attaques", "N'importe quelles attaques sur n'importe qui."], t: ["Talents", "Un talent tiré au sort, parfois deux."], y: ["Types", "Un ou deux types au hasard."], s: ["Stats", "Les six stats changent de place."], r: ["Rencontres", "Tout le monde peut sortir partout, légendaires compris."], e: ["Évolutions", "Il évolue en n'importe quoi."], d: ["Équipe de départ", "Trois Pokémon tirés au sort, même pas débloqués."], i: ["Sans fin", "Pas de vague 200, ça continue."], n: ["Nuzlocke", "Un K.O., c'est une mort. Une seule capture par endroit."], l: ["Légendes", "Plus de limite de points, et trois légendaires prêtés chaque jour. En face, il n'y a presque que ça."] };

  const cree = (k, L, o = {}) => {
    const h = o.ha || {}, p = P.get(k), m = { k, u: Date.now().toString(36).slice(-5) + rand(46656).toString(36), lv: nivo(L), x: 0, a: de1(p.tal), m: h.a ? quatre(Dex, de1) : o.fort ? coups(k, Math.min(L, 100)) : appris(k, L), iv: EV.map(() => rand(32)), n: de1(NATS), c: !rand(o.chr || 40), h: 1 };
    if (h.t) { m.a = de1([...T.keys()].filter(t => t !== "noability" && Dex.abilities.get(t).exists)); if (!rand(3)) m.pa = [de1(TALB)]; }
    if (h.y) m.rt = shuffle(TYE.slice(0, 18)).slice(0, 1 + rand(2));
    if (h.s) m.rs = shuffle(PKI.get(k).s.slice());
    if (!rand(o.spe || 22) && libres(m, h).length) { m.sp = 1; m.pa = (m.pa || []).concat(de1(libres(m, h))); }
    return m;
  };
  const bases = m => { const a = m.rs || PKI.get(m.k).s; if (!m.fu) return a; const b = m.fs || PKI.get(m.fu).s; return a.map((x, i) => Math.max(x, b[i])); };
  const apport = (m, n) => { const a = bases(m), l = bases({ ...m, fu: n.k, fs: n.rs }).map((x, i) => x > a[i] && STN[i] + " " + x).filter(Boolean); return l.length ? "· apporte " + esc(X.and(l)) : "· n'apporte aucune stat"; };
  const typesM = m => { if (m.rt) return m.rt; const a = esp({ id: m.k }).types; if (!m.fu) return a; const b = esp({ id: m.fu }).types; return [...new Set([a[0], b[1] || b[0]])]; };
  const vit = (m, i) => 1 + .1 * (m.v ? m.v[i] : 0);
  const statsM = m => { const N = Dex.natures.get(m.n); return bases(m).map((b, i) => { const x = Math.floor((2 * b * vit(m, i) + m.iv[i]) * m.lv / 100); return i ? Math.floor((x + 5) * (N.plus === EV[i] ? 1.1 : N.minus === EV[i] ? .9 : 1)) : b === 1 ? 1 : x + m.lv + 10; }); };
  const nomC = m => m.nom || (m.fu ? fusNom(PKI.get(PKI.get(m.k).d).n, PKI.get(PKI.get(m.fu).d).n) : nP(m.k));
  const pvM = m => { const x = statsM(m)[0]; return [m.h ? Math.max(1, Math.round(m.h * x)) : 0, x]; };
  const objs = m => Object.values(m.i || {}).reduce((a, b) => a + b, 0);
  const puiss = m => {
    const s = statsM(m), ty = typesM(m), f = Math.max(40, ...m.m.map(x => Dex.moves.get(x)).filter(M => M.category !== "Status").map(M => (M.basePower || 60) * (ty.includes(M.type) ? 1.5 : 1) * (1 + .2 * ((m.i || {})["t" + ti(M.type)] || 0)) * s[M.category === "Physical" ? 1 : 3] / Math.max(s[1], s[3])));
    return Math.round(Math.sqrt(s[0] * (s[2] + s[4]) / 2) * Math.sqrt(Math.max(s[1], s[3]) * f / 80 * (1 + .25 * ((m.i || {}).multi || 0))) / 100 * (["hugepower", "purepower"].some(t => m.a === t || (m.pa || []).includes(t)) ? 1.4 : 1) * (1 + .12 * (m.pa || []).length));
  };
  const nb = x => x < 1e6 ? String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, "\u202f") : ["M", "Md", "Bn", "Bd"].map((u, i) => [x / 1000 ** (i + 2), u]).filter(z => z[0] >= 1).pop().map((z, i) => i ? z : (z < 100 ? z.toFixed(1) : Math.round(z).toString()).replace(".", ",")).join(" ");
  const jeu = m => {
    const s = esp({ id: m.k }), q = TENC.flatMap(k => Array(Math.min(9, (m.i || {})[k] || 0)).fill(k)), tenu = m.o || q.shift() || "", mo = { q, p: m.pa || [], i: m.i || {}, h: m.h, st: m.s || "", pp: m.pp || [], bar: m.bar || 0, dr: m.dr || 0, al: m.al || 0, ult: m.ult || "", fo: m.fo || "", vide: m.vide || 0, fu: m.fu ? 1 : 0 };
    if (m.rs || m.fu) mo.s = Object.fromEntries(EV.map((k, i) => [k, bases(m)[i]]));
    if (m.v) mo.v = m.v.map((_, i) => vit(m, i));
    if (m.rt || m.fu) mo.t = typesM(m);
    return { k: m.k, fu: m.fu, nom: m.nom || m.fu ? nomC(m) : undefined, z: { species: s.id, moves: m.m, ability: m.a, item: tenu, level: m.lv, evs: Object.fromEntries(EV.map(k => [k, 0])), ivs: Object.fromEntries(EV.map((k, i) => [k, m.iv[i]])), nature: m.n, shiny: !!m.c, gender: "", teraType: typesM(m)[0], mo } };
  };

  const RELS = {
    sang: ["Premier sang", "+50 % de dégâts à la première attaque après être entré.", "razor-claw"],
    seul: ["Dernier debout", "+60 % de dégâts quand il n'en reste qu'un debout.", "focus-sash"],
    vide: ["Voyage léger", "+10 % de dégâts par place libre dans l'équipe.", "float-stone"],
    arc: ["Arc-en-ciel", "+4 % de dégâts par type différent dans l'équipe.", "prism-scale"],
    rage: ["Dos au mur", "+50 % de dégâts sous un tiers des PV.", "muscle-band"],
    de: ["Dé pipé", "Chaque attaque fait entre × 0,6 et × 2, au hasard.", "metronome"],
    pacte: ["Pacte", "+45 % de dégâts, mais tu en prends 25 % de plus.", "life-orb"],
    cara: ["Carapace", "20 % de dégâts en moins.", "rocky-helmet"],
    vamp: ["Vampire", "Chaque attaque rend un huitième des dégâts en PV.", "big-root"],
    soin: ["Infirmerie", "Après chaque combat, toute l'équipe récupère 15 % de ses PV.", "leftovers"],
    appat: ["Appât", "Les Balls attrapent une fois et demie mieux.", "lure-ball"],
    tire: ["Tirelire", "Ton argent grossit de 8 % après chaque vague.", "amulet-coin"],
    march: ["Marchandage", "Relancer les récompenses coûte deux fois moins cher.", "big-nugget"],
    vitr: ["Vitrine", "Une récompense de plus à chaque choix.", "wide-lens"],
    tref: ["Trèfle", "Plus de récompenses rares.", "lucky-punch"],
    dang: ["Mauvaise idée", "Des ennemis 10 % plus forts, mais des récompenses bien plus rares.", "red-card"],
    ment: ["Mentor", "+40 % d'expérience.", "lucky-egg"],
    etoi: ["Étoile filante", "Trois fois plus de chromatiques.", "star-piece"],
    phen: ["Phénix", "Le premier K.O. de chaque endroit revient avec la moitié de ses PV.", "sacred-ash"],
    chass: ["Chasseur de primes", "+25 % de dégâts contre les boss et les alphas.", "razor-fang"],
    vent: ["Vent arrière", "+20 % de vitesse pour toute l'équipe.", "choice-scarf"],
    coll: ["Collectionneur", "+3 % de dégâts par objet que porte le Pokémon, jusqu'à 60 %.", "relic-gold"],
    epin: ["Épines", "Celui qui frappe ton équipe perd un dixième de ses PV.", "sticky-barb"],
    pur: ["Pur-sang", "+25 % de dégâts avec les attaques de son propre type.", "soul-dew"],
    caml: ["Touche-à-tout", "+35 % de dégâts avec les attaques d'un autre type que le sien.", "silk-scarf"],
    boucl: ["Bouclier", "La première attaque reçue par chaque Pokémon fait moitié moins mal.", "light-clay"],
    assa: ["Assassin", "Plus de coups critiques, et ils font moitié plus mal.", "dubious-disc"],
    fusi: ["Deux en un", "+35 % de dégâts pour les Pokémon fusionnés.", "destiny-knot"],
    bril: ["Paillettes", "+30 % de dégâts pour les Pokémon chromatiques.", "stardust"],
    regn: ["Seconde peau", "Chaque Pokémon récupère un douzième de ses PV à chaque tour.", "shed-shell"],
    filet: ["Filet de sécurité", "Le premier coup mortel de chaque combat laisse 1 PV.", "binding-band"],
    elan: ["Élan", "+8 % de dégâts par tour passé sur le terrain, jusqu'à 40 %.", "power-anklet"]
  };
  const MAL = { fort: ["Enragés", "Les ennemis ont 12 % de niveau en plus."], fau: ["Fauché", "Tu gagnes deux fois moins d'argent."], nuit: ["Nuit blanche", "Toutes les dix vagues, l'équipe n'est soignée qu'à moitié, et les K.O. restent K.O."], nu: ["Sans relique", "Aucune relique après les boss."], qua: ["Petite équipe", "Quatre Pokémon maximum."] };
  const aM = (z, k) => (z.mal || []).includes(k), maxT = z => co() ? co().max : aM(z, "qua") ? 4 : 6;
  const aR = (z, k) => (z.rel || []).includes(k), stt = (z, k, n = 1) => { z.stat[k] = (z.stat[k] || 0) + n; };
  const offre = z => shuffle(Object.keys(RELS).filter(k => !aR(z, k) && !(z.nz && k === "phen") && !(co() && ["dang", "etoi"].includes(k)))).slice(0, 3);
  const ayA = (z, x) => Math.round(baseA(z.v) * x / 10) * 10, moyN = z => Math.max(2, Math.round(z.t.reduce((a, m) => a + m.lv, 0) / z.t.length)), faible = z => z.t.filter(m => m.h).sort((a, b) => a.lv - b.lv)[0], fortM = z => z.t.slice().sort((a, b) => puiss(b) - puiss(a))[0];
  const blesseT = (z, x) => z.t.forEach(m => { if (m.h) m.h = Math.max(.05, m.h - x); }), soigneT = (z, x) => z.t.forEach(m => { if (m.h) { m.h = Math.min(1, m.h + x); if (x === 1) { m.s = ""; m.pp = []; } } });
  const recoit = (z, m) => { const W = co(); if (W) la(W).forEach(q => evt(W, q, { y: "deb", m: { k: m.k, a: m.a, c: m.c } })); else debloque(m); if (z.t.length < maxT(z)) z.t.push(m); else z.file.splice(1, 0, { y: "plein", x: m }); return nomC(m) + (m.c ? " chromatique" : ""); };
  const relH = z => { const k = offre(z)[0]; if (!k) { z.ar += ayA(z, 5); return "Tu as déjà tout. Il te laisse " + nb(ayA(z, 5)) + " ₽."; } z.rel = (z.rel || []).concat(k); stt(z, "rel"); return "Tu reçois la relique " + RELS[k][0] + " : " + RELS[k][1]; };
  const cobaye = z => z.t.find(m => libres(m, z.ha).length) || z.t[0], faibleM = z => z.t.slice().sort((a, b) => puiss(a) - puiss(b))[0];
  const MYS = {
    ronf: { i: 143, pk: 1, t: "Il bloque la route", d: () => "Ronflex dort en plein milieu du chemin, et il ne compte pas bouger.", c: z => [
      ["Jouer de la flûte", "Une chance sur deux qu'il te suive. Sinon, il se réveille fâché.", () => { if (rand(2)) return recoit(z, cree(143, moyN(z), { ha: z.ha })) + " te suit en bâillant."; blesseT(z, .3); return "Il roule sur toute ton équipe. Tout le monde perd 30 % de ses PV."; }],
      ["Lui payer à manger", nb(ayA(z, 1.6)) + " ₽, et il te suit à coup sûr.", () => { z.ar -= ayA(z, 1.6); return recoit(z, cree(143, moyN(z), { ha: z.ha })) + " a le ventre plein. Il te suit."; }, z.ar >= ayA(z, 1.6)],
      ["Faire le tour", "Il ne se passe rien.", () => "Tu le contournes sur la pointe des pieds."]] },
    sac: { i: 52, pk: 1, t: "Une affaire en or", d: () => "Miaouss vend un Pokémon dans un sac. Il refuse de dire lequel.", c: z => [
      ["Acheter le sac", nb(ayA(z, 1.2)) + " ₽. Une chance sur trois que ce soit un très bon.", () => { z.ar -= ayA(z, 1.2); const b = !rand(3), k = b ? de1(RACINES.filter(p => !rare(p.id) && force0(p.id) >= 560)).id : 129, n = recoit(z, cree(k, moyN(z), { ha: z.ha, chr: 12 })); return b ? "Dans le sac, il y avait " + n + " !" : "Dans le sac, il y avait " + n + ". Miaouss est déjà loin."; }, z.ar >= ayA(z, 1.2)],
      ["Pile ou face", "Tu doubles ton argent, ou tu en perds la moitié.", () => { if (rand(2)) { const g = Math.min(z.ar, ayA(z, 12)); z.ar += g; return "Pile. Tu gagnes " + nb(g) + " ₽."; } const p = Math.floor(z.ar / 20) * 10; z.ar -= p; return "Face. Tu perds " + nb(p) + " ₽."; }, z.ar >= 100],
      ["Partir", "Il ne se passe rien.", () => "Tu gardes ton argent dans ta poche."]] },
    pacte: { i: 491, t: "Le pacte", d: () => "Darkrai sort de ton ombre. Il a quelque chose pour toi, mais rien n'est gratuit.", c: z => [
      ["Accepter", "Une relique au hasard. Toute ton équipe perd la moitié de ses PV.", () => { blesseT(z, .5); return relH(z); }],
      ["Tout donner", "Une relique au hasard contre tout ton argent, " + nb(ayA(z, 2)) + " ₽ minimum.", () => { z.ar = 0; return relH(z); }, z.ar >= ayA(z, 2)],
      ["Refuser", "Il ne se passe rien.", () => "Il retourne dans ton ombre. Tu fais semblant de rien."]] },
    quiz: { i: 137, t: "C'est qui, ce Pokémon ?", d: () => "Porygon te pose une question. Si tu trouves, tu gagnes cinq Hyper Balls.", p: () => { const l = shuffle(RACINES.filter(p => p.g < 6)).slice(0, 3).map(p => p.id); return { k: de1(l), l }; }, c: (z, e) => e.q.l.map(k => [nP(k), "", () => { if (k === e.q.k) { z.b.h += 5; return "Oui, c'est " + nP(k) + " ! Tu gagnes cinq Hyper Balls."; } return "Raté. C'était " + nP(e.q.k) + "."; }]) },
    voeu: { i: 385, t: "Un vœu, un seul", d: () => "Jirachi se réveille mille ans trop tôt. Il t'accorde quand même un vœu.", c: z => [
      ["Être en forme", "Toute l'équipe est soignée" + (z.nz ? "." : ", même les K.O."), () => { if (!z.nz) z.t.forEach(m => { m.h = 1; }); soigneT(z, 1); return "Toute ton équipe est comme neuve."; }],
      ["Être plus fort", "+10 % dans une stat au hasard, pour toute l'équipe.", () => { const s = rand(6); z.t.forEach(m => { m.v = m.v || [0, 0, 0, 0, 0, 0]; m.v[s]++; }); return "Toute ton équipe gagne 10 % en " + STN[s] + ", pour toujours."; }],
      ["Être riche", nb(ayA(z, 6)) + " ₽ tout de suite.", () => { z.ar += ayA(z, 6); return "Il pleut des pièces. Tu ramasses " + nb(ayA(z, 6)) + " ₽."; }]] },
    meta: { i: 132, pk: 1, t: "Un air de famille", d: z => "Métamorph regarde " + nomC(fortM(z)) + " avec beaucoup d'attention.", c: z => [
      ["Le laisser copier", "Tu reçois un double de " + nomC(fortM(z)) + ", un peu moins fort.", () => { const m = fortM(z), d = { ...JSON.parse(JSON.stringify(m)), u: Date.now().toString(36).slice(-5) + rand(46656).toString(36), lv: Math.max(2, Math.round(m.lv * .85)), h: 1, s: "", pp: [], x: 0 }; delete d.nom; ["i", "v", "o"].forEach(k => delete d[k]); if (z.t.length < maxT(z)) z.t.push(d); else z.file.splice(1, 0, { y: "plein", x: d }); return "Un deuxième " + nomC(d) + " rejoint l'équipe. Il sourit bizarrement."; }],
      ["Le faire fuir", "Il laisse tomber trois Hyper Balls.", () => { z.b.h += 3; return "Il s'enfuit et perd trois Hyper Balls en route."; }]] },
    evoli: { i: 133, pk: 1, t: "Tout seul", d: () => "Un Évoli perdu te suit depuis tout à l'heure.", c: z => [
      ["L'adopter", "Il rejoint l'équipe. Une chance sur dix qu'il soit chromatique.", () => recoit(z, cree(133, moyN(z), { ha: z.ha, chr: 10 })) + " te saute dans les bras."],
      ["Retrouver son dresseur", "Il te donne " + nb(ayA(z, 3)) + " ₽ pour te remercier.", () => { z.ar += ayA(z, 3); return "Son dresseur pleure de joie et te donne " + nb(ayA(z, 3)) + " ₽."; }]] },
    baie: { i: 415, t: "L'arbre à baies", d: () => "L'arbre est plein de baies. Il est aussi plein d'Apitrini.", c: z => [
      ["Secouer l'arbre", "Trois Baies Sitrus pour chacun, ou un essaim. Une chance sur deux.", () => { if (rand(2)) { z.t.forEach(m => pile1(m, "baie", 3)); return "Ça pleut. Chacun repart avec trois Baies Sitrus."; } blesseT(z, .25); return "L'essaim n'a pas apprécié. Tout le monde perd 25 % de ses PV."; }],
      ["Cueillir doucement", "Toute l'équipe récupère 40 % de ses PV.", () => { soigneT(z, .4); return "Petite pause goûter. Toute l'équipe récupère 40 % de ses PV."; }]] },
    labo: { i: 150, t: "Le laboratoire", d: z => "La machine qui a créé Mewtwo marche encore. Il y a la place pour " + nomC(cobaye(z)) + ".", c: z => [
      ["L'y mettre", "Un talent de plus" + (z.ha.t ? " au hasard" : ", tiré parmi les siens") + ", mais 10 % de PV max en moins.", () => { const m = cobaye(z), a = de1(libres(m, z.ha)); m.pa = (m.pa || []).concat(a); m.v = m.v || [0, 0, 0, 0, 0, 0]; m.v[0]--; return nomC(m) + " ressort avec le talent " + nT(a) + " : " + dT(a); }, !!libres(cobaye(z), z.ha).length],
      ["Revendre les pièces", nb(ayA(z, 3)) + " ₽ tout de suite.", () => { z.ar += ayA(z, 3); return "Tu démontes tout et tu repars avec " + nb(ayA(z, 3)) + " ₽."; }]] },
    rocket: { i: 53, t: "La Team Rocket", d: () => "Trois types en noir te barrent la route. Ils veulent ton argent.", c: z => [
      ["Leur tenir tête", "Deux chances sur trois de leur prendre " + nb(ayA(z, 4)) + " ₽. Sinon, tu perds 40 % de tes PV.", () => { if (rand(3)) { z.ar += ayA(z, 4); return "Ils s'envolent vers d'autres cieux et laissent " + nb(ayA(z, 4)) + " ₽."; } blesseT(z, .4); return "Ils étaient plus forts que prévu. Toute ton équipe perd 40 % de ses PV."; }],
      ["Payer", "Tu perds un tiers de ton argent.", () => { const p = Math.round(z.ar / 30) * 10; z.ar -= p; return "Ils comptent les billets et s'en vont. Tu perds " + nb(p) + " ₽."; }]] },
    maitre: { i: 448, t: "Le vieux maître", d: z => "Un maître et son Lucario proposent une leçon à " + nomC(faible(z) || z.t[0]) + ".", c: z => [
      ["S'entraîner dur", "+3 niveaux, mais il finit presque K.O.", () => { const m = faible(z) || z.t[0]; for (let i = 0; i < 3; i++) OBJ.bon.f(z, m, 0); m.h = .1; return nomC(m) + " gagne trois niveaux. Il ne tient plus debout."; }],
      ["Méditer", "Toute l'équipe récupère 30 % de ses PV et gagne 10 % en vitesse une fois sur trois.", () => { soigneT(z, .3); if (!rand(3)) { z.t.forEach(m => { m.v = m.v || [0, 0, 0, 0, 0, 0]; m.v[5]++; }); return "Le calme total. Tout le monde va mieux, et gagne 10 % en vitesse."; } return "Le calme total. Tout le monde va mieux."; }]] },
    volt: { i: 100, t: "Les trois cartes", d: z => "Voltorbe pose trois cartes devant toi : un trésor, " + nb(ayA(z, 5)) + " ₽, et une explosion.", p: () => ({ o: shuffle([0, 1, 2]) }), c: (z, e) => ["La carte de gauche", "Celle du milieu", "La carte de droite"].map((t, i) => [t, "", () => { const o = e.q.o[i]; if (!o) { const m = fortM(z); pile1(m, "restes"); pile1(m, "lent"); return "Le trésor ! " + nomC(m) + " repart avec des Restes et une Lentilscope."; } if (o === 1) { z.ar += ayA(z, 5); return "L'argent ! Tu gagnes " + nb(ayA(z, 5)) + " ₽."; } blesseT(z, .35); return "BOUM. Toute ton équipe perd 35 % de ses PV. Voltorbe est mort de rire."; }]).concat([["Ne pas jouer", "Il ne se passe rien.", () => "Voltorbe roule un peu plus loin, vexé."]]) },
    hoopa: { i: 720, pk: 1, t: "Un échange bizarre", d: z => "Hoopa ouvre un anneau et propose d'y jeter " + nomC(faibleM(z)) + ". Quelqu'un d'autre en sortira.", c: z => [
      ["Jeter " + nomC(faibleM(z)), "Il est perdu, avec ses objets. Un Pokémon plus fort prend sa place, au même niveau.", () => { const m = faibleM(z), f = force0(parent(m.k)), l = RACINES.filter(p => force0(p.id) > f + 20 && (!rare(p.id) || !rand(6))), n = cree(evolue(de1(l.length ? l : RACINES).id, m.lv), m.lv, { ha: z.ha, fort: 1, chr: 15 }), av = nomC(m); z.t[z.t.indexOf(m)] = n; return av + " disparaît dans l'anneau. " + nomC(n) + " en sort, un peu perdu."; }, z.t.length > 1],
      ["Jeter de l'argent", nb(ayA(z, 2)) + " ₽ contre deux Œufs rares.", () => { z.ar -= ayA(z, 2); z.oeufs.push({ v: z.v + 10, r: 1 }, { v: z.v + 10, r: 1 }); return "Deux œufs roulent hors de l'anneau. Ils éclosent dans dix vagues."; }, z.ar >= ayA(z, 2)],
      ["Dire non", "Il ne se passe rien.", () => "L'anneau se referme. Hoopa boude."]] },
    chart: { i: 324, t: "La source chaude", d: () => "Chartor chauffe un bassin rien que pour lui. Il reste de la place.", c: z => [
      ["Se baigner", "Toute l'équipe récupère 60 % de ses PV et n'a plus aucun statut.", () => { z.t.forEach(m => { if (m.h) m.s = ""; }); soigneT(z, .6); return "Tout le monde ressort fripé et content. 60 % des PV reviennent."; }],
      ["Prendre du charbon", nomC(z.t[0]) + " reçoit deux objets qui renforcent son type.", () => { const m = z.t[0], t = ti(typesM(m)[0]); pile1(m, "t" + t, 2); return nomC(m) + " reçoit deux fois " + TYON[t] + "."; }]] },
    celeb: { i: 251, t: "Un saut dans le temps", d: () => "Celebi peut te montrer ton équipe dans quelques jours. Ou fouiller dans le passé.", c: z => [
      ["Voir l'avenir", "Toute l'équipe gagne deux niveaux.", () => { z.t.forEach(m => monte(z, m, 2, 1)); return "Ton équipe revient du futur avec deux niveaux de plus."; }],
      ["Fouiller le passé", "Une attaque oubliée au choix pour " + nomC(fortM(z)) + ".", () => { const m = fortM(z); OBJ.mem.f(z, m); return nomC(m) + " se souvient de quelque chose."; }, !!oublis(fortM(z)).length]] },
    cadoi: { i: 225, t: "La tournée", d: () => "Cadoizo livre ses cadeaux avec onze mois d'avance. Il y en a un pour toi.", c: z => [
      ["Ouvrir ton cadeau", "Un objet qui se cumule, au hasard, pour " + nomC(z.t[0]) + ".", () => { const k = de1(["restes", "coque", "griffe", "lent", "bandeau", "graine", "accro"]); pile1(z.t[0], k); return nomC(z.t[0]) + " déballe : " + nomI(k) + "."; }],
      ["Prendre tout le sac", "Une chance sur deux d'avoir quatre objets. Sinon, il te chasse.", () => { if (rand(2)) { const l = Array.from({ length: 4 }, () => [de1(z.t), de1(["restes", "coque", "griffe", "lent", "bandeau", "roche"])]); l.forEach(([m, k]) => pile1(m, k)); return "Jackpot. " + l.map(([m, k]) => nomI(k) + " pour " + nomC(m)).join(", ") + "."; } blesseT(z, .3); return "Il te lance le sac à la figure. Toute ton équipe perd 30 % de ses PV."; }]] }
  };
  const mystere = z => { if (z.v < 3 || z.v % 25 === 0 || [0, 1, 9].includes(z.v % 10) || z.v - (z.my || 0) < 4 || Math.random() > .24) return; z.my = z.v; return z.mk = de1(Object.keys(MYS).filter(x => x !== z.mk && !(z.nz && MYS[x].pk))); };
  const croise = (z, k) => { if (k) z.file.push({ y: "mys", k, q: MYS[k].p ? MYS[k].p() : 0 }); };
  const ANC = { leftovers: "restes", scopelens: "lent", shellbell: "coque", sitrusberry: "baie" };
  const jeuR = (z, m) => { const a = m.o && (ANC[m.o] || tenue(m.o) && m.o); if (a) { pile1(m, a); delete m.o; } const j = jeu(z.ha.t ? m : vrai(m)); if (z.rel && z.rel.length) j.z.mo.r = z.rel; if (z.tp && Object.keys(z.tp).length) j.z.mo.v = EV.map((_, i) => vit(m, i) + (z.tp[i] ? .2 : 0)); return j; };
  const rl = (p, k) => !!(p && p.set.mo && p.set.mo.r && p.set.mo.r.includes(k));

  const TENP = { lifeorb: .3, expertbelt: .2, muscleband: .1, wiseglasses: .1, widelens: .1, rockyhelmet: 1 }, TENU = ["clearamulet", "covertcloak", "safetygoggles", "heavydutyboots", "protectivepads"], TENC = "focussash lumberry airballoon weaknesspolicy redcard throatspray whiteherb salacberry liechiberry petayaberry sitrusberry ejectbutton ejectpack boosterenergy ganlonberry apicotberry starfberry".split(" "), PINCE = ["salacberry", "liechiberry", "petayaberry", "ganlonberry", "apicotberry", "starfberry"];
  const DUO = {
    toxicorb: ["guts quickfeet marvelscale toxicboost poisonheal", "facade", [3, 8]], flameorb: ["guts quickfeet marvelscale flareboost", "facade", [9]],
    damprock: ["drizzle", "raindance"], heatrock: ["drought orichalcumpulse", "sunnyday"], icyrock: ["snowwarning", "snowscape hail chillyreception"], smoothrock: ["sandstream sandspit", "sandstorm"],
    terrainextender: ["grassysurge electricsurge mistysurge psychicsurge hadronengine seedsower", "grassyterrain electricterrain mistyterrain psychicterrain"], lightclay: ["", "reflect lightscreen auroraveil"], boosterenergy: ["protosynthesis quarkdrive", ""],
    punchingglove: ["ironfist", M => M.flags.punch], loadeddice: ["", M => Array.isArray(M.multihit)], bigroot: ["", M => M.drain || M.id === "leechseed"],
    blacksludge: ["", "", [], m => typesM(m).includes("Poison") && "son type Poison"], eviolite: ["", "", [], m => esp({ id: m.k }).nfe && "sa prochaine évolution"]
  };
  const duo = (m, k) => {
    const [t, a, non = [], f] = DUO[k];
    if (typesM(m).some(y => non.includes(ti(y)))) return "";
    const q = [m.a].concat(m.pa || []).find(x => t.split(" ").includes(x)), c = m.m.find(x => typeof a === "string" ? a.split(" ").includes(x) : a(Dex.moves.get(x)));
    return q ? nT(q) : c ? nC(c) : f && f(m) || "";
  };
  const duos = z => Object.keys(DUO).filter(k => O.has(k) && z.t.some(m => OBJ.ten.c(m, k)));
  const tenue = k => k in TENP || TENU.includes(k) || TENC.includes(k) || k in DUO, TEN = Object.keys(TENP).concat(TENU, TENC.slice(0, 10)).filter(k => O.has(k));
  const pile = (p, k) => p ? ((p.set.mo && p.set.mo.i || {})[k] || 0) + ((p.mkvo || {})[k] || 0) : 0;
  const sur = (p, k) => { const n = pile(p, k); return n > 1 ? (1 + TENP[k] * n) / (1 + TENP[k]) : 1; };
  const sort = (p, vif) => {
    const q = p.mkq;
    if (!q || !q.length || !p.hp || !p.isActive || p.item && !TENC.includes(p.item)) return;
    const f = p.hp / p.maxhp, l = (p.item ? [p.item] : []).concat(q), pince = f <= .25 ? 8 : 0;
    const note = k => k === vif ? 5 : { boosterenergy: 10, lumberry: p.status || p.volatiles.confusion ? 9 : 0, sitrusberry: f <= .5 ? 8 : 0, focussash: f === 1 ? 7 : 0, whiteherb: Object.values(p.boosts).some(x => x < 0) ? 6 : 0, airballoon: 4, weaknesspolicy: 3, redcard: 2 }[k] || (PINCE.includes(k) ? pince : 0);
    const k = l.reduce((a, x) => note(x) > note(a) ? x : a);
    if (k === p.item) return;
    l.splice(l.indexOf(k), 1); p.mkq = l; p.setItem(k);
  };
  const vole = (b, p, t) => {
    const l = Object.keys({ ...(t.set.mo || {}).i, ...t.mkvo }).filter(x => pile(t, x) > 0 && !["graine", "baie"].includes(x) && !TENC.includes(x)).sort(), k = l.length && b.sample(l);
    if (!k) return;
    t.mkvo = { ...t.mkvo, [k]: ((t.mkvo || {})[k] || 0) - 1 }; p.mkvo = { ...p.mkvo, [k]: ((p.mkvo || {})[k] || 0) + 1 };
    if (!pile(t, k)) delete t.volatiles["item:" + k];
    if (fixe(k) && !p.volatiles["item:" + k]) p.addVolatile("item:" + k, p, b.dex.items.get(k));
    dire(b, "Accro Griffe", nomI(k) + " change de mains.");
  };
  const fixe = k => k in TENP || TENU.includes(k) || k in DUO && !TENC.includes(k);
  const chef = b => { const p = b.sides[1] && b.sides[1].pokemon[0]; return b.mkraid && p && p.set.mo && p.set.mo.al ? p : null; };
  const camps = b => b.sides.filter(s => s.n % 2 === 0 && s.pokemonLeft), SOLIDE = "superfang ruination naturesmadness guardianofalola endeavor painsplit destinybond".split(" ");
  const estime = (b, p, t) => Math.max(0, ...p.moveSlots.map(s => {
    try {
      const m = b.dex.getActiveMove(s.id);
      if (m.category === "Status") return 0;
      b.runEvent("ModifyMove", p, t, m, m);
      let d = 0;
      for (let i = 0; i < 3; i++) { const x = b.actions.getDamage(p, t, m, true); d += typeof x === "number" ? x / 3 : 0; }
      return d * (Array.isArray(m.multihit) ? 3 : m.multihit || 1) * (m.accuracy === true ? 1 : Math.min(100, m.accuracy) / 100);
    } catch (e) { return 0; }
  }));
  const CIEL = { 10: "raindance", 9: "sunnyday", 5: "sandstorm", 4: "sandstorm", 8: "sandstorm", 14: "snow" }, TERRE = { 12: "electricterrain", 13: "psychicterrain", 11: "grassyterrain", 17: "mistyterrain" };
  const pression = b => {
    const c = chef(b), l = b.sides.filter(s => s.n % 2 === 0).flatMap(s => s.pokemon).filter(p => !p.set.mo.vide);
    return c.set.mo.al < 2 ? 1 : borne(1 + (l.reduce((a, p) => a + p.hp / p.maxhp, 0) / l.length - .24 - .76 * c.hp / c.maxhp) * 3.5, .2, 2.4);
  };
  const RAID = { t: 2.8, k: .2, j: 12, g: .25, u: .7 };
  regle("alpha", {
    onBegin() {
      this.mkraid = { f: 0, x: 1, a: 1, p: 0, cd: 3, ch: 0, g: 0, b: 0, vul: 0, n: 1 };
      this.sides.forEach(s => { const o = s.pokemon[0].set.mo; if (!o || !o.vide) return; s.pokemonLeft = 0; s.pokemon.forEach(p => { p.hp = 0; p.fainted = true; p.status = "fnt"; }); });
    },
    onBeforeTurn() {
      const c = chef(this), o = this.mkraid;
      if (!c || o.f) return;
      const J = camps(this), viv = J.map(s => s.pokemon.filter(p => p.hp > 0)), n = o.n = J.length, moy = l => l.reduce((a, x) => a + x, 0) / Math.max(1, l.length);
      const F = viv.reduce((a, l) => a + Math.max(0, ...l.map(p => estime(this, p, c))), 0) || c.maxhp * .3, x = F / (c.maxhp * .35 * n), T = borne(RAID.t * x ** (x > 1 ? RAID.k : -.5), 1.8, 5), H = Math.round(Math.max(c.maxhp * 1.5, F * T));
      const D = moy(viv.flat().map(p => estime(this, c, p) / p.maxhp)) * (n > 1 ? .75 : 1);
      o.f = F; o.x = H / c.maxhp; o.a = borne((borne(moy(viv.map(l => l.length)) / RAID.j, .27, .45) * borne((x / 5) ** .35, 1, 1.9) / Math.max(.02, D)) ** .9, .3, 8);
      c.maxhp = c.baseMaxhp = c.hp = H;
    },
    onModifyPriority(q, p) { if (this.mkraid.ch && p === chef(this)) return -8; },
    onModifyMove(m, p) { if (this.mkraid.n > 1 && p === chef(this) && ["normal", "any", "adjacentFoe", "randomNormal"].includes(m.target)) m.target = "allAdjacentFoes"; },
    onModifyDamage(d, s, t, m) { const o = this.mkraid, c = chef(this); if (s === c && !m.mkult) return this.chainModify(o.a * [1, 1.12, 1.25][o.p] * pression(this)); if (t === c && o.vul) return this.chainModify(1.5); },
    onDamage(d, t, s, e) {
      const c = chef(this), o = this.mkraid;
      if (t === c) { const r = e && e.effectType !== "Move" ? Math.max(1, Math.round(d / o.x * 2)) : d, bas = o.p < 2 ? Math.floor(c.maxhp * (4 - 2 * o.p) / 6) : 0; return c.hp - r < bas ? Math.max(0, c.hp - bas) : r; }
      if (s === c && e && e.mkult) { const k = t.getMoveHitData(e).typeMod; return Math.max(1, Math.round(t.maxhp * (k > 0 ? 1.35 : k < -1 ? .35 : k < 0 ? .6 : 1) * RAID.u * Math.min(1.25, pression(this)))); }
    },
    onTryHeal(d, t, s, e) { if (t === chef(this) && !(e && ["drain", "leechseed"].includes(e.id))) return Math.max(1, Math.round(d / this.mkraid.x * 2)); },
    onTryHit(t, s, m) { if (s !== t && t === chef(this) && (m.ohko || SOLIDE.includes(m.id))) { this.add("-immune", t); return null; } },
    onTryAddVolatile(v, t) { if (t === chef(this) && ["flinch", "perishsong", "destinybond", "mustrecharge"].includes(v.id)) return null; },
    onSetStatus(s, t) { if (t === chef(this) && ["slp", "frz"].includes(s.id)) { this.add("-immune", t); return false; } },
    onBeforeMovePriority: 300,
    onBeforeMove(p) {
      const o = this.mkraid;
      if (!o.ch || p !== chef(this)) return;
      o.ch = 0;
      if (o.g - p.hp >= o.b) { o.vul = 2; dire(this, "Garde brisée", "Il est sonné : au prochain tour, il prend moitié plus."); return null; }
      const J = camps(this), t = J[0] && J[0].active[0], m = this.dex.getActiveMove(p.set.mo.ult);
      if (!t) return;
      Object.assign(m, { mkult: 1, accuracy: true, self: null, selfBoost: undefined, multihit: undefined, recoil: undefined, hasCrashDamage: false, onTry: undefined, onTryMove: undefined, target: o.n > 1 ? "allAdjacentFoes" : "normal" });
      dire(this, "Attaque ultime", nC(m.id) + " frappe tout le monde.");
      this.actions.useMove(m, p, { target: t });
      return null;
    },
    onFieldResidualOrder: 29,
    onFieldResidual() {
      const c = chef(this), o = this.mkraid;
      if (!c || !c.hp || !c.mkbar) return;
      if (o.vul) o.vul--;
      const ph = c.mkbar.n <= 2 ? 2 : c.mkbar.n <= 4 ? 1 : 0;
      if (ph > o.p) {
        o.p = ph;
        const ty = c.types.map(ti), h = c.hp, M = c.maxhp;
        c.cureStatus(); ["confusion", "leechseed", "taunt", "encore", "disable", "attract", "yawn", "saltcure", "curse", "partiallytrapped", "torment", "healblock"].forEach(v => c.removeVolatile(v));
        dire(this, "Phase " + (ph + 1), ph < 2 ? "Il secoue tout le terrain et frappe plus fort." : c.set.mo.fo ? "Il prend sa vraie forme." : "Il se téracristallise.");
        if (ph < 2) { const k = ty.find(t => CIEL[t] || TERRE[t]); if (k !== undefined) CIEL[k] ? this.field.setWeather(CIEL[k], c) : this.field.setTerrain(TERRE[k], c); }
        else if (c.set.mo.fo) { c.formeChange(c.set.mo.fo, this.effect, true); c.maxhp = c.baseMaxhp = M; c.hp = h; }
        else { c.canTerastallize = c.teraType; this.actions.terastallize(c); }
      }
      if (!o.ch && --o.cd <= 0) {
        o.ch = 1; o.cd = ph > 1 ? 2 : 3; o.g = c.hp; o.b = Math.round(Math.min(o.f * RAID.g * (o.x > 20 ? 1.4 : 1), c.hp * .9));
        dire(this, "Il se concentre", "Enlevez-lui " + Math.max(1, Math.ceil(o.b / c.maxhp * 100)) + " % de ses PV au prochain tour, sinon c'est " + nC(c.set.mo.ult) + ".");
      }
    }
  });
  regle("aventure", {
    onBegin() {
      const H = Object.getPrototypeOf(this.sides[0].pokemon[0]);
      if (!H.mkH) { H.mkH = H.hasItem; H.hasItem = function (x) { return this.mkH(x) || [].concat(x).some(k => (toID(k) in DUO || TENU.includes(toID(k))) && pile(this, toID(k)) > 0) && !this.ignoringItem(); }; }
      this.getAllPokemon().forEach(p => {
        const o = p.set.mo;
        if (!o) return;
        p.mkbaie = pile(p, "baie"); p.mkgr = pile(p, "graine"); p.mkq = (o.q || []).slice();
        if (o.bar > 1) p.mkbar = { t: o.bar, n: o.bar, k: 0 };
        if (o.h < 1) p.hp = Math.max(1, Math.round(p.maxhp * o.h));
        if (o.st) { p.status = o.st; p.statusState = this.initEffectState({ id: o.st, target: p }); if (o.st === "slp") p.statusState.startTime = p.statusState.time = 2; if (o.st === "tox") p.statusState.stage = 0; }
        (o.pp || []).forEach((n, i) => { const s = p.baseMoveSlots[i]; if (s && n >= 0) s.pp = Math.min(s.maxpp, n); });
        if (p.side.n && !o.dr) p.canTerastallize = null;
      });
    },
    onSwitchInPriority: 3,
    onSwitchIn(p) {
      p.mkvu = 1;
      ((p.set.mo || {}).p || []).forEach(a => { if (a === toID(p.ability)) return; delete p.volatiles["ability:" + a]; p.addVolatile("ability:" + a, p, this.dex.abilities.get(a)); });
      Object.keys((p.set.mo || {}).i || {}).forEach(k => { if (!fixe(k) || !pile(p, k)) return; delete p.volatiles["item:" + k]; p.addVolatile("item:" + k, p, this.dex.items.get(k)); });
    },
    onUpdate(p) { if (p.mkres && p.hp) { p.mkres = 0; this.heal(Math.floor(p.maxhp / 2), p, p); } sort(p); },
    onModifySpe(s, p) { if (rl(p, "vent")) return this.chainModify(1.2); },
    onTryHit(t, p, m) { if (t !== p && m.category !== "Status") sort(t, t.runEffectiveness(m) > 0 ? "weaknesspolicy" : "redcard"); },
    onModifyAccuracy(a, t, p) { const x = sur(p, "widelens"); if (typeof a === "number" && x !== 1) return this.chainModify(x); },
    onDamagingHit(d, t, p, m) { const n = pile(t, "rockyhelmet") - 1; if (n > 0 && this.checkMoveMakesContact(m, p, t, true)) this.damage(p.baseMaxhp * n / 6, p, t, this.dex.items.get("rockyhelmet")); if (p !== t && rl(t, "epin")) this.damage(p.baseMaxhp / 10, p, t, this.dex.items.get("stickybarb")); },
    onBeforeMovePriority: 200,
    onBeforeMove(p) { if (p.mkpasse) { p.mkpasse = 0; return null; } },
    onModifyMove(m, p) {
      if (m.flags.sound) sort(p, "throatspray");
      if (m.category === "Status") return;
      const r = pile(p, "roche"), n = pile(p, "multi");
      if (r && !(m.secondaries || []).some(s => s.volatileStatus === "flinch")) m.secondaries = (m.secondaries || []).concat({ chance: Math.min(60, 10 * r), volatileStatus: "flinch" });
      if (n && !m.multihit && !m.selfdestruct && !m.ohko && !m.flags.charge && !m.flags.futuremove && !m.damage) { m.multihit = 1 + n; m.mkmu = n; }
    },
    onBasePower(b, p, t, m) {
      const n = pile(p, "t" + ti(m.type)), k = m.mkmu;
      if (n) this.chainModify(1 + .2 * n);
      const s = sur(p, m.category === "Physical" ? "muscleband" : "wiseglasses"); if (s !== 1) this.chainModify(s);
      if (p.set.mo && p.set.mo.r) {
        const l = p.side.pokemon; let x = 1;
        if (rl(p, "sang") && p.activeMoveActions <= 1) x *= 1.5;
        if (rl(p, "seul") && l.length > 1 && l.filter(q => q.hp > 0).length === 1) x *= 1.6;
        if (rl(p, "vide")) x *= 1 + .1 * (6 - l.length);
        if (rl(p, "arc")) x *= 1 + .04 * new Set(l.flatMap(q => q.types)).size;
        if (rl(p, "rage") && p.hp <= p.maxhp / 3) x *= 1.5;
        if (rl(p, "de")) x *= this.random(60, 201) / 100;
        if (rl(p, "chass") && t.set.mo && (t.set.mo.al || t.set.mo.bar > 1)) x *= 1.25;
        if (rl(p, "coll")) x *= 1 + Math.min(.6, .03 * Object.keys({ ...p.set.mo.i, ...p.mkvo }).reduce((a, q) => a + pile(p, q), 0));
        if (rl(p, "pur") && p.hasType(m.type)) x *= 1.25;
        if (rl(p, "caml") && !p.hasType(m.type)) x *= 1.35;
        if (rl(p, "fusi") && p.set.mo.fu) x *= 1.35;
        if (rl(p, "bril") && p.set.shiny) x *= 1.3;
        if (rl(p, "elan")) x *= 1 + Math.min(.4, .08 * p.activeTurns);
        if (x !== 1) this.chainModify(x);
      }
      if (k) this.chainModify((1 + .25 * k) / (1 + k));
    },
    onModifyDamage(d, p, t, m) { const x = sur(p, "lifeorb") * (t.getMoveHitData(m).typeMod > 0 ? sur(p, "expertbelt") : 1) * (rl(p, "pacte") ? 1.45 : 1) * (rl(t, "pacte") ? 1.25 : 1) * (rl(t, "cara") ? .8 : 1) * (rl(p, "assa") && t.getMoveHitData(m).crit ? 1.5 : 1); if (x !== 1) return this.chainModify(x); },
    onModifyCritRatio(r, p) { const n = pile(p, "lent") + (rl(p, "assa") ? 1 : 0); if (n) return r + n; },
    onFractionalPriority(q, p, t, m) { const n = pile(p, "griffe"); if (n && m && m.category !== "Status" && this.randomChance(Math.min(6, n), 10)) return .1; },
    onAfterMoveSecondarySelf(p, t, m) { const n = pile(p, "coque") + (rl(p, "vamp") ? 1 : 0); if (n && m.totalDamage) this.heal(m.totalDamage * n / 8, p); const g = pile(p, "accro"); if (g && m.totalDamage && t && t !== p && this.randomChance(Math.min(6, g), 10)) vole(this, p, t); },
    onDamagePriority: -40,
    onDamage(d, t, s, e) {
      const B = t.mkbar, mv = e && e.effectType === "Move", d0 = d;
      if (mv && s !== t && rl(t, "boucl") && !t.mkbou) { t.mkbou = 1; d = Math.max(1, Math.floor(d / 2)); }
      if (B && B.n > 1) {
        const g = t.maxhp / B.t, bas = (B.n - 1) * g;
        if (t.hp - d <= bas) {
          let c = 1, r = d - (t.hp - bas), f = 2;
          while (B.n - c > 0 && r >= g * f) { r -= g * f; c++; f *= 2; }
          B.k += c; B.n -= c;
          if (B.n > 0) return Math.max(1, t.hp - Math.round(B.n * g));
        }
      }
      const n = pile(t, "bandeau");
      if (n && mv && d >= t.hp && this.randomChance(Math.min(6, n), 10)) { this.add("-message", "mimik:Bandeau:Il tient avec 1 PV."); return t.hp - 1; }
      if (mv && d >= t.hp && rl(t, "filet") && !t.side.mkfil) { t.side.mkfil = 1; dire(this, "Filet de sécurité", "Il tient avec 1 PV."); return t.hp - 1; }
      if (d >= t.hp && t.mkgr > 0) { t.mkgr--; t.mkres = 1; dire(this, "Résugraine", "Il se relève avec la moitié de ses PV."); return t.hp - 1; }
      if (d !== d0) return d;
    },
    onFieldResidualOrder: 28,
    onFieldResidual() {
      this.getAllActive().filter(p => p.hp > 0).forEach(p => {
        const r = pile(p, "restes"), B = p.mkbar;
        if (r && p.hp < p.maxhp) this.heal(p.maxhp * r / 16, p, p, this.dex.items.get("leftovers"));
        if (rl(p, "regn") && p.hp < p.maxhp) this.heal(p.maxhp / 12, p, p, this.dex.items.get("shedshell"));
        if (p.mkbaie > 0 && p.hp <= p.maxhp / 2) { p.mkbaie--; this.heal(p.maxhp / 4, p, p, this.dex.items.get("sitrusberry")); }
        if (B && B.k) { const n = B.k; B.k = 0; dire(this, n > 1 ? n + " barres brisées" : "Barre brisée", B.n > 1 ? "Encore " + B.n + ", et il s'énerve." : p.set.mo.al ? "Plus qu'une. Achève-le." : "Plus qu'une. Tu peux l'attraper."); if (p.set.mo.al) { p.cureStatus(); Object.keys(p.boosts).forEach(k => { if (p.boosts[k] < 0) { p.boosts[k] = 0; this.add("-setboost", p, k, 0, "[silent]"); } }); } const b = {}; for (let i = 0; i < n; i++) { const k = this.sample(EV.slice(1)); b[k] = (b[k] || 0) + 1; } this.boost(b, p, p, null); }
      });
    }
  });

  const ALP = ["r-legendary_kanto=articuno,zapdos,moltres r-legendary_raikou=raikou r-legendary_entei=entei r-legendary_suicune=suicune r-legendary_regis_g6=regirock,regice,registeel r-legendary_lake_trio=uxie,mesprit,azelf r-legendary_unova=cobalion,terrakion,virizion cKr616BOslU=tapukoko,tapulele,tapubulu,tapufini r-legendary_loyal_three=okidogi,munkidori,fezandipiti",
    "r-legendary_birds_galar=articunogalar,zapdosgalar,moltresgalar r-legendary_sinnoh=heatran,cresselia r-legendary_unova=tornadus,thundurus,landorus E4qdUsfuhh0=nihilego,buzzwole,pheromosa,xurkitree,celesteela,guzzlord r-legendary_ruinous=chienpao,chiyu,tinglu,wochien r-legendary_glas_spec=glastrier,spectrier",
    "r-legendary_sinnoh=darkrai azjEe8oVh3Y=deoxysattack r-legendary_mew=mew r-legendary_kyurem=kyurem r-legendary_dusk_dawn=necrozma r-legendary_ogerpon=ogerpon r-legendary_unova=landorustherian,genesect",
    "r-legendary_kanto=mewtwo r-legendary_lugia=lugia nD9NHjiEsYE=hooh r2BWx32tXXo=groudon,kyogre _jXNiy68kIM=rayquaza",
    "jKVrB60klMY=dialga,palkia iy4WUVI7Lrw=giratina osBuSrEho-U=reshiram,zekrom 22EJRAU4IGM=xerneas,yveltal",
    "37riOeCnnpQ=solgaleo,lunala r-legendary_zac_zam=zacian,zamazenta 3Py1MtAECV0=koraidon,miraidon r-legendary_riders=calyrexice,calyrexshadow r-legendary_kyurem=kyuremblack,kyuremwhite",
    "ZuXI7qcNsHQ=arceus 5V0kzLYkYTM=groudonprimal,kyogreprimal _jXNiy68kIM=rayquazamega NFTemk99fLU=necrozmaultra r-legendary_kanto=mewtwomegax,mewtwomegay r-legendary_origin_forme=dialgaorigin,palkiaorigin"
  ].map(t => t.split(" ").flatMap(x => { const [q, l] = x.split("="); return l.split(",").filter(n => NPS.has(n) && P.has(NPS.get(n).id)).map(n => [NPS.get(n).id, q]); }));
  let NBA = null;
  const ravage = k => {
    if (!NBA) { NBA = new Map(); PK.forEach(p => P.has(p.id) && new Set(apprend(p.id)).forEach(m => NBA.set(m, (NBA.get(m) || 0) + 1))); }
    const ty = esp({ id: k }).types, w = M => M.basePower * (ty.includes(M.type) ? 1.5 : 1) * (NBA.get(M.id) < 6 ? 2 : 1);
    return apprend(k).map(m => Dex.moves.get(m)).filter(M => M.category !== "Status" && M.basePower >= 70 && !M.selfdestruct && !M.mindBlownRecoil && !M.flags.futuremove && !M.damage && !M.ohko).sort((a, b) => w(b) - w(a));
  };
  const ultime = k => (ravage(k)[0] || { id: "hyperbeam" }).id;
  const cogne = (k, m) => { const l = ravage(k).filter(M => !M.flags.recharge && !M.flags.charge && M.priority >= 0 && M.id !== "focuspunch" && !M.self?.volatileStatus), r = l.filter((M, i) => l.findIndex(x => x.type === M.type) === i).slice(0, 4).map(M => M.id); return r.length ? r : m; };
  const sublime = k => { const p = PKI.get(k), l = PK.filter(q => q.d === p.d && q.id !== k && P.has(q.id) && total(q) >= total(p)).sort((a, b) => total(b) - total(a)); return l.length ? P.get(de1(l.filter(q => total(q) === total(l[0]))).id).vrai : ""; };
  const sommet = z => { const l = (z.js ? la(z) : [z]).map(q => Math.max(0, ...q.t.map(m => m.lv))); return l.reduce((a, x) => a + x, 0) / l.length; };
  const nivA = z => Math.max(nivV(z.v), .94 * sommet(z));
  const rude = v => 1.03 + Math.min(v, 100) / 2000;
  const geant = (z, m) => { m.al = 1; m.bar = 6; m.c = false; m.lv = nivo(Math.max(m.lv, sommet(z) * 1.1)); m.m = cogne(m.k, m.m); m.ult = ultime(m.k); m.fo = sublime(m.k); return m; };
  const ARN = { 144: "aurore", 145: "centrale", 146: "volcan", 150: "ruines", 151: "jungle", 243: "centrale", 244: "volcan", 245: "aurore", 249: "abysses", 250: "celeste", 377: "canyon", 378: "aurore", 382: "abysses", 383: "volcan", 384: "celeste", 386: "lune", 483: "cristaux", 484: "abysses", 485: "volcan", 487: "distorsion", 488: "lune", 491: "manoir", 493: "celeste", 643: "volcan", 644: "centrale", 646: "aurore", 649: "centrale", 716: "champis", 717: "ruines", 785: "jungle", 791: "desert", 792: "lune", 793: "megalopole", 794: "jungle", 795: "desert", 796: "centrale", 797: "megalopole", 799: "abysses", 800: "megalopole", 888: "champis", 889: "cristaux", 890: "ruines", 896: "aurore", 897: "manoir", 898: "cerisiers", 1007: "canyon", 1008: "neon" };
  const alpha = (z, L) => {
    const ult = z.v === 150 && z.u === "mydfrije8kdv" && NPS.has("necrozmaultra"), i = z.v / 25 - 1 + (z.ha.l ? 2 : 0), [k, zik] = ult ? [NPS.get("necrozmaultra").id, "NFTemk99fLU"] : de1(i < 7 ? ALP[i] : ALP[5].concat(ALP[6])), m = dur(z, cree(k, nivo(L * (1.03 + .008 * Math.min(i, 8)) + 1), { ha: { ...z.ha, r: 0 }, fort: 1, spe: 12 }), 0), n = m.v ? m.v[0] : 0;
    geant(z, m); m.v = EV.map((_, j) => n + (j ? i > 2 ? 1 : 0 : 4 + Math.min(5, i)));
    if (ult) { m.iv = m.iv.map(() => 31); m.al = 2; m.ult = "lightthatburnsthesky"; }
    return { y: "s", bos: 1, alp: 1, n: "Alpha", l: [m], zik, lieu: ARN[PKI.get(k).d] || "", ult: ult ? 1 : 0 };
  };
  const RIV = [8, 35, 55, 95, 145, 195], CHA = [15, 33, 45, 65, 85, 105, 115, 135, 158, 172, 182, 184, 186, 188, 189];
  const RIVX = [["Blue", "blue"], ["Silver", "silver"], ["Barry", "barry"], ["Nabil", "hop"], ["Tili", "hau"], ["Travis", "bede"], ["Gladio", "gladion"], ["Rosemary", "marnie"]];
  const CLA = [["Gamin", "youngster", [0, 6, 2]], ["Fillette", "lass", [0, 17, 11]], ["Scout", "bugcatcher", [6]], ["Montagnard", "hiker", [5, 4]], ["Nageur", "swimmer", [10]], ["Nageuse", "swimmerf", [10]], ["Scientifique", "scientist", [12, 8, 3]], ["Karatéka", "blackbelt", [1]], ["Combattante", "battlegirl", [1]], ["Canon", "beauty", [17, 11]], ["Pêcheur", "fisherman", [10]], ["Campeur", "camper", [11, 4]], ["Pique-niqueuse", "picnicker", [11, 0]], ["Ornithologue", "birdkeeper", [2]], ["Kinésiste", "psychicf", [13]], ["Ruinemaniac", "ruinmaniac", [4, 5, 7]], ["Marin", "sailor", [10, 1]], ["Jongleur", "juggler", [13, 0]], ["Médium", "medium", [7]], ["Skieur", "skier", [14]], ["Skieuse", "skierf", [14]], ["Dracologue", "dragontamer", [15]], ["Motard", "biker", [3, 16]], ["Guitariste", "guitarist", [12, 3]], ["Cracheur de feu", "firebreather", [9]], ["Pyromane", "burglar", [9, 16]], ["Ouvrier", "worker", [8, 5]], ["Loubard", "roughneck", [16, 3]], ["Clown", "clown", [12, 17]], ["Pokémon Ranger", "pokemonranger", [11, 6, 9]], ["Topdresseur", "acetrainer", 0], ["Topdresseuse", "acetrainerf", 0], ["Vétéran", "veteran", 0], ["Gentleman", "gentleman", 0], ["Éleveuse", "pokemonbreederf", 0], ["Sbire Rocket", "rocketgrunt", [3, 16, 4]], ["Sbire Galaxie", "galacticgrunt", [13, 3, 16]], ["Sbire Plasma", "plasmagrunt", [16, 7, 8]], ["Sbire Skull", "skullgrunt", [3, 16]]];
  const tirage = (z, L, o = {}) => {
    const v = z.v, bio = o.ty || BIO[z.lieu][1];
    for (let i = 0; i < 6000; i++) {
      const p = de1(RACINES), f = force0(p.id), leg = rare(p.id);
      if (z.ha.l && (leg ? total(p) < 480 && L < 50 : v < 50 || f < 600 || rand(3))) continue;
      if (leg && !z.ha.r && !z.ha.l && i < 5000 && (o.boss ? v < 60 || rand(5) : o.dr ? v < 120 || rand(12) : v < 50 || rand(120))) continue;
      if (!z.ha.r && i < 4000 && !p.t.some(t => bio.includes(t))) continue;
      if (!leg && !z.ha.r && i < 3000 && (f > 445 + v * 3 + (o.boss ? 70 : 0) || f < 300 + Math.min(v, 120) * 1.4 + (o.boss ? 60 : 0))) continue;
      return evolue(p.id, L + (o.boss ? 4 : o.dr ? 2 : 0));
    }
    return 129;
  };
  const dur = (z, m, x = Math.floor(z.v / 60)) => { const n = Math.max(0, Math.floor((z.v - 200) / 20)) + x; if (n) m.v = EV.map((_, i) => ((m.v || [])[i] || 0) + n); if (z.v > 250) m.i = { ...m.i, restes: Math.min(4, Math.floor(z.v / 250)) }; return m; };
  const equipe = (z, l, L, o = {}) => l.map((k, i) => { const m = cree(k, nivo(L - (l.length - 1 - i) * L * .03), { ha: z.ha, fort: z.v > 12, chr: 200, spe: o.spe || 60 }); m.dr = 1; if (z.v > 30 && (o.obj || !rand(2))) m.o = de1(SACO); return dur(z, m); });
  const garni = (m, v) => {
    const t = typesM(m).map(y => "t" + ti(y)), l = ["restes", "coque", "griffe", "lent", "bandeau", "roche", "expertbelt", "muscleband", "wiseglasses", "rockyhelmet", "lifeorb", ...t, ...t];
    for (let k = 0; k < 2 + Math.floor(v / 20); k++) pile1(m, de1(l));
    m.iv = m.iv.map(() => 31); m.v = EV.map(() => 1 + Math.floor(v / 50));
    return m;
  };
  const frappe = (m, f) => m.m.some(x => degats(x) && Dex.getImmunity(Dex.moves.get(x).type, typesM(f)));
  const RSP = [22, 10, 7, 5], RCH = [40, 14, 9, 6];
  const prepare = z => { let i = 0; do prepa(z); while (z.v < 15 && i++ < 40 && !z.adv.riv && (z.js ? la(z) : [z]).some(q => q.t.length && z.adv.l.some(f => !q.t.some(m => frappe(m, f))))); };
  const prepa = z => {
    const v = z.v, N = nivA(z) * (aR(z, "dang") ? 1.1 : 1) * (aM(z, "fort") ? 1.12 : 1), L = N * rude(v), F = L * Math.min(1, .9 + v / 280), r = RIV.indexOf(v), ch = z.inf && v > 200 ? (v % 30 === 15 ? (v - 15) / 30 % BOSS.length : -1) : CHA.indexOf(v);
    let a;
    if (!z.inf && v === 200 || z.inf && v % 250 === 0) {
      const k = NPS.get("eternatus") ? NPS.get("eternatus").id : 890, m = cree(k, nivo(N * 1.2), { ha: { ...z.ha, r: 0 }, fort: 1, spe: 1 });
      geant(z, m); a = { y: "s", bos: 1, alp: 1, n: "Alpha", l: [dur(z, m, 2)], zik: "bUG_NS0xqSY", lieu: "ruines", dit: "Il attend au bout du chemin depuis le début." };
    } else if (v % 25 === 0) a = alpha(z, N);
    else if (r >= 0) {
      const l = z.riv.l.slice(0, r + 2).map(k => evolue(k, L + 4)); l.push(l.shift());
      a = { y: "d", riv: 1, n: z.riv.n, spr: z.riv.s, l: equipe(z, l, F * 1.05, { obj: r > 1 }), zik: "-4vpdkEkup8", dit: ["Déjà là ? Montre ce que tu as attrapé.", "J'ai changé d'équipe, tu vas voir.", "On s'est encore croisés. Cette fois je gagne.", "Mon équipe est presque parfaite.", "Plus rien ne m'arrête.", "Le dernier. Donne tout."][r] };
    } else if (ch >= 0) {
      const b = BOSS[z.inf && v > 200 ? ch : Math.min(BOSS.length - 1, v === 189 ? 12 : v > 181 ? 8 + (v - 182) / 2 : ch % 8)], l = b[5].map(k => { const q = mega(PKI.get(k)) ? k : parent(k); return mega(PKI.get(k)) ? v > 100 ? k : NPS.get(toID(esp({ id: k }).baseSpecies)).id : evolue(q, L + 4); });
      a = { y: "d", cha: 1, n: b[0], spr: b[1], l: equipe(z, (z.ha.l ? l.map((k, i) => i < l.length - 1 ? tirage(z, L, { dr: 1 }) : k) : l).slice(-borne(3 + Math.floor(v / 30), 3, 6)), F * 1.1, { obj: v > 30 }), zik: b[3], dit: b[6] };
    } else if (v % 10 === 0) {
      const m = cree(tirage(z, L * 1.15, { boss: 1 }), nivo(F * 1.2 + 1), { ha: z.ha, fort: v > 25, spe: v > 60 ? 2 : 8 });
      m.bar = v < 30 ? 2 : v < 80 ? 3 : v < 150 ? 4 : 5; garni(m, v);
      a = { y: "s", bos: 1, n: "Boss", l: [dur(z, m)] };
    } else if (v > 3 && (v % 5 === 0 || !rand(6))) {
      const bio = BIO[z.lieu][1], c = de1(CLA.filter(x => !x[2] ? v > 25 : x[2].some(t => bio.includes(t)))), n = borne(1 + Math.floor((v + rand(20)) / 24), 1, 5);
      a = { y: "d", n: c[0], spr: c[1], l: equipe(z, Array.from({ length: n }, () => tirage(z, L, { dr: 1, ty: c[2] || 0 })), L * (n > 1 ? .96 : 1.02)) };
    } else a = { y: "s", n: "Sauvage", l: [dur(z, cree(tirage(z, L), nivo(N * (.97 + Math.random() * .1)), { ha: z.ha, spe: RSP[z.o.talent || 0], chr: Math.round(RCH[z.o.chroma || 0] / (aR(z, "etoi") ? 3 : 1)) }))] };
    z.adv = a;
  };

  const blesse = z => z.t.some(m => m.h > 0 && m.h < 1), mort = z => !z.nz && z.t.some(m => !m.h), malade = z => z.t.some(m => m.h && m.s), vides = z => z.t.some(m => (m.pp || []).some((n, i) => m.m[i] && n < ppMax(m.m[i]) * .5));
  const ppMax = x => { const M = Dex.moves.get(x); return M.noPPBoosts ? M.pp : Math.floor(M.pp * 8 / 5); };
  const soigne = (m, q) => { m.h = Math.min(1, m.h + q); };
  const pile1 = (m, k, n = 1) => { m.i = { ...m.i, [k]: ((m.i || {})[k] || 0) + n }; };
  const TYO = ["silk-scarf", "black-belt", "sharp-beak", "poison-barb", "soft-sand", "hard-stone", "silver-powder", "spell-tag", "metal-coat", "charcoal", "mystic-water", "miracle-seed", "magnet", "twisted-spoon", "never-melt-ice", "dragon-fang", "black-glasses", "fairy-feather"];
  const TYON = ["Mouchoir Soie", "Ceinture Noire", "Bec Pointu", "Pic Venin", "Sable Doux", "Pierre Dure", "Poudre Argentée", "Rune Sort", "Peau Métal", "Charbon", "Eau Mystique", "Graine Miracle", "Aimant", "Cuillère Tordue", "Glace Éternelle", "Croc Dragon", "Lunettes Noires", "Plume Enchantée"];
  const VITN = [["PV Plus", "hp-up"], ["Protéine", "protein"], ["Fer", "iron"], ["Calcium", "calcium"], ["Zinc", "zinc"], ["Carbone", "carbos"]];
  const DAPI = "twisted-spoon ability-capsule black-glasses silver-powder never-melt-ice fairy-feather oval-charm ability-patch shiny-charm key-stone tera-orb mega-ring dna-splicers bottle-cap gold-bottle-cap adamant-mint exp-candy-xl x-defense x-sp-atk".split(" ");
  const BAL = { p: ["Poké Ball", 1, "poke-ball"], s: ["Super Ball", 1.5, "great-ball"], h: ["Hyper Ball", 2, "ultra-ball"], m: ["Master Ball", 255, "master-ball"] };
  const RANG = [["Commun", "#ffeccb"], ["Super", "#5fb0ff"], ["Hyper", "#ffcb05"], ["Rare", "#ff5a4f"]];
  const ico = n => `<img class="oi" src="${DAPI.includes(n) ? API : SD + "sprites/itemicons/"}${n}.png" alt="">`;
  const megas = k => PK.filter(p => mega(p) && p.d === PKI.get(k).d && P.has(p.id)).map(p => p.id);
  const OBJ = {
    pot: { n: a => ["Potion", "Super Potion", "Hyper Potion", "Potion Max"][a], d: a => "Rend " + [25, 45, 70, 100][a] + " % des PV.", i: a => ["potion", "super-potion", "hyper-potion", "max-potion"][a], c: m => m.h > 0 && m.h < 1, f: (z, m, a) => soigne(m, [.25, .45, .7, 1][a]) },
    gue: { n: () => "Guérison", d: () => "Tous les PV, et plus aucun statut.", i: () => "full-restore", c: m => m.h > 0 && (m.h < 1 || m.s), f: (z, m) => { m.h = 1; m.s = ""; } },
    rap: { n: a => a ? "Rappel Max" : "Rappel", d: a => a ? "Ranime un Pokémon avec tous ses PV." : "Ranime un Pokémon avec la moitié de ses PV.", i: a => a ? "max-revive" : "revive", c: m => !m.h, f: (z, m, a) => { m.h = a ? 1 : .5; m.s = ""; } },
    cen: { n: () => "Cendre Sacrée", d: () => "Ranime et soigne toute l'équipe.", i: () => "sacred-ash", f: z => z.t.forEach(m => { m.h = 1; m.s = ""; m.pp = []; }) },
    tso: { n: () => "Total Soin", d: () => "Guérit le poison, la brûlure, le sommeil et le reste.", i: () => "full-heal", c: m => m.h > 0 && m.s, f: (z, m) => { m.s = ""; } },
    eth: { n: a => a ? "Max Élixir" : "Élixir", d: a => a ? "Rend tous les PP d'un Pokémon." : "Rend 10 PP à chaque attaque d'un Pokémon.", i: a => a ? "max-elixir" : "elixir", c: m => (m.pp || []).some((n, i) => m.m[i] && n < ppMax(m.m[i])), f: (z, m, a) => { m.pp = a ? [] : m.pp.map((n, i) => m.m[i] ? Math.min(ppMax(m.m[i]), n + 10) : n); } },
    bal: { n: (a, q) => q + " " + BAL[a][0] + (q > 1 ? "s" : ""), d: a => ({ p: "Pour attraper les Pokémon sauvages.", s: "Attrape une fois et demie mieux.", h: "Attrape deux fois mieux.", m: "Ne rate jamais." })[a], i: a => BAL[a][2], f: (z, m, a, q) => { z.b[a] = Math.min(99, z.b[a] + q); } },
    bon: { n: a => a ? "Bonbons pour tous" : "Super Bonbon", d: a => { const n = 1 + (rog().o.bonb || 0); return (n > 1 ? n + " niveaux" : "Un niveau") + " de plus" + (a ? " pour toute l'équipe." : "."); }, i: () => "rare-candy", c: a => true, tous: 1, f: (z, m, a) => (a ? z.t : [m]).forEach(x => monte(z, x, 1 + (z.o.bonb || 0), 1)) },
    plus: { n: a => [0, "Attaque +", "Défense +", "Atq. Spé. +", "Déf. Spé. +", "Vitesse +"][a], d: a => "+20 % en " + STN[a] + " pour toute l'équipe, pendant cinq vagues.", i: a => ["", "x-attack", "x-defense", "x-sp-atk", "x-sp-def", "x-speed"][a], f: (z, m, a) => { z.tp = { ...z.tp, [a]: ((z.tp || {})[a] || 0) + 5 }; } },
    aro: { n: () => "Aromate", d: () => "Change sa nature : 10 % de plus dans la stat qui lui sert le plus.", i: () => "adamant-mint", c: m => m.n !== ideal(m), f: (z, m) => { m.n = ideal(m); } },
    iv: { n: a => a ? "Capsule d'Or" : "Capsule d'Argent", d: a => a ? "Ses six stats montent au maximum de naissance." : "Sa stat la moins bien née monte au maximum.", i: a => a ? "gold-bottle-cap" : "bottle-cap", c: m => m.iv.some(x => x < 31), f: (z, m, a) => { if (a) m.iv = m.iv.map(() => 31); else m.iv[m.iv.indexOf(Math.min(...m.iv))] = 31; } },
    mem: { n: () => "Champi Mémoire", d: () => "Il se souvient d'une attaque oubliée, au choix.", i: () => "big-mushroom", c: m => oublis(m).length > 0, f: (z, m) => { z.file.push({ y: "mem", u: m.u, l: oublis(m) }); } },
    pie: { n: () => "Pierre d'évolution", d: () => "Il évolue tout de suite, peu importe son niveau.", i: () => "moon-stone", c: (m, a, z) => !z.ha.e && suites(m.k).length > 0, f: (z, m) => { z.file.push({ y: "evo", u: m.u, l: suites(m.k) }); } },
    dfu: { n: () => "Séparateur ADN", d: () => "Défait une fusion. Les deux Pokémon repartent chacun de leur côté.", i: () => "dna-splicers", c: m => !!m.fu, f: (z, m) => separe(z, m) },
    tik: { n: () => "Ticket", d: () => "Un ticket de plus pour invoquer des Pokémon.", i: () => "eon-ticket", f: z => stt(z, "pal") },
    rlq: { n: () => "Coffre à relique", d: () => "Une relique de plus, à choisir parmi trois.", i: () => "relic-crown", f: z => { const l = offre(z); if (l.length) z.file.push({ y: "rel", l }); } },
    vit: { n: a => VITN[a][0], d: a => "+10 % en " + STN[a] + ", pour toujours. Ça se cumule.", i: a => VITN[a][1], c: () => true, f: (z, m, a) => { m.v = m.v || [0, 0, 0, 0, 0, 0]; m.v[a]++; } },
    typ: { n: a => TYON[a], d: a => "Attaques " + TYX[a][0] + " +20 %. Ça se cumule.", i: a => TYO[a], c: () => true, f: (z, m, a) => pile1(m, "t" + a) },
    ten: { n: a => nO(a), d: a => /orb$/.test(a) && a in DUO ? `${a === "toxicorb" ? "Empoisonne gravement" : "Brûle"} son porteur à la fin du premier tour. Réveille ${X.and(DUO[a][0].split(" ").map(nT))}, et double Façade.` : dO(a) + (TENC.includes(a) ? " Un seul usage par combat, mais ça se cumule." : a in TENP ? (a === "rockyhelmet" ? " Ça se cumule." : ` +${Math.round(TENP[a] * 100)} % par exemplaire, ça se cumule.`) : ""), i: a => a, c: (m, a) => a in DUO ? !(m.i || {})[a] && !!duo(m, a) : !TENU.includes(a) || !(m.i || {})[a], f: (z, m, a) => { if (!tenue(a)) { m.o = a; return; } pile1(m, a); if (TENC.includes(a)) delete m.o; } },
    ct: { n: a => "CT " + nC(a), d: a => { const M = Dex.moves.get(a); return TYX[ti(M.type)][0] + ", " + { Physical: "physique", Special: "spéciale", Status: "statut" }[M.category] + (M.basePower ? ", puissance " + M.basePower : "") + (M.accuracy === true ? "" : ", précision " + M.accuracy + " %") + ". " + ((C.get(a) || {}).d || ""); }, i: a => "tm-" + Dex.moves.get(a).type.toLowerCase(), c: (m, a, z) => !m.m.includes(a) && (z.ha.a || sait(m, a)), f: (z, m, a) => { if (m.m.length < 4) m.m.push(a); else z.file.push({ y: "cp", u: m.u, m: a }); } },
    pep: { n: a => a ? "Maxi Pépite" : "Pépite", d: a => "Se revend tout de suite.", i: a => a ? "big-nugget" : "nugget", f: (z, m, a) => { z.ar += baseA(z.v) * (a ? 8 : 3); } },
    pil: { n: a => ({ restes: "Restes", coque: "Grelot Coque", bandeau: "Bandeau", griffe: "Vive Griffe", lent: "Lentilscope", roche: "Roche Royale", baie: "3 Baies Sitrus", multi: "Multi-Lentille", graine: "Résugraine", accro: "Accro Griffe" })[a], d: a => ({ restes: "Rend 1/16 des PV à chaque tour.", coque: "Rend 1/8 des dégâts infligés.", bandeau: "10 % de chances de tenir à 1 PV.", griffe: "10 % de chances de jouer en premier.", lent: "Plus de coups critiques.", roche: "10 % de chances d'apeurer.", baie: "Se mange toute seule sous la moitié des PV.", multi: "Chaque attaque frappe une fois de plus, 25 % de dégâts en plus.", graine: "Le relève une fois, avec la moitié de ses PV.", accro: "10 % de chances de voler un objet à chaque attaque." })[a] + (a === "baie" ? "" : " Ça se cumule."), i: a => ({ restes: "leftovers", coque: "shell-bell", bandeau: "focus-band", griffe: "quick-claw", lent: "scope-lens", roche: "kings-rock", baie: "sitrus-berry", multi: "wide-lens", graine: "revival-herb", accro: "grip-claw" })[a], c: () => true, f: (z, m, a) => pile1(m, a, a === "baie" ? 3 : 1) },
    eq: { n: a => ({ exp: "Multi Exp", oeuf: "Œuf Chance", piece: "Pièce Rune", chroma: "Charme Chroma", talent: "Charme Talent", tera: "Orbe Téra", carte: "Carte", bonb: "Bonbonnière" })[a], d: a => ({ exp: "Ceux qui ne se battent pas gagnent plus d'expérience. Ça se cumule trois fois.", oeuf: "Toute l'équipe gagne 25 % d'expérience en plus. Ça se cumule.", piece: "30 % d'argent en plus. Ça se cumule.", chroma: "Beaucoup plus de chromatiques. Ça se cumule trois fois.", talent: "Deux fois plus de Pokémon spéciaux. Ça se cumule trois fois.", tera: "Une Téracristallisation par combat.", carte: "Deux endroits de plus au choix à chaque voyage.", bonb: "Les bonbons donnent un niveau de plus. Ça se cumule trois fois." })[a], i: a => ({ exp: "exp-share", oeuf: "lucky-egg", piece: "amulet-coin", chroma: "shiny-charm", talent: "oval-charm", tera: "tera-orb", carte: "town-map", bonb: "exp-candy-xl" })[a], f: (z, m, a) => { z.o[a] = (z.o[a] || 0) + 1; } },
    cap: { n: () => "Capsule Talent", d: () => "Change le talent du Pokémon pour un autre des siens.", i: () => "ability-capsule", c: m => libres(m).length > 0, f: (z, m) => { m.a = de1(libres(m)); note(z, nomC(m) + " a maintenant le talent " + nT(m.a) + "."); } },
    pas: { n: () => "Pilule Talent", d: () => "Un talent de plus" + (rog().ha.t ? ", au hasard." : ", tiré parmi les siens."), i: () => "ability-patch", c: (m, a, z) => libres(m, z.ha).length > 0, f: (z, m) => { const t = de1(libres(m, z.ha)); m.pa = (m.pa || []).concat(t); note(z, nomC(m) + " a aussi le talent " + nT(t) + "."); } },
    fus: { n: () => "Pointeau ADN", d: () => "Deux Pokémon n'en font plus qu'un. Pour chaque stat, il garde la meilleure des deux.", i: () => "dna-splicers", c: m => !m.fu, f: () => {} },
    meg: { n: () => "Méga-Gemme", d: () => "Méga-Évolution définitive.", i: () => "key-stone", c: m => !m.fu && megas(m.k).length && !mega(PKI.get(m.k)), f: (z, m) => { const k = de1(megas(m.k)); note(z, nomC(m) + " devient " + nP(k) + " !"); m.k = k; if (!z.ha.t) { m.a = P.get(k).tal[0]; vrai(m); } } },
    oeu: { n: a => ["Œuf", "Œuf rare", "Œuf légendaire"][a], d: a => "Éclot dans dix vagues et débloque un Pokémon pour tes prochains départs.", i: () => "mystery-egg", f: (z, m, a) => { z.oeufs.push({ v: z.v + 10, r: a }); } }
  };
  const dT = a => (T.get(a) || {}).d || "", sait = (m, a) => apprend(m.k).includes(a) || m.fu && apprend(m.fu).includes(a);
  const ideal = m => { const b = bases(m), r = b[5] >= 85; return b[1] >= b[3] ? r ? "Jolly" : "Adamant" : r ? "Timid" : "Modest"; };
  const oublis = m => [...new Set(lecons(m.k).concat(m.fu ? lecons(m.fu) : []).filter(x => x[0] <= m.lv && !m.m.includes(x[1])).sort((a, b) => b[0] - a[0]).map(x => x[1]))].slice(0, 16);
  const baseA = v => Math.round(12 * (1 + v / 9) ** 1.45) * 10;
  const cible = (z, c) => { const o = OBJ[c[0]]; return !!o.c && !(o.tous && c[1]); };
  const possibles = (z, c) => cible(z, c) ? z.t.map((m, i) => i).filter(i => OBJ[c[0]].c(z.t[i], c[1], z)) : [];
  const CTX = CI.filter(x => { const M = Dex.moves.get(x); return M.exists && !M.isZ && !M.isMax && !["struggle", "sketch", "celebrate", "holdhands", "splash", "happyhour", "revivalblessing", "teleport", "batonpass", "shedtail"].includes(x); });
  const ctAu = (z, r) => { for (let i = 0; i < 60; i++) { const m = de1(z.t), a = de1(z.ha.a ? CTX : apprend(m.k).filter(x => CTX.includes(x))), M = Dex.moves.get(a); if (m.m.includes(a)) continue; const p = (M.basePower || (M.category === "Status" ? 65 : 70)) * (M.multihit ? 2.5 : 1); if (p >= [0, 60, 85][r] && p <= [65, 90, 400][r]) return ["ct", a]; } return ["pep", 0]; };
  const lot = (z, r) => {
    const H = [
      () => [[["bal", "p", 5], z.nz ? 3 : 6], [["pot", 0], blesse(z) ? 9 : 0], [["pot", 1], blesse(z) && z.v > 15 ? 6 : 0], [["eth", 0], vides(z) ? 5 : 0], [["bon", 0], 4], [["tso", 0], malade(z) ? 5 : 0], [["rap", 0], mort(z) ? 7 : 0], [ctAu(z, 0), 3], [["pil", "baie"], 4], [["ten", de1(["lumberry"].concat(PINCE))], 2], [["plus", 1 + rand(5)], 5]],
      () => [[["bal", "s", 5], 5], [["pot", 2], blesse(z) ? 6 : 0], [["rap", 0], mort(z) ? 10 : 0], [["vit", rand(6)], 9], [["typ", ti(de1(typesM(de1(z.t))))], 9], [["ten", de1(TEN)], 10], (q => [["ten", de1(q)], q.length ? 8 : 0])(duos(z)), [["pep", 0], 3], [ctAu(z, 1), 4], [["bon", 1], 3], [["eq", "exp"], (z.o.exp || 0) < 3 ? 3 : 0], [["pil", "baie"], 3], [["plus", 1 + rand(5)], 3], [["tik", 0], 3], [["pie", 0], 5], [["aro", 0], 4], [["mem", 0], 4], [["iv", 0], 4]],
      () => [[["bal", "h", 5], 4], [["pot", 3], blesse(z) ? 5 : 0], [["rap", 1], mort(z) ? 9 : 0], [["pil", de1(["restes", "coque", "bandeau", "griffe", "lent", "roche"])], 14], [["eq", de1(["exp", "oeuf", "piece"].filter(k => k !== "exp" || (z.o.exp || 0) < 3))], 5], [["cap", 0], 3], [["pep", 1], 3], [ctAu(z, 2), 6], [["oeu", 0], 4], [["bon", 1], 4], [["dfu", 0], 6], [["pil", "graine"], 5], [["pil", "accro"], 4], [["eq", "carte"], z.o.carte ? 0 : 3], [["eq", "bonb"], (z.o.bonb || 0) < 3 ? 3 : 0]],
      () => [[["bal", "m", 1], 4], [["pas", 0], z.t.some(m => OBJ.pas.c(m, 0, z)) ? 8 : 0], [["pil", "multi"], 4], [["fus", 0], z.t.length > 1 ? 5 : 0], [["meg", 0], z.t.some(m => OBJ.meg.c(m)) ? 7 : 0], [["eq", de1(["chroma", "talent", "tera"].filter(k => (z.o[k] || 0) < (k === "tera" ? 1 : 3)).concat("oeuf"))], 4], [["cen", 0], mort(z) ? 4 : 0], [["oeu", 1 + !rand(6)], 4], [["rlq", 0], aM(z, "nu") || !offre(z).length ? 0 : 5], [["iv", 1], 4]]
    ][r]().filter(x => x[1] && (!cible(z, x[0]) || possibles(z, x[0]).length));
    let t = Math.random() * H.reduce((a, x) => a + x[1], 0);
    for (const x of H) if ((t -= x[1]) <= 0) return x[0].concat(x[0][0] === "bal" ? [] : []);
    return ["pep", 0];
  };
  const chanceux = z => z.t.filter(m => m.c).length;
  const sorte = c => c[0] + (["pil", "eq", "ten", "vit", "typ", "plus"].includes(c[0]) ? c[1] : ""), BESOIN = ["pot", "gue", "rap", "cen", "tso", "eth", "bal"];
  const butin = z => {
    const n = (z.adv.y === "d" || z.adv.bos ? 4 : 3) + (aR(z, "vitr") ? 1 : 0), l = [];
    for (let i = 0; l.length < n && i < 60; i++) {
      const x = rand(1000) - chanceux(z) * 22 - (aR(z, "tref") ? 70 : 0) - (aR(z, "dang") ? 140 : 0) - (z.adv.cha || z.adv.riv || z.adv.bos ? 60 : 0), r = Math.max(z.adv.alp ? l.length ? 1 : 3 : l.length ? 0 : z.adv.cha || z.adv.bos ? 2 : z.adv.y === "d" ? 1 : 0, x < 22 ? 3 : x < 120 ? 2 : x < 370 ? 1 : 0), c = lot(z, r);
      if (!l.some(q => q.c[0] === c[0] && (q.c[1] === c[1] || c[0] === "plus")) && (i > 40 || !(z.vus || []).includes(sorte(c)))) l.push({ r, c });
    }
    z.vus = (z.vus || []).concat(l.map(q => sorte(q.c)).filter(x => !BESOIN.some(b => x === b))).slice(-10);
    return l.sort((a, b) => a.r - b.r);
  };
  const boutique = z => {
    const v = z.v, l = [[["pot", 0], .3, 1], [["eth", 0], .5, 1], [["rap", 0], 1.8, 1], [["bal", "p", 5], .6, 1], [["pot", 1], .55, 11], [["tso", 0], .7, 11], [["bal", "s", 5], 1.1, 15], [["pot", 2], .9, 31], [["eth", 1], 1.2, 31], [["bal", "h", 5], 1.7, 45], [["rap", 1], 3, 51], [["pot", 3], 1.5, 61], [["gue", 0], 1.9, 71], [["cen", 0], 9, 91], [["dfu", 0], 3, 10]];
    return l.filter(x => v >= x[2] && (x[0][0] !== "dfu" || z.t.some(m => m.fu)) && !(z.nz && ["rap", "cen"].includes(x[0][0])) && !(x[0][0] === "pot" && l.some(y => y[0][0] === "pot" && y[0][1] === x[0][1] + 2 && v >= y[2]))).concat(["toxicorb", "flameorb"].filter(k => duos(z).includes(k)).map(k => [["ten", k], 1.4])).map(x => ({ c: x[0], p: Math.round(baseA(v) * x[1] / 10) * 10 }));
  };
  const prixR = z => Math.round(baseA(z.v) * (aR(z, "march") ? .25 : .5) * 2 ** z.re / 10) * 10;

  const note = (z, t) => { z.jn = (z.jn || 0) + 1; z.jl = (z.jl || []).concat([[z.jn, z.v, t]]).slice(-24); };
  const aux = (z, t) => { const W = co(); if (W) la(W).forEach(q => { if (q !== z) note(q, t); }); };
  const copie = x => JSON.parse(JSON.stringify(x)), nivs = z => Object.fromEntries(z.t.map(m => [m.u, m.lv]));
  const montes = (z, l) => z.t.filter(m => l[m.u] && l[m.u] !== m.lv).map(m => nomC(m) + " " + nb(l[m.u]) + " → " + nb(m.lv)).join(", ");
  const diff = (a, b) => {
    if (a.lv !== b.lv) return ["niveau " + nb(a.lv) + " → " + nb(b.lv)];
    const s = statsM(a), t = statsM(b), l = s.map((x, i) => x !== t[i] && STN[i] + " " + nb(x) + " → " + nb(t[i])).filter(Boolean), i = a.i || {};
    if (a.n !== b.n) l.unshift(natF(a.n) + " → " + natF(b.n));
    if (a.h !== b.h) l.push("PV " + nb(pvM(a)[0]) + " → " + nb(pvM(b)[0]));
    Object.entries(b.i || {}).forEach(([k, n]) => { if (i[k] && n !== i[k]) l.push("× " + i[k] + " → × " + n); });
    return l;
  };
  const monte = (z, m, dn, fort) => {
    const cap = fort ? 9999 : capV(z.v);
    m.x += dn;
    while (m.x >= 1 && m.lv < cap) {
      m.x--; m.lv++;
      if (z.ha.a) { if (!rand(3)) z.file.push({ y: "cp", u: m.u, m: de1(CTX) }); }
      else lecons(m.k).filter(x => x[0] === m.lv).forEach(x => { if (m.m.includes(x[1])) return; if (m.m.length < 4) { m.m.push(x[1]); note(z, nomC(m) + " apprend " + nC(x[1]) + "."); } else z.file.push({ y: "cp", u: m.u, m: x[1] }); });
      evolution(z, m);
    }
    if (m.lv >= cap) m.x = Math.min(m.x, .99);
  };
  const evolution = (z, m) => {
    if (z.file.some(e => e.y === "evo" && e.u === m.u) || m.non === m.lv) return;
    let l = [];
    if (z.ha.e) { if (m.lv % 16 === 0) for (let i = 0; i < 900 && !l.length; i++) { const p = de1(PK); if (!mega(p) && P.has(p.id) && p.id !== m.k && total(p) > Math.min(560, total(PKI.get(m.k)) + 20) && (!rare(p.id) || !rand(8))) l = [p.id]; } }
    else l = suites(m.k).filter(k => seuil(esp({ id: k })) <= m.lv);
    if (l.length) z.file.push({ y: "evo", u: m.u, l });
  };
  const mue = (z, m, k) => {
    const av = nomC(m), i = P.get(m.k).tal.indexOf(m.a); m.k = k; stt(z, "evo");
    if (!z.ha.t) { m.a = P.get(k).tal[i] || P.get(k).tal[0]; vrai(m); }
    if (z.ha.s) m.rs = shuffle(PKI.get(k).s.slice());
    note(z, av + " évolue en " + nP(k) + " !");
    lecons(k).filter(x => x[0] <= 1).slice(0, 2).forEach(x => { if (z.ha.a || m.m.includes(x[1]) || !degats(x[1])) return; if (m.m.length < 4) m.m.push(x[1]); else z.file.push({ y: "cp", u: m.u, m: x[1] }); });
  };
  const eclosions = z => { z.oeufs.filter(o => o.v <= z.v).forEach(o => { const l = RACINES.filter(p => o.r === 2 ? rare(p.id) : !rare(p.id) && (o.r ? cout0(p.id) > 3 : true)), n = l.filter(p => !fiche0(p.id)), p = de1(n.length && !rand(3) ? n : l), m = { k: p.id, a: de1(P.get(p.id).tal), c: !rand(8) }; co() ? evt(co(), z, { y: "deb", m, q: 5 }) : debloque(m, 5); z.file.push({ y: "oeuf", k: p.id, c: m.c }); }); z.oeufs = z.oeufs.filter(o => o.v > z.v); };

  const NS = 5, parties = m => Object.entries(RG.run).filter(([, z]) => z.mo === m).sort((a, b) => b[1].maj - a[1].maj);
  const casier = z => { const k = Object.keys(RG.run).find(x => RG.run[x].u === z.u); if (k) return k; let i = 0; while (RG.run[i ? z.mo + "-" + i : z.mo]) i++; return i ? z.mo + "-" + i : z.mo; };
  const mieux = (a, b) => a.u === b.u && a.v !== b.v ? a.v > b.v : a.maj >= b.maj;
  const range = z => { if (!z || !z.u || RG.fini.includes(z.u)) return; const k = z.mo === "rdj" ? "rdj" : casier(z); if (!RG.run[k] || !mieux(RG.run[k], z)) RG.run[k] = z; };
  const jette = u => { RG.fini = RG.fini.filter(x => x !== u).concat(u).slice(-200); Object.keys(RG.run).forEach(k => { if (RG.run[k].u === u) delete RG.run[k]; }); };

  let QJ = 0, LOT = 0;
  const LOC = [];
  const PTS = [10, 10, 7, 5, 4], moiJ = () => online() ? me() : G().qui || 0, co = () => { const w = G().rog; return w && w.mo === "rco" ? w : null; };
  const rog = () => { const w = G().rog; return w.js ? w.js[QJ] || w.js[0] : w; };
  const enreg = () => { const W = co(), z = rog(); if (LOT) return; if (W) { W.maj = Date.now(); return commit("arene"); } if (z.u) { GA.suit(z, z.u, z.v); z.maj = Date.now(); RG.run[casier(z)] = z; RG.rec[z.mo] = Math.max(RG.rec[z.mo] || 0, z.v); garde(); } commit("arene"); };
  const coche = d => Object.fromEntries(Object.keys(HAS).map(k => [k, !!(d && d[k])]));
  const equipe0 = (l, ha, pts, max) => {
    if (ha.l) pts = 99;
    const r = ha.d ? Array.from({ length: Math.min(3, max) }, () => ({ k: de1(RACINES.filter(p => ha.l ? rare(p.id) && total(p) >= 480 : !rare(p.id) || !rand(9))).id })) : (Array.isArray(l) ? l : []).map(e => e && ({ ...e, f: Array.isArray(e.f) ? e.f : fiche0(e.k) })).filter(e => e && e.f && RACINES.some(p => p.id === e.k) && (pts -= cout(e.k, e.f)) >= 0).slice(0, max);
    return r.map(e => { const f = e.f || [1, 0, 0], tl = P.get(e.k).tal, m = cree(e.k, 5, { ha, spe: 1e9 }); if (!ha.t) m.a = tl[e.a] && (e.a === 0 || f[2] >> e.a & 1) ? tl[e.a] : tl[0]; if (!ha.d) m.c = !!(e.c && f[0] & 2); if (f[0] & 4 && passif(e.k, m.a)) m.pa = [...new Set((m.pa || []).concat(passif(e.k, m.a)))]; m.iv = m.iv.map(x => Math.max(x, 12)); return ha.a ? m : varie(m); });
  };
  const varie = m => {
    const l = m.m.filter(degats).map(x => Dex.moves.get(x).type), q = apprend(m.k).filter(x => { const M = Dex.moves.get(x); return degats(x) && M.basePower >= 35 && M.basePower <= 60 && !l.includes(M.type) && !M.flags.charge && !M.flags.recharge && !M.selfdestruct; }), s = q.filter(x => typesM(m).includes(Dex.moves.get(x).type));
    if (new Set(l).size > 1 || !q.length) return m;
    if (m.m.length > 3) m.m.splice(Math.max(0, m.m.findIndex(x => !degats(x))), 1);
    m.m.push(de1(s.length ? s : q));
    return m;
  };
  const neufZ = (m, ha, t, u) => ({ mo: m, u, v: 1, inf: m === "rin" || !!ha.i, nz: m === "rnz" || !!ha.n, ha, t, ar: 160, b: { p: 6, s: 0, h: 0, m: 0 }, o: {}, oeufs: [], lieu: de1(Object.keys(BIO)), zik: "", ph: "", file: [], re: 0, pris: [], mrt: [], stat: { ko: 0, cap: 0, ch: 0 } });
  const rival = (t, ha) => { const v = de1(RIVX), q = shuffle(DEP.filter(k => !t.some(m => m.k === k)))[0], pool = shuffle(RACINES.filter(p => ha.l ? rare(p.id) && total(p) >= 480 : !rare(p.id) && force0(p.id) > 460).map(p => p.id)); return { n: v[0], s: v[1], l: [q, ...pool.slice(0, 5), pool[6]] }; };
  const jeton = () => Date.now().toString(36) + rand(1e6).toString(36);
  const lance0 = (d, m) => {
    const dj = d.dj && GA.defi(), ha = dj ? coche(dj.ha) : coche(["rha", "rnz"].includes(m) ? d.ha : { l: d.ha && d.ha.l }), z = neufZ(dj ? "rdj" : m, ha, equipe0(dj ? dj.l.map(k => ({ k, a: 0, f: [1, 0, 0] })) : d.l, ha, dj ? 99 : 10, !dj && d.mal && d.mal.qua ? 4 : 6), jeton());
    if (!dj && d.mal) z.mal = Object.keys(MAL).filter(k => d.mal[k]);
    if (dj) z.dj = GA.jour();
    if (!z.t.length) return;
    if (dj && RG.run.rdj) jette(RG.run.rdj.u);
    z.riv = rival(z.t, ha);
    air(z);
    G().rog = z; RG.nb++;
    prepare(z); va();
  };
  const air = z => { const l = ZIK.filter(x => x.d === z.lieu), q = l.length && rand(3) ? l : ZIK; z.zik = de1(q).id; };
  const va = () => {
    if (co()) return vaC(co());
    const g = G(), z = rog(), R = X.R, a = z.adv;
    if (!z.t.some(m => m.h)) return fin(z, 0);
    [R.names, R.looks, R.ids].forEach(l => l.splice(1));
    R.names.push(a.n + " (ordi)"); R.looks.push(X.randomLook()); if (online()) R.ids.push("ordi1");
    z.ph = "va"; z.ix = z.t.map((_, i) => i).filter(i => z.t[i].h > 0); z.re = 0; z.pris = [];
    Object.assign(g, { rg: 1, h: 1, eq: [z.ix.map(i => jeuR(z, z.t[i])), a.l.map(jeu)], ordre: [0, 1], fmt: "solo", niv: false, tera: !!z.o.tera, gen: 9, reg: [], lvl: a.y === "s" && !a.bos ? z.v < 25 ? 0 : 1 : z.v < 10 ? 0 : z.v < 45 ? 1 : 2, zik: a.zik || z.zik, zif: a.zik && a.bos ? 1 : 0, lieu: a.lieu || z.lieu, al: a.alp ? 1 : 0 });
    z.maj = Date.now(); RG.run[casier(z)] = z; RG.rec[z.mo] = Math.max(RG.rec[z.mo] || 0, z.v); garde();
    demarre();
  };

  const tauxC = k => { const p = PKI.get(k); return /l/.test(p.c) ? 12 : /[fu]/.test(p.c) ? 24 : borne(255 - (total(p) - 200) * .7, 40, 255); };
  const ciblB = () => { if (!co()) return 1; const l = cb().b.sides.filter((s, i) => i % 2 && s.pokemonLeft); return l.length === 1 && l[0].active[0] && l[0].active[0].hp ? l[0].n : -1; };
  const advB = () => { const a = G().rog.adv, i = ciblB(); return a.cs ? i < 0 ? a.cs[0][0] : a.cs[(i - 1) / 2][0] : a.l[0]; };
  const proba = b => { const i = ciblB(), f = i > 0 && cb().b.sides[i].active[0]; if (!f) return 0; if (BAL[b][1] > 100) return 1; const x = (3 * f.maxhp - 2 * f.hp) / (3 * f.maxhp) * tauxC(advB().k) * BAL[b][1] * (["slp", "frz"].includes(f.status) ? 2.5 : f.status ? 1.5 : 1) * (aR(rog(), "appat") ? 1.5 : 1); return Math.min(1, (x / 255) ** .75); };
  const barre = () => { const i = ciblB(), f = i > 0 && cb().b.sides[i].active[0]; return f && f.mkbar && f.mkbar.n > 1; };
  const lance = (k, d, i = 0) => {
    const g = G(), W = co(); if (W) QJ = g.ordre[i];
    const z = rog(), B = cb().b, r = B.sides[i].activeRequest;
    if (!attend(i) || !r || r.forceSwitch || z.adv.y !== "s") return;
    let c;
    if (k === "bal") {
      if (!(z.b[d] > 0) || z.adv.alp || barre() || ciblB() < 0 || z.nz && z.cl) return;
      z.b[d]--;
      const p = proba(d), q = p ** .25; let n = 0; while (n < 4 && Math.random() < q) n++;
      c = { bal: d, n: Math.min(3, n), ok: n > 3 || p === 1 };
    } else {
      if (z.adv.bos) return;
      const a = B.sides[i].active[0], f = B.sides[i % 2 ? 0 : 1].active[0] || a; c = { fui: 1, ok: Math.random() < borne(.5 + .4 * (a.getStat("spe") - f.getStat("spe")) / f.getStat("spe"), .35, .97) };
    }
    if (!W) { g.coups.push({ ...c, a: c.ok ? null : ordi(1) }); g.att = {}; return avance(); }
    g.coups.push({ ...c, s: i, v: ciblB(), att: !c.ok });
    if (c.ok) g.att = {}; else g.att[i] = "passe";
    avance();
  };

  const fin = (z, g) => {
    const l = z.t.slice().sort((a, b) => puiss(b) - puiss(a));
    z.ph = "fin"; z.g = g; z.nv = [];
    GA.suit(z, z.u, z.v);
    jette(z.u);
    if (z.v >= 10 && l[0]) honore(z, l[0]);
    z.oeufs = []; garde(1); z.u = "";
    commit("arene");
  };
  const honore = (z, m) => {
    const id = m.u + "." + (z.u || z.v), e = { id, v: z.v, d: Date.now(), x: propre(m) };
    if (!e.x || RG.pan.some(q => q.id === id)) return;
    RG.pan.push(e); z.nv.push(m.u);
    RG.pan.sort((a, b) => puiss(b.x) - puiss(a.x));
    RG.pan.splice(PMAX).forEach(q => RG.ote.push(q.id));
    RG.ote = RG.ote.filter(q => q !== id || !RG.pan.some(w => w.id === q)).slice(-80);
  };
  const ent = (x, a, b, d) => Number.isFinite(x) ? borne(Math.round(x), a, b) : d;
  const propre = m => {
    if (!m || !PKI.has(m.k) || !P.has(m.k)) return null;
    const cp = [...new Set((Array.isArray(m.m) ? m.m : []).map(toID))].filter(x => C.has(x)).slice(0, 4), six = (l, a, b, d) => EV.map((_, i) => ent((l || [])[i], a, b, d)), r = { k: m.k, u: String(m.u || "x").slice(0, 12), lv: ent(m.lv, 1, 9999, 5), x: 0, a: T.has(m.a) ? m.a : P.get(m.k).tal[0], m: cp.length ? cp : ["tackle"], iv: six(m.iv, 0, 31, 15), n: NATS.includes(m.n) ? m.n : "Serious", c: !!m.c, h: 1 };
    if (m.o && O.has(m.o)) r.o = m.o;
    if (m.sp) r.sp = 1;
    const pa = (Array.isArray(m.pa) ? m.pa : []).filter(t => T.has(t)).slice(0, 12); if (pa.length) r.pa = pa;
    if (m.fu && PKI.has(m.fu) && P.has(m.fu)) { r.fu = m.fu; if (Array.isArray(m.fs)) r.fs = six(m.fs, 1, 255, 60); }
    if (tals(r).includes(r.a)) vrai(r);
    if (m.v) r.v = six(m.v, 0, 5000, 0);
    if (Array.isArray(m.rt)) { const t = m.rt.filter(x => TYE.includes(x)).slice(0, 2); if (t.length) r.rt = t; }
    if (Array.isArray(m.rs)) r.rs = six(m.rs, 1, 255, 60);
    if (m.i && typeof m.i === "object") { const i = {}; Object.keys(m.i).forEach(k => { if (/^(restes|coque|bandeau|griffe|lent|roche|baie|multi|graine|accro|t\d{1,2})$/.test(k) || tenue(k)) i[k] = ent(m.i[k], 0, k === "multi" ? 9 : 5000, 0); }); r.i = i; }
    return r;
  };

  const bilanT = (z, S0) => {
    let tete = -1;
    S0.pokemon.forEach(p => { const i = z.ix[+p.name], m = z.t[i]; m.h = p.fainted || !p.hp ? 0 : p.hp / p.maxhp; m.s = m.h ? p.status : ""; if (!p.transformed) m.pp = p.baseMoveSlots.map(s => s.pp); if ((m.i || {}).baie) m.i.baie = p.mkbaie || 0; if ((m.i || {}).graine) m.i.graine = p.mkgr || 0; Object.entries(p.mkvo || {}).forEach(([k, n]) => { if (n > 0) { pile1(m, k, n); note(z, nomC(m) + " garde l'objet volé : " + nomI(k) + "."); } }); if (p.isActive && m.h) tete = i; m.vu = p.mkvu ? 1 : 0; });
    if (tete > 0) z.t.unshift(z.t.splice(tete, 1)[0]);
  };
  const enterre = z => { if (!z.nz) return; const l = z.t.filter(m => !m.h); if (!l.length) return; l.forEach(m => { z.mrt.push({ n: nomC(m), k: m.k, lv: m.lv, v: z.v }); note(z, nomC(m) + " est mort."); }); z.mrt = z.mrt.slice(-60); z.t = z.t.filter(m => m.h); };
  const gagne = (z, a, part = 1) => {
    const nv = nivV(z.v), gr = nivV(z.v + 1) - nv, kx = a.cha || a.riv || a.bos ? 2 : a.y === "d" ? 1.5 : 1, mx = 1 + .25 * (z.o.oeuf || 0) + (aR(z, "ment") ? .4 : 0), lv = nivs(z), ar = z.ar;
    stt(z, "vag"); ["bos", "cha", "riv", "alp"].forEach(k => a[k] && stt(z, k));
    z.t.filter(m => m.h).forEach(m => { const q = (gr + Math.max(-gr * .8, (nv + 1 + 2.5 / Math.sqrt(z.v) + nv * .02 * (mx - 1) * 4 - m.lv) * .25)) * (1 + (kx - 1) * .35) * mx; monte(z, m, Math.max(.04, q) * (m.vu ? 1 : Math.min(1, .3 + .3 * (z.o.exp || 0)))); });
    const or = Math.round(baseA(z.v) * part * (a.alp ? 5 : a.cha || a.riv ? 3 : a.y === "d" ? 1.6 : a.bos ? 2 : .45) * (1 + .3 * (z.o.piece || 0)) * (aM(z, "fau") ? .5 : 1) / 10) * 10;
    z.ar += or;
    if (aR(z, "tire")) z.ar += Math.round(Math.min(z.ar * .08, baseA(z.v) * 3) / 10) * 10;
    note(z, "Argent : " + nb(ar) + " → " + nb(z.ar) + " ₽.");
    const t = montes(z, lv); if (t) note(z, "Niveaux : " + t + ".");
    Object.keys(z.tp || {}).forEach(k => { if (!--z.tp[k]) { delete z.tp[k]; note(z, OBJ.plus.n(k) + " ne fait plus effet."); } });
    if (aR(z, "soin")) z.t.forEach(m => { if (m.h) m.h = Math.min(1, m.h + .15); });
    const ph = aR(z, "phen") && !z.nz && !z.phe && z.t.find(m => !m.h); if (ph) { ph.h = .5; ph.s = ""; z.phe = 1; note(z, "Le Phénix ramène " + nomC(ph) + "."); }
  };
  const jouet = (z, m) => z.ha.l && z.v < 50 && rare(m.k);
  const attrape = (z, x, foe, max) => {
    const m = { ...x, h: Math.max(.05, foe.hp / foe.maxhp), s: foe.status || "", x: 0 };
    ["bar", "dr"].concat(z.adv.bos ? [] : ["v", "i"]).forEach(k => delete m[k]);
    if (m.v) m.v = m.v.map(x => Math.min(2, x));
    if (m.i) Object.entries(foe.mkvo || {}).forEach(([k, n]) => { m.i[k] = Math.max(0, (m.i[k] || 0) + n); });
    const nv = co() || jouet(z, m) ? 0 : debloque(m); z.stat.cap++; if (m.c) z.stat.ch++; typesM(m).forEach(t => stt(z, "t" + TYE.indexOf(t))); if (z.nz) z.cl = 1;
    note(z, nomC(m) + (m.c ? " chromatique" : "") + " est attrapé !" + (nv ? " " + reste(nv) : jouet(z, m) ? " Il reste dans cette partie. À partir de la vague 50, les légendaires se débloquent pour de bon." : ""));
    if (z.t.length < max) z.t.push(m); else z.file.unshift({ y: "plein", x: m });
    if (z.nz) z.file.push({ y: "nom", u: m.u });
    return m;
  };
  const apres = () => {
    if (co()) return apresC(co());
    const g = G(), z = rog(), B = cb().b, a = z.adv, pr = g.coups.some(c => c && c.bal && c.ok), fui = g.coups.some(c => c && c.fui && c.ok), ok = pr || fui || gagnants().includes(0), R = X.R;
    if (!ok && a.alp && !z.nz && z.rv !== z.v) { z.rv = z.v; z.t.forEach(m => { m.h = 1; m.s = ""; m.pp = []; }); a.rev = 1; Object.assign(g, { phase: "rog", coups: [], att: {} }); return va(); }
    bilanT(z, B.sides[0]);
    const foe = B.sides[1].pokemon;
    [R.names, R.looks, R.ids].forEach(l => l.splice(1));
    Object.assign(g, { phase: "rog", coups: [], att: {}, ordre: [0], eq: [[]] });
    z.stat.ko += foe.filter(p => p.fainted || !p.hp).length;
    if (!ok || z.nz && !z.t.some(m => m.h)) return fin(z, 0);
    enterre(z);
    if (!fui) gagne(z, a);
    if (pr) attrape(z, a.l[0], foe[0], maxT(z));
    if (a.cha) z.oeufs.push({ v: z.v + 10, r: rand(5) ? 0 : 1 });
    if (!z.inf && z.v === 200) return fin(z, 1);
    eclosions(z);
    if (fui) return z.file.length ? (z.sau = 1, suivant(z)) : prochaine(z);
    if (z.v % 10 === 0 || z.v % 25 === 0) relique(z); else croise(z, mystere(z));
    z.bu = butin(z); z.sh = boutique(z);
    suivant(z);
  };
  const voyage = z => shuffle(Object.keys(BIO).filter(k => k !== z.lieu)).slice(0, (z.js ? la(z) : [z]).some(q => q.o.carte) ? 5 : 3);
  const relique = z => { if (aM(z, "nu")) return; const l = offre(z); if (l.length) z.file.push({ y: "rel", l }); };

  const noms = l => X.and(l.map(j => name(j)));
  const evt = (W, z, e) => { z.ev = (z.ev || []).concat({ ...e, n: ++W.ne }).slice(-40); };
  const la = (W, h = G().h) => W.js.slice(0, h);
  const synC = W => W.js.forEach(z => { z.v = W.v; z.lieu = W.lieu; z.adv = W.adv && { y: W.adv.y, bos: W.adv.bos, alp: W.adv.alp, cha: W.adv.cha, riv: W.adv.riv }; });
  const vifs = W => la(W).map((_, j) => j).filter(j => W.js[j].t.some(m => m.h));
  const prepC = (W, n) => {
    W.o = Object.fromEntries(["talent", "chroma"].map(k => [k, Math.max(...W.js.map(z => Math.min(3, z.o[k] || 0)))]));
    prepare(W);
    const a = W.adv, v = W.v, L = nivA(W);
    if (a.bos && !a.alp) { const m = a.l[0]; m.v = (m.v || [0, 0, 0, 0, 0, 0]).map((x, j) => x + (j ? 1 : 6) * (n - 1)); m.bar += n - 1; }
    if (a.alp) { a.cs = [a.l]; while (a.cs.length < n) a.cs.push([{ k: 129, u: "vide" + a.cs.length, lv: 1, x: 0, a: "swiftswim", m: ["splash"], iv: [0, 0, 0, 0, 0, 0], n: "Serious", h: 1, vide: 1 }]); a.ns = a.cs.map(() => "Alpha"); } else
    if (a.y === "s") { a.cs = [a.l]; for (let e = 1; e < n; e++) a.cs.push([dur(W, cree(tirage(W, L), nivo(L * (a.bos ? .95 : .97 + Math.random() * .1)), { ha: W.ha, spe: RSP[W.o.talent], chr: RCH[W.o.chroma] }))]); a.ns = a.cs.map((_, e) => e ? "Sauvage" : a.alp ? "Alpha" : a.bos ? "Boss" : "Sauvage"); }
    else {
      const max = W.max, aide = Math.min(max, borne(1 + Math.floor((v + rand(20)) / 27), 1, 4)), bio = BIO[W.lieu][1], cl = shuffle(CLA.filter(x => !x[2] ? v > 25 : x[2].some(t => bio.includes(t)))), pl = cl.concat(shuffle(CLA)).filter((x, i, t) => x[0] !== a.n && t.indexOf(x) === i);
      a.cs = [a.l.slice(-(a.cha || a.riv ? max + 1 : max))]; a.ns = [a.n];
      for (let e = 1; e < n; e++) { const c = pl[e - 1]; a.cs.push(equipe(W, Array.from({ length: aide }, () => tirage(W, L, { dr: 1, ty: c[2] || 0 })), L * rude(v) * .96)); a.ns.push(c[0]); }
    }
    a.l = a.cs.flat(); synC(W);
  };
  const vaC = W => {
    const g = G(), R = X.R, v = vifs(W), n = v.length;
    if (!n) return finC(W, 0);
    if (!W.adv || W.adv.cs.length !== n) prepC(W, n);
    const a = W.adv; synC(W);
    [R.names, R.looks, R.ids].forEach(l => l.splice(g.h));
    a.cs.forEach((_, e) => { R.names.push(a.ns[e] + " (ordi)"); R.looks.push(X.randomLook()); if (online()) R.ids.push("ordi" + e); });
    la(W).forEach((z, j) => { z.ph = v.includes(j) ? "va" : "att"; z.ix = z.t.map((_, i) => i).filter(i => z.t[i].h > 0); z.re = 0; z.pris = []; });
    W.ph = "va"; W.maj = Date.now();
    Object.assign(g, { rg: 1, eq: la(W).map(z => z.ix.map(i => jeuR(z, z.t[i]))).concat(a.cs.map(l => l.map(jeu))), ordre: v.flatMap((j, e) => [j, g.h + e]), fmt: n > 1 ? "multi" : "solo", niv: false, tera: W.js.some(z => z.o.tera), gen: 9, reg: [], lvl: a.y === "s" && !a.bos ? W.v < 25 ? 0 : 1 : W.v < 10 ? 0 : W.v < 45 ? 1 : 2, zik: a.zik || W.zik, zif: a.zik && a.bos ? 1 : 0, lieu: a.lieu || W.lieu, al: a.alp ? 1 : 0 });
    demarre();
  };
  const apresC = W => {
    const g = G(), B = cb().b, a = W.adv, c = g.coups.find(x => x && x.ok && (x.bal || x.fui)), ok = !!c || gagnants().some(i => i % 2 === 0), R = X.R, o = g.ordre, tomb = B.sides.filter((_, i) => i % 2).flatMap(s => s.pokemon).filter(p => (p.fainted || !p.hp) && !p.set.mo.vide).length, foe = c && c.bal && B.sides[c.v].pokemon[0];
    if (!ok && a.alp && !W.nz && W.rv !== W.v) {
      W.rv = W.v; W.js.forEach(z => z.t.forEach(m => { m.h = 1; m.s = ""; m.pp = []; }));
      [R.names, R.looks, R.ids].forEach(l => l.splice(g.h)); Object.assign(g, { phase: "rog", coups: [], att: {} }); a.rev = 1;
      return vaC(W);
    }
    o.forEach((j, i) => { if (i % 2 === 0) bilanT(W.js[j], B.sides[i]); });
    [R.names, R.looks, R.ids].forEach(l => l.splice(g.h));
    Object.assign(g, { phase: "rog", coups: [], att: {}, ordre: la(W).map((_, j) => j), eq: la(W).map(() => []), qui: 0 });
    W.js.forEach(z => { z.stat.ko += tomb; });
    if (!ok || W.nz && !W.js.some(z => z.t.some(m => m.h))) return finC(W, 0);
    LOT = 1; W.ph = "co";
    const ren = !(c && c.fui) && mystere(W);
    W.js.forEach((z, j) => {
      const abs = j >= g.h;
      enterre(z);
      if (!c || !c.fui) gagne(z, a, .8);
      if (foe && o[c.s] === j) { const m = attrape(z, a.cs[(c.v - 1) / 2][0], foe, W.max); la(W).forEach(q => { if (!jouet(W, m)) evt(W, q, { y: "deb", m: { k: m.k, a: m.a, c: m.c } }); if (q !== z) note(q, name(j) + " attrape " + nomC(m) + "."); }); }
      if (a.cha) z.oeufs.push({ v: z.v + 10, r: rand(5) ? 0 : 1 });
      if (abs) { z.file = z.file.filter(e => e.y !== "cp").slice(-12); return; }
      if (z.t.length && !(c && c.fui)) { if (W.v % 10 === 0 || W.v % 25 === 0) relique(z); else croise(z, ren); }
      eclosions(z);
      if (!z.t.length) { z.ph = "att"; return; }
      if (c && c.fui) { z.sau = 1; return suivant(z); }
      z.bu = butin(z); z.sh = boutique(z);
      suivant(z);
    });
    if (online()) la(W).forEach((z, j) => { if (parti(j) && z.ph !== "att") { z.file = []; z.ph = "att"; } });
    LOT = 0;
    if (!W.inf && W.v === 200) return finC(W, 1);
    avC(W);
  };
  const avC = W => {
    if (la(W).some(z => z.ph !== "att")) { const g = G(); if (!online() && W.js[g.qui || 0].ph === "att") g.qui = la(W).findIndex(z => z.ph !== "att"); return enreg(); }
    if (W.ca) { const l = la(W).map(z => z.vc).filter(x => W.ca[x]); W.lieu = W.ca[l.length ? de1(l) : 0]; W.ca = null; W.js.forEach(z => { z.vc = null; note(z, "Direction : " + BIO[W.lieu][0] + "."); }); air(W); W.adv = null; return vaC(W); }
    W.v++; W.adv = null;
    if (W.v % 10 === 1) {
      W.ca = voyage(W);
      W.js.forEach(z => { z.t.forEach(m => { m.h = 1; m.s = ""; m.pp = []; }); stt(z, "pal"); z.phe = 0; z.cl = 0; z.ca = W.ca; z.ph = "carte"; });
      synC(W); G().qui = 0;
      return enreg();
    }
    vaC(W);
  };
  const finC = (W, g) => {
    W.ph = "fin"; W.g = g;
    W.js.forEach((z, j) => { z.ph = "fin"; z.g = g; z.nv = []; z.oeufs = []; const m = z.t.slice().sort((a, b) => puiss(b) - puiss(a))[0]; if (W.v >= 10 && m && j < G().h) { z.nv.push(m.u); evt(W, z, { y: "pan", x: propre(m) }); } });
    enreg();
  };
  const recolte = W => {
    const k = casier(W), r = RG.run[k], vu = Math.max(r && r.vu || 0, RG.ev && RG.ev.u === W.u ? RG.ev.n : 0), mz = W.js[online() ? me() : 0]; let n = vu;
    if (r && !mieux(W, r)) return;
    if (mz && GA.suit(mz, W.u, W.v)) garde();
    la(W).forEach((z, j) => { if (!online() || j === me()) (z.ev || []).forEach(e => { if (e.n <= vu) return; n = Math.max(n, e.n); if (e.y === "deb") { const t = reste(debloque(e.m, e.q)); if (t) LOC.push([(z.jn || 0) + .5, W.v, t]); } if (e.y === "pan" && e.x) honore({ v: W.v, u: W.u, nv: [] }, e.x); }); });
    if (W.ph === "fin") { if (!RG.fini.includes(W.u)) jette(W.u); else if (n === vu) return; }
    else if (n === vu && r && r.maj === W.maj) return;
    else { RG.fini = RG.fini.filter(x => x !== W.u); RG.run[k] = { ...JSON.parse(JSON.stringify(W)), vu: n }; }
    RG.ev = { u: W.u, n }; RG.rec.rco = Math.max(RG.rec.rco || 0, W.v);
    garde(W.ph === "fin");
  };
  const lanceC = W0 => {
    const g = G(), ha = coche(W0.opt), h = g.h, max = h === 2 ? 4 : 3, u = jeton(), js = W0.dep.map((l, j) => ({ ...neufZ("rco", ha, equipe0(l, ha, PTS[h], max), u + j), id: online() ? X.R.ids[j] : "", nom: name(j) }));
    if (js.some(z => !z.t.length)) return;
    const W = { mo: "rco", u, v: 1, inf: !!ha.i, nz: !!ha.n, ha, o: {}, js, lieu: js[0].lieu, zik: "", ph: "co", ne: 0, max, ca: null, adv: null, riv: rival(js.flatMap(z => z.t), ha) };
    air(W); g.rog = W; RG.nb++;
    vaC(W);
  };
  const sain = o => typeof o === "string" ? !/["<>]/.test(o) : !o || typeof o !== "object" || Object.values(o).every(sain);
  const bonne = w => w && w.mo === "rco" && w.u && w.v > 0 && Array.isArray(w.js) && BIO[w.lieu] && sain(w) && w.js.every(z => z && Array.isArray(z.t) && z.t.every(m => PKI.has(m.k) && P.has(m.k)));
  const recupere = async c => {
    const w = JSON.parse(await new Response(new Blob([Uint8Array.from(atob(c.replace(/-/g, "+").replace(/_/g, "/")), x => x.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).text());
    if (!bonne(w)) throw 0;
    RG.fini = RG.fini.filter(x => x !== w.u); range(w); garde(1);
    return RG.run[casier(w)].v;
  };
  const reprC = w => {
    const g = G(), h = g.h;
    if (!bonne(w) || w.js.length < h) return;
    const r = Object.values(RG.run).find(x => x.u === w.u);
    if (r && bonne(r) && r.js.length >= h && !mieux(w, r)) w = r;
    const W = JSON.parse(JSON.stringify(w)), l = W.js.slice(), js = Array(h).fill(null), prend = f => js.forEach((x, j) => { if (x) return; const i = l.findIndex(z => f(z, j)); if (i >= 0) js[j] = l.splice(i, 1)[0]; });
    if (online()) prend((z, j) => z.id && z.id === X.R.ids[j]);
    prend((z, j) => z.nom === name(j)); prend(() => true);
    js.forEach((z, j) => { if (online()) z.id = X.R.ids[j]; z.nom = name(j); });
    W.js = js.concat(l); g.rog = W; g.qui = 0;
    if (W.ph === "va") return vaC(W);
    la(W).forEach(z => { if (z.ph === "va" || !["butin", "carte", "ev", "att"].includes(z.ph)) z.ph = W.ca ? "carte" : "att"; });
    avC(W);
  };
  const suivant = z => {
    while (z.file.length && z.file[0].u && !z.t.some(m => m.u === z.file[0].u)) z.file.shift();
    const e = z.file[0];
    if (e && e.y === "cp") { const m = z.t.find(q => q.u === e.u); if (m.m.includes(e.m)) { z.file.shift(); return suivant(z); } }
    if (e) z.ph = "ev";
    else if (z.sau) { z.sau = 0; return prochaine(z); }
    else if (z.pas) { z.pas = 0; return prochaine(z); }
    else z.ph = "butin";
    enreg();
  };
  const prochaine = z => {
    const W = co(); if (W) { z.ph = "att"; return LOT ? undefined : avC(W); }
    z.v++;
    if (z.v % 10 === 1) {
      z.t.forEach(m => { m.h = aM(z, "nuit") ? m.h && Math.min(1, m.h + .5) : 1; m.s = ""; m.pp = []; });
      z.cl = 0; z.phe = 0; stt(z, "pal", 1 + (z.mal || []).length); z.ph = "carte"; z.ca = voyage(z); z.adv = null;
      return enreg();
    }
    prepare(z); va();
  };

  const agit = (d, who) => {
    const g = G(), W = co();
    if (g.phase !== "rog" || !Array.isArray(d)) return;
    const [a, i, c, e] = d;
    if (g.rg === 2 || g.rog.ph === "duel") return agitDuel(d, who);
    if (W) {
      QJ = online() ? who : g.qui || 0;
      if (!(QJ >= 0 && QJ < g.h)) return;
      if (W.ph === "depart") {
        if (a === "opt" && hote(who) && HAS[i]) { W.opt[i] = !!c; W.dep = []; return commit("arene"); }
        if (a === "pars") { if (W.dep[QJ]) W.dep[QJ] = null; else W.dep[QJ] = i && Array.isArray(i.l) ? i.l.slice(0, 6) : []; for (let j = 0; j < g.h; j++) if (!W.dep[j]) { if (!online()) g.qui = j; return commit("arene"); } return lanceC(W); }
        if (a === "repr") return reprC(i);
        if (a !== "bonb" && a !== "oubli") return;
      }
      if (a === "force" && hote(who) && W.js[i] && i !== QJ && ["butin", "carte", "ev"].includes(W.js[i].ph)) { W.js[i].file = []; W.js[i].ph = "att"; return avC(W); }
      if (a === "arret") { if (hote(who) && ["co"].includes(W.ph)) return finC(W, 0); return; }
      if (a === "fini") return hote(who) && W.ph === "fin" ? win(Object.fromEntries(la(W).map((_, j) => [j, W.g ? 5 : Math.min(4, Math.floor(W.v / 30))])), W.g ? "Les 200 vagues sont tombées !" : "Vague " + W.v, noms(la(W).map((_, j) => j)) + ", " + W.js[0].stat.ko + " K.O. ensemble.", -1) : undefined;
      if (a === "don") { const z = W.js[QJ], q = W.js[c]; if (!z || !q || q === z || c >= g.h || !["butin", "carte"].includes(z.ph) || !z.t[i] || z.t.length < 2 || q.t.length >= W.max) return; const m = z.t.splice(i, 1)[0]; q.t.push(m); note(z, nomC(m) + " part chez " + name(c) + "."); note(q, name(QJ) + " te donne " + nomC(m) + "."); return enreg(); }
    }
    const z = rog();
    if (a === "pars" && z.ph === "depart" && i && typeof i === "object") return lance0(i, g.mode);
    if (a === "repr" && !W && z.ph === "depart" && RG.run[i || g.mode]) { g.rog = JSON.parse(JSON.stringify(RG.run[i || g.mode])); if (g.rog.ph === "va") return va(); return commit("arene"); }
    if (a === "bonb" && z.ph === "depart") { const f = fiche0(i), p = f && prix(i, c), bit = { p: 4, c1: 8, c2: 16 }[c]; if (!f || c === "p" && P.get(i).tal.length < 2 || f[0] & bit || f[1] < p || c === "c2" && !(f[0] & 8)) return; RG.dx[i] = [f[0] | bit, f[1] - p, f[2]]; garde(); return commit("arene"); }
    if (a === "oubli") { RG.pan = RG.pan.filter(q => q.id !== i); RG.ote = RG.ote.concat(i).slice(-80); garde(); return commit("arene"); }
    if (a === "pano" && z.ph === "fin" && z.t[i]) { if (W) { if (!z.nv.includes(z.t[i].u)) { z.nv.push(z.t[i].u); evt(W, z, { y: "pan", x: propre(z.t[i]) }); } } else { honore(z, z.t[i]); garde(1); } return commit("arene"); }
    if (a === "fini" && z.ph === "fin") return win({ 0: z.g ? 5 : Math.min(4, Math.floor(z.v / 30)) }, z.g ? "Aventure terminée !" : "Vague " + z.v, (z.g ? "Les 200 vagues sont tombées. " : "Tout le monde est au tapis. ") + z.stat.ko + " K.O., " + z.stat.cap + (z.stat.cap > 1 ? " captures." : " capture."), -1);
    if (a === "arret" && ["butin", "carte", "ev"].includes(z.ph)) return fin(z, 0);
    if (a === "inf" && hote(who) && z.ph !== "depart" && z.ph !== "fin") { [g.rog].concat(W ? W.js : []).forEach(q => { q.inf = true; }); (W ? la(W) : [z]).forEach(q => note(q, "La partie passe en Sans fin. Elle ne s'arrête plus à la vague 200.")); return enreg(); }
    if (["butin", "carte"].includes(z.ph)) {
      if (a === "tete" && z.t[i]) { z.t.unshift(z.t.splice(i, 1)[0]); return enreg(); }
      if (a === "lache" && z.t[i] && z.t.length > 1) { note(z, nomC(z.t[i]) + " repart dans la nature."); z.t.splice(i, 1); return enreg(); }
      if (a === "nom" && z.t[i]) { const t = String(c || "").trim().slice(0, 12); if (t) z.t[i].nom = t; else delete z.t[i].nom; return enreg(); }
    }
    if (z.ph === "butin") {
      if (a === "passe") return prochaine(z);
      if (a === "relance" && z.ar >= prixR(z)) { z.ar -= prixR(z); z.re++; z.bu = butin(z); return enreg(); }
      const o = a === "obj" ? z.bu[i] : a === "ach" ? z.sh[i] : null;
      if (!o || a === "ach" && z.ar < o.p) return;
      const x = OBJ[o.c[0]], m = z.t[c];
      if (cible(z, o.c) && (!m || !x.c(m, o.c[1], z))) return;
      const n = o.c[0] === "fus" && z.t[e], av = m && copie(m), ar = z.ar, lv = nivs(z), jn = z.jn, nom = x.n(o.c[1], o.c[2]), qte = () => o.c[0] === "eq" ? z.o[o.c[1]] || 0 : o.c[0] === "bal" ? z.b[o.c[1]] : 0, q0 = qte();
      if (o.c[0] === "fus") { if (!n || n === m || n.fu) return; fusionne(z, m, n); }
      else x.f(z, m, o.c[1], o.c[2]);
      if (a === "ach") z.ar -= o.p;
      const l = (av && o.c[0] !== "fus" && o.c[0] !== "dfu" ? diff(av, m) : []).concat(cible(z, o.c) ? [] : montes(z, lv) || [], q0 && qte() !== q0 ? q0 + " → " + qte() : [], ar !== z.ar ? nb(ar) + " → " + nb(z.ar) + " ₽" : []), qui = av && cible(z, o.c) ? " pour " + nomC(av) : "";
      if (l.length || z.jn === jn) note(z, nom + qui + (l.length ? " : " + l.join(", ") : "") + ".");
      aux(z, name(QJ) + (a === "ach" ? " achète " : " prend ") + nom + qui + ".");
      if (a === "ach") { stt(z, "ach"); if (z.file.length) return suivant(z); return enreg(); }
      if (z.file.length) { z.pas = 1; return suivant(z); }
      return prochaine(z);
    }
    if (z.ph === "ev") {
      const q = z.file[0], m = q.u && z.t.find(w => w.u === q.u);
      if (a !== "ev" || q.y === "rel" && !q.l[i]) return;
      if (q.y === "mys" && !q.r) { const c = MYS[q.k].c(z, q)[i]; if (!c || c[3] === false) return; q.n = i; q.r = c[2](); note(z, q.r); stt(z, "mys"); return suivant(z); }
      z.file.shift();
      if (q.y === "rel") { z.rel = (z.rel || []).concat(q.l[i]); stt(z, "rel"); note(z, "Relique : " + RELS[q.l[i]][0] + ". " + RELS[q.l[i]][1]); aux(z, name(QJ) + " choisit la relique " + RELS[q.l[i]][0] + "."); }
      if (q.y === "mem" && q.l[i]) { if (m.m.length < 4) { m.m.push(q.l[i]); note(z, nomC(m) + " se souvient de " + nC(q.l[i]) + "."); } else z.file.unshift({ y: "cp", u: m.u, m: q.l[i] }); }
      if (q.y === "evo") { if (q.l.includes(i)) mue(z, m, i); else m.non = m.lv; }
      if (q.y === "cp" && m.m[i]) { note(z, nomC(m) + " oublie " + nC(m.m[i]) + " et apprend " + nC(q.m) + "."); m.m[i] = q.m; if (m.pp) m.pp[i] = ppMax(q.m); }
      if (q.y === "nom") { const t = String(i || "").trim().slice(0, 12); if (t) m.nom = t; }
      if (q.y === "plein" && z.t[i]) { note(z, nomC(z.t[i]) + " laisse sa place."); z.t[i] = q.x; }
      return suivant(z);
    }
    if (W && z.ph === "carte" && a === "carte" && z.ca[i]) { z.vc = i; z.ph = "att"; return avC(W); }
    if (z.ph === "carte" && a === "carte" && z.ca[i]) { z.lieu = z.ca[i]; note(z, "Direction : " + BIO[z.lieu][0] + "."); air(z); prepare(z); return va(); }
  };
  const fusionne = (z, m, n) => {
    const a = nomC(m), b = nomC(n);
    stt(z, "fus");
    m.f2 = { x: copie(n), m: m.m.slice(), pa: m.pa };
    m.fu = n.k; if (n.rs) m.fs = n.rs; delete m.nom; m.pa = [...new Set((m.pa || []).concat(n.a, n.pa || []))].filter(t => t !== m.a); m.lv = Math.max(m.lv, n.lv); m.c = m.c || n.c; m.h = Math.max(m.h, n.h);
    if (n.v) m.v = EV.map((_, i) => ((m.v || [])[i] || 0) + n.v[i]);
    Object.entries(n.i || {}).forEach(([k, q]) => pile1(m, k, q));
    m.m = [...new Set(m.m.slice(0, 2).concat(n.m.slice(0, 2), m.m.slice(2), n.m.slice(2)))].slice(0, 4); m.pp = [];
    z.t.splice(z.t.indexOf(n), 1);
    note(z, a + " et " + b + " ne font plus qu'un : " + nomC(m) + ".");
  };
  const separe = (z, m) => {
    const q = m.f2, av = nomC(m), n = q ? q.x : cree(m.fu, m.lv, { ha: z.ha, spe: 1e9 }), l = q ? q.m : m.m.filter(x => apprend(m.k).includes(x));
    if (q) { if (n.v) m.v = m.v.map((x, i) => x - n.v[i]); Object.entries(n.i || {}).forEach(([k, x]) => { m.i[k] = Math.max(0, (m.i[k] || 0) - x); }); } else if (m.fs) n.rs = m.fs;
    Object.assign(n, { u: Date.now().toString(36).slice(-5) + rand(46656).toString(36), lv: m.lv, h: m.h, s: "", pp: [], x: 0 });
    ["fu", "fs", "f2", "nom"].forEach(k => delete m[k]);
    m.m = l.length ? l : appris(m.k, m.lv); m.pp = [];
    if (!z.ha.t && !tals(m).includes(m.a)) m.a = tals(m)[0];
    m.pa = (q && q.pa || m.pa || []).filter(t => t !== m.a && (z.ha.t || tals(m).includes(t))); if (!m.pa.length) delete m.pa;
    note(z, av + " redevient " + nomC(m) + " et " + nomC(n) + ".");
    if (z.t.length < maxT(z)) z.t.push(n); else z.file.push({ y: "plein", x: n });
  };

  const agitDuel = (d, who) => {
    const g = G(), [a, i, c] = d, j = online() ? who : a === "champ" || a === "pret" ? i : 0;
    if (a === "nb" && hote(who) && [1, 3, 6].includes(i)) { g.du.nb = i; g.du.ok = {}; return commit("arene"); }
    if (a === "egal" && hote(who)) { g.du.egal = !g.du.egal; g.du.ok = {}; return commit("arene"); }
    if (a === "champ" && j >= 0 && j < g.h && Array.isArray(c)) { g.du.l[j] = c.map(propre).filter(Boolean).slice(0, 6); delete g.du.ok[j]; return commit("arene"); }
    if (a === "pret" && g.du.l[j] && g.du.l[j].length) {
      g.du.ok[j] = !g.du.ok[j];
      if (!Array.from({ length: g.h }, (_, k) => k).every(k => g.du.ok[k])) return commit("arene");
      const R = X.R, l = g.du.l.slice(0, g.h).map(x => x.slice(0, g.du.nb));
      if (g.h === 1) { [R.names, R.looks, R.ids].forEach(q => q.splice(1)); R.names.push("Le fantôme (ordi)"); R.looks.push(X.randomLook()); if (online()) R.ids.push("ordi1"); const top = l[0].reduce((q, m) => Math.max(q, m.lv), 5), o = shuffle(RG.pan.map(e => e.x).filter(x => !l[0].some(m => m.u === x.u))); l.push(Array.from({ length: l[0].length }, (_, k) => o[k] || hasard(top))); }
      const eq = l.map(x => x.map(m => jeu({ ...m, h: 1, lv: g.du.egal ? 100 : m.lv, dr: 1 })));
      Object.assign(g, { rg: 2, eq, ordre: [0, 1], fmt: "solo", niv: false, tera: true, gen: 9, reg: [], lvl: 2, zik: "", lieu: "" });
      return demarre();
    }
  };
  const retour = () => { const g = G(); if (g.h === 1) [X.R.names, X.R.looks, X.R.ids].forEach(q => q.splice(1)); Object.assign(g, { phase: "rog", coups: [], att: {}, ordre: [0, 1].slice(0, g.h), eq: [[], []] }); g.du.ok = {}; commit("arene"); };
  const hasard = L => { const p = de1(PK.filter(q => !mega(q) && P.has(q.id) && total(q) > 470)), m = cree(p.id, L, { ha: { a: 1, t: 1 }, spe: 2 }); return propre(m); };

  const fusion = n => {
    const u = X.nuage.uid();
    if (!u) return;
    if (RG.uid && RG.uid !== u) { try { localStorage.setItem(CLE + "-" + RG.uid, JSON.stringify(RG)); RG = { ...vide(), ...JSON.parse(localStorage.getItem(CLE + "-" + u) || "{}") }; } catch (e) { RG = vide(); } }
    RG.uid = u;
    if (n && typeof n === "object") {
      n = { ...vide(), ...n };
      Object.entries(n.dx).forEach(([k, d]) => { if (!P.has(+k) || !Array.isArray(d)) return; const a = RG.dx[k] || [0, 0, 0], paye = (a[0] ^ d[0]) & 28; RG.dx[k] = [a[0] | d[0], paye ? Math.min(a[1], d[1]) : Math.max(a[1], d[1]), a[2] | d[2]]; });
      RG.ote = [...new Set(RG.ote.concat(n.ote))].slice(-80); RG.fini = [...new Set(RG.fini.concat(n.fini))].slice(-200);
      RG.pan = RG.pan.concat(n.pan.filter(e => !RG.pan.some(q => q.id === e.id))).filter(e => !RG.ote.includes(e.id)).map(e => ({ ...e, x: propre(e.x) })).filter(e => e.x).sort((a, b) => puiss(b.x) - puiss(a.x)).slice(0, PMAX);
      GA.mele(n);
      Object.entries(n.tr).forEach(([k, x]) => { if (P.has(+k) && !RG.dx[k]) RG.tr[k] = Math.max(RG.tr[k] || 0, +x || 0); });
      Object.keys(RG.run).forEach(k => { if (RG.fini.includes(RG.run[k].u)) delete RG.run[k]; });
      Object.values(n.run).forEach(range);
      Object.keys(n.rec).forEach(k => { RG.rec[k] = Math.max(RG.rec[k] || 0, n.rec[k] || 0); });
      RG.nb = Math.max(RG.nb, n.nb);
    }
    rend(); GA.accueil(); garde();
    if (G() && G().phase === "rog" && G().rog.ph === "depart") commit("arene");
  };
  const compte = async () => { const u = X.nuage.uid(); if (!u) return; try { const t = await X.nuage.lis(); let n = null; try { n = t ? JSON.parse(t) : null; } catch (e) {} fusion(n); } catch (e) {} };

  let D = { sel: 1, l: [], g: 0, q: "", p: 0, ty: -1, ca: "", ha: { a: true, t: true, y: false, s: false, r: true, e: false, d: false, i: false, n: false }, hn: {}, on: "partie", mal: {}, plm: 0 }, V = { cib: null, det: -1, pan: "" }, DU = [];
  const rend = () => Object.entries(RG.dx).forEach(([k, d]) => { if (d[0] & 4 && P.has(+k) && P.get(+k).tal.length < 2) RG.dx[k] = [d[0] & ~4, d[1] + prix(+k, "p"), d[2]]; });
  const choixH = () => G().mode === "rco" ? G().rog.opt : G().mode === "rnz" ? D.hn : D.ha, nbT = () => G().mode === "rco" ? G().h === 2 ? 4 : 3 : D.mal.qua ? 4 : 6;
  const fiche1 = k => fiche0(k) || (choixH().l && GA.loues().includes(k) ? [1, 0, 0] : null);
  const pts = () => (choixH().l ? 99 : G().mode === "rco" ? PTS[G().h] : 10) - D.l.reduce((a, e) => a + cout(e.k), 0);
  const im = (m, c = "") => `<span class="mi${m.fu ? " fu" : ""} ${c}"><img src="${sprite(m.k, m.c)}" alt="">${m.fu ? `<img src="${sprite(m.fu)}" alt="">` : ""}</span>`;
  const coul = h => h > .5 ? "#3fc655" : h > .2 ? "#ffcb05" : "#e3101c";
  const STX = { brn: "BRÛ", par: "PAR", psn: "PSN", tox: "TOX", slp: "SOM", frz: "GEL" };
  const signes = m => (m.c ? `<i class="chr" title="Chromatique">✦</i>` : "") + (m.sp ? `<i class="spe" title="Spécial : deux talents">Spécial</i>` : "");
  const carteM = (m, i, o = {}) => { const [a, b] = pvM(m), q = o.non; return `<button class="mb${m.h ? "" : " ko"}${o.vif ? " vif" : ""}" data-c="rg" data-d="${o.a || "mb"}" data-i="${i}"${q ? " disabled" : ""}>${im(m)}<span class="mt"><b>${esc(nomC(m))}${signes(m)}</b><small>N.${m.lv}${o.t ? "" : " · " + natF(m.n)}${m.s ? ` <em class="s-${m.s}">${STX[m.s]}</em>` : ""}${o.t ? " " + o.t : ""}</small><span class="bp"><i style="width:${(m.h * 100).toFixed(1)}%;background:${coul(m.h)}"></i></span><span class="bx"><i style="width:${(Math.min(1, m.x) * 100).toFixed(0)}%"></i></span>${pochette(m)}</span><span class="mp">${m.h ? `<b>${nb(a)}</b>/${nb(b)}` : "K.O."}</span></button>`; };
  const cpM = (x, pp) => { const M = Dex.moves.get(x), y = ti(M.type); return `<span class="cpm" style="--t:${TYX[y][1]}">${rond(y)}<b>${esc(nC(x))}</b><small>${pct(M)}${pp === undefined ? "" : " · " + pp + "/" + ppMax(x) + " PP"}</small></span>`; };
  const penche = (m, x) => {
    const M = Dex.moves.get(x), s = statsM(m), a = s[1], b = s[3], d = Math.abs(a - b) / Math.max(a, b) < .08;
    return `<p class="pch"><span>Attaque <b>${nb(a)}</b></span><span>Attaque Spéciale <b>${nb(b)}</b></span>${d ? "Physique ou spéciale, ça revient au même pour lui." : "Il tape plus fort avec les attaques " + (a > b ? "physiques" : "spéciales") + "."}${M.category !== "Status" && typesM(m).includes(M.type) ? " Celle-ci est de son type : 50 % de dégâts en plus." : ""}</p>`;
  };
  const ICP = { restes: "leftovers", coque: "shell-bell", bandeau: "focus-band", griffe: "quick-claw", lent: "scope-lens", roche: "kings-rock", baie: "sitrus-berry", multi: "wide-lens", graine: "revival-herb", accro: "grip-claw" };
  const vitI = k => /^v\d$/.test(k), icP = k => k === "vt" ? ico("rare-candy") : vitI(k) ? ico(VITN[+k[1]][1]) : ICP[k] ? ico(ICP[k]) : /^t\d/.test(k) ? ico(TYO[+k.slice(1)]) : icone(k);
  const nomI = k => k === "vt" ? "Une vitamine de chaque" : vitI(k) ? VITN[+k[1]][0] : ICP[k] ? OBJ.pil.n(k).replace("3 ", "") : /^t\d/.test(k) ? TYON[+k.slice(1)] : nO(k);
  const descI = (k, n = 1) => {
    const p = Math.min(60, 10 * n) + " % de chances ";
    if (k === "vt") return `+${10 * n} % dans toutes ses stats.`;
    if (vitI(k)) return `+${10 * n} % en ${STN[+k[1]]}.`;
    if (/^t\d/.test(k)) return `Attaques ${TYX[+k.slice(1)][0]} +${20 * n} %.`;
    return { restes: `Rend ${n}/16 des PV à chaque tour.`, coque: `Rend ${n}/8 des dégâts infligés.`, bandeau: p + "de tenir à 1 PV.", griffe: p + "de jouer en premier.", lent: `Coups critiques plus fréquents, niveau ${n}.`, roche: p + "d'apeurer.", baie: `Se mange toute seule sous la moitié des PV. Il en reste ${n}.`, multi: `Chaque attaque frappe ${n} fois de plus, ${25 * n} % de dégâts en plus.`, graine: `Le relève avec la moitié de ses PV. Il en reste ${n}.`, accro: p + "de voler un objet à chaque attaque." }[k] || (O.get(k) || {}).d.replace(/^Objet à tenir\. /, "") + (n < 2 ? "" : k === "rockyhelmet" ? ` En tout : ${n}/6 des PV.` : k in TENP ? ` En tout : +${Math.round(TENP[k] * n * 100)} %.` : TENC.includes(k) ? ` Un par combat, il en a ${n}.` : "");
  };
  const tip = (a, b) => ` data-tip="${esc(a + "|" + b)}"`, puceI = ([k, n]) => `<i${tip(nomI(k) + (n > 1 ? " × " + n : ""), descI(k, n))}>${icP(k)}${n > 1 ? `<u>${nb(n)}</u>` : ""}</i>`;
  const sacL = m => (m.o ? [[m.o, 1]] : []).concat(Object.entries(m.i || {}), (m.v || []).map((n, i) => ["v" + i, n])).filter(x => x[1] > 0);
  const bandeI = (t, max) => {
    const v = t.filter(x => vitI(x[0])), b = v.length > 5 ? Math.min(...v.map(x => x[1])) : 0, l = b ? t.map(([k, n]) => vitI(k) ? [k, n - b] : [k, n]).filter(x => x[1] > 0).concat([["vt", b]]) : t, r = l.length > max ? l.slice(max - 1) : []; return l.slice(0, r.length ? max - 1 : max).map(puceI).join("") + (r.length ? `<i class="pls1"${tip("Et aussi", r.map(([k, n]) => nomI(k) + (n > 1 ? " × " + n : "")).join(", ") + ".")}>+${r.length}</i>` : "");
  };
  const bande = (p, max) => {
    const o = p.set.mo || {}, q = {}, l = [];
    (p.item ? [toID(p.item)] : []).concat(p.mkq || []).forEach(k => { q[k] = (q[k] || 0) + 1; });
    Object.keys({ ...o.i, ...p.mkvo }).forEach(k => { const n = k === "baie" ? p.mkbaie : k === "graine" ? p.mkgr : pile(p, k); if (!TENC.includes(k)) q[k] = (q[k] || 0) + (n || 0); });
    Object.entries(q).forEach(x => l.push(x)); (o.v || []).forEach((x, i) => l.push(["v" + i, Math.round((x - 1) * 10)]));
    return bandeI(l.filter(x => x[1] > 0), max);
  };
  const pochette = m => { const l = sacL(m); return l.length ? `<span class="poc">${bandeI(l, 12)}</span>` : ""; };
  const sacM = m => sacL(m).map(([k, n]) => `<li>${icP(k)}<span><b>${esc(nomI(k))}${n > 1 ? " × " + nb(n) : ""}</b><small>${esc(descI(k, n))}</small></span></li>`).join("");
  const ordre = m => rangs(esp({ id: m.k }).id, m.m);
  const detail = (m, plus = "", edit) => { const s = statsM(m), mx = Math.max(...s), b = bases(m), N = Dex.natures.get(m.n); return `<div class="dt"><div class="dh">${im(m, "gd")}<div><h3>${gros(nomC(m))}</h3><p>N.${m.lv}${m.fu ? " · " + esc(nP(m.k)) + " + " + esc(nP(m.fu)) : m.nom ? " · " + esc(nP(m.k)) : ""} ${signes(m)}</p>${tyr(typesM(m))}<p class="pw">Puissance <b>${nb(puiss(m))}</b></p><p class="nat">Nature <b>${natF(m.n)}</b> <small>${natD(m.n)}</small></p></div></div>
    <ul class="sts">${s.map((x, i) => `<li${EV[i] === N.plus ? ' class="up"' : EV[i] === N.minus ? ' class="dn"' : ""}><small>${STN[i]}</small><i style="--w:${Math.max(3, x / mx * 100).toFixed(0)}%"></i><b>${nb(x)}</b><em>${b[i]}</em></li>`).join("")}</ul>
    <h4>Attaques${edit && m.m.length > 1 ? ` <small>${V.ord ? "Avec laquelle on l'échange ?" : "Touche deux attaques pour les échanger."}</small>` : ""}</h4><div class="cps4">${ordre(m).map(i => { const h = cpM(m.m[i], m.pp ? m.pp[i] : undefined); return edit && m.m.length > 1 ? `<button data-c="rg" data-d="ordc" data-i="${i}" aria-pressed="${V.ord === m.m[i]}">${h}</button>` : h; }).join("")}</div>
    <h4>${(m.pa || []).length ? "Talents" : "Talent"}</h4><ul class="tls">${[m.a, ...(m.pa || [])].map((t, i) => `<li${i ? ' class="p"' : ""}><b>${esc(nT(t))}</b><span>${esc(dT(t))}</span></li>`).join("")}</ul>
    ${sacM(m) ? `<h4>Objets</h4><ul class="sac">${sacM(m)}</ul>` : ""}${plus}</div>`; };
  const bt = (a, t, i, c = "", off) => `<button class="rb ${c}" data-c="rg" data-d="${a}"${i === undefined ? "" : ` data-i="${i}"`}${off ? " disabled" : ""}>${t}</button>`;

  const CATS = { ok: ["Débloqués", () => 1], pr: ["Que je peux prendre", p => cout(p.id) <= pts() && !D.l.some(e => e.k === p.id)], leg: ["Légendaires", p => rare(p.id)], dep: ["Starters", p => DEP.includes(p.id)], chr: ["Chromatiques", (p, f) => f[0] & 2], bon: ["Bonbons à dépenser", (p, f) => fiche0(p.id) && (!(f[0] & 4) && P.get(p.id).tal.length > 1 && f[1] >= prix(p.id, "p") || !(f[0] & 8) && cout(p.id) > 1 && f[1] >= prix(p.id, "c1") || f[0] & 8 && !(f[0] & 16) && f[1] >= prix(p.id, "c2"))], no: ["Pas encore débloqués", () => 0] };
  const visible = (p, q) => { const f = fiche1(p.id); return (!D.g || p.g === D.g) && (D.ty < 0 || p.t.includes(D.ty)) && (!D.p || f && cout(p.id) === D.p) && (!q || f && X.mou(p.n).includes(q)) && (!D.ca || (D.ca === "no" ? !f : D.ca === "leg" ? rare(p.id) : f && CATS[D.ca][1](p, f))); };
  const grille = () => {
    const q = X.mou(D.q), l = RACINES.filter(p => visible(p, q)), dev = p => choixH().l && rare(p.id) && fiche1(p.id) ? 0 : 1;
    return l.sort((a, b) => dev(a) - dev(b)).map(p => { const f = fiche1(p.id), pr = D.l.some(e => e.k === p.id); return `<button class="sr${f ? "" : " no"}${pr ? " pris" : ""}${D.sel === p.id ? " sel" : ""}" data-c="rg" data-d="sel" data-i="${p.id}" aria-label="${f ? esc(p.n) + ", " + cout(p.id) + " points" : "Pas encore débloqué"}"><img loading="lazy" src="${sprite(p.id, f && f[0] & 2)}" alt=""><small>${f ? cout(p.id) : "?"}</small>${f && f[0] & 2 ? '<i class="chr">✦</i>' : ""}</button>`; }).join("") || `<p class="rien">Personne ici.</p>`;
  };
  const volet = () => {
    const k = D.sel, f = fiche1(k), p = PKI.get(k);
    if (!f) return `<div class="dt vd"><div class="dh"><span class="mi gd no"><img src="${sprite(k)}" alt=""></span><div><h3>${gros("???")}</h3><p>${faut(k) > 1 ? "Attrape-le " + faut(k) + " fois en partie" + (RG.tr[k] ? ", il en reste " + (faut(k) - RG.tr[k]) : "") + ". Ou" : "Attrape-le pendant une partie, ou"} fais-le éclore, ou invoque-le, et il sera à toi pour tous tes départs.</p>${tyr(esp({ id: k }).types)}</div></div></div>`;
    const e = D.l.find(x => x.k === k) || D.vue && D.vue.k === k && D.vue || (D.vue = { k, a: 0, c: !!(f[0] & 2) }), tl = P.get(k).tal, pas = passif(k, tl[e.a]), dans = D.l.includes(e), c = cout(k), b = f[1], ach = (q, t, bit, ok) => f[0] & bit ? "" : `<button class="rb pt" data-c="rg" data-d="bonb" data-i="${k}" data-q="${q}"${ok && b >= prix(k, q) ? "" : " disabled"}>${t}<small>${prix(k, q)} bonbons</small></button>`;
    return `<div class="dt vd"><div class="dh"><span class="mi gd"><img src="${art(k)}" alt=""></span><div><h3>${gros(p.n)}</h3>${tyr(esp({ id: k }).types)}<p class="pw"><b>${c}</b> point${c > 1 ? "s" : ""} · ${fiche0(k) ? b + " bonbon" + (b > 1 ? "s" : "") : "prêté jusqu'à minuit"}</p>${dans ? bt("ote", "Retirer", k) : bt("met", "Prendre", k, "or", c > pts() || D.l.length >= nbT())}</div></div>
      <ul class="sts">${p.s.map((x, i) => `<li><small>${STN[i]}</small><i style="--w:${Math.min(100, x / 1.6).toFixed(0)}%"></i><b>${x}</b></li>`).join("")}</ul>
      <div class="tlx">${tl.map((t, i) => { const o = i === 0 || f[2] >> i & 1; return `<button data-c="rg" data-d="tal" data-i="${i}" aria-pressed="${e.a === i}"${o ? "" : " disabled"}><b>${o ? esc(nT(t)) : "???"}</b><small>${o ? esc(dT(t)) : "Attrape-le avec ce talent."}</small></button>`; }).join("")}</div>
      ${f[0] & 4 && pas ? `<p class="pss"><b>Deuxième talent : ${esc(nT(pas))}</b> ${esc(dT(pas))}</p>` : ""}
      ${f[0] & 2 ? `<label class="chk"><input type="checkbox" data-rgc${e.c ? " checked" : ""}> Chromatique</label>` : ""}
      <div class="ach"${fiche0(k) ? "" : " hidden"}>${pas ? ach("p", "Deuxième talent : " + esc(nT(pas)), 4, 1) : ""}${f[0] & 8 ? ach("c2", "Encore un point de moins", 16, 1) : ach("c1", "Coûte un point de moins", 8, c > 1)}</div></div>`;
  };
  const pied = () => `<div class="eqd">${Array.from({ length: nbT() }, (_, i) => D.l[i] ? `<button data-c="rg" data-d="sel" data-i="${D.l[i].k}">${im({ k: D.l[i].k, c: D.l[i].c })}</button>` : "<i></i>").join("")}</div><p>${choixH().l ? "Sans limite" : `<b>${pts()}</b> point${Math.abs(pts()) > 1 ? "s" : ""}`}</p>${G().mode === "rco" ? bt("pars", G().rog.dep[moiJ()] ? "Attends, je change" : "Je suis prêt", undefined, "or", !D.l.length && !choixH().d && !G().rog.dep[moiJ()]) : bt("pars", "C'est parti", undefined, "or", !D.l.length && !(["rha", "rnz"].includes(G().mode) && choixH().d))}`;
  const lignePan = (e, i) => `<li><button class="mb" data-c="rg" data-d="pv" data-i="${i}">${im(e.x)}<span class="mt"><b>${esc(nomC(e.x))}${signes(e.x)}</b><small>N.${nb(e.x.lv)} · vague ${e.v} · ${[e.x.a, ...(e.x.pa || [])].map(t => esc(nT(t))).join(", ")}</small></span><span class="mp"><b>${nb(puiss(e.x))}</b></span></button></li>`;
  const ecranPan = () => { const e = RG.pan[V.pan]; return `<section class="pn">${V.pan !== "" && e ? detail(e.x, `<div class="act2">${bt("pv", "Retour", "")}${bt("oubli", "Retirer du panthéon", V.pan, "sec")}</div>`) : RG.pan.length ? `<p class="exp">Le plus fort de chaque partie entre tout seul à partir de la vague 10. Trente places, classées par puissance.</p><ol class="pal">${RG.pan.map(lignePan).join("")}</ol>` : `<p class="exp">Personne pour l'instant. Atteins la vague 10, et le plus fort de ton équipe entre ici à la fin de la partie. Ensuite, tu peux l'envoyer en duel contre tes potes.</p>`}</section>`; };
  const TITM = { rcl: "Classique", rin: "Sans fin", rha: "Hasard total", rnz: "Nuzlocke", rco: "À plusieurs" };
  const joueurs = () => { const W = G().rog, on = online(); return `<div class="jou">${Array.from({ length: G().h }, (_, j) => `<span class="${W.dep[j] ? "ok" : ""}${j === moiJ() ? " moi" : ""}">${pion(j)}<b>${esc(name(j))}</b><small>${W.dep[j] ? "prêt" : on || j === moiJ() ? "choisit" : "après"}</small></span>`).join("")}</div>`; };
  const quand = t => { const d = new Date(t), j = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 864e5); return j < 1 ? d.getHours() + " h " + String(d.getMinutes()).padStart(2, "0") : j < 2 ? "hier" : d.toLocaleDateString("fr", { day: "numeric", month: "short" }); };
  const places = (m, cc) => {
    const h = G().h, l = parties(m).sort((a, b) => cc ? (a[1].js.length < h) - (b[1].js.length < h) : 0);
    if (!l.length) return "";
    return `<div class="sauv" style="--n:${Math.max(NS, l.length)}">${l.map(([k, r], i) => { const n = cc ? r.js.length : 1; return `<div class="pla${i ? "" : " der"}"><button class="rep" data-c="rg" data-d="repr" data-q="${k}"${cc && h > n ? " disabled" : ""}><b>Vague ${r.v}</b><small>${cc ? "Reprendre" : "Continuer"}</small><span class="cq">${(cc ? r.js : [r]).map(z => `<span>${z.t.map(x => im(x, x.h ? "" : "ko")).join("")}</span>`).join("")}</span><em>${cc ? h > n ? "Se reprend à " + n : esc(r.js.map(z => z.nom).join(", ")) : BIO[r.lieu][0]} · ${quand(r.maj)}</em></button><button class="eff" data-c="rg" data-d="eff" data-q="${k}" aria-label="Effacer la partie de la vague ${r.v}">✕</button></div>`; }).join("")}${'<div class="pla lib">Place libre</div>'.repeat(Math.max(0, NS - l.length))}</div>`;
  };
  const ecranDepart = () => {
    const m = G().mode, cc = m === "rco", nd = RACINES.filter(p => fiche0(p.id)).length, ha = m !== "rcl" && m !== "rin", H = ha ? choixH() : {}, peut = !cc || hote(me());
    D.l = D.l.filter(e => fiche1(e.k));
    while (D.l.length && pts() < 0) D.l.pop();
    return `<div class="rg dep" style="--bg:url(decors/prairie.webp)"><header><h2 data-brut>${gros(TITM[m])}</h2><nav>${[["partie", "Départ", 0], ["inv", "Invoquer", GA.solde()], ["mis", "Missions", GA.prets()], ["pan", "Panthéon", 0], ["reg", "Règles", 0]].map(([k, t, n]) => `<button data-c="rg" data-d="on" data-q="${k}" aria-pressed="${D.on === k}">${t}${n ? `<small>${n}</small>` : ""}</button>`).join("")}</nav>${D.on === "partie" ? GA.affiche() : ""}</header>
      ${D.on === "reg" ? `<section class="pn dt"><ol class="lrg">${$("rules" + m[0].toUpperCase() + m.slice(1)).innerHTML}</ol></section>` : D.on === "pan" ? ecranPan() : D.on === "inv" ? GA.ecranInv() : D.on === "mis" ? GA.ecranMis(!cc, RG.run.rdj) : `${cc ? joueurs() : ""}${places(m, cc)}<div class="rgls">
      ${ha ? `<section class="has">${m === "rha" ? "<h4>Qu'est-ce qui part au hasard ?</h4>" : `<button class="plb" data-c="rg" data-d="pli" aria-expanded="${!!D.pli}"><b>${m === "rnz" ? "Du hasard en plus" : peut ? "Des règles en plus" : "Les règles, choisies par l'hôte"}</b><small>${Object.keys(HAS).filter(k => k !== "l" && (!cc || k !== "i") && H[k]).map(k => HAS[k][0]).join(", ") || "aucune pour l'instant".replace("aucune", m === "rnz" ? "rien" : "aucune")}</small></button>`}<div${m === "rha" || D.pli ? "" : " hidden"}>${Object.entries(HAS).filter(x => x[0] !== "l" && (!cc || x[0] !== "i") && (m !== "rnz" || x[0] !== "n")).map(([k, x]) => `<label title="${esc(x[1])}"><input type="checkbox" data-rgh="${k}"${H[k] ? " checked" : ""}${peut ? "" : " disabled"}><span><b>${x[0]}</b><small>${esc(x[1])}</small></span></label>`).join("")}</div></section>` : ""}
      ${(cc ? ["i", "l"] : ["l"]).map(k => `<section class="has"><label><input type="checkbox" data-rgh="${k}"${choixH()[k] ? " checked" : ""}${peut ? "" : " disabled"}><span><b>${HAS[k][0]}</b><small>${esc(HAS[k][1])}</small></span></label></section>`).join("")}
      ${cc ? "" : `<section class="has mal"><button class="plb" data-c="rg" data-d="plm" aria-expanded="${!!D.plm}"><b>Malédictions</b><small>${Object.keys(MAL).filter(k => D.mal[k]).map(k => MAL[k][0]).join(", ") || "plus dur, mais plus de tickets"}</small></button><div${D.plm ? "" : " hidden"}>${Object.entries(MAL).map(([k, x]) => `<label><input type="checkbox" data-rgm="${k}"${D.mal[k] ? " checked" : ""}><span><b>${x[0]}</b><small>${esc(x[1])}</small></span></label>`).join("")}<p>Chaque malédiction rapporte un ticket de plus toutes les dix vagues.</p></div></section>`}</div>
      ${ha && H.d ? `<footer class="pie">${pied()}</footer>` : `<div class="dpg"><div class="gau"><div class="flt"><input type="search" class="field" placeholder="Chercher" aria-label="Chercher un Pokémon" data-rgq value="${esc(D.q)}"><select class="field" data-rgg aria-label="Génération"><option value="0">Toutes les générations</option>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(g => `<option value="${g}"${D.g === g ? " selected" : ""}>Génération ${g}</option>`).join("")}</select><select class="field" data-rgt aria-label="Type"><option value="-1">Tous les types</option>${TYX.slice(0, 18).map((t, i) => `<option value="${i}"${D.ty === i ? " selected" : ""}>${t[0]}</option>`).join("")}</select><select class="field" data-rgk aria-label="Catégorie"><option value="">Tout le monde</option>${Object.entries(CATS).map(([k, x]) => `<option value="${k}"${D.ca === k ? " selected" : ""}>${x[0]}</option>`).join("")}</select></div><div class="ptl"><span>Points</span>${Array.from({ length: 10 }, (_, i) => `<button data-c="rg" data-d="fp" data-i="${i + 1}" aria-pressed="${D.p === i + 1}">${i + 1}</button>`).join("")}<small>${nd} sur ${RACINES.length} débloqués</small></div><div class="gr0">${grille()}</div></div><aside>${volet()}</aside></div>
      <footer class="pie">${pied()}</footer>`}`}</div>`;
  };
  const tarif = (z, q, i, a) => { const x = OBJ[q.c[0]], n = x.n(q.c[1], q.c[2]), non = a === "ach" && z.ar < q.p || cible(z, q.c) && !possibles(z, q.c).length || q.c[0] === "fus" && z.t.filter(m => !m.fu).length < 2, vif = V.cib && V.cib.a === a && V.cib.i === i, ic = q.c[0] === "ten" ? icone(q.c[1]) : ico(x.i(q.c[1])); return a === "obj" ? `<button class="ob3${vif ? " vif" : ""}" style="--r:${RANG[q.r][1]}" data-c="rg" data-d="obj" data-i="${i}"${non ? " disabled" : ""}><em>${RANG[q.r][0]}</em>${ic}<b>${esc(n)}</b><small>${esc(x.d(q.c[1]))}</small></button>` : `<button class="obp${vif ? " vif" : ""}" data-c="rg" data-d="ach" data-i="${i}" ${tip(n, x.d(q.c[1]))}${non ? " disabled" : ""}>${ic}<b>${esc(n)}</b><small>${nb(q.p)} ₽</small></button>`; };
  const CRA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2C6.500 2 3 5.700 3 10.500c0 2.900 1.300 4.900 3 6.200V20h3v2h2v-2h2v2h2v-2h3v-3.300c1.700-1.300 3-3.300 3-6.200C21 5.700 17.500 2 12 2zM8 9a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zm8 0a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zm-4 5 1.500 3h-3z"/></svg>';
  const genreV = (z, v) => !z.inf && v === 200 || z.inf && v % 250 === 0 || v % 25 === 0 ? "a" : RIV.includes(v) ? "r" : (z.inf && v > 200 ? v % 30 === 15 : CHA.includes(v)) ? "c" : v % 10 === 0 ? "b" : "";
  const YEU = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 6l10 5-2 4C5 15 2 12 1 6zM23 6l-10 5 2 4c4 0 7-3 8-9z"/></svg>', GEN = { a: "Alpha", b: "Boss", c: "Champion", r: "Rival" };
  const etape = z => { const d = Math.floor((z.v - 1) / 10) * 10, p = Array.from({ length: 30 }, (_, i) => z.v + 1 + i).find(v => genreV(z, v)), n = p - z.v; return `<div class="eta"><ol>${Array.from({ length: 10 }, (_, i) => { const v = d + i + 1, g = genreV(z, v); return `<li class="${v < z.v || v === z.v ? "ok" : ""}${v === z.v ? " ici" : ""}${g ? " g" + g : ""}">${g ? g === "b" ? CRA : g === "a" ? YEU : GEN[g][0] : ""}</li>`; }).join("")}</ol><p class="${n === 1 ? "pro" : ""}">${GEN[genreV(z, p)]} ${n === 1 ? "à la prochaine vague" : "dans " + n + " vagues"}</p></div>`; };
  const haut = z => `<header>${co() ? `<div class="jou uni"><span class="moi">${pion(QJ)}<b>${esc(name(QJ))}</b></span></div>` : ""}<h2 data-brut><small>${BIO[z.lieu][0]}${z.nz ? ` <i title="${esc(z.mrt.map(m => m.n).join(", "))}">${z.mrt.length} mort${z.mrt.length > 1 ? "s" : ""}</i>` : ""}</small>Vague <b>${nb(z.v)}</b></h2><p class="or">${nb(z.ar)} ₽</p><p class="bls">${Object.keys(BAL).filter(k => z.b[k]).map(k => `<span${tip(BAL[k][0], OBJ.bal.d(k))}>${ico(BAL[k][2])}${z.b[k]}</span>`).join("")}</p>${Object.keys(z.o).length ? `<p class="bls eqo">${Object.entries(z.o).map(([k, n]) => `<span${tip(OBJ.eq.n(k) + (n > 1 ? " × " + n : ""), OBJ.eq.d(k))}>${ico(OBJ.eq.i(k))}${n > 1 ? n : ""}</span>`).join("")}</p>` : ""}${Object.keys(z.tp || {}).length ? `<p class="bls">${Object.entries(z.tp).map(([k, n]) => `<span${tip(OBJ.plus.n(k), "+20 % en " + STN[k] + " pour toute l'équipe. Encore " + n + " vague" + (n > 1 ? "s" : "") + ".")}>${ico(OBJ.plus.i(k))}${n}</span>`).join("")}</p>` : ""}${z.oeufs.length ? `<p class="bls"><span${tip("Œufs en route", "Le prochain éclot à la vague " + Math.min(...z.oeufs.map(o => o.v)) + ".")}>${ico("mystery-egg")}${z.oeufs.length}</span></p>` : ""}${(z.rel || []).length || (z.mal || []).length ? `<button class="rlb" data-c="rg" data-d="rels" aria-expanded="${!!V.rel}" aria-label="Mes reliques et malédictions">${(z.rel || []).map(k => `<span${tip(RELS[k][0], RELS[k][1])}>${ico(RELS[k][2])}</span>`).join("")}${(z.mal || []).length ? `<i>${z.mal.length} malédiction${z.mal.length > 1 ? "s" : ""}</i>` : ""}</button>` : ""}${noteB}${z.ph === "fin" ? "" : etape(z)}</header>${V.rel && (z.rel || z.mal || []).length ? `<ul class="rll">${(z.mal || []).map(k => `<li class="mdz"><b>${MAL[k][0]}</b><span>${MAL[k][1]}</span></li>`).join("")}${(z.rel || []).map(k => `<li>${ico(RELS[k][2])}<b>${RELS[k][0]}</b><span>${RELS[k][1]}</span></li>`).join("")}</ul>` : ""}`;
  const PASV = ["cap", "pas", "meg", "fus", "dfu", "mem", "pie", "ct"];
  const avant = (z, m, c) => { if (PASV.includes(c[0]) || !OBJ[c[0]].c(m, c[1], z)) return ""; const n = copie(m); OBJ[c[0]].f({ ...z, file: [], jl: [], t: [n] }, n, c[1], c[2]); return diff(m, n).map(t => "· " + t).join(" "); };
  const deja = (z, m, c) => avant(z, m, c) || dejaT(m, c);
  const dejaT = (m, c) => { const s = statsM(m), n = c[0] === "vit" ? (m.v || [])[c[1]] : (m.i || {})[c[0] === "typ" ? "t" + c[1] : c[1]]; return c[0] === "aro" ? `· ${natF(m.n)}, déjà la bonne` : c[0] === "ten" && c[1] in DUO ? n ? "· l'a déjà" : duo(m, c[1]) ? `· avec ${esc(duo(m, c[1]))}` : "" : c[0] === "ten" && TENC.includes(c[1]) && m.o && !tenue(m.o) ? `· remplace ${esc(nO(m.o))}` : c[0] === "ct" ? `· Attaque ${nb(s[1])}, Atq. Spé. ${nb(s[3])}` : ""; };
  const listeE = (z, o) => `<div class="eql">${z.t.map((m, i) => carteM(m, i, o ? o(m, i) : {})).join("")}</div>`;
  const ecranEv = z => {
    const e = z.file[0], m = e.u && z.t.find(q => q.u === e.u);
    if (e.y === "rel") return `<section class="ev"><h3>${gros("Choisis une relique")}</h3><p>Elle te suit jusqu'à la fin de la partie.</p><div class="rlc">${e.l.map((k, i) => `<button data-c="rg" data-d="ev" data-i="${i}">${ico(RELS[k][2])}<b>${RELS[k][0]}</b><small>${RELS[k][1]}</small></button>`).join("")}</div></section>`;
    if (e.y === "mys") { const M = MYS[e.k], i = e.q && e.q.k || M.i; return `<section class="ev my" style="--t:${TYX[TYE.indexOf(esp({ id: M.i }).types[0])][1]}"><div class="myi"><img class="${e.q && !e.r ? "omb" : ""}" src="${art(i)}" alt=""></div><div class="myt"><small>Rencontre</small><h3>${gros(M.t)}</h3><p>${esc(e.r || M.d(z, e))}</p>${e.r ? `<div class="act2">${bt("ev", "Continuer", 0, "or")}</div>` : `<div class="myc">${M.c(z, e).map((c, j) => `<button data-c="rg" data-d="ev" data-i="${j}"${c[3] === false ? " disabled" : ""}><b>${esc(c[0])}</b>${c[1] ? `<small>${esc(c[1])}</small>` : ""}</button>`).join("")}</div>`}</div></section>`; }
    if (e.y === "nom") return `<section class="ev"><div class="evc"><span class="mi gd"><img src="${art(m.k)}" alt=""></span><div><h3>${gros("Son surnom ?")}</h3><p>${esc(nP(m.k))} rejoint l'équipe. S'il tombe K.O., il est mort.</p></div></div><form data-rgn="ev"><input class="field" maxlength="12" placeholder="${esc(nP(m.k))}" aria-label="Surnom" autocomplete="off"><button class="rb or">C'est son nom</button></form><div class="act2">${bt("ev", "Pas de surnom", -1, "sec")}</div></section>`;
    if (e.y === "evo") return `<section class="ev"><div class="evo"><img class="a1" src="${art(m.k)}" alt=""><img class="a2" src="${art(e.l[0])}" alt=""></div><h3>${gros("Quoi ?")}</h3><p>${esc(nomC(m))} évolue${e.l.length > 1 ? ". À toi de choisir en quoi." : " en " + esc(nP(e.l[0])) + " !"}</p><div class="nz3">${e.l.length > 1 ? e.l.map(k => `<button data-c="rg" data-d="ev" data-i="${k}"><img src="${sprite(k)}" alt=""><b>${esc(nP(k))}</b>${tyr(esp({ id: k }).types)}</button>`).join("") : ""}</div><div class="act2">${e.l.length > 1 ? "" : bt("ev", "Laisser évoluer", e.l[0], "or")}${bt("ev", "L'arrêter", -1, "sec")}</div></section>`;
    if (e.y === "cp") return `<section class="ev"><div class="evc">${im(m, "gd")}<div><h3>${gros(nC(e.m))}</h3><p>${esc(nomC(m))} veut apprendre cette attaque, mais il en connaît déjà quatre. Laquelle il oublie ?</p></div></div><div class="nvc">${cpM(e.m, ppMax(e.m))}<p>${esc((C.get(e.m) || {}).d || "")}</p>${penche(m, e.m)}</div><div class="cho">${ordre(m).map(i => [m.m[i], i]).map(([x, i]) => `<button data-c="rg" data-d="ev" data-i="${i}">${cpM(x, m.pp && m.pp[i] >= 0 ? m.pp[i] : ppMax(x))}<em>${esc((C.get(x) || {}).d || "")}</em></button>`).join("")}</div><div class="act2">${bt("ev", "Ne pas l'apprendre", -1, "sec")}</div></section>`;
    if (e.y === "mem") return `<section class="ev"><div class="evc">${im(m, "gd")}<div><h3>${gros("De quoi il se souvient ?")}</h3><p>Choisis l'attaque que ${esc(nomC(m))} retrouve.</p></div></div><div class="cho">${e.l.map((x, i) => `<button data-c="rg" data-d="ev" data-i="${i}">${cpM(x, ppMax(x))}<em>${esc((C.get(x) || {}).d || "")}</em></button>`).join("")}</div><div class="act2">${bt("ev", "Aucune", -1, "sec")}</div></section>`;
    if (e.y === "plein") return `<section class="ev"><div class="evc">${im(e.x, "gd")}<div><h3>${gros(nomC(e.x))}</h3><p>Il est débloqué pour tes prochains départs. Pour l'avoir maintenant, il faut lui faire une place.</p>${tyr(typesM(e.x))}<p>N.${e.x.lv} · ${[e.x.a, ...(e.x.pa || [])].map(t => esc(nT(t))).join(", ")} · ${e.x.m.map(x => catI(Dex.moves.get(x)) + esc(nC(x))).join(", ")}</p></div></div>${listeE(z, () => ({ a: "ev" }))}<div class="act2">${bt("ev", "Garder mon équipe", -1, "sec")}</div></section>`;
    return `<section class="ev"><div class="evo oe"><img class="a1" src="${SD}sprites/itemicons/mystery-egg.png" alt=""><img class="a2" src="${art(e.k)}" alt=""></div><h3>${gros(nP(e.k))}</h3><p>L'œuf éclot : ${esc(nP(e.k))}${e.c ? " chromatique" : ""} est débloqué pour tes prochains départs.</p><div class="act2">${bt("ev", "Trop bien", 0, "or")}</div></section>`;
  };
  const ecranRun = () => {
    const W = co(), z = rog(), fin = z.ph === "fin", seul = !W, hg = hote(me());
    const potes = W ? `<section class="pot"><h4>${fin ? "Les équipes" : "Les autres"}</h4><div>${la(W).map((q, j) => j === QJ ? "" : `<div class="${q.ph === "att" ? "ok" : ""}"><b>${esc(name(j))}</b><small>${fin ? q.stat.cap + " capture" + (q.stat.cap > 1 ? "s" : "") : !q.t.length ? "plus de Pokémon" : q.ph === "att" ? "prêt" : q.ph === "carte" ? "choisit la route" : q.ph === "ev" ? (q.file[0] || {}).y === "mys" ? "fait une rencontre" : "regarde son équipe" : "prend sa récompense"}</small><span>${q.t.map(m => im(m, m.h ? "" : "ko")).join("")}</span>${!online() && (fin || q.ph !== "att") ? bt("qui", "À son tour", j, "sec") : online() && hg && !fin && q.ph !== "att" && QJ >= 0 && z.ph === "att" ? bt("force", "Continuer sans attendre", j, "sec") : ""}</div>`).join("")}</div></section>` : "";
    let h = "";
    if (z.ph === "att") h = `<section class="ev"><h3>${gros(z.t.length ? "Prêt" : "Plus personne")}</h3><p>${z.t.length ? "On attend " + noms(la(W).map((_, j) => j).filter(j => W.js[j].ph !== "att")) + "." : "Toute ton équipe est morte. Les autres peuvent te donner un Pokémon entre deux combats."}</p></section>`;
    if (z.ph === "ev") h = ecranEv(z);
    if (z.ph === "carte") h = `<section class="ev"><h3>${gros("Où on va ?")}</h3><p>${W ? "Tout le monde est soigné. Chacun vote, et on tire au sort entre vos choix." : "Toute l'équipe est soignée. Chaque endroit a ses Pokémon."}</p><div class="cart">${z.ca.map((k, i) => `<button data-c="rg" data-d="carte" data-i="${i}" style="--bg:url(decors/${k}.webp)"><b>${BIO[k][0]}</b>${tyr(BIO[k][1].map(t => TYE[t]))}</button>`).join("")}</div></section>`;
    if (z.ph === "butin") {
      const c = V.cib, q = c && (c.a === "obj" ? z.bu : z.sh)[c.i], ok = q ? possibles(z, q.c) : [];
      h = `<div class="g1"><section class="rbu"><h3>${c ? q.c[0] === "fus" ? c.un === undefined ? "Qui garde la tête ?" : "Avec qui ?" : "Pour qui ?" : "Prends une récompense"}</h3><div class="ob3s n${z.bu.length}">${z.bu.map((x, i) => tarif(z, x, i, "obj")).join("")}</div><div class="act2">${c ? bt("non", "Choisir autre chose", undefined, "sec") : bt("relance", `Relancer <small>${nb(prixR(z))} ₽</small>`, undefined, "", z.ar < prixR(z)) + bt("passe", "Ne rien prendre", undefined, "sec")}</div></section>
        <section class="mag"><h4>Boutique</h4><div>${z.sh.map((x, i) => tarif(z, x, i, "ach")).join("")}</div></section></div><div class="g2"><h4>Mon équipe</h4>${listeE(z, (m, i) => q ? { a: "cib", non: !ok.includes(i) || c.un === i, vif: ok.includes(i) && c.un !== i, t: q.c[0] === "fus" && ok.includes(i) && c.un !== undefined && c.un !== i ? apport(z.t[c.un], m) : deja(z, m, q.c) } : {})}${potes}</div>`;
    }
    if (["carte", "att"].includes(z.ph) && z.t.length) h += `<div class="g2"><h4>Mon équipe</h4>${listeE(z, z.ph === "att" ? () => ({ non: true }) : 0)}${potes}</div>`;
    if (z.ph === "fin") h = `<section class="ev"><h3>${gros(z.g ? "Terminé" : "Vague " + z.v)}</h3><p>${z.g ? "200 vagues. " + (W ? "Vous l'avez" : "Tu l'as") + " fait." : "Tout le monde est au tapis."} ${z.stat.ko} K.O., ${z.stat.cap} capture${z.stat.cap > 1 ? "s" : ""}. ${z.v >= 10 ? "Le plus fort entre au panthéon. Touche les autres pour les y envoyer aussi." : "Le panthéon s'ouvre à partir de la vague 10."}</p>${listeE(z, m => ({ a: "pano", non: z.v < 10 || (z.nv || []).includes(m.u), t: (z.nv || []).includes(m.u) ? "· au panthéon" : "" }))}${z.mrt && z.mrt.length ? `<h4>Tombés en route</h4><div class="tmb">${z.mrt.map(m => `<span>${im(m)}<b>${esc(m.n)}</b><small>N.${m.lv}, vague ${m.v}</small></span>`).join("")}</div>` : ""}<div class="act2">${seul || hg ? bt("fini", "Terminer", undefined, "or") : ""}</div></section>`;
    const d = z.t[V.det];
    if (d && z.ph !== "fin") h = `<section class="pn">${detail(d, `<form data-rgn="${V.det}"><input class="field" maxlength="12" placeholder="Surnom" aria-label="Surnom" value="${esc(d.nom || "")}"><button class="rb">Renommer</button></form><div class="act2">${bt("det", "Retour", -1, "or")}${V.det && d.h ? bt("tete", "Passer en premier", V.det) : ""}${z.t.length > 1 ? bt("lache", "Relâcher", V.det, "sec") : ""}${W && z.t.length > 1 ? la(W).map((q, j) => j === QJ || q.t.length >= W.max ? "" : `<button class="rb sec" data-c="rg" data-d="don" data-i="${V.det}" data-q="${j}">Donner à ${esc(name(j))}</button>`).join("") : ""}</div>`, 1)}</section>`;
    return `<div class="rg run p-${z.ph}" style="--bg:url(decors/${z.lieu}.webp)">${haut(z)}${h}${d && !fin || h.includes('class="g2"') ? "" : potes}${["butin", "carte"].concat(W ? "att" : []).includes(z.ph) && !d && (seul || hg) ? `<p class="bas2">${z.inf || z.mo === "rdj" ? "" : `<button class="stop" data-c="rg" data-d="inf">Passer en Sans fin</button>`}<button class="stop" data-c="rg" data-d="arret">Arrêter cette partie</button></p>` : ""}</div>`;
  };
  const ecranDuel = () => {
    const g = G(), d = g.du, moi = online() ? me() : g.qui || 0, l = DU[moi] = DU[moi] || [], ho = hote(me()), tir = V.tir = V.tir || [], dispo = RG.pan.map(e => e.x).concat(tir), av = d.l[moi] || [];
    return `<div class="rg due" style="--bg:url(decors/celeste.webp)"><header><h2 data-brut>${gros("Duel du panthéon")}</h2></header><section class="has dop"><div class="sgv">${[1, 3, 6].map(n => `<button data-c="rg" data-d="nb" data-i="${n}" aria-pressed="${d.nb === n}"${ho ? "" : " disabled"}>${n} contre ${n}</button>`).join("")}</div><div class="sgv">${[[0, "Vraie puissance"], [1, "Tous niveau 100"]].map(([k, t]) => `<button data-c="rg" data-d="egal" data-i="${k}" aria-pressed="${+!!d.egal === k}"${ho ? "" : " disabled"}>${t}</button>`).join("")}</div></section>
      <div class="vs">${Array.from({ length: Math.max(2, g.h) }, (_, j) => `<div class="${d.ok[j] ? "ok" : ""}"><b>${j < g.h ? esc(name(j)) : "Le fantôme"}</b><p>${j < g.h ? (d.l[j] || []).slice(0, d.nb).map(m => im(m)).join("") || "<small>choisit</small>" : "<small>joue avec les autres champions du panthéon</small>"}</p>${d.ok[j] ? "<em>Prêt</em>" : ""}</div>`).join("")}</div>
      ${!online() && g.h > 1 ? `<div class="sgv">${[0, 1].map(j => `<button data-c="rg" data-d="qui" data-i="${j}" aria-pressed="${moi === j}">${esc(name(j))} choisit</button>`).join("")}</div>` : ""}
      <h4>${d.nb > 1 ? "Tes " + d.nb + " champions" : "Ton champion"} <small>${l.length} sur ${d.nb}</small></h4>${dispo.length ? `<div class="eql">${dispo.map((m, i) => `<button class="mb${l.includes(m.u) ? " vif" : ""}" data-c="rg" data-d="ch" data-i="${i}">${im(m)}<span class="mt"><b>${esc(nomC(m))}${signes(m)}</b><small>N.${nb(m.lv)} · ${[m.a, ...(m.pa || [])].map(t => esc(nT(t))).join(", ")}</small></span><span class="mp"><b>${nb(puiss(m))}</b></span></button>`).join("")}</div>` : `<p class="exp">Ton panthéon est vide. Tire six Pokémon au hasard pour jouer quand même.</p>`}
      <div class="act2">${bt("tir", tir.length ? "Retirer au hasard" : "Tirer six Pokémon au hasard", undefined, "sec")}${bt("pret", d.ok[moi] ? "Attends, je change" : "Je suis prêt", moi, "or", !av.length)}</div></div>`;
  };
  const GA = GACHA({ RG: () => RG, garde, PKI, P, RACINES, rare, force0, fiche0, debloque, esp, esc, de1, TYE, TYX, tyr, gros, art, im, nP, bruit, HAS, CALME: matchMedia("(prefers-reduced-motion:reduce)").matches, crie: k => { if (S.pmu || !S.vc) return; const a = new Audio(X.cri(PKI.get(k))); a.volume = Math.min(1, (S.vc / 100) ** 1.4 * .7); a.play().catch(() => {}); }, redessine: () => { if (G() && G().phase === "rog") ecran(); } });
  GA.accueil();
  let der = "", derH = "", tK = "", tR = 1;
  const PCL = matchMedia("(min-width:760px)");
  const cadre = () => {
    const a = $("arene"), r = a.querySelector(":scope>.rg"), d = document.documentElement;
    if (!r) return;
    if (!PCL.matches) { a.style.removeProperty("--rzj"); tK = ""; return; }
    const met = x => a.style.setProperty("--rzj", x), p = r.querySelector(":scope>:is(.pn,.mis)"), max = borne(Math.min(innerWidth / 1440, innerHeight / 790), .84, 2.4), k = [der, innerWidth, innerHeight].join();
    const tient = () => r.classList.contains("dep") ? !p || p.scrollHeight <= p.clientHeight + 1 : d.scrollHeight <= innerHeight;
    let hi = k === tK ? Math.min(tR, max) : max, lo = Math.min(.74, hi);
    tK = k; met(tR = hi);
    if (tient()) return;
    met(lo); if (!tient()) return met(tR = Math.max(lo, hi * .9));
    for (let i = 0; i < 6; i++) { const m = (lo + hi) / 2; met(m); if (tient()) lo = m; else hi = m; }
    met(tR = lo);
  };
  addEventListener("resize", cadre);
  const ecran = () => {
    if (!G()) return;
    QJ = Math.max(0, moiJ());
    const g = G(), z = rog(), a = $("arene"), h = z.ph === "duel" ? ecranDuel() : z.ph === "depart" ? ecranDepart() : z.ph === "va" ? '<p class="attente"><i></i>Ça repart…</p>' : ecranRun(), y = a.querySelector(".gr0"), t = y ? y.scrollTop : 0, k = g.id + z.ph + z.v + (z.file && z.file.length) + V.det + D.on + QJ, ch = a.contains(document.activeElement) && document.activeElement.closest("[data-rgn]") ? document.activeElement.value : null;
    if (der === k && derH === h && a.querySelector(".rg")) return journal();
    derH = h; a.innerHTML = h;
    if (ch !== null && der === k) { const q = a.querySelector("[data-rgn] input"); if (q) { q.value = ch; q.focus(); } }
    const n = a.querySelector(".gr0"); if (n) n.scrollTop = t;
    if (der !== k) { der = k; scrollTo(0, 0); }
    cadre(); journal();
    if (z.ph === "ev" && z.file[0].y !== "cp" && !["plein", "nom", "rel", "mem"].includes(z.file[0].y) && V.son !== k) { V.son = k; bruit("brille"); }
  };
  const TIP = document.createElement("div");
  TIP.className = "tipo"; TIP.setAttribute("role", "tooltip"); TIP.hidden = true;
  document.addEventListener("pointerover", e => {
    const x = e.target.closest && e.target.closest("[data-tip]");
    if (!x) { TIP.hidden = true; return; }
    const [a, b] = x.dataset.tip.split("|"), r = x.getBoundingClientRect();
    TIP.innerHTML = `<b>${esc(a)}</b><span>${esc(b)}</span>`; TIP.hidden = false;
    if (!TIP.isConnected) document.body.append(TIP);
    const w = TIP.offsetWidth, h = TIP.offsetHeight;
    TIP.style.left = borne(r.left + r.width / 2 - w / 2, 8, innerWidth - w - 8) + "px"; TIP.style.top = (r.top > Math.max(h + 16, innerHeight * .4) ? r.top - h - 8 : r.bottom + 8) + "px";
  });
  let JD = null, JV = { k: "", n: 0 }, JT = 0;
  const journal = () => {
    const g = G(), z = g && g.phase !== "fin" && g.rog && !["depart", "duel"].includes(g.rog.ph) && g.rg !== 2 && rog(), a = $("arene"), ou = z && z.t && (a.querySelector(".cb") || a.querySelector(".run"));
    if (!ou) { if (JD) JD.remove(); return; }
    if (!JD) {
      JD = document.createElement("div"); JD.className = "jnl"; JD.innerHTML = '<button data-c="rg" data-d="jnl" aria-expanded="false">Journal</button><ol aria-live="polite"></ol>';
    }
    const k = g.rog.u + "-" + QJ, o = JD.lastChild;
    if (JV.k !== k) { LOC.length = 0; JV = { k, n: z.jn || 0 }; }
    const l = (z.jl || []).concat(LOC).sort((x, y) => x[0] - y[0]), neuf = l.filter(x => x[0] > JV.n);
    if (JD.parentNode !== ou) ou.append(JD);
    if (!neuf.length && o._k === k + l.length) return;
    o._k = k + l.length; o.innerHTML = l.map((x, i) => `${i && l[i - 1][1] === x[1] ? "" : `<li class="vgq">Vague ${x[1]}</li>`}<li${x[0] > JV.n ? ' class="n"' : ""}>${esc(x[2])}</li>`).join("");
    if (neuf.length) { JV.n = l[l.length - 1][0]; JD.classList.add("vu"); clearTimeout(JT); JT = setTimeout(() => JD.classList.remove("vu"), 4500 + 500 * Math.min(6, neuf.length)); }
    o.scrollTop = o.scrollHeight;
  };
  const pars = d => act("f", ["rg", d]);
  const clic = b => {
    QJ = Math.max(0, moiJ());
    if (b.dataset.d === "jnl") { b.setAttribute("aria-expanded", JD.classList.toggle("ouv")); JD.lastChild.scrollTop = 1e6; return; }
    const g = G(), z = rog(), W = co(), d = b.dataset.d, i = b.dataset.i === undefined ? undefined : +b.dataset.i, q = b.dataset.q;
    if (z.ph === "duel") {
      const moi = online() ? me() : g.qui || 0;
      if (d === "qui") { g.qui = i; return ecran(); }
      if (d === "nb" || d === "egal") { DU = []; return pars([d, i]); }
      if (d === "tir") { const L = Math.max(100, ...RG.pan.map(e => e.x.lv)); V.tir = Array.from({ length: 6 }, () => hasard(L)); return ecran(); }
      if (d === "ch") { const l = RG.pan.map(e => e.x).concat(V.tir || []), u = l[i].u, s = DU[moi]; if (s.includes(u)) s.splice(s.indexOf(u), 1); else { if (s.length >= g.du.nb) s.shift(); s.push(u); } return pars(["champ", moi, s.map(x => l.find(m => m.u === x)).filter(Boolean)]); }
      return pars([d, i]);
    }
    if (d === "on") { D.on = q; V.pan = ""; return ecran(); }
    if (d === "plm") { D.plm = !D.plm; return ecran(); }
    if (d === "rels") { V.rel = !V.rel; return ecran(); }
    if (d === "tir") { const l = GA.tire(i); if (l.length) GA.montre(l); return; }
    if (d === "prd") return GA.prend(q, b.dataset.k);
    if (d === "pli") { D.pli = !D.pli; return ecran(); }
    if (d === "pv") { V.pan = b.dataset.i === "" ? "" : i; return ecran(); }
    if (d === "oubli") { const e = RG.pan[i]; if (!e || !confirm("Retirer " + nomC(e.x) + " du panthéon ?")) return; V.pan = ""; return pars(["oubli", e.id]); }
    if (z.ph === "depart") {
      const a = $("arene"), peins = () => { a.querySelector("aside").innerHTML = volet(); a.querySelector(".pie").innerHTML = pied(); if (D.ca === "pr") a.querySelector(".gr0").innerHTML = grille(); a.querySelectorAll(".sr").forEach(x => { const k = +x.dataset.i; x.classList.toggle("sel", k === D.sel); x.classList.toggle("pris", D.l.some(e => e.k === k)); }); };
      if (d === "fp") { D.p = D.p === i ? 0 : i; a.querySelectorAll('[data-d="fp"]').forEach(x => x.setAttribute("aria-pressed", +x.dataset.i === D.p)); a.querySelector(".gr0").innerHTML = grille(); return; }
      if (d === "sel") { D.sel = i; D.vue = null; peins(); const f = a.querySelector("aside"); if (innerWidth < 760 && f && f.getBoundingClientRect().top < 0) f.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
      if (d === "met") { if (cout(i) <= pts() && D.l.length < nbT()) D.l.push(D.vue && D.vue.k === i ? D.vue : { k: i, a: 0, c: false }); return peins(); }
      if (d === "ote") { D.l = D.l.filter(e => e.k !== i); return peins(); }
      if (d === "tal") { (D.l.find(e => e.k === D.sel) || D.vue).a = i; return peins(); }
      if (d === "bonb") return pars(["bonb", i, q]);
      if (d === "repj") return pars(["repr", "rdj"]);
      if (d === "dj") { if (RG.run.rdj && !confirm("Recommencer le défi ? Ta partie de la vague " + RG.run.rdj.v + " s'arrête là.")) return; return pars(["pars", { dj: 1 }]); }
      if (d === "repr" && W && RG.run[q] && RG.run[q].js.length > g.h && !confirm("Cette partie a commencé à " + RG.run[q].js.length + ". On continue à " + g.h + " ? Les absents gardent leur place pour plus tard.")) return;
      if (d === "repr") return RG.run[q] && pars(["repr", W ? RG.run[q] : q]);
      if (d === "eff") { const r = RG.run[q]; if (!r || !confirm("Effacer la partie de la vague " + r.v + " ?" + (W ? " Les autres gardent la leur." : " Elle sera perdue pour de bon."))) return; jette(r.u); garde(1); return ecran(); }
      if (d === "pars" && parties(g.mode).length >= NS && !(W && W.dep[moiJ()])) return alert("Tes " + NS + " places sont prises. Efface une partie pour en commencer une autre.");
      if (W && d === "pars") { const l = D.l.map(e => ({ ...e, f: fiche1(e.k) })); if (!online()) D.l = []; return pars(["pars", { l }]); }
      if (d === "pars") return pars(["pars", { l: D.l.map(e => ({ ...e, f: fiche1(e.k) })), ha: choixH(), mal: D.mal }]);
      return pars([d, i]);
    }
    if (d === "qui") { g.qui = i; V.cib = null; V.det = -1; return ecran(); }
    if (d === "don") { const m = z.t[i]; if (!m || !confirm("Donner " + nomC(m) + " à " + name(+q) + " ?")) return; V.det = -1; return pars(["don", i, +q]); }
    if (d === "mb") { V.det = i; V.ord = ""; return ecran(); }
    if (d === "ordc") { const m = z.t[V.det], x = m && m.m[i]; if (!x) return; if (!V.ord) V.ord = x; else { if (V.ord !== x) echange(esp({ id: m.k }).id, m.m, V.ord, x); V.ord = ""; } return ecran(); }
    if (d === "ev" && z.file[0] && z.file[0].y === "cp" && i >= 0) { const m = z.t.find(t => t.u === z.file[0].u); if (m && m.m[i]) remplace(esp({ id: m.k }).id, m.m[i], z.file[0].m); }
    if (d === "det") { V.det = -1; return ecran(); }
    if (d === "non") { V.cib = null; return ecran(); }
    if (d === "obj" || d === "ach") { const x = (d === "obj" ? z.bu : z.sh)[i]; if (!cible(z, x.c)) return pars([d, i]); const l = possibles(z, x.c); if (l.length === 1 && x.c[0] !== "fus" && z.t.length === 1) return pars([d, i, l[0]]); V.cib = { a: d, i }; ecran(); const e = $("arene").querySelector(".eql"); if (e && e.getBoundingClientRect().bottom > innerHeight) e.scrollIntoView({ block: "end", behavior: "smooth" }); return; }
    if (d === "cib") { const c = V.cib, x = (c.a === "obj" ? z.bu : z.sh)[c.i]; if (x.c[0] === "fus" && c.un === undefined) { c.un = i; return ecran(); } V.cib = null; bruit("soin"); return x.c[0] === "fus" ? pars([c.a, c.i, c.un, i]) : pars([c.a, c.i, i]); }
    if (d === "lache" && !confirm("Relâcher " + nomC(z.t[i]) + " ?")) return;
    if (d === "inf" && !confirm("Passer cette partie en Sans fin ? Elle ne s'arrêtera plus à la vague 200, et on ne peut pas revenir en arrière.")) return;
    if (d === "arret" && !confirm("Arrêter cette partie ? Ton équipe s'arrête à la vague " + z.v + ".")) return;
    if (d === "force" && !confirm("Continuer sans " + name(i) + " ? Sa récompense et sa rencontre de cette vague sont perdues.")) return;
    if (["lache", "tete"].includes(d)) V.det = -1;
    pars([d, i]);
  };
  const saisie = e => {
    const v = e.target.dataset, a = $("arene");
    if (v.rgm !== undefined) { D.mal[v.rgm] = e.target.checked; if (v.rgm === "qua") D.l = D.l.slice(0, nbT()); ecran(); return true; }
    if (v.rgh !== undefined) { if (G().mode === "rco") { if (!online()) D.l = []; pars(["opt", v.rgh, e.target.checked]); return true; } choixH()[v.rgh] = e.target.checked; if (["d", "l"].includes(v.rgh) || G().mode === "rnz") ecran(); return true; }
    if (v.rgq !== undefined || v.rgg !== undefined || v.rgt !== undefined || v.rgk !== undefined) { if (v.rgq !== undefined) D.q = e.target.value; else if (v.rgg !== undefined) D.g = +e.target.value; else if (v.rgt !== undefined) D.ty = +e.target.value; else D.ca = e.target.value; a.querySelector(".gr0").innerHTML = grille(); return true; }
    if (v.rgc !== undefined) { (D.l.find(x => x.k === D.sel) || D.vue).c = e.target.checked; a.querySelector(".pie").innerHTML = pied(); return true; }
  };
  const nomme = f => { if (f.dataset.rgn === "ev") return pars(["ev", f.querySelector("input").value]); const i = +f.dataset.rgn; V.det = -1; pars(["nom", i, f.querySelector("input").value]); };
  const balles = i => { QJ = co() ? G().ordre[i] : 0; const z = rog(), b = barre() || ciblB() < 0 || z.nz && z.cl; return `<p class="q">${z.nz && z.cl ? "Tu as déjà attrapé quelqu'un ici. Attends le prochain endroit." : ciblB() < 0 ? "Il doit être le dernier debout. Mettez les autres K.O. d'abord." : b ? "Casse ses barres de vie d'abord." : advB().c ? "Un chromatique ! Quelle Ball ?" : "Quelle Ball ?"}</p><div class="bals">${Object.keys(BAL).map(k => `<button class="bt" data-c="bal" data-d="${k}"${z.b[k] && !b ? "" : " disabled"}>${ico(BAL[k][2])}<b>${BAL[k][0]}</b><small>× ${z.b[k]}${b ? "" : " · " + Math.max(1, Math.round(proba(k) * 100)) + " %"}</small></button>`).join("")}</div>`; };
  const boutons = i => { QJ = co() ? G().ordre[i] : 0; const z = rog(), s = z.adv.y === "s" && !z.adv.alp; return s ? `<button class="bt" data-c="balls"${Object.values(z.b).some(Boolean) ? "" : " disabled"}><b>Ball</b><small>${Object.values(z.b).reduce((a, b) => a + b, 0)}</small></button>${z.adv.bos ? "" : `<button class="bt" data-c="fui"><b>Fuir</b></button>`}` : ""; };
  const bilan = () => { QJ = Math.max(0, moiJ()); const z = rog(); return z && z.t ? `<div class="team"><div class="th"><div><b>L'équipe</b></div></div><ul>${z.t.map(m => `<li><img class="spr" src="${sprite(m.k)}" alt=""><span>${esc(nomC(m))}<small>N.${m.lv} · ${m.m.map(nC).join(", ")}</small></span></li>`).join("")}</ul></div>` : ""; };
  const accroche = () => { const a = G().rog.adv; return a.dit && a.y === "d" ? `<b>${esc(a.n)}</b> « ${esc(a.dit)} »` : ""; };
  rend(); compte();
  return { recupere, sac: sacM, bande, journal, nature: n => natF(n) + " : " + natD(n) + ".", recolte: () => { const W = co(); if (W && W.js) recolte(W); }, agit, ecran, clic, saisie, nomme, apres, lance, retour, balles, boutons, bilan, compte, accroche, BIO, test: { RAID, chef, ultime, sublime, mieux, range, DUO, duo, duos, ALP, alpha, TEN, TENC, pile1, fusion, parties, casier, recolte, vrai, libres, tals, passif, mystere, cree, jeu, tirage, prepare, puiss, propre, GA, RELS, MAL, MYS, offre, fusion, nivV, capV, RACINES, cout0, lecons, butin, boutique, hasard, honore, vide, places, get RG() { return RG; }, set RG(x) { RG = x; } } };
};
