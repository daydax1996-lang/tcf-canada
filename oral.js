/* =========================================================
   EXPRESSION ORALE — TCF Canada
   Tâche 1 : entretien dirigé (2 min) — questions sur vous
   Tâche 2 : exercice en interaction (2 min prépa + 3 min 30) — poser des questions
   Tâche 3 : expression d'un point de vue (4 min 30) — argumenter
   Évaluation possible par IA : transcriptions -> note /20 + CECRL
   ========================================================= */

const SUJETS_EO = {
  "1": [
    { id:"eo1-1", theme:"Identité", question:"Présentez-vous : parlez-moi de vous, de votre famille et de votre travail.",
      relance:"Qu'est-ce que vous aimez dans votre travail ?", duree:120 },
    { id:"eo1-2", theme:"Loisirs", question:"Qu'est-ce que vous faites pendant votre temps libre ? Pourriez-vous me décrire une journée type ?",
      relance:"Et si vous aviez plus de temps, que feriez-vous ?", duree:120 },
    { id:"eo1-3", theme:"Voyage", question:"Avez-vous déjà voyagé ? Racontez-moi votre plus beau souvenir de voyage.",
      relance:"Voudriez-vous vivre à l'étranger ? Pourquoi ?", duree:120 },
    { id:"eo1-4", theme:"Études", question:"Parlez-moi de vos études ou de votre formation. Quelles matières préférez-vous ?",
      relance:"Pourquoi avez-vous choisi cette voie ?", duree:120 }
  ],
  "2": [
    { id:"eo2-1", theme:"Situation", situation:"Vous voulez inscrire votre fille de 10 ans à un stage de natation pendant les vacances. Vous téléphonez à la responsable de la piscine municipale.", consigne:"Vous devez obtenir des informations : dates, horaires, niveau requis, prix, ce qu'il faut apporter, conditions d'annulation.", duree:210, prep:120,
      exemple_questions:["Quelles sont les dates et les horaires ?","Faut-il déjà savoir nager ?","Quel est le tarif ?","Qu'est-ce qu'il faut apporter ?","Est-ce remboursable en cas d'absence ?"] },
    { id:"eo2-2", theme:"Situation", situation:"Vous cherchez un logement à louer dans le quartier. Vous appelez le propriétaire qui a mis une petite annonce.", consigne:"Vous devez obtenir des informations : type de logement, loyer, charges, disponibilité, règlement, visite.", duree:210, prep:120,
      exemple_questions:["Le logement est-il meublé ?","Quel est le montant du loyer et des charges ?","À partir de quand est-il libre ?","Est-ce que les animaux sont acceptés ?","Peut-on visiter cette semaine ?"] },
    { id:"eo2-3", theme:"Situation", situation:"Vous voulez louer une voiture pour un long week-end. Vous vous adressez à l'agent d'un comptoir de location.", consigne:"Vous devez obtenir des informations : catégories, prix, kilométrage, assurance, carburant, conditions de restitution.", duree:210, prep:120,
      exemple_questions:["Quelles catégories de voitures avez-vous ?","Le kilométrage est-il illimité ?","Que comprend l'assurance ?","Faut-il rendre la voiture avec le plein ?","Que se passe-t-il en cas de retard ?"] },
    { id:"eo2-4", theme:"Situation", situation:"Vous souhaitez vous inscrire à un cours de français du soir dans un centre de formation. Vous parlez avec la conseillère.", consigne:"Vous devez obtenir des informations : horaires, niveaux, tarifs, test de niveau, matériel, professeurs.", duree:210, prep:120,
      exemple_questions:["Quels sont les horaires des cours ?","Comment est-on placé dans un niveau ?","Combien coûte la session ?","Le matériel est-il fourni ?","Y a-t-il un tarif pour les résidents ?"] }
  ],
  "3": [
    { id:"eo3-1", theme:"Société", question:"Le télétravail doit-il se généraliser dans toutes les entreprises ? Donnez votre point de vue.", duree:270 },
    { id:"eo3-2", theme:"Société", question:"Faut-il interdire la voiture en centre-ville ? Expliquez votre position.", duree:270 },
    { id:"eo3-3", theme:"Société", question:"Avantages et inconvénients des réseaux sociaux pour les jeunes. Qu'en pensez-vous ?", duree:270 },
    { id:"eo3-4", theme:"Société", question:"Si vous aviez la possibilité de mener une action humanitaire, laquelle choisiriez-vous ? Pourquoi ?", duree:270 }
  ]
};

