// BuildLab — Stage Overview & 5-Step Active Lesson Workspace (MIT License)

import { el, externalLink, announce } from '../utils/dom.js';
import { copyText } from '../utils/copy.js';
import { createSandboxWidget } from '../sandbox.js';
import { getPlaygroundsByIds } from '../playgrounds.js';
import { renderBreadcrumbs } from './nav.js';

function getPrerequisiteData(stage, meta = null) {
  const source = stage?.prerequisites || {};
  return {
    required: Array.isArray(source.required) ? source.required : (meta?.prereqs || []),
    recommended: Array.isArray(source.recommended) ? source.recommended : (meta?.recommendedPrereqs || []),
  };
}

function renderPrereqBar(prerequisites, bundle, store) {
  const required = prerequisites?.required || [];
  const recommended = prerequisites?.recommended || [];
  const bar = el('div', { class: 'prereq-panel' });

  function appendGroup(label, ids, kind) {
    if (!ids.length) return;
    const group = el('div', { class: `prereq-group prereq-${kind}` },
      el('span', { class: 'prereq-label', text: label }),
    );
    for (const pid of ids) {
      const stageData = bundle.loadedStages.get(pid) || (bundle.outlines || []).find((item) => item.id === pid);
      const done = stageData?.lessons?.length
        ? store.isStageCompleted(stageData.lessons.map((lesson) => lesson.id))
        : false;
      const meta = (bundle.manifest.stages || []).find((item) => item.id === pid);
      const available = Boolean(meta?.ready);
      const linkLabel = `${done ? '✓ ' : ''}${pid}${available ? '' : ' · outline'}`;
      group.appendChild(el('a', {
        class: done ? 'prereq-chip is-done' : 'prereq-chip',
        href: `#/stage/${pid}`,
        text: linkLabel,
        'aria-label': `${pid}${done ? ', completed' : available ? ', not completed' : ', outline only'}`,
      }));
    }
    bar.appendChild(group);
  }

  if (!required.length && !recommended.length) {
    bar.appendChild(el('span', { class: 'badge badge-ready', text: 'No prerequisites — start here' }));
  } else {
    appendGroup('Required foundations', required, 'required');
    appendGroup('Recommended context (optional)', recommended, 'recommended');
    bar.appendChild(el('p', {
      class: 'prereq-note',
      text: 'These labels describe useful learning order; BuildLab does not block navigation or lock lessons.',
    }));
  }
  return bar;
}

function renderVisualDiagram(visual) {
  if (!visual) return null;
  if (visual.type === 'flow') {
    const row = el('div', { class: 'diagram-flow' });
    visual.nodes.forEach((label, idx) => {
      if (idx > 0) row.appendChild(el('span', { class: 'diagram-arrow', 'aria-hidden': 'true', text: '→' }));
      row.appendChild(el('span', { class: 'diagram-node', text: label }));
    });
    return el(
      'figure',
      { class: 'visual-demo' },
      row,
      visual.caption ? el('figcaption', { class: 'visual-demo-caption', text: visual.caption }) : null,
    );
  }

  if (visual.type === 'box-model') {
    return el(
      'figure',
      { class: 'visual-demo' },
      el(
        'div',
        { class: 'box-model-demo', role: 'img', 'aria-label': 'CSS box model layers: margin around border around padding around content' },
        'margin (outer space between boxes)',
        el(
          'div',
          { class: 'box-model-border' },
          'border (visible edge) + padding (inner cushion)',
          el('div', { class: 'box-model-content', text: 'content (width × height)' }),
        ),
      ),
      visual.caption ? el('figcaption', { class: 'visual-demo-caption', text: visual.caption }) : null,
    );
  }

  return null;
}

