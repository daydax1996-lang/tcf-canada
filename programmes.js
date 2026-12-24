/* =========================================================
   PROGRAMMES D'IMMIGRATION — seuils linguistiques par compétence
   Sources (décembre 2026) :
     - IRCC : Entrée express (FSW, CEC, FSTP), grilles NCLC ↔ TCF Canada
     - Ontario : OINP 2026 — Ontario Workforce Priority (OWP)
     - Québec : PSTQ (4 volets) et PEQ (diplômés / travailleurs temporaires)
   ⚠️ Règles susceptibles d'évoluer : toujours vérifier sur canada.ca / ontario.ca / quebec.ca.
   ========================================================= */

/* Seuils NCLC (fédéral) en scores TCF Canada : CO/CE sur 699 · EE/EO sur 20
   (table officielle IRCC : NCLC 4 = CO 331 · CE 342 · EE 4 · EO 4 ; NCLC 5 = 369/375/6/6 ;
    NCLC 6 = 397/406/7/7 ; NCLC 7 = 458/453/10/10 ; NCLC 8 = 501/499/12/12 ;
    NCLC 9 = 523/524/14/14 ; NCLC 10 = 548/549/16/16) */
const NCLC_SEUILS = {
  "4": { CO:331, CE:342, EE:4, EO:4 },
  "5": { CO:369, CE:375, EE:6, EO:6 },
  "6": { CO:397, CE:406, EE:7, EO:7 },
  "7": { CO:458, CE:453, EE:10, EO:10 },
  "8": { CO:501, CE:499, EE:12, EO:12 },
  "9": { CO:523, CE:524, EE:14, EO:14 },
  "10":{ CO:548, CE:549, EE:16, EO:16 }
};

/* Seuils « Échelle québécoise » (Québec) ↔ TCF Canada (table MIFI, déc. 2026)
   CO/CE sur 699 · EE/EO sur 20.  ceil = palier québécois. */
const QUEBEC_SEUILS = {
  "4":  { CO:260, CE:260, EE:4,  EO:4  },
  "5":  { CO:300, CE:300, EE:6,  EO:6  },
  "7":  { CO:400, CE:400, EE:10, EO:10 },
  "9":  { CO:500, CE:500, EE:14, EO:14 },
  "11": { CO:600, CE:600, EE:18, EO:18 }
};

/* =========================================================
   Les programmes
   cible : niveau de référence (pour l'affichage du tableau / écart)
   seuils : MINIMUM par compétence (scores TCF Canada).
            CO/CE = score sur 699 ; EE/EO = note sur 20 ; null = pas d'exigence.
   echelle : "nclc" (fédéral) ou "quebec" (Échelle québécoise)
   ========================================================= */
