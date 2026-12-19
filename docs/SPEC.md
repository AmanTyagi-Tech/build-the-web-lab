# BuildLab — Product Specification (`v0.1`)

> **Status:** Blueprint / Design Draft (`v0.1`) — implementation has not started.
> **Project Name:** BuildLab
> **Repository:** `build-the-web-lab`
> **Local Path:** `~/Documents/Projects Created with AI/build-the-web-lab/`
> **Last Updated:** 2026-12-19

---

## 1. Purpose and Vision

BuildLab is a self-directed, project-based web development and software engineering learning workspace designed first for a single independent beginner learning from scratch, and structured so it can later serve other independent learners.

BuildLab exists to close the gap between *consuming tutorials* and *building working software*. Instead of turning beginners into passive note-takers or burying them under hundreds of hours of prerequisites, BuildLab organizes essential web engineering knowledge around concrete projects, tight feedback loops, BuildLab itself as a living construction project, and responsible AI-assisted engineering habits.

### Core Product Principle

```text
LEARN WHAT YOU NEED.
PRACTICE IT.
BUILD REAL SOFTWARE.
UNDERSTAND HOW IT WORKS.
LEARN TO USE AI INTELLIGENTLY.
```

---

## 2. Target Audience

### Primary User (v0.1–v1.0)
A self-directed beginner learning:
- HTML and semantic markup
- CSS, layout, and responsive design
- JavaScript fundamentals and modern browser JS
- Browser APIs (DOM, events, forms, storage, Fetch)
- Practical frontend application structure
- Git and GitHub workflows
- Testing and debugging fundamentals
- Software engineering fundamentals (decomposition, data modeling, accessibility, security)
- Intelligent, critical use of AI tools (ChatGPT, Gemini, Antigravity, local coding agents)

### Constraints of the Primary User
BuildLab **must** be fully usable:
- Without any paid course or subscription.
- Without an AI API key or paid AI subscription.
- Without a backend server, database, or user account.
- Without a heavy IDE, framework, or complex build pipeline.

### Future Secondary Users (Post-v1.0)
Other self-directed beginners who clone, fork, or visit the static GitHub Pages deployment. Designing clean data schemas, clear navigation, and strict content licensing from `v0.1` keeps this door open without adding premature complexity.

---

## 3. Product Pillars

1. **Two-Mode Curriculum (`Fast Track` + `Extended Learning`)**
   - **Mode A (`Fast Track`, `S01`–`S14`)** is the primary path: the minimum essential knowledge required to build, debug, test, secure, and deploy real browser applications.
   - **Mode B (`Extended Learning`, `E01`–`E07`)** connects learners to deeper official The Odin Project lessons, computer science foundations, build tooling, frameworks, and backend topics — clearly separating optional/advanced server-side material from core browser learning.
   - See [CURRICULUM.md](CURRICULUM.md) and [PREREQUISITES.md](PREREQUISITES.md).

2. **The Odin Project as External Curriculum Companion**
   - BuildLab does **not** reinvent or duplicate The Odin Project. It curates official titles, verified URLs, prerequisite context, original explanations, learning checklists, supplemental exercises, and original extension challenges.
   - All licensing boundaries follow [CONTENT-LICENSING.md](CONTENT-LICENSING.md). Full catalog lives in [ODIN-PROJECT-MAPPING.md](ODIN-PROJECT-MAPPING.md).

3. **Build the Platform Itself (`BTP-01`–`BTP-20`)**
   - Every major feature of BuildLab is also a lesson artifact. Learners understand *why* each feature exists, *what* files implement it, *how* to build it, *how* to test it, and *how* to extend it.
   - Full construction curriculum lives in [BUILD-THE-PLATFORM.md](BUILD-THE-PLATFORM.md).

4. **AI-Assisted Engineering Academy (`AI-01`–`AI-18`)**
   - Bring-your-own-AI model: learners open Gemini, ChatGPT, Antigravity, or any local coding agent in another tab or app. Zero API integration or keys inside BuildLab.
   - Independent and AI-assisted learning are treated as equally valid modes. No core exercise ever requires AI to complete.
   - Full academy and prompt templates live in [AI-ASSISTED-ENGINEERING.md](AI-ASSISTED-ENGINEERING.md).

---

## 4. Non-Goals (Explicitly Out of Scope for MVP / v1.0)

