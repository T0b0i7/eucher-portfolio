# Portfolio d’Eucher ABATTI (`TOBIDEV`)

Portfolio **AI-Augmented & Agentic Software Engineer** au style rouge et noir (inspiré Persona 5), optimisé pour les recruteurs, multilingue (**anglais par défaut** avec bascule FR/EN), responsive mobile, avec fiches projets détaillées, galerie filtrable, pages dédiées Prestations et Boutique, CV imprimable, assistant Aether, notifications de nouveaux projets, compteur de visiteurs en temps réel et espace d’administration connecté à Supabase.

- **Site en production** : <https://eucherabattiportfolio.vercel.app>
- **Dépôt** : <https://github.com/T0b0i7/eucher-portfolio> (branche `main` protégée)

## Vidéo motion design

Vidéo de présentation du portfolio (80 s, 1920×1080, style Persona 5 — Anton, rouge `#e60012` sur noir) :

[![Vidéo motion design du portfolio TOBIDEV](assets/img/logo.png)](assets/vid/eucher_abatti_v2_light.mp4)

▶️ **[Lire la vidéo — `assets/vid/eucher_abatti_v2_light.mp4`](assets/vid/eucher_abatti_v2_light.mp4)**

Une page dédiée existe aussi : `motion-design.html`.

## Pages du site

| Page | Rôle |
| --- | --- |
| `index.html` | Page principale : Hero, Projets (carrousel), Compétences, Parcours, Prestations, À propos, Blog, Boutique, Contact. |
| `projects.html` | Galerie complète des projets publiés (filtres catégorie/technologie/tag, recherche, tri, chargement progressif, filtres dans l’URL). |
| `project.html` | Fiche « étude de cas » d’un projet (`?project=<slug>`), ouverte depuis le carrousel ou la galerie. |
| `prestations.html` | Page dédiée « Prestations & Services » (même design que la section d’accueil). |
| `boutique.html` | Page dédiée « Boutique & Produits » — **temporairement indisponible** (overlay `#shopUnavailable` qui masque la grille ; pour la rouvrir, supprimer l’overlay et démasquer `#sgrid` / `#sfilters`). |
| `motion-design.html` | Showcase de la vidéo motion design. |
| `404.html` | Page introuvable (utilisée par `.vercelignore` / hébergeur). |

Le menu de l’accueil : Projets · Compétences · Parcours · **Prestations** (`prestations.html`) · Blog · **Boutique** (`boutique.html`) · Contact.

## Contenu du dossier

### Pages et racine

- `index.html` : la page principale du site (structure HTML uniquement).
- `project.html` / `projects.html` : fiche projet et galerie.
- `prestations.html` / `boutique.html` : pages dédiées (copient les sections de l’accueil).
- `motion-design.html`, `404.html` : page vidéo et page 404.
- `sitemap.xml`, `robots.txt`, `.nojekyll` : SEO / hébergement.
- `vercel.json` : en-têtes de sécurité (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `HSTS`, `CSP`) et cache 1 h des assets.
- `.vercelignore` : exclut docs, tests, scripts, supabase du déploiement statique.

### Styles (`assets/css/`)

- `app.css` : tout le style du site principal (dont toggles `.sw`, `body.hide-cv`, `body.no-journey`).
- `project-details.css` : fiches projet.
- `gallery.css` : galerie `projects.html`.
- `admin-reference.css` + `admin-premium.css` : back-office.
- `appearance.css` : thème configurable.
- `splash.css` : écran de chargement.

### JavaScript (`assets/js/`)

**Côté public**

