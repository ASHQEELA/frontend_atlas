/* Engineering track: lesson progress, module progress, hub filters. Storage is local only. */
(() => {
  'use strict';
  const KEY = 'atlas.expansion.v1';
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
  const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } };
  const state = read();
  const DATA = window.ATLAS_EXPANSION || {};
  const done = (id) => state[id] === true;
  const count = (ids) => ids.filter(done).length;

  function paintModule() {
    const boxes = document.querySelectorAll('input[data-lesson]');
    if (!boxes.length) return;
    let n = 0;
    boxes.forEach((b) => { b.checked = done(b.dataset.lesson); if (b.checked) n += 1; });
    const bar = document.getElementById('mod-bar');
    if (bar) bar.value = n;
    const c = document.getElementById('mod-count');
    if (c) c.textContent = `${n} of ${boxes.length} studied`;
    const o = document.getElementById('outcome');
    if (o) o.checked = done('outcome:' + o.dataset.outcome);
  }

  function paintHub() {
    const bar = document.getElementById('all-bar');
    if (!bar) return;
    let total = 0;
    let n = 0;
    Object.entries(DATA).forEach(([mod, ids]) => {
      const k = count(ids);
      total += ids.length;
      n += k;
      document.querySelectorAll(`[data-prog="${mod}"]`).forEach((el) => { el.textContent = `${k} of ${ids.length} studied`; });
    });
    bar.max = total;
    bar.value = n;
    document.getElementById('all-count').textContent = `${n} of ${total} lessons studied`;
  }

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement)) return;
    const id = t.dataset.lesson || (t.dataset.outcome ? 'outcome:' + t.dataset.outcome : '');
    if (!id) return;
    if (t.checked) state[id] = true; else delete state[id];
    write(state);
    paintModule();
    if (t.checked && window.AtlasActivity && t.dataset.lesson) window.AtlasActivity.log('lesson', 'eng-' + id);
  });

  /* Hub filters */
  const filters = { track: null, prio: null };
  const cards = [...document.querySelectorAll('.exp-card')];
  function applyFilters() {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!filters.track || c.dataset.track === filters.track) && (!filters.prio || c.dataset.prio === filters.prio);
      c.hidden = !ok;
      if (ok) shown += 1;
    });
    document.querySelectorAll('[data-track-group]').forEach((g) => { g.hidden = !g.querySelector('.exp-card:not([hidden])'); });
    const s = document.getElementById('exp-shown');
    if (s) s.textContent = shown === cards.length ? `Showing all ${shown} modules.` : `Showing ${shown} of ${cards.length} modules.`;
  }
  document.querySelectorAll('.exp-filter').forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.f;
    filters[f] = filters[f] === b.dataset.v ? null : b.dataset.v;
    document.querySelectorAll(`.exp-filter[data-f="${f}"]`).forEach((x) => x.setAttribute('aria-pressed', String(filters[f] === x.dataset.v)));
    applyFilters();
  }));
  const clear = document.getElementById('exp-clear');
  if (clear) clear.addEventListener('click', () => {
    filters.track = null; filters.prio = null;
    document.querySelectorAll('.exp-filter').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    applyFilters();
  });

  paintModule();
  paintHub();
})();
