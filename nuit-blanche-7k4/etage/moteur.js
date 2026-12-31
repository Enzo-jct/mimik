export const EL = ["Vapeur", "Givre", "Mousse", "Rouille", "Encre", "Poussière", "Cuivre", "Néon"];
export const effet = (a, l) => l.reduce((m, d) => { const z = (d - a + 8) % 8; return m * (z === 1 || z === 3 ? 1.6 : z === 7 || z === 5 ? .6 : 1); }, 1);
export const ATT = {
  jet: ["Jet brûlant", 0, 45, 25, 100], cocotte: ["Cocotte-minute", 0, 80, 12, 95, "brule", 20], geyser: ["Fuite générale", 0, 115, 6, 85], buee: ["Buée", 0, 0, 15, 95, "flou", 100],
  glacon: ["Glaçon", 1, 45, 25, 100], courant: ["Courant d'air", 1, 60, 20, 100, "vit-", 30], congelo: ["Congélo", 1, 85, 10, 90, "gel", 15], banquise: ["Dégivrage raté", 1, 120, 5, 80, "gel", 20],
  lierre: ["Lierre", 2, 45, 25, 100], spores: ["Moisissure", 2, 0, 12, 85, "ronge", 100], racine: ["Racines", 2, 75, 14, 95, "draine"], jungle: ["Dégât des plantes", 2, 110, 6, 85],
  grince: ["Grincement", 3, 45, 25, 100, "def-", 25], clou: ["Coup de clou", 3, 70, 16, 95, "ronge", 20], ecroule: ["Tout s'écroule", 3, 130, 5, 80, "recul"], tetanos: ["Tétanos", 3, 0, 12, 85, "ronge", 100],
  tache: ["Tache", 4, 45, 25, 100, "flou", 15], tampon: ["Coup de tampon", 4, 70, 16, 100], recom: ["Lettre recommandée", 4, 95, 9, 95], ratures: ["Ratures", 4, 0, 12, 100, "att-", 100],
  mouton: ["Coup de balai", 5, 45, 25, 100], eternue: ["Éternuement", 5, 75, 14, 90, "flou", 20], grenier: ["Vide-grenier", 5, 110, 6, 85], sieste: ["Sieste", 5, 0, 6, 100, "soin"],
  jus: ["Coup de jus", 6, 45, 25, 100, "para", 10], fil: ["Fil dénudé", 6, 75, 14, 95, "para", 20], disjoncte: ["Ça disjoncte", 6, 125, 5, 80, "recul"], blinde: ["Porte blindée", 6, 0, 10, 100, "def+", 100],
  flash: ["Flash", 7, 45, 25, 100], enseigne: ["Enseigne", 7, 75, 14, 100], gyro: ["Gyrophare", 7, 0, 10, 100, "vit+", 100], laser: ["Plein phare", 7, 110, 6, 90],
  cogne: ["Cogne", -1, 40, 30, 100], charge: ["Charge", -1, 65, 18, 100], motive: ["Motivation", -1, 0, 12, 100, "att+", 100], vite: ["Sortie de secours", -1, 50, 20, 100, "prio"]
};
const c = (nom, el, b, r, m, evo, pas) => ({ nom, el, b, r, m: m.split(" ").map(x => x.split(":")).map(([k, l]) => [k, +l]), evo, pas });
export const ESP = {
  bou1: c("Bouillou", [0], [48, 50, 44, 50], 0, "cogne:1 jet:1 buee:6 cocotte:13", ["bou2", 16], "sang"), bou2: c("Sifflarde", [0], [66, 72, 60, 66], 1, "cogne:1 jet:1 buee:6 cocotte:13 charge:20 geyser:30", ["bou3", 36], "sang"), bou3: c("Grand Sifflard", [0, 6], [88, 102, 80, 86], 3, "jet:1 buee:6 cocotte:13 charge:20 geyser:30 fil:38", null, "sang"),
  agr1: c("Agrafouine", [6], [44, 56, 40, 60], 0, "cogne:1 jus:1 motive:7 clou:13", ["agr2", 16], "crocs"), agr2: c("Agrafauve", [6], [60, 78, 54, 80], 1, "cogne:1 jus:1 motive:7 clou:13 fil:20 vite:26", ["agr3", 36], "crocs"), agr3: c("Grande Agrafe", [6, 3], [78, 112, 72, 98], 3, "jus:1 motive:7 clou:13 fil:20 vite:26 disjoncte:40", null, "crocs"),
  pai1: c("Grattepied", [2], [56, 46, 54, 36], 0, "cogne:1 lierre:1 spores:7 charge:12", ["pai2", 16], "epais"), pai2: c("Essuitout", [2], [76, 64, 74, 48], 1, "cogne:1 lierre:1 spores:7 charge:12 racine:19", ["pai3", 36], "epais"), pai3: c("Tapisseur", [2, 5], [106, 88, 104, 58], 3, "lierre:1 spores:7 charge:12 racine:19 eternue:28 jungle:38", null, "epais"),
  vei1: c("Lumignou", [7], [42, 52, 40, 64], 0, "cogne:1 flash:1 gyro:8 enseigne:15", ["vei2", 24], "eclat"), vei2: c("Halogros", [7], [70, 92, 64, 96], 2, "flash:1 gyro:8 enseigne:15 vite:22 laser:34", null, "eclat"),
  tac1: c("Tachou", [4], [50, 50, 46, 48], 0, "cogne:1 tache:1 ratures:8 tampon:14", ["tac2", 24], "colle"), tac2: c("Grobuvard", [4], [88, 84, 78, 66], 2, "tache:1 ratures:8 tampon:14 charge:22 recom:33", null, "colle"),
  gla1: c("Glaglaçon", [1], [52, 48, 52, 42], 0, "cogne:1 glacon:1 courant:9 blinde:14", ["gla2", 24], "froid"), gla2: c("Bac du fond", [1], [90, 80, 94, 50], 2, "glacon:1 courant:9 blinde:14 congelo:24 banquise:36", null, "froid"),
  mou1: c("Moutonne", [5], [46, 40, 42, 56], 0, "cogne:1 mouton:1 sieste:9 eternue:15", ["mou2", 20], "doux"), mou2: c("Sous-le-lit", [5], [92, 78, 80, 62], 2, "mouton:1 sieste:9 eternue:15 charge:22 grenier:33", null, "doux"),
  clo1: c("Clouclou", [3], [40, 58, 50, 46], 0, "cogne:1 grince:1 tetanos:8 clou:14", ["clo2", 22], "pointe"), clo2: c("Vieux Clou", [3], [68, 98, 86, 58], 2, "grince:1 tetanos:8 clou:14 charge:22 ecroule:35", null, "pointe"),
  rob: c("Robinouille", [0, 3], [68, 72, 66, 62], 1, "jet:1 grince:1 buee:10 clou:16 cocotte:22 geyser:36", null, "sang"),
  cha1: c("Chaussourit", [5], [40, 52, 36, 70], 0, "cogne:1 mouton:1 vite:9 charge:15", ["cha2", 22], "crocs"), cha2: c("Pairdue", [5, 4], [64, 90, 58, 102], 2, "mouton:1 tache:1 vite:9 charge:15 eternue:22 tampon:28 grenier:38", null, "crocs"),
  ven: c("Ventilope", [1, 6], [62, 74, 56, 98], 1, "courant:1 jus:1 gyro:12 fil:20 congelo:28", null, "eclat"),
  fic1: c("Ficouce", [2], [50, 46, 50, 44], 0, "cogne:1 lierre:1 sieste:10 racine:15", ["fic2", 23], "doux"), fic2: c("Ficolosse", [2], [96, 82, 86, 48], 2, "lierre:1 sieste:10 racine:15 motive:20 jungle:34", null, "epais"),
  ngu: c("Néonguille", [7, 6], [60, 82, 56, 90], 1, "flash:1 jus:1 gyro:11 enseigne:18 fil:24 laser:36", null, "eclat"),
  tam: c("Tamponoir", [4, 3], [74, 86, 76, 46], 1, "tache:1 grince:1 ratures:11 tampon:17 clou:23 recom:35", null, "colle"),
  caf: c("Cafardoise", [4, 5], [58, 66, 92, 64], 1, "tache:1 mouton:1 blinde:12 eternue:18 tampon:24 grenier:36", null, "pointe"),
  ext: c("Extincteurk", [1, 3], [80, 76, 82, 50], 1, "glacon:1 grince:1 courant:10 clou:18 congelo:26 ecroule:38", null, "froid"),
  cab1: c("Câblotin", [6], [44, 50, 42, 62], 0, "cogne:1 jus:1 blinde:10 fil:15", ["cab2", 23], "pointe"), cab2: c("Sacdenœuds", [6], [80, 92, 72, 80], 2, "jus:1 blinde:10 fil:15 racine:24 disjoncte:36", null, "pointe"),
  dig: c("Digicroque", [7, 3], [66, 80, 84, 60], 1, "flash:1 grince:1 blinde:11 enseigne:18 clou:24 laser:36", null, "crocs"),
  chf: c("Radiatore", [0, 5], [92, 70, 88, 34], 1, "jet:1 mouton:1 sieste:12 cocotte:19 eternue:24 geyser:36", null, "epais"),
  par: c("Parapluitre", [1, 2], [72, 66, 90, 58], 1, "glacon:1 lierre:1 blinde:10 courant:17 racine:24 congelo:32", null, "froid"),
  mir: c("Mirouare", [7, 1], [58, 96, 58, 88], 3, "flash:1 glacon:1 gyro:10 enseigne:16 congelo:24 laser:34", null, "eclat"),
  hor: c("Coucoulisse", [3, 6], [82, 98, 90, 70], 3, "grince:1 jus:1 motive:10 clou:16 fil:24 ecroule:36", null, "crocs"),
  pia: c("Pianorak", [4, 7], [90, 104, 76, 74], 3, "tache:1 flash:1 motive:10 tampon:16 enseigne:24 recom:34", null, "doux"),
  asc: c("L'Ascenseur", [6, 5], [110, 112, 104, 80], 4, "jus:1 mouton:1 blinde:10 fil:16 eternue:24 disjoncte:36", null, "sang")
};
export const PAS = {
  sang: ["Sous pression", "Tape 30 % plus fort quand il lui reste moins d'un tiers de ses PV."], crocs: ["Ça agrippe", "Deux fois plus de coups critiques."], epais: ["Bien épais", "Encaisse 15 % de dégâts en moins."], eclat: ["Éblouissant", "Une attaque sur dix rate contre lui."],
  colle: ["Poisseux", "Celui qui le touche perd de la vitesse."], froid: ["Chambre froide", "Aucun problème d'état ne tient sur lui."], doux: ["Moelleux", "Reprend un seizième de ses PV à chaque tour."], pointe: ["Ça pique", "Rend un huitième des dégâts qu'il reçoit."]
};
export const LIEUX = [
  ["Le parking", ["clo1", "cha1", "mou1", "rob", "agr1"], ["rob", 1], "La Barrière"], ["Le hall", ["pai1", "tac1", "vei1", "cab1", "fic1"], ["dig", 1], "Le Concierge"], ["La laverie", ["bou1", "cha1", "rob", "mou1", "gla1"], ["cha2", 2], "Le Tambour"], ["Les bureaux", ["tac1", "agr1", "tam", "caf", "ven"], ["tam", 2], "Le Chef de service"], ["La serre", ["fic1", "pai2", "par", "caf", "fic2"], ["fic2", 2], "La Jardinière"],
  ["La chaufferie", ["bou2", "chf", "rob", "clo2", "ext"], ["bou3", 3], "La Chaudière"], ["Les archives", ["tac2", "mou2", "caf", "tam", "cha2"], ["pia", 3], "L'Archiviste"], ["La chambre froide", ["gla2", "ext", "ven", "par", "mir"], ["gla2", 3], "Le Boucher"], ["La salle des machines", ["cab2", "agr3", "ngu", "hor", "dig"], ["hor", 4], "Le Mécano"], ["Le toit", ["mir", "vei2", "pia", "hor", "bou3", "pai3"], ["asc", 5], "Le Propriétaire"]
];
export const OBJ = {
  pans: ["Pansement", 0, "Rend 40 % des PV à une créature.", 1], trou: ["Trousse", 1, "Rend tous ses PV à une créature et la soigne.", 1], cafe: ["Café serré", 1, "Relève une créature K.O. avec la moitié de ses PV.", 1], tous: ["Pharmacie", 2, "Soigne toute l'équipe, même les K.O.", 0], huil: ["Burette d'huile", 0, "Recharge toutes les attaques d'une créature.", 1],
  bail: ["Trois baux précaires", 0, "Pour recruter une créature sauvage.", 0], bai2: ["Deux baux solides", 1, "Deux fois plus de chances de recruter.", 0], bai3: ["Un bail à vie", 3, "Recrute à coup sûr, sauf un gardien.", 0],
  mus: ["Haltère", 1, "+8 % d'attaque pour une créature. Se cumule.", 1], arm: ["Plaque de tôle", 1, "+8 % de défense pour une créature. Se cumule.", 1], jam: ["Semelles neuves", 1, "+8 % de vitesse pour une créature. Se cumule.", 1], coe: ["Gros cœur", 1, "+8 % de PV pour une créature. Se cumule.", 1],
  niv: ["Promotion", 1, "Un niveau de plus.", 1], ni5: ["Piston", 3, "Un niveau de plus pour toute l'équipe.", 0], loup: ["Loupe", 2, "Plus de coups critiques pour toute l'équipe.", 0], res: ["Restes de midi", 2, "Une créature reprend un peu de PV à chaque tour.", 1], tire: ["Tirelire", 1, "+20 % d'argent jusqu'à la fin.", 0], trefl: ["Pièce porte-bonheur", 2, "De meilleurs objets te sont proposés.", 0], fus: ["Colle forte", 3, "Fusionne deux créatures : le corps de l'une, l'élément et la meilleure force de l'autre.", 2]
};
const hasard = R => { R.g = R.g + 0x6D2B79F5 | 0; let t = Math.imul(R.g ^ R.g >>> 15, 1 | R.g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const de = (R, n) => Math.floor(hasard(R) * n), un = (R, l) => l[de(R, l.length)], pct = (R, p) => hasard(R) * 100 < p;
export const elems = x => x.f ? [...new Set([ESP[x.s].el[0], ESP[x.f].el[0]])] : ESP[x.s].el;
export const nomC = x => x.f ? ESP[x.s].nom.slice(0, Math.ceil(ESP[x.s].nom.length * .55)) + ESP[x.f].nom.slice(Math.floor(ESP[x.f].nom.length * .5)).toLowerCase() : ESP[x.s].nom;
export const stat = (x, i) => { const b = x.f ? Math.max(ESP[x.s].b[i], ESP[x.f].b[i]) : ESP[x.s].b[i], v = b * 2 * x.l / 100; return Math.floor((i ? v + 5 : v + x.l + 12) * (1 + .08 * (x.up[i] || 0)) * (x.n || 1)); };
const apprises = (s, l) => ESP[s].m.filter(q => q[1] <= l).map(q => q[0]);
export const cree = (s, l, n = 1) => { const x = { s, l, xp: 0, up: [0, 0, 0, 0], n, m: apprises(s, l).slice(-4).map(k => [k, ATT[k][3]]), e: "", b: [0, 0, 0, 0] }; x.pv = stat(x, 0); return x; };
export const REG = { xa: 8, xb: 5, na: 1, nb: .82, soin: .15, ad: .8, pe: 500, ga: .86, gp: 420, fin: .16, qu: 1.1 };
export const besoin = l => REG.xa + l * REG.xb;
const vivant = l => l.some(x => x.pv > 0), CRAN = v => v < 0 ? 2 / (2 - v) : (2 + v) / 2;
export const niveauDe = n => Math.max(2, Math.round(REG.na + n * REG.nb + (n > 50 ? (n - 50) * REG.fin : 0)));
const forme = (s, l) => { while (ESP[s].evo && l >= ESP[s].evo[1]) s = ESP[s].evo[0]; return s; };
export function nouvelle(depart, g) { const R = { v: 1, g: g | 0, n: 0, eq: depart.map(s => cree(s, 5)), a: 0, or: 60, sac: { bail: 5, bai2: 0, bai3: 0 }, ch: 0, tr: 0, ti: 0, vus: [], pris: [], stat: { ko: 0, rec: 0 }, ph: "" }; monte(R); return R; }
export function monte(R) {
  R.n++; const n = R.n, L = LIEUX[Math.min(9, Math.floor((n - 1) / 10))], l = niveauDe(n);
  R.eq.forEach(x => { x.b = [0, 0, 0, 0]; if (x.pv > 0) x.pv = Math.min(stat(x, 0), x.pv + Math.ceil(stat(x, 0) * REG.soin)); }); if (R.eq[R.a].pv <= 0) R.a = R.eq.findIndex(x => x.pv > 0);
  R.ad = null; R.b = 0; R.ty = "sauvage"; R.nom = "";
  if (n % 10 === 0) { const [s, b] = L[2], x = cree(s, l + (n > 30 ? 2 : n > 10 ? 1 : 0), REG.ga + n / REG.gp + (n / 100) ** 2 * REG.qu); x.bou = x.bm = b; R.av = [x]; R.ty = "gardien"; R.nom = L[3]; }
  else if ([8, 25, 55, 95].includes(n)) { const k = [8, 25, 55, 95].indexOf(n) + 2; R.av = ["agr1", "gla1", "vei1", "fic1", "ngu"].slice(0, k).map((s, i) => cree(forme(s, l), l - (i ? 1 : 0))); R.ty = "voisin"; R.nom = "Le Voisin du dessus"; }
  else if (n % 5 === 0 || n > 10 && pct(R, 14)) { R.av = Array.from({ length: n < 20 ? 2 : n < 60 ? 3 : 4 }, () => cree(forme(un(R, L[1]), l), l - 1)); R.ty = "locataire"; R.nom = un(R, ["Madame Pétanque", "Le Coloc", "Un Livreur perdu", "La Stagiaire", "Monsieur Bricole", "Une Influenceuse", "Le Facteur", "Mamie Turbo"]); }
  else { const rare = pct(R, 3 + n / 25) ? Object.keys(ESP).filter(s => ESP[s].r === 3 && !Object.values(ESP).some(e => e.evo && e.evo[0] === s)) : L[1]; R.av = [cree(forme(un(R, rare), l), l)]; }
  if (R.ty !== "gardien") R.av.forEach(x => { x.n = REG.ad + n / REG.pe + (n / 100) ** 2 * REG.qu; x.pv = stat(x, 0); });
  R.ph = "combat"; R.vus = [...new Set(R.vus.concat(R.av.map(x => x.s)))];
}
const passif = (x, k) => ESP[x.s].pas === k || x.f && ESP[x.f].pas === k;
export const degats = (R, a, d, k, moyen) => {
  const [, el, p] = ATT[k]; if (!p) return { v: 0, f: 1 };
  const f = el < 0 ? 1 : effet(el, elems(d)), cr = !moyen && pct(R, (passif(a, "crocs") ? 12 : 6) + (R.eq.includes(a) ? R.loupe * 5 || 0 : 0));
  const A = stat(a, 1) * CRAN(cr ? Math.max(0, a.b[1]) : a.b[1]) * (a.e === "brule" ? .7 : 1), D = stat(d, 2) * CRAN(cr ? Math.min(0, d.b[2]) : d.b[2]);
  const v = ((a.l * .4 + 2) * p * A / D / 50 + 2) * f * (elems(a).includes(el) ? 1.3 : 1) * (cr ? 1.5 : 1) * (passif(a, "sang") && a.pv < stat(a, 0) / 3 ? 1.3 : 1) * (passif(d, "epais") ? .85 : 1) * (moyen ? .93 : .86 + hasard(R) * .14);
  return { v: Math.max(1, Math.floor(v)), f, cr };
};
const choixIA = (R, a, d) => { const l = a.m.filter(m => m[1] > 0); if (!l.length) return "cogne"; const s = l.map(([k]) => { const A = ATT[k]; return A[2] ? degats(R, a, d, k, true).v * A[4] / 100 : A[5] === "soin" ? a.pv < stat(a, 0) * .45 ? 1e4 : 0 : (A[6] && !d.e && a.pv > stat(a, 0) * .6 ? stat(d, 0) * .22 : 0); }), m = Math.max(...s); return (pct(R, Math.min(96, 62 + R.n * .5)) ? l[s.indexOf(m)] : un(R, l))[0]; };
const perd = (R, x, v, J, c) => { if (x.bou) { const seg = stat(x, 0) / (x.bm + 1), bas = Math.ceil(seg * x.bou); if (x.pv - v <= bas) { v = x.pv - bas; x.bou--; const i = 1 + de(R, 3); x.b[i] = Math.min(6, x.b[i] + 1); x.pv -= v; J.push({ t: "deg", c, v, pv: x.pv }, { t: "bouclier", c, i }); return v; } } v = Math.min(x.pv, v); x.pv -= v; J.push({ t: "deg", c, v, pv: x.pv }); return v; };
function frappe(R, c, k, J) {
  const a = c ? R.av[R.b] : R.eq[R.a], d = c ? R.eq[R.a] : R.av[R.b], A = ATT[k], m = a.m.find(q => q[0] === k); if (a.pv <= 0 || d.pv <= 0) return;
  if (a.e === "gel") { if (pct(R, 35)) { a.e = ""; J.push({ t: "guerit", c }); } else return J.push({ t: "bloque", c, e: "gel" }); } if (a.e === "para" && pct(R, 22)) return J.push({ t: "bloque", c, e: "para" });
  if (m && m[1] > 0) m[1]--; J.push({ t: "att", c, k });
  if (A[2] || !["soin"].includes(A[5]) && !/\+$/.test(A[5])) if (!pct(R, A[4] * (a.e === "flou" ? .75 : 1) * (passif(d, "eclat") ? .9 : 1))) return J.push({ t: "rate", c });
  let v = 0; if (A[2]) { const r = degats(R, a, d, k); J.push({ t: "coup", c: 1 - c, f: r.f, cr: r.cr }); v = perd(R, d, r.v, J, 1 - c); if (passif(d, "colle") && a.b[3] > -3) { a.b[3]--; J.push({ t: "cran", c, i: 3, s: -1 }); } if (passif(d, "pointe")) perd(R, a, Math.max(1, v >> 3), J, c); }
  const e = A[5]; if (!e || a.pv <= 0) return;
  if (e === "soin" || e === "draine") { const q = Math.min(stat(a, 0) - a.pv, a.bou ? 0 : e === "soin" ? stat(a, 0) >> 1 : v >> 1); if (q > 0) { a.pv += q; J.push({ t: "soin", c, v: q, pv: a.pv }); } }
  else if (e === "recul") perd(R, a, Math.max(1, v >> 2), J, c);
  else if (/[+-]$/.test(e) && pct(R, A[6])) { const s = e.endsWith("+") ? 1 : -1, i = ["", "att", "def", "vit"].indexOf(e.slice(0, 3)), z = s > 0 ? a : d; if (z.pv > 0 && Math.abs(z.b[i] + s) < 7) { z.b[i] += s; J.push({ t: "cran", c: s > 0 ? c : 1 - c, i, s }); } }
  else if (["brule", "gel", "flou", "ronge", "para"].includes(e) && d.pv > 0 && !d.e && !passif(d, "froid") && !(d.bm && e === "gel") && pct(R, A[6])) { d.e = e; J.push({ t: "etat", c: 1 - c, e }); }
}
export const chanceBail = (R, k) => { const x = R.av[R.b]; return k === "bai3" ? 100 : Math.min(97, Math.round((1.15 - x.pv / stat(x, 0)) * [62, 50, 38, 26, 14][ESP[x.s].r] * (k === "bai2" ? 2 : 1) * (x.e ? 1.4 : 1))); };
const gagneXp = (R, x, q, J) => { x.xp += q; while (x.l < 120 && x.xp >= besoin(x.l)) { x.xp -= besoin(x.l); monteNiv(R, x, J); } };
function monteNiv(R, x, J) {
  const av = stat(x, 0); x.l++; J.push({ t: "niveau", i: R.eq.indexOf(x), l: x.l }); const E = ESP[x.s];
  if (E.evo && x.l >= E.evo[1]) { const de1 = nomC(x); x.s = E.evo[0]; J.push({ t: "evolue", i: R.eq.indexOf(x), de: de1, s: x.s }); R.pris = [...new Set(R.pris.concat(x.s))]; }
  if (x.pv > 0) x.pv += Math.max(0, stat(x, 0) - av);
  ESP[x.s].m.filter(q => q[1] <= x.l && q[1] > x.l - 1 || E !== ESP[x.s] && q[1] <= x.l).forEach(([k]) => { if (x.m.some(m => m[0] === k)) return; const z = [k, ATT[k][3]]; if (x.m.length < 4) x.m.push(z); else { const f = x.m.map(m => ATT[m[0]][2] || 55), i = f.indexOf(Math.min(...f)); if ((ATT[k][2] || 55) >= f[i]) x.m[i] = z; else return; } J.push({ t: "apprend", i: R.eq.indexOf(x), k }); });
}
export const prixRelance = R => Math.round((12 + R.n * 3) * 2 ** R.rl);
const tarif = (R, k) => Math.round([22, 48, 95, 190][OBJ[k][1]] * (1 + R.n / 22));
export function butin(R) { const pris = [], tire = () => { for (let e = 0; e < 60; e++) { const h = hasard(R) * 100 - R.tr * 6 - (R.ty === "gardien" ? 22 : 0), r = h < 4 ? 3 : h < 20 ? 2 : h < 56 ? 1 : 0, l = Object.keys(OBJ).filter(k => OBJ[k][1] === r && !pris.includes(k) && (k !== "fus" || R.eq.length > 1) && (k !== "cafe" || R.eq.some(x => x.pv <= 0))); if (l.length) { const k = un(R, l); pris.push(k); return k; } } return "pans"; }; R.ch = [tire(), tire(), tire()]; R.bt = [tire(), tire(), tire()].map(k => ({ k, p: tarif(R, k) })); }
function victoire(R, J) {
  const x = R.av[R.b]; R.stat.ko++; const q = Math.round((9 + x.l * 6.2) * (R.ty === "gardien" ? 3 : R.ty === "sauvage" ? 1.15 : .85));
  R.eq.forEach((y, i) => { if (y.pv > 0) gagneXp(R, y, Math.round(q * (i === R.a ? 1 : .62) * Math.min(2.4, Math.max(.35, 1 + (x.l - y.l) * .12))), J); });
  if (R.b < R.av.length - 1) { R.b++; J.push({ t: "entre", c: 1 }); return; }
  fini(R, J);
}
function fini(R, J) { const g = Math.round((14 + R.n * 4) * (R.ty === "gardien" ? 3 : R.ty === "sauvage" ? 1 : 1.8) * (1 + .2 * R.ti)); R.or += g; J.push({ t: "argent", v: g }); if (R.n >= 100) { R.ph = "gagne"; J.push({ t: "gagne" }); return; } if (R.n % 10 === 0) R.eq.forEach(x => { x.pv = stat(x, 0); x.e = ""; x.m.forEach(m => { m[1] = ATT[m[0]][3]; }); }); R.rl = 0; butin(R); R.ph = "butin"; }
export function joue(R, a) {
  const J = []; if (R.ph === "remplace") { if (a.t !== "chg" || !R.eq[a.i] || R.eq[a.i].pv <= 0) return J; R.a = a.i; R.eq[a.i].b = [0, 0, 0, 0]; R.ph = "combat"; J.push({ t: "entre", c: 0 }); return J; }
  if (R.ph !== "combat") return J; const moi = R.eq[R.a], lui = R.av[R.b]; let k = null;
  if (a.t === "att") { const m = moi.m[a.i]; if (!m || m[1] <= 0 && moi.m.some(z => z[1] > 0)) return J; k = m[1] > 0 ? m[0] : "cogne"; }
  else if (a.t === "chg") { if (a.i === R.a || !R.eq[a.i] || R.eq[a.i].pv <= 0) return J; R.a = a.i; R.eq[a.i].b = [0, 0, 0, 0]; J.push({ t: "entre", c: 0 }); }
  else if (a.t === "bail") { if (R.ty !== "sauvage" || !R.sac[a.k]) return J; R.sac[a.k]--; const ok = pct(R, chanceBail(R, a.k)); J.push({ t: "bail", ok, k: a.k }); if (ok) { const q = lui.pv / stat(lui, 0); lui.n = 1; lui.pv = Math.max(1, Math.round(stat(lui, 0) * q)); lui.b = [0, 0, 0, 0]; R.stat.rec++; R.pris = [...new Set(R.pris.concat(lui.s))]; if (R.eq.length < 6) R.eq.push(lui); else R.att = lui; fini(R, J); return J; } }
  else if (a.t === "fuite") { if (R.ty !== "sauvage") return J; if (pct(R, 60)) { J.push({ t: "fuit" }); R.rl = 0; monte(R); return J; } J.push({ t: "coince" }); } else return J;
  const kl = choixIA(R, lui, R.eq[R.a]), vit = x => stat(x, 3) * CRAN(x.b[3]) * (x.e === "para" ? .6 : 1), pr = q => q && ATT[q][5] === "prio" ? 1e6 : 0;
  const premier = k && vit(moi) + pr(k) >= vit(lui) + pr(kl);
  if (premier) { frappe(R, 0, k, J); frappe(R, 1, kl, J); } else { frappe(R, 1, kl, J); if (k) frappe(R, 0, k, J); }
  [R.eq[R.a], R.av[R.b]].forEach((x, c) => { if (x.pv <= 0) return; if (x.e === "brule" || x.e === "ronge") { J.push({ t: "souffre", c, e: x.e }); perd(R, x, Math.max(1, Math.floor(stat(x, 0) / (x.bm ? 24 : x.e === "ronge" ? 10 : 14))), J, c); } if (x.e === "flou" && pct(R, 30)) { x.e = ""; J.push({ t: "guerit", c }); } const r = (passif(x, "doux") ? 1 : 0) + (x.res || 0); if (x.pv > 0 && r && !x.bou && x.pv < stat(x, 0)) { const v = Math.min(stat(x, 0) - x.pv, Math.max(1, Math.floor(stat(x, 0) * r / 16))); x.pv += v; J.push({ t: "soin", c, v, pv: x.pv }); } });
  if (lui.pv <= 0) { J.push({ t: "ko", c: 1 }); if (R.eq[R.a].pv <= 0) J.push({ t: "ko", c: 0 }); victoire(R, J); } else if (R.eq[R.a].pv <= 0) J.push({ t: "ko", c: 0 });
  if (R.eq[R.a].pv <= 0) { if (!vivant(R.eq)) { R.ph = "perdu"; J.push({ t: "perdu" }); } else if (R.ph === "combat") R.ph = "remplace"; else if (R.ph === "butin") R.a = R.eq.findIndex(x => x.pv > 0); }
  return J;
}
export const cible = (R, k, i) => { const x = R.eq[i]; if (!x) return false; if (k === "cafe") return x.pv <= 0; if (k === "pans" || k === "trou") return x.pv > 0 && (x.pv < stat(x, 0) || k === "trou" && !!x.e); if (k === "huil") return x.m.some(m => m[1] < ATT[m[0]][3]); if (k === "fus") return !x.f; return true; };
export function utilise(R, k, i, j) {
  const x = R.eq[i], J = []; if (OBJ[k][3] && !cible(R, k, i) || k === "fus" && (i === j || !cible(R, k, j))) return null;
  if (k === "pans") x.pv = Math.min(stat(x, 0), x.pv + Math.ceil(stat(x, 0) * .4)); if (k === "trou") { x.pv = stat(x, 0); x.e = ""; } if (k === "cafe") x.pv = stat(x, 0) >> 1; if (k === "tous") R.eq.forEach(y => { y.pv = stat(y, 0); y.e = ""; }); if (k === "huil") x.m.forEach(m => { m[1] = ATT[m[0]][3]; });
  if (k === "bail") R.sac.bail += 3; if (k === "bai2") R.sac.bai2 += 2; if (k === "bai3") R.sac.bai3++;
  const u = ["coe", "mus", "arm", "jam"].indexOf(k); if (u >= 0) { const av = stat(x, 0); x.up[u]++; if (x.pv > 0) x.pv += stat(x, 0) - av; }
  if (k === "niv") monteNiv(R, x, J); if (k === "ni5") R.eq.forEach(y => monteNiv(R, y, J)); if (k === "loup") R.loupe = (R.loupe || 0) + 1; if (k === "res") x.res = (x.res || 0) + 1; if (k === "tire") R.ti++; if (k === "trefl") R.tr++;
  if (k === "fus") { const y = R.eq[j]; x.f = y.s; x.l = Math.max(x.l, y.l); x.up = x.up.map((v, z) => v + y.up[z]); [...y.m].sort((p, q) => ATT[q[0]][2] - ATT[p[0]][2]).slice(0, 1).forEach(m => { if (!x.m.some(q => q[0] === m[0])) x.m.length < 4 ? x.m.push(m) : x.m[x.m.map(q => ATT[q[0]][2]).indexOf(Math.min(...x.m.map(q => ATT[q[0]][2])))] = m; }); x.pv = stat(x, 0); R.eq.splice(j, 1); R.a = 0; }
  return J;
}
export function achete(R, z, i, j) { const o = R.bt && R.bt[z]; if (R.ph !== "butin" || !o || o.v || R.or < o.p) return null; const J = utilise(R, o.k, i, j); if (J) { R.or -= o.p; o.v = 1; } return J; }
export function relance(R) { const p = prixRelance(R); if (R.ph !== "butin" || R.or < p) return false; R.or -= p; R.rl++; const b = R.bt; butin(R); R.bt = b; return true; }
export function prend(R, z, i, j) { if (R.ph !== "butin" || R.att) return null; let J = []; if (z >= 0) { J = utilise(R, R.ch[z], i, j); if (!J) return null; } monte(R); return J; }
export function place(R, i) { if (!R.att) return; if (i >= 0) R.eq[i] = R.att; R.att = null; }
