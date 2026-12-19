// BuildLab — Safe URL & Text Utilities (MIT License)

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Returns true only for http: or https: absolute URLs (or safe ./ relative links when allowed).
 */
export function isSafeHttpUrl(raw, { allowRelative = false } = {}) {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (allowRelative && (trimmed.startsWith('./') || trimmed.startsWith('#/'))) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Returns a sanitized URL string or null if unsafe.
 */
export function safeHref(raw, options) {
  return isSafeHttpUrl(raw, options) ? raw.trim() : null;
}

/**
 * Checks whether an object key is safe to assign without prototype pollution.
 */
export function isSafeKey(key) {
  return typeof key === 'string' && key.length > 0 && !FORBIDDEN_KEYS.has(key);
}

/**
 * Normalizes text for case-insensitive search matching.
 */
export function normalizeText(value) {
  if (typeof value !== 'string') return '';
  return value.toLowerCase().replace(/\s+/g, ' ').trim();
}
