// Corner menu on every screen. Reference timings, Yoda content and accessible native dialog.
(() => {
  const menu = document.getElementById('mobile-nav-panel');
  const toggle = document.getElementById('mobile-nav-toggle');
  if (!menu || !toggle) return;
  const closeButton = document.getElementById('mobile-nav-close');
  const links = [...menu.querySelectorAll('.mnav-links a')];
  const footer = [...menu.querySelectorAll('.menu-label-motion')];
  const bars = [...closeButton.querySelectorAll('.menu-glyph > span')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  let phase = 'closed', generation = 0, closing = null, saved = null;
  root.classList.add('nav-ready');
  toggle.hidden = false;

  function lock() {
    saved = { overflow: root.style.overflow, padding: document.body.style.paddingRight };
    const gap = innerWidth - root.clientWidth;
    if (gap > 0) document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + gap}px`;
    root.style.overflow = 'hidden';
  }
  function unlock() {
    if (!saved) return;
    root.style.overflow = saved.overflow;
    document.body.style.paddingRight = saved.padding;
    saved = null;
  }
  function geometry() {
    const button = toggle.getBoundingClientRect();
    menu.style.setProperty('--panel-top', `${Math.max(8, button.top)}px`);
    menu.style.setProperty('--panel-right', `${Math.max(8, innerWidth - button.right)}px`);
    const box = menu.getBoundingClientRect();
    const inset = `${Math.max(0, button.top - box.top)}px ${Math.max(0, box.right - button.right)}px ${Math.max(0, box.bottom - button.bottom)}px ${Math.max(0, button.left - box.left)}px`;
    return { inset, clip: `inset(${inset} round 16px)` };
  }
  function cancelAnimations() { menu.getAnimations({ subtree: true }).forEach(animation => animation.cancel()); }
  const animate = (element, frames, timing) => element.animate(frames, { fill: 'both', ...timing });
  function open() {
    if (phase !== 'closed') return;
    const run = ++generation;
    phase = 'opening'; menu.dataset.state = phase;
    window.YLHeader?.show();
    lock();
    menu.hidden = false;
    menu.style.visibility = 'hidden';
    menu.showModal(); menu.scrollTop = 0;
    toggle.setAttribute('aria-expanded', 'true');
    const start = geometry();
    closeButton.focus({ preventScroll: true });
    if (reduced.matches) {
      menu.style.removeProperty('visibility'); phase = 'open'; menu.dataset.state = phase; return;
    }
    const rim = animate(menu, [{ inset: start.inset }, { inset: '0px' }], { pseudoElement: '::before', duration: 700, easing: 'cubic-bezier(.65,0,.35,1)' });
    const surface = animate(menu, [{ clipPath: start.clip }, { clipPath: 'inset(0px 0px 0px 0px round 16px)' }], { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)' });
    const all = [rim, surface];
    bars.forEach((bar, index) => all.push(animate(bar, [
      { transform: `translateY(${index ? 3.5 : -3.5}px)` }, { transform: `rotate(${index ? -45 : 45}deg)` }
    ], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' })));
    links.forEach((link, index) => all.push(animate(link, [
      { opacity: 0, filter: 'blur(10px)', transform: 'translateY(20px)' },
      { opacity: 1, filter: 'blur(0px)', transform: 'translateY(0px)' }
    ], { duration: 300, delay: 500 + 50 * index, easing: 'cubic-bezier(.25,.46,.45,.94)' })));
    footer.forEach((label, index) => all.push(animate(label, [
      { transform: 'translateY(110%)' }, { transform: 'translateY(0%)' }
    ], { duration: 300, delay: 600 + 50 * index, easing: 'cubic-bezier(.25,.46,.45,.94)' })));
    menu.style.removeProperty('visibility');
    Promise.allSettled(all.map(animation => animation.finished)).then(() => {
      if (generation !== run) return;
      all.forEach(animation => animation.cancel()); phase = 'open'; menu.dataset.state = phase;
    });
  }
  function shut(how = 'anim', returnFocus = true) {
    if (phase === 'closed') return Promise.resolve();
    if (phase === 'closing') return closing;
    const run = ++generation;
    const clip = getComputedStyle(menu).clipPath;
    const rimInset = getComputedStyle(menu, '::before').inset;
    const starts = links.map(link => { const s = getComputedStyle(link); return { opacity: s.opacity, filter: s.filter, transform: s.transform }; });
    const footerStarts = footer.map(label => getComputedStyle(label).transform);
    const barStarts = bars.map(bar => getComputedStyle(bar).transform);
    cancelAnimations();
    phase = 'closing'; menu.dataset.state = phase;
    const end = geometry();
    function finish() {
      if (generation !== run) return;
      menu.close(); menu.hidden = true; cancelAnimations();
      toggle.setAttribute('aria-expanded', 'false');
      unlock(); phase = 'closed'; menu.dataset.state = phase; closing = null;
      if (returnFocus) toggle.focus({ preventScroll: true });
    }
    if (reduced.matches || how === 'none') { finish(); return Promise.resolve(); }
    [...links].reverse().forEach((link, index) => animate(link, [starts[links.indexOf(link)],
      { opacity: 0, filter: 'blur(10px)', transform: 'translateY(20px)' }
    ], { duration: 240, delay: index * 40, easing: 'cubic-bezier(.55,.085,.68,.53)' }));
    [...footer].reverse().forEach((label, index) => animate(label, [
      { transform: footerStarts[footer.indexOf(label)] }, { transform: 'translateY(110%)' }
    ], { duration: 240, delay: index * 40, easing: 'cubic-bezier(.55,.085,.68,.53)' }));
    bars.forEach((bar, index) => animate(bar, [
      { transform: barStarts[index] }, { transform: `translateY(${index ? 3.5 : -3.5}px)` }
    ], { duration: 560, delay: 160, easing: 'cubic-bezier(.65,0,.35,1)' }));
    animate(menu, [{ inset: rimInset }, { inset: end.inset }], { pseudoElement: '::before', duration: 560, delay: 160, easing: 'cubic-bezier(.65,0,.35,1)' });
    const surface = animate(menu, [{ clipPath: clip === 'none' ? 'inset(0px 0px 0px 0px round 16px)' : clip }, { clipPath: end.clip }], { duration: 560, delay: 160, easing: 'cubic-bezier(.65,0,.35,1)' });
    closing = surface.finished.catch(() => {}).then(finish);
    return closing;
  }
  toggle.addEventListener('click', open);
  closeButton.addEventListener('click', () => shut());
  menu.addEventListener('cancel', event => { event.preventDefault(); shut(); });
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const stops = [...menu.querySelectorAll('a[href], button:not([disabled])')];
    const first = stops[0], last = stops[stops.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  menu.addEventListener('click', event => {
    if (event.target !== menu) return;
    const box = menu.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) shut();
  });
  // Finish closing and release scroll lock before existing anchor handlers take over.
  menu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !menu.open || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); event.stopImmediatePropagation();
    if (phase === 'closing') return;
    shut('anim', false).then(() => link.click());
  }, true);
  document.getElementById('open-register-menu').addEventListener('click', () => {
    if (phase === 'closing') return;
    shut('anim', false).then(() => window.YLRegister?.open(toggle));
  });
  function settle() {
    if (!menu.open) return;
    if (phase === 'closing') { cancelAnimations(); return; }
    generation++; cancelAnimations(); geometry();
    phase = 'open'; menu.dataset.state = phase;
  }
  addEventListener('resize', settle, { passive: true });
  reduced.addEventListener('change', settle);
  window.YLMenu = { open, close: shut };
})();
