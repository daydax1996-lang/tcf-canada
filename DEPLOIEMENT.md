# Déploiement — lien partageable (Cloudflare Pages + GitHub)

Objectif : obtenir une URL publique `https://tcf-canada.pages.dev` (ou ton nom), mise à jour
à chaque `git push`, gratuite et illimitée en trafic statique.

## Étape 1 — Créer le dépôt GitHub

1. Va sur https://github.com/new
2. **Repository name** : `tcf-canada`
3. Public ou Private : **Private** (plus propre ; Cloudflare Pages y accède avec ton compte)
   ou Public (aucune restriction sur Cloudflare Pages).
4. Ne coche rien (pas de README, .gitignore ou licence). → **Create repository**.

## Étape 2 — Pousser le dossier dans le dépôt

Dans le dossier `07. TCF Canada`, ouvre un terminal PowerShell et lance :

```powershell
git init
git add .
git commit -m "TCF Canada - v1"
git branch -M main
git remote add origin https://github.com/TON-COMPTE/tcf-canada.git
git push -u origin main
```

(La première fois, Git demande de se connecter : une fenêtre GitHub s'ouvre → autorise.)

> `.gitignore` exclut déjà `design/` et `.playwright-mcp/` (inutiles au site).
> `config.js` (avec tes clés) est inclus : c'est voulu pour que l'app fonctionne.

## Étape 3 — Cloudflare Pages → connecter le dépôt

1. https://dash.cloudflare.com → **Workers & Pages** → **Create** → onglet **Pages** → **Connect to Git**
2. Autorise GitHub, choisis le dépôt **tcf-canada**
3. Réglages du build :
   - **Framework preset** : `None`
   - **Build command** : *(vide)*
   - **Build output directory** : `/`
4. **Save and Deploy** → attends ~30 s → tu as l'URL `https://tcf-canada.pages.dev`

## Étape 4 — Mises à jour

```powershell
git add .
git commit -m "maj"
git push
```
Cloudflare redéploie automatiquement en ~30 s.

## Vérifier après le déploiement

- la page d'accueil s'ouvre, les 4 onglets fonctionnent ;
- un audio CO se joue (ex. Compréhension orale → question 1) ;
- « Mon objectif » s'ouvre, la date se met à jour ;
- la synchro Google Sheet : Réglages → « Synchroniser maintenant » → « Synchronisé ✓ ».

## Notes

- Le dossier `audio/` (≈ 9 Mo, 57 mp3) est inclus et servi tel quel (limite Cloudflare : 25 Mo/fichier, 20 000 fichiers).
- Si tu préfères une URL sur `github.io`, il suffit d'activer **Settings → Pages → Deploy from branch → main /(root)** dans le dépôt (ne pas utiliser les deux en même temps).
- Les clés API sont dans `config.js` : toute personne qui a le lien peut les lire. Ne publie pas le lien publiquement.
