# Portfolio d’Eucher ABATTI (`TOBIDEV`)

Portfolio **AI-Augmented & Agentic Software Engineer** au style rouge et noir (inspiré Persona 5), optimisé pour les recruteurs, multilingue (**anglais par défaut** avec bascule FR/EN), responsive mobile, avec fiches projets détaillées, galerie filtrable, CV imprimable, assistant Aether et espace d’administration connecté à Supabase.

## Vidéo motion design

Vidéo de présentation du portfolio (80 s, 1920×1080, style Persona 5 — Anton, rouge `#e60012` sur noir) :

[![Vidéo motion design du portfolio TOBIDEV](assets/img/logo.png)](assets/vid/eucher_abatti_v2_light.mp4)

▶️ **[Lire la vidéo — `assets/vid/eucher_abatti_v2_light.mp4`](assets/vid/eucher_abatti_v2_light.mp4)**

## Contenu du dossier

- `index.html` : la page principale du site (structure HTML uniquement).
- `project.html` : la fiche « étude de cas » d’un projet, ouverte depuis le carrousel ou la galerie.
- `projects.html` : la galerie complète des projets publiés (filtres, recherche, tri, chargement progressif).
- `assets/css/app.css` : tout le style du site principal.
- `assets/css/project-details.css` : le style des fiches projet.
- `assets/css/gallery.css` : le style de la galerie.
- `assets/js/config.js` : configuration publique Supabase partagée (clé publishable, aucun secret).
- `assets/js/api.js` : lecture publique des projets depuis Supabase (recherche, filtres, pagination, détail), avec repli catalogue.
- `assets/js/gallery.js` : rendu et interactions de la galerie `projects.html`.
- `assets/data/taxonomy.json` : référentiel des 40 familles, sous-catégories et tags.
- `assets/data/project-taxonomy.json` : classement initial des projets dans la taxonomie.
- `assets/js/catalog.js` : le catalogue public des vrais projets (données de repli pour les visiteurs et pour `project.html`).
- `assets/js/data.js` : données de départ (profil, CV, compétences), utilitaires et carrousel des projets.
- `assets/js/sections.js` : rendu public (blog, boutique, parcours, à propos, services).
- `assets/js/remote.js` : lecture du contenu publié sur Supabase et envoi du formulaire de contact.
- `assets/js/ui.js` : intro, HUD, palette Ctrl+K.
- `assets/js/effects.js` : Aether, traduction FR/EN (`D18`), CV imprimable, formulaire de contact, mode sobre, effets 3D et orbite.
- `assets/js/project-details.js` : rendu des fiches `project.html` (API puis repli catalogue).
- `assets/js/admin.js` : espace d’administration, chargé seulement à l’ouverture.
- `assets/js/admin-taxonomy.js` : écran Taxonomie de l’admin (familles, sous-catégories, tags, technologies).
- `assets/js/admin-media.js` : écran Médias de l’admin (upload Storage, galeries/couvertures).
- `assets/js/admin-github.js` : écran GitHub (synchronisation des dépôts et commits).
- `assets/js/appearance.js` + `admin-appearance.js` : thème configurable (accent, fond, motion).
- `assets/js/admin-doc.js` : assainit le document publié (projets publiés uniquement, sans messages ni téléphone) ; les brouillons partent dans une table privée.
- `assets/img/` : logo et portrait.
- `supabase/` : scripts SQL de la base, migrations P0/P1 et seed des projets.
- `docs/` : architecture, runbooks (`MIGRATION-P0/1/2`, `GITHUB-SYNC.md`), notes et specs superpowers.
- `tests/` et `scripts/` : outillage de développement (jamais déployé).

## Ouvrir le site

Double-clique sur `index.html`. Une connexion internet est utile pour charger les polices (Anton, Oswald, Inter) et pour récupérer le contenu publié sur Supabase. Sans connexion, des polices de secours s’affichent et le site utilise ses données de repli.

## Utiliser l’espace d’administration

- Clique sur l’icône discrète `🔒` en bas de page, ou appuie sur `Ctrl + Maj + A` (ou `Alt + Maj + A` : sur Chrome, `Ctrl + Maj + A` peut être réservé par le navigateur).
- L’espace est protégé par une connexion GitHub via Supabase. Seuls les comptes présents dans la table `admins` de la base sont autorisés : le navigateur vérifie ton identité auprès du serveur, et la RLS refuse de toute façon l’écriture aux non-admins.
- Menus actifs du back-office (11 rubriques alignées sur le portfolio) : **Tableau de bord, Projets, Compétences, Parcours, Profil, Médiathèque, Catégories & Tags, Catalogue GitHub, Messages, Apparence, Paramètres**.
- Le bouton « Mettre à jour le portfolio » enregistre et te ramène sur le site.
- Quand tu es connecté, tes modifications sont enregistrées dans le navigateur puis poussées vers Supabase (avec un court délai). Le dernier contenu publié est ensuite servi à tous les visiteurs.
- Paramètres, puis Exporter : télécharge un fichier JSON avec l’essentiel du contenu (profil, projets publiés, compétences, réglages).

