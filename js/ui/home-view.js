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
  const resume = store.getResumeLesson(orderedLessons);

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
        href: resume ? `#/lesson/${resume.id}` : '#/stage/S01',
        text: resume && completedCount > 0 ? `Continue: ${resume.stageId} ${resume.title}` : 'Start S01: Getting Started',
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
        text: `${completedCount} of ${orderedLessons.length} authored v0.2 lessons marked completed`,
      }),
      storageWarning
        ? el('p', { class: 'loading-muted', text: storageWarning })
        : el('p', {
            class: 'loading-muted',
            text: 'No accounts, no backend, no AI API keys. Full JSON export/import and notes arrive in v0.6.',
          }),
    ),
    resume
      ? el('a', {
          class: 'btn',
          href: `#/lesson/${resume.id}`,
          text: `Open ${resume.id}`,
        })
      : null,
  );

  // Authored S01-S06 cards
  const readyStages = (bundle.manifest.stages || []).filter((s) => s.ready);
  const readySection = el(
    'section',
    { class: 'section-block' },
    el(
      'div',
      { class: 'section-header' },
      el('h2', { text: 'Available Now — Fast Track S01–S06' }),
      el('span', { class: 'badge badge-ready', text: `${orderedLessons.length} full 5-step lessons` }),
    ),
    el(
      'div',
      { class: 'stage-grid' },
      readyStages.map((s) => {
        const data = bundle.loadedStages.get(s.id);
        const lessonIds = (data?.lessons || []).map((l) => l.id);
        const done = lessonIds.filter((id) => store.getLessonStatus(id) === 'completed').length;
        return el(
          'a',
          { class: 'stage-card', href: `#/stage/${s.id}` },
          el(
            'div',
            { class: 'stage-card-top' },
            el('span', { class: 'stage-id', text: s.id }),
            el('span', {
              class: done === lessonIds.length && lessonIds.length > 0 ? 'badge badge-ready' : 'badge badge-core',
              text: `${done}/${lessonIds.length} done`,
            }),
          ),
          el('h3', { text: s.title }),
          el('p', { text: s.summary }),
          el(
            'div',
            { class: 'stage-card-meta' },
            el('span', { text: s.prereqs.length ? `Prereqs: ${s.prereqs.join(', ')}` : 'Prereqs: None' }),
          ),
        );
      }),
    ),
  );

  // Honest scope matrix (zero fake buttons or pretend-completed features)
  const statusRows = [
    ['v0.2 (Live now)', 'Core shell, responsive navigation, S01–S06 authored 5-step lessons, S07–S14 & E01–E07 outlines, verified Odin catalogue, search & filters, local lesson status & checklist persistence.'],
    ['v0.3 (Planned)', 'Inline sandboxed iframe runner, starter file downloads, and expanded playground workflows.'],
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

  return el('div', null, hero, resumeStrip, readySection, statusSection);
}
