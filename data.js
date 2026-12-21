// Données partagées de l'activité « Opération IA » (une seule page, la même pour tous).
// STEPS = le déroulé : l'animatrice avance d'une étape (mode ?anim), l'écran projeté et les téléphones suivent.
const PROFILES=[
 {id:'lost',img:'img/lost.jpg',t:'Lost',d:"En référence à la série, vous vous sentez perdu(e) avec toutes ces innovations technologiques.",m:"Bonne nouvelle : cette mission est faite pour vous. Retrouver ses repères commence par manipuler, sans risque."},
 {id:'voiture',img:'img/voiture.jpg',t:'La voiture autonome',d:"Plutôt en faveur de ces évolutions, mais vigilant(e) sur la question du pilotage.",m:"Le cadre d'usage vous donne raison : l'humain garde la main, l'IA reste un outil."},
 {id:'chapeau',img:'img/chapeau.jpg',t:'Le chapeau',d:"Vous êtes ébahi(e) devant les avancées : cela vous semble magique.",m:"Le warm-up va lever un coin du voile : derrière la magie, il y a… un prompt bien écrit."},
 {id:'couteau',img:'img/couteau.jpg',t:'Le couteau suisse',d:"L'IA vous sert à tout et vous vous en servez tous les jours.",m:"Parfait. Le quiz vérifiera que vos usages quotidiens respectent bien le cadre."},
 {id:'perroquet',img:'img/perroquet.jpg',t:'Le perroquet',d:"Pour vous, l'IA n'est qu'un perroquet stochastique sans valeur ajoutée.",m:"Esprit critique bienvenu ! Gardez-le pour le quiz : vérifier, c'est la règle n°1."}
];

// Critères de score du prompt : cat = qui / quoi / details / ou / style
const CRIT=[
 {id:'w1',cat:'qui',pts:15,re:/marianne|republique|allegorie/,tip:"Nommez le personnage : quel symbole national représente-t-elle ?"},
 {id:'w2',cat:'qui',pts:5,re:/femme|feminin/,tip:"Dites qui est représenté : un homme, une femme, un enfant ?"},
 {id:'q1',cat:'quoi',pts:10,re:/buste/,tip:"Quel type d'objet ? Ce n'est pas une personne réelle, ni une statue en pied…"},
 {id:'q2',cat:'quoi',pts:5,re:/sculpt|statue|platre|terre cuite|marbre|ceramique/,tip:"Précisez la matière : sculpture, plâtre, marbre ?"},
 {id:'d1',cat:'details',pts:12,re:/phrygien/,tip:"Que porte-t-elle sur la tête ? Ce bonnet a un nom précis."},
 {id:'d2',cat:'details',pts:3,re:/bonnet|coiffe|chapeau/,tip:"Décrivez la coiffe."},
 {id:'d3',cat:'details',pts:4,re:/rouge/,tip:"Donnez les couleurs : une IA ne les devine pas."},
 {id:'d4',cat:'details',pts:5,re:/drap|toge|etole|tissu|tunique|manteau|robe|voile|vetement|chale|habit/,tip:"Décrivez le vêtement qui couvre les épaules."},
 {id:'d5',cat:'details',pts:4,re:/bleu/,tip:"Quelle est la couleur du vêtement ?"},
 {id:'d6',cat:'details',pts:5,re:/frise|grecque|meandre|motif/,tip:"Regardez le bord du vêtement : quel motif y voyez-vous ?"},
 {id:'d7',cat:'details',pts:3,re:/cheveu|boucl|chevelure/,tip:"Un détail de plus : la chevelure."},
 {id:'o1',cat:'ou',pts:6,re:/noir|sombre|obscur/,tip:"Où ? Décrivez le fond, l'arrière-plan."},
 {id:'o2',cat:'ou',pts:4,re:/socle|piedestal|colonne|musee|exposition/,tip:"Sur quoi repose-t-elle ? Dans quel lieu ?"},
 {id:'s1',cat:'style',pts:6,re:/photo|realiste/,tip:"Quel style ? photo, peinture, dessin, rendu 3D… Précisez-le toujours."},
 {id:'s2',cat:'style',pts:4,re:/eclair|lumiere|clair.obscur|dramatique|projecteur|studio/,tip:"Pensez à la lumière : douce, dramatique, de studio ?"},
 {id:'s3',cat:'style',pts:3,re:/peint|polychrome/,tip:"La sculpture est-elle brute ou peinte ?"}
];
const CATS=[['qui','Qui ?'],['quoi','Quoi ?'],['details','Détails ?'],['ou','Où ?'],['style','Style ?']];
const KW=[['buste',/buste/],['phrygien',/phrygien/],['République',/republique/]]; // +6 si les 3

