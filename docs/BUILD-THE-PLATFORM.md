# BuildLab — Build the Platform Itself (`BTP-01`–`BTP-20`)

> **Core Idea:** You don't just use BuildLab — you learn how every piece of BuildLab works and how to build it step by step. Every major feature maps to a real file, a Fast Track stage, an implementation approach, a verification procedure, and an extension challenge.
> **Status (`v0.1`):** Planned construction curriculum. Files marked `v0.2+` are created as you advance through [ROADMAP.md](ROADMAP.md).

---

## 1. Milestone Map Overview

| ID | Construction Milestone | Fast Track Prereq | Release | Target Files |
| :--- | :--- | :--- | :--- | :--- |
| `BTP-01` | Product discovery | `S01` | `v0.1` | `README.md`, `docs/SPEC.md` |
| `BTP-02` | Requirements | `S01` | `v0.1` | `docs/SPEC.md`, `docs/MVP-ACCEPTANCE-CRITERIA.md` |
| `BTP-03` | Wireframes | `S01` | `v0.1` | `docs/SPEC.md` (wireframe section) |
| `BTP-04` | HTML structure | `S02` | `v0.2` | `index.html` |
| `BTP-05` | CSS design system | `S03` | `v0.2` | `css/tokens.css`, `css/base.css` |
| `BTP-06` | Responsive layout | `S04` | `v0.2` | `css/layout.css`, `css/components.css` |
| `BTP-07` | JavaScript data modelling | `S05` | `v0.2` | `data/manifest.json`, `data/stages/*.json`, `data/odin-catalog.json`, `data/projects.json` |
| `BTP-08` | Curriculum rendering | `S06`, `S09`, `S10` | `v0.2` | `js/data-loader.js`, `js/ui/lesson-view.js`, `js/utils/dom.js` |
| `BTP-09` | Navigation | `S06`, `S10` | `v0.2` | `js/router.js`, `js/ui/nav.js` |
| `BTP-10` | Search | `S07`, `S10` | `v0.2` | `js/search.js`, `js/ui/nav.js` |
| `BTP-11` | Filtering | `S07`, `S10` | `v0.2` | `js/search.js`, `js/ui/project-catalog.js` |
| `BTP-12` | Code examples | `S07` | `v0.3` | `js/playgrounds.js`, `data/examples/*`, `assets/downloads/*` |
| `BTP-13` | Browser preview | `S06`, `S13` | `v0.3` | `js/sandbox.js`, `css/components.css` |
| `BTP-14` | Local progress | `S08` | `v0.6` | `js/store.js`, `js/ui/progress-view.js` |
| `BTP-15` | Challenges | `S06`, `S08` | `v0.6` | `data/challenges/*`, `js/ui/lesson-view.js` |
| `BTP-16` | Export/import | `S07`, `S08`, `S13` | `v0.6` | `js/store.js`, `js/utils/schema.js`, `js/ui/progress-view.js` |
| `BTP-17` | Accessibility | `S13` | `v0.7` | `index.html`, `css/*`, `js/ui/*`, `tests/manual-checklists/` |
| `BTP-18` | Testing | `S11` | `v0.7` | `tests/unit/*`, `tests/manual-checklists/` |
| `BTP-19` | Security | `S13` | `v0.7` | `js/utils/escape.js`, `js/utils/schema.js`, `js/sandbox.js`, `index.html` |
| `BTP-20` | GitHub deployment | `S12`, `S14` | `v1.0` | `.nojekyll`, `.github/workflows/deploy-pages.yml`, `README.md` |

---

## 2. Detailed Construction Curriculum

Every milestone includes: **(1) Problem Solved**, **(2) Technology**, **(3) Concepts**, **(4) Files**, **(5) Implementation Guide**, **(6) How to Test & Verify**, **(7) Extension Challenge**, plus **Learning Objectives**, **Practical Tasks**, and **Acceptance Criteria**.

---

