# BuildLab — Curriculum Design (`v0.1`)

> **Two Modes:** **Mode A — Fast Track (`S01`–`S14`)** is the primary project-oriented path for building real browser applications. **Mode B — Extended Learning (`E01`–`E07`)** provides deeper engineering, CS, tooling, framework, and optional backend study.
> **Core Rule:** Do not memorize every HTML tag or CSS property before building. Learn what you need, practice it, build real software, understand how it works, and learn to use AI intelligently.
> **External Links:** All The Odin Project URLs verified `2026-12-19`. See [ODIN-PROJECT-MAPPING.md](ODIN-PROJECT-MAPPING.md) and [CONTENT-LICENSING.md](CONTENT-LICENSING.md).

---

## Quick Sequence Overview

| Stage | Title | Required Prereqs | Primary Odin Project Companion | Core BuildLab BTP Tie-In |
| :--- | :--- | :--- | :--- | :--- |
| `S01` | Getting Started with Web Development | None | Web basics, CLI, Git setup | `BTP-01`, `BTP-02`, `BTP-03` |
| `S02` | HTML Fundamentals and Semantics | `S01` | *Recipes* | `BTP-04` |
| `S03` | CSS Fundamentals | `S02` | CSS Foundations lessons | `BTP-05` |
| `S04` | Layout and Responsive Design | `S03` | *Landing Page*, *Admin Dashboard* | `BTP-06` |
| `S05` | JavaScript Fundamentals | `S01` | *Rock Paper Scissors* (console) | `BTP-07` |
| `S06` | DOM Manipulation and Events | `S02`, `S05` | *Etch-a-Sketch*, *Calculator* | `BTP-08`, `BTP-09` |
| `S07` | Forms and Browser APIs | `S02`, `S04`, `S06` | *Sign-up Form* + JS validation | `BTP-10`, `BTP-11`, `BTP-12` |
| `S08` | Local Storage and JSON | `S05`, `S06` | *Library*, *Todo List* (localStorage ext.) | `BTP-14`, `BTP-16` |
| `S09` | Asynchronous JavaScript and Fetch API | `S05`, `S06`, `S08` | *Weather App* | `BTP-08` (async data loading) |
| `S10` | Modular Code and Application Organization | `S06`, `S08` | *Tic Tac Toe*, *Library*, *Todo List* | `BTP-07`, `BTP-08`, `BTP-09` |
| `S11` | Debugging and Testing | `S05`, `S06` | *Testing Practice* (unit mindset) | `BTP-18` |
| `S12` | Git and GitHub Workflow *(consolidated)* | `S01` (used early) | Intermediate Git lessons | `BTP-20` (repo hygiene) |
| `S13` | Accessibility and Security Fundamentals | `S02`, `S04`, `S06`, `S07` | Accessibility lessons, *Homepage* (opt.) | `BTP-13`, `BTP-17`, `BTP-19` |
| `S14` | Deployment of Browser Applications | `S04`, `S06`, `S12`, `S13` | Live portfolio/project publishing | `BTP-20` |

> **Node.js Clarification:** Stages `S01`–`S10` and `S12`–`S14` run **100% in the browser** without requiring Node.js. A lightweight local static server (`python3 -m http.server 8000` or VS Code Live Server) is used when loading ES modules locally. Node.js is introduced as **optional** for local test runners in `S11` and Extended Learning (`E02`, `E04`, `E06`, `E07`).

---

# MODE A: FAST TRACK (`S01`–`S14`)

Each stage below defines: Prerequisites, Learning Objectives, Essential Concepts, What Can Be Postponed, Practical Examples, Independent Exercises, Relevant Odin Lessons, Relevant Odin Projects, BuildLab-Specific Exercises, Completion Criteria, and Common Mistakes.

---

## `S01` — Getting Started with Web Development

