/* =========================================================
   COMPTEUR DE COÛT DES API
   Estime le coût de chaque appel (DeepSeek, Groq, Azure, Gemini Live)
   et cumule dans etat.couts (par service + date).
   Les prix sont des ordres de grandeur publics (décembre 2026).
   ========================================================= */

const PRIX = {
  deepseek: { inputMiss: 0.30, inputHit: 0.006, output: 1.20, unite: "1M tokens" },   // deepseek-flash, plein tarif
  groq: { parHeure: 0.111, unite: "heure d'audio" },                                   // whisper-large-v3
  azure: { parHeure: 1.00, unite: "heure d'audio" },                                   // S1 (le F0 est gratuit — 5 h/mois)
  geminiLive: { audioIn: 0.005, audioOut: 0.018, unite: "minute", parMinute: 0.023 }  // gemini-3.8-live
};

function coutsInit(){
  if(!etat.couts) etat.couts = { total:0, parService:{}, appels:0, maj:null };
  if(!etat.couts.parService) etat.couts.parService = {};
}
function ajouterCout(service, usd, note){
  coutsInit();
  const v = Math.max(0, Number(usd) || 0);
  const ps = etat.couts.parService[service] || { usd:0, appels:0 };
  ps.usd += v; ps.appels++;
  etat.couts.parService[service] = ps;
  etat.couts.total += v;
  etat.couts.appels++;
  etat.couts.maj = new Date().toISOString();
  sauver();
}

/* --- helpers d'enregistrement des coûts par API --- */
function coutDeepseek(usage){
  if(!usage) return 0;
  const miss = usage.prompt_cache_miss_tokens != null ? usage.prompt_cache_miss_tokens : (usage.prompt_tokens || 0) - (usage.prompt_cache_hit_tokens || 0);
  const hit = usage.prompt_cache_hit_tokens || 0;
  const out = usage.completion_tokens || 0;
  const usd = (miss * PRIX.deepseek.inputMiss + hit * PRIX.deepseek.inputHit + out * PRIX.deepseek.output) / 1e6;
  ajouterCout("DeepSeek", usd);
  return usd;
}
function coutGroq(dureeSec){
  const usd = (Math.max(10, dureeSec || 10) / 3600) * PRIX.groq.parHeure;
  ajouterCout("Groq Whisper", usd);
  return usd;
}
function coutAzure(dureeSec){
  // facturation à l'heure ; le F0 est gratuit par tranche de 5 h/mois -> on affiche le coût théorique S1
  const usd = ((dureeSec || 10) / 3600) * PRIX.azure.parHeure;
  ajouterCout("Azure Speech (S1 théorique)", usd);
  return usd;
}
function coutGeminiLive(dureeSec){
  const usd = ((dureeSec || 0) / 60) * PRIX.geminiLive.parMinute;
  ajouterCout("Gemini Live", usd);
  return usd;
}

/* --- Devises : équivalence CAD / EUR --- */
let DEVISES = { cad: null, eur: null };
async function chargerDevises(){
  if(DEVISES.cad) return DEVISES;
  try{
    const r = await fetch("https://open.er-api.com/v6/latest/USD");
    const j = await r.json();
    if(j && j.rates){ DEVISES.cad = j.rates.CAD || null; DEVISES.eur = j.rates.EUR || null; }
  }catch(e){}
  return DEVISES;
}
function equivalents(usd){
  if(!DEVISES.cad) return "";
  const cad = (usd * DEVISES.cad), eur = (usd * DEVISES.eur);
  return `≈ <b>${cad.toFixed(2)} $ CA</b> · ${eur.toFixed(2)} €`;
}

