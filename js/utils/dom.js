// BuildLab — Safe DOM Builders (MIT License)
// Strictly uses createElement + textContent; never assigns innerHTML.

import { safeHref } from './escape.js';

/**
 * Creates a DOM element safely.
 * attrs supports: class, text, dataset, style (object), on<Event> handlers,
 * boolean attrs (hidden, disabled, checked, selected, open), and standard attrs.
 */
export function el(tag, attrs = null, ...children) {
  const node = document.createElement(tag);

  if (attrs && typeof attrs === 'object') {
    for (const [key, value] of Object.entries(attrs)) {
      if (value === null || value === undefined || value === false) continue;

      if (key === 'class' || key === 'className') {
        node.className = String(value);
      } else if (key === 'text') {
        node.textContent = String(value);
      } else if (key === 'dataset' && typeof value === 'object') {
        for (const [dk, dv] of Object.entries(value)) {
          if (dv !== undefined && dv !== null) {
            node.dataset[dk] = String(dv);
          }
        }
      } else if (key.startsWith('on') && typeof value === 'function') {
        node.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (key === 'href') {
        const clean = safeHref(String(value), { allowRelative: true });
        if (clean) node.setAttribute('href', clean);
      } else if (value === true) {
        node.setAttribute(key, '');
      } else {
        node.setAttribute(key, String(value));
      }
    }
  }

  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    if (child instanceof Node) {
      node.appendChild(child);
    } else {
      node.appendChild(document.createTextNode(String(child)));
    }
  }

  return node;
}

export function clear(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

/**
 * Builds an outbound link with rel="noopener noreferrer" and screen-reader hint.
 */
export function externalLink(label, url, className = '') {
  const clean = safeHref(url);
  if (!clean) {
    return el('span', { class: className, text: `${label} (invalid link omitted)` });
  }
  return el(
    'a',
    {
      href: clean,
      target: '_blank',
      rel: 'noopener noreferrer',
      class: className || undefined,
    },
    label,
    el('span', { class: 'sr-only', text: ' (opens in new tab)' }),
  );
}

/**
 * Announces short feedback to screen readers via the #live-announcer region.
 */
export function announce(message) {
  const region = document.getElementById('live-announcer');
  if (!region) return;
  region.textContent = '';
  // Micro-delay ensures repeated identical messages still re-announce.
  window.setTimeout(() => {
    region.textContent = String(message);
  }, 20);
}
