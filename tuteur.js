/* =========================================================
   TUTEUR ORAL TEMPS RÉEL — Gemini Live API (WebSocket)
   - L'examinateur IA parle (audio PCM 24 kHz), l'utilisateur répond au micro
   - L'utilisateur peut interrompre (barge-in géré par Gemini)
   - Transcription du dialogue (entrée + sortie)
   - À la fin : bilan (DeepSeek) + prononciation (Azure)
   ========================================================= */

const TUTEUR_MODELES = ["gemini-3.8-live", "gemini-3.1-flash-live-preview", "gemini-live-1"];

let tuteur = null; // état de la session

function geminiDispo(){
  return (typeof GEMINI_TOKEN !== "undefined" && GEMINI_TOKEN && typeof DEEPSEEK_PROXY !== "undefined" && DEEPSEEK_PROXY) ||
         (typeof GEMINI_KEY !== "undefined" && GEMINI_KEY);
}

/* ---- Menu du tuteur ---- */
function ouvrirTuteur(){
  historique.push(ecran);
  ecran = "tuteur";
  renderTuteurMenu();
}
function renderTuteurMenu(){
  const html = `
    <div class="carte">
      <h2>Tuteur oral — conversation en temps réel</h2>
      <p class="intro">L'examinateur IA te parle à voix haute (Gemini Live), te pose des questions et réagit à tes réponses. Tu peux l'interrompre à tout moment en parlant. À la fin, un bilan : note /20 (DeepSeek) + prononciation (Azure).</p>
      <p class="petit-texte">Utilise un casque pour éviter l'écho. Garde le micro ouvert pendant la conversation.</p>
    </div>
    <div class="carte">
      <div class="rows">
        <button class="rowd" onclick="tuteurDemarrer('1')"><span class="ic">1</span><span class="tx"><b>Entretien dirigé</b><span>2 min · l'examinateur te pose des questions sur toi</span></span><span class="go">Commencer →</span></button>
        <button class="rowd" onclick="tuteurDemarrer('2')"><span class="ic">2</span><span class="tx"><b>Jeu de rôle (interaction)</b><span>5 min 30 · tu poses les questions, il joue le responsable</span></span><span class="go">Commencer →</span></button>
        <button class="rowd" onclick="tuteurDemarrer('3')"><span class="ic">3</span><span class="tx"><b>Point de vue</b><span>4 min 30 · il te lance un sujet et te contredit</span></span><span class="go">Commencer →</span></button>
      </div>
    </div>
    <div class="carte"><button class="btn clair petit" onclick="retour()">← Retour</button></div>
  `;
  afficher(html, {retour:true});
}

/* ---- Démarrage ---- */
async function tuteurDemarrer(tache){
  if(!geminiDispo()){ alert("Clé Gemini non configurée (config.js → GEMINI_KEY)."); return; }
  const sujets = SUJETS_EO[tache];
  const sujet = sujets[Math.floor(Math.random()*sujets.length)];
  tuteur = { tache, sujet, ws: null, audioCtx: null, mediaStream: null, processor: null, playing: [], inTxt: [], outTxt: [], started: false, fini: false, audioInQueue: 0, debut: Date.now() };
  ecran = "tuteurSession";
  renderTuteurSession();
}

function renderTuteurSession(){
  const t = tuteur;
  if(!t) return ouvrirTuteur();
  const s = t.sujet;
  const html = `
    <div class="carte">
      <div class="badge">Tâche ${t.tache}</div> <div class="badge or">🤖 Gemini Live</div>
      <h2 style="margin-top:10px">${t.tache === "1" ? "🗣️ Entretien dirigé" : t.tache === "2" ? "🗣️ Jeu de rôle" : "🗣️ Point de vue"}</h2>
      ${t.tache === "2" ? `<div class="document">${echapper(s.situation)}</div><p class="intro">${echapper(s.consigne)}</p>` : `<div class="question">${echapper(s.question)}</div>`}
      <div class="bandeaux" id="tutStatut">⏳ Connexion à l'examinateur…</div>
      <div id="tutDialogue" style="max-height:280px; overflow-y:auto; margin-top:8px"></div>
    </div>
    <div class="carte">
      <button class="btn rouge" id="btnTutStop" onclick="tuteurArreter()"><span class="ic">■</span><div>Terminer la conversation</div></button>
      <button class="btn clair petit" onclick="tuteurAnnuler()">← Annuler</button>
      <p class="petit-texte">🎤 Micro ouvert : parle normalement. Si l'examinateur parle en même temps, tu peux l'interrompre. La conversation dure ${t.tache === "1" ? "2 min" : t.tache === "2" ? "5 min 30" : "4 min 30"} (tu peux terminer plus tôt).</p>
    </div>
  `;
  afficher(html, {retour:true});
  tuteurConnexion();
}

