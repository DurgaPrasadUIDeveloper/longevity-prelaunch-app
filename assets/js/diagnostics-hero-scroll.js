// The split image expands over one viewport of scroll, then the hero releases.
(() => {
  const hero = document.querySelector('.dd-hero');
  const track = document.querySelector('.dd-hero-scroll');
  if (!hero || !track) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 759px)');
  let frame = 0;
  let distance = 0;
  function draw() {
    frame = 0;
    const elapsed = -track.getBoundingClientRect().top;
    const progress = distance ? Math.min(1, Math.max(0, elapsed / distance)) : 0;
    hero.style.setProperty('--hero-progress', String(progress));
    hero.style.setProperty('--hero-copy-y', `${-progress * distance}px`);
  }
  function measure() {
    distance = motion.matches || mobile.matches ? 0 : innerHeight;
    track.style.height = distance ? (hero.offsetHeight + distance) + 'px' : 'auto';
    draw();
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(draw); }
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', measure);
  addEventListener('load', measure);
  document.addEventListener('horizonchange', measure);
  new ResizeObserver(measure).observe(hero);
  motion.addEventListener('change', measure);
  mobile.addEventListener('change', measure);
  measure();
})();
