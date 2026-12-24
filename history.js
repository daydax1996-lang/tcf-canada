/* =========================================================
   HISTORIQUE, RÉVISIONS, KPI DE PRÉPARATION
   ========================================================= */

/* ---- Journal des réponses (toutes réponses données) ---- */
function logAnswer(entry){
  etat.reponses = etat.reponses || [];
  etat.reponses.push(entry);
  if(etat.reponses.length > 3000) etat.reponses = etat.reponses.slice(-3000);
}

/* Enregistrement après une réponse (appelé depuis repondre()) */
function enregistrerReponseQuestion(q, choix, estBonne, mode){
  logAnswer({
    at: Date.now(),
    comp: q.comp,
    id: q.id,
    niveau: q.niveau,
    theme: q.theme || "",
    choix: choix,
    bonne: q.bonne,
    ok: estBonne ? 1 : 0,
    mode: mode || "libre"
  });
}

/* ---- Historique des sessions (déjà dans etat.resultats) ---- */
function historiqueSessions(comp){
  if(comp) return (etat.resultats[comp] || []);
  return ["CE","CO"].map(c => (etat.resultats[c] || []).map(r => Object.assign({comp:c}, r))).flat().sort((a,b)=> (a.date < b.date ? 1 : -1));
}

/* ---- Révisions : « Mes réponses » ---- */
function renderExamens(){
  const sessions = historiqueSessions().sort((a,b)=> (b.at||b.date) < (a.at||a.date) ? -1 : 1);
  const bloc = (comp) => {
    const l = historiqueSessions(comp).slice().reverse();
    if(!l.length) return `<div class="carte"><h2>${comp === "CE" ? "📖 Compréhension écrite" : "🎧 Compréhension orale"}</h2><p class="intro">Aucun historique. Faites un entraînement.</p></div>`;
    return `<div class="carte">
      <h2>${comp === "CE" ? "📖 Compréhension écrite" : "🎧 Compréhension orale"}</h2>
      <table>
        <tr><th>Date</th><th>Score</th><th>%</th><th>Niveau</th></tr>
        ${l.slice(0,10).map(r=>`<tr${r.carnet ? ' style="opacity:.7"' : ''}>
          <td>${r.date}</td>
          <td>${r.bonnes}/${r.total}</td>
          <td>${r.pct}%</td>
          <td>${nclsVersTexte(r.niveau)}${r.carnet ? " · 📒" : ""}${r.diagnostic ? " · 🩺" : ""}</td>
        </tr>`).join("")}
      </table>
      ${l.length > 10 ? `<p class="petit-texte">… et ${l.length-10} autre(s) session(s)</p>` : ""}
      ${l.length >= 2 ? `<p class="petit-texte">Tendance : ${tendance(l.slice(0,5).map(r=>r.pct))}</p>` : ""}
    </div>`;
  };
  const html = `
    <div class="carte">
      <h2>📈 Mes examens</h2>
      <p class="intro">Toutes vos sessions passées, avec l'évolution de vos scores.</p>
    </div>
    ${bloc("CE")}
    ${bloc("CO")}
    <div class="carte">
      <h2>✍️ Expressions écrites corrigées</h2>
      ${(etat.resultats.EE||[]).length ? (etat.resultats.EE||[]).map(r=>`
        <div class="feedback ok" style="margin-top:10px; padding:12px 14px">
          <div class="petit-texte" style="font-weight:700">${r.date} · Tâche ${r.tache} · ${r.mots} mots · <b>${r.note ? r.note+"/20" : "—"}</b></div>
          ${r.sujet ? `<div class="petit-texte" style="margin-top:4px">📝 ${echapper(r.sujet)}</div>` : ""}
          ${r.texte ? `<details style="margin-top:6px"><summary style="cursor:pointer; font-weight:700">Voir ma rédaction</summary><div class="petit-texte" style="margin-top:6px; white-space:pre-wrap">${echapper(r.texte)}</div></details>` : ""}
        </div>`).join("") : `<p class="intro">Aucune rédaction corrigée pour l'instant.</p>`}
    </div>
    <button class="btn clair petit" onclick="retour()">← Retour</button>
  `;
  afficher(html, {retour:true});
}

function tendance(pcts){
  // pcts : plus récent d'abord
  if(pcts.length < 2) return "—";
  const n = pcts.length;
  const rec = pcts.slice(0, Math.ceil(n/2));
  const anc = pcts.slice(Math.ceil(n/2));
  const m = a => a.reduce((s,x)=>s+x,0)/a.length;
  const d = m(rec) - m(anc);
  if(d >= 5) return "📈 en progression (+" + Math.round(d) + " points)";
  if(d <= -5) return "📉 en baisse (" + Math.round(d) + " points) — à retravailler";
  return "➡️ stable";
}

/* ---- Révisions : questions répondues, avec ma réponse ---- */
function renderRevisions(){
  const reps = etat.reponses || [];
  const filtre = window.__filtreRev || "toutes";
  let list = reps.slice().reverse();
  if(filtre === "ratees") list = list.filter(r => !r.ok);
  if(filtre === "CE") list = list.filter(r => r.comp === "CE");
  if(filtre === "CO") list = list.filter(r => r.comp === "CO");
  // dédoublonnage par question (dernière réponse)
  const vus = new Set(); const uniq = [];
  for(const r of list){ const k = r.comp + ":" + r.id; if(vus.has(k)) continue; vus.add(k); uniq.push(r); }
  const total = reps.length, ok = reps.filter(r=>r.ok).length;
  const html = `
    <div class="carte">
      <h2>🗂️ Mes réponses</h2>
      <p class="intro">Retrouvez ce que vous avez répondu à chaque question. ${total ? `Déjà ${total} réponse(s) enregistrée(s), ${ok} juste(s).` : "Aucune réponse enregistrée pour l'instant."}</p>
      <div class="ligne">
        <button class="btn petit ${filtre==="toutes"?"":"clair"}" onclick="setFiltreRev('toutes')">Toutes</button>
        <button class="btn petit ${filtre==="ratees"?"":"clair"}" onclick="setFiltreRev('ratees')">Ratees (${reps.filter(r=>!r.ok).length})</button>
        <button class="btn petit ${filtre==="CE"?"":"clair"}" onclick="setFiltreRev('CE')">CE</button>
        <button class="btn petit ${filtre==="CO"?"":"clair"}" onclick="setFiltreRev('CO')">CO</button>
      </div>
      ${uniq.length ? uniq.slice(0, 80).map(r => {
        const q = QUESTIONS[r.comp].find(x=>x.id===r.id);
        if(!q) return "";
        return `<div class="feedback ${r.ok ? "ok" : "ko"}" style="margin-top:10px; padding:12px 14px">
          <div class="petit-texte" style="font-weight:700">${r.comp} · Niveau ${q.niveau} · ${echapper(q.theme||"")}</div>
          <div style="font-weight:800; margin-top:4px">${echapper(q.question)}</div>
          <div class="petit-texte" style="margin-top:6px">Votre réponse : <b>${echapper(q.options[r.choix] || "—")}</b> ${r.ok ? "✅" : "❌"}</div>
          ${!r.ok ? `<div class="petit-texte">Bonne réponse : <b>${echapper(q.options[q.bonne])}</b></div>` : ""}
          <div class="petit-texte" style="margin-top:6px">💡 ${echapper(q.explication)}</div>
        </div>`;
      }).join("") : `<p class="intro" style="margin-top:10px">Aucune réponse correspondant à ce filtre.</p>`}
    </div>
    <button class="btn clair petit" onclick="retour()">← Retour</button>
  `;
  afficher(html, {retour:true});
}
function setFiltreRev(f){ window.__filtreRev = f; renderRevisions(); }

/* =========================================================
   KPI DE PRÉPARATION
   ========================================================= */
function kpiParCompetence(){
  // Retourne pour chaque compétence : score 0-100, niveau estimé, source, nb données
  const out = {};
  const lvlToScore = {4:30, 5:55, 7:78, 9:95};

  // CE / CO : moyenne des 5 dernières sessions pondérée + réponses
  ["CE","CO"].forEach(c=>{
    const ress = etat.resultats[c] || [];
    const derniers = ress.slice(-5);
    let pct = 0, n = 0;
    if(derniers.length) pct = Math.round(derniers.reduce((s,r)=>s+r.pct,0) / derniers.length);
    // réponses individuelles (plus fines)
    const reps = (etat.reponses||[]).filter(r=>r.comp===c);
    const repPct = reps.length ? Math.round(100 * reps.reduce((s,r)=>s+r.ok,0) / reps.length) : null;
    const score = repPct === null ? pct : Math.round((pct*2 + repPct) / 3);
    out[c] = { score, niveau: etat.dernierNiveau[c] || 0, nb: reps.length + ress.length*3, pct, repPct };
  });

  // EE : moyenne des notes /20
  const ee = etat.resultats.EE || [];
  const notes = ee.map(r=>r.note).filter(x=>typeof x === "number" && x > 0);
  out.EE = { score: notes.length ? Math.round(100 * notes.reduce((s,x)=>s+x,0)/notes.length/20) : 0, niveau: notes.length ? (notes[notes.length-1] >= 14 ? 9 : notes[notes.length-1] >= 10 ? 7 : 5) : 0, nb: notes.length };

  // EO : moyenne des notes /20
  const eo = etat.resultats.EO || [];
  const notesO = eo.map(r=>r.note).filter(x=>typeof x === "number" && x > 0);
  out.EO = { score: notesO.length ? Math.round(100 * notesO.reduce((s,x)=>s+x,0)/notesO.length/20) : 0, niveau: notesO.length ? (notesO[notesO.length-1] >= 14 ? 9 : notesO[notesO.length-1] >= 10 ? 7 : 5) : 0, nb: notesO.length };

  // Indice global de préparation, relatif au programme choisi :
  // seules les compétences qui ONT un seuil dans ce programme comptent.
  const prog = (typeof progInfo === "function") ? progInfo(etat.programme) : null;
  const seuilsP = (typeof progSeuilsPour === "function") ? progSeuilsPour(etat.programme, etat.variante || "standard") : null;
  const compsRequises = seuilsP ? Object.keys(seuilsP).filter(c=>seuilsP[c] != null) : ["CE","CO","EE","EO"];
  // score par compétence relatif à son seuil (100 = seuil atteint)
  const scoreRel = (c, x) => {
    if(!seuilsP || seuilsP[c] == null) return null;
    if(x.nb === 0) return null;
    // valeur brute vs seuil
    let val = 0;
    if(c === "EE" || c === "EO") val = (etat.resultats[c]||[]).map(r=>r.note).filter(n=>typeof n==="number" && n>0).pop() || 0;
    else val = (typeof dernierScore699 === "function") ? dernierScore699(c) : Math.round((x.pct||0)*6.99);
    if(!val) return null;
    return Math.min(100, Math.round(100 * val / seuilsP[c]));
  };
  const evaluees = compsRequises.map(c=>({ c, x: out[c], rel: scoreRel(c, out[c]) })).filter(o=>o.rel !== null);
  const vides = compsRequises.length - evaluees.length;
  const moyenne = evaluees.length ? Math.round(evaluees.reduce((s,o)=>s+o.rel,0)/evaluees.length) : 0;
  const plusFaible = evaluees.length ? Math.min(...evaluees.map(o=>o.rel)) : 0;
  let indice = Math.round((moyenne * 0.6 + plusFaible * 0.4));
  indice = Math.max(0, Math.round(indice * (1 - vides * 0.12)));
  out.global = { moyenne, plusFaible, vides, compsRequises };
  out.pret = Math.min(100, indice);
  return out;
}

function renderKpi(){
  const k = kpiParCompetence();
  const col = k.pret>=70 ? "#22c55e" : k.pret>=45 ? "#f59e0b" : "#ef4444";
  const statut = x => x.nb===0 ? '<span class="st n">Non évalué</span>' : x.score>=80 ? '<span class="st ok">Prêt</span>' : x.score>=60 ? '<span class="st mid">En cours</span>' : '<span class="st ko">À travailler</span>';
  const lignes = [
    ["◧","Compréhension écrite", k.CE],
    ["◉","Compréhension orale", k.CO],
    ["✎","Expression écrite", k.EE],
    ["◍","Expression orale", k.EO]
  ].map(([ic,nom,x])=>`<tr>
      <td class="c1"><span class="cmp-ic">${ic}</span> ${nom}</td>
      <td class="c2"><b>${x.nb===0 ? "—" : x.score+"%"}</b></td>
      <td class="c3">${statut(x)}</td>
    </tr>`).join("");
  const msg = k.pret >= 80 ? "Vous êtes bien avancé : maintenez avec des examens blancs." :
              k.pret >= 55 ? "Bon chemin. Concentrez-vous sur vos 1-2 compétences les plus faibles." :
              k.pret >= 30 ? "En cours. Travaillez vos compétences les plus faibles, puis passez un examen blanc." :
              "Début de préparation : le diagnostic et les premiers entraînements feront monter cet indice.";
  const html = `
    <div class="carte">
      <div style="display:flex;align-items:center;gap:22px;flex-wrap:wrap">
        <div class="hc-big" style="background:conic-gradient(${col} 0 ${k.pret}%, #eef0f4 ${k.pret}% 100%);flex:none"><i style="background:#fff"><b style="color:var(--ink)">${k.pret}%</b><small style="color:var(--ink2)">prêt</small></i></div>
        <div style="flex:1;min-width:220px">
          <h2 style="margin:0 0 4px">Prêt à passer l'examen ?</h2>
          <p class="intro" style="margin:0 0 8px">${msg}</p>
          <p class="petit-texte" style="margin:0">Indice de préparation, basé sur vos résultats d'entraînement. Estimation, pas une garantie.</p>
        </div>
      </div>
    </div>
    <div class="carte">
      <h3>Détail par compétence</h3>
      <table class="tab-niv">
        <tr><th>Compétence</th><th>Préparation</th><th>Statut</th></tr>
        ${lignes}
      </table>
      <p class="petit-texte" style="margin-top:10px">Calcul relatif au programme <b>${(typeof progInfo==="function") ? echapper(progInfo(etat.programme).court) : "NCLC 7"}</b> : 60 % de la moyenne + 40 % de la compétence la plus faible, rapporté aux seuils du programme. −12 % par compétence requise non évaluée.</p>
    </div>
    <div class="carte">
      <h3>Historique global</h3>
      ${renderSparklines()}
    </div>
    <div class="carte">
      <div class="rows">
        <button class="rowd" onclick="go('examens')"><span class="ic">↗</span><span class="tx"><b>Mes examens passés</b><span>Toutes les sessions et leur évolution</span></span><span class="go">Voir →</span></button>
        <button class="rowd" onclick="go('revisions')"><span class="ic">▤</span><span class="tx"><b>Revoir mes réponses</b><span>Ce que vous avez répondu à chaque question</span></span><span class="go">Voir →</span></button>
      </div>
    </div>
  `;
  afficher(html, {retour:false});
}

function renderSparklines(){
  const blocs = ["CE","CO"].map(c=>{
    const l = (etat.resultats[c]||[]).slice(-12);
    if(!l.length) return `<p class="petit-texte">${c} : pas encore de session.</p>`;
    return `<div style="margin:8px 0"><b>${c}</b> : ${l.map(r=>`<span style="display:inline-block;width:14px;height:${Math.max(6,Math.round(r.pct/100*40))}px;background:${r.pct>=70?"var(--vert)":r.pct>=50?"var(--or)":"var(--rouge)"};margin-right:2px;border-radius:3px;vertical-align:bottom"></span>`).join("")} <span class="petit-texte">(${l[l.length-1].pct}% dernier)</span></div>`;
  }).join("");
  const ee = (etat.resultats.EE||[]).map(r=>r.note).filter(Boolean);
  const eeTxt = ee.length ? `<div style="margin:8px 0"><b>EE</b> : notes ${ee.map(n=>n+"/20").join(" · ")}</div>` : `<p class="petit-texte">EE : pas encore de note.</p>`;
  return blocs + eeTxt;
}
