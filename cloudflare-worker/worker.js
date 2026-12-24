/* =========================================================
   Proxy DeepSeek — Cloudflare Worker
   La clé DeepSeek n'est PLUS dans le site : elle vit dans une
   variable secrète Cloudflare (DEEPSEEK_KEY).

   Déploiement : voir cloudflare-worker/README.md
   ========================================================= */

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";

// Origines autorisées à appeler le proxy (le site + tests locaux)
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

function cors(req){
  const o = req.headers.get("Origin") || "";
  // "*" accepté ici : le proxy ne stocke rien et ne renvoie que la réponse DeepSeek.
  // Pour verrouiller, remplacer par : ORIGINES_OK.includes(o) ? o : ORIGINES_OK[0]
  const h = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400"
  };
  return h;
}

export default {
  async fetch(req, env){
    const h = cors(req);
    if(req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    if(req.method !== "POST") return new Response(JSON.stringify({ error: { message: "POST only" } }), { status: 405, headers: h });
    if(!env.DEEPSEEK_KEY) return new Response(JSON.stringify({ error: { message: "DEEPSEEK_KEY non configurée sur le Worker" } }), { status: 500, headers: h });

    let corps;
    try { corps = await req.text(); } catch(e){ return new Response(JSON.stringify({ error: { message: "corps illisible" } }), { status: 400, headers: h }); }

    // Garde-fou : limiter la taille et n'accepter que le modèle deepseek-flash
    if(corps.length > 200000) return new Response(JSON.stringify({ error: { message: "requête trop grande" } }), { status: 413, headers: h });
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
    const out = await r.text();
    return new Response(out, { status: r.status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8" }, h) });
  }
};