To protect focus and prevent scope creep, BuildLab will **not** build:
- A backend server, REST/GraphQL API, or database.
- User authentication, login, cloud sync, or multi-user accounts.
- Embedded LLM chat widgets, API key inputs, or proxy servers for AI providers.
- A full browser-based IDE, multi-file cloud compiler, or terminal emulator.
- Undocumented third-party `iframe` embeds for external playgrounds.
- A React/Vue/Svelte/bundler migration unless a future documented Architecture Decision Record (ADR) justifies it.
- Copied/mirrored The Odin Project lesson text or assignment descriptions.
- Gamification gimmicks (streaks, leaderboards, confetti dashboards, XP currencies) that distract from building software.
- Long, passive encyclopedia-style tutorial pages that encourage memorizing every HTML tag or CSS property upfront.

---

## 5. Learning Experience Design

Every BuildLab lesson follows a consistent five-step active learning loop:

```text
UNDERSTAND -> EXPERIMENT -> BUILD -> VERIFY -> REFLECT
```

| Phase | Purpose | Expected Learner Action |
| :--- | :--- | :--- |
| **Understand** | Concise original mental model | Read a short explanation (3–7 minutes), inspect visual diagram/output, check what can be postponed. |
| **Experiment** | Immediate manipulation | Tweak a small working example in BuildLab's sandbox or open it in an external playground (MDN Playground, CodePen, Playcode, StackBlitz). |
| **Build** | Applied creation | Complete a scoped independent BuildLab exercise and/or link out to the mapped official Odin project with an original extension challenge. |
| **Verify** | Self-directed quality check | Check acceptance criteria, run DevTools inspection or small tests, review common mistakes. |
| **Reflect** | Consolidate understanding | Answer 2–3 short reflection prompts, record confidence (1–5), add personal notes, decide whether to proceed or revisit. |

### Required Elements of Every Lesson Page
1. Lesson header (ID, stage, prerequisites, mode badge, estimated focus scope, status toggle).
2. **Understand:** Short original explanation + optional visual result.
3. **What You Can Postpone:** Explicit boundary note preventing rabbit holes.
4. **Experiment:** Working inline example with Copy, Reset, Run in sandbox, Download file(s), and Open in playground links.
5. **Build:** Practical independent exercise + optional AI-assisted prompt template (collapsed by default so independent mode stays front-and-center).
6. **Hints:** Progressive hints (Hint 1 -> Hint 2 -> Approach outline; full spoilers avoided).
7. **Common Mistakes:** Concrete pitfalls learners actually hit.
8. **Verify (Acceptance Criteria):** Clear checklist to prove mastery before advancing.
9. **Reflect:** 2–3 questions + confidence rating + personal note box.
10. **External Resources:** Verified links to The Odin Project lessons/projects and MDN documentation (labeled clearly as external).

---

## 6. Online Practice Environments Evaluation

Research verified on `2026-12-19`. BuildLab uses **direct links, copy buttons, downloadable starter files, and a small sandboxed `iframe`**, rather than embedding third-party editors via undocumented hacks.

