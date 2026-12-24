# Proxy API (Cloudflare Worker) — TCF Canada

Toutes les clés API vivent dans des **secrets chiffrés Cloudflare** (jamais dans le site, jamais dans GitHub).

Routes du Worker `https://tcf-proxy.daydax1996.workers.dev` :

| Route | Usage | Secrets |
|---|---|---|
| `/` (ou `/deepseek`) | DeepSeek : correction EE, évaluation EO, génération | `DEEPSEEK_KEY` |
| `/groq` | Groq Whisper (transcription oral) | `GROQ_KEY` |
| `/azure` | Azure Speech (prononciation) | `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION` |
| `/gemini?t=<jeton>` (WebSocket) | Gemini Live (tuteur oral) | `GEMINI_KEY`, `GEMINI_TOKEN` |

Le Worker **n'accepte que l'origine du site** (`https://tcf-canada-ey3.pages.dev`, liste `ORIGINES_OK` dans `worker.js`) : un appel depuis un autre site ou sans `Origin` reçoit `403`.

## Changer une clé (sans toucher au site ni à GitHub)

```powershell
cd "C:\Users\daew2\Documents\01. Side Prods\07. TCF Canada\cloudflare-worker"
npx wrangler secret put DEEPSEEK_KEY     # coller la NOUVELLE clé au prompt
```

Instantane : le Worker l'utilise tout de suite. Ensuite **révoque l'ancienne clé** sur le site du fournisseur.

> ⚠️ Ne jamais remettre une clé dans `config.js` (ni dans un fichier du dépôt) :
> GitHub conserve l'historique, même après suppression d'un fichier, et des robots scannent
> les dépôts publics. Toute clé commitée doit être considérée comme compromise.

## Redéployer le Worker après modification de `worker.js`

```powershell
npx wrangler deploy
```
