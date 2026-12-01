# Hyperframes Composition Brief: TOBIDEV — Portfolio d'Eucher ABATTI

## Objective
Create an 80.75-second cinematic brag video for the TOBIDEV portfolio.

## Output
- Composition directory: `brag-output-2026-11-30-211137/composition/`
- Rendered video: `brag-output-2026-11-30-211137/brag.mp4`
- Format: landscape — 1920x1080 @ 30fps
- Duration: **80.75 s** (explicit `--duration`; the 15–25 s default is lifted)

## Source Material
- Project root: `C:\Users\Eucher O. ABATTI\Music\Projets Externes\eucher-portfolio`
- Primary files read: `index.html`, `assets/css/app.css`, `assets/js/catalog.js`, `assets/js/data.js`, `assets/js/sections.js`, `README.md`
- Product name: TOBIDEV — Eucher ABATTI
- Tagline / strongest claim: **« Code propre. Impact réel. »**
- Key UI or visual moment to recreate: the Persona-5 section title — white box, `rotate(-3deg)`, 3px black border, `box-shadow 10px 10px 0 #e60012` — plus the giant outlined `.bgword` behind each section.
- Copy that must appear verbatim:
  - Code propre. Impact réel.
  - AI-Augmented & Agentic Software Engineer
  - Beyond Code. Engineering Digital Possibilities.
  - Des idées. Des solutions. Un impact réel.
  - Je construis des plateformes où chacun voit exactement ce qu'il doit voir, et rien d'autre.
  - Let's Build Together
  - Compétences = Possibilités

## Creative Direction
- Tone preset: `cinematic`
- Creative direction: carte de visite cinématique Persona 5
- Interpretation: plans larges, gros type Anton, révélations amples et sobres ; le rouge frappe, le reste se tait. Entrées rapides (0.3–0.6 s) puis hold long — jamais de texte qui clignote.
- Angle: le site est le produit. On fait scroller une version condensée et théâtralisée du vrai portfolio, section par section, dans son propre habillage.
- Hook: logo EA en slam sur noir, « Eucher ABATTI » lettre par lettre, puis l'étiquette « Code propre. Impact réel. »
- Outro / punchline: « Let's Build Together » + carte de visite + slam final TOBIDEV
- Avoid:
  - Generic SaaS language (« streamline your workflow »)
  - Abstract filler visuals, color washes, particules génériques
  - Unrelated visual redesign — tout doit ressembler au site source

## Visual Identity
- Background: `#0a0a0a`
- Text: `#fff` (secondaire `#ddd`)
- Accent: `#e60012` (sombre `#8a000b`, lignes `#3a0007`, cartes `#141414`)
- Display font: **Anton** (fallback Impact, "Arial Black", sans-serif)
- Body font: **Oswald** (accroches) + **Inter** (paragraphes, tags)
- Visual references from the project:
  - `.title` : étiquette blanche `rotate(-3deg)`, `border:3px solid #090909`, `box-shadow:10px 10px 0 #e60012`
  - `.bgword` : mot géant `-webkit-text-stroke:2px rgba(255,255,255,.09)`, `font-size:clamp(160px,34vw,520px)`
  - `.note` / `.words` : boîtes blanches `rotate(-5deg)` bordure noire
  - `.big` : « Let's Build Together » Anton `rotate(-8deg)` avec `text-shadow:4px 4px 0 #000`
  - `.project-brandline` : bandeau « TOBIDEV • AI-Augmented & Agentic Software Engineer »
  - `.mq` : marquee blanc sur noir défilant

## Storyboard
Use the storyboard in `brag-output-2026-11-30-211137/brag-plan.md` as the creative contract.

Scene summary (durations sum to 80.75 s):
1. Hook : le slam — 8.74 s — logo EA, nom lettre par lettre, étiquette « Code propre. Impact réel. »
2. Le manifeste — 8.73 s — « Beyond Code. Engineering Digital Possibilities. » + citation profil
3. Vrais projets — 15.27 s — « Mes Projets » + 4 cartes réelles en cascade + « 8 projets livrés »
4. Compétences — 13.10 s — « Mes Compétences » + 6 familles / 21 briques en cascade
5. Les preuves — 9.81 s — 10+ / 87 % / 7 en compteurs Anton rouges
6. Parcours — 10.91 s — « Mon Parcours » + 4 lignes de timeline + Master 1 IFRI
7. Services — 7.64 s — « Ce que je propose » + 4 services + 4 étapes
8. Outro — 6.55 s — « Let's Build Together » + carte de visite + slam TOBIDEV