### `BTP-01` — Product Discovery (`v0.1` · `S01`)
1. **Problem it solves:** Stops you from writing random code before clarifying who the app serves and what makes it worth building.
2. **Technology:** Plain Markdown (`docs/SPEC.md`).
3. **Concepts:** Problem statement, target user constraints, product principles, explicit non-goals.
4. **Files:** `README.md`, `docs/SPEC.md`.
5. **Implementation:** Write a 1-page vision capturing your own real beginner constraints (no paid course, no backend, no API keys) and list 5+ non-goals.
6. **How to test / verify:** Re-read your spec tomorrow and check whether every planned feature directly helps a self-directed beginner ship working apps.
7. **Extension:** Interview one fellow beginner and record 3 friction points in their learning setup.
- **Learning Objective:** Separate real user needs from flashy feature ideas.
- **Practical Tasks:** Draft persona, core principle, and out-of-scope list.
- **Acceptance Criteria:** Non-goals explicitly prevent premature backend/framework/AI-API bloat.

### `BTP-02` — Requirements (`v0.1` · `S01`)
1. **Problem it solves:** Turns vague ideas ("make a learning site") into concrete, testable checklists.
2. **Technology:** Markdown checklists.
3. **Concepts:** Functional vs. non-functional requirements, MVP slicing, testable acceptance criteria.
4. **Files:** `docs/SPEC.md`, `docs/ROADMAP.md`, `docs/MVP-ACCEPTANCE-CRITERIA.md`.
5. **Implementation:** Tag every requirement as `MVP Essential` or `Later Enhancement` and write observable pass/fail criteria.
6. **How to test / verify:** Pick any requirement and verify you could prove pass/fail in under 2 minutes without debating wording.
7. **Extension:** Add priority tags (`P0`/`P1`/`P2`) and effort estimates.
- **Learning Objective:** Write verifiable requirements before implementing UI or logic.
- **Practical Tasks:** Complete acceptance criteria for `v0.2`–`v1.0`.
- **Acceptance Criteria:** Zero vague criteria like "looks nice" or "is fast" without concrete checks.

### `BTP-03` — Wireframes (`v0.1` · `S01`)
1. **Problem it solves:** Prevents layout rework by agreeing on information hierarchy before writing CSS.
2. **Technology:** ASCII box diagrams or paper sketches.
3. **Concepts:** Visual hierarchy, persistent navigation vs. reading area, mobile vs. desktop flow.
4. **Files:** `docs/SPEC.md` (Section 8).
5. **Implementation:** Sketch 3 core screens: Home, Lesson Page (5-step loop), and Mobile Drawer view.
6. **How to test / verify:** Walk through a core task ("find `S06`, read lesson, run example, log note") pointing at the sketch.
7. **Extension:** Sketch the AI Prompt Workbench and Progress Export screens.
- **Learning Objective:** Think in layout regions before touching stylesheets.
- **Practical Tasks:** Draw desktop and `360px` mobile wireframes.
- **Acceptance Criteria:** Every primary user route fits cleanly without crowding or hidden essential actions.

### `BTP-04` — HTML Structure (`v0.2` · `S02`)
1. **Problem it solves:** Gives BuildLab an accessible, meaningful document skeleton before a single line of CSS or JS runs.
2. **Technology:** Semantic HTML5.
3. **Concepts:** Document boilerplate, landmarks (`header`, `nav`, `main`, `aside`, `footer`), skip-to-content link, `h1`–`h3` outline, native `<button>` vs. `<a>`.
4. **Files:** `index.html`.
5. **Implementation:** Create the shell with a skip link, header bar, sidebar `<nav aria-label="Curriculum">`, `<main id="main-content">`, and attribution footer; include empty mount regions populated later by JS.
6. **How to test / verify:** Disable CSS in DevTools and verify the page reads in logical top-to-bottom order; check with W3C HTML validator.
7. **Extension:** Add `<noscript>` explaining that dynamic features need JavaScript and linking to the Markdown docs in `docs/`.
- **Learning Objective:** Build durable semantic landmarks that screen readers and CSS both rely on.
- **Practical Tasks:** Write `index.html` and inspect the Accessibility Tree in DevTools.
- **Acceptance Criteria:** Valid HTML5, single `<h1>`, skip link focuses `#main-content`, zero div-buttons.

