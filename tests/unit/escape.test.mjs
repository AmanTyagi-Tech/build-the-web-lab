import test from 'node:test';
import assert from 'node:assert/strict';
import { isSafeHttpUrl, safeHref, isSafeKey, normalizeText } from '../../js/utils/escape.js';

test('isSafeHttpUrl allows https/http and blocks dangerous schemes', () => {
  assert.equal(isSafeHttpUrl('https://www.theodinproject.com/'), true);
  assert.equal(isSafeHttpUrl('http://localhost:8000/'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('JAVASCRIPT:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeHttpUrl('vbscript:msgbox(1)'), false);
  assert.equal(isSafeHttpUrl(''), false);
  assert.equal(isSafeHttpUrl(null), false);
});

test('safeHref supports relative links only when explicitly allowed', () => {
  assert.equal(safeHref('./docs/SPEC.md'), null);
  assert.equal(safeHref('./docs/SPEC.md', { allowRelative: true }), './docs/SPEC.md');
  assert.equal(safeHref('#/stage/S01', { allowRelative: true }), '#/stage/S01');
  assert.equal(safeHref('javascript:void(0)', { allowRelative: true }), null);
});

test('isSafeKey rejects prototype pollution keys', () => {
  assert.equal(isSafeKey('S01-L01'), true);
  assert.equal(isSafeKey('__proto__'), false);
  assert.equal(isSafeKey('constructor'), false);
  assert.equal(isSafeKey('prototype'), false);
  assert.equal(isSafeKey(''), false);
});

test('normalizeText trims, collapses whitespace, and lowercases', () => {
  assert.equal(normalizeText('  DOM   Events\tTest '), 'dom events test');
  assert.equal(normalizeText(undefined), '');
});