let eoEtat = null;  // { tache, sujet, phase:'prep'|'speak', transcript, seconds, recorder, chunks, timer, recue }

/* ---- Ouverture ---- */
function ouvrirOral(){
  historique.push(ecran);
  ecran = "oral";
  renderOralMenu();
}
function renderOralMenu(){
  const html = `
    <div class="carte">
      <h2>Expression orale</h2>
      <p class="intro">L'épreuve dure 12 minutes, en 3 tâches. Ici : vous parlez au micro (ou vous écrivez ce que vous diriez), puis l'IA vous évalue.</p>
    </div>
    <div class="carte">
      <h3>Mode entraînement</h3>
      <div class="rows">
        <button class="rowd" onclick="demarrerOral('1')"><span class="ic">1</span><span class="tx"><b>Entretien dirigé</b><span>2 min · sans préparation · parler de vous</span></span><span class="go">Commencer →</span></button>
        <button class="rowd" onclick="demarrerOral('2')"><span class="ic">2</span><span class="tx"><b>Exercice en interaction</b><span>2 min de préparation + 3 min 30 · poser des questions</span></span><span class="go">Commencer →</span></button>
        <button class="rowd" onclick="demarrerOral('3')"><span class="ic">3</span><span class="tx"><b>Expression d'un point de vue</b><span>4 min 30 · sans préparation · argumenter</span></span><span class="go">Commencer →</span></button>
      </div>
      <p class="petit-texte" style="margin-top:10px">Le navigateur demande l'accès au micro. Vous pouvez aussi taper votre réponse (mode texte) si le micro n'est pas disponible.</p>
    </div>
    <div class="carte">
      <h3>Tuteur en temps réel</h3>
      <p class="intro" style="font-size:13.5px">Conversation vocale avec un examinateur IA (Gemini Live) : il te pose des questions, tu réponds, tu peux l'interrompre. Bilan automatique à la fin.</p>
      <div class="rows" style="margin-top:10px">
        <button class="rowd" onclick="ouvrirTuteur()"><span class="ic">◍</span><span class="tx"><b>Conversation avec le tuteur</b><span>3 tâches · voix réelle · temps réel</span></span><span class="go">Parler →</span></button>
      </div>
    </div>
    <div class="carte"><button class="btn clair petit" onclick="retour()">← Retour</button></div>
  `;
  afficher(html, {retour:true});
}

/* ---- Démarrage d'une tâche ---- */
function demarrerOral(tache){
  const sujets = SUJETS_EO[tache];
  const sujet = sujets[Math.floor(Math.random()*sujets.length)];
  eoEtat = { tache, sujet, transcript:"", seconds:0, phase: tache === "2" ? "prep" : "speak", mode:"micro", interval:null, recorder:null, chunks:[], recue:false };
  ecran = "oralTache";
  renderOralTache();
}

