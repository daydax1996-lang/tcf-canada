# TCF Canada — Mon entraînement (usage personnel, hors ligne)

Ouvrir `index.html` dans Chrome/Edge. Aucune installation, aucun compte, données dans le localStorage du navigateur.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'application (interface + moteur + quiz + EE + diagnostic + carnet + KPI) |
| `bank.js`, `bank_more.js` | Banque statique : 52 CE + 41 CO (niveaux 1–6, A1→C2) |
| `bank_img.js` | Questions avec **image** : 7 CE (panneaux, affiches, annonce, note) + 2 CO (image + 4 propositions) |
| `images/` | Les images SVG des questions visual (panneaux, affiches, annonces…) |
| `ai_bank.js` | Génération IA (DeepSeek) + critères TCF + suppression |
| `history.js` | Historique, révisions, KPI de préparation |
| `oral.js` | Expression orale : 3 tâches, micro → Whisper (Groq) → évaluation (DeepSeek) |
| `authentic.js` | Documents authentiques (YouTube / Radio-Canada / RFI) par niveau |
| `guide.js` | Guide du premier utilisateur |
| `tuteur.js` | Tuteur oral temps réel : Gemini Live (WebSocket) — conversation vocale, barge-in, bilan |
| `prononciation.js` | Azure Pronunciation Assessment (phonèmes / fluidité / complétude) |
| `config.js` | Clés API (DeepSeek, Groq, ElevenLabs, Azure, Gemini) — à ne pas publier |
| `README.md` | Ce fichier |

## Clés API (config.js)

- `DEEPSEEK_KEY` — correction EE, évaluation EO, génération de questions (obligatoire pour ces fonctions)
- `GROQ_KEY` — transcription audio → texte de l'oral (Whisper large-v3, ~0,111 $/h)
- `ELEVEN_KEY` — vide pour l'instant (voix naturelles MP3, optionnel)

## Parcours recommandé

1. **Guide** (Accueil → Réglages → 🧭 Comment ça marche ?)
2. **Diagnostic** (Examen blanc → 🩺)
3. **Entraînement** CE/CO : mode libre ou chrono, mode adaptatif
4. **Carnet d'erreurs** (rejouer ses erreurs)
5. **Expression écrite** (3 tâches, sujet au hasard) et **Expression orale** (micro → Groq → DeepSeek)
6. **Documents authentiques** (extraits réels classés par niveau)
7. **Examen blanc** chronométré, puis **KPI** et **Mes réponses**

## Points importants

- Audio CO : **41 MP3 ElevenLabs dans `audio/`** (voix variées : québécoises, françaises, africaines, belge). Le lecteur joue le MP3 ; à défaut, il revient à la synthèse vocale du navigateur.
  - Régénérer / changer de voix : `node gen_audio_eleven.js` (nécessite Node). `REGENERER=1` force la réécriture. Les voix se choisissent dans `VOIX` en haut du script.
  - Le dossier `audio/` doit rester à côté de `index.html`.
- Les documents authentiques ouvrent la vidéo dans un nouvel onglet à l'horodatage choisi ; usage strictement personnel.
- Les questions générées par IA ne sont pas relues : l'explication est affichée, et on peut les supprimer.
- L'estimation NCLC / CECRL est indicative (grilles officielles /20 → CECRL → NCLC pour l'EO).

## Sécurité

Pour un usage privé local uniquement. Ne jamais publier le dossier (les clés sont dedans).
