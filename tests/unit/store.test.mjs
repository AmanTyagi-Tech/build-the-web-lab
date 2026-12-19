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
});
