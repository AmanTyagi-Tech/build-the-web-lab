import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore, sanitizeState, STORAGE_KEY } from '../../js/store.js';

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    dump: () => Object.fromEntries(map),
  };
}

test('createStore persists lesson status, verification checks, theme, and resume target', () => {
  const storage = createMemoryStorage();
  const store = createStore(storage);

  assert.equal(store.getLessonStatus('S01-L01'), 'not-started');
  assert.equal(store.setLessonStatus('S01-L01', 'completed'), true);
  assert.equal(store.setLessonStatus('S01-L02', 'started'), true);
  assert.equal(store.setExerciseChecked('S01-L01-V1', true), true);
  assert.equal(store.setTheme('dark'), true);

  // Reload into a fresh store reading the same storage backend
  const reloaded = createStore(storage);
  assert.equal(reloaded.getLessonStatus('S01-L01'), 'completed');
  assert.equal(reloaded.isExerciseChecked('S01-L01-V1'), true);
  assert.equal(reloaded.getState().preferences.theme, 'dark');
  assert.equal(reloaded.isStageCompleted(['S01-L01', 'S01-L02']), false);
  assert.equal(
    reloaded.getResumeLesson([{ id: 'S01-L01' }, { id: 'S01-L02' }, { id: 'S02-L01' }]).id,
    'S01-L02',
  );
  assert.ok(storage.dump()[STORAGE_KEY].includes('"S01-L01"'));
});

test('createStore recovers gracefully from corrupt JSON or unavailable storage', () => {
  const corrupt = createMemoryStorage({ [STORAGE_KEY]: '{not valid json' });
  const s1 = createStore(corrupt);
  assert.ok(s1.getWarning());
  assert.equal(s1.getLessonStatus('S01-L01'), 'not-started');

  const s2 = createStore(null);
  assert.ok(s2.getWarning());
  assert.equal(s2.setLessonStatus('S01-L01', 'started'), false);
  assert.equal(s2.getLessonStatus('S01-L01'), 'started');
});

test('sanitizeState strips prototype-pollution keys and invalid statuses', () => {
  const malicious = JSON.parse(
    '{"preferences":{"theme":"neon"},"lessons":{"__proto__":{"status":"completed"},"S01-L01":{"status":"hacked"}}}',
  );
  const clean = sanitizeState(malicious);
  assert.equal(clean.preferences.theme, 'system');
  assert.equal(Object.prototype.hasOwnProperty.call(clean.lessons, '__proto__'), false);
  assert.equal(clean.lessons['S01-L01'].status, 'not-started');
  assert.equal(clean.lessons['S01-L01'].started, false);
  assert.equal(clean.lessons['S01-L01'].practised, false);
  assert.equal(clean.lessons['S01-L01'].completed, false);

  const invalidChecklist = sanitizeState({
    exercises: {
      'S01-L01-V1': { completed: 'false', completedAt: 'not-a-real-check' },
      'S01-L01-V2': { completed: true, completedAt: '2026-12-20T00:00:00.000Z' },
    },
  });
  assert.equal(invalidChecklist.exercises['S01-L01-V1'].completed, false);
  assert.equal(invalidChecklist.exercises['S01-L01-V1'].completedAt, null);
  assert.equal(invalidChecklist.exercises['S01-L01-V2'].completed, true);
  assert.equal(invalidChecklist.exercises['S01-L01-V2'].completedAt, '2026-12-20T00:00:00.000Z');
});


test('individual status and checklist resets preserve unrelated learner data', () => {
  const storage = createMemoryStorage();
  const store = createStore(storage);
  store.setLessonStatus('S01-L01', 'completed');
  store.setLessonStatus('S01-L02', 'practised');
  store.setExerciseChecked('S01-L01-V1', true);
  store.setExerciseChecked('S01-L02-V1', true);
  store.setTheme('dark');

  // Reset only the selected lesson status and one selected checklist item.
  store.setLessonStatus('S01-L01', 'not-started');
  store.setExerciseChecked('S01-L01-V1', false);

  const reloaded = createStore(storage);
  assert.equal(reloaded.getLessonStatus('S01-L01'), 'not-started');
  assert.equal(reloaded.getLessonStatus('S01-L02'), 'practised');
  assert.equal(reloaded.isExerciseChecked('S01-L01-V1'), false);
  assert.equal(reloaded.isExerciseChecked('S01-L02-V1'), true);
  assert.equal(reloaded.getState().preferences.theme, 'dark');
});

test('getResumeLesson prefers recent work and returns null when all authored lessons are complete', () => {
  const storage = createMemoryStorage();
  const store = createStore(storage);
  const lessons = [{ id: 'S01-L01' }, { id: 'S01-L02' }, { id: 'S02-L01' }];

  assert.equal(store.getResumeLesson(lessons).id, 'S01-L01');
  store.setLessonStatus('S01-L01', 'started');
  store.setLessonStatus('S01-L02', 'practised');
  assert.equal(store.getResumeLesson(lessons).id, 'S01-L02');

  for (const lesson of lessons) store.setLessonStatus(lesson.id, 'completed');
  assert.equal(store.getResumeLesson(lessons), null);
});

test('sanitizeState preserves compatible projects and bookmarks while rejecting arrays and unsafe keys', () => {
  const existing = JSON.parse(
    '{"lessons":{"S01-L01":["bad"],"S02-L01":{"status":"practised"}},"projects":{"PRJ-FND-01":{"status":"in-progress","note":"keep me"},"__proto__":{"status":"evil"}},"bookmarks":["S02-L01","__proto__","constructor",42]}',
  );
  const clean = sanitizeState(existing);
  assert.equal('S01-L01' in clean.lessons, false);
  assert.equal(clean.lessons['S02-L01'].status, 'practised');
  assert.equal(clean.projects['PRJ-FND-01'].note, 'keep me');
  assert.equal(Object.prototype.hasOwnProperty.call(clean.projects, '__proto__'), false);
  assert.deepEqual(clean.bookmarks, ['S02-L01']);
});

test('setExerciseChecked stores strict boolean values and persists across reload', () => {
  const storage = createMemoryStorage();
  const store = createStore(storage);
  store.setExerciseChecked('S02-L02-V1', 'false');
  assert.equal(store.isExerciseChecked('S02-L02-V1'), false);
  store.setExerciseChecked('S02-L02-V1', true);
  const reloaded = createStore(storage);
  assert.equal(reloaded.isExerciseChecked('S02-L02-V1'), true);
});
