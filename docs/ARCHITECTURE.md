# BuildLab — Technical Architecture (`v0.1`)

> **Status:** Planned Architecture (`v0.1`) — no application code exists yet. Implementation begins in `v0.2` after review.

---

## 1. Why a Static Browser Application Is the Right Choice

BuildLab intentionally runs **100% in the browser** with no backend server, database, account system, AI API, or frontend framework.

| Requirement | Static Vanilla Web App Fit | Why Heavier Stacks Were Rejected |
| :--- | :--- | :--- |
| Zero mandatory paid services | Free forever on GitHub Pages or opened locally via a lightweight static server. | Managed DBs, auth SaaS, and serverless APIs add cost, rate limits, and maintenance. |
| Teach foundational web skills | BuildLab itself demonstrates pure HTML, CSS, vanilla JS, ES modules, JSON, `localStorage`, and GitHub Pages. | React/Next.js/Vite obscure the fundamentals a beginner needs in `S01`–`S10`. |
| No complex build pipeline | Edit file -> refresh browser -> inspect DevTools -> commit -> push. | Bundlers introduce config debt, `node_modules` bloat, and debugging indirection before fundamentals are solid. |
| Offline & local-first privacy | All content ships as static files; progress stays in `localStorage` with JSON backup. | Backend databases add attack surface, GDPR/privacy duties, and login friction for a single learner. |
| Easy future evolution | Structured JSON content modules + clean ES module boundaries allow an optional migration later if justified by an ADR. | Premature framework adoption locks in architecture before real usage reveals needs. |

### Local Development Note
Native ES modules (`<script type="module">`) and `fetch('./data/...')` are blocked by browser CORS policies on `file://` URLs. For local development (starting in `v0.2`), learners run a zero-install static server — for example:
- `python3 -m http.server 8000` (macOS/Linux; Python 3 is commonly preinstalled), or
- VS Code Live Server extension, or
- `npx serve` (optional if Node.js is already installed).

Production deployment on GitHub Pages serves everything over HTTPS natively — zero server code required.

---

## 2. Technology Stack

| Layer | Choice | Notes |
| :--- | :--- | :--- |
| Markup | Semantic HTML5 | Landmarks, `<dialog>`/`<details>`, accessible forms |
| Styling | Modern CSS3 | Custom properties, Grid, Flexbox, `clamp()`, media queries, `prefers-color-scheme`, `prefers-reduced-motion` |
| Logic | Vanilla JavaScript (ES2022+) | Native ES modules (`import`/`export`), no transpiler |
| Content Data | Static JSON files (and small JS data modules where needed) | Versioned schema, easy to author, diff, and validate |
| Persistence | `localStorage` + JSON Export/Import | Client-side only, versioned under `buildlab.progress.v1` |
| Inline Sandbox | `<iframe sandbox="allow-scripts" srcdoc="...">` | Isolated from host origin & storage |
| External Practice | Direct outbound links + copy + downloadable files | MDN Playground, CodePen, Playcode, StackBlitz |
| Hosting | GitHub Pages | Static HTTPS hosting directly from `build-the-web-lab` |
| Testing (`v0.7`) | Built-in `node --test` (optional) + browser manual checklists | Zero runtime dependencies; no test runner required to *use* BuildLab |

---

## 3. Planned Folder Structure (`v0.2+`)

Only `README.md` and `docs/` exist in `v0.1`. Everything below marked `(v0.2+)` is **planned**, not yet created.

