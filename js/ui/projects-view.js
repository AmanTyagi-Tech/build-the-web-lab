// BuildLab — Filterable Odin Project & BuildLab Extension Catalogue (MIT License)

import { el, clear, externalLink, announce } from '../utils/dom.js';
import { filterProjects } from '../search.js';
import { renderBreadcrumbs } from './nav.js';

export function renderProjectsView({ bundle }) {
  const filters = {
    query: '',
    path: 'all',
    difficulty: 'all',
    status: 'all',
  };

  const uniquePaths = Array.from(new Set((bundle.projects || []).map((p) => p.path)));

  const qInput = el('input', {
    id: 'prj-filter-query',
    type: 'search',
    class: 'search-input',
    placeholder: 'e.g. Calculator, Grid, Fetch…',
  });

  const pathSelect = el(
    'select',
    { id: 'prj-filter-path', class: 'select-input' },
    el('option', { value: 'all', text: 'All paths' }),
    uniquePaths.map((p) => el('option', { value: p, text: p })),
  );

  const diffSelect = el(
    'select',
    { id: 'prj-filter-diff', class: 'select-input' },
    [
      ['all', 'All difficulties'],
      ['beginner', 'Beginner'],
      ['intermediate', 'Intermediate'],
      ['advanced', 'Advanced'],
    ].map(([val, label]) => el('option', { value: val, text: label })),
  );

  const statusSelect = el(
    'select',
    { id: 'prj-filter-status', class: 'select-input' },
    [
      ['all', 'All statuses'],
      ['required', 'Required (Core)'],
      ['recommended', 'Recommended'],
      ['optional', 'Optional / Extended'],
    ].map(([val, label]) => el('option', { value: val, text: label })),
  );

  const summaryText = el('span', { role: 'status', 'aria-live': 'polite' });
  const tbody = el('tbody');

  function refresh() {
    const matches = filterProjects(bundle.projects, filters);
    summaryText.textContent = `Showing ${matches.length} of ${bundle.projects.length} catalogued projects`;
    clear(tbody);

    if (matches.length === 0) {
      tbody.appendChild(
        el(
          'tr',
          null,
          el('td', {
            colspan: '5',
            class: 'loading-muted',
            text: 'No projects match these filters. Try clearing one or more filters.',
          }),
        ),
      );
      return;
    }

    for (const p of matches) {
      const statusBadgeClass =
        p.statusKey === 'required'
          ? 'badge badge-core'
          : p.statusKey === 'recommended'
            ? 'badge badge-ready'
            : 'badge badge-optional';

      tbody.appendChild(
        el(
          'tr',
          null,
          el(
            'td',
            null,
            el('span', { class: 'stage-id', text: p.id }),
            el('div', null, externalLink(p.title, p.url)),
            el('div', { class: 'loading-muted', text: `Path: ${p.path}` }),
          ),
          el(
            'td',
            null,
            el('span', { class: statusBadgeClass, text: p.statusLabel }),
            el('div', { class: 'loading-muted', text: p.difficulty }),
          ),
          el(
            'td',
            null,
            el('div', { text: (p.technologies || []).join(', ') }),
            el('div', { class: 'loading-muted', text: `BuildLab: ${(p.stageIds || []).join(', ')}` }),
          ),
          el('td', { text: p.skills }),
          el('td', { text: p.extension }),
        ),
      );
    }
  }

  qInput.addEventListener('input', () => {
    filters.query = qInput.value;
    refresh();
  });
  pathSelect.addEventListener('change', () => {
    filters.path = pathSelect.value;
    refresh();
  });
  diffSelect.addEventListener('change', () => {
    filters.difficulty = diffSelect.value;
    refresh();
  });
  statusSelect.addEventListener('change', () => {
    filters.status = statusSelect.value;
    refresh();
  });

  const resetBtn = el('button', {
    class: 'btn btn-sm',
    type: 'button',
    text: 'Clear filters',
    onClick: () => {
      filters.query = '';
      filters.path = 'all';
      filters.difficulty = 'all';
      filters.status = 'all';
      qInput.value = '';
      pathSelect.value = 'all';
      diffSelect.value = 'all';
      statusSelect.value = 'all';
      refresh();
      announce('Project filters cleared.');
    },
  });

  refresh();

  const header = el(
    'header',
    { class: 'page-header' },
    renderBreadcrumbs([{ label: 'Home', href: '#/' }, { label: 'Projects & Odin Catalogue' }]),
    el('h1', { tabindex: '-1', text: 'Projects & Odin Assignment Catalogue' }),
    el('p', {
      class: 'page-summary',
      text: 'Verified official project links from The Odin Project (external resource, CC BY-NC-SA 4.0) paired with original BuildLab extension challenges. Zero assignment descriptions are copied here.',
    }),
  );

  const filterBar = el(
    'div',
    { class: 'filter-bar', role: 'search', 'aria-label': 'Filter projects' },
    el('div', { class: 'field' }, el('label', { for: 'prj-filter-query', text: 'Search' }), qInput),
    el('div', { class: 'field' }, el('label', { for: 'prj-filter-path', text: 'Odin Path' }), pathSelect),
    el('div', { class: 'field' }, el('label', { for: 'prj-filter-diff', text: 'Difficulty' }), diffSelect),
    el('div', { class: 'field' }, el('label', { for: 'prj-filter-status', text: 'Status' }), statusSelect),
  );

  const tableSection = el(
    'section',
    { class: 'section-block' },
    el('div', { class: 'filter-summary' }, summaryText, resetBtn),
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
            el('th', { text: 'Official Project (External)' }),
            el('th', { text: 'Status / Level' }),
            el('th', { text: 'Tech & Stage' }),
            el('th', { text: 'Skills Demonstrated' }),
            el('th', { text: 'Original BuildLab Extension' }),
          ),
        ),
        tbody,
      ),
    ),
  );

  const optSection = el(
    'section',
    { class: 'section-block' },
    el('div', { class: 'section-header' }, el('h2', { text: 'Advanced / Optional Full-Stack Courses' })),
    el('p', {
      class: 'loading-muted',
      text: 'These courses require Node.js, frameworks, or server databases and are optional extensions beyond BuildLab’s core browser path.',
    }),
    el(
      'div',
      { class: 'two-col-info' },
      (bundle.optionalCourses || []).map((course) =>
        el(
          'div',
          { class: 'info-panel' },
          el('h3', null, externalLink(`${course.title} (${course.track})`, course.url)),
          el('p', { class: 'loading-muted', text: course.note }),
          el(
            'ul',
            null,
            (course.projects || []).map((pr) => el('li', null, externalLink(pr.title, pr.url))),
          ),
        ),
      ),
    ),
  );

  return el('div', null, header, filterBar, tableSection, optSection);
}
