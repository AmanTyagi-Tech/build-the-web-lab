# BuildLab — AI-Assisted Engineering Academy (`AI-01`–`AI-18`)

> **Zero API Dependency:** BuildLab **never** connects to ChatGPT, Gemini, Antigravity, or any LLM API. You bring your own AI tool in another browser tab or desktop app.
> **Two Equally Valid Modes:** **Independent Mode** (solve using docs, DevTools, and reasoning) and **AI-Assisted Mode** (use AI intentionally to learn faster, plan, review, and debug — never to outsource understanding). No core BuildLab exercise requires AI to complete.

---

## 1. Core Ground Rules for Intelligent AI Use

1. **Attempt First (Even 5 Minutes):** Write down your goal, what you tried, or pseudocode *before* opening an AI chat. Struggle reveals the exact gap you need to ask about.
2. **Understand Before Committing:** If you cannot explain what a line of AI-generated code does in plain English, do not paste it into your project yet.
3. **Never Trust Confidently Wrong Code:** AI tools hallucinate APIs, deprecated flags, and subtly broken edge cases. Verify with MDN, official docs, DevTools, and tests.
4. **Protect Secrets & Privacy:** Never paste private API keys, tokens, passwords, or sensitive personal data into third-party AI chats.
5. **Keep Git Diffs Small:** Ask for incremental changes you can actually read line by line.

---

## 2. Curriculum Overview (`AI-01`–`AI-18`)

### Cluster A — Learning & Thinking with AI
| ID | Module | Paired Fast Track Stages | Core Outcome |
| :--- | :--- | :--- | :--- |
| `AI-01` | Asking AI to explain concepts | `S01`–`S14` | Get layered, analogy-driven explanations matched to your current level — then test your understanding back. |
| `AI-02` | Getting hints without full solutions | `S05`–`S11` | Request progressive Socratic nudges instead of spoiler code dumps. |
| `AI-03` | Problem decomposition | `S05`, `S06`, `S10` | Break a fuzzy project requirement into small, sequential inputs, state, and functions. |
| `AI-04` | Writing implementation plans | `S06`–`S14`, `BTP` | Draft concrete file-level plans with acceptance criteria *before* letting any tool edit code. |

### Cluster B — Prompt & Context Craft
| ID | Module | Paired Fast Track Stages | Core Outcome |
| :--- | :--- | :--- | :--- |
| `AI-05` | Context engineering | `S06`–`S14`, `BTP` | Give AI the *minimum high-signal context* (constraints, exact errors, relevant snippet, tech stack) so answers stop drifting. |
| `AI-06` | Prompt engineering | `S01`–`S14` | Structure clear prompts: Role/Goal + Context + Constraints + Output Format + Self-Check. |

### Cluster C — Agentic & Local Workflows
| ID | Module | Paired Fast Track Stages | Core Outcome |
| :--- | :--- | :--- | :--- |
| `AI-07` | Local coding agents | `S10`–`S14`, `BTP` | Understand how file-editing, terminal-running agents differ from browser chat tabs — and where supervision is mandatory. |
| `AI-08` | Antigravity workflows | `BTP-04`–`BTP-20` | Pair effectively inside Google Antigravity: separate blueprint/plan turns from small implementation turns, inspect diffs, verify locally. |
| `AI-09` | Gemini workflows | `S01`–`S14` | Use Gemini in a separate tab for concept tutoring, rubber-ducking, architecture trade-offs, and doc verification. |
| `AI-10` | Repository instruction files | `S10`, `S12`, `BTP` | Write concise repo guidance (e.g., `AGENTS.md` / instruction files) capturing stack, constraints, security rules, and coding conventions. |
| `AI-11` | `SKILL.md` reusable skills | `E05`, `BTP` | Package repeatable procedures (e.g., lesson schema validation, a11y audit checklist) into small, testable `SKILL.md` instruction files. |

### Cluster D — Quality, Verification & Safety
| ID | Module | Paired Fast Track Stages | Core Outcome |
| :--- | :--- | :--- | :--- |
| `AI-12` | AI debugging | `S05`–`S11` | Paste reproduction steps, expected vs. actual behavior, and exact errors; ask for hypotheses to test — not blind rewrites. |
| `AI-13` | AI code review | `S10`–`S13` | Use AI as a *strict reviewer* looking for bugs, edge cases, complexity, and readability flaws — while evaluating each comment critically. |
| `AI-14` | Test generation | `S11`, `BTP-18` | Generate candidate edge-case tests *from requirements*, not by copying bugs out of existing implementation. |
| `AI-15` | Security review | `S13`, `BTP-19` | Ask AI to threat-model XSS, URL handling, `sandbox`, `localStorage`, and JSON imports — then verify every claimed issue manually. |
| `AI-16` | Reviewing Git diffs | `S12`, `BTP-20` | Inspect every changed line (`git diff`) for unintended edits, deleted safety checks, hallucinated dependencies, and leftover debug code. |
| `AI-17` | Safely approving terminal commands | `S01`, `S12`, `S14` | Read every command before approving; spot destructive flags, unexpected installs, remote script piping (`curl | sh`), and path mistakes. |

