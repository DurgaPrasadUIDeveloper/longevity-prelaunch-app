/* Native-scroll narrative. No wheel interception; motion settles and then stops. */
(() => {
  const root = document.getElementById('assessment');
  if (!root?.classList.contains('hz-story')) return;
  const panels = [...root.querySelectorAll('.hz-scene')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 760px)');
  let enabled = false, frame = 0, followed = null, previous = 0, screen = innerHeight;
  let travel = 0, measuredWidth = innerWidth, measuring = false;
  // 30 Oct (Shali): hold "What the assessment covers" on screen for an extra 1.6 screens of scrolling so it can't be missed.
  const HOLD = 1.6, PIVOT = 1.35; // PIVOT: the coverage scene fully shown
  const hold = raw => raw <= PIVOT ? raw : raw <= PIVOT + HOLD ? PIVOT : raw - HOLD;
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  function reset() {
    panels.forEach(panel => {
      panel.style.removeProperty('opacity'); panel.style.removeProperty('transform');
      panel.inert = false; panel.removeAttribute('aria-hidden'); panel.classList.remove('is-current');
    });
  }
  function measure() {
    if (measuring) return;
    measuring = true;
    screen = innerHeight;
    const tallest = Math.max(...panels.map(p => p.firstElementChild.scrollHeight));
    enabled = desktop.matches && !reduced.matches && screen >= tallest + 160;
    travel = screen * (3.6 + HOLD);
    root.style.setProperty('--horizon-screen', screen + 'px');
    root.style.setProperty('--horizon-height', screen + travel + 'px');
    root.classList.toggle('is-story-animated', enabled);
    followed = null; previous = 0; measuredWidth = innerWidth;
    if (!enabled) reset();
    measuring = false; schedule();
  }
  function paint(now) {
    frame = 0;
    if (!enabled || document.hidden) { previous = 0; return; }
    const distance = -root.getBoundingClientRect().top;
    const dt = Math.min(64, previous ? now - previous : 16); previous = now;
    if (followed === null || distance < -screen || distance > travel + screen) followed = distance;
    else followed += (distance - followed) * (1 - Math.exp(-dt / 180));
    const moving = Math.abs(distance - followed) > .15;
    if (!moving) followed = distance;
    const progress = hold(Math.max(0, followed / screen));
    // Scroll chooses a reading stage; CSS completes its handover even at rest.
    const active = Math.max(0, Math.min(panels.length - 1, Math.floor(progress + .24)));
    panels.forEach((panel, i) => {
      const visible = i === active;
      panel.style.opacity = visible ? '1' : '0';
      panel.style.transform = `translate3d(0,${visible ? 0 : i < active ? -28 : 40}px,0)`;
      panel.inert = !visible; panel.setAttribute('aria-hidden', String(!visible));
      panel.classList.toggle('is-current', visible);
    });
    root.dataset.scene = panels[active].dataset.scene;
    if (moving) schedule(); else previous = 0;
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', () => {
    if (innerWidth === measuredWidth && matchMedia('(pointer: coarse)').matches) return;
    measure();
  }, { passive: true });
  addEventListener('visibilitychange', () => { previous = 0; schedule(); });
  addEventListener('load', measure);
  reduced.addEventListener('change', measure); desktop.addEventListener('change', measure);
  document.fonts.ready.then(measure);
  const observer = new ResizeObserver(measure);
  panels.forEach(panel => observer.observe(panel.firstElementChild));
  measure();
})();
