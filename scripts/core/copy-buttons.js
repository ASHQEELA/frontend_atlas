/* Generic copy buttons: <button data-copy="elementId">. */
(function () {
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const code = document.getElementById(b.dataset.copy);
    const status = b.parentElement.querySelector('.copy-status');
    if (!code) return;
    try { await navigator.clipboard.writeText(code.textContent); if (status) status.textContent = 'Copied.'; }
    catch (e) { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); if (status) status.textContent = 'Selected. Press Ctrl C to copy.'; }
  }));
})();