function renderOralTache(){
  if(!eoEtat) return ouvrirOral();
  const { tache, sujet, phase } = eoEtat;
  const prep = phase === "prep";
  let contenu = "";
  if(tache === "1"){
    contenu = `<div class="consigne">🎤 Sujet</div>
      <div class="question">${echapper(sujet.question)}</div>
      <p class="intro">Relance possible de l'examinateur : « ${echapper(sujet.relance)} »</p>
      <p class="petit-texte">Méthode : Répondre → Préciser → Illustrer. 2 à 3 phrases par question, sans réciter.</p>`;
  } else if(tache === "2"){
    contenu = prep
      ? `<div class="consigne">⏳ Préparation : 2 minutes</div>
         <div class="document">${echapper(sujet.situation)}</div>
         <p class="intro">${echapper(sujet.consigne)}</p>
         <p class="petit-texte">Notez 5 à 6 questions en mots-clés : ${sujet.exemple_questions.map(q=>"« "+echapper(q)+" »").join(" · ")}</p>
         <button class="btn vert" onclick="eoEtat.phase='speak'; renderOralTache();"><span class="ic">▶️</span><div>Je suis prêt(e) — commencer le dialogue</div></button>`
      : `<div class="consigne">🎤 Exercice en interaction</div>
         <div class="document">${echapper(sujet.situation)}</div>
         <p class="intro">${echapper(sujet.consigne)}</p>
         <p class="petit-texte">C'est vous qui posez les questions. Reformulez les réponses et enchaînez.</p>`;
  } else {
    contenu = `<div class="consigne">🎤 Sujet</div>
      <div class="question">${echapper(sujet.question)}</div>
      <p class="petit-texte">Structure : opinion dès la 1re phrase → 2 ou 3 arguments avec exemples → objection reconnue → conclusion.</p>`;
  }
  const duree = sujet.duree;
  const html = `
    <div class="carte">
      <div class="badge">Tâche ${tache}</div> <div class="badge or">${prep ? "Préparation" : "Passation"}</div>
      <h2 style="margin-top:10px">${prep ? "⏳ Préparez vos idées" : "🗣️ À vous de parler"}</h2>
      ${contenu}
    </div>
    ${prep ? "" : `
    <div class="carte">
      <div class="ligne" style="justify-content:center">
        <button class="btn petit ${eoEtat.mode==="micro"?"":"clair"}" onclick="eoSetMode('micro')">🎙️ Micro</button>
        <button class="btn petit ${eoEtat.mode==="texte"?"":"clair"}" onclick="eoSetMode('texte')">⌨️ Texte</button>
      </div>
      <div id="zoneEoMicro" class="${eoEtat.mode==="micro"?"":"masque"}">
        <button class="btn or" id="btnEoStart" onclick="eoCommencer()"><span class="ic">●</span><div>Commencer à parler (${Math.round(duree/60)} min)</div></button>
        <button class="btn rouge masque" id="btnEoStop" onclick="eoArreter()"><span class="ic">■</span><div>Arrêter</div></button>
        <p class="petit-texte" id="eoStatut">Micro en attente.</p>
      </div>
      <div id="zoneEoTexte" class="${eoEtat.mode==="texte"?"":"masque"}">
        <p class="intro"><b>Votre réponse (ce que vous diriez)</b> — ${Math.round(duree/60)} min de parole attendue</p>
        <textarea id="eoText" rows="7" style="width:100%; font-size:18px; padding:12px; border-radius:12px; border:2px solid var(--gris2); font-family:inherit" placeholder="Écrivez ce que vous diriez à haute voix…"></textarea>
        <button class="btn or" onclick="eoValiderTexte()"><span class="ic">✅</span><div>Corriger ma réponse</div></button>
      </div>
    </div>`}
    <div class="carte">
      <button class="btn clair petit" onclick="eoQuitter()">← Changer de tâche</button>
    </div>
  `;
  afficher(html, {retour:true});
}
function eoSetMode(m){ eoEtat.mode = m; renderOralTache(); }
function eoQuitter(){ eoStopTimer(); ouvrirOral(); }

/* ---- Minuteur de parole ---- */
function eoDemarrerTimer(duree){
  eoStopTimer();
  let reste = duree;
  const maj = ()=>{
    const el = document.getElementById("eoStatut");
    if(!el) return;
    el.textContent = "🎤 Parlez… temps restant : " + formaterTemps(Math.max(0, reste));
    if(reste <= 0){ eoStopTimer(); eoArreter(true); }
  };
  maj();
  eoEtat.interval = setInterval(()=>{ reste--; maj(); }, 1000);
}
function eoStopTimer(){ if(eoEtat && eoEtat.interval){ clearInterval(eoEtat.interval); eoEtat.interval = null; } }