```text
build-the-web-lab/
├── README.md                        # v0.1 (exists)
├── LICENSE                          # v0.2 (BuildLab original code/docs license)
├── .nojekyll                        # v0.2 (prevents GitHub Pages Jekyll processing)
├── index.html                       # v0.2 (single-page app shell + landmarks)
├── docs/                            # v0.1 (exists — 10 blueprint documents)
│   ├── SPEC.md
│   ├── ROADMAP.md
│   ├── CURRICULUM.md
│   ├── PREREQUISITES.md
│   ├── ODIN-PROJECT-MAPPING.md
│   ├── BUILD-THE-PLATFORM.md
│   ├── AI-ASSISTED-ENGINEERING.md
│   ├── ARCHITECTURE.md
│   ├── CONTENT-LICENSING.md
│   └── MVP-ACCEPTANCE-CRITERIA.md
├── assets/                          # v0.3+
│   ├── icons/                       # Minimal inline-ready SVGs
│   └── downloads/                   # Standalone downloadable starter files
├── css/                             # v0.2+
│   ├── tokens.css                   # Colors, spacing, typography, radii, themes
│   ├── base.css                     # Reset, defaults, focus-visible, skip link
│   ├── layout.css                   # Responsive shell, sidebar drawer, reading column
│   └── components.css               # Cards, callouts, code blocks, sandbox, badges, forms
├── js/                              # v0.2+ (native ES modules)
│   ├── app.js                       # Entry point & initialization
│   ├── router.js                    # Hash-based router (#/...)
│   ├── store.js                     # localStorage read/write + JSON import/export
│   ├── data-loader.js               # Cached fetch & validation for JSON modules
│   ├── search.js                    # Client-side search & facet filtering
│   ├── sandbox.js                   # Safe srcdoc iframe runner + console capture
│   ├── playgrounds.js               # Copy, download, outbound playground URL builders
│   ├── ui/                          # Focused view renderers
│   │   ├── nav.js                   # Sidebar + mobile drawer + breadcrumbs
│   │   ├── lesson-view.js           # 5-step lesson template renderer
│   │   ├── project-catalog.js       # Odin + BuildLab project table/filter UI
│   │   ├── btp-view.js              # BTP-01..BTP-20 construction guide UI
│   │   ├── ai-academy-view.js       # AI-01..AI-18 modules & prompt template copier
│   │   └── progress-view.js         # Tracker, notes, export/import controls
│   └── utils/
│       ├── dom.js                   # Safe element builder helpers (textContent-first)
│       ├── escape.js                # Escaping helpers for HTML/attributes/CSV/code
│       └── schema.js                # Runtime validation for content & imported JSON
├── data/                            # v0.2+
│   ├── manifest.json                # App metadata, schemaVersion, index of files
│   ├── stages/                      # s01.json .. s14.json (authored iteratively)
│   ├── extended/                    # e01.json .. e07.json
│   ├── odin-catalog.json            # Official titles, URLs, tags (no copied prose)
│   ├── projects.json                # Project catalog + original extensions
│   ├── examples/                    # Original sandboxable HTML/CSS/JS examples
│   ├── challenges/                  # Original BuildLab exercises + progressive hints
│   ├── build-the-platform.json      # BTP-01..BTP-20 structured guide data
│   └── ai-engineering.json          # AI-01..AI-18 lessons + copyable prompts
├── tests/                           # v0.7
│   ├── unit/                        # Pure JS module tests (store, schema, search, escape)
│   └── manual-checklists/           # A11y, keyboard, security, mobile, cross-browser
└── .github/                         # v1.0 (optional)
    └── workflows/
        └── deploy-pages.yml         # Automated GitHub Pages deployment on push to main
```

---

## 4. High-Level Module Flow

```mermaid
flowchart TD
    User["Learner (Browser)"] --> Shell["index.html + CSS Design System"]
    Shell --> App["js/app.js"]
    App --> Router["js/router.js (hash routes)"]
    App --> Loader["js/data-loader.js"]
    App --> Store["js/store.js (localStorage)"]
    Loader --> Data["data/*.json (static modules)"]
    Loader --> Schema["js/utils/schema.js"]
    Router --> Views["js/ui/*.js view renderers"]
    Views --> Search["js/search.js"]
    Views --> Sandbox["js/sandbox.js (srcdoc iframe)"]
    Views --> Playgrounds["js/playgrounds.js (copy/download/links)"]
    Views --> Store
    Views --> DOM["js/utils/dom.js (safe rendering)"]
    Sandbox --> Iframe["Isolated sandboxed iframe (opaque origin)"]
    Playgrounds --> Ext["External Playgrounds (new tab)"]
```

---

## 5. Content & Curriculum Data Model

Static JSON files under `data/` keep content decoupled from rendering logic and easy to validate.

### 5.1 Stage & Lesson Representation (`data/stages/sXX.json`)

