# BuildLab

> **LEARN WHAT YOU NEED. PRACTICE IT. BUILD REAL SOFTWARE. UNDERSTAND HOW IT WORKS. LEARN TO USE AI INTELLIGENTLY.**

**BuildLab** (`build-the-web-lab`) is a local-first, static, project-based web development and software engineering learning platform designed for a self-directed beginner learning HTML, CSS, JavaScript, Browser APIs, Git/GitHub, testing, debugging, software engineering fundamentals, and responsible AI-assisted development.

- **Current Status:** `v0.3` — **Interactive Examples, Sandboxed Preview & Playground Integration** (branch `v0.3` in sibling folder `build-the-web-lab-v03/`; `main` stays `v0.2` intact at `a9fcbfe`).
- **Local Location:** `~/Documents/Projects Created with AI/build-the-web-lab/`
- **Repository Name:** `build-the-web-lab`
- **External Curriculum Companion:** [The Odin Project](https://www.theodinproject.com/) (external resource; see licensing note below).
- **Zero Barriers:** No paid course, no AI API key, no backend server, no database, no user account, and no frontend framework or complex build pipeline required for the core browser-development platform.

---

## Blueprint Documentation (`v0.1`)

| Document | Purpose |
| :--- | :--- |
| [docs/SPEC.md](docs/SPEC.md) | Vision, target audience, non-goals, 5-step lesson loop, playground evaluations, progress model, and workspace design. |
| [docs/CURRICULUM.md](docs/CURRICULUM.md) | **Mode A: Fast Track** (`S01`–`S14`) and **Mode B: Extended Learning** (`E01`–`E07`). |
| [docs/PREREQUISITES.md](docs/PREREQUISITES.md) | Dependency graph, sub-skill chains, continuous Git thread, and non-blocking exploration rules. |
| [docs/ODIN-PROJECT-MAPPING.md](docs/ODIN-PROJECT-MAPPING.md) | Verified official catalogue of The Odin Project lessons and projects (`2026-12-19`) with original BuildLab extensions. |
| [docs/BUILD-THE-PLATFORM.md](docs/BUILD-THE-PLATFORM.md) | Self-construction curriculum (`BTP-01`–`BTP-20`) teaching how to build BuildLab itself feature by feature. |
| [docs/AI-ASSISTED-ENGINEERING.md](docs/AI-ASSISTED-ENGINEERING.md) | Zero-API AI engineering academy (`AI-01`–`AI-18`), local agent/Antigravity/Gemini workflows, `SKILL.md`, safety, and copyable prompt templates. |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Static HTML/CSS/Vanilla JS architecture, planned folder layout, JSON data model, hash routing, sandbox security, persistence, and GitHub Pages deployment. |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Incremental release plan from `v0.1` to `v1.0`, distinguishing MVP essentials from later enhancements. |
| [docs/CONTENT-LICENSING.md](docs/CONTENT-LICENSING.md) | Verified CC BY-NC-SA 4.0 licensing findings and BuildLab's strict Link-and-Reference Only policy. |
| [docs/MVP-ACCEPTANCE-CRITERIA.md](docs/MVP-ACCEPTANCE-CRITERIA.md) | Concrete pass/fail acceptance gates for `v0.1` and MVP (`v0.2`–`v1.0`). |

---

## Snapshot of the Blueprint

- **Two Curriculum Modes:**
  - **Mode A — Fast Track (`S01`–`S14`):** Getting started -> HTML semantics -> CSS basics -> Layout & responsive design -> JS fundamentals -> DOM & events -> Forms & Browser APIs -> `localStorage` & JSON -> Async JS & Fetch -> Modular code -> Debugging & testing -> Git & GitHub workflow *(started early in `S01`)* -> Accessibility & security -> Deployment.
  - **Mode B — Extended Learning (`E01`–`E07`):** Intermediate/Advanced HTML & CSS, deeper JS & tooling, CS/data structures/algorithms, deeper testing, intermediate Git, React *(optional/advanced)*, and Node.js/Databases/Backend *(optional/advanced)*.
- **Odin Project Coverage (verified `2026-12-19`):** Foundations (`41` lessons, `5` projects), Intermediate HTML & CSS (`20` lessons, `2` projects), JavaScript (`29` lessons, `12` projects), Advanced HTML & CSS (`15` lessons, `1` project), plus overview links for React (`22`/`3`), Databases (`2`/`1`), NodeJS (`21`/`9`), and Getting Hired (`12`/`2`).
- **Planned Architecture (`v0.2+`):** Semantic HTML5, modern CSS3 custom properties/Grid/Flexbox, Vanilla ES2022+ modules, static JSON content files, `localStorage` (`buildlab.progress.v1`) with JSON export/import, opaque-origin `<iframe sandbox="allow-scripts">` preview, outbound playground links (MDN Playground, CodePen, Playcode, StackBlitz), and GitHub Pages hosting.
- **Planned Release Cadence:** `v0.1` Blueprint -> `v0.2` Core shell & nav -> `v0.3` Examples & playgrounds -> `v0.4` Build-the-Platform -> `v0.5` AI Academy -> `v0.6` Challenges & progress -> `v0.7` Testing/a11y/security polish -> `v1.0` Live verified platform.

---

## Run Locally (`v0.3`)

No build step, npm install, or backend is required. Serve this folder over HTTP so native ES modules and `fetch()` load cleanly:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

### What Was Added in `v0.3`
- **Isolated inline sandbox (`js/sandbox.js`, `css/sandbox.css`):** Editable HTML/CSS/JS tabs, **Run / Stop / Reset**, **Copy active tab**, **Download .html**, **Preview: Full / 360px** toggle, and live **Console** output inside an opaque-origin `<iframe sandbox="allow-scripts">` (never `allow-same-origin`, strict inner CSP blocking external network requests, validated `postMessage` bridge with `event.source`, `event.origin === 'null'`, and per-run `sessionId`, rendered with `textContent` only).
- **10 runnable inline examples** (`S02-L01`, `S03-L01`–`S06-L02`) plus honest local-files explanation on multi-folder `S02-L02`.
- **13 downloadable starter files** under `assets/downloads/` matching the authored lessons (including all three `my-website/` pages for `S02-L02`).
- **Verified external playground guides (`js/playgrounds.js`):** Stage-matched outbound links to MDN Playground, CodePen, Playcode, and StackBlitz with honest account/file limits (zero undocumented third-party iframe embeds; `S05-L01` stays Console-only).

### Automated Checks

```bash
python3 tests/validate_content.py
node --test tests/unit/*.test.mjs
```

---

## Licensing & External Curriculum Attribution

BuildLab is an **independent learning project** and is not affiliated with or endorsed by The Odin Project. See [LICENSE](LICENSE) and [docs/CONTENT-LICENSING.md](docs/CONTENT-LICENSING.md) for full scope details:

- **Original Application Source Code (`index.html`, `css/`, `js/`, `tests/`, `.github/`):** **MIT License**.
- **Original BuildLab Educational Content (`README.md`, `docs/`, original BuildLab prose/examples/exercises in `data/`):** **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**.
- **External Curriculum Companion — [The Odin Project](https://www.theodinproject.com/):** Separately licensed under **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)** (created by Erik Trautman and contributors). BuildLab follows a strict **Link-and-Reference Only** policy and does **not** copy or republish Odin lesson bodies or complete assignment descriptions.

---

## Next Milestone

After reviewing and merging `v0.3`, the next planned release is `v0.4`: interactive Build-the-Platform curriculum (`BTP-01`–`BTP-20`). See [docs/ROADMAP.md](docs/ROADMAP.md).
