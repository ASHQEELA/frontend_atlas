/* Shared shell: header navigation, theme toggle, command palette, resume link, mobile tab bar.
   One source of truth for navigation. Pages keep working as plain links without this script. */
(() => {
  'use strict';
  const doc = document;
  const root = doc.querySelector('meta[name="atlas-root"]')?.content || './';
  const U = (p) => root + p;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage blocked: the choice lasts for this visit */ } },
  };

  /* Icons: Lucide paths (ISC licence), inline, currentColor. */
  const P = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    learn: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    design: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    build: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    quality: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    start: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.8 5.41a2 2 0 0 1-1.27 1.27L7.76 16.24l1.8-5.41a2 2 0 0 1 1.27-1.27z"/>',
  };
  const icon = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[n]}</svg>`;
  window.AtlasIcons = Object.freeze({ icon, paths: P });

  const GROUPS = [
    { id: 'learn', label: 'Learn', icon: 'learn', home: 'pages/learn/academy.html', items: [
      ['pages/learn/academy.html', 'Learning dashboard', 'Paths, progress, notes'],
      ['pages/learn/curriculum.html', 'Curriculum', '22 modules'],
      ['pages/learn/lessons.html', 'Individual lessons', '45 short lessons'],
      ['pages/learn/architecture.html', 'Architecture labs', '15 hands-on labs'],
      ['pages/learn/modern-css/index.html', 'Modern CSS track', '10 short lessons'],
      ['pages/learn/expansion/index.html', 'Engineering track', '19 modules, 192 lessons'],
      ['pages/learn/expansion/labs.html', 'Engineering labs', '10 interactive labs'],
      ['pages/learn/review.html', 'Review queue', 'Spaced practice'],
      ['pages/learn/browser-support.html', 'Browser support', 'Baseline status'],
      ['pages/whats-new.html', "What's new", 'Release notes'] ] },
    { id: 'design', label: 'Design', icon: 'design', home: 'pages/design/components.html', items: [
      ['reference.html', 'Reference', '15 topics, one at a time'],
      ['pages/design/components.html', 'Component library', '120 patterns with code'],
      ['pages/design/principles.html', 'UX principles', 'Laws and heuristics'],
      ['pages/design/design-review.html', 'Design review', '20 review rules'],
      ['pages/design/design-system.html', 'Design tokens', 'Token studio'] ] },
    { id: 'build', label: 'Build', icon: 'build', home: 'pages/build/playground.html', items: [
      ['pages/build/playground.html', 'Code playground', 'HTML, CSS, JS'],
      ['pages/build/builder.html', 'Website builder', 'Visual page builder'],
      ['pages/build/motion/motion.html', 'Motion gallery', '60 demonstrations'],
      ['pages/build/motion/motion-studio.html', 'Motion studio', 'Timing and easing'],
      ['pages/build/challenges.html', 'Challenges', '20 checked exercises'] ] },
    { id: 'quality', label: 'Quality', icon: 'quality', home: 'pages/quality/inspector.html', items: [
      ['pages/quality/inspector.html', 'Quality inspector', 'Check a page'],
      ['pages/quality/security.html', 'Security curriculum', '20 defensive topics'],
      ['pages/quality/security-labs.html', 'Security exercises', '8 local labs'],
      ['pages/quality/accessibility-law.html', 'Accessibility law', 'EAA, WCAG 2.2, reports'],
      ['pages/quality/ai-review.html', 'Review AI-generated UI', 'Audit pasted code'],
      ['pages/quality/testing-labs.html', 'Testing labs', 'Vitest, Playwright, Lighthouse'] ] },
  ];

  const here = location.pathname.replace(/\/+$/, '');
  const isHere = (p) => here.endsWith('/' + p) || (p === 'index.html' && (here === '' || here.endsWith('/index.html') || here.split('/').pop() === ''));
  const currentGroup = GROUPS.find((g) => g.items.some(([p]) => isHere(p)) || (g.id === 'learn' && /\/pages\/learn\//.test(here)) || (g.id === 'design' && /\/pages\/design\//.test(here)) || (g.id === 'build' && /\/pages\/build\//.test(here)) || (g.id === 'quality' && /\/pages\/quality\//.test(here)));
  const onStart = isHere('pages/start.html');
  const onHome = isHere('index.html');

  /* Theme */
  const themeBtn = doc.createElement('button');
  themeBtn.type = 'button';
  themeBtn.className = 'icon-btn';
  const isDark = () => (doc.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const paintTheme = () => {
    const d = isDark();
    themeBtn.innerHTML = icon(d ? 'sun' : 'moon');
    themeBtn.setAttribute('aria-label', d ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.title = themeBtn.getAttribute('aria-label');
    const m = doc.querySelector('meta[name="theme-color"]');
    if (m) m.content = d ? '#17130E' : '#FBF7EE';
  };
  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    doc.documentElement.dataset.theme = next;
    store.set('atlas.theme', next);
    paintTheme();
  });
  paintTheme();

  /* Search pill */
  const searchBtn = (cls = 'search-pill') => {
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.setAttribute('aria-haspopup', 'dialog');
    b.setAttribute('aria-label', 'Search Frontend Atlas');
    b.innerHTML = `${icon('search')}<span class="lbl">Search atlas</span><kbd aria-hidden="true">Ctrl K</kbd>`;
    b.addEventListener('click', () => openPalette());
    return b;
  };

  /* Count of review cards due today, read straight from storage */
  function reviewDue() {
    try {
      const v = JSON.parse(localStorage.getItem('atlas.review.v1'));
      if (!v || !v.cards) return 0;
      const d = new Date();
      const t = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return Object.values(v.cards).filter((c) => c.due <= t).length;
    } catch (e) { return 0; }
  }

  /* Resume chip, filled in once lessons are known */
  const chip = doc.createElement('a');
  chip.className = 'resume-chip';

  /* Navigation groups, shared by the inner-page header and the home top bar */
  const makeNav = () => {
    const nav = doc.createElement('nav');
    nav.className = 'shell-nav';
    nav.setAttribute('aria-label', 'Platform navigation');
    const start = doc.createElement('a');
    start.href = U('pages/start.html');
    start.textContent = 'Start';
    if (onStart) start.setAttribute('aria-current', 'page');
    nav.append(start);
    const menus = [];
    for (const g of GROUPS) {
      const d = doc.createElement('details');
      if (currentGroup === g) d.dataset.current = '';
      const s = doc.createElement('summary');
      s.textContent = g.label;
      const list = doc.createElement('div');
      list.className = 'shell-menu';
      for (const [p, t, sub0] of g.items) {
        const a = doc.createElement('a');
        a.href = U(p);
        const due = /review\.html$/.test(p) ? reviewDue() : 0;
        const sub = due ? `${due} due today` : sub0;
        a.innerHTML = `${t}<small>${sub}</small>`;
        if (isHere(p)) a.setAttribute('aria-current', 'page');
        list.append(a);
      }
      d.append(s, list);
      menus.push(d);
      nav.append(d);
    }
    for (const m of menus) m.addEventListener('toggle', () => { if (m.open) menus.forEach((o) => { if (o !== m) o.open = false; }); });
    doc.addEventListener('pointerdown', (e) => { if (!nav.contains(e.target)) menus.forEach((m) => { m.open = false; }); });
    nav.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = menus.find((m) => m.open);
      if (open) { open.open = false; open.querySelector('summary').focus(); e.preventDefault(); }
    });
    return nav;
  };

  /* Header for inner pages */
  const legacyHeader = doc.querySelector('.cl-header');
  if (legacyHeader) {
    const header = doc.createElement('header');
    header.className = 'shell-header';
    const brand = doc.createElement('a');
    brand.className = 'brand';
    brand.href = U('index.html');
    brand.innerHTML = 'frontend<span class="brand-light">atlas</span>';
    brand.setAttribute('aria-label', 'Frontend Atlas home');
    const nav = makeNav();
    const tools = doc.createElement('div');
    tools.className = 'shell-tools';
    tools.append(chip, searchBtn(), themeBtn);
    header.append(brand, nav, tools);
    legacyHeader.replaceWith(header);
  }

  /* Home page top bar */
  const topActions = doc.querySelector('.top-actions');
  const crumb = doc.querySelector('.topbar .breadcrumb');
  if (crumb) crumb.replaceWith(makeNav());
  if (topActions) {
    topActions.replaceChildren();
    topActions.append(chip, searchBtn(), themeBtn);
    const menuBtn = doc.getElementById('menuToggle');
    if (menuBtn) menuBtn.innerHTML = icon('menu');
  }
  doc.querySelectorAll('.nav-icon').forEach((n) => { n.textContent = ''; });

  /* Mobile tab bar */
  const tabs = doc.createElement('nav');
  tabs.className = 'tabbar';
  tabs.setAttribute('aria-label', 'Primary');
  const tabDefs = [['Start', 'pages/start.html', 'start', onStart || onHome], ...GROUPS.map((g) => [g.label, g.home, g.icon, currentGroup === g])];
  for (const [label, href, ic, current] of tabDefs) {
    const a = doc.createElement('a');
    a.href = U(href);
    a.innerHTML = `${icon(ic)}<span>${label}</span>`;
    if (current) a.setAttribute('aria-current', 'page');
    tabs.append(a);
  }
  doc.body.append(tabs);

  /* Command palette */
  let dialog;
  let input;
  let list;
  let index = null;
  let loading = null;
  let items = [];
  let active = 0;
  const DATA = [
    'scripts/design/components/components-data.js', 'scripts/learn/curriculum-index.js', 'scripts/learn/lessons-index.js',
    'scripts/build/motion/motion-data.js', 'scripts/learn/architecture/architecture-index.js', 'scripts/build/motion/motion-studio-index.js', 'scripts/learn/modern-css-index.js',
  ];
  const loadScript = (src) => new Promise((res) => {
    const s = doc.createElement('script');
    s.src = U(src);
    s.onload = s.onerror = () => res();
    doc.head.append(s);
  });
  const route = (u) => (window.AtlasRoutes ? window.AtlasRoutes.url(u) : U(u));
  const ensureIndex = () => {
    if (index) return Promise.resolve(index);
    if (!loading) {
      loading = Promise.all(DATA.filter((s) => {
        const key = { components: 'ATLAS_COMPONENTS', curriculum: 'ATLAS_CURRICULUM', lessons: 'ATLAS_LESSONS', 'motion-data': 'ATLAS_MOTION', 'architecture-index': 'ATLAS_ARCHITECTURE', 'motion-studio-index': 'ATLAS_MOTION_STUDIO', 'modern-css-index': 'ATLAS_MODERN_CSS' };
        return !Object.entries(key).some(([k, g]) => s.includes(k) && window[g]);
      }).map(loadScript)).then(() => {
        const out = [];
        const add = (kind, title, desc, url) => out.push({ kind, title, desc: String(desc || '').slice(0, 110), url, hay: `${title} ${desc} ${kind}`.toLowerCase() });
        for (const m of window.ATLAS_COMPONENTS || []) add('Component', m.name, m.purpose, route('components.html#' + m.id));
        for (const m of window.ATLAS_CURRICULUM || []) add('Module', m.title, m.topics, route(m.url));
        for (const m of window.ATLAS_LESSONS || []) add('Lesson', m.title, m.topics, route(m.url || m.id + '.html'));
        for (const m of window.ATLAS_MOTION || []) add('Motion', m.name, m.description, route('motion.html#motion-' + m.id));
        for (const m of window.ATLAS_ARCHITECTURE || []) add('Architecture', m.title, m.keywords, route('architecture.html#' + m.id));
        for (const m of window.ATLAS_MODERN_CSS || []) add('Modern CSS', m.title, m.topics, U(m.url));
        for (const m of window.ATLAS_MOTION_STUDIO || []) add('Motion studio', m.title, m.keywords, route('motion-studio.html#' + m.id));
        index = out;
        return out;
      });
    }
    return loading;
  };
  const quick = [
    ...GROUPS.flatMap((g) => g.items.map(([p, t, sub]) => ({ kind: g.label, title: t, desc: sub, url: U(p), hay: `${t} ${sub} ${g.label}`.toLowerCase() }))),
  ];
  const buildDialog = () => {
    dialog = doc.createElement('dialog');
    dialog.className = 'palette';
    dialog.setAttribute('aria-label', 'Search Frontend Atlas');
    dialog.innerHTML = `<div class="palette-head">${icon('search')}<input type="search" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list" placeholder="Search components, lessons, motion, tools" autocomplete="off" spellcheck="false" aria-label="Search Frontend Atlas"></div>
      <ul class="palette-list" id="palette-list" role="listbox" aria-label="Results"></ul>
      <div class="palette-foot"><span>Up and down to move</span><span>Enter to open</span><span>Esc to close</span></div>`;
    doc.body.append(dialog);
    input = dialog.querySelector('input');
    list = dialog.querySelector('ul');
    input.addEventListener('input', render);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { active = Math.min(active + 1, items.length - 1); paintActive(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { active = Math.max(active - 1, 0); paintActive(); e.preventDefault(); }
      else if (e.key === 'Enter' && items[active]) { location.href = items[active].url; e.preventDefault(); }
    });
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  };
  const paintActive = () => {
    list.querySelectorAll('.palette-item').forEach((li, i) => {
      li.setAttribute('aria-selected', String(i === active));
      if (i === active) { input.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest' }); }
    });
  };
  const render = async () => {
    const q = input.value.trim().toLowerCase();
    let pool = quick;
    if (q) pool = quick.concat(await ensureIndex());
    if (input.value.trim().toLowerCase() !== q) return;
    const words = q.split(/\s+/).filter(Boolean);
    let found = pool.filter((m) => words.every((w) => m.hay.includes(w)));
    if (q) found.sort((a, b) => Number(words.every((w) => b.title.toLowerCase().includes(w))) - Number(words.every((w) => a.title.toLowerCase().includes(w))));
    found = found.slice(0, q ? 30 : 12);
    items = found;
    active = 0;
    list.replaceChildren();
    if (!found.length) {
      const li = doc.createElement('li');
      li.className = 'palette-empty';
      li.textContent = 'No match. Try a shorter word, such as "form" or "grid".';
      list.append(li);
      return;
    }
    let last = '';
    found.forEach((m, i) => {
      if (m.kind !== last) {
        const g = doc.createElement('li');
        g.className = 'palette-group';
        g.setAttribute('role', 'presentation');
        g.textContent = m.kind;
        list.append(g);
        last = m.kind;
      }
      const li = doc.createElement('li');
      li.className = 'palette-item';
      li.id = 'pal-' + i;
      li.setAttribute('role', 'option');
      const a = doc.createElement('a');
      a.href = m.url;
      a.tabIndex = -1;
      const t = doc.createElement('span');
      t.textContent = m.title;
      const s = doc.createElement('small');
      s.textContent = m.desc;
      a.append(t, s);
      li.append(a);
      list.append(li);
    });
    paintActive();
  };
  function openPalette() {
    if (!dialog) buildDialog();
    if (!dialog.open) dialog.showModal();
    input.value = '';
    render();
    input.focus();
  }
  window.AtlasPalette = Object.freeze({ open: openPalette });
  doc.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); e.stopImmediatePropagation(); openPalette(); }
    else if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(doc.activeElement?.tagName || '') && !doc.activeElement?.isContentEditable && !(dialog && dialog.open)) { e.preventDefault(); openPalette(); }
  }, true);
  doc.querySelectorAll('[data-open-search], #globalSearchTrigger').forEach((b) => {
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopImmediatePropagation(); openPalette(); }, true);
  });

  /* Resume: show the next lesson once the learner has studied or saved one. */
  const readState = () => { try { const v = JSON.parse(store.get('atlas.lessons.v62') || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
  const state = readState();
  const touched = Object.values(state).some((v) => v && (v.done === true || v.saved === true));
  if (touched) {
    const go = () => {
      const lessons = (window.ATLAS_LESSONS || []).filter((m) => /^lesson-/.test(m.id || m.url || ''));
      const id = (m) => (m.id || String(m.url).replace(/\.html$/, ''));
      const done = lessons.filter((m) => state[id(m)]?.done === true).length;
      const next = lessons.find((m) => state[id(m)]?.saved && !state[id(m)]?.done) || lessons.find((m) => !state[id(m)]?.done);
      if (!next) return;
      const href = route(next.url || id(next) + '.html');
      chip.href = href;
      chip.textContent = 'Continue: ' + next.title;
      chip.classList.add('on');
      const card = doc.getElementById('resumeCard');
      if (card) {
        card.querySelector('strong').textContent = next.title;
        card.querySelector('small').textContent = `${done} of ${lessons.length} lessons studied`;
        card.querySelector('a').href = href;
        card.classList.add('on');
      }
    };
    if (window.ATLAS_LESSONS) go(); else loadScript('scripts/learn/lessons-index.js').then(go);
  }

  /* Activity log shared by lessons, challenges and reviews. Local only. */
  const ACT = 'atlas.activity.v1';
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const actRead = () => { try { const v = JSON.parse(store.get(ACT) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
  window.AtlasActivity = Object.freeze({
    read: actRead,
    today,
    log(kind, id) {
      const a = actRead();
      const d = today();
      if (a.some((x) => x.k === kind && x.id === id && x.d === d)) return;
      a.push({ k: kind, id, d, t: Date.now() });
      store.set(ACT, JSON.stringify(a.slice(-500)));
    },
  });

  /* Older lesson completions have no date. Compare with a saved snapshot and log new ones as today's activity.
     The first visit only saves the snapshot, so past progress never counts toward this week. */
  try {
    const raw = JSON.parse(store.get('atlas.lessons.v62') || '{}');
    const doneIds = Object.keys(raw).filter((k2) => raw[k2] && raw[k2].done);
    const seenRaw = store.get('atlas.activity.seen.v1');
    if (seenRaw == null) store.set('atlas.activity.seen.v1', JSON.stringify(doneIds));
    else {
      const seen = new Set(JSON.parse(seenRaw));
      const fresh = doneIds.filter((i) => !seen.has(i));
      fresh.forEach((i) => window.AtlasActivity.log('lesson', i));
      if (fresh.length) store.set('atlas.activity.seen.v1', JSON.stringify(doneIds));
    }
  } catch { /* storage blocked */ }

  /* Weekly goal: active days this week against a target of 1 to 7. No loss messaging. */
  const GOAL = 'atlas.goal.v1';
  const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const weekDays = () => { const n = new Date(); const off = (n.getDay() + 6) % 7; const m = new Date(n.getFullYear(), n.getMonth(), n.getDate() - off); return Array.from({ length: 7 }, (_, i) => new Date(m.getFullYear(), m.getMonth(), m.getDate() + i)); };
  const goalTarget = () => { try { const v = parseInt(JSON.parse(store.get(GOAL) || '{}').target, 10); return v >= 1 && v <= 7 ? v : 3; } catch { return 3; } };
  const goalState = () => { const days = weekDays(); const act = new Set(actRead().map((x) => x.d)); return { days: days.map((d) => ({ d, key: dayKey(d), on: act.has(dayKey(d)) })), target: goalTarget() }; };
  function renderGoal(box) {
    const g = goalState(); const n = g.days.filter((x) => x.on).length; const pct = Math.min(1, n / g.target);
    const C = 2 * Math.PI * 28;
    const names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    box.className = 'goal-card';
    box.innerHTML = `<svg class="goal-ring" viewBox="0 0 64 64" width="72" height="72" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="28" fill="none" stroke="var(--border)" stroke-width="6"/><circle cx="32" cy="32" r="28" fill="none" stroke="var(--primary)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct)).toFixed(1)}" transform="rotate(-90 32 32)"/></svg>
      <div class="goal-body"><h2 class="goal-title">Your weekly goal</h2><p class="goal-text">${n >= g.target ? `Goal reached. ${n} of ${g.target} days this week.` : `${n} of ${g.target} days this week.`}</p>
      <ul class="goal-days" aria-label="Days this week">${g.days.map((x, i) => `<li class="${x.on ? 'on' : ''}"><span aria-hidden="true">${names[i][0]}</span><span class="sr-only">${names[i]}${x.on ? ', active' : ''}</span></li>`).join('')}</ul>
      <label class="goal-set">Days per week <select>${[1, 2, 3, 4, 5, 6, 7].map((v) => `<option${v === g.target ? ' selected' : ''}>${v}</option>`).join('')}</select></label></div>`;
    box.querySelector('select').addEventListener('change', (e) => { store.set(GOAL, JSON.stringify({ target: +e.target.value })); renderGoal(box); });
  }
  window.AtlasGoal = Object.freeze({ state: goalState, render: renderGoal });
  doc.querySelectorAll('[data-weekly-goal]').forEach(renderGoal);

  /* Footer: version, update date, what's new and a prefilled problem report. */
  const VERSION = '9.0';
  const UPDATED = '19 Dec 2026';
  const REPO = 'https://github.com/ASHQEELA/frontend_atlas';
  (function footer() {
    const href = /^https?:/.test(location.href) ? location.href : location.pathname;
    const title = encodeURIComponent(`Problem on: ${doc.title}`);
    const body = encodeURIComponent(`Page: ${href}\n\nWhat happened:\n\nWhat you expected:\n\nBrowser and device:\n`);
    const html = `<p>Frontend Atlas ${VERSION}. Updated ${UPDATED}. <a href="${U('pages/whats-new.html')}">What's new</a>. <a href="${REPO}/issues/new?title=${title}&body=${body}" rel="noopener" target="_blank">Report a problem<span class="sr-only"> (opens GitHub in a new tab)</span></a>. <a href="${U('pages/certificate.html')}">Self-study certificate</a>.</p>`;
    const existing = doc.querySelector('.site-footer');
    if (existing) { const p = doc.createElement('p'); p.className = 'atlas-foot-line'; p.innerHTML = html.slice(3, -4); existing.append(p); return; }
    const f = doc.createElement('footer'); f.className = 'atlas-foot'; f.innerHTML = html; doc.body.append(f);
  })();

  /* Baseline chips on older lesson pages. */
  const file = here.split('/').pop();
  if (/^lesson-/.test(file) && !doc.querySelector('[data-baseline]')) {
    loadScript('scripts/core/baseline-data.js').then(() => {
      const ids = window.ATLAS_BASELINE?.pages?.[file];
      const lead = doc.querySelector('.learn-lead');
      if (!ids || !lead) return;
      const row = doc.createElement('div');
      row.className = 'bl-row';
      ids.forEach((id) => { const s = doc.createElement('span'); s.dataset.baseline = id; row.append(s); });
      lead.after(row);
      window.ATLAS_BASELINE.render(row);
    });
  }
})();
