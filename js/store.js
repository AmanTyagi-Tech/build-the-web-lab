// BuildLab — Local-First Progress & Preferences Store (MIT License)
// Storage key matches docs/ARCHITECTURE.md (`buildlab.progress.v1`).
// Uses an injectable storage backend so unit tests run cleanly in Node.

import { isSafeKey } from './utils/escape.js';

export const STORAGE_KEY = 'buildlab.progress.v1';
export const SCHEMA_VERSION = '1.0.0';
export const VALID_STATUSES = ['not-started', 'started', 'practised', 'completed'];

export function createEmptyState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    updatedAt: null,
    preferences: {
      theme: 'system',
      activeMode: 'fast-track',
    },
    lessons: {},
    exercises: {},
    projects: {},
    bookmarks: [],
  };
}

function getDefaultStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function sanitizeState(raw) {
  const base = createEmptyState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return base;
  }

  if (typeof raw.updatedAt === 'string') {
    base.updatedAt = raw.updatedAt;
  }

  if (raw.preferences && typeof raw.preferences === 'object') {
    const t = raw.preferences.theme;
    if (t === 'system' || t === 'light' || t === 'dark') {
      base.preferences.theme = t;
    }
    const m = raw.preferences.activeMode;
    if (m === 'fast-track' || m === 'extended') {
      base.preferences.activeMode = m;
    }
  }

  if (raw.lessons && typeof raw.lessons === 'object' && !Array.isArray(raw.lessons)) {
    for (const [id, entry] of Object.entries(raw.lessons)) {
      if (!isSafeKey(id) || !entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const status = VALID_STATUSES.includes(entry.status) ? entry.status : 'not-started';
      // Status is the canonical value. Rebuild legacy convenience flags from
      // it instead of trusting contradictory or string-coerced stored fields.
      base.lessons[id] = {
        status,
        started: status !== 'not-started',
        practised: status === 'practised' || status === 'completed',
        completed: status === 'completed',
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : null,
      };
    }
  }

  if (raw.exercises && typeof raw.exercises === 'object' && !Array.isArray(raw.exercises)) {
    for (const [id, entry] of Object.entries(raw.exercises)) {
      if (!isSafeKey(id) || !entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const completed = entry.completed === true;
      base.exercises[id] = {
        completed,
        completedAt: completed && typeof entry.completedAt === 'string' ? entry.completedAt : null,
      };
    }
  }

  // Preserve compatible v0.6 fields if already present in buildlab.progress.v1
  // so v0.2 updates never discard existing learner data.
  if (raw.projects && typeof raw.projects === 'object' && !Array.isArray(raw.projects)) {
    for (const [id, entry] of Object.entries(raw.projects)) {
      if (!isSafeKey(id) || !entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      base.projects[id] = { ...entry };
    }
  }

  if (Array.isArray(raw.bookmarks)) {
    base.bookmarks = raw.bookmarks.filter((item) => typeof item === 'string' && isSafeKey(item));
  }

  return base;
}

export function createStore(storageBackend = getDefaultStorage()) {
  let state = createEmptyState();
  let warning = null;
  const listeners = new Set();

  function load() {
    warning = null;
    if (!storageBackend) {
      warning = 'Local browser storage is unavailable. Progress will last only for this session.';
      return state;
    }
    try {
      const raw = storageBackend.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = sanitizeState(parsed);
      }
    } catch {
      state = createEmptyState();
      warning = 'Saved local progress could not be parsed and was reset in memory. Check browser storage settings.';
    }
    return state;
  }

  function persist() {
    state.updatedAt = new Date().toISOString();
    if (!storageBackend) {
      warning = 'Local browser storage is unavailable. Changes are kept for this session only.';
      notify();
      return false;
    }
    try {
      storageBackend.setItem(STORAGE_KEY, JSON.stringify(state));
      warning = null;
      notify();
      return true;
    } catch {
      warning = 'Could not save to localStorage (quota exceeded or blocked).';
      notify();
      return false;
    }
  }

  function notify() {
    for (const cb of listeners) {
      cb(state, warning);
    }
  }

  load();

  return {
    getState: () => state,
    getWarning: () => warning,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    getLessonStatus(lessonId) {
      return state.lessons[lessonId]?.status || 'not-started';
    },
    setLessonStatus(lessonId, status) {
      if (!isSafeKey(lessonId) || !VALID_STATUSES.includes(status)) return false;
      state.lessons[lessonId] = {
        status,
        started: status !== 'not-started',
        practised: status === 'practised' || status === 'completed',
        completed: status === 'completed',
        updatedAt: new Date().toISOString(),
      };
      return persist();
    },
    isExerciseChecked(exerciseId) {
      return Boolean(state.exercises[exerciseId]?.completed);
    },
    setExerciseChecked(exerciseId, completed) {
      if (!isSafeKey(exerciseId)) return false;
      const checked = completed === true;
      state.exercises[exerciseId] = {
        completed: checked,
        completedAt: checked ? new Date().toISOString() : null,
      };
      return persist();
    },
    setTheme(theme) {
      if (theme !== 'system' && theme !== 'light' && theme !== 'dark') return false;
      state.preferences.theme = theme;
      return persist();
    },
    setActiveMode(mode) {
      if (mode !== 'fast-track' && mode !== 'extended') return false;
      state.preferences.activeMode = mode;
      return persist();
    },
    isStageCompleted(stageLessonIds) {
      if (!Array.isArray(stageLessonIds) || stageLessonIds.length === 0) return false;
      return stageLessonIds.every((id) => state.lessons[id]?.status === 'completed');
    },
    getResumeLesson(orderedLessons) {
      if (!Array.isArray(orderedLessons) || orderedLessons.length === 0) return null;

      // Prefer the most recently updated in-progress lesson, not simply the
      // first one in curriculum order. This makes the homepage a useful resume
      // point when a learner has started more than one lesson.
      const inProgress = orderedLessons
        .map((lesson, index) => ({
          lesson,
          index,
          entry: state.lessons[lesson.id],
        }))
        .filter(({ entry }) => entry?.status === 'started' || entry?.status === 'practised')
        .sort((a, b) => {
          const aTime = Date.parse(a.entry.updatedAt || '') || 0;
          const bTime = Date.parse(b.entry.updatedAt || '') || 0;
          return bTime - aTime || b.index - a.index;
        })[0];
      if (inProgress) return inProgress.lesson;

      // If nothing is in progress, recommend the first unfinished lesson.
      // Return null when the authored curriculum is complete so the UI can
      // offer a review action instead of misleadingly resuming lesson one.
      return orderedLessons.find((lesson) => state.lessons[lesson.id]?.status !== 'completed') || null;
    },
  };
}
