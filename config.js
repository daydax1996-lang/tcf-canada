// config.js — clé API PERSONNELLE (ne jamais publier ce fichier)
// 1) Créez une clé sur https://platform.deepseek.com  (format sk-...)
// 2) Collez-la ci-dessous, remplacez les guillemets vides par la clé, enregistrez.
// 3) Rechargez index.html (F5). La correction IA sera active.
// Clé DeepSeek : elle vit maintenant dans le Worker Cloudflare (secret chiffré),
// plus dans ce fichier. Laisser vide pour le site en ligne.
const DEEPSEEK_KEY = "";

// Proxy DeepSeek (Cloudflare Worker) — voir cloudflare-worker/README.md
// Tous les appels IA passent par ce Worker, qui ajoute la clé côté Cloudflare.
const DEEPSEEK_PROXY = "https://tcf-proxy.daydax1996.workers.dev";

// Groq (transcription audio → texte, modèles Whisper) — https://console.groq.com
const GROQ_KEY = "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";

// ElevenLabs (voix naturelles pour les MP3 de la banque CO) — https://elevenlabs.io
// Laisser vide si non utilisé.
const ELEVEN_KEY = "sk_49cc55700f2c5008de93612592b05130079b062373b19bab";

// Azure Speech — Pronunciation Assessment (notes phonème / fluidité / prosodie) — https://portal.azure.com
// Créer une ressource "Speech" (ou "Azure AI services"), puis coller la clé et la région (ex: "canadacentral").
const AZURE_SPEECH_KEY = "6ejCMcgSTALcZBvJZSmBrQ4BOlilRvDMd6ujEbjMWwKqXk8g5f40JQQJ99CLACBsN54XJ3w3AAAYACOGjr3a";
const AZURE_SPEECH_REGION = "canadacentral";

// Gemini API (Google AI Studio) — tuteur oral temps réel (Gemini Live) + analysis audio.
// Clé à créer sur https://aistudio.google.com/apikey
const GEMINI_KEY = "AQ.Ab8RN6LHXR1S4mNe4x7OOieTxogluVFfM8CrrLw1SAY35icjTg";

// Google Apps Script (synchronisation Google Sheet) — voir google-apps-script.gs
// Coller l'URL du déploiement « Application web » (…/exec)
const SHEET_URL = "https://script.google.com/macros/s/AKfycbzRmwVFmbSOXIHJ3a4Y64GBUPs4AaltY685RNjHR2cdog3bAl1FDZ3hVddAsZQCWSQN/exec";
