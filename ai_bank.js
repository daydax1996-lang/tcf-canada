/* =========================================================
   GÉNÉRATION DE QUESTIONS PAR IA (DeepSeek)
   Les questions générées sont ajoutées à la banque locale
   (stockée dans localStorage) et réutilisées ensuite.
   ========================================================= */

const CLE_GEN = "tcfperso_gen_v1";

/* Chargement différé : appelé par index.html après la fusion de la banque (pusherGen) */
function pusherGen(){
  try{
    if(window.__genCharge) return;
    window.__genCharge = true;
    const d = JSON.parse(localStorage.getItem(CLE_GEN) || "null");
    if(d){
      QUESTIONS.CE = QUESTIONS.CE.concat((d.CE || []).map(q => Object.assign({ gen:true }, q)));
      QUESTIONS.CO = QUESTIONS.CO.concat((d.CO || []).map(q => Object.assign({ gen:true }, q)));
    }
  }catch(e){}
}

function stockGen(){
  try{ return JSON.parse(localStorage.getItem(CLE_GEN) || '{"CE":[],"CO":[]}'); }
  catch(e){ return {CE:[], CO:[]}; }
}
function sauverGen(d){ localStorage.setItem(CLE_GEN, JSON.stringify(d)); }

function nbQuestionsGen(){
  const d = stockGen();
  return {CE:(d.CE||[]).length, CO:(d.CO||[]).length};
}

const nomsNiveau = {1:"très facile (A1-A2)",2:"facile (A2-B1)",3:"moyen (B1)",4:"intermédiaire (B1-B2)",5:"difficile (B2-C1)",6:"très difficile (C1-C2)"};

/* --- Critères de conformité au TCF Canada (d'après le manuel du candidat et la doc FEI) --- */
const CRITERES_TCF = {
  source: "France Éducation international — Manuel du candidat TCF (version 2024/2026) et descriptif des épreuves TCF Canada",
  format: {
    CO: "39 questions QCM (4 choix, 1 seule bonne réponse), 35 minutes, difficulté progressive, chaque audio N'est diffusé qu'UNE fois, question posée APRÈS l'écoute.",
    CE: "39 questions QCM (4 choix, 1 seule bonne réponse), 60 minutes, difficulté progressive (documents courants puis textes longs et spécialisés).",
    niveaux: "Difficulté progressive de A1 à C2 : commence par des documents simples de la vie quotidienne puis des textes/articles abstraits ou spécialisés."
  },
  documents: {
    CE: ["messages et lettres amicales ou administratives","petites annonces, prospectus, menus, horaires","lettres personnelles","textes de la vie courante ou professionnelle","articles d'opinion, comptes rendus","textes factuels ou littéraires longs et complexes, articles spécialisés"],
    CO: ["dialogues, interviews, entretiens, discussions téléphoniques","annonces et messages simples et clairs","émissions radio/TV sur l'actualité","exposés sur des sujets concrets ou abstraits","tout discours au débit courant"]
  },
  redaction: "Chaque distracteur doit correspondre à une erreur plausible d'un candidat (confusion de dates, de lieux, de personnes, contresens partiel). La bonne réponse ne doit pas être déductible sans avoir lu/écouté le document.",
  consignes: {
    CE: "Lisez le document et choisissez la bonne réponse.",
    CO: "Écoutez l'annonce et choisissez la bonne réponse."
  }
};