const SRC_CADRE='https://www.education.gouv.fr/cadre-ia';
const SRC_TR='https://transcripts.numerique.gouv.fr';
const QUIZ=[
 {q:"Selon le cadre d'usage du ministère, à partir de quand les élèves peuvent-ils utiliser une IA générative en classe, de façon encadrée par l'enseignant ?",a:["Dès le CP","À partir de la 6e","À partir de la 4e","Uniquement au lycée"],c:2,e:"À partir de la 4e : usage limité, encadré, expliqué et accompagné par l'enseignant. À l'école primaire, on sensibilise aux bases de l'IA sans manipuler d'IA générative."},
 {q:"Et au lycée ?",a:["Usage interdit sauf dérogation","Usage autonome, dans un cadre d'apprentissage défini explicitement par l'enseignant","Usage libre, sans aucune règle","Usage réservé aux devoirs à la maison"],c:1,e:"Au lycée, les élèves peuvent utiliser l'IA générative de façon autonome, dans un cadre explicitement défini par l'enseignant."},
 {q:"Un professeur demande à ses élèves de créer un compte personnel sur une IA grand public pour un exercice. C'est…",a:["Conforme, si les parents sont prévenus","Conforme à partir du lycée","Contraire au cadre : on ne demande jamais aux élèves de créer un compte sur une IA grand public","Conforme si l'outil est gratuit"],c:2,e:"Le cadre est clair : ne jamais demander aux élèves de créer un compte personnel sur un service d'IA grand public."},
 {q:"Quelles données peut-on saisir dans une IA grand public ?",a:["Le bulletin trimestriel d'un élève, pour gagner du temps","Le compte rendu d'un conseil de discipline","Uniquement des données publiables : textes officiels, ressources libres, données anonymisées","Tout, tant que le compte est professionnel"],c:2,e:"Les IA grand public ne garantissent pas la non-réutilisation des données. Dès que des données personnelles, confidentielles ou protégées sont en jeu, on y renonce."},
 {q:"Un enseignant soupçonne une copie rédigée par IA. Que recommande le cadre au sujet des logiciels de détection ?",a:["Les utiliser systématiquement","Les éviter : ils sont peu fiables","Les réserver aux examens","Les faire valider par le chef d'établissement"],c:1,e:"Le cadre déconseille les détecteurs de contenus générés par IA, jugés peu fiables. Il invite plutôt à mettre le raisonnement au premier plan dans l'évaluation."},
 {q:"Un élève rend un devoir fait par une IA générative, sans autorisation et sans travail personnel. Pour le cadre, c'est…",a:["Une fraude","Une bonne maîtrise des outils","Acceptable si la réponse est juste","Un simple oubli de citation"],c:0,e:"Utiliser une IA générative pour un devoir sans autorisation explicite et sans travail personnel constitue une fraude."},
 {q:"Vous utilisez une IA pour préparer une décision (répartition de services, note de synthèse…). Le cadre demande de…",a:["Ne rien dire, c'est un outil comme un autre","Signaler l'usage de l'IA et, si possible, l'outil utilisé","Demander l'accord du rectorat à chaque fois","Supprimer toute trace de la conversation"],c:1,e:"Transparence : toute utilisation de l'IA dans une prise de décision est signalée, avec l'usage qui en a été fait et, si possible, l'outil."},
 {q:"Une simple recherche web suffit pour trouver une date. Que dit le cadre ?",a:["Toujours préférer l'IA, plus rapide","Renoncer à l'IA quand une solution moins coûteuse pour l'environnement suffit","Poser la question à trois IA différentes","Ça n'a pas d'importance"],c:1,e:"Sobriété : on renonce à l'IA quand une solution moins coûteuse écologiquement, comme une recherche web, fait l'affaire."},
 {q:"« Assistant Transcripts », proposé aux agents publics par l'État (DINUM, La Suite numérique), sert à…",a:["Générer des images pour les affiches","Transcrire une réunion et préparer un premier jet de compte rendu","Corriger automatiquement les copies","Traduire les bulletins en plusieurs langues"],c:1,e:"Transcripts enregistre une réunion (ordinateur ou téléphone) ou importe un fichier audio, produit une transcription par intervenant, puis aide à rédiger un compte rendu dans Docs.",src:SRC_TR},
 {q:"Avant d'enregistrer un conseil pédagogique avec Transcripts, vous devez…",a:["Rien : l'outil est souverain","Informer les participants et recueillir leur accord","Prévenir uniquement le secrétaire de séance","Couper le micro des enseignants"],c:1,e:"Même avec un outil public, le RGPD s'applique : on informe les participants et on recueille leur consentement avant d'enregistrer.",src:SRC_TR},
 {q:"Dans quelle situation vaut-il mieux NE PAS utiliser Transcripts ?",a:["Une réunion d'équipe de direction sur le calendrier","Une réunion de rentrée avec les professeurs principaux","Un conseil de discipline, où se disent des informations sensibles sur un élève","Un webinaire de formation"],c:2,e:"On évite les situations sensibles (délibérations, données personnelles sensibles ou confidentielles), même avec un outil de l'État.",src:SRC_TR},
 {q:"Transcripts vous propose un compte rendu généré par IA. Vous…",a:["Le diffusez tel quel","Le relisez, le corrigez et le validez avant diffusion","Le jetez : l'IA se trompe toujours","Le faites relire par une autre IA"],c:1,e:"Le résumé IA est une aide à la rédaction, pas un compte rendu validé : noms propres et formulations peuvent être mal transcrits. Relecture humaine obligatoire.",src:SRC_TR}
,
 {q:"Vous voulez transformer une circulaire en infographie avec NotebookLM. Que pouvez-vous y déposer ?",a:["La circulaire, document public","Les bulletins des élèves concernés","Le compte rendu du dernier conseil de discipline","La liste des familles avec leurs adresses"],c:0,e:"NotebookLM est un outil grand public : on n'y dépose que des documents publiables, comme une circulaire ou un texte officiel. Jamais de données d'élèves ou de familles.",src:'https://www.education.gouv.fr/cadre-ia'}
];
const QPTS=Math.round(100/QUIZ.length*100)/100; // total quiz = 100

