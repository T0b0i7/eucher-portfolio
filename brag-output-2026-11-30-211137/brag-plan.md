# Brag Plan: TOBIDEV — Portfolio d'Eucher ABATTI

## What is this app?
Portfolio personnel d'Eucher ABATTI, « AI-Augmented & Agentic Software Engineer » (Porto-Novo, Bénin) : 8 projets livrés, 21 compétences, parcours, services, contact. Style Persona 5 — rouge #e60012 sur noir, étiquettes Anton pivotées à ombre rouge dure.

## The angle
Pas une démo produit : une **carte de visite cinématique**. Le site est le produit ; son habillage Persona 5 devient le langage de la vidéo. On fait scroller une version condensée et théâtralisée du vrai portfolio.

## Hook (first 2-3 seconds)
Logo EA en slam sur fond noir, anneau rouge qui tourne, puis « Eucher ABATTI » se construit lettre par lettre, et l'étiquette blanche inclinée **« Code propre. Impact réel. »** claque en place.

## Key moments (the middle)
- **Vraies cartes de projets** : Akouè App, NaviGarde IA, Clavis, Havre — un à un, avec leurs vrais tags.
- **6 familles de compétences** en cascade (21 briques).
- **3 preuves en compteurs** : 10+ clients actifs · 87 % de temps de recherche en moins · 7 modules métiers conçus.

## Outro / punchline
Bloc **« Let's Build Together »** pivoté + carte de visite (email, LinkedIn, GitHub). Slam final : logo EA et « TOBIDEV ».

## User flow worth showing
none — landing-page only. Le flux montré est le scroll réel : hero → projets → compétences → parcours → services → contact.

## Tone
- Preset: `cinematic`
- Creative direction: carte de visite cinématique Persona 5
- Interpretation: plans larges, gros type, révélations amples et sobres ; le rouge frappe fort, le reste se tait.

## Format: landscape — 1920x1080
## Duration: 80.75s (exigence utilisateur ≥ 1min20 ; la règle 15-25s est levée par --duration explicite)

## Visual identity (from the project)
- Background: `#0a0a0a` (cartes `#141414`, lignes `#3a0007`)
- Accent: `#e60012` (rouge principal), `#8a000b` (rouge sombre)
- Text: `#fff`, secondaire `#ddd`
- Display font: **Anton** (titres, chiffres, mots géants)
- Body font: **Oswald** (accroches) + **Inter** (paragraphes, tags)
- Strongest visual elements :
  - `.title` — étiquette blanche pivotée à -3°, bordure noire 3px, `box-shadow 10px 10px 0 #e60012`
  - `.bgword` — mot géant en contour blanc 9 % (CODE, BUILD, HELLO…)
  - `.note` / `.words` — boîtes blanches pivotées à -5°, bordure noire
  - `.big` — « Let's Build Together » en Anton pivoté avec ombre portée noire
  - `.mq` — marquee défilant noir sur blanc
  - Hero portrait + logo EA, galeries de cartes projet à bordure 3px

## Share copy (draft)
J'ai reconstruit mon portfolio en film : 8 projets, 21 compétences, 80 secondes de rouge et de noir. → TOBIDEV

## Audio direction
- Role: cinematic support — lit de musique continu, accents sobres
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (117.36 s, 109.96 BPM) — steady and clean, recommandé pour `cinematic`
- Music treatment: fade-in 0→0.35 sur les 1.5 premières secondes, tient à 0.35, fade-out sur les 3 dernières secondes ; aucun silence total avant la fin
- Music cue guidance: preset lu — `composition/assets/music/cues/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json` (207 beats, 64 strongCues). Verrous forts : **8.74 s**, **17.47 s**, **32.74 s**, **74.20 s**. Grille de beats pour les séquences : ~0,55 s d'intervalle.
- Audio-reactive treatment: subtle — le halo rouge du logo et la lueur des cartes respirent avec le RMS/bass. Pas de waveform, pas d'équaliseur, pas de strobing.
- SFX posture: sparse (cinematic = 2-3 gros) + une poignée de cues de cartes
- Audio-coupled moments:
  - Slam du logo → `impact/impactBell_heavy_000` à 0.2 s
  - Étiquette slogan → `impact/impactSoft_medium_001`
  - Cartes projet (4) → `casino/card-place-*` à chaque arrivée
  - Compteurs → `casino/card-slide-*` puis ding final `impact/impactBell_heavy_003`
  - Slam final → `impact/impactBell_heavy_004`
- Restraint rule: jamais plus de 2 SFX simultanés ; rien d'agressif, rien de comique.

## Storyboard

Bornes alignées sur les strongCues. Somme = 80.75 s.

### Scene 1 — Hook : le slam — 8.74s (0 → 8.74)
Noir total. Logo EA en slam, anneau rouge qui tourne. « Eucher ABATTI » se construit lettre par lettre. Étiquette blanche inclinée **« Code propre. Impact réel. »** claque, puis sous-titre « AI-Augmented & Agentic Software Engineer ».
Sequential/interaction: oui — lettres une à une, puis l'étiquette.
Audio intent: impact d'ouverture, puis respiration.
Audio-coupled idea: keypress par caractère ; slam à 0.2 s.
Music: fade-in vers 0.35.
Transition mood: dramatic → S2, verrou **8.74 s**.