/* --- Prompt système de génération (enrichi des critères TCF) --- */
function promptGeneration(comp, niveauAsked, nb, themeAsked){
  const noms = {1:"A1-A2 (très facile)",2:"A2-B1",3:"B1",4:"B1-B2",5:"B2-C1",6:"C1-C2"};
  const niveauDesc = noms[niveauAsked] || noms[3];
  const docs = CRITERES_TCF.documents[comp].map(d=>"- "+d).join("\n");
  const base = `Tu es un concepteur de sujets officiels du TCF Canada (épreuve de ${comp === "CE" ? "Compréhension écrite" : "Compréhension orale"}).
Le format officiel est : ${CRITERES_TCF.format[comp]}
Tu écris des documents authentiques de la vie quotidienne, professionnelle et publique au Canada francophone.
Types de documents attendus pour cette épreuve :
${docs}
RÈGLES DE CONFORMITÉ (impératives) :
1. Consigne officielle : "${CRITERES_TCF.consignes[comp]}"
2. Exactement 4 options (A, B, C, D), une seule bonne réponse ; "bonne" = index 0..3.
3. Chaque distracteur correspond à une erreur plausible d'un candidat (date, lieu, personne, contresens partiel). Jamais de distracteur absurde ou hors sujet.
4. La bonne réponse exige d'avoir compris le document : pas de réponse déductible du seul bon sens.
5. Le document doit être réaliste, sans nom d'entreprise réelle ; lieux canadiens possibles (Montréal, Québec, Ottawa, Toronto…).
6. Niveau de langue demandé : ${niveauDesc}. La difficulté DOIT correspondre à ce niveau (lexique, longueur, syntaxe, implicite).
7. ${comp === "CE" ? "Document texte de 200 à 1500 caractères, registre adapté (courriel, avis, article…)." : "Transcription d'un document sonore de 20 à 60 mots, naturel à l'oral, prononçable facilement (pas de tableaux ni de graphiques)."}
8. Explication en français (1 à 3 phrases) : justifie la bonne réponse ET indique pourquoi les autres sont fausses.
9. Une seule question par document ; la question porte sur une info précise (pas « Quelle est l'idée générale ? » sans documents longs).
10. ${themeAsked ? "Thème imposé : " + themeAsked + "." : "Varie les thèmes (travail, logement, santé, transport, études, vie municipale, société, environnement)."}
11. Ne produis ni images, ni titres hors document, ni commentaires.
12. Le champ "theme" est un mot ou deux (ex. Travail, Logement, Santé, Transport, Société, Habitat, Services, Études).
Forme JSON STRICTE, sans texte autour :
{"questions":[{"niveau":${niveauAsked},"theme":"...","${comp === "CE" ? "document" : "transcription"}":"...","question":"...","options":["...","...","...","..."],"bonne":0,"explication":"..."}]}`;
  return base;
}

/* --- UI : écran Critères --- */
function renderCriteres(){
  const html = `
    <div class="carte">
      <h2>📋 Critères de conformité des questions</h2>
      <p class="intro">Toutes les questions générées par IA doivent respecter le format officiel du TCF Canada. Source : ${echapper(CRITERES_TCF.source)}.</p>
      <h3>📖 Compréhension écrite</h3>
      <p class="intro">${echapper(CRITERES_TCF.format.CE)}</p>
      <h3>🎧 Compréhension orale</h3>
      <p class="intro">${echapper(CRITERES_TCF.format.CO)}</p>
      <h3>🪜 Progressivité</h3>
      <p class="intro">${echapper(CRITERES_TCF.format.niveaux)}</p>
      <h3>📄 Types de documents CE</h3>
      <ul>${CRITERES_TCF.documents.CE.map(x=>`<li>${echapper(x)}</li>`).join("")}</ul>
      <h3>🎧 Types de documents CO</h3>
      <ul>${CRITERES_TCF.documents.CO.map(x=>`<li>${echapper(x)}</li>`).join("")}</ul>
      <h3>🎯 Règles des distracteurs</h3>
      <p class="intro">${echapper(CRITERES_TCF.redaction)}</p>
      <h3>🩺 Niveaux CECRL visés</h3>
      <p class="intro">Questions classées 1 à 6 : 1 ≈ A1-A2 · 2 ≈ A2-B1 · 3 ≈ B1 · 4 ≈ B1-B2 · 5 ≈ B2-C1 · 6 ≈ C1-C2.</p>
      <p class="petit-texte">Ces critères sont intégrés au prompt de génération : le modèle les reçoit à chaque appel. Les questions générées restent à relire (une IA peut se tromper).</p>
      <button class="btn clair petit" onclick="retour()">← Retour</button>
    </div>
  `;
  afficher(html, {retour:true});
}

