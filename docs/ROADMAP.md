# BuildLab — Project Roadmap (`v0.1`–`v1.0`)

> **Status:** Planning Blueprint (`v0.1`) — do not implement all releases in one session. Build, verify, and review one milestone at a time.

---

## 1. Release Overview

```mermaid
flowchart LR
    v01["v0.1 Blueprint & Specs (Current)"] --> v02["v0.2 Core Static Shell & Nav"]
    v02 --> v03["v0.3 Examples & Playgrounds"]
    v03 --> v04["v0.4 Build-the-Platform"]
    v04 --> v05["v0.5 AI Engineering Academy"]
    v05 --> v06["v0.6 Challenges & Progress"]
    v06 --> v07["v0.7 Testing, A11y & Polish"]
    v07 --> v10["v1.0 Verified Platform"]
```

---

## 2. Milestone Plan & Acceptance Criteria

### `v0.1` — Product Specification, Curriculum Mapping, Prerequisites, and Architecture *(Current)*
- **Scope:** Research current official The Odin Project curriculum & licensing, evaluate online practice environments, design Mode A & Mode B curricula, prerequisite graph, Build-the-Platform curriculum, AI-assisted engineering academy, technical architecture, and MVP acceptance criteria.
- **Deliverables:** `README.md` + 10 documents under `docs/`.
- **Acceptance Criteria:**
  - All 11 required blueprint documents exist and agree on IDs, counts, paths, and principles.
  - All Odin Project URLs verified against live official pages (`2026-12-19`).
  - No copied Odin lesson prose or assignment descriptions.
  - Licensing policy and architecture constraints documented clearly.
  - Zero premature application code written before user review.

---

### `v0.2` — Core Static Learning Environment and HTML/CSS/JS Navigation
- **Category:** **MVP Essential**
- **Scope:** Build the static shell (`index.html`, `.nojekyll`, `css/*`, core `js/*`, initial `data/` manifest, `odin-catalog.json`, `projects.json`, and starter Fast Track stage outlines for `S01`–`S14` with complete HTML/CSS/JS core lessons for `S02`–`S06`).
- **Key Features:**
  - Responsive workspace shell (header, collapsible sidebar, main reading area, footer with Odin attribution).
  - Design system in `css/tokens.css` (light + dark mode honoring `prefers-color-scheme`).
  - Hash router (`#/`, `#/curriculum`, `#/stage/...`, `#/lesson/...`, `#/extended`, `#/projects`, `#/about`).
  - Fast Track (`S01`–`S14`) and Extended Learning (`E01`–`E07`) navigation clearly distinguishing core vs. advanced/optional.
  - Initial lesson template following `UNDERSTAND -> EXPERIMENT -> BUILD -> VERIFY -> REFLECT`.
  - Basic client-side search + filter on the curriculum & project catalog.
- **Acceptance Criteria:**
  - Opens cleanly via `python3 -m http.server` with zero console errors or 404s.
  - All navigation routes render valid views, update `document.title`, and support browser Back/Forward.
  - Sidebar collapses smoothly into an accessible drawer at `<= 768px` width with zero horizontal overflow at `360px`.
  - Every `odin-catalog.json` URL passes a schema & `https://` validation script.
  - External links open in a new tab with `rel="noopener noreferrer"` and clear attribution.
- **Mapped BTP Milestones:** `BTP-01`–`BTP-11`.

---

### `v0.3` — Interactive Examples and Online Playground Integration
- **Category:** **MVP Essential**
- **Scope:** Add small in-browser runnable code examples, copy buttons, downloadable starter files, and curated external playground links (MDN Playground, CodePen, Playcode, StackBlitz).
- **Key Features:**
  - Sandboxed `<iframe sandbox="allow-scripts">` preview runner (`js/sandbox.js`) with Run, Reset, and captured Console output pane (via validated `postMessage`).
  - One-click **Copy Example** button with fallback + `aria-live` confirmation.
  - **Download Starter File** links (`assets/downloads/*.html`) for local editor practice.
  - **Open in Playground** action bars matched to stage complexity (MDN Playground / CodePen / Playcode / StackBlitz) with brief explanation of account/file limits.
  - CSP behavior tested across Chrome, Firefox, and Safari.