### Scene 2 — Le manifeste — 8.73s (8.74 → 17.47)
Mot géant en contour « BEYOND CODE ». Étiquette-titre **« Beyond Code. Engineering Digital Possibilities. »** (vraie ligne du site), puis la phrase du profil : « Je construis des plateformes où chacun voit exactement ce qu'il doit voir, et rien d'autre. »
Sequential/interaction: oui — titre puis citation, deux temps.
Audio intent: montée.
Audio-coupled idea: `interface/drop_001` à l'arrivée du titre.
Music: build.
Transition mood: hard cut → S3, verrou **17.47 s**.

### Scene 3 — Vrais projets — 15.27s (17.47 → 32.74)
Étiquette-titre « Mes Projets » + accroche « Des idées. Des solutions. Un impact réel. »
4 cartes réelles en cascade, avec leurs vrais tags :
1. **Akouè App** — Mobile — Expo 54, React Native, TypeScript, Supabase
2. **NaviGarde IA** — IA — React, TypeScript, Node.js, tRPC, MySQL
3. **Clavis** — Web — Next.js 16, React 19, TypeScript
4. **Havre** — Web — JavaScript, HTML, CSS
Puis bandeau « 8 projets livrés ».
Sequential/interaction: oui — 4 cartes sur la grille de beats (~0.55 s), puis hold du set complet.
Audio intent: rythme, matière.
Audio-coupled idea: `casino/card-place-*` à chaque carte, accent sur la 1re et la 4e.
Music: plein.
Transition mood: wipe → S4, verrou **32.74 s**.

### Scene 4 — Compétences — 13.10s (32.74 → 45.84)
Mot géant « SKILLS ». Étiquette-titre **« Mes Compétences »** + « Un ensemble d'outils pour donner vie à mes idées. »
Les 6 familles arrivent en cascade, chacune avec ses briques :
Frontend & Mobile (React, Next.js, TypeScript, React Native) · Backend & API (PHP, Laravel, Python, Django, Node.js) · Bases de données (MySQL, PostgreSQL) · Sécurité & IAM (RBAC, IAM, JWT, 2FA, Audit logs) · DevOps & Outils (Docker, Git, CI/CD) · AI Engineering (AI Integration, Agentic Development).
Sequential/interaction: oui — 6 groupes en cascade ; les briques apparaissent par groupe, hold du set complet à la fin.
Audio intent: précision, cascade régulière.
Audio-coupled idea: `interface/drop_002` par famille (6), plus léger que les cartes.
Music: maintenu.
Transition mood: soft crossfade → S5, verrou **45.84 s**.

### Scene 5 — Les preuves — 9.81s (45.84 → 55.65)
Étiquette-titre **« En chiffres »**. Trois grands compteurs Anton en rouge montent en cascade :
**10+** clients actifs · **87 %** de temps de recherche en moins · **7** modules métiers conçus.
Sequential/interaction: oui — 3 compteurs qui montent, un après l'autre, labels tenus à l'écran jusqu'à la fin.
Audio intent: poids, confirmation.
Audio-coupled idea: `casino/card-slide-*` pendant la montée, `impact/impactBell_heavy_003` quand les trois sont posés.
Music: pic.
Transition mood: clean → S6, verrou **55.65 s**.

### Scene 6 — Parcours — 10.91s (55.65 → 66.56)
Étiquette-titre **« Mon Parcours »** + « Expérience, formation et langues. »
Timeline en 4 entrées qui glissent depuis la gauche, dans l'ordre :
Web Operations Associate — Intelligent Revenue OÜ (août 2026 – présent) · Stagiaire Développeur Full-Stack — INNOVTECH (nov. 2025 – fév. 2026) · Stagiaire Développeur / IT — SIAB (juin 2024 – janv. 2025) · Freelance Full-Stack & Design — Indépendant, Porto-Novo (2024 – présent).
Sous le tout : « Master 1 Génie Logiciel — IFRI, Université d'Abomey-Calavi ».
Sequential/interaction: oui — 4 lignes en cascade, hold du bloc complet.
Audio intent: sérieux, métier.
Audio-coupled idea: `interface/drop_001` par ligne, plus sourd que la scène 3.
Music: soutien régulier.
Transition mood: soft crossfade → S7, verrou **66.56 s**.

### Scene 7 — Services — 7.64s (66.56 → 74.20)
Étiquette-titre **« Ce que je propose »** + « Des solutions sur mesure, du prototype à la mise en ligne. »
4 blocs réels en cascade : Sites et applications web · Applications mobiles · API et back-office · Conseil et accompagnement.
Sous-titre des étapes : Échange → Conception → Développement → Mise en ligne.
Sequential/interaction: oui — 4 blocs rapides puis les 4 étapes en un temps court.
Audio intent: ouverture vers l'action.
Audio-coupled idea: `interface/select_008` sur les étapes.
Music: prépare la chute.
Transition mood: dramatic → S8, verrou **74.20 s**.

### Scene 8 — Outro : Let's Build Together — 6.55s (74.20 → 80.75)
Le bloc **« Let's Build Together »** du site, en Anton pivoté avec ombre noire portée. La carte de visite : **Eucher ABATTI**, email, LinkedIn, GitHub. Bouton « Envoyer un message → ».
Slam final : logo EA + **TOBIDEV** + « Code propre. Impact réel. »
Sequential/interaction: oui — titre, puis carte, puis slam final.
Audio intent: conclusion, une seule grosse cloche.
Audio-coupled idea: `impact/impactBell_heavy_004` sur le slam final, qui laisse résonner sur le fade musique.
Music: fade-out 3 s.
Transition mood: fin.

**Music mood for this video:** cinematic
**Audio summary:** lit continu à 0.35 avec fade-in et fade-out, SFX rares et lourds sur les verrous, cascade sonore légère sur les séquences — le rouge frappe, le son ne surcharge jamais.


