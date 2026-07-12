# NOUR — Univers Éducatif Intelligent

Application éducative pour enfants algériens (6-14 ans), trilingue (Arabe /
Français / Anglais), alignée sur le programme scolaire algérien, avec
mascotte vocale, royaumes de matières, système de récompenses et espace
parent.

## Structure du dépôt

```
nour-repo/
├── apps/
│   └── web-prototype/       Prototype interactif (React) — l'app que vous
│                             pouvez tester dès maintenant dans le navigateur.
│                             C'est la référence fonctionnelle de l'expérience
│                             à reproduire sur mobile (Flutter).
├── content/                 Banque de questions, par royaume, par cycle
│                             (c1 = 6-8 ans, c2 = 9-11 ans, college = 12-14 ans).
│                             420 questions (10 royaumes × 3 cycles × 14) — voir
│                             "Faire grandir le contenu" ci-dessous. Une copie
│                             identique vit dans apps/web-prototype/src/content/
│                             (générée automatiquement, voir plus bas).
├── stories/                 Histoires courtes à valeur éducative
│                             (sagesse, solidarité, courage, respect, valeurs
│                             islamiques générales). 40 histoires, entièrement
│                             trilingues (AR/FR/EN), avec une morale distincte
│                             par histoire. Générées depuis
│                             `scripts/data/nour-histoires-source.json` (la
│                             source éditable) via `scripts/generate_stories.py`.
│                             Copie synchronisée dans
│                             apps/web-prototype/src/stories/.
├── functions/                Cloud Functions Firebase (calcul du score et
│                             des récompenses côté serveur — jamais côté client,
│                             pour éviter la triche).
├── scripts/
│   ├── generate_content.py  Génère content/*.json (source de vérité éditable)
│   ├── generate_stories.py  Génère stories/stories.json
│   └── seed_firestore.js    Importe content/ et stories/ dans Firestore
├── firebase.json            Configuration du projet Firebase
├── firestore.rules          Règles de sécurité (lecture publique du contenu,
│                             écriture interdite côté client ; profils enfants
│                             privés par compte parent)
└── firestore.indexes.json
```

## Ce qui est réellement prêt

- **Le prototype `apps/web-prototype`** : toute l'expérience utilisateur
  (onboarding, mascotte, carte des royaumes, quiz, récompenses, ville,
  passeport, histoires, espace parent), interface 100% bascule AR/FR/EN
  avec RTL en arabe, et narration audio de la mascotte via la synthèse
  vocale du navigateur, qui change de langue automatiquement.
- **La banque de contenu** (`content/`, `stories/`) : 420 questions
  vérifiables (10 royaumes × 3 cycles × 14 questions), et **40 histoires
  entièrement trilingues** (AR/FR/EN, avec morale et niveau d'âge par
  histoire). C'est un socle solide, pas encore "des milliers" pour les
  questions — voir plus bas comment l'étendre correctement. Le prototype web
  charge tout ce contenu dynamiquement (`import.meta.glob` pour les
  questions, import direct pour les histoires) depuis
  `apps/web-prototype/src/content/` et `.../src/stories/` — rien n'est plus
  codé en dur dans le composant, donc régénérer `content/` ou `stories/`
  (via les scripts Python) met l'app à jour automatiquement.
- **Le schéma Firestore + les règles de sécurité** : structure prête à
  recevoir ce contenu et à protéger les profils enfants.
- **Les Cloud Functions** : le calcul du score/XP se fait côté serveur
  (`submitQuizResult`), pas dans l'app, pour que rien ne puisse être triché
  en modifiant le client.

## Ce qui reste à faire pour un vrai lancement

