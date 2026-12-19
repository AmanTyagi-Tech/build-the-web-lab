# BuildLab — MVP Acceptance Criteria (`v0.1` & `v0.2`–`v1.0`)

> Every criterion below is written to be **observable and testable** — no vague "looks clean" checkboxes. Pass every `v0.1` gate before starting `v0.2`, and pass every `MVP (v1.0)` gate before tagging `v1.0.0`.

---

## 1. `v0.1` Blueprint Exit Gate (Current Release)

- [x] All 11 required deliverables exist: `README.md` + `SPEC.md`, `ROADMAP.md`, `CURRICULUM.md`, `PREREQUISITES.md`, `ODIN-PROJECT-MAPPING.md`, `BUILD-THE-PLATFORM.md`, `AI-ASSISTED-ENGINEERING.md`, `ARCHITECTURE.md`, `CONTENT-LICENSING.md`, and `MVP-ACCEPTANCE-CRITERIA.md` under `docs/`.
- [x] Zero application source files (`index.html`, `css/`, `js/`, `data/`) created prematurely.
- [x] Fast Track (`S01`–`S14`) defines all 11 required sections per stage (prerequisites, objectives, essential concepts, postpone list, examples, independent exercises, Odin lessons, Odin projects, BuildLab exercises, completion criteria, common mistakes).
- [x] Extended Learning (`E01`–`E07`) separates browser-only extensions from Node.js/framework/backend optional material.
- [x] Prerequisite graph encodes genuine dependencies, optional edges, and early/iterative Git.
- [x] All Odin Project lesson and project URLs verified against live official `theodinproject.com` course pages on `2026-12-19` (zero invented URLs).
- [x] Zero copied Odin lesson prose or assignment descriptions; CC BY-NC-SA 4.0 licensing verified and Link-and-Reference Only policy documented.
- [x] All 4 online practice environments (MDN Playground, CodePen, Playcode, StackBlitz) evaluated with official URLs, multi-file status, live preview, strengths, limitations, and account rules.
- [x] All 20 Build-the-Platform milestones (`BTP-01`–`BTP-20`) include all 7 mappings plus objectives, tasks, acceptance criteria, and verification.
- [x] All 18 AI-Assisted Engineering topics (`AI-01`–`AI-18`) covered with copyable/editable prompt templates and zero API dependency.
- [x] Consistent canonical IDs (`S01`–`S14`, `E01`–`E07`, `PRJ-*`, `BTP-01`–`BTP-20`, `AI-01`–`AI-18`) across every document.
- [x] **Owner Review Sign-Off:** User approved `v0.1` blueprint, confirmed MIT (code) / CC BY 4.0 (original content) / CC BY-NC-SA 4.0 (TOP external notice), and initialized Git in `build-the-web-lab/` (`91f6853`).

---

## 2. MVP Functional Acceptance Criteria (`v0.2`–`v1.0`)

### 2.1 Zero-Barrier Runtime & Architecture
- [ ] Runs entirely in a modern browser (Chrome, Firefox, Safari) as static HTML, CSS, and native ES2022+ JS modules.
- [ ] Works locally via `python3 -m http.server 8000` (zero `npm install` or build step required to run BuildLab).
- [ ] Makes zero backend calls, zero database calls, zero account prompts, zero analytics requests, and zero AI API calls.
- [ ] Uses relative paths (`./`) everywhere so it runs cleanly under both `http://localhost:8000/` and `https://<user>.github.io/build-the-web-lab/`.
- [ ] Includes `.nojekyll` in repo root.

### 2.2 Navigation, Curriculum & Content (`v0.2` + `v0.7`)
- [ ] All 14 Fast Track stages (`S01`–`S14`) and 7 Extended Learning tracks (`E01`–`E07`) are reachable from persistent sidebar navigation.
- [ ] Every lesson follows the 5-step template: `UNDERSTAND -> EXPERIMENT -> BUILD -> VERIFY -> REFLECT`.
- [ ] Prerequisites display cleanly with clickable links and **never** lock/block learners from browsing ahead.
- [ ] Hash routes (`#/...`) support direct deep-linking, page reload, browser Back/Forward, `document.title` updates, and a friendly 404 view for invalid hashes.
- [ ] Client-side search returns matching stages, lessons, projects, `BTP` milestones, and `AI` modules in real time (`< 50ms` on full catalog).
- [ ] Project catalog filters combine cleanly with AND logic (path, difficulty, required/optional, status) and include a working "Clear filters" button.
- [ ] All optional/backend/framework Odin courses (`E06` React, `E07` Databases/Node.js) are clearly tagged `Advanced / Optional`.

### 2.3 Interactive Examples, Sandbox & Playgrounds (`v0.3`)
- [ ] At least one runnable inline example exists for core HTML/CSS/JS stages (`S02`–`S10`).
- [ ] Learner can edit HTML/CSS/JS, click **Run**, see visual output + Console logs/errors, and click **Reset** to restore original code.
- [ ] Copy Example button copies exact snippet and announces result via `aria-live="polite"`.
- [ ] Downloadable starter files open and execute standalone in a local browser.
- [ ] Outbound links to MDN Playground, CodePen, Playcode, and StackBlitz open in a new tab with `rel="noopener noreferrer"` and note relevant account/file limits.
- [ ] Zero undocumented third-party `iframe` embeds.

