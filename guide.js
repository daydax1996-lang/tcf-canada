/* =========================================================
   GUIDE — Comment ça marche ?
   Première visite : parcours conseillé + explication de chaque page
   ========================================================= */

function renderGuide(){
  const etape = etapeGuide();
  const html = `
    <div class="carte">
      <h2>🧭 Comment ça marche ?</h2>
      <p class="intro">Bienvenue ! Cette application t'accompagne du diagnostic jusqu'à l'examen. Voici où tu en es et ce que tu dois faire maintenant.</p>
      <div class="bandeaux">${etape.bandeau}</div>
      <button class="btn or" onclick="${etape.action}"><span class="ic">▶️</span><div>${etape.bouton}</div></button>
    </div>

    <div class="carte">
      <h2>🗺️ Le parcours conseillé (5 étapes)</h2>
      <div class="etape ${etat.diagnostic ? "fait" : "encours"}"><span class="num">1</span><div><b>Diagnostic initial</b><br><span class="petit-texte">Onglet « Examen blanc » → 🩺 Diagnostic. 8 questions (4 CE + 4 CO) pour estimer ton niveau de départ. Les résultats fixent ta « priorité du jour ».</span></div></div>
      <div class="etape ${hasSessions() ? "fait" : ""}"><span class="num">2</span><div><b>Entraînement par compétence</b><br><span class="petit-texte">Onglet « Entraînement » → choisis CE ou CO. Mode 🧘 libre (explication immédiate) ou ⏱️ chrono (conditions réelles). Le mode adaptatif monte la difficulté quand tu réussis.</span></div></div>
      <div class="etape ${(etat.erreurs && Object.keys(etat.erreurs).length) ? "fait" : ""}"><span class="num">3</span><div><b>Carnet d'erreurs</b><br><span class="petit-texte">Chaque question ratée est gardée. Rejoue-les depuis l'Accueil ou « Mon carnet » : une question réussie sort du carnet.</span></div></div>
      <div class="etape ${hasEECorrection() ? "fait" : ""}"><span class="num">4</span><div><b>Expression écrite &amp; orale</b><br><span class="petit-texte">« ✍️ Expression écrite » : écris une rédaction (tâche 1, 2 ou 3), l'IA la note /20 avec les fautes corrigées. « 🗣️ Expression orale » : parle au micro (ou tape ta réponse), l'IA t'évalue /20.</span></div></div>
      <div class="etape ${hasExamenBlanc() ? "fait" : ""}"><span class="num">5</span><div><b>Examen blanc chronométré</b><br><span class="petit-texte">Onglet « Examen blanc » → CE (60 min) ou CO (35 min, audio une seule fois). Tu obtiens un score /699 et un NCLC estimé. Un par semaine, puis regarde ton KPI.</span></div></div>
    </div>

    <div class="carte">
      <h2>🗂️ À quoi sert chaque page ?</h2>
      <h3>🏠 Accueil</h3>
      <p class="intro">Ton tableau de bord : prénom, date d'examen (→ « il reste X jours »), prénom et date se modifient ici. Tu y vois l'indice « Prêt à passer ? », ta <b>priorité du jour</b> (la compétence la plus utile à travailler maintenant), le carnet d'erreurs et les raccourcis.</p>
      <h3>🎧 Entraînement</h3>
      <p class="intro">Le cœur de l'app. Quatre compétences : <b>CE</b> (lire), <b>CO</b> (écouter), <b>EE</b> (rédiger), <b>EO</b> (parler). Chaque question a une explication après la réponse. Le bouton « ✨ Générer des questions par IA » crée de nouvelles questions à la demande (thème, niveau) et les ajoute à ta banque.</p>
      <h3>⏱️ Examen blanc</h3>
      <p class="intro">Conditions réelles : décompte affiché, audio une seule fois en CO, temps écoulé = réponses manquantes comptées fausses. Contient aussi le <b>diagnostic</b> et le <b>programme visé</b> (FSW / CEC / FSTP / OINP / PSTQ / PEQ).</p>
      <h3>📊 Mon niveau</h3>
      <p class="intro">Tableau de tes niveaux par compétence vs les seuils de ton programme, écart par compétence, convertisseur de score /699, et accès au <b>KPI de préparation</b>, à l'historique des examens et à « Mes réponses ». Le programme choisi dans « Mon objectif » (FSW, CEC, FSTP, OINP, PSTQ volets 1–3, PEQ, autre) détermine les seuils NCLC ou Échelle québécoise par compétence.</p>
      <h3>🎯 KPI de préparation</h3>
      <p class="intro">L'indice « Prêt à passer ? » (0 à 100 %) et le détail par compétence (🟢 Prêt / 🟡 En cours / 🔴 À travailler). Calcul : 60 % moyenne des compétences évaluées + 40 % de la compétence la plus faible, moins 12 % par compétence non évaluée. C'est une estimation d'entraînement, pas une garantie.</p>
      <h3>📈 Mes examens et 🗂️ Mes réponses</h3>
      <p class="intro">Pour les révisions : toutes tes sessions passées avec l'évolution de tes scores, et chaque réponse donnée (ce que tu as répondu, la bonne réponse, l'explication).</p>
      <h3>📚 Ressources</h3>
      <p class="intro">Liens officiels (France Éducation international, IRCC/canada.ca, TV5MONDE, OINP…) et la méthode conseillée.</p>
      <h3>⚙️ Réglages</h3>
      <p class="intro">Prénom, date d'examen, effacer l'historique. Les données restent dans TON navigateur (localStorage) : rien n'est envoyé sur un serveur, sauf vers l'IA quand tu demandes une correction ou une génération.</p>
    </div>

    <div class="carte">
      <h2>🎓 L'examen en bref</h2>
      <p class="intro">4 épreuves obligatoires, 2 h 47 au total :</p>
      <table>
        <tr><td>📖 Compréhension écrite</td><td>39 QCM · 60 min · /699</td></tr>
        <tr><td>🎧 Compréhension orale</td><td>39 QCM · 35 min · /699</td></tr>
        <tr><td>✍️ Expression écrite</td><td>3 tâches · 60 min · /20</td></tr>
        <tr><td>🗣️ Expression orale</td><td>3 tâches · 12 min · /20</td></tr>
      </table>
      <p class="intro" style="margin-top:10px"><b>Objectif Entrée express (FSW) :</b> NCLC 7 dans les 4 compétences → CO ≥ 458, CE ≥ 453, EE ≥ 10/20, EO ≥ 10/20.</p>
      <p class="petit-texte" style="margin-top:8px">Autres programmes : CEC (NCLC 7 en TEER 0–1, NCLC 5 en TEER 2–3), FSTP (oral NCLC 5), OINP (NCLC 6 en TEER 0–3), PSTQ (oral 7/écrit 5 ou oral 5 selon le volet), PEQ (oral 7 + écrit 5 ou oral 7). Les seuils par compétence s'affichent dans « Mon objectif » et « Mon niveau » selon le programme choisi.</p>
    </div>

    <div class="carte">
      <h2>💡 Meilleur usage en 3 à 8 semaines</h2>
      <p class="intro">1. <b>Semaine 1</b> : diagnostic + premier examen blanc CE et CO → tu sais où tu en es.</p>
      <p class="intro">2. <b>Semaines 2 à 6</b> : entraînement régulier sur la compétence la plus faible, carnet d'erreurs, 1 rédaction corrigée par semaine, 1 oral par semaine.</p>
      <p class="intro">3. <b>Chaque semaine</b> : 1 examen blanc complet chronométré, puis regarde ton KPI.</p>
      <p class="intro">4. <b>Dernière semaine</b> : rejoue le carnet d'erreurs, regarde « Mes réponses », refais les sujets ratés. Arrête quand tes scores sont stables au-dessus de l'objectif 2 semaines de suite.</p>
      <button class="btn clair petit" onclick="retour()">← Retour</button>
    </div>
  `;
  afficher(html, {retour:true});
}

