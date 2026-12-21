# Opération IA · Communication augmentée

Une seule page, la même pour tout le monde, qui suit la présentation en direct :
la diapo à gauche, l'activité du moment à droite (nuage de mots, vote du profil IA,
warm-up « retrouvez le prompt », quiz du cadre d'usage, podium).

- **Participants** : https://silverteacher.github.io/operationIA/ (QR code affiché à l'accueil et en bas à droite de l'écran).
- **Animatrices** : https://silverteacher.github.io/operationIA/?anim (mot de passe). L'ancienne adresse `admin.html` y mène aussi.

## Piloter
- Barre des étapes en haut, ou « Suivant ▶ » / « ◀ Précédent » en bas, ou les flèches du clavier (et la télécommande).
- Quiz : touche **R** ou bouton « Révéler la réponse ».
- **Q** : QR code en plein écran. « Plein écran » masque les commandes.
- « Réinitialiser cette étape » efface les réponses de l'étape. « ↺ Tout réinitialiser » repart de zéro pour un nouveau groupe.

## Modifier le contenu
Tout est dans `data.js` : le déroulé (`STEPS`), les questions du quiz (`QUIZ`), les fiches (`FICHES`), les profils et le score du warm-up.
Les diapos sont dans `slides/` (images du diaporama IA_New1).

## Base de données (Firebase Realtime Database)
L'adresse de la base est dans `config.js`. Les règles à coller dans Firebase (onglet **Règles**) sont dans
`firebase-rules.json` : remplacez `VOTRE-MOT-DE-PASSE` par le mot de passe des animatrices, puis **Publier**.
Le mot de passe n'est écrit nulle part dans le site : c'est Firebase qui le vérifie. Protection légère, adaptée à une formation.
