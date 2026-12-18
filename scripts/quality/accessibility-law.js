(function () {
  'use strict';
  const W = window.ATLAS_WCAG || [];
  const $ = (s) => document.querySelector(s);
  const el = (t, a, x) => { const n = document.createElement(t); Object.entries(a || {}).forEach(([k, v]) => n.setAttribute(k, v)); if (x != null) n.textContent = x; return n; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dl = (name, text, type) => { const a = el('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const copy = (text, btn) => { const done = () => { const o = btn.textContent; btn.textContent = 'Copied'; setTimeout(() => { btn.textContent = o; }, 1500); }; if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => {}); };

  /* 1. Criteria explorer */
  const f = { level: 'all', p: 'all', q: '', onlyNew: false };
  function renderCriteria() {
    const box = $('#wc-list'); box.textContent = '';
    const q = f.q.toLowerCase();
    const rows = W.filter((c) => (f.level === 'all' || c.level === f.level) && (f.p === 'all' || c.p === f.p) && (!f.onlyNew || c.new) && (!q || (c.n + ' ' + c.name + ' ' + c.asks).toLowerCase().includes(q)));
    $('#wc-count').textContent = `${rows.length} of ${W.length} criteria`;
    rows.forEach((c) => {
      const d = el('details', { class: 'wc-item' });
      const s = el('summary');
      s.append(el('span', { class: 'wc-num' }, c.n), el('span', { class: 'wc-name' }, c.name), el('span', { class: 'wc-lv' }, c.level));
      if (c.new) s.append(el('span', { class: 'wc-new' }, 'New in 2.2'));
      d.append(s, el('p', {}, c.asks));
      const g = el('div', { class: 'wc-eg' });
      const a = el('p', { class: 'bad' }); a.append(el('strong', {}, 'Fails: '), document.createTextNode(c.fail));
      const b = el('p', { class: 'ok' }); b.append(el('strong', {}, 'Passes: '), document.createTextNode(c.pass));
      g.append(a, b); d.append(g);
      const more = el('p'); more.append(el('a', { href: `https://www.w3.org/WAI/WCAG22/Understanding/${c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.html`, rel: 'noopener' }, 'Read the W3C explanation')); d.append(more);
      box.append(d);
    });
  }
  function wireGroup(id, key) {
    const g = $(id);
    g.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; f[key] = b.dataset.v; [...g.children].forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); renderCriteria(); });
  }
  wireGroup('#wc-level', 'level'); wireGroup('#wc-p', 'p');
  $('#wc-q').addEventListener('input', (e) => { f.q = e.target.value; renderCriteria(); });
  $('#wc-new').addEventListener('change', (e) => { f.onlyNew = e.target.checked; renderCriteria(); });

  /* 2. Accessibility statement generator */
  const ids = ['org', 'site', 'std', 'status', 'issues', 'email', 'resp', 'date'];
  const v = (i) => ($('#st-' + i).value || '').trim();
  const STATUS = { full: 'fully conforms', partial: 'partially conforms', none: 'does not yet conform' };
  function statementData() {
    const d = v('date') || new Date().toISOString().slice(0, 10);
    return { org: v('org') || 'Your organisation', site: v('site') || 'your website', std: v('std'), status: STATUS[v('status')], issues: v('issues').split('\n').map((x) => x.trim()).filter(Boolean), email: v('email'), resp: v('resp') || '5 working days', date: d };
  }
  function statementMd() {
    const s = statementData();
    let m = `# Accessibility statement for ${s.site}\n\n${s.org} wants everyone to be able to use ${s.site}.\n\n## Conformance status\n\nThis website ${s.status} with ${s.std}. This statement is based on a self-assessment made on ${s.date}.\n\n`;
    m += `## Known limitations\n\n` + (s.issues.length ? s.issues.map((i) => `- ${i}`).join('\n') : 'We know of no limitations at the date of this statement.') + '\n\n';
    m += `## Feedback and contact\n\nIf you find a barrier, tell us at ${s.email || '[add an email address]'}. We reply within ${s.resp}.\n`;
    return m;
  }
  function statementHtml() {
    const s = statementData();
    return `<h1>Accessibility statement for ${esc(s.site)}</h1>\n<p>${esc(s.org)} wants everyone to be able to use ${esc(s.site)}.</p>\n<h2>Conformance status</h2>\n<p>This website ${esc(s.status)} with ${esc(s.std)}. This statement is based on a self-assessment made on ${esc(s.date)}.</p>\n<h2>Known limitations</h2>\n` +
      (s.issues.length ? `<ul>\n${s.issues.map((i) => `  <li>${esc(i)}</li>`).join('\n')}\n</ul>` : '<p>We know of no limitations at the date of this statement.</p>') +
      `\n<h2>Feedback and contact</h2>\n<p>If you find a barrier, tell us at ${s.email ? `<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>` : '[add an email address]'}. We reply within ${esc(s.resp)}.</p>\n`;
  }
  function renderStatement() { $('#st-out').value = $('#st-fmt').value === 'md' ? statementMd() : statementHtml(); }
  ids.forEach((i) => $('#st-' + i).addEventListener('input', renderStatement));
  $('#st-status').addEventListener('change', renderStatement); $('#st-std').addEventListener('change', renderStatement); $('#st-fmt').addEventListener('change', renderStatement);
  $('#st-copy').addEventListener('click', (e) => copy($('#st-out').value, e.currentTarget));
  $('#st-dl').addEventListener('click', () => { const md = $('#st-fmt').value === 'md'; dl(md ? 'accessibility-statement.md' : 'accessibility-statement.html', $('#st-out').value, md ? 'text/markdown' : 'text/html'); });
  $('#st-date').value = new Date().toISOString().slice(0, 10);

  /* 3. Conformance report */
  const KEY = 'atlas.a11y.report.v1';
  const OPTS = ['Not tested', 'Supports', 'Partially supports', 'Does not support', 'Not applicable'];
  let rep = {};
  try { rep = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { rep = {}; }
  const saveRep = () => { try { localStorage.setItem(KEY, JSON.stringify(rep)); } catch (e) { /* blocked */ } };
  function sum() {
    const c = {}; OPTS.forEach((o) => { c[o] = 0; });
    W.forEach((x) => { c[(rep[x.n] && rep[x.n].s) || 'Not tested']++; });
    $('#rp-sum').textContent = OPTS.map((o) => `${o}: ${c[o]}`).join(' · ');
  }
  function renderReport() {
    const tb = $('#rp-body'); tb.textContent = '';
    W.forEach((x) => {
      const tr = el('tr');
      const th = el('th', { scope: 'row' }); th.append(el('span', { class: 'wc-num' }, x.n), document.createTextNode(' ' + x.name)); tr.append(th, el('td', {}, x.level));
      const td = el('td'); const sel = el('select', { 'aria-label': `Status for ${x.n} ${x.name}` });
      OPTS.forEach((o) => { const op = el('option', { value: o }, o); if (((rep[x.n] && rep[x.n].s) || 'Not tested') === o) op.selected = true; sel.append(op); });
      sel.addEventListener('change', () => { rep[x.n] = Object.assign(rep[x.n] || {}, { s: sel.value }); saveRep(); sum(); });
      td.append(sel);
      const tn = el('td'); const inp = el('input', { type: 'text', 'aria-label': `Notes for ${x.n} ${x.name}`, value: (rep[x.n] && rep[x.n].t) || '', maxlength: '300' });
      inp.addEventListener('input', () => { rep[x.n] = Object.assign(rep[x.n] || {}, { t: inp.value }); saveRep(); });
      tn.append(inp); tr.append(td, tn); tb.append(tr);
    });
    sum();
  }
  const row = (x) => { const r = rep[x.n] || {}; return [x.n, x.name, x.level, r.s || 'Not tested', (r.t || '')]; };
  $('#rp-md').addEventListener('click', () => {
    const t = ($('#rp-title').value || 'Accessibility conformance report').trim();
    let m = `# ${t}\n\nStandard: WCAG 2.2 level A and AA. Date: ${new Date().toISOString().slice(0, 10)}\n\n| Criterion | Level | Result | Notes |\n|---|---|---|---|\n`;
    W.forEach((x) => { const r = row(x); m += `| ${r[0]} ${r[1]} | ${r[2]} | ${r[3]} | ${r[4].replace(/\|/g, '\\|').replace(/\n/g, ' ')} |\n`; });
    dl('conformance-report.md', m, 'text/markdown');
  });
  $('#rp-csv').addEventListener('click', () => {
    const q = (s) => `"${String(s).replace(/"/g, '""').replace(/^([=+\-@\t\r])/, "'$1")}"`;
    dl('conformance-report.csv', ['Criterion,Name,Level,Result,Notes'].concat(W.map((x) => row(x).map(q).join(','))).join('\r\n'), 'text/csv');
  });
  $('#rp-clear').addEventListener('click', () => { if (confirm('Clear every result and note?')) { rep = {}; saveRep(); renderReport(); } });

  renderCriteria(); renderStatement(); renderReport();
})();
