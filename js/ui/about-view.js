// BuildLab — About, Licensing, Local Setup & Honest Roadmap View (MIT License)

import { el, externalLink } from '../utils/dom.js';
import { listAllPlaygrounds } from '../playgrounds.js';
import { renderBreadcrumbs } from './nav.js';

export function renderAboutView() {
  return el(
    'div',
    { class: 'reading-measure' },
    el(
      'header',
      { class: 'page-header' },
      renderBreadcrumbs([{ label: 'Home', href: '#/' }, { label: 'About & Licensing' }]),
      el('h1', { tabindex: '-1', text: 'About BuildLab, Licensing & Local Setup' }),
      el('p', {
        class: 'page-summary',
        text: 'BuildLab is a local-first, zero-backend learning platform designed for a self-directed beginner learning web development and software engineering.',
      }),
    ),
    el(
      'section',
      { class: 'section-block' },
      el('h2', { text: 'Licensing Scope' }),
      el(
        'div',
        { class: 'table-wrap' },
        el(
          'table',
          { class: 'data-table' },
          el('thead', null, el('tr', null, el('th', { text: 'Material' }), el('th', { text: 'License' }), el('th', { text: 'Scope' }))),
          el(
            'tbody',
            null,
            el(
              'tr',
              null,
              el('td', { text: 'Original Application Source Code' }),
              el('td', null, el('a', { href: './LICENSE', text: 'MIT License' })),
              el('td', { text: 'index.html, css/, js/, tests/, validation scripts, .github/.' }),
            ),
            el(
              'tr',
              null,
              el('td', { text: 'Original Educational Content' }),
              el('td', null, externalLink('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/')),
              el('td', { text: 'README.md, docs/, and original BuildLab prose/examples/exercises/prompts inside data/.' }),
            ),
            el(
              'tr',
              null,
              el('td', { text: 'The Odin Project (External Link-Only)' }),
              el('td', null, externalLink('CC BY-NC-SA 4.0', 'https://creativecommons.org/licenses/by-nc-sa/4.0/')),
              el('td', { text: 'Independent external curriculum by Erik Trautman & contributors. Official titles & verified URLs only; zero copied prose.' }),
            ),
          ),
        ),
      ),
    ),
    el(
      'section',
      { class: 'section-block' },
      el('h2', { text: 'Running Locally & Offline Notes' }),
      el('p', {
        text: 'Because native browser ES modules and JSON fetch() require HTTP rather than file://, run a lightweight static server inside build-the-web-lab/:',
      }),
      el('div', { class: 'code-card' }, el('pre', { tabindex: '0', 'aria-label': 'Local static server command' }, el('code', { text: 'python3 -m http.server 8000\n# Then open http://localhost:8000/' }))),
      el('p', {
        text: 'Zero backend server, zero database, zero npm packages, and zero API keys are required. All BuildLab pages, styles, and authored lessons render offline once loaded from your local server (external Odin/MDN links require internet).',
      }),
    ),
    el(
      'section',
      { class: 'section-block' },
      el('h2', { text: 'Blueprint Documentation (Repository docs/)' }),
      el(
        'ul',
        null,
        [
          ['./docs/SPEC.md', 'Product specification & playground evaluation'],
          ['./docs/CURRICULUM.md', 'Full S01–S14 & E01–E07 curriculum design'],
          ['./docs/PREREQUISITES.md', 'Complete dependency graph & Git thread'],
          ['./docs/ODIN-PROJECT-MAPPING.md', 'Verified official Odin Project catalogue'],
          ['./docs/BUILD-THE-PLATFORM.md', 'BTP-01–BTP-20 self-construction curriculum (UI view in v0.4)'],
          ['./docs/AI-ASSISTED-ENGINEERING.md', 'AI-01–AI-18 academy & prompt templates (UI view in v0.5)'],
          ['./docs/ARCHITECTURE.md', 'Technical architecture, security boundaries & ADRs'],
          ['./docs/ROADMAP.md', 'Release plan v0.1–v1.0'],
          ['./docs/CONTENT-LICENSING.md', 'Detailed licensing policy'],
          ['./docs/MVP-ACCEPTANCE-CRITERIA.md', 'Pass/fail acceptance criteria'],
        ].map(([href, label]) => el('li', null, el('a', { href, text: `${href.replace('./', '')} — ${label}` }))),
      ),
    ),
    el(
      'section',
      { class: 'section-block' },
      el('h2', { text: 'Online Practice Environments (Verified 2026-12-19)' }),
      el('p', {
        class: 'loading-muted',
        text: 'BuildLab v0.3 uses an isolated opaque-origin sandbox iframe (sandbox="allow-scripts" only, external network blocked) for small experiments, plus direct outbound links below — zero undocumented third-party embeds.',
      }),
      el(
        'div',
        { class: 'table-wrap' },
        el(
          'table',
          { class: 'data-table' },
          el('thead', null, el('tr', null,
            el('th', { text: 'Environment' }),
            el('th', { text: 'Multi-File' }),
            el('th', { text: 'Best For' }),
            el('th', { text: 'Key Limits' }),
          )),
          el('tbody', null, listAllPlaygrounds().map((pg) =>
            el('tr', null,
              el('td', null, externalLink(pg.label, pg.url)),
              el('td', { text: pg.multiFile }),
              el('td', { text: pg.bestFor }),
              el('td', { text: pg.limits }),
            ),
          )),
        ),
      ),
    ),
    el(
      'section',
      { class: 'section-block' },
      el('h2', { text: 'Accessibility & Privacy Baseline' }),
      el(
        'ul',
        null,
        el('li', { text: 'Zero telemetry, cookies, analytics, or external font CDN requests.' }),
        el('li', { text: 'Keyboard-accessible navigation, skip link, visible focus rings, and polite live announcements.' }),
        el('li', { text: 'Honors prefers-color-scheme and prefers-reduced-motion automatically.' }),
        el('li', { text: 'Progress stays strictly inside localStorage (key: buildlab.progress.v1) on this device.' }),
      ),
    ),
  );
}
