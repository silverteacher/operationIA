# Opération IA – activité mobile pour chefs d'établissement

Activité web sur téléphone : profil IA, mission « retrouver le prompt » (buste de la République), quiz sur le cadre d'usage de l'IA en éducation et l'Assistant Transcripts, classement collectif.

## Les deux interfaces

- **Joueurs** : `https://silverteacher.github.io/operationIA/` (le QR code y mène). Bouton « QR » en haut à droite pour le montrer à un voisin.
- **Animatrices** : `https://silverteacher.github.io/operationIA/admin.html`, protégée par mot de passe.
  - Ouvrir les dossiers un par un (Accueil, Profil IA, Warm-up, Quiz) : les joueurs attendent le signal avant chaque étape.
  - Vues à projeter : classement, profils de la salle, mur des prompts, QR plein écran. Le QR code reste affiché en permanence sur le côté.
  - « Nouvelle session » : vide le classement et renvoie tous les joueurs à l'accueil (pour un nouveau groupe).
  - « Mode projection » cache les boutons de pilotage (touche Échap pour revenir).

## Base de données (Firebase Realtime Database)

L'adresse de la base est dans `config.js`. Dans la console Firebase, onglet **Règles**, coller le contenu de `firebase-rules.json` en remplaçant `VOTRE-MOT-DE-PASSE` par le mot de passe des animatrices, puis **Publier**.

Le mot de passe n'est écrit que dans les règles Firebase (invisibles du public), jamais dans les pages : c'est la base qui refuse les commandes sans le bon mot de passe. Cela suffit pour une formation ; ce n'est pas une sécurité de niveau bancaire (les joueurs, eux, peuvent écrire leur propre score sans compte).

Données enregistrées : pseudo, profil choisi, scores et meilleur prompt. Aucun nom réel n'est demandé.

## Sources du quiz

- Cadre d'usage de l'IA en éducation (ministère, juin 2025) : https://www.education.gouv.fr/cadre-ia
- Assistant Transcripts (DINUM, La Suite numérique) : https://transcripts.numerique.gouv.fr