### `BTP-05` — CSS Design System (`v0.2` · `S03`)
1. **Problem it solves:** Keeps typography, colors, spacing, and focus styles consistent across every page instead of scattered magic numbers.
2. **Technology:** CSS3 custom properties (`:root`), `prefers-color-scheme`.
3. **Concepts:** Design tokens (surface, ink, accent, border, semantic status), `rem`/`ch` scales, `:focus-visible`, contrast ratios, `box-sizing: border-box`.
4. **Files:** `css/tokens.css`, `css/base.css`.
5. **Implementation:** Define semantic color/spacing/type tokens for light mode and override only the changing tokens inside `@media (prefers-color-scheme: dark)` and `[data-theme="dark"]`.
6. **How to test / verify:** Check text/background contrast ratios in DevTools (`>= 4.5:1` body text, `>= 3:1` UI borders/large text) in both light and dark modes.
7. **Extension:** Add a high-contrast theme token set or adjustable reading-font-size preference.
- **Learning Objective:** Build maintainable styling using semantic tokens rather than hard-coded hex values.
- **Practical Tasks:** Author tokens, base reset, reading typography (`max-width: 68ch`), and focus outlines.
- **Acceptance Criteria:** Zero repeated magic hex colors outside `tokens.css`; readable without external web fonts.

### `BTP-06` — Responsive Layout (`v0.2` · `S04`)
1. **Problem it solves:** Ensures BuildLab works smoothly on a laptop split-screen, tablet, or `360px` phone without horizontal overflow.
2. **Technology:** CSS Grid, Flexbox, `@media (min-width: ...)`, `min-width: 0`.
3. **Concepts:** Mobile-first styling, 1D vs. 2D layout, sticky sidebar, drawer navigation pattern, wrapping `<pre>`/`<code>` blocks cleanly.
4. **Files:** `css/layout.css`, `css/components.css`.
5. **Implementation:** Start single-column on mobile with a collapsible nav drawer; promote to CSS Grid (`sidebar + main`) at `>= 900px` using `minmax(0, 1fr)` on the main column.
6. **How to test / verify:** Test at `360px`, `768px`, `1280px`, and `1440px` plus 200% browser zoom; confirm `document.documentElement.scrollWidth <= window.innerWidth`.
7. **Extension:** Support a distraction-free "Collapse Sidebar / Reading Focus" toggle on desktop.
- **Learning Objective:** Compose Grid and Flexbox to adapt layouts with minimal media queries.
- **Practical Tasks:** Build shell grid, mobile nav drawer, card grid, and scrollable code-block containers.
- **Acceptance Criteria:** Zero horizontal page scroll on mobile; drawer opens/closes via keyboard `Escape`.

### `BTP-07` — JavaScript Data Modelling (`v0.2` · `S05`, `S10`)
1. **Problem it solves:** Separates curriculum facts from HTML markup so adding a lesson means editing structured data instead of duplicating pages.
2. **Technology:** JSON + JS validation design.
3. **Concepts:** Normalized IDs (`S06`, `S06-L01`, `PRJ-JS-01`, `BTP-07`, `AI-02`), referencing by ID instead of duplicating objects, `schemaVersion`, explicit required vs. optional fields.
4. **Files:** `data/manifest.json`, `data/stages/*.json`, `data/odin-catalog.json`, `data/projects.json`.
5. **Implementation:** Create a single manifest listing tracks and file paths; keep Odin entries bibliographic (title, URL, tags — zero copied prose); reference prerequisites by ID array.
6. **How to test / verify:** Run a short validation script checking valid JSON, unique IDs, no broken cross-references, and `https://` URLs.
7. **Extension:** Add estimated difficulty tags and last-reviewed dates to support curriculum maintenance.
- **Learning Objective:** Model domain relationships cleanly in JSON before writing rendering logic.
- **Practical Tasks:** Author `manifest.json`, `odin-catalog.json`, `projects.json`, and starter stage files.
- **Acceptance Criteria:** Every cross-reference ID resolves; zero copied TOP paragraphs.