- **Prerequisites:** None (starting point). Basic computer file management assumed.
- **Learning Objectives:** Explain how browser, HTTP, HTML, CSS, and JS cooperate; navigate folders in the terminal; configure an editor and Git; initialize a local project repository and push a first commit (or test online first).
- **Essential Concepts:** Client-server request/response mental model; files, paths, and relative folders; code editor basics; 5 essential terminal commands (`pwd`, `ls`, `cd`, `mkdir`, `code`/editor launch); Git basics (`init`, `status`, `add`, `commit`).
- **What Can Be Postponed:** DNS internals, TLS handshakes, shell scripting, dotfiles/aliases, installing Node.js/npm/databases, Vim keybindings, Git rebasing.
- **Practical Examples:** Drawing a 1-page request/response flow for loading `index.html`; inspecting a live page URL parts (protocol, host, path, hash).
- **Independent Exercises:** Create a clean project folder tree from terminal; write a 5-line plain-text `README.md`; make 2 meaningful Git commits; write a 1-paragraph answer to "What happens between pressing Enter on a URL and seeing a webpage?"
- **Relevant Odin Lessons:**
  - [How This Course Will Work](https://www.theodinproject.com/lessons/foundations-how-this-course-will-work)
  - [Introduction to Web Development](https://www.theodinproject.com/lessons/foundations-introduction-to-web-development)
  - [How Does the Web Work?](https://www.theodinproject.com/lessons/foundations-how-does-the-web-work)
  - [Text Editors](https://www.theodinproject.com/lessons/foundations-text-editors)
  - [Command Line Basics](https://www.theodinproject.com/lessons/foundations-command-line-basics)
  - [Setting up Git](https://www.theodinproject.com/lessons/foundations-setting-up-git)
  - [Introduction to Git](https://www.theodinproject.com/lessons/foundations-introduction-to-git)
  - [Git Basics](https://www.theodinproject.com/lessons/foundations-git-basics)
  - [Commit Messages](https://www.theodinproject.com/lessons/foundations-commit-messages)
  *(Note: [Installations](https://www.theodinproject.com/lessons/foundations-installations) is optional if using macOS native terminal + VS Code; skip VM setup on macOS.)*
- **Relevant Odin Projects:** None yet (preparation stage).
- **BuildLab-Specific Exercises:**
  - Sketch BuildLab's top-level folders (`docs/`, `css/`, `js/`, `data/`) on paper (`BTP-01`–`BTP-03`).
  - Run a local static server command once and confirm a placeholder HTML file loads over `http://localhost:8000/`.
- **Completion Criteria:**
  - Can navigate project folders and inspect Git status without guessing commands.
  - Has a working editor, browser DevTools open shortcut, and initialized local repo with at least 2 clear commits.
  - Can describe the roles of HTML (structure), CSS (presentation), and JS (behavior).
- **Common Mistakes:** Spending days tweaking editor themes/extensions; confusing `git init` with `git clone`; forgetting to save a file before refreshing; nesting a Git repo inside another Git repo.

---

## `S02` — HTML Fundamentals and Semantics

- **Prerequisites:** `S01` (or jump straight into MDN Playground/CodePen if postponing local setup briefly).
- **Learning Objectives:** Author valid, accessible HTML documents; choose semantic elements over generic `<div>` soup; link pages and media reliably using relative paths; build clean lists, headings, and basic landmarks.
- **Essential Concepts:** Doctype & boilerplate (`lang`, `charset`, `viewport`); heading hierarchy (`h1`–`h6`); paragraphs, emphasis (`strong`/`em`), lists (`ul`/`ol`/`li`); links (`a` with `href`), images (`img` with `src` & `alt`), relative vs. absolute paths; semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`); `button` vs. `a`.
- **What Can Be Postponed:** Rare legacy tags (`<marquee>`, `<center>`), complex `<canvas>`/`<video>` encoding, full ARIA authoring specs (covered in `S13`), exhaustive tag memorization.
- **Practical Examples:** Minimal semantic article page; 2-page relative link navigation; accessible image figure with caption.
- **Independent Exercises:** Build a 3-page static "Personal Learning Notes" site using zero CSS; validate it using W3C Markup Validator or DevTools Elements inspection; replace every unnecessary `<div>` with a semantic tag.
- **Relevant Odin Lessons:**
  - [Introduction to HTML and CSS](https://www.theodinproject.com/lessons/foundations-introduction-to-html-and-css)
  - [Elements and Tags](https://www.theodinproject.com/lessons/foundations-elements-and-tags)
  - [HTML Boilerplate](https://www.theodinproject.com/lessons/foundations-html-boilerplate)
  - [Working with Text](https://www.theodinproject.com/lessons/foundations-working-with-text)
  - [Lists](https://www.theodinproject.com/lessons/foundations-lists)
  - [Links and Images](https://www.theodinproject.com/lessons/foundations-links-and-images)
- **Relevant Odin Projects:**
  - [Project: Recipes](https://www.theodinproject.com/lessons/foundations-recipes) *(Core)*
- **BuildLab-Specific Exercises:**
  - Author a semantic single-page skeleton for one BuildLab lesson view (header, sidebar nav, `main` with 5 `<section>` blocks for Understand/Experiment/Build/Verify/Reflect, footer) — links to `BTP-04`.
  - **Odin Recipes Extension:** Add semantic `<figure>`/`<figcaption>`, an internal jump-link table of contents, and a prep-time definition list (`<dl>`).
- **Completion Criteria:**
  - Valid boilerplate with proper `<title>`, `lang`, and `viewport`.
  - Logical single `<h1>` and non-skipping heading outline.
  - All internal links work via relative paths; every meaningful image has descriptive `alt` text.
  - Committed cleanly in Git.
- **Common Mistakes:** Using headings for visual size instead of structure; skipping `<alt>` or writing `"image of..."`; breaking relative paths with leading `/` when testing locally; using `<div onclick>` instead of `<button>`.

---

## `S03` — CSS Fundamentals

- **Prerequisites:** `S02`.
- **Learning Objectives:** Connect stylesheets cleanly; predict which CSS rule wins using cascade/specificity; size and space elements predictably using the box model; style typography, color, and reusable design tokens with CSS custom properties.
- **Essential Concepts:** Linking external CSS; selectors (element, class, ID, descendant, pseudo-class `:hover`/`:focus-visible`); cascade, inheritance, and specificity; the box model (`content`, `padding`, `border`, `margin`) and `box-sizing: border-box`; `display: block`, `inline`, `inline-block`; units (`px`, `rem`, `%`, `ch`); color contrast basics; CSS custom properties (`:root` variables); DevTools Styles & Box Model inspector.
- **What Can Be Postponed:** Preprocessors (Sass), utility frameworks (Tailwind), complex CSS keyframe animations, obscure pseudo-elements, CSS Houdini.
- **Practical Examples:** Typographic reading card with `rem` spacing and `max-width: 65ch`; box-sizing comparison demo (`content-box` vs. `border-box`); theme token toggle using CSS variables.
- **Independent Exercises:** Restyle the `S02` Personal Learning Notes site using only custom properties in `:root` for colors and spacing; intentionally create a specificity conflict and resolve it in DevTools; build a readable callout component suite (Note, Warning, Tip).
- **Relevant Odin Lessons:**
  - [Intro to CSS](https://www.theodinproject.com/lessons/foundations-intro-to-css)
  - [The Cascade](https://www.theodinproject.com/lessons/foundations-the-cascade)
  - [Inspecting HTML and CSS](https://www.theodinproject.com/lessons/foundations-inspecting-html-and-css)
  - [The Box Model](https://www.theodinproject.com/lessons/foundations-the-box-model)
  - [Block and Inline](https://www.theodinproject.com/lessons/foundations-block-and-inline)
  - [Default Styles](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-default-styles) *(light scan)*
  - [CSS Units](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-css-units)
  - [Custom Properties](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-custom-properties)
- **Relevant Odin Projects:** Restyling *Recipes* with CSS (recommended practice step).
- **BuildLab-Specific Exercises:**
  - Create a mini `tokens.css` defining 6 colors, 5 spacing steps, 2 font stacks, and focus ring styling (`BTP-05`).
- **Completion Criteria:**
  - External stylesheet linked properly; `box-sizing: border-box` reset understood and applied.
  - Can explain why a rule is overridden in DevTools without blindly using `!important`.
  - Uses CSS custom properties for repeated palette/spacing values.
- **Common Mistakes:** Reaching for `!important` instead of understanding specificity; forgetting `margin` collapse; setting fixed `height` on text containers causing overflow; using `px` everywhere instead of `rem`/`ch`.

---

## `S04` — Layout and Responsive Design

- **Prerequisites:** `S03`.
- **Learning Objectives:** Build 1D layouts with Flexbox and 2D layouts with CSS Grid; choose between Flexbox and Grid purposefully; design mobile-first layouts that adapt cleanly across `360px` to `1440px` without horizontal scrolling.
- **Essential Concepts:** Flexbox (main vs. cross axis, `justify-content`, `align-items`, `gap`, `flex-wrap`, `flex: 1`); CSS Grid (`grid-template-columns`, `fr`, `repeat()`, `minmax()`, `auto-fit`/`auto-fill`, `grid-area` basics); `position: relative | absolute | sticky | fixed` (high level); fluid sizing (`min()`, `max()`, `clamp()`, `max-width: 100%` on images); mobile-first `@media (min-width: ...)`.
- **What Can Be Postponed:** Subgrid edge cases, container queries, complex parallax, art-directed `<picture>` breakpoints (`E01`).
- **Practical Examples:** Holy-grail app shell (header + sidebar + main); auto-wrapping responsive card grid with zero media queries; sticky reading header.
- **Independent Exercises:** Build a responsive 3-band curriculum page tested at `360px`, `768px`, and `1280px` in DevTools Device Toolbar; rebuild one navbar purely with Flexbox (no floats, no negative margins).
- **Relevant Odin Lessons:**
  - [Introduction to Flexbox](https://www.theodinproject.com/lessons/foundations-introduction-to-flexbox)
  - [Growing and Shrinking](https://www.theodinproject.com/lessons/foundations-growing-and-shrinking)
  - [Axes](https://www.theodinproject.com/lessons/foundations-axes)
  - [Alignment](https://www.theodinproject.com/lessons/foundations-alignment)
  - [Introduction to Grid](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-introduction-to-grid)
  - [Creating a Grid](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-creating-a-grid)
  - [Using Flexbox and Grid](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-using-flexbox-and-grid)
  - [Positioning](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-positioning)
  - [Natural Responsiveness](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-natural-responsiveness)
  - [Media Queries](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-media-queries)
- **Relevant Odin Projects:**
  - [Project: Landing Page](https://www.theodinproject.com/lessons/foundations-landing-page) *(Core)*
  - [Project: Admin Dashboard](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-admin-dashboard) *(Recommended after Grid)*
- **BuildLab-Specific Exercises:**
  - Implement BuildLab's two-column workspace shell (sidebar + reading column) that collapses cleanly to single column on narrow viewports (`BTP-06`).
  - **Odin Landing Page Extension:** Make it fluid down to `360px` with zero horizontal scrollbar and keyboard-visible nav links.
- **Completion Criteria:**
  - Can justify when to pick Flexbox (1D row/column alignment) vs. Grid (2D layout).
  - Zero horizontal overflow at `360px`, `768px`, `1280px`, and `1440px`.
  - Clean visual hierarchy verified with DevTools Flex/Grid overlays.
- **Common Mistakes:** Fixed pixel widths on main containers; forgetting `min-width: 0` on Grid/Flex children with long code blocks; nesting Flex inside Flex unnecessarily when Grid fits; ignoring mobile until the very end.

---

## `S05` — JavaScript Fundamentals

- **Prerequisites:** `S01` *(can run in parallel with `S03`–`S04` if learner wants early logic variety)*.
- **Learning Objectives:** Write readable JS logic using variables, expressions, conditionals, functions, arrays, loops, and objects; decompose small problems into steps before coding; read and diagnose basic runtime error messages in DevTools Console.
- **Essential Concepts:** `const` vs. `let` (avoid `var`); primitive types (`string`, `number`, `boolean`, `null`, `undefined`); strict equality (`===`), truthy/falsy, `if`/`else`, logical operators; functions (declarations, arrow functions, parameters, `return` vs. `console.log`); arrays (`push`, `map`, `filter`, `find`, `includes`) and loops (`for...of`); plain objects (key-value lookup, destructuring basics); template literals; problem decomposition (pseudocode); reading stack traces (`ReferenceError`, `TypeError`, `SyntaxError`).
- **What Can Be Postponed:** Prototypal inheritance chains, `this` binding subtleties, closures beyond intuition, generators/proxies, bitwise ops, BigInt, installing Node.js (optional here — browser Console / Playcode work immediately).
- **Practical Examples:** Temperature converter; filtering an array of lesson objects by difficulty; reading and fixing 3 intentionally broken snippets in Console.
- **Independent Exercises:** Build a plain-JS curriculum filter utility (array of 8 mock lessons -> return matching stage/search/incomplete count); trace a loop by hand on paper before running it.
- **Relevant Odin Lessons:**
  - [Variables and Operators](https://www.theodinproject.com/lessons/foundations-variables-and-operators)
  - [Data Types and Conditionals](https://www.theodinproject.com/lessons/foundations-data-types-and-conditionals)
  - [JavaScript Developer Tools](https://www.theodinproject.com/lessons/foundations-javascript-developer-tools)
  - [Function Basics](https://www.theodinproject.com/lessons/foundations-function-basics)
  - [Problem Solving](https://www.theodinproject.com/lessons/foundations-problem-solving)
  - [Understanding Errors](https://www.theodinproject.com/lessons/foundations-understanding-errors)
  - [Clean Code](https://www.theodinproject.com/lessons/foundations-clean-code)
  - [Loops and Arrays](https://www.theodinproject.com/lessons/foundations-loops-and-arrays)
  - [Object Basics](https://www.theodinproject.com/lessons/foundations-object-basics)
  - [Installing Node.js](https://www.theodinproject.com/lessons/foundations-installing-node-js) *(Optional for browser core; useful later in `S11`/`E02`)*
- **Relevant Odin Projects:**
  - [Project: Rock Paper Scissors](https://www.theodinproject.com/lessons/foundations-rock-paper-scissors) *(Core — console version first)*
- **BuildLab-Specific Exercises:**
  - Design a clean JS array/object representation of 3 BuildLab stages and write helper functions (`getStageById`, `getPendingLessons`) — links to `BTP-07`.
  - **RPS Extension:** Track round-by-round history objects and compute win/loss/tie summary without mutating prior records.
- **Completion Criteria:**
  - Uses `const` by default and `===` consistently.
  - Writes small single-purpose functions that return values instead of relying only on global variables.
  - Can read a `TypeError` line number, inspect the variable in Console, and explain the cause.
- **Common Mistakes:** Confusing `return` with `console.log()`; using `=` instead of `===`; mutating arrays unexpectedly during iteration; jumping into code before writing plain-English steps; using AI to generate logic before attempting decomposition.

---

## `S06` — DOM Manipulation and Events

- **Prerequisites:** `S02`, `S05` *(recommended: `S03`)*.
- **Learning Objectives:** Query and create DOM nodes dynamically from JS data; attach event listeners safely; use event delegation for dynamic lists; keep application state in JS objects rather than scraping state back out of HTML.
- **Essential Concepts:** DOM tree mental model; `querySelector` / `querySelectorAll`; `createElement`, `append`, `classList`, `dataset`, `textContent` (vs. `innerHTML` risk); `addEventListener`, event object (`event.target`, `closest()`, `preventDefault()`); event bubbling and delegation; single source of truth (`state -> render()`).
- **What Can Be Postponed:** Virtual DOM internals, Shadow DOM, Web Components, low-level pointer/touch physics, `MutationObserver`.
- **Practical Examples:** Live counter app separating state from DOM; dynamic bookmark list rendered from an array using `textContent`; delegated tab switcher.
- **Independent Exercises:** Build a tiny flashcard/checklist widget where clicking toggles completion, updates a live count, and supports keyboard (`Enter`/`Space` via native `<button>`).
- **Relevant Odin Lessons:**
  - [DOM Manipulation and Events](https://www.theodinproject.com/lessons/foundations-dom-manipulation-and-events)
  - [Revisiting Rock Paper Scissors](https://www.theodinproject.com/lessons/foundations-revisiting-rock-paper-scissors)
- **Relevant Odin Projects:**
  - [Project: Etch-a-Sketch](https://www.theodinproject.com/lessons/foundations-etch-a-sketch) *(Core)*
  - [Project: Calculator](https://www.theodinproject.com/lessons/foundations-calculator) *(Core)*
- **BuildLab-Specific Exercises:**
  - Render a BuildLab stage sidebar and lesson view dynamically from a JS data array, with active-state highlighting (`BTP-08`, `BTP-09`).
  - **Calculator Extension:** Add full keyboard input (`0-9`, operators, `Enter`, `Backspace`, `Escape`) and safe handling of division by zero.
- **Completion Criteria:**
  - Never uses `innerHTML` with user-supplied strings.
  - Dynamic lists use event delegation cleanly rather than leaking duplicate listeners on re-render.
  - App state lives in JS memory and drives UI re-rendering cleanly.
- **Common Mistakes:** Running `<script>` before DOM exists (missing `defer` or `type="module"`); calling `handler()` immediately inside `addEventListener('click', handler())`; forgetting `NodeList` is not an array (no `.map`); mixing UI updates and calculation logic inside giant click handlers.

---

## `S07` — Forms and Browser APIs

- **Prerequisites:** `S02`, `S04`, `S06`.
- **Learning Objectives:** Build accessible HTML forms with native and JS validation; read form inputs cleanly; use essential built-in Browser APIs (Clipboard, URL/Hash, FileReader/Blob download, `<dialog>`/`<details>`) to build rich client-side tools.
- **Essential Concepts:** `<form>`, `<label for>`, `<input>` types, `<select>`, `<textarea>`, `required`/pattern/length constraints, Constraint Validation API (`validity`, `setCustomValidity`), `FormData`; `window.location.hash` & `hashchange`; `navigator.clipboard.writeText()`; `Blob` & `URL.createObjectURL()`; reading user-selected files with `file.text()`; native `<details>`/`<summary>` and `<dialog>`.
- **What Can Be Postponed:** Custom WebGL/Canvas APIs, WebRTC, Service Workers, Push Notifications, IndexedDB, Payment Request API.
- **Practical Examples:** Live search input filtering a list (`input` event); validated note/resource submission form with inline `aria-live` error messages; one-click Copy Code button.
- **Independent Exercises:** Build a tiny "Bookmark Adder" form validating `https://` URLs with clear inline errors and a Copy-as-Markdown button.
- **Relevant Odin Lessons:**
  - [Form Basics](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-form-basics)
  - [Form Validation](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-form-validation)
  - [Form Validation with JavaScript](https://www.theodinproject.com/lessons/node-path-javascript-form-validation-with-javascript)
- **Relevant Odin Projects:**
  - [Project: Sign-up Form](https://www.theodinproject.com/lessons/node-path-intermediate-html-and-css-sign-up-form) *(Recommended)*
- **BuildLab-Specific Exercises:**
  - Wire live curriculum search + multi-facet filtering (`BTP-10`, `BTP-11`) and the Copy Example / Download Starter File controls (`BTP-12`).
  - **Sign-up Form Extension:** Add accessible live validation feedback (`aria-describedby` + `aria-live="polite"`) and password confirmation mismatch handling with JS.
- **Completion Criteria:**
  - Every form control has an explicit associated `<label>`.
  - Form submission handles `preventDefault()` and displays clear validation feedback without relying on `alert()`.
  - Uses at least 2 Browser APIs (e.g., Clipboard + URL hash/Blob) with graceful error handling.
- **Common Mistakes:** Placeholder text used instead of `<label>`; forgetting `name` attributes when using `FormData`; trusting client-side validation as security (always document that server-side validation is required when backends exist); unhandled Clipboard API rejections on insecure origins.

---

## `S08` — Local Storage and JSON

- **Prerequisites:** `S05`, `S06`.
- **Learning Objectives:** Serialize and parse structured JS state with JSON; persist learner data locally in `localStorage` safely; design versioned schemas and handle corrupted/unavailable storage gracefully; build JSON backup export/import flows.
- **Essential Concepts:** JSON syntax rules (double quotes, no trailing commas, no functions/undefined); `JSON.stringify()` and `JSON.parse()`; `localStorage` (`getItem`, `setItem`, `removeItem`, 5 MB-ish origin limit, strings only); `try/catch` around storage & parsing; schema versioning (`schemaVersion`); data validation before trusting imported JSON.
- **What Can Be Postponed:** Cookies/SameSite deep dives, IndexedDB, CRDTs/offline sync engines, cloud databases (`E07`).
- **Practical Examples:** Saving theme preference + notes in `localStorage`; safe `loadProgress()` wrapper returning defaults on corrupt JSON; exporting & re-importing a JSON backup file.
- **Independent Exercises:** Build a minimal client-side study checklist persisting across hard refreshes; deliberately corrupt its `localStorage` value in DevTools Application tab and verify the app recovers cleanly.
- **Relevant Odin Lessons:**
  - [JSON](https://www.theodinproject.com/lessons/node-path-javascript-json)
- **Relevant Odin Projects:**
  - [Project: Library](https://www.theodinproject.com/lessons/node-path-javascript-library) *(Core — add `localStorage` persistence)*
  - [Project: Todo List](https://www.theodinproject.com/lessons/node-path-javascript-todo-list) *(Core — browser edition using ES modules + `localStorage`, no Webpack required)*
- **BuildLab-Specific Exercises:**
  - Implement `js/store.js` with `buildlab.progress.v1`, safe `try/catch` wrappers, export snapshot, and validated Merge/Replace import (`BTP-14`, `BTP-16`).
- **Completion Criteria:**
  - State survives page reloads and browser restarts.
  - Corrupt JSON or missing keys do not crash the UI.
  - Exported JSON imports back accurately with duplicate protection and rejects malformed files.
- **Common Mistakes:** Storing objects without `JSON.stringify()`; forgetting `localStorage` is synchronous, string-only, and domain-scoped; storing secrets/passwords in `localStorage`; skipping schema versioning.

---

## `S09` — Asynchronous JavaScript and Fetch API

- **Prerequisites:** `S05`, `S06`, `S08`.
- **Learning Objectives:** Explain why JS uses non-blocking async operations; load local JSON and public HTTP APIs with `fetch()` + `async`/`await`; handle loading, empty, success, and error states cleanly in the UI.
- **Essential Concepts:** Synchronous vs. asynchronous execution (call stack + event loop mental model); Promises (`pending`, `fulfilled`, `rejected`); `async`/`await` with `try/catch`; `fetch()` API and checking `response.ok` (since HTTP 404/500 does *not* reject automatically!); parsing `response.json()`; UI states (loading / error / retry / empty / success); CORS awareness; never committing API keys to frontend code.
- **What Can Be Postponed:** `Promise.allSettled` / `race` optimization patterns, WebSockets, Server-Sent Events, GraphQL, building your own backend API (`E07`).
- **Practical Examples:** Loading `data/stages/s01.json` with `fetch()` + displaying a clear error if missing; fetching from a no-key public API (e.g., Open-Meteo or GitHub public repo metadata) with loading state and Abort/timeout awareness.
- **Independent Exercises:** Build a tiny JSON Viewer that fetches a local `.json` file, shows a loading message, renders fields with `textContent`, and handles a deliberately misspelled filename cleanly.
- **Relevant Odin Lessons:**
  - [Asynchronous Code](https://www.theodinproject.com/lessons/node-path-javascript-asynchronous-code)
  - [Working with APIs](https://www.theodinproject.com/lessons/node-path-javascript-working-with-apis)
  - [Async and Await](https://www.theodinproject.com/lessons/node-path-javascript-async-and-await)
- **Relevant Odin Projects:**
  - [Project: Weather App](https://www.theodinproject.com/lessons/node-path-javascript-weather-app) *(Recommended — note: use a no-key public API or keep any personal free-tier key out of public repos and document the security caveat)*
- **BuildLab-Specific Exercises:**
  - Implement `js/data-loader.js` to fetch, cache, and validate BuildLab JSON modules with friendly error UI (`BTP-08`).
- **Completion Criteria:**
  - Every `fetch()` checks `response.ok` and catches network/JSON errors.
  - UI handles loading, error, empty, and loaded states visibly.
  - Can explain why `console.log(fetchPromise)` prints a `Promise` instead of the JSON data.
- **Common Mistakes:** Forgetting `await` before `response.json()`; assuming `fetch()` rejects on 404; exposing private API keys in frontend JS; ignoring race conditions when typing fast into a search/fetch input.

---

## `S10` — Modular Code and Application Organization

- **Prerequisites:** `S06`, `S08`.
- **Learning Objectives:** Split growing single-file scripts into focused native ES modules; separate data, state/storage, and UI rendering responsibilities; use simple factory functions or clean plain-object state without over-engineering OOP hierarchies.
- **Essential Concepts:** Native ES modules (`<script type="module">`, named vs. default `export`/`import`); separation of concerns (data vs. business logic vs. DOM rendering vs. utilities); factory functions and pure functions; avoiding circular dependencies and giant "god files"; basic hash-based client routing.
- **What Can Be Postponed:** Webpack/Vite/Rollup config (`E02`), complex class inheritance trees, design-pattern jargon catalogs, TypeScript (`E02+`), React state libraries (`E06`).
- **Practical Examples:** Refactoring a 200-line single-file Todo app into `state.js`, `storage.js`, `render.js`, and `app.js`.
- **Independent Exercises:** Draw the import graph of a 4-file browser app on paper; split one previous Foundations project (`Calculator` or `Etch-a-Sketch`) into pure logic + DOM UI modules.
- **Relevant Odin Lessons:**
  - [Organizing Code with Objects](https://www.theodinproject.com/lessons/node-path-javascript-organizing-code-with-objects)
  - [Factory Functions and the Module Pattern](https://www.theodinproject.com/lessons/node-path-javascript-factory-functions-and-the-module-pattern)
  - [ES6 Modules](https://www.theodinproject.com/lessons/javascript-es6-modules)
- **Relevant Odin Projects:**
  - [Project: Tic Tac Toe](https://www.theodinproject.com/lessons/node-path-javascript-tic-tac-toe) *(Core — pure game logic separated from DOM)*
  - [Project: Library](https://www.theodinproject.com/lessons/node-path-javascript-library) *(Core — revisit with modules)*
  - [Project: Todo List](https://www.theodinproject.com/lessons/node-path-javascript-todo-list) *(Core — modular architecture milestone)*
- **BuildLab-Specific Exercises:**
  - Organize BuildLab's core runtime cleanly into `app.js`, `router.js`, `store.js`, `data-loader.js`, `ui/*.js`, and `utils/*.js` (`BTP-07`, `BTP-08`, `BTP-09`).
- **Completion Criteria:**
  - Pure logic modules can be read and tested without touching `document` or `window`.
  - No circular imports; each file has a clear single responsibility.
  - Modules load cleanly over local static server with zero CORS or path errors.
- **Common Mistakes:** Forgetting the `.js` extension in native browser `import` statements; opening HTML via `file://` and wondering why ES modules fail; creating 20 tiny files too early; mixing `fetch()`, `localStorage`, and DOM creation inside the same function.

---

## `S11` — Debugging and Testing

- **Prerequisites:** `S05`, `S06` *(recommended: `S10` for clean testable pure functions)*.
- **Learning Objectives:** Debug systematically using DevTools breakpoints, call stacks, and Network tab instead of random edits; write clear assertions for pure JS logic and edge cases; treat tests as a safety net when refactoring or reviewing AI-generated code.
- **Essential Concepts:** Reproducing bugs reliably; binary-search debugging (isolating where actual diverges from expected); DevTools Sources breakpoints, watch expressions, Network tab, Application tab; unit testing mindset (Arrange -> Act -> Assert); testing edge cases (empty input, nulls, boundaries, invalid types); regression testing after fixing a bug; manual smoke-test checklists.
- **What Can Be Postponed:** Mocking frameworks, full E2E browser automation suites (Playwright/Cypress), code-coverage threshold policing, TDD dogma, complex CI matrices (`E04`).
- **Practical Examples:** Writing 5 tiny browser-console assertions (`console.assert` or a 10-line `assertEqual`) against calculator or search helper functions; optionally running the same tests with `node --test` (zero npm packages).
- **Independent Exercises:** Introduce 3 subtle bugs into a helper module, find each one using a DevTools breakpoint (no `console.log` allowed for at least one bug), and write regression tests proving they stay fixed.
- **Relevant Odin Lessons:**
  - [Understanding Errors](https://www.theodinproject.com/lessons/foundations-understanding-errors) *(revisit)*
  - [Testing Basics](https://www.theodinproject.com/lessons/node-path-javascript-testing-basics) *(concepts first; Jest setup is optional)*
- **Relevant Odin Projects:**
  - [Project: Testing Practice](https://www.theodinproject.com/lessons/node-path-javascript-testing-practice) *(Core concept — can run via browser assertions or optional Node `node --test`/Jest)*
- **BuildLab-Specific Exercises:**
  - Write unit tests for `escape.js`, `schema.js`, `search.js`, and `store.js` merge/migration logic (`BTP-18`).
- **Completion Criteria:**
  - Can set a breakpoint, step through a function, and inspect local state.
  - Pure helper functions have repeatable passing tests covering happy path + at least 2 edge cases.
  - Follows a written manual smoke-test checklist before declaring a milestone done.
- **Common Mistakes:** Changing 3 lines at once when debugging; testing only happy paths; letting AI write tests that mirror broken implementation bugs; testing brittle CSS internals instead of behavior.

---

## `S12` — Git and GitHub Workflow *(Consolidated; Practiced Since `S01`)*

- **Prerequisites:** `S01` *(practiced continuously across `S02`–`S11`, consolidated here)*.
- **Learning Objectives:** Work safely with branches, diffs, remotes, Pull Requests, and conflict resolution; inspect AI- or self-authored diffs line by line before committing; write informative history that supports rollback and collaboration.
- **Essential Concepts:** Working tree vs. staging vs. commit history; `git status`, `git diff`, `git log --oneline`; feature branches (`git switch -c`); pushing to GitHub remotes; Pull Request self-review; resolving simple merge conflicts; `.gitignore`; reverting safely without destructive force-pushes; protecting secrets from Git history.
- **What Can Be Postponed:** Interactive rebase gymnastics, `git bisect`, submodules, complex GitOps/mono-repo workflows (`E05`).
- **Practical Examples:** Creating a branch for a small CSS fix, inspecting `git diff`, opening/reviewing a PR on GitHub, merging, deleting branch.
- **Independent Exercises:** Intentionally trigger a 1-line merge conflict across two local branches and resolve it cleanly; audit a past commit diff to spot accidental whitespace/debug logs.
- **Relevant Odin Lessons:**
  - [Git Basics](https://www.theodinproject.com/lessons/foundations-git-basics) *(revisit)*
  - [Commit Messages](https://www.theodinproject.com/lessons/foundations-commit-messages) *(revisit)*
  - [A Deeper Look at Git](https://www.theodinproject.com/lessons/javascript-a-deeper-look-at-git)
  - [Working with Remotes](https://www.theodinproject.com/lessons/javascript-working-with-remotes)
  - [Using Git in the Real World](https://www.theodinproject.com/lessons/javascript-using-git-in-the-real-world) *(skim workflows)*
- **Relevant Odin Projects:** Applied across every Odin & BuildLab repository (`build-the-web-lab`).
- **BuildLab-Specific Exercises:**
  - Publish `build-the-web-lab` on GitHub using small focused commits, a proper `.gitignore`, and PR/diff review checklists (see `AI-16` in [AI-ASSISTED-ENGINEERING.md](AI-ASSISTED-ENGINEERING.md)).
- **Completion Criteria:**
  - Never commits blindly without checking `git status` and `git diff`.
  - Uses branches for meaningful features and recovers from a bad edit cleanly.
  - Zero secrets, `.DS_Store`, or temporary scratch files committed.
- **Common Mistakes:** Mega-commits ("updated stuff"); committing API keys/tokens (deleting them in a later commit does *not* erase Git history); running `git reset --hard` or `git push --force` without understanding impact.

---

## `S13` — Accessibility and Security Fundamentals

- **Prerequisites:** `S02`, `S04`, `S06`, `S07`.
- **Learning Objectives:** Make web apps genuinely usable with keyboard and assistive technologies; eliminate common client-side vulnerabilities (XSS, unsafe links, sandbox escapes, leaked secrets); audit pages honestly using automated tools plus manual testing.
- **Essential Concepts:**
  - **Accessibility:** WCAG 2.2 AA basics (Perceivable, Operable, Understandable, Robust); semantic HTML first; color contrast (`>= 4.5:1` text); visible `:focus-visible` states; keyboard-only navigation & skip links; meaningful link/button text; `aria-label` / `aria-live` only when native HTML isn't enough; `prefers-reduced-motion`.
  - **Security:** XSS prevention (`textContent` vs. `innerHTML`); URL protocol allowlisting (`https:`/`http:`, blocking `javascript:`); `rel="noopener noreferrer"` on external `_blank` links; `iframe sandbox` boundaries (never combine `allow-scripts` + `allow-same-origin` for untrusted code); JSON import validation & prototype-pollution avoidance; never storing secrets in frontend code; CSP basics.
- **What Can Be Postponed:** Formal VPAT legal compliance audits, penetration testing, OAuth/JWT/CSRF server security (`E07`), advanced ARIA composite widgets beyond disclosures/tabs/dialogs.
- **Practical Examples:** Turning a clickable `<div>` card into a keyboard-accessible `<button>`; testing an `<input>` note field with `<img src=x onerror=alert(1)>` and confirming harmless text rendering.
- **Independent Exercises:** Unplug/ignore the mouse for 10 minutes and complete every BuildLab user task via keyboard only; run Lighthouse Accessibility audit; verify contrast on every token pair.
- **Relevant Odin Lessons:**
  - [Introduction to Web Accessibility](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-introduction-to-web-accessibility)
  - [The Web Content Accessibility Guidelines (WCAG)](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-the-web-content-accessibility-guidelines-wcag)
  - [Semantic HTML](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-semantic-html)
  - [Accessible Colors](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-accessible-colors)
  - [Keyboard Navigation](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-keyboard-navigation)
  - [Meaningful Text](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-meaningful-text)
  - [WAI-ARIA](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-wai-aria)
  - [Accessibility Auditing](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-accessibility-auditing)
- **Relevant Odin Projects:**
  - [Project: Homepage](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-homepage) *(Optional responsive + a11y showcase)*
- **BuildLab-Specific Exercises:**
  - Execute BuildLab's accessibility, sandbox isolation, and XSS import checks (`BTP-13`, `BTP-17`, `BTP-19`).
- **Completion Criteria:**
  - Full core flow navigable via `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape` with visible focus.
  - Zero XSS execution across notes, search, console capture, and JSON imports.
  - `sandbox="allow-scripts"` confirmed isolated from parent storage/DOM.
- **Common Mistakes:** Adding redundant/broken ARIA when native `<button>`/`<nav>` already works; disabling focus outlines with `outline: none`; assuming Lighthouse 100 equals full accessibility; trusting external/imported JSON fields directly in `innerHTML` or `href`.

---

## `S14` — Deployment of Browser Applications

- **Prerequisites:** `S04`, `S06`, `S12`, `S13`.
- **Learning Objectives:** Ship static browser apps reliably to GitHub Pages; debug subpath URLs, caching, and missing assets on live HTTPS hosting; verify a production build with a real browser checklist.
- **Essential Concepts:** Static hosting vs. dynamic server hosting; GitHub Pages setup (`main` branch or GitHub Actions workflow); relative paths (`./`) vs. root-absolute paths (`/`) under project subpaths (`/<repo>/`); `.nojekyll`; HTTPS basics and mixed-content issues; browser cache busting; post-deploy verification checklist.
- **What Can Be Postponed:** Docker, Kubernetes, CI/CD canary rollouts, VPS administration, CDNs with edge workers, DNS/domain purchases.
- **Practical Examples:** Deploying a small static test project to GitHub Pages, verifying subpath asset loads in DevTools Network tab, pushing a small change and confirming update.
- **Independent Exercises:** Deploy one completed Odin browser project (*Landing Page*, *Calculator*, or *Tic Tac Toe*) to GitHub Pages; share the live link in a test incognito window and verify zero 404s.
- **Relevant Odin Lessons:** General GitHub workflow reinforced by [Working with Remotes](https://www.theodinproject.com/lessons/javascript-working-with-remotes) and official [GitHub Pages documentation](https://docs.github.com/en/pages).
- **Relevant Odin Projects:** Deploy any completed Fast Track project (*Recipes*, *Landing Page*, *Etch-a-Sketch*, *Calculator*, *Library*, *Tic Tac Toe*, *Todo List*, *Weather App*).
- **BuildLab-Specific Exercises:**
  - Deploy `build-the-web-lab` to GitHub Pages and run the full `v1.0` verification checklist (`BTP-20`).
- **Completion Criteria:**
  - Live HTTPS URL loads cleanly in an incognito window with zero console errors or 404 assets.
  - Hard-refresh and subpath routes (`#/...`) work identically to local static server.
  - `README.md` documents local run steps, live URL, and license attribution.
- **Common Mistakes:** Using `/css/style.css` instead of `./css/style.css` (breaks on `/build-the-web-lab/` subpath); wrong filename casing (`Index.html` vs `index.html` works on macOS, breaks on Linux GitHub Pages!); forgetting `.nojekyll`.

---

# MODE B: EXTENDED LEARNING (`E01`–`E07`)

Extended Learning is **optional and non-blocking**. Explore tracks based on curiosity or project goals *after* completing core Fast Track dependencies.

> **Legend:**
> - **Browser-Only** — runs with HTML/CSS/JS + static server.
> - **Tooling / Node Optional** — uses Node.js/npm/build tools locally (or StackBlitz).
> - **Advanced / Backend Required** — needs server execution, databases, or frameworks; **not** required for BuildLab's core browser-development journey.

| Track | Title | Environment | Prereqs | Deeper Official Odin Resources & Extensions |
| :--- | :--- | :--- | :--- | :--- |
| **`E01`** | Intermediate & Advanced HTML/CSS | Browser-Only | `S04`, `S13` | SVG, Tables, More Text/CSS Properties, Advanced Selectors, CSS Functions, Browser Compatibility, Frameworks/Preprocessors overview, Transforms/Transitions/Keyframes, Responsive Images, [Project: Homepage](https://www.theodinproject.com/lessons/node-path-advanced-html-and-css-homepage). *BuildLab extension:* interactive CSS Grid/animation lab. |
| **`E02`** | Deeper JavaScript & Build Tooling | Tooling / Node Optional | `S10`, `S11` | Object Constructors, Classes, OOP Principles, npm, Webpack, Revisiting Webpack, Linting, ECMAScript, [Project: Restaurant Page](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page), [Project: Battleship](https://www.theodinproject.com/lessons/node-path-javascript-battleship). *Note:* Learn modern Vite concepts alongside Webpack for industry context. |
| **`E03`** | Data Structures, Algorithms & CS Fundamentals | Browser-Only (or Node) | `S05`, `S10` | A Very Brief Intro to CS, Recursive Methods, Time & Space Complexity, Common Data Structures & Algorithms, HashMap Data Structure; projects: [Recursion](https://www.theodinproject.com/lessons/javascript-recursion), [Linked Lists](https://www.theodinproject.com/lessons/javascript-linked-lists), [HashMap](https://www.theodinproject.com/lessons/javascript-hashmap), [Binary Search Trees](https://www.theodinproject.com/lessons/javascript-binary-search-trees), [Knights Travails](https://www.theodinproject.com/lessons/javascript-knights-travails). |
| **`E04`** | Deeper Testing & Quality Engineering | Tooling / Node Optional | `S11`, `E02` | [More Testing](https://www.theodinproject.com/lessons/node-path-javascript-more-testing), mocking, DOM integration testing, Playwright E2E basics, CI test automation on GitHub Actions. |
| **`E05`** | Intermediate Git & Team Collaboration | Browser/Local Git | `S12` | Advanced history cleanup, rebasing vs. merging, PR review etiquette, `git bisect`, release tagging, open-source contribution workflows. |
| **`E06`** | Frontend Frameworks (React) | **Advanced / Optional** (Node/npm + bundler) | `S10`, `S11`, `E02` | Full Odin [React Course](https://www.theodinproject.com/paths/full-stack-javascript/courses/react): components, JSX, props, state, effects, React Router, testing, Context/reducers; projects: *CV Application*, *Memory Card*, *Shopping Cart*. **Why optional:** Learn vanilla DOM/state first so frameworks solve problems you genuinely recognize. |
| **`E07`** | Full-Stack, Databases & Backend | **Advanced / Optional** (Server runtime + PostgreSQL) | `S09`, `S12`, `E02` | Full Odin [Databases Course](https://www.theodinproject.com/paths/full-stack-javascript/courses/databases) (*SQL Zoo*) and [NodeJS Course](https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs): Node.js, Express, PostgreSQL, Auth, Prisma ORM, REST APIs, API Security, Express testing; projects: *Basic Informational Site*, *Mini Message Board*, *Inventory Application*, *Members Only*, *File Uploader*, *Blog API*, *Where's Waldo*, *Messaging App*, *Odin-Book*. |

*Additional Optional Companion (Non-Technical Core):* Odin's [Getting Hired](https://www.theodinproject.com/paths/full-stack-javascript/courses/getting-hired) course (personal website, resume, interviewing) can be consulted whenever preparing for engineering applications.
