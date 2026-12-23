/* =========================================================
   SYNCHRONISATION GOOGLE SHEET
   - Envoi automatique toutes les 2 minutes + quand l'app passe en
     arrière-plan + bouton manuel.
   - URL du script dans config.js : const SHEET_URL = "https://script.google.com/macros/s/…/exec";
   ========================================================= */

let syncMinuteur = null;
let syncEnCours = false;

function syncDisponible(){
  return (typeof SHEET_URL !== "undefined" && SHEET_URL && SHEET_URL.indexOf("http") === 0);
}

function syncStatut(texte, ok){
  etat.sync = etat.sync || {};
  etat.sync.derniere = new Date().toISOString();
  etat.sync.ok = !!ok;
  etat.sync.message = texte;
  sauver();
  const el = document.getElementById("syncStatut");
  if(el){
    el.textContent = texte;
    el.style.color = ok ? "var(--green)" : "var(--red)";
  }
}

/* Envoi : « text/plain » pour éviter le preflight CORS (Apps Script ne répond pas aux OPTIONS) */
async function syncEnvoyer(silencieux){
  if(!syncDisponible()){ if(!silencieux) syncStatut("URL du script non configurée (config.js → SHEET_URL)", false); return false; }
  if(syncEnCours) return false;
  syncEnCours = true;
  try{
    const gen = (typeof stockGen === "function") ? stockGen() : null;
    const r = await fetch(SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ etat, gen })
    });
    const j = await r.json();
    if(!j.ok) throw new Error(j.erreur || "réponse invalide");
    syncStatut("Synchronisé à " + new Date().toLocaleTimeString("fr-CA", {hour:"2-digit", minute:"2-digit"}) + (silencieux ? "" : " ✓"), true);
    return true;
  }catch(e){
    syncStatut("Sync échouée : " + e.message, false);
    return false;
  }finally{
    syncEnCours = false;
  }
}

/* Relire l'état enregistré (pour reprendre sur un autre appareil) */
async function syncRelire(){
  if(!syncDisponible()){ alert("URL du script non configurée (config.js → SHEET_URL)."); return; }
  if(!confirm("Remplacer les données de cet appareil par celles enregistrées dans la feuille Google ?")) return;
  try{
    const r = await fetch(SHEET_URL, { method:"POST", headers:{ "Content-Type":"text/plain;charset=utf-8" }, body: JSON.stringify({ action:"lire" }) });
    const j = await r.json();
    if(!j.ok || !j.etat) throw new Error("aucun état enregistré");
    etat = Object.assign(etatParDefaut(), j.etat);
    if(!Array.isArray(etat.reponses)) etat.reponses = [];
    if(!etat.resultats.EO) etat.resultats.EO = [];
    if(!etat.resultats.EE) etat.resultats.EE = [];
    sauver();
    location.reload();
  }catch(e){
    alert("Lecture impossible : " + e.message);
  }
}

/* Démarre l'envoi automatique (toutes les 2 minutes) */
function demarrerSyncAuto(){
  if(!syncDisponible()) return;
  if(syncMinuteur) clearInterval(syncMinuteur);
  // 1 minute (Google Sheets limite les écritures à ~1 min ; en dessous, on risque des conflits)
  syncMinuteur = setInterval(()=>{ syncEnvoyer(true); }, 60 * 1000);
  // envoi dès l'ouverture de l'app (après 8 s)
  setTimeout(()=>{ syncEnvoyer(true); }, 8 * 1000);
  // envoi quand l'application passe en arrière-plan (mobile)
  document.addEventListener("visibilitychange", ()=>{
    if(document.visibilityState === "hidden") syncEnvoyer(true);
  });
}