### `BTP-08` — Curriculum Rendering (`v0.2` · `S06`, `S09`, `S10`)
1. **Problem it solves:** Converts static JSON curriculum files into rich, safe, consistent 5-step lesson pages dynamically.
2. **Technology:** Vanilla ES Modules, `fetch()`, `async`/`await`, DOM APIs.
3. **Concepts:** Safe element factory (`el(tag, attrs, children)` using `textContent`), loading/error/empty UI states, in-memory fetch caching, separating data loaders from UI renderers.
4. **Files:** `js/data-loader.js`, `js/utils/dom.js`, `js/ui/lesson-view.js`.
5. **Implementation:** Fetch JSON once, validate required fields, cache in a `Map`, and build DOM trees safely via `document.createElement` + `textContent` (avoiding `innerHTML`).
6. **How to test / verify:** Temporarily rename one stage JSON file and confirm BuildLab displays a helpful recovery message instead of a blank screen.
7. **Extension:** Add subtle prefetching for the "Next lesson" link on hover/focus.
- **Learning Objective:** Render complex views safely from asynchronous data without frameworks.
- **Practical Tasks:** Build `dom.js` helper, cached `data-loader.js`, and 5-step `lesson-view.js`.
- **Acceptance Criteria:** Zero `innerHTML` with dynamic data; graceful error state; clean loading indicator.

### `BTP-09` — Navigation (`v0.2` · `S06`, `S10`)
1. **Problem it solves:** Gives every stage, lesson, project, and guide a shareable URL that works with Back/Forward on GitHub Pages.
2. **Technology:** `window.location.hash`, `hashchange`, History UX, ARIA `aria-current="page"`.
3. **Concepts:** Hash routing, route table / param parsing, 404 fallback view, document title updates, keyboard focus restoration on route change.
4. **Files:** `js/router.js`, `js/ui/nav.js`, `js/app.js`.
5. **Implementation:** Parse `#/stage/S06` into `{ view: 'stage', id: 'S06' }`; dispatch to matching renderer; highlight active sidebar item with `aria-current="page"`; move focus to the new view's `<h1 tabindex="-1">`.
6. **How to test / verify:** Navigate across 5 routes, click Browser Back/Forward, paste a deep link into a new tab, and visit `#/does-not-exist`.
7. **Extension:** Add Prev/Next lesson links at the bottom of each lesson and breadcrumb navigation.
- **Learning Objective:** Implement client-side routing and accessible view transitions in vanilla JS.
- **Practical Tasks:** Wire `router.js`, sidebar active state, breadcrumbs, and 404 view.
- **Acceptance Criteria:** Deep links reload reliably on static hosting; focus moves logically on route change.

### `BTP-10` — Search (`v0.2` · `S07`, `S10`)
1. **Problem it solves:** Lets learners jump straight to a concept (e.g., `"event delegation"`, `"localStorage"`, `"prompt"`) without hunting through menus.
2. **Technology:** Vanilla JS string normalization, array filtering, `<input type="search">`.
3. **Concepts:** Case-insensitive tokenized matching, simple weighted scoring (title > tags > summary), rendering results count in `aria-live="polite"`, safe empty-state feedback.
4. **Files:** `js/search.js`, `js/ui/nav.js`.
5. **Implementation:** Build a pure `searchIndex(entries, query)` function returning ranked results with type badges (`Stage`, `Lesson`, `Project`, `BTP`, `AI`); keep search input responsive without external search libraries.
6. **How to test / verify:** Query exact title, partial word, multi-word query, empty string, and nonsense string (`"zzzx"`), plus `<script>alert(1)</script>`.
7. **Extension:** Add optional `/` shortcut (when not typing inside an input/textarea) to focus search.
- **Learning Objective:** Write pure, testable client-side search logic separated from DOM event handlers.
- **Practical Tasks:** Create index builder, pure ranking function, and accessible results panel.
- **Acceptance Criteria:** `<script>` queries render harmlessly as literal text; zero lag across full catalog.

### `BTP-11` — Filtering (`v0.2` · `S07`, `S10`)
1. **Problem it solves:** Helps learners narrow the project catalog and curriculum by mode, difficulty, status, or required vs. optional.
2. **Technology:** HTML `<select>` / toggle buttons, pure JS filter composition.
3. **Concepts:** Composable predicates (combining `mode`, `difficulty`, `tech`, `status`, and text query cleanly), single source of truth for active filter state, "Clear filters" affordance.
4. **Files:** `js/search.js`, `js/ui/project-catalog.js`.
5. **Implementation:** Store filter object `{ query, path, difficulty, status }` and re-run pure `filterProjects(projects, filters)` on every change; update a polite result-count line.
6. **How to test / verify:** Stack 3 filters together -> verify count matches -> click "Clear filters" -> confirm full list returns.
7. **Extension:** Reflect active filters in hash query params (`#/projects?difficulty=beginner`) so filtered views are linkable.
- **Learning Objective:** Manage multi-facet UI state predictably without tangled DOM queries.
- **Practical Tasks:** Implement composable filters and empty-match reset button.
- **Acceptance Criteria:** All filters combine accurately with AND semantics; zero orphaned state after reset.