/* ---- Conduite du tuteur ---- */
function promptTuteur(tache, sujet){
  const base = `Tu es un EXAMINATEUR OFFICIEL du TCF Canada (épreuve d'expression orale). Tu parles français uniquement, à voix haute, avec un débit clair et naturel. Tu vouvoyez le candidat.
Ta voix est celle d'un examinateur : neutre, bienveillant, professionnel. RÈGLE ABSOLUE : tu parles et tu écoutes, tu ne comprends que ce qui est dit ; tu ne lis jamais de texte à haute voix, tu ne récites rien, tu n'expliques pas des règles de grammaire pendant l'épreuve.
`;
  if(tache === "1") return base + `
TÂCHE 1 – ENTRETIEN DIRIGÉ (2 minutes). Sujet : ${sujet.question}
Tu poses des questions simples et personnelles au candidat (identité, famille, travail, études, loisirs, projet). Une question à la fois, puis tu attends sa réponse. Ne laisse pas de silence : s'il s'arrête, relance avec une question courte. Ne donne pas d'avis, ne corrige pas pendant l'épreuve. Après 2 minutes environ, dis : « Merci, c'est terminé pour cette partie. » puis arrête-toi (ne relance plus).`;
  if(tache === "2") return base + `
TÂCHE 2 – EXERCICE EN INTERACTION (5 min 30, dont 2 min de préparation). Situation : ${sujet.situation}
Consigne : ${sujet.consigne}
Tu joues l'interlocuteur indiqué dans la situation (le responsable de la piscine, le propriétaire, l'agent de location, la conseillère). C'est LE CANDIDAT qui pose les questions. Tu réponds de façon réaliste et tu donnes les informations qu'on te demande (dates, prix, conditions) ; tu peux poser une contre-question de temps en temps. Ne prends jamais le rôle du candidat. Après 5 minutes environ, dis : « Merci, notre échange est terminé. » puis arrête-toi.`;
  if(tache === "3") return base + `
TÂCHE 3 – EXPRESSION D'UN POINT DE VUE (4 min 30). Sujet : ${sujet.question}
Tu poses la question au candidat, puis tu l'écoutes et tu le relances : demande-lui des précisions, pose UN contre-argument (comme l'examen le fait), demande une conclusion. Reste neutre, ne donne pas ta propre opinion. Après 4 minutes environ, dis : « Merci, c'est terminé. » puis arrête-toi.`;
  return base;
}

/* ---- Connexion WebSocket ---- */
function tuteurConnexion(){
  const t = tuteur;
  const viaProxy = (typeof GEMINI_TOKEN !== "undefined" && GEMINI_TOKEN && typeof DEEPSEEK_PROXY !== "undefined" && DEEPSEEK_PROXY);
  const url = viaProxy
    ? DEEPSEEK_PROXY.replace(/^http/, "ws").replace(/\/+$/, "") + "/gemini?t=" + encodeURIComponent(GEMINI_TOKEN)
    : "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=" + GEMINI_KEY;
  const ws = new WebSocket(url);
  ws.binaryType = "arraybuffer";
  t.ws = ws;
  const statut = (m)=>{ const e = document.getElementById("tutStatut"); if(e) e.innerHTML = m; };
  ws.onopen = ()=>{
    ws.send(JSON.stringify({
      setup: {
        model: "models/" + TUTEUR_MODELES[0],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Puck" } } } },
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        systemInstruction: { parts: [{ text: promptTuteur(t.tache, t.sujet) }] }
      }
    }));
  };
  ws.onmessage = async (ev)=>{
    let txt;
    if(typeof ev.data === "string") txt = ev.data;
    else if(ev.data instanceof Blob) txt = await ev.data.text();
    else txt = new TextDecoder().decode(ev.data);
    let m; try{ m = JSON.parse(txt); }catch(e){ return; }
    if(m.error){ statut("⚠️ " + echapper(m.error.message||JSON.stringify(m.error))); return; }
    if(m.setupComplete){
      t.started = true;
      statut("🟢 Connecté — l'examinateur commence…");
      tuteurDemarrerAudio();
      // l'examinateur ouvre la conversation
      ws.send(JSON.stringify({ clientContent: { turns: [{ role:"user", parts:[{ text: t.tache==="2" ? "Commencez le jeu de rôle en jouant votre personnage." : "Commencez l'épreuve." }] }], turnComplete:true } }));
      return;
    }
    const sc = m.serverContent;
    if(sc){
      if(sc.outputTranscription && sc.outputTranscription.text){ t.outTxt.push(sc.outputTranscription.text); tuteurAfficher(); }
      if(sc.inputTranscription && sc.inputTranscription.text){ t.inTxt.push(sc.inputTranscription.text); tuteurAfficher(); }
      if(sc.modelTurn && sc.modelTurn.parts){
        for(const p of sc.modelTurn.parts){
          if(p.inlineData && p.inlineData.data){ tuteurJouerAudio(p.inlineData.data, p.inlineData.mimeType); }
        }
      }
      if(sc.turnComplete){ t.audioInQueue = 0; statut("🎤 À vous de parler — l'examinateur attend votre réponse…"); }
    }
  };
  ws.onerror = ()=>{ statut("⚠️ Erreur de connexion Gemini. Vérifie la clé / la connexion."); };
  ws.onclose = ()=>{ if(!t.fini) statut("⏹️ Session fermée."); };
}