## Astuces

- `Ctrl + K` : palette de commandes (navigation, projets, articles, son, e-mail), à condition d’avoir activé « Palette de commandes » dans Admin, Paramètres, « Sections et extras ».
- Le coin bas droite affiche la date, le moment de la journée et la section où tu te trouves, avec le sélecteur FR / EN et le bouton du mode sobre.
- Un code secret se cache sur la page : essaie le fameux code Konami (flèches haut, haut, bas, bas, gauche, droite, gauche, droite, B, A).

## Aether, l’assistant écrit

- Aether se balade tout seul sur la page. Clique sur lui pour ouvrir son panneau.
- Saisis une commande ou choisis une suggestion : « résume les projets », « ouvre Clavis », « qui es-tu ? », « qui est Eucher ? », « ses compétences », « va dans le blog », « coupe le son », « raconte une blague ».
- Les commandes connues fonctionnent sans connexion. Les questions libres ne sont pas envoyées à un service externe depuis ce site.
- Aether n’utilise ni micro ni lecture audio : il est uniquement textuel. Les effets sonores du portfolio restent indépendants.
- Le mode sobre masque Aether (le personnage et son panneau). Zéo reste le nom du produit distinct de curseur personnalisé.

## Boutique et dons

- Menu Admin, puis Boutique : ajoute tes produits (animations, templates, codes sources) avec prix, description, contenu inclus, licence et lien de paiement.
- La boutique démarre vide : plus aucun produit de démonstration n’est prérempli. Ce que tu vois publiquement est ce que tu publies.
- Pour encaisser sans serveur : crée un lien de paiement chez une plateforme locale (par exemple FedaPay ou KKiaPay) et colle-le dans « Lien de paiement ». Le bouton « Payer » y mène. Le suivi des ventes se fait chez la plateforme.
- Dons : renseigne le lien de don et, si tu veux, ton texte Mobile Money dans Paramètres. Active ensuite « Dons » projet par projet depuis la fiche du projet dans l’admin.
- Ne vends jamais d’éléments tirés de jeux ou de personnages dont tu n’as pas les droits.

## Langues (anglais par défaut / français)

- Le portfolio s’affiche **en anglais par défaut** (sauf préférence `ea_lang = fr` enregistrée dans le navigateur).
- Le sélecteur **FR / EN** se trouve dans le petit bloc HUD en bas à droite. Le choix est mémorisé.
- Tout le portfolio public est traduit : Hero, navigation, projets, compétences, parcours, à propos, contact, CV imprimable, palette `Ctrl+K` et Aether.
- Pour ajouter une traduction à un texte fixe, ajoute une ligne dans l’objet `D18` (français : anglais) dans `assets/js/effects.js`.

## Bouton Payer

- Chaque produit de la boutique a un bouton « Payer » (ou « Demander un devis » si le prix est sur demande).
- Avec un lien de paiement, il mène à la page de paiement. Sans lien, il ouvre un formulaire de commande qui prépare un e-mail (et un message WhatsApp si tu renseignes ton numéro dans Paramètres).

## Services et demandes de projet

- La section « Ce que je propose » présente les services (4 au départ) et ta méthode de travail. Ils se gèrent dans Admin, menu Services (ajouter, modifier, réordonner, supprimer, version anglaise). Relis les textes de départ : ils sont à adapter à ton offre réelle.
- Les services alimentent aussi le choix « Type de projet » du formulaire « Démarrer un projet ». Le titre et la description de Paramètres alimentent la description pour les moteurs de recherche.
- Le formulaire « Démarrer un projet » (section Contact) envoie ta demande dans la messagerie privée de l’admin quand Supabase est configuré ; sinon il prépare un e-mail complet (le repli).
- Le bouton « Mon CV (PDF) » (section À propos ou Parcours) ouvre un CV généré depuis ton profil, tes expériences, ta formation et tes compétences. Imprime-le ou enregistre-le en PDF avec `Ctrl + P`.
- Dans Admin, Paramètres : le badge « Disponible pour de nouvelles missions » est désactivé par défaut. Active-le quand c’est vrai.
- Le site contient aussi une description pour les moteurs de recherche et les réseaux sociaux, un lien « Aller au contenu » et un focus clavier visible.