## Audio
- Audio role: cinematic support
- Audio arc: fade-in au slam → build → maintien plein sur projets/compétences → pic sur les compteurs → régulier sur le parcours → préparation de la chute → fade-out 3 s sur le slam final
- Music: `assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (117.36 s, 109.96 BPM) — déjà dans `composition/assets/music/`
- Music treatment: fade-in 0→0.35 en 1.5 s, tient à 0.35, fade-out 3 dernières secondes ; jamais au-dessus de 0.5
- Music cue guidance: preset lu — `composition/assets/music/cues/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json` (207 beats, 64 strongCues). Verrous forts : **8.74 s**, **17.47 s**, **32.74 s**, **74.20 s** ; autres bornes : 45.84, 55.65, 66.56. Grille ~0,55 s pour les séquences.
- Audio-reactive treatment: subtle — halo rouge du logo et lueur des cartes respirent avec RMS/bass. Pas de waveform, pas d'équaliseur, pas de strobing, pas de scaling de texte.
- Audio-coupled moments:
  - Scene 1 — slam logo → `impact/impactBell_heavy_000` à 0.2 s ; typewriter keypress par caractère
  - Scene 2 — arrivée du titre → `interface/drop_001`
  - Scene 3 — les 4 cartes → `casino/card-place-1..4`, accent sur la 1re et la 4e
  - Scene 4 — les 6 familles → `interface/drop_002`, plus léger
  - Scene 5 — compteurs → `casino/card-slide-*` pendant la montée, `impact/impactBell_heavy_003` quand les trois sont posés
  - Scene 6 — 4 lignes → `interface/drop_001` sourd
  - Scene 7 — étapes → `interface/select_008`
  - Scene 8 — slam final → `impact/impactBell_heavy_004`, résonance sur le fade musique
- SFX selection guidance: cinematic = 2-3 gros + cascade légère. Aligner chaque SFX sur le **début** de l'animation, jamais la fin. Files dans `composition/assets/sfx/`.
- SFX analysis guidance: `composition/assets/sfx/sfx-analysis.md` — privilégier les fichiers low/medium HF risk pour les moments répétés.
- Exact SFX choice: Hyperframes choisit fichiers, timestamps, densité et volumes d'après l'animation réellement implémentée.
- Audio files: déjà copiés dans `composition/assets/music/` et `composition/assets/sfx/`

## Hyperframes Instructions
Load `hyperframes` (contract, `references/format.md`, `references/motion.md`, `references/look.md`), `hyperframes-registry`, `media-use`, `hyperframes-cli`. `/brag` is its own workflow: skip `references/types/*`, `references/story.md`, storyline proposal and `SPEC.md`; skip `usage`, `history`, `feedback`, `REVIEW.md`. `check` is brag's gate. Prefer native Hyperframes conventions.

Requirements:
- Show at least one real UI/copy/visual element from the source project (the Persona-5 `.title` label, `.bgword`, `.big`, the real project cards).
- Keep all text readable in the final render: short label ≥0.8 s settled, sentence ≈0.3 s/word (min ~1.2 s). Fast-in, then hold.
- Total duration **80.75 s** (explicit `--duration` overrides the 15–25 s window).
- Include the planned music/SFX layer.
- Treat audio notes as guidance, not a cue sheet; choose SFX after the visuals exist.
- Beat sync: lock **1–3 strong cues** (8.74, 17.47, 74.20) within ±0.15 s, marked `// beat-locked`. Snap sequential events (4 project cards, 6 skill families, 3 counters, 4 timeline rows) to `beats[]` within ±0.10 s, marked `// beat-grid` — and hold the full set on screen after the cascade so reading is never outrun.
- Audio-reactive: extract per-frame audio data via the `media-use` workflow and wire at least one visual element (logo halo / card glow) to it. If extraction fails, note it and continue.
- Ground every factual claim in the project files; no invented metrics.
- Run `hyperframes check` before render — brag's single gate.
- Keep creation and rendering local.


