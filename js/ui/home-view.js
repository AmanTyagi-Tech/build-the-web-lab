// BuildLab — Home / Workbook Opening Screen (MIT License)

import { el } from '../utils/dom.js';

export function renderHomeView({ bundle, store }) {
  const orderedLessons = [];
  for (const s of bundle.manifest.stages || []) {
    const data = bundle.loadedStages.get(s.id);
    if (data?.lessons) {
      for (const l of data.lessons) {
        orderedLessons.push({ ...l, stageId: s.id, stageTitle: s.title });
      }
    }
  }

  const completedCount = orderedLessons.filter((l) => store.getLessonStatus(l.id) === 'completed').length;
  const inProgressCount = orderedLessons.filter((l) => {
    const st = store.getLessonStatus(l.id);
    return st === 'started' || st === 'practised';
  }).length;
  const resume = store.getResumeLesson(orderedLessons);
  const allAuthoredComplete = orderedLessons.length > 0 && completedCount === orderedLessons.length;
  const resumeStatus = resume ? store.getLessonStatus(resume.id) : 'not-started';
  const hasInProgressLesson = resumeStatus === 'started' || resumeStatus === 'practised';
  const primaryAction = resume
    ? { href: `#/lesson/${resume.id}`, text: hasInProgressLesson ? `Continue: ${resume.id} ${resume.title}` : completedCount ? `Next: ${resume.id} ${resume.title}` : `Start: ${resume.id} ${resume.title}` }
    : allAuthoredComplete
      ? { href: '#/curriculum', text: 'Review curriculum' }
      : { href: '#/stage/S01', text: 'Start S01: Getting Started' };

  const hero = el(
    'section',
    { class: 'hero-sheet' },
    el('p', { class: 'hero-kicker', text: 'Self-directed engineering workbook · Static browser app' }),
    el('h1', { tabindex: '-1', text: 'BuildLab' }),
    el(
      'p',
      {
        class: 'hero-lead',
        text: 'A focused workspace for learning HTML, CSS, JavaScript, Browser APIs, Git, testing, and responsible AI-assisted engineering by building real software — using The Odin Project as an external companion.',
      },
    ),
    el(
      'div',
      { class: 'principle-strip', 'aria-label': 'Core learning principle' },
      el('span', { text: '1. Learn what you need.' }),
      el('span', { text: '2. Practice it.' }),
      el('span', { text: '3. Build real software.' }),
      el('span', { text: '4. Understand how it works.' }),
      el('span', { text: '5. Use AI intelligently.' }),
    ),
    el(
      'div',
      { class: 'btn-row' },
      el('a', {
        class: 'btn btn-primary',
        href: primaryAction.href,
        text: primaryAction.text,
      }),
      el('a', { class: 'btn', href: '#/curriculum', text: 'View Curriculum & Prerequisite Map' }),
      el('a', { class: 'btn', href: '#/projects', text: 'Browse Odin Project Catalogue' }),
    ),
  );

  // Honest local resume & session state strip (no fake percentages/streaks).
  const storageWarning = store.getWarning();
  const resumeStrip = el(
    'section',
    { class: 'resume-strip', 'aria-label': 'Current learning position' },
    el(
      'div',
      null,
      el('p', { class: 'resume-kicker', text: 'Local progress (saved in this browser only)' }),
      el('p', {
        class: 'resume-title',
        text: `${completedCount} of ${orderedLessons.length} authored lessons completed${inProgressCount ? ` · ${inProgressCount} in progress` : ''}`,
      }),
      el('p', {
        class: 'loading-muted',
        text: allAuthoredComplete
          ? 'All currently authored v0.2 lessons are marked complete. Revisit a lesson, explore the outlines, or continue with the optional Extended Learning tracks.'
          : resume
            ? `${hasInProgressLesson ? 'In progress' : 'Next recommended lesson'}: ${resume.id} · ${resume.title}. Your status and verification checks are stored locally in this browser.`
            : 'Start with S01. Lesson status and verification checklists are stored locally in this browser.',
      }),
      storageWarning ? el('p', { class: 'loading-muted', text: storageWarning }) : null,
      el('p', {
        class: 'loading-muted',
        text: 'No accounts, backend, or AI API keys are required. Notes, bookmarks, project tracking, and JSON export/import are planned for v0.6.',
      }),
    ),
    resume
      ? el('a', {
          class: 'btn',
          href: `#/lesson/${resume.id}`,
          text: hasInProgressLesson ? 'Resume lesson' : 'Open next lesson',
        })
      : allAuthoredComplete
        ? el('a', { class: 'btn', href: '#/curriculum', text: 'Explore curriculum' })
        : null,
  );

  const pathwaySection = el(
    'section',
    { class: 'section-block' },
    el('div', { class: 'section-header' }, el('h2', { text: 'Choose Your Learning Path' })),
    el(
      'div',
      { class: 'two-col-info pathway-grid' },
      el(
        'article',
        { class: 'info-panel pathway-card' },
        el('span', { class: 'badge badge-ready', text: 'Mode A · Primary path' }),
        el('h3', { text: 'Fast Track · S01–S14' }),
        el('p', { text: 'The focused route through the practical foundations for building browser applications: HTML, CSS, JavaScript, DOM work, testing, accessibility, Git, and deployment.' }),
        el('p', { text: `In v0.2, S01–S06 contain ${orderedLessons.length} fully authored five-step lessons. S07–S14 are curriculum outlines with companion links, not completed BuildLab lessons yet.` }),
        el('a', { class: 'btn btn-primary btn-sm', href: '#/curriculum', text: 'Explore Fast Track' }),
      ),
      el(
        'article',
        { class: 'info-panel pathway-card' },
        el('span', { class: 'badge badge-optional', text: 'Mode B · Optional branches' }),
        el('h3', { text: 'Extended Learning · E01–E07' }),
        el('p', { text: 'Deeper or broader study alongside the core route, including advanced HTML/CSS, JavaScript tooling, computer science, data structures, testing, Git, and optional frameworks or backend topics.' }),
        el('p', { text: 'Extended tracks are not a second mandatory path. React and Node.js/database work are explicitly marked advanced and optional; they do not block Fast Track progress.' }),
        el('a', { class: 'btn btn-sm', href: '#/extended', text: 'Explore Extended Learning' }),
      ),
    ),
    el(
      'div',
      { class: 'callout callout-note lesson-structure-note' },
      el('p', { class: 'callout-title', text: 'What an authored lesson includes' }),
      el('p', { text: 'Each currently authored lesson follows the same five-part loop: Understand the idea, Experiment with a small example, Build something, Verify it yourself, and Reflect on what you learned. External links to The Odin Project are companion resources (CC BY-NC-SA 4.0) — separate from BuildLab’s own authored lessons. A stage marked Outline has not yet received its full authored lesson set.' }),
    ),
  );

  // Authored S01-S06 cards
  const readyStages = (bundle.manifest.stages || []).filter((s) => s.ready);
  const readySection = el(
    'section',
    { class: 'section-block' },
    el(
      'div',
      { class: 'section-header' },
      el('h2', { text: 'Available Now — Authored Fast Track Lessons' }),
      el('span', { class: 'badge badge-ready', text: `${orderedLessons.length} full 5-step lessons` }),
    ),
    el(
      'div',
      { class: 'stage-grid' },
      readyStages.map((s) => {
        const data = bundle.loadedStages.get(s.id);
        const lessonIds = (data?.lessons || []).map((l) => l.id);
        const done = lessonIds.filter((id) => store.getLessonStatus(id) === 'completed').length;
        const started = lessonIds.filter((id) => {
          const st = store.getLessonStatus(id);
          return st === 'started' || st === 'practised';
        }).length;
        const stageComplete = lessonIds.length > 0 && done === lessonIds.length;
        const required = data?.prerequisites?.required || s.prereqs || [];
        const recommended = data?.prerequisites?.recommended || [];
        return el(
          'a',
          { class: 'stage-card', href: `#/stage/${s.id}` },
          el(
            'div',
            { class: 'stage-card-top' },
            el('span', { class: 'stage-id', text: s.id }),
            el('span', {
              class: stageComplete ? 'badge badge-ready' : started > 0 ? 'badge badge-progress' : 'badge badge-core',
              text: stageComplete ? `Completed · ${done}/${lessonIds.length}` : started > 0 ? `In progress · ${done}/${lessonIds.length}` : `${done}/${lessonIds.length} complete`,
            }),
          ),
          el('h3', { text: s.title }),
          el('p', { text: s.summary }),
          el(
            'div',
            { class: 'stage-card-meta' },
            el('span', { text: required.length ? `Required: ${required.join(', ')}` : 'Required: None' }),
            recommended.length ? el('span', { class: 'recommended-meta', text: `Recommended: ${recommended.join(', ')}` }) : null,
          ),
        );
      }),
    ),
  );

  // Honest scope matrix (zero fake buttons or pretend-completed features)
  const statusRows = [
    ['v0.2 (Live)', 'Core shell, responsive navigation, S01–S06 authored 5-step lessons, S07–S14 & E01–E07 outlines, verified Odin catalogue, search & filters, local lesson status & checklist persistence.'],
    ['v0.3 (Live now)', 'Isolated sandboxed iframe runner (Run/Stop/Reset, Console capture, 360px preview toggle), 13 downloadable HTML starter files, and verified external playground guides.'],
    ['v0.4 (Planned)', 'Interactive Build-the-Platform (BTP-01–BTP-20) browser view (blueprint ready in docs/BUILD-THE-PLATFORM.md).'],
    ['v0.5 (Planned)', 'Interactive AI-Assisted Engineering Academy & editable prompt workbench (blueprint ready in docs/AI-ASSISTED-ENGINEERING.md).'],
    ['v0.6 (Planned)', 'Full project tracker, confidence ratings, personal notes, bookmarks, and validated JSON export/import.'],
    ['v0.7–v1.0 (Planned)', 'Expanded automated tests, full accessibility/security audits, remaining S07–S14 lessons, and GitHub Pages deployment.'],
  ];

  const statusSection = el(
    'section',
    { class: 'section-block' },
    el(
      'div',
      { class: 'section-header' },
      el('h2', { text: 'Release Scope (Honest Status)' }),
      el('a', { href: '#/about', text: 'Read full licensing & setup notes' }),
    ),
    el(
      'div',
      { class: 'table-wrap' },
      el(
        'table',
        { class: 'data-table' },
        el(
          'thead',
          null,
          el('tr', null, el('th', { text: 'Release' }), el('th', { text: 'Scope' })),
        ),
        el(
          'tbody',
          null,
          statusRows.map(([ver, desc]) =>
            el(
              'tr',
              null,
              el('td', null, el('span', { class: ver.includes('Live') ? 'badge badge-ready' : 'badge badge-optional', text: ver })),
              el('td', { text: desc }),
            ),
          ),
        ),
      ),
    ),
  );

  return el('div', null, hero, resumeStrip, pathwaySection, readySection, statusSection);
}
