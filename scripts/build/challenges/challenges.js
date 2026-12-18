(function () {
  'use strict';
  const D = window.ATLAS_CHALLENGES || [];
  const RUN = window.ATLAS_CHALLENGE_RUNNER;
  const KEY = 'atlas.challenges.v1';
  const $ = (s, r) => (r || document).querySelector(s);
  const store = {
    read() { try { return JSON.parse(localStorage.getItem(KEY)) || { done: {}, code: {} }; } catch (e) { return { done: {}, code: {} }; } },
    write(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked */ } },
  };
  let state = store.read();
  let current = null;
  let frame = null;
  let lastRun = 0;

  const list = $('#ch-list');
  const count = $('#ch-count');
  const bar = $('#ch-bar');
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  let level = 'All';

  function el(tag, attrs, text) {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
    if (text != null) n.textContent = text;
    return n;
  }

  function renderProgress() {
    const done = D.filter((c) => state.done[c.id]).length;
    count.textContent = `${done} of ${D.length} solved`;
    bar.value = done;
    bar.max = D.length;
  }

  function renderList() {
    list.textContent = '';
    D.filter((c) => level === 'All' || c.level === level).forEach((c) => {
      const li = el('li');
      const b = el('button', { type: 'button', 'aria-current': current && current.id === c.id ? 'true' : 'false', 'data-id': c.id });
      b.append(el('span', { class: 'ch-mark', 'aria-hidden': 'true' }, state.done[c.id] ? '✓' : '○'));
      const t = el('span', { class: 'ch-t' });
      t.append(el('strong', {}, c.title), el('small', {}, `${c.level} · ${c.topic}`));
      b.append(t);
      if (state.done[c.id]) b.append(el('span', { class: 'sr-only' }, ' (solved)'));
      b.addEventListener('click', () => open(c.id, true));
      li.append(b);
      list.append(li);
    });
  }

  function renderFilters() {
    const box = $('#ch-levels');
    levels.forEach((l) => {
      const b = el('button', { type: 'button', 'aria-pressed': l === level ? 'true' : 'false' }, l);
      b.addEventListener('click', () => { level = l; [...box.children].forEach((x) => x.setAttribute('aria-pressed', x.textContent === l ? 'true' : 'false')); renderList(); });
      box.append(b);
    });
  }

  function open(id, push) {
    const c = D.find((x) => x.id === id) || D[0];
    current = c;
    $('#ch-title').textContent = c.title;
    $('#ch-goal').textContent = c.goal;
    $('#ch-why').textContent = c.why;
    $('#ch-level').textContent = `${c.level} · ${c.topic}`;
    $('#ch-code').value = state.code[c.id] != null ? state.code[c.id] : c.starter;
    $('#ch-hint').hidden = true; $('#ch-hint').textContent = '';
    $('#ch-note').textContent = c.note || '';
    $('#ch-results').textContent = '';
    $('#ch-summary').textContent = 'Run the checks to see your result.';
    $('#ch-summary').className = 'ch-summary';
    $('#ch-sol-wrap').hidden = true;
    buildFrame(c, c.starter && $('#ch-code').value, false);
    if (push) { try { history.replaceState(null, '', '#' + c.id); } catch (e) { /* ignore */ } }
    renderList();
  }

  function frameDoc(c, code) {
    const checks = '[' + c.checks.map((k) => `{label:${JSON.stringify(k.label)},run:${k.run.toString()}}`).join(',') + ']';
    const script = `(${RUN.toString()})(${checks},${JSON.stringify(c.id)});`.replace(/<\/(script)/gi, '<\\/$1');
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'none'\">" +
      '<style>body{font:16px/1.5 system-ui,sans-serif;margin:12px;color:#111;background:#fff}</style></head><body>' +
      code + '<script data-atlas-runner="1">window.addEventListener("load",function(){setTimeout(function(){' + script + '},30)});</script></body></html>';
  }

  function buildFrame(c, code, runChecks) {
    const host = $('#ch-preview');
    host.textContent = '';
    frame = el('iframe', { title: 'Live preview', sandbox: 'allow-scripts', class: 'ch-frame' });
    if (c.width) frame.style.maxWidth = c.width + 'px';
    const doc = runChecks ? frameDoc(c, code) : frameDoc(c, code).replace(/<script data-atlas-runner="1">[\s\S]*<\/script><\/body>/, '</body>');
    frame.srcdoc = doc;
    host.append(frame);
  }

  function run() {
    if (!current) return;
    state.code[current.id] = $('#ch-code').value;
    store.write(state);
    $('#ch-summary').textContent = 'Running checks…';
    lastRun = Date.now();
    buildFrame(current, $('#ch-code').value, true);
  }

  window.addEventListener('message', (e) => {
    if (!frame || e.source !== frame.contentWindow) return;
    const m = e.data;
    if (!m || m.type !== 'atlas-check' || !current || m.id !== current.id || !Array.isArray(m.results)) return;
    const ul = $('#ch-results');
    ul.textContent = '';
    let pass = 0;
    m.results.forEach((r) => {
      const li = el('li', { class: r.ok ? 'ok' : 'bad' });
      li.append(el('span', { class: 'ch-ic', 'aria-hidden': 'true' }, r.ok ? '✓' : '✗'));
      const t = el('span');
      t.append(el('span', { class: 'sr-only' }, r.ok ? 'Passed: ' : 'Failed: '), document.createTextNode(r.label));
      if (!r.ok && r.msg) t.append(el('small', {}, r.msg));
      li.append(t);
      ul.append(li);
      if (r.ok) pass++;
    });
    const all = pass === m.results.length;
    const s = $('#ch-summary');
    s.textContent = all ? `All ${pass} checks passed.` : `${pass} of ${m.results.length} checks passed.`;
    s.className = 'ch-summary ' + (all ? 'ok' : 'bad');
    document.documentElement.dataset.chResult = all ? 'pass' : 'fail';
    document.documentElement.dataset.chPass = String(pass);
    if (all && !state.done[current.id]) {
      state.done[current.id] = new Date().toISOString();
      store.write(state);
      try { if (window.AtlasActivity) window.AtlasActivity.log('challenge', current.id); } catch (err) { /* ignore */ }
      renderProgress(); renderList();
    }
  });

  $('#ch-run').addEventListener('click', run);
  $('#ch-reset').addEventListener('click', () => { if (!current) return; delete state.code[current.id]; store.write(state); open(current.id, false); });
  $('#ch-hintbtn').addEventListener('click', () => { const h = $('#ch-hint'); h.textContent = 'Hint: ' + current.hint; h.hidden = false; });
  $('#ch-solbtn').addEventListener('click', () => {
    const w = $('#ch-sol-wrap');
    $('#ch-sol').textContent = current.solution;
    w.hidden = false;
    w.querySelector('summary') && (w.open = true);
  });
  $('#ch-usesol').addEventListener('click', () => { $('#ch-code').value = current.solution; run(); });
  $('#ch-code').addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey && e.shiftKey === false && $('#ch-tabtrap').checked) {
      e.preventDefault();
      const t = e.target; const s = t.selectionStart;
      t.value = t.value.slice(0, s) + '  ' + t.value.slice(t.selectionEnd);
      t.selectionStart = t.selectionEnd = s + 2;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
  });
  $('#ch-reset-all').addEventListener('click', () => { if (confirm('Clear all solved marks and saved code?')) { state = { done: {}, code: {} }; store.write(state); renderProgress(); open(current ? current.id : D[0].id, false); } });

  renderFilters();
  renderProgress();
  const start = (location.hash || '').slice(1);
  open(D.some((c) => c.id === start) ? start : (D.find((c) => !state.done[c.id]) || D[0]).id, false);
})();
