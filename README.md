# Site Botanico Bénin avec espace administrateur

Site vitrine dynamique : annonces, catalogue animé, offres d'emploi, pages de services détaillées, formulaire de contact, et un espace
administrateur pour tout gérer sans toucher au code. Nécessite Node.js 18 ou plus et Nodemailer pour les notifications par e-mail.

## Démarrer
1. Installer Node.js 18+ (nodejs.org) sur le serveur ou l'ordinateur.
2. Dans ce dossier, installer les dépendances avec `npm install`, puis démarrer avec `npm start`. Le site s'ouvre sur http://localhost:3000.
3. Configurer les variables SMTP dans l'environnement du processus pour recevoir les candidatures et demandes par e-mail.
4. À la première installation, la console affiche un **code d'installation**. Ouvrez
   `http://localhost:3000/#admin` (ou le lien « Espace administrateur » en bas de page), saisissez le code,
   choisissez votre identifiant et un mot de passe de 10 caractères minimum.

### Notifications par e-mail
Le formulaire de contact exige un nom, une adresse e-mail, un objet et un message; il envoie la demande à `MAIL_TO` (par défaut `cicadafrica@gmail.com`) avec Nodemailer et définit l'adresse du visiteur en `Reply-To`. Configurez `SMTP_HOST`, `SMTP_USER` et `SMTP_PASSWORD`; `SMTP_PORT` vaut 587 par défaut, `SMTP_SECURE=1` active TLS direct (par exemple sur le port 465), et `SMTP_FROM` permet de définir l'expéditeur. Les secrets doivent rester dans l'environnement du serveur, jamais dans les fichiers du projet. Si l'envoi échoue, la demande reste enregistrée dans l'administration et le formulaire affiche une erreur explicite. Les candidatures sont également notifiées et leur CV PDF est joint.

## Utiliser l'espace administrateur
- **Annonces** : promotions, arrivages, événements, avec jusqu'à 5 images ou vidéos par annonce. Une annonce épinglée passe en premier et défile dans le bandeau sous l'accueil.
- **Catalogue** : nom, catégorie, prix en FCFA (vide = « sur demande »), promotion en %, statut (disponible, sur demande, rupture), badge « Nouveau », photo (téléversée ou choisie parmi celles du site).
- **Emplois** : intitulé, contrat, lieu, description, profil, date limite (l'offre est marquée clôturée ensuite).
- **Messages** : demandes de projet et candidatures reçues, avec réponse WhatsApp en un clic. Les CV PDF joints aux candidatures peuvent être téléchargés depuis l'administration.
- **Réglages** : numéro WhatsApp, téléphone, adresse, changement de mot de passe.
Chaque élément peut être masqué sans être supprimé.

## Mise en ligne
- Variables : `PORT` (défaut 3000), `HTTPS_ONLY=1` (cookie Secure, à activer derrière HTTPS), `TRUST_PROXY=1` (derrière Nginx/Caddy, pour limiter les tentatives par adresse IP réelle), paramètres SMTP ci-dessus.
- Placez un proxy HTTPS (Caddy, Nginx) devant le serveur. Gardez le processus actif avec pm2 ou systemd.
- **Sauvegarde** : copiez régulièrement le dossier `data/` (contenu, médias téléversés et CV privés).
- Mot de passe perdu : arrêtez le serveur, lancez `node server.js --reset-admin`, relancez, recréez l'accès avec le nouveau code.

## Sécurité intégrée
Mots de passe hachés (scrypt), session HttpOnly SameSite=Strict, en-tête anti-CSRF, 8 tentatives de connexion par 10 minutes,
8 messages par heure et par visiteur, politique CSP stricte (aucun script en ligne), formats des médias et CV vérifiés, tailles limitées. Les CV ne sont accessibles qu'après connexion à l'administration.

## Structure
`server.js` (serveur + API) · `public/index.html` (site) · `public/service.html` (modèle de page détaillée) · `public/js/services.js` (contenu des services) · `public/js/footer.js` (pied de page) · `data/db.json` (données, créé au premier lancement) · `data/uploads/` (photos et vidéos publiques) · `data/cvs/` (CV privés).

## Photos des services
Chaque service (page `service.html?service=…` et carte d'accueil) affiche la photo indiquée dans `public/js/services.js`.
Les photos fournies pour les services (bonsaï, terrarium, entretien, aménagement) et pour les plantes sont dans `public/img/services/` et `public/img/plantes/`. Quand une photo manque, l'illustration ou l'absence de photo prend le relais.
Pour la remplacer, déposez simplement vos photos (JPG ou WebP, largeur 1600 px conseillée) dans `public/img/services/` avec ces noms, sans rien modifier d'autre :
`bonsai.webp`, `terrarium.webp`, `entretien.webp` (photo principale) et `bonsai-2.webp`, `terrarium-2.webp`, `entretien-2.webp` (photo secondaire de la page).
Si le fichier existe, il remplace automatiquement l'illustration. (La console du navigateur peut signaler des erreurs 404 pour les fichiers non déposés : c'est normal.)

## Photos des plantes
Les fiches de plantes des pages de service (Anthurium, Ficus, Hibiscus…) affichent une photo dès qu'un fichier du bon nom est présent dans `public/img/plantes/`. La liste exacte des noms est dans `public/img/plantes/LISEZ-MOI.txt`. Sans fichier, la fiche s'affiche sans photo. La galerie de l'accueil a été retirée : le catalogue la remplace.

## Pied de page et actions rapides
Le pied de page (`public/js/footer.js`) est partagé par l'accueil et les pages de services. Il propose les boutons Appeler, WhatsApp, Écrire et Itinéraire, les liens vers chaque service et les réseaux sociaux. Le numéro, le WhatsApp et l'adresse suivent les valeurs saisies dans Réglages de l'administration.

## Logo
Le logo `public/img/logo.png` (512 px) et `logo-192.png` (en-tête et pied de page) sont issus du fichier fourni.

## Références horticoles consultées
- [Royal Horticultural Society — Houseplants](https://www.rhs.org.uk/plants/types/houseplants) : choix des plantes d’intérieur et facteurs d’entretien.
- [Bonsai Empire — Bonsai techniques](https://www.bonsaiempire.com/basics) : sélection d’une espèce selon son environnement et principes généraux d’entretien.

Les conseils du site restent généraux : l’espèce, son environnement et les conditions du lieu déterminent les soins à apporter. Les illustrations vectorielles des pages Bonsaïs, Terrariums et Entretien sont des illustrations, pas des photos de réalisations.

## Médias des offres d'emploi
Comme pour les annonces, chaque offre peut recevoir jusqu'à 5 médias (images JPEG/PNG/WebP de 4 Mo max, vidéos MP4/WebM de 18 Mo max) depuis Espace administrateur → Emplois → Modifier. Ils s'affichent en tête de l'offre, avant la description. Les offres existantes sans média restent inchangées.