### Cluster E — Judgment & Mode Switching
| ID | Module | Paired Fast Track Stages | Core Outcome |
| :--- | :--- | :--- | :--- |
| `AI-18` | Independent vs. AI-assisted synthesis | All stages | Decide deliberately when to go solo (building core recall) vs. when to pair with AI (planning, reviewing, unblocking), and challenge flawed AI suggestions. |

---

## 3. Concise Lesson Guides for Key Engineering Workflows

### 3.1 Context Engineering (`AI-05`) Checklist
Before sending a prompt, include only what matters:
- **Stack & constraints:** *"Vanilla HTML/CSS/ES modules, zero build step, no frameworks, no backend."*
- **Goal:** *"Add keyboard Escape handling to close the mobile nav drawer."*
- **Current state:** Exact small snippet (or file names) + what already works.
- **Boundary:** *"Do not refactor unrelated CSS or add dependencies."*
- **Verification target:** *"Tell me how to verify this with keyboard only."*

### 3.2 Antigravity & Local Coding Agent Workflow (`AI-07`, `AI-08`, `AI-09`)
Recommended 6-step loop for a local coding agent (such as Antigravity):
1. **Plan first:** Ask for a scoped plan naming exact files and acceptance criteria (no edits yet).
2. **Constrain scope:** Confirm one milestone/feature at a time (e.g., `BTP-10` search only — never "build v0.2 through v1.0").
3. **Review edits via `git diff`:** Check every file added, removed, or modified.
4. **Approve commands deliberately:** Read flags and paths before hitting approve (see `AI-17`).
5. **Test in a real browser / unit tests:** Verify yourself — do not accept *"should work now"* as proof.
6. **Commit small:** One working checkpoint per commit so rollback is effortless.

**When to use Gemini / ChatGPT in a separate browser tab (`AI-09`) vs. a local agent (`AI-08`):**
- **Separate Chat Tab:** Explaining mental models, getting Socratic hints, quizzing yourself, brainstorming trade-offs without risking unwanted file edits.
- **Local Coding Agent:** Reading multiple repo files, editing scoped code, running local test/validation commands, drafting structured docs once the plan is clear.

### 3.3 Repository Instruction Files (`AI-10`)
A concise repo-level instruction file (commonly `AGENTS.md` or equivalent tool-specific file) keeps AI grounded in your project rules. Example starter skeleton (customizable for `build-the-web-lab` in `v0.2`):

```markdown
# BuildLab Repository Instructions

## Stack & Hard Constraints
- Static HTML, modern CSS, and vanilla ES2022+ JavaScript modules.
- No backend server, no database, no accounts, no AI API calls, no frontend frameworks.
- No build step required; use relative paths (`./`) for GitHub Pages subpath safety.

## Security Rules
- Never use `innerHTML` with dynamic, user, or imported data (use `textContent` / `js/utils/dom.js`).
- Keep preview iframes at `sandbox="allow-scripts"` (never add `allow-same-origin`).
- Validate imported JSON strictly before touching `localStorage`.

## Licensing Rule
- Never copy lesson text or assignment specs from The Odin Project (CC BY-NC-SA 4.0).
- Link to verified official URLs only.

## Workflow
- Keep edits scoped to one milestone at a time.
- Explain changes and verification steps after editing.
```

### 3.4 Reusable `SKILL.md` Files (`AI-11`)
A `SKILL.md` file turns a recurring multi-step procedure into a clean reusable recipe for compatible agent environments (like Antigravity). Only extract a skill after you've done the task manually 2–3 times.

**Good BuildLab skill candidates (post-`v0.2`):**
- `validate-curriculum-json` — checks unique IDs, resolved prerequisites, `https://` URLs, and zero copied TOP text.
- `audit-lesson-a11y` — walks a lesson page for landmarks, contrast, focus order, labels, and `aria-live`.
- `review-buildlab-diff` — audits `git diff` against BuildLab's static/no-`innerHTML`/relative-path rules.

Example minimal structure:
```markdown
---
name: review-buildlab-diff
description: Audits staged BuildLab changes against static architecture, security, and licensing rules.
---

1. Inspect `git diff` and list every modified or added file.
2. Flag any `innerHTML`, `eval`, `allow-same-origin`, root-absolute `/css/` paths, or new dependencies.
3. Verify external Odin links match `docs/ODIN-PROJECT-MAPPING.md` with no copied prose.
4. Report findings by severity with exact file and line references. Do not edit files unless asked.
```