### `BTP-12` — Code Examples (`v0.3` · `S07`)
1. **Problem it solves:** Turns passive snippets into code learners can immediately copy, inspect, download to their local editor, or open in an external playground.
2. **Technology:** `<pre><code>`, Clipboard API, `Blob` / download links, safe outbound links.
3. **Concepts:** Progressive enhancement around `navigator.clipboard.writeText()`, `aria-live` copy confirmation, standalone `.html` starter files, choosing the right playground per stage.
4. **Files:** `js/playgrounds.js`, `data/examples/*`, `assets/downloads/*`.
5. **Implementation:** Build a reusable code-example toolbar: **Copy**, **Download**, and **Open in Playground** links (`MDN Playground`, `CodePen`, `Playcode`, `StackBlitz`) with concise tool notes.
6. **How to test / verify:** Click Copy and paste into a text editor; download a starter `.html` file and double-click it locally; verify external links open in a new tab with `rel="noopener noreferrer"`.
7. **Extension:** Add a "Show diff / Show minimal version" toggle for progressive examples.
- **Learning Objective:** Design practical developer-ergonomic code UIs using standard Browser APIs.
- **Practical Tasks:** Author reusable example renderer and starter downloadable files for early stages.
- **Acceptance Criteria:** Works via keyboard and mouse; announces copy success/failure cleanly.

### `BTP-13` — Browser Preview (`v0.3` · `S06`, `S13`)
1. **Problem it solves:** Lets learners tweak small HTML/CSS/JS experiments immediately without leaving the lesson, while protecting BuildLab from untrusted scripts.
2. **Technology:** `<iframe sandbox="allow-scripts" srcdoc="...">`, `window.postMessage`.
3. **Concepts:** Opaque origins, why `allow-scripts` + `allow-same-origin` is dangerous, validated cross-frame messaging, console capture, resetting iframe state, CSP interaction.
4. **Files:** `js/sandbox.js`, `css/components.css`.
5. **Implementation:** Compose HTML/CSS/JS panes into an isolated `srcdoc` document with a small console-forwarding shim; validate `event.source === iframe.contentWindow`, message schema, level enum, and cap log entries; render logs via `textContent`.
6. **How to test / verify:** Try `parent.localStorage.getItem('buildlab.progress.v1')` and `parent.document.body` inside the sandbox — both **must fail** with security errors. Test infinite-loop recovery using Stop/Reset.
7. **Extension:** Add a responsive width preview switcher (`Mobile 360px` / `Full`).
- **Learning Objective:** Build isolated in-browser execution safely by understanding the browser origin model.
- **Practical Tasks:** Implement `sandbox.js`, editor textareas, console panel, and Run/Reset buttons.
- **Acceptance Criteria:** Confirmed opaque origin isolation; console errors display cleanly; Reset restores original snippet.

### `BTP-14` — Local Progress (`v0.6` · `S08`)
1. **Problem it solves:** Remembers what you started, practised, completed, bookmarked, rated, and noted — with zero accounts or servers.
2. **Technology:** `localStorage`, JSON, `try/catch`.
3. **Concepts:** Versioned schema (`buildlab.progress.v1`), pure updater helpers, immutable-style saves, graceful degradation when storage is blocked or full.
4. **Files:** `js/store.js`, `js/ui/progress-view.js`.
5. **Implementation:** Centralize all reads/writes in `js/store.js`; expose small functions (`markLesson`, `setConfidence`, `saveNote`, `toggleBookmark`, `updateProject`); notify subscribed UI regions after updates.
6. **How to test / verify:** Mark a lesson, add a note, bookmark an AI template, hard-refresh browser, and confirm persistence; corrupt `buildlab.progress.v1` in DevTools and confirm safe fallback + warning banner.
7. **Extension:** Compute a calm stage-by-stage completion summary (counts, not gamified streaks).
- **Learning Objective:** Build resilient local-first state persistence with clean module boundaries.
- **Practical Tasks:** Implement `store.js`, inline lesson controls, and `#/progress` overview.
- **Acceptance Criteria:** Zero crashes on corrupt/disabled `localStorage`; notes save without losing focus.

