// BuildLab — Sidebar Navigation, Mobile Drawer, Breadcrumbs & Search Popover (MIT License)

import { el, clear, announce } from '../utils/dom.js';
import { searchIndex } from '../search.js';

export function renderSidebar(container, { route, bundle, store, onNavigate }) {
  clear(container);

  const overviewItems = [
    { label: 'Home', href: '#/', active: route.view === 'home' },
    { label: 'Curriculum & Map', href: '#/curriculum', active: route.view === 'curriculum' },
    { label: 'Projects & Odin', href: '#/projects', active: route.view === 'projects' },
    { label: 'Extended Learning', href: '#/extended', active: route.view === 'extended' && !route.id },
    { label: 'About & Licensing', href: '#/about', active: route.view === 'about' },
  ];

  const overviewGroup = el(
    'div',
    { class: 'nav-group' },
    el('p', { class: 'nav-group-label', text: 'Workspace' }),
    el(
      'ul',
      { class: 'nav-list' },
      overviewItems.map((item) =>
        el(
          'li',
          null,
          el(
            'a',
            {
              class: 'nav-link',
              href: item.href,
              'aria-current': item.active ? 'page' : false,
              onClick: onNavigate,
            },
            el('span', { class: 'nav-text', text: item.label }),
          ),
        ),
      ),
    ),
  );

  // Mode A: Fast Track (S01–S14)
  const fastList = el('ul', { class: 'nav-list' });
  for (const s of bundle.manifest.stages || []) {
    const stageData = bundle.loadedStages.get(s.id);
    const lessonIds = (stageData?.lessons || []).map((l) => l.id);
    const stageDone = s.ready && store.isStageCompleted(lessonIds);
    const stageStarted = s.ready && lessonIds.some((id) => store.getLessonStatus(id) !== 'not-started');

    const dotClass = !s.ready
      ? 'nav-dot is-outline'
      : stageDone
        ? 'nav-dot is-done'
        : stageStarted
          ? 'nav-dot is-started'
          : 'nav-dot';

    const dotLabel = !s.ready
      ? 'outline'
      : stageDone
        ? 'completed'
        : stageStarted
          ? 'in progress'
          : 'not started';

    const isStageActive = route.view === 'stage' && route.id === s.id;
    const isParentOfLesson = route.view === 'lesson' && route.stageId === s.id;

    const li = el(
      'li',
      null,
      el(
        'a',
        {
          class: 'nav-link',
          href: `#/stage/${s.id}`,
          'aria-current': isStageActive ? 'page' : false,
          onClick: onNavigate,
        },
        el('span', { class: dotClass, 'aria-label': dotLabel, role: 'img' }),
        el('span', { class: 'nav-code', text: s.id }),
        el('span', { class: 'nav-text', text: s.shortTitle || s.title }),
      ),
    );

    if (s.ready && (isStageActive || isParentOfLesson) && stageData?.lessons?.length) {
      const subUl = el('ul', { class: 'nav-sub-list' });
      for (const lesson of stageData.lessons) {
        const active = route.view === 'lesson' && route.id === lesson.id;
        subUl.appendChild(
          el(
            'li',
            null,
            el('a', {
              class: 'nav-sub-link',
              href: `#/lesson/${lesson.id}`,
              'aria-current': active ? 'page' : false,
              text: lesson.title,
              onClick: onNavigate,
            }),
          ),
        );
      }
      li.appendChild(subUl);
    }

    fastList.appendChild(li);
  }

  const fastGroup = el(
    'div',
    { class: 'nav-group' },
    el('p', { class: 'nav-group-label', text: 'Mode A · Fast Track' }),
    fastList,
  );

  // Mode B: Extended Learning (E01–E07)
  const extList = el('ul', { class: 'nav-list' });
  for (const track of bundle.extended || []) {
    const active = route.view === 'extended' && route.id === track.id;
    extList.appendChild(
      el(
        'li',
        null,
        el(
          'a',
          {
            class: 'nav-link',
            href: `#/extended/${track.id}`,
            'aria-current': active ? 'page' : false,
            onClick: onNavigate,
          },
          el('span', { class: 'nav-code', text: track.id }),
          el('span', { class: 'nav-text', text: track.shortTitle || track.title }),
        ),
      ),
    );
  }

  const extGroup = el(
    'div',
    { class: 'nav-group' },
    el('p', { class: 'nav-group-label', text: 'Mode B · Extended (Opt.)' }),
    extList,
  );

  container.append(overviewGroup, fastGroup, extGroup);
}

export function renderBreadcrumbs(items) {
  const nav = el('nav', { class: 'breadcrumbs', 'aria-label': 'Breadcrumb' });
  items.forEach((item, idx) => {
    if (idx > 0) nav.appendChild(el('span', { 'aria-hidden': 'true', text: '/' }));
    if (item.href && idx < items.length - 1) {
      nav.appendChild(el('a', { href: item.href, text: item.label }));
    } else {
      nav.appendChild(el('span', { text: item.label }));
    }
  });
  return nav;
}

export function wireSearch({ input, panel, getEntries }) {
  function close() {
    panel.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    clear(panel);
  }

  function update() {
    const q = input.value;
    if (!q.trim()) {
      close();
      return;
    }

    const matches = searchIndex(getEntries(), q, 14);
    clear(panel);
    panel.hidden = false;
    input.setAttribute('aria-expanded', 'true');

    panel.appendChild(
      el(
        'div',
        { class: 'search-meta' },
        el('span', { text: `${matches.length} result${matches.length === 1 ? '' : 's'}` }),
        el('span', { text: 'Esc to close' }),
      ),
    );

    if (matches.length === 0) {
      panel.appendChild(
        el('p', { class: 'search-empty', text: `No matches for "${q.trim()}". Search checks lesson titles, IDs, tags, stage topics, and project skills. Try a shorter term such as "paths", "S05", "Flexbox", or "Calculator".` }),
      );
      announce(`No search results for ${q.trim()}.`);
      return;
    }

    const list = el('ul', { class: 'search-list' });
    for (const item of matches) {
      const badgeClass =
        item.type === 'Project'
          ? 'badge badge-progress'
          : item.type === 'Extended'
            ? 'badge badge-optional'
            : 'badge badge-core';

      list.appendChild(
        el(
          'li',
          { class: 'search-item' },
          el(
            'a',
            {
              href: item.href,
              onClick: () => {
                close();
                input.value = '';
              },
            },
            el(
              'span',
              { class: 'search-item-head' },
              el('span', { class: badgeClass, text: item.type }),
              el('span', { class: 'search-item-title', text: item.title }),
            ),
            el('span', { class: 'search-item-sub', text: item.subtitle }),
          ),
        ),
      );
    }

    panel.appendChild(list);
    announce(`${matches.length} search results available.`);
  }

  input.addEventListener('input', update);
  input.addEventListener('focus', () => {
    if (input.value.trim()) update();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      close();
      input.blur();
    }
  });

  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      close();
      input.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!panel.hidden && !panel.contains(event.target) && event.target !== input) {
      close();
    }
  });

  return { close };
}
