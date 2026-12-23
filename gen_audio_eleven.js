/* =========================================================
   Script de génération des MP3 CO avec ElevenLabs — voix variées
   À lancer :  node gen_audio_eleven.js
   - lit la clé dans config.js (ELEVEN_KEY)
   - lit les questions CO de bank.js / bank_more.js / index.html
   - choisit une voix selon la question (accent / genre / type),
     en priorité les voix de la bibliothèque "Voice Library"
   - écrit audio/coX.mp3 ; relançable (saute les fichiers présents)
   ========================================================= */
const fs = require("fs");
const path = require("path");
const https = require("https");

const DIR = __dirname;
const AUDIO_DIR = path.join(DIR, "audio");

const cfg = fs.readFileSync(path.join(DIR, "config.js"), "utf8");
const mk = cfg.match(/ELEVEN_KEY\s*=\s*"([^"]*)"/);
const KEY = mk ? mk[1] : "";
if (!KEY) { console.error("ELEVEN_KEY manquante dans config.js"); process.exit(1); }

/* --- extraction des questions --- */
function extraire(file, out) {
  const src = fs.readFileSync(path.join(DIR, file), "utf8");
  const re = /id\s*:\s*"(co[A-Za-z0-9]+)"[\s\S]*?transcription\s*:\s*"((?:[^"\\]|\\.)*)"/g;
  let mm;
  while ((mm = re.exec(src)) !== null) {
    if (out.find(q => q.id === mm[1])) continue;
    const tr = mm[2].replace(/\\"/g, '"').replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
    out.push({ id: mm[1], texte: tr });
  }
}
const questions = [];
extraire("bank.js", questions);
extraire("bank_more.js", questions);
extraire("bank_img.js", questions);   // coImg1..6 (questions CO avec image)
extraire("index.html", questions);

/* --- voix (Voice Library, FR) ---
   q = Québec · f = France (parisien) · a = Afrique · b = Belgique */
const VOIX = {
  q_h: "I2b9d2szfgVOYJW1iU95",  // Jean – Quebec Narrator
  q_h2: "AfA4MIwr090Bo8nXuLcY", // Marcelin – Québec
  f_h: "DnpvLA8hJmDqHD1WmhWl",  // Étienne – Crisp French News Anchor
  f_h2: "Plzju78RSY0L8LE5GEyH", // Basile – Smiling & Natural
  f_f: "gYEngZYxPgrB1ufjgolm",  // Mélinda – French Storyteller
  a_h: "Lh7TnIXqMEb0Y9PSWvyX",  // Seny – Confident
  a_f: "bm5UYAmfvpfXV2BVwCRY",  // Aissatou – Lively and Genuine
  b_h: "GEAgEbmb7S3vReLnoncG"   // Papamika – Podcast (belge)
};

/* Choix de la voix : on alterne pour varier, avec des thèmes cohérents */
function choisirVoix(q, idx) {
  const t = q.texte.toLowerCase();
  // dialogues / situations québécoises
  if (/québec|montréal|québecois|tu as un message|salut/.test(t) && /québec|montréal|tu|salut/.test(t)) return VOIX.q_h;
  // messages de type téléphone / annonce : voix France
  if (idx % 7 === 0) return VOIX.q_h;      // 1 question sur 7 en québécois
  if (idx % 7 === 3) return VOIX.a_h;      // 1 sur 7 accent africain
  if (idx % 7 === 5) return VOIX.f_f;      // 1 sur 7 voix féminine
  if (idx % 7 === 6) return VOIX.b_h;      // 1 sur 7 accent belge
  if (idx % 2 === 0) return VOIX.f_h;
  return VOIX.f_h2;
}

const MODELE = process.env.ELEVEN_MODEL || "eleven_multilingual_v2";

function tts(texte, voix) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      text: texte, model_id: MODELE,
      voice_settings: { stability: 0.5, similarity_boost: 0.75 }
    });
    const req = https.request({
      hostname: "api.elevenlabs.io",
      path: "/v1/text-to-speech/" + voix + "?output_format=mp3_44100_128",
      method: "POST",
      headers: { "xi-api-key": KEY, "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) },
      timeout: 90000
    }, res => {
      const chunks = [];
      res.on("data", c => chunks.push(c));
      res.on("end", () => {
        const buf = Buffer.concat(chunks);
        if (res.statusCode === 200) resolve(buf);
        else reject(new Error("HTTP " + res.statusCode + " " + buf.toString().slice(0, 160)));
      });
    });
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.write(body); req.end();
  });
}

(async () => {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  let ok = 0, ko = 0;
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const fichier = path.join(AUDIO_DIR, q.id + ".mp3");
    const voix = choisirVoix(q, i);
    if (process.env.REGENERER !== "1" && fs.existsSync(fichier) && fs.statSync(fichier).size > 2000) { ok++; continue; }
    let essais = 0;
    while (essais < 2) {
      try {
        const buf = await tts(q.texte, voix);
        fs.writeFileSync(fichier, buf);
        ok++;
        console.log("✅", q.id, "voix=" + voix, buf.length + "o");
        break;
      } catch (e) {
        essais++;
        if (essais >= 2) { ko++; console.log("❌", q.id, e.message); }
        else await new Promise(r => setTimeout(r, 2000));
      }
    }
    await new Promise(r => setTimeout(r, 900));
  }
  console.log("Terminé :", ok, "ok,", ko, "échecs");
})();
