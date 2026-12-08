// 17 Nov: quiet entrance reveals (heading -> text -> cards, small stagger). IntersectionObserver, transform/opacity only,
// content stays visible without JS or with reduced motion. Also restores scroll position cleanly with Lenis.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const groups = [
    ['#quiet-story .horizon-introduction', '.quiet-title, .quiet-subhead, .quiet-body-one'],
    ['#quiet-story .horizon-pathways', '.qx-path'],
    ['#visit', '.vw-h, .vw-step'],
    ['#beyond .bh-head', '.bh-h, .bh-intro'],
    ['#beyond .bh-col', '.bh-list, .qs-more, .bh-small'],
    ['#myhealth', '.mh-bottom'],
    ['#final-cta .fc-copy', '.fc-h, .fc-lead, .fc-cta'],
    ['footer.ft', '.ft-brand, .ft-col'],
  ];
  const items = [];
  groups.forEach(([root, sel]) => document.querySelectorAll(root).forEach(r => {
    [...r.querySelectorAll(sel)].forEach((el, i) => { el.setAttribute('data-rv', ''); el.style.setProperty('--rv-i', Math.min(i, 6)); items.push(el); });
  }));
  if (!items.length) return;
  document.documentElement.classList.add('rv-on');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  items.forEach(el => io.observe(el));
  // safety: never leave anything hidden
  setTimeout(() => items.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('rv-in'); }), 1200);
})();
