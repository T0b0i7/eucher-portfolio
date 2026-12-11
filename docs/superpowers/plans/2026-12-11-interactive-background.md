# Interactive Background Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convertir les timelines du parcours en accordéons accessibles et compacts.

**Architecture:** `sections.js` rendra des accordéons natifs à partir des données existantes; `app.css` restera responsable de leur rendu desktop/mobile.

**Tech Stack:** HTML statique, JavaScript ES5-compatible, CSS, Node.js test runner, jsdom.

**Spec:** `docs/superpowers/specs/2026-12-11-interactive-background-design.md`

## Global Constraints
- Conserver les données `SEED_EXP`, `SEED_EDU`, les substitutions administrateur et les traductions.
- Utiliser des contrôles natifs accessibles au clavier.
- Ne pas modifier les sections hors du parcours.
- Conserver la palette rouge/noir et un affichage sans défilement horizontal.

## Review Focus
- Première expérience ouverte: test DOM avec `.journey-detail[open]`.
- Bascule au clavier: test jsdom sur Enter/Espace ou comportement natif du `<summary>`.
- Données administrateur: test avec `ea_admin_v1.exp` personnalisé.
- Mobile: vérification visuelle à 375 px, avec une seule colonne.
- Traduction: vérification FR/EN sans altération des libellés existants.

---

### Task 1: Tests DOM des accordéons

**Files:**
- Modify: `tests/dom.test.mjs`
- Test: `tests/dom.test.mjs`

- [ ] **Step 1: Ajouter des tests de rendu initial et de données personnalisées.**
- [ ] **Step 2: Exécuter `npm test` et confirmer que les assertions échouent avant l’implémentation.**

### Task 2: Rendu des accordéons

**Files:**
- Modify: `assets/js/sections.js:174-180`
- Test: `tests/dom.test.mjs`

- [ ] **Step 1: Remplacer le rendu de `drawJ()` par des `<details>/<summary>`.**
- [ ] **Step 2: Exécuter `npm test` et confirmer que les tests DOM passent.**

### Task 3: Styles responsive et focus

