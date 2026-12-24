// config.js — configuration du site TCF Canada
//
// Les clés API (DeepSeek, Groq, Azure) ne sont PLUS dans ce fichier :
// elles vivent dans le Worker Cloudflare (secrets chiffrés) — voir cloudflare-worker/README.md.
// Tous les appels IA passent par le Worker, qui ajoute la clé côté Cloudflare.

// Proxy API (Cloudflare Worker) — routes : / (DeepSeek), /groq, /azure
const DEEPSEEK_PROXY = "https://tcf-proxy.daydax1996.workers.dev";

// Clés en direct : vides pour le site en ligne. Utiles uniquement pour un usage hors ligne (fichier local).
const DEEPSEEK_KEY = "";
const GROQ_KEY = "";
const AZURE_SPEECH_KEY = "";
const AZURE_SPEECH_REGION = "";

// Gemini API (Google AI Studio) — tuteur oral temps réel (Gemini Live, WebSocket).
// Seule clé encore côté navigateur : à créer sur https://aistudio.google.com/apikey
// (ou passer par Cloudflare Access pour la masquer aussi).
const GEMINI_KEY = "AQ.Ab8RN6LHXR1S4mNe4x7OOieTxogluVFfM8CrrLw1SAY35icjTg";

// ElevenLabs — uniquement pour régénérer les MP3 en local (gen_audio_eleven.js) ; inutile en ligne.
const ELEVEN_KEY = "";

// Google Apps Script (synchronisation Google Sheet) — voir google-apps-script.gs
// URL du déploiement « Application web » (…/exec)
const SHEET_URL = "https://script.google.com/macros/s/AKfycbzRmwVFmbSOXIHJ3a4Y64GBUPs4AaltY685RNjHR2cdog3bAl1FDZ3hVddAsZQCWSQN/exec";