### 3.5 Reviewing Git Diffs (`AI-16`) & Safe Terminal Approval (`AI-17`)
**Quick `git diff` Red-Flag Checklist:**
- Unrequested changes in unrelated files or formatting churn.
- Removed validation, `try/catch`, `rel="noopener noreferrer"`, or accessibility attributes.
- New third-party CDN scripts, fonts, or npm packages nobody asked for.
- Hardcoded keys, fake API stubs masquerading as real logic, or leftover `console.log`.
- Broken relative paths (`/assets/...` instead of `./assets/...`).

**Terminal Command Safety Checklist (Read *Before* Approving):**
| Risk Pattern | Example | Safer Response |
| :--- | :--- | :--- |
| Recursive/forced deletion | `rm -rf ...` with variables or broad paths | Reject; inspect exact path first; prefer moving or targeted delete. |
| Piping remote scripts into shell | `curl ... \| sh` or `wget ... \| bash` | Reject; never execute opaque remote scripts blindly. |
| Destructive Git history rewrite | `git reset --hard`, `git push --force`, `git clean -fd` | Pause; confirm you have a backup branch or stash first. |
| Elevated privileges | `sudo ...` for normal frontend work | Reject; static web projects never need `sudo`. |
| Unrequested package installs | `npm install <random-pkg>` | Reject; check whether standard browser JS already solves it. |
| Printing/exposing secrets | `cat .env`, `printenv` dumped to shared output | Reject or inspect locally without sharing. |

---

## 4. Copyable, Editable Prompt Templates

> **How BuildLab (`v0.5`) will present these:** Interactive placeholder inputs (`{{TOPIC}}`, `{{GOAL}}`, etc.) update the template safely via `textContent` with a one-click **Copy** button. Copy into Gemini, ChatGPT, or your own tool — **never** sent by BuildLab itself.

### `PMT-EXPLAIN-01` — Concept Explanation (`AI-01`)
```text
Explain {{CONCEPT}} to a beginner learning {{CURRENT_STAGE}} in vanilla HTML/CSS/JavaScript.

1. Give a plain-English mental model in 3-4 sentences (no jargon without defining it).
2. Show one minimal runnable example (under 20 lines).
3. Name 1 common beginner mistake and how to spot it in browser DevTools.
4. Tell me what details I can safely postpone for now.
5. Finish with 2 short questions to test whether I actually understood it. Do not give the answers yet.
```

### `PMT-HINT-01` — Socratic Hints Without Spoilers (`AI-02`)
```text
I am working on: {{TASK_GOAL}}
Constraints: vanilla HTML/CSS/JS, no frameworks, no external libraries.

What I have tried so far:
{{MY_ATTEMPT}}

Where I am stuck:
{{STICKING_POINT}}

Please DO NOT write the full solution or rewrite my file.
Instead:
1. Give me ONE small hint pointing toward the underlying concept or bug.
2. Ask me one guiding question I can check in DevTools or on paper.
Wait for my reply before giving a second hint.
```

### `PMT-PLAN-01` — Problem Decomposition & Plan (`AI-03`, `AI-04`)
```text
Help me decompose and plan this feature BEFORE writing any code:
Feature: {{FEATURE_NAME}}
Goal: {{USER_GOAL}}
Constraints: static HTML, CSS, vanilla ES modules, localStorage only, no build step.

Existing files relevant to this feature:
{{FILE_LIST}}

Output:
1. Data inputs, outputs, and state needed.
2. Step-by-step small implementation milestones (3-5 steps).
3. Which exact file handles each step.
4. Edge cases to watch for (empty input, mobile width, keyboard, errors).
5. Concrete acceptance criteria I can test manually in the browser.
Do NOT generate full implementation code yet.
```

### `PMT-DEBUG-01` — Structured Debugging (`AI-12`)
```text
Help me debug this issue methodically.

Expected behavior: {{EXPECTED}}
Actual behavior: {{ACTUAL}}
Exact error message (if any): {{ERROR_MESSAGE}}
Steps to reproduce: {{STEPS}}

Relevant code snippet:
{{CODE_SNIPPET}}

Please:
1. List the 2-3 most likely root causes, ranked from most to least probable.
2. For each cause, tell me one specific DevTools check (breakpoint, Console check, Network tab) to prove or rule it out.
3. Explain WHY the bug happens rather than only pasting a patch.
```