const PROGRAMMES = {
  FSW: {
    nom: "Entrée express — Travailleurs qualifiés fédéraux (FSW)",
    court: "FSW",
    echelle: "nclc",
    cible: 7,
    seuils: { CO:458, CE:453, EE:10, EO:10 },
    resume: "NCLC 7 dans les 4 compétences (CO, CE, EE, EO) pour être admissible. Le NCLC pèse fort dans le score global.",
    detail: "Volet fédéral d'Entrée express, sans expérience canadienne obligatoire. Minimum : NCLC 7 dans chacune des 4 compétences. Le niveau le plus bas tire le score CRS vers le bas.",
    lien: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/eligibilite/compare.html",
    lienNom: "canada.ca — Entrée express"
  },
  CEC: {
    nom: "Entrée express — Expérience canadienne (CEC)",
    court: "CEC",
    echelle: "nclc",
    cible: 7,
    seuils: { CO:458, CE:453, EE:10, EO:10 },
    seuilsBis: { // TEER 2 ou 3 → NCLC 5
      nom: "TEER 2 ou 3 (NCLC 5)",
      seuils: { CO:369, CE:375, EE:6, EO:6 }
    },
    resume: "TEER 0 ou 1 : NCLC 7 dans les 4 compétences. TEER 2 ou 3 : NCLC 5 dans les 4.",
    detail: "Il faut 1 an (1 560 h) de travail qualifié au Canada dans les 3 dernières années, en TEER 0–3. Le niveau dépend du TEER de l'emploi canadien : TEER 0/1 → NCLC 7 ; TEER 2/3 → NCLC 5, dans les 4 compétences.",
    lien: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/qui-peut-presenter-demande/canadian-experience-class.html",
    lienNom: "canada.ca — CEC"
  },
  FSTP: {
    nom: "Entrée express — Métiers spécialisés (FSTP)",
    court: "FSTP",
    echelle: "nclc",
    cible: 5,
    seuils: { CO:369, CE:375, EE:6, EO:6 }, // NCLC 5 partout (EO/CO 5 · CE/EE 4 en fédéral : voir note)
    note: "FSTP : CO et EO NCLC 5 ; CE et EE NCLC 5 (seuils comparables). Vérifiez sur canada.ca.",
    resume: "NCLC 5 dans les compétences orales (CO, EO), NCLC 4 minimum à l'écrit ; 2 ans d'expérience de métier.",
    detail: "Pour les métiers spécialisés (construction, industrie, transport, agriculture…). Minimum : CO et EO NCLC 5, CE et EE NCLC 4 (notre tableau affiche les seuils NCLC 5 partout, à vérifier).",
    lien: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada/entree-express/eligibilite/compare.html",
    lienNom: "canada.ca — Entrée express"
  },
  OINP: {
    nom: "Ontario — Ontario Workforce Priority (OWP)",
    court: "OWP",
    echelle: "nclc",
    cible: 6,
    seuils: { CO:397, CE:406, EE:7, EO:7 }, // NCLC 6 partout (équivaut à CLB 6)
    seuilsBis: {
      nom: "Métiers spécialisés listés (NCLC 5) ou TEER 4–5 (NCLC 4)",
      seuils: { CO:369, CE:375, EE:6, EO:6 }
    },
    resume: "TEER 0–3 : NCLC 6 dans les 4 compétences (NCLC 5 pour certains métiers). TEER 4–5 : NCLC 4.",
    detail: "Programme des candidats de l'Ontario, volet « Workforce Priority » (2026). Il faut une offre d'emploi admissible. Langue : NCLC 6 dans les 4 compétences pour TEER 0–3 ; NCLC 5 pour les métiers spécialisés listés ; NCLC 4 pour TEER 4–5.",
    lien: "https://www.ontario.ca/fr/page/programme-des-candidats-des-provinces-de-lontario",
    lienNom: "ontario.ca — OINP"
  },
  PSTQ1: {
    nom: "Québec — PSTQ, volet 1 (haute qualification, FEER 0–2)",
    court: "PSTQ 1",
    echelle: "quebec",
    cible: 7,
    seuils: { CO:400, CE:300, EE:6, EO:10 }, // oral 7 (CO 400, EO 10), écrit 5 (CE 300, EE 6)
    resume: "Oral niveau 7 (CO ≥ 400, EO ≥ 10/20) ET écrit niveau 5 (CE ≥ 300, EE ≥ 6/20) — Échelle québécoise.",
    detail: "PSTQ volet 1 : professions FEER 0, 1 ou 2 non réglementées. Français : niveau 7 à l'oral et niveau 5 à l'écrit. Le conjoint accompagnant : oral niveau 4 (CO ≥ 260, EO ≥ 4/20).",
    lien: "https://www.quebec.ca/immigration/permanente/travailleurs-qualifies/programme-selection-travailleurs-qualifies/exigences",
    lienNom: "quebec.ca — PSTQ"
  },
  PSTQ2: {
    nom: "Québec — PSTQ, volet 2 (compétences intermédiaires, FEER 3–5)",
    court: "PSTQ 2",
    echelle: "quebec",
    cible: 5,
    seuils: { CO:300, CE:null, EE:null, EO:6 }, // oral 5 seulement
    resume: "Oral niveau 5 (CO ≥ 300, EO ≥ 6/20) seulement ; aucun minimum à l'écrit.",
    detail: "PSTQ volet 2 : professions FEER 3, 4 ou 5. Français : niveau 5 à l'oral (compréhension et expression). Le conjoint accompagnant : oral niveau 4.",
    lien: "https://www.quebec.ca/immigration/permanente/travailleurs-qualifies/programme-selection-travailleurs-qualifies/exigences",
    lienNom: "quebec.ca — PSTQ"
  },
  PSTQ3: {
    nom: "Québec — PSTQ, volet 3 (professions réglementées)",
    court: "PSTQ 3",
    echelle: "quebec",
    cible: 7,
    seuils: { CO:400, CE:300, EE:6, EO:10 },
    seuilsBis: {
      nom: "FEER 3–5 (oral 5 seulement)",
      seuils: { CO:300, CE:null, EE:null, EO:6 }
    },
    resume: "FEER 0–2 : oral 7 + écrit 5. FEER 3–5 : oral 5 seulement.",
    detail: "PSTQ volet 3 : professions réglementées (liste du ministère). Le niveau suit la catégorie FEER de la profession : FEER 0–2 → oral 7 + écrit 5 ; FEER 3–5 → oral 5 seulement.",
    lien: "https://www.quebec.ca/immigration/permanente/travailleurs-qualifies/programme-selection-travailleurs-qualifies/exigences",
    lienNom: "quebec.ca — PSTQ"
  },
  PEQ: {
    nom: "Québec — PEQ (expérience québécoise)",
    court: "PEQ",
    echelle: "quebec",
    cible: 7,
    seuils: { CO:400, CE:300, EE:6, EO:10 },
    seuilsBis: {
      nom: "Travailleurs temporaires : oral 7 seulement",
      seuils: { CO:400, CE:null, EE:null, EO:10 }
    },
    resume: "Diplômés : oral 7 (CO ≥ 400, EO ≥ 10/20) + écrit 5 (CE ≥ 300, EE ≥ 6/20). Travailleurs : oral 7 seulement.",
    detail: "PEQ : volet Diplômés du Québec (oral 7 + écrit 5) ou volet Travailleurs étrangers temporaires (oral 7). Conjoint accompagnant : oral 4. Le PEQ a été rouvert temporairement (2026–2028) ; vérifier les fenêtres de dépôt.",
    lien: "https://www.quebec.ca/immigration/permanente/travailleurs-qualifies/programme-experience-quebecoise/conditions-selection/connaissance-francais",
    lienNom: "quebec.ca — PEQ"
  },
  autre: {
    nom: "Autre / je ne sais pas encore",
    court: "Général",
    echelle: "nclc",
    cible: 7,
    seuils: { CO:458, CE:453, EE:10, EO:10 },
    resume: "Base de référence : NCLC 7 dans les 4 compétences (seuil Entrée express).",
    detail: "Si votre programme n'est pas listé, la cible de référence est NCLC 7 dans les 4 compétences. Vérifiez les exigences exactes de votre programme (provincial ou fédéral).",
    lien: "https://www.canada.ca/fr/immigration-refugies-citoyennete/services/immigrer-canada.html",
    lienNom: "canada.ca — Immigrer au Canada"
  }
};

