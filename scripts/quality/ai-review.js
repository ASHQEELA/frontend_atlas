/* Audit pasted code. Reads the source as text with DOMParser. Nothing is executed or fetched. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const EX = `<!DOCTYPE html>
<html>
<head>
  <title>Welcome</title>
  <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
  <style>
    body { font-family: sans-serif; background: linear-gradient(135deg, #667eea, #764ba2); }
    button, .btn { outline: none; }
    .muted { color: #9ca3af; font-size: 11px; }
    .card { transition: all .3s; animation: pulse 2s infinite; }
    @keyframes pulse { 50% { opacity: .5; } }
  </style>
</head>
<body>
  <div class="top"><div class="logo">Acme</div></div>
  <h1>Welcome back</h1>
  <h4>Your dashboard</h4>
  <div class="btn" onclick="save()">Save</div>
  <button>✕</button>
  <input placeholder="Email">
  <img src="hero.png">
  <a href="#">Read more</a>
  <p class="muted">Lorem ipsum dolor sit amet</p>
</body>
</html>`;
  const SEV = { blocker: 0, major: 1, minor: 2, info: 3 };
  const text = (e) => (e.textContent || '').trim();
  const snip = (e) => { const s = e.outerHTML.replace(/\s+/g, ' '); return s.length > 120 ? s.slice(0, 117) + '...' : s; };
  const hasName = (e) => !!((e.getAttribute('aria-label') || '').trim() || (e.getAttribute('aria-labelledby') || '').trim() || text(e) || (e.getAttribute('title') || '').trim() || [...e.querySelectorAll('img[alt]')].some((i) => i.alt.trim()) || e.querySelector('svg title'));

  function audit(src) {
    const doc = new DOMParser().parseFromString(src, 'text/html');
    const full = /<html[\s>]/i.test(src);
    const css = [...doc.querySelectorAll('style')].map((s) => s.textContent).join('\n') + '\n' + [...doc.querySelectorAll('[style]')].map((e) => e.getAttribute('style')).join('\n');
    const F = [];
    const add = (sev, id, msg, fix, el, wcag) => F.push({ sev, id, msg, fix, el: el ? snip(el) : '', wcag: wcag || '' });

    doc.querySelectorAll('img:not([alt])').forEach((e) => add('blocker', 'img-alt', 'Image has no alt attribute.', 'Add a short description, or alt="" if the image is decoration.', e, '1.1.1'));
    doc.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]),select,textarea').forEach((e) => {
      const id = e.id; const labelled = (id && doc.querySelector(`label[for="${CSS.escape(id)}"]`)) || e.closest('label') || e.getAttribute('aria-label') || e.getAttribute('aria-labelledby');
      if (!labelled) add('blocker', 'input-label', e.getAttribute('placeholder') ? 'Field uses only a placeholder as its label.' : 'Field has no label.', 'Add a visible <label for> that matches the field id.', e, '1.3.1, 3.3.2');
    });
    doc.querySelectorAll('[onclick],[\\@click],[ng-click]').forEach((e) => {
      if (!/^(button|a|input|select|summary)$/i.test(e.tagName) && !/button|link|tab|menuitem|checkbox|switch/.test(e.getAttribute('role') || '')) add('blocker', 'click-div', `<${e.localName}> has a click handler but is not a control.`, 'Use a native <button type="button"> or <a href>.', e, '2.1.1, 4.1.2');
    });
    doc.querySelectorAll('button,[role=button],a[href]').forEach((e) => { if (!hasName(e)) add('blocker', 'control-name', 'Control has no accessible name.', 'Add visible text or aria-label.', e, '4.1.2, 2.4.4'); });
    doc.querySelectorAll('button,a[href]').forEach((e) => { const t = text(e); if (t && /^[\p{Extended_Pictographic}\u2715\u2716\u2717\u2718\u00D7\u2022\u2630]+$/u.test(t) && !(e.getAttribute('aria-label') || '').trim()) add('major', 'emoji-icon', 'Control uses a symbol or emoji as its only content and has no label.', 'Use an SVG icon with aria-hidden and add aria-label on the control.', e, '1.1.1, 4.1.2'); });
    doc.querySelectorAll('a[href="#"],a:not([href])').forEach((e) => add('major', 'dead-link', 'Link goes nowhere.', 'Point it to a real URL or use a button for an action.', e, '2.4.4'));
    doc.querySelectorAll('a').forEach((e) => { if (/^(click here|read more|learn more|more|here)$/i.test(text(e))) add('minor', 'link-text', 'Link text does not say where it goes.', 'Use text such as "Read the 2026 annual report".', e, '2.4.4'); });
    doc.querySelectorAll('[tabindex]').forEach((e) => { if (parseInt(e.getAttribute('tabindex'), 10) > 0) add('major', 'tabindex', 'Positive tabindex changes the natural focus order.', 'Remove it and fix the source order.', e, '2.4.3'); });
    doc.querySelectorAll('[autofocus]').forEach((e) => add('minor', 'autofocus', 'autofocus moves focus on load.', 'Remove it unless this is a dialog or a single-purpose page.', e, '3.2.1'));
    doc.querySelectorAll('iframe:not([title])').forEach((e) => add('major', 'iframe-title', 'Iframe has no title.', 'Add a title that says what the frame holds.', e, '4.1.2'));
    doc.querySelectorAll('a[target=_blank]').forEach((e) => { if (!/noopener|noreferrer/.test(e.getAttribute('rel') || '')) add('info', 'blank-rel', 'target="_blank" without rel="noopener". Current browsers treat it as noopener, but older ones do not.', 'Add rel="noopener".', e, ''); });
    doc.querySelectorAll('table').forEach((e) => { if (!e.querySelector('th')) add('major', 'table-th', 'Table has no header cells.', 'Use <th scope="col"> and <th scope="row">.', e, '1.3.1'); });

    const hs = [...doc.querySelectorAll('h1,h2,h3,h4,h5,h6')];
    let prev = 0; hs.forEach((h) => { const l = +h.tagName[1]; if (prev && l > prev + 1) add('major', 'heading-order', `Heading jumps from h${prev} to h${l}.`, 'Go down one level at a time.', h, '1.3.1'); prev = l; });
    if (hs.filter((h) => h.tagName === 'H1').length > 1) add('minor', 'multi-h1', 'More than one h1.', 'Use one h1 per page.', null, '');
    if (hs.length && !hs.some((h) => h.tagName === 'H1')) add('minor', 'no-h1', 'No h1.', 'Add one h1 that names the page.', null, '');
    if (full && !doc.documentElement.getAttribute('lang')) add('blocker', 'lang', 'The html element has no lang attribute.', '<html lang="en">', null, '3.1.1');
    if (full && !text(doc.querySelector('title') || document.createElement('i'))) add('major', 'title', 'The page has no title.', 'Add a descriptive <title>.', null, '2.4.2');
    const vp = doc.querySelector('meta[name=viewport]');
    if (vp && /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(vp.getAttribute('content') || '')) add('blocker', 'zoom', 'The viewport blocks zoom.', 'Remove user-scalable=no and maximum-scale.', vp, '1.4.4');
    if (full && !vp) add('major', 'viewport', 'No viewport meta tag.', '<meta name="viewport" content="width=device-width, initial-scale=1">', null, '1.4.10');
    const landmarks = doc.querySelector('main,[role=main]'); const divs = doc.querySelectorAll('div').length;
    if (!landmarks && divs > 6) add('major', 'landmarks', 'No main landmark and many divs.', 'Use header, nav, main and footer.', null, '1.3.1, 2.4.1');
    else if (!landmarks && doc.body && text(doc.body).length > 400) add('minor', 'landmarks', 'No main landmark.', 'Wrap the primary content in <main>.', null, '2.4.1');

    if (/outline\s*:\s*(none|0)\b/i.test(css) && !/:focus-visible/.test(css)) add('blocker', 'outline', 'CSS removes the focus outline and has no :focus-visible replacement.', ':focus-visible { outline: 3px solid #1B4F9C; outline-offset: 2px }', null, '2.4.7');
    const small = [...css.matchAll(/font-size\s*:\s*(\d+(?:\.\d+)?)px/gi)].filter((m) => +m[1] < 12); if (small.length) add('major', 'small-font', `Font size under 12 px (${small.map((m) => m[1] + 'px').join(', ')}).`, 'Use 12 px at minimum and 16 px for body text.', null, '1.4.4');
    if (/transition\s*:\s*all\b/i.test(css)) add('minor', 'transition-all', 'transition: all animates every property.', 'List the properties, for example transform and opacity.', null, '');
    if (/animation\s*:|@keyframes|transition\s*:/i.test(css) && !/prefers-reduced-motion/.test(css)) add('major', 'reduced-motion', 'Motion with no prefers-reduced-motion rule.', '@media (prefers-reduced-motion: reduce) { * { animation: none; transition: none } }', null, '2.3.3 (AAA), good practice');
    const grey = [...css.matchAll(/(?:^|[;\s{])color\s*:\s*(#(?:9ca3af|9ca3af|aaa|aaaaaa|bbb|bbbbbb|ccc|cccccc|999|999999|a0aec0|d1d5db))\b/gi)]; if (grey.length) add('major', 'grey-text', `Light grey text colour (${[...new Set(grey.map((m) => m[1]))].join(', ')}) is likely below 4.5:1 on white.`, 'Check with a contrast tool. #595959 on white is about 7:1.', null, '1.4.3');
    const hex = (css.match(/#[0-9a-f]{3,8}\b/gi) || []); if (hex.length > 8 && !/var\(--/.test(css)) add('minor', 'no-tokens', `${hex.length} hard-coded colours and no CSS variables.`, 'Move colours to semantic tokens.', null, '');
    if (/#667eea|#764ba2|#6366f1.*#8b5cf6|from-purple|to-blue/i.test(css + src)) add('info', 'ai-look', 'Uses the common purple to blue gradient.', 'Use the brand palette and check contrast on top of it.', null, '');
    if (/lorem ipsum|john doe|jane doe|your text here|example@example/i.test(src)) add('major', 'placeholder-text', 'Placeholder content found.', 'Replace it with real content.', null, '');
    return F.sort((a, b) => SEV[a.sev] - SEV[b.sev]);
  }

  let last = [];
  function render(F) {
    last = F;
    const out = $('au-out'); out.textContent = '';
    const counts = { blocker: 0, major: 0, minor: 0, info: 0 }; F.forEach((f) => counts[f.sev]++);
    $('au-sum').textContent = F.length ? `${F.length} findings: ${counts.blocker} blockers, ${counts.major} major, ${counts.minor} minor, ${counts.info} info.` : 'No findings from these checks. Run a keyboard test and a contrast check before you ship.';
    F.forEach((f) => {
      const li = document.createElement('li'); li.className = 'au-' + f.sev;
      const h = document.createElement('p'); const b = document.createElement('strong'); b.textContent = f.sev[0].toUpperCase() + f.sev.slice(1) + '. '; h.append(b, document.createTextNode(f.msg + (f.wcag ? ` (WCAG ${f.wcag})` : '')));
      li.append(h);
      if (f.el) { const c = document.createElement('code'); c.textContent = f.el; li.append(c); }
      const x = document.createElement('p'); const fb = document.createElement('strong'); fb.textContent = 'Fix: '; x.append(fb, document.createTextNode(f.fix)); li.append(x);
      out.append(li);
    });
    $('au-md').disabled = !F.length;
  }
  $('au-run').addEventListener('click', () => { const s = $('au-src').value; if (!s.trim()) { $('au-sum').textContent = 'Paste some code first.'; return; } render(audit(s)); });
  $('au-ex').addEventListener('click', () => { $('au-src').value = EX; render(audit(EX)); });
  $('au-md').addEventListener('click', async (e) => {
    const md = '# Audit report\n\n' + last.map((f) => `- **${f.sev}** ${f.msg}${f.wcag ? ` (WCAG ${f.wcag})` : ''}${f.el ? `\n  - \`${f.el.replace(/`/g, "'")}\`` : ''}\n  - Fix: ${f.fix}`).join('\n') + '\n';
    try { await navigator.clipboard.writeText(md); e.target.textContent = 'Copied'; setTimeout(() => { e.target.textContent = 'Copy report'; }, 1500); } catch (err) { $('au-sum').textContent = 'Clipboard unavailable.'; }
  });
  window.AtlasAudit = { audit };
})();
