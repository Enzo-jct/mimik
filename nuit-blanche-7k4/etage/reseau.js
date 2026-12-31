const lit = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
export const mimik = () => { const S = lit("undercover2", {}); return { nom: String(S.me && S.me.name || "").slice(0, 16), compte: !!S.acct }; };
const FB = { apiKey: "AIzaSyBuAQM6pHjO9irLbxwDtJ4B6DNg1yhBv8I", authDomain: "undercover-fb5f3.firebaseapp.com", projectId: "undercover-fb5f3", appId: "1:658528759826:web:6327c25e9aa228f047e8cb" };
let base = null;
const fb = () => base || (base = (async () => {
  const v = "https://www.gstatic.com/firebasejs/11.0.2/", [{ initializeApp }, A, F] = await Promise.all(["firebase-app.js", "firebase-auth.js", "firebase-firestore-lite.js"].map(f => import(v + f))), app = initializeApp(FB);
  return { A, F, auth: A.getAuth(app), db: F.getFirestore(app) };
})().catch(e => { base = null; throw e; }));
export const compte = async () => {
  const r = await fb();
  await r.auth.authStateReady();
  const u = r.auth.currentUser;
  if (!u) return null;
  const d = await r.F.getDoc(r.F.doc(r.db, "users", u.uid));
  if (!d.exists()) return null;
  let etage = null;
  try { etage = JSON.parse(d.data().etage || "null"); } catch (e) {}
  return { uid: u.uid, pseudo: d.data().pseudo, etage };
};
export const envoie = async (uid, txt) => { const r = await fb(); await r.F.updateDoc(r.F.doc(r.db, "users", uid), { etage: txt }); };

const lib = () => window.mqtt ? Promise.resolve() : new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/mqtt@5.17.0/dist/mqtt.min.js"; s.onload = ok; s.onerror = ko; document.head.append(s); });
export const code4 = () => Array.from(crypto.getRandomValues(new Uint8Array(4)), b => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
export async function salon(code, role, sur) {
  await lib();
  const t = k => "uc7f3a/e" + code + "/" + k, moi = "hg"[role], lui = "hg"[1 - role], q = { qos: 1 };
  const cli = window.mqtt.connect("wss://broker.emqx.io:8084/mqtt", { protocolVersion: 5, clientId: "ue_" + Math.random().toString(36).slice(2, 12), reconnectPeriod: 2000, connectTimeout: 10000, keepalive: 15, will: { topic: t("p"), payload: moi, qos: 1, retain: false } });
  let fini = false, der = 0;
  const demande = () => cli.publish(t("p"), "?" + moi, q), veille = setInterval(() => { if (cli.connected && Date.now() - der > 5000 && sur.attend()) demande(); }, 2500);
  cli.on("connect", () => { cli.subscribe([t(lui), t("p")], q, () => { if (fini) return; sur.lien(true); demande(); }); });
  cli.on("offline", () => { if (!fini) sur.lien(false); });
  cli.on("message", (s, b) => {
    if (fini) return;
    const x = b.toString();
    if (s === t("p")) { if (x === lui) sur.absent(); else if (x === "?" + lui) sur.redis(); return; }
    der = Date.now();
    if (!x) return sur.parti();
    if (x.length > 6e4) return;
    let m = null;
    try { m = JSON.parse(x); } catch (e) {}
    if (m && typeof m === "object") sur.etat(m);
  });
  return {
    dit: o => { if (!fini) cli.publish(t(moi), JSON.stringify(o), q); },
    quitte: tout => { if (fini) return; if (tout) cli.publish(t(moi), "", q); fini = true; clearInterval(veille); setTimeout(() => cli.end(!tout), tout ? 400 : 0); }
  };
}