/* --- Page « Coûts » --- */
const COULEURS_API = { "DeepSeek":"#1d4ed8", "Groq Whisper":"#0f766e", "Azure Speech (S1 théorique)":"#7c3aed", "Gemini Live":"#c2410c" };
function renderCouts(){
  coutsInit();
  const c = etat.couts;
  const services = Object.entries(c.parService || {}).sort((a,b)=> b[1].usd - a[1].usd);
  const maxUsd = services.length ? Math.max(...services.map(([,v])=>v.usd)) : 0;
  const bars = services.map(([nom, v])=>{
    const pct = maxUsd ? Math.round(v.usd / maxUsd * 100) : 0;
    const part = c.total ? Math.round(v.usd / c.total * 100) : 0;
    const col = COULEURS_API[nom] || "#1d4ed8";
    return `<div style="margin:14px 0">
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:6px">
        <span style="font-weight:700;font-size:14px;display:flex;align-items:center;gap:8px"><span style="width:10px;height:10px;border-radius:3px;background:${col};display:inline-block"></span>${echapper(nom)}</span>
        <span style="font-size:13.5px;font-weight:700">${v.usd.toFixed(4)} $ <span class="petit-texte" style="font-weight:500">· ${part} % · ${v.appels} appel${v.appels>1?"s":""}</span></span>
      </div>
      <div style="height:10px;background:#eef0f4;border-radius:99px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${col};border-radius:99px"></div></div>
    </div>`;
  }).join("");
  const html = `
    <div class="carte">
      <h2>Coût cumulé des API</h2>
      <p class="intro">Budget estimé utilisé par l'application depuis le début (${c.appels} appel(s)).</p>
      <div style="display:flex;align-items:baseline;gap:16px;flex-wrap:wrap;margin-top:10px">
        <div style="font-size:44px;font-weight:800;letter-spacing:-1px;color:var(--ink)">${c.total.toFixed(3)} $</div>
        <div class="petit-texte" id="equivTotal" style="font-size:14px">${equivalents(c.total)}</div>
      </div>
      <p class="petit-texte" style="margin-top:8px">Estimation à partir des prix publics de décembre 2026 et des jetons/durées renvoyés par les API. Pas une facture.</p>
    </div>
    <div class="carte">
      <h3>Répartition par service</h3>
      ${services.length ? bars : `<p class="intro" style="font-size:13.5px">Aucun appel enregistré pour l'instant.</p>`}
    </div>
    <div class="carte">
      <h3>Détail</h3>
      ${services.length ? `<table class="tab-niv"><tr><th>Service</th><th>Appels</th><th>Coût (US $)</th><th>≈ $ CA</th><th>≈ €</th></tr>${services.map(([nom, v])=>`<tr><td class="c1">${echapper(nom)}</td><td>${v.appels}</td><td><b>${v.usd.toFixed(4)}</b></td><td>${DEVISES.cad ? (v.usd*DEVISES.cad).toFixed(4) : "—"}</td><td>${DEVISES.eur ? (v.usd*DEVISES.eur).toFixed(4) : "—"}</td></tr>`).join("")}</table>` : `<p class="intro" style="font-size:13.5px">Aucun appel enregistré pour l'instant.</p>`}
    </div>
    <div class="carte">
      <h3>Tarifs de référence (ordre de grandeur)</h3>
      <table class="tab-niv">
        <tr><td class="c1">DeepSeek Flash</td><td>0,30 $ / M entrée · 1,20 $ / M sortie</td></tr>
        <tr><td class="c1">Groq Whisper v3</td><td>0,111 $ / heure d'audio</td></tr>
        <tr><td class="c1">Azure Speech</td><td>≈ 1 $ / heure (F0 : 5 h/mois gratuites)</td></tr>
        <tr><td class="c1">Gemini 3.8 Live</td><td>≈ 0,023 $ / minute (0,005 entrée + 0,018 sortie)</td></tr>
      </table>
      <p class="petit-texte" style="margin-top:10px">Exemple : une épreuve orale de 12 min avec le tuteur ≈ 0,28 $ (Gemini) + ~0,02 $ (Groq) + quelques centimes (DeepSeek).</p>
      <p class="petit-texte"><b>Lecture :</b> la longueur des barres est relative au service le plus coûteux ; le pourcentage indique la part dans votre total.</p>
    </div>
    <div class="carte" style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn clair petit" onclick="if(confirm('Remettre le compteur de coûts à zéro ?')){ etat.couts={total:0,parService:{},appels:0,maj:new Date().toISOString()}; sauver(); renderCouts(); }">Remettre à zéro</button>
      <button class="btn clair petit" onclick="retour()">← Retour</button>
    </div>
  `;
  afficher(html, {retour:true});
  // devise en direct (une seule fois par session) ; on rafraîchit tout le tableau
  if(!DEVISES.cad){
    chargerDevises().then(d=>{
      if(d && d.cad){ renderCouts(); }
    });
  }
}