```json
{
  "schemaVersion": "1.0.0",
  "id": "S06",
  "mode": "fast-track",
  "title": "DOM Manipulation and Events",
  "summary": "Read, create, update, and respond to user events in the live document tree.",
  "prerequisites": {
    "required": ["S02", "S05"],
    "recommended": ["S03"]
  },
  "estimatedScope": "3-5 focused sessions",
  "whatCanBePostponed": [
    "Shadow DOM and custom Web Components",
    "MutationObserver and IntersectionObserver edge cases"
  ],
  "learningObjectives": [
    "Select elements safely using querySelector and querySelectorAll",
    "Update text and attributes without unsafe innerHTML injection",
    "Attach and delegate event listeners cleanly"
  ],
  "lessons": [
    {
      "id": "S06-L01",
      "title": "Selecting and Updating Elements",
      "order": 1,
      "understand": {
        "paragraphs": ["Original concise explanation..."],
        "keyPoints": ["Prefer textContent over innerHTML for plain text."]
      },
      "experiment": {
        "exampleId": "EX-S06-01",
        "sandboxable": true,
        "recommendedPlayground": "mdn-playground",
        "downloadableFile": "assets/downloads/ex-s06-01.html"
      },
      "build": {
        "challengeIds": ["CH-S06-01"],
        "odinProjectIds": ["PRJ-FND-04"],
        "aiPromptTemplateIds": ["PMT-HINT-01", "PMT-DEBUG-01"]
      },
      "hints": [
        "Verify your script runs after the DOM exists (defer or DOMContentLoaded).",
        "Inspect the returned element in Console to confirm it is not null."
      ],
      "commonMistakes": [
        "Calling querySelectorAll and treating the NodeList as a single Element."
      ],
      "acceptanceCriteria": [
        "Updates element text in response to a click event without errors in Console."
      ],
      "reflectionQuestions": [
        "When is event delegation better than attaching listeners to every button?"
      ],
      "externalResources": [
        {
          "type": "odin-lesson",
          "odinId": "ODIN-FND-41",
          "title": "DOM Manipulation and Events",
          "url": "https://www.theodinproject.com/lessons/foundations-dom-manipulation-and-events",
          "source": "The Odin Project (External)"
        }
      ],
      "relatedBtpIds": ["BTP-08", "BTP-09"]
    }
  ]
}
```

> **Note:** BuildLab **never** stores full copied Odin lesson text inside `odin-catalog.json` or `stages/*.json` — only official title, URL, course/section, tags, and BuildLab's own original prose/challenges.

### 5.2 Odin Resource Entry (`data/odin-catalog.json`)

```json
{
  "id": "ODIN-FND-41",
  "title": "DOM Manipulation and Events",
  "kind": "lesson",
  "path": "Foundations",
  "section": "JavaScript Basics",
  "url": "https://www.theodinproject.com/lessons/foundations-dom-manipulation-and-events",
  "verifiedAt": "2026-12-19",
  "mode": "fast-track",
  "stageIds": ["S06"],
  "requiredStatus": "core",
  "licenseNote": "External resource — CC BY-NC-SA 4.0 (The Odin Project)"
}
```

### 5.3 Progress State Schema (`localStorage` key: `buildlab.progress.v1`)

```json
{
  "schemaVersion": "1.0.0",
  "updatedAt": "2026-12-19T12:00:00.000Z",
  "preferences": {
    "theme": "system",
    "activeMode": "fast-track"
  },
  "lessons": {
    "S06-L01": {
      "started": true,
      "startedAt": "2026-12-19T12:00:00.000Z",
      "practised": false,
      "completed": false,
      "confidence": 3,
      "note": "Remember event delegation on dynamically rendered lists."
    }
  },
  "exercises": {
    "CH-S06-01": { "completed": true, "completedAt": "2026-12-19T12:30:00.000Z" }
  },
  "projects": {
    "PRJ-FND-04": {
      "status": "in-progress",
      "repoUrl": "",
      "liveUrl": "",
      "extensionCompleted": false,
      "note": ""
    }
  },
  "bookmarks": ["S06-L01", "AI-02", "BTP-08"]
}
```

---

## 6. Navigation & Routing Model

BuildLab uses **hash-based routing** (`window.location.hash` + `hashchange` listener) because GitHub Pages returns `404` on unknown deep paths with History API routing unless fragile redirect hacks are added.