/* --- Générer des questions et les ajouter à la banque --- */
async function genererQuestions(comp, niveau, nb = 5, theme = ""){
  if(typeof DEEPSEEK_KEY === "undefined" || !DEEPSEEK_KEY)
    throw new Error("Clé API non configurée (config.js).");
  const systeme = promptGeneration(comp, niveau, nb, theme);
  const user = `Génère ${nb} questions ${comp} de niveau ${niveau} (` + ((nomsNiveau[niveau]) || "intermédiaire") + `).`;
  const r = await fetch("https://api.deepseek.com/chat/completions", {
    method:"POST",
    headers:{ "Content-Type":"application/json", "Authorization":"Bearer " + DEEPSEEK_KEY },
    body: JSON.stringify({
      model:"deepseek-flash",
      messages:[ { role:"system", content: systeme }, { role:"user", content: user } ],
      temperature: 0.9,
      max_tokens: 6000,
      response_format: { type:"json_object" },
      stream:false
    })
  });
  if(!r.ok){
    let d = ""; try{ d = await r.text(); }catch(e){}
    throw new Error("API " + r.status + " " + d.slice(0,120));
  }
  const data = await r.json();
  if(typeof coutDeepseek === "function") coutDeepseek(data.usage);
  const ch = data.choices && data.choices[0];
  const brut = (ch && ch.message && (ch.message.content || ch.message.reasoning_content)) || "";
  let j = null;
  try{ j = JSON.parse(brut); }catch(e){
    const a = brut.indexOf("{"), b = brut.lastIndexOf("}");
    if(a >= 0 && b > a){ try{ j = JSON.parse(brut.slice(a,b+1)); }catch(e2){} }
  }
  if(!j || !Array.isArray(j.questions)) throw new Error("Réponse IA illisible (JSON attendu).");

  // Validation + nettoyage
  const propres = j.questions.filter(q => {
    if(!q || !q.question || !Array.isArray(q.options) || q.options.length !== 4) return false;
    if(typeof q.bonne !== "number" || q.bonne < 0 || q.bonne > 3) return false;
    if(comp === "CO" && !q.transcription) return false;
    if(comp === "CE" && !q.document) return false;
    return true;
  }).map((q,i) => ({
    id: "gen-" + comp.toLowerCase() + "-" + Date.now().toString(36) + "-" + i,
    niveau: typeof q.niveau === "number" ? Math.max(1, Math.min(6, q.niveau)) : niveau,
    theme: q.theme || theme || "Généré",
    consigne: q.consigne || (comp === "CE" ? "Lisez le document et choisissez la bonne réponse." : "Écoutez l'annonce et choisissez la bonne réponse."),
    document: q.document || undefined,
    transcription: q.transcription || undefined,
    question: q.question,
    options: q.options.map(String),
    bonne: q.bonne,
    explication: q.explication || "",
    gen: true
  }));
  if(!propres.length) throw new Error("Aucune question valide générée. Réessayez.");

  // Ajout à la banque en mémoire + stockage
  QUESTIONS[comp] = QUESTIONS[comp].concat(propres);
  const d = stockGen();
  d[comp] = (d[comp] || []).concat(propres);
  sauverGen(d);
  return propres;
}

/* --- Suppression d'une question générée --- */
function supprimerQuestionGen(comp, id){
  if(!confirm("Supprimer cette question générée ?")) return;
  QUESTIONS[comp] = QUESTIONS[comp].filter(q => q.id !== id);
  const d = stockGen();
  d[comp] = (d[comp] || []).filter(q => q.id !== id);
  sauverGen(d);
  if(typeof renderGeneration === "function") renderGeneration();
}