window.CRAFT=[['C','Contexte','le décor de la demande'],['R','Rôle','qui doit parler'],['A','Action','ce que doit faire l\'IA'],['F','Format','quelle forme de réponse'],['T','Ton','quel style, quel registre']];

window.FICHES=[
 {id:'craft',cat:'Usage',title:'Écrire un prompt : CRAFT',html:`<h3>Votre arsenal · CRAFT</h3><p class="sub">5 codes pour un bon prompt</p>
  <div class="craft">${CRAFT.map(([l,t,d])=>`<div><b>${l}</b><span><strong>${t}</strong> : ${d}</span></div>`).join('')}</div>
  <div class="ex"><b>Exemple :</b> <em>Tu es chargé de communication d'un collège</em> (R). <em>Voici une circulaire sur les sorties scolaires</em> (C). <em>Résume-la en 5 points</em> (A) <em>sous forme de message aux familles</em> (F), <em>sur un ton clair et bienveillant</em> (T).</div>`},
 {id:'circulaire',cat:'Usage',title:'Circulaire → infographie',html:`<h3>Circulaire → infographie</h3><p class="sub">Mission 1 · décoder la circulaire</p>
  <div class="lvl"><b>1</b><div><strong>Importer</strong>La circulaire ou le texte officiel (un document publiable).</div></div>
  <div class="lvl"><b>2</b><div><strong>Synthétiser</strong>Faire ressortir les points clés.</div></div>
  <div class="lvl"><b>3</b><div><strong>Prompter avec CRAFT</strong>Demander une infographie claire pour les familles.</div></div>
  <div class="lvl"><b>4</b><div><strong>Relire et partager</strong>Vérifier chaque information avant diffusion.</div></div>
  <p class="muted" style="margin:8px 0 0">Outil de la mission : NotebookLM.</p>`},
 {id:'reunion',cat:'Usage',title:'Réunion → compte rendu',html:`<h3>Réunion → compte rendu</h3><p class="sub">Mission 2 · capturer la réunion</p>
  <div class="lvl"><b>1</b><div><strong>Enregistrer</strong>Avec l'accord de tous les participants.</div></div>
  <div class="lvl"><b>2</b><div><strong>Transcrire</strong>Obtenir le texte, intervenant par intervenant.</div></div>
  <div class="lvl"><b>3</b><div><strong>Structurer</strong>Synthèse, actions (qui, quoi, quand), points de vigilance.</div></div>
  <div class="lvl"><b>4</b><div><strong>Relire et diffuser</strong>Le compte rendu reste celui de l'équipe.</div></div>
  <p class="muted" style="margin:8px 0 0">Outil de la mission : Assistant Transcripts.</p>`},
 {id:'notebooklm',cat:'Outil',title:'NotebookLM',html:`<h3>NotebookLM</h3><p class="sub">Google · désormais aussi appelé Gemini Notebook</p>
  <div class="lvl"><b>1</b><div><strong>Vos sources, et seulement elles</strong>Il répond à partir des documents que vous déposez (PDF, Word, pages web, audio), avec des citations.</div></div>
  <div class="lvl"><b>2</b><div><strong>Ce qu'il produit</strong>Synthèse, FAQ, carte mentale, infographie, diaporama, résumé audio ou vidéo, quiz.</div></div>
  <div class="lvl"><b>3</b><div><strong>Outil grand public</strong>Uniquement des documents publiables : circulaires, textes officiels. Jamais de données d'élèves ni de documents internes.</div></div>
  <div class="lvl"><b>4</b><div><strong>Vérifier</strong>Une citation dit d'où vient l'information, pas qu'elle est juste.</div></div>
  <p class="muted" style="margin:8px 0 0"><a href="https://notebooklm.google.com" target="_blank" rel="noopener">notebooklm.google.com</a></p>`},
 {id:'transcripts',cat:'Outil',title:'Assistant Transcripts',html:`<h3>Assistant Transcripts</h3><p class="sub">L'outil de l'État pour vos réunions</p>
  <div class="lvl"><b>1</b><div><strong>Enregistrer</strong>Depuis l'ordinateur ou le téléphone, ou importer un fichier audio, <em>avec l'accord des participants</em>.</div></div>
  <div class="lvl"><b>2</b><div><strong>Transcrire</strong>Texte horodaté, découpé par intervenant.</div></div>
  <div class="lvl"><b>3</b><div><strong>Structurer</strong>Premier jet de compte rendu avec l'IA dans Docs.</div></div>
  <div class="lvl"><b>4</b><div><strong>Relire et diffuser</strong>Noms propres et formulations à vérifier.</div></div>
  <p class="muted" style="margin:8px 0 0">À éviter : situations sensibles (conseil de discipline, données confidentielles). L'audio est supprimé au bout d'un mois. <a href="https://transcripts.numerique.gouv.fr" target="_blank" rel="noopener">transcripts.numerique.gouv.fr</a></p>`},
 {id:'vittascience',cat:'Outil',title:'Vittascience · défi images',html:`<h3>Vittascience · défi images</h3><p class="sub">Mission hebdo : une image à décoder avec l'IA</p>
  <div class="lvl"><b>1</b><div><strong>Observer</strong>Une nouvelle image chaque semaine.</div></div>
  <div class="lvl"><b>2</b><div><strong>Analyser</strong>Comprendre comment elle a pu être produite.</div></div>
  <div class="lvl"><b>3</b><div><strong>Légender</strong>Écrire le prompt, comme dans le warm-up.</div></div>
  <div class="lvl"><b>4</b><div><strong>Partager</strong>Avec vos équipes.</div></div>
  <p class="muted" style="margin:8px 0 0">Ressources : <a href="https://edurl.fr/padressources" target="_blank" rel="noopener">edurl.fr/padressources</a></p>`},
 {id:'niveaux',cat:'Cadre',title:"Cadre d'usage : qui a droit à quoi ?",html:`<h3>Cadre d'usage</h3><p class="sub">IA en éducation : qui a droit à quoi ?</p>
  <div class="lvl"><b>01</b><div><strong>École · <em>sensibiliser</em></strong>Découvrir les bases de l'IA. Les élèves ne manipulent pas d'IA générative.</div></div>
  <div class="lvl"><b>02</b><div><strong>Dès la 4e · <em>encadrer</em></strong>Usage en classe limité, encadré, expliqué et accompagné par l'enseignant.</div></div>
  <div class="lvl"><b>03</b><div><strong>Lycée · <em>autonomiser</em></strong>Usage autonome, dans un cadre d'apprentissage défini explicitement par l'enseignant.</div></div>
  <p class="muted" style="margin:8px 0 0">L'IA est autorisée si elle sert les apprentissages et respecte le cadre. Source : ministère, juin 2025.</p>`},
 {id:'regles',cat:'Cadre',title:'Les règles du cadre',html:`<h3>Les règles du cadre</h3><p class="sub">6 consignes pour toute la communauté éducative</p><ul class="rules">
  <li><b>01</b><div><strong>DONNÉES</strong>Dans une IA grand public : seulement des données publiables ou anonymisées.</div></li>
  <li><b>02</b><div><strong>COMPTES</strong>Jamais de compte élève sur une IA grand public.</div></li>
  <li><b>03</b><div><strong>TRANSPARENCE</strong>Signaler l'usage de l'IA dans toute prise de décision.</div></li>
  <li><b>04</b><div><strong>ÉVALUATION</strong>IA sans autorisation ni travail personnel = fraude. Pas de détecteurs, peu fiables.</div></li>
  <li><b>05</b><div><strong>ESPRIT CRITIQUE</strong>Vérifier les réponses, croiser les sources.</div></li>
  <li><b>06</b><div><strong>SOBRIÉTÉ</strong>Une recherche web suffit ? On renonce à l'IA.</div></li></ul>`},
 {id:'securite',cat:'Cadre',title:'Protocole sécurité (RGPD)',html:`<h3>Protocole sécurité</h3><p class="sub">RGPD : 4 règles non négociables pour l'agent</p><ul class="rules">
  <li><b>01</b><div><strong>JAMAIS</strong>de données personnelles d'élèves.</div></li>
  <li><b>02</b><div><strong>VÉRIFIER</strong>les sources et les faits (hallucinations).</div></li>
  <li><b>03</b><div><strong>CITER</strong>l'usage de l'IA dans la communication.</div></li>
  <li><b>04</b><div><strong>RESPECTER</strong>le droit d'auteur des contenus utilisés.</div></li></ul>`}
];