/* ---- Micro : MediaRecorder ---- */
async function eoCommencer(){
  if(eoEtat.recue) return;
  try{
    const stream = await navigator.mediaDevices.getUserMedia({ audio:true });
    const mr = new MediaRecorder(stream);
    eoEtat.recorder = mr; eoEtat.chunks = [];
    mr.ondataavailable = e => { if(e.data && e.data.size) eoEtat.chunks.push(e.data); };
    mr.onstop = ()=>{
      try{
        const blob = new Blob(eoEtat.chunks, { type: "audio/webm" });
        eoEtat.blob = blob;
        const url = URL.createObjectURL(blob);
        eoEtat.audioUrl = url;
        const z = document.getElementById("eoStatut");
        if(z) z.textContent = "✅ Enregistrement terminé. Écoutez-vous puis envoyez à la correction.";
        const btn = document.getElementById("btnEoStart");
        if(btn){ btn.classList.add("masque"); }
        const stop = document.getElementById("btnEoStop"); if(stop) stop.classList.add("masque");
        const zone = document.getElementById("zoneEoMicro");
        if(zone && !document.getElementById("eoAudio")){
          zone.insertAdjacentHTML("beforeend", `<audio id="eoAudio" controls src="${url}" style="width:100%;margin-top:8px"></audio>
            <button class="btn vert" id="btnEoValid" onclick="eoValiderAudio()"><span class="ic">🪄</span><div>Envoyer à la correction (transcription + évaluation)</div></button>`);
        }
      }catch(e){}
    };
    mr.start();
    eoEtat.recue = false;
    document.getElementById("btnEoStart").classList.add("masque");
    document.getElementById("btnEoStop").classList.remove("masque");
    eoDemarrerTimer(eoEtat.sujet.duree);
  }catch(err){
    const z = document.getElementById("eoStatut");
    if(z){ z.innerHTML = "⚠️ Micro indisponible (" + echapper(err.message) + "). Utilisez le mode ⌨️ Texte."; }
    eoEtat.mode = "texte"; renderOralTache();
  }
}
function eoArreter(auto){
  eoStopTimer();
  if(eoEtat && eoEtat.recorder && eoEtat.recorder.state !== "inactive"){
    try{ eoEtat.recorder.stop(); }catch(e){}
    if(eoEtat.recorder.stream) eoEtat.recorder.stream.getTracks().forEach(t=>t.stop());
  }
  if(auto){ const z = document.getElementById("eoStatut"); if(z) z.textContent = "⏰ Temps écoulé."; }
}

/* ------------------------------------------------------------------
   Transposition audio → texte avec Groq / Whisper
   (l'audio WebM est envoyé à l'API Groq ; le texte obtenu est ensuite
   analysé par DeepSeek dans corrigerOral())
   ------------------------------------------------------------------ */
function groqDisponible(){
  return (typeof DEEPSEEK_PROXY !== "undefined" && DEEPSEEK_PROXY && DEEPSEEK_PROXY.indexOf("http") === 0) ||
         (typeof GROQ_KEY !== "undefined" && GROQ_KEY);
}
async function transcrireAudioGroq(blob, model){
  if(!groqDisponible())
    throw new Error("Clé Groq non configurée (config.js → GROQ_KEY).");
  const fd = new FormData();
  fd.append("file", blob, "reponse.webm");
  fd.append("model", model || "whisper-large-v3");
  fd.append("language", "fr");
  fd.append("response_format", "json");
  fd.append("temperature", "0");
  fd.append("prompt", "TCF Canada, expression orale en français : entretien, exercice en interaction, expression d'un point de vue.");
  const viaProxy = (typeof DEEPSEEK_PROXY !== "undefined" && DEEPSEEK_PROXY && DEEPSEEK_PROXY.indexOf("http") === 0);
  const r = await (viaProxy
    ? fetch(DEEPSEEK_PROXY.replace(/\/+$/, "") + "/groq", { method: "POST", headers: proxyEntetes(), body: fd })
    : fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
        method: "POST",
        headers: { "Authorization": "Bearer " + GROQ_KEY },
        body: fd
      }));
  if(!r.ok){
    let d = ""; try{ d = await r.text(); }catch(e){}
    throw new Error("Groq " + r.status + " " + d.slice(0, 200));
  }
  const j = await r.json();
  if(typeof coutGroq === "function") coutGroq(eoEtat && eoEtat.secours ? eoEtat.secours : 20);
  return (j.text || "").trim();
}