- `config.js` : configuration publique Supabase (clé publishable, aucun secret) + config e-mail `EA_EMAIL` (EmailJS).
- `api.js` : lecture publique des projets depuis Supabase (recherche, filtres, pagination, détail), avec repli catalogue.
- `catalog.js` : catalogue public des vrais projets (données de repli pour les visiteurs et `project.html`). Statut `Publié` / `En cours` / etc.
- `data.js` : données de départ (profil, CV, compétences), utilitaires, carrousel des projets (n’affiche que les projets **Publié**).
- `sections.js` : rendu public (blog, boutique, parcours, à propos, services).
- `gallery.js` : rendu et interactions de la galerie (RPC de recherche → repli PostgREST → repli catalogue).
- `project-details.js` : rendu des fiches `project.html`.
- `subpage-i18n.js` : sélecteur FR/EN et traductions de `projects.html` / `project.html`.
- `remote.js` : lecture du contenu publié sur Supabase, envoi du formulaire de contact (`eaSend`), chargement à la demande des scripts d’admin (chaîne `admin-doc → admin → admin-taxonomy → admin-media → admin-github → admin-appearance → admin-catalog → admin-jarvis`, cache `v=20261202d`), raccourci `Ctrl + Maj + A` et `#admin`.
- `ui.js` : intro, salutation, HUD calendrier/lieu, palette de commandes `Ctrl+K`.
- `effects.js` : Aether, traduction FR/EN (`D18`), CV imprimable, formulaire de contact + copie EmailJS, mode sobre, effets 3D et orbite.
- `project-notify.js` : notification visiteur quand un nouveau projet est publié (« ne plus notifier aujourd’hui », snooze).
- `visitors.js` : compteur de visiteurs en temps réel (Supabase Realtime — présence, canal `site-visitors`).
- `appearance.js` : applique accent, fond et niveau de motion depuis le document admin.
- `splash.js` : écran de chargement (min 700 ms ; reste en mode `#admin` jusqu’à l’ouverture de l’admin).
- `skills-motion.js` : animations de la section Compétences (Motion.dev via CDN).

**Back-office (chargé uniquement à la demande)**

- `admin.js` : espace d’administration — navigation en 5 groupes / 11 rubriques (**Cockpit** : Tableau de bord · **Portfolio & Contenu** : Projets, Compétences, Parcours, Profil · **Médias & Données** : Médiathèque, Catégories & Tags, Catalogue GitHub · **Communication** : Messages · **Configuration & Thème** : Apparence, Paramètres), cycle de statut projet, synchronisation Supabase (`draftPull` / `remotePush` sur `portfolio_drafts`).
- `admin-doc.js` : assainit le document publié (projets publiés uniquement, sans messages ni téléphone) ; les brouillons partent dans `portfolio_drafts`.
- `admin-taxonomy.js` : écran Taxonomie (familles, sous-catégories, tags, technologies).
- `admin-media.js` : écran Médias (upload Storage bucket `media`, couverture unique par projet — définir une couverture bascule les autres en galerie —, anti-doublon, barres de progression).
- `admin-github.js` : écran GitHub (association des dépôts, synchronisation via l’Edge Function `github-sync`).
- `admin-catalog.js` : catalogue GitHub (recherche, filtres, tri, détail dépôt).
- `admin-appearance.js` : accent, fond, niveau de motion.
- `admin-jarvis.js` : interface conversationnelle JARVIS (Edge Function `jarvis`, historique local, annulation) — module chargé mais sans entrée de menu actuelle.

### Données (`assets/data/`)

- `taxonomy.json` : référentiel des **40 familles**, 12 mises en avant, **254 sous-catégories** et tags.
- `project-taxonomy.json` : classement initial des projets dans la taxonomie.

### Images et vidéo (`assets/`)

- `assets/img/` : logo et portrait.
- `assets/vid/eucher_abatti_v2_light.mp4` : vidéo motion design.

### Supabase (`supabase/`)

- `migrations/` : P0 (schéma, RLS/storage, projection), P1 (recherche), P2 (taxonomie, hiérarchie), diagnostic login, P3/P6 GitHub.
- `seed/` : `2026-11-14-projects.sql` (**7 projets publiés** — NaviGarde IA étant « En cours »), `2026-11-14-taxonomy.sql`.
- Racine SQL : `schema-complete.sql` (base neuve), `migration-securite.sql` (base existante), **`fix-delete-where.sql`** (corrige `DELETE requires a WHERE clause` — safeupdate — à exécuter une fois dans le SQL Editor), `import-projects.sql` (désactivé; échoue avant toute écriture), `publier-nouveaux-projets.sql`, `ajouter-teaser-video.sql`.
- `functions/` : Edge Functions `github-inventory`, `github-sync`, `jarvis`.

#### Secrets et webhook des Edge Functions

Dans le tableau de bord Supabase, ouvre le projet, puis **Edge Functions → Secrets**. Ajoute les clés suivantes :

- `PORTFOLIO_ALLOWED_ORIGINS` : `https://eucherabattiportfolio.vercel.app`
- `GITHUB_WEBHOOK_SECRET` : un secret aléatoire de ton choix, à reporter aussi dans le webhook GitHub.

Saisis les origines exactes, sans chemin ni `/` final. Pour en autoriser plusieurs, sépare-les par des virgules. N’ajoute que les domaines réellement utilisés ; n’utilise pas `*`.

