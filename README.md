# Opération IA – activité mobile pour chefs d'établissement

Activité web sur téléphone : profil IA, mission « retrouver le prompt » (buste de la République), quiz sur le cadre d'usage de l'IA en éducation et l'Assistant Transcripts, classement collectif.

## Les deux interfaces

- **Joueurs** : `https://silverteacher.github.io/operationIA/` (le QR code y mène). Les téléphones affichent l'étape projetée : les joueurs ne peuvent rien lancer seuls. Un bouton « Rafraîchissez la page » est proposé si l'écran ne correspond pas à la projection.
- **Animatrices** : `https://silverteacher.github.io/operationIA/admin.html`, protégée par mot de passe.
  - Le **déroulé** (colonne de gauche) liste les 15 étapes ; « Suivant » / « Précédent » (ou les flèches du clavier, ou une télécommande de présentation) font avancer l'écran projeté et tous les téléphones.
  - Étapes : accueil (QR), profil IA, warm-up, révélation du prompt, fiches **Usages** (CRAFT, circulaire → infographie, réunion → compte rendu), fiches **Outils** (NotebookLM, Assistant Transcripts, Vittascience), fiches **Cadre** (niveaux, règles, protocole sécurité), quiz, résultats.
  - « Afficher aussi » : classement, profils, mur des prompts ou QR plein écran, sans changer l'étape des joueurs.
  - « ↺ Réinitialiser » vide le classement et renvoie tous les joueurs à l'accueil (pour un nouveau groupe).
  - « Mode projection » cache les commandes (touche Échap pour revenir).
- Les fiches se modifient dans `content.js`.

## Base de données (Firebase Realtime Database)

L'adresse de la base est dans `config.js`. Dans la console Firebase, onglet **Règles**, coller le contenu de `firebase-rules.json` en remplaçant `VOTRE-MOT-DE-PASSE` par le mot de passe des animatrices, puis **Publier**.

Le mot de passe n'est écrit que dans les règles Firebase (invisibles du public), jamais dans les pages : c'est la base qui refuse les commandes sans le bon mot de passe. Cela suffit pour une formation ; ce n'est pas une sécurité de niveau bancaire (les joueurs, eux, peuvent écrire leur propre score sans compte).

Données enregistrées : pseudo, profil choisi, scores et meilleur prompt. Aucun nom réel n'est demandé.

## Sources du quiz

- Cadre d'usage de l'IA en éducation (ministère, juin 2025) : https://www.education.gouv.fr/cadre-ia
- Assistant Transcripts (DINUM, La Suite numérique) : https://transcripts.numerique.gouv.fr
