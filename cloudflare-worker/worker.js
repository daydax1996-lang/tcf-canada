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

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Pronunciation-Assessment, Accept",
  "Access-Control-Max-Age": "86400"
};

function json(status, obj){
  return new Response(JSON.stringify(obj), { status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8" }, CORS) });
}

export default {
  async fetch(req, env){
    if(req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if(req.method !== "POST") return json(405, { error: { message: "POST only" } });

    const path = new URL(req.url).pathname.replace(/\/+$/, "") || "/";
    try {
      if(path === "/groq") return await proxyGroq(req, env);
      if(path === "/azure") return await proxyAzure(req, env);
      if(path === "/" || path === "/deepseek") return await proxyDeepseek(req, env);
      return json(404, { error: { message: "route inconnue : " + path } });
    } catch(e) {
      return json(500, { error: { message: String(e && e.message || e) } });
    }
  }
};

/* ---------------- DeepSeek ---------------- */
async function proxyDeepseek(req, env){
  if(!env.DEEPSEEK_KEY) return json(500, { error: { message: "DEEPSEEK_KEY non configurée sur le Worker" } });
  let corps = await req.text();
  if(corps.length > 200000) return json(413, { error: { message: "requête trop grande" } });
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
  return new Response(await r.text(), { status: r.status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8" }, CORS) });
}

/* ---------------- Groq (Whisper transcription) ---------------- */
async function proxyGroq(req, env){
  if(!env.GROQ_KEY) return json(500, { error: { message: "GROQ_KEY non configurée sur le Worker" } });
  const ct = req.headers.get("Content-Type") || "";
  const corps = await req.arrayBuffer();
  if(corps.byteLength > 25 * 1024 * 1024) return json(413, { error: { message: "audio trop volumineux (25 Mo max)" } });
  const r = await fetch(GROQ_URL, {
    method: "POST",
    headers: { "Authorization": "Bearer " + env.GROQ_KEY, "Content-Type": ct },
    body: corps
  });
  return new Response(await r.text(), { status: r.status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8" }, CORS) });
}

/* ---------------- Azure Speech (Pronunciation Assessment) ---------------- */
async function proxyAzure(req, env){
  if(!env.AZURE_SPEECH_KEY) return json(500, { error: { message: "AZURE_SPEECH_KEY non configurée sur le Worker" } });
  const qs = new URL(req.url).searchParams;
  const locale = qs.get("language") || "fr-FR";
  const format = qs.get("format") || "detailed";
  const corps = await req.arrayBuffer();
  if(corps.byteLength > 5 * 1024 * 1024) return json(413, { error: { message: "audio trop volumineux (5 Mo max)" } });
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
  return new Response(await r.text(), { status: r.status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8" }, CORS) });
}
