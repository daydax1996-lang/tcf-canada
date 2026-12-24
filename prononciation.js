/* =========================================================
   AZURE PRONUNCIATION ASSESSMENT (évaluation de la prononciation)
   Entrée : audio (WAV PCM 16 kHz mono, ≤ 30 s) + texte de référence
   Sortie : précision par phonème/mot, fluidité, prosodie, complétude
   Utilisé pour la partie « Examen blanc » / « Oral » quand la clé est dispo.
   ========================================================= */

function azureDispo(){
  const viaProxy = (typeof DEEPSEEK_PROXY !== "undefined" && DEEPSEEK_PROXY && DEEPSEEK_PROXY.indexOf("http") === 0);
  return viaProxy || (typeof AZURE_SPEECH_KEY !== "undefined" && AZURE_SPEECH_KEY && typeof AZURE_SPEECH_REGION !== "undefined" && AZURE_SPEECH_REGION);
}

/* Conversion WebM/OPUS (MediaRecorder) → WAV PCM 16 kHz mono via AudioContext */
async function blobVersWav16k(blob){
  const ab = await blob.arrayBuffer();
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const buf = await ctx.decodeAudioData(ab);
  ctx.close();
  // ré-échantillonnage à 16 kHz mono
  const targetRate = 16000;
  const offline = new OfflineAudioContext(1, Math.ceil(buf.duration * targetRate), targetRate);
  const src = offline.createBufferSource();
  src.buffer = buf;
  src.connect(offline.destination);
  src.start();
  const rendered = await offline.startRendering();
  const data = rendered.getChannelData(0);
  const out = new Int16Array(data.length);
  for(let i=0;i<data.length;i++){
    const s = Math.max(-1, Math.min(1, data[i]));
    out[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
  }
  // WAV header 44 octets
  const bufOut = new ArrayBuffer(44 + out.length*2);
  const dv = new DataView(bufOut);
  const w = (o, s) => { for(let i=0;i<s.length;i++) dv.setUint8(o+i, s.charCodeAt(i)); };
  w(0,"RIFF"); dv.setUint32(4, 36 + out.length*2, true); w(8,"WAVE"); w(12,"fmt ");
  dv.setUint32(16,16,true); dv.setUint16(20,1,true); dv.setUint16(22,1,true);
  dv.setUint32(24,targetRate,true); dv.setUint32(28,targetRate*2,true);
  dv.setUint16(32,2,true); dv.setUint16(34,16,true); w(36,"data");
  dv.setUint32(40, out.length*2, true);
  new Int16Array(bufOut, 44).set(out);
  return new Blob([bufOut], { type:"audio/wav" });
}

/* Appel REST Azure Pronunciation Assessment */
async function evaluerPrononciation(audioBlob, texteReference, locale){
  if(!azureDispo()) throw new Error("Azure Speech non configuré (config.js → AZURE_SPEECH_KEY, AZURE_SPEECH_REGION).");
  const wav = await blobVersWav16k(audioBlob);
  const params = {
    ReferenceText: texteReference,
    GradingSystem: "HundredMark",
    Granularity: "Phoneme",
    Dimension: "Comprehensive",
    EnableMiscue: "True",
    EnableProsodyAssessment: "True"
  };
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(params))));
  const viaProxy = (typeof DEEPSEEK_PROXY !== "undefined" && DEEPSEEK_PROXY && DEEPSEEK_PROXY.indexOf("http") === 0);
  const url = viaProxy
    ? DEEPSEEK_PROXY.replace(/\/+$/, "") + "/azure?language=" + encodeURIComponent(locale || "fr-FR") + "&format=detailed"
    : "https://" + AZURE_SPEECH_REGION + ".stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=" + (locale || "fr-FR") + "&format=detailed";
  const headers = viaProxy ? proxyEntetes({
    "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000",
    "Accept": "application/json",
    "Pronunciation-Assessment": b64
  }) : {
    "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000",
    "Accept": "application/json",
    "Pronunciation-Assessment": b64,
    "Ocp-Apim-Subscription-Key": AZURE_SPEECH_KEY
  };
  const r = await fetch(url, { method: "POST", headers, body: wav });
  if(!r.ok){ let d=""; try{ d = await r.text(); }catch(e){} throw new Error("Azure " + r.status + " " + d.slice(0,200)); }
  const out = await r.json();
  if(typeof coutAzure === "function"){
    // durée : on estime à partir du texte (≈ 2,7 mots/seconde)
    const duree = Math.max(10, Math.round((String(texteReference||"").split(/\s+/).length) / 2.7));
    coutAzure(duree);
  }
  return out;
}

/* Affichage compact des résultats de prononciation */
function rendrePrononciation(res){
  const nb = res.NBest && res.NBest[0];
  if(!nb) return `<div class="bandeaux">⚠️ Aucun résultat de prononciation (Reconnaissance : ${echapper(res.RecognitionStatus||"?")}).</div>`;
  const acc = Math.round(nb.AccuracyScore ?? 0);
  const flu = Math.round(nb.FluencyScore ?? 0);
  const pro = (typeof nb.ProsodyScore === "number") ? Math.round(nb.ProsodyScore) : 0;
  const com = Math.round(nb.CompletenessScore ?? 0);
  const pron = Math.round(nb.PronScore ?? 0);
  const words = (nb.Words || []).filter(w=>w.Word);
  const hasPro = (typeof nb.ProsodyScore === "number");
  return `
    <div class="carte" style="border:2px solid var(--bleu2)">
      <h2>🗣️ Prononciation — Azure Speech</h2>
      <p class="intro">Score global de prononciation : <b>${pron}/100</b></p>
      <table>
        <tr><td>🎯 Précision</td><td><b>${acc}/100</b></td></tr>
        <tr><td>🌊 Fluidité</td><td><b>${flu}/100</b></td></tr>
        <tr><td>🎵 Prosodie</td><td>${hasPro ? "<b>"+pro+"/100</b>" : "<span class='petit-texte'>non incluse en F0</span>"}</td></tr>
        <tr><td>✅ Complétude</td><td><b>${com}/100</b></td></tr>
      </table>
      ${words.length ? `<h3 style="margin-top:12px">Mots à améliorer</h3>
      <div class="ligne" style="flex-wrap:wrap">${words.filter(w=>w && w.PronunciationAssessment && w.PronunciationAssessment.AccuracyScore < 70).slice(0,12).map(w=>`
        <span class="badge ${w.PronunciationAssessment.ErrorType==="Omission"?"":""}" style="background:${w.PronunciationAssessment.ErrorType==="Omission"?"#999":"var(--rouge)"}">${echapper(w.Word)} · ${Math.round(w.PronunciationAssessment.AccuracyScore)}/100${w.PronunciationAssessment.ErrorType==="Omission"?" (non prononcé)":""}</span>`).join("") || "<span class='ok-txt'>Aucun mot en dessous de 70/100 👏</span>"}</div>` : ""}
      <p class="petit-texte" style="margin-top:8px">Évaluation de la prononciation par Azure Speech (phonèmes, fluidité, prosodie). Méthode scriptée : compare l'audio au texte.</p>
    </div>`;
}