/* ---- Étapes du parcours ---- */
function etapeGuide(){
  if(!etat.diagnostic)
    return { bandeau:"🩺 Première fois ici ? Commence par le diagnostic : 8 questions, sans chrono, pour connaître ton niveau départ et ta priorité.",
      bouton:"Passer le diagnostic (≈ 15 min)", action:"allerExamenBlanc(); demarrerDiagnostic();" };
  if(!hasSessions())
    return { bandeau:"✅ Diagnostic fait. Maintenant, un entraînement court sur ta priorité pour prendre tes marques.",
      bouton:"Aller à l'entraînement", action:"allerEntrainement();" };
  if(!hasEECorrection())
    return { bandeau:"✅ Tu as tes premiers résultats. Essaie maintenant une rédaction corrigée par l'IA (tâche 1 : 60 à 120 mots).",
      bouton:"Corriger une rédaction", action:"ouvrirCorrection();" };
  if(!hasExamenBlanc())
    return { bandeau:"🎯 Bon timing : passe maintenant un examen blanc chronométré pour mesurer ton niveau réel.",
      bouton:"Aller à l'examen blanc", action:"allerExamenBlanc();" };
  return { bandeau:"👏 Tu as fait le tour. Regarde ton KPI, rejoue tes erreurs, et vise la régularité : 1 examen blanc par semaine.",
    bouton:"Voir mon KPI de préparation", action:"go('kpi');" };
}
function hasSessions(){
  return (etat.resultats.CE && etat.resultats.CE.length) || (etat.resultats.CO && etat.resultats.CO.length);
}
function hasEECorrection(){ return (etat.resultats.EE || []).some(r=>r.note); }
function hasExamenBlanc(){
  return (etat.resultats.CE || []).some(r=>r.mode === "examen") || (etat.resultats.CO || []).some(r=>r.mode === "examen") || etat.examenBlancFait === true;
}