## Mode sobre

- Le bouton « ✦ » dans le bloc en bas à droite (ou « Entrer en mode sobre » sur l’écran d’accueil, ou Ctrl+K puis « Réduire les effets ») coupe les sons, les animations, le curseur personnalisé, les effets 3D, l’orbite et Aether (personnage et panneau).
- Le choix est mémorisé et les libellés du bouton suivent la langue choisie. Le mode sobre ne s’active jamais tout seul : c’est le visiteur qui le choisit.

## Effets 3D

- Cartes (blog, boutique, services) : inclinaison 3D qui suit la souris, avec un reflet.
- Accueil : le nom et le portrait bougent en profondeur avec la souris (ordinateur).
- Compétences : une orbite 3D des logos de technologies, qu’on fait tourner en glissant. Elle suit la liste de compétences de l’admin.
- Tout est en CSS et JavaScript léger, sans bibliothèque. Le mode sobre (✦) désactive ces effets.

## Projets et fiches projet

- Le carrousel de l’accueil affiche les vrais projets publiés. Le site lit d’abord les tables Supabase via l’API, puis retombe sur `assets/js/catalog.js` si la base n’est pas encore migrée ou indisponible ; il se balaie au doigt sur mobile.
- La taxonomie publique s'appuie sur **40 familles** internes, dont **12 mises en avant** dans la galerie, avec **254 sous-catégories** et des tags ; les technologies restent une dimension séparée (voir `assets/data/taxonomy.json` et `docs/MIGRATION-P2.md`).
- Le lien « Voir tous les projets » ouvre la galerie `projects.html` : grille responsive, filtres par catégorie/technologie/tag, recherche, tri et bouton « Charger plus ». Les filtres sont repris dans l’URL (partage de lien).
- La recherche complète (titre, description, technologies et tags) s’active après application de `supabase/migrations/2026-11-14-04-p1-search.sql` ; sans elle, la galerie fonctionne en mode simple (titre/description + filtres) et l’indique discrètement.
- La migration P0 (tables normalisées + seed) et son rollback sont décrits dans `docs/MIGRATION-P0.md` ; la migration P1 dans `docs/MIGRATION-P1.md`.
- Chaque carte mène à `project.html?project=<slug>` : une étude de cas avec logo, résumé, tags technos, visuel, description, fonctionnalités clés, carte des technologies, repères du projet, galerie d’aperçus générés, et les boutons « Voir la démo en ligne », « Voir le code sur GitHub » (quand ces liens existent) et « Retour aux projets ».
- Le contenu publié depuis l’admin est chargé depuis Supabase puis gardé dans le navigateur : le carrousel et les fiches déjà connues reprennent ces modifications quand elles sont présentes.
- Les visuels sont générés localement (motif rouge et noir avec les initiales du projet) quand il n’y a pas de capture ; le badge indique « Projet publié ». Aucun visuel de démonstration externe n’est utilisé.
- Les six anciens projets fictifs (Relay, Atlas, Ledger, Nexus, Pulse, Orbit) ont disparu.
- Un projet publié dans la base mais absent de `catalog.js` reste accessible par `project.html?project=<slug>` (l’API le résout) ; le catalogue ne sert que de secours hors connexion.

## Sur mobile (`320px–768px`)

- La navigation passe par le menu burger à partir de 900 px ; tous les liens, filtres, boutons et pastilles respectent une zone tactile d’au moins 44 px.
- Le Hero empile proprement le bloc titre, les CTA pleine largeur sous 420 px et le portrait ; le globe 3D des compétences s’adapte sans chevauchement (`340px` / `310px`).
- Le fond racine `html` sombre, les calques GPU allégés sous `700px` et le déclenchement anticipé des animations au scroll empêchent tout flash ou zone blanche lors du défilement rapide.
- Le carrousel se balaie horizontalement au doigt ; le HUD (langue, mode sobre) et le bouton son restent compacts sans masquer le pied de page.
- Les fiches projet passent la carte statistique flottante en flux normal sous `520px`, les technologies sur une colonne et la galerie d’aperçus en défilement horizontal aimanté.
- Dans `projects.html`, les champs de recherche et filtres utilisent `font-size: 16px` sur mobile pour éviter le zoom automatique d’iOS Safari.

## Ton CV dans le portfolio

