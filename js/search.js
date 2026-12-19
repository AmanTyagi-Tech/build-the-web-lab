// BuildLab — Pure Search & Project Filtering (MIT License)

import { normalizeText } from './utils/escape.js';

/**
 * Builds a unified searchable index across stages, lessons, extended tracks, and projects.
 */
export function buildSearchIndex({ manifest, loadedStages, outlines, extended, projects }) {
  const entries = [];

  for (const s of manifest.stages || []) {
    const detail = loadedStages.get(s.id) || outlines.find((o) => o.id === s.id);
    entries.push({
      type: 'Stage',
      id: s.id,
      title: `${s.id}: ${s.title}`,
      subtitle: s.ready ? 'Fast Track · Authored' : 'Fast Track · Outline',
      href: `#/stage/${s.id}`,
      keywords: [s.id, s.title, s.summary || '', ...(detail?.essentialConcepts || [])].join(' '),
    });

    if (detail && Array.isArray(detail.lessons)) {
      for (const lesson of detail.lessons) {
        entries.push({
          type: 'Lesson',
          id: lesson.id,
          title: lesson.title,
          subtitle: `${s.id} · ${s.title}`,
          href: `#/lesson/${lesson.id}`,
          keywords: [
            lesson.id,
            lesson.title,
            lesson.summary || '',
            ...(lesson.tags || []),
          ].join(' '),
        });
      }
    }
  }

  for (const track of extended || []) {
    entries.push({
      type: 'Extended',
      id: track.id,
      title: `${track.id}: ${track.title}`,
      subtitle: `Extended · ${track.environment}`,
      href: `#/extended/${track.id}`,
      keywords: [track.id, track.title, track.summary, ...(track.topics || [])].join(' '),
    });
  }

  for (const prj of projects || []) {
    entries.push({
      type: 'Project',
      id: prj.id,
      title: prj.title,
      subtitle: `${prj.path} · ${prj.difficulty} · ${prj.statusLabel}`,
      href: `#/projects`,
      keywords: [prj.id, prj.title, prj.path, prj.difficulty, ...(prj.technologies || []), prj.skills || ''].join(' '),
    });
  }

  return entries;
}

/**
 * Scores and ranks search entries for a user query.
 */
export function searchIndex(entries, query, limit = 16) {
  const norm = normalizeText(query);
  if (!norm) return [];
  const tokens = norm.split(' ').filter(Boolean);

  const scored = [];
  for (const item of entries) {
    const titleN = normalizeText(item.title);
    const idN = normalizeText(item.id);
    const bodyN = normalizeText(`${item.title} ${item.subtitle} ${item.keywords}`);

    // Require every token to appear somewhere in the entry.
    if (!tokens.every((t) => bodyN.includes(t))) continue;

    let score = 0;
    if (idN === norm) score += 100;
    if (titleN === norm) score += 90;
    if (titleN.startsWith(norm)) score += 45;
    if (titleN.includes(norm)) score += 30;
    for (const t of tokens) {
      if (idN.includes(t)) score += 16;
      if (titleN.includes(t)) score += 12;
      else score += 4;
    }
    if (item.type === 'Lesson') score += 3;
    if (item.type === 'Stage') score += 2;

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id));
  return scored.slice(0, limit).map((entry) => entry.item);
}

/**
 * Composable AND-filter for the Odin + BuildLab project catalog.
 */
export function filterProjects(projects, filters = {}) {
  const q = normalizeText(filters.query || '');
  const path = filters.path || 'all';
  const difficulty = filters.difficulty || 'all';
  const status = filters.status || 'all';

  return (projects || []).filter((p) => {
    if (path !== 'all' && p.path !== path) return false;
    if (difficulty !== 'all' && p.difficultyKey !== difficulty) return false;
    if (status !== 'all' && p.statusKey !== status) return false;
    if (q) {
      const hay = normalizeText(
        [p.id, p.title, p.path, p.skills, p.extension, ...(p.technologies || []), ...(p.stageIds || [])].join(' '),
      );
      const tokens = q.split(' ').filter(Boolean);
      if (!tokens.every((t) => hay.includes(t))) return false;
    }
    return true;
  });
}
