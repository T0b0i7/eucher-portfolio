# Splash Greeting Cartouche Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the existing French loading greeting as the approved white-and-red tilted cartouche while preserving its exact wording and the Yin-Yang loader.

**Architecture:** Keep the existing splash lifecycle and loader unchanged. Add one inline accent span to the greeting and style the greeting itself in `assets/css/splash.css`, following the selected mockup.

**Tech Stack:** Static HTML, CSS, Node.js test runner, jsdom.

**Spec:** `docs/superpowers/specs/2026-12-11-splash-greeting-cartouche-design.md`

## Global Constraints
- Keep the exact greeting: “Mesdames et Messieurs, soyez les bienvenus dans mon univers.”
- Keep the dark background, centered Yin-Yang, `lang="fr"`, and accessible status role.
- Keep the existing splash lifecycle and `prefers-reduced-motion` behavior.
- Keep the cartouche readable and inside small screens.

## Review Focus
- At 320 CSS px, the long French greeting should wrap inside the cartouche without crossing the viewport; Task 1 verifies this in a browser.

---

### Task 1: Restyle the loading greeting

**Files:**
- Modify: `index.html` — wrap “bienvenus” in an accent span.
- Modify: `assets/css/splash.css` — style the greeting as the selected cartouche.
- Test: `tests/dom.test.mjs`

**Interfaces:**
- Consumes: the existing `#ea-splash`, `.loader`, and `.ea-sp-welcome` status message.
- Produces: `.ea-sp-welcome` containing `.ea-sp-highlight`, with the exact existing sentence and French language metadata.

- [x] **Step 1: Add regression assertions for the approved greeting treatment.**

Extend `écran de chargement : loader Yin-Yang et salutation rétro` to assert that the greeting contains a `.ea-sp-highlight` span whose text is `bienvenus`, keeps `lang="fr"` and the exact full `textContent`, and that the splash CSS defines a white cartouche, dark text, a `#e60012` offset shadow, a slight negative rotation, and a red accent.

- [x] **Step 2: Run the focused test and confirm it fails before the treatment is implemented.**

Run: `node --test --test-name-pattern='écran de chargement' tests/dom.test.mjs`
Expected: FAIL because the accent span and cartouche styles are missing.

- [x] **Step 3: Implement the selected cartouche in `index.html` and `assets/css/splash.css`.**

Keep the sentence exact; style it in condensed Oswald capitals on a white panel with a dark border and text, a 7px red offset shadow, `rotate(-2deg)`, and `bienvenus` in `#e60012`. Keep the panel constrained to its available width.

- [x] **Step 4: Run the focused DOM test.**

Run: `npm run test:dom`
Expected: PASS.

- [x] **Step 5: Verify the splash in the browser at 320px, 375px, and desktop widths.**

Expected: the full cartouche remains centered and visible without horizontal clipping; the greeting remains a French status message and reduced-motion behavior remains unchanged.

- [x] **Step 6: Run the full test suite.**

Run: `npm test`
Expected: all tests pass, zero failures.
