(function () {
  'use strict';
  const A = window.ATLAS_ACADEMY;
  const KEY = 'atlas.review.v1';
  const GAP = [1, 3, 7, 14, 30]; /* days until the next review, by box 1 to 5 */
  const NEW_PER_DAY = 10;
  const $ = (s) => document.querySelector(s);
  const el = (t, a, x) => { const n = document.createElement(t); Object.entries(a || {}).forEach(([k, v]) => n.setAttribute(k, v)); if (x != null) n.textContent = x; return n; };
  const day = (d) => { const x = d || new Date(); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return day(d); };
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && v.cards ? v : { cards: {}, introduced: {} }; } catch (e) { return { cards: {}, introduced: {} }; } };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked */ } };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* Only questions with 3 or more options and a real explanation join the queue. */
  const bank = (A ? A.questions : []).filter((q) => q.options.length >= 3 && !/^Correct answer:/.test(q.explanation || ''));
  let state = read();
  let queue = [];
  let idx = 0;
  let right = 0;
  let answered = false;

  function buildQueue() {
    const t = day();
    const due = bank.filter((q) => state.cards[q.id] && state.cards[q.id].due <= t);
    const used = state.introduced[t] || 0;
    const fresh = shuffle(bank.filter((q) => !state.cards[q.id])).slice(0, Math.max(0, NEW_PER_DAY - used));
    return { due: shuffle(due), fresh };
  }

  function stats() {
    const t = day();
    const cards = Object.values(state.cards);
    const dueN = bank.filter((q) => state.cards[q.id] && state.cards[q.id].due <= t).length;
    const q = buildQueue();
    $('#rv-stats').textContent = '';
    [['Due today', dueN], ['New today', q.fresh.length], ['Learning', cards.filter((c) => c.box < 4).length], ['Known well', cards.filter((c) => c.box >= 4).length], ['In bank', bank.length]].forEach(([l, n]) => {
      const d = el('div', { class: 'rv-stat' }); d.append(el('strong', {}, String(n)), el('span', {}, l)); $('#rv-stats').append(d);
    });
    $('#rv-start').disabled = dueN + q.fresh.length === 0;
    $('#rv-empty').hidden = dueN + q.fresh.length > 0;
    if (dueN + q.fresh.length === 0) {
      const next = cards.map((c) => c.due).sort()[0];
      $('#rv-empty').textContent = next ? `You are done for today. Your next review is due on ${next}.` : 'No questions available.';
    }
  }

  function show() {
    const q = queue[idx];
    answered = false;
    $('#rv-progress').textContent = `Question ${idx + 1} of ${queue.length}`;
    $('#rv-prompt').textContent = q.prompt;
    const mod = A.modules.find((m) => m.id === `module-${String(q.module).padStart(2, '0')}`);
    $('#rv-mod').textContent = mod ? mod.title : '';
    const box = $('#rv-options'); box.textContent = '';
    const order = shuffle(q.options.map((o, i) => ({ o, i })));
    order.forEach((x, k) => {
      const id = `rv-o${k}`;
      const lab = el('label', { for: id, class: 'rv-opt' });
      const inp = el('input', { type: 'radio', name: 'rv', id, value: String(x.i) });
      lab.append(inp, el('span', {}, x.o));
      box.append(lab);
    });
    $('#rv-feedback').hidden = true;
    $('#rv-check').hidden = false; $('#rv-check').disabled = true;
    $('#rv-next').hidden = true;
    box.querySelector('input').focus();
  }

  function grade() {
    if (answered) return;
    const q = queue[idx];
    const pick = document.querySelector('input[name=rv]:checked');
    if (!pick) return;
    answered = true;
    const ok = Number(pick.value) === q.correct;
    const t = day();
    const c = state.cards[q.id] || { box: 0, due: t, seen: 0 };
    if (!state.cards[q.id]) state.introduced[t] = (state.introduced[t] || 0) + 1;
    c.box = ok ? Math.min(5, c.box + 1) : 1;
    c.due = addDays(GAP[c.box - 1]);
    c.seen++;
    state.cards[q.id] = c;
    save(state);
    if (ok) right++;
    document.querySelectorAll('.rv-opt').forEach((l) => {
      const i = Number(l.querySelector('input').value);
      l.querySelector('input').disabled = true;
      if (i === q.correct) l.classList.add('ok');
      else if (l.querySelector('input').checked) l.classList.add('bad');
    });
    const f = $('#rv-feedback'); f.textContent = '';
    f.append(el('strong', {}, ok ? 'Correct. ' : `Not quite. The answer is "${q.options[q.correct]}". `), document.createTextNode(q.explanation + ' '));
    const mod = A.modules.find((m) => m.id === `module-${String(q.module).padStart(2, '0')}`);
    if (mod) f.append(el('a', { href: `modules/${mod.url}` }, 'Review the module'));
    f.append(el('p', { class: 'rv-due' }, `Next review in ${GAP[c.box - 1]} ${GAP[c.box - 1] === 1 ? 'day' : 'days'}.`));
    f.hidden = false;
    $('#rv-check').hidden = true;
    const n = $('#rv-next'); n.hidden = false; n.textContent = idx + 1 < queue.length ? 'Next question' : 'Finish';
    n.focus();
  }

  function finish() {
    $('#rv-session').hidden = true;
    const r = $('#rv-done'); r.hidden = false;
    $('#rv-done-text').textContent = `You answered ${right} of ${queue.length} correctly. Missed questions return tomorrow.`;
    try { if (window.AtlasActivity) window.AtlasActivity.log('review', day()); } catch (e) { /* ignore */ }
    stats();
    $('#rv-done-btn').focus();
  }

  function start() {
    const q = buildQueue();
    queue = q.due.concat(q.fresh);
    if (!queue.length) return;
    idx = 0; right = 0;
    $('#rv-intro').hidden = true; $('#rv-done').hidden = true; $('#rv-session').hidden = false;
    show();
  }

  if (!A || !bank.length) { $('#rv-intro').textContent = 'The question bank did not load.'; return; }
  document.addEventListener('change', (e) => { if (e.target.name === 'rv') $('#rv-check').disabled = false; });
  $('#rv-start').addEventListener('click', start);
  $('#rv-check').addEventListener('click', grade);
  $('#rv-next').addEventListener('click', () => { idx++; if (idx < queue.length) show(); else finish(); });
  $('#rv-done-btn').addEventListener('click', () => { $('#rv-done').hidden = true; $('#rv-intro').hidden = false; stats(); $('#rv-start').focus(); });
  $('#rv-reset').addEventListener('click', () => { if (confirm('Clear your review schedule?')) { state = { cards: {}, introduced: {} }; save(state); stats(); } });
  stats();
  window.AtlasReview = { dueCount() { const t = day(); const s = read(); return bank.filter((q) => s.cards[q.id] && s.cards[q.id].due <= t).length; } };
})();
