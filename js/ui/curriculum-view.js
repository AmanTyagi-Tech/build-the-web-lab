// BuildLab — Curriculum Overview, Extended Tracks & SVG Prerequisite Map (MIT License)

import { el, externalLink } from '../utils/dom.js';
import { renderBreadcrumbs } from './nav.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = text;
  return node;
}

function buildPrerequisiteSvg() {
  const svg = svgEl('svg', {
    viewBox: '0 0 860 250',
    role: 'img',
    'aria-label': 'BuildLab Fast Track prerequisite dependency map from S01 through S14',
  });

  // Arrowhead marker
  const defs = svgEl('defs');
  const marker = svgEl('marker', {
    id: 'bl-arrow',
    viewBox: '0 0 10 10',
    refX: '9',
    refY: '5',
    markerWidth: '6',
    markerHeight: '6',
    orient: 'auto-start-reverse',
  });
  marker.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'currentColor' }));
  defs.appendChild(marker);
  svg.appendChild(defs);

  const nodes = [
    { id: 'S01', label: 'Start / Git', x: 14, y: 98, ready: true },
    { id: 'S02', label: 'HTML', x: 124, y: 34, ready: true },
    { id: 'S03', label: 'CSS', x: 234, y: 34, ready: true },
    { id: 'S04', label: 'Layout', x: 344, y: 34, ready: true },
    { id: 'S05', label: 'JS Basics', x: 124, y: 158, ready: true },
    { id: 'S06', label: 'DOM/Events', x: 234, y: 158, ready: true },
    { id: 'S07', label: 'Forms/APIs', x: 454, y: 66, ready: false },
    { id: 'S08', label: 'Storage/JSON', x: 344, y: 158, ready: false },
    { id: 'S09', label: 'Async/Fetch', x: 454, y: 158, ready: false },
    { id: 'S10', label: 'Modules', x: 454, y: 206, ready: false },
    { id: 'S11', label: 'Debug/Test', x: 584, y: 184, ready: false },
    { id: 'S12', label: 'Git/GitHub', x: 584, y: 112, ready: false },
    { id: 'S13', label: 'A11y/Sec', x: 584, y: 34, ready: false },
    { id: 'S14', label: 'Deploy', x: 724, y: 74, ready: false },
  ];

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const w = 88;
  const h = 38;

  const edges = [
    ['S01', 'S02'], ['S02', 'S03'], ['S03', 'S04'],
    ['S01', 'S05'], ['S02', 'S06'], ['S05', 'S06'],
    ['S04', 'S07'], ['S06', 'S07'],
    ['S06', 'S08'], ['S08', 'S09'], ['S08', 'S10'],
    ['S06', 'S11'], ['S01', 'S12'],
    ['S04', 'S13'], ['S07', 'S13'],
    ['S13', 'S14'], ['S12', 'S14'],
  ];

  const edgeGroup = svgEl('g', { stroke: 'currentColor', opacity: '0.45', fill: 'none', 'stroke-width': '1.4' });
  for (const [from, to] of edges) {
    const a = byId[from];
    const b = byId[to];
    edgeGroup.appendChild(
      svgEl('line', {
        x1: a.x + w,
        y1: a.y + h / 2,
        x2: b.x - 2,
        y2: b.y + h / 2,
        'marker-end': 'url(#bl-arrow)',
      }),
    );
  }
  svg.appendChild(edgeGroup);

  for (const n of nodes) {
    const link = svgEl('a', { href: `#/stage/${n.id}` });
    link.appendChild(
      svgEl('rect', {
        x: n.x,
        y: n.y,
        width: w,
        height: h,
        rx: 4,
        fill: n.ready ? 'var(--accent-soft)' : 'var(--bg-inset)',
        stroke: n.ready ? 'var(--accent)' : 'var(--border-strong)',
        'stroke-width': n.ready ? '1.6' : '1.2',
        'stroke-dasharray': n.ready ? 'none' : '4 2',
      }),
    );
    link.appendChild(
      svgEl(
        'text',
        {
          x: n.x + w / 2,
          y: n.y + 15,
          'text-anchor': 'middle',
          'font-family': 'var(--font-mono)',
          'font-size': '10',
          'font-weight': '700',
          fill: n.ready ? 'var(--accent)' : 'var(--ink-muted)',
        },
        n.id,
      ),
    );
    link.appendChild(
      svgEl(
        'text',
        {
          x: n.x + w / 2,
          y: n.y + 29,
          'text-anchor': 'middle',
          'font-family': 'var(--font-sans)',
          'font-size': '10.5',
          fill: 'var(--ink-primary)',
        },
        n.label,
      ),
    );
    svg.appendChild(link);
  }

  return svg;
}