- Les contenus de ton CV sont intégrés : profil, expériences, formation, compétences par catégorie, langues et centres d’intérêt. Section « Parcours » du site.
- Tout se modifie dans Admin : menu Parcours (expériences et formation), menu Profil (profil, ville, téléphone, langues, intérêts), menu Compétences.
- Pour n’afficher que le CV : Admin, Paramètres, « Masquer la section Parcours ». Le bouton « Voir mon CV » apparaît alors sur l’accueil.
- Ton téléphone n’est plus affiché sur les pages du site ni publié dans le document public ; il n’apparaît que dans le CV généré.
- Ton ancien PDF n’est plus dans le dossier. Si tu veux proposer un PDF à télécharger, enregistre le CV généré (Ctrl + P) puis dépose-le dans `assets/`.

## Parcours animé et À propos

- Les expériences et la formation apparaissent une à une, avec la ligne du temps qui se dessine, un logo par organisation, la pastille « En cours », des chiffres clés et des mots-clés.
- Logos : une pastille avec les initiales par défaut, ton logo EA pour le freelance. Dans Admin, Parcours, chaque expérience accepte une image de logo.
- « À propos de moi » propose deux lectures : « Je recrute » et « J’ai un projet ». Les textes, les accroches et les chiffres se modifient dans Admin, Profil, avec leur version anglaise.

## Essentiel par défaut (mode recruteur)

- **Accès direct** : l’écran d’intro plein écran (`sh_intro`) est désactivé par défaut pour afficher directement le Hero dès l’arrivée sur le site.
- **Sections ciblées** : Services (`prestations.html`), Blog et Boutique sont masqués par défaut afin de garder le parcours fluide pour les recruteurs (*Projets → Compétences → Parcours → À propos → Contact*). Ils restent réactivables dans **Admin → Paramètres**.
- Aether, le globe 3D et le sélecteur FR/EN sont actifs par défaut.

## Tests

```bash
npm test
```

Exécute la suite de tests automatisés (`node --test "tests/*.test.mjs"`, 123 tests couvrant DOM, i18n, carrousel, galerie, fiches projets, back-office, synchronisation GitHub et schéma Supabase).

## Sécurité et base de données

- La base Supabase sert de source de vérité quand tu publies depuis l’admin. Les visiteurs reçoivent le document public assaini (sans messages privés, sans activité et sans téléphone) et le catalogue de repli.
- Sur une base existante, exécute **une fois** `supabase/migration-securite.sql` dans Supabase → SQL Editor → Run, **après** avoir déployé le nouveau `admin.js` et le nouveau `remote.js`. Ce script est idempotent : le relancer ne casse rien.
- Sur une base neuve, exécute plutôt `supabase/schema-complete.sql`.
- Ensuite, connecte-toi au site avec GitHub (au moins une fois) : la migration enregistre ton compte comme administrateur. Si la requête de bootstrap ne trouve personne, connecte-toi d’abord, puis relance le bloc `insert into public.admins ...` indiqué en tête de la migration.
- L’accès admin est vérifié côté serveur via la table `public.admins` (aucun champ du JWT modifiable n’est utilisé). Les champs privés sont exclus du document public, et l’insertion dans `messages` est limitée (nom, e-mail, sujet et message contrôlés) pour freiner le spam.

## Limites importantes

- Sans connexion admin, le site affiche le document public chargé depuis Supabase (même assaini) ; en cas d’absence de réseau ou de contenu publié, il retombe sur `catalog.js` et les données de départ. C’est suffisant pour un visiteur, pas pour publier.
- Le contenu publié depuis l’admin part vers Supabase après un court délai. Si tu quittes la page trop vite, attends la fin de la synchronisation avant de fermer.
- Ce que tu enregistres localement reste aussi dans le navigateur de l’appareil utilisé ; vider le stockage du site remet le cache local à zéro (le prochain chargement récupère le contenu publié s’il existe).
- Les messages et les visites du tableau de bord ne sont plus préremplis.
- Le blog démarre vide : ajoute tes propres articles depuis l’admin.
- Le numéro de téléphone reste présent dans les données de départ du code (`assets/js/data.js`) et donc dans le CV généré côté navigateur ; ne le mets là que si tu acceptes qu’il soit techniquement lisible.

## Mettre en ligne

- GitHub Pages : pousse le dossier sur `main`. Le fichier `.nojekyll` empêche Jekyll de filtrer les assets.
- Vercel : importe le dépôt ; `.vercelignore` exclut les fichiers inutiles au déploiement statique.
- Le site fonctionne sans serveur ni étape de build.
