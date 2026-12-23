/* =========================================================
   DOCUMENTS AUTHENTIQUES — épreuve de Compréhension orale
   Vidéos réelles (YouTube / RFI / Radio-Canada) avec timestamp,
   transcription et questions. Usage STRICTEMENT personnel.

   Chaque document :
     id, niveau (1-6), theme, source, titre, chaine,
     youtube (id), start (sec), end (sec),
     accroche (pourquoi ce document est utile),
     transcription (extrait), questions[]
   ========================================================= */

const DOCS_AUTH = [
  {
    id:"auth1", niveau:3, theme:"Immigration / études", source:"YouTube",
    titre:"Expériences Canada — étudier à Montréal (épisode 2)",
    chaine:"Enloja",
    youtube:"ihd92t4RJl2",
    start:34, end:180,
    accroche:"Entretien naturel entre deux jeunes francophones (Congo / Haïti) sur les démarches pour venir étudier au Canada. Débit naturel, voisins sonores typiques des interviews du TCF. Questions sur les étapes du parcours.",
    transcription:"— Yann, il faut dire pour nos amis haïtiens que Yann est un Congolais.\n— Donc, Congo, Haïti, nous sommes des frères. C'est la famille.\n— Yann, t'es venu étudier au Canada, ça fait à peu près huit mois que tu es au Canada. Tu étudies dans le domaine de l'informatique. Est-ce que tu peux nous parler un peu de ton parcours avant de venir au Canada, et par rapport aux démarches administratives, surtout pour obtenir ton permis d'études ?\n— Bon, déjà, dans mon pays, il n'y a pas d'ambassade. Donc ce n'était pas vraiment facile pour moi de m'en sortir. Du coup, j'ai dû faire des recherches et je suis tombé sur des vidéos d'Enloja, et je suis là ici au Canada, et c'était bien.\n[...]\n— Les étapes que j'ai suivies : en premier lieu, j'ai d'abord cherché une école ici à Montréal, parce que je voulais venir à Montréal. Après avoir trouvé une école, j'ai fait une inscription. L'étape qui a suivi mon inscription, c'était la demande du CAQ. Ensuite, j'ai fait la demande du permis d'études au final.\n— Tout ce processus-là, ça t'a pris combien de temps ?\n— Tout ce processus m'a pris environ sept mois, mais cette durée n'est pas pareille pour tout le monde.\n[...]\n— Quand je suis arrivé ici, je suis arrivé en hiver. D'abord le froid qui m'a accueilli, et ce n'était pas facile, parce que je sors d'un pays tropical.",
    questions:[
      {question:"Combien de temps Yann est-il au Canada au moment de l'entretien ?",
       options:["Six mois","Huit mois","Un an","Deux ans"], bonne:1,
       explication:"Yann dit « ça fait à peu près huit mois que tu es au Canada »."},
      {question:"Quelles étapes Yann a-t-il suivies dans l'ordre ?",
       options:["Permis d'études, école, CAQ","École, inscription, CAQ, permis d'études","Inscription, permis d'études, CAQ","CAQ, école, inscription"], bonne:1,
       explication:"« J'ai d'abord cherché une école… une inscription… la demande du CAQ. Ensuite… la demande du permis d'études. »"},
      {question:"Combien de temps le processus a-t-il pris pour Yann ?",
       options:["Environ sept mois","Environ trois mois","Environ un an","Environ deux mois"], bonne:0,
       explication:"« Tout ce processus m'a pris environ sept mois », même s'il précise que la durée varie d'une personne à l'autre."},
      {question:"Qu'est-ce qui a été difficile à son arrivée ?",
       options:["La langue française","Le froid de l'hiver","Le prix des études","L'absence d'amis"], bonne:1,
       explication:"« Je suis arrivé en hiver, d'abord le froid qui m'a accueilli… ce n'était pas facile, parce que je sors d'un pays tropical. »"},
      {question:"Pourquoi Yann n'a-t-il pas pu faire ses démarches simplement dans son pays ?",
       options:["Il n'y avait pas d'ambassade","Les délais étaient trop longs","Il lui manquait un diplôme","Il n'avait pas d'ordinateur"], bonne:0,
       explication:"« Dans mon pays, il n'y a pas d'ambassade. Donc ce n'était pas vraiment facile pour moi de m'en sortir. »"}
    ]
  },
  {
    id:"auth2", niveau:5, theme:"Société / immigration", source:"YouTube",
    titre:"Étudiante internationale à Montréal — parcours et adaptation",
    chaine:"Parlons Canada",
    youtube:"o43ZD1yjlK4",
    start:0, end:60,
    accroche:"Témoignage spontané d'une jeune Française installée à Montréal, avec hésitations et reformulations naturelles. Bon exemple de document authentique au débit courant.",
    transcription:"J'ai 25 ans, je suis venue de France, je suis venue à Montréal… enfin j'ai fait d'abord mes études supérieures en France, puis après ça ne me plaisait plus forcément. Donc j'ai décidé de venir à Montréal. Je pense que j'avais 19, 20 ans, un peu avant le covid. Donc je suis venue à Montréal ; je n'avais aucune attente, je suis venue comme ça. Et puis après j'ai visité les universités et je me suis dit : pourquoi pas venir étudier au Canada ? Du coup, ça fait bientôt six ans que je suis au Canada.",
    questions:[
      {question:"Pourquoi la jeune femme est-elle venue à Montréal au départ ?",
       options:["Pour y suivre des études en France","Par hasard, sans attentes particulières","Pour rejoindre sa famille","C'était après le covid"], bonne:1,
       explication:"« Je n'avais aucune attente, je suis venue comme ça » : elle est venue dans un premier temps sans objectif précis."},
      {question:"Qu'est-ce qui l'a finalement décidée à étudier au Canada ?",
       options:["La visite des universités","Un emploi trouvé sur place","L'inscription d'un ami","Une annonce à la télévision"], bonne:0,
       explication:"« J'ai visité les universités et je me suis dit : pourquoi pas venir étudier au Canada ? »"},
      {question:"Depuis combien de temps est-elle au Canada ?",
       options:["Un an","Trois ans","Bientôt six ans","Dix ans"], bonne:2,
       explication:"« Ça fait bientôt six ans que je suis au Canada. »"}
    ]
  },
  {
    id:"auth3", niveau:4, theme:"Travail / société", source:"Radio-Canada",
    titre:"Journal en français facile (RFI) — extrait",
    chaine:"Français Facile - RFI",
    youtube:"x72SrIDgrxM",
    start:0, end:35,
    accroche:"Extrait court de radio avec transcription officielle sur le site RFI. Débit lent et clair : idéal pour les niveaux B1-B2.",
    transcription:"Apprenez le français avec l'actualité internationale sur notre site. À l'écoute de RFI en direct de Paris, il est 17 h, 16 h temps universel. Lors de votre journal en français facile. Bonjour à toutes et à tous, au sommaire de cette édition… [pour la défense du climat, retrouver le journal en français facile avec son nouvel outil de lecture simultanée de la transcription…]",
    questions:[
      {question:"Où se trouve la radio RFI ?",
       options:["À Montréal","À Bruxelles","À Paris","À Genève"], bonne:2,
       explication:"« À l'écoute de RFI en direct de Paris »."},
      {question:"Quelle heure est-il à la radio au moment de l'annonce ?",
       options:["16 h","17 h","18 h","15 h"], bonne:1,
       explication:"Le présentateur annonce « il est 17 h, 16 h temps universel », puis précise 16 heures temps universel."},
      {question:"Que propose le site pour aider à comprendre ?",
       options:["Une traduction anglaise","La lecture simultanée de la transcription","Un cours particulier","Une application payante"], bonne:1,
       explication:"« Son nouvel outil de lecture simultanée de la transcription » : cela permet de suivre le texte en écoutant."}
    ]
  },
  {
    id:"auth4", niveau:6, theme:"Habitat / société", source:"Radio-Canada",
    titre:"La facture — logements sociaux (HLM) en mauvais état : reportage et interview",
    chaine:"Radio-Canada Info",
    youtube:"lxBEZOIQHoE",
    start:0, end:115,
    accroche:"Reportage TV canadien authentique avec plusieurs locuteurs (journaliste, locataires, responsable). Débit rapide, accent québécois, implicite et point de vue : typique des documents C1/C2 du TCF Canada.",
    transcription:"— Bienvenue à La facture. Les HLM, habitations à loyer modique, sont des logements sociaux où les loyers n'excèdent pas 25 % des revenus des locataires. La majorité des HLM sont gérés par le gouvernement. Voici l'histoire de trois locataires qui ont dénoncé le mauvais état de leur HLM et qui ont eu bien du mal à se faire entendre.\n— Voici un HLM de Lachute, un immeuble de huit logements bâti il y a une cinquantaine d'années. Dès son arrivée, en 2021, Nancy Robichaud découvre des signes de moisissures au sous-sol.\n— C'était très évident, les gros spots noirs, les flaques d'eau dans le ciment, les pointillés qu'il y a partout là.\n— Nancy Robichaud, qui souffre d'asthme chronique, ressent rapidement un malaise au sous-sol.\n— Tout de suite, les étourdissements, l'irritation, la peau me brûlait, toute la gorge irritée, c'était en feu. Je cherchais mon souffle.\n— Pendant ce temps, une autre locataire de l'immeuble constate que des articles de Noël, entreposés au sous-sol, se sont dégradés.\n— Certaines décorations, qui étaient surtout en tissu, bien, étaient toutes vertes, des bougies vertes aussi alors qu'elles étaient rouges. J'ai été obligée d'en jeter beaucoup.\n— À chaque fois que je reviens ici, je tombe malade : pneumonie, infection pulmonaire.\n— Carole Lavoie, aux prises avec des problèmes pulmonaires, remarque que son état s'améliore lorsqu'elle quitte l'immeuble.\n— À l'hôpital, les symptômes, ils disparaissent quasiment tous.",
    questions:[
      {question:"Selon le reportage, comment sont définis les HLM ?",
       options:["Des logements sociaux où le loyer n'excède pas 25 % des revenus des locataires","Des logements neufs réservés aux familles","Des appartements construits par des entreprises privées","Des logements gratuits pour les étudiants"], bonne:0,
       explication:"Le journaliste précise : « des logements sociaux où les loyers n'excèdent pas 25 % des revenus des locataires »."},
      {question:"Quel problème Nancy Robichaud a-t-elle découvert en arrivant dans l'immeuble ?",
       options:["L'absence de chauffage","Des moisissures au sous-sol","Un ascenseur en panne","Les odeurs de peinture"], bonne:1,
       explication:"« Dès son arrivée, en 2021, Nancy Robichaud découvre des signes de moisissures au sous-sol. »"},
      {question:"Qu'est-ce que les locataires ont en commun selon le reportage ?",
       options:["Elles ont toutes des problèmes respiratoires","Elles veulent toutes déménager immédiatement","Elles travaillent toutes à l'Office d'habitation","Elles ont toutes plus de 50 ans"], bonne:0,
       explication:"Nancy a de l'asthme chronique, Carole a des problèmes pulmonaires, Claudette (« je commence à avoir de la misère à respirer ») : toutes ont des problèmes respiratoires liés au logement."},
      {question:"Que révèle la situation décrite dans l'extrait sur les HLM ?",
       options:["Les locataires refusent toute visite","Les malfaçons sont plus graves que ce que les responsables admettent","Le gouvernement a rénové la totalité des immeubles","Les locataires ont refusé de se plaindre"], bonne:1,
       explication:"L'Office affirme « on ne voit pas de problème », alors que le reportage montre le contraire : c'est l'écart entre le discours officiel et la réalité qui pose problème."}
    ]
  },
  {
    id:"auth5", niveau:4, theme:"Études / immigration", source:"YouTube",
    titre:"Étudier au Canada : parcours et démarches (témoignage)",
    chaine:"Parlons Canada",
    youtube:"q7CbRA5Dd30",
    start:0, end:70,
    accroche:"Témoignage avec un accent francophone africain, débit vivant. Utile pour s'habituer à la diversité des accents du TCF Canada (français d'Afrique, de France et du Canada).",
    transcription:"— Est-ce que tu peux nous raconter un peu ton histoire, ton parcours ?\n— Évidemment, comme tu l'as bien dit, moi c'est Daniel, je suis étudiant international ici au Canada, entrepreneur aussi. Mon parcours entrepreneurial a commencé notamment en 2020, juste après la COVID-19. Raison pour laquelle j'ai un peu fait des études en informatique. Ensuite, là actuellement, je suis en finance comme étudiant international à l'École de gestion… d'Ottawa.",
    questions:[
      {question:"Que fait Daniel au Canada en plus d'être étudiant ?",
       options:["Il est professeur","Il est entrepreneur","Il est journaliste","Il est médecin"], bonne:1,
       explication:"Daniel se présente : « je suis étudiant international ici au Canada, entrepreneur aussi »."},
      {question:"Pourquoi a-t-il fait des études en informatique ?",
       options:["Pour son parcours entrepreneurial commencé en 2020","Pour obtenir un visa","Parce que la finance ne lui plaisait pas","Pour travailler dans une banque"], bonne:0,
       explication:"Il lie ses études d'informatique à son « parcours entrepreneurial » commencé en 2020, juste après la COVID-19."},
      {question:"Que studie-t-il actuellement ?",
       options:["Le marketing","La finance","Le droit","L'informatique"], bonne:1,
       explication:"« Actuellement, je suis en finance comme étudiant international. »"}
    ]
  }
];