| Hash Route | View |
| :--- | :--- |
| `#/` | Home / Start Here (current mode, resume where left off, curriculum overview) |
| `#/curriculum` | Fast Track & Extended Learning overview + interactive dependency map |
| `#/stage/S01` .. `#/stage/S14` | Stage overview (prerequisites, objectives, lessons, projects, postpone list) |
| `#/lesson/S06-L01` | Five-step active lesson page |
| `#/extended` / `#/extended/E01` | Mode B Extended Learning tracks & optional/advanced markers |
| `#/projects` | Filterable Odin + BuildLab project catalog |
| `#/build-the-platform` / `#/btp/BTP-08` | Self-construction curriculum |
| `#/ai-academy` / `#/ai/AI-02` | AI-assisted engineering lessons & copyable prompt templates |
| `#/progress` | Saved progress, notes, bookmarks, JSON export/import, reset |
| `#/about` | Licensing, attribution, local setup, accessibility & privacy notes |

Every route change:
1. Updates `document.title` (`"S06: DOM Manipulation — BuildLab"`).
2. Moves keyboard focus to the main `<h1 tabindex="-1">` (or announces change via a subtle live region) so screen-reader and keyboard users never get stranded.
3. Validates route IDs against loaded manifests and renders a clean "Not found" view for invalid hashes.

---

## 7. Browser Sandbox Model & Security Boundaries

Inline runnable examples execute user-edited HTML/CSS/JS inside a **sandboxed `iframe`**.

### Sandbox Rules
- Use `<iframe sandbox="allow-scripts" referrerpolicy="no-referrer" title="Example preview"></iframe>`.
- **DO NOT** combine `allow-scripts` with `allow-same-origin`! Omitting `allow-same-origin` gives the iframe an **opaque (`null`) origin**, preventing learner code from reading BuildLab's `localStorage`, DOM, cookies, or calling parent globals.
- **DO NOT** enable `allow-top-navigation`, `allow-popups`, `allow-forms` (unless a specific form example opts in safely with `onsubmit` handled in JS), or `allow-modals` (avoid disruptive `alert()`/`prompt()` loops).
- Build the preview document string via `srcdoc` from template fields (HTML, CSS, JS). Resetting simply re-assigns the original `srcdoc`.
- **Console output capture:** Inject a tiny safe wrapper script inside the `srcdoc` that forwards serialized `console.log`/`warn`/`error` summaries (and `window.onerror`) via `window.parent.postMessage({ source: 'buildlab-sandbox', id, level, args }, '*')`.
  - Parent listener **must** strictly validate `event.source === iframe.contentWindow`, message shape, allowed `level` enum, message size cap (e.g., max 200 entries / truncated strings), and render messages using `textContent` **only**.
- **Run-loop & resource note:** Infinite loops in a sandboxed iframe still share the browser tab process; therefore inline sandbox exercises are kept intentionally small, include a manual **Stop / Reset** button that removes/recreates the iframe, and direct larger multi-file work to local files or StackBlitz/Playcode.
- **Host DOM Safety:** BuildLab itself avoids `innerHTML` for any dynamic content. Lesson prose, user notes, search queries, console output, and imported JSON values are inserted strictly via `textContent` / safe DOM helper builders (`js/utils/dom.js`).

### Content Security Policy (Recommended Static Header / Meta Tag)
```text
default-src 'self';
script-src 'self';
style-src 'self' 'unsafe-inline';
img-src 'self' data:;
connect-src 'self';
object-src 'none';
base-uri 'self';
frame-ancestors 'none';
```
*(Test `srcdoc` inline script interaction carefully in `v0.3` before locking `script-src` — sandboxed `srcdoc` scripts inherit CSP in modern browsers, so either keep `sandbox` examples using nonce/hash or evaluate a separate static preview HTML file / relaxed policy exclusively on the isolated preview boundary. Verify this behavior across Chrome, Firefox, and Safari during `v0.3`!)*

### External Link Security
Every outbound link (The Odin Project, MDN, playgrounds, GitHub) uses:
- Verified `https://` URLs validated by `js/utils/schema.js` (never render `javascript:` or `data:` URLs from JSON/imports!).
- `target="_blank" rel="noopener noreferrer"` when opening in a new tab, with clear visual/screen-reader indication (`(opens in new tab)`).

---

## 8. Persistence, Export/Import, and Failure Handling