/* ---- Bouton « Envoyer à la correction » depuis le micro ---- */
let eoEnvoiEnCours = false;
async function eoValiderAudio(){
  if(eoEnvoiEnCours) return;
  if(!eoEtat || !eoEtat.blob){ alert("Enregistrez d'abord votre réponse au micro."); return; }
  const z = document.getElementById("zoneEoResultat") || (()=>{ const d = document.createElement("div"); d.id = "zoneEoResultat"; document.getElementById("app").appendChild(d); return d; })();
  eoEnvoiEnCours = true;
  z.innerHTML = `<div class="bandeaux">🎧 Transcription de votre enregistrement (Whisper)…</div>`;
  try{
    const transcription = await transcrireAudioGroq(eoEtat.blob, "whisper-large-v3");
    if(!transcription || transcription.length < 10)
      throw new Error("Transcription vide — parlez plus fort ou plus longtemps (vérifiez le micro).");
    z.innerHTML = `<div class="bandeaux">📝 Transcrit : « ${echapper(transcription.slice(0, 400))}${transcription.length > 400 ? "…" : ""} »
      <br><span class="petit-texte" style="font-weight:500">Analyse par l'IA…</span></div>`;
    const j = await corrigerOral(eoEtat.tache, eoEtat.sujet, transcription, { source: "audio", dureeSec: eoEtat.secours || 0 });
    z.innerHTML = rendreCorrectionOrale(j, eoEtat.tache) +
      `<div class="carte"><h2>📝 Transcription de votre oral</h2>
        <div class="document" style="font-family:inherit">${echapper(transcription)}</div>
        <p class="petit-texte">Transcrit par Whisper (Groq). La transcription peut corriger certaines erreurs de prononciation : la note porte sur le fond, le lexique, la grammaire et la structure.</p></div>
      <div id="zonePrononciation">${(typeof azureDispo === "function" && azureDispo() && eoEtat.blob) ? `<div class="bandeaux">🗣️ Évaluation de la prononciation par Azure (phonèmes, fluidité, prosodie)…</div>` : ""}</div>`;
    // Évaluation de la prononciation (Azure) : en parallèle, si la clé est configurée
    if(typeof azureDispo === "function" && azureDispo() && eoEtat.blob){
      evaluerPrononciation(eoEtat.blob, transcription, "fr-FR").then(res => {
        const zp = document.getElementById("zonePrononciation");
        if(zp) zp.innerHTML = rendrePrononciation(res);
        // enregistre le score global dans le résultat
        try{ const eo = etat.resultats.EO; const last = eo[eo.length-1]; if(last && res.NBest && res.NBest[0]){ last.pron = Math.round(res.NBest[0].PronScore || 0); sauver(); } }catch(e){}
      }).catch(err => {
        const zp = document.getElementById("zonePrononciation");
        if(zp) zp.innerHTML = `<div class="bandeaux">⚠️ Prononciation Azure : ${echapper(err.message)}</div>`;
      });
    }
    eoEnvoiEnCours = false;
  }catch(e){
    eoEnvoiEnCours = false;
    z.innerHTML = `<div class="bandeaux">⚠️ ${echapper(e.message)}</div>
      <div class="bandeaux">💬 Astuce : vous pouvez aussi coller ci-dessous ce que vous avez dit et corriger par texte.
      <textarea id="eoText" rows="5" style="width:100%; font-size:18px; padding:12px; border-radius:12px; border:2px solid var(--gris2); margin-top:8px; font-family:inherit" placeholder="Ce que vous avez dit…"></textarea>
      <button class="btn or" onclick="eoValiderTexte()"><span class="ic">🪄</span><div>Corriger ma réponse</div></button></div>`;
  }
}