window.ORIG=[["Photographie","s1"]," d'un ",["buste","q1"]," en ",["plâtre peint","s3"]," de ",["Marianne","w1"],", allégorie de la ",["République","w1"]," française : une ",["jeune femme","w2"]," aux ",["cheveux bouclés","d7"],", coiffée d'un ",["bonnet","d2"]," ",["phrygien","d1"]," ",["rouge","d3"],", vêtue d'un ",["drapé","d4"]," ",["bleu","d5"]," orné d'une ",["frise grecque","d6"]," blanche, posée sur un ",["piédestal","o2"],". ",["Fond noir","o1"],", ",["éclairage","s2"]," de musée."];

// ---------------------------------------------------------------------------
// Déroulé. p = numéro de la diapo (slides/sNN.webp) ; sans p, un bloc de texte (k, h, t) remplace la diapo.
// mod = l'activité affichée à droite : join, cloud, profil, warmup, reveal, info (fiche), qcm, podium, text.
// cat sert aux couleurs de la barre d'étapes : Mission, Usage, Outil, Cadre, Quiz.
const fiche=id=>FICHES.find(f=>f.id===id);
const STEPS=[
 {id:'accueil',cat:'Mission',nav:'Accueil / QR code',p:1,mod:{type:'join'}},
 {id:'meteo',cat:'Mission',nav:'Météo des agents',k:'Ouverture',h:'Météo des agents',t:"Répondez depuis votre téléphone, en un mot ou deux. Les mots qui reviennent souvent grossissent.",mod:{type:'cloud',q:'En un mot, comment allez-vous ?'}},
 {id:'profil',cat:'Mission',nav:'Profil IA',k:'Icebreaker',h:'Quel agent IA êtes-vous ?',t:"Choisissez la carte qui vous ressemble le plus. Les résultats de la salle s'affichent en direct.",mod:{type:'profil'}},
 {id:'warmup',cat:'Mission',nav:'Warm-up : le prompt',p:3,mod:{type:'warmup'}},
 {id:'revelation',cat:'Mission',nav:'Révélation',p:3,mod:{type:'reveal'}},
 {id:'craft',cat:'Usage',nav:'CRAFT',p:5,mod:{type:'info',f:'craft'}},
 {id:'vitta',cat:'Outil',nav:'Vittascience',p:4,mod:{type:'info',f:'vittascience'}},
 {id:'m1',cat:'Usage',nav:'Mission 1',p:6},
 {id:'circulaire',cat:'Usage',nav:'Circulaire → infographie',p:7,mod:{type:'info',f:'circulaire'}},
 {id:'notebooklm',cat:'Outil',nav:'NotebookLM',k:'Outil · Mission 1',h:'NotebookLM',t:"L'assistant de recherche de Google : il travaille uniquement à partir des documents que vous lui donnez.",mod:{type:'info',f:'notebooklm'}},
 {id:'m2',cat:'Usage',nav:'Mission 2',p:9},
 {id:'reunion',cat:'Usage',nav:'Réunion → compte rendu',p:10,mod:{type:'info',f:'reunion'}},
 {id:'transcripts',cat:'Outil',nav:'Assistant Transcripts',k:'Outil · Mission 2',h:'Assistant Transcripts',t:"L'outil de l'État (La Suite numérique) pour transcrire vos réunions et préparer un compte rendu.",mod:{type:'info',f:'transcripts'}},
 {id:'avous',cat:'Usage',nav:'À vous !',p:11},
 {id:'debrief',cat:'Usage',nav:'Debriefing',p:12},
 {id:'securite',cat:'Cadre',nav:'Protocole sécurité',p:13,mod:{type:'info',f:'securite'}},
 {id:'niveaux',cat:'Cadre',nav:"Cadre d'usage",p:14,mod:{type:'info',f:'niveaux'}},
 {id:'regles',cat:'Cadre',nav:'Règles du cadre',p:15,mod:{type:'info',f:'regles'}},
 {id:'quiz',cat:'Quiz',nav:'Quiz du cadre',p:16,mod:{type:'text',html:`<h3>Quiz du cadre</h3><p>${QUIZ.length} questions, une à la fois. Répondez sur votre téléphone : la bonne réponse s'affiche quand l'animatrice la révèle.</p><p>Chaque bonne réponse rapporte des points pour le podium.</p>`}},
 ...QUIZ.map((q,i)=>({id:'q'+(i+1),cat:'Quiz',nav:'Question '+(i+1),k:`Quiz du cadre · question ${i+1} / ${QUIZ.length}`,h:q.q,small:true,mod:{type:'qcm',qi:i}})),
 {id:'podium',cat:'Mission',nav:'Podium',k:'Fin de mission',h:'Le podium des agents',t:"Warm-up (sur 100) + quiz (sur 100). Ajoutez votre nom de code pour apparaître au classement.",mod:{type:'podium'}},
 {id:'kit',cat:'Mission',nav:'Equipment kit',p:17},
 {id:'recap',cat:'Mission',nav:'Récapitulatif',p:18},
 {id:'accomplie',cat:'Mission',nav:'Mission accomplie',p:19},
 {id:'fin',cat:'Mission',nav:'Un mot pour finir',p:20,mod:{type:'cloud',q:'Un mot pour finir'}}
];