### `BTP-15` — Challenges (`v0.6` · `S06`, `S08`)
1. **Problem it solves:** Moves learners from watching examples to independently solving problems with progressive hints instead of immediate answers.
2. **Technology:** HTML `<details>`/`<summary>`, JSON data, `store.js`.
3. **Concepts:** Scaffolding (independent prompt -> Hint 1 -> Hint 2 -> approach outline -> optional AI coaching prompt), acceptance-criteria self-checklists.
4. **Files:** `data/challenges/*`, `js/ui/lesson-view.js`.
5. **Implementation:** Render each challenge with goal, constraints, collapsible progressive hints, optional collapsed AI hint template, and a "Mark Completed" checkbox persisted in `store.js`.
6. **How to test / verify:** Open every disclosure via keyboard (`Tab`, `Enter`/`Space`); verify hints stay hidden by default on fresh visit.
7. **Extension:** Allow attaching a short learner reflection or snippet link to each completed challenge.
- **Learning Objective:** Structure active-recall engineering exercises without giving away solutions prematurely.
- **Practical Tasks:** Author challenge schema and wire progressive disclosure UI.
- **Acceptance Criteria:** Every challenge is solvable with zero AI; completion persists across reloads.

### `BTP-16` — Export/Import (`v0.6` · `S07`, `S08`, `S13`)
1. **Problem it solves:** Eliminates fear of clearing browser data or switching computers by making progress portable JSON.
2. **Technology:** `Blob`, `URL.createObjectURL()`, `<input type="file">`, `file.text()`, schema validation.
3. **Concepts:** Defensive parsing, file size caps (<= 2 MB), prototype-pollution prevention, URL protocol allowlisting, Merge vs. Replace semantics.
4. **Files:** `js/store.js`, `js/utils/schema.js`, `js/ui/progress-view.js`.
5. **Implementation:** Export formatted snapshot (`buildlab-progress-YYYY-MM-DD.json`). On import, validate strictly, display summary counts, let user pick **Merge** or **Replace**, and confirm before writing.
6. **How to test / verify:** Export -> Reset -> Import -> verify identical state. Test bad JSON, huge file, invalid `schemaVersion`, `javascript:` project URL, and `__proto__` payload.
7. **Extension:** Add a "Copy JSON to clipboard" fallback alongside file download.
- **Learning Objective:** Handle untrusted user files defensively on the client side.
- **Practical Tasks:** Write `validateProgressImport()`, Export button, Import preview dialog/section, and Reset confirmation.
- **Acceptance Criteria:** Round-trip loses zero data; every adversarial payload rejected with clear inline message.

### `BTP-17` — Accessibility (`v0.7` · `S13`)
1. **Problem it solves:** Ensures BuildLab works reliably with keyboards, zoomed screens, reduced-motion preferences, and screen readers.
2. **Technology:** Semantic HTML, WAI-ARIA (minimal), CSS `:focus-visible` & `prefers-reduced-motion`.
3. **Concepts:** WCAG 2.2 AA basics, focus management on SPA route changes, landmark labeling, contrast, meaningful button text, polite live announcements.
4. **Files:** `index.html`, `css/*`, `js/ui/*`, `tests/manual-checklists/accessibility.md`.
5. **Implementation:** Audit every view using mouse-free keyboard navigation, Lighthouse, axe DevTools, and macOS VoiceOver spot-checks; fix issues directly at the semantic HTML/CSS root before adding ARIA.
6. **How to test / verify:** Complete the full core learner journey using **only** the keyboard; verify at 200% zoom and with `prefers-reduced-motion: reduce`.
7. **Extension:** Document a short accessibility statement on `#/about`.
- **Learning Objective:** Treat accessibility as a core engineering quality bar rather than a post-launch patch.
- **Practical Tasks:** Run full checklist, fix defects, document known limitations honestly.
- **Acceptance Criteria:** Zero keyboard traps, Lighthouse A11y >= 95 (target 100), zero critical axe issues.

