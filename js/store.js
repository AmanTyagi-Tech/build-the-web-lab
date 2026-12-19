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
      if (!isSafeKey(id) || !entry || typeof entry !== 'object') continue;
      const status = VALID_STATUSES.includes(entry.status) ? entry.status : 'not-started';
      base.lessons[id] = {
        status,
        started: Boolean(entry.started || status !== 'not-started'),
        practised: Boolean(entry.practised || status === 'practised' || status === 'completed'),
        completed: Boolean(entry.completed || status === 'completed'),
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : null,
      };
    }
  }

  if (raw.exercises && typeof raw.exercises === 'object' && !Array.isArray(raw.exercises)) {
    for (const [id, entry] of Object.entries(raw.exercises)) {
      if (!isSafeKey(id) || !entry || typeof entry !== 'object') continue;
      base.exercises[id] = {
        completed: Boolean(entry.completed),
        completedAt: typeof entry.completedAt === 'string' ? entry.completedAt : null,
      };
    }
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
      state.exercises[exerciseId] = {
        completed: Boolean(completed),
        completedAt: completed ? new Date().toISOString() : null,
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
      const inProgress = orderedLessons.find((l) => {
        const st = state.lessons[l.id]?.status;
        return st === 'started' || st === 'practised';
      });
      if (inProgress) return inProgress;
      const firstUnfinished = orderedLessons.find((l) => state.lessons[l.id]?.status !== 'completed');
      return firstUnfinished || orderedLessons[0];
    },
  };
}
