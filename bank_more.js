/* Banque étendue : niveau 1 (débutant) à 3, tous les jours (courses, école, santé, travail, transport, logement) */
window.BANK = window.BANK || {};
window.BANK.CE = (window.BANK.CE || []).concat([
  { id:"ceA01", niveau:1, theme:"Vie quotidienne", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"🛒 ÉPICERIE DU QUARTIER\n\nNous sommes ouverts du lundi au samedi de 7 h à 21 h, et le dimanche de 8 h à 13 h. Fermé les jours fériés.",
    question:"À quelle heure ouvre l'épicerie le dimanche ?",
    options:["À 7 h","À 8 h","À 13 h","Elle est fermée le dimanche"], bonne:1,
    explication:"Le dimanche, l'ouverture est à 8 h jusqu'à 13 h. De 7 h à 21 h correspond aux autres jours." },

  { id:"ceA02", niveau:1, theme:"Vie quotidienne", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📱 MESSAGE DE PAUL\n\nSalut, je passe te prendre à 19 h devant chez toi. On va au cinéma. Je t'appelle quand j'arrive.",
    question:"Que fait Paul à 19 h ?",
    options:["Il arrive au cinéma","Il passe chercher son ami","Il appelle le cinéma","Il rentre chez lui"], bonne:1,
    explication:"« Je passe te prendre à 19 h » : Paul vient chercher la personne pour l'emmener au cinéma." },

  { id:"ceA03", niveau:1, theme:"Cadre de vie", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"🏫 ÉCOLE DES ÉRABLES\n\nRentrée scolaire : lundi 2 septembre à 8 h 30. La réunion des parents aura lieu jeudi à 18 h dans le gymnase.",
    question:"Quand a lieu la réunion des parents ?",
    options:["Le lundi 2 septembre","Le jeudi à 18 h","Le lundi à 8 h 30","Le jeudi à 8 h 30"], bonne:1,
    explication:"Le texte précise « La réunion des parents aura lieu jeudi à 18 h ». Le 2 septembre est la rentrée." },

  { id:"ceA04", niveau:1, theme:"Travail", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"🔔 AVIS AFFICHÉ AU BUREAU\n\nLe système informatique sera coupé vendredi soir de 18 h à 21 h. Enregistrez votre travail avant 17 h 30.",
    question:"Que faut-il faire avant 17 h 30 ?",
    options:["Éteindre son ordinateur","Enregistrer son travail","Partir du bureau","Appeler le service informatique"], bonne:1,
    explication:"« Enregistrez votre travail avant 17 h 30 » : l'ordinateur sera coupé de 18 h à 21 h." },

  { id:"ceA05", niveau:1, theme:"Vie quotidienne", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"🏊 PISCINE MUNICIPALE\n\nTarif adulte : 5 $. Tarif enfant (moins de 12 ans) : 3 $. Entrée gratuite le premier dimanche du mois.",
    question:"Combien coûte une entrée pour un enfant de 9 ans ?",
    options:["Gratuit","3 $","5 $","8 $"], bonne:1,
    explication:"Un enfant de 9 ans a moins de 12 ans : le tarif enfant est de 3 $. La gratuité ne s'applique que le premier dimanche du mois." },

  { id:"ceA06", niveau:2, theme:"Vie quotidienne", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📧 OBJET : Déménagement\n\nBonjour à tous,\n\nMon numéro de téléphone change : le nouveau est le 555-0139. Mon ancien numéro ne sera plus actif à partir de lundi. Le succès ne change pas.\n\nBonne journée,\nClaire",
    question:"Que change Claire dans son message ?",
    options:["Son adresse","Son numéro de téléphone","Son adresse courriel","Son bureau"], bonne:1,
    explication:"Claire annonce que « mon numéro de téléphone change » : le nouveau est 555-0139." },

  { id:"ceA07", niveau:2, theme:"Services", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📄 CONTRAT DE TÉLÉPHONIE\n\nVotre forfait comprend 10 Go de données. Au-delà, chaque Go supplémentaire est facturé 10 $. Vous pouvez suivre votre consommation dans l'application Mobilis.",
    question:"Que se passe-t-il si vous dépassez 10 Go ?",
    options:["Vous pouvez appeler le service","Chaque Go en plus coûte 10 $","Les données sont bloquées","Le forfait est annulé"], bonne:1,
    explication:"« Au-delà, chaque Go supplémentaire est facturé 10 $ » : la facturation continue, le forfait n'est pas bloqué." },

  { id:"ceA08", niveau:2, theme:"Travail", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"🏢 OFFRE D'EMPLOI — ACCUEIL\n\nNous recherchons un(e) réceptionniste bilingue (français/anglais) pour un poste à temps partiel, 20 heures par semaine. Expérience souhaitée. Les candidatures sont à envoyer avant le 30 avril.",
    question:"Quel est le régime de travail proposé ?",
    options:["Temps plein","Temps partiel de 20 heures","Saisonnier","Stage non rémunéré"], bonne:1,
    explication:"L'annonce précise « un poste à temps partiel, 20 heures par semaine »." },

  { id:"ceA09", niveau:2, theme:"Santé", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"💊 NOTICE DE MÉDICAMENT\n\nPrendre un comprimé deux fois par jour, matin et soir, avec un verre d'eau. Ne pas dépasser trois comprimés par jour. Conserver à l'abri de la lumière.",
    question:"Combien de comprimés au maximum par jour ?",
    options:["Un","Deux","Trois","Quatre"], bonne:2,
    explication:"« Ne pas dépasser trois comprimés par jour » : deux suffisent en temps normal, trois est le maximum." },

  { id:"ceA10", niveau:2, theme:"Habitat", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"🏠 ANNONCE DE LOCATION\n\nStudio meublé, 4e étage, ascenseur, chauffage inclus. 750 $ par mois. Disponible le 1er juillet. Visite possible en semaine après 17 h.",
    question:"Quand peut-on visiter le studio ?",
    options:["Le week-end","En semaine après 17 h","Le 1er juillet seulement","Le matin"], bonne:1,
    explication:"« Visite possible en semaine après 17 h » : c'est le seul créneau de visite proposé." },

  { id:"ceA11", niveau:2, theme:"Vie quotidienne", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📱 MESSAGE\n\nBonjour, je vous écris de la librairie. Le livre que vous aviez commandé est arrivé. Vous pouvez passer le chercher au comptoir, muni de votre reçu.",
    question:"Qu'est-ce que le client doit apporter pour retirer le livre ?",
    options:["Une pièce d'identité","Son reçu","Sa carte de fidélité","Rien du tout"], bonne:1,
    explication:"« Munis de votre reçu » : c'est le seul document demandé." },

  { id:"ceA12", niveau:2, theme:"Transport", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"🚌 HORAIRE DE BUS\n\nLigne 14 : départ toutes les 20 minutes. Dernier départ de la place du Marché à 23 h 40. Le bus ne circule pas le dimanche.",
    question:"Que se passe-t-il le dimanche pour la ligne 14 ?",
    options:["Elle passe toutes les heures","Elle ne circule pas","Elle s'arrête à 20 h","Elle est gratuite"], bonne:1,
    explication:"« Le bus ne circule pas le dimanche » : la ligne est inactive ce jour-là." },

  { id:"ceA13", niveau:2, theme:"Travail", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📧 OBJET : Réunion d'équipe\n\nBonjour,\n\nLa réunion mensuelle est reportée de mercredi à jeudi, à la même heure (10 h). La salle reste la salle 104. Merci de votre compréhension.\n\nLa direction",
    question:"Que change pour la réunion mensuelle ?",
    options:["La salle et l'heure","Seulement le jour","Seulement l'heure","Rien"], bonne:1,
    explication:"« Reportée de mercredi à jeudi, à la même heure » : seul le jour change (la salle reste la 104)." },

  { id:"ceA14", niveau:3, theme:"Vie quotidienne", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📰 JOURNAL LOCAL\n\nLa bibliothèque municipale met en place un nouveau service : des ateliers d'écriture gratuits pour les adultes. Ils auront lieu le samedi matin, deux fois par mois. Les places étant limitées, il faut s'inscrire en ligne.",
    question:"Que faut-il faire pour participer aux ateliers ?",
    options:["Payer une cotisation","S'inscrire en ligne","Venir sans inscription","Habiter le quartier"], bonne:1,
    explication:"« Les places étant limitées, il faut s'inscrire en ligne » : l'inscription est obligatoire et se fait en ligne." },

  { id:"ceA15", niveau:3, theme:"Société", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📄 RÈGLEMENT DU PARKING\n\nLes abonnés peuvent stationner la nuit (de 19 h à 7 h) sans limite de durée. Les visiteurs disposent de deux heures gratuites, puis doivent acquitter un tarif horaire de 4 $.",
    question:"Combien de temps un visiteur peut-il stationner gratuitement ?",
    options:["Une heure","Deux heures","Toute la nuit","Trois heures"], bonne:1,
    explication:"« Les visiteurs disposent de deux heures gratuites » : la gratuité s'arrête après deux heures, ensuite le tarif s'applique." },

  { id:"ceA16", niveau:3, theme:"Travail", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📧 OBJET : Demande de congé\n\nBonjour,\n\nJe souhaite prendre une semaine de congé du 14 au 18 juillet. Je partirai à l'étranger et je ne serai pas joignable par courriel. Je vous demande votre accord avant la fin du mois.\n\nBien cordialement,\nKarim",
    question:"Pendant son congé, que précise Karim ?",
    options:["Il travaillera à distance","Il ne sera pas joignable","Il restera au pays","Il appellera chaque jour"], bonne:1,
    explication:"« Je ne serai pas joignable par courriel » : Karim indique qu'il sera difficile à contacter pendant son congé." },

  { id:"ceA17", niveau:3, theme:"Vie quotidienne", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📱 SMS\n\nBonjour, votre rendez-vous chez le coiffeur de mercredi est annulé. Nous vous proposons jeudi à 15 h ou vendredi à 17 h. Répondez par oui pour l'une des deux options.",
    question:"Quel jour le rendez-vous est-il proposé à 15 h ?",
    options:["Mercredi","Jeudi","Vendredi","Samedi"], bonne:1,
    explication:"Le SMS propose « jeudi à 15 h ou vendredi à 17 h » : à 15 h, c'est le jeudi." },

  { id:"ceA18", niveau:3, theme:"Société", consigne:"Lisez le document et choisissez la bonne réponse.",
    document:"📰 BRÈVE\n\nEn raison de la chaleur, la piscine extérieure prolonge ses horaires jusqu'à 22 h au lieu de 20 h cette semaine. Les cours de natation du soir sont maintenus.",
    question:"Pourquoi la piscine ouvre-t-elle plus tard cette semaine ?",
    options:["À cause de la chaleur","À cause de l'été","À cause des travaux","À cause d'une fête"], bonne:0,
    explication:"« En raison de la chaleur » : c'est la cause explicitement donnée. Les cours du soir sont maintenus." }
]);