Tu peux aussi configurer l’origine avec la CLI :

```sh
supabase secrets set PORTFOLIO_ALLOWED_ORIGINS=https://eucherabattiportfolio.vercel.app
```

Ajoute uniquement les autres origines réellement utilisées, séparées par des virgules (par exemple GitHub Pages ou `http://localhost:3000` en développement). Sans cette variable, les requêtes navigateur vers les Edge Functions sont refusées. L’allowlist CORS ne remplace pas l’authentification JWT et les contrôles `is_owner()`.

Pour activer la synchronisation automatique des commits, ouvre le dépôt GitHub puis **Settings → Webhooks → Add webhook** (ou modifie le webhook existant) :

- **Payload URL** : `https://pwpfoqgiltdgdlaazdjc.supabase.co/functions/v1/github-sync`
- **Content type** : `application/json`
- **Secret** : la même valeur que `GITHUB_WEBHOOK_SECRET` dans Supabase
- **SSL verification** : activée
- **Events** : **Just the `push` event**
- **Active** : coché

Ne publie pas le secret et ne le committe pas dans le dépôt. Si tu le remplaces, mets à jour la valeur dans GitHub et Supabase. Les secrets Supabase prennent effet immédiatement ; le code mis à jour des Edge Functions, lui, nécessite la fusion de la PR puis le déploiement des fonctions concernées (`github-sync`, `github-inventory` et `jarvis`).

### Docs, tests, scripts

- `docs/` : `ARCHITECTURE.md`, runbooks `MIGRATION-P0/1/2`, `GITHUB-SYNC.md`, notes, script de voix, plans/specs `superpowers/`.
- `tests/` : 18 fichiers de tests (DOM, galerie, API, admin, sécurité/RLS, schéma, seed, taxonomie, GitHub…).
- `scripts/` : `build-seed.mjs`, `build-taxonomy.mjs`, `check-sql.mjs` (outillage, jamais déployé).

## Ouvrir le site en local

Le projet est **statique, sans build**. Depuis la racine :

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Puis ouvre <http://127.0.0.1:8080>.

- Alternative : double-clique sur `index.html` (fonctionne, mais un serveur local évite les restrictions `file://` sur le stockage et les fetchs).
- Une connexion internet est utile pour les polices (Anton, Oswald, Inter) et le contenu Supabase ; sans réseau, le site utilise ses données de repli.

## Tests et outillage

```bash
npm test              # suite complète : node --test "tests/*.test.mjs" — 123 tests, 0 échec
npm run test:dom      # seulement les tests DOM (jsdom)
npm run seed:projects # régénère supabase/seed/2026-11-14-projects.sql depuis catalog.js
npm run check:sql     # contrôle des scripts SQL
```

**Règle du dépôt : tout passe (`npm test` à 123/123) avant chaque push sur `main`.**

### Workflow Git / GitHub

- `main` est **protégée** : pas de force push, pas de suppression, 1 review requise, status checks stricts.
- Les pushes directs passent via le bypass admin (message « Bypassed rule violations »).
- Avant de pousser : `npm test` vert → `git add …` → `git commit` → `git push origin main`.

## Utiliser l’espace d’administration

- Clique sur l’icône discrète `🔒` en bas de page, ou appuie sur `Ctrl + Maj + A` (ou `Alt + Maj + A`), ou ouvre la page avec `#admin`.
- L’espace est protégé par une connexion GitHub via Supabase. Seuls les comptes présents dans la table `admins` sont autorisés : le navigateur vérifie ton identité auprès du serveur, et la RLS refuse de toute façon l’écriture aux non-admins.
- Navigation en 5 groupes : **Cockpit** (Tableau de bord) · **Portfolio & Contenu** (Projets, Compétences, Parcours, Profil) · **Médias & Données** (Médiathèque, Catégories & Tags, Catalogue GitHub) · **Communication** (Messages) · **Configuration & Thème** (Apparence, Paramètres).
- La vue active est mémorisée : un rafraîchissement reste dans l’écran courant (`#admin` + retour OAuth).
- « 🔄 Synchroniser BD » (écran Projets) tire le contenu de Supabase ; les modifications sont ensuite poussées automatiquement (`portfolio_drafts` puis document public assaini).
- Paramètres → Exporter : télécharge un JSON (profil, projets publiés, compétences, réglages).

### Statuts des projets (Publié / Brouillon / Archivé)

