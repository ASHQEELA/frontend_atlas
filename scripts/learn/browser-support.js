/* Browser support table built from ATLAS_BASELINE. Filter by status and group. */
(() => {
  'use strict';
  const B = window.ATLAS_BASELINE;
  if (!B) return;
  const lessons = { 'anchor-positioning': 'anchor-positioning', has: 'has-selector', scope: 'scope-rule', 'starting-style': 'starting-style', 'light-dark': 'light-dark-and-oklch', oklch: 'light-dark-and-oklch', 'color-mix': 'light-dark-and-oklch', 'field-sizing': 'field-sizing', 'container-style-queries': 'container-style-queries', dvh: 'viewport-and-line-units', lh: 'viewport-and-line-units', open: 'open-and-user-invalid', 'user-invalid': 'open-and-user-invalid', subgrid: 'subgrid' };
  const body = document.getElementById('bs-body');
  const count = document.getElementById('bs-count');
  const rows = Object.entries(B.features).map(([id, f]) => ({ id, ...f }));
  let status = 'all';
  let group = 'all';
  const order = { limited: 0, newly: 1, widely: 2 };
  function render() {
    const found = rows.filter((r) => (status === 'all' || r.status === status) && (group === 'all' || r.group === group)).sort((a, b) => order[a.status] - order[b.status] || a.name.localeCompare(b.name));
    body.replaceChildren();
    for (const r of found) {
      const tr = document.createElement('tr');
      const c1 = document.createElement('th'); c1.scope = 'row'; c1.textContent = r.name;
      const c2 = document.createElement('td'); c2.append(B.chip(r.id, true));
      const c3 = document.createElement('td'); c3.textContent = r.since;
      const c4 = document.createElement('td'); c4.textContent = r.basis === 'rule' ? 'Date rule' : r.basis === 'list' ? 'web.dev 2026 list' : r.basis;
      const c5 = document.createElement('td');
      if (lessons[r.id]) { const a = document.createElement('a'); a.href = 'modern-css/css-' + lessons[r.id] + '.html'; a.textContent = 'Lesson'; c5.append(a, document.createTextNode(' · ')); }
      const m = document.createElement('a'); m.href = r.mdn; m.textContent = 'MDN'; c5.append(m);
      tr.append(c1, c2, c3, c4, c5);
      body.append(tr);
    }
    count.textContent = `${found.length} of ${rows.length} features`;
  }
  function wire(id, set) {
    const wrap = document.getElementById(id);
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      wrap.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      set(b.dataset.v); render();
    });
  }
  wire('bs-status', (v) => { status = v; });
  wire('bs-group', (v) => { group = v; });
  render();
})();
