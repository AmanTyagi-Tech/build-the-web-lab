// BuildLab — Hash-Based Client Router (MIT License)
// Pure parser kept DOM-free so unit tests run directly in Node.

/**
 * Parses a location.hash string into a typed route object.
 */
export function parseRoute(rawHash = '') {
  const cleaned = String(rawHash || '').replace(/^#/, '');
  const [pathPart] = cleaned.split('?');
  const path = (pathPart || '/').replace(/\/+$/, '') || '/';
  const segments = path.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { view: 'home', id: null, raw: '#/' };
  }

  const head = segments[0].toLowerCase();
  const rawSecond = segments[1] ? safeDecode(segments[1]) : null;

  if (segments.length === 1) {
    if (head === 'curriculum') return { view: 'curriculum', id: null, raw: '#/curriculum' };
    if (head === 'extended') return { view: 'extended', id: null, raw: '#/extended' };
    if (head === 'projects') return { view: 'projects', id: null, raw: '#/projects' };
    if (head === 'about') return { view: 'about', id: null, raw: '#/about' };
    return { view: 'not-found', id: path, raw: `#${path}` };
  }

  if (segments.length === 2 && rawSecond) {
    const id = rawSecond.toUpperCase();
    if (head === 'stage' && /^S(0[1-9]|1[0-4])$/.test(id)) {
      return { view: 'stage', id, raw: `#/stage/${id}` };
    }
    if (head === 'lesson' && /^S(0[1-9]|1[0-4])-L(0[1-9]|[1-9]\d)$/.test(id)) {
      return { view: 'lesson', id, stageId: id.slice(0, 3), raw: `#/lesson/${id}` };
    }
    if (head === 'extended' && /^E0[1-7]$/.test(id)) {
      return { view: 'extended', id, raw: `#/extended/${id}` };
    }
  }

  return { view: 'not-found', id: path, raw: `#${path}` };
}

function safeDecode(part) {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}

export function startRouter(onRoute) {
  const handle = () => onRoute(parseRoute(window.location.hash));
  window.addEventListener('hashchange', handle);
  handle();
  return () => window.removeEventListener('hashchange', handle);
}
