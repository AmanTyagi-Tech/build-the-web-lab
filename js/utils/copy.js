// BuildLab — Accessible Clipboard Copy Helper (MIT License)

import { announce } from './dom.js';

export async function copyText(text, triggerBtn = null) {
  const originalLabel = triggerBtn ? triggerBtn.textContent : '';
  let ok = false;

  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch {
    ok = false;
  }

  // Fallback for restricted contexts (e.g., older HTTP environments).
  if (!ok) {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      ok = document.execCommand('copy');
      document.body.removeChild(area);
    } catch {
      ok = false;
    }
  }

  if (triggerBtn) {
    triggerBtn.textContent = ok ? 'Copied' : 'Copy failed';
    triggerBtn.disabled = false;
    window.setTimeout(() => {
      triggerBtn.textContent = originalLabel;
    }, 1800);
  }

  announce(ok ? 'Code example copied to clipboard.' : 'Could not copy automatically. Please select and copy manually.');
  return ok;
}
