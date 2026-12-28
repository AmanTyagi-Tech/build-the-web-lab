// BuildLab — Application Entry Point (v0.2, MIT License)

import { startRouter } from './router.js';
import { createStore } from './store.js';
import { createDataLoader } from './data-loader.js';
import { buildSearchIndex } from './search.js';
import { el, clear, announce } from './utils/dom.js';
import { renderSidebar, wireSearch } from './ui/nav.js';
import { renderHomeView } from './ui/home-view.js';
import { renderCurriculumView, renderExtendedView } from './ui/curriculum-view.js';
import { renderStageView, renderLessonView } from './ui/lesson-view.js';
import { renderProjectsView } from './ui/projects-view.js';
import { renderAboutView } from './ui/about-view.js';

const THEME_ORDER = ['system', 'light', 'dark'];
const THEME_LABELS = { system: 'Theme: Auto', light: 'Theme: Light', dark: 'Theme: Dark' };

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'system') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', theme);
  }
  const label = document.getElementById('theme-label');
  const currentLabel = THEME_LABELS[theme] || THEME_LABELS.system;
  if (label) label.textContent = currentLabel;
  const themeButton = document.getElementById('theme-toggle');
  if (themeButton) {
    themeButton.setAttribute('aria-label', `Change color theme. Current setting: ${currentLabel.replace('Theme: ', '')}.`);
    themeButton.title = `Change color theme (current: ${currentLabel.replace('Theme: ', '')})`;
  }
}

function renderNotFound(route) {
  return el(
    'section',
    { class: 'reading-measure' },
    el('h1', { tabindex: '-1', text: 'Page not found' }),
    el('p', { text: `No BuildLab route matches "${route.raw}".` }),
    el(
      'div',
      { class: 'btn-row' },
      el('a', { class: 'btn btn-primary', href: '#/', text: 'Return Home' }),
      el('a', { class: 'btn', href: '#/curriculum', text: 'Open Curriculum' }),
    ),
  );
}

function renderFatalError(container, error) {
  clear(container);
  container.appendChild(
    el(
      'section',
      { class: 'callout callout-warn reading-measure' },
      el('h1', { tabindex: '-1', text: 'Could not load BuildLab data' }),
      el('p', { text: String(error?.message || error) }),
      el('p', {
        text: 'If you opened index.html directly using file://, browser security blocks ES modules and JSON fetch(). Run a local static server instead: python3 -m http.server 8000, then visit http://localhost:8000/.',
      }),
    ),
  );
}

