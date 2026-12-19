# BuildLab — The Odin Project Mapping & Assignment Catalogue (`v0.1`)

> **Verification Date:** `2026-12-19` (all titles and URLs verified directly against live `https://www.theodinproject.com/paths/...` course index pages).
> **Important Licensing Notice:** The Odin Project is an **external learning resource**. Its curriculum is licensed under **CC BY-NC-SA 4.0** (created by Erik Trautman and contributors). BuildLab catalogues **official titles, URLs, and original metadata only** — it does **not** reproduce lesson bodies or assignment descriptions. See [CONTENT-LICENSING.md](CONTENT-LICENSING.md).

---

## 1. Official Course Index Summary (Verified `2026-12-19`)

| Path | Course | Official URL | Lessons | Projects | BuildLab Role |
| :--- | :--- | :--- | :---: | :---: | :--- |
| Foundations | Foundations | [courses/foundations](https://www.theodinproject.com/paths/foundations/courses/foundations) | 41 | 5 | Primary (`S01`–`S06`, `S12`) |
| Full Stack JS | Intermediate HTML and CSS | [courses/intermediate-html-and-css](https://www.theodinproject.com/paths/full-stack-javascript/courses/intermediate-html-and-css) | 20 | 2 | Fast Track select (`S03`, `S04`, `S07`) + `E01` |
| Full Stack JS | JavaScript | [courses/javascript](https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript) | 29 | 12 | Fast Track core (`S07`–`S12`) + `E02`–`E05` |
| Full Stack JS | Advanced HTML and CSS | [courses/advanced-html-and-css](https://www.theodinproject.com/paths/full-stack-javascript/courses/advanced-html-and-css) | 15 | 1 | Fast Track a11y/resp (`S04`, `S13`) + `E01` |
| Full Stack JS | React | [courses/react](https://www.theodinproject.com/paths/full-stack-javascript/courses/react) | 22 | 3 | Extended / Optional (`E06`) — Node/npm |
| Full Stack JS | Databases | [courses/databases](https://www.theodinproject.com/paths/full-stack-javascript/courses/databases) | 2 | 1 | Extended / Optional (`E07`) — SQL/DB |
| Full Stack JS | NodeJS | [courses/nodejs](https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs) | 21 | 9 | Extended / Optional (`E07`) — Backend |
| Full Stack JS | Getting Hired | [courses/getting-hired](https://www.theodinproject.com/paths/full-stack-javascript/courses/getting-hired) | 12 | 2 | Optional career guide (post-core) |

*(Note: Official TOP path hubs — [Paths Overview](https://www.theodinproject.com/paths) and [Full Stack JavaScript Path](https://www.theodinproject.com/paths/full-stack-javascript).)*

---

## 2. Project & Assignment Catalogue (Browser-Focused Core + CS/Optional)

> Every extension challenge below is **100% original to BuildLab** — zero copied Odin specifications.

### 2.1 Foundations Projects (All 5 Core Browser Projects)

| ID | Official Title & URL | Path | Prerequisites | Technologies | Difficulty | Status | Skills Demonstrated | Related BuildLab Stage / Lesson | Original BuildLab Extension Challenge |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `PRJ-FND-01` | [Project: Recipes](https://www.theodinproject.com/lessons/foundations-recipes) | Foundations | `S01`, `S02` | HTML, Git | Beginner | **Required (Core)** | Semantic markup, boilerplate, lists, links, relative image paths, Git commits | `S02` (`BTP-04`) | Add semantic `<figure>`/`<figcaption>`, jump-link table of contents, and a prep-time `<dl>` metadata block. |
| `PRJ-FND-02` | [Project: Landing Page](https://www.theodinproject.com/lessons/foundations-landing-page) | Foundations | `S02`, `S03`, `S04` | HTML, CSS, Flexbox, Git | Beginner | **Required (Core)** | Box model, Flexbox alignment, spacing rhythm, visual hierarchy | `S04` (`BTP-06`) | Adapt the layout to fluid mobile-first breakpoints (`360px`–`1280px`) using CSS custom properties and visible keyboard focus states. |
| `PRJ-FND-03` | [Project: Rock Paper Scissors](https://www.theodinproject.com/lessons/foundations-rock-paper-scissors) | Foundations | `S05` *(+ `S06` for UI revisit)* | JS *(later HTML/CSS/DOM)* | Beginner | **Required (Core)** | Functions, conditionals, randomness, loops, debugging, then DOM events | `S05`, `S06` (`BTP-07`) | Store round-by-round history as structured objects and render a live streak/summary log without mutating past rounds. |
| `PRJ-FND-04` | [Project: Etch-a-Sketch](https://www.theodinproject.com/lessons/foundations-etch-a-sketch) | Foundations | `S03`, `S04`, `S06` | HTML, CSS, JS, DOM | Beginner–Int. | **Required (Core)** | Dynamic DOM generation, event listeners, grid sizing math, state reset | `S06` (`BTP-08`) | Add keyboard arrow-key drawing mode, undo last stroke, and a safe `data:` export note (or CSS grid toggle). |
| `PRJ-FND-05` | [Project: Calculator](https://www.theodinproject.com/lessons/foundations-calculator) | Foundations | `S05`, `S06` | HTML, CSS, JS, DOM | Intermediate | **Required (Core)** | State machine thinking, edge cases, pure logic vs. UI separation, error handling | `S06`, `S10` (`BTP-07`, `BTP-18`) | Support full keyboard input, calculation history drawer, and write 6 unit assertions verifying decimal & divide-by-zero edge cases. |

### 2.2 Intermediate & Advanced HTML/CSS Projects

| ID | Official Title & URL | Path | Prerequisites | Technologies | Difficulty | Status | Skills Demonstrated | Related BuildLab Stage / Lesson | Original BuildLab Extension Challenge |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `PRJ-IHC-01` | [Project: Sign-up Form](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-sign-up-form) | Interm. HTML/CSS | `S02`, `S04`, `S07` | HTML Forms, CSS, *(JS ext.)* | Intermediate | Recommended | Form semantics, native HTML validation, layout framing | `S07` | Add JS Constraint Validation messages linked via `aria-describedby` and an `aria-live="polite"` error summary. |
| `PRJ-IHC-02` | [Project: Admin Dashboard](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-admin-dashboard) | Interm. HTML/CSS | `S03`, `S04` | HTML, CSS Grid, Flexbox, SVG | Intermediate | Recommended | 2D Grid + 1D Flexbox composition, icons, dashboard information hierarchy | `S04`, `E01` (`BTP-06`) | Turn the sidebar into a keyboard-accessible collapsible mobile drawer at `<= 768px` with light/dark CSS variable toggle. |
| `PRJ-AHC-01` | [Project: Homepage](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-homepage) | Adv. HTML/CSS | `S04`, `S13`, `E01` | HTML, CSS, A11y, Responsive | Intermediate | Optional (`E01`) | Natural responsiveness, responsive images, WCAG contrast & keyboard auditing | `S13`, `E01` | Audit with keyboard only + Lighthouse and document 3 real accessibility issues found and fixed in `README.md`. |

### 2.3 Full Stack JavaScript Course Projects (All 12 Verified Official Projects)

| ID | Official Title & URL | Path | Prerequisites | Technologies | Difficulty | Status | Skills Demonstrated | Related BuildLab Stage / Lesson | Original BuildLab Extension Challenge |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `PRJ-JS-01` | [Project: Library](https://www.theodinproject.com/lessons/node-path-javascript-library) | JavaScript | `S06`, `S08`, `S10` | HTML, CSS, JS, JSON, `localStorage` | Intermediate | **Required (Core)** | Object data modeling, CRUD state, DOM re-rendering, delegated events | `S08`, `S10` (`BTP-07`, `BTP-14`) | Add `localStorage` persistence, multi-tag search/filter, and JSON export/import backup with schema validation. |
| `PRJ-JS-02` | [Project: Tic Tac Toe](https://www.theodinproject.com/lessons/node-path-javascript-tic-tac-toe) | JavaScript | `S06`, `S10` | HTML, CSS, JS Modules | Intermediate | **Required (Core)** | Factory/module pattern, pure game-engine logic, minimal global state | `S10`, `S11` | Add an optional "Undo Move" stack and write 5 unit assertions testing win/tie detection independently of the DOM. |
| `PRJ-JS-03` | [Project: Restaurant Page](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page) | JavaScript | `S10`, `E02` | JS, ES Modules, *(npm/Webpack opt.)* | Intermediate | Optional (`E02`) | Multi-view tab switching, JS-driven DOM generation, bundling concepts | `E02` (`BTP-09` concept) | Build first with zero-bundler native ES modules, then optionally compare setup friction with Webpack or Vite. |
| `PRJ-JS-04` | [Project: Todo List](https://www.theodinproject.com/lessons/node-path-javascript-todo-list) | JavaScript | `S07`, `S08`, `S10` | HTML, CSS, JS Modules, JSON, `localStorage` | Intermediate | **Required (Core)** | Modular app architecture, CRUD across projects/items, storage persistence | `S08`, `S10` (`BTP-14`, `BTP-16`) | Add due-date filter chips, keyboard shortcut to focus search, and corrupt-storage recovery banner. |
| `PRJ-JS-05` | [Project: Weather App](https://www.theodinproject.com/lessons/node-path-javascript-weather-app) | JavaScript | `S07`, `S09`, `S10` | JS, Fetch, `async`/`await`, CSS | Intermediate | Recommended (`S09`) | HTTP requests, JSON parsing, loading/error states, unit switching | `S09` | Use a no-key public weather API (e.g., Open-Meteo), handle offline/404 gracefully, and persist last searched city in `localStorage`. |
| `PRJ-JS-06` | [Project: Testing Practice](https://www.theodinproject.com/lessons/node-path-javascript-testing-practice) | JavaScript | `S11` *(optional Node/Jest)* | JS, Unit Testing | Intermediate | **Required (Core mindset)** | Edge-case thinking, deterministic assertions, test-first habits | `S11` (`BTP-18`) | Port the same test cases to both browser `console.assert` and Node's built-in `node --test` (zero packages). |
| `PRJ-JS-07` | [Project: Recursion](https://www.theodinproject.com/lessons/javascript-recursion) | JavaScript (CS) | `S05`, `E03` | JS | Intermediate | Optional (`E03`) | Base cases, recursive decomposition, call-stack tracing | `E03` | Draw the recursion call tree for a nested BuildLab prerequisite lookup and compare with an iterative loop. |
| `PRJ-JS-08` | [Project: Linked Lists](https://www.theodinproject.com/lessons/javascript-linked-lists) | JavaScript (CS) | `S10`, `E03` | JS | Interm.–Adv. | Optional (`E03`) | Reference pointers, node traversal, mutation invariants | `E03` | Add unit tests covering empty list, single-node removal, and out-of-bounds index handling. |
| `PRJ-JS-09` | [Project: HashMap](https://www.theodinproject.com/lessons/javascript-hashmap) | JavaScript (CS) | `S10`, `E03` | JS | Interm.–Adv. | Optional (`E03`) | Hashing, collisions, resizing, lookup performance intuition | `E03` | Benchmark lookup timing vs. linear array search on 10,000 synthetic lesson IDs. |
| `PRJ-JS-10` | [Project: Binary Search Trees](https://www.theodinproject.com/lessons/javascript-binary-search-trees) | JavaScript (CS) | `E03` | JS | Advanced | Optional (`E03`) | Tree invariants, traversal (BFS/DFS), rebalancing concepts | `E03` | Serialize the tree as JSON and render an ASCII/HTML outline visualization in the browser. |
| `PRJ-JS-11` | [Project: Knights Travails](https://www.theodinproject.com/lessons/javascript-knights-travails) | JavaScript (CS) | `E03` | JS | Advanced | Optional (`E03`) | Graph modeling, Breadth-First Search shortest path | `E03` | Build a minimal CSS Grid chessboard visualizing the shortest computed path step by step. |
| `PRJ-JS-12` | [Project: Battleship](https://www.theodinproject.com/lessons/node-path-javascript-battleship) | JavaScript | `S10`, `S11`, `E02`, `E04` | JS, DOM, Unit Testing | Advanced | Optional (`E02`/`E04`) | Test-driven modular architecture, complex UI state separation | `E02`, `E04` | Add keyboard-accessible grid placement and an accessible `aria-live` turn announcer. |

### 2.4 Advanced / Optional Full-Stack Projects (Non-Mandatory for Browser Core)

| Path / Course | Official Projects (All Require Node.js, Framework, or Server/DB) | BuildLab Track |
| :--- | :--- | :--- |
| **React** (3 projects) | [CV Application](https://www.theodinproject.com/lessons/node-path-react-new-cv-application), [Memory Card](https://www.theodinproject.com/lessons/node-path-react-new-memory-card), [Shopping Cart](https://www.theodinproject.com/lessons/node-path-react-new-shopping-cart) | `E06` — **Advanced / Optional** |
| **Databases** (1 project) | [SQL Zoo](https://www.theodinproject.com/lessons/node-path-databases-sql-zoo) | `E07` — **Advanced / Optional** |
| **NodeJS** (9 projects) | [Basic Informational Site](https://www.theodinproject.com/lessons/nodejs-basic-informational-site), [Mini Message Board](https://www.theodinproject.com/lessons/node-path-nodejs-mini-message-board), [Inventory Application](https://www.theodinproject.com/lessons/node-path-nodejs-inventory-application), [Members Only](https://www.theodinproject.com/lessons/node-path-nodejs-members-only), [File Uploader](https://www.theodinproject.com/lessons/nodejs-file-uploader), [Blog API](https://www.theodinproject.com/lessons/node-path-nodejs-blog-api), [Where's Waldo](https://www.theodinproject.com/lessons/nodejs-where-s-waldo-a-photo-tagging-app), [Messaging App](https://www.theodinproject.com/lessons/nodejs-messaging-app), [Odin-Book](https://www.theodinproject.com/lessons/node-path-nodejs-odin-book) | `E07` — **Advanced / Optional** |
| **Getting Hired** (2 projects) | [Building Your Personal Website](https://www.theodinproject.com/lessons/node-path-getting-hired-building-your-personal-website), [Building Your Resume](https://www.theodinproject.com/lessons/node-path-getting-hired-building-your-resume) | Optional Career Companion |

---

## 3. Complete Official Lesson Catalogue (Core Browser Courses)

### 3.1 Foundations Course (`41` lessons + `5` projects = `46` verified items)

| Section | Type | Official Title | Verified URL | BuildLab Mapping |
| :--- | :--- | :--- | :--- | :--- |
| Introduction | Lesson | How This Course Will Work | [Link](https://www.theodinproject.com/lessons/foundations-how-this-course-will-work) | `S01` (Core) |
| Introduction | Lesson | Introduction to Web Development | [Link](https://www.theodinproject.com/lessons/foundations-introduction-to-web-development) | `S01` (Core) |
| Introduction | Lesson | Motivation and Mindset | [Link](https://www.theodinproject.com/lessons/foundations-motivation-and-mindset) | `S01` (Recommended) |
| Introduction | Lesson | Asking For Help | [Link](https://www.theodinproject.com/lessons/foundations-asking-for-help) | `S01`, `AI-01` (Rec.) |
| Introduction | Lesson | Join the Odin Community | [Link](https://www.theodinproject.com/lessons/foundations-join-the-odin-community) | Optional |
| Prerequisites | Lesson | How Does the Web Work? | [Link](https://www.theodinproject.com/lessons/foundations-how-does-the-web-work) | `S01` (Core) |
| Prerequisites | Lesson | Installations | [Link](https://www.theodinproject.com/lessons/foundations-installations) | `S01` (Optional on macOS) |
| Prerequisites | Lesson | Text Editors | [Link](https://www.theodinproject.com/lessons/foundations-text-editors) | `S01` (Core) |
| Prerequisites | Lesson | Command Line Basics | [Link](https://www.theodinproject.com/lessons/foundations-command-line-basics) | `S01` (Core) |
| Prerequisites | Lesson | Setting up Git | [Link](https://www.theodinproject.com/lessons/foundations-setting-up-git) | `S01` (Core) |
| Git Basics | Lesson | Introduction to Git | [Link](https://www.theodinproject.com/lessons/foundations-introduction-to-git) | `S01`, `S12` (Core) |
| Git Basics | Lesson | Git Basics | [Link](https://www.theodinproject.com/lessons/foundations-git-basics) | `S01`, `S12` (Core) |
| HTML Foundations | Lesson | Introduction to HTML and CSS | [Link](https://www.theodinproject.com/lessons/foundations-introduction-to-html-and-css) | `S02` (Core) |
| HTML Foundations | Lesson | Elements and Tags | [Link](https://www.theodinproject.com/lessons/foundations-elements-and-tags) | `S02` (Core) |
| HTML Foundations | Lesson | HTML Boilerplate | [Link](https://www.theodinproject.com/lessons/foundations-html-boilerplate) | `S02` (Core) |
| HTML Foundations | Lesson | Working with Text | [Link](https://www.theodinproject.com/lessons/foundations-working-with-text) | `S02` (Core) |
| HTML Foundations | Lesson | Lists | [Link](https://www.theodinproject.com/lessons/foundations-lists) | `S02` (Core) |
| HTML Foundations | Lesson | Links and Images | [Link](https://www.theodinproject.com/lessons/foundations-links-and-images) | `S02` (Core) |
| HTML Foundations | Lesson | Commit Messages | [Link](https://www.theodinproject.com/lessons/foundations-commit-messages) | `S01`, `S12` (Core) |
| HTML Foundations | Project | Project: Recipes | [Link](https://www.theodinproject.com/lessons/foundations-recipes) | `S02` (`PRJ-FND-01`) |
| CSS Foundations | Lesson | Intro to CSS | [Link](https://www.theodinproject.com/lessons/foundations-intro-to-css) | `S03` (Core) |
| CSS Foundations | Lesson | The Cascade | [Link](https://www.theodinproject.com/lessons/foundations-the-cascade) | `S03` (Core) |
| CSS Foundations | Lesson | Inspecting HTML and CSS | [Link](https://www.theodinproject.com/lessons/foundations-inspecting-html-and-css) | `S03` (Core) |
| CSS Foundations | Lesson | The Box Model | [Link](https://www.theodinproject.com/lessons/foundations-the-box-model) | `S03` (Core) |
| CSS Foundations | Lesson | Block and Inline | [Link](https://www.theodinproject.com/lessons/foundations-block-and-inline) | `S03` (Core) |
| Flexbox | Lesson | Introduction to Flexbox | [Link](https://www.theodinproject.com/lessons/foundations-introduction-to-flexbox) | `S04` (Core) |
| Flexbox | Lesson | Growing and Shrinking | [Link](https://www.theodinproject.com/lessons/foundations-growing-and-shrinking) | `S04` (Core) |
| Flexbox | Lesson | Axes | [Link](https://www.theodinproject.com/lessons/foundations-axes) | `S04` (Core) |
| Flexbox | Lesson | Alignment | [Link](https://www.theodinproject.com/lessons/foundations-alignment) | `S04` (Core) |
| Flexbox | Project | Project: Landing Page | [Link](https://www.theodinproject.com/lessons/foundations-landing-page) | `S04` (`PRJ-FND-02`) |
| JavaScript Basics | Lesson | Variables and Operators | [Link](https://www.theodinproject.com/lessons/foundations-variables-and-operators) | `S05` (Core) |
| JavaScript Basics | Lesson | Installing Node.js | [Link](https://www.theodinproject.com/lessons/foundations-installing-node-js) | `S05` (Optional; req. in `E02`/`E06`/`E07`) |
| JavaScript Basics | Lesson | Data Types and Conditionals | [Link](https://www.theodinproject.com/lessons/foundations-data-types-and-conditionals) | `S05` (Core) |
| JavaScript Basics | Lesson | JavaScript Developer Tools | [Link](https://www.theodinproject.com/lessons/foundations-javascript-developer-tools) | `S05`, `S11` (Core) |
| JavaScript Basics | Lesson | Function Basics | [Link](https://www.theodinproject.com/lessons/foundations-function-basics) | `S05` (Core) |
| JavaScript Basics | Lesson | Problem Solving | [Link](https://www.theodinproject.com/lessons/foundations-problem-solving) | `S05`, `AI-03` (Core) |
| JavaScript Basics | Lesson | Understanding Errors | [Link](https://www.theodinproject.com/lessons/foundations-understanding-errors) | `S05`, `S11` (Core) |
| JavaScript Basics | Project | Project: Rock Paper Scissors | [Link](https://www.theodinproject.com/lessons/foundations-rock-paper-scissors) | `S05` (`PRJ-FND-03`) |
| JavaScript Basics | Lesson | Clean Code | [Link](https://www.theodinproject.com/lessons/foundations-clean-code) | `S05`, `S10` (Core) |
| JavaScript Basics | Lesson | Loops and Arrays | [Link](https://www.theodinproject.com/lessons/foundations-loops-and-arrays) | `S05` (Core) |
| JavaScript Basics | Lesson | DOM Manipulation and Events | [Link](https://www.theodinproject.com/lessons/foundations-dom-manipulation-and-events) | `S06` (Core) |
| JavaScript Basics | Lesson | Revisiting Rock Paper Scissors | [Link](https://www.theodinproject.com/lessons/foundations-revisiting-rock-paper-scissors) | `S06` (Core) |
| JavaScript Basics | Project | Project: Etch-a-Sketch | [Link](https://www.theodinproject.com/lessons/foundations-etch-a-sketch) | `S06` (`PRJ-FND-04`) |
| JavaScript Basics | Lesson | Object Basics | [Link](https://www.theodinproject.com/lessons/foundations-object-basics) | `S05` (Core) |
| JavaScript Basics | Project | Project: Calculator | [Link](https://www.theodinproject.com/lessons/foundations-calculator) | `S06` (`PRJ-FND-05`) |
| Conclusion | Lesson | Choose Your Path Forward | [Link](https://www.theodinproject.com/lessons/foundations-choose-your-path-forward) | Transition (`S07` / `E01`) |

### 3.2 Intermediate HTML and CSS (`20` lessons + `2` projects = `22` verified items)

| Section | Type | Official Title | Verified URL | BuildLab Mapping |
| :--- | :--- | :--- | :--- | :--- |
| Intermediate HTML Concepts | Lesson | Introduction | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-introduction) | `E01` (Optional) |
| Intermediate HTML Concepts | Lesson | SVG | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-svg) | `E01` (Recommended) |
| Intermediate HTML Concepts | Lesson | Tables | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-tables) | `E01` (Optional) |
| Intermediate CSS Concepts | Lesson | Default Styles | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-default-styles) | `S03` (Light scan) |
| Intermediate CSS Concepts | Lesson | CSS Units | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-css-units) | `S03` (Core) |
| Intermediate CSS Concepts | Lesson | More Text Styles | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-more-text-styles) | `E01` (Optional) |
| Intermediate CSS Concepts | Lesson | More CSS Properties | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-more-css-properties) | `E01` (Optional) |
| Intermediate CSS Concepts | Lesson | Advanced Selectors | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-advanced-selectors) | `E01` (Recommended) |
| Intermediate CSS Concepts | Lesson | Positioning | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-positioning) | `S04` (Core) |
| Intermediate CSS Concepts | Lesson | CSS Functions | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-css-functions) | `E01` (Rec.; `clamp()` in `S04`) |
| Intermediate CSS Concepts | Lesson | Custom Properties | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-custom-properties) | `S03` (Core) |
| Intermediate CSS Concepts | Lesson | Browser Compatibility | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-browser-compatibility) | `E01` (Optional) |
| Intermediate CSS Concepts | Lesson | Frameworks and Preprocessors | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-frameworks-and-preprocessors) | `E01` (Awareness only) |
| Forms | Lesson | Form Basics | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-form-basics) | `S07` (Core) |
| Forms | Lesson | Form Validation | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-form-validation) | `S07` (Core) |
| Forms | Project | Project: Sign-up Form | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-sign-up-form) | `S07` (`PRJ-IHC-01`) |
| Grid | Lesson | Introduction to Grid | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-introduction-to-grid) | `S04` (Core) |
| Grid | Lesson | Creating a Grid | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-creating-a-grid) | `S04` (Core) |
| Grid | Lesson | Positioning Grid Elements | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-positioning-grid-elements) | `E01` (Recommended) |
| Grid | Lesson | Advanced Grid Properties | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-advanced-grid-properties) | `E01` (Recommended) |
| Grid | Lesson | Using Flexbox and Grid | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-using-flexbox-and-grid) | `S04` (Core) |
| Grid | Project | Project: Admin Dashboard | [Link](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-admin-dashboard) | `S04`, `E01` (`PRJ-IHC-02`) |

### 3.3 Full Stack JavaScript Course (`29` lessons + `12` projects = `41` verified items)

| Section | Type | Official Title | Verified URL | BuildLab Mapping |
| :--- | :--- | :--- | :--- | :--- |
| Introduction | Lesson | How This Course Will Work | [Link](https://www.theodinproject.com/lessons/node-path-javascript-how-this-course-will-work) | `S10` (Optional overview) |
| Organizing Your JS Code | Lesson | Organizing Code with Objects | [Link](https://www.theodinproject.com/lessons/node-path-javascript-organizing-code-with-objects) | `S10` (Core) |
| Organizing Your JS Code | Lesson | Object Constructors | [Link](https://www.theodinproject.com/lessons/node-path-javascript-object-constructors) | `E02` (Optional) |
| Organizing Your JS Code | Project | Project: Library | [Link](https://www.theodinproject.com/lessons/node-path-javascript-library) | `S08`, `S10` (`PRJ-JS-01`) |
| Organizing Your JS Code | Lesson | Factory Functions and the Module Pattern | [Link](https://www.theodinproject.com/lessons/node-path-javascript-factory-functions-and-the-module-pattern) | `S10` (Core) |
| Organizing Your JS Code | Project | Project: Tic Tac Toe | [Link](https://www.theodinproject.com/lessons/node-path-javascript-tic-tac-toe) | `S10` (`PRJ-JS-02`) |
| Organizing Your JS Code | Lesson | Classes | [Link](https://www.theodinproject.com/lessons/node-path-javascript-classes) | `E02` (Optional) |
| Organizing Your JS Code | Lesson | ES6 Modules | [Link](https://www.theodinproject.com/lessons/javascript-es6-modules) | `S10` (Core) |
| Organizing Your JS Code | Lesson | npm | [Link](https://www.theodinproject.com/lessons/node-path-javascript-npm) | `E02` (Node/Tooling opt.) |
| Organizing Your JS Code | Lesson | Webpack | [Link](https://www.theodinproject.com/lessons/javascript-webpack) | `E02` (Node/Tooling opt.) |
| Organizing Your JS Code | Project | Project: Restaurant Page | [Link](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page) | `E02` (`PRJ-JS-03`) |
| Organizing Your JS Code | Lesson | Revisiting Webpack | [Link](https://www.theodinproject.com/lessons/node-path-javascript-revisiting-webpack) | `E02` (Optional) |
| Organizing Your JS Code | Lesson | JSON | [Link](https://www.theodinproject.com/lessons/node-path-javascript-json) | `S08` (Core) |
| Organizing Your JS Code | Lesson | OOP Principles | [Link](https://www.theodinproject.com/lessons/node-path-javascript-oop-principles) | `E02` (Recommended) |
| Organizing Your JS Code | Project | Project: Todo List | [Link](https://www.theodinproject.com/lessons/node-path-javascript-todo-list) | `S08`, `S10` (`PRJ-JS-04`) |
| JS in the Real World | Lesson | Linting | [Link](https://www.theodinproject.com/lessons/node-path-javascript-linting) | `E02` (Tooling opt.) |
| JS in the Real World | Lesson | Form Validation with JavaScript | [Link](https://www.theodinproject.com/lessons/node-path-javascript-form-validation-with-javascript) | `S07` (Core) |
| JS in the Real World | Lesson | ECMAScript | [Link](https://www.theodinproject.com/lessons/node-path-javascript-ecmascript) | `E02` (Optional) |
| Async JS and APIs | Lesson | Asynchronous Code | [Link](https://www.theodinproject.com/lessons/node-path-javascript-asynchronous-code) | `S09` (Core) |
| Async JS and APIs | Lesson | Working with APIs | [Link](https://www.theodinproject.com/lessons/node-path-javascript-working-with-apis) | `S09` (Core) |
| Async JS and APIs | Lesson | Async and Await | [Link](https://www.theodinproject.com/lessons/node-path-javascript-async-and-await) | `S09` (Core) |
| Async JS and APIs | Project | Project: Weather App | [Link](https://www.theodinproject.com/lessons/node-path-javascript-weather-app) | `S09` (`PRJ-JS-05`) |
| Testing JavaScript | Lesson | Testing Basics | [Link](https://www.theodinproject.com/lessons/node-path-javascript-testing-basics) | `S11` (Core) |
| Testing JavaScript | Project | Project: Testing Practice | [Link](https://www.theodinproject.com/lessons/node-path-javascript-testing-practice) | `S11` (`PRJ-JS-06`) |
| Testing JavaScript | Lesson | More Testing | [Link](https://www.theodinproject.com/lessons/node-path-javascript-more-testing) | `E04` (Optional) |
| A Bit of Computer Science | Lesson | A Very Brief Intro to CS | [Link](https://www.theodinproject.com/lessons/javascript-a-very-brief-intro-to-cs) | `E03` (Optional) |
| A Bit of Computer Science | Lesson | Recursive Methods | [Link](https://www.theodinproject.com/lessons/javascript-recursive-methods) | `E03` (Optional) |
| A Bit of Computer Science | Project | Project: Recursion | [Link](https://www.theodinproject.com/lessons/javascript-recursion) | `E03` (`PRJ-JS-07`) |
| A Bit of Computer Science | Lesson | Time Complexity | [Link](https://www.theodinproject.com/lessons/javascript-time-complexity) | `E03` (Optional) |
| A Bit of Computer Science | Lesson | Space Complexity | [Link](https://www.theodinproject.com/lessons/javascript-space-complexity) | `E03` (Optional) |
| A Bit of Computer Science | Lesson | Common Data Structures and Algorithms | [Link](https://www.theodinproject.com/lessons/javascript-common-data-structures-and-algorithms) | `E03` (Optional) |
| A Bit of Computer Science | Project | Project: Linked Lists | [Link](https://www.theodinproject.com/lessons/javascript-linked-lists) | `E03` (`PRJ-JS-08`) |
| A Bit of Computer Science | Lesson | HashMap Data Structure | [Link](https://www.theodinproject.com/lessons/javascript-hashmap-data-structure) | `E03` (Optional) |
| A Bit of Computer Science | Project | Project: HashMap | [Link](https://www.theodinproject.com/lessons/javascript-hashmap) | `E03` (`PRJ-JS-09`) |
| A Bit of Computer Science | Project | Project: Binary Search Trees | [Link](https://www.theodinproject.com/lessons/javascript-binary-search-trees) | `E03` (`PRJ-JS-10`) |
| A Bit of Computer Science | Project | Project: Knights Travails | [Link](https://www.theodinproject.com/lessons/javascript-knights-travails) | `E03` (`PRJ-JS-11`) |
| Intermediate Git | Lesson | A Deeper Look at Git | [Link](https://www.theodinproject.com/lessons/javascript-a-deeper-look-at-git) | `S12`, `E05` (Core/Rec.) |
| Intermediate Git | Lesson | Working with Remotes | [Link](https://www.theodinproject.com/lessons/javascript-working-with-remotes) | `S12`, `S14` (Core) |
| Intermediate Git | Lesson | Using Git in the Real World | [Link](https://www.theodinproject.com/lessons/javascript-using-git-in-the-real-world) | `S12`, `E05` (Rec.) |
| Finishing Up with JS | Project | Project: Battleship | [Link](https://www.theodinproject.com/lessons/node-path-javascript-battleship) | `E02`, `E04` (`PRJ-JS-12`) |
| Finishing Up with JS | Lesson | Conclusion | [Link](https://www.theodinproject.com/lessons/node-path-javascript-conclusion) | Transition (`E06`/`E07`) |

### 3.4 Advanced HTML and CSS (`15` lessons + `1` project = `16` verified items)

| Section | Type | Official Title | Verified URL | BuildLab Mapping |
| :--- | :--- | :--- | :--- | :--- |
| Animation | Lesson | Transforms | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-transforms) | `E01` (Optional) |
| Animation | Lesson | Transitions | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-transitions) | `E01` (Optional) |
| Animation | Lesson | Keyframes | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-keyframes) | `E01` (Optional) |
| Accessibility | Lesson | Introduction to Web Accessibility | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-introduction-to-web-accessibility) | `S13` (Core) |
| Accessibility | Lesson | The Web Content Accessibility Guidelines (WCAG) | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-the-web-content-accessibility-guidelines-wcag) | `S13` (Core) |
| Accessibility | Lesson | Semantic HTML | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-semantic-html) | `S13` (Core) |
| Accessibility | Lesson | Accessible Colors | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-accessible-colors) | `S13` (Core) |
| Accessibility | Lesson | Keyboard Navigation | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-keyboard-navigation) | `S13` (Core) |
| Accessibility | Lesson | Meaningful Text | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-meaningful-text) | `S13` (Core) |
| Accessibility | Lesson | WAI-ARIA | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-wai-aria) | `S13` (Core) |
| Accessibility | Lesson | Accessibility Auditing | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-accessibility-auditing) | `S13` (Core) |
| Responsive Design | Lesson | Introduction to Responsive Design | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-introduction-to-responsive-design) | `S04`, `E01` (Rec.) |
| Responsive Design | Lesson | Natural Responsiveness | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-natural-responsiveness) | `S04` (Core) |
| Responsive Design | Lesson | Responsive Images | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-responsive-images) | `E01` (Optional) |
| Responsive Design | Lesson | Media Queries | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-media-queries) | `S04` (Core) |
| Responsive Design | Project | Project: Homepage | [Link](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-homepage) | `S13`, `E01` (`PRJ-AHC-01`) |
