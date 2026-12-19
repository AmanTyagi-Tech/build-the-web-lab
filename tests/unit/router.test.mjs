import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute } from '../../js/router.js';

test('parseRoute resolves root and top-level views', () => {
  assert.deepEqual(parseRoute(''), { view: 'home', id: null, raw: '#/' });
  assert.deepEqual(parseRoute('#/'), { view: 'home', id: null, raw: '#/' });
  assert.deepEqual(parseRoute('#/curriculum'), { view: 'curriculum', id: null, raw: '#/curriculum' });
  assert.deepEqual(parseRoute('#/projects/'), { view: 'projects', id: null, raw: '#/projects' });
  assert.deepEqual(parseRoute('#/extended'), { view: 'extended', id: null, raw: '#/extended' });
  assert.deepEqual(parseRoute('#/about'), { view: 'about', id: null, raw: '#/about' });
});

test('parseRoute resolves valid stage, lesson, and extended IDs case-insensitively', () => {
  assert.deepEqual(parseRoute('#/stage/s01'), { view: 'stage', id: 'S01', raw: '#/stage/S01' });
  assert.deepEqual(parseRoute('#/stage/S14'), { view: 'stage', id: 'S14', raw: '#/stage/S14' });
  assert.deepEqual(parseRoute('#/lesson/s06-l02'), {
    view: 'lesson',
    id: 'S06-L02',
    stageId: 'S06',
    raw: '#/lesson/S06-L02',
  });
  assert.deepEqual(parseRoute('#/extended/e06'), { view: 'extended', id: 'E06', raw: '#/extended/E06' });
});

test('parseRoute rejects invalid routes and out-of-range IDs safely', () => {
  assert.equal(parseRoute('#/stage/S00').view, 'not-found');
  assert.equal(parseRoute('#/stage/S15').view, 'not-found');
  assert.equal(parseRoute('#/extended/E08').view, 'not-found');
  assert.equal(parseRoute('#/lesson/S06-L00').view, 'not-found');
  assert.equal(parseRoute('#/does-not-exist').view, 'not-found');
  assert.equal(parseRoute('#/stage/S01/extra').view, 'not-found');
});

test('parseRoute ignores trailing query strings cleanly', () => {
  assert.deepEqual(parseRoute('#/projects?difficulty=beginner'), {
    view: 'projects',
    id: null,
    raw: '#/projects',
  });
});
