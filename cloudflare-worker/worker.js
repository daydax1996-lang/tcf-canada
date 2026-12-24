/* =========================================================
   Proxy API — Cloudflare Worker (TCF Canada)
   Les clés ne sont PLUS dans le site : elles vivent dans des
   variables secrètes Cloudflare (chiffrées).

   Routes (POST) :
     /            ou /deepseek  → DeepSeek (secret DEEPSEEK_KEY)
     /groq        → Groq Whisper transcription (secret GROQ_KEY)
     /azure       → Azure Speech Pronunciation (secrets AZURE_SPEECH_KEY, AZURE_SPEECH_REGION)

   Gemini Live (WebSocket) n'est pas proxyfié ici : voir README
   (Cloudflare Access ou garde la clé Gemini en direct).

   Déploiement : voir cloudflare-worker/README.md
   ========================================================= */

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
const GROQ_URL = "https://api.groq.com/openai/v1/audio/transcriptions";

// Origines autorisées (le site + tests locaux). Tout le reste est refusé.
const ORIGINES_OK = [
  "https://tcf-canada-ey3.pages.dev",
  "http://localhost:8765",
  "http://127.0.0.1:8765",
  "http://localhost:8770",
  "http://localhost:8771",
  "http://localhost:8772",
  "http://localhost:8773",
  "http://localhost:8774"
];
const ORIGINE_DEFAUT = ORIGINES_OK[0];
function origine(req){
  const o = req.headers.get("Origin") || "";
  return ORIGINES_OK.includes(o) ? o : null;
}

function json(status, obj, req){
  const cors = req && origine(req) ? { "Access-Control-Allow-Origin": origine(req), "Vary": "Origin" } : {};
  return new Response(JSON.stringify(obj), { status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8" }, cors) });
}

const GEMINI_WS = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent";

export default {
  async fetch(req, env){
    const path = new URL(req.url).pathname.replace(/\/+$/, "") || "/";

    // Gemini Live (WebSocket) : GET avec Upgrade websocket + jeton secret
    if(path === "/gemini"){
      if((req.headers.get("Upgrade") || "").toLowerCase() === "websocket") {
        return proxyGeminiWS(req, env);
      }
      return json(426, { error: { message: "WebSocket requis" } }, req);
    }

    if(req.method === "OPTIONS"){
      const o = origine(req);
      if(!o) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: {
        "Access-Control-Allow-Origin": o, "Vary": "Origin",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Pronunciation-Assessment, Accept, x-tcf-token",
        "Access-Control-Max-Age": "86400"
      }});
    }
    if(req.method !== "POST") return json(405, { error: { message: "POST only" } }, req);

    // Garde : seule l'application est autorisée à appeler le Worker.
    // - Origin (envoyé par le navigateur) doit être le site ;
    // - jeton secret (header x-tcf-token) : un client tiers peut falsifier Origin,
    //   mais pas deviner le jeton (stocké dans le site, pas dans ce Worker).
    const o = origine(req);
    if(!o) return json(403, { error: { message: "origine non autorisée" } }, req);
    const jeton = req.headers.get("x-tcf-token") || "";
    if(!env.TCF_TOKEN || jeton !== env.TCF_TOKEN) return json(403, { error: { message: "jeton invalide" } }, req);

    try {
      if(path === "/groq") return await proxyGroq(req, env, o);
      if(path === "/azure") return await proxyAzure(req, env, o);
      if(path === "/" || path === "/deepseek") return await proxyDeepseek(req, env, o);
      return json(404, { error: { message: "route inconnue : " + path } }, req);
    } catch(e) {
      return json(500, { error: { message: String(e && e.message || e) } }, req);
    }
  }
};

/* ---------------- Gemini Live : relais WebSocket ----------------
   Le navigateur ouvre wss://<worker>/gemini?t=<jeton>
   Le Worker vérifie le jeton (secret GEMINI_TOKEN), puis relaie vers Gemini
   avec la vraie clé (secret GEMINI_KEY) côté Cloudflare. */
