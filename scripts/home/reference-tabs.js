/* Reference page: one topic at a time, driven by the URL hash. */
(function () {
  'use strict';
  var nav = document.getElementById('refTabs');
  var main = document.getElementById('main');
  if (!nav || !main) return;
  var LABELS = {
    anatomy: 'Anatomy', sections: 'Sections', components: 'Components', states: 'States',
    patterns: 'Patterns', 'design-system': 'Design systems', responsive: 'Responsive',
    motion: 'Motion', accessibility: 'Accessibility', engineering: 'Engineering',
    quality: 'Quality', lab: 'Lab', quiz: 'Quiz', resources: 'Resources', checklist: 'Checklist'
  };
  var secs = Array.prototype.slice.call(main.querySelectorAll(':scope > section[id]'))
    .filter(function (s) { return LABELS[s.id]; });
  var DEFAULT = 'anatomy';
  var ids = secs.map(function (s) { return s.id; });
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var list = document.createElement('div');
  list.className = 'ref-tablist';
  secs.forEach(function (s) {
    var a = document.createElement('a');
    a.href = '#' + s.id;
    a.textContent = LABELS[s.id];
    a.dataset.ref = s.id;
    list.appendChild(a);
  });
  nav.appendChild(list);

  secs.forEach(function (s, i) {
    var pager = document.createElement('nav');
    pager.className = 'ref-pager';
    pager.setAttribute('aria-label', 'Previous and next topic');
    var p = secs[i - 1], n = secs[i + 1];
    pager.innerHTML =
      (p ? '<a class="ref-prev" href="#' + p.id + '"><small>Previous</small>' + LABELS[p.id] + '</a>' : '<span></span>') +
      (n ? '<a class="ref-next" href="#' + n.id + '"><small>Next</small>' + LABELS[n.id] + '</a>' : '<a class="ref-next" href="index.html"><small>Done</small>Back to home</a>');
    s.appendChild(pager);
  });

  function show(id) {
    secs.forEach(function (s) { s.classList.toggle('ref-hidden', s.id !== id); });
    Array.prototype.forEach.call(list.children, function (a) {
      var on = a.dataset.ref === id;
      if (on) { a.setAttribute('aria-current', 'page'); } else { a.removeAttribute('aria-current'); }
      if (on && a.scrollIntoView) {
        var box = list.getBoundingClientRect(), r = a.getBoundingClientRect();
        list.scrollLeft += r.left - box.left - (box.width - r.width) / 2;
      }
    });
    var lab = LABELS[id];
    if (lab) document.title = lab + ' | Reference | Frontend Atlas';
  }

  function route(fromClick) {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var target = h ? document.getElementById(h) : null;
    var sec = null;
    if (target) {
      sec = target.closest ? target.closest('main > section[id]') : null;
      if (sec && ids.indexOf(sec.id) < 0) sec = null;
    }
    if (!sec) { sec = document.getElementById(DEFAULT); target = null; }
    show(sec.id);
    var dest = target && target !== sec ? target : null;
    var y = dest ? dest : nav;
    if (h || fromClick) {
      requestAnimationFrame(function () {
        y.scrollIntoView({ block: dest ? 'start' : 'start', behavior: 'auto' });
        if (!dest && reduce === false) { /* no smooth scroll, keeps position predictable */ }
      });
    }
  }

  window.addEventListener('hashchange', function () { route(true); });
  route(false);
})();
