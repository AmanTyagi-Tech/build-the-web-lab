# BuildLab — Prerequisite & Dependency Graph (`v0.1`)

> **Design Principle:** Encode *genuine* prerequisites so learners avoid confusing jumps, while keeping unrelated explorations unlocked. Never gate curiosity behind artificial LMS locks.

---

## 1. Visual Dependency Graph (Fast Track + Git Thread + Extended)

```mermaid
flowchart TD
    S01["S01 Getting Started & CLI"]
    S02["S02 HTML & Semantics"]
    S03["S03 CSS Fundamentals"]
    S04["S04 Layout & Responsive"]
    S05["S05 JS Fundamentals"]
    S06["S06 DOM & Events"]
    S07["S07 Forms & Browser APIs"]
    S08["S08 Local Storage & JSON"]
    S09["S09 Async JS & Fetch"]
    S10["S10 Modules & Organization"]
    S11["S11 Debugging & Testing"]
    S12["S12 Git & GitHub Workflow"]
    S13["S13 Accessibility & Security"]
    S14["S14 Deployment"]

    %% Core genuine prerequisites (solid)
    S01 --> S02
    S02 --> S03
    S03 --> S04
    S01 --> S05
    S02 --> S06
    S05 --> S06
    S02 --> S07
    S04 --> S07
    S06 --> S07
    S05 --> S08
    S06 --> S08
    S05 --> S09
    S06 --> S09
    S08 --> S09
    S06 --> S10
    S08 --> S10
    S05 --> S11
    S06 --> S11
    S01 --> S12
    S02 --> S13
    S04 --> S13
    S06 --> S13
    S07 --> S13
    S04 --> S14
    S06 --> S14
    S12 --> S14
    S13 --> S14

    %% Recommended / soft links (dotted)
    S03 -.-> S06
    S10 -.-> S11
    S06 -.-> S12

    %% Extended Learning (optional branches)
    E01["E01 Interm./Adv. HTML & CSS"]
    E02["E02 Deeper JS & Tooling"]
    E03["E03 CS, DSA & Recursion"]
    E04["E04 Deeper Testing"]
    E05["E05 Intermediate Git"]
    E06["E06 React (Optional)"]
    E07["E07 Backend & DB (Optional)"]

    S04 -.-> E01
    S13 -.-> E01
    S10 -.-> E02
    S11 -.-> E02
    S05 -.-> E03
    S10 -.-> E03
    S11 -.-> E04
    E02 -.-> E04
    S12 -.-> E05
    S10 -.-> E06
    E02 -.-> E06
    S09 -.-> E07
    S12 -.-> E07
    E02 -.-> E07
```

*(Solid arrow = genuine prerequisite; dotted arrow = recommended or optional exploration.)*

---

## 2. Sub-Skill Dependency Chains

### HTML Track
```text
HTML Boilerplate & Basic Tags
  -> Links, Lists & Images (relative paths)
  -> Semantic HTML (landmarks, headings, button vs a)
  -> Forms & Accessible Controls (labels, validation)
  -> SVG, Tables & Responsive Media (E01)
```

### CSS Track
```text
CSS Basics & Selectors
  -> Cascade, Specificity & Inheritance
  -> Box Model (border-box) & Block vs Inline
  -> Units (rem/ch/%) & Custom Properties
  -> Flexbox (1D)
  -> CSS Grid (2D) & Positioning
  -> Natural Responsiveness & Media Queries
  -> Transforms, Transitions & Keyframes (E01)
```

### JavaScript & Browser APIs Track
```text
Variables, Types & Conditionals
  -> Functions & Problem Decomposition
  -> Loops, Arrays & Objects
  -> DOM Selection & Rendering (textContent)
  -> Events & Event Delegation
  -> Forms & Constraint Validation
  -> Browser APIs (Clipboard, Hash/URL, File/Blob)
  -> JSON & localStorage Persistence
  -> Asynchronous JS, Promises & Fetch API
  -> Native ES Modules & App Organization
  -> Unit Testing & Debugging Rigor
  -> OOP / Build Tooling / CS / Frameworks (E02, E03, E06)
```

### Continuous Git Thread (Early & Iterative)
Git is **not** isolated at the end:
- **`S01`:** Install/configure Git, `init`, `status`, `add`, `commit`, good commit messages.
- **`S02`–`S06`:** Commit after every small working checkpoint; use `git diff` to see what changed.
- **`S07`–`S11`:** Create a small feature branch for multi-file changes; inspect diffs before merging.
- **`S12`:** Consolidate remotes, GitHub Pull Requests, conflict resolution, `.gitignore`, safe history recovery.
- **`S14`:** Push clean `main` branch and publish via GitHub Pages.
- **`E05`:** Optional deep Git (rebasing, bisect, open-source PRs).

### Parallel AI-Assisted Engineering Thread
`AI-01`–`AI-18` do **not** block any HTML/CSS/JS stage. Learners can read them right alongside technical work:
- Pair `AI-01`, `AI-02`, `AI-03` with `S01`–`S05` (learn to explain, request hints, and decompose before asking for code).
- Pair `AI-04`, `AI-05`, `AI-06`, `AI-12` with `S06`–`S10` (planning, context, debugging).
- Pair `AI-07`–`AI-11` with `BTP-04`–`BTP-12` (local agents, Antigravity, Gemini, repo instructions, `SKILL.md`).
- Pair `AI-13`–`AI-17` with `S11`–`S14` (code review, test generation, security review, Git diffs, safe terminal commands).

---

## 3. Prerequisite Matrix (Required vs. Recommended vs. Non-Blocking)

| Target | Required (Genuine Prerequisite) | Recommended (Helpful Context) | Explicitly Can Explore Without Blocking |
| :--- | :--- | :--- | :--- |
| `S01` | None | — | `AI-01`, `AI-02`, `BTP-01`–`BTP-03` |
| `S02` | `S01` | — | `S05` basics in browser console |
| `S03` | `S02` | — | `S05` basics, `AI-01`–`AI-03` |
| `S04` | `S03` | — | `S05` basics |
| `S05` | `S01` | — | `S02`–`S04` in parallel! |
| `S06` | `S02`, `S05` | `S03` | `S04` styling refinement |
| `S07` | `S02`, `S04`, `S06` | `S03` | `AI-04`–`AI-06` |
| `S08` | `S05`, `S06` | `S07` (for file import/export UI) | `S04` |
| `S09` | `S05`, `S06`, `S08` | `S07` | `S11` unit testing |
| `S10` | `S06`, `S08` | `S09` | `S04` layout polish |
| `S11` | `S05`, `S06` | `S10` | `S07`–`S09` (can test early!) |
| `S12` | `S01` | `S06` | All other stages — practice early |
| `S13` | `S02`, `S04`, `S06`, `S07` | `S08`, `S09` | `E01` |
| `S14` | `S04`, `S06`, `S12`, `S13` | `S08`, `S10`, `S11` | `E02`–`E07` |

---

## 4. Non-Blocking Exploration Policy (UI Rule for `v0.2+`)

BuildLab's UI **must never lock or gray out** a lesson just because a checkbox isn't ticked. Instead:
- Display a calm **Prerequisites** bar at the top of each stage/lesson showing green checkmarks for completed prerequisites and subtle links for unfinished ones.
- If a learner jumps ahead (e.g., peeks at `S09` Fetch before `S08`), show a helpful inline suggestion: *"Helpful background first: `S05` Functions and `S08` JSON — read anyway or review those first."*
- Why: Real self-directed learners often preview a concept to see *why* the prerequisite matters. Respect learner agency.
