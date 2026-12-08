(() => {
  'use strict';
  const header = document.getElementById('masthead');
  if (!header) return;
  const root = document.documentElement;
  const links = [...header.querySelectorAll('.yl-primary-nav a')];
  const measure = () => root.style.setProperty('--yl-header-height', `${Math.ceil(header.getBoundingClientRect().height)}px`);
  measure();
  new ResizeObserver(measure).observe(header);
  function markCurrent() {
    for (const link of links) {
      const url = new URL(link.href);
      const samePage = url.pathname === location.pathname;
      const current = samePage && (url.hash ? url.hash === location.hash : !location.hash);
      if (current) link.setAttribute('aria-current', url.hash ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    }
  }
  for (const link of links) {
    link.addEventListener('click', () => {
      const url = new URL(link.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(url.hash.slice(1));
      const heading = target && target.querySelector('h2,h3');
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll:true }); }
    });
  }
  addEventListener('hashchange', markCurrent);
  // Registration and assessment setup can change the page's height after the
  // browser's first fragment jump. Land on the requested card after layout is ready.
  function alignDetailAnchor() {
    if (!document.body.classList.contains('yl-detail-page') || !location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (target && !target.hidden) target.scrollIntoView({block: 'start', behavior: 'instant'});
  }
  addEventListener('load', () => document.fonts.ready.then(() => requestAnimationFrame(alignDetailAnchor)));
  addEventListener('hashchange', () => requestAnimationFrame(alignDetailAnchor));
  markCurrent();
})();
