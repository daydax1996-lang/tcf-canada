// config.js â€” configuration du site TCF Canada
//
// Les clÃ©s API (DeepSeek, Groq, Azure) ne sont PLUS dans ce fichier :
// elles vivent dans le Worker Cloudflare (secrets chiffrÃ©s) â€” voir cloudflare-worker/README.md.
// Tous les appels IA passent par le Worker, qui ajoute la clÃ© cÃ´tÃ© Cloudflare.

// Proxy API (Cloudflare Worker) â€” routes : / (DeepSeek), /groq, /azure
const DEEPSEEK_PROXY = "https://tcf-proxy.daydax1996.workers.dev";

// ClÃ©s en direct : vides pour le site en ligne. Utiles uniquement pour un usage hors ligne (fichier local).
const DEEPSEEK_KEY = "";
const GROQ_KEY = "";
const AZURE_SPEECH_KEY = "";
const AZURE_SPEECH_REGION = "";

// Gemini API (Google AI Studio) â€” tuteur oral temps rÃ©el (Gemini Live, WebSocket).
// Seule clÃ© encore cÃ´tÃ© navigateur : Ã  crÃ©er sur https://aistudio.google.com/apikey
// (ou passer par Cloudflare Access pour la masquer aussi).
const GEMINI_KEY = "";

// Jeton du relais Gemini Live (secret partagé avec le Worker — pas la clé Gemini).
// Seul le Worker connaît la vraie clé (GEMINI_KEY) : le navigateur n'envoie que ce jeton.
const GEMINI_TOKEN = "k6BeBscTGCRkAzMNzMYr_3o-UTt0EPRr";

// ElevenLabs â€” uniquement pour rÃ©gÃ©nÃ©rer les MP3 en local (gen_audio_eleven.js) ; inutile en ligne.
const ELEVEN_KEY = "";

// Google Apps Script (synchronisation Google Sheet) â€” voir google-apps-script.gs
// URL du dÃ©ploiement Â« Application web Â» (â€¦/exec)
const SHEET_URL = "https://script.google.com/macros/s/AKfycbzRmwVFmbSOXIHJ3a4Y64GBUPs4AaltY685RNjHR2cdog3bAl1FDZ3hVddAsZQCWSQN/exec";
