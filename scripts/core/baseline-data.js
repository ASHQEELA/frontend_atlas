/* Baseline support data and chip renderer. Statuses were checked on the date below.
   basis: "list" = named in a web.dev Baseline list for 2026. "rule" = computed from the date the feature became newly available (widely available = 30 months later). */
(function (root) {
  'use strict';
  const M = 'https://developer.mozilla.org/en-US/docs/Web/';
  const F = {
    'anchor-positioning': { name: 'CSS anchor positioning', status: 'newly', since: '2026-01', basis: 'web.dev, January 2026', note: 'Global support 87.95% on Can I Use. Some engines still list partial support.', mdn: M + 'CSS/CSS_anchor_positioning', group: 'CSS' },
    'has': { name: ':has() selector', status: 'widely', since: '2023-12', basis: 'rule', mdn: M + 'CSS/:has', group: 'CSS' },
    'scope': { name: '@scope rule', status: 'newly', since: '2025-12', basis: 'list', mdn: M + 'CSS/@scope', group: 'CSS' },
    'starting-style': { name: '@starting-style', status: 'newly', since: '2024-08', basis: 'rule', note: 'Becomes widely available about February 2027 under the 30-month rule.', mdn: M + 'CSS/@starting-style', group: 'CSS' },
    'light-dark': { name: 'light-dark()', status: 'widely', since: '2024-05', basis: 'rule', mdn: M + 'CSS/color_value/light-dark', group: 'CSS' },
    'oklch': { name: 'oklch()', status: 'widely', since: '2023-05', basis: 'rule', mdn: M + 'CSS/color_value/oklch', group: 'CSS' },
    'color-mix': { name: 'color-mix()', status: 'widely', since: '2023-05', basis: 'rule', mdn: M + 'CSS/color_value/color-mix', group: 'CSS' },
    'field-sizing': { name: 'field-sizing', status: 'newly', since: '2026', basis: 'list', mdn: M + 'CSS/field-sizing', group: 'CSS' },
    'container-style-queries': { name: 'Container style queries', status: 'newly', since: '2026-05', basis: 'web.dev, May 2026', mdn: M + 'CSS/CSS_containment/Container_size_and_style_queries', group: 'CSS' },
    'container-queries': { name: 'Container size queries', status: 'widely', since: '2023-02', basis: 'rule', mdn: M + 'CSS/CSS_containment/Container_queries', group: 'CSS' },
    'dvh': { name: 'Dynamic viewport units (dvh, svh, lvh)', status: 'widely', since: '2022-12', basis: 'rule', mdn: M + 'CSS/length', group: 'CSS' },
    'lh': { name: 'lh and rlh units', status: 'widely', since: '2023', basis: 'web.dev, May 2026', mdn: M + 'CSS/length', group: 'CSS' },
    'open': { name: ':open pseudo-class', status: 'newly', since: '2026-05', basis: 'web.dev, May 2026', mdn: M + 'CSS/:open', group: 'CSS' },
    'user-invalid': { name: ':user-invalid', status: 'widely', since: '2023-12', basis: 'web.dev, May 2026', mdn: M + 'CSS/:user-invalid', group: 'CSS' },
    'subgrid': { name: 'Subgrid', status: 'widely', since: '2023-09', basis: 'rule', mdn: M + 'CSS/CSS_grid_layout/Subgrid', group: 'CSS' },
    'contrast-color': { name: 'contrast-color()', status: 'newly', since: '2026', basis: 'list', mdn: M + 'CSS/contrast-color', group: 'CSS' },
    'popover': { name: 'Popover API', status: 'widely', since: '2024-04', basis: 'rule', mdn: M + 'API/Popover_API', group: 'HTML and APIs' },
    'dialog': { name: 'dialog element', status: 'widely', since: '2022-03', basis: 'rule', mdn: M + 'HTML/Element/dialog', group: 'HTML and APIs' },
    'navigation-api': { name: 'Navigation API', status: 'newly', since: '2026-01', basis: 'web.dev, January 2026', mdn: M + 'API/Navigation_API', group: 'HTML and APIs' },
    'trusted-types': { name: 'Trusted Types', status: 'newly', since: '2026', basis: 'list', mdn: M + 'API/Trusted_Types_API', group: 'HTML and APIs' },
    'service-workers': { name: 'Service workers', status: 'widely', since: '2018', basis: 'rule', mdn: M + 'API/Service_Worker_API', group: 'HTML and APIs' },
    'responsive-images': { name: 'srcset, sizes and picture', status: 'widely', since: '2018', basis: 'rule', mdn: M + 'HTML/Responsive_images', group: 'HTML and APIs' },
    'reduced-motion': { name: 'prefers-reduced-motion', status: 'widely', since: '2020', basis: 'rule', mdn: M + 'CSS/@media/prefers-reduced-motion', group: 'CSS' },
  };
  const pages = {
    'lesson-container-queries-and-responsive-components.html': ['container-queries', 'container-style-queries'],
    'lesson-keyboard-focus-and-accessible-dialogs.html': ['dialog', 'popover'],
    'lesson-service-worker-cache-strategy-and-stale-data.html': ['service-workers'],
    'lesson-responsive-images-and-art-direction.html': ['responsive-images'],
    'lesson-timing-easing-and-reduced-motion.html': ['reduced-motion', 'starting-style'],
    'lesson-motion-choreography-and-interruption.html': ['reduced-motion'],
  };
  const LABEL = { widely: 'Widely available', newly: 'Newly available', limited: 'Limited availability' };
  const ICON = {
    widely: '<path d="M20 6 9 17l-5-5"/>',
    newly: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    limited: '<path d="m10.29 3.86-8.18 14.14A2 2 0 0 0 3.83 21h16.34a2 2 0 0 0 1.72-3l-8.18-14.14a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4M12 17h.01"/>',
  };
  const CHECKED = '2026-12-17';
  function chip(id, compact) {
    const f = F[id];
    if (!f) return null;
    const a = document.createElement('a');
    a.className = 'bl bl-' + f.status;
    a.href = f.mdn;
    const basis = f.basis === 'rule' ? 'Computed from the date it became newly available' : f.basis === 'list' ? 'Named in the web.dev Baseline 2026 list' : f.basis;
    a.title = `${f.name}: ${LABEL[f.status]}. ${basis}. Checked ${CHECKED}.`;
    a.innerHTML = `<svg viewBox="0 0 24 24" class="ico ico-sm" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[f.status]}</svg><span>${compact ? '' : '<b>' + f.name + ':</b> '}Baseline ${LABEL[f.status].toLowerCase()}</span>`;
    return a;
  }
  function render(scope) {
    (scope || document).querySelectorAll('[data-baseline]').forEach((el) => {
      if (el.dataset.done) return;
      const c = chip(el.dataset.baseline, el.hasAttribute('data-compact'));
      if (c) { el.replaceChildren(c); el.dataset.done = '1'; }
    });
  }
  root.ATLAS_BASELINE = Object.freeze({ features: F, pages, checked: CHECKED, labels: LABEL, chip, render });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => render());
  else render();
})(globalThis);
