import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getPlaygroundsByIds, listAllPlaygrounds } from '../../js/playgrounds.js';

test('listAllPlaygrounds returns all 4 verified https environments', () => {
  const all = listAllPlaygrounds();
  assert.equal(all.length, 4);
  const ids = all.map((p) => p.id).sort();
  assert.deepEqual(ids, ['codepen', 'mdn-playground', 'playcode', 'stackblitz']);
  for (const pg of all) {
    assert.ok(pg.url.startsWith('https://'));
    assert.ok(pg.limits.length > 0);
  }
});

test('getPlaygroundsByIds deduplicates and ignores unknown IDs', () => {
  const result = getPlaygroundsByIds(['codepen', 'codepen', 'unknown', 'mdn-playground']);
  assert.deepEqual(result.map((p) => p.id), ['codepen', 'mdn-playground']);
});

test('S05-L01 console-only lesson does not link to Playcode', () => {
  const data = JSON.parse(fs.readFileSync('data/examples.json', 'utf8'));
  assert.deepEqual(data.byLesson['S05-L01'].playgroundIds, []);
  assert.equal(data.byLesson['S05-L01'].sandbox.autoRun, false);
});