window.BANK.CO = (window.BANK.CO || []).concat([
  { id:"coA01", audio:"audio/coA01.mp3", niveau:1, theme:"Vie quotidienne", consigne:"Écoutez le message et choisissez la bonne réponse.",
    transcription:"Bonjour, c'est Sophie. Je suis un peu en retard, j'arrive dans dix minutes. Commande-moi un café, s'il te plaît.",
    question:"Que demande Sophie ?",
    options:["D'annuler un rendez-vous","Qu'on lui commande un café","De l'attendre à la gare","De lui envoyer un message"], bonne:1,
    explication:"Sophie demande « Commande-moi un café, s'il te plaît » et annonce qu'elle aura dix minutes de retard." },

  { id:"coA02", audio:"audio/coA02.mp3", niveau:1, theme:"Travail", consigne:"Écoutez l'annonce et choisissez la bonne réponse.",
    transcription:"Attention : la boulangerie sera fermée du lundi 5 au vendredi 9 pour congés annuels. Réouverture le samedi 10 à 7 h.",
    question:"Quand la boulangerie rouvre-t-elle ?",
    options:["Le lundi 5","Le vendredi 9","Le samedi 10","Le dimanche 11"], bonne:2,
    explication:"« Réouverture le samedi 10 à 7 h » : la fermeture va du 5 au 9 inclus, la réouverture est le samedi 10." },

  { id:"coA03", audio:"audio/coA03.mp3", niveau:1, theme:"Vie quotidienne", consigne:"Écoutez le message et choisissez la bonne réponse.",
    transcription:"Bonjour, ici le dépanneur. Votre commande est prête. Vous pouvez venir la chercher entre 9 h et 20 h, au comptoir.",
    question:"Où faut-il aller chercher la commande ?",
    options:["Au comptoir","Au fond du magasin","À la caisse de livraison","À l'entrée"], bonne:0,
    explication:"Le dépanneur précise « au comptoir » : c'est l'endroit où la commande a été déposée." },

  { id:"coA04", audio:"audio/coA04.mp3", niveau:1, theme:"Vie quotidienne", consigne:"Écoutez l'annonce et choisissez la bonne réponse.",
    transcription:"Votre vol à destination de Toronto est retardé de trente minutes. L'embarquement se fera porte B12. Nous vous prions de nous excuser.",
    question:"De combien de temps le vol est-il retardé ?",
    options:["Dix minutes","Trente minutes","Une heure","Deux heures"], bonne:1,
    explication:"L'annonce dit « retardé de trente minutes ». La porte B12 est le lieu d'embarquement, pas le retard." },

  { id:"coA05", audio:"audio/coA05.mp3", niveau:2, theme:"Services", consigne:"Écoutez le message et choisissez la bonne réponse.",
    transcription:"Bonjour, je vous appelle au sujet de votre rendez-vous de demain. Le médecin est en congé. Le rendez-vous est reporté au jeudi 14, à la même heure. Merci de nous rappeler pour confirmer.",
    question:"Que demande le cabinet médical ?",
    options:["D'apporter un document","De rappeler pour confirmer","De payer une avance","De venir plus tôt"], bonne:1,
    explication:"« Merci de nous rappeler pour confirmer » : le cabinet demande un appel de confirmation pour le nouveau rendez-vous." },

  { id:"coA06", audio:"audio/coA06.mp3", niveau:2, theme:"Vie quotidienne", consigne:"Écoutez le message et choisissez la bonne réponse.",
    transcription:"Bonjour, c'est l'école Jean-de-Brébeuf. La sortie des classes se fera exceptionnellement à 15 h aujourd'hui, à cause de la réunion du personnel. Merci de venir chercher votre enfant à cette heure-là.",
    question:"Pourquoi la sortie est-elle plus tôt aujourd'hui ?",
    options:["Il y a une réunion du personnel","Il y a un exercice d'incendie","Il y a un jour férié","Il y a des travaux"], bonne:0,
    explication:"« À cause de la réunion du personnel » : c'est la raison de la sortie exceptionnelle à 15 h." },

  { id:"coA07", audio:"audio/coA07.mp3", niveau:2, theme:"Travail", consigne:"Écoutez le message et choisissez la bonne réponse.",
    transcription:"Bonjour, ici le service des ressources humaines. Nous avons bien reçu votre candidature. Un entretien téléphonique aura lieu mardi entre 14 h et 16 h. Préparez vos questions sur le poste.",
    question:"Quand se déroulera l'entretien téléphonique ?",
    options:["Lundi matin","Mardi entre 14 h et 16 h","Mercredi après-midi","Jeudi à 14 h"], bonne:1,
    explication:"Le message indique « mardi entre 14 h et 16 h » : c'est la plage horaire donnée pour l'entretien téléphonique." },

  { id:"coA08", audio:"audio/coA08.mp3", niveau:2, theme:"Vie quotidienne", consigne:"Écoutez le message et choisissez la bonne réponse.",
    transcription:"Bonjour, votre colis est arrivé. Il est trop volumineux pour être déposé dans votre boîte. Vous pouvez le retirer au bureau de poste, du lundi au vendredi de 9 h à 18 h. Merci d'apporter une pièce d'identité.",
    question:"Pourquoi le colis n'a-t-il pas été livré à domicile ?",
    options:["L'adresse était erronée","Il est trop volumineux","Le gardien était absent","Le livreur était malade"], bonne:1,
    explication:"« Il est trop volumineux pour être déposé dans votre boîte » : c'est la raison du retrait obligatoire au bureau de poste." },

  { id:"coA09", audio:"audio/coA09.mp3", niveau:3, theme:"Société", consigne:"Écoutez l'annonce et choisissez la bonne réponse.",
    transcription:"La mairie vous informe que le marché public du samedi est déplacé sur la place de l'Église, car la place du Centre sera occupée par une manifestation sportive. Le marché aura lieu de 7 h à 13 h.",
    question:"Pourquoi le marché est-il déplacé ?",
    options:["Des travaux sur la place","Une manifestation sportive","Le mauvais temps","Une demande des commerçants"], bonne:1,
    explication:"« Car la place du Centre sera occupée par une manifestation sportive » : c'est la cause du déplacement du marché." },

  { id:"coA10", audio:"audio/coA10.mp3", niveau:3, theme:"Habitat", consigne:"Écoutez le message et choisissez la bonne réponse.",
    transcription:"Bonjour, je vous laisse un message concernant votre demande de logement social. Votre dossier est complet. Vous serez convoqué à un entretien dans les trois prochaines semaines. Vous recevrez un courriel avec la date exacte.",
    question:"Que va recevoir la personne pour connaître la date de l'entretien ?",
    options:["Un appel de la mairie","Un courriel","Une lettre recommandée","Un SMS du bailleur"], bonne:1,
    explication:"« Vous recevrez un courriel avec la date exacte » : c'est le moyen annoncé pour connaître la date." },

  { id:"coA11", audio:"audio/coA11.mp3", niveau:3, theme:"Vie quotidienne", consigne:"Écoutez le message et choisissez la bonne réponse.",
    transcription:"Bonjour, ici le salon de coiffure. Je vous rappelle que si vous arrivez chez vous avec plus de quinze minutes de retard, nous serons obligés d'annuler votre rendez-vous. Merci de votre compréhension.",
    question:"Que se passera-t-il avec plus de quinze minutes de retard ?",
    options:["Le rendez-vous sera maintenu plus cher","Le rendez-vous sera annulé","Le rendez-vous sera décalé","Le coiffeur attendra"], bonne:1,
    explication:"« Nous serons obligés d'annuler votre rendez-vous » : au-delà de quinze minutes de retard, le salon annule." },

  { id:"coA12", audio:"audio/coA12.mp3", niveau:3, theme:"Société", consigne:"Écoutez l'annonce et choisissez la bonne réponse.",
    transcription:"Nous vous rappelons que les sacs plastiques ne sont plus fournis dans les commerces. Pensez à apporter votre sac réutilisable lors de vos courses. Des sacs sont en vente au prix de 2 $ à l'entrée du magasin.",
    question:"Que peut-on faire si on n'a pas de sac réutilisable ?",
    options:["Demander un sac gratuit","Acheter un sac à l'entrée","Repartir sans emballer ses courses","Payer une taxe à la sortie"], bonne:1,
    explication:"« Des sacs sont en vente au prix de 2 $ à l'entrée du magasin » : on peut donc acheter un sac à l'entrée." }
]);