function renderCodeExample(example) {
  const copyBtn = el('button', {
    class: 'btn btn-sm',
    type: 'button',
    text: 'Copy code',
    'aria-label': `Copy code: ${example.title}`,
    onClick: () => copyText(example.code, copyBtn),
  });

  return el(
    'div',
    { class: 'code-card' },
    el(
      'div',
      { class: 'code-toolbar' },
      el('span', { class: 'code-label', text: `${example.title}${example.language ? ` · ${example.language}` : ''}` }),
      copyBtn,
    ),
    el('pre', { tabindex: '0', 'aria-label': `${example.language || 'Text'} code example` }, el('code', { text: example.code })),
    example.explanation ? el('p', { class: 'code-note', text: example.explanation }) : null,
  );
}

function renderInstructionGuide(guide, className = 'callout callout-note') {
  if (!guide) return null;
  return el(
    'div',
    { class: className },
    el('p', { class: 'callout-title', text: guide.title || 'How to run this' }),
    guide.steps?.length ? el('ol', null, guide.steps.map((step) => el('li', { text: step }))) : null,
  );
}

function renderPathTrace(pathTrace, prompt) {
  if (!pathTrace?.length) return null;
  const hasExplanation = pathTrace.some((item) => item.explanation);
  return el(
    'div',
    { class: 'path-trace-exercise' },
    el('p', { text: prompt || 'Predict each destination before revealing the answers.' }),
    el(
      'details',
      { class: 'hint-box' },
      el('summary', { text: 'Reveal the resolved destinations & explanations' }),
      el(
        'div',
        { class: 'table-wrap' },
        el(
          'table',
          { class: 'data-table' },
          el('thead', null, el('tr', null,
            el('th', { text: 'Current document' }),
            el('th', { text: 'Attribute' }),
            el('th', { text: 'Value' }),
            el('th', { text: 'Resolved file' }),
            hasExplanation ? el('th', { text: 'Why' }) : null,
          )),
          el('tbody', null, pathTrace.map((item) => el('tr', null,
            el('td', { text: item.document }),
            el('td', { text: item.attribute }),
            el('td', null, el('code', { text: item.value })),
            el('td', { text: item.destination }),
            hasExplanation ? el('td', { text: item.explanation || '' }) : null,
          ))),
        ),
      ),
    ),
  );
}

function getAllOrderedLessons(bundle) {
  const ordered = [];
  for (const s of bundle.manifest.stages || []) {
    const data = bundle.loadedStages.get(s.id);
    if (data?.lessons) {
      for (const l of data.lessons) {
        ordered.push({ id: l.id, title: l.title, stageId: s.id, stageTitle: s.title });
      }
    }
  }
  return ordered;
}

