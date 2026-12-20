(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const rd = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const lessons = Object.values(rd('atlas.lessons.v62') || {}).filter((x) => x && x.done).length;
  const modern = Object.values(rd('atlas.modern.v1') || {}).filter((x) => x && x.done).length;
  const ch = Object.keys((rd('atlas.challenges.v1') || {}).done || {}).length;
  const rv = Object.keys((rd('atlas.review.v1') || {}).cards || {}).length;
  const rows = [['Lessons studied', lessons, 45], ['Modern CSS lessons studied', modern, 10], ['Challenges solved', ch, 20], ['Review questions practised', rv, 66]];
  const total = lessons + modern + ch + rv;
  const ul = $('cf-list');
  rows.forEach(([l, n, of]) => { const li = document.createElement('li'); li.textContent = `${l}: ${n} of ${of}`; ul.append(li); });
  $('cf-date').textContent = 'Issued ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const name = $('cf-name');
  name.addEventListener('input', () => { $('cf-n').textContent = name.value.trim() || 'Your name'; });
  const btn = $('cf-print');
  if (!total) { btn.disabled = true; $('cf-msg').textContent = 'Complete a lesson, challenge or review first. Your record is empty.'; }
  btn.addEventListener('click', () => { if (!name.value.trim()) { $('cf-msg').textContent = 'Enter your name first.'; name.focus(); return; } $('cf-msg').textContent = ''; window.print(); });
})();
