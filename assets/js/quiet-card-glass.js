// Only the reflection moves: cards and typography remain steady while reading.
(() => {
  const grid = document.querySelector('.quiet-cards');
  if (!grid) return;
  const allowed = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const states = [...grid.children].map(card => ({ card, x: 0, y: 0, tx: 0, ty: 0, bounds: null }));
  let frame = 0, last = 0;
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  function paint(now) {
    frame = 0;
    const follow = 1 - Math.exp(-Math.min(40, last ? now - last : 16) / 140);
    last = now;
    let moving = false;
    for (const state of states) {
      state.x += (state.tx - state.x) * follow;
      state.y += (state.ty - state.y) * follow;
      const unsettled = Math.abs(state.tx - state.x) + Math.abs(state.ty - state.y) > .05;
      if (!unsettled) { state.x = state.tx; state.y = state.ty; }
      state.card.style.setProperty('--glass-x', state.x.toFixed(2) + 'px');
      state.card.style.setProperty('--glass-y', state.y.toFixed(2) + 'px');
      moving ||= unsettled;
    }
    if (moving) schedule(); else last = 0;
  }
  function reset() {
    cancelAnimationFrame(frame); frame = 0; last = 0;
    states.forEach(state => {
      state.x = state.y = state.tx = state.ty = 0; state.bounds = null;
      state.card.style.removeProperty('--glass-x'); state.card.style.removeProperty('--glass-y');
    });
  }
  states.forEach(state => {
    state.card.addEventListener('pointerenter', () => {
      if (allowed.matches) state.bounds = state.card.getBoundingClientRect();
    });
    state.card.addEventListener('pointermove', event => {
      if (!allowed.matches || event.pointerType === 'touch') return;
      const box = state.bounds || (state.bounds = state.card.getBoundingClientRect());
      state.tx = (Math.max(0, Math.min(1, (event.clientX - box.left) / box.width)) - .5) * 64;
      state.ty = (Math.max(0, Math.min(1, (event.clientY - box.top) / box.height)) - .5) * 40;
      schedule();
    }, { passive: true });
    state.card.addEventListener('pointerleave', () => { state.bounds = null; state.tx = state.ty = 0; if (allowed.matches) schedule(); });
  });
  // No perpetual render loop and no motion when the page or card stage is hidden.
  new IntersectionObserver(entries => { if (!entries[0].isIntersecting) reset(); }).observe(grid);
  new MutationObserver(() => { if (grid.closest('[inert]')) reset(); }).observe(grid.closest('.quiet-panel'), { attributes: true, attributeFilter: ['inert'] });
  addEventListener('visibilitychange', reset);
  addEventListener('resize', reset, { passive: true });
  allowed.addEventListener('change', reset);
})();