/* --- UI : écran de génération --- */
function ouvrirGeneration(){
  historique.push(ecran);
  ecran = "generation";
  renderGeneration();
}
let genEnCours = false;
function renderGeneration(){
  const nbGen = nbQuestionsGen();
  const html = `
    <div class="carte">
      <h2>✨ Générer des questions par IA</h2>
      <p class="intro">L'IA (DeepSeek) écrit de nouvelles questions dans le style du TCF Canada et les ajoute à votre banque. Elles restent disponibles ensuite, même hors ligne.</p>
      <button class="btn clair petit" onclick="go('criteres')">📋 Voir les critères officiels appliqués</button>
      <div class="ligne">
        <select id="genComp" style="flex:1; font-size:18px; padding:12px; border-radius:12px; border:2px solid var(--gris2)">
          <option value="CE">📖 Compréhension écrite</option>
          <option value="CO">🎧 Compréhension orale</option>
        </select>
        <select id="genNiveau" style="flex:1; font-size:18px; padding:12px; border-radius:12px; border:2px solid var(--gris2)">
          ${[1,2,3,4,5,6].map(n=>`<option value="${n}" ${n===3?"selected":""}>Niveau ${n} — ${nomsNiveau[n]}</option>`).join("")}
        </select>
      </div>
      <div class="ligne" style="margin-top:10px">
        <select id="genNb" style="flex:1; font-size:18px; padding:12px; border-radius:12px; border:2px solid var(--gris2)">
          <option value="3">3 questions</option>
          <option value="5" selected>5 questions</option>
          <option value="8">8 questions</option>
        </select>
        <input id="genTheme" placeholder="Thème (facultatif : travail, logement, santé…)" style="flex:2">
      </div>
      <button class="btn or" id="btnGen" onclick="lancerGeneration()"><span class="ic">✨</span><div>Générer et ajouter à ma banque</div></button>
      <div id="zoneGen"></div>
      ${(nbGen.CE + nbGen.CO) ? `<div class="carte" style="margin:10px 0 0; padding:12px">
        <h3 style="margin:0 0 6px">🗑️ Questions générées (${nbGen.CE + nbGen.CO})</h3>
        ${["CE","CO"].map(c => QUESTIONS[c].filter(q=>q.gen).slice(-12).map(q=>`
          <div style="display:flex; gap:8px; align-items:center; border-bottom:1px solid var(--gris2); padding:6px 0">
            <div style="flex:1; font-size:15px">${c} · N${q.niveau} · ${echapper((q.question||"").slice(0,70))}</div>
            <button class="btn rouge petit" style="margin:0; padding:8px 12px; font-size:14px" onclick="supprimerQuestionGen('${c}','${q.id}')">✕</button>
          </div>`).join("")).join("") || `<p class="petit-texte">Aucune.</p>`}
      </div>` : ""}
      <p class="petit-texte">📦 Banque actuelle : ${QUESTIONS.CE.length} CE · ${QUESTIONS.CO.length} CO${nbGen.CE + nbGen.CO ? ` (dont ${nbGen.CE + nbGen.CO} générée(s) par IA)` : ""}.</p>
      <button class="btn clair petit" onclick="retour()">← Retour</button>
    </div>
  `;
  afficher(html, {retour:true});
}
async function lancerGeneration(){
  if(genEnCours) return;
  const comp = document.getElementById("genComp").value;
  const niveau = Number(document.getElementById("genNiveau").value);
  const nb = Number(document.getElementById("genNb").value);
  const theme = document.getElementById("genTheme").value.trim();
  const z = document.getElementById("zoneGen");
  genEnCours = true;
  const btn = document.getElementById("btnGen");
  if(btn) btn.disabled = true;
  z.innerHTML = `<div class="bandeaux">⏳ L'IA rédige ${nb} questions de niveau ${niveau}… (20 à 60 s)</div>`;
  try{
    const qs = await genererQuestions(comp, niveau, nb, theme);
    genEnCours = false;
    if(btn) btn.disabled = false;
    z.innerHTML = `<div class="feedback ok"><div class="titre">✅ ${qs.length} question(s) ajoutée(s) à votre banque</div>
      <p class="petit-texte" style="margin-top:8px">Elles sont utilisables dès maintenant dans Entraînement et dans les examens blancs.</p>
      <button class="btn vert" style="margin-top:10px" onclick="demarrerSession('${comp}','libre', QUESTIONS['${comp}'].slice(-${qs.length}))"><span class="ic">▶️</span><div>Tester ces ${qs.length} questions</div></button>
      <button class="btn clair petit" onclick="renderGeneration()">✨ En générer d'autres</button></div>`;
  }catch(e){
    genEnCours = false;
    if(btn) btn.disabled = false;
    z.innerHTML = `<div class="bandeaux">⚠️ ${echapper(e.message)}</div>`;
  }
}
