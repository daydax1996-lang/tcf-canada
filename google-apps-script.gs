/* =========================================================
   TCF Canada — synchronisation Google Sheet (Google Apps Script)

   MODE D'EMPLOI (5 minutes)
   1. Crée une feuille Google Sheet : https://sheets.new  (renomme-la « TCF Canada »)
   2. Menu Extensions → Apps Script. Efface tout et colle CE fichier.
   3. Clique sur « Déployer » → « Nouveau déploiement ».
      - Type : Application web
      - Exécuter en tant que : MOI
      - Qui a accès : TOUT LE MONDE (l'URL du script est le mot de passe)
   4. Copie l'URL « Application web » (…/exec) et colle-la dans config.js :
        const SHEET_URL = "https://script.google.com/macros/s/…/exec";
   5. Recharge l'application. Elle enverra les données toutes les 2 minutes et
      quand elle sera mise en arrière-plan (bouton « Synchroniser » aussi).

   Ce que fait ce script :
   - POST { etat, gen }    : enregistre l'état complet dans l'onglet « Etat »
                              + ajoute une ligne dans l'onglet « Historique »
   - POST { action:"lire" } : renvoie le dernier état enregistré (pour reprendre
                              sur un autre appareil)
   ========================================================= */

const ONGLET_ETAT = "Etat";
const ONGLET_HISTORIQUE = "Historique";

function doPost(e) {
  try {
    const corps = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (corps.action === "lire") {
      const etat = lireEtat_(ss);
      return reponse_({ ok: true, etat: etat });
    }

    // Écriture de l'état courant
    const feuilleEtat = ss.getSheetByName(ONGLET_ETAT) || ss.insertSheet(ONGLET_ETAT);
    const json = JSON.stringify(corps.etat || {});
    feuilleEtat.getRange("A1").setValue("Dernière mise à jour");
    feuilleEtat.getRange("B1").setValue(new Date());
    feuilleEtat.getRange("A2").setValue("Etat (JSON)");
    feuilleEtat.getRange("B2").setValue(json);

    // Ligne d'historique (résumé lisible)
    const feuilleHist = ss.getSheetByName(ONGLET_HISTORIQUE) || ss.insertSheet(ONGLET_HISTORIQUE);
    if (feuilleHist.getLastRow() === 0) {
      feuilleHist.appendRow(["Date", "Prénom", "Date examen", "Objectif", "Niveau CE", "Niveau CO", "Niveau EE", "Niveau EO",
        "KPI prêt", "Erreurs carnet", "Rédactions", "Oraux", "Coût API ($)", "Appels API"]);
    }
    const et = corps.etat || {};
    const kpi = (typeof kpiSimplifie_ === "function") ? kpiSimplifie_(et) : "";
    feuilleHist.appendRow([
      new Date(),
      et.prenom || "",
      et.dateExamen || "",
      et.objectif || "",
      niveauLisible_(et, "CE"),
      niveauLisible_(et, "CO"),
      niveauLisible_(et, "EE"),
      niveauLisible_(et, "EO"),
      kpi,
      et.erreurs ? Object.keys(et.erreurs).length : 0,
      et.resultats && et.resultats.EE ? et.resultats.EE.length : 0,
      et.resultats && et.resultats.EO ? et.resultats.EO.length : 0,
      et.couts ? Number(et.couts.total || 0).toFixed(4) : "",
      et.couts ? (et.couts.appels || 0) : 0
    ]);

    return reponse_({ ok: true, date: new Date() });
  } catch (err) {
    return reponse_({ ok: false, erreur: String(err) });
  }
}

function doGet() {
  return reponse_({ ok: true, message: "TCF Canada — script de synchronisation actif." });
}

function lireEtat_(ss) {
  const f = ss.getSheetByName(ONGLET_ETAT);
  if (!f) return null;
  const txt = f.getRange("B2").getValue();
  try { return txt ? JSON.parse(txt) : null; } catch (e) { return null; }
}

function niveauLisible_(et, comp) {
  const n = et.dernierNiveau ? et.dernierNiveau[comp] : 0;
  if (!n) return "—";
  if (comp === "EE" || comp === "EO") {
    const res = (et.resultats && et.resultats[comp]) || [];
    const notes = res.map(r => r.note).filter(x => typeof x === "number" && x > 0);
    return notes.length ? notes[notes.length - 1] + "/20" : "—";
  }
  return n >= 9 ? "NCLC 9+" : n >= 7 ? "NCLC 7" : n >= 5 ? "NCLC 5" : "sous NCLC 5";
}

/* Estimation rapide du « prêt à passer » pour la feuille (même logique que l'app) */
function kpiSimplifie_(et) {
  const scores = [];
  ["CE", "CO"].forEach(c => {
    const res = (et.resultats && et.resultats[c]) || [];
    if (res.length) scores.push(res[res.length - 1].pct || 0);
  });
  const notesEE = ((et.resultats && et.resultats.EE) || []).map(r => r.note).filter(x => x > 0);
  if (notesEE.length) scores.push(Math.round(100 * notesEE[notesEE.length - 1] / 20));
  const notesEO = ((et.resultats && et.resultats.EO) || []).map(r => r.note).filter(x => x > 0);
  if (notesEO.length) scores.push(Math.round(100 * notesEO[notesEO.length - 1] / 20));
  if (!scores.length) return 0;
  const moyenne = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const plusFaible = Math.min.apply(null, scores);
  const vides = 4 - scores.length;
  let indice = Math.round(moyenne * 0.6 + plusFaible * 0.4);
  indice = Math.max(0, Math.round(indice * (1 - vides * 0.12)));
  return indice;
}

function reponse_(objet) {
  return ContentService
    .createTextOutput(JSON.stringify(objet))
    .setMimeType(ContentService.MimeType.JSON);
}
