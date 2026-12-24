# Proxy DeepSeek (Cloudflare Worker) — 5 min

But : la clé DeepSeek n'est plus jamais dans `config.js` (donc plus dans GitHub ni dans le site).
Le navigateur appelle le Worker (`/deepseek`), et le Worker ajoute la clé côté Cloudflare.

## 1. Publié le Worker

Dans un terminal, dans le dossier `cloudflare-worker/` :

```powershell
cd "C:\Users\daew2\Documents\01. Side Prods\07. TCF Canada\cloudflare-worker"
npx wrangler login          # ouvre le navigateur → autorise ton compte Cloudflare
npx wrangler deploy         # donne une URL du type https://tcf-proxy.<ton-compte>.workers.dev
npx wrangler secret put DEEPSEEK_KEY
#   → colle la clé sk-7f21…  (elle est chiffrée, jamais visible dans le code)
```

## 2. Brancher l'app dessus

Dans `config.js` (en haut) :

```js
const DEEPSEEK_PROXY = "https://tcf-proxy.<ton-compte>.workers.dev";
const DEEPSEEK_KEY = "";   // plus de clé dans le code !
```

`index.html`, `oral.js` et `ai_bank.js` détectent automatiquement le proxy :
- si `DEEPSEEK_PROXY` est renseigné → les appels passent par le Worker (sans clé côté navigateur) ;
- sinon → comportement actuel (clé locale dans `config.js`, pour le fichier ouvert en local hors ligne).

## 3. Vérifier

```powershell
curl -X POST "https://tcf-proxy.<ton-compte>.workers.dev" ^
  -H "Content-Type: application/json" ^
  -d "{\"model\":\"deepseek-flash\",\"messages\":[{\"role\":\"user\",\"content\":\"Reponds: OK\"}],\"max_tokens\":10,\"thinking\":{\"type\":\"disabled\"}}"
```
→ doit répondre `{"choices":[...]}` sans aucune clé dans la commande.

## Sécurité

- La clé ne quitte pas Cloudflare : personne ne la voit dans le site, dans GitHub, ni dans le network du navigateur.
- Pour verrouiller l'accès au seul site : dans `worker.js`, remplacer `"Access-Control-Allow-Origin": "*"` par `ORIGINES_OK.includes(o) ? o : "https://tcf-canada-ey3.pages.dev"`.
- En cas de fuite suspectée : `npx wrangler secret put DEEPSEEK_KEY` avec une nouvelle clé → mise à jour instantanée, sans redéploiement du site.
- Les autres clés (Groq, Gemini, Azure) restent dans `config.js` tant qu'elles ne passent pas, elles aussi, par un Worker (même principe possible : un Worker par API).