async function init() {
  const mainEl = document.getElementById('main-content');
  const sidebarEl = document.getElementById('sidebar');
  const sidebarNavEl = document.getElementById('sidebar-nav');
  const navToggleBtn = document.getElementById('nav-toggle');
  const backdropEl = document.getElementById('sidebar-backdrop');
  const themeBtn = document.getElementById('theme-toggle');
  const modePill = document.getElementById('mode-indicator');
  const searchInput = document.getElementById('global-search');
  const searchPanel = document.getElementById('search-results-panel');

  const store = createStore();
  applyTheme(store.getState().preferences.theme);

  themeBtn.addEventListener('click', () => {
    const current = store.getState().preferences.theme;
    const next = THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length];
    store.setTheme(next);
    applyTheme(next);
    announce(`Color theme switched to ${next}.`);
  });

  // Accessible mobile sidebar drawer
  function setDrawerOpen(open) {
    sidebarEl.classList.toggle('is-open', open);
    backdropEl.hidden = !open;
    navToggleBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      sidebarEl.setAttribute('role', 'dialog');
      sidebarEl.setAttribute('aria-modal', 'true');
      window.requestAnimationFrame(() => {
        if (sidebarEl.classList.contains('is-open')) sidebarEl.querySelector('a[href]')?.focus();
      });
    } else {
      sidebarEl.removeAttribute('role');
      sidebarEl.removeAttribute('aria-modal');
    }
  }

  // Clear modal drawer semantics if user widens viewport to desktop while open
  const desktopMq = window.matchMedia('(min-width: 920px)');
  if (typeof desktopMq.addEventListener === 'function') {
    desktopMq.addEventListener('change', (ev) => {
      if (ev.matches && sidebarEl.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  navToggleBtn.addEventListener('click', () => {
    setDrawerOpen(!sidebarEl.classList.contains('is-open'));
  });
  backdropEl.addEventListener('click', () => {
    setDrawerOpen(false);
    navToggleBtn.focus();
  });
  document.addEventListener('keydown', (event) => {
    if (sidebarEl.classList.contains('is-open') && event.key === 'Tab') {
      const focusable = [...sidebarEl.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      } else {
        event.preventDefault();
        navToggleBtn.focus();
      }
    }
    if (event.key === 'Escape' && sidebarEl.classList.contains('is-open')) {
      setDrawerOpen(false);
      navToggleBtn.focus();
    }
    // Keyboard shortcut "/" focuses global search when not inside an editable field or open modal drawer
    if (
      event.key === '/' &&
      !sidebarEl.classList.contains('is-open') &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      document.activeElement &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) &&
      !document.activeElement.isContentEditable
    ) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  // Load static curriculum data bundle
  const loader = createDataLoader('./data');
  let bundle;
  try {
    bundle = await loader.loadCoreBundle();
  } catch (error) {
    renderFatalError(mainEl, error);
    return;
  }

  const searchEntries = buildSearchIndex(bundle);
  wireSearch({ input: searchInput, panel: searchPanel, getEntries: () => searchEntries });

  let currentRoute = null;
  let activeCleanup = null;

  function refreshSidebar() {
    if (!currentRoute) return;
    renderSidebar(sidebarNavEl, {
      route: currentRoute,
      bundle,
      store,
      onNavigate: () => setDrawerOpen(false),
    });
  }

  function renderRoute(route) {
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
    currentRoute = route;
    clear(mainEl);

    let viewNode = null;
    let pageTitle = 'BuildLab';
    const isExtended = route.view === 'extended';
    modePill.textContent = isExtended ? 'Extended (Opt.)' : 'Fast Track';

    if (route.view === 'home') {
      viewNode = renderHomeView({ bundle, store });
      pageTitle = 'BuildLab — Self-Directed Web Engineering Workbench';
    } else if (route.view === 'curriculum') {
      viewNode = renderCurriculumView({ bundle, store });
      pageTitle = 'Curriculum & Prerequisite Map — BuildLab';
    } else if (route.view === 'extended') {
      viewNode = renderExtendedView({ bundle, trackId: route.id });
      pageTitle = route.id ? `${route.id} Extended Learning — BuildLab` : 'Extended Learning — BuildLab';
    } else if (route.view === 'stage') {
      viewNode = renderStageView({
        stageId: route.id,
        bundle,
        store,
        onProgressChange: refreshSidebar,
      });
      pageTitle = `${route.id} — BuildLab`;
    } else if (route.view === 'lesson') {
      const rendered = renderLessonView({
        lessonId: route.id,
        bundle,
        store,
        onProgressChange: refreshSidebar,
      });
      if (rendered) {
        viewNode = rendered.node;
        activeCleanup = rendered.dispose;
      }
      pageTitle = `${route.id} — BuildLab`;
    } else if (route.view === 'projects') {
      viewNode = renderProjectsView({ bundle });
      pageTitle = 'Projects & Odin Catalogue — BuildLab';
    } else if (route.view === 'about') {
      viewNode = renderAboutView();
      pageTitle = 'About & Licensing — BuildLab';
    }

    if (!viewNode) {
      viewNode = renderNotFound(route);
      pageTitle = 'Not Found — BuildLab';
    }

    document.title = pageTitle;
    mainEl.appendChild(viewNode);
    refreshSidebar();
    setDrawerOpen(false);

    // Move keyboard focus safely to the view's main heading after route change
    const heading = mainEl.querySelector('h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  startRouter(renderRoute);
}

init();
