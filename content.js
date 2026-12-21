// Contenu partagé par l'application joueurs (index.html) et l'espace animatrices (admin.html).
// Fiches issues du diaporama IA_New1, rangées en 3 familles : Usage, Outil, Cadre.
// SEQ = le déroulé de la séance : l'animatrice avance d'une étape, l'écran projeté et les téléphones suivent.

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

window.SEQ=[
 {id:'accueil',cat:'Mission',label:'Accueil et inscriptions'},
 {id:'profil',cat:'Mission',label:'Profil IA'},
 {id:'warmup',cat:'Mission',label:'Warm-up : écrire le prompt'},
 {id:'revelation',cat:'Mission',label:'Révélation du prompt'},
 ...FICHES.map(f=>({id:'f-'+f.id,cat:f.cat,label:f.title})),
 {id:'quiz',cat:'Mission',label:'Quiz'},
 {id:'resultats',cat:'Mission',label:'Résultats et classement'}
];
window.ficheHTML=function(id){const f=FICHES.find(x=>'f-'+x.id===id||x.id===id);return f?`<p class="cat cat-${f.cat.toLowerCase()}">${f.cat}</p>${f.html}`:''};

// Prompt d'origine de l'image mystère (segments marqués par l'identifiant du critère de score)
window.ORIG=[["Photographie","s1"]," d'un ",["buste","q1"]," en ",["plâtre peint","s3"]," de ",["Marianne","w1"],", allégorie de la ",["République","w1"]," française : une ",["jeune femme","w2"]," aux ",["cheveux bouclés","d7"],", coiffée d'un ",["bonnet","d2"]," ",["phrygien","d1"]," ",["rouge","d3"],", vêtue d'un ",["drapé","d4"]," ",["bleu","d5"]," orné d'une ",["frise grecque","d6"]," blanche, posée sur un ",["piédestal","o2"],". ",["Fond noir","o1"],", ",["éclairage","s2"]," de musée."];
