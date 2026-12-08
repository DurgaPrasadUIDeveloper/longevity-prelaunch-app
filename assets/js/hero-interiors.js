// Three seconds per interior; retain the previous frame under each dissolve.
(() => {
  const hero = document.getElementById('top');
  const slides = [...hero.querySelectorAll('.hero-photo')];
  const toggle = hero.querySelector('.hero-slide-toggle');
  if (slides.length < 2 || !toggle) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const loader = document.getElementById('yl-loader');
  let current = 0, paused = false, visible = true, timer = 0, cleanup = 0;
  function show(next) {
    clearTimeout(cleanup);
    const previous = current;
    current = next % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === current);
      slide.classList.toggle('is-previous', i === previous && previous !== current);
    });
    hero.dataset.heroSlide = String(current + 1);
    cleanup = setTimeout(() => slides[previous].classList.remove('is-previous'), 750);
  }
  function sync() {
    clearTimeout(timer);
    toggle.hidden = reduced.matches;
    toggle.setAttribute('aria-pressed', String(paused));
    const label = paused ? 'Play interiors slideshow' : 'Pause interiors slideshow';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
      (paused ? '<path d="m8 5 11 7-11 7Z"/>' : '<path d="M8 5v14M16 5v14"/>') + '</svg>';
    if (paused || reduced.matches || document.hidden || !visible || loader?.isConnected) return;
    timer = setTimeout(() => { show(current + 1); sync(); }, 3000);
  }
  toggle.addEventListener('click', () => { paused = !paused; sync(); });
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', () => { if (reduced.matches) show(0); sync(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }, {threshold: 0}).observe(hero);
  }
  if (loader) {
    const observer = new MutationObserver(() => {
      if (!loader.isConnected) { observer.disconnect(); sync(); }
    });
    observer.observe(document.body, {childList: true});
  }
  hero.dataset.heroSlide = '1';
  sync();
})();