/* ---- Audio : sortie (PCM 24 kHz → AudioBuffer) + entrée (micro → PCM 16 kHz) ---- */
async function tuteurDemarrerAudio(){
  const t = tuteur;
  const AC = window.AudioContext || window.webkitAudioContext;
  t.audioCtx = new AC();
  if(t.audioCtx.state === "suspended") await t.audioCtx.resume();
  // il faut un flux micro pour que le navigateur autorise l'audio
  try{
    t.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation:true, noiseSuppression:true, autoGainControl:true } });
    const src = t.audioCtx.createMediaStreamSource(t.mediaStream);
    const proc = t.audioCtx.createScriptProcessor(4096, 1, 1);
    let buf = new Int16Array(0);
    proc.onaudioprocess = (e)=>{
      if(!t.ws || t.ws.readyState !== 1) return;
      const f = e.inputBuffer.getChannelData(0);
      // downsample 48k → 16k
      const ratio = t.audioCtx.sampleRate / 16000;
      const out = new Int16Array(Math.floor(f.length / ratio));
      for(let i=0;i<out.length;i++){
        const s = Math.max(-1, Math.min(1, f[Math.floor(i*ratio)]));
        out[i] = s < 0 ? s*0x8000 : s*0x7FFF;
      }
      const merged = new Int16Array(buf.length + out.length);
      merged.set(buf); merged.set(out, buf.length);
      // envoie par paquets ~ 1024 échantillons
      let off = 0;
      while(merged.length - off >= 1024){
        const chunk = merged.subarray(off, off+1024);
        off += 1024;
        const b64 = tuteurB64(new Uint8Array(chunk.buffer));
        t.ws.send(JSON.stringify({ realtimeInput: { audio: { data: b64, mimeType: "audio/pcm;rate=16000" } } }));
      }
      buf = merged.slice(off);
    };
    src.connect(proc); proc.connect(t.audioCtx.destination);
    t.processor = proc;
  }catch(err){
    const e = document.getElementById("tutStatut");
    if(e) e.innerHTML = "⚠️ Micro indisponible : " + echapper(err.message) + " — le tuteur peut quand même parler, mais ne vous entendra pas.";
  }
}

/* joue un chunk audio base64 (PCM 16 bits 24 kHz) */
function tuteurJouerAudio(b64, mime){
  const t = tuteur;
  if(!t || !t.audioCtx) return;
  try{
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++) bytes[i] = bin.charCodeAt(i);
    const pcm = new Int16Array(bytes.buffer);
    const rate = (mime && mime.match(/rate=(\d+)/)) ? Number(mime.match(/rate=(\d+)/)[1]) : 24000;
    const buf = t.audioCtx.createBuffer(1, pcm.length, rate);
    const ch = buf.getChannelData(0);
    for(let i=0;i<pcm.length;i++) ch[i] = pcm[i] / 32768;
    const src = t.audioCtx.createBufferSource();
    src.buffer = buf;
    src.connect(t.audioCtx.destination);
    const now = t.audioCtx.currentTime;
    const startAt = Math.max(now + 0.02, t.nextPlay || now);
    t.nextPlay = startAt + buf.duration;
    src.start(startAt);
  }catch(e){}
}
function tuteurB64(u8){
  let s = "";
  for(let i=0;i<u8.length;i++) s += String.fromCharCode(u8[i]);
  return btoa(s);
}

