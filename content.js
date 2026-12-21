// Contenu partagé par l'application joueurs et l'espace animatrices (fiches issues du diaporama IA_New1)
window.CRAFT=[['C','Contexte','le décor de la demande'],['R','Rôle','qui doit parler'],['A','Action','ce que doit faire l\'IA'],['F','Format','quelle forme de réponse'],['T','Ton','quel style, quel registre']];
window.craftHTML=function(){return `<strong style="font-family:Anton,sans-serif;font-weight:400;font-size:24px">Votre arsenal · protocole CRAFT</strong>
  <p style="margin:2px 0 0;font-size:14px">Pour un texte (circulaire, compte rendu, message aux familles), 5 codes pour un bon prompt :</p>
  <div class="craft">${CRAFT.map(([l,t,d])=>`<div><b>${l}</b><span><strong>${t}</strong> : ${d}</span></div>`).join('')}</div>
  <div class="ex"><b>Exemple :</b> <em>Tu es chargé de communication d'un collège</em> (R). <em>Voici une circulaire sur les sorties scolaires</em> (C). <em>Résume-la en 5 points</em> (A) <em>sous forme de message aux familles</em> (F), <em>sur un ton clair et bienveillant</em> (T).</div>`}
window.BRIEF=[
 `<h3>Cadre d'usage</h3><p class="sub">IA en éducation : qui a droit à quoi ?</p>
  <div class="lvl"><b>01</b><div><strong>École · <em>sensibiliser</em></strong>Découvrir les bases de l'IA. Les élèves ne manipulent pas d'IA générative.</div></div>
  <div class="lvl"><b>02</b><div><strong>Dès la 4e · <em>encadrer</em></strong>Usage en classe limité, encadré, expliqué et accompagné par l'enseignant.</div></div>
  <div class="lvl"><b>03</b><div><strong>Lycée · <em>autonomiser</em></strong>Usage autonome, dans un cadre d'apprentissage défini explicitement par l'enseignant.</div></div>
  <p class="muted" style="margin:8px 0 0">L'IA est autorisée si elle sert les apprentissages et respecte le cadre. Source : ministère, juin 2025.</p>`,
 `<h3>Les règles du cadre</h3><p class="sub">6 consignes pour toute la communauté éducative</p><ul class="rules">
  <li><b>01</b><div><strong>DONNÉES</strong>Dans une IA grand public : seulement des données publiables ou anonymisées.</div></li>
  <li><b>02</b><div><strong>COMPTES</strong>Jamais de compte élève sur une IA grand public.</div></li>
  <li><b>03</b><div><strong>TRANSPARENCE</strong>Signaler l'usage de l'IA dans toute prise de décision.</div></li>
  <li><b>04</b><div><strong>ÉVALUATION</strong>IA sans autorisation ni travail personnel = fraude. Pas de détecteurs, peu fiables.</div></li>
  <li><b>05</b><div><strong>ESPRIT CRITIQUE</strong>Vérifier les réponses, croiser les sources.</div></li>
  <li><b>06</b><div><strong>SOBRIÉTÉ</strong>Une recherche web suffit ? On renonce à l'IA.</div></li></ul>`,
 `<h3>Protocole sécurité</h3><p class="sub">RGPD : 4 règles non négociables pour l'agent</p><ul class="rules">
  <li><b>01</b><div><strong>JAMAIS</strong>de données personnelles d'élèves.</div></li>
  <li><b>02</b><div><strong>VÉRIFIER</strong>les sources et les faits (hallucinations).</div></li>
  <li><b>03</b><div><strong>CITER</strong>l'usage de l'IA dans la communication.</div></li>
  <li><b>04</b><div><strong>RESPECTER</strong>le droit d'auteur des contenus utilisés.</div></li></ul>`,
 `<h3>Assistant Transcripts</h3><p class="sub">L'outil de l'État pour vos réunions</p>
  <div class="lvl"><b>1</b><div><strong>Enregistrer</strong>Depuis l'ordinateur ou le téléphone, ou importer un fichier audio, <em>avec l'accord des participants</em>.</div></div>
  <div class="lvl"><b>2</b><div><strong>Transcrire</strong>Texte horodaté, découpé par intervenant.</div></div>
  <div class="lvl"><b>3</b><div><strong>Structurer</strong>Premier jet de compte rendu avec l'IA dans Docs.</div></div>
  <div class="lvl"><b>4</b><div><strong>Relire et diffuser</strong>Noms propres et formulations à vérifier. Le compte rendu reste le vôtre.</div></div>
  <p class="muted" style="margin:8px 0 0">À éviter : situations sensibles (conseil de discipline, données confidentielles). L'audio est supprimé au bout d'un mois. <a href="https://transcripts.numerique.gouv.fr" target="_blank" rel="noopener" style="color:var(--red)">transcripts.numerique.gouv.fr</a></p>`
];