- **Acceptance Criteria:**
  - Learner can edit HTML/CSS/JS in a lesson example, click Run, see visual & console output, and Reset to original.
  - Attempt to read `parent.localStorage` or parent DOM from inside the sandbox **fails** (opaque origin verified).
  - Copy button works on `localhost` and HTTPS; downloadable files open and work standalone in a browser.
  - Zero undocumented third-party iframe embeds.
- **Mapped BTP Milestones:** `BTP-12`, `BTP-13`.

---

### `v0.4` — BuildLab Self-Construction Curriculum
- **Category:** **MVP Essential**
- **Scope:** Populate `data/build-the-platform.json` and `js/ui/btp-view.js` covering all 20 milestones (`BTP-01`–`BTP-20`), linking every real BuildLab file to its problem statement, concepts, implementation steps, tests, and extensions.
- **Key Features:**
  - Dedicated `#/build-the-platform` view with milestone sequence, prerequisite links to Fast Track stages, and file-path mapping.
  - Cross-links from Fast Track lessons directly into the relevant `BTP` milestone (e.g., `S06` -> `BTP-08`/`BTP-09`).
  - Guided verification checklists per milestone.
- **Acceptance Criteria:**
  - All 20 milestones (`BTP-01`–`BTP-20`) are present, structured with all 7 required fields (problem, tech, concepts, files, how to implement, how to test, how to extend).
  - Referenced BuildLab file paths match actual files in the repo (or are explicitly marked as planned for `v0.5`–`v1.0`).
  - Cross-links between Fast Track stages and `BTP` milestones resolve with zero dead links.
- **Mapped BTP Milestones:** `BTP-01`–`BTP-20` (content & documentation integration).

---

### `v0.5` — AI-Assisted Engineering Academy
- **Category:** **MVP Essential**
- **Scope:** Populate `data/ai-engineering.json` and `js/ui/ai-academy-view.js` covering `AI-01`–`AI-18` with copyable, editable prompt templates and zero API dependency.
- **Key Features:**
  - Organized 5-cluster curriculum (`AI-01`–`AI-18`) covering explanation, hints, decomposition, planning, context/prompt engineering, local agents, Antigravity/Gemini workflows, instruction files, `SKILL.md`, debugging, review, tests, security, Git diffs, terminal safety, and independent-vs-AI judgment.
  - Editable prompt template workbench (fill placeholders like `{{TOPIC}}`, `{{GOAL}}`, `{{ERROR}}` right in the browser -> click Copy -> paste into your own AI tab/app).
  - Explicit **Independent Mode vs. AI-Assisted Mode** toggles/callouts on lessons.
- **Acceptance Criteria:**
  - All 18 modules render cleanly with practical examples, cautions, and verification checklists.
  - Zero API keys, zero network calls to AI endpoints, zero prompts required to finish core lessons.
  - Editing placeholder fields dynamically updates the copyable prompt text safely (`textContent`, no XSS).
  - Prompt template copy works via keyboard and mouse.
- **Mapped BTP Milestones:** Extends `BTP-08`, `BTP-12`, `BTP-15`.

---

### `v0.6` — Challenges, Saved Progress, and Project Tracking
- **Category:** **MVP Essential**
- **Scope:** Complete original BuildLab challenges & progressive hints across `S01`–`S14`, wire full `localStorage` persistence (`buildlab.progress.v1`), project tracking (Odin + BuildLab extensions), personal notes, bookmarks, confidence ratings, and JSON export/import.
- **Key Features:**
  - Interactive status toggles (`Not Started` -> `Started` -> `Practised` -> `Completed`), confidence slider/selector (`1–5`), bookmarking, and personal notes per lesson.
  - Project Tracker supporting status, optional repo URL, optional live URL, extension completion, and notes.
  - JSON Export (download snapshot) and Import (schema validation, size cap, Merge vs. Replace preview).
  - Two-step Reset Progress flow reminding users to export first.
- **Acceptance Criteria:**
  - Reloading the browser restores all states, notes, bookmarks, and confidence ratings reliably.
  - Export -> Reset -> Import restores exact state with zero data loss or duplicate errors.
  - Malformed JSON, oversized files, invalid URLs (`javascript:`), and `__proto__` keys are safely rejected with clear user-facing errors.
  - `localStorage` unavailability (simulated error) degrades gracefully without crashing the app.