/* ---- Évaluation IA (texte de la réponse orale) ---- */
function eoValiderTexte(){
  let t = "";
  const ta = document.getElementById("eoText");
  if(ta) t = ta.value.trim();
  if(t.length < 15){ alert("Réponse trop courte : écrivez (ou tapez) ce que vous avez dit."); return; }
  const z = document.getElementById("zoneEoResultat") || (()=>{ const d = document.createElement("div"); d.id = "zoneEoResultat"; document.getElementById("app").appendChild(d); return d; })();
  z.innerHTML = `<div class="bandeaux">⏳ Analyse de votre réponse…</div>`;
  if(!deepseekDisponible()){ z.innerHTML = `<div class="bandeaux">⚠️ Clé API non configurée.</div>`; return; }
  corrigerOral(eoEtat.tache, eoEtat.sujet, t).then(j => {
    z.innerHTML = rendreCorrectionOrale(j, eoEtat.tache);
  }).catch(e => { z.innerHTML = `<div class="bandeaux">⚠️ ${echapper(e.message)}</div>`; });
}

/* Table officielle FEI / IRCC : note /20 → CECRL → NCLC (expression orale et écrite) */
function etiquetteNclc(n){ return n >= 10 ? "10+" : String(n); }
function noteVersCecrl(n){
  if(n >= 18) return "C2";
  if(n >= 14) return "C1";
  if(n >= 10) return "B2";
  if(n >= 6)  return "B1";
  if(n >= 2)  return "A2";
  return "A1";
}
function noteVersNclc(n){
  if(n >= 16) return 10;
  if(n >= 14) return 9;
  if(n >= 12) return 8;
  if(n >= 10) return 7;
  if(n >= 7)  return 6;
  if(n >= 6)  return 5;
  if(n >= 4)  return 4;
  return 3;   // sous NCLC 4 (note 0-3) : NCLC 3 max
}

