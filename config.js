// config.js — configuration du site TCF Canada
//
// Les clés API (DeepSeek, Groq, Azure, Gemini) ne sont PAS dans ce fichier :
// elles vivent dans le Worker Cloudflare (secrets chiffrés) — voir cloudflare-worker/README.md.
// Tous les appels IA passent par le Worker, qui ajoute la clé côté Cloudflare.

// Proxy API (Cloudflare Worker) — routes : / (DeepSeek), /groq, /azure, /gemini (WebSocket)
const DEEPSEEK_PROXY = "https://tcf-proxy.daydax1996.workers.dev";

// Jeton du Worker (secret partagé — ce n'est pas une clé API : il ne donne accès qu'au Worker,
// et uniquement depuis ce site). En cas de fuite : npx wrangler secret put TCF_TOKEN.
const TCF_TOKEN = "FnWpMHmZWpmBx_bsmpTHoDCK3jKUcKu8";

// Clés en direct : vides pour le site en ligne (utiles seulement pour un usage hors ligne).
const DEEPSEEK_KEY = "";
const GROQ_KEY = "";
const AZURE_SPEECH_KEY = "";
const AZURE_SPEECH_REGION = "";
const GEMINI_KEY = "";

// Jeton du relais Gemini Live (secret partagé avec le Worker — pas la clé Gemini).
const GEMINI_TOKEN = "k6BeBscTGCRkAzMNzMYr_3o-UTt0EPRr";

// ElevenLabs — uniquement pour régénérer les MP3 en local (gen_audio_eleven.js) ; inutile en ligne.
const ELEVEN_KEY = "";

// Google Apps Script (synchronisation Google Sheet) — voir google-apps-script.gs
// URL du déploiement « Application web » (…/exec)
const SHEET_URL = "https://script.google.com/macros/s/AKfycbzRmwVFmbSOXIHJ3a4Y64GBUPs4AaltY685RNjHR2cdog3bAl1FDZ3hVddAsZQCWSQN/exec";