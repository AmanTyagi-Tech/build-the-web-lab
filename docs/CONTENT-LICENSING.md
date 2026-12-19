# BuildLab — Content Licensing and Attribution Policy (`v0.1`)

> **Verification Date:** `2026-12-19`
> **Important Note:** This document records BuildLab's engineering and licensing decisions. It is not formal legal advice.

---

## 1. The Odin Project Licensing Findings (Verified)

Direct inspection of The Odin Project's official repositories and website (`2026-12-19`) confirms two **separate** licenses:

| Asset | Official Source | Verified License |
| :--- | :--- | :--- |
| **Curriculum Content** (lessons, projects, assignments) | [TheOdinProject/curriculum](https://github.com/TheOdinProject/curriculum) — [`license.md`](https://github.com/TheOdinProject/curriculum/blob/main/license.md) | **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)** ([license text](https://creativecommons.org/licenses/by-nc-sa/4.0/)). Credits original author Erik Trautman and contributors. |
| **Website / Platform Source Code** | [TheOdinProject/theodinproject](https://github.com/TheOdinProject/theodinproject) (GitHub API metadata) | **MIT License** (applies to the Rails application code, *not* the curriculum prose). |
| **Website Terms of Use** | [theodinproject.com/terms_of_use](https://www.theodinproject.com/terms_of_use) | States personal, noncommercial use and references CC BY-NC-SA 4.0 restrictions and retention of copyright/proprietary notices. |

### What CC BY-NC-SA 4.0 Requires
If you **copy, redistribute, remix, transform, or build upon** The Odin Project's curriculum text:
1. **Attribution (BY):** Give appropriate credit (Erik Trautman / The Odin Project), link to the CC BY-NC-SA 4.0 license, and indicate if changes were made, without implying endorsement.
2. **NonCommercial (NC):** Do **not** use the material primarily for commercial advantage or monetary compensation.
3. **ShareAlike (SA):** Any adapted/derivative curriculum material **must** be distributed under the exact same CC BY-NC-SA 4.0 license.

---

## 2. BuildLab's Licensing Decision: Link-and-Reference Only

BuildLab adopts a **strict Link-and-Reference Only policy** for The Odin Project (and all other third-party learning resources such as MDN Web Docs).

### What BuildLab **WILL** Include
- Official lesson and project **titles** (factual bibliographic metadata).
- Direct **canonical URLs** to official pages (`https://www.theodinproject.com/lessons/...`).
- Course/section labels, curriculum path names, and BuildLab's own classification metadata (prerequisites, difficulty estimates, required vs. optional tags, technologies used).
- **100% original** BuildLab explanations, mental models, visual diagrams, code examples, checklists, exercises, hints, reflection questions, and extension challenges.
- **100% original** BuildLab self-construction curriculum (`BUILD-THE-PLATFORM.md`) and AI-assisted engineering curriculum (`AI-ASSISTED-ENGINEERING.md`).
- Clear attribution labeling The Odin Project as an **independent external learning resource**.

### What BuildLab **WILL NOT** Include
- Copied or paraphrased-line-by-line full lesson articles from The Odin Project.
- Copied assignment descriptions, step-by-step project specification lists, or knowledge-check question lists from The Odin Project.
- Scraped snapshots, mirrors, or offline bundles of Odin curriculum Markdown files.
- Any branding, wording, or layout implying BuildLab is affiliated with, sponsored by, or endorsed by The Odin Project.

### Why This Decision Is Better Both Legally and Pedagogically
1. **Freshness:** Linking directly to `theodinproject.com` guarantees learners always read the latest maintained lesson rather than an outdated copy.
2. **Compliance:** Avoids accidental copyright violations, keeps BuildLab cleanly separable from ShareAlike restrictions on its *original* code/content, and respects the community that built TOP.
3. **Original Value:** Forces BuildLab to write concise, Fast-Track-oriented mental models rather than dumping long external text into a wrapper.

---

## 3. Handling Any Future Adapted Material (Fallback Rule)

If a future version of BuildLab ever intentionally adapts or includes text from a CC BY-NC-SA 4.0 source:
1. Isolate the adapted file in a clearly labeled directory (e.g., `data/adapted/`) with its own license notice.
2. Include exact attribution (author: Erik Trautman / The Odin Project, source URL, date, link to `https://creativecommons.org/licenses/by-nc-sa/4.0/`, and summary of changes).
3. Distribute that adapted material strictly under **CC BY-NC-SA 4.0** and keep it **non-commercial**.
4. Confirm there is no implication of endorsement.
5. Update `LICENSE` and this document *before* committing the file.

*(For `v0.1`–`v1.0`, the planned count of adapted Odin files is **0**.)*

---

## 4. Other External Resources & Third-Party Tools

| Resource | Usage in BuildLab | Policy |
| :--- | :--- | :--- |
| **MDN Web Docs** | Outbound reference links (`developer.mozilla.org`) | Link only; do not mirror docs. Note that MDN content is generally CC BY-SA 2.5+ and code examples CC0/MIT — still prefer original BuildLab examples. |
| **MDN Playground, CodePen, Playcode, StackBlitz** | Outbound links + descriptive comparison | Link to official URLs only. Respect trademarks/names; do not use undocumented embed APIs or scrape UI assets. |
| **W3C / WCAG 2.2** | Outbound reference links (`w3.org/TR/WCAG22/`) | Link and summarize principles originally. |
| **Local System Fonts & Original SVGs** | Styling and icons | Zero third-party font CDNs or stock image licensing headaches. |

---

## 5. Adopted License for BuildLab's Own Original Work (Approved `v0.2`)

BuildLab applies a clear split-scope license documented in [LICENSE](../LICENSE):

| Scope | Files / Directories | License |
| :--- | :--- | :--- |
| **Original Application Source Code** | `index.html`, `css/`, `js/`, `tests/`, `.github/`, validation scripts | **MIT License** |
| **Original BuildLab Educational Content** | `README.md`, `docs/`, original BuildLab prose/examples/exercises/prompts inside `data/` | **CC BY 4.0** ([creativecommons.org/licenses/by/4.0](https://creativecommons.org/licenses/by/4.0/)) |
| **Third-Party External Curriculum (Link-Only)** | Official lesson/project titles and URLs pointing to The Odin Project | **CC BY-NC-SA 4.0** ([creativecommons.org/licenses/by-nc-sa/4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)) — preserved separately; zero copied Odin prose or full assignment descriptions |

- **Required attribution footer inside the app UI (`v0.2+`):**
  > *"BuildLab is an independent open learning project (code: MIT · original content: CC BY 4.0). External lessons and project links reference [The Odin Project](https://www.theodinproject.com/) (curriculum licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), created by Erik Trautman and contributors). BuildLab is not affiliated with or endorsed by The Odin Project."*

> **Important boundary:** If any future contribution ever adapts text directly from The Odin Project instead of linking to it, that adapted file **must** be isolated and distributed under **CC BY-NC-SA 4.0** (non-commercial, attribution, ShareAlike) — never under MIT or CC BY 4.0.

---

## 6. Review Checklist for Every Future PR / Commit (`v0.2+`)

Before merging new lessons, examples, or JSON data:
- [ ] No paragraphs, bullet lists, or assignment specs were pasted from The Odin Project or MDN.
- [ ] Every external Odin URL matches the official verified URL in [ODIN-PROJECT-MAPPING.md](ODIN-PROJECT-MAPPING.md).
- [ ] Every external link carries `source` / external-resource labeling.
- [ ] No third-party images, logos, or screenshots were committed without permission/license verification.
- [ ] Original examples and extension challenges are genuinely BuildLab-authored.