function progInfo(code){
  return PROGRAMMES[code] || PROGRAMMES.autre;
}

/* Seuils effectifs pour une compétence donnée (gère les variantes TEER / volets) */
function progSeuilsPour(code, variante){
  const p = progInfo(code);
  if(variante === "bis" && p.seuilsBis) return p.seuilsBis.seuils;
  return p.seuils;
}

/* Niveau atteint (palier 0–10) pour une compétence à partir d'un score/mono
   comp : CO · CE (score /699) · EE · EO (note /20)
   echelle : "nclc" ou "quebec" */
function niveauDepuisValeur(comp, valeur, echelle){
  if(!valeur) return 0;
  const table = (echelle === "quebec") ? QUEBEC_SEUILS : NCLC_SEUILS;
  const paliers = Object.keys(table).map(Number).sort((a,b)=>a-b);
  let n = 0;
  for(const k of paliers){ if(valeur >= table[String(k)][comp]) n = k; }
  return n;
}

/* Texte lisible d'un palier selon l'échelle */
function palierTexte(n, echelle){
  if(!n) return "non évalué";
  if(echelle === "quebec") return "niveau " + n;
  return n >= 9 ? "NCLC 9+ (fort)" : "NCLC " + n;
}

/* Écart entre le niveau actuel et le seuil du programme, pour une compétence.
   Retourne { ok, seuilTexte, manqueTexte, aucun?, nonEvalue? } */
function ecartPourComp(code, comp, valeur, variante){
  const p = progInfo(code);
  const seuil = progSeuilsPour(code, variante)[comp];
  if(seuil == null) return { ok:true, seuilTexte:"—", manqueTexte:"—", aucun:true };
  const seuilTxt = (comp === "EE" || comp === "EO") ? seuil + "/20" : String(seuil);
  if(!valeur) return { ok:false, seuilTexte:seuilTxt, manqueTexte:"—", nonEvalue:true };
  if(valeur >= seuil) return { ok:true, seuilTexte:seuilTxt, manqueTexte:"—" };
  return { ok:false, seuilTexte:seuilTxt, manqueTexte:"à atteindre : " + seuilTxt };
}

/* Seuil NCLC 7 (référence Entrée express) pour le convertisseur : SEUILS[comp][7]
   (SEUILS est déjà défini dans index.html — garde la compatibilité) */

/* Variante "bis" (TEER / volet) : libellé pour l'UI */
function progVarianteNom(code){ const p = progInfo(code); return p.seuilsBis ? p.seuilsBis.nom : null; }

/* Dernier score /699 enregistré pour CE ou CO (à partir du pourcentage du dernier résultat) */
function dernierScore699(comp){
  const res = (etat.resultats && etat.resultats[comp]) || [];
  if(!res.length) return 0;
  const r = res[res.length-1];
  if(typeof r.score699 === "number" && r.score699 > 0) return r.score699;
  return r.pct ? Math.round((r.pct/100)*699) : 0;
}
/* Dernière note /20 enregistrée pour EE ou EO */
function derniereNote20(comp){
  const res = (etat.resultats && etat.resultats[comp]) || [];
  const notes = res.map(r=>r.note).filter(x=>typeof x==="number" && x>0);
  return notes.length ? notes[notes.length-1] : 0;
}

/* Description d'un programme pour l'affichage (tableau des seuils par compétence) */
function progLigneSeuils(code, variante){
  const p = progInfo(code);
  const s = progSeuilsPour(code, variante);
  const f = (comp) => s[comp] == null ? "—" : ((comp === "EE" || comp === "EO") ? s[comp] + "/20" : String(s[comp]));
  return { CO:f("CO"), CE:f("CE"), EE:f("EE"), EO:f("EO") };
}

/* Nom court du programme pour les textes */
function progCourt(code){ return progInfo(code).court; }
