// BuildLab — External Playgrounds & Local Download Helpers (v0.3, MIT License)
// Verified metadata matches docs/SPEC.md Section 6 (checked 2026-12-19).
// Zero undocumented third-party iframe embeds — direct outbound https:// links only.

export const PLAYGROUNDS = {
  'mdn-playground': {
    id: 'mdn-playground',
    label: 'MDN Playground',
    url: 'https://developer.mozilla.org/en-US/play',
    multiFile: 'No (3 flat panes: HTML, CSS, JS)',
    bestFor: 'Quick standards-focused HTML/CSS/JS checks & Console output.',
    limits: 'No signup to write/run; free MDN/Mozilla account needed to share permalinks.',
  },
  codepen: {
    id: 'codepen',
    label: 'CodePen',
    url: 'https://codepen.io/pen/',
    multiFile: 'Limited (free: max 3 files per Pen)',
    bestFor: 'Small self-contained HTML/CSS layout sketches; not a local multi-folder substitute.',
    limits: 'Free Pens are public with no binary asset hosting and 1 MB text file limit.',
  },
  playcode: {
    id: 'playcode',
    label: 'Playcode',
    url: 'https://playcode.io/javascript',
    multiFile: 'Yes (multi-file workspace)',
    bestFor: 'Blank disposable JS experiments; never overwrite an existing click-counter project.',
    limits: 'No signup in Classic mode; free tier caps saved projects at 3 and brands published pages.',
  },
  stackblitz: {
    id: 'stackblitz',
    label: 'StackBlitz',
    url: 'https://stackblitz.com/',
    multiFile: 'Yes (full project tree + WebContainers)',
    bestFor: 'Multi-file ES module, testing, npm, or framework projects (S10+, E02–E07).',
    limits: 'GitHub sign-in needed to save public projects; uses local browser RAM/CPU.',
  },
};

/**
 * Returns playground descriptor objects safely for an ordered array of IDs.
 */
export function getPlaygroundsByIds(ids = []) {
  if (!Array.isArray(ids)) return [];
  const seen = new Set();
  const out = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    const entry = PLAYGROUNDS[id];
    if (entry) {
      seen.add(id);
      out.push(entry);
    }
  }
  return out;
}

/**
 * Lists all verified playgrounds for documentation/reference tables.
 */
export function listAllPlaygrounds() {
  return Object.values(PLAYGROUNDS);
}

/**
 * Triggers a client-side download of a generated text/HTML file using Blob + revokeObjectURL.
 */
export function downloadTextFile(filename, content, mimeType = 'text/html;charset=utf-8') {
  const safeName = String(filename || 'example.html').replace(/[^a-zA-Z0-9._-]/g, '-');
  const blob = new Blob([String(content ?? '')], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = safeName;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