### `BTP-18` — Testing (`v0.7` · `S11`)
1. **Problem it solves:** Catches regressions in search, progress migrations, import validation, and escaping automatically before shipping changes.
2. **Technology:** Built-in `node --test` (zero npm dependencies, optional dev tool) + manual browser smoke checklist.
3. **Concepts:** Testing pure functions, boundary/edge cases, regression tests, deterministic fixtures, honest manual UI verification.
4. **Files:** `tests/unit/*.test.js`, `tests/manual-checklists/smoke-test.md`.
5. **Implementation:** Write unit tests for `escape.js`, `schema.js`, `search.js`, `router.js`, and `store.js` merge/migration logic; pair with a 10-step manual browser checklist for DOM/sandbox/mobile flows.
6. **How to test / verify:** Run `node --test tests/unit/` and execute the manual checklist; temporarily break one validator rule to prove the test actually fails.
7. **Extension:** Add a tiny JSON content-integrity script verifying every external URL uses `https://` and every prerequisite ID exists.
- **Learning Objective:** Gain confidence in refactors and AI-assisted edits through fast, meaningful tests.
- **Practical Tasks:** Create unit tests, content validator script, and smoke-test checklist.
- **Acceptance Criteria:** All unit tests pass; intentional regression breaks a test.

### `BTP-19` — Security (`v0.7` · `S13`)
1. **Problem it solves:** Protects learners from XSS in notes/imports, sandbox escapes, unsafe external links, and accidental secret leaks.
2. **Technology:** Safe DOM APIs, CSP, `iframe sandbox`, URL allowlisting, `rel="noopener noreferrer"`.
3. **Concepts:** Threat modeling a static app (notes XSS, imported JSON XSS, malicious URL scheme, sandbox breakout, supply-chain/CDN drift, Git secret leaks).
4. **Files:** `js/utils/escape.js`, `js/utils/schema.js`, `js/sandbox.js`, `index.html`, `tests/manual-checklists/security.md`.
5. **Implementation:** Grep the entire codebase for `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, and `javascript:`; verify CSP compatibility with sandboxed `srcdoc`; validate every dynamic URL before setting `href`.
6. **How to test / verify:** Run adversarial payloads (`<img src=x onerror=alert(1)>`, `javascript:alert(1)`, `__proto__` JSON keys, sandbox `parent.localStorage`) and confirm zero execution or leakage.
7. **Extension:** Add a brief threat model table in `docs/` listing what BuildLab protects against and what remains out of scope.
- **Learning Objective:** Apply concrete client-side security hygiene instead of abstract checklists.
- **Practical Tasks:** Audit code sinks, execute security test checklist, verify `.gitignore` excludes secrets.
- **Acceptance Criteria:** Zero unreviewed dangerous DOM sinks; all adversarial tests safely blocked.

### `BTP-20` — GitHub Deployment (`v1.0` · `S12`, `S14`)
1. **Problem it solves:** Ships BuildLab publicly over HTTPS for free, making it accessible from any device and proving end-to-end delivery.
2. **Technology:** Git, GitHub, GitHub Pages, `.nojekyll`, optional `.github/workflows/deploy-pages.yml`.
3. **Concepts:** Relative subpath asset resolution, case-sensitive Linux filenames, HTTPS serving, post-deploy smoke testing, tagging releases (`v1.0.0`).
4. **Files:** `.nojekyll`, `.github/workflows/deploy-pages.yml` (optional), `README.md`.
5. **Implementation:** Audit all asset/fetch paths to confirm `./` relative URLs; add `.nojekyll`; enable GitHub Pages on `build-the-web-lab`; verify live URL in an incognito browser window; tag `v1.0.0`.
6. **How to test / verify:** Open `https://<username>.github.io/build-the-web-lab/` in incognito; check Network tab (0 x 404s), Console (0 errors), deep hash link reload, sandbox Run/Reset, and Export/Import round-trip.
7. **Extension:** Add a lightweight GitHub Actions workflow running `node --test` and JSON schema validation before deploying Pages.
- **Learning Objective:** Own the full lifecycle from blank folder to verified live production URL.
- **Practical Tasks:** Configure Pages, run live verification checklist, update `README.md` with live link.
- **Acceptance Criteria:** All [MVP-ACCEPTANCE-CRITERIA.md](MVP-ACCEPTANCE-CRITERIA.md) items pass on the live HTTPS deployment.
