/* Engineering labs: ten small experiments. Everything runs in the browser. No network calls. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const h = (tag, attrs, ...kids) => {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, '');
      else if (v !== false && v != null) el.setAttribute(k, v);
    });
    kids.flat().forEach((c) => { if (c != null) el.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return el;
  };
  const btn = (label, fn, cls = 'btn-quiet') => h('button', { type: 'button', class: cls, onclick: fn }, label);
  const live = () => h('p', { role: 'status', 'aria-live': 'polite', class: 'exp-live' });
  const sel = (label, opts, fn, id) => {
    const s = h('select', { id }, opts.map(([v, t]) => h('option', { value: v }, t)));
    s.addEventListener('change', () => fn(s.value));
    return h('label', { class: 'exp-field', for: id }, label, ' ', s);
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? Math.min(ms, 40) : ms));
  const stage = (id) => document.querySelector(`[data-stage="${id}"]`);

  /* ---------- 1. Event loop simulator ---------- */
  const LOOP = {
    basic: { code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');",
      prog: [['log', 'A'], ['timeout', [['log', 'B']]], ['then', [['log', 'C']]], ['log', 'D']], answer: 'A D C B' },
    nested: { code: "setTimeout(() => console.log('T1'), 0);\nPromise.resolve().then(() => {\n  console.log('P1');\n  queueMicrotask(() => console.log('P2'));\n});\nsetTimeout(() => console.log('T2'), 0);\nconsole.log('S');",
      prog: [['timeout', [['log', 'T1']]], ['then', [['log', 'P1'], ['micro', [['log', 'P2']]]]], ['timeout', [['log', 'T2']]], ['log', 'S']], answer: 'S P1 P2 T1 T2' },
    timers: { code: "console.log('start');\nsetTimeout(() => {\n  console.log('T1');\n  Promise.resolve().then(() => console.log('P-in-T1'));\n}, 0);\nsetTimeout(() => console.log('T2'), 0);\nconsole.log('end');",
      prog: [['log', 'start'], ['timeout', [['log', 'T1'], ['then', [['log', 'P-in-T1']]]]], ['timeout', [['log', 'T2']]], ['log', 'end']], answer: 'start end T1 P-in-T1 T2' },
  };
  function eventLoop(root) {
    let key = 'basic'; let trace = []; let at = 0; let predicted = null;
    const code = h('pre', { tabindex: '0', class: 'exp-code' });
    const out = h('output', { class: 'exp-out', 'aria-live': 'off' });
    const status = live();
    const cols = { stack: h('ol', { class: 'exp-col' }), micro: h('ol', { class: 'exp-col' }), task: h('ol', { class: 'exp-col' }) };
    const note = h('p', { class: 'exp-fine' });
    const run = (prog) => {
      const T = []; const micro = []; const tasks = []; const logs = [];
      const snap = (msg, stack) => T.push({ msg, stack, micro: micro.map((m) => m.name), task: tasks.map((m) => m.name), logs: logs.slice() });
      const exec = (ops, label) => {
        snap(`Run ${label}`, [label]);
        ops.forEach(([op, arg]) => {
          if (op === 'log') { logs.push(arg); snap(`console.log('${arg}')`, [label, `log ${arg}`]); }
          if (op === 'timeout') { tasks.push({ name: 'timer callback', ops: arg }); snap('setTimeout adds a task', [label]); }
          if (op === 'then') { micro.push({ name: 'promise callback', ops: arg }); snap('then adds a microtask', [label]); }
          if (op === 'micro') { micro.push({ name: 'queueMicrotask callback', ops: arg }); snap('queueMicrotask adds a microtask', [label]); }
        });
      };
      exec(prog, 'script');
      for (let guard = 0; guard < 50; guard += 1) {
        while (micro.length) { const m = micro.shift(); exec(m.ops, m.name); }
        snap('Microtask queue empty. The browser may render now.', []);
        if (!tasks.length) break;
        const t = tasks.shift(); exec(t.ops, t.name);
      }
      snap('Done', []);
      return T;
    };
    const paint = () => {
      const s = trace[at];
      Object.entries({ stack: s.stack, micro: s.micro, task: s.task }).forEach(([k, arr]) => { cols[k].replaceChildren(...arr.map((x) => h('li', { text: x }))); if (!arr.length) cols[k].append(h('li', { class: 'exp-empty', text: 'empty' })); });
      out.textContent = s.logs.join(' ') || '(no output yet)';
      status.textContent = `Step ${at + 1} of ${trace.length}. ${s.msg}`;
    };
    const load = (k) => { key = k; trace = run(LOOP[k].prog); at = 0; predicted = null; code.textContent = LOOP[k].code; note.textContent = ''; paint(); };
    const guess = h('div', { class: 'exp-row' });
    const cand = (k) => { const a = LOOP[k].answer; const wrong = a.split(' ').reverse().join(' '); const wrong2 = a.split(' ').sort().join(' '); return [...new Set([a, wrong, wrong2])].sort(); };
    const drawGuess = () => {
      guess.replaceChildren(h('span', { text: 'Predict the output:' }), ...cand(key).map((c) => btn(c, () => {
        predicted = c;
        note.textContent = c === LOOP[key].answer ? 'Correct. Step through to see why.' : `Not quite. The real order is ${LOOP[key].answer}. Step through to see why.`;
      })));
    };
    root.append(
      h('p', { text: 'JavaScript runs one task at a time. After each task the engine empties the microtask queue, then the browser may render, then the next task starts. Promise callbacks are microtasks. Timer callbacks are tasks.' }),
      sel('Example', [['basic', 'Timer and promise'], ['nested', 'Microtask inside a microtask'], ['timers', 'Promise inside a timer']], (v) => { load(v); drawGuess(); }, 'el-ex'),
      code, guess, note,
      h('div', { class: 'exp-grid3' }, h('div', {}, h('h3', { text: 'Call stack' }), cols.stack), h('div', {}, h('h3', { text: 'Microtask queue' }), cols.micro), h('div', {}, h('h3', { text: 'Task queue' }), cols.task)),
      h('p', {}, 'Console: ', out),
      h('div', { class: 'exp-row' }, btn('Step', () => { if (at < trace.length - 1) { at += 1; paint(); } }, 'btn-primary'), btn('Run to end', () => { at = trace.length - 1; paint(); }), btn('Reset', () => { load(key); drawGuess(); })),
      status,
      h('p', { class: 'exp-task', text: 'Task: pick the "Promise inside a timer" example. Predict the order, then confirm it with Step. Explain why P-in-T1 comes before T2.' }));
    load('basic'); drawGuess();
  }

  /* ---------- 2. Rendering pipeline explorer ---------- */
  const PROPS = [
    ['width', 'layout', 'Changes the size of the box, so the browser must recalculate layout for it and for neighbors.'],
    ['margin-left', 'layout', 'Moves the box and may move siblings. Layout runs again.'],
    ['font-size', 'layout', 'Changes text size and line breaks. Layout runs again.'],
    ['display', 'layout', 'Changes how the box takes part in layout.'],
    ['top (positioned)', 'layout', 'Moves a positioned box. Prefer transform for movement.'],
    ['color', 'paint', 'No size change, so no layout. The pixels are painted again.'],
    ['background-color', 'paint', 'Repaint only.'],
    ['box-shadow', 'paint', 'Repaint only. Large blurs cost paint time.'],
    ['border-radius', 'paint', 'Repaint only.'],
    ['transform', 'composite', 'Runs on the compositor when the element has its own layer. No layout and no paint in the common case.'],
    ['opacity', 'composite', 'Compositor only in the common case.'],
  ];
  const STAGES = ['Style', 'Layout', 'Paint', 'Composite'];
  function rendering(root) {
    const list = h('div', { class: 'exp-radios', role: 'radiogroup', 'aria-label': 'CSS property to change' });
    const pipe = h('ol', { class: 'exp-pipe', 'aria-label': 'Pipeline stages that run' });
    const why = h('p', { role: 'status', 'aria-live': 'polite' });
    const pick = (i) => {
      const [name, from, text] = PROPS[i];
      const run = from === 'layout' ? [1, 1, 1, 1] : from === 'paint' ? [1, 0, 1, 1] : [1, 0, 0, 1];
      pipe.replaceChildren(...STAGES.map((s, k) => h('li', { class: run[k] ? 'on' : 'off' }, s, h('span', { class: 'exp-fine', text: run[k] ? ' runs' : ' skipped' }))));
      why.textContent = `${name}: ${text}`;
    };
    PROPS.forEach(([name], i) => {
      const id = 'rp-' + i;
      list.append(h('label', { class: 'exp-radio', for: id }, h('input', { type: 'radio', name: 'rp', id, onchange: () => pick(i), checked: i === 0 }), ' ', h('code', { text: name })));
    });
    const result = h('p', { role: 'status', 'aria-live': 'polite' });
    const box = h('div', { class: 'exp-thrash', 'aria-hidden': 'true' });
    for (let i = 0; i < 1500; i += 1) box.append(h('div', { class: 'exp-t' }));
    const measure = (batched) => {
      const els = [...box.children]; const t0 = performance.now();
      if (batched) { const w = els.map((e) => e.offsetWidth); els.forEach((e, i) => { e.style.width = (w[i] % 50 + 20) + 'px'; }); }
      else els.forEach((e) => { e.style.width = (e.offsetWidth % 50 + 20) + 'px'; });
      const ms = performance.now() - t0; els.forEach((e) => { e.style.width = ''; }); return ms;
    };
    const demo = () => {
      measure(true); const a = measure(false); const b = measure(true);
      result.textContent = `Interleaved read and write: ${a.toFixed(1)} ms. Reads first, then writes: ${b.toFixed(1)} ms. ${a > b * 1.5 ? 'The interleaved loop forced layout again on each pass.' : 'On this device the difference is small. Try again or use a slower device profile in DevTools.'}`;
    };
    root.append(
      h('p', { text: 'Pick a CSS property. See which stages of the pixel pipeline the browser runs when you change it. Fewer stages means less work per frame.' }),
      list, h('h3', { text: 'Stages that run' }), pipe, why,
      h('h3', { text: 'Forced layout, measured on your device' }),
      h('p', { text: 'The test changes the width of 1,500 boxes. One loop reads the width and writes it in turn. The other reads all widths first, then writes. Reading layout after a write forces the browser to run layout early.' }),
      box, h('div', { class: 'exp-row' }, btn('Run the test', demo, 'btn-primary'), btn('Reset', () => { result.textContent = ''; list.querySelector('input').click(); })), result,
      h('p', { class: 'exp-task', text: 'Task: list the properties that run no layout. Then name two that run only the compositor stage.' }));
    pick(0);
  }

  /* ---------- 3. State machine studio ---------- */
  const MACHINE = {
    idle: { FETCH: 'loading' }, loading: { SUCCESS: 'success', FAIL: 'error', CANCEL: 'cancelled' },
    success: { FETCH: 'loading' }, error: { RETRY: 'loading', CANCEL: 'cancelled' }, cancelled: { FETCH: 'loading' },
  };
  const EVENTS = ['FETCH', 'SUCCESS', 'FAIL', 'RETRY', 'CANCEL'];
  function stateMachine(root) {
    let cur = 'idle'; let retries = 0; let rejected = 0; let guard = true; const log = [];
    const states = h('ul', { class: 'exp-states', 'aria-label': 'States' });
    const evs = h('div', { class: 'exp-row', role: 'group', 'aria-label': 'Send an event' });
    const hist = h('ol', { class: 'exp-log', 'aria-label': 'History' });
    const info = live();
    const flags = h('p', { class: 'exp-fine' });
    const paint = () => {
      states.replaceChildren(...Object.keys(MACHINE).map((s) => h('li', { class: s === cur ? 'on' : '', 'aria-current': s === cur ? 'true' : null }, s)));
      hist.replaceChildren(...log.slice(-8).map((l) => h('li', { text: l })));
      flags.textContent = `With three boolean flags (isLoading, isError, isSuccess) you can write 8 combinations. Only 4 make sense. This machine has ${Object.keys(MACHINE).length} named states and no impossible combination. Rejected events so far: ${rejected}.`;
    };
    const send = (ev) => {
      let next = MACHINE[cur][ev];
      if (ev === 'RETRY' && guard && retries >= 3) { rejected += 1; log.push(`${ev} in ${cur}: blocked by the guard (3 retries used)`); info.textContent = 'The retry guard blocked this event.'; paint(); return; }
      if (!next) { rejected += 1; log.push(`${ev} in ${cur}: not allowed`); info.textContent = `${ev} is not allowed while ${cur}. The machine ignores it.`; paint(); return; }
      if (ev === 'RETRY') retries += 1;
      if (ev === 'FETCH') retries = 0;
      log.push(`${ev}: ${cur} to ${next}`); cur = next; info.textContent = `Now ${cur}.`; paint();
    };
    EVENTS.forEach((e) => evs.append(btn(e, () => send(e))));
    const g = h('label', { class: 'exp-field' }, h('input', { type: 'checkbox', checked: true, onchange: (e) => { guard = e.target.checked; } }), ' Guard: allow at most 3 retries');
    root.append(
      h('p', { text: 'A state machine lists every state and every allowed event. Anything else is rejected. That makes impossible screens hard to build.' }),
      h('h3', { text: 'Current state' }), states, h('h3', { text: 'Send an event' }), evs, g, info, flags, h('h3', { text: 'History' }), hist,
      h('div', { class: 'exp-row' }, btn('Reset', () => { cur = 'idle'; retries = 0; rejected = 0; log.length = 0; info.textContent = 'Reset.'; paint(); })),
      h('p', { class: 'exp-task', text: 'Task: reach "error", retry four times, and watch the guard stop the fourth retry. Then send SUCCESS while idle and explain why it is rejected.' }));
    paint();
  }

  /* ---------- 4. Network failure lab ---------- */
  function network(root) {
    const cfg = { latency: 300, jitter: 400, drop: 0, dup: false };
    const DB = ['react', 'reactive', 'react query', 'redux', 'reducer', 'regex', 'router'];
    const search = (q, signal) => new Promise((res, rej) => {
      const d = cfg.latency + Math.random() * cfg.jitter;
      const t = setTimeout(() => { if (Math.random() * 100 < cfg.drop) rej(new Error('dropped')); else res(DB.filter((x) => x.startsWith(q))); }, reduce ? 20 : d);
      if (signal) signal.addEventListener('abort', () => { clearTimeout(t); rej(new DOMException('aborted', 'AbortError')); });
    });
    const input = h('input', { type: 'search', id: 'nl-q', autocomplete: 'off', placeholder: 'Type r, re, rea, reac' });
    const naiveOut = h('output', { class: 'exp-out' }); const robustOut = h('output', { class: 'exp-out' }); const logEl = h('ol', { class: 'exp-log', 'aria-label': 'Event log' });
    const say = (m) => { logEl.append(h('li', { text: m })); while (logEl.children.length > 12) logEl.firstChild.remove(); };
    let seq = 0; let ctl = null; const cache = new Map();
    const fmt = (q, r) => `"${q}" gives ${r.length ? r.join(', ') : 'nothing'}`;
    const onInput = () => {
      const q = input.value.trim(); if (!q) return;
      search(q).then((r) => { naiveOut.textContent = fmt(q, r); say(`Naive shows the answer for "${q}"`); if (cfg.dup) setTimeout(() => say(`Duplicate response for "${q}" ignored by robust, applied by naive`), 50); }).catch(() => { naiveOut.textContent = 'Error. Nothing shown.'; say(`Naive failed on "${q}"`); });
      if (ctl) ctl.abort(); ctl = new AbortController(); const mine = ++seq; const sig = ctl.signal;
      const attempt = async (n) => {
        if (cache.has(q)) { robustOut.textContent = fmt(q, cache.get(q)) + ' (from cache)'; return; }
        try { const r = await search(q, sig); if (mine !== seq) return; cache.set(q, r); robustOut.textContent = fmt(q, r); say(`Robust shows the answer for "${q}"`); }
        catch (e) { if (e.name === 'AbortError') { say(`Robust cancelled the request for the older text`); return; } if (n < 3) { const back = (2 ** n) * 150 + Math.random() * 100; say(`Robust retry ${n + 1} for "${q}" in ${Math.round(back)} ms`); await wait(back); if (mine === seq) return attempt(n + 1); } else if (mine === seq) robustOut.textContent = 'Could not load. Try again.'; }
      };
      attempt(0);
    };
    input.addEventListener('input', onInput);
    const rng = (id, label, min, max, key, unit) => { const o = h('output', { text: cfg[key] + unit }); const i = h('input', { type: 'range', id, min, max, value: cfg[key], oninput: () => { cfg[key] = Number(i.value); o.textContent = cfg[key] + unit; } }); return h('label', { class: 'exp-field', for: id }, label, ' ', i, ' ', o); };
    root.append(
      h('p', { text: 'Type a few letters quickly. Both boxes ask the same fake server. The naive box shows whichever answer arrives last. The robust box cancels old requests, retries a failure with backoff and jitter, and caches answers.' }),
      h('label', { for: 'nl-q', class: 'exp-field' }, 'Search'), input,
      rng('nl-lat', 'Base latency', 0, 1500, 'latency', ' ms'), rng('nl-jit', 'Random extra delay', 0, 1500, 'jitter', ' ms'), rng('nl-drop', 'Dropped requests', 0, 60, 'drop', ' %'),
      h('label', { class: 'exp-field' }, h('input', { type: 'checkbox', onchange: (e) => { cfg.dup = e.target.checked; } }), ' Duplicate responses'),
      h('div', { class: 'exp-grid2' }, h('div', {}, h('h3', { text: 'Naive' }), naiveOut), h('div', {}, h('h3', { text: 'Robust' }), robustOut)),
      h('h3', { text: 'Log' }), logEl,
      h('div', { class: 'exp-row' }, btn('Reset', () => { input.value = ''; naiveOut.textContent = ''; robustOut.textContent = ''; logEl.replaceChildren(); cache.clear(); if (ctl) ctl.abort(); seq += 1; })),
      h('p', { class: 'exp-task', text: 'Task: raise the random delay to 1,500 ms and type "reac" fast. Find a moment where the naive box shows an older answer than the text in the field. Then confirm the robust box does not.' }));
  }

  /* ---------- 5. Bundle explorer ---------- */
  const PKGS = [
    ['App code', 38, 'core'], ['Router', 14, 'core'], ['UI components', 46, 'core'], ['Date library', 28, 'dep'], ['Chart library', 120, 'dep'],
    ['Utility library (whole)', 72, 'dep'], ['Markdown editor', 90, 'dep']];
  function bundle(root) {
    const opt = { lazyChart: false, lazyEditor: false, shake: false };
    const budget = { kb: 200 };
    const out = h('div'); const bar = h('div', { class: 'exp-bars' }); const msg = live();
    const paint = () => {
      const chunks = { 'main (loads first)': [], 'chart (on demand)': [], 'editor (on demand)': [] };
      PKGS.forEach(([n, kb]) => {
        let size = kb; let to = 'main (loads first)';
        if (n === 'Utility library (whole)' && opt.shake) size = 9;
        if (n === 'Chart library' && opt.lazyChart) to = 'chart (on demand)';
        if (n === 'Markdown editor' && opt.lazyEditor) to = 'editor (on demand)';
        chunks[to].push([n + (n.startsWith('Utility') && opt.shake ? ' (only the used functions)' : ''), size]);
      });
      const total = (a) => a.reduce((s, [, k]) => s + k, 0);
      out.replaceChildren(...Object.entries(chunks).filter(([, a]) => a.length).map(([name, a]) => h('div', { class: 'exp-chunk' }, h('h3', { text: `${name}: ${total(a)} KB` }), h('ul', {}, a.map(([n, k]) => h('li', { text: `${n}: ${k} KB` }))))));
      const first = total(chunks['main (loads first)']); const pass = first <= budget.kb;
      bar.replaceChildren(h('div', { class: 'exp-bar ' + (pass ? 'ok' : 'bad'), style: `width:${Math.min(100, first / 3)}%` }), h('span', { class: 'exp-fine', text: `${first} KB of ${budget.kb} KB budget` }));
      msg.textContent = `Initial JavaScript is ${first} KB. The budget is ${budget.kb} KB. ${pass ? 'Pass.' : 'Over budget by ' + (first - budget.kb) + ' KB.'}`;
    };
    const ck = (label, key) => h('label', { class: 'exp-field' }, h('input', { type: 'checkbox', onchange: (e) => { opt[key] = e.target.checked; paint(); } }), ' ' + label);
    const rg = h('input', { type: 'range', id: 'bd-b', min: 100, max: 400, step: 10, value: budget.kb, oninput: () => { budget.kb = Number(rg.value); paint(); } });
    root.append(
      h('p', { text: 'Sizes are illustrative, in KB after compression. Toggle each technique and watch what loads first. Code splitting moves code out of the first load. Tree shaking drops code you never import.' }),
      ck('Load the chart library with a dynamic import()', 'lazyChart'), ck('Load the markdown editor with a dynamic import()', 'lazyEditor'), ck('Import named functions from the utility library so the bundler can shake the rest', 'shake'),
      h('label', { class: 'exp-field', for: 'bd-b' }, 'Budget for the first load (KB) ', rg), bar, out, msg,
      h('div', { class: 'exp-row' }, btn('Reset', () => { root.querySelectorAll('input[type=checkbox]').forEach((c) => { c.checked = false; }); Object.keys(opt).forEach((k) => { opt[k] = false; }); rg.value = 200; budget.kb = 200; paint(); })),
      h('p', { class: 'exp-task', text: 'Task: get the first load under 200 KB with the fewest changes. Then say what the user waits for when they open the chart.' }));
    paint();
  }

  /* ---------- 6. Observability lab ---------- */
  function observability(root) {
    let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const routes = ['/home', '/search', '/product', '/checkout']; const rels = ['1.8.0', '1.8.1', '1.9.0'];
    const rows = [];
    rels.forEach((rel, ri) => routes.forEach((rt) => { for (let i = 0; i < 120; i += 1) {
      const bad = rel === '1.9.0' && rt === '/checkout';
      const lcp = 1400 + rnd() * 1500 + (bad ? 1600 : 0) + (ri === 1 ? 80 : 0);
      const inp = 90 + rnd() * 160 + (rel === '1.8.1' && rt === '/search' ? 60 : 0);
      const cls = rnd() * 0.12 + (bad ? 0.05 : 0);
      rows.push({ rel, rt, lcp, inp, cls });
    } }));
    const p75 = (a) => { const b = a.slice().sort((x, y) => x - y); return b[Math.ceil(b.length * 0.75) - 1]; };
    const rate = (m, v) => (m === 'lcp' ? (v <= 2500 ? 'Good' : v <= 4000 ? 'Needs improvement' : 'Poor') : m === 'inp' ? (v <= 200 ? 'Good' : v <= 500 ? 'Needs improvement' : 'Poor') : (v <= 0.1 ? 'Good' : v <= 0.25 ? 'Needs improvement' : 'Poor'));
    const tbl = h('tbody'); const fb = live(); let rel = 'all';
    const paint = () => {
      tbl.replaceChildren(...routes.map((rt) => {
        const set = rows.filter((r) => r.rt === rt && (rel === 'all' || r.rel === rel));
        const cells = ['lcp', 'inp', 'cls'].map((m) => { const v = p75(set.map((r) => r[m])); const t = rate(m, v); return h('td', { class: 'exp-r-' + t.split(' ')[0].toLowerCase() }, m === 'cls' ? v.toFixed(3) : Math.round(v) + ' ms', h('br'), h('span', { class: 'exp-fine', text: t })); });
        return h('tr', {}, h('th', { scope: 'row', text: rt }), h('td', { text: String(set.length) }), cells);
      }));
    };
    const guess = h('div', { class: 'exp-row' });
    routes.forEach((rt) => guess.append(btn(rt, () => { fb.textContent = rt === '/checkout' ? 'Correct. LCP on /checkout jumps in release 1.9.0. Pick that release in the filter to confirm.' : `Not ${rt}. Compare 75th percentile LCP across releases for each route.`; })));
    root.append(
      h('p', { text: 'These are generated page loads (480 per release). Real user monitoring reports the 75th percentile of each metric for each route. Compare releases to find a regression.' }),
      sel('Release', [['all', 'All releases'], ...rels.map((r) => [r, r])], (v) => { rel = v; paint(); }, 'ob-rel'),
      h('div', { class: 'tbl-wrap' }, h('table', { class: 'tbl' }, h('caption', { class: 'sr-only', text: '75th percentile Web Vitals by route' }), h('thead', {}, h('tr', {}, ['Route', 'Page loads', 'LCP p75', 'INP p75', 'CLS p75'].map((t) => h('th', { scope: 'col', text: t })))), tbl)),
      h('p', { class: 'exp-fine', text: 'Thresholds: LCP good at 2,500 ms or less. INP good at 200 ms or less. CLS good at 0.1 or less.' }),
      h('p', { text: 'Which route regressed?' }), guess, fb,
      h('div', { class: 'exp-row' }, btn('Reset', () => { rel = 'all'; root.querySelector('#ob-rel').value = 'all'; fb.textContent = ''; paint(); })),
      h('p', { class: 'exp-task', text: 'Task: find the route and the release that regressed LCP. Then name one reason to tag every event with a release and why field data beats a single lab run.' }));
    paint();
  }

  /* ---------- 7. Accessibility pattern lab ---------- */
  function a11y(root) {
    const log = h('ol', { class: 'exp-log', 'aria-label': 'Keyboard log' });
    const say = (t) => { log.append(h('li', { text: t })); while (log.children.length > 8) log.firstChild.remove(); };
    const mk = (good) => {
      const names = ['Profile', 'Billing', 'Security']; const tabs = []; const panels = [];
      const list = h('div', good ? { role: 'tablist', 'aria-label': 'Account' } : { class: 'fake-tabs' });
      const wrap = h('div', { class: 'exp-tabset' });
      const show = (i, focus) => tabs.forEach((t, k) => { const on = k === i; if (good) { t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; } t.classList.toggle('on', on); panels[k].hidden = !on; if (on && focus) t.focus(); });
      names.forEach((n, i) => {
        const t = h(good ? 'button' : 'div', good ? { type: 'button', role: 'tab', id: `t${good}${i}`, 'aria-controls': `p${good}${i}` } : { class: 'fake-tab' }, n);
        t.addEventListener('click', () => { show(i); say(`Click on ${n}`); });
        if (good) t.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); const j = (i + k + names.length) % names.length; show(j, true); say(`${e.key} moved to ${names[j]}`); } else if (e.key === 'Home') { e.preventDefault(); show(0, true); say('Home'); } else if (e.key === 'End') { e.preventDefault(); show(names.length - 1, true); say('End'); } });
        tabs.push(t); list.append(t);
        panels.push(h('div', good ? { role: 'tabpanel', id: `p${good}${i}`, 'aria-labelledby': `t${good}${i}`, tabindex: '0' } : { class: 'fake-panel' }, `${n} settings go here.`));
      });
      wrap.append(list, ...panels); show(0);
      return wrap;
    };
    const verdict = h('table', { class: 'tbl' }, h('caption', { class: 'sr-only', text: 'What assistive technology receives' }), h('thead', {}, h('tr', {}, ['', 'Div tabs', 'Button tabs with roles'].map((t) => h('th', { scope: 'col', text: t })))),
      h('tbody', {}, [['Focusable with Tab', 'No', 'Yes, one tab stop'], ['Role announced', 'None. Reads as plain text.', '"Tab" and the selected state'], ['Arrow keys', 'Do nothing', 'Move between tabs, Home and End jump'], ['Name', 'Text only', 'Text from the button'], ['Panel link', 'None', 'aria-controls and aria-labelledby']].map((r) => h('tr', {}, h('th', { scope: 'row', text: r[0] }), h('td', { text: r[1] }), h('td', { text: r[2] })))));
    const checklist = ['Tab reaches the tab list in one stop.', 'Arrow keys change the tab.', 'Home and End work.', 'Focus ring is visible.', 'Screen reader announces role, name and selected state.', 'Content works at 200 percent zoom.'];
    root.append(
      h('p', { text: 'The first tab set is built with divs and click handlers. The second follows the ARIA Authoring Practices tabs pattern. Use only the keyboard: press Tab, then the arrow keys.' }),
      h('div', { class: 'exp-grid2' }, h('div', {}, h('h3', { text: 'Div tabs' }), mk(false)), h('div', {}, h('h3', { text: 'Tabs pattern' }), mk(true))),
      h('h3', { text: 'Keyboard log' }), log, h('div', { class: 'tbl-wrap' }, verdict),
      h('h3', { text: 'Manual checks to run on any component' }), h('ul', { class: 'plain-list' }, checklist.map((c) => h('li', { text: c }))),
      h('p', { class: 'exp-fine', text: 'An automated scan cannot confirm these. Test with a keyboard and at least one screen reader.' }),
      h('div', { class: 'exp-row' }, btn('Reset', () => { stage('a11y').replaceChildren(); a11y(stage('a11y')); })),
      h('p', { class: 'exp-task', text: 'Task: use only the keyboard to reach the third tab in each set. Count the key presses. Explain why the div set fails.' }));
  }

  /* ---------- 8. PWA cache lab ---------- */
  function pwa(root) {
    const st = { server: 1, cache: null, online: true, cachedAt: null, strategy: 'cache-first', cacheName: 'app-v1' };
    const out = h('ol', { class: 'exp-log', 'aria-label': 'Request log' }); const view = h('ul', { class: 'exp-kv' }); const msg = live();
    const stale = () => st.cache !== null && st.cache < st.server;
    const paint = () => view.replaceChildren(h('li', { text: `Server file version: v${st.server}` }), h('li', { text: `Cache "${st.cacheName}": ${st.cache ? 'v' + st.cache : 'empty'}${stale() ? ' (stale)' : ''}` }), h('li', { text: `Network: ${st.online ? 'online' : 'offline'}` }));
    const say = (t) => { out.append(h('li', { text: t })); msg.textContent = t; while (out.children.length > 10) out.firstChild.remove(); };
    const fetchNet = () => { if (!st.online) throw new Error('offline'); return st.server; };
    const request = () => {
      const s = st.strategy;
      try {
        if (s === 'cache-first') { if (st.cache) return say(`Cache first: served v${st.cache} from cache.${stale() ? ' The server has v' + st.server + '. The user sees old code until the cache is replaced.' : ''}`); st.cache = fetchNet(); say(`Cache first: cache was empty. Fetched v${st.cache} and stored it.`); }
        else if (s === 'network-first') { try { st.cache = fetchNet(); say(`Network first: fetched v${st.cache} and updated the cache.`); } catch { if (st.cache) say(`Network first: offline. Served v${st.cache} from cache.`); else throw new Error('offline'); } }
        else if (s === 'stale-while-revalidate') { const had = st.cache; if (st.online) st.cache = fetchNet(); if (had) say(`Stale while revalidate: served v${had} at once.${st.online ? ' Updated the cache in the background to v' + st.cache + '.' : ' Offline, so no update.'}`); else if (st.cache) say(`Stale while revalidate: no cache, waited for the network. Got v${st.cache}.`); else throw new Error('offline'); }
        else { say(`Network only: fetched v${fetchNet()}. The cache is not used.`); }
      } catch { say('Request failed. Offline and nothing cached. Show an offline page.'); }
      paint();
    };
    root.append(
      h('p', { text: 'A service worker decides how each request is answered. Pick a strategy, press Request, deploy a new version, go offline, and watch which version the user gets.' }),
      sel('Strategy', [['cache-first', 'Cache first'], ['network-first', 'Network first'], ['stale-while-revalidate', 'Stale while revalidate'], ['network-only', 'Network only']], (v) => { st.strategy = v; say(`Strategy: ${v}`); }, 'pw-s'),
      h('div', { class: 'exp-row' }, btn('Request app.js', request, 'btn-primary'), btn('Deploy a new version', () => { st.server += 1; say(`Server now serves v${st.server}.`); paint(); }), btn('Toggle offline', () => { st.online = !st.online; say(st.online ? 'Back online.' : 'Offline.'); paint(); }), btn('Bump cache name and clear', () => { st.cacheName = 'app-v' + (Number(st.cacheName.slice(5)) + 1); st.cache = null; say(`Activated ${st.cacheName}. The old cache was deleted.`); paint(); })),
      view, msg, h('h3', { text: 'Request log' }), out,
      h('div', { class: 'exp-row' }, btn('Reset', () => { Object.assign(st, { server: 1, cache: null, online: true, cacheName: 'app-v1' }); out.replaceChildren(); msg.textContent = ''; paint(); })),
      h('p', { class: 'exp-task', text: 'Task: with cache first, request once, deploy v2, and request again. Why does the user still see v1? Which two strategies fix that and what does each cost?' }));
    paint();
  }

  /* ---------- 9. AI interaction lab ---------- */
  function ai(root) {
    const REPLY = 'I found the order. It was charged twice. I suggest refunding the duplicate charge of 1,200 taka. Please approve the refund. Note: <img src=x onerror=alert(1)> is shown as plain text.'.split(' ');
    let timer = null; let idx = 0; let state = 'idle'; let tool = 'none'; const audit = [];
    const box = h('div', { class: 'exp-chat', tabindex: '0', role: 'log', 'aria-label': 'Reply' }); const status = h('p', { role: 'status', 'aria-live': 'polite' }); const toolEl = h('p', { 'aria-live': 'polite' }); const hist = h('ol', { class: 'exp-log', 'aria-label': 'Audit history' });
    const rec = (t) => { audit.push(t); hist.append(h('li', { text: `${audit.length}. ${t}` })); };
    const setState = (s, msg) => { state = s; status.textContent = msg; };
    const stop = () => { clearInterval(timer); timer = null; };
    const stream = (interrupt) => {
      stop(); box.textContent = ''; idx = 0; setState('streaming', 'Streaming the reply.'); rec('Reply started');
      timer = setInterval(() => {
        if (idx >= REPLY.length) { stop(); setState('done', 'Reply complete.'); rec('Reply complete'); offer(); return; }
        if (interrupt && idx === 7) { stop(); setState('interrupted', 'Connection lost. Partial reply kept. You can retry.'); rec('Stream interrupted'); return; }
        box.textContent += (idx ? ' ' : '') + REPLY[idx]; idx += 1;
      }, reduce ? 10 : 120);
    };
    const offer = () => { tool = 'awaiting approval'; toolEl.replaceChildren(`Tool call: refund_charge, amount 1200 BDT. Status: ${tool}. `, btn('Approve', () => run(true), 'btn-primary'), ' ', btn('Reject', () => run(false))); rec('Tool call proposed: refund_charge'); };
    const run = async (ok) => {
      if (!ok) { tool = 'cancelled'; toolEl.textContent = 'Tool call: refund_charge. Status: cancelled by you.'; rec('Human rejected the action'); return; }
      tool = 'executing'; toolEl.textContent = 'Tool call: refund_charge. Status: executing.'; rec('Human approved. Executing'); await wait(700);
      tool = 'succeeded'; toolEl.textContent = 'Tool call: refund_charge. Status: succeeded. The server checked that you may refund this order.'; rec('Tool call succeeded');
    };
    root.append(
      h('p', { text: 'The model streams a reply and proposes an action. A person must approve before anything runs. The reply is plain text, so the markup in it never executes. This is a scripted demo with no model behind it.' }),
      h('div', { class: 'exp-row' }, btn('Ask the assistant', () => stream(false), 'btn-primary'), btn('Ask, then lose connection', () => stream(true)), btn('Stop', () => { if (state === 'streaming') { stop(); setState('cancelled', 'You stopped the reply.'); rec('Human cancelled the stream'); } }), btn('Retry', () => stream(false))),
      box, status, toolEl, h('h3', { text: 'Audit history' }), hist,
      h('div', { class: 'exp-row' }, btn('Reset', () => { stop(); box.textContent = ''; status.textContent = ''; toolEl.textContent = ''; hist.replaceChildren(); audit.length = 0; state = 'idle'; tool = 'none'; })),
      h('p', { class: 'exp-fine', text: 'Screen readers hear status changes (started, stopped, done) but not each word. The reply area is a log you can read at your own pace.' }),
      h('p', { class: 'exp-task', text: 'Task: run a full cycle to "succeeded". Then explain why the server, not the model, must check permission before the refund runs.' }));
  }

  /* ---------- 10. Graphics capability lab ---------- */
  function graphics(root) {
    const cv = document.createElement('canvas'); const can = {};
    can['SVG'] = !!document.createElementNS && !!document.createElementNS('http://www.w3.org/2000/svg', 'svg').createSVGRect;
    can['Canvas 2D'] = !!cv.getContext && !!cv.getContext('2d');
    can['OffscreenCanvas'] = typeof OffscreenCanvas !== 'undefined';
    let gl2 = false; let gl1 = false; try { gl2 = !!document.createElement('canvas').getContext('webgl2'); gl1 = gl2 || !!document.createElement('canvas').getContext('webgl'); } catch { /* blocked */ }
    can['WebGL'] = gl1; can['WebGL 2'] = gl2; can['WebGPU'] = 'gpu' in navigator; can['WebXR'] = 'xr' in navigator;
    const tbl = h('tbody', {}, Object.entries(can).map(([k, v]) => h('tr', {}, h('th', { scope: 'row', text: k }), h('td', { text: v ? 'Available' : 'Not available' }))));
    const extra = [`Reduced motion preferred: ${reduce ? 'yes' : 'no'}`, `Device pixel ratio: ${devicePixelRatio}`, `CPU threads: ${navigator.hardwareConcurrency || 'unknown'}`, `Device memory: ${navigator.deviceMemory ? navigator.deviceMemory + ' GB (approximate)' : 'not reported'}`];
    const USE = { chart: ['A chart with 200 points', ['SVG', 'Canvas 2D']], big: ['A scatter plot with 500,000 points', ['WebGL 2', 'WebGL', 'Canvas 2D']], product: ['A 3D product viewer', ['WebGL 2', 'WebGL']], compute: ['Heavy GPU compute in the browser', ['WebGPU']], ar: ['An augmented reality preview', ['WebXR']], icon: ['An animated icon', ['SVG']] };
    const rec = live(); const fall = { chart: 'a table', big: 'a binned heatmap image', product: 'a set of product photos', compute: 'a Web Worker on the CPU', ar: 'a 3D viewer or photo gallery', icon: 'a static icon' };
    const choose = (k) => {
      const [name, chain] = USE[k]; const have = chain.filter((c) => can[c]);
      rec.textContent = have.length ? `${name}: use ${have[0]}.${have.length > 1 ? ' Fallback order: ' + have.slice(1).join(', ') + '.' : ''} If it fails, show ${fall[k]}.` : `${name}: nothing suitable is available here. Show ${fall[k]}.`;
    };
    const c = h('canvas', { width: 10, height: 10, role: 'img', 'aria-label': 'Sharp canvas test: a circle and a line', class: 'exp-canvas' });
    const draw = () => { const w = 220; const hh = 80; const r = devicePixelRatio || 1; c.width = w * r; c.height = hh * r; c.style.width = w + 'px'; c.style.height = hh + 'px'; const x = c.getContext('2d'); x.scale(r, r); x.clearRect(0, 0, w, hh); x.strokeStyle = '#2E5233'; x.lineWidth = 1; x.beginPath(); x.arc(40, 40, 28, 0, 7); x.stroke(); x.beginPath(); x.moveTo(90, 40.5); x.lineTo(210, 40.5); x.stroke(); };
    root.append(
      h('p', { text: 'This page tests your browser right now. Then it picks a graphics technology for a use case and names the fallback. Advanced graphics must never be the only way to use a feature.' }),
      h('div', { class: 'tbl-wrap' }, h('table', { class: 'tbl' }, h('caption', { class: 'sr-only', text: 'Detected graphics features' }), h('thead', {}, h('tr', {}, h('th', { scope: 'col', text: 'Feature' }), h('th', { scope: 'col', text: 'Status' }))), tbl)),
      h('ul', { class: 'exp-kv' }, extra.map((e) => h('li', { text: e }))),
      sel('Use case', Object.entries(USE).map(([k, v]) => [k, v[0]]), choose, 'gx-u'), rec,
      h('h3', { text: 'High-DPI canvas' }), c, h('p', { class: 'exp-fine', text: 'The canvas backing store is scaled by the device pixel ratio, so lines stay sharp.' }),
      h('div', { class: 'exp-row' }, btn('Reset', () => { root.querySelector('#gx-u').value = 'chart'; choose('chart'); draw(); })),
      h('p', { class: 'exp-task', text: 'Task: choose "A 3D product viewer". Write down the fallback and one accessibility alternative for the options a person would change in the viewer.' }));
    choose('chart'); draw();
  }

  const TOOLS = { 'event-loop': eventLoop, rendering, 'state-machine': stateMachine, network, bundle, observability, a11y, pwa, ai, graphics };
  const built = new Set();
  function show() {
    const id = (location.hash || '#event-loop').slice(1);
    const use = TOOLS[id] ? id : 'event-loop';
    document.querySelectorAll('.exp-tool').forEach((s) => { s.hidden = s.id !== 'lab-' + use; });
    document.querySelectorAll('.exp-tab').forEach((a) => { if (a.dataset.tool === use) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (!built.has(use)) { built.add(use); TOOLS[use](stage(use)); }
    if (location.hash) document.querySelector('.exp-tabs').scrollIntoView({ block: 'start', behavior: 'auto' });
  }
  addEventListener('hashchange', show);
  show();
})();