### 2.4 Build-the-Platform Curriculum (`v0.4`)
- [ ] All 20 milestones (`BTP-01`–`BTP-20`) are browsable at `#/build-the-platform` with all 7 required fields.
- [ ] Every referenced BuildLab file path matches an actual file in the repository (or is explicitly tagged as planned for a later milestone).
- [ ] Bidirectional cross-links work between Fast Track stages and related `BTP` milestones.

### 2.5 AI-Assisted Engineering Academy (`v0.5`)
- [ ] All 18 modules (`AI-01`–`AI-18`) render cleanly at `#/ai-academy`.
- [ ] All prompt templates (`PMT-*`) allow editing placeholders in-browser and copying output safely with zero XSS and zero API transmission.
- [ ] Every Fast Track core exercise is demonstrably solvable **without** AI (AI hints remain optional and collapsed by default).
- [ ] Includes explicit guidance on `git diff` review, safe terminal command approval, repo instruction files, `SKILL.md`, and challenging wrong AI outputs.

### 2.6 Local Progress, Challenges & Export/Import (`v0.6`)
- [ ] `localStorage` (`buildlab.progress.v1`) persists: started lessons, practised lessons, completed exercises, completed projects, confidence level (`1–5`), bookmarks, and personal notes across hard refreshes.
- [ ] Project tracker stores optional repo URL, live URL, extension completion, and notes.
- [ ] Export downloads valid formatted JSON (`buildlab-progress-YYYY-MM-DD.json`) containing `schemaVersion` and `exportedAt`.
- [ ] Import validates JSON shape, rejects files `> 2 MB`, blocks `__proto__`/`constructor`/`prototype`, enforces `https:`/`http:` on URLs, previews entry counts, and supports **Merge** or **Replace**.
- [ ] Export -> Reset (two-step confirmation) -> Import round-trip restores identical state with zero data loss.
- [ ] Corrupted or unavailable `localStorage` triggers a calm fallback banner rather than crashing the app.

---

## 3. Security Verification Gate (`v0.7` & `v1.0`)

- [ ] Sandbox `<iframe>` uses `sandbox="allow-scripts"` and **never** includes `allow-same-origin`, `allow-top-navigation`, or `allow-popups`.
- [ ] Running `try { parent.localStorage.getItem('buildlab.progress.v1') } catch (e) { console.log(e.name) }` inside the sandbox logs a `SecurityError` (cannot read parent origin).
- [ ] `postMessage` listener validates `event.source === iframe.contentWindow`, message schema, allowed level enum, and log-entry cap; renders output using `textContent`.
- [ ] Entering `<img src=x onerror=alert(1)>` into search, lesson notes, project notes, and imported JSON displays literal harmless text (no alert, no injected HTML).
- [ ] Importing a project with `repoUrl: "javascript:alert(1)"` is rejected by schema validation.
- [ ] Repository grep finds zero unreviewed uses of `innerHTML`, `outerHTML`, `document.write`, `eval`, or `new Function`.
- [ ] Every external anchor uses `https://` and `rel="noopener noreferrer"`.
- [ ] Zero secrets, API keys, or tokens exist anywhere in repo files or Git history.

---

## 4. Accessibility & Responsive Verification Gate (`v0.7` & `v1.0`)

- [ ] Skip-to-content link appears on first `Tab` press and moves focus to `#main-content`.
- [ ] Full core flow (home -> navigate -> search -> open lesson -> run sandbox -> copy prompt -> mark progress -> export JSON) is completable with **keyboard only** and visible `:focus-visible` outlines.
- [ ] Route transitions move focus predictably to the view's `<h1>` and update `document.title`.
- [ ] Body text contrast `>= 4.5:1` and large text/UI component contrast `>= 3:1` verified in both light and dark themes.
- [ ] Every form input, search box, `<select>`, and note `<textarea>` has an explicit associated `<label>`.
- [ ] Zero horizontal page overflow (`scrollWidth <= innerWidth`) at `360px`, `768px`, `1280px`, and `1440px` viewports and at 200% zoom.
- [ ] Honors `prefers-reduced-motion: reduce`.
- [ ] Lighthouse Accessibility score `>= 95` (target `100`) and zero critical axe DevTools violations on Home, Lesson, Projects, AI Academy, and Progress views.
- [ ] Quick VoiceOver spot-check confirms landmarks, active nav state (`aria-current="page"`), and live copy/filter announcements read clearly.

---

## 5. Licensing & Content Integrity Gate (`v0.2`–`v1.0`)

- [ ] Visible attribution footer credits The Odin Project as an independent external resource (CC BY-NC-SA 4.0, Erik Trautman and contributors) with no implied endorsement.
- [ ] Zero copied paragraphs, assignment specs, or scraped Markdown from The Odin Project or MDN.
- [ ] Automated content script passes: valid JSON, unique IDs, all prerequisite/BTP/AI cross-references resolve, all external URLs match `https://`.

---

## 6. Deployment & First-Time Learner Test (`v1.0`)

- [ ] Live GitHub Pages URL (`https://<username>.github.io/build-the-web-lab/`) loads cleanly in an incognito window with **0** console errors and **0** HTTP 404 responses in DevTools Network tab.
- [ ] Five-minute fresh-learner walkthrough succeeds smoothly:
  1. Open BuildLab and understand the Fast Track vs. Extended Learning split.
  2. Navigate to `S02` or `S06`, read a lesson, run & reset its sandbox example.
  3. Open an external Odin lesson link in a new tab.
  4. Copy an editable AI prompt template.
  5. Mark the lesson started, save a personal note, refresh, and export a JSON backup.
- [ ] `README.md` accurately documents the live URL, local run instructions, license, and attribution.
