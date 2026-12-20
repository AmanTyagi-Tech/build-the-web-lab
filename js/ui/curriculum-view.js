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

function getStagePrerequisites(stageMeta, bundle) {
  const detail = bundle.loadedStages.get(stageMeta.id) || (bundle.outlines || []).find((item) => item.id === stageMeta.id);
  return {
    required: detail?.prerequisites?.required || stageMeta.prereqs || [],
    recommended: detail?.prerequisites?.recommended || stageMeta.recommendedPrereqs || [],
  };
}

function buildPrerequisiteSvg(bundle, store) {
  const svg = svgEl('svg', {
    viewBox: '0 0 900 280',
    role: 'group',
    'aria-label': 'Interactive BuildLab prerequisite map. Solid arrows are required foundations; dashed arrows are recommended context.',
  });
  svg.appendChild(svgEl('title', {}, 'Fast Track required and recommended learning relationships'));

  const defs = svgEl('defs');
  const requiredMarker = svgEl('marker', {
    id: 'bl-arrow-required', viewBox: '0 0 10 10', refX: '8.5', refY: '5',
    markerWidth: '5.5', markerHeight: '5.5', orient: 'auto-start-reverse',
  });
  requiredMarker.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'var(--accent)' }));
  const recommendedMarker = svgEl('marker', {
    id: 'bl-arrow-recommended', viewBox: '0 0 10 10', refX: '8.5', refY: '5',
    markerWidth: '5.5', markerHeight: '5.5', orient: 'auto-start-reverse',
  });
  recommendedMarker.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'var(--status-progress)' }));
  defs.append(requiredMarker, recommendedMarker);
  svg.appendChild(defs);

  const stageReady = new Map((bundle.manifest.stages || []).map((s) => [s.id, Boolean(s.ready)]));
  const stageDone = new Map();
  for (const s of bundle.manifest.stages || []) {
    const data = bundle.loadedStages.get(s.id);
    const ids = (data?.lessons || []).map((l) => l.id);
    stageDone.set(s.id, Boolean(s.ready && ids.length > 0 && store.isStageCompleted(ids)));
  }

  // Spread columns cleanly to reduce visual clutter across skip edges
  const nodes = [
    { id: 'S01', label: 'Start / Git', x: 16, y: 112 },
    { id: 'S02', label: 'HTML', x: 140, y: 38 },
    { id: 'S03', label: 'CSS', x: 266, y: 38 },
    { id: 'S04', label: 'Layout', x: 392, y: 38 },
    { id: 'S05', label: 'JS Basics', x: 140, y: 184 },
    { id: 'S06', label: 'DOM/Events', x: 266, y: 184 },
    { id: 'S07', label: 'Forms/APIs', x: 520, y: 80 },
    { id: 'S08', label: 'Storage/JSON', x: 392, y: 184 },
    { id: 'S09', label: 'Async/Fetch', x: 520, y: 184 },
    { id: 'S10', label: 'Modules', x: 520, y: 234 },
    { id: 'S11', label: 'Debug/Test', x: 650, y: 206 },
    { id: 'S12', label: 'Git/GitHub', x: 650, y: 128 },
    { id: 'S13', label: 'A11y/Sec', x: 650, y: 38 },
    { id: 'S14', label: 'Deploy', x: 786, y: 88 },
  ];
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const width = 94;
  const height = 36;
  const requiredEdges = [];
  const recommendedEdges = [];

  for (const stage of bundle.manifest.stages || []) {
    const prerequisites = getStagePrerequisites(stage, bundle);
    for (const id of prerequisites.required) requiredEdges.push([id, stage.id]);
    for (const id of prerequisites.recommended) recommendedEdges.push([id, stage.id]);
  }

  function buildCurve(a, b) {
    // Same-column downward edge (e.g., S03 -> S06): connect bottom center to top center
    if (Math.abs(a.x - b.x) < 20) {
      const x1 = a.x + width / 2;
      const y1 = a.y + height;
      const x2 = b.x + width / 2;
      const y2 = b.y - 2;
      return `M ${x1} ${y1} L ${x2} ${y2}`;
    }
    const x1 = a.x + width;
    const y1 = a.y + height / 2;
    const x2 = b.x - 2;
    const y2 = b.y + height / 2;
    const dx = x2 - x1;
    // Long skip edges arc gently around adjacent rows so lines stay legible
    const bow = dx > 180 ? (y2 <= y1 ? -26 : 24) : 0;
    const cx1 = x1 + Math.max(24, dx * 0.42);
    const cx2 = x2 - Math.max(24, dx * 0.42);
    return `M ${x1} ${y1} C ${cx1} ${y1 + bow}, ${cx2} ${y2 + bow}, ${x2} ${y2}`;
  }

  function appendEdges(edges, kind) {
    const group = svgEl('g', {
      class: `graph-edges graph-edges-${kind}`,
      fill: 'none',
      stroke: kind === 'required' ? 'var(--accent)' : 'var(--status-progress)',
      opacity: kind === 'required' ? '0.45' : '0.72',
      'stroke-width': kind === 'required' ? '1.35' : '1.4',
      'stroke-dasharray': kind === 'recommended' ? '5 4' : 'none',
    });
    for (const [from, to] of edges) {
      const a = byId[from];
      const b = byId[to];
      if (!a || !b) continue;
      group.appendChild(svgEl('path', {
        d: buildCurve(a, b),
        'marker-end': `url(#bl-arrow-${kind})`,
      }));
    }
    svg.appendChild(group);
  }

  appendEdges(recommendedEdges, 'recommended');
  appendEdges(requiredEdges, 'required');

  for (const node of nodes) {
    const ready = stageReady.get(node.id) || false;
    const done = stageDone.get(node.id) || false;
    const meta = (bundle.manifest.stages || []).find((stage) => stage.id === node.id);
    const stateLabel = done ? ', completed' : ready ? ', full lessons available' : ', outline only';
    const link = svgEl('a', {
      href: `#/stage/${node.id}`,
      'aria-label': `${node.id}: ${meta?.title || node.label}${stateLabel}`,
      tabindex: '0',
    });
    link.appendChild(svgEl('rect', {
      x: node.x, y: node.y, width, height, rx: 4,
      fill: done ? 'var(--status-done-soft)' : ready ? 'var(--accent-soft)' : 'var(--bg-inset)',
      stroke: done ? 'var(--status-done)' : ready ? 'var(--accent)' : 'var(--border-strong)',
      'stroke-width': ready || done ? '1.6' : '1.2',
      'stroke-dasharray': ready || done ? 'none' : '4 2',
    }));
    link.appendChild(svgEl('text', {
      x: node.x + width / 2, y: node.y + 14, 'text-anchor': 'middle',
      'font-family': 'var(--font-mono)', 'font-size': '10', 'font-weight': '700',
      fill: done ? 'var(--status-done)' : ready ? 'var(--accent)' : 'var(--ink-muted)',
    }, done ? `✓ ${node.id}` : node.id));
    link.appendChild(svgEl('text', {
      x: node.x + width / 2, y: node.y + 28, 'text-anchor': 'middle',
      'font-family': 'var(--font-sans)', 'font-size': '10.5', fill: 'var(--ink-primary)',
    }, node.label));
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
      buildPrerequisiteSvg(bundle, store),
      el(
        'div',
        { class: 'graph-legend' },
        el('span', { class: 'graph-legend-item', text: 'Solid teal arrow: required foundation (guides order, never locks navigation).' }),
        el('span', { class: 'graph-legend-item', text: 'Dashed amber arrow: recommended background; useful but optional.' }),
        el('span', { class: 'graph-legend-item', text: 'Green node (✓): all authored lessons completed. Teal solid: available (S01–S06). Dashed: outline only (S07–S14).' }),
        el('span', { class: 'graph-legend-item', text: 'Select any node to open its stage.' }),
      ),
    ),
    el('p', {
      class: 'loading-muted',
      text: 'Required edges come from the curriculum prerequisites; recommended edges are shown separately. These guide learning order only: BuildLab never blocks navigation or disables a lesson.',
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
        const data = bundle.loadedStages.get(s.id) || (bundle.outlines || []).find((item) => item.id === s.id);
        const lessonIds = (data?.lessons || []).map((l) => l.id);
        const done = lessonIds.filter((id) => store.getLessonStatus(id) === 'completed').length;
        const started = lessonIds.filter((id) => {
          const st = store.getLessonStatus(id);
          return st === 'started' || st === 'practised';
        }).length;
        const stageComplete = s.ready && lessonIds.length > 0 && done === lessonIds.length;
        const badgeText = !s.ready
          ? 'Outline only'
          : stageComplete
            ? `Completed · ${done}/${lessonIds.length}`
            : started > 0
              ? `In progress · ${done}/${lessonIds.length}`
              : `Available · ${done}/${lessonIds.length} complete`;
        const badgeClass = !s.ready
          ? 'badge badge-optional'
          : stageComplete
            ? 'badge badge-ready'
            : started > 0
              ? 'badge badge-progress'
              : 'badge badge-core';
        const prerequisites = getStagePrerequisites(s, bundle);
        return el(
          'a',
          { class: 'stage-card', href: `#/stage/${s.id}` },
          el(
            'div',
            { class: 'stage-card-top' },
            el('span', { class: 'stage-id', text: s.id }),
            el('span', {
              class: badgeClass,
              text: badgeText,
            }),
          ),
          el('h3', { text: s.title }),
          el('p', { text: s.summary }),
          el(
            'div',
            { class: 'stage-card-meta' },
            el('span', { text: prerequisites.required.length ? `Required: ${prerequisites.required.join(', ')}` : 'Required: None' }),
            prerequisites.recommended.length
              ? el('span', { class: 'recommended-meta', text: `Recommended: ${prerequisites.recommended.join(', ')}` })
              : null,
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
              el('td', { text: t.prereqs.length ? `Recommended: ${t.prereqs.join(', ')}` : 'None listed' }),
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
          el('span', { class: 'prereq-label', text: 'Recommended background:' }),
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
          el('div', { class: 'stage-card-meta' }, el('span', { text: `Recommended background: ${t.prereqs.join(', ')}` })),
        ),
      ),
    ),
  );
}