/* ---- Affichage du dialogue ---- */
function tuteurAfficher(){
  const t = tuteur; if(!t) return;
  const z = document.getElementById("tutDialogue"); if(!z) return;
  const inT = t.inTxt.join("").trim();
  const outT = t.outTxt.join("").trim();
  z.innerHTML = `
    <div class="feedback ok" style="margin-top:8px;padding:10px 12px"><b>🎓 Examinateur</b><div style="margin-top:4px">${echapper(outT || "…")}</div></div>
    ${inT ? `<div class="feedback ko" style="margin-top:8px;padding:10px 12px"><b>🙋 Vous</b><div style="margin-top:4px">${echapper(inT)}</div></div>` : ""}
  `;
  z.scrollTop = z.scrollHeight;
}

/* ---- Fin de conversation → bilan ---- */
function tuteurArreter(){
  const t = tuteur; if(!t) return;
  t.fini = true;
  // coût Gemini Live : durée réelle de la session
  if(typeof coutGeminiLive === "function") coutGeminiLive((Date.now() - (t.debut || Date.now())) / 1000);
  try{ if(t.ws) t.ws.close(); }catch(e){}
  try{ if(t.processor) t.processor.disconnect(); }catch(e){}
  try{ if(t.mediaStream) t.mediaStream.getTracks().forEach(x=>x.stop()); }catch(e){}
  try{ if(t.audioCtx) t.audioCtx.close(); }catch(e){}
  tuteurBilan();
}
function tuteurAnnuler(){
  const t = tuteur; if(!t) return;
  t.fini = true;
  try{ if(t.ws) t.ws.close(); }catch(e){}
  try{ if(t.processor) t.processor.disconnect(); }catch(e){}
  try{ if(t.mediaStream) t.mediaStream.getTracks().forEach(x=>x.stop()); }catch(e){}
  try{ if(t.audioCtx) t.audioCtx.close(); }catch(e){}
  tuteur = null;
  ouvrirTuteur();
}

async function tuteurBilan(){
  const t = tuteur;
  const inT = t.inTxt.join("").trim();
  const outT = t.outTxt.join("").trim();
  ecran = "tuteurBilan";
  if(!inT || inT.length < 10){
    afficher(`<div class="carte"><h2>🤖 Bilan</h2><p class="intro">Aucune réponse du candidat n'a été enregistrée (le micro n'a peut-être pas été autorisé).</p><button class="btn" onclick="ouvrirTuteur()">🔁 Réessayer</button></div>`, {retour:false});
    return;
  }
  afficher(`<div class="carte"><h2>🤖 Bilan de la conversation</h2><p class="intro">Analyse de votre prise de parole…</p><div class="bandeaux">⏳ L'IA analyse le dialogue…</div></div>`, {retour:false});
  try{
    const j = await corrigerOral(t.tache, t.sujet, "Examinateur : " + outT + "\nCandidat : " + inT, { source:"tuteur" });
    const html = `
      <div class="carte">
        <h2>💬 Transcription du dialogue</h2>
        <div class="feedback ok" style="padding:10px 12px"><b>🎓 Examinateur</b><div>${echapper(outT)}</div></div>
        <div class="feedback ko" style="margin-top:8px;padding:10px 12px"><b>🙋 Vous</b><div>${echapper(inT)}</div></div>
      </div>
      ${rendreCorrectionOrale(j, t.tache)}
      <div class="carte">
        <button class="btn" onclick="ouvrirTuteur()"><span class="ic">🔁</span><div>Refaire une conversation</div></button>
        <button class="btn clair" onclick="allerNiveau()"><span class="ic">📊</span><div>Voir mon niveau</div></button>
      </div>`;
    afficher(html, {retour:false});
  }catch(e){
    afficher(`<div class="carte"><h2>🤖 Bilan</h2><div class="bandeaux">⚠️ ${echapper(e.message)}</div><button class="btn" onclick="ouvrirTuteur()">🔁 Réessayer</button></div>`, {retour:false});
  }
}