- Wrap all `localStorage.getItem`/`setItem` calls in `try/catch` (handles disabled storage, private browsing quotas, or full quota errors gracefully with an inline status notice).
- Keep a schema version (`schemaVersion: "1.0.0"`) and write a pure migration helper (`migrateProgress(raw)`) when schemas evolve.
- **Export:** Serialize state with `JSON.stringify(state, null, 2)`, create a `Blob`, trigger a temporary `<a download>`, then revoke the object URL.
- **Import:**
  1. Reject files > 2 MB.
  2. Parse JSON inside `try/catch`.
  3. Validate strict shape, allowed keys, value types, URL protocol allowlist (`https:` or `http:` only on optional user repo/live URLs), and string lengths.
  4. Never copy unexpected prototype keys (`__proto__`, `constructor`, `prototype`).
  5. Let user preview counts and pick **Merge** or **Replace** before writing to `localStorage`.
- **Reset:** Requires explicit two-step confirmation (never a single accidental click), recommending JSON export first.

---

## 9. Testing Strategy (Zero-Dependency First)

| Test Layer | Tooling | What It Covers | Target Version |
| :--- | :--- | :--- | :--- |
| Schema & link checks | Small script (`python3` or `node`) | Every JSON file parses, required fields exist, IDs are unique, prerequisite references resolve, all URLs use `https://`. | `v0.2` / `v0.7` |
| Unit tests | Node built-in `node --test` *(optional dev tool, zero npm installs)* | `store.js` migration/merge/validation, `escape.js`, `search.js` ranking/filtering, URL allowlist, `router.js` parsing. | `v0.7` |
| Integration / smoke tests | Manual script (optional Playwright later if added) | Core flows: route nav, search, filter, sandbox run/reset/error capture, copy, export -> clear -> import round-trip. | `v0.7` |
| Accessibility audits | Keyboard-only walkthrough + Lighthouse / axe DevTools + screen reader spot-check (VoiceOver on macOS) | Landmarks, heading order, focus management, contrast, form labels, live regions, `prefers-reduced-motion`. | `v0.7` |
| Security checks | Manual adversarial test checklist | XSS payloads in notes/search/JSON import, `javascript:` URLs in imported projects, sandbox escape attempts (`parent.localStorage`). | `v0.7` |

---

## 10. Deployment Architecture

- **Host:** GitHub Pages serving directly from the `build-the-web-lab` repository (`main` branch root `/` or via `.github/workflows/deploy-pages.yml`).
- **Base path safety:** Use **relative paths** (`./css/tokens.css`, `./js/app.js`, `./data/manifest.json`) everywhere so BuildLab works identically on:
  - `http://localhost:8000/` (local static server),
  - `https://<user>.github.io/build-the-web-lab/` (project subpath), and
  - a custom domain root.
- **No Jekyll interference:** Include an empty `.nojekyll` file in the repo root.
- **External availability:** If a learner is offline or an external link moves, BuildLab's own explanations, checklists, inline examples, and progress tracking continue working uninterrupted.

---

## 11. Key Architectural Decisions Log (Initial ADRs)

| ADR | Decision | Rationale | Revisit Trigger |
| :--- | :--- | :--- | :--- |
| ADR-001 | Static HTML/CSS/Vanilla JS with no build step | Maximizes alignment with beginner curriculum, zero tooling friction, zero hosting cost. | Only if module/content complexity genuinely exceeds clean vanilla maintenance. |
| ADR-002 | Hash-based routing (`#/path`) | Reliable deep linking on GitHub Pages without 404 hacks. | Only if moving to a host supporting SPA fallback rewrites. |
| ADR-003 | `localStorage` + JSON export/import | Zero backend, full learner data ownership, trivial backup. | Only if multi-device sync becomes a validated user need post-v1.0. |
| ADR-004 | Opaque-origin `srcdoc` iframe (`sandbox="allow-scripts"`) | Strong isolation without remote code execution servers. | Test CSP compatibility across browsers in `v0.3`; consider separate origin sandbox page if ever needed. |
| ADR-005 | Link-and-reference policy for The Odin Project | Respects CC BY-NC-SA 4.0 and prevents stale duplicated lessons. | Never relax without explicit legal/license review. |
| ADR-006 | Bring-your-own-AI (zero API integration) | Zero API keys, zero subscription barriers, zero CORS/proxy risk. | Post-v1.0 optional plugin only if ever requested; never mandatory. |
