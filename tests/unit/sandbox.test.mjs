import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SANDBOX_SOURCE,
  MAX_ARG_CHARS,
  escapeClosingTag,
  truncateText,
  buildSandboxDocument,
  validateSandboxMessage,
  buildStandaloneDownloadHtml,
} from '../../js/sandbox.js';

test('escapeClosingTag neutralizes closing script and style tags case-insensitively', () => {
  assert.equal(escapeClosingTag('console.log("</script>")', 'script'), 'console.log("<\\/script>")');
  assert.equal(escapeClosingTag('</SCRIPT><script>alert(1)', 'script'), '<\\/SCRIPT><script>alert(1)');
  assert.equal(escapeClosingTag('body{}</STYLE>', 'style'), 'body{}<\\/STYLE>');
});

test('truncateText caps long strings safely', () => {
  assert.equal(truncateText('hello', 10), 'hello');
  const long = truncateText('a'.repeat(MAX_ARG_CHARS + 50));
  assert.ok(long.length < MAX_ARG_CHARS + 30);
  assert.ok(long.endsWith('[truncated]'));
});

test('buildSandboxDocument enforces inner CSP and embeds sessionId safely', () => {
  const doc = buildSandboxDocument({
    sessionId: 'sess-123',
    html: '<p>Hi</p>',
    css: 'p { color: red; } </style>',
    js: 'console.log("</script>");',
  });
  assert.ok(doc.includes("default-src 'none'"));
  assert.ok(doc.includes("connect-src 'none'"));
  assert.ok(doc.includes('"sess-123"'));
  assert.ok(doc.includes('<\\/style>'));
  assert.ok(doc.includes('<\\/script>'));
  assert.ok(!doc.includes('allow-same-origin'));
});

test('validateSandboxMessage accepts valid opaque-origin message and rejects spoofed or stale ones', () => {
  const win = { id: 'iframe-win' };
  const otherWin = { id: 'other-win' };
  const validEvent = {
    source: win,
    origin: 'null',
    data: {
      source: SANDBOX_SOURCE,
      sessionId: 'sess-1',
      level: 'warn',
      args: ['Hello', 'world'],
    },
  };

  assert.deepEqual(validateSandboxMessage(validEvent, win, 'sess-1'), {
    level: 'warn',
    text: 'Hello world',
  });

  // Wrong window source
  assert.equal(validateSandboxMessage({ ...validEvent, source: otherWin }, win, 'sess-1'), null);
  // Non-opaque origin
  assert.equal(validateSandboxMessage({ ...validEvent, origin: 'https://evil.example' }, win, 'sess-1'), null);
  // Stale sessionId (after Stop / Reset)
  assert.equal(validateSandboxMessage(validEvent, win, 'sess-2'), null);
  // Wrong source tag
  assert.equal(
    validateSandboxMessage({ ...validEvent, data: { ...validEvent.data, source: 'other' } }, win, 'sess-1'),
    null,
  );
  // Invalid level
  assert.equal(
    validateSandboxMessage({ ...validEvent, data: { ...validEvent.data, level: 'eval' } }, win, 'sess-1'),
    null,
  );
  // Non-array args
  assert.equal(
    validateSandboxMessage({ ...validEvent, data: { ...validEvent.data, args: 'oops' } }, win, 'sess-1'),
    null,
  );
  // Malformed data
  assert.equal(validateSandboxMessage({ ...validEvent, data: null }, win, 'sess-1'), null);
  assert.equal(validateSandboxMessage({ ...validEvent, data: [] }, win, 'sess-1'), null);
});

test('buildStandaloneDownloadHtml escapes title and closing tags cleanly', () => {
  const html = buildStandaloneDownloadHtml({
    title: '<Test>',
    html: '<main>Demo</main>',
    css: 'main{padding:8px}</style>',
    js: 'console.log("</script>")',
  });
  assert.ok(html.includes('<title>&lt;Test&gt;</title>'));
  assert.ok(html.includes('<\\/style>'));
  assert.ok(html.includes('<\\/script>'));
});