export function renderStageView({ stageId, bundle, store, onProgressChange }) {
  const meta = (bundle.manifest.stages || []).find((s) => s.id === stageId);
  if (!meta) return null;

  const fullStage = bundle.loadedStages.get(stageId);
  const outline = (bundle.outlines || []).find((o) => o.id === stageId);
  const stage = fullStage || outline;
  if (!stage) return null;

  const prerequisites = getPrerequisiteData(stage, meta);

  const header = el(
    'header',
    { class: 'page-header' },
    renderBreadcrumbs([
      { label: 'Home', href: '#/' },
      { label: 'Curriculum', href: '#/curriculum' },
      { label: meta.id },
    ]),
    el(
      'div',
      { class: 'page-meta-row' },
      el('span', { class: 'badge badge-core', text: `Fast Track · ${meta.id}` }),
      el('span', {
        class: meta.ready ? 'badge badge-ready' : 'badge badge-optional',
        text: meta.ready ? 'Full v0.2 Stage' : 'Outline · Full lessons in v0.7',
      }),
      stage.estimatedScope ? el('span', { class: 'badge badge-optional', text: stage.estimatedScope }) : null,
    ),
    el('h1', { tabindex: '-1', text: `${meta.id}: ${stage.title}` }),
    el('p', { class: 'page-summary', text: stage.summary }),
    renderPrereqBar(prerequisites, bundle, store),
  );

  // Objectives + Essential Concepts + Postpone
  const topPanels = el(
    'div',
    { class: 'two-col-info' },
    el(
      'section',
      { class: 'info-panel' },
      el('h3', { text: 'Learning Objectives' }),
      el('ul', null, (stage.learningObjectives || []).map((o) => el('li', { text: o }))),
    ),
    el(
      'section',
      { class: 'info-panel' },
      el('h3', { text: 'Essential Concepts' }),
      el('ul', null, (stage.essentialConcepts || []).map((c) => el('li', { text: c }))),
    ),
  );

  const postpone = stage.whatCanBePostponed?.length
    ? el(
        'div',
        { class: 'callout callout-postpone reading-measure' },
        el('p', { class: 'callout-title', text: 'What You Can Postpone For Now' }),
        el('ul', null, stage.whatCanBePostponed.map((p) => el('li', { text: p }))),
      )
    : null;

  // Lesson list (for S01–S06 ready stages)
  let lessonsBlock = null;
  if (fullStage?.lessons?.length) {
    lessonsBlock = el(
      'section',
      { class: 'section-block reading-measure' },
      el('div', { class: 'section-header' }, el('h2', { text: 'Lessons (5-Step Active Flow)' })),
      el(
        'ul',
        { class: 'stage-lesson-list' },
        fullStage.lessons.map((lesson) => {
          const st = store.getLessonStatus(lesson.id);
          const badgeClass =
            st === 'completed' ? 'badge badge-ready' : st === 'not-started' ? 'badge badge-optional' : 'badge badge-progress';
          const badgeText = st.replace('-', ' ');
          return el(
            'li',
            { class: 'stage-lesson-card' },
            el(
              'div',
              null,
              el('span', { class: 'stage-id', text: lesson.id }),
              el('h3', { text: lesson.title }),
              el('p', { text: lesson.summary }),
            ),
            el(
              'div',
              { class: 'btn-row' },
              el('span', { class: badgeClass, text: badgeText }),
              el('a', { class: 'btn btn-primary btn-sm', href: `#/lesson/${lesson.id}`, text: 'Open lesson' }),
            ),
          );
        }),
      ),
    );
  } else {
    lessonsBlock = el(
      'div',
      { class: 'callout callout-note reading-measure' },
      el('p', { class: 'callout-title', text: 'Stage Outline Status (v0.2)' }),
      el('p', {
        text: 'This stage currently shows verified objectives, prerequisites, postpone boundaries, and official The Odin Project links. Full 5-step authored BuildLab lessons for S07–S14 are scheduled on the roadmap for v0.7 (see docs/CURRICULUM.md meanwhile).',
      }),
    );
  }

  // Stage-level Odin links (from verified odinCatalog)
  const odinLinks = (bundle.odinCatalog?.items || []).filter((item) => (item.stageIds || []).includes(meta.id));
  const odinSection = odinLinks.length
    ? el(
        'section',
        { class: 'section-block reading-measure' },
        el('div', { class: 'section-header' }, el('h2', { text: 'Companion Links — The Odin Project (External)' })),
        el(
          'ul',
          { class: 'resource-list' },
          odinLinks.map((item) =>
            el(
              'li',
              { class: 'resource-item' },
              externalLink(`${item.kind === 'project' ? 'Project: ' : ''}${item.title.replace(/^Project:\s*/, '')}`, item.url),
              el('span', { class: 'resource-source', text: `${item.path} · ${item.section}` }),
            ),
          ),
        ),
      )
    : null;

  // Stage-level Prev/Next
  const stages = bundle.manifest.stages || [];
  const idx = stages.findIndex((s) => s.id === meta.id);
  const pager = el(
    'nav',
    { class: 'pager-nav', 'aria-label': 'Stage navigation' },
    idx > 0
      ? el(
          'a',
          { class: 'pager-link', href: `#/stage/${stages[idx - 1].id}` },
          el('span', { class: 'pager-dir', text: '← Previous Stage' }),
          el('span', { class: 'pager-title', text: `${stages[idx - 1].id}: ${stages[idx - 1].title}` }),
        )
      : el('span'),
    idx >= 0 && idx < stages.length - 1
      ? el(
          'a',
          { class: 'pager-link', href: `#/stage/${stages[idx + 1].id}` },
          el('span', { class: 'pager-dir', text: 'Next Stage →' }),
          el('span', { class: 'pager-title', text: `${stages[idx + 1].id}: ${stages[idx + 1].title}` }),
        )
      : el('span'),
  );

  // Trigger unused warning guard cleanly
  void onProgressChange;

  return el('div', null, header, lessonsBlock, topPanels, postpone, odinSection, pager);
}