### `PMT-REVIEW-01` — Strict Code Review (`AI-13`)
```text
Review this vanilla HTML/CSS/JS code as a careful senior frontend mentor reviewing a beginner's Pull Request.

Goal of the code: {{GOAL}}
Code:
{{CODE_SNIPPET}}

Check specifically for:
1. Correctness bugs and unhandled edge cases (nulls, empty arrays, rapid clicks).
2. Accessibility issues (semantic elements, labels, keyboard focus, contrast).
3. Security issues (innerHTML/XSS, unsafe URLs, leaked secrets).
4. Readability & modularity (functions doing too much, unclear naming).

Return findings grouped by severity (High / Medium / Low) with brief explanations. Do not rewrite everything unless I ask.
```

### `PMT-TEST-01` — Requirement-Driven Test Cases (`AI-14`)
```text
Write test case ideas for the following function specification (do NOT mirror bugs from an implementation):

Function name: {{FUNCTION_NAME}}
Expected behavior: {{SPECIFICATION}}
Inputs & outputs: {{IO_CONTRACT}}

List:
1. Happy-path test cases.
2. Boundary / edge-case inputs (empty, null, max size, invalid types, duplicates).
3. Expected behavior for each case.
Then show concise tests using zero-dependency Node `node:test` + `node:assert/strict`.
```

### `PMT-SEC-01` — Static Web Security Review (`AI-15`)
```text
Perform a defensive security review on this client-side HTML/CSS/JS code.
Context: static browser app, no backend, uses localStorage, JSON import/export, and sandboxed iframes.

Code or diff:
{{CODE_OR_DIFF}}

Inspect for:
1. DOM XSS sinks (innerHTML, insertAdjacentHTML, dynamic href/src).
2. Unsafe iframe sandbox flags or unvalidated postMessage handlers.
3. Missing JSON import validation or prototype pollution risks (`__proto__`, `constructor`).
4. External link risks (`rel="noopener noreferrer"`) or hardcoded secrets.

For each real risk, explain the attack scenario briefly and propose the smallest safe fix. Distinguish confirmed risks from theoretical hardening.
```

### `PMT-DIFF-01` — Git Diff Review (`AI-16`)
```text
I am about to commit the following `git diff` in a static vanilla HTML/CSS/JS project (`build-the-web-lab`).

Diff:
{{GIT_DIFF}}

Check if this diff:
1. Stays strictly scoped to: {{INTENDED_TASK}}
2. Introduces unintended behavior changes, removed checks, or leftover debug code.
3. Adds unrequested dependencies, root-absolute asset paths (`/css/` instead of `./css/`), or unsafe DOM patterns.
4. Suggest 1 clear, concise commit message summarizing the change.
```

### `PMT-CMD-01` — Terminal Command Safety Check (`AI-17`)
```text
Before I approve running this terminal command, explain it plainly:

Command: {{COMMAND}}
Operating system / shell: {{OS_SHELL}}
Intended task: {{TASK}}

Tell me:
1. What each flag and argument does.
2. Which files, folders, Git history, or system settings it reads, modifies, or deletes.
3. Whether it is reversible or destructive.
4. If risky, suggest a safer alternative or preview command (e.g., dry run).
```

---

## 5. Independent vs. AI-Assisted Mode Comparison

| Situation | Independent Mode (Practice Core Strength) | AI-Assisted Mode (Use Leverage Intelligently) |
| :--- | :--- | :--- |
| First exposure to a concept (`S02`–`S06`) | Read BuildLab + MDN + Odin; tweak sandbox examples by hand. | After reading, use `PMT-EXPLAIN-01` to test your mental model and check misconceptions. |
| Core exercise (e.g., *Calculator* logic) | Pseudocode -> implement -> debug in DevTools solo. | Use `PMT-HINT-01` only after 15–20 min stuck; never ask for the full app. |
| Starting a bigger build (`BTP-08`, *Todo List*) | Sketch state shape and file structure on paper. | Run `PMT-PLAN-01` to stress-test edge cases you forgot. |
| Finishing a feature before commit | Re-read your own diff; run manual + unit tests. | Run `PMT-REVIEW-01`, `PMT-SEC-01`, and `PMT-DIFF-01` — then critically verify every finding. |
| Evaluating AI output | Run it, inspect in DevTools, check MDN for real API behavior. | Challenge AI: *"What edge case breaks this? Which official MDN doc confirms that option exists?"* |

### Self-Check Exercise (Challenging AI Outputs)
Every Fast Track stage (`v0.5+`) includes at least one optional **"Spot the Flaw"** reflection where a plausible-sounding AI suggestion contains a subtle error (e.g., using `innerHTML` for notes, forgetting `response.ok` in `fetch()`, or combining `allow-scripts` with `allow-same-origin`). Learners earn genuine engineering judgment by catching and fixing the flaw with evidence.
