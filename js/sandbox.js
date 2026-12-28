// BuildLab — Isolated Sandboxed Preview Runner (v0.3, MIT License)
// Security rules (docs/ARCHITECTURE.md Section 7):
//   - iframe uses sandbox="allow-scripts" ONLY (never allow-same-origin,
//     never allow-top-navigation, never allow-popups, never allow-forms, never allow-modals).
//   - srcdoc includes a strict inner CSP blocking network/fetch/external origins.
//   - Parent validates event.source, event.origin === 'null', sessionId, schema, level, and size.
//   - Console output renders strictly via textContent (zero innerHTML).

import { el, clear, announce } from './utils/dom.js';
import { copyText } from './utils/copy.js';
import { downloadTextFile } from './playgrounds.js';

export const SANDBOX_SOURCE = 'buildlab-sandbox';
export const ALLOWED_LEVELS = ['log', 'info', 'warn', 'error', 'clear'];
export const MAX_LOG_ENTRIES = 100;
export const MAX_ARGS = 20;
export const MAX_ARG_CHARS = 1000;
export const MAX_CODE_CHARS = 25000;

/**
 * Prevents user code from prematurely breaking out of <style> or <script> tags.
 */
export function escapeClosingTag(code, tagName) {
  const safe = String(code ?? '');
  const pattern = new RegExp(`</(${tagName})`, 'gi');
  return safe.replace(pattern, '<\\/$1');
}

/**
 * Truncates a string defensively to avoid freezing the parent DOM.
 */
export function truncateText(value, maxChars = MAX_ARG_CHARS) {
  const str = String(value ?? '');
  return str.length > maxChars ? `${str.slice(0, maxChars)}… [truncated]` : str;
}

/**
 * Generates a unique per-run session ID so stale messages from old iframes are ignored.
 */
export function createSessionId() {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `sb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Builds the isolated HTML document injected into iframe.srcdoc.
 * Pure function so it can be unit-tested directly in Node.
 */
export function buildSandboxDocument({ sessionId, html = '', css = '', js = '' }) {
  const safeSession = JSON.stringify(String(sessionId || ''));
  const safeCss = escapeClosingTag(css, 'style');
  const safeJs = escapeClosingTag(js, 'script');
  const safeHtml = String(html ?? '');

  // Bridge runs inside the opaque-origin iframe BEFORE learner script.
  // postMessage uses '*' strictly because opaque origin is 'null' and cannot target parent origin;
  // ALL verification happens on the parent receiver in validateSandboxMessage().
  const bridgeScript = `
(() => {
  const SESSION = ${safeSession};
  const SOURCE = ${JSON.stringify(SANDBOX_SOURCE)};
  const MAX_ARGS = ${MAX_ARGS};
  const MAX_CHARS = ${MAX_ARG_CHARS};

  function serialize(val, depth = 0) {
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    const t = typeof val;
    if (t === 'string') return val.length > MAX_CHARS ? val.slice(0, MAX_CHARS) + '…' : val;
    if (t === 'number' || t === 'boolean' || t === 'bigint') return String(val);
    if (t === 'symbol') return val.toString();
    if (t === 'function') return '[Function ' + (val.name || 'anonymous') + ']';
    if (val instanceof Error) {
      return (val.name || 'Error') + ': ' + (val.message || '');
    }
    if (typeof Node !== 'undefined' && val instanceof Node) {
      return val.nodeType === 1 ? '<' + val.tagName.toLowerCase() + '>' : '[Node]';
    }
    if (depth >= 2) return Array.isArray(val) ? '[Array]' : '[Object]';
    try {
      const seen = new WeakSet();
      const json = JSON.stringify(val, (_k, v) => {
        if (typeof v === 'object' && v !== null) {
          if (seen.has(v)) return '[Circular]';
          seen.add(v);
        }
        if (typeof v === 'function') return '[Function ' + (v.name || 'anonymous') + ']';
        if (typeof v === 'undefined') return 'undefined';
        return v;
      });
      if (json && json.length > MAX_CHARS) return json.slice(0, MAX_CHARS) + '…';
      return json || String(val);
    } catch {
      return Object.prototype.toString.call(val);
    }
  }

  function emit(level, args) {
    try {
      const list = Array.prototype.slice.call(args, 0, MAX_ARGS).map((a) => serialize(a));
      window.parent.postMessage({ source: SOURCE, sessionId: SESSION, level, args: list }, '*');
    } catch {}
  }

  const methods = ['log', 'info', 'warn', 'error'];
  for (const level of methods) {
    const orig = console[level] ? console[level].bind(console) : null;
    console[level] = (...args) => {
      emit(level, args);
      if (orig) orig(...args);
    };
  }
  const origClear = console.clear ? console.clear.bind(console) : null;
  console.clear = () => {
    emit('clear', []);
    if (origClear) origClear();
  };

  window.addEventListener('error', (event) => {
    const loc = event.lineno ? ' (line ' + event.lineno + ')' : '';
    const errText = event.error instanceof Error
      ? (event.error.name || 'Error') + ': ' + (event.error.message || event.message)
      : (event.message || 'Runtime error');
    emit('error', [errText + loc]);
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason instanceof Error
      ? (event.reason.name || 'Error') + ': ' + (event.reason.message || '')
      : serialize(event.reason);
    emit('error', ['Unhandled promise rejection: ' + reason]);
  });
})();`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none';">
    <title>BuildLab Sandbox Preview</title>
    <style>
      body { font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; margin: 12px; line-height: 1.5; color: #1a1916; background: #ffffff; }
      ${safeCss}
    </style>
  </head>
  <body>
    ${safeHtml}
    <script>${bridgeScript}<\/script>
    <script>${safeJs}<\/script>
  </body>
</html>`;
}

