// Diagnostics now stays in normal page flow; preserve the existing deep-link API.
(() => {
  const root = document.querySelector('#quiet-story.da');
  if (!root) return;
  root.classList.remove('is-assembly');
  root.classList.add('is-complete');
  root.dataset.assemblyPhase = 'complete';
  root.querySelectorAll('[data-da]').forEach(piece => {
    piece.inert = false;
    piece.removeAttribute('aria-hidden');
  });
  window.YLDiagnostics = {
    overview() { root.scrollIntoView({block: 'start', behavior: 'instant'}); }
  };
})();