| Environment | Official Access URL | Suitable Stages | Supported Tech | Multi-File | Live Preview | Strengths | Limitations | Account / Access Restrictions |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **MDN Playground** | [developer.mozilla.org/en-US/play](https://developer.mozilla.org/en-US/play) | `S02`–`S07`, `S13` | HTML, CSS, Vanilla JS (standard browser APIs) | No (3 fixed panes: HTML, CSS, JS; no file tree or npm) | Yes + built-in Console tab | Zero clutter; tightly linked to MDN docs; built-in Prettier formatting and basic autocomplete; fast console output for learning APIs. | Single flat snippet structure; no custom multi-file modules or build step; external URLs only for media assets. | No account needed to write, run, or view console. Free Mozilla/MDN account **is required** to share via permalink. |
| **CodePen** | [codepen.io](https://codepen.io) / [codepen.io/pen/](https://codepen.io/pen/) | `S02`–`S06`, `S13` | HTML, CSS, JS (plus optional preprocessors/CDN imports) | Limited on Free plan: max **3 files per Pen** (paid PRO tiers allow 50–300 files) | Yes (side-by-side/stacked preview; PRO adds advanced Live View/debug modes) | Huge frontend community; immediate visual feedback; strong CSS/layout prototyping; easy sharing and forking. | Free plan restricts file count (3), caps text files at 1 MB, provides **no** binary/image asset hosting, and keeps all Pens **public**. | Free tier allows unlimited public Pens; private Pens, asset hosting, and expanded multi-file limits require PRO. |
| **Playcode** | [playcode.io](https://playcode.io) ([/html](https://playcode.io/html), [/css](https://playcode.io/css), [/javascript](https://playcode.io/javascript)) | `S05`–`S10` | HTML, CSS, JS, TS, plus frameworks and npm imports | Yes (multi-file & folder structure) | Yes (instant hot-reload preview + console) | Very fast JS iteration; no-signup Classic playgrounds; supports multi-file organization for small JS exercises. | Free tier caps saved projects at **3**, adds Playcode branding to published static pages, blocks ZIP source download, and gates cloud backend/custom domains/higher AI credits behind paid tiers. | No account required for instant Playcode Classic coding; account required to save/share (up to 3 free projects); AI builder/cloud tiers are separate paid features. |
| **StackBlitz** | [stackblitz.com](https://stackblitz.com/) ([pricing](https://stackblitz.com/pricing), [docs](https://developer.stackblitz.com/guides/user-guide/available-environments)) | `S10`–`S11`, `E02`, `E04`, `E06`, `E07` | Full multi-file HTML/CSS/JS, ES modules, npm, Vite, testing tools, React, Node.js (via WebContainers) | Yes (full project tree + terminal) | Yes (instant in-browser dev server via WebContainers) | Closest zero-install match to a real local repo; imports public GitHub repos; runs Node/npm directly in browser tab using WebAssembly. | Bound by local browser CPU/RAM; requires Cross-Origin Isolation (`SharedArrayBuffer`) and modern desktop browser (best on Chromium; beta on Firefox/Safari); unnecessary complexity for `S01`–`S05` basics. | No account required to browse or temporarily edit existing projects; free GitHub-authenticated Personal plan required to save and manage unlimited **public** projects. Private projects require paid plans. |

### BuildLab Integration Strategy (v0.3)
1. **Inline Sandbox (`iframe` with `sandbox="allow-scripts"`):** Small single-file HTML/CSS/JS experiments right inside lessons (see [ARCHITECTURE.md](ARCHITECTURE.md) Section 5).
2. **Copy Example Button:** One-click copy to clipboard with visual confirmation (`aria-live="polite"`), fallback selection if Clipboard API is restricted.
3. **Download Starter Files:** Download clean standalone `.html` (or tiny self-contained starter files stored in `assets/downloads/`) so learners practice moving into their local editor early.
4. **Open in Playground Links:** Clean outbound links (`target="_blank" rel="noopener noreferrer"`) recommending the right tool for that stage (e.g., MDN Playground for quick DOM/CSS checks, CodePen for layout sketches, Playcode for JS experiments, StackBlitz for multi-file ES module/testing projects). No fragile POST-to-endpoint or undocumented embed hacks.

---

## 7. Personal Learning Progress Model

Local-first, zero-account tracking stored in `localStorage` under `buildlab.progress.v1`.

Tracked entities:
- **Started lessons** (timestamp + stage ID).
- **Practised lessons** (marked when learner runs/completes the Experiment step).
- **Completed exercises** (BuildLab-specific exercises checked off).
- **Completed projects** (Odin projects + BuildLab extensions, optional repo/live URL notes).
- **Confidence level** per lesson/stage (`1` = shaky to `5` = can explain & build independently).
- **Bookmarks** (lessons, Odin links, prompt templates, BTP milestones).
- **Personal notes** (freeform plain-text/Markdown notes per lesson or project).

Portability:
- **Export JSON:** Downloads a versioned snapshot (`buildlab-progress-YYYY-MM-DD.json`) containing `schemaVersion`, `exportedAt`, and all progress entries.
- **Import JSON:** Reads a user-selected `.json` file via `FileReader` / `file.text()`, validates against the schema before touching `localStorage`, and offers **Merge** or **Replace** after previewing counts.

---

## 8. Product Design & Workspace Direction

BuildLab should feel like a **serious, calm engineering handbook and workbench** — not a flashy AI dashboard, SaaS marketing site, or LMS packed with progress rings.

### Design Principles
- **Reading-First Hierarchy:** Comfortable measure (`60–72ch` prose column), clear typographic scale, generous vertical rhythm, high-contrast neutral palette (light and optional dark theme via CSS custom properties + `prefers-color-scheme`).
- **Persistent, Clear Navigation:** Left curriculum sidebar (collapsible drawer on narrow viewports) showing Mode A (`S01`–`S14`), Mode B (`E01`–`E07`), Build the Platform (`BTP`), AI Academy (`AI`), Projects Catalog, and Progress/Settings.
- **Visible Connection Between Learning & Building:** Subtle cross-links between a concept lesson, the `BTP` milestone that applies it to BuildLab itself, and the matching Odin project.
- **Minimal Distraction:** No floating chat bubbles, no auto-playing animations, no pop-up modals on first visit. Honors `prefers-reduced-motion`.
- **Keyboard-First Usability:** Skip-to-content link, logical heading structure (`h1` per view), visible focus rings (`:focus-visible`), keyboard-accessible tabs/disclosures/search shortcut (`/` or `Cmd/Ctrl+K` optional in v0.6+).
- **Responsive from Mobile to Desktop:** Usable at `360px` width without horizontal page overflow; side-by-side editor/preview panes stack cleanly on narrow screens.

### Conceptual Wireframe (v0.2 Shell)

```text
+-----------------------------------------------------------------------+
| [BuildLab]   Search...                    [Mode: Fast Track] [Theme]  |
+-------------------+---------------------------------------------------+
| CURRICULUM        | Home / Fast Track / S06 DOM Manipulation          |
|                   |                                                   |
| Fast Track (S01-14| # S06: DOM Manipulation and Events                |
|  o S01 Start      | Prerequisites: S02, S05   [Bookmark] [Status v]   |
|  o S02 HTML       |                                                   |
|  o S03 CSS        | 1. UNDERSTAND  (concise explanation + diagram)    |
|  o S04 Layout     | 2. EXPERIMENT  (code + sandbox / Copy / Links)    |
|  o S05 JS Basics  | 3. BUILD       (exercise + Odin link + ext.)      |
| >* S06 DOM/Events | 4. VERIFY      (acceptance criteria checklist)    |
|  . S07 Forms/APIs | 5. REFLECT     (questions + confidence + notes)   |
|  ...              |                                                   |
| Extended (E01-07) | [Prev: S05]                      [Next: S07]      |
| Build BuildLab    |                                                   |
| AI Academy        |                                                   |
| Projects & Odin   |                                                   |
| Progress / Export |                                                   |
+-------------------+---------------------------------------------------+
```

---

## 9. Accessibility, Security, and Quality Baseline

- **Accessibility Target:** WCAG 2.2 AA practices across layout, contrast (`>= 4.5:1` body text, `>= 3:1` large text/UI components), semantic landmarks, labels, keyboard navigation, and screen-reader announcements (`aria-live`).
- **Security Target:** Strict separation between BuildLab host DOM and learner-edited sandbox code; zero unsanitized `innerHTML` for untrusted/user/imported content; strict JSON import validation; `rel="noopener noreferrer"` on external links; documented Content Security Policy guidance for static hosting.
- **Zero-Telemetry Privacy:** No analytics trackers, no third-party cookies, no external font requests required to render readably (system font stack default).

---

## 10. Related Blueprint Documents

- [README.md](../README.md) — Project overview & index
- [ROADMAP.md](ROADMAP.md) — Release plan (`v0.1`–`v1.0`), MVP vs. later
- [CURRICULUM.md](CURRICULUM.md) — Mode A (`S01`–`S14`) & Mode B (`E01`–`E07`)
- [PREREQUISITES.md](PREREQUISITES.md) — Dependency graph & optional edges
- [ODIN-PROJECT-MAPPING.md](ODIN-PROJECT-MAPPING.md) — Verified official TOP catalog
- [BUILD-THE-PLATFORM.md](BUILD-THE-PLATFORM.md) — Self-construction curriculum (`BTP-01`–`BTP-20`)
- [AI-ASSISTED-ENGINEERING.md](AI-ASSISTED-ENGINEERING.md) — AI Academy (`AI-01`–`AI-18`) & prompt templates
- [ARCHITECTURE.md](ARCHITECTURE.md) — Technical architecture & data model
- [CONTENT-LICENSING.md](CONTENT-LICENSING.md) — Licensing rules & TOP attribution policy
- [MVP-ACCEPTANCE-CRITERIA.md](MVP-ACCEPTANCE-CRITERIA.md) — Acceptance criteria & verification gates