1. **Créer un vrai projet Firebase** (console.firebase.google.com), activer
   Firestore, Authentication et Functions, puis :
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use --add          # relier ce dossier à votre projet Firebase
   firebase deploy --only firestore:rules,functions
   node scripts/seed_firestore.js   # après avoir suivi les instructions du script
   ```
2. **Construire le client mobile Flutter.** Ce dépôt contient un prototype
   web (React) qui sert de référence UX exacte à reproduire — mais Flutter
   nécessite son propre SDK et son propre développeur ; ce n'est pas
   généré ici. Le prototype React reste utilisable tel quel comme
   version web/PWA si vous préférez lancer plus vite sans app native.
3. **Faire grandir le contenu vers "des milliers de questions"**, sans
   perdre en qualité :
   - Éditez `scripts/generate_content.py` (ou remplacez-le par un export
     CSV/Google Sheets → JSON) pour ajouter des questions, puis relancez
     `python3 scripts/generate_content.py` et `node scripts/seed_firestore.js`.
   - **Toute question liée à l'Éducation Islamique doit être relue par une
     personne qualifiée avant publication.** Ce n'est pas une formalité :
     c'est ce qui protège la confiance des familles et la crédibilité de
     l'app. Le contenu actuel se limite volontairement à des faits larges
     et consensuels (les 5 prières, le Ramadan, la Zakat...), sans entrer
     dans des questions de jurisprudence.
   - Même exigence pour l'Histoire d'Algérie (faits vérifiés) et les
     traductions en arabe/anglais (relecture par un locuteur natif).
4. **Voix de mascotte adaptée aux enfants, chaleureuse, multilingue.**
   Le bouton 🔊 fonctionne déjà : il essaie de jouer un fichier audio
   pré-généré (`apps/web-prototype/public/audio/{fr,ar,en}/{story-id}.mp3`)
   et se rabat automatiquement sur la synthèse vocale du navigateur si ce
   fichier n'existe pas encore. Pour générer les vrais fichiers :
   1. Choisissez un service (voir comparatif dans la conversation — Google
      Cloud TTS recommandé pour le meilleur volume gratuit, 1M
      caractères/mois à vie).
   2. Récupérez une clé API et écoutez quelques voix candidates avant de
      choisir (lien dans les commentaires du script).
   3. `export GOOGLE_TTS_API_KEY="votre-clé"` puis
      `node scripts/generate_audio.js` — génère les 40 histoires × 3
      langues (~100K caractères, largement dans le quota gratuit).
   4. Écoutez, ajustez `VOICE_MAP` dans le script si une voix ne convient
      pas, régénérez juste cette histoire :
      `node scripts/generate_audio.js hist-07`.
   Les fichiers générés sont servis comme n'importe quel fichier statique
   par Firebase Hosting (gratuit, aucune carte requise) — pas besoin de
   Firebase Storage (qui nécessite désormais le plan payant Blaze).
5. **Paiement, distribution, école pilote** : voir le document
   `NOUR-plan-de-lancement.docx` fourni séparément.

## Mise en route Firebase (checklist)

1. Créer le projet sur console.firebase.google.com (plan Spark, gratuit,
   aucune carte requise pour démarrer).
2. Activer **Authentication** (email/mot de passe au minimum) — l'app
   actuelle ne crée pas encore de vrais comptes parents, tout est stocké
   en local sur l'appareil. Sans ça, pas de sauvegarde multi-appareil.
3. Activer **Firestore**, puis :
   ```bash
   firebase login
   firebase use --add
   firebase deploy --only firestore:rules
   node scripts/seed_firestore.js
   ```
4. Construire et déployer le site :
   ```bash
   cd apps/web-prototype && npm run build && cd ../..
   firebase deploy --only hosting
   ```
5. Déployer les Cloud Functions : `firebase deploy --only functions`
   (gratuit jusqu'à 2M d'appels/mois sur le plan Spark actuellement — la
   console Firebase vous préviendra clairement si une carte est requise).

## Note sur les scripts d'import alternatifs

Si on vous a fourni un script `import-nour-content.js` avec un fichier
`nour-questions-trilingue.json`, sachez qu'il utilise une structure
Firestore différente (`content_questions/{categorie}/items/{id}` et
`content_stories/{id}` avec des champs en français comme `question`,
`reponse`, `titre`, `texte`) — incompatible avec la structure déjà en place
ici (`kingdoms/{id}/questions/{id}` et `stories/{id}`, régies par
`firestore.rules`). Faire cohabiter les deux créerait deux bases de contenu
parallèles et désynchronisées. Le contenu des histoires trilingues a donc
été repris et adapté au schéma existant (`scripts/generate_stories.py`) au
lieu d'ajouter un second pipeline d'import. Si un futur lot de contenu (par
exemple les questions trilingues) arrive dans ce même format alternatif,
il faudra soit l'adapter au schéma existant, soit migrer tout le projet
vers le nouveau schéma — pas les deux en parallèle.

## Lancer le prototype web en local

```bash
cd apps/web-prototype
npm install
npm run dev
```

(Le prototype utilise l'API `window.storage` fournie par l'environnement
Claude.ai pour la persistance ; en dehors de cet environnement, remplacez
ces appels par Firestore côté client en suivant le schéma ci-dessus.)