/* ---------- Affichage ---------- */
function ouvrirAuthentiques(){
  historique.push(ecran);
  ecran = "authentiques";
  renderAuthentiques();
}
function renderAuthentiques(){
  const parNiveau = {...{}};
  DOCS_AUTH.forEach(d => { (parNiveau[d.niveau] = parNiveau[d.niveau] || []).push(d); });
  const niveaux = Object.keys(parNiveau).sort((a,b)=>a-b);
  const bloc = niveau => `
    <div class="carte">
      <h2>Niveau ${niveau}</h2>
      ${parNiveau[niveau].map(d=>`
        <div style="border:1px solid var(--gris2); border-radius:14px; padding:14px; margin-top:10px">
          <div style="font-weight:800; font-size:17px">${echapper(d.titre)}</div>
          <div class="petit-texte">${echapper(d.chaine)} · ${echapper(d.source)} · ${echapper(d.theme)} · ${d.questions.length} questions</div>
          <p class="intro" style="font-size:15px">${echapper(d.accroche)}</p>
          <button class="btn" onclick="jouerAuthentique('${d.id}')"><span class="ic">▶️</span><div>Écouter l'extrait<div><small>${formaterTemps(d.start)} → ${formaterTemps(d.end)}</small></div></div></button>
        </div>`).join("")}
    </div>
  `;
  const html = `
    <div class="carte">
      <h2>📡 Documents authentiques</h2>
      <p class="intro">Extraits réels de YouTube, radio et podcast, classés par niveau. La question suit l'écoute. Cliquez sur l'extrait : la vidéo s'ouvre au bon moment (lien vers la source incluse).</p>
      <p class="petit-texte">Usage strictement personnel et hors ligne. Chaque extrait renvoie à sa vidéo d'origine.</p>
    </div>
    ${niveaux.map(bloc).join("")}
    <div class="carte">
      <h3>💡 Comment utiliser ces documents ?</h3>
      <p class="intro">1. Écoutez l'extrait <b>une seule fois</b>, sans lire la transcription.<br>
      2. Répondez aux questions.<br>
      3. Lisez la transcription et saisissez ce que vous avez manqué.<br>
      4. Retrouvez le vocabulaire nouveau.</p>
      <button class="btn clair petit" onclick="retour()">← Retour</button>
    </div>
  `;
  afficher(html, {retour:true});
}