- **Mapped BTP Milestones:** `BTP-14`, `BTP-15`, `BTP-16`.

---

### `v0.7` — Testing, Accessibility, Quality, and Polish
- **Category:** **MVP Essential (Release Candidate Gate)**
- **Scope:** Comprehensive verification, automated pure-JS unit tests, accessibility audit & fixes, security checklist execution, content consistency audit, and responsive polish.
- **Key Features:**
  - `tests/unit/` covering `store.js`, `schema.js`, `search.js`, `escape.js`, `router.js` using zero-dependency `node --test`.
  - Schema & link integrity check across all `data/*.json` files.
  - WCAG 2.2 AA audit fixes (contrast, focus order, landmarks, ARIA labels, keyboard traps, zoom at 200%, `prefers-reduced-motion`).
  - Security audit (XSS payloads in notes/search/import, sandbox escape test, external link `rel` check).
  - Finalize authored prose for all 14 Fast Track stages (`S01`–`S14`).
- **Acceptance Criteria:**
  - Zero unit test failures and zero broken internal routes or external catalog syntax issues.
  - Complete keyboard-only walkthrough passes for every major flow.
  - Adversarial XSS & sandbox escape tests fail safely (no script execution, no parent access).
  - Lighthouse Accessibility >= 95 (target 100) and zero critical axe violations on main views.
  - Works smoothly at `360px`, `768px`, `1280px`, and `1440px` viewports.
- **Mapped BTP Milestones:** `BTP-17`, `BTP-18`, `BTP-19`.

---

### `v1.0` — Verified, Usable Learning Platform
- **Category:** **Public/Personal Stable Release**
- **Scope:** Deploy to GitHub Pages, run live verification against the deployed subpath URL (`https://<user>.github.io/build-the-web-lab/`), finalize `README.md` user guide, and tag `v1.0.0`.
- **Acceptance Criteria:**
  - Every `v0.2`–`v0.7` acceptance criterion passes on the live GitHub Pages deployment.
  - Full [MVP-ACCEPTANCE-CRITERIA.md](MVP-ACCEPTANCE-CRITERIA.md) checklist signed off.
  - All attribution/license notices visible and accurate.
  - Complete onboarding flow lets a beginner open BuildLab, pick `S01` or `S02`, run an example, complete a challenge, log progress, and export a backup within 5 minutes.
- **Mapped BTP Milestones:** `BTP-20`.

---

## 3. MVP Essential vs. Post-v1.0 Enhancements

| Capability | MVP (`v0.2`–`v1.0`) | Later Enhancement (Post-`v1.0`) |
| :--- | :---: | :---: |
| Static HTML/CSS/Vanilla JS app + hash routing | Yes | — |
| Fast Track (`S01`–`S14`) complete lessons & checklists | Yes | Deeper specialty tracks (SVG mastery, CSS animations lab, TypeScript bridge) |
| Extended Learning (`E01`–`E07`) structured index + Odin links | Yes | Additional curated open resources beyond Odin/MDN |
| Sandboxed single-snippet iframe runner + copy + download + playground links | Yes | Optional multi-file ZIP bundle generator in-browser |
| Build-the-Platform (`BTP-01`–`BTP-20`) guide | Yes | Side-by-side "diff view" snapshots showing BuildLab v0.2 -> v0.6 evolution |
| AI-Assisted Engineering (`AI-01`–`AI-18`) + editable prompt templates | Yes | Community-submitted prompt packs (JSON importable) |
| Local progress, notes, bookmarks, project tracker, JSON export/import | Yes | Optional print/Markdown study journal export |
| Client-side search & filtering | Yes | Fuzzy ranking / tag cloud / `Cmd+K` command palette |
| Offline-ready static files via local server / GitHub Pages | Yes | Service Worker / PWA offline caching (only after testing cache invalidation pitfalls) |
| Single-user local-first model | Yes | Optional encrypted cloud sync or GitHub Gist backup (only if justified later) |
| Visual prerequisite graph | Clean SVG/HTML list + interactive highlighting | Full zoomable canvas/DAG explorer |
| Automated unit tests (`node --test`) + manual a11y/security checklists | Yes | Automated Playwright E2E + CI link checker |