async function proxyGeminiWS(req, env){
  if(!env.GEMINI_KEY || !env.GEMINI_TOKEN) return json(500, { error: { message: "GEMINI_KEY / GEMINI_TOKEN non configurés sur le Worker" } });
  const t = new URL(req.url).searchParams.get("t") || "";
  if(t !== env.GEMINI_TOKEN) return json(403, { error: { message: "jeton invalide" } });

  // 1) WS côté navigateur (côté serveur Cloudflare)
  const pair = new WebSocketPair();
  const [client, serveur] = Object.values(pair);
  serveur.accept();

  let cible = null, ferme = false, fileCible = [];
  const fermer = (code, raison)=>{ if(ferme) return; ferme = true; try{ serveur.close(code || 1000, raison || ""); }catch(e){} try{ if(cible) cible.close(); }catch(e){} };

  // 2) Envoi vers Gemini : le WS sortant peut refuser send() pendant ~100 ms après création
  //    → on réessaie toutes les 50 ms jusqu'à acceptation.
  const envoyer = (donnees)=>{
    let essais = 0;
    const t = setInterval(()=>{
      essais++;
      try{ cible.send(donnees); clearInterval(t); }
      catch(e){ if(essais > 100) clearInterval(t); }
    }, 50);
  };
  serveur.addEventListener("message", (ev)=>{
    if(cible) envoyer(ev.data); else fileCible.push(ev.data);
  });
  serveur.addEventListener("close", ()=> fermer());
  serveur.addEventListener("error", ()=> fermer());

  // 3) WS sortant vers Gemini, avec la clé secrète côté Cloudflare
  try {
    cible = new WebSocket(GEMINI_WS + "?key=" + encodeURIComponent(env.GEMINI_KEY));
    cible.addEventListener("message", (ev)=>{ try{ serveur.send(ev.data); }catch(e){} });
    cible.addEventListener("close", (ev)=>{ fermer(ev.code || 1000, ev.reason || ""); });
    cible.addEventListener("error", ()=>{ fermer(1011, "Gemini indisponible"); });
    cible.addEventListener("open", ()=>{ while(fileCible.length) envoyer(fileCible.shift()); });
  } catch(e) {
    fermer(1011, "Connexion Gemini impossible");
  }

  return new Response(null, { status: 101, webSocket: client });
}

/* ---------------- DeepSeek ---------------- */
async function proxyDeepseek(req, env, o){
  if(!env.DEEPSEEK_KEY) return json(500, { error: { message: "DEEPSEEK_KEY non configurée sur le Worker" } }, req);
  let corps = await req.text();
  if(corps.length > 200000) return json(413, { error: { message: "requête trop grande" } }, req);
  try{
    const j = JSON.parse(corps);
    if(j.model && j.model !== "deepseek-flash") j.model = "deepseek-flash";
    if(j.max_tokens && j.max_tokens > 8000) j.max_tokens = 8000;
    corps = JSON.stringify(j);
  }catch(e){}
  const r = await fetch(DEEPSEEK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + env.DEEPSEEK_KEY },
    body: corps
  });
  return new Response(await r.text(), { status: r.status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": o || ORIGINE_DEFAUT, "Vary": "Origin" }) });
}

/* ---------------- Groq (Whisper transcription) ---------------- */
async function proxyGroq(req, env, o){
  if(!env.GROQ_KEY) return json(500, { error: { message: "GROQ_KEY non configurée sur le Worker" } }, req);
  const ct = req.headers.get("Content-Type") || "";
  const corps = await req.arrayBuffer();
  if(corps.byteLength > 25 * 1024 * 1024) return json(413, { error: { message: "audio trop volumineux (25 Mo max)" } }, req);
  const r = await fetch(GROQ_URL, {
    method: "POST",
    headers: { "Authorization": "Bearer " + env.GROQ_KEY, "Content-Type": ct },
    body: corps
  });
  return new Response(await r.text(), { status: r.status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": o || ORIGINE_DEFAUT, "Vary": "Origin" }) });
}

/* ---------------- Azure Speech (Pronunciation Assessment) ---------------- */
async function proxyAzure(req, env, o){
  if(!env.AZURE_SPEECH_KEY) return json(500, { error: { message: "AZURE_SPEECH_KEY non configurée sur le Worker" } }, req);
  const qs = new URL(req.url).searchParams;
  const locale = qs.get("language") || "fr-FR";
  const format = qs.get("format") || "detailed";
  const corps = await req.arrayBuffer();
  if(corps.byteLength > 5 * 1024 * 1024) return json(413, { error: { message: "audio trop volumineux (5 Mo max)" } }, req);
  const region = env.AZURE_SPEECH_REGION || "canadacentral";
  const url = "https://" + region + ".stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=" + encodeURIComponent(locale) + "&format=" + encodeURIComponent(format);
  const headers = {
    "Ocp-Apim-Subscription-Key": env.AZURE_SPEECH_KEY,
    "Content-Type": req.headers.get("Content-Type") || "audio/wav; codecs=audio/pcm; samplerate=16000",
    "Accept": "application/json"
  };
  const pa = req.headers.get("Pronunciation-Assessment");
  if(pa) headers["Pronunciation-Assessment"] = pa;
  const r = await fetch(url, { method: "POST", headers, body: corps });
  return new Response(await r.text(), { status: r.status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": o || ORIGINE_DEFAUT, "Vary": "Origin" }) });
}