export function renderLessonView({ lessonId, bundle, store, onProgressChange }) {
  const stageId = lessonId.slice(0, 3);
  const stage = bundle.loadedStages.get(stageId);
  if (!stage) return null;

  const lesson = (stage.lessons || []).find((l) => l.id === lessonId);
  if (!lesson) return null;

  const statusSelect = el(
    'select',
    {
      id: 'lesson-status-select',
      class: 'select-input',
      onChange: (event) => {
        const next = event.target.value;
        store.setLessonStatus(lesson.id, next);
        announce(`Lesson ${lesson.id} marked as ${next.replace('-', ' ')}.`);
        if (onProgressChange) onProgressChange();
      },
    },
    ['not-started', 'started', 'practised', 'completed'].map((val) =>
      el('option', {
        value: val,
        selected: store.getLessonStatus(lesson.id) === val,
        text:
          val === 'not-started'
            ? 'Not started'
            : val.charAt(0).toUpperCase() + val.slice(1),
      }),
    ),
  );

  const storageWarning = store.getWarning();
  const header = el(
    'header',
    { class: 'page-header reading-measure' },
    renderBreadcrumbs([
      { label: 'Home', href: '#/' },
      { label: stage.id, href: `#/stage/${stage.id}` },
      { label: lesson.id },
    ]),
    el(
      'div',
      { class: 'page-meta-row' },
      el('span', { class: 'badge badge-core', text: lesson.id }),
      el('span', { class: 'badge badge-optional', text: stage.title }),
    ),
    el('h1', { tabindex: '-1', text: lesson.title }),
    el('p', { class: 'page-summary', text: lesson.summary }),
    renderPrereqBar(getPrerequisiteData(stage), bundle, store),
    el(
      'div',
      { class: 'progress-toolbar' },
      el('label', { for: 'lesson-status-select', text: 'Local status:' }),
      statusSelect,
      el('span', {
        class: storageWarning ? 'badge badge-warn' : 'loading-muted',
        text: storageWarning || 'Saved in localStorage on this device.',
      }),
    ),
  );

  // Jump links for the 5-step active learning loop
  const flowStrip = el(
    'ul',
    { class: 'flow-strip', 'aria-label': 'Lesson sections' },
    ['understand', 'experiment', 'build', 'verify', 'reflect'].map((step, i) =>
      el(
        'li',
        null,
        el('a', {
          href: `#step-${step}`,
          text: `${i + 1}. ${step.toUpperCase()}`,
          onClick: (event) => {
            event.preventDefault();
            const target = document.getElementById(`step-${step}`);
            if (target) {
              const sectionHeading = target.querySelector('h2');
              if (sectionHeading) {
                sectionHeading.setAttribute('tabindex', '-1');
                sectionHeading.focus({ preventScroll: true });
              }
              const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            }
          },
        }),
      ),
    ),
  );

  // 1. UNDERSTAND
  const understand = el(
    'section',
    { id: 'step-understand', class: 'step-section', tabindex: '-1' },
    el(
      'div',
      { class: 'step-heading' },
      el('span', { class: 'step-num', text: '01' }),
      el('h2', { text: 'Understand' }),
    ),
    (lesson.understand?.paragraphs || []).map((p) => el('p', { text: p })),
    renderVisualDiagram(lesson.understand?.visual),
    lesson.understand?.keyPoints?.length
      ? el('ul', null, lesson.understand.keyPoints.map((kp) => el('li', { text: kp })))
      : null,
    lesson.understand?.postpone?.length
      ? el(
          'div',
          { class: 'callout callout-postpone' },
          el('p', { class: 'callout-title', text: 'What you can safely postpone' }),
          el('ul', null, lesson.understand.postpone.map((item) => el('li', { text: item }))),
        )
      : null,
  );

  // 2. EXPERIMENT
  const exConfig = bundle.examples?.[lesson.id] || null;
  let sandboxInstance = null;
  if (exConfig?.sandbox) {
    sandboxInstance = createSandboxWidget(exConfig.sandbox);
  }

  const playgroundCards = getPlaygroundsByIds(
    exConfig ? exConfig.playgroundIds : (lesson.experiment?.recommendedPlayground ? [lesson.experiment.recommendedPlayground] : []),
  );

  const downloadsPanel = exConfig?.downloads?.length
    ? el(
        'div',
        { class: 'downloads-panel' },
        el('h3', { text: 'Downloadable Starter Files (Local Practice)' }),
        el(
          'ul',
          { class: 'downloads-list' },
          exConfig.downloads.map((file) =>
            el(
              'li',
              { class: 'downloads-item' },
              el('span', { class: 'loading-muted', text: file.note || '' }),
              el('a', {
                class: 'btn btn-sm',
                href: file.href,
                download: file.label,
                text: `Download ${file.label}`,
              }),
            ),
          ),
        ),
      )
    : null;

  const playgroundGrid = playgroundCards.length
    ? el(
        'div',
        null,
        el('h3', { text: 'External Playgrounds (Optional)' }),
        el(
          'div',
          { class: 'playground-grid' },
          playgroundCards.map((pg) =>
            el(
              'div',
              { class: 'playground-card' },
              el('strong', { text: pg.label }),
              el('p', { text: pg.bestFor }),
              el('p', { class: 'loading-muted', text: `${pg.multiFile} · ${pg.limits}` }),
              externalLink(`Open ${pg.label}`, pg.url, 'btn btn-sm'),
            ),
          ),
        ),
      )
    : null;

  const experiment = el(
    'section',
    { id: 'step-experiment', class: 'step-section', tabindex: '-1' },
    el(
      'div',
      { class: 'step-heading' },
      el('span', { class: 'step-num', text: '02' }),
      el('h2', { text: 'Experiment' }),
    ),
    el('p', { text: lesson.experiment?.intro || 'Copy and modify this working example in your editor or browser console.' }),
    renderInstructionGuide(lesson.experiment?.executionGuide, 'callout callout-note execution-guide'),
    sandboxInstance ? sandboxInstance.node : null,
    exConfig?.sandboxNote
      ? el(
          'div',
          { class: 'callout callout-note' },
          el('p', { class: 'callout-title', text: 'Why this exercise uses local files instead of the inline sandbox' }),
          el('p', { text: exConfig.sandboxNote }),
        )
      : null,
    (lesson.experiment?.examples || []).map((ex) => renderCodeExample(ex)),
    renderPathTrace(lesson.experiment?.pathTrace, lesson.experiment?.pathTracePrompt),
    downloadsPanel,
    playgroundGrid,
    lesson.experiment?.kind === 'console'
      ? el(
          'div',
          { class: 'callout callout-note' },
          el('p', { class: 'callout-title', text: 'Console experiment ≠ interactive browser project' }),
          el('p', { text: 'A console experiment runs JavaScript and prints messages in DevTools (or the isolated sandbox Console above). An interactive browser project combines HTML, CSS, and JavaScript to update visible page content and respond to events. The click-counter project is separate and should be left untouched.' }),
        )
      : null,
  );

  // 3. BUILD
  const buildExercises = (lesson.build?.exercises || []).map((ex) =>
    el(
      'article',
      { class: 'exercise-card' },
      el('h3', { text: ex.title }),
      el('p', { text: ex.prompt }),
      ex.inputNote
        ? el('div', { class: 'callout callout-note' },
            el('p', { class: 'callout-title', text: 'Where the input comes from' }),
            el('p', { text: ex.inputNote }),
          )
        : null,
      ex.environmentNote
        ? el('div', { class: 'callout callout-note' },
            el('p', { class: 'callout-title', text: 'Recommended learning environment' }),
            el('p', { text: ex.environmentNote }),
          )
        : null,
      ex.steps?.length ? el('ol', null, ex.steps.map((st) => el('li', { text: st }))) : null,
      ex.starterCode ? renderCodeExample({ title: 'Starter code — complete the TODOs', language: 'javascript', code: ex.starterCode }) : null,
      (ex.starterFiles || []).map((file) => renderCodeExample(file)),
      ex.promptAlternative
        ? el('div', { class: 'callout callout-note' },
            el('p', { class: 'callout-title', text: 'Optional prompt() input alternative' }),
            el('p', { text: ex.promptAlternative.note }),
            renderCodeExample({ title: 'Handle prompt cancellation safely', language: 'javascript', code: ex.promptAlternative.code }),
          )
        : null,
      (ex.hints || []).map((hint, idx) =>
        el(
          'details',
          { class: 'hint-box' },
          el('summary', { text: `Hint ${idx + 1}` }),
          el('p', { text: hint }),
        ),
      ),
    ),
  );
  const localServer = lesson.build?.localServer;
  const build = el(
    'section',
    { id: 'step-build', class: 'step-section', tabindex: '-1' },
    el(
      'div',
      { class: 'step-heading' },
      el('span', { class: 'step-num', text: '03' }),
      el('h2', { text: 'Build' }),
    ),
    lesson.build?.exercises?.[0]?.folderTree
      ? el('div', { class: 'folder-structure-before' },
          el('h3', { text: 'Create this folder structure first' }),
          renderCodeExample({ title: lesson.build.exercises[0].folderTreeTitle || 'Folder structure', language: 'text', code: lesson.build.exercises[0].folderTree }),
        )
      : null,
    buildExercises,
    localServer
      ? el('div', { class: 'local-server-guide' },
          el('h3', { text: localServer.title }),
          renderCodeExample({ title: 'Terminal commands', language: 'bash', code: localServer.command }),
          el('ol', null, (localServer.steps || []).map((step) => el('li', { text: step }))),
        )
      : null,
    lesson.build?.environmentNote
      ? el('div', { class: 'callout callout-note' },
          el('p', { class: 'callout-title', text: 'Recommended learning environment' }),
          el('p', { text: lesson.build.environmentNote }),
        )
      : null,
    lesson.build?.odinProjects?.length
      ? el(
          'div',
          { class: 'callout' },
          el('p', { class: 'callout-title', text: 'Related Official Project (The Odin Project — External)' }),
          el(
            'ul',
            null,
            lesson.build.odinProjects.map((op) =>
              el(
                'li',
                null,
                externalLink(op.title, op.url),
                op.extension ? el('span', { text: ` — BuildLab extension: ${op.extension}` }) : null,
              ),
            ),
          ),
        )
      : null,
  );

  // 4. VERIFY
  const checklist = el('ul', { class: 'checklist' });
  (lesson.verify?.criteria || []).forEach((text, idx) => {
    const checkId = `${lesson.id}-V${idx + 1}`;
    const checked = store.isExerciseChecked(checkId);
    const li = el('li', { class: checked ? 'checklist-item is-checked' : 'checklist-item' });
    const input = el('input', {
      type: 'checkbox',
      id: checkId,
      checked,
      onChange: (event) => {
        const isDone = event.target.checked;
        store.setExerciseChecked(checkId, isDone);
        li.className = isDone ? 'checklist-item is-checked' : 'checklist-item';
        announce(isDone ? 'Verification criterion checked.' : 'Verification criterion unchecked.');
      },
    });
    li.append(input, el('label', { for: checkId, text }));
    checklist.appendChild(li);
  });

  const verify = el(
    'section',
    { id: 'step-verify', class: 'step-section', tabindex: '-1' },
    el(
      'div',
      { class: 'step-heading' },
      el('span', { class: 'step-num', text: '04' }),
      el('h2', { text: 'Verify' }),
    ),
    el('p', { text: 'Check each item only after testing it yourself in a browser or terminal.' }),
    lesson.verify?.instructions?.length
      ? el('ol', { class: 'verification-instructions' }, lesson.verify.instructions.map((instruction) => el('li', { text: instruction })))
      : null,
    checklist,
    lesson.verify?.commonMistakes?.length
      ? el(
          'div',
          { class: 'callout callout-warn' },
          el('p', { class: 'callout-title', text: 'Common Mistakes to Watch For' }),
          el('ul', null, lesson.verify.commonMistakes.map((m) => el('li', { text: m }))),
        )
      : null,
  );

  // 5. REFLECT
  const reflect = el(
    'section',
    { id: 'step-reflect', class: 'step-section', tabindex: '-1' },
    el(
      'div',
      { class: 'step-heading' },
      el('span', { class: 'step-num', text: '05' }),
      el('h2', { text: 'Reflect' }),
    ),
    el('p', { text: 'Answer these in your own words (paper, notebook, or local text file). Explaining exposes fuzzy spots immediately.' }),
    el('ol', null, (lesson.reflect?.questions || []).map((q) => el('li', { text: q }))),
    lesson.externalResources?.length
      ? el(
          'div',
          null,
          el('h3', { text: 'Official Companion & Deeper Reading (External)' }),
          el(
            'ul',
            { class: 'resource-list' },
            lesson.externalResources.map((r) =>
              el(
                'li',
                { class: 'resource-item' },
                externalLink(r.title, r.url),
                el('span', { class: 'resource-source', text: r.source || 'External resource' }),
              ),
            ),
          ),
        )
      : null,
  );

  // Prev/Next across all authored lessons
  const all = getAllOrderedLessons(bundle);
  const idx = all.findIndex((item) => item.id === lesson.id);
  const pager = el(
    'nav',
    { class: 'pager-nav', 'aria-label': 'Lesson navigation' },
    idx > 0
      ? el(
          'a',
          { class: 'pager-link', href: `#/lesson/${all[idx - 1].id}` },
          el('span', { class: 'pager-dir', text: `← Previous (${all[idx - 1].stageId})` }),
          el('span', { class: 'pager-title', text: all[idx - 1].title }),
        )
      : el(
          'a',
          { class: 'pager-link', href: `#/stage/${stage.id}` },
          el('span', { class: 'pager-dir', text: '← Back to Stage' }),
          el('span', { class: 'pager-title', text: `${stage.id}: ${stage.title}` }),
        ),
    idx >= 0 && idx < all.length - 1
      ? el(
          'a',
          { class: 'pager-link', href: `#/lesson/${all[idx + 1].id}` },
          el('span', { class: 'pager-dir', text: `Next (${all[idx + 1].stageId}) →` }),
          el('span', { class: 'pager-title', text: all[idx + 1].title }),
        )
      : el(
          'a',
          { class: 'pager-link', href: '#/stage/S07' },
          el('span', { class: 'pager-dir', text: 'Continue to Outline →' }),
          el('span', { class: 'pager-title', text: 'S07: Forms and Browser APIs' }),
        ),
  );

  const article = el('article', null, header, flowStrip, understand, experiment, build, verify, reflect, pager);
  return {
    node: article,
    dispose: () => {
      if (sandboxInstance) sandboxInstance.dispose();
    },
  };
}
