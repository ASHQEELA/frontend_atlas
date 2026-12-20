/* Framework tabs (Vue, Svelte, web component), props table and TypeScript types.
   Everything is derived from each component's html and its variant and state notes.
   It is a suggested contract and not the API of a published library. */
(function () {
  'use strict';
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  const $ = (id) => document.getElementById(id);
  const pascal = (s) => s.split(/[^a-z0-9]+/i).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const list = (s) => String(s || '').split(/;|,|\bor\b/i).map((x) => x.trim()).filter(Boolean);

  /* Parse and serialise so implied end tags (option, li, p) are written out. Vue and Svelte need them. */
  function normalise(html) {
    try { return new DOMParser().parseFromString(html, 'text/html').body.innerHTML; } catch (e) { return html; }
  }

  function pretty(html0) {
    const html = normalise(html0);
    const parts = html.replace(/>\s+</g, '><').replace(/></g, '>\n<').split('\n');
    let depth = 0; const out = [];
    for (const raw of parts) {
      const line = raw.trim(); if (!line) continue;
      const closing = /^<\//.test(line);
      if (closing) depth = Math.max(0, depth - 1);
      out.push('  '.repeat(depth) + line);
      const m = /^<([a-z0-9-]+)/i.exec(line);
      if (!closing && m && !VOID.has(m[1].toLowerCase()) && !/\/>$/.test(line) && !new RegExp('</' + m[1] + '>\\s*$', 'i').test(line)) depth++;
    }
    return out;
  }

  function model(item) {
    const variants = list(item.guide.variants).map(slug).filter(Boolean);
    const states = String(item.guide.states || '');
    const bools = [];
    if (/disabled/i.test(states)) bools.push(['disabled', 'Turns the control off and exposes the disabled state.']);
    if (/loading|pending/i.test(states)) bools.push(['loading', 'Shows a pending state and blocks repeat actions.']);
    if (/\bopen\b|expanded/i.test(states)) bools.push(['open', 'Controls the open or expanded state.']);
    if (/selected|current|active/i.test(states)) bools.push(['selected', 'Marks the current or selected item.']);
    return { variants: variants.length > 1 ? variants : [], first: variants[0] || 'default', bools };
  }

  function types(item, m) {
    const N = pascal(item.id);
    let t = '';
    if (m.variants.length) t += `export type ${N}Variant = ${m.variants.map((v) => `'${v}'`).join(' | ')};\n\n`;
    t += `export interface ${N}Props {\n`;
    if (m.variants.length) t += `  /** Visual or behavioural variant. */\n  variant?: ${N}Variant;\n`;
    m.bools.forEach(([n, d]) => { t += `  /** ${d} */\n  ${n}?: boolean;\n`; });
    t += '  /** Extra class names for layout. */\n  class?: string;\n}\n';
    return t;
  }

  function addAttr(lines, attr) {
    const i = lines.findIndex((l) => /^\s*<[a-z]/i.test(l) && !/^\s*<\//.test(l));
    if (i < 0) return lines;
    const copy = lines.slice();
    copy[i] = copy[i].replace(/^(\s*<[a-z0-9-]+)/i, `$1 ${attr}`);
    return copy;
  }

  function vue(item, m) {
    const N = pascal(item.id);
    const body = addAttr(pretty(item.html), ':data-variant="variant"').map((l) => '  ' + l).join('\n');
    const props = [m.variants.length ? `variant?: ${N}Variant` : 'variant?: string'].concat(m.bools.map(([n]) => `${n}?: boolean`));
    return `<script setup lang="ts">\n${m.variants.length ? `import type { ${N}Variant } from './${item.id}.types';\n` : ''}withDefaults(defineProps<{ ${props.join('; ')} }>(), { variant: '${m.first}' });\n<\/script>\n\n<template>\n${body}\n</template>\n`;
  }

  function svelte(item, m) {
    const N = pascal(item.id);
    const body = addAttr(pretty(item.html), 'data-variant={variant}').join('\n');
    const props = ['variant = \'' + m.first + '\''].concat(m.bools.map(([n]) => `${n} = false`));
    return `<script lang="ts">\n  ${m.variants.length ? `import type { ${N}Props } from './${item.id}.types';\n  ` : ''}let { ${props.join(', ')} }${m.variants.length ? `: ${N}Props` : ''} = $props();\n<\/script>\n\n${body}\n`;
  }

  function wc(item, m) {
    const N = pascal(item.id);
    const html = pretty(item.html).map((l) => '    ' + l).join('\n').replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
    const obs = ['variant'].concat(m.bools.map(([n]) => n));
    return `const template = document.createElement('template');\ntemplate.innerHTML = \`\n${html}\n\`;\n\nclass Atlas${N} extends HTMLElement {\n  static observedAttributes = [${obs.map((o) => `'${o}'`).join(', ')}];\n  #root = this.attachShadow({ mode: 'open' });\n\n  connectedCallback() {\n    this.#root.replaceChildren(template.content.cloneNode(true));\n    this.#sync();\n  }\n  attributeChangedCallback() { this.#sync(); }\n  #sync() {\n    this.dataset.variant = this.getAttribute('variant') ?? '${m.first}';\n  }\n}\n\ncustomElements.define('atlas-${item.id}', Atlas${N});\n`;
  }

  function table(item, m) {
    const N = pascal(item.id);
    const rows = [];
    if (m.variants.length) rows.push(['variant', `${N}Variant`, m.variants.join(' | '), m.first, 'Selects the variant described in the guide.']);
    m.bools.forEach(([n, d]) => rows.push([n, 'boolean', 'true | false', 'false', d]));
    rows.push(['class', 'string', 'Any class names', 'none', 'Adds layout classes. Keep visual rules in the component.']);
    return rows;
  }

  const TABS = [['vue', 'Vue 3'], ['svelte', 'Svelte 5'], ['wc', 'Web component'], ['ts', 'TypeScript types']];
  let cur = null; let active = 'vue';

  function show() {
    if (!cur) return;
    const m = model(cur.item);
    const code = { vue: vue(cur.item, m), svelte: svelte(cur.item, m), wc: wc(cur.item, m), ts: types(cur.item, m) };
    cur.code = code[active];
    $('fw-code').textContent = code[active];
    document.querySelectorAll('#fw-tabs [role=tab]').forEach((b) => { const on = b.dataset.k === active; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    $('fw-panel').setAttribute('aria-labelledby', 'fw-tab-' + active);
    const body = $('fw-props'); body.textContent = '';
    table(cur.item, m).forEach((r) => { const tr = document.createElement('tr'); r.forEach((c, i) => { const cell = document.createElement(i === 0 ? 'th' : 'td'); if (i === 0) cell.scope = 'row'; if (i === 2 || i === 1) { const k = document.createElement('code'); k.textContent = c; cell.append(k); } else cell.textContent = c; tr.append(cell); }); body.append(tr); });
    $('fw-note').hidden = active !== 'wc';
  }

  function render(item) {
    if (!$('fw-tabs')) return;
    cur = { item }; $('doc-more').open = false; $('fw-status').textContent = ''; show();
  }

  function init() {
    const tabs = $('fw-tabs'); if (!tabs) return;
    TABS.forEach(([k, label]) => { const b = document.createElement('button'); b.type = 'button'; b.role = 'tab'; b.id = 'fw-tab-' + k; b.dataset.k = k; b.textContent = label; b.setAttribute('aria-controls', 'fw-panel'); tabs.append(b); });
    tabs.addEventListener('click', (e) => { const b = e.target.closest('[role=tab]'); if (b) { active = b.dataset.k; show(); } });
    tabs.addEventListener('keydown', (e) => {
      const i = TABS.findIndex(([k]) => k === active); let n = -1;
      if (e.key === 'ArrowRight') n = (i + 1) % TABS.length; else if (e.key === 'ArrowLeft') n = (i + TABS.length - 1) % TABS.length; else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = TABS.length - 1;
      if (n < 0) return; e.preventDefault(); active = TABS[n][0]; show(); $('fw-tab-' + active).focus();
    });
    $('fw-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('fw-code').textContent); $('fw-status').textContent = 'Copied.'; } catch (e) { const r = document.createRange(); r.selectNodeContents($('fw-code')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); $('fw-status').textContent = 'Clipboard unavailable. Code selected.'; } });
  }
  init();
  window.AtlasFrameworks = { render, model, types, vue, svelte, wc };
})();
