// Settle (2 Nov, Shali): as Build on your Horizon, Care and Programs come into view, the title arrives large and scales
// down into its place, then the intro and the cards settle in (a smaller scale + fade). Tied to the scroll (both ways),
// smoothed like the rest of the page. Reduced motion: nothing moves.
// 3 Nov (Shali): the scale-in titles are switched off; Care and Programs keep their simple fade-up reveals.
(() => {
  return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const groups = ['care', 'programs'].map(id => document.getElementById(id)).filter(Boolean).map(sec => ({
    sec,
    title: sec.querySelector('h2'),
    intro: sec.querySelector('header p'),
    cards: sec.querySelector('.bh-list-8, .cf-list, .pg-list'),
    f: null
  })).filter(g => g.title);
  if (!groups.length) return;
  document.documentElement.classList.add('has-settle');
  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = t => 1 - Math.pow(1 - t, 3);
  let frame = 0, previous = 0;
  function paint(now) {
    frame = 0;
    const H = innerHeight, phone = innerWidth < 760, big = phone ? 1.45 : 1.85;
    const dt = Math.min(64, previous ? now - previous : 16); previous = now;
    let moving = false;
    for (const g of groups) {
      const top = g.sec.getBoundingClientRect().top;
      if (top > H * 1.2 || g.sec.getBoundingClientRect().bottom < -H) { g.f = null; continue; }
      // follow the title itself (layout position, without its own scale): 0 = entering at the screen foot, 1 = its line is
      // in the upper part of the screen, so a pinned section (Beyond) settles while its title is still on its way up
      const tt = g.title.offsetHeight ? top + (g.title.getBoundingClientRect().top - top) : top;
      const target = clamp((H - tt) / (H * .62));
      g.f = g.f === null ? target : g.f + (target - g.f) * (1 - Math.exp(-dt / 140));
      if (Math.abs(target - g.f) > .001) moving = true;
      const t = ease(clamp(g.f / .8)), u = ease(clamp((g.f - .45) / .55));
      g.title.style.transform = `scale(${(big - (big - 1) * t).toFixed(4)})`;
      g.title.style.opacity = (.35 + .65 * clamp(g.f / .35)).toFixed(3);
      if (g.intro) { g.intro.style.opacity = u.toFixed(3); g.intro.style.transform = `translate3d(0,${(18 * (1 - u)).toFixed(1)}px,0)`; }
      if (g.cards) { g.cards.style.opacity = (.2 + .8 * u).toFixed(3); g.cards.style.scale = (1.06 - .06 * u).toFixed(4); }
    }
    if (moving) frame = requestAnimationFrame(paint); else previous = 0;
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule); addEventListener('load', schedule); schedule();
})();