/**
 * Pure validator for incoming window 'message' events from the sandboxed iframe.
 * Rejects spoofed origins, wrong window sources, stale session IDs, invalid levels, and bad shapes.
 */
export function validateSandboxMessage(event, expectedWindow, expectedSessionId) {
  if (!event || !expectedWindow || !expectedSessionId) return null;
  if (event.source !== expectedWindow) return null;
  // Opaque-origin sandboxed iframes (allow-scripts without allow-same-origin) report origin === 'null'.
  if (event.origin !== 'null') return null;

  const data = event.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  if (data.source !== SANDBOX_SOURCE) return null;
  if (data.sessionId !== expectedSessionId) return null;
  if (!ALLOWED_LEVELS.includes(data.level)) return null;
  if (!Array.isArray(data.args)) return null;

  const safeArgs = data.args.slice(0, MAX_ARGS).map((item) => truncateText(item, MAX_ARG_CHARS));
  return {
    level: data.level,
    text: safeArgs.join(' '),
  };
}

/**
 * Builds a complete standalone HTML file string for downloading the learner's current edits.
 */
export function buildStandaloneDownloadHtml({ title = 'BuildLab Example', html = '', css = '', js = '' }) {
  const safeTitle = String(title).replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeCss = escapeClosingTag(css, 'style');
  const safeJs = escapeClosingTag(js, 'script');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${safeTitle}</title>
    <style>
${safeCss}
    </style>
  </head>
  <body>
${html}
${js.trim() ? `    <script>\n${safeJs}\n    </script>` : ''}
  </body>
</html>
`;
}

/**
 * Renders an interactive, isolated sandbox card and returns { node, dispose }.
 * Callers MUST call dispose() on route unmount to detach the window message listener.
 */
export function createSandboxWidget(config) {
  const defaults = {
    html: config.html || '',
    css: config.css || '',
    js: config.js || '',
  };

  let activeSessionId = null;
  let activeIframe = null;
  let logCount = 0;
  let truncatedNoticeShown = false;
  let previewMode = 'full';
  let activeTab = config.defaultTab || (defaults.js.trim() && !defaults.html.trim() ? 'js' : 'html');

  const panelIds = {
    html: `sb-${config.id}-html`,
    css: `sb-${config.id}-css`,
    js: `sb-${config.id}-js`,
  };

  const textareas = {
    html: el('textarea', {
      id: panelIds.html,
      class: 'sandbox-editor',
      spellcheck: 'false',
      'aria-label': `${config.title} — HTML code`,
      maxlength: String(MAX_CODE_CHARS),
    }),
    css: el('textarea', {
      id: panelIds.css,
      class: 'sandbox-editor',
      spellcheck: 'false',
      'aria-label': `${config.title} — CSS code`,
      maxlength: String(MAX_CODE_CHARS),
    }),
    js: el('textarea', {
      id: panelIds.js,
      class: 'sandbox-editor',
      spellcheck: 'false',
      'aria-label': `${config.title} — JavaScript code`,
      maxlength: String(MAX_CODE_CHARS),
    }),
  };
  textareas.html.value = defaults.html;
  textareas.css.value = defaults.css;
  textareas.js.value = defaults.js;

  const consoleList = el('ul', {
    class: 'sandbox-console-list',
    'aria-label': 'Sandbox console output',
  });
  const statusBadge = el('span', { class: 'badge badge-optional', text: 'Idle' });
  const previewHost = el('div', { class: 'sandbox-preview-host' });

  function resetConsole(placeholderText = null) {
    clear(consoleList);
    logCount = 0;
    truncatedNoticeShown = false;
    if (placeholderText) {
      consoleList.appendChild(el('li', { class: 'sandbox-log is-muted', text: placeholderText }));
    }
  }

  function appendLog(level, text) {
    if (level === 'clear') {
      resetConsole('Console cleared.');
      return;
    }
    if (logCount === 0 && consoleList.firstChild?.classList?.contains('is-muted')) {
      clear(consoleList);
    }
    if (logCount >= MAX_LOG_ENTRIES) {
      if (!truncatedNoticeShown) {
        truncatedNoticeShown = true;
        consoleList.appendChild(
          el('li', { class: 'sandbox-log is-warn', text: `Output truncated at ${MAX_LOG_ENTRIES} entries.` }),
        );
      }
      return;
    }
    logCount += 1;
    const prefix = level === 'log' ? '›' : level.toUpperCase();
    consoleList.appendChild(
      el(
        'li',
        { class: `sandbox-log is-${level}` },
        el('span', { class: 'sandbox-log-prefix', text: prefix }),
        el('span', { class: 'sandbox-log-text', text }),
      ),
    );
  }

  function onMessage(event) {
    if (!activeIframe || !activeSessionId) return;
    const parsed = validateSandboxMessage(event, activeIframe.contentWindow, activeSessionId);
    if (!parsed) return;
    appendLog(parsed.level, parsed.text);
  }

  window.addEventListener('message', onMessage);

  function stop(message = 'Stopped. Click Run to execute again.') {
    activeSessionId = null;
    if (activeIframe) {
      activeIframe.remove();
      activeIframe = null;
    }
    clear(previewHost);
    previewHost.appendChild(el('p', { class: 'sandbox-placeholder', text: message }));
    statusBadge.className = 'badge badge-optional';
    statusBadge.textContent = 'Stopped';
  }

  function run() {
    const html = textareas.html.value.slice(0, MAX_CODE_CHARS);
    const css = textareas.css.value.slice(0, MAX_CODE_CHARS);
    const js = textareas.js.value.slice(0, MAX_CODE_CHARS);

    activeSessionId = createSessionId();
    if (activeIframe) activeIframe.remove();
    clear(previewHost);
    resetConsole('Waiting for console output…');

    const iframe = document.createElement('iframe');
    iframe.className = previewMode === 'mobile' ? 'sandbox-iframe is-mobile' : 'sandbox-iframe';
    // Critical security boundary: allow-scripts ONLY (opaque null origin).
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.setAttribute('referrerpolicy', 'no-referrer');
    iframe.setAttribute('title', `${config.title} live preview`);
    iframe.srcdoc = buildSandboxDocument({ sessionId: activeSessionId, html, css, js });

    activeIframe = iframe;
    previewHost.appendChild(iframe);
    statusBadge.className = 'badge badge-ready';
    statusBadge.textContent = 'Running (isolated)';
    announce(`Sandbox started for ${config.title}.`);
  }

  function resetAll() {
    textareas.html.value = defaults.html;
    textareas.css.value = defaults.css;
    textareas.js.value = defaults.js;
    if (config.autoRun) {
      run();
    } else {
      stop('Reset to starter code. Click Run to execute.');
      resetConsole('Console ready. Output appears here when you run the snippet.');
    }
    announce('Sandbox reset to original starter code.');
  }

  // Editor tabs (HTML / CSS / JS)
  const tabButtons = {};
  const tabPanels = {};
  function selectTab(name) {
    activeTab = name;
    for (const key of ['html', 'css', 'js']) {
      const selected = key === activeTab;
      tabButtons[key].setAttribute('aria-selected', String(selected));
      tabButtons[key].classList.toggle('is-active', selected);
      tabPanels[key].hidden = !selected;
    }
  }

  const tabBar = el(
    'div',
    { class: 'sandbox-tabs', role: 'tablist', 'aria-label': `${config.title} code tabs` },
    ['html', 'css', 'js'].map((key) => {
      const label = key.toUpperCase();
      const btn = el('button', {
        type: 'button',
        role: 'tab',
        class: 'sandbox-tab',
        'aria-selected': String(key === activeTab),
        'aria-controls': `${panelIds[key]}-panel`,
        text: label,
        onClick: () => selectTab(key),
      });
      tabButtons[key] = btn;
      return btn;
    }),
  );

  for (const key of ['html', 'css', 'js']) {
    tabPanels[key] = el(
      'div',
      {
        id: `${panelIds[key]}-panel`,
        class: 'sandbox-panel',
        role: 'tabpanel',
        hidden: key !== activeTab,
      },
      el('label', { class: 'sr-only', for: panelIds[key], text: `${key.toUpperCase()} editor for ${config.title}` }),
      textareas[key],
    );
  }
  selectTab(activeTab);

  // Width toggle (Full / Mobile 360px)
  const widthToggleBtn = el('button', {
    type: 'button',
    class: 'btn btn-sm',
    text: 'Preview: Full',
    'aria-pressed': 'false',
    onClick: () => {
      previewMode = previewMode === 'full' ? 'mobile' : 'full';
      const isMobile = previewMode === 'mobile';
      widthToggleBtn.textContent = isMobile ? 'Preview: 360px' : 'Preview: Full';
      widthToggleBtn.setAttribute('aria-pressed', String(isMobile));
      if (activeIframe) {
        activeIframe.classList.toggle('is-mobile', isMobile);
      }
      announce(`Preview width set to ${isMobile ? '360 pixels mobile' : 'full width'}.`);
    },
  });

  const copyBtn = el('button', {
    type: 'button',
    class: 'btn btn-sm',
    text: 'Copy active tab',
    onClick: () => copyText(textareas[activeTab].value, copyBtn),
  });

  const downloadBtn = el('button', {
    type: 'button',
    class: 'btn btn-sm',
    text: 'Download .html',
    onClick: () => {
      const content = buildStandaloneDownloadHtml({
        title: config.title,
        html: textareas.html.value,
        css: textareas.css.value,
        js: textareas.js.value,
      });
      const filename = `${config.id.toLowerCase().replace(/[^a-z0-9-]+/g, '-')}.html`;
      downloadTextFile(filename, content);
      announce(`Downloaded ${filename}.`);
    },
  });

  const node = el(
    'div',
    { class: 'sandbox-card' },
    el(
      'div',
      { class: 'sandbox-header' },
      el(
        'div',
        { class: 'sandbox-title-row' },
        el('span', { class: 'code-label', text: config.title }),
        statusBadge,
      ),
      el(
        'div',
        { class: 'btn-row' },
        el('button', { type: 'button', class: 'btn btn-primary btn-sm', text: 'Run', onClick: run }),
        el('button', { type: 'button', class: 'btn btn-sm', text: 'Stop', onClick: () => stop() }),
        el('button', { type: 'button', class: 'btn btn-sm', text: 'Reset', onClick: resetAll }),
        copyBtn,
        downloadBtn,
      ),
    ),
    config.description ? el('p', { class: 'sandbox-desc', text: config.description }) : null,
    el(
      'div',
      { class: 'sandbox-workspace' },
      el(
        'div',
        { class: 'sandbox-editors-col' },
        tabBar,
        tabPanels.html,
        tabPanels.css,
        tabPanels.js,
      ),
      el(
        'div',
        { class: 'sandbox-output-col' },
        el(
          'div',
          { class: 'sandbox-pane-bar' },
          el('span', { class: 'sandbox-pane-label', text: 'Preview (opaque sandbox)' }),
          widthToggleBtn,
        ),
        previewHost,
        el(
          'div',
          { class: 'sandbox-pane-bar' },
          el('span', { class: 'sandbox-pane-label', text: 'Console' }),
          el('button', {
            type: 'button',
            class: 'btn btn-sm',
            text: 'Clear',
            onClick: () => resetConsole('Console cleared.'),
          }),
        ),
        consoleList,
      ),
    ),
    el(
      'p',
      {
        class: 'sandbox-footnote',
        text: 'Security: runs inside an isolated opaque-origin iframe (sandbox="allow-scripts" only, external network blocked). Learner code cannot read BuildLab storage, cookies, or parent DOM.',
      },
    ),
  );

  // Initialize cleanly
  resetConsole('Console ready. Output appears here when you run the snippet.');
  if (config.autoRun) {
    run();
  } else {
    stop('Click Run to execute this snippet in an isolated sandbox.');
  }

  return {
    node,
    dispose() {
      activeSessionId = null;
      window.removeEventListener('message', onMessage);
      if (activeIframe) {
        activeIframe.remove();
        activeIframe = null;
      }
    },
  };
}
