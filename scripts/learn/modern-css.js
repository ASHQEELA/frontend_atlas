/* Modern CSS track: copy buttons, studied state, inline quiz, progress. Storage is local only. */
(() => {
  'use strict';
  const KEY = 'atlas.modern.v1';
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
  const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } };
  const state = read();

  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const code = document.getElementById(b.dataset.copy);
    const status = b.parentElement.querySelector('.copy-status');
    try { await navigator.clipboard.writeText(code.textContent); if (status) status.textContent = 'Copied.'; }
    catch { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); if (status) status.textContent = 'Selected. Press Ctrl C to copy.'; }
  }));

  const studied = document.getElementById('studied');
  if (studied) {
    const slug = studied.dataset.lesson;
    const paint = () => { const on = state[slug]?.done === true; studied.setAttribute('aria-pressed', String(on)); studied.textContent = on ? 'Studied' : 'Mark studied'; };
    paint();
    studied.addEventListener('click', () => {
      const on = !(state[slug]?.done === true);
      state[slug] = { done: on, t: Date.now() };
      const ok = write(state);
      paint();
      document.getElementById('studied-status').textContent = ok ? (on ? 'Saved in this browser.' : 'Removed.') : 'Storage is blocked. Progress lasts for this visit only.';
      if (on && window.AtlasActivity) window.AtlasActivity.log('lesson', 'modern-css-' + slug);
    });
  }

  document.querySelectorAll('form.quiz').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const pick = f.querySelector('input:checked');
    const out = f.querySelector('.quiz-result');
    if (!pick) { out.textContent = 'Choose an answer first.'; return; }
    const right = Number(pick.value) === Number(f.dataset.answer);
    out.textContent = (right ? 'Correct. ' : 'Not quite. ') + f.dataset.explain;
    out.className = 'quiz-result ' + (right ? 'ok' : 'no');
  }));

  const total = document.querySelectorAll('.track-card').length;
  if (total) {
    let n = 0;
    document.querySelectorAll('[data-done]').forEach((el) => { if (state[el.dataset.done]?.done) { el.hidden = false; n += 1; } });
    document.getElementById('track-progress').textContent = `${n} of ${total} lessons studied. Saved in this browser.`;
  }
})();