- Le bouton de statut de l’écran Projets cycle sur **3 états** : `Publié → Brouillon → Archivé → Publié`.
- Le filtre de la liste inclut les trois états.
- **Seuls les projets `Publié` apparaissent sur le portfolio** (carrousel d’accueil, galerie `projects.html`, fiches) : un projet mis en brouillon ou archivé disparaît immédiatement, et réapparaît dès qu’on le repasse en `Publié`.

### Médiathèque : couverture vs galerie

- **Une seule couverture par projet** : définir une image comme couverture bascule automatiquement toutes les autres images du projet en galerie.
- Téléverser plusieurs images en mode « Couverture » : seule la **première** devient couverture, les suivantes vont en galerie, et l’ancienne couverture est démodée.
- Les images vivent dans Supabase Storage (bucket `media`) + table `portfolio_media`, jamais dans le dépôt Git.

## Formulaire de contact et copie e-mail (EmailJS)

- Les messages atterrissent dans la boîte privée de l’admin (table `messages`, RLS admin).
- Une **copie e-mail** part vers `abattieucher@gmail.com` via [EmailJS](https://www.emailjs.com) (script CDN + bloc `EA_EMAIL` dans `assets/js/config.js` : `publicKey`, `serviceId`, `template_id` — identifiants publics, aucun secret).
- Le template EmailJS utilise les variables `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`, `{{to_email}}`.
- Validation côté client : nom ≥ 2 caractères, e-mail valide, corps non vide ; en cas d’échec, un message d’erreur s’affiche (repli `mailto:` possible).

## Pages Prestations et Boutique

- `prestations.html` reprend la section « Ce que je propose » sur sa propre page (design identique à l’accueil).
- `boutique.html` reprend la section Boutique, **masquée par un overlay « Boutique temporairement indisponible »**.
- Les deux sont accessibles depuis le menu de l’accueil.

## Astuces

- `Ctrl + K` : palette de commandes (navigation, projets, articles, son, e-mail), si activée dans Admin → Paramètres → « Sections et extras ».
- Le coin bas droite affiche la date, le moment de la journée et la section courante, avec le sélecteur FR / EN et le bouton du mode sobre.
- Un code secret se cache sur la page : essaie le Konami code (↑ ↑ ↓ ↓ ← → ← → B A).

## Aether, l’assistant écrit

- Aether se balade tout seul sur la page. Clique sur lui pour ouvrir son panneau.
- Saisis une commande ou choisis une suggestion : « résume les projets », « ouvre Clavis », « qui es-tu ? », « qui est Eucher ? », « ses compétences », « va dans le blog », « coupe le son », « raconte une blague ».
- Les commandes connues fonctionnent sans connexion. Les questions libres ne sont pas envoyées à un service externe depuis ce site.
- Aether n’utilise ni micro ni lecture audio : il est uniquement textuel. Le mode sobre masque Aether (personnage et panneau). Zéo reste le nom du produit distinct de curseur personnalisé.

## Notifications et compteur de visiteurs

- **Nouveau projet** : un visiteur qui découvre un projet publié après toi reçoit une pastille discrète (nom du ou des projets, « Ne plus notifier aujourd’hui », snooze). Les slugs déjà vus sont mémorisés dans le navigateur.
- **Visiteurs en temps réel** : pastille de présence basée sur Supabase Realtime (canal `site-visitors`).

## Boutique et dons

- Menu Admin puis Boutique : produits (animations, templates, codes sources) avec prix, description, contenu inclus, licence et lien de paiement.
- La boutique démarre vide ; la page publique est actuellement désactivée (voir plus haut).
- Pour encaisser sans serveur : crée un lien de paiement (FedaPay, KKiaPay…) et colle-le dans « Lien de paiement ». Le suivi des ventes se fait chez la plateforme.
- Dons : lien de don + texte Mobile Money dans Paramètres, puis activation « Dons » projet par projet.
- Ne vends jamais d’éléments tirés de jeux ou de personnages dont tu n’as pas les droits.

## Langues (anglais par défaut / français)

- Le portfolio s’affiche **en anglais par défaut** (sauf préférence `ea_lang = fr` dans le navigateur).
- Sélecteur **FR / EN** dans le HUD en bas à droite (choix mémorisé) ; `projects.html` et `project.html` ont leur propre sélecteur (`subpage-i18n.js`).
- Tout le portfolio public est traduit : Hero, navigation, projets, compétences, parcours, à propos, contact, CV imprimable, palette `Ctrl+K` et Aether.
- Pour traduire un texte fixe : ajoute une ligne dans l’objet `D18` (français → anglais) dans `assets/js/effects.js`.

## Bouton Payer

- Chaque produit a un bouton « Payer » (ou « Demander un devis » si le prix est sur demande).
- Avec un lien de paiement, il mène à la page de paiement. Sans lien, il ouvre un formulaire de commande qui prépare un e-mail (et un message WhatsApp si le numéro est renseigné dans Paramètres).

## Services et demandes de projet

- La section « Ce que je propose » présente les services et ta méthode de travail (gestion Admin). Relis les textes de départ : ils sont à adapter à ton offre réelle.
- Les services alimentent le choix « Type de projet » du formulaire « Démarrer un projet ».
- Le formulaire « Démarrer un projet » (section Contact) envoie ta demande dans la messagerie privée de l’admin (Supabase) + copie e-mail EmailJS ; sinon il prépare un e-mail complet (repli).
- Le bouton « Mon CV (PDF) » ouvre un CV généré depuis ton profil, tes expériences, ta formation et tes compétences. Imprime-le / PDF avec `Ctrl + P`.
- Dans Admin → Paramètres : le badge « Disponible pour de nouvelles missions » est désactivé par défaut.
- Accessibilité : description SEO/réseaux sociaux, lien « Aller au contenu », focus clavier visible.

## Mode sobre

- Bouton « ✦ » dans le HUD en bas à droite (ou « Entrer en mode sobre » sur l’accueil, ou `Ctrl+K` → « Réduire les effets ») : coupe sons, animations, curseur personnalisé, effets 3D, orbite et Aether.
- Choix mémorisé, libellés suivent la langue. Le mode sobre ne s’active jamais tout seul.

## Effets 3D

- Cartes (blog, boutique, services) : inclinaison 3D qui suit la souris, avec un reflet.
- Accueil : nom et portrait en profondeur avec la souris (ordinateur).
- Compétences : orbite 3D des logos de technologies (glisser pour tourner), alignée sur la liste de compétences de l’admin.
- Tout est en CSS et JavaScript léger, sans bibliothèque ; le mode sobre (✦) les désactive.

## Projets et fiches projet

- Le carrousel de l’accueil affiche les projets **Publié**. Lecture d’abord via l’API Supabase, repli sur `assets/js/catalog.js` si la base est indisponible ; balayage au doigt sur mobile.
- Taxonomie publique : **40 familles** (12 en avant) dans la galerie, **254 sous-catégories**, tags ; technologies en dimension séparée (`assets/data/taxonomy.json`, `docs/MIGRATION-P2.md`).
- « Voir tous les projets » → `projects.html` : grille responsive, filtres catégories/technologies/tags, recherche, tri, « Charger plus », filtres repris dans l’URL.
- Recherche complète (titre, description, technologies, tags) après `supabase/migrations/2026-11-14-04-p1-search.sql` ; sinon mode simple, signalé discrètement.
- Chaque carte mène à `project.html?project=<slug>` : logo, résumé, tags, visuel, description, fonctionnalités, technologies, repères, galerie d’aperçus, boutons « Voir la démo en ligne » / « Voir le code sur GitHub » (selon disponibilité) / « Retour aux projets ».
- Couvertures Supabase Storage affichées sur accueil, galerie et fiches ; sinon visuel généré localement (motif rouge/noir aux initiales). Badge « Projet publié ». Aucun visuel externe de démonstration.
- Un projet publié dans la base mais absent de `catalog.js` reste accessible par slug (l’API le résout) ; le catalogue ne sert que de secours hors connexion.
- Les anciens projets fictifs (Relay, Atlas, Ledger, Nexus, Pulse, Orbit) ont disparu.

## Sur mobile (`320px–768px`)

- Navigation burger à partir de 900 px ; liens, filtres, boutons et pastilles ≥ 44 px de zone tactile.
- Hero empilé, CTA pleine largeur sous 420 px, orbite 3D adaptée (`340px` / `310px`).
- Fond racine sombre, calques GPU allégés sous 700px, animations anticipées au scroll : pas de flash ni zone blanche.
- Carrousel balayable au doigt ; HUD (langue, mode sobre) et bouton son compacts.
- Fiches projet : carte statistique en flux normal sous 520px, technologies sur une colonne, galerie en défilement aimanté.
- `projects.html` : champs en `font-size: 16px` sur mobile (pas de zoom iOS Safari).

## Ton CV dans le portfolio

- Contenus intégrés : profil, expériences, formation, compétences par catégorie, langues, centres d’intérêt — section « Parcours ».
- Tout se modifie dans Admin : Parcours (expériences/formation), Profil (profil, ville, téléphone, langues, intérêts), Compétences.
- Pour n’afficher que le CV : Admin → Paramètres → « Masquer la section Parcours » (`no_journey`) ; « Masquer le CV / Parcours » (`hide_cv`) fait apparaître le bouton « Voir mon CV » sur l’accueil.
- Le téléphone n’est pas affiché sur les pages ni publié dans le document public ; il n’apparaît que dans le CV généré.
- Ancien PDF retiré du dossier : pour proposer un PDF, enregistre le CV généré (`Ctrl + P`) puis dépose-le dans `assets/`.

## Parcours animé et À propos

- Expériences et formation apparaissent une à une, ligne du temps qui se dessine, logo par organisation, pastille « En cours », chiffres clés et mots-clés.
- Logos : pastille aux initiales par défaut, logo EA pour le freelance ; chaque expérience accepte une image de logo (Admin → Parcours).
- « À propos de moi » : deux lectures (« Je recrute » / « J’ai un projet »), textes et chiffres dans Admin → Profil, avec version anglaise.

## Essentiel par défaut (mode recruteur)

- **Accès direct** : l’intro plein écran (`sh_intro`) est désactivée par défaut → le Hero s’affiche dès l’arrivée.
- **Sections ciblées** : Prestations, Blog et Boutique sont masqués par défaut pour un parcours fluide (*Projets → Compétences → Parcours → À propos → Contact*) ; réactivables dans **Admin → Paramètres**.
- Aether, l’orbite 3D et le sélecteur FR/EN sont actifs par défaut.

## Sécurité et base de données

- La base Supabase sert de source de vérité quand tu publies depuis l’admin. Les visiteurs reçoivent le document public assaini (sans messages privés, sans activité, sans téléphone) et le catalogue de repli.
- **Base existante** : exécute **une fois** `supabase/migration-securite.sql` dans Supabase → SQL Editor → Run, **après** avoir déployé le nouveau `admin.js` et le nouveau `remote.js`. Idempotent.
- **Erreur « Synchronisation impossible » / `DELETE requires a WHERE clause`** : exécute `supabase/fix-delete-where.sql` dans le SQL Editor (safeupdate désactivé sur les tables du portfolio). Idempotent.
- **Base neuve** : exécute plutôt `supabase/schema-complete.sql` (les DELETE y ont déjà une clause `WHERE true`).
- Ensuite, connecte-toi au site avec GitHub (au moins une fois) : la migration enregistre ton compte comme administrateur. Si la bootstrap ne trouve personne, connecte-toi d’abord, puis relance le bloc `insert into public.admins …` indiqué en tête de la migration.
- Accès admin vérifié côté serveur via `public.admins` (aucun champ du JWT modifiable n’est utilisé). Champs privés exclus du document public ; insertion dans `messages` limitée (nom, e-mail, sujet, message contrôlés) pour freiner le spam.
- En-têtes de sécurité déployés via `vercel.json`.

## Limites importantes

- Sans connexion admin, le site affiche le document public (assaini) ; sans réseau ni contenu publié, il retombe sur `catalog.js` et les données de départ. Suffisant pour un visiteur, pas pour publier.
- Le contenu publié part vers Supabase après un court délai : attends la fin de la synchronisation avant de fermer la page.
- Le stockage local conserve aussi ce que tu enregistres ; vider le stockage du site remet le cache à zéro (le prochain chargement récupère le contenu publié s’il existe).
- Les messages et les visites du tableau de bord ne sont pas préremplis.
- Le blog démarre vide.
- Le numéro de téléphone reste dans les données de départ (`assets/js/data.js`) et donc dans le CV généré côté navigateur.
- L’interface JARVIS existe (`admin-jarvis.js` + Edge Function) mais n’est pas rattachée à un menu du back-office.

## Mettre en ligne

- **Vercel** (production) : importe le dépôt ; `.vercelignore` exclut docs, tests, scripts, supabase. `vercel.json` ajoute les en-têtes de sécurité et le cache assets. Site : <https://eucherabattiportfolio.vercel.app> (à mettre à jour dans `sitemap.xml`).
- **GitHub Pages** : pousse sur `main` ; `.nojekyll` empêche Jekyll de filtrer les assets.
- Aucun serveur ni étape de build à l’exécution : le site est 100 % statique.