async function corrigerOral(tache, sujet, texte, meta){
  const noms = { "1":"Tâche 1 – Entretien dirigé (2 min) : le candidat parle de lui, sans préparation.", "2":"Tâche 2 – Exercice en interaction (3 min 30, après 2 min de préparation) : le candidat obtient des informations en posant des questions.", "3":"Tâche 3 – Expression d'un point de vue (4 min 30, sans préparation) : le candidat défend une position de façon spontanée, continue et convaincante." };
  const source = (meta && meta.source === "audio") ? "Transcription automatique (Whisper) d'un enregistrement audio du candidat" : "Texte tapé par le candidat pour représenter sa réponse orale";
  const prompt = `Tu es un évaluateur officiel de l'Expression orale du TCF Canada (France Éducation international), formé aux critères du manuel du candidat.
TÂCHE : ${noms[tache]}
SUJET : ${sujet.question || sujet.situation}
${sujet.consigne ? "CONSIGNE : " + sujet.consigne : ""}
Réponse du candidat (${source}) :
<reponse>
${texte}
</reponse>

CRITÈRES D'ÉVALUATION OFFICIELS (3 dimensions à noter séparément) :
1. LINGUISTIQUE : étendue et maîtrise du lexique, correction grammaticale (temps, accords, prépositions), aisance, prononciation (non évaluable sur une transcription), fluidité du discours.
2. PRAGMATIQUE : interaction (poser des questions adaptées en tâche 2, réagir aux relances), structuration du discours (opinion → arguments → exemples → conclusion en tâche 3), cohérence et cohésion, développement du thème.
3. SOCIOLINGUISTIQUE : adéquation à la situation de communication, registre (vouvoiement, formules de politesse), respect du rôle indiqué dans la consigne.

RÈGLES DE NOTATION :
- La note sur 20 suit la grille officielle du TCF Canada : 10-11 = B2 = NCLC 7 · 12-13 = B2 = NCLC 8 · 14-15 = C1 = NCLC 9 · 16-20 = C1-C2 = NCLC 10 · 6 = B1 = NCLC 5 · 7-9 = B1 = NCLC 6 · 4-5 = A2 = NCLC 4.
- NOTE 10/20 = seuil d'éligibilité Entrée express (B2).
- Si la réponse est hors sujet, trop courte ou ne correspond pas à la tâche : note très basse et signale-le.
- DÉTECTION DE RÉCITATION : si le passage semble appris par cœur / lu (style écrit figé, phrases trop lisses, absence de marques d'oralité, texte parfait mais hors contexte, ton de lecture), signale-le dans "recitation_suspectee": true et ajoute une alerte dans "alertes". Une récitation avérée peut mener à « A1 non atteint » (considéré comme fraude).
- Évalue ce qui est DIT, pas ce que le candidat aurait pu dire. Ne sois ni trop généreux ni trop sévère ; compare au niveau B2 attendu pour 10/20.

Réponds STRICTEMENT en JSON, sans texte autour :
{"note": 0-20,
 "cecrl": "A1|A2|B1|B2|C1|C2",
 "nclc": 1-12,
 "niveau_estime": "phrase courte",
 "note_linguistique": 0-5, "note_pragmatique": 0-5, "note_sociolinguistique": 0-5,
 "recitation_suspectee": true|false,
 "alertes": ["..."],
 "points_forts": ["..."],
 "points_faibles": ["..."],
 "corrections": [{"extrait": "...", "correction": "...", "regle": "..."}],
 "exemple_amelioration": "version améliorée de la réponse en 3-4 phrases",
 "conseils": ["..."]}
Tout en français. Maximum 8 corrections.`;
  const r = await deepseekFetch({
      model:"deepseek-flash",
      messages:[ { role:"system", content:"SYSTEME :\n" + prompt }, { role:"user", content:"Évalue cette réponse orale." } ],
      temperature:0.3, max_tokens:6000, response_format:{ type:"json_object" }, stream:false
  });
  if(!r.ok){ let d=""; try{ d = await r.text(); }catch(e){} throw new Error("API " + r.status + " " + d.slice(0,120)); }
  const data = await r.json();
  if(typeof coutDeepseek === "function") coutDeepseek(data.usage);
  const ch = data.choices && data.choices[0];
  const brut = (ch && ch.message && (ch.message.content || ch.message.reasoning_content)) || "";
  let j = null;
  try{ j = JSON.parse(brut); }catch(e){ const a = brut.indexOf("{"); const b = brut.lastIndexOf("}"); if(a>=0 && b>a){ try{ j = JSON.parse(brut.slice(a,b+1)); }catch(e2){} } }
  if(!j || typeof j.note !== "number") throw new Error("Réponse illisible.");
  // enregistrement
  const note = Math.max(0, Math.min(20, Number(j.note)));
  const cecrl = noteVersCecrl(note);
  const nclc = noteVersNclc(note);
  j.cecrl = cecrl; j.nclc = nclc;
  etat.resultats.EO = etat.resultats.EO || [];
  etat.resultats.EO.push({ date:new Date().toISOString().slice(0,10), tache, note, cecrl, nclc, sujet: sujet.question || sujet.situation, source: (meta && meta.source) || "texte",
    l: j.note_linguistique, p: j.note_pragmatique, s: j.note_sociolinguistique, recitation: !!j.recitation_suspectee });
  etat.dernierNiveau.EO = nclc >= 9 ? 9 : nclc >= 7 ? 7 : nclc >= 5 ? 5 : 4;
  journaliser("EO", `Tâche ${tache}, ${note}/20 (NCLC ${etiquetteNclc(nclc)})`);
  sauver();
  return j;
}
function rendreCorrectionOrale(j, tache){
  const note = Number(j.note) || 0;
  const ok = note >= 10;
  const cecrl = j.cecrl || noteVersCecrl(note);
  const nclc = (typeof j.nclc === "number") ? j.nclc : noteVersNclc(note);
  const recit = j.recitation_suspectee ? `<div class="feedback ko" style="margin-top:12px"><div class="titre">🚨 Récitation suspectée</div><div>Le passage semble appris par cœur ou lu. À l'examen, une récitation peut être évaluée « A1 non atteint ». Reprenez une réponse spontanée.</div></div>` : "";
  const dims = (typeof j.note_linguistique === "number") ? `
    <div class="carte">
      <h2>📐 Détail par domaine</h2>
      <table>
        <tr><th>Domaine</th><th>Note</th></tr>
        <tr><td>🗣️ Linguistique (lexique, grammaire, fluidité)</td><td>${j.note_linguistique}/5</td></tr>
        <tr><td>🧩 Pragmatique (structure, interaction, cohérence)</td><td>${j.note_pragmatique || "—"}/5</td></tr>
        <tr><td>🤝 Sociolinguistique (registre, situation)</td><td>${j.note_sociolinguistique || "—"}/5</td></tr>
      </table>
    </div>` : "";
  const alertes = (j.alertes||[]).length ? `<div class="carte"><h2>⚠️ Alertes</h2><ul>${j.alertes.map(x=>`<li>${echapper(x)}</li>`).join("")}</ul></div>` : "";
  return `
    <div class="carte centre" style="border:3px solid ${ok ? "var(--vert)" : "var(--or)"}">
      <h2>🎤 Résultat de votre oral</h2>
      <div style="font-size:56px; font-weight:900; color:var(--bleu)">${note}<span style="font-size:24px; color:var(--texte2)"> / 20</span></div>
      <p style="font-size:20px; font-weight:800; margin:4px 0">Niveau estimé : ${echapper(String(cecrl).toUpperCase())} · NCLC ${etiquetteNclc(nclc)}</p>
      <div class="bandeaux">${ok ? "✅ Seuil NCLC 7 (10/20) atteint pour l'EO." : "⚠️ En dessous du seuil NCLC 7 (10/20) pour l'EO."}
      <br><span class="petit-texte" style="font-weight:500">${echapper(j.niveau_estime||"")}</span></div>
    </div>
    ${recit}
    ${dims}
    ${alertes}
    <div class="carte"><h2>💪 Points forts</h2><ul>${(j.points_forts||[]).map(x=>`<li>${echapper(x)}</li>`).join("")||"<li>—</li>"}</ul>
      <h2 style="margin-top:14px">🎯 À améliorer</h2><ul>${(j.points_faibles||[]).map(x=>`<li>${echapper(x)}</li>`).join("")||"<li>—</li>"}</ul></div>
    <div class="carte"><h2>✏️ Corrections (${(j.corrections||[]).length})</h2>
      ${(j.corrections||[]).map(f=>`<div class="feedback ko" style="margin-top:10px;padding:12px 14px"><div style="font-weight:800">❌ ${echapper(f.extrait||"")}</div><div style="margin-top:4px">👉 <b>${echapper(f.correction||"")}</b></div><div class="petit-texte" style="margin-top:4px">Règle : ${echapper(f.regle||"")}</div></div>`).join("")||`<p class="intro">Aucune correction relevée. 👏</p>`}</div>
    ${j.exemple_amelioration ? `<div class="carte"><h2>🌟 Version améliorée</h2><div class="document" style="font-family:inherit">${echapper(j.exemple_amelioration)}</div></div>` : ""}
    <div class="carte"><h2>🧭 Conseils</h2><ul>${(j.conseils||[]).map(x=>`<li>${echapper(x)}</li>`).join("")||"<li>—</li>"}</ul></div>
    <div class="carte">
      <button class="btn" onclick="ouvrirOral()"><span class="ic">🔁</span><div>Refaire une tâche d'oral</div></button>
      <button class="btn clair" onclick="allerNiveau()"><span class="ic">📊</span><div>Voir mon niveau</div></button>
    </div>
  `;
}
