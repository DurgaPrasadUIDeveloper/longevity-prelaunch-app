// 17 Nov (Shali): fontbarcelona.com scroll feel. Lenis smooth scroll (same settings family as the reference),
// stopped while a dialog is open; the hero video zooms 1.10 -> 1.20 and drifts down while the Horizon section covers it.
// Off with reduced motion.
// 19 Nov (Shali: "hero jerks while scrolling, whole site smoother"): the zoom is now drawn in the SAME frame as the
// scroll, from Lenis's own unrounded position (before: one frame late and stepped by whole pixels, so the photo and the
// page moved on alternate frames); nothing is written once the hero is fully covered; and while the page is gliding
// fast, hover effects are held off so cards do not react as they pass the pointer.
// Previous version: work/backups/2026-11-19-smooth/scroll-fb-1117.js
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  let lenis = null;
  if (!reduced && window.Lenis) {
    // lerp (not a restarted timed ease) keeps trackpad inertia and wheel ticks even; anchors are handled once, below
    lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 1, anchors: false, autoRaf: false });
    // one animation for in-page jumps: any script asking for a native smooth scroll is routed through Lenis
    const nativeScrollTo = window.scrollTo.bind(window);
    window.scrollTo = function (a) {
      if (a && typeof a === 'object' && a.behavior === 'smooth' && typeof a.top === 'number' && !lenis.isStopped) { lenis.scrollTo(a.top, { duration: 1.1, easing: t => 1 - Math.pow(1 - t, 4), force: true }); return; }
      return nativeScrollTo.apply(null, arguments);
    };
    window.lenis = lenis;
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    const sync = () => { if (document.querySelector('dialog[open]')) lenis.stop(); else lenis.start(); };
    document.querySelectorAll('dialog').forEach(d => new MutationObserver(sync).observe(d, { attributes: true, attributeFilter: ['open'] }));
    // scrollable bits inside the page keep their own scrolling
    // only dialogs keep their own wheel scrolling; rails scroll sideways and let the page scroll through them
    document.querySelectorAll('dialog').forEach(el => el.setAttribute('data-lenis-prevent', ''));
    // keep Lenis in step when the page size changes (fonts, images, pinned sections)
    if ('ResizeObserver' in window) new ResizeObserver(() => lenis.resize()).observe(document.body);
    // Gliding fast = hover effects off: one unseen full-screen layer takes the pointer, so cards and chips do not react
    // as they pass under a resting cursor. (A class on <html> with pointer-events on <main> was tried first: restyling
    // the whole page cost a 40-60 ms frame at every start and stop.) Mouse / trackpad screens only. The layer leaves
    // 120 ms after the last fast frame, and a click that lands on it is passed to what is underneath.
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const shield = document.createElement('div');
      shield.setAttribute('aria-hidden', 'true');
      shield.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:none';
      document.body.appendChild(shield);
      let off = 0, on = false, prevY = lenis.animatedScroll, prevT = performance.now();
      const drop = () => { on = false; shield.style.display = 'none'; };
      shield.addEventListener('click', e => { drop(); const under = document.elementFromPoint(e.clientX, e.clientY); if (under && under !== shield) under.click(); });
      lenis.on('scroll', l => {
        const now = performance.now(), speed = Math.abs(l.animatedScroll - prevY) / Math.max(1, now - prevT); // px per ms
        prevY = l.animatedScroll; prevT = now;
        if (speed < 0.3) return;
        if (!on) { on = true; shield.style.display = 'block'; }
        clearTimeout(off); off = setTimeout(drop, 120);
      });
    }
  }
  const hero = document.getElementById('top');
  const medias = hero ? [...hero.querySelectorAll('.hero-film-media')] : []; // 18 Nov: the hero photos crossfade, all zoom
  if (!medias.length || reduced) return;
  const phone = matchMedia('(max-width: 767px)'); // phones: CSS holds the photos still (transform: none !important)
  const clamp = v => Math.max(0, Math.min(1, v));
  let heroH = hero.offsetHeight || innerHeight, last = '';
  function draw(y) {
    if (phone.matches) return;
    const p = clamp(y / heroH);
    const tf = `translate3d(0, ${(p * 9).toFixed(3)}%, 0) scale(${(1.1 + 0.1 * p).toFixed(4)})`;
    if (tf === last) return; // hero fully covered (or nothing moved): no style writes
    last = tf;
    for (let i = 0; i < medias.length; i++) medias[i].style.transform = tf;
  }
  const position = () => (lenis ? lenis.animatedScroll : window.scrollY);
  const remeasure = () => { heroH = hero.offsetHeight || innerHeight; last = ''; draw(position()); };
  if (lenis) lenis.on('scroll', l => draw(l.animatedScroll)); // runs inside Lenis's own frame: zoom and scroll land together
  else {
    let ticking = false;
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; draw(window.scrollY); }); } }, { passive: true });
  }
  addEventListener('resize', remeasure);
  if ('ResizeObserver' in window) new ResizeObserver(remeasure).observe(hero);
  draw(position());
})();