export function renderCurriculumView({ bundle, store }) {
  const header = el(
    'header',
    { class: 'page-header' },
    renderBreadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Curriculum & Map' }]),
    el('h1', { tabindex: '-1', text: 'Curriculum & Prerequisite Map' }),
    el('p', {
      class: 'page-summary',
      text: 'Mode A (Fast Track, S01–S14) focuses on the minimum essential skills for building real browser applications. Mode B (Extended Learning, E01–E07) branches deeper without blocking your core path.',
    }),
  );

  const mapSection = el(
    'section',
    { class: 'section-block' },
    el('div', { class: 'section-header' }, el('h2', { text: 'Interactive Dependency Overview (Non-Blocking)' })),
    el(
      'div',
      { class: 'graph-wrap' },
      buildPrerequisiteSvg(),
      el(
        'div',
        { class: 'graph-legend' },
        el('span', { text: 'Solid teal border: Full v0.2 content ready (S01–S06).' }),
        el('span', { text: 'Dashed border: Outlined with Odin links; full lessons scheduled for v0.7 (S07–S14).' }),
        el('span', { text: 'Click any node to jump straight to that stage.' }),
      ),
    ),
    el('p', {
      class: 'loading-muted',
      text: 'Full matrix including Git thread, sub-skill chains, and optional edges lives in docs/PREREQUISITES.md. BuildLab never locks lessons behind prerequisite checkboxes.',
    }),
  );

  const stageGrid = el(
    'section',
    { class: 'section-block' },
    el('div', { class: 'section-header' }, el('h2', { text: 'Mode A — Fast Track (S01–S14)' })),
    el(
      'div',
      { class: 'stage-grid' },
      (bundle.manifest.stages || []).map((s) => {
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
              class: s.ready ? 'badge badge-ready' : 'badge badge-optional',
              text: s.ready ? `Ready · ${done}/${lessonIds.length}` : 'Outline',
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

  const extSection = el(
    'section',
    { class: 'section-block' },
    el(
      'div',
      { class: 'section-header' },
      el('h2', { text: 'Mode B — Extended Learning (E01–E07)' }),
      el('a', { href: '#/extended', text: 'Open extended tracks' }),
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
          el(
            'tr',
            null,
            el('th', { text: 'Track' }),
            el('th', { text: 'Title' }),
            el('th', { text: 'Environment' }),
            el('th', { text: 'Prereqs' }),
          ),
        ),
        el(
          'tbody',
          null,
          (bundle.extended || []).map((t) =>
            el(
              'tr',
              null,
              el('td', null, el('a', { class: 'stage-id', href: `#/extended/${t.id}`, text: t.id })),
              el('td', { text: t.title }),
              el(
                'td',
                null,
                el('span', {
                  class: t.advancedOptional ? 'badge badge-warn' : 'badge badge-optional',
                  text: t.environment,
                }),
              ),
              el('td', { text: t.prereqs.join(', ') }),
            ),
          ),
        ),
      ),
    ),
  );

  return el('div', null, header, mapSection, stageGrid, extSection);
}

export function renderExtendedView({ bundle, trackId }) {
  if (trackId) {
    const track = (bundle.extended || []).find((t) => t.id === trackId);
    if (!track) return null;

    return el(
      'div',
      { class: 'reading-measure' },
      el(
        'header',
        { class: 'page-header' },
        renderBreadcrumbs([
          { label: 'Home', href: '#/' },
          { label: 'Extended Learning', href: '#/extended' },
          { label: track.id },
        ]),
        el(
          'div',
          { class: 'page-meta-row' },
          el('span', { class: 'badge badge-optional', text: track.id }),
          el('span', {
            class: track.advancedOptional ? 'badge badge-warn' : 'badge badge-core',
            text: track.environment,
          }),
        ),
        el('h1', { tabindex: '-1', text: `${track.id}: ${track.title}` }),
        el('p', { class: 'page-summary', text: track.summary }),
        el(
          'div',
          { class: 'prereq-bar' },
          el('span', { class: 'prereq-label', text: 'Recommended Prereqs:' }),
          track.prereqs.map((pid) =>
            el('a', {
              class: 'prereq-chip',
              href: pid.startsWith('S') ? `#/stage/${pid}` : `#/extended/${pid}`,
              text: pid,
            }),
          ),
        ),
      ),
      track.note
        ? el(
            'div',
            { class: 'callout callout-note' },
            el('p', { class: 'callout-title', text: 'Why this track is optional' }),
            el('p', { text: track.note }),
          )
        : null,
      el(
        'section',
        { class: 'section-block' },
        el('h2', { text: 'Focus Topics' }),
        el('ul', null, (track.topics || []).map((topic) => el('li', { text: topic }))),
      ),
      el(
        'section',
        { class: 'section-block' },
        el('h2', { text: 'Official External Resources (The Odin Project)' }),
        el(
          'ul',
          { class: 'resource-list' },
          (track.resources || []).map((res) =>
            el(
              'li',
              { class: 'resource-item' },
              externalLink(res.title, res.url),
              el('span', { class: 'resource-source', text: res.kind || 'External · TOP (CC BY-NC-SA 4.0)' }),
            ),
          ),
        ),
      ),
      el(
        'div',
        { class: 'btn-row' },
        el('a', { class: 'btn', href: '#/extended', text: 'All Extended Tracks' }),
        el('a', { class: 'btn', href: '#/projects', text: 'Filter Related Projects' }),
      ),
    );
  }

  return el(
    'div',
    null,
    el(
      'header',
      { class: 'page-header' },
      renderBreadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Extended Learning' }]),
      el('h1', { tabindex: '-1', text: 'Mode B — Extended Learning (E01–E07)' }),
      el('p', {
        class: 'page-summary',
        text: 'Optional tracks for going deeper after Fast Track foundations. Topics requiring Node.js, bundlers, frameworks, or backend databases are clearly marked as optional/advanced rather than mandatory.',
      }),
    ),
    el(
      'div',
      { class: 'stage-grid' },
      (bundle.extended || []).map((t) =>
        el(
          'a',
          { class: 'stage-card', href: `#/extended/${t.id}` },
          el(
            'div',
            { class: 'stage-card-top' },
            el('span', { class: 'stage-id', text: t.id }),
            el('span', {
              class: t.advancedOptional ? 'badge badge-warn' : 'badge badge-optional',
              text: t.environment,
            }),
          ),
          el('h3', { text: t.title }),
          el('p', { text: t.summary }),
          el('div', { class: 'stage-card-meta' }, el('span', { text: `Prereqs: ${t.prereqs.join(', ')}` })),
        ),
      ),
    ),
  );
}
