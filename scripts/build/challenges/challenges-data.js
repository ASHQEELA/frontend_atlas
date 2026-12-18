/* 20 checked challenges. Each check runs inside a sandboxed preview and returns true, or a string that explains the failure.
   Helpers (h): $, $$, cs, name, contrast, src (raw style text), focusables, rgb. */
(function (root) {
  'use strict';
  const GIF = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  const C = [];
  const add = (o) => C.push(o);

  add({
    id: 'label-input', level: 'Beginner', title: 'Label the input', topic: 'Forms',
    goal: 'The email field has only a placeholder. Give it a visible label and the right input hints.',
    why: 'A placeholder disappears while typing and is not a reliable name for assistive technology.',
    starter: '<form>\n  <input type="email" placeholder="Email">\n  <button>Subscribe</button>\n</form>',
    solution: '<form>\n  <label for="e">Email</label>\n  <input id="e" type="email" autocomplete="email">\n  <button>Subscribe</button>\n</form>',
    hint: 'Use a label element with a for attribute that matches the input id. Add autocomplete="email".',
    checks: [
      { label: 'Every form control has an accessible name', run: (h) => { const bad = h.$$('input:not([type=hidden]):not([type=submit]),select,textarea').filter((e) => !h.name(e)); return bad.length ? 'A control has no name. A placeholder does not count.' : true; } },
      { label: 'The email field uses type="email" and autocomplete', run: (h) => { const e = h.$('input[type=email]'); return !!e && /email/.test(e.getAttribute('autocomplete') || '') ? true : 'Add type="email" and autocomplete="email".'; } },
    ],
  });
  add({
    id: 'icon-button-name', level: 'Beginner', title: 'Name the icon button', topic: 'Names and roles',
    goal: 'The button shows only a plus icon. Make sure a screen reader announces what it does.',
    why: 'An icon without text gives a button no name. People using speech control cannot say it either.',
    starter: '<button type="button">\n  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" stroke="currentColor" stroke-width="2" fill="none"/></svg>\n</button>',
    solution: '<button type="button" aria-label="Add item">\n  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" stroke="currentColor" stroke-width="2" fill="none"/></svg>\n</button>',
    hint: 'Add aria-label to the button, or visually hidden text inside it.',
    checks: [
      { label: 'The button has an accessible name', run: (h) => (h.name(h.$('button')) ? true : 'The button name is empty.') },
      { label: 'The decorative icon stays hidden from assistive technology', run: (h) => { const s = h.$('button svg'); return !s || s.getAttribute('aria-hidden') === 'true' || !!s.querySelector('title') ? true : 'Add aria-hidden="true" to the icon.'; } },
    ],
  });
  add({
    id: 'real-button', level: 'Beginner', title: 'Use a real button', topic: 'Semantics',
    goal: 'A div acts as a button. Replace it with a button that still adds one to the counter.',
    why: 'A div has no role, no keyboard focus and no Enter or Space support unless you rebuild them.',
    starter: '<div class="btn" id="add">Add to cart</div>\n<p id="c">0</p>\n<script>\n  let n = 0;\n  document.getElementById("add").addEventListener("click", () => { document.getElementById("c").textContent = ++n; });\n</script>',
    solution: '<button type="button" class="btn" id="add">Add to cart</button>\n<p id="c">0</p>\n<script>\n  let n = 0;\n  document.getElementById("add").addEventListener("click", () => { document.getElementById("c").textContent = ++n; });\n</script>',
    hint: 'Change the div tag to a button and set type="button". Keep the id so the script still works.',
    checks: [
      { label: 'A button element has the text "Add to cart"', run: (h) => (h.$$('button').some((b) => /add to cart/i.test(b.textContent)) ? true : 'No button with that text found.') },
      { label: 'Clicking it still updates the counter', run: (h) => { const b = h.$$('button').find((x) => /add to cart/i.test(x.textContent)); if (!b) return 'No button found.'; b.click(); return h.$('#c').textContent.trim() === '1' ? true : 'The counter did not change to 1.'; } },
      { label: 'The button is reachable with the keyboard', run: (h) => { const b = h.$$('button').find((x) => /add to cart/i.test(x.textContent)); return b && h.focusables().includes(b) ? true : 'The control is not focusable.'; } },
    ],
  });
  add({
    id: 'heading-order', level: 'Beginner', title: 'Fix the heading order', topic: 'Structure',
    goal: 'Headings jump from level 1 to 3 to 5. Make the outline follow the content.',
    why: 'People who navigate by headings rely on levels to understand how sections nest.',
    starter: '<h1>Shop</h1>\n<h3>Shoes</h3>\n<h5>Running</h5>\n<h3>Boots</h3>',
    solution: '<h1>Shop</h1>\n<h2>Shoes</h2>\n<h3>Running</h3>\n<h2>Boots</h2>',
    hint: 'Each heading may go down only one level at a time. Going back up is fine.',
    checks: [
      { label: 'There is exactly one h1', run: (h) => (h.$$('h1').length === 1 ? true : 'Use exactly one h1.') },
      { label: 'No level is skipped going down', run: (h) => { let prev = 0; for (const e of h.$$('h1,h2,h3,h4,h5,h6')) { const l = Number(e.tagName[1]); if (l > prev + 1 && prev !== 0) return `h${l} follows h${prev}.`; prev = l; } return true; } },
    ],
  });
  add({
    id: 'alt-text', level: 'Beginner', title: 'Write useful alt text', topic: 'Images',
    goal: 'The chart image needs a text alternative. The divider image is decoration.',
    why: 'Informative images need a short description of what they show. Decorative images need an empty alt so they are skipped.',
    starter: `<img id="chart" src="${GIF}" width="160" height="90">\n<img class="deco" src="${GIF}" width="160" height="4">`,
    solution: `<img id="chart" src="${GIF}" width="160" height="90" alt="Bar chart: sales rose from 120 orders in January to 340 in June">\n<img class="deco" src="${GIF}" width="160" height="4" alt="">`,
    hint: 'Describe what the chart tells the reader. Set alt="" on the decorative image.',
    checks: [
      { label: 'The chart has a meaningful alt (at least 10 characters, not "image")', run: (h) => { const a = (h.$('#chart').getAttribute('alt') || '').trim(); return a.length >= 10 && !/^(image|photo|picture|graphic)\b/i.test(a) ? true : 'Describe what the chart shows.'; } },
      { label: 'The decorative image has an empty alt attribute', run: (h) => (h.$('.deco').getAttribute('alt') === '' ? true : 'Use alt="" on the divider.') },
    ],
  });
  add({
    id: 'text-contrast', level: 'Beginner', title: 'Fix low contrast text', topic: 'Colour',
    goal: 'The grey note is hard to read. Reach at least 4.5:1 against the white background.',
    why: 'WCAG 2.2 AA asks for 4.5:1 for normal text. Low contrast hurts everyone in sunlight and many people all the time.',
    starter: '<style>\n  .note { color: #999999; background: #ffffff; font-size: 16px; }\n</style>\n<p class="note">Free delivery over ৳1,500</p>',
    solution: '<style>\n  .note { color: #595959; background: #ffffff; font-size: 16px; }\n</style>\n<p class="note">Free delivery over ৳1,500</p>',
    hint: 'Darken the text colour. #595959 on white is about 7:1.',
    checks: [
      { label: 'Text contrast is at least 4.5:1', run: (h) => { const r = h.contrast(h.$('.note')); return r >= 4.5 ? true : `Current contrast is ${r.toFixed(2)}:1.`; } },
    ],
  });
  add({
    id: 'focus-visible', level: 'Intermediate', title: 'Show keyboard focus', topic: 'Keyboard',
    goal: 'Focus outlines were removed. Restore a clear focus indicator for the button and the link.',
    why: 'Keyboard users need to see where they are. WCAG 2.4.7 requires a visible focus indicator.',
    starter: '<style>\n  button, a.btn { outline: none; }\n</style>\n<button type="button">Pay now</button>\n<a class="btn" href="#">Details</a>',
    solution: '<style>\n  :focus-visible { outline: 3px solid #1B4F9C; outline-offset: 2px; }\n</style>\n<button type="button">Pay now</button>\n<a class="btn" href="#">Details</a>',
    hint: 'Use :focus-visible with an outline of at least 2px and an offset. Do not set outline: none.',
    checks: [
      { label: 'Keyboard focus is visible on every focusable element', run: (h) => {
        const vis = (st) => (st.outlineStyle && st.outlineStyle !== 'none' && parseFloat(st.outlineWidth || '0') >= 2) || (st.boxShadow && st.boxShadow !== 'none');
        const rules = []; for (const sh of document.styleSheets) for (const r of sh.cssRules) if (r.selectorText) rules.push(r);
        for (const el of h.focusables()) {
          let custom = false; let removed = false;
          for (const r of rules) {
            const sels = r.selectorText.split(',');
            for (const sel of sels) {
              const focus = /:focus(-visible)?(?![-\w])/.test(sel);
              const base = sel.replace(/:focus-visible|:focus(?![-\w])/g, '').trim() || '*';
              let m = false; try { m = el.matches(base); } catch (e) { m = false; }
              if (!m) continue;
              if (focus && vis(r.style)) custom = true;
              if (!focus && (r.style.outlineStyle === 'none' || r.style.outlineWidth === '0px')) removed = true;
            }
          }
          if (removed && !custom) return el.tagName.toLowerCase() + ' has its outline removed and no replacement focus style.';
        }
        return true; } },
    ],
  });
  add({
    id: 'target-size', level: 'Intermediate', title: 'Make targets easy to hit', topic: 'Touch',
    goal: 'The two icon buttons are tiny. Size them for touch.',
    why: 'WCAG 2.2 AA (2.5.8) sets a 24 by 24 CSS pixel minimum. Aim for 44 by 44 on touch screens.',
    starter: '<style>\n  .ic { width: 20px; height: 20px; padding: 0; border: 1px solid #85775F; background: #fff; }\n</style>\n<button class="ic" aria-label="Close">×</button>\n<button class="ic" aria-label="Edit">✎</button>',
    solution: '<style>\n  .ic { min-width: 44px; min-height: 44px; padding: 0; border: 1px solid #85775F; background: #fff; }\n</style>\n<button class="ic" aria-label="Close">×</button>\n<button class="ic" aria-label="Edit">✎</button>',
    hint: 'Set min-width and min-height to 44px. Keep some space between the buttons.',
    checks: [
      { label: 'Every button is at least 24 by 24 px (WCAG 2.2 minimum)', run: (h) => (h.$$('button').every((b) => { const r = b.getBoundingClientRect(); return r.width >= 24 && r.height >= 24; }) ? true : 'A button is smaller than 24 px.') },
      { label: 'Every button is at least 44 by 44 px (recommended)', run: (h) => (h.$$('button').every((b) => { const r = b.getBoundingClientRect(); return r.width >= 44 && r.height >= 44; }) ? true : 'A button is smaller than 44 px.') },
    ],
  });
  add({
    id: 'native-dialog', level: 'Intermediate', title: 'Build an accessible dialog', topic: 'Dialogs',
    goal: 'Replace the hidden div with a native dialog that opens modally, has a name and closes with a button.',
    why: 'The dialog element traps focus, supports Escape and marks the page behind as inert.',
    starter: '<button id="o" type="button">Delete project</button>\n<div id="d" style="display:none">\n  <p>Delete this project?</p>\n  <button id="x" type="button">Cancel</button>\n</div>',
    solution: '<button id="o" type="button">Delete project</button>\n<dialog id="d" aria-labelledby="t">\n  <h2 id="t">Delete this project?</h2>\n  <p>This cannot be undone.</p>\n  <button id="x" type="button">Cancel</button>\n</dialog>\n<script>\n  const d = document.getElementById("d");\n  document.getElementById("o").addEventListener("click", () => d.showModal());\n  document.getElementById("x").addEventListener("click", () => d.close());\n</script>',
    hint: 'Use <dialog>, call showModal() from the opener and close() from the Cancel button. Add aria-labelledby that points to the heading.',
    checks: [
      { label: 'A dialog element exists', run: (h) => (h.$('dialog') ? true : 'Add a <dialog> element.') },
      { label: 'The dialog has an accessible name', run: (h) => (h.$('dialog') && h.name(h.$('dialog')) && (h.$('dialog').getAttribute('aria-label') || h.$('dialog').getAttribute('aria-labelledby')) ? true : 'Add aria-label or aria-labelledby.') },
      { label: 'The opener button opens it as a modal', run: (h) => { const d = h.$('dialog'); const o = h.$('#o'); if (!d || !o) return 'Keep the opener with id="o".'; o.click(); return d.open && d.matches(':modal') ? true : 'Call showModal() when the opener is clicked.'; } },
      { label: 'The Cancel button closes it', run: (h) => { const d = h.$('dialog'); const x = h.$('#x'); if (!d || !x) return 'Keep the cancel button with id="x".'; x.click(); return !d.open ? true : 'Call close() from the cancel button.'; } },
    ],
  });
  add({
    id: 'field-error', level: 'Intermediate', title: 'Link an error to its field', topic: 'Forms',
    goal: 'The error text sits near the phone field but is not connected to it.',
    why: 'A screen reader user needs to hear the message when the field is focused, and the invalid state must be exposed.',
    starter: '<label for="p">Phone</label>\n<input id="p" value="123">\n<p class="err">Enter an 11-digit phone number</p>',
    solution: '<label for="p">Phone</label>\n<input id="p" value="123" aria-invalid="true" aria-describedby="p-err">\n<p class="err" id="p-err">Enter an 11-digit phone number</p>',
    hint: 'Give the message an id. Reference it with aria-describedby and add aria-invalid="true" on the input.',
    checks: [
      { label: 'The input has aria-invalid="true"', run: (h) => (h.$('#p').getAttribute('aria-invalid') === 'true' ? true : 'Set aria-invalid="true".') },
      { label: 'aria-describedby points to the error text', run: (h) => { const ids = (h.$('#p').getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean); const t = ids.map((i) => document.getElementById(i)).filter(Boolean).map((e) => e.textContent).join(' '); return /11-digit/.test(t) ? true : 'aria-describedby must reference the message.'; } },
    ],
  });
  add({
    id: 'skip-link', level: 'Intermediate', title: 'Add a skip link', topic: 'Keyboard',
    goal: 'Keyboard users must tab through the navigation on every page. Add a first link that jumps to the main content.',
    why: 'WCAG 2.4.1 asks for a way to bypass repeated blocks.',
    starter: '<header>\n  <nav><a href="#">Home</a> <a href="#">About</a> <a href="#">Contact</a></nav>\n</header>\n<main>\n  <h1>Welcome</h1>\n</main>',
    solution: '<a class="skip" href="#main">Skip to content</a>\n<header>\n  <nav><a href="#">Home</a> <a href="#">About</a> <a href="#">Contact</a></nav>\n</header>\n<main id="main" tabindex="-1">\n  <h1>Welcome</h1>\n</main>',
    hint: 'Place the link before the header. Point it at an id on the main element. Name it "Skip to content".',
    checks: [
      { label: 'The first focusable element is a skip link', run: (h) => { const f = h.focusables()[0]; return f && f.tagName === 'A' && /skip/i.test(f.textContent) ? true : 'The first tab stop must be a link named "Skip to content".'; } },
      { label: 'It points to the main landmark', run: (h) => { const f = h.focusables()[0]; if (!f) return 'No link.'; const id = (f.getAttribute('href') || '').replace('#', ''); const t = id && document.getElementById(id); return t && (t.tagName === 'MAIN' || t.closest('main')) ? true : 'The link target must be the main element.'; } },
    ],
  });
  add({
    id: 'reduced-motion', level: 'Intermediate', title: 'Respect reduced motion', topic: 'Motion',
    goal: 'The box slides back and forth forever. Stop the movement for people who ask for reduced motion.',
    why: 'Motion can cause nausea and distraction. The user setting tells you what they need.',
    starter: '<style>\n  .box { width: 60px; height: 60px; background: #2E5233; animation: slide 1s infinite alternate; }\n  @keyframes slide { to { transform: translateX(120px); } }\n</style>\n<div class="box" role="img" aria-label="Moving box"></div>',
    solution: '<style>\n  .box { width: 60px; height: 60px; background: #2E5233; animation: slide 1s infinite alternate; }\n  @keyframes slide { to { transform: translateX(120px); } }\n  @media (prefers-reduced-motion: reduce) { .box { animation: none; } }\n</style>\n<div class="box" role="img" aria-label="Moving box"></div>',
    hint: 'Add a prefers-reduced-motion: reduce media query that sets animation: none on the box.',
    checks: [
      { label: 'A prefers-reduced-motion: reduce rule exists', run: (h) => (/prefers-reduced-motion\s*:\s*reduce/.test(h.src) ? true : 'Add a prefers-reduced-motion media query.') },
      { label: 'That rule switches the animation off', run: (h) => { for (const sh of document.styleSheets) for (const r of sh.cssRules) { if (r.media && /prefers-reduced-motion/.test(r.media.mediaText)) for (const i of r.cssRules) if (i.style && (i.style.animationName === 'none' || /^none/.test(i.style.animation) || parseFloat(i.style.animationDuration) === 0)) return true; } return 'Set animation: none inside the media query.'; } },
    ],
  });
  add({
    id: 'no-overflow', level: 'Intermediate', title: 'No sideways scroll at 320 px', topic: 'Responsive',
    goal: 'Three fixed-width cards force the page to scroll sideways on a small phone. Make them wrap.',
    why: 'WCAG 1.4.10 Reflow asks for content to fit a 320 px wide viewport without two-way scrolling.',
    width: 320,
    starter: '<style>\n  body { margin: 0; }\n  .row { display: flex; gap: 12px; }\n  .card { flex: 0 0 200px; background: #E3EBD6; padding: 8px; }\n</style>\n<div class="row">\n  <div class="card">One</div>\n  <div class="card">Two</div>\n  <div class="card">Three</div>\n</div>',
    solution: '<style>\n  body { margin: 0; }\n  .row { display: flex; flex-wrap: wrap; gap: 12px; }\n  .card { flex: 1 1 140px; background: #E3EBD6; padding: 8px; }\n</style>\n<div class="row">\n  <div class="card">One</div>\n  <div class="card">Two</div>\n  <div class="card">Three</div>\n</div>',
    hint: 'Let the row wrap and give the cards a flexible basis instead of a fixed width.',
    checks: [
      { label: 'The page has no horizontal scroll at 320 px wide', run: (h) => { const e = document.documentElement; return e.scrollWidth <= e.clientWidth ? true : `Content is ${e.scrollWidth - e.clientWidth}px too wide.`; } },
    ],
  });
  add({
    id: 'container-query', level: 'Advanced', title: 'Adapt the card to its container', topic: 'Modern CSS',
    goal: 'Make .card switch to two columns when its .wrap container is at least 24rem wide. Use a container query, not a viewport query.',
    why: 'A card in a sidebar and a card in the main column need different layouts at the same viewport width.',
    starter: '<style>\n  .card { display: grid; gap: 8px; }\n  .img { background: #E3EBD6; min-height: 60px; }\n</style>\n<div class="wrap">\n  <article class="card">\n    <div class="img"></div>\n    <div><h3>Title</h3><p>Description text.</p></div>\n  </article>\n</div>',
    solution: '<style>\n  .wrap { container-type: inline-size; }\n  .card { display: grid; gap: 8px; }\n  .img { background: #E3EBD6; min-height: 60px; }\n  @container (min-width: 24rem) { .card { grid-template-columns: 1fr 2fr; } }\n</style>\n<div class="wrap">\n  <article class="card">\n    <div class="img"></div>\n    <div><h3>Title</h3><p>Description text.</p></div>\n  </article>\n</div>',
    hint: 'Set container-type: inline-size on .wrap, then write @container (min-width: 24rem) { .card { grid-template-columns: ... } }.',
    checks: [
      { label: 'The source uses container-type and @container', run: (h) => (/container-type/.test(h.src) && /@container/.test(h.src) ? true : 'Use container-type and an @container rule.') },
      { label: 'At 500 px the card has two columns', run: (h) => { const w = h.$('.wrap'); w.style.width = '500px'; return h.cs(h.$('.card')).gridTemplateColumns.split(' ').length >= 2 ? true : 'Expected two columns at 500 px.'; } },
      { label: 'At 280 px the card has one column', run: (h) => { const w = h.$('.wrap'); w.style.width = '280px'; return h.cs(h.$('.card')).gridTemplateColumns.split(' ').length === 1 ? true : 'Expected one column at 280 px.'; } },
    ],
  });
  add({
    id: 'anchor-tooltip', level: 'Advanced', title: 'Anchor a popover to its button', topic: 'Modern CSS',
    goal: 'Make the popover open from the button and position itself below it using CSS anchor positioning.',
    why: 'CSS now handles placement and the Popover API handles open, close and Escape.',
    starter: '<style>\n  button { padding: 8px 12px; }\n</style>\n<button type="button">Delivery info</button>\n<div id="tip">Free over ৳1,500</div>',
    solution: '<style>\n  button { padding: 8px 12px; anchor-name: --info; }\n  #tip { position-anchor: --info; position-area: bottom span-right; inset: auto; margin: 6px 0 0; }\n</style>\n<button type="button" popovertarget="tip">Delivery info</button>\n<div id="tip" popover>Free over ৳1,500</div>',
    hint: 'Give the button anchor-name: --info and popovertarget="tip". On #tip add the popover attribute, position-anchor: --info, position-area and inset: auto.',
    note: 'This browser check reads your code. See the result in a browser with anchor positioning (see Browser support).',
    checks: [
      { label: 'The button has anchor-name and controls the popover', run: (h) => { const b = h.$('button'); return /anchor-name\s*:\s*--/.test(h.src) && b && b.getAttribute('popovertarget') === 'tip' ? true : 'Add anchor-name and popovertarget="tip".'; } },
      { label: 'The tip has the popover attribute', run: (h) => (h.$('#tip') && h.$('#tip').hasAttribute('popover') ? true : 'Add the popover attribute.') },
      { label: 'The tip uses position-anchor and position-area', run: (h) => (/position-anchor\s*:\s*--/.test(h.src) && /position-area\s*:/.test(h.src) ? true : 'Add position-anchor and position-area.') },
    ],
  });
  add({
    id: 'has-highlight', level: 'Advanced', title: 'Highlight a selected option with :has()', topic: 'Modern CSS',
    goal: 'Change the border colour of the option label when its checkbox is checked. Use :has() and no JavaScript.',
    why: 'The parent can react to the state of its child. No class toggling is needed.',
    starter: '<style>\n  .opt { display: block; padding: 10px; border: 2px solid #DDD2BE; border-radius: 8px; }\n</style>\n<label class="opt"><input type="checkbox" id="a"> Gift wrap</label>',
    solution: '<style>\n  .opt { display: block; padding: 10px; border: 2px solid #DDD2BE; border-radius: 8px; }\n  .opt:has(input:checked) { border-color: #2E5233; }\n</style>\n<label class="opt"><input type="checkbox" id="a"> Gift wrap</label>',
    hint: 'Write .opt:has(input:checked) { border-color: ... }.',
    checks: [
      { label: 'The source uses :has(', run: (h) => (/:has\(/.test(h.src) ? true : 'Use the :has() selector.') },
      { label: 'Checking the box changes the border colour', run: (h) => { const o = h.$('.opt'); const a = h.$('#a'); const before = h.cs(o).borderTopColor; a.checked = true; const after = h.cs(o).borderTopColor; return before !== after ? true : 'The border did not change.'; } },
    ],
  });
  add({
    id: 'light-dark', level: 'Advanced', title: 'Theme with light-dark()', topic: 'Modern CSS',
    goal: 'Make the page follow the system theme with light-dark(). Keep text readable in both themes.',
    why: 'One rule per colour keeps both themes together and in sync.',
    starter: '<style>\n  body { background: #ffffff; color: #111111; }\n</style>\n<p>Hello from Dhaka.</p>',
    solution: '<style>\n  :root { color-scheme: light dark; }\n  body { background: light-dark(#ffffff, #17130E); color: light-dark(#111111, #F3EBDD); }\n</style>\n<p>Hello from Dhaka.</p>',
    hint: 'Set color-scheme: light dark on :root. Then use light-dark(lightValue, darkValue) for background and color.',
    checks: [
      { label: 'color-scheme allows light and dark', run: (h) => { const c = h.cs(document.documentElement).colorScheme; return /light/.test(c) && /dark/.test(c) ? true : 'Set color-scheme: light dark.'; } },
      { label: 'The background changes between schemes', run: (h) => { const r = document.documentElement; r.style.colorScheme = 'light'; const a = h.cs(document.body).backgroundColor; r.style.colorScheme = 'dark'; const b = h.cs(document.body).backgroundColor; return a !== b ? true : 'Use light-dark() for the background.'; } },
      { label: 'Text contrast is at least 4.5:1 in both schemes', run: (h) => { const r = document.documentElement; const p = h.$('p'); r.style.colorScheme = 'light'; const a = h.contrast(p); r.style.colorScheme = 'dark'; const b = h.contrast(p); return a >= 4.5 && b >= 4.5 ? true : `Light ${a.toFixed(1)}:1, dark ${b.toFixed(1)}:1.`; } },
    ],
  });
  add({
    id: 'status-message', level: 'Advanced', title: 'Announce a status message', topic: 'Live regions',
    goal: 'Clicking Save writes "Saved" into a paragraph, but screen readers stay silent. Make the message announce itself.',
    why: 'WCAG 4.1.3 asks for status messages that are announced without moving focus.',
    starter: '<button id="s" type="button">Save</button>\n<p id="m"></p>\n<script>\n  document.getElementById("s").addEventListener("click", () => { document.getElementById("m").textContent = "Saved"; });\n</script>',
    solution: '<button id="s" type="button">Save</button>\n<p id="m" role="status"></p>\n<script>\n  document.getElementById("s").addEventListener("click", () => { document.getElementById("m").textContent = "Saved"; });\n</script>',
    hint: 'The live region must exist before the text changes. Add role="status" to the paragraph.',
    checks: [
      { label: 'A live region exists before the click', run: (h) => (h.$('[role=status],[role=alert],[aria-live],output') ? true : 'Add role="status" to the message element.') },
      { label: 'The "Saved" text appears inside the live region', run: (h) => { h.$('#s').click(); const live = h.$('[role=status],[role=alert],[aria-live],output'); return live && /saved/i.test(live.textContent) ? true : 'The message is not inside a live region.'; } },
    ],
  });
  add({
    id: 'data-table', level: 'Advanced', title: 'Make a data table accessible', topic: 'Tables',
    goal: 'Add a caption and header cells with scope so a screen reader announces the row and column of every price.',
    why: 'Without header cells a table is a list of numbers with no meaning.',
    starter: '<table>\n  <tr><td>Plan</td><td>Price</td></tr>\n  <tr><td>Basic</td><td>৳499</td></tr>\n  <tr><td>Team</td><td>৳1,499</td></tr>\n</table>',
    solution: '<table>\n  <caption>Monthly plans</caption>\n  <thead><tr><th scope="col">Plan</th><th scope="col">Price</th></tr></thead>\n  <tbody>\n    <tr><th scope="row">Basic</th><td>৳499</td></tr>\n    <tr><th scope="row">Team</th><td>৳1,499</td></tr>\n  </tbody>\n</table>',
    hint: 'Use caption, th scope="col" for the top row and th scope="row" for each plan name.',
    checks: [
      { label: 'The table has a caption', run: (h) => (h.$('table caption') && h.$('table caption').textContent.trim() ? true : 'Add a caption.') },
      { label: 'Column headers use th with scope="col"', run: (h) => (h.$$('th[scope=col]').length >= 2 ? true : 'Use th scope="col" for each column header.') },
      { label: 'Row headers use th with scope="row"', run: (h) => (h.$$('th[scope=row]').length >= 2 ? true : 'Use th scope="row" for each row name.') },
    ],
  });
  add({
    id: 'landmarks', level: 'Advanced', title: 'Add page landmarks', topic: 'Structure',
    goal: 'Replace generic divs with header, nav, main and footer elements.',
    why: 'Landmarks let screen reader users jump straight to the part of the page they need.',
    starter: '<div class="top">Frontend Atlas</div>\n<div class="nav"><a href="#">Home</a> <a href="#">Lessons</a></div>\n<div class="content"><h1>Lessons</h1></div>\n<div class="foot">© 2026</div>',
    solution: '<header class="top">Frontend Atlas</header>\n<nav class="nav" aria-label="Main"><a href="#">Home</a> <a href="#">Lessons</a></nav>\n<main class="content"><h1>Lessons</h1></main>\n<footer class="foot">© 2026</footer>',
    hint: 'Use <header>, <nav aria-label="Main">, one <main> and <footer>.',
    checks: [
      { label: 'There is exactly one main element', run: (h) => (h.$$('main').length === 1 ? true : 'Use exactly one <main>.') },
      { label: 'There is a header and a footer', run: (h) => (h.$('header') && h.$('footer') ? true : 'Add <header> and <footer>.') },
      { label: 'The navigation uses nav and has a label', run: (h) => { const n = h.$('nav'); return n && n.getAttribute('aria-label') ? true : 'Use <nav aria-label="Main">.'; } },
    ],
  });

  /* Sandbox runner. Serialized into the preview, so it must not use outer variables. */
  function runner(checks, id) {
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => [...document.querySelectorAll(s)];
    const cs = (e) => getComputedStyle(e);
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const rgb = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = '#000'; ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); const d = ctx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
    const blend = (f, b) => [f[0] * f[3] + b[0] * (1 - f[3]), f[1] * f[3] + b[1] * (1 - f[3]), f[2] * f[3] + b[2] * (1 - f[3]), 1];
    const bgOf = (el) => { let acc = [255, 255, 255, 1]; const chain = []; for (let e = el; e; e = e.parentElement) chain.push(e); for (const e of chain.reverse()) { const c = rgb(cs(e).backgroundColor); if (c[3] > 0) acc = blend(c, acc); } return acc; };
    const contrast = (el) => { const bg = bgOf(el); const fg = blend(rgb(cs(el).color), bg); const a = lum(fg); const b = lum(bg); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
    const name = (el) => {
      if (!el) return '';
      const al = el.getAttribute('aria-label'); if (al && al.trim()) return al.trim();
      const lb = el.getAttribute('aria-labelledby');
      if (lb) { const t = lb.split(/\s+/).map((i) => { const n = document.getElementById(i); return n ? n.textContent.trim() : ''; }).join(' ').trim(); if (t) return t; }
      if (el.labels && el.labels.length) { const t = [...el.labels].map((l) => l.textContent.trim()).join(' ').trim(); if (t) return t; }
      if (el.tagName === 'IMG') return (el.getAttribute('alt') || '').trim();
      if (el.tagName === 'INPUT' && ['button', 'submit', 'reset'].includes(el.type)) return (el.value || '').trim();
      const t = (el.textContent || '').trim(); if (t) return t;
      const svg = el.querySelector('svg title'); if (svg) return svg.textContent.trim();
      return (el.getAttribute('title') || '').trim();
    };
    const focusables = () => $$('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])').filter((e) => e.getClientRects().length);
    const src = $$('style').map((s) => s.textContent).join('\n');
    const h = { $, $$, cs, name, contrast, rgb, focusables, src };
    const results = checks.map((c) => { try { const r = c.run(h); return { label: c.label, ok: r === true, msg: r === true ? '' : (typeof r === 'string' ? r : c.hint || 'Not yet.') }; } catch (e) { return { label: c.label, ok: false, msg: 'The check could not run: ' + e.message }; } });
    parent.postMessage({ type: 'atlas-check', id, results }, '*');
  }
  root.ATLAS_CHALLENGES = C;
  root.ATLAS_CHALLENGE_RUNNER = runner;
})(globalThis);