let authEnCours = null;
function jouerAuthentique(id){
  const d = DOCS_AUTH.find(x=>x.id===id);
  if(!d) return;
  authEnCours = { doc:d, idx:0, bonnes:0, reponses:[] };
  ecran = "authQuiz";
  renderAuthQuiz();
}
function urlEmbedVideo(d){
  return "https://www.youtube-nocookie.com/embed/" + d.youtube + "?start=" + d.start + "&end=" + d.end + "&autoplay=1&rel=0";
}
/* Ouvre la vidéo dans un nouvel onglet/page (plus fiable qu'un iframe en file://) */
function ouvrirVideoSource(id){
  const d = DOCS_AUTH.find(x=>x.id===id);
  if(!d) return;
  window.open("https://www.youtube.com/watch?v=" + d.youtube + "&t=" + d.start + "s", "_blank", "noopener");
}
function renderAuthQuiz(){
  const a = authEnCours;
  if(!a){ ouvrirAuthentiques(); return; }
  const d = a.doc;
  const q = d.questions[a.idx];
  if(!q){ renderAuthResultat(); return; }
  const html = `
    <div class="metaq"><span><span class="badge">📡 Authentique · Niveau ${d.niveau}</span> <span class="badge or">${echapper(d.theme)}</span></span><span>Question ${a.idx+1} / ${d.questions.length}</span></div>
    <div class="barre"><i style="width:${Math.round(a.idx/d.questions.length*100)}%"></i></div>
    <div class="carte">
      <div style="font-weight:800">${echapper(d.titre)}</div>
      <div class="petit-texte" style="margin-bottom:8px">${echapper(d.chaine)} · ${d.source} · extrait ${formaterTemps(d.start)} → ${formaterTemps(d.end)}</div>
      <div class="carte-audio" style="background:#eaf1fa; border-radius:12px; padding:12px">
        <button class="btn or" onclick="ouvrirVideoSource('${d.id}')"><span class="ic">▶️</span><div>Écouter l'extrait dans un nouvel onglet<div><small>${d.source} · de ${formaterTemps(d.start)} à ${formaterTemps(d.end)}</small></div></div></button>
        <p class="petit-texte" style="margin-bottom:0">La vidéo s'ouvre à ${formaterTemps(d.start)}. Arrêtez-la à ${formaterTemps(d.end)} et répondez aux questions ci-dessous.</p>
      </div>
      <p class="petit-texte" style="margin-top:8px">🔗 Source : <a href="https://www.youtube.com/watch?v=${d.youtube}&t=${d.start}s" target="_blank" rel="noopener">${echapper(d.chaine)} (${echapper(d.source)})</a></p>
      <div class="question">${echapper(q.question)}</div>
      <div id="zoneOptions">
        ${q.options.map((o,i)=>`<button class="option" id="authopt${i}" onclick="repondreAuth(${i})"><span class="lettre">${"ABCD"[i]}</span><span>${echapper(o)}</span></button>`).join("")}
      </div>
      <div id="zoneFeedback"></div>
      <p class="petit-texte" style="margin-top:10px">💡 Écoutez une seule fois avant de répondre. La transcription est donnée à la fin.</p>
    </div>
  `;
  afficher(html, {retour:true});
}
function repondreAuth(choix){
  const a = authEnCours; if(!a) return;
  const q = a.doc.questions[a.idx];
  if(document.getElementById("authopt0").disabled) return;
  const estBonne = choix === q.bonne;
  document.querySelectorAll("#zoneOptions .option").forEach((el,i)=>{
    el.disabled = true;
    if(i === q.bonne) el.classList.add("bonne");
    if(i === choix && !estBonne) el.classList.add("mauvaise");
  });
  if(estBonne) a.bonnes++;
  a.reponses.push({q, choix, estBonne});
  const fb = document.getElementById("zoneFeedback");
  fb.innerHTML = `
    <div class="feedback ${estBonne ? "ok" : "ko"}">
      <div class="titre">${estBonne ? "✅ Bonne réponse" : "❌ Mauvaise réponse"}</div>
      ${!estBonne ? `<div>La bonne réponse était : <b>${echapper(q.options[q.bonne])}</b></div>` : ""}
      <div class="explication">${echapper(q.explication)}</div>
      <button class="btn ${estBonne ? "vert" : ""}" style="margin-top:14px" onclick="questionSuivanteAuth()"><span class="ic">➡️</span><div>Question suivante</div></button>
    </div>`;
}
function questionSuivanteAuth(){
  authEnCours.idx++;
  if(authEnCours.idx >= authEnCours.doc.questions.length){ renderAuthResultat(); return; }
  renderAuthQuiz();
}
function renderAuthResultat(){
  const a = authEnCours; const d = a.doc;
  const total = d.questions.length;
  const pct = Math.round(a.bonnes/total*100);
  const niveau = pct >= 85 ? 9 : pct >= 70 ? 7 : pct >= 50 ? 5 : 4;
  if(typeof etat !== "undefined"){
    etat.resultats.CO = etat.resultats.CO || [];
    etat.resultats.CO.push({date:new Date().toISOString().slice(0,10), bonnes:a.bonnes, total, pct, niveau, authentique:d.id});
    etat.dernierNiveau.CO = niveau;
    sauver();
  }
  const html = `
    <div class="carte centre">
      <h2>📡 Document authentique terminé</h2>
      <p class="intro">${echapper(d.titre)}</p>
      <div style="font-size:56px; font-weight:900; color:var(--bleu)">${a.bonnes} / ${total}</div>
      <p style="font-size:20px; font-weight:700">${pct}% de réussite</p>
      <div class="bandeaux">Niveau estimé : <span class="niveau">${nclsVersTexte(niveau)}</span></div>
    </div>
    <div class="carte">
      <h2>📝 Transcription de l'extrait</h2>
      <div class="document" style="font-family:inherit">${echapper(d.transcription)}</div>
      <p class="petit-texte">Transcription fournie avec l'extrait. Comparez avec ce que vous avez entendu, et notez le vocabulaire nouveau.</p>
    </div>
    ${(a.reponses||[]).filter(r=>!r.estBonne).length ? `<div class="carte"><h2>❌ Vos erreurs</h2>${a.reponses.filter(r=>!r.estBonne).map(r=>`<div class="feedback ko" style="margin-top:8px;padding:10px 12px"><div style="font-weight:800">${echapper(r.q.question)}</div><div class="petit-texte">Bonne réponse : <b>${echapper(r.q.options[r.q.bonne])}</b></div><div class="petit-texte" style="margin-top:4px">${echapper(r.q.explication)}</div></div>`).join("")}</div>` : ""}
    <div class="carte">
      <button class="btn" onclick="ouvrirAuthentiques()"><span class="ic">📡</span><div>Voir d'autres documents</div></button>
      <button class="btn clair" onclick="allerNiveau()"><span class="ic">📊</span><div>Voir mon niveau</div></button>
    </div>
  `;
  afficher(html, {retour:false});
}
